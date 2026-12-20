(()=>{var _d=0,yh=1,xd=2;var Ea=1,yd=2,Tr=3,ds=0,Rn=1,Ri=2,Ns=0,Er=1,vh=2,Mh=3,Sh=4,vd=5;var Us=100,Md=101,Sd=102,bd=103,wd=104,Td=200,Ed=201,Ad=202,Rd=203,bh=204,wh=205,Cd=206,Id=207,Pd=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,ko=0,zo=1,Vo=2,mr=3,Go=4,Ho=5,Wo=6,Xo=7,Th=0,Bd=1,kd=2,Qn=0,Eh=1,Ah=2,Rh=3,Ch=4,Ih=5,Ph=6,Lh=7;var Dh=300,Fs=301,Ar=302,gl=303,_l=304,$o=1e3,wi=1001,qo=1002,an=1003,zd=1004;var Aa=1005;var En=1006,xl=1007;var $i=1008;var Fn=1009,Nh=1010,Uh=1011,Rr=1012,yl=1013,fi=1014,ti=1015,pi=1016,vl=1017,Ml=1018,Os=1020,Fh=35902,Oh=35899,Bh=1021,kh=1022,mi=1023,Wi=1026,qi=1027,Sl=1028,bl=1029,fs=1030,wl=1031;var Tl=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,El=35840,Al=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,La=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,kl=37811,zl=37812,Vl=37813,Gl=37814,Hl=37815,Wl=37816,Xl=37817,$l=37818,ql=37819,Yl=37820,Zl=37821,Jl=36492,Kl=36494,jl=36495,Ql=36283,tc=36284,Da=36285,ec=36286;var ea=2300,Yo=2301,Oo=2302,uh=2303,dh=2400,fh=2401,ph=2402;var Vd=3200;var nc=0,Gd=1,Yi="",gn="srgb",na="srgb-linear",ia="linear",xe="srgb";var Bo=7680;var Hd=519,Wd=512,Xd=513,$d=514,zh=515,qd=516,Yd=517,Vh=518,Gh=519,Zd=35044;var Hh="300 es",Kn=2e3,gr=2001;function pm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=sa("canvas");return n.style.display="block",n}var Wu={},_r=null;function Wh(...n){let t="THREE."+n.shift();_r?_r("log",t,...n):console.log(t,...n)}function Kd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=Kd(n);let t="THREE."+n.shift();if(_r)_r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=Kd(n);let t="THREE."+n.shift();if(_r)_r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ta(...n){let t=n.join(" ");t in Wu||(Wu[t]=!0,Ht(...n))}function jd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Qd={[ko]:ko,[Vo]:Wo,[Go]:Go,[mr]:Ho,[zo]:zo,[Wo]:Vo,[Xo]:Xo,[Ho]:mr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,Zo=180/Math.PI;function Na(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function gm(n,t){return(n%t+t)%t}function Wc(n,t,e){return(1-e)*n+e*t}function tf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _m(n,t){if(t.constructor===Float32Array)return n;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function xm(n,t){if(t.constructor===Float32Array)return n;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Jh=class Jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;var ne=Jh,Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==p||h!==_){let m=l*u+c*p+h*_+d*y;m<0&&(u=-u,p=-p,_=-_,y=-y,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),P=Math.sin(b);g=Math.sin(g*b)/P,o=Math.sin(o*b)/P,l=l*g+u*o,c=c*g+p*o,h=h*g+_*o,d=d*g+y*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+_*o,d=d*g+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*p-c*u,t[e+1]=l*_+h*u+c*d-o*p,t[e+2]=c*_+h*p+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"YZX":this._x=u*h*d+c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d-u*p*_;break;case"XZY":this._x=u*h*d-c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d+u*p*_;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var H=Kh,Xc=new H,Xu=new Nn,jh=class jh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],_=i[8],y=s[0],m=s[3],g=s[6],b=s[1],P=s[4],E=s[7],C=s[2],R=s[5],f=s[8];return r[0]=a*y+o*b+l*C,r[3]=a*m+o*P+l*R,r[6]=a*g+o*E+l*f,r[1]=c*y+h*b+d*C,r[4]=c*m+h*P+d*R,r[7]=c*g+h*E+d*f,r[2]=u*y+p*b+_*C,r[5]=u*m+p*P+_*R,r[8]=u*g+p*E+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,_=e*d+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(t,e)),this}rotate(t){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-t)),this}translate(t,e){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jh.prototype.isMatrix3=!0;var qt=jh,$c=new qt,$u=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:$u,fromXYZ:qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:$u,fromXYZ:qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var ce=ym();function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var tr,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{tr===void 0&&(tr=sa("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Mm=0,Yc=new H,An=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=wi,s=wi,r=En,a=$i,o=mi,l=Fn,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Na(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Dh;An.DEFAULT_ANISOTROPY=1;var Qh=class Qh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],_=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,E=(p+1)/2,C=(g+1)/2,R=(h+u)/4,f=(d+y)/4,x=(_+m)/4;return P>E&&P>C?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=R/i,r=f/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=x/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=f/r,s=x/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qh.prototype.isVector4=!0;var Ue=Qh,Ko=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Ko{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ra=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ml=class ml{constructor(t,e,i,s,r,a,o,l,c,h,d,u,p,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,p,_,y,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,p,_,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,_=c*h,y=c*d;e[0]=u+y*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,_=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=_*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=p*d-_,e[2]=_*d-p,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sm,t,bm)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Qi.crossVectors(i,Vn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Qi.crossVectors(i,Vn)),Qi.normalize(),go.crossVectors(Vn,Qi),s[0]=Qi.x,s[4]=go.x,s[8]=Vn.x,s[1]=Qi.y,s[5]=go.y,s[9]=Vn.y,s[2]=Qi.z,s[6]=go.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],_=i[2],y=i[6],m=i[10],g=i[14],b=i[3],P=i[7],E=i[11],C=i[15],R=s[0],f=s[4],x=s[8],v=s[12],T=s[1],w=s[5],D=s[9],k=s[13],I=s[2],F=s[6],O=s[10],L=s[14],Y=s[3],W=s[7],j=s[11],rt=s[15];return r[0]=a*R+o*T+l*I+c*Y,r[4]=a*f+o*w+l*F+c*W,r[8]=a*x+o*D+l*O+c*j,r[12]=a*v+o*k+l*L+c*rt,r[1]=h*R+d*T+u*I+p*Y,r[5]=h*f+d*w+u*F+p*W,r[9]=h*x+d*D+u*O+p*j,r[13]=h*v+d*k+u*L+p*rt,r[2]=_*R+y*T+m*I+g*Y,r[6]=_*f+y*w+m*F+g*W,r[10]=_*x+y*D+m*O+g*j,r[14]=_*v+y*k+m*L+g*rt,r[3]=b*R+P*T+E*I+C*Y,r[7]=b*f+P*w+E*F+C*W,r[11]=b*x+P*D+E*O+C*j,r[15]=b*v+P*k+E*L+C*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],_=t[3],y=t[7],m=t[11],g=t[15],b=l*p-c*u,P=o*p-c*d,E=o*u-l*d,C=a*p-c*h,R=a*u-l*h,f=a*d-o*h;return e*(y*b-m*P+g*E)-i*(_*b-m*C+g*R)+s*(_*P-y*C+g*f)-r*(_*E-y*R+m*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],_=t[12],y=t[13],m=t[14],g=t[15],b=e*o-i*a,P=e*l-s*a,E=e*c-r*a,C=i*l-s*o,R=i*c-r*o,f=s*c-r*l,x=h*y-d*_,v=h*m-u*_,T=h*g-p*_,w=d*m-u*y,D=d*g-p*y,k=u*g-p*m,I=b*k-P*D+E*w+C*T-R*v+f*x;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(o*k-l*D+c*w)*F,t[1]=(s*D-i*k-r*w)*F,t[2]=(y*f-m*R+g*C)*F,t[3]=(u*R-d*f-p*C)*F,t[4]=(l*T-a*k-c*v)*F,t[5]=(e*k-s*T+r*v)*F,t[6]=(m*E-_*f-g*P)*F,t[7]=(h*f-u*E+p*P)*F,t[8]=(a*D-o*T+c*x)*F,t[9]=(i*T-e*D-r*x)*F,t[10]=(_*R-y*E+g*b)*F,t[11]=(d*E-h*R-p*b)*F,t[12]=(o*v-a*w-l*x)*F,t[13]=(e*w-i*v+s*x)*F,t[14]=(y*P-_*C-m*b)*F,t[15]=(h*C-d*P+u*b)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,_=r*d,y=a*h,m=a*d,g=o*d,b=l*c,P=l*h,E=l*d,C=i.x,R=i.y,f=i.z;return s[0]=(1-(y+g))*C,s[1]=(p+E)*C,s[2]=(_-P)*C,s[3]=0,s[4]=(p-E)*R,s[5]=(1-(u+g))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(_+P)*f,s[9]=(m-b)*f,s[10]=(1-(u+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/o,d=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Kn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===gr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Kn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===gr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ml.prototype.isMatrix4=!0;var we=ml,er=new H,oi=new we,Sm=new H(0,0,0),bm=new H(1,1,1),Qi=new H,go=new H,Vn=new H,Yu=new we,Zu=new Nn,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wm=0,Ju=new H,nr=new Nn,Bi=new we,_o=new H,Yr=new H,Tm=new H,Em=new Nn,Ku=new H(1,0,0),ju=new H(0,1,0),Qu=new H(0,0,1),td={type:"added"},Am={type:"removed"},ir={type:"childadded",child:null},Zc={type:"childremoved",child:null},on=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new di,i=new Nn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new qt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Yr,_o,this.up):Bi.lookAt(_o,Yr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Bi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),ir.child=t,this.dispatchEvent(ir),ir.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new H(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},xo={h:0,s:0,l:0};function Jc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=gm(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Jc(a,r,t+1/3),this.g=Jc(a,r,t),this.b=Jc(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let i=ef[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ce.workingToColorSpace(mn.copy(this),t),Math.round(ue(mn.r*255,0,255))*65536+Math.round(ue(mn.g*255,0,255))*256+Math.round(ue(mn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=gn){ce.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(xo);let i=Wc(ts.h,xo.h,e),s=Wc(ts.s,xo.s,e),r=Wc(ts.l,xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new te;te.NAMES=ef;var aa=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new H,ki=new H,Kc=new H,zi=new H,sr=new H,rr=new H,ed=new H,jc=new H,Qc=new H,th=new H,eh=new Ue,nh=new Ue,ih=new Ue,ss=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),ki.subVectors(i,e),Kc.subVectors(t,e);let a=li.dot(li),o=li.dot(ki),l=li.dot(Kc),c=ki.dot(ki),h=ki.dot(Kc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,i),ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),ki.subVectors(t,e),li.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,i),rr.subVectors(r,i),jc.subVectors(t,i);let l=sr.dot(jc),c=rr.dot(jc);if(l<=0&&c<=0)return e.copy(i);Qc.subVectors(t,s);let h=sr.dot(Qc),d=rr.dot(Qc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(sr,a);th.subVectors(t,r);let p=sr.dot(th),_=rr.dot(th);if(_>=0&&p<=_)return e.copy(r);let y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(rr,o);let m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return ed.subVectors(r,s),o=(d-h)/(d-h+(p-_)),e.copy(s).addScaledVector(ed,o);let g=1/(m+y+u);return a=y*g,o=u*g,e.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),vo.subVectors(this.max,Zr),ar.subVectors(t.a,Zr),or.subVectors(t.b,Zr),lr.subVectors(t.c,Zr),es.subVectors(or,ar),ns.subVectors(lr,or),Rs.subVectors(ar,lr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Rs.z,Rs.y,es.z,0,-es.x,ns.z,0,-ns.x,Rs.z,0,-Rs.x,-es.y,es.x,0,-ns.y,ns.x,0,-Rs.y,Rs.x,0];return!sh(e,ar,or,lr,vo)||(e=[1,0,0,0,1,0,0,0,1],!sh(e,ar,or,lr,vo))?!1:(Mo.crossVectors(es,ns),e=[Mo.x,Mo.y,Mo.z],sh(e,ar,or,lr,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new H,new H,new H,new H,new H,new H,new H,new H],ci=new H,yo=new Ei,ar=new H,or=new H,lr=new H,es=new H,ns=new H,Rs=new H,Zr=new H,vo=new H,Mo=new H,Cs=new H;function sh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cs.fromArray(n,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new H,So=new ne,Cm=0,ui=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_m(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xm(t,this.array)}};var oa=class extends ui{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var la=class extends ui{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends ui{constructor(t,e,i){super(new Float32Array(t),e,i)}},Im=new Ei,Jr=new H,rh=new H,rs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Im.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(rh)),this.expandByPoint(Jr.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pm=0,Jn=new we,ah=new on,cr=new H,Gn=new Ei,Kr=new Ei,rn=new H,jn=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?la:oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Gn.min,Kr.min),Gn.expandByPoint(rn),rn.addVectors(Gn.max,Kr.max),Gn.expandByPoint(rn)):(Gn.expandByPoint(Kr.min),Gn.expandByPoint(Kr.max))}Gn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),rn.add(cr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ui(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let v=0;v<i.count;v++)o[v]=new H,l[v]=new H;let h=new H,d=new H,u=new H,p=new ne,_=new ne,y=new ne,m=new H,g=new H;function b(v,T,w){c[v]=c[T]=c[w]=1,h.fromBufferAttribute(i,v),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,T),y.fromBufferAttribute(r,w),d.sub(h),u.sub(h),_.sub(p),y.sub(p);let D=1/(_.x*y.y-y.x*_.y);isFinite(D)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(D),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(D),o[v].add(m),o[T].add(m),o[w].add(m),l[v].add(g),l[T].add(g),l[w].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let v=0,T=P.length;v<T;++v){let w=P[v],D=w.start,k=w.count;for(let I=D,F=D+k;I<F;I+=3)b(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let E=new H,C=new H,R=new H,f=new H;function x(v){R.fromBufferAttribute(s,v),f.copy(R);let T=o[v];E.copy(T),E.sub(R.multiplyScalar(R.dot(T))).normalize(),C.crossVectors(f,T);let D=C.dot(l[v])<0?-1:1;a.setXYZW(v,E.x,E.y,E.z,D)}for(let v=0,T=i.count;v<T;++v)c[v]&&x(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ui(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let g=0;g<h;g++)u[_++]=c[p++]}return new ui(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new H,Lm=new H,Dm=new qt,Hn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=oh.subVectors(i,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dm.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nm=0,as=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Er,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=wh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new H,lh=new H,bo=new H,wo=new H,ca=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lh.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=wo.dot(this.direction),l=-wo.dot(bo),c=wo.lengthSq(),h=Math.abs(1-a*a),d,u,p,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lh).addScaledVector(bo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=i.x-a.x,b=i.y-a.y,P=i.z-a.z,E=Math.abs(l),C=Math.abs(c),R=Math.abs(h),f,x,v,T,w,D,k,I,F,O,L,Y;if(E>=C&&E>=R?(v=l,D=d,F=_,Y=g,l>=0?(f=c,x=h,T=u,w=p,k=y,I=m,O=b,L=P):(f=h,x=c,T=p,w=u,k=m,I=y,O=P,L=b)):C>=R?(v=c,D=u,F=y,Y=b,c>=0?(f=h,x=l,T=p,w=d,k=m,I=_,O=P,L=g):(f=l,x=h,T=d,w=p,k=_,I=m,O=g,L=P)):(v=h,D=p,F=m,Y=P,h>=0?(f=l,x=c,T=d,w=u,k=_,I=y,O=g,L=b):(f=c,x=l,T=u,w=d,k=y,I=_,O=b,L=g)),v===0)return null;let W=f/v,j=x/v,rt=1/v,St=T-W*D,Pt=w-j*D,Q=k-W*F,Mt=I-j*F,Et=O-W*Y,Lt=L-j*Y,yt=Et*Mt-Lt*Q,$t=St*Lt-Pt*Et,Ve=Q*Pt-Mt*St;if(s){if(yt<0||$t<0||Ve<0)return null}else if((yt<0||$t<0||Ve<0)&&(yt>0||$t>0||Ve>0))return null;let Ft=yt+$t+Ve;if(Ft===0)return null;let re=rt*(yt*D+$t*F+Ve*Y);return(Ft>0?re<0:re>0)?null:this.at(re/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new we,Is=new ca,To=new rs,id=new H,Eo=new H,Ao=new H,Ro=new H,ch=new H,Co=new H,sd=new H,Io=new H,ln=class extends on{constructor(t=new jn,e=new Mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ch.fromBufferAttribute(d,t),a?Co.addScaledVector(ch,h):Co.addScaledVector(ch.sub(e),h))}e.add(Co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(To.containsPoint(Is.origin)===!1&&(Is.intersectSphere(To,id)===null||Is.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),Is.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],g=a[m.materialIndex],b=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=b,C=P;E<C;E+=3){let R=o.getX(E),f=o.getX(E+1),x=o.getX(E+2);s=Po(this,g,t,i,c,h,d,R,f,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){let b=o.getX(m),P=o.getX(m+1),E=o.getX(m+2);s=Po(this,a,t,i,c,h,d,b,P,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],g=a[m.materialIndex],b=Math.max(m.start,p.start),P=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=b,C=P;E<C;E+=3){let R=E,f=E+1,x=E+2;s=Po(this,g,t,i,c,h,d,R,f,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){let b=m,P=m+1,E=m+2;s=Po(this,a,t,i,c,h,d,b,P,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Um(n,t,e,i,s,r,a,o){let l;if(t.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ds,o),l===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:n}}function Po(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Ro);let h=Um(n,t,e,i,Eo,Ao,Ro,sd);if(h){let d=new H;ss.getBarycoord(sd,Eo,Ao,Ro,d),s&&(h.uv=ss.getInterpolatedAttribute(s,o,l,c,d,new ne)),r&&(h.uv1=ss.getInterpolatedAttribute(r,o,l,c,d,new ne)),a&&(h.normal=ss.getInterpolatedAttribute(a,o,l,c,d,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};ss.getNormal(Eo,Ao,Ro,u.normal),h.face=u,h.barycoord=d}return h}var ha=class extends An{constructor(t=null,e=1,i=1,s,r,a,o,l,c=an,h=an,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends ui{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new we,rd=new we,Lo=[],ad=new Ei,Fm=new we,jr=new ln,Qr=new rs,da=class extends ln{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),ad.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),Qr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),rd.multiplyMatrices(i,hr),jr.matrixWorld=rd,jr.raycast(t,Lo);for(let a=0,o=Lo.length;a<o;a++){let l=Lo[a];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,Sl,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new rs,Om=new ne(.5,.5),Do=new H,os=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],_=r[8],y=r[9],m=r[10],g=r[11],b=r[12],P=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,g-_,C-b).normalize(),s[1].setComponents(c+a,p+h,g+_,C+b).normalize(),s[2].setComponents(c+o,p+d,g+y,C+P).normalize(),s[3].setComponents(c-o,p-d,g-y,C-P).normalize(),i)s[4].setComponents(l,u,m,E).normalize(),s[5].setComponents(c-l,p-u,g-m,C-E).normalize();else if(s[4].setComponents(c-l,p-u,g-m,C-E).normalize(),e===Kn)s[5].setComponents(c+l,p+u,g+m,C+E).normalize();else if(e===gr)s[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=Om.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new we,Qo=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new os),i[s].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new os),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fa=class extends An{constructor(t=[],e=Fs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sr=class extends An{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends An{constructor(t,e,i=fi,s,r,a,o=an,l=an,c,h=Wi,d=1){if(h!==Wi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends Xi{constructor(t,e=fi,i=Fs,s,r,a=an,o=an,l,c=Wi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class n extends jn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function _(y,m,g,b,P,E,C,R,f,x,v){let T=E/f,w=C/x,D=E/2,k=C/2,I=R/2,F=f+1,O=x+1,L=0,Y=0,W=new H;for(let j=0;j<O;j++){let rt=j*w-k;for(let St=0;St<F;St++){let Pt=St*T-D;W[y]=Pt*b,W[m]=rt*P,W[g]=I,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=R>0?1:-1,h.push(W.x,W.y,W.z),d.push(St/f),d.push(1-j/x),L+=1}}for(let j=0;j<x;j++)for(let rt=0;rt<f;rt++){let St=u+rt+F*j,Pt=u+rt+F*(j+1),Q=u+(rt+1)+F*(j+1),Mt=u+(rt+1)+F*j;l.push(St,Pt,Mt),l.push(Pt,Q,Mt),Y+=6}o.addGroup(p,Y,v),p+=Y,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ls=class n extends jn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],_=0,y=[],m=i/2,g=0;b(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(p,2));function b(){let E=new H,C=new H,R=0,f=(e-t)/i;for(let x=0;x<=r;x++){let v=[],T=x/r,w=T*(e-t)+t;for(let D=0;D<=s;D++){let k=D/s,I=k*l+o,F=Math.sin(I),O=Math.cos(I);C.x=w*F,C.y=-T*i+m,C.z=w*O,d.push(C.x,C.y,C.z),E.set(F,f,O).normalize(),u.push(E.x,E.y,E.z),p.push(k,1-T),v.push(_++)}y.push(v)}for(let x=0;x<s;x++)for(let v=0;v<r;v++){let T=y[v][x],w=y[v+1][x],D=y[v+1][x+1],k=y[v][x+1];(t>0||v!==0)&&(h.push(T,w,k),R+=3),(e>0||v!==r-1)&&(h.push(w,D,k),R+=3)}c.addGroup(g,R,0),g+=R}function P(E){let C=_,R=new ne,f=new H,x=0,v=E===!0?t:e,T=E===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*T,0),u.push(0,T,0),p.push(.5,.5),_++;let w=_;for(let D=0;D<=s;D++){let I=D/s*l+o,F=Math.cos(I),O=Math.sin(I);f.x=v*O,f.y=m*T,f.z=v*F,d.push(f.x,f.y,f.z),u.push(0,T,0),R.x=F*.5+.5,R.y=O*.5*T+.5,p.push(R.x,R.y),_++}for(let D=0;D<s;D++){let k=C+D,I=w+D;E===!0?h.push(I,I+1,k):h.push(I+1,I,k),x+=3}c.addGroup(g,x,E===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class n extends Ls{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ls=class n extends jn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],_=[],y=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let P=0;P<c;P++){let E=P*d-r;_.push(E,-b,0),y.push(0,0,1),m.push(P/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let P=b+c*g,E=b+c*(g+1),C=b+1+c*(g+1),R=b+1+c*g;p.push(P,E,R),p.push(E,C,R)}this.setIndex(p),this.setAttribute("position",new Ne(_,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class n extends jn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,p=new H,_=new ne;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let b=g+m,P=b,E=b+i+1,C=b+i+2,R=b+1;o.push(P,E,R),o.push(E,C,R)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xa=class n extends jn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new H,u=new H,p=[],_=[],y=[],m=[];for(let g=0;g<=i;g++){let b=[],P=g/i,E=a+P*o,C=t*Math.cos(E),R=Math.sqrt(t*t-C*C),f=0;g===0&&a===0?f=.5/e:g===i&&l===Math.PI&&(f=-.5/e);for(let x=0;x<=e;x++){let v=x/e,T=s+v*r;d.x=-R*Math.cos(T),d.y=C,d.z=R*Math.sin(T),_.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(v+f,1-P),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let P=h[g][b+1],E=h[g][b],C=h[g+1][b],R=h[g+1][b+1];(g!==0||a>0)&&p.push(P,E,R),(g!==i-1||l<Math.PI)&&p.push(E,C,R)}this.setIndex(p),this.setAttribute("position",new Ne(_,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var br=class n extends jn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new H,p=new H,_=new H;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let b=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(b),p.y=(t+e*Math.cos(m))*Math.sin(b),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),_.subVectors(p,u).normalize(),h.push(_.x,_.y,_.z),d.push(g/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,P=(s+1)*(y-1)+m,E=(s+1)*y+m;l.push(g,b,E),l.push(b,P,E)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ld(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function _n(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function ld(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $h(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var nf={clone:Bs,merge:_n},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends Ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ds=class extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var el=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function No(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-i;break;case ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,l=2*i-e;break;case ph:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(i-e)/(s-e),y=_*_,m=y*_,g=-u*m+2*u*y-u*_,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,P=(-1-p)*m+(1.5+p)*y+.5*_,E=p*m-p*y;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+b*a[c+C]+P*a[l+C]+E*a[d+C];return r}},sl=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},rl=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends cs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(i-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],g=p*u+_*2,b=d[g],P=d[g+1],E=t*u+_*2,C=h[E],R=h[E+1],f=Gm(i,e,b,C,s);r[_]=sf(f,y,P,R,m)}return r}};function sf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Vm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Gm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=sf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Vm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),No(t.settings)&&(i.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;No(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;No(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let _=0;_!==i;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Yo;var hs=class extends Xn{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ea;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}};ol.prototype.ValueTypeName="color";var ll=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}};ll.prototype.ValueTypeName="number";var cl=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Xn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ea;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new ul,dl=class{constructor(t){this.manager=t!==void 0?t:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new we,ud=new H,dd=new H,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uo=new H,Fo=new Nn,bi=new H,Sa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uo,Fo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Uo,Fo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new H,fd=new ne,pd=new ne,Tn=class extends Sa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,fd,pd),e.subVectors(pd,fd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ba=class extends Sa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mh=class extends fl{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var dr=-90,fr=1,wr=class extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(dr,fr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(dr,fr,t,e);r.layers=this.layers,this.add(r);let a=new Tn(dr,fr,t,e);a.layers=this.layers,this.add(a);let o=new Tn(dr,fr,t,e);o.layers=this.layers,this.add(o);let l=new Tn(dr,fr,t,e);l.layers=this.layers,this.add(l);let c=new Tn(dr,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},pl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",Hm=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Wm="[^"+qh.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Yh),$m=/(WCOD+)?/.source.replace("WCOD",Wm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Zm=new RegExp("^"+Xm+$m+qm+Ym+"$"),Jm=["material","materials","bones","map"],gh=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=gh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var md=new we,Ta=class{constructor(t,e,i=0,s=1/0){this.ray=new ca(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(t,e=!0,i=[]){return _h(t,this,i,e),i.sort(gd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)_h(t[s],this,i,e);return i.sort(gd),i}};function gd(n,t){return n.distance-t.distance}function _h(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)_h(r[a],t,e,!0)}}var tu=class tu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};tu.prototype.isMatrix2=!0;var xh=tu;function Zh(n,t,e,i){let s=Km(i);switch(e){case Bh:return n*t;case Sl:return n*t/s.components*s.byteLength;case bl:return n*t/s.components*s.byteLength;case fs:return n*t*2/s.components*s.byteLength;case wl:return n*t*2/s.components*s.byteLength;case kh:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case Tl:return n*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(n,16)*Math.max(t,8)/4;case El:case Rl:return Math.max(n,8)*Math.max(t,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ll:case La:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Da:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(n){switch(n){case Fn:case Nh:return{byteLength:1,components:1};case Rr:case Uh:case pi:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case fi:case yl:case ti:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Af(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qm(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){let _=d[u],y=d[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let y=d[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ENVMAP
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,j0=`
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform float backgroundBlurriness;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,M_=`#define PHONG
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
}`,S_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,E_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,I_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:a0,aomap_pars_fragment:o0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:v0,color_pars_vertex:M0,color_vertex:S0,common:b0,defaultnormal_vertex:w0,displacementmap_pars_vertex:T0,displacementmap_vertex:E0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:I0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:k0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:V0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:H0,lights_pars_begin:W0,lights_toon_fragment:$0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:j0,lights_fragment_maps:Q0,lights_fragment_end:tg,lightprobes_pars_fragment:eg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:ag,map_pars_fragment:og,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:_g,normal_fragment_maps:xg,normal_pars_fragment:yg,normal_pars_vertex:vg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Eg,opaque_fragment:Ag,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Ig,dithering_fragment:Pg,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:kg,skinning_pars_vertex:zg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Hg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:$g,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:Kg,worldpos_vertex:jg,background_vert:Qg,background_frag:t_,backgroundCube_vert:e_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:a_,distance_vert:o_,distance_frag:l_,equirect_vert:c_,equirect_frag:h_,linedashed_vert:u_,linedashed_frag:d_,meshbasic_vert:f_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:__,meshmatcap_frag:x_,meshnormal_vert:y_,meshnormal_frag:v_,meshphong_vert:M_,meshphong_frag:S_,meshphysical_vert:b_,meshphysical_frag:w_,meshtoon_vert:T_,meshtoon_frag:E_,points_vert:A_,points_frag:R_,shadow_vert:C_,shadow_frag:I_,sprite_vert:P_,sprite_frag:L_},wt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ii={basic:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:_n([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:_n([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:_n([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:_n([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:_n([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:_n([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:_n([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:_n([wt.lights,wt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ii.physical={uniforms:_n([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var ic={r:0,b:0,g:0},D_=new we,Rf=new qt;Rf.set(-1,0,0,0,1,0,0,0,1);function N_(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function p(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){let E=b.backgroundBlurriness>0;P=t.get(P,E)}return P}function _(b){let P=!1,E=p(b);E===null?m(a,o):E&&E.isColor&&(m(E,1),P=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,P){let E=p(P);E&&E.isCubeTexture?(c===void 0&&(c=new ln(new Un(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Bs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,R,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(P.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rf),c.material.toneMapped=ce.getTransfer(E.colorSpace)!==xe,(h!==E||d!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ln(new ls(2,2),new Ai({name:"BackgroundMaterial",uniforms:Bs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=ce.getTransfer(E.colorSpace)!==xe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,P){b.getRGB(ic,$h(n)),e.buffers.color.setClear(ic.r,ic.g,ic.b,P,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,P=1){a.set(b),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:_,addToRenderList:y,dispose:g}}function U_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(w,D,k,I,F){let O=!1,L=d(w,I,k,D);r!==L&&(r=L,c(r.object)),O=p(w,I,k,F),O&&_(w,I,k,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,E(w,D,k,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function d(w,D,k,I){let F=I.wireframe===!0,O=i[D.id];O===void 0&&(O={},i[D.id]=O);let L=w.isInstancedMesh===!0?w.id:0,Y=O[L];Y===void 0&&(Y={},O[L]=Y);let W=Y[k.id];W===void 0&&(W={},Y[k.id]=W);let j=W[F];return j===void 0&&(j=u(l()),W[F]=j),j}function u(w){let D=[],k=[],I=[];for(let F=0;F<e;F++)D[F]=0,k[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:I,object:w,attributes:{},index:null}}function p(w,D,k,I){let F=r.attributes,O=D.attributes,L=0,Y=k.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=F[W],St=O[W];if(St===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),rt===void 0||rt.attribute!==St||St&&rt.data!==St.data)return!0;L++}return r.attributesNum!==L||r.index!==I}function _(w,D,k,I){let F={},O=D.attributes,L=0,Y=k.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=O[W];rt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor));let St={};St.attribute=rt,rt&&rt.data&&(St.data=rt.data),F[W]=St,L++}r.attributes=F,r.attributesNum=L,r.index=I}function y(){let w=r.newAttributes;for(let D=0,k=w.length;D<k;D++)w[D]=0}function m(w){g(w,0)}function g(w,D){let k=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;k[w]=1,I[w]===0&&(n.enableVertexAttribArray(w),I[w]=1),F[w]!==D&&(n.vertexAttribDivisor(w,D),F[w]=D)}function b(){let w=r.newAttributes,D=r.enabledAttributes;for(let k=0,I=D.length;k<I;k++)D[k]!==w[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function P(w,D,k,I,F,O,L){L===!0?n.vertexAttribIPointer(w,D,k,F,O):n.vertexAttribPointer(w,D,k,I,F,O)}function E(w,D,k,I){y();let F=I.attributes,O=k.getAttributes(),L=D.defaultAttributeValues;for(let Y in O){let W=O[Y];if(W.location>=0){let j=F[Y];if(j===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){let rt=j.normalized,St=j.itemSize,Pt=t.get(j);if(Pt===void 0)continue;let Q=Pt.buffer,Mt=Pt.type,Et=Pt.bytesPerElement,Lt=Mt===n.INT||Mt===n.UNSIGNED_INT||j.gpuType===yl;if(j.isInterleavedBufferAttribute){let yt=j.data,$t=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ve=j.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ft=0;Ft<W.locationSize;Ft++)g(W.location+Ft,yt.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ft=0;Ft<W.locationSize;Ft++)m(W.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Ft=0;Ft<W.locationSize;Ft++)P(W.location+Ft,St/W.locationSize,Mt,rt,$t*Et,(Ve+St/W.locationSize*Ft)*Et,Lt)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)g(W.location+yt,j.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<W.locationSize;yt++)m(W.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let yt=0;yt<W.locationSize;yt++)P(W.location+yt,St/W.locationSize,Mt,rt,St*Et,St/W.locationSize*yt*Et,Lt)}}else if(L!==void 0){let rt=L[Y];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(W.location,rt);break;case 3:n.vertexAttrib3fv(W.location,rt);break;case 4:n.vertexAttrib4fv(W.location,rt);break;default:n.vertexAttrib1fv(W.location,rt)}}}}b()}function C(){v();for(let w in i){let D=i[w];for(let k in D){let I=D[k];for(let F in I){let O=I[F];for(let L in O)h(O[L].object),delete O[L];delete I[F]}}delete i[w]}}function R(w){if(i[w.id]===void 0)return;let D=i[w.id];for(let k in D){let I=D[k];for(let F in I){let O=I[F];for(let L in O)h(O[L].object),delete O[L];delete I[F]}}delete i[w.id]}function f(w){for(let D in i){let k=i[D];for(let I in k){let F=k[I];if(F[w.id]===void 0)continue;let O=F[w.id];for(let L in O)h(O[L].object),delete O[L];delete F[w.id]}}}function x(w){for(let D in i){let k=i[D],I=w.isInstancedMesh===!0?w.id:0,F=k[I];if(F!==void 0){for(let O in F){let L=F[O];for(let Y in L)h(L[Y].object),delete L[Y];delete F[O]}delete k[I],Object.keys(k).length===0&&delete i[D]}}}function v(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:x,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function F_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==mi&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let x=f===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Fn&&f!==ti&&!x&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:E,maxSamples:C,samples:R}}function B_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Hn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,P=b*4,E=g.clippingState||null;l.value=E,E=h(_,u,P,p);for(let C=0;C!==P;++C)E[C]=e[C];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let g=p+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let P=0,E=p;P!==y;++P,E+=4)a.copy(d[P]).applyMatrix4(b,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Oa=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Ns});r.uniforms.tEquirect.value=e;let a=new ln(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=En),new wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},af=256,k_=3,z_=20,Cf=256,If=16,V_=3,G_=new H,H_=new te,rc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wr(1,10,null),this._boxMesh=new ln(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=G_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(H_));let m=new wr(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(af,tf(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===Ar?this._setSize(t.image.length===0?af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=of(t,!1,!1),i=Math.log2(t)-k_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Fs||t.mapping===Ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=W_(),this._integrationMaterial=X_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/If);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-V_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Cf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function of(n,t,e){return new Oa(n,{minFilter:$i,generateMipmaps:t,type:pi,colorSpace:na,depthBuffer:e})}function Ba(n,t,e){return new Ai({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Rn,blending:Ns,depthTest:!1,depthWrite:!1})}function W_(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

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
	`)}function X_(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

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
	`)}function $_(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z_}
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
	`)}function lf(){return Ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cf(){return Ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===gl||p===_l)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Oa(_.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===gl||p===_l,y=p===Fs||p===Ar;if(_||y){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new rc(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return _&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new rc(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===gl?u.mapping=Fs:p===_l&&(u.mapping=Ar),u}function l(u){let p=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Y_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ta("WebGLRenderer: "+i+" extension not supported."),s}}}function Z_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(_){let y=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let b=y!==null?y.array.length:m.array.length/3-1,P=m.count>=65535?la:oa,E=new P(Math.ceil(b/3)*6,1),C=E.array;if(y!==null){let f=y.array;g=y.version;for(let x=0,v=0;x<b;x+=3){let T=f[x+0],w=f[x+1],D=f[x+2];C[v++]=T,C[v++]=w,C[v++]=w,C[v++]=D,C[v++]=D,C[v++]=T}}else{g=m.version;for(let f=0,x=0;f<b;f+=3){let v=f+0,T=f+1,w=f+2;C[x++]=v,C[x++]=T,C[x++]=T,C[x++]=w,C[x++]=w,C[x++]=v}}E.version=g;let R=r.get(_);R&&t.remove(R),r.set(_,E)}function u(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&d(_)}else d(_);return r.get(_)}function p(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function J_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j_(n,t,e){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],P=0;p===!0&&(P=1),_===!0&&(P=2),y===!0&&(P=3);let E=o.attributes.position.count*P,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let R=new Float32Array(E*C*4*d),f=new ra(R,E,C,d);f.type=ti,f.needsUpdate=!0;let x=P*4;for(let T=0;T<d;T++){let w=m[T],D=g[T],k=b[T],I=E*C*4*T;for(let F=0;F<w.count;F++){let O=F*x;p===!0&&(s.fromBufferAttribute(w,F),R[I+O+0]=s.x,R[I+O+1]=s.y,R[I+O+2]=s.z,R[I+O+3]=0),_===!0&&(s.fromBufferAttribute(D,F),R[I+O+4]=s.x,R[I+O+5]=s.y,R[I+O+6]=s.z,R[I+O+7]=0),y===!0&&(s.fromBufferAttribute(k,F),R[I+O+8]=s.x,R[I+O+9]=s.y,R[I+O+10]=s.z,R[I+O+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new ne(E,C)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Q_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var tx={[Eh]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ch]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function ex(n,t,e,i,s,r){let a=new Wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new jn;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ln(h,d),p=new ba(-1,1,1,-1,0,1),_=null,y=null,m=!1,g,b=null,P=[],E=!1;this.setSize=function(C,R){a.setSize(C,R),o!==null&&o.setSize(C,R),l!==null&&l.setSize(C,R);for(let f=0;f<P.length;f++){let x=P[f];x.setSize&&x.setSize(C,R)}},this.setEffects=function(C){P=C,E=P.length>0&&P[0].isRenderPass===!0;let R=a.width,f=a.height;P.length>0&&o===null&&(o=new Wn(R,f,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(R,f,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&P.some(v=>v.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Xi(R,f),r===!0&&(c.format=qi,c.type=Os)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let v=0;v<P.length;v++){let T=P[v];T.setSize&&T.setSize(R,f),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(C,R){if(m||C.toneMapping===Qn&&P.length===0)return!1;if(b=R,R!==null){let f=R.width,x=R.height;(a.width!==f||a.height!==x)&&this.setSize(f,x)}return E===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Qn,!0},this.hasRenderPass=function(){return E},this.end=function(C,R){C.toneMapping=g,m=!0;let f=a,x=o;for(let v=0;v<P.length;v++){let T=P[v];T.enabled!==!1&&(T.render(C,x,f,R),T.needsSwap!==!1&&(f=x,x=x===o?l:o))}if(_!==C.outputColorSpace||y!==C.toneMapping){_=C.outputColorSpace,y=C.toneMapping,d.defines={},ce.getTransfer(_)===xe&&(d.defines.SRGB_TRANSFER="");let v=tx[y];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=f.texture,C.setRenderTarget(b),C.render(u,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Pf=new An,Lf=new Xi(1,1),Df=new pa(1),Nf=new ra,Uf=new jo,Ff=new fa,hf=[],uf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function Ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function oc(n,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function ax(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),je(e,i)}}function ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;ff.set(i),n.uniformMatrix3fv(this.addr,!1,ff),je(e,i)}}function lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),je(e,i)}}function cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function lc(n){return n.version===0&&(n.compareFunction=Gh,n.needsUpdate=!0),n}function _x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=lc(Lf):r=Pf,e.setTexture2D(t||r,s)}function xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uf,s)}function yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=lc(Df):r=Ff,e.setTextureCube(t||r,s)}function vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nf,s)}function Mx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}function Sx(n,t){n.uniform1fv(this.addr,t)}function bx(n,t){let e=Ir(t,this.size,2);n.uniform2fv(this.addr,e)}function wx(n,t){let e=Ir(t,this.size,3);n.uniform3fv(this.addr,e)}function Tx(n,t){let e=Ir(t,this.size,4);n.uniform4fv(this.addr,e)}function Ex(n,t){let e=Ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ax(n,t){let e=Ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rx(n,t){let e=Ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cx(n,t){n.uniform1iv(this.addr,t)}function Ix(n,t){n.uniform2iv(this.addr,t)}function Px(n,t){n.uniform3iv(this.addr,t)}function Lx(n,t){n.uniform4iv(this.addr,t)}function Dx(n,t){n.uniform1uiv(this.addr,t)}function Nx(n,t){n.uniform2uiv(this.addr,t)}function Ux(n,t){n.uniform3uiv(this.addr,t)}function Fx(n,t){n.uniform4uiv(this.addr,t)}function Ox(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=lc(Lf):a=Pf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bx(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uf,r[a])}function kx(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lc(Df):a=Ff;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function zx(n,t,e){let i=this.cache,s=t.length,r=oc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nf,r[a])}function Vx(n){switch(n){case 5126:return Sx;case 35664:return bx;case 35665:return wx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return zx}}var iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}},su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vx(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},eu=/(\w+)(\])?(\[|\.)?/g;function mf(n,t){n.seq.push(t),n.map[t.id]=t}function Gx(n,t,e){let i=n.name,s=i.length;for(eu.lastIndex=0;;){let r=eu.exec(i),a=eu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mf(e,c===void 0?new iu(o,n,t):new su(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new ru(o),mf(e,d)),e=d}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Hx=37297,Wx=0;function Xx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var _f=new qt;function $x(n){ce._getMatrix(_f,ce.workingColorSpace,n);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xx(n.getShaderSource(t),o)}else return r}function qx(n,t){let e=$x(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[Eh]:"Linear",[Ah]:"Reinhard",[Rh]:"Cineon",[Ch]:"ACESFilmic",[Ph]:"AgX",[Lh]:"Neutral",[Ih]:"Custom"};function Zx(n,t){let e=Yx[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new H;function Jx(){ce.getLuminanceCoefficients(sc);let n=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function jx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Qx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Fa(n){return n!==""}function yf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(n){return n.replace(ty,ey)}function ey(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(n){return n.replace(ny,iy)}function iy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var sy={[Ea]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function ry(n){return sy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ay={[Ar]:"ENVMAP_MODE_REFRACTION"};function oy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ay[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ly={[Th]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function cy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ly[n.combine]||"ENVMAP_BLENDING_NONE"}function hy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ry(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oy(e),d=cy(e),u=Kx(e),p=jx(r),_=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(y=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),a=au(a),a=yf(a,e),a=vf(a,e),o=au(o),o=yf(o,e),o=vf(o,e),a=Mf(a),o=Mf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+y+a,P=g+m+o,E=gf(s,s.VERTEX_SHADER,b),C=gf(s,s.FRAGMENT_SHADER,P);s.attachShader(_,E),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(T){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(C)||"",I=w.trim(),F=D.trim(),O=k.trim(),L=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,C);else{let W=xf(s,E,"vertex"),j=xf(s,C,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+W+`
`+j)}else I!==""?Ht("WebGLProgram: Program Info Log:",I):(F===""||O==="")&&(Y=!1);Y&&(T.diagnostics={runnable:L,programLog:I,vertexShader:{log:F,prefix:y},fragmentShader:{log:O,prefix:m}})}s.deleteShader(E),s.deleteShader(C),f=new Cr(s,_),x=Qx(s,_)}let f;this.getUniforms=function(){return f===void 0&&R(this),f};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Hx)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=C,this}var uy=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lu(t),e.set(t,i)),i}},lu=class{constructor(t){this.id=uy++,this.code=t,this.usedTimes=0}};function dy(n){return n===fs||n===La||n===Da}function fy(n,t,e,i,s,r){let a=new yr,o=new ou,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,x,v,T,w,D){let k=T.fog,I=w.geometry,F=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,L=t.get(f.envMap||F,O),Y=u[f.type],W=i.precision;f.precision!==null&&(W=i.getMaxPrecision(f.precision),W!==f.precision&&Ht("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead."));let j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=j!==void 0?j.length:0,St=0;I.morphAttributes.position!==void 0&&(St=1),I.morphAttributes.normal!==void 0&&(St=2),I.morphAttributes.color!==void 0&&(St=3);let Pt,Q,Mt,Et;if(Y){let vt=Ii[Y];Pt=vt.vertexShader,Q=vt.fragmentShader}else{Pt=f.vertexShader,Q=f.fragmentShader;let vt=o.getVertexShaderStage(f),me=o.getFragmentShaderStage(f);o.update(f,vt,me),Mt=vt.id,Et=me.id}let Lt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),$t=w.isInstancedMesh===!0,Ve=w.isBatchedMesh===!0,Ft=!!f.map,re=!!f.matcap,pe=!!L,Kt=pe&&L.isPMREMTexture===!0,We=!!f.aoMap,Le=!!f.lightMap,nn=!!f.bumpMap&&f.wireframe===!1,Te=!!f.normalMap,In=!!f.displacementMap,_e=!!f.emissiveMap,un=!!f.metalnessMap,bn=!!f.roughnessMap,Pn=f.anisotropy>0,z=f.clearcoat>0,Ln=f.diffuseRoughness>0,Ce=f.dispersion>0,ve=f.retroreflectivity>0,xt=f.iridescence>0,Ge=f.sheen>0,Dt=f.transmission>0,Gt=Pn&&!!f.anisotropyMap,A=z&&!!f.clearcoatMap,M=z&&!!f.clearcoatNormalMap,q=z&&!!f.clearcoatRoughnessMap,lt=Ln&&!!f.diffuseRoughnessMap,it=xt&&!!f.iridescenceMap,ct=xt&&!!f.iridescenceThicknessMap,ut=Ge&&!!f.sheenColorMap,J=Ge&&!!f.sheenRoughnessMap,tt=!!f.specularMap,mt=!!f.specularColorMap,U=!!f.specularIntensityMap,nt=Dt&&!!f.transmissionMap,K=Dt&&!!f.thicknessMap,pt=!!f.gradientMap,ht=!!f.alphaMap,gt=f.alphaTest>0,Rt=!!f.alphaHash,Jt=!!f.extensions,ot=Qn;f.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Nt=Kt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Vt={shaderID:Y,shaderType:f.type,shaderName:f.name,vertexShader:Pt,fragmentShader:Q,defines:f.defines,customVertexShaderID:Mt,customFragmentShaderID:Et,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:Ve,batchingColor:Ve&&w._colorsTexture!==null,instancing:$t,instancingColor:$t&&w.instanceColor!==null,instancingMorph:$t&&w.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ft,matcap:re,envMap:pe,envMapMode:pe&&L.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Nt.length-1:null,envMapSize:Kt?Nt[0].width:null,aoMap:We,lightMap:Le,bumpMap:nn,normalMap:Te,displacementMap:In,emissiveMap:_e,normalMapObjectSpace:Te&&f.normalMapType===Gd,normalMapTangentSpace:Te&&f.normalMapType===nc,packedNormalMap:Te&&f.normalMapType===nc&&dy(f.normalMap.format),metalnessMap:un,roughnessMap:bn,anisotropy:Pn,anisotropyMap:Gt,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Ln,diffuseRoughnessMap:lt,dispersion:Ce,retroreflection:ve,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:Ge,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:tt,specularColorMap:mt,specularIntensityMap:U,transmission:Dt,transmissionMap:nt,thicknessMap:K,gradientMap:pt,opaque:f.transparent===!1&&f.blending===Er&&f.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:Rt,combine:f.combine,mapUv:Ft&&p(f.map.channel),aoMapUv:We&&p(f.aoMap.channel),lightMapUv:Le&&p(f.lightMap.channel),bumpMapUv:nn&&p(f.bumpMap.channel),normalMapUv:Te&&p(f.normalMap.channel),displacementMapUv:In&&p(f.displacementMap.channel),emissiveMapUv:_e&&p(f.emissiveMap.channel),metalnessMapUv:un&&p(f.metalnessMap.channel),roughnessMapUv:bn&&p(f.roughnessMap.channel),anisotropyMapUv:Gt&&p(f.anisotropyMap.channel),clearcoatMapUv:A&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(f.sheenRoughnessMap.channel),specularMapUv:tt&&p(f.specularMap.channel),specularColorMapUv:mt&&p(f.specularColorMap.channel),specularIntensityMapUv:U&&p(f.specularIntensityMap.channel),transmissionMapUv:nt&&p(f.transmissionMap.channel),thicknessMapUv:K&&p(f.thicknessMap.channel),alphaMapUv:ht&&p(f.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||Pn),vertexNormals:!!I.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!I.attributes.uv&&(Ft||ht),fog:!!k,useFog:f.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:St,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ft&&f.map.isVideoTexture===!0&&ce.getTransfer(f.map.colorSpace)===xe,decodeVideoTextureEmissive:_e&&f.emissiveMap.isVideoTexture===!0&&ce.getTransfer(f.emissiveMap.colorSpace)===xe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ri,flipSided:f.side===Rn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Jt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&f.extensions.multiDraw===!0||Ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function y(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)x.push(v),x.push(f.defines[v]);return f.isRawShaderMaterial===!1&&(m(x,f),g(x,f),x.push(n.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()}function m(f,x){f.push(x.precision),f.push(x.outputColorSpace),f.push(x.envMapMode),f.push(x.envMapPMREM),f.push(x.envMapMaxLod),f.push(x.envMapSize),f.push(x.mapUv),f.push(x.alphaMapUv),f.push(x.lightMapUv),f.push(x.aoMapUv),f.push(x.bumpMapUv),f.push(x.normalMapUv),f.push(x.displacementMapUv),f.push(x.emissiveMapUv),f.push(x.metalnessMapUv),f.push(x.roughnessMapUv),f.push(x.anisotropyMapUv),f.push(x.clearcoatMapUv),f.push(x.clearcoatNormalMapUv),f.push(x.clearcoatRoughnessMapUv),f.push(x.diffuseRoughnessMapUv),f.push(x.iridescenceMapUv),f.push(x.iridescenceThicknessMapUv),f.push(x.sheenColorMapUv),f.push(x.sheenRoughnessMapUv),f.push(x.specularMapUv),f.push(x.specularColorMapUv),f.push(x.specularIntensityMapUv),f.push(x.transmissionMapUv),f.push(x.thicknessMapUv),f.push(x.combine),f.push(x.fogExp2),f.push(x.sizeAttenuation),f.push(x.morphTargetsCount),f.push(x.numSunLights),f.push(x.numDirLights),f.push(x.numPointLights),f.push(x.numSpotLights),f.push(x.numSpotLightMaps),f.push(x.numHemiLights),f.push(x.numRectAreaLights),f.push(x.numSunLightShadows),f.push(x.numDirLightShadows),f.push(x.numPointLightShadows),f.push(x.numSpotLightShadows),f.push(x.numSpotLightShadowsWithMaps),f.push(x.numLightProbes),f.push(x.numLightProbeGrids),f.push(x.shadowMapType),f.push(x.toneMapping),f.push(x.numClippingPlanes),f.push(x.numClipIntersection),f.push(x.depthPacking)}function g(f,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function b(f){let x=u[f.type],v;if(x){let T=Ii[x];v=nf.clone(T.uniforms)}else v=f.uniforms;return v}function P(f,x){let v=h.get(x);return v!==void 0?++v.usedTimes:(v=new hy(n,x,f,s),c.push(v),h.set(x,v)),v}function E(f){if(--f.usedTimes===0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function C(f){o.remove(f)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:P,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:R}}function py(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function my(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function bf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,y,m,g){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},n[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=_,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,p,_,y,m,g,b){b.reversedDepth===!0&&(m=-m);let P=o(u,p,_,y,m,g);_.transmission>0?i.push(P):_.transparent===!0?s.push(P):e.push(P)}function c(u,p,_,y,m,g){let b=o(u,p,_,y,m,g);_.transmission>0?i.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||my),i.length>1&&i.sort(p||bf),s.length>1&&s.sort(p||bf)}function d(){for(let u=t,p=n.length;u<p;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function gy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new wf,n.set(i,[a])):s>=r.length?(a=new wf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var yy=0;function vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function My(n){let t=new _y,e=xy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new we,a=new we;function o(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,_=0,y=0,m=0,g=0,b=0,P=0,E=0,C=0,R=0,f=0,x=0,v=0,T=0;c.sort(vy);for(let D=0,k=c.length;D<k;D++){let I=c[D],F=I.color,O=I.intensity,L=I.distance,Y=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===fs?Y=I.shadow.map.texture:Y=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*O,d+=F.g*O,u+=F.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],O);T++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,rt=e.get(I);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[_]=rt,i.sunShadowMap[_]=Y;let St=j.getViewportCount();for(let Pt=0;Pt<St;Pt++)i.sunShadowMatrix[y+Pt]=j.getMatrix(Pt),i.sunShadowCascade[y+Pt]=j._cascadeData[Pt];y+=St,_++}i.sun[p]=W,p++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,rt=e.get(I);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,i.directionalShadow[m]=rt,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=I.shadow.matrix,C++}i.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(F).multiplyScalar(O),W.distance=L,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[b]=W;let j=I.shadow;if(I.map&&(i.spotLightMap[x]=I.map,x++,j.updateMatrices(I),I.castShadow&&v++),i.spotLightMatrix[b]=j.matrix,I.castShadow){let rt=e.get(I);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,i.spotShadow[b]=rt,i.spotShadowMap[b]=Y,f++}b++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(F).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[P]=W,P++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let j=I.shadow,rt=e.get(I);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,rt.shadowCameraNear=j.camera.near,rt.shadowCameraFar=j.camera.far,i.pointShadow[g]=rt,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=I.shadow.matrix,R++}i.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[E]=W,E++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let w=i.hash;(w.sunLength!==p||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==b||w.rectAreaLength!==P||w.hemiLength!==E||w.numSunShadows!==_||w.numDirectionalShadows!==C||w.numPointShadows!==R||w.numSpotShadows!==f||w.numSpotMaps!==x||w.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=P,i.point.length=g,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+x-v,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,w.sunLength=p,w.directionalLength=m,w.pointLength=g,w.spotLength=b,w.rectAreaLength=P,w.hemiLength=E,w.numSunShadows=_,w.numDirectionalShadows=C,w.numPointShadows=R,w.numSpotShadows=f,w.numSpotMaps=x,w.numLightProbes=T,i.version=yy++)}function l(c,h){let d=0,u=0,p=0,_=0,y=0,m=0,g=h.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let E=c[b];if(E.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),d++}else if(E.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(E.isSpotLight){let C=i.spot[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),_++}else if(E.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Tf(n){let t=new My(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tf(n),t.set(s,[o])):r>=a.length?(o=new Tf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`,Ty=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ey=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ef=new we,Ua=new H,nu=new H;function Ay(n,t,e){let i=new os,s=new ne,r=new ne,a=new Ue,o=new el,l=new nl,c={},h=e.maxTextureSize,d={[ds]:Rn,[Rn]:ds,[Ri]:Ri},u=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:by,fragmentShader:wy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new jn;_.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ln(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let g=this.type;this.render=function(R,f,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===yd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let v=n.getRenderTarget(),T=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ns),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=g!==this.type;k&&f.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=R.length;I<F;I++){let O=R[I],L=O.shadow;if(L===void 0){Ht("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Y=L.getFrameExtents();s.multiply(Y),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,L.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=W,L.map===null||k===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Tr){if(O.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Wn(s.x,s.y,{format:fs,type:pi,minFilter:En,magFilter:En,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new Xi(s.x,s.y,ti),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=Wi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=an,L.map.depthTexture.magFilter=an}else O.isPointLight?(L.map=new Oa(s.x),L.map.depthTexture=new pa(s.x,fi)):(L.map=new Wn(s.x,s.y),L.map.depthTexture=new Xi(s.x,s.y,fi)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=Wi,this.type===Ea?(L.map.depthTexture.compareFunction=W?Vh:zh,L.map.depthTexture.minFilter=En,L.map.depthTexture.magFilter=En):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=an,L.map.depthTexture.magFilter=an);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let j=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();O.isPointLight!==!0&&L.updateMatrices(O,x);let rt=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:x.layers;for(let St=0;St<j;St++){let Pt=L.getCamera(St);if(O.isPointLight){let Q=L.camera,Mt=L.matrix,Et=O.distance||Q.far;Et!==Q.far&&(Q.far=Et,Q.updateProjectionMatrix()),Ua.setFromMatrixPosition(O.matrixWorld),Q.position.copy(Ua),nu.copy(Q.position),nu.add(Ty[St]),Q.up.copy(Ey[St]),Q.lookAt(nu),Q.updateMatrixWorld(),Mt.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Ef.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Ef,Q.coordinateSystem,Q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,St),n.clear();else{St===0&&(n.setRenderTarget(L.map),n.clear());let Q=L.getViewport(St);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(a)}i=L.getFrustum(St),E(f,x,Pt,O,rt,this.type)}L.isPointLightShadow!==!0&&this.type===Tr&&b(L,x),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(v,T,w)};function b(R,f){let x=t.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Wn(s.x,s.y,{format:fs,type:pi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(f,null,x,u,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(f,null,x,p,y,null)}function P(R,f,x,v){let T=null,w=x.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)T=w;else if(T=x.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=T.uuid,k=f.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let F=I[k];F===void 0&&(F=T.clone(),I[k]=F,f.addEventListener("dispose",C)),T=F}if(T.visible=f.visible,T.wireframe=f.wireframe,v===Tr?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:d[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=n.properties.get(T);D.light=x}return T}function E(R,f,x,v,T,w){if(R.visible===!1)return;if(R.layers.test(T)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Tr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,R.matrixWorld);let I=t.update(R),F=R.material;if(Array.isArray(F)){let O=I.groups;for(let L=0,Y=O.length;L<Y;L++){let W=O[L],j=F[W.materialIndex];if(j&&j.visible){let rt=P(R,j,v,w);R.onBeforeShadow(n,R,f,x,I,rt,W),n.renderBufferDirect(x,null,I,rt,R,W),R.onAfterShadow(n,R,f,x,I,rt,W)}}}else if(F.visible){let O=P(R,F,v,w);R.onBeforeShadow(n,R,f,x,I,O,null),n.renderBufferDirect(x,null,I,O,R,null),R.onAfterShadow(n,R,f,x,I,O,null)}}let k=R.children;for(let I=0,F=k.length;I<F;I++)E(k[I],f,x,v,T,w)}function C(R){R.target.removeEventListener("dispose",C);for(let x in c){let v=c[x],T=R.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function Ry(n,t){function e(){let U=!1,nt=new Ue,K=null,pt=new Ue(0,0,0,0);return{setMask:function(ht){K!==ht&&!U&&(n.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){U=ht},setClear:function(ht,gt,Rt,Jt,ot){ot===!0&&(ht*=Jt,gt*=Jt,Rt*=Jt),nt.set(ht,gt,Rt,Jt),pt.equals(nt)===!1&&(n.clearColor(ht,gt,Rt,Jt),pt.copy(nt))},reset:function(){U=!1,K=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,nt=!1,K=null,pt=null,ht=null;return{setReversed:function(gt){if(nt!==gt){let Rt=t.get("EXT_clip_control");gt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),nt=gt;let Jt=ht;ht=null,this.setClear(Jt)}},getReversed:function(){return nt},setTest:function(gt){gt?yt(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(gt){K!==gt&&!U&&(n.depthMask(gt),K=gt)},setFunc:function(gt){if(nt&&(gt=Qd[gt]),pt!==gt){switch(gt){case ko:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Go:n.depthFunc(n.EQUAL);break;case Ho:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case Xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=gt}},setLocked:function(gt){U=gt},setClear:function(gt){ht!==gt&&(ht=gt,nt&&(gt=1-gt),n.clearDepth(gt))},reset:function(){U=!1,K=null,pt=null,ht=null,nt=!1}}}function s(){let U=!1,nt=null,K=null,pt=null,ht=null,gt=null,Rt=null,Jt=null,ot=null;return{setTest:function(Nt){U||(Nt?yt(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Nt){nt!==Nt&&!U&&(n.stencilMask(Nt),nt=Nt)},setFunc:function(Nt,Vt,vt){(K!==Nt||pt!==Vt||ht!==vt)&&(n.stencilFunc(Nt,Vt,vt),K=Nt,pt=Vt,ht=vt)},setOp:function(Nt,Vt,vt){(gt!==Nt||Rt!==Vt||Jt!==vt)&&(n.stencilOp(Nt,Vt,vt),gt=Nt,Rt=Vt,Jt=vt)},setLocked:function(Nt){U=Nt},setClear:function(Nt){ot!==Nt&&(n.clearStencil(Nt),ot=Nt)},reset:function(){U=!1,nt=null,K=null,pt=null,ht=null,gt=null,Rt=null,Jt=null,ot=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,_=[],y=null,m=!1,g=null,b=null,P=null,E=null,C=null,R=null,f=null,x=new te(0,0,0),v=0,T=!1,w=null,D=null,k=null,I=null,F=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Y=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),L=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),L=Y>=2);let j=null,rt={},St=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Q=new Ue().fromArray(St),Mt=new Ue().fromArray(Pt);function Et(U,nt,K,pt){let ht=new Uint8Array(4),gt=n.createTexture();n.bindTexture(U,gt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<K;Rt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(nt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return gt}let Lt={};Lt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(mr),nn(!1),Te(yh),yt(n.CULL_FACE),We(Ns);function yt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function $t(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ve(U,nt){return u[U]!==nt?(n.bindFramebuffer(U,nt),u[U]=nt,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ft(U,nt){let K=_,pt=!1;if(U){K=p.get(nt),K===void 0&&(K=[],p.set(nt,K));let ht=U.textures;if(K.length!==ht.length||K[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Rt=ht.length;gt<Rt;gt++)K[gt]=n.COLOR_ATTACHMENT0+gt;K.length=ht.length,pt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,pt=!0);pt&&n.drawBuffers(K)}function re(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let pe={[Us]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[Sd]:n.FUNC_REVERSE_SUBTRACT};pe[bd]=n.MIN,pe[wd]=n.MAX;let Kt={[Td]:n.ZERO,[Ed]:n.ONE,[Ad]:n.SRC_COLOR,[bh]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Pd]:n.DST_COLOR,[Cd]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[wh]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Nd]:n.CONSTANT_COLOR,[Ud]:n.ONE_MINUS_CONSTANT_COLOR,[Fd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function We(U,nt,K,pt,ht,gt,Rt,Jt,ot,Nt){if(U===Ns){m===!0&&($t(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),U!==vd){if(U!==g||Nt!==T){if((b!==Us||C!==Us)&&(n.blendEquation(n.FUNC_ADD),b=Us,C=Us),Nt)switch(U){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",U);break}else switch(U){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",U);break}P=null,E=null,R=null,f=null,x.set(0,0,0),v=0,g=U,T=Nt}return}ht=ht||nt,gt=gt||K,Rt=Rt||pt,(nt!==b||ht!==C)&&(n.blendEquationSeparate(pe[nt],pe[ht]),b=nt,C=ht),(K!==P||pt!==E||gt!==R||Rt!==f)&&(n.blendFuncSeparate(Kt[K],Kt[pt],Kt[gt],Kt[Rt]),P=K,E=pt,R=gt,f=Rt),(Jt.equals(x)===!1||ot!==v)&&(n.blendColor(Jt.r,Jt.g,Jt.b,ot),x.copy(Jt),v=ot),g=U,T=!1}function Le(U,nt){U.side===Ri?$t(n.CULL_FACE):yt(n.CULL_FACE);let K=U.side===Rn;nt&&(K=!K),nn(K),U.blending===Er&&U.transparent===!1?We(Ns):We(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function nn(U){w!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),w=U)}function Te(U){U!==_d?(yt(n.CULL_FACE),U!==D&&(U===yh?n.cullFace(n.BACK):U===xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),D=U}function In(U){U!==k&&(L&&n.lineWidth(U),k=U)}function _e(U,nt,K){U?(yt(n.POLYGON_OFFSET_FILL),(I!==nt||F!==K)&&(I=nt,F=K,a.getReversed()&&(nt=-nt,K=-K),n.polygonOffset(nt,K))):$t(n.POLYGON_OFFSET_FILL)}function un(U){U?yt(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function bn(U){U===void 0&&(U=n.TEXTURE0+O-1),j!==U&&(n.activeTexture(U),j=U)}function Pn(U,nt,K){K===void 0&&(j===null?K=n.TEXTURE0+O-1:K=j);let pt=rt[K];pt===void 0&&(pt={type:void 0,texture:void 0},rt[K]=pt),(pt.type!==U||pt.texture!==nt)&&(j!==K&&(n.activeTexture(K),j=K),n.bindTexture(U,nt||Lt[U]),pt.type=U,pt.texture=nt)}function z(){let U=rt[j];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ln(){try{n.compressedTexImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Ce(){try{n.compressedTexImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function ve(){try{n.texSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function xt(){try{n.texSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Gt(){try{n.texStorage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function M(){try{n.texImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function lt(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function it(U,nt){d[U]!==nt&&(n.pixelStorei(U,nt),d[U]=nt)}function ct(U){Q.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function ut(U){Mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Mt.copy(U))}function J(U,nt){let K=c.get(nt);K===void 0&&(K=new WeakMap,c.set(nt,K));let pt=K.get(U);pt===void 0&&(pt=n.getUniformBlockIndex(nt,U.name),n.uniformBlockBinding(nt,pt,pt),K.set(U,pt))}function tt(U,nt,K){let ht=c.get(nt).get(U);l[ht]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ht,K),l[ht]=K)}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,rt={},u={},l={},p=new WeakMap,_=[],y=null,m=!1,g=null,b=null,P=null,E=null,C=null,R=null,f=null,x=new te(0,0,0),v=0,T=!1,w=null,D=null,k=null,I=null,F=null,Q.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:$t,bindFramebuffer:Ve,drawBuffers:Ft,useProgram:re,setBlending:We,setMaterial:Le,setFlipSided:nn,setCullFace:Te,setLineWidth:In,setPolygonOffset:_e,setScissorTest:un,activeTexture:bn,bindTexture:Pn,unbindTexture:z,compressedTexImage2D:Ln,compressedTexImage3D:Ce,texImage2D:M,texImage3D:q,pixelStorei:it,getParameter:lt,updateUBOMapping:J,uniformBlockBinding:tt,texStorage2D:Gt,texStorage3D:A,texSubImage2D:ve,texSubImage3D:xt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Dt,scissor:ct,viewport:ut,reset:mt}}function Cy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,d=new Set,u,p=new WeakMap,_=new Set,y=new FinalizationRegistry(A=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):sa("canvas")}function b(A,M,q){let lt=1,it=Gt(A);if((it.width>q||it.height>q)&&(lt=q/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(lt*it.width),ut=Math.floor(lt*it.height);u===void 0&&(u=g(ct,ut));let J=M?g(ct,ut):u;return J.width=ct,J.height=ut,J.getContext("2d").drawImage(A,0,0,ct,ut),Ht("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ct+"x"+ut+")."),J}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function P(A){return A.generateMipmaps}function E(A){n.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(A,M,q,lt,it,ct=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;lt&&(ut=t.get("EXT_texture_norm16"),ut||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(q===n.FLOAT&&(J=n.R32F),q===n.HALF_FLOAT&&(J=n.R16F),q===n.UNSIGNED_BYTE&&(J=n.R8),q===n.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),q===n.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.R8UI),q===n.UNSIGNED_SHORT&&(J=n.R16UI),q===n.UNSIGNED_INT&&(J=n.R32UI),q===n.BYTE&&(J=n.R8I),q===n.SHORT&&(J=n.R16I),q===n.INT&&(J=n.R32I)),M===n.RG&&(q===n.FLOAT&&(J=n.RG32F),q===n.HALF_FLOAT&&(J=n.RG16F),q===n.UNSIGNED_BYTE&&(J=n.RG8),q===n.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),q===n.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RG8UI),q===n.UNSIGNED_SHORT&&(J=n.RG16UI),q===n.UNSIGNED_INT&&(J=n.RG32UI),q===n.BYTE&&(J=n.RG8I),q===n.SHORT&&(J=n.RG16I),q===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGB8UI),q===n.UNSIGNED_SHORT&&(J=n.RGB16UI),q===n.UNSIGNED_INT&&(J=n.RGB32UI),q===n.BYTE&&(J=n.RGB8I),q===n.SHORT&&(J=n.RGB16I),q===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),q===n.UNSIGNED_INT&&(J=n.RGBA32UI),q===n.BYTE&&(J=n.RGBA8I),q===n.SHORT&&(J=n.RGBA16I),q===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),q===n.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let tt=ct?ia:ce.getTransfer(it);q===n.FLOAT&&(J=n.RGBA32F),q===n.HALF_FLOAT&&(J=n.RGBA16F),q===n.UNSIGNED_BYTE&&(J=tt===xe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),q===n.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function f(A,M){let q;return A?M===null||M===fi||M===Os?q=n.DEPTH24_STENCIL8:M===ti?q=n.DEPTH32F_STENCIL8:M===Rr&&(q=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===Os?q=n.DEPTH_COMPONENT24:M===ti?q=n.DEPTH_COMPONENT32F:M===Rr&&(q=n.DEPTH_COMPONENT16),q}function x(A,M){return P(A)===!0||A.isFramebufferTexture&&A.minFilter!==an&&A.minFilter!==En?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function v(A){let M=new WeakRef(A);i.get(A).__ref=M,_.add(M),y.register(A,M,M)}function T(A){let M=i.get(A).__ref;M!==void 0&&(_.delete(M),y.unregister(M))}function w(A){k(A.target)}function D(A){I(A.target)}function k(A){A.removeEventListener("dispose",w),T(A),O(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function I(A){A.removeEventListener("dispose",D),T(A),Y(A)}function F(){for(let A of _){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):k(M))}_.clear(),d.clear()}function O(A){let M=i.get(A);if(M.__webglInit===void 0)return;let q=A.source,lt=p.get(q);if(lt){let it=lt[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&L(A),Object.keys(lt).length===0&&p.delete(q)}i.remove(A)}function L(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let q=A.source,lt=p.get(q);delete lt[M.__cacheKey],a.memory.textures--}function Y(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=A.depthTexture;if(q&&q.renderTarget===A&&k(q),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let ct=0;ct<M.__webglFramebuffer[it].length;ct++)n.deleteFramebuffer(M.__webglFramebuffer[it][ct]);else n.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)n.deleteFramebuffer(M.__webglFramebuffer[it]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let lt=A.textures;for(let it=0,ct=lt.length;it<ct;it++){let ut=i.get(lt[it]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(lt[it])}i.remove(A)}let W=0;function j(){W=0}function rt(){return W}function St(A){W=A}function Pt(){let A=W;return A>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Mt(A,M){let q=i.get(A);if(A.isVideoTexture&&Ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let lt=A.image;if(lt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(q,A,M);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function Et(A,M){let q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Le(q,A,M);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function Lt(A,M){let q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Le(q,A,M);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function yt(A,M){let q=i.get(A);if(A.version>0&&q.__version!==A.version){nn(q,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let $t={[$o]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[qo]:n.MIRRORED_REPEAT},Ve={[an]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Ft={[Wd]:n.NEVER,[Gh]:n.ALWAYS,[Xd]:n.LESS,[zh]:n.LEQUAL,[$d]:n.EQUAL,[Vh]:n.GEQUAL,[qd]:n.GREATER,[Yd]:n.NOTEQUAL};function re(A,M){if(M.type===ti&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===En||M.magFilter===xl||M.magFilter===Aa||M.magFilter===$i||M.minFilter===En||M.minFilter===xl||M.minFilter===Aa||M.minFilter===$i)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,$t[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,$t[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,$t[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ve[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ve[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==Aa&&M.minFilter!==$i||M.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function pe(A,M){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",w),v(M));let lt=M.source,it=p.get(lt);it===void 0&&(it={},p.set(lt,it));let ct=Q(M);if(ct!==A.__cacheKey){it[ct]===void 0&&(it[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),it[ct].usedTimes++;let ut=it[A.__cacheKey];ut!==void 0&&(it[A.__cacheKey].usedTimes--,ut.usedTimes===0&&L(M)),A.__cacheKey=ct,A.__webglTexture=it[ct].texture}return q}function Kt(A,M,q){return Math.floor(Math.floor(A/q)/M)}function We(A,M,q,lt){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,lt,M.data);else{ct.sort((U,nt)=>U.start-nt.start);let ut=0;for(let U=1;U<ct.length;U++){let nt=ct[ut],K=ct[U],pt=nt.start+nt.count,ht=Kt(K.start,M.width,4),gt=Kt(nt.start,M.width,4);K.start<=pt+1&&ht===gt&&Kt(K.start+K.count-1,M.width,4)===ht?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++ut,ct[ut]=K)}ct.length=ut+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let U=0,nt=ct.length;U<nt;U++){let K=ct[U],pt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),gt=pt%M.width,Rt=Math.floor(pt/M.width),Jt=ht,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,gt,Rt,Jt,ot,q,lt,M.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function Le(A,M,q){let lt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=n.TEXTURE_3D);let it=pe(A,M),ct=M.source;e.bindTexture(lt,A.__webglTexture,n.TEXTURE0+q);let ut=i.get(ct);if(ct.version!==ut.__version||it===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ot=ce.getPrimaries(ce.workingColorSpace),Nt=M.colorSpace===Yi?null:ce.getPrimaries(M.colorSpace),Vt=M.colorSpace===Yi||ot===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=b(M.image,!1,s.maxTextureSize);tt=Dt(M,tt);let mt=r.convert(M.format,M.colorSpace),U=r.convert(M.type),nt=R(M.internalFormat,mt,U,M.normalized,M.colorSpace,M.isVideoTexture);re(lt,M);let K,pt=M.mipmaps,ht=M.isVideoTexture!==!0,gt=ut.__version===void 0||it===!0,Rt=ct.dataReady,Jt=x(M,tt);if(M.isDepthTexture)nt=f(M.format===qi,M.type),gt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,nt,tt.width,tt.height,0,mt,U,null));else if(M.isDataTexture)if(pt.length>0){ht&&gt&&e.texStorage2D(n.TEXTURE_2D,Jt,nt,pt[0].width,pt[0].height);for(let ot=0,Nt=pt.length;ot<Nt;ot++)K=pt[ot],ht?Rt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,U,K.data):e.texImage2D(n.TEXTURE_2D,ot,nt,K.width,K.height,0,mt,U,K.data);M.generateMipmaps=!1}else ht?(gt&&e.texStorage2D(n.TEXTURE_2D,Jt,nt,tt.width,tt.height),Rt&&We(M,tt,mt,U)):e.texImage2D(n.TEXTURE_2D,0,nt,tt.width,tt.height,0,mt,U,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,nt,pt[0].width,pt[0].height,tt.depth);for(let ot=0,Nt=pt.length;ot<Nt;ot++)if(K=pt[ot],M.format!==mi)if(mt!==null)if(ht){if(Rt)if(M.layerUpdates.size>0){let Vt=Zh(K.width,K.height,M.format,M.type);for(let vt of M.layerUpdates){let me=K.data.subarray(vt*Vt/K.data.BYTES_PER_ELEMENT,(vt+1)*Vt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,vt,K.width,K.height,1,mt,me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,tt.depth,mt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,nt,K.width,K.height,tt.depth,0,K.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,tt.depth,mt,U,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,nt,K.width,K.height,tt.depth,0,mt,U,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ht&&gt&&e.texStorage2D(n.TEXTURE_2D,Jt,nt,pt[0].width,pt[0].height);for(let ot=0,Nt=pt.length;ot<Nt;ot++)K=pt[ot],M.format!==mi?mt!==null?ht?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,nt,K.width,K.height,0,K.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Rt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,U,K.data):e.texImage2D(n.TEXTURE_2D,ot,nt,K.width,K.height,0,mt,U,K.data)}else if(M.isDataArrayTexture)if(ht){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,nt,tt.width,tt.height,tt.depth),Rt)if(M.layerUpdates.size>0){let ot=Zh(tt.width,tt.height,M.format,M.type);for(let Nt of M.layerUpdates){let Vt=tt.data.subarray(Nt*ot/tt.data.BYTES_PER_ELEMENT,(Nt+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,tt.width,tt.height,1,mt,U,Vt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,U,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,mt,U,tt.data);else if(M.isData3DTexture)ht?(gt&&e.texStorage3D(n.TEXTURE_3D,Jt,nt,tt.width,tt.height,tt.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,U,tt.data)):e.texImage3D(n.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,mt,U,tt.data);else if(M.isFramebufferTexture){if(gt)if(ht)e.texStorage2D(n.TEXTURE_2D,Jt,nt,tt.width,tt.height);else{let ot=tt.width,Nt=tt.height;for(let Vt=0;Vt<Jt;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,nt,ot,Nt,0,mt,U,null),ot>>=1,Nt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ot=n.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),tt.parentNode!==ot){ot.appendChild(tt),d.add(M),ot.onpaint=Nt=>{let Vt=Nt.changedElements;for(let vt of d)Vt.includes(vt.image)&&(vt.needsUpdate=!0)},ot.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,tt);else{let Vt=n.RGBA,vt=n.RGBA,me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Vt,vt,me,tt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ht&&gt){let ot=Gt(pt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,nt,ot.width,ot.height)}for(let ot=0,Nt=pt.length;ot<Nt;ot++)K=pt[ot],ht?Rt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt,U,K):e.texImage2D(n.TEXTURE_2D,ot,nt,mt,U,K);M.generateMipmaps=!1}else if(ht){if(gt){let ot=Gt(tt);e.texStorage2D(n.TEXTURE_2D,Jt,nt,ot.width,ot.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,U,tt)}else e.texImage2D(n.TEXTURE_2D,0,nt,mt,U,tt);P(M)&&M.mipmapsAutoUpdate===!0&&E(lt),ut.__version=ct.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function nn(A,M,q){if(M.image.length!==6)return;let lt=pe(A,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+q);let ct=i.get(it);if(it.version!==ct.__version||lt===!0){e.activeTexture(n.TEXTURE0+q);let ut=ce.getPrimaries(ce.workingColorSpace),J=M.colorSpace===Yi?null:ce.getPrimaries(M.colorSpace),tt=M.colorSpace===Yi||ut===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,nt=[];for(let vt=0;vt<6;vt++)!mt&&!U?nt[vt]=b(M.image[vt],!0,s.maxCubemapSize):nt[vt]=U?M.image[vt].image:M.image[vt],nt[vt]=Dt(M,nt[vt]);let K=nt[0],pt=r.convert(M.format,M.colorSpace),ht=r.convert(M.type),gt=R(M.internalFormat,pt,ht,M.normalized,M.colorSpace),Rt=M.isVideoTexture!==!0,Jt=ct.__version===void 0||lt===!0,ot=it.dataReady,Nt=x(M,K);re(n.TEXTURE_CUBE_MAP,M);let Vt;if(M.isDepthTexture){if(gt=f(M.format===qi,M.type),Jt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,K.width,K.height,0,pt,ht,null)}else if(mt){Rt&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,gt,K.width,K.height);for(let vt=0;vt<6;vt++){Vt=nt[vt].mipmaps;for(let me=0;me<Vt.length;me++){let fe=Vt[me];M.format!==mi?pt!==null?Rt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,0,0,fe.width,fe.height,pt,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,gt,fe.width,fe.height,0,fe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,0,0,fe.width,fe.height,pt,ht,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,gt,fe.width,fe.height,0,pt,ht,fe.data)}}}else{if(Vt=M.mipmaps,Rt&&Jt){Vt.length>0&&Nt++;let vt=Gt(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(U){Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt[vt].width,nt[vt].height,pt,ht,nt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,nt[vt].width,nt[vt].height,0,pt,ht,nt[vt].data);for(let me=0;me<Vt.length;me++){let Dn=Vt[me].image[vt].image;Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,0,0,Dn.width,Dn.height,pt,ht,Dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,gt,Dn.width,Dn.height,0,pt,ht,Dn.data)}}else{Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,pt,ht,nt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,pt,ht,nt[vt]);for(let me=0;me<Vt.length;me++){let fe=Vt[me];Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,0,0,pt,ht,fe.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,gt,pt,ht,fe.image[vt])}}}P(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ct.__version=it.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Te(A,M,q,lt,it,ct){let ut=r.convert(q.format,q.colorSpace),J=r.convert(q.type),tt=R(q.internalFormat,ut,J,q.normalized,q.colorSpace),mt=i.get(M),U=i.get(q);if(U.__renderTarget=M,!mt.__hasExternalTextures){let nt=Math.max(1,M.width>>ct),K=Math.max(1,M.height>>ct);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,ct,tt,nt,K,M.depth,0,ut,J,null):e.texImage2D(it,ct,tt,nt,K,0,ut,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),xt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,it,U.__webglTexture,0,ve(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,it,U.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function In(A,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let lt=M.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,ct=f(M.stencilBuffer,it),ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(M),ct,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(M),ct,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ct,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,A)}else{let lt=M.textures;for(let it=0;it<lt.length;it++){let ct=lt[it],ut=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),tt=R(ct.internalFormat,ut,J,ct.normalized,ct.colorSpace);xt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(M),tt,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(M),tt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,tt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(A,M,q){let lt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(M.depthTexture);it.__renderTarget=M;let ct=lt?M.depthTexture.image[0]:M.depthTexture.image;(!it.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),lt?yt(M.depthTexture,0):Mt(M.depthTexture,0);let ut=it.__webglTexture,J=ve(M),tt=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,mt=M.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Wi)xt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,ut,0);else if(M.depthTexture.format===qi)xt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(A){let M=i.get(A),q=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let lt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),lt){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=lt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)_e(M.__webglFramebuffer[lt],A,lt);else A.texture.mipmaps.length>0?_e(M.__webglFramebuffer[0],A,0):_e(M.__webglFramebuffer,A,0);else if(q){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]===void 0)M.__webglDepthbuffer[lt]=n.createRenderbuffer(),In(M.__webglDepthbuffer[lt],A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),In(M.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(A,M,q){let lt=i.get(A);M!==void 0&&Te(lt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&un(A)}function Pn(A){let M=A.texture,q=i.get(A),lt=i.get(M);A.addEventListener("dispose",D),v(A);let it=A.textures,ct=A.isWebGLCubeRenderTarget===!0,ut=it.length>1;if(ut||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=M.version,a.memory.textures++),ct){q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){q.__webglFramebuffer[J]=[];for(let tt=0;tt<M.mipmaps.length;tt++)q.__webglFramebuffer[J][tt]=n.createFramebuffer()}else q.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)q.__webglFramebuffer[J]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ut)for(let J=0,tt=it.length;J<tt;J++){let mt=i.get(it[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let J=0;J<it.length;J++){let tt=it[J];q.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[J]);let mt=r.convert(tt.format,tt.colorSpace),U=r.convert(tt.type),nt=R(tt.internalFormat,mt,U,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),K=ve(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,nt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,q.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),In(q.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),re(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)Te(q.__webglFramebuffer[J][tt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else Te(q.__webglFramebuffer[J],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);P(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,tt=it.length;J<tt;J++){let mt=it[J],U=i.get(mt),nt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,U.__webglTexture),re(nt,mt),Te(q.__webglFramebuffer,A,mt,n.COLOR_ATTACHMENT0+J,nt,0),P(mt)&&E(nt)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,lt.__webglTexture),re(J,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)Te(q.__webglFramebuffer[tt],A,M,n.COLOR_ATTACHMENT0,J,tt);else Te(q.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,J,0);P(M)?E(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&un(A)}function z(A){let M=A.textures;for(let q=0,lt=M.length;q<lt;q++){let it=M[q];if(P(it)&&it.mipmapsAutoUpdate===!0){let ct=C(A),ut=i.get(it).__webglTexture;e.bindTexture(ct,ut),E(ct),e.unbindTexture()}}}let Ln=[];function Ce(A){if(A.samples>0){if(xt(A)===!1){let M=A.textures,q=A.width,lt=A.height,it=n.COLOR_BUFFER_BIT,ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(A),J=M.length>1;if(J)for(let mt=0;mt<M.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let mt=0;mt<M.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[mt]);let U=i.get(M[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,lt,0,0,q,lt,it,n.NEAREST),l===!0&&(Ln.length=0,Ln.push(n.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ln.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ln))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<M.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[mt]);let U=i.get(M[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ve(A){return Math.min(s.maxSamples,A.samples)}function xt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ge(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Dt(A,M){let q=A.colorSpace,lt=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==na&&q!==Yi&&(ce.getTransfer(q)===xe?(lt!==mi||it!==Fn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",q)),M}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=j,this.getTextureUnits=rt,this.setTextureUnits=St,this.setTexture2D=Mt,this.setTexture2DArray=Et,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=bn,this.setupRenderTarget=Pn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=xt,this.dispose=F}function Iy(n,t){function e(i,s=Yi){let r,a=ce.getTransfer(s);if(i===Fn)return n.UNSIGNED_BYTE;if(i===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===yl)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===pi)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===kh)return n.RGB;if(i===mi)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===Sl)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===fs)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===Ra||i===Ca||i===Ia||i===Pa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Al||i===Rl||i===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===La||i===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Il||i===Pl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dl)return r.COMPRESSED_R11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===La)return r.COMPRESSED_RG11_EAC;if(i===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Vl||i===Gl||i===Hl||i===Wl||i===Xl||i===$l||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===Kl||i===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===tc||i===Da||i===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ai({vertexShader:Py,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,_=null,y=typeof XRWebGLBinding<"u",m=new cu,g={},b=e.getContextAttributes(),P=null,E=null,C=[],R=[],f=new ne,x=null,v=null,T=new Tn;T.viewport=new Ue;let w=new Tn;w.viewport=new Ue;let D=[T,w],k=new pl,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Mt=C[Q];return Mt===void 0&&(Mt=new vr,C[Q]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Q){let Mt=C[Q];return Mt===void 0&&(Mt=new vr,C[Q]=Mt),Mt.getGripSpace()},this.getHand=function(Q){let Mt=C[Q];return Mt===void 0&&(Mt=new vr,C[Q]=Mt),Mt.getHandSpace()};function O(Q){let Mt=R.indexOf(Q.inputSource);if(Mt===-1)return;let Et=C[Mt];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||a),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<C.length;Q++){let Mt=R[Q];Mt!==null&&(R[Q]=null,C[Q].disconnect(Mt))}I=null,F=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(P),p=null,u=null,d=null,s=null,E=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(f.width,f.height,!1),v!==null){let Q=v.camera;Q.fov=v.fov,Q.zoom=v.zoom,Q.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Lt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?qi:Wi,Lt=b.stencil?Os:fi);let $t={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Wn(u.textureWidth,u.textureHeight,{format:mi,type:Fn,depthTexture:new Xi(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Wn(p.framebufferWidth,p.framebufferHeight,{format:mi,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(Q){for(let Mt=0;Mt<Q.removed.length;Mt++){let Et=Q.removed[Mt],Lt=R.indexOf(Et);Lt>=0&&(R[Lt]=null,C[Lt].disconnect(Et))}for(let Mt=0;Mt<Q.added.length;Mt++){let Et=Q.added[Mt],Lt=R.indexOf(Et);if(Lt===-1){for(let $t=0;$t<C.length;$t++)if($t>=R.length){R.push(Et),Lt=$t;break}else if(R[$t]===null){R[$t]=Et,Lt=$t;break}if(Lt===-1)break}let yt=C[Lt];yt&&yt.connect(Et)}}function W(Q,Mt){Mt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Mt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Mt=Q.near,Et=Q.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),k.near=w.near=T.near=Mt,k.far=w.far=T.far=Et,(I!==k.near||F!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,F=k.far),k.layers.mask=Q.layers.mask|6,T.layers.mask=k.layers.mask&-5,w.layers.mask=k.layers.mask&-3;let Lt=Q.parent,yt=k.cameras;W(k,Lt);for(let $t=0;$t<yt.length;$t++)W(yt[$t],Lt);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),v===null&&Q.isPerspectiveCamera&&(v={camera:Q,fov:Q.fov,zoom:Q.zoom}),j(Q,k,Lt)};function j(Q,Mt,Et){Et===null?Q.matrix.copy(Mt.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Mt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Mt.projectionMatrix),Q.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Zo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Q){return g[Q]};let rt=null;function St(Q,Mt){if(h=Mt.getViewerPose(c||a),_=Mt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Lt=!1;Et.length!==k.cameras.length&&(k.cameras.length=0,Lt=!0);for(let Ft=0;Ft<Et.length;Ft++){let re=Et[Ft],pe=null;if(p!==null)pe=p.getViewport(re);else{let We=d.getViewSubImage(u,re);pe=We.viewport,Ft===0&&(t.setRenderTargetTextures(E,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(E))}let Kt=D[Ft];Kt===void 0&&(Kt=new Tn,Kt.layers.enable(Ft),Kt.viewport=new Ue,D[Ft]=Kt),Kt.matrix.fromArray(re.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(re.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(pe.x,pe.y,pe.width,pe.height),Ft===0&&(k.matrix.copy(Kt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Lt===!0&&k.cameras.push(Kt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ft=d.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Ft=0;Ft<Et.length;Ft++){let re=Et[Ft].camera;if(re){let pe=g[re];pe||(pe=new ma,g[re]=pe);let Kt=d.getCameraImage(re);pe.sourceTexture=Kt}}}}for(let Et=0;Et<C.length;Et++){let Lt=R[Et],yt=C[Et];Lt!==null&&yt!==void 0&&yt.update(Lt,Mt,c||a)}rt&&rt(Q,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),_=null}let Pt=new Af;Pt.setAnimationLoop(St),this.setAnimationLoop=function(Q){rt=Q},this.dispose=function(){}}},Dy=new we,Of=new qt;Of.set(-1,0,0,0,1,0,0,0,1);function Ny(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,$h(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,P,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,P):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),P=b.envMap,E=b.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Of),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,P){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=P*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,t,e,i){let s={},r={};function a(b,P){let E=P.program;i.uniformBlockBinding(b,E,s[b.id])}function o(b,P){let E=s[b.id];E===void 0&&(_(b),E=l(b),s[b.id]=E,b.addEventListener("dispose",m));let C=P.program;i.updateUBOMapping(b,C);let R=t.render.frame;r[b.id]!==R&&(c(b),r[b.id]=R)}function l(b){let P=n.createBuffer(),E=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],E=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let R=0,f=E.length;R<f;R++){let x=E[R];if(Array.isArray(x))for(let v=0,T=x.length;v<T;v++)h(x[v],R,v,C);else h(x,R,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,P,E,C){if(u(b,P,E,C)===!0){let R=b.__offset,f=b.value;if(Array.isArray(f)){let x=0;for(let v=0;v<f.length;v++){let T=f[v],w=y(T,!0);d(T,b.__data,x),x+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}function d(b,P,E){typeof b=="number"||typeof b=="boolean"?P[E]=b:b.isMatrix3?(P[E]=b.elements[0],P[E+1]=b.elements[1],P[E+2]=b.elements[2],P[E+3]=0,P[E+4]=b.elements[3],P[E+5]=b.elements[4],P[E+6]=b.elements[5],P[E+7]=0,P[E+8]=b.elements[6],P[E+9]=b.elements[7],P[E+10]=b.elements[8],P[E+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-E),E):b.toArray(P,E)}function u(b,P,E,C){let R=b.value,f=P+"_"+E;if(Array.isArray(R)){C[f]===void 0&&(C[f]=[]);let x=C[f],v=!1;for(let T=0;T<R.length;T++)p(R[T],x,T)===!0&&(v=!0);return v}return p(R,C,f)}function p(b,P,E){if(P[E]===void 0)return typeof b=="number"||typeof b=="boolean"?P[E]=b:ArrayBuffer.isView(b)?P[E]=b.slice():P[E]=b.clone(),!0;{let C=P[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return P[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function _(b){let P=b.uniforms,E=0,C=16;for(let f=0,x=P.length;f<x;f++){let v=Array.isArray(P[f])?P[f]:[P[f]];for(let T=0,w=v.length;T<w;T++){let D=v[T],k=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(P[f])||Array.isArray(D.value),F=E;for(let L=0,Y=k.length;L<Y;L++){let W=k[L],j=y(W,I),rt=E%C,St=rt%j.boundary,Pt=rt+St;E+=St,Pt!==0&&C-Pt<j.storage&&(E+=C-Pt),L===0&&(F=E),E+=j.storage}let O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((E-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let R=E%C;return R>0&&(E+=C-R),b.__size=E,b.__cache={},this}function y(b,P){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(b){let P=b.target;P.removeEventListener("dispose",m),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Oy(){return Ci===null&&(Ci=new ha(Fy,16,16,fs,pi),Ci.name="DFG_LUT",Ci.minFilter=En,Ci.magFilter=En,Ci.wrapS=wi,Ci.wrapT=wi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var ac=class{constructor(t={}){let{canvas:e=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Fn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let y=p,m=new Set([Tl,wl,bl]),g=new Set([Fn,fi,Rr,Os,vl,Ml]),b=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},C=null,R=null,f=[],x=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,w=!1,D=null,k=null,I=null,F=null;this._outputColorSpace=gn;let O=0,L=0,Y=null,W=-1,j=null,rt=new Ue,St=new Ue,Pt=null,Q=new te(0),Mt=0,Et=e.width,Lt=e.height,yt=1,$t=null,Ve=null,Ft=new Ue(0,0,Et,Lt),re=new Ue(0,0,Et,Lt),pe=!1,Kt=new os,We=new Qo,Le=!1,nn=!1,Te=new we,In=new H,_e=new Ue,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Pn(){return Y===null?yt:1}let z=i;function Ln(S,N){return e.getContext(S,N)}let Ce,ve,xt,Ge,Dt,Gt,A,M,q,lt,it,ct,ut,J,tt,mt,U,nt,K,pt,ht,gt,Rt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let N="webgl2";if(z=Ln(N,S),z===null)throw Ln(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(S){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Wt("WebGLRenderer: "+S.message),S}function Jt(){Ce=new Y_(z),Ce.init(),ht=new Iy(z,Ce),ve=new O_(z,Ce,t,ht),xt=new Ry(z,Ce),ve.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),k=z.createFramebuffer(),I=z.createFramebuffer(),F=z.createFramebuffer(),Ge=new K_(z),Dt=new py,Gt=new Cy(z,Ce,xt,Dt,ve,ht,Ge),A=new q_(T),M=new Qm(z),gt=new U_(z,M),q=new Z_(z,M,Ge,gt),lt=new Q_(z,q,M,gt,Ge),nt=new j_(z,ve,Gt),tt=new B_(Dt),it=new fy(T,A,Ce,ve,gt,tt),ct=new Ny(T,Dt),ut=new gy,J=new Sy(Ce),U=new N_(T,A,xt,lt,_,l),mt=new Ay(T,lt,ve),Rt=new Uy(z,Ge,ve,xt),K=new F_(z,Ce,Ge),pt=new J_(z,Ce,Ge),Ge.programs=it.programs,T.capabilities=ve,T.extensions=Ce,T.properties=Dt,T.renderLists=ut,T.shadowMap=mt,T.state=xt,T.info=Ge}y!==Fn&&(v=new ex(y,e.width,e.height,o,s,r));let ot=new hu(T,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Ce.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ce.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(S){S!==void 0&&(yt=S,this.setSize(Et,Lt,!1))},this.getSize=function(S){return S.set(Et,Lt)},this.setSize=function(S,N,$=!0){if(ot.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,Lt=N,e.width=Math.floor(S*yt),e.height=Math.floor(N*yt),$===!0&&(e.style.width=S+"px",e.style.height=N+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Et*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(S,N,$){Et=S,Lt=N,yt=$,e.width=Math.floor(S*$),e.height=Math.floor(N*$),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(y===Fn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(rt)},this.getViewport=function(S){return S.copy(Ft)},this.setViewport=function(S,N,$,G){S.isVector4?Ft.set(S.x,S.y,S.z,S.w):Ft.set(S,N,$,G),xt.viewport(rt.copy(Ft).multiplyScalar(Pn()).round())},this.getScissor=function(S){return S.copy(re)},this.setScissor=function(S,N,$,G){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,N,$,G),xt.scissor(St.copy(re).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){xt.setScissorTest(pe=S)},this.setOpaqueSort=function(S){$t=S},this.setTransparentSort=function(S){Ve=S},this.getClearColor=function(S){return S.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,$=!0){let G=0;if(S){let V=!1;if(Y!==null){let dt=Y.texture.format;V=m.has(dt)}if(V){let dt=Y.texture.type,Tt=g.has(dt),ft=U.getClearColor(),_t=U.getClearAlpha(),bt=ft.r,kt=ft.g,Qt=ft.b;Tt?(b[0]=bt,b[1]=kt,b[2]=Qt,b[3]=_t,z.clearBufferuiv(z.COLOR,0,b)):(P[0]=bt,P[1]=kt,P[2]=Qt,P[3]=_t,z.clearBufferiv(z.COLOR,0,P))}else G|=z.COLOR_BUFFER_BIT}N&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),U.dispose(),ut.dispose(),J.dispose(),Gt.dispose(),Dt.dispose(),A.dispose(),lt.dispose(),q.dispose(),gt.dispose(),Rt.dispose(),it.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Xr),ot.removeEventListener("sessionend",$r),De.stop()};function Nt(S){S.preventDefault(),Wh("WebGLRenderer: Context Lost."),w=!0}function Vt(){Wh("WebGLRenderer: Context Restored."),w=!1;let S=Ge.autoReset,N=mt.enabled,$=mt.autoUpdate,G=mt.needsUpdate,V=mt.type;Jt(),Ge.autoReset=S,mt.enabled=N,mt.autoUpdate=$,mt.needsUpdate=G,mt.type=V}function vt(S){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function me(S){let N=S.target;N.removeEventListener("dispose",me),fe(N)}function fe(S){Dn(S),Dt.remove(S)}function Dn(S){let N=Dt.get(S).programs;N!==void 0&&(N.forEach(function($){it.releaseProgram($)}),S.isShaderMaterial&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,$,G,V,dt){N===null&&(N=un);let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=ae(S,N,$,G,V);xt.setMaterial(G,Tt);let _t=$.index,bt=1;if(G.wireframe===!0){if(_t=q.getWireframeAttribute($),_t===void 0)return;bt=2}let kt=$.drawRange,Qt=$.attributes.position,Ct=kt.start*bt,le=(kt.start+kt.count)*bt;dt!==null&&(Ct=Math.max(Ct,dt.start*bt),le=Math.min(le,(dt.start+dt.count)*bt)),_t!==null?(Ct=Math.max(Ct,0),le=Math.min(le,_t.count)):Qt!=null&&(Ct=Math.max(Ct,0),le=Math.min(le,Qt.count));let qe=le-Ct;if(qe<0||qe===1/0)return;gt.setup(V,G,ft,$,_t);let Ie,Ee=K;if(_t!==null&&(Ie=M.get(_t),Ee=pt,Ee.setIndex(Ie)),V.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*Pn()),Ee.setMode(z.LINES)):Ee.setMode(z.TRIANGLES);else if(V.isLine){let dn=G.linewidth;dn===void 0&&(dn=1),xt.setLineWidth(dn*Pn()),V.isLineSegments?Ee.setMode(z.LINES):V.isLineLoop?Ee.setMode(z.LINE_LOOP):Ee.setMode(z.LINE_STRIP)}else V.isPoints?Ee.setMode(z.POINTS):V.isSprite&&Ee.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Ee.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let dn=V._multiDrawStarts,It=V._multiDrawCounts,wn=V._multiDrawCount,ge=_t?M.get(_t).bytesPerElement:1,Es=Dt.get(G).currentProgram.getUniforms();for(let fn=0;fn<wn;fn++)Es.setValue(z,"_gl_DrawID",fn),Ee.render(dn[fn]/ge,It[fn])}else if(V.isInstancedMesh)Ee.renderInstances(Ct,qe,V.count);else if($.isInstancedBufferGeometry){let dn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,dn);Ee.renderInstances(Ct,qe,It)}else Ee.render(Ct,qe)};function Ts(S,N,$,G){D!==null&&S.isNodeMaterial&&D.setObject(G,S),Le===!0&&tt.setState(S,$,!1),S.transparent===!0&&S.side===Ri&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,at(S,N,G),S.side=ds,S.needsUpdate=!0,at(S,N,G),S.side=Ri):at(S,N,G)}this.compile=function(S,N,$=null){$===null&&($=S),D!==null&&D.renderStart(S,N,$),R=J.get($),R.init(N),x.push(R),$.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),S!==$&&S.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),R.setupLights(),D!==null&&D.updateLights(R.state.lightsArray),nn=this.localClippingEnabled,Le=tt.init(this.clippingPlanes,nn),Le===!0&&tt.setGlobalState(this.clippingPlanes,N),D!==null&&mt.render(R.state.shadowsArray,$,N);let G=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];Ts(ft,$,N,V),G.add(ft)}else Ts(dt,$,N,V),G.add(dt)}),R=x.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(S,N,$=null){let G=this.compile(S,N,$);return new Promise(V=>{function dt(){if(G.forEach(function(Tt){let _t=Dt.get(Tt).currentProgram;(_t===void 0||_t.isReady())&&G.delete(Tt)}),G.size===0){V(S);return}setTimeout(dt,10)}Ce.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Wr=null;function po(S){Wr&&Wr(S)}function Xr(){De.stop()}function $r(){De.start()}let De=new Af;De.setAnimationLoop(po),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(S){Wr=S,ot.setAnimationLoop(S),S===null?De.stop():De.start()},ot.addEventListener("sessionstart",Xr),ot.addEventListener("sessionend",$r),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;D!==null&&D.renderStart(S,N);let $=ot.enabled===!0&&ot.isPresenting===!0,G=v!==null&&(Y===null||$)&&v.begin(T,Y);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,N,Y),R=J.get(S,x.length),R.init(N),R.state.textureUnits=Gt.getTextureUnits(),x.push(R),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?We.setFromArrayCamera(N):Kt.setFromProjectionMatrix(Te,Kn,N.reversedDepth),nn=this.localClippingEnabled,Le=tt.init(this.clippingPlanes,nn),C=ut.get(S,f.length),C.init(),f.push(C),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Tt=T.xr.getDepthSensingMesh();Tt!==null&&qr(Tt,N,-1/0,T.sortObjects)}qr(S,N,0,T.sortObjects),C.finish(),D!==null&&D.updateLights(R.state.lightsArray),T.sortObjects===!0&&C.sort($t,Ve),bn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,bn&&U.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),Le===!0&&tt.beginShadows();let V=R.state.shadowsArray;if(mt.render(V,S,N),Le===!0&&tt.endShadows(),(G&&v.hasRenderPass())===!1){let Tt=C.opaque,ft=C.transmissive;if(R.setupLights(),N.isArrayCamera){let _t=N.cameras;if(ft.length>0)for(let bt=0,kt=_t.length;bt<kt;bt++){let Qt=_t[bt];X(Tt,ft,S,Qt)}bn&&U.render(S);for(let bt=0,kt=_t.length;bt<kt;bt++){let Qt=_t[bt];Qs(C,S,Qt,Qt.viewport)}}else ft.length>0&&X(Tt,ft,S,N),bn&&U.render(S),Qs(C,S,N)}Y!==null&&L===0&&(Gt.updateMultisampleRenderTarget(Y),Gt.updateRenderTargetMipmap(Y)),G&&v.end(T),S.isScene===!0&&S.onAfterRender(T,S,N),gt.resetDefaultState(),W=-1,j=null,x.pop(),x.length>0?(R=x[x.length-1],Gt.setTextureUnits(R.state.textureUnits),Le===!0&&tt.setGlobalState(T.clippingPlanes,R.state.camera)):R=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,D!==null&&D.renderEnd()};function qr(S,N,$,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)R.pushLight(S),S.castShadow&&R.pushShadow(S);else if(S.isSprite){let Tt=N.isArrayCamera?We:Kt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){G&&_e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Te);let ft=lt.update(S),_t=S.material;_t.visible&&C.push(S,ft,_t,$,_e.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Tt=N.isArrayCamera?We:Kt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){let ft=lt.update(S),_t=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),_e.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),_e.copy(ft.boundingSphere.center)),_e.applyMatrix4(S.matrixWorld).applyMatrix4(Te)),Array.isArray(_t)){let bt=ft.groups;for(let kt=0,Qt=bt.length;kt<Qt;kt++){let Ct=bt[kt],le=_t[Ct.materialIndex];le&&le.visible&&C.push(S,ft,le,$,_e.z,Ct,N)}}else _t.visible&&C.push(S,ft,_t,$,_e.z,null,N)}}}let dt=S.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)qr(dt[Tt],N,$,G)}function Qs(S,N,$,G){let{opaque:V,transmissive:dt,transparent:Tt}=S;R.setupLightsView($),Le===!0&&tt.setGlobalState(T.clippingPlanes,$),G&&xt.viewport(rt.copy(G)),V.length>0&&Z(V,N,$),dt.length>0&&Z(dt,N,$),Tt.length>0&&Z(Tt,N,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function X(S,N,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[G.id]===void 0){let Ct=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[G.id]=new Wn(1,1,{generateMipmaps:!0,type:Ct?pi:Fn,minFilter:$i,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let dt=R.state.transmissionRenderTarget[G.id],Tt=G.viewport||rt;dt.setSize(Tt.z*T.transmissionResolutionScale,Tt.w*T.transmissionResolutionScale);let ft=T.getRenderTarget(),_t=T.getActiveCubeFace(),bt=T.getActiveMipmapLevel();T.setRenderTarget(dt),T.getClearColor(Q),Mt=T.getClearAlpha(),Mt<1&&T.setClearColor(16777215,.5),T.clear(),bn&&U.render($);let kt=T.toneMapping;T.toneMapping=Qn;let Qt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),R.setupLightsView(G),Le===!0&&tt.setGlobalState(T.clippingPlanes,G),Z(S,$,G),Gt.updateMultisampleRenderTarget(dt),Gt.updateRenderTargetMipmap(dt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let le=0,qe=N.length;le<qe;le++){let Ie=N[le],{object:Ee,geometry:dn,material:It,group:wn}=Ie;if(It.side===Ri&&Ee.layers.test(G.layers)){let ge=It.side;It.side=Rn,It.needsUpdate=!0,et(Ee,$,G,dn,It,wn),It.side=ge,It.needsUpdate=!0,Ct=!0}}Ct===!0&&(Gt.updateMultisampleRenderTarget(dt),Gt.updateRenderTargetMipmap(dt))}T.setRenderTarget(ft,_t,bt),T.setClearColor(Q,Mt),Qt!==void 0&&(G.viewport=Qt),T.toneMapping=kt}function Z(S,N,$){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,dt=S.length;V<dt;V++){let Tt=S[V],{object:ft,geometry:_t,group:bt}=Tt,kt=Tt.material;kt.allowOverride===!0&&G!==null&&(kt=G),ft.layers.test($.layers)&&et(ft,N,$,_t,kt,bt)}}function et(S,N,$,G,V,dt){D!==null&&V.isNodeMaterial&&D.setObject(S,V),S.onBeforeRender(T,N,$,G,V,dt),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(T,N,$,G,S,dt),V.transparent===!0&&V.side===Ri&&V.forceSinglePass===!1?(V.side=Rn,V.needsUpdate=!0,T.renderBufferDirect($,N,G,V,S,dt),V.side=ds,V.needsUpdate=!0,T.renderBufferDirect($,N,G,V,S,dt),V.side=Ri):T.renderBufferDirect($,N,G,V,S,dt),S.onAfterRender(T,N,$,G,V,dt)}function st(S){let N=0;for(let $ of S)$.texture!==null&&N++;return N}function at(S,N,$){N.isScene!==!0&&(N=un);let G=Dt.get(S),V=R.state.lights,dt=R.state.shadowsArray,Tt=V.state.version,ft=it.getParameters(S,V.state,dt,N,$,R.state.lightProbeGridArray),_t=it.getProgramCacheKey(ft),bt=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=A.get(S.envMap||G.environment,kt),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,bt===void 0&&(S.addEventListener("dispose",me),bt=new Map,G.programs=bt,G.programVariants=new Map);let Qt=bt.get(_t);if(Qt!==void 0){if(G.currentProgram===Qt&&G.lightsStateVersion===Tt)return Zt(S,ft),Qt}else ft.uniforms=it.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,$,ft),S.onBeforeCompile(ft,T),Qt=it.acquireProgram(ft,_t),bt.set(_t,Qt),G.uniforms=ft.uniforms;let Ct=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=tt.uniform),Zt(S,ft),G.needsLights=oe(S),G.lightsStateVersion=Tt,G.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=st(R.state.lightProbeGridArray),G.currentProgram=Qt,G.uniformsList=null,Qt}function Bt(S,N,$,G,V){let dt=Dt.get(S),Tt=dt.currentProgram.id+","+G+","+V,ft=dt.programVariants.get(Tt);return ft===void 0?(ft=at(S,N,$),dt.programVariants.set(Tt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=G,dt.toneMapping=V),ft}function Ut(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Cr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Zt(S,N){let $=Dt.get(S);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function ae(S,N,$,G,V){N.isScene!==!0&&(N=un),Gt.resetTextureUnits();let dt=N.fog,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ft=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ce.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,bt=A.get(G.envMap||Tt,_t),kt=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qt=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color,Ie=Qn;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=T.toneMapping);let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dn=Ee!==void 0?Ee.length:0,It=Dt.get(G),wn=R.state.lights;if(Le===!0&&(nn===!0||S!==j)){let Oe=S===j&&G.id===W;tt.setState(G,S,Oe)}let ge=!1,Es=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==wn.state.version||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==bt||G.fog===!0&&It.fog!==dt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==tt.numPlanes||It.numIntersection!==tt.numIntersection)||It.vertexAlphas!==kt||It.vertexTangents!==Qt||It.morphTargets!==Ct||It.morphNormals!==le||It.morphColors!==qe||It.morphTargetsCount!==dn||It.numLightProbeGrids!==st(R.state.lightProbeGridArray)?ge=!0:(It.outputColorSpace!==ft||It.toneMapping!==Ie)&&(Es=!0):(ge=!0,It.__version=G.version);let fn=It.currentProgram;(ge===!0||Es===!0)&&(fn=Es===!0?Bt(G,N,V,ft,Ie):at(G,N,V),D&&G.isNodeMaterial&&D.onUpdateProgram(G,fn,It));let mo=!1,ji=!1,As=!1,de=fn.getUniforms(),hn=It.uniforms;if(xt.useProgram(fn.program)&&(mo=!0,ji=!0,As=!0),G.id!==W&&(W=G.id,ji=!0),mo||j!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),de.setValue(z,"projectionMatrix",S.projectionMatrix),de.setValue(z,"viewMatrix",S.matrixWorldInverse);let sn=de.map.cameraPosition;sn!==void 0&&sn.setValue(z,In.setFromMatrixPosition(S.matrixWorld)),ve.logarithmicDepthBuffer&&de.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,ji=!0,As=!0)}if(It.needsLights&&(wn.state.sunShadowMap.length>0&&de.setValue(z,"sunShadowMap",wn.state.sunShadowMap,Gt),wn.state.directionalShadowMap.length>0&&de.setValue(z,"directionalShadowMap",wn.state.directionalShadowMap,Gt),wn.state.spotShadowMap.length>0&&de.setValue(z,"spotShadowMap",wn.state.spotShadowMap,Gt),wn.state.pointShadowMap.length>0&&de.setValue(z,"pointShadowMap",wn.state.pointShadowMap,Gt)),V.isSkinnedMesh){de.setOptional(z,V,"bindMatrix"),de.setOptional(z,V,"bindMatrixInverse");let Oe=V.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),de.setValue(z,"boneTexture",Oe.boneTexture,Gt))}V.isBatchedMesh&&(de.setOptional(z,V,"batchingTexture"),de.setValue(z,"batchingTexture",V._matricesTexture,Gt),de.setOptional(z,V,"batchingIdTexture"),de.setValue(z,"batchingIdTexture",V._indirectTexture,Gt),de.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&de.setValue(z,"batchingColorTexture",V._colorsTexture,Gt));let ai=$.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&nt.update(V,$,fn),(ji||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,de.setValue(z,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Oy()),ji){if(de.setValue(z,"toneMappingExposure",T.toneMappingExposure),It.needsLights&&jt(hn,As),dt&&G.fog===!0&&ct.refreshFogUniforms(hn,dt),ct.refreshMaterialUniforms(hn,G,yt,Lt,R.state.transmissionRenderTarget[S.id]),It.needsLights&&It.numLightProbeGrids>0){let Oe=E,sn=0;for(let Oi of R.state.lightProbeGridArray)Oi.texture!==null&&(Oe.textures[sn]=Oi.texture,Oe.min[sn]=Oi.boundingBox.min,Oe.max[sn]=Oi.boundingBox.max,Oe.resolution[sn]=Oi.resolution,sn++);for(let Oi in Oe)Oe[Oi].length=sn;hn.probesSH.value=Oe.textures,hn.probesMin.value=Oe.min,hn.probesMax.value=Oe.max,hn.probesResolution.value=Oe.resolution}Cr.upload(z,Ut(It),hn,Gt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Cr.upload(z,Ut(It),hn,Gt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(z,"center",V.center),de.setValue(z,"modelViewMatrix",V.modelViewMatrix),de.setValue(z,"normalMatrix",V.normalMatrix),de.setValue(z,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Oe=G.uniformsGroups;for(let sn=0,Oi=Oe.length;sn<Oi;sn++){let Hu=Oe[sn];Rt.update(Hu,fn),Rt.bind(Hu,fn)}}return fn}function jt(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function oe(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(S,N,$){let G=Dt.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=N,Dt.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let $=Dt.get(S);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,$=0){Y=S,O=N,L=$;let G=null,V=!1,dt=!1;if(S){let ft=Dt.get(S);if(ft.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(z.FRAMEBUFFER,ft.__webglFramebuffer),rt.copy(S.viewport),St.copy(S.scissor),Pt=S.scissorTest,xt.viewport(rt),xt.scissor(St),xt.setScissorTest(Pt),W=-1;return}else if(ft.__webglFramebuffer===void 0)Gt.setupRenderTarget(S);else if(ft.__hasExternalTextures)Gt.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(ft.__boundDepthTexture!==kt){if(kt!==null&&Dt.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(S)}}let _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(dt=!0);let bt=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(bt[N])?G=bt[N][$]:G=bt[N],V=!0):S.samples>0&&Gt.useMultisampledRTT(S)===!1?G=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(bt)?G=bt[$]:G=bt,rt.copy(S.viewport),St.copy(S.scissor),Pt=S.scissorTest}else rt.copy(Ft).multiplyScalar(yt).floor(),St.copy(re).multiplyScalar(yt).floor(),Pt=pe;if($!==0&&(G=k),xt.bindFramebuffer(z.FRAMEBUFFER,G)&&xt.drawBuffers(S,G),xt.viewport(rt),xt.scissor(St),xt.setScissorTest(Pt),V){let ft=Dt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,$)}else if(dt){let ft=N;for(let _t=0;_t<S.textures.length;_t++){let bt=Dt.get(S.textures[_t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+_t,bt.__webglTexture,$,ft)}}else if(S!==null&&$!==0){let ft=Dt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,$)}W=-1};function he(S){let N=Dt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=ve.textureFormatReadable(S.format),N.__typeReadable=ve.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,$,G,V,dt,Tt,ft=0){if(!(S&&S.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt],Array.isArray(_t)&&(_t=_t[0])),_t){xt.bindFramebuffer(z.FRAMEBUFFER,_t);try{let bt=S.textures[ft],kt=bt.format,Qt=bt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft);let Ct=he(bt);if(Ct.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&$>=0&&$<=S.height-V&&z.readPixels(N,$,G,V,ht.convert(kt),ht.convert(Qt),dt)}finally{let bt=Y!==null?Dt.get(Y).__webglFramebuffer:null;xt.bindFramebuffer(z.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(S,N,$,G,V,dt,Tt,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt],Array.isArray(_t)&&(_t=_t[0])),_t)if(N>=0&&N<=S.width-G&&$>=0&&$<=S.height-V){xt.bindFramebuffer(z.FRAMEBUFFER,_t);let bt=S.textures[ft],kt=bt.format,Qt=bt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft);let Ct=he(bt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.bufferData(z.PIXEL_PACK_BUFFER,dt.byteLength,z.STREAM_READ),z.readPixels(N,$,G,V,ht.convert(kt),ht.convert(Qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let qe=Y!==null?Dt.get(Y).__webglFramebuffer:null;xt.bindFramebuffer(z.FRAMEBUFFER,qe);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await jd(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,dt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(le),z.deleteSync(Ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,$=0){let G=Math.pow(2,-$),V=Math.floor(S.image.width*G),dt=Math.floor(S.image.height*G),Tt=N!==null?N.x:0,ft=N!==null?N.y:0;Gt.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Tt,ft,V,dt),xt.unbindTexture()},this.copyTextureToTexture=function(S,N,$=null,G=null,V=0,dt=0){let Tt,ft,_t,bt,kt,Qt,Ct,le,qe,Ie=S.isCompressedTexture?S.mipmaps[dt]:S.image;if($!==null)Tt=$.max.x-$.min.x,ft=$.max.y-$.min.y,_t=$.isBox3?$.max.z-$.min.z:1,bt=$.min.x,kt=$.min.y,Qt=$.isBox3?$.min.z:0;else{let de=Math.pow(2,-V);Tt=Math.floor(Ie.width*de),ft=Math.floor(Ie.height*de),S.isDataArrayTexture?_t=Ie.depth:S.isData3DTexture?_t=Math.floor(Ie.depth*de):_t=1,bt=0,kt=0,Qt=0}G!==null?(Ct=G.x,le=G.y,qe=G.z):(Ct=0,le=0,qe=0);let Ee=ht.convert(N.format),dn=ht.convert(N.type),It;N.isData3DTexture?(Gt.setTexture3D(N,0),It=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),It=z.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),It=z.TEXTURE_2D),xt.activeTexture(z.TEXTURE0),xt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let wn=xt.getParameter(z.UNPACK_ROW_LENGTH),ge=xt.getParameter(z.UNPACK_IMAGE_HEIGHT),Es=xt.getParameter(z.UNPACK_SKIP_PIXELS),fn=xt.getParameter(z.UNPACK_SKIP_ROWS),mo=xt.getParameter(z.UNPACK_SKIP_IMAGES);xt.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,bt),xt.pixelStorei(z.UNPACK_SKIP_ROWS,kt),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,Qt);let ji=S.isDataArrayTexture||S.isData3DTexture,As=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let de=Dt.get(S),hn=Dt.get(N),ai=Dt.get(de.__renderTarget),Oe=Dt.get(hn.__renderTarget);xt.bindFramebuffer(z.READ_FRAMEBUFFER,ai.__webglFramebuffer),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let sn=0;sn<_t;sn++)ji&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,V,Qt+sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,dt,qe+sn)),z.blitFramebuffer(bt,kt,bt+Tt,kt+ft,Ct,le,Ct+Tt,le+ft,z.DEPTH_BUFFER_BIT,z.NEAREST);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Dt.has(S)){let de=Dt.get(S),hn=Dt.get(N);xt.bindFramebuffer(z.READ_FRAMEBUFFER,I),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let ai=0;ai<_t;ai++)ji?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.__webglTexture,V,Qt+ai):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,V),As?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,hn.__webglTexture,dt,qe+ai):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,hn.__webglTexture,dt),V!==0?z.blitFramebuffer(bt,kt,bt+Tt,kt+ft,Ct,le,Ct+Tt,le+ft,z.COLOR_BUFFER_BIT,z.NEAREST):As?z.copyTexSubImage3D(It,dt,Ct,le,qe+ai,bt,kt,Tt,ft):z.copyTexSubImage2D(It,dt,Ct,le,bt,kt,Tt,ft);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else As?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(It,dt,Ct,le,qe,Tt,ft,_t,Ee,dn,Ie.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(It,dt,Ct,le,qe,Tt,ft,_t,Ee,Ie.data):z.texSubImage3D(It,dt,Ct,le,qe,Tt,ft,_t,Ee,dn,Ie):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,dt,Ct,le,Tt,ft,Ee,dn,Ie.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,dt,Ct,le,Ie.width,Ie.height,Ee,Ie.data):z.texSubImage2D(z.TEXTURE_2D,dt,Ct,le,Tt,ft,Ee,dn,Ie);xt.pixelStorei(z.UNPACK_ROW_LENGTH,wn),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ge),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,Es),xt.pixelStorei(z.UNPACK_SKIP_ROWS,fn),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,mo),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(It),xt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&Gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Gt.setTextureCube(S,0):S.isData3DTexture?Gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Gt.setTexture2DArray(S,0):Gt.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){O=0,L=0,Y=null,xt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var ka=new H;function ei(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ka.copy(t),ka[i]=0,ka.normalize();let c=.5*a/(a+o),h=1-ka.angleTo(n)/l;return Math.sign(ka[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ks=class n extends Un{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,h=new H(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,_=d.length/6,y=new H,m=.5/a;for(let g=0,b=0;g<d.length;g+=3,b+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/_)){case 0:y.set(1,0,0),p[b+0]=ei(y,c,"z","y",r,i),p[b+1]=1-ei(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[b+0]=1-ei(y,c,"z","y",r,i),p[b+1]=1-ei(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[b+0]=1-ei(y,c,"x","z",r,t),p[b+1]=ei(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),p[b+0]=1-ei(y,c,"x","z",r,t),p[b+1]=1-ei(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),p[b+0]=1-ei(y,c,"x","y",r,t),p[b+1]=1-ei(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[b+0]=ei(y,c,"x","y",r,t),p[b+1]=1-ei(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Be=[{n:"\u0627\u0644\u0637\u064A\u0648\u0631",c:"#8a5a3b",ic:"bird",cost:50},{n:"\u0627\u0644\u0628\u062D\u0631",c:"#c8622d",ic:"boat",cost:60},{n:"\u0627\u0644\u0641\u0648\u0627\u0643\u0647",c:"#7b8f2e",ic:"cherry",cost:100},{n:"\u0627\u0644\u0631\u064A\u0627\u0636\u0629",c:"#b8323f",ic:"cup",cost:110},{n:"\u0627\u0644\u0645\u0639\u0631\u0641\u0629",c:"#3a78b5",ic:"book",cost:140},{n:"\u0627\u0644\u062C\u0628\u0644",c:"#4a4f9e",ic:"peak",cost:160},{n:"\u0627\u0644\u0641\u0636\u0627\u0621",c:"#b04a86",ic:"planet",cost:190},{n:"\u0627\u0644\u0643\u0646\u0648\u0632",c:"#1f8a83",ic:"gem",cost:200}],za=(n,t=5)=>Math.max(2,Math.round(n/t)*t),He=(n,t,e)=>{let i=Math.round(e*(.058+t*.0075)),s=t/7,r=[i,za(i*5),za(i*14),za(e*(2.45+.85*s),10),za(e*(3.2+.85*s),10),za(e*(4+.85*s),10)];return{k:"land",n,g:t,p:e,r}},cc=n=>({k:"station",n,p:200}),Bf=n=>({k:"company",n,p:150}),ni=(n,t,e)=>({k:n,n:t,...e}),At=[ni("start","\u0627\u0644\u0628\u062F\u0627\u064A\u0629"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0628\u0644\u0628\u0644",0,70),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0647\u062F\u0647\u062F",0,70),ni("chest","\u0635\u0646\u062F\u0648\u0642"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0637\u0627\u0648\u0648\u0633",0,90),ni("tax","\u0636\u0631\u064A\u0628\u0629 \u0627\u0644\u062F\u062E\u0644",{a:200}),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0634\u0631\u0627\u0639",1,110),cc("\u0627\u0644\u0645\u0637\u0627\u0631"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0631\u0633\u0627\u0629",1,110),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0633\u0641\u064A\u0646\u0629",1,130),ni("free","\u0645\u0648\u0642\u0641 \u0645\u062C\u0627\u0646\u064A"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0631\u0632",2,150),ni("chance","\u062D\u0638"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0631\u0645\u0627\u0646",2,150),Bf("\u0634\u0631\u0643\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u0627\u062A"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0639\u0646\u0628",2,170),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0644\u0639\u0628",3,190),cc("\u0645\u062D\u0637\u0629 \u0627\u0644\u0642\u0637\u0627\u0631"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0623\u0633",3,210),ni("chest","\u0635\u0646\u062F\u0648\u0642"),ni("jail","\u0627\u0644\u0633\u062C\u0646"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0643\u062A\u0628\u0629",4,230),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0633\u0631\u062D",4,230),ni("chance","\u062D\u0638"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u062A\u062D\u0641",4,250),Bf("\u0634\u0631\u0643\u0629 \u0627\u0644\u0637\u0627\u0642\u0629"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0647\u0641",5,270),cc("\u0627\u0644\u0645\u064A\u0646\u0627\u0621"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0642\u0645\u0629",5,290),ni("chest","\u0635\u0646\u062F\u0648\u0642"),ni("gojail","\u0627\u0630\u0647\u0628 \u0644\u0644\u0633\u062C\u0646"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0642\u0645\u0631",6,310),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0648\u0643\u0628",6,310),ni("tax","\u0631\u0633\u0648\u0645 \u0627\u0644\u062E\u062F\u0645\u0627\u062A",{a:100}),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u062F\u0627\u0631",6,330),ni("chance","\u062D\u0638"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0641\u0636\u0629",7,350),cc("\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u062A\u0631\u0648"),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0630\u0647\u0628",7,350),He("\u0634\u0627\u0631\u0639 \u0627\u0644\u0623\u0644\u0645\u0627\u0633",7,400)],hc=20,kf=1500,Pr=200,Zi=50,zf=32,Vf=12,gi=Be.map((n,t)=>At.map((e,i)=>e.g===t?i:-1).filter(e=>e>=0)),Va=At.map((n,t)=>n.k==="station"?t:-1).filter(n=>n>=0),Ga=At.map((n,t)=>n.k==="company"?t:-1).filter(n=>n>=0),ps=n=>!!At[n]?.p,Ha={chance:[{t:"\u0645\u0639\u0632\u0648\u0645 \u0639\u0644\u0649 \u0627\u0644\u0639\u0634\u0627 \u0641\u064A \u0634\u0627\u0631\u0639 \u0627\u0644\u0623\u0644\u0645\u0627\u0633",go:39},{t:"\u0639\u0646\u062F\u0643 \u0645\u0648\u0639\u062F \u0641\u064A \u0634\u0627\u0631\u0639 \u0627\u0644\u0639\u0646\u0628",go:15},{t:"\u0622\u062E\u0631 \u0642\u0637\u0627\u0631 \u0628\u064A\u0645\u0634\u064A. \u0627\u0646\u062A\u0642\u0644 \u0644\u0623\u0642\u0631\u0628 \u0645\u062D\u0637\u0629\u060C \u0648\u0644\u0648 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628 \u062A\u062F\u0641\u0639 \u0644\u0647 \u0627\u0644\u0636\u0639\u0641",near:"station"},{t:"\u0641\u0632\u062A \u0628\u0645\u0633\u0627\u0628\u0642\u0629 \u062A\u0635\u0648\u064A\u0631",cash:120},{t:"\u0636\u0627\u0639\u062A \u0634\u0646\u0637\u062A\u0643 \u0648\u0639\u0648\u0651\u0636\u062A\u0643 \u0627\u0644\u0634\u0631\u0643\u0629",cash:60},{t:"\u0645\u062E\u0627\u0644\u0641\u0629 \u0648\u0642\u0648\u0641",cash:-40},{t:"\u0646\u0633\u064A\u062A \u062C\u0648\u0627\u0644\u0643 \u0648\u0631\u0627. \u0627\u0631\u062C\u0639 3 \u0645\u0631\u0628\u0639\u0627\u062A",back:3},{t:"\u062A\u0639\u0628\u062A \u0645\u0646 \u0627\u0644\u0633\u0648\u0627\u0642\u0629. \u0627\u0631\u062A\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0641 \u0627\u0644\u0645\u062C\u0627\u0646\u064A",go:10},{t:"\u062F\u062E\u0644\u062A \u0645\u0643\u0627\u0646 \u0645\u0645\u0646\u0648\u0639. \u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646",jail:1},{t:"\u0645\u062D\u0627\u0645\u064A \u0634\u0627\u0637\u0631. \u0627\u062D\u062A\u0641\u0638 \u0628\u0647\u0627 \u0648\u062A\u0637\u0644\u0639\u0643 \u0645\u0646 \u0627\u0644\u0633\u062C\u0646 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629",free:1},{t:"\u062A\u0633\u0631\u0651\u0628 \u0645\u0627\u0621 \u0641\u064A \u0623\u0645\u0644\u0627\u0643\u0643. \u0627\u062F\u0641\u0639 30 \u0639\u0646 \u0643\u0644 \u0628\u064A\u062A \u0648110 \u0639\u0646 \u0643\u0644 \u0641\u0646\u062F\u0642",fix:[30,110]},{t:"\u0627\u0644\u0639\u0634\u0627 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u0643. \u0627\u062F\u0641\u0639 25 \u0644\u0643\u0644 \u0644\u0627\u0639\u0628",each:-25},{t:"\u0628\u0639\u062A \u0633\u064A\u0627\u0631\u062A\u0643 \u0627\u0644\u0642\u062F\u064A\u0645\u0629",cash:150},{t:"\u0627\u0646\u0643\u0633\u0631\u062A \u0634\u0627\u0634\u0629 \u062C\u0648\u0627\u0644\u0643",cash:-60},{t:"\u0645\u0646 \u062C\u062F\u064A\u062F! \u0631\u0648\u062D \u0627\u0644\u0628\u062F\u0627\u064A\u0629",go:0},{t:"\u0631\u062D\u0644\u062A\u0643 \u062A\u0623\u062E\u0631\u062A. \u0627\u0646\u062A\u0638\u0631 \u0641\u064A \u0627\u0644\u0645\u0637\u0627\u0631",go:7}],chest:[{t:"\u0646\u0632\u0644 \u0644\u0643 \u0631\u0627\u062A\u0628 \u0645\u062A\u0623\u062E\u0631",cash:100},{t:"\u0647\u062F\u064A\u0629 \u0646\u062C\u0627\u062D \u0645\u0646 \u0623\u0647\u0644\u0643",cash:50},{t:"\u0631\u062C\u0639\u062A \u0644\u0643 \u0641\u0644\u0648\u0633 \u0641\u0627\u062A\u0648\u0631\u0629 \u063A\u0644\u0637",cash:20},{t:"\u0631\u0628\u062D\u062A \u0633\u062D\u0628 \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062C\u0627\u0631\u064A",cash:80},{t:"\u0641\u0627\u062A\u0648\u0631\u0629 \u0637\u0628\u064A\u0628 \u0627\u0644\u0623\u0633\u0646\u0627\u0646",cash:-70},{t:"\u0631\u0633\u0648\u0645 \u062F\u0648\u0631\u0629 \u062A\u062F\u0631\u064A\u0628\u064A\u0629",cash:-90},{t:"\u062A\u062C\u062F\u064A\u062F \u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0629",cash:-45},{t:"\u0628\u0639\u062A \u0645\u062D\u0635\u0648\u0644 \u062D\u062F\u064A\u0642\u062A\u0643",cash:35},{t:"\u0646\u0642\u0644\u062A \u0644\u0628\u064A\u062A \u062C\u062F\u064A\u062F\u060C \u0648\u0643\u0644 \u0644\u0627\u0639\u0628 \u064A\u0647\u062F\u064A\u0643 20",each:20},{t:"\u0634\u0627\u0647\u062F \u0634\u0647\u062F \u0645\u0639\u0643. \u0627\u062D\u062A\u0641\u0638 \u0628\u0647\u0627 \u0648\u062A\u0637\u0644\u0639\u0643 \u0645\u0646 \u0627\u0644\u0633\u062C\u0646 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629",free:1},{t:"\u0633\u0642\u062A \u0648\u0631\u062E\u0635\u062A\u0643 \u0645\u0646\u062A\u0647\u064A\u0629. \u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646",jail:1},{t:"\u0635\u0628\u063A \u0648\u062A\u0631\u0645\u064A\u0645. \u0627\u062F\u0641\u0639 40 \u0639\u0646 \u0643\u0644 \u0628\u064A\u062A \u0648120 \u0639\u0646 \u0643\u0644 \u0641\u0646\u062F\u0642",fix:[40,120]},{t:"\u0643\u0633\u0628\u062A \u0642\u0636\u064A\u0629 \u062A\u0639\u0648\u064A\u0636",cash:130},{t:"\u0633\u0627\u0647\u0645\u062A \u0641\u064A \u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u062D\u064A",cash:-30},{t:"\u0639\u0637\u0644 \u0641\u064A \u0627\u0644\u0634\u0628\u0643\u0629. \u0627\u0646\u062A\u0642\u0644 \u0644\u0623\u0642\u0631\u0628 \u0634\u0631\u0643\u0629\u060C \u0648\u0644\u0648 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628 \u062A\u062F\u0641\u0639 \u0644\u0647 10 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",near:"company"},{t:"\u0623\u0631\u0628\u0627\u062D \u0623\u0633\u0647\u0645\u0643 \u0648\u0635\u0644\u062A",cash:45}]};var ky={bird:'<g fill="currentColor"><path d="M8.200 4.200a4.300 4.300 0 0 1 6.900 2.300c2.900 1.600 5.400 4.700 7.700 10.300-3.200-1.200-5.300-1.600-7-1.500-1.200 2.300-3.500 3.600-6.300 3.600-4.500 0-7.300-3-7.300-7 0-2 .9-3.700 2.400-4.800L1 6.300l5-.3z"/><path d="M9.500 18.500V22.500M12.700 18V22" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></g><circle cx="10.200" cy="7" r="1.200" fill="var(--cut)"/><path d="M9.800 11.500c1.400 2.200 3.500 3 6 2.700" fill="none" stroke="var(--cut)" stroke-width="1.400" stroke-linecap="round"/>',boat:'<g fill="currentColor"><path d="M11 1.500V15H2.800C6.500 11.500 9.500 7 11 1.500z"/><path d="M12.800 4.500c4 2.500 6.700 6 7.700 10.500h-7.700z"/><path d="M1.500 17h21c-1 3.500-3.300 5.500-6.500 5.500H8c-3.200 0-5.500-2-6.500-5.500z"/></g>',cherry:'<g fill="currentColor"><circle cx="6.700" cy="16.800" r="5.400"/><circle cx="17.600" cy="18" r="4.900"/><path d="M14.500 3.800c2.200-2.500 5.200-3 8-2.300-1.200 3-4.200 4.500-8 2.300z"/></g><path d="M7.200 12C8 8 10.500 5 14.500 3.800 14.700 7.500 15.800 10.500 17.800 13.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M4 15.800c.3-1.200 1-1.900 2.100-2.200" fill="none" stroke="var(--cut)" stroke-width="1.400" stroke-linecap="round"/>',cup:'<g fill="currentColor"><path d="M6 1.500h12V8c0 4.300-2.500 7.200-6 7.200S6 12.300 6 8z"/><path d="M10.800 14.500h2.400V19h-2.400zM7 18.500h10V22.500H7z"/></g><path d="M6 4H2.500c0 4 1.500 6.300 4.500 6.800M18 4h3.500c0 4-1.500 6.300-4.500 6.800" fill="none" stroke="currentColor" stroke-width="1.900"/>',book:'<g fill="currentColor"><path d="M11 5.500C8.500 3.500 5 3 1.500 3.500v15.500c3.500-.5 7 0 9.500 2zM13 5.500c2.500-2 6-2.500 9.500-2v15.500c-3.500-.5-7 0-9.500 2z"/></g><path d="M4 8c1.700 0 3.200.3 4.600 1M4 12c1.700 0 3.200.3 4.600 1M20 8c-1.700 0-3.200.3-4.600 1M20 12c-1.700 0-3.200.3-4.600 1" fill="none" stroke="var(--cut)" stroke-width="1.400" stroke-linecap="round"/>',peak:'<path fill="currentColor" d="M9 3.500l5 8.200 2.300-3.500L23.500 21H.5z"/><path d="M9 3.500l3 5-1.600 1.300L9 8.500 7.400 9.800 6 8.800z" fill="var(--cut)"/>',planet:'<circle cx="12" cy="12" r="6.800" fill="currentColor"/><ellipse cx="12" cy="12" rx="11.200" ry="3.700" transform="rotate(-22 12 12)" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M5.800 14.600c4 .2 9-1.800 12.400-5.200" fill="none" stroke="var(--cut)" stroke-width="1.500" stroke-linecap="round"/>',gem:'<path fill="currentColor" d="M6 2.500h12l5 6.500L12 22.500 1 9z"/><path d="M1.800 9h20.400M8 9l4 12M16 9l-4 12M8 9l4-6 4 6" fill="none" stroke="var(--cut)" stroke-width="1.200" stroke-linejoin="round"/>',start:'<g fill="currentColor"><path d="M4 1.500h2.600V23H4z"/><path d="M6.600 3c4-2.200 6.500 2 10 .8 1.500-.4 2.700-1 4.400-1.800v11c-3 2-5 2-7.200 1-2.700-1.200-4.700-1.300-7.200.2z"/></g>',jail:'<g fill="currentColor"><path fill-rule="evenodd" d="M4 1.500h16a1.500 1.500 0 0 1 1.500 1.500v18a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 21V3A1.500 1.500 0 0 1 4 1.500zM5.500 4.500v15h13v-15z"/><path d="M8 4h1.800v16H8zM11.100 4h1.800v16h-1.800zM14.200 4H16v16h-1.800z"/></g>',gojail:'<g fill="currentColor"><path fill-rule="evenodd" d="M1 2h12.500v20H1zM3.300 4.300v15.400h7.900V4.300z"/><path d="M5 4h1.500v16H5zM8 4h1.500v16H8z"/><path d="M23 10.400h-3.700V6.500L13.800 12l5.500 5.500v-3.900H23z"/></g>',luck:'<g fill="currentColor"><path d="M12 1.500l3.200 6.700 7.300 1-5.300 5.100 1.300 7.300L12 18l-6.500 3.600 1.300-7.300L1.500 9.200l7.300-1z"/></g>',tax:'<g fill="currentColor"><circle cx="12" cy="12" r="10.500"/><path d="M16 7.500L8 16.500" stroke="var(--cut)" stroke-width="2" stroke-linecap="round"/><circle cx="8.600" cy="8.600" r="1.900" fill="var(--cut)"/><circle cx="15.400" cy="15.400" r="1.900" fill="var(--cut)"/></g>',plane:'<path fill="currentColor" d="M21.500 3.200c-1-1-2.600-.8-3.700.3L14.200 7 5 4.800 3.300 6.500l7.600 4-3.700 3.800-3-.4-1.400 1.400 3.700 2 2 3.700 1.400-1.400-.4-3 3.800-3.700 4 7.600 1.700-1.700L16.800 9.800l3.600-3.600c1.100-1.100 2.100-2 1.100-3z"/>',train:'<path fill="currentColor" fill-rule="evenodd" d="M7 2h10a3 3 0 0 1 3 3v10a3.500 3.500 0 0 1-3 3.400L19.500 22h-3l-2-2.500h-5L7.500 22h-3L7 18.400A3.500 3.500 0 0 1 4 15V5a3 3 0 0 1 3-3zm-.5 3.500V11h11V5.500zM8 13.300a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm8 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z"/>',port:'<path d="M12 8v13M6.500 11h11M4 14c.5 4.500 3.500 7 8 7s7.500-2.500 8-7" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/><circle cx="12" cy="5" r="2.700" fill="none" stroke="currentColor" stroke-width="2.200"/>',metro:'<circle cx="12" cy="12" r="10.500" fill="currentColor"/><path d="M6.500 17V8l5.500 6 5.500-6v9" fill="none" stroke="var(--cut)" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',tele:'<path d="M12 10l-5 12M12 10l5 12M9 17.500h6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="12" cy="8" r="2.300" fill="currentColor"/><path d="M7.300 12a6 6 0 0 1 0-8M16.700 12a6 6 0 0 0 0-8M4.300 14.500a10 10 0 0 1 0-13M19.700 14.500a10 10 0 0 0 0-13" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',power:'<path fill="currentColor" d="M14 1L4 14h6l-1.500 9L20 9.500h-6.500z"/>',chest:'<path fill="currentColor" fill-rule="evenodd" d="M5 4h14a3 3 0 0 1 3 3v4H2V7a3 3 0 0 1 3-3zM2 12.500h7.500v2.500h5v-2.500H22V20H2zM11 11.500h2V14h-2z"/>',free:'<path fill="currentColor" fill-rule="evenodd" d="M4 1.500h16a2.500 2.500 0 0 1 2.500 2.500v16a2.500 2.500 0 0 1-2.500 2.500H4A2.500 2.500 0 0 1 1.500 20V4A2.500 2.500 0 0 1 4 1.500zM8 6v12.500h2.800v-4h2.400a4.250 4.250 0 0 0 0-8.500zm2.800 2.500h2.200a1.800 1.800 0 0 1 0 3.600h-2.200z"/>',chance:'<path d="M7.500 8.500C7.500 5.500 9.500 3.500 12 3.500s4.700 1.800 4.700 4.400c0 3.600-4.700 3.600-4.700 7.300" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="20" r="2.100" fill="currentColor"/>',p0:'<path fill="currentColor" fill-rule="evenodd" d="M1.500 5.500h13V17H9.700a2.700 2.700 0 0 0-5.300 0H1.500zM15.500 8.500h4l3 4V17h-1.600a2.700 2.700 0 0 0-5.300 0h-.1zM17.200 10v2.800h3.400L18.700 10z"/><circle cx="7" cy="17.600" r="1.900" fill="currentColor"/><circle cx="18.200" cy="17.600" r="1.900" fill="currentColor"/>',p1:'<path fill="currentColor" d="M21.500 3.200c-1-1-2.600-.8-3.700.3L14.200 7 5 4.800 3.300 6.500l7.600 4-3.700 3.800-3-.4-1.400 1.400 3.700 2 2 3.700 1.400-1.400-.4-3 3.800-3.700 4 7.600 1.700-1.700L16.800 9.800l3.600-3.600c1.100-1.100 2.100-2 1.100-3z"/>',p2:'<path fill="currentColor" d="M12 1.500c4.700 0 8 3.200 8 7.300 0 3.400-2.800 6.300-5 8.200H9c-2.200-1.900-5-4.800-5-8.200 0-4.100 3.300-7.300 8-7.300zM9.500 18.500h5V22h-5z"/><path d="M12 2v14.500" stroke="var(--cut)" stroke-width="1.300"/><path d="M12 2C7.500 5.500 7.700 12 10 16.500M12 2c4.500 3.500 4.300 10 2 14.500" fill="none" stroke="var(--cut)" stroke-width="1.200"/>',p3:'<path fill="currentColor" fill-rule="evenodd" d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2h3.500A2.500 2.500 0 0 1 22 8.500V19a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 2 19V8.500A2.500 2.500 0 0 1 4.500 6zm2 0h4V4h-4z"/><path d="M7 6.500V21M17 6.500V21" stroke="var(--cut)" stroke-width="1.500"/>'},Lr=(n,t="currentColor",e="#12302b",i="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"${i?` width="${i}" height="${i}"`:""} aria-hidden="true" style="color:${t};--cut:${e}">${ky[n]}</svg>`,Wa=(n,t,e,i=128)=>new Promise(s=>{let r=new Image;r.onload=()=>s(r),r.onerror=()=>s(null),r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Lr(n,t,e,i).replaceAll("var(--cut)",e).replaceAll("currentColor",t))});var Ji=["#d1382f","#1f6fd0","#e08a00","#7a3fb0"],_i=1.62,Xe=4.5+_i,Xa="#f3e7c9",Dr="#1b2a25",zy="#173d36",Vy=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,uc=(n,t,e)=>n<t?t:n>e?e:n,Pi=(n,t,e)=>n+(t-n)*e,dc=n=>Math.floor(n/10)%4;function Gy(n){let t=dc(n),e=n%10,i=e?-Xe+_i+e-.5:-Xe+_i/2,s=e?1:_i,r=Xe-_i/2,[a,o]=[[i,r],[r,-i],[-i,-r],[-r,i]][t];return{s:t,k:e,x:a,z:o,w:t%2?_i:s,d:t%2?s:_i}}var ms=At.map((n,t)=>Gy(t)),uu=[[0,-1],[-1,0],[0,1],[1,0]],Gf=[[1,0],[0,-1],[-1,0],[0,1]],Hy=n=>n.k==="land"?Be[n.g].ic:n.k==="station"?{\u0627\u0644\u0645\u0637\u0627\u0631:"plane","\u0645\u062D\u0637\u0629 \u0627\u0644\u0642\u0637\u0627\u0631":"train",\u0627\u0644\u0645\u064A\u0646\u0627\u0621:"port"}[n.n]??"metro":n.k==="company"?n.n.includes("\u0627\u062A\u0635\u0627\u0644\u0627\u062A")?"tele":"power":{start:"start",jail:"jail",gojail:"gojail",free:"free",tax:"tax",chance:"chance",chest:"chest"}[n.k],Hf=n=>n.k==="land"?Be[n.g].c:{station:"#2b3f4a",company:"#5b6472",chance:"#e9b44c",chest:"#9fc5b0",tax:"#e3d3a6"}[n.k]??"#e3d3a6",Wf=n=>["land","station","company"].includes(n.k)?"#fff":Dr;async function Xf(n,{onTap:t,onView:e,light:i=!1}={}){let s=new ac({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!i,s.shadowMap.autoUpdate=!1,s.toneMapping=Qn;let r=Math.min(window.devicePixelRatio||1,i?1.25:2.5),a=new aa,o=new Tn(30,1,.5,120);a.background=new te("#d9c59b"),a.add(new Ma("#fff8e8","#b59b6a",2.1));let l=new wa("#fff3da",1.9);l.position.set(-5,13,6),l.castShadow=!i,l.shadow.mapSize.setScalar(2048),Object.assign(l.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:2,far:30}),l.shadow.bias=-5e-4,l.shadow.normalBias=.02,l.shadow.radius=3,a.add(l);let c=(X,Z=.7,et=0)=>new Ds({color:X,roughness:Z,metalness:et}),h=(X,Z,et=[0,0,0],st)=>{let at=new ln(X,Z);return at.position.set(...et),st&&at.rotation.set(...st),at.castShadow=at.receiveShadow=!0,at},d=new ln(new ls(90,90).rotateX(-Math.PI/2),c("#d9c59b",1));d.position.y=-.42,d.receiveShadow=!0,a.add(d),a.add(h(new ks(Xe*2+.5,.38,Xe*2+.5,3,.12),c("#0f2822",.6),[0,-.2,0]));let u={az:0,el:.95,zoom:1,fx:0,fz:0,span:13,top:!1,inset:{t:70,b:150,l:0,r:0}},p=!1,_=!1,y=!0,m=!1,g=0,b=0,P=!1,E="",C=new H,R=new H,f=()=>e?.({off:p,top:u.top}),x=i?1464:Math.min(s.capabilities.maxTextureSize,3172),v=x/(Xe*2),T=document.createElement("canvas");T.width=T.height=x;let w=T.getContext("2d"),D=new Sr(T);D.colorSpace=gn,D.anisotropy=s.capabilities.getMaxAnisotropy();let k=new ln(new ls(Xe*2,Xe*2).rotateX(-Math.PI/2),new Ds({map:D,roughness:.75}));k.receiveShadow=!0,a.add(k);let I={};await Promise.all([...At.map((X,Z)=>Wa(Hy(X),Wf(X),Hf(X),256).then(et=>I["t"+Z]=et)),...[0,1,2,3].map(X=>Wa("p"+X,"#fff",Ji[X],128).then(Z=>I["p"+X]=Z)),Wa("chance",Dr,"#e9b44c",256).then(X=>I.c=X),Wa("chest",Dr,"#9fc5b0",256).then(X=>I.h=X)]);try{await Promise.all([document.fonts.load("600 20px Plex","\u0623\u0628"),document.fonts.load("400 20px Plex","\u0623\u0628"),document.fonts.load("600 20px Plex","09"),document.fonts.load("400 20px Plex","09")])}catch{}let F=(X,Z,et,st,at)=>{w.beginPath(),w.roundRect(X,Z,et,st,at)};function O(X,Z,et,st,at,Bt,Ut=1.12){let Zt=X.split(" "),ae=he=>`600 ${he}px Plex, system-ui, sans-serif`,jt=at,oe;for(w.fillStyle=Bt,w.textAlign="center",w.textBaseline="middle";jt>at*.5&&(w.font=ae(jt),oe=Zt.length>1&&(X.startsWith("\u0634\u0627\u0631\u0639 ")||w.measureText(X).width>st)?[Zt.slice(0,Math.ceil(Zt.length/2)).join(" "),Zt.slice(Math.ceil(Zt.length/2)).join(" ")]:[X],!oe.every(he=>w.measureText(he).width<=st));jt*=.95);return oe.forEach((he,S)=>w.fillText(he,Z,et+(S-(oe.length-1)/2)*jt*Ut)),jt}let L=null,Y=!1;function W(X){let Z=At[X],et=ms[X],st=L?L.own[X]:-1,at=L?.m[X],Bt=Hf(Z),Ut=Wf(Z),Zt=!et.k,ae=Y;w.save(),w.translate((et.x+Xe)*v,(et.z+Xe)*v),ae||w.rotate([0,-1,2,1][et.s]*Math.PI/2);let jt=(ae?et.w:Zt?_i:1)*v,oe=(ae?et.d:_i)*v,he=.022*v,S=jt>oe*1.2;if(w.beginPath(),w.rect(-jt/2,-oe/2,jt,oe),w.clip(),w.fillStyle=Zt?Xa:Bt,F(-jt/2+he,-oe/2+he,jt-2*he,oe-2*he,.075*v),w.fill(),Zt){let N=I["t"+X];w.fillStyle="#d8a63f",w.beginPath(),w.arc(0,-.22*v,.43*v,0,7),w.fill(),N&&w.drawImage(N,-.27*v,-.49*v,.54*v,.54*v),O(Z.n,0,.5*v,jt*.92,.26*v,Dr,1)}else{let N=I["t"+X],$=st>=0?.3*v:0,G=ae?[[0,1],[1,0],[0,-1],[-1,0]][et.s]:[0,1],V=jt-(G[0]?$:0),dt=oe-(G[1]?$:0),Tt=-G[0]*$/2,ft=-G[1]*$/2,_t=Z.n.includes(" ");if(w.save(),w.translate(Tt,ft),at&&(w.globalAlpha=.5),S?(N&&w.drawImage(N,V*.5-.62*v,-.27*v,.52*v,.52*v),O(Z.n,-V*.5+(V-.66*v)/2+.03*v,Z.p??Z.a?(_t?-.17:-.13)*v:0,V-.74*v,(_t?.22:.25)*v,Ut,1.05),(Z.p??Z.a)&&O(String(Z.p??Z.a).replace(/\d/g,bt=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[bt]),-V*.5+(V-.66*v)/2+.03*v,.3*v,V-.74*v,.22*v,Ut)):(N&&w.drawImage(N,(_t?-.23:-.25)*v,-dt/2+(_t?.07:.1)*v,(_t?.46:.5)*v,(_t?.46:.5)*v),O(Z.n,0,-dt/2+(_t?.75:.8)*v,jt*.93,(_t?.2:.25)*v,Ut,1.05),(Z.p??Z.a)&&O(String(Z.p??Z.a).replace(/\d/g,bt=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[bt]),0,dt/2-.17*v,jt*.9,.215*v,Ut)),w.restore(),at&&(w.save(),w.translate(Tt,ft),w.rotate(-.35),w.fillStyle=Dr,F(-.46*v,-.16*v,.92*v,.32*v,.06*v),w.fill(),O("\u0645\u0631\u0647\u0648\u0646\u0629",0,0,.84*v,.24*v,"#ffd772"),w.restore()),st>=0){let bt=G[0]?[G[0]>0?jt/2-$:-jt/2,-oe/2,$,oe]:[-jt/2,G[1]>0?oe/2-$:-oe/2,jt,$];w.fillStyle=Xa,w.fillRect(...bt);let kt=.035*v;w.fillStyle=Ji[st],F(bt[0]+kt,bt[1]+kt,bt[2]-2*kt,bt[3]-2*kt,.06*v),w.fill();let Qt=.22*v;I["p"+st]&&w.drawImage(I["p"+st],bt[0]+bt[2]/2-Qt/2,bt[1]+bt[3]/2-Qt/2,Qt,Qt)}}w.restore()}function j(){let X=_i*v,Z=x-2*X;w.fillStyle=zy,w.fillRect(X,X,Z,Z),w.strokeStyle="#d8a63f",w.lineWidth=.035*v,F(X+.2*v,X+.2*v,Z-.4*v,Z-.4*v,.25*v),w.stroke();let et=[[-3.2,2.6],[-1.4,3.1],[.4,2.2],[2.6,2.9],[3.3,.9],[2.9,-1.6],[3.1,-3],[.9,-2.6],[-1.1,-3.1],[-3,-2.3],[-3.3,-.2]].map(([st,at])=>[x/2+st*v,x/2+at*v]);w.setLineDash([.16*v,.13*v]),w.strokeStyle="rgba(243,231,201,.35)",w.lineWidth=.045*v,w.beginPath(),w.moveTo(...et[0]);for(let st=1;st<et.length;st++){let[at,Bt]=et[st-1],[Ut,Zt]=et[st];w.quadraticCurveTo(at+(Zt-Bt)*.25,Bt-(Ut-at)*.25,Ut,Zt)}w.stroke(),w.setLineDash([]),et.forEach(([st,at],Bt)=>{w.fillStyle=Bt%3?"#8fc0a7":"#ffd772",w.beginPath(),w.arc(st,at,.085*v,0,7),w.fill()}),O("\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644",x/2,x/2-.05*v,4.4*v,.86*v,Xa);for(let[st,at,Bt,Ut,Zt,ae]of[["c",-2.05,1.45,"#e9b44c","\u062D\u0638",-.12],["h",2.05,1.45,"#9fc5b0","\u0635\u0646\u062F\u0648\u0642",.12]])w.save(),w.translate(x/2+at*v,x/2+Bt*v),w.rotate(ae),w.fillStyle="#0c211c",F(-.83*v,-.49*v,1.72*v,1.1*v,.1*v),w.fill(),w.fillStyle=Xa,F(-.87*v,-.55*v,1.74*v,1.1*v,.1*v),w.fill(),w.fillStyle=Ut,F(-.8*v,-.48*v,1.6*v,.96*v,.07*v),w.fill(),I[st]&&w.drawImage(I[st],.1*v,-.28*v,.56*v,.56*v),O(Zt,-.34*v,0,.8*v,.3*v,Dr),w.restore()}function rt(X){let Z=L?L.own.join()+L.m.join()+Y:"x"+Y;Z===E&&!X||(E=Z,w.fillStyle=Xa,w.fillRect(0,0,x,x),j(),At.forEach((et,st)=>W(st)),D.needsUpdate=!0,De())}let St=c("#f7f1e1",.5),Pt=c("#26333a",.6),Q=c("#d8a63f",.4,.3),Mt=(X,Z=18)=>new xa(X,Z,12),Et=(X,Z,et,st=18)=>new Ls(X,Z,et,st),Lt=(X,Z,et,st=.03)=>new ks(X,Z,et,2,st),yt=Ji.map((X,Z)=>{let et=new hi,st=c(X,.42),at=h(Et(.27,.3,.07,28),St,[0,.035,0]),Bt=h(Et(.22,.22,.03,28),st,[0,.08,0]);et.add(at,Bt);let Ut=new hi;if(Ut.position.y=.1,et.add(Ut),Z===0){Ut.add(h(Lt(.4,.26,.24),st,[-.07,.22,0]),h(Lt(.17,.2,.24),St,[.23,.19,0]),h(Lt(.06,.08,.2,.01),Pt,[.29,.22,0]));for(let ae of[-.16,.2])for(let jt of[-.11,.11])Ut.add(h(Et(.065,.065,.05).rotateX(Math.PI/2),Pt,[ae,.07,jt]))}if(Z===1){let ae=new hi;ae.position.y=.3,ae.rotation.z=.2;let jt=Mt(.1);jt.scale(2.7,1,1);let oe=Lt(.16,.03,.62,.012);ae.add(h(jt,st),h(oe,St,[0,.01,0]),h(Lt(.09,.025,.26,.01),St,[-.23,.03,0]),h(Lt(.1,.16,.025,.01),st,[-.23,.1,0])),Ut.add(h(Et(.02,.03,.24),Q,[0,.12,0]),ae)}if(Z===2){let ae=Mt(.22,24);ae.scale(1,1.08,1);let jt=new br(.222,.022,8,28);Ut.add(h(ae,st,[0,.46,0]),h(jt,St,[0,.46,0],[Math.PI/2,0,0]),h(new Ls(.13,.06,.1,18),St,[0,.24,0]),h(Lt(.13,.1,.13,.02),Pt,[0,.06,0]));for(let oe of[-.05,.05])Ut.add(h(Et(.008,.008,.12),Q,[oe,.15,0]))}Z===3&&Ut.add(h(Lt(.42,.32,.18,.05),st,[0,.2,0]),h(Lt(.04,.33,.19,.01),St,[-.12,.2,0]),h(Lt(.04,.33,.19,.01),St,[.12,.2,0]),h(new br(.075,.02,8,18,Math.PI),Pt,[0,.36,0]));let Zt=new ln(new _a(.36,.44,40).rotateX(-Math.PI/2),new Mr({color:"#ffd772",transparent:!0,depthWrite:!1}));return Zt.position.y=.012,Zt.visible=!1,et.add(Zt),et.userData={ring:Zt,q:Ut},et.scale.setScalar(1.12),a.add(et),et}),$t=(X,Z,et)=>{let st=ms[Z],at=[0,1,2,3].filter(S=>et[S]===Z),Bt=at.indexOf(X),Ut=at.length,[Zt,ae]=Gf[st.s],[jt,oe]=uu[st.s],he=[[[0,-.12]],[[-.24,-.12],[.24,-.12]],[[-.25,.18],[.25,.18],[0,-.32]],[[-.25,.2],[.25,.2],[-.25,-.32],[.25,-.32]]][Ut-1]?.[Bt]??[0,0];return[st.x+Zt*he[0]-jt*-he[1],st.z+ae*he[0]-oe*-he[1]]},Ve=()=>{let X=new ga(.165,.13,4).rotateY(Math.PI/4);return X.translate(0,.225,0),X},Ft=(X,Z,et)=>{let st=new da(X,Z,et);return st.castShadow=!0,st.frustumCulled=!1,st.count=0,a.add(st),st},re=(X,...Z)=>X.translate(...Z),pe=Ft(re(new Un(.17,.16,.19),0,.08,0),c("#f7edd2"),32),Kt=Ft(Ve(),c("#fff",.55),32),We=Ft(re(new ks(.5,.46,.26,2,.03),0,.23,0),c("#f7edd2"),12),Le=Ft(re(new Un(.56,.07,.32),0,.49,0),c("#fff",.55),12),nn=Ft(re(new Un(.3,.14,.05),0,.6,0),Q,12),Te=Ft(re(new Un(.38,.1,.275),0,.3,0),c("#3b5a66",.3),12),In=Ft(re(new Un(.38,.1,.275),0,.13,0),c("#3b5a66",.3),12),_e=new on,un=new te,bn="";function Pn(X){let Z=L?L.h.map((at,Bt)=>at?at+"x"+L.own[Bt]:"").join():"";if(Z===bn&&!X)return;bn=Z;let et=0,st=0;L&&L.h.forEach((at,Bt)=>{if(!at)return;let Ut=ms[Bt],[Zt,ae]=uu[Ut.s],[jt,oe]=Gf[Ut.s],he=_i/2+.16,S=Ut.s*Math.PI/2;if(un.set(Ji[L.own[Bt]]??"#888"),at===5){_e.position.set(Ut.x+Zt*he,0,Ut.z+ae*he),_e.rotation.set(0,S,0),_e.scale.setScalar(1),_e.updateMatrix();for(let N of[We,Le,nn,Te,In])N.setMatrixAt(st,_e.matrix);Le.setColorAt(st,un),st++}else for(let N=0;N<at;N++){let $=(N-(at-1)/2)*.235;_e.position.set(Ut.x+Zt*he+jt*$,0,Ut.z+ae*he+oe*$),_e.rotation.set(0,S,0),_e.scale.setScalar(1),_e.updateMatrix(),pe.setMatrixAt(et,_e.matrix),Kt.setMatrixAt(et,_e.matrix),Kt.setColorAt(et,un),et++}});for(let at of[pe,Kt])at.count=et;for(let at of[We,Le,nn,Te,In])at.count=st;for(let at of[pe,Kt,We,Le,nn,Te,In])at.instanceMatrix.needsUpdate=!0,at.instanceColor&&(at.instanceColor.needsUpdate=!0);ct(),De()}let z=X=>{let Z=document.createElement("canvas");Z.width=Z.height=128;let et=Z.getContext("2d");et.fillStyle="#fffaf0",et.fillRect(0,0,128,128),et.fillStyle="#a5322c";let st={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[X];for(let[Bt,Ut]of st)et.beginPath(),et.arc(64+Bt*31,64+Ut*31,13.5,0,7),et.fill();let at=new Sr(Z);return at.colorSpace=gn,at.anisotropy=4,new Ds({map:at,roughness:.4})},Ln=[3,4,1,6,2,5].map(z),Ce=new ks(.62,.62,.62,3,.09),ve=[0,1].map(()=>{let X=new ln(Ce,Ln);return X.castShadow=!0,X.visible=!1,a.add(X),X}),xt={1:[0,0,0],6:[Math.PI,0,0],2:[-Math.PI/2,0,0],5:[Math.PI/2,0,0],3:[0,0,Math.PI/2],4:[0,0,-Math.PI/2]},Ge=X=>new Nn().setFromEuler(new di(...xt[X])),Dt=null,Gt=()=>{let[X,Z]=ht()||u.top?[0,-1.75]:[u.fx,u.fz];return new H(X,.31,Z)},A=[],M=null,q=matchMedia("(prefers-reduced-motion: reduce)").matches,lt=()=>i||q?.45:1,it=(X,Z,et=0)=>new Promise(st=>{A.push({t0:performance.now()+et*lt(),dur:X*lt(),step:Z,done:st}),De()}),ct=()=>{i||(s.shadowMap.needsUpdate=!0)},ut=[0,0,0,0],J=[0,0,0,0],tt=-1;function mt(X=-1){let Z=ut.map((et,st)=>J[st]?-1:et);yt.forEach((et,st)=>{if(et.visible=!J[st]&&!!L,st===X||J[st])return;let[at,Bt]=$t(st,ut[st],Z);if(Math.hypot(et.position.x-at,et.position.z-Bt)>.01){let Ut=et.position.x,Zt=et.position.z;it(220,ae=>et.position.set(Pi(Ut,at,ae),0,Pi(Zt,Bt,ae)))}et.rotation.y=dc(ut[st])*Math.PI/2}),ct()}let U=()=>{let X=ut.map((Z,et)=>J[et]?-1:Z);yt.forEach((Z,et)=>{if(Z.visible=!J[et]&&!!L,!J[et]){let[st,at]=$t(et,ut[et],X);Z.position.set(st,0,at),Z.rotation.y=dc(ut[et])*Math.PI/2}}),ct(),De()};async function nt(X,Z,et,st){let at=yt[X],Bt=Z,Ut=Math.sign(et),Zt=Math.abs(et),ae=st?70:Zt>12?85:165;for(let jt=0;jt<Zt;jt++){let oe=(Bt+Ut+40)%40,he=at.position.clone(),S=ms[oe],N=dc(oe)*Math.PI/2,$=at.rotation.y,G=Math.atan2(Math.sin(N-$),Math.cos(N-$));ut[X]=oe,X===tt&&Rt(),await it(ae,V=>{at.position.set(Pi(he.x,S.x,V),Math.sin(Math.PI*V)*.28,Pi(he.z,S.z,V)),at.rotation.y=$+G*V,ct()}),Bt=oe}mt()}async function K(X,Z){let et=yt[X],st=et.position.clone();ut[X]=Z;let at=ms[Z];Rt(),await it(700,Bt=>{let Ut=Vy(Bt);et.position.set(Pi(st.x,at.x,Ut),Math.sin(Math.PI*Ut)*2.4,Pi(st.z,at.z,Ut)),ct()}),mt()}let pt={tumble(){if(Dt)return;Dt={t:performance.now()};let X=Gt();ve.forEach((Z,et)=>{Z.visible=!0,Z.position.copy(X).add(new H(et?.5:-.5,.9,0))}),De()},stopDice(){Dt=null},async roll([X,Z]){let et=Dt;Dt=null;let st=Gt(),at=u.az;await Promise.all(ve.map((Bt,Ut)=>{Bt.visible=!0;let Zt=new H(Ut?.52:-.52,0,Ut?-.12:.14).applyAxisAngle(new H(0,1,0),at).add(st),ae=et?Bt.position.clone():Zt.clone().add(new H(0,2.6,2).applyAxisAngle(new H(0,1,0),at)),jt=new Nn().setFromAxisAngle(new H(0,1,0),at+(Ut?-.22:.3)).multiply(Ge(Ut?Z:X)),oe=new H(1,.4,Ut?-.7:.6).normalize(),he=new Nn;return it(620,S=>{let N=1-(1-S)**2,$=S<.55?Pi(ae.y,Zt.y,(S/.55)**2):Zt.y+Math.abs(Math.sin((S-.55)/.45*Math.PI))*.3*(1-S);Bt.position.set(Pi(ae.x,Zt.x,N),$,Pi(ae.z,Zt.z,N)),Bt.quaternion.copy(jt).premultiply(he.setFromAxisAngle(oe,(1-N)*9)),ct()})})),await it(160,()=>{})},setDice(X){let Z=Gt(),et=u.az;ve.forEach((st,at)=>{st.visible=!!X?.[0],st.visible&&(st.position.copy(new H(at?.52:-.52,0,at?-.12:.14).applyAxisAngle(new H(0,1,0),et).add(Z)),st.quaternion.setFromAxisAngle(new H(0,1,0),et+(at?-.22:.3)).multiply(Ge(X[at])))}),ct(),De()},set(X,{place:Z=!0}={}){L=X,rt(),Pn(),J=X?X.p.map(et=>et.o):[0,0,0,0],Z?(ut=X?X.p.map(et=>et.s):[0,0,0,0],U()):mt()},walk:nt,jump:K,turnTo(X,Z=!0){let et=X!==tt;tt=X,yt.forEach((st,at)=>st.userData.ring.visible=at===X&&Z),et&&Rt(),De()},setTop(X){u.top=X,pt.resetView()},resetView(X){p=!1,_=!1,Rt(!0,X),f()},scenicView(){_=!0,p=!1,Object.assign(u,{az:.62,el:.5,zoom:1,fx:0,fz:0,span:ht()?11:8.2}),M=null,ot(),De()},setInset(X){Object.assign(u.inset,X),_?pt.scenicView():p?ot():Rt(!0),De()},view:u,gl:s,get idle(){return!A.length&&!M&&!Dt},start(){y=!1,Qs(),De()},screenOf(X){let Z=ms[X],et=new H(Z.x,0,Z.z).project(o);return[(et.x+1)/2*n.clientWidth,(1-et.y)/2*n.clientHeight]},redraw:()=>rt(!0),get off(){return p}},ht=()=>n.clientWidth>n.clientHeight;function gt(){if(u.top)return{az:0,el:1.5,zoom:1,fx:0,fz:0,span:Xe*2+.3};if(ht())return{az:0,el:1.02,zoom:1,fx:0,fz:.1,span:Xe*2+.5};let X=tt<0?0:tt,Z=ut[X],et=ms[Z],st=et.s,[at,Bt]=uu[st],Ut=uc(st%2?et.z:et.x,-Xe+3.1,Xe-3.1),Zt=Xe-2.75;return{az:st*Math.PI/2,el:1.02,zoom:1,fx:st%2?-at*Zt:Ut,fz:st%2?Ut:-Bt*Zt,span:6.5}}function Rt(X,Z){if((p||_)&&!X)return;let et=gt();et.az=u.az+Math.atan2(Math.sin(et.az-u.az),Math.cos(et.az-u.az)),Z?(Object.assign(u,et),M=null,ot()):M={to:et,from:{...u},t0:performance.now(),d:(u.top||ht()?500:620)*(i?.5:1)},Jt(u.top),De()}function Jt(X){Y!==X&&(Y=X,rt())}function ot(){let X=n.clientWidth||1,Z=n.clientHeight||1,et=u.inset,st=Math.max(80,X-et.l-et.r),at=Math.max(80,Z-et.t-et.b);o.fov=28,o.aspect=X/Z,o.clearViewOffset(),R.set(u.fx,0,u.fz);let Bt=u.el,Ut=C.set(Math.sin(u.az)*Math.cos(Bt),Math.sin(Bt),Math.cos(u.az)*Math.cos(Bt)).clone(),Zt=Math.tan(o.fov*Math.PI/360),ae=u.span>12,jt=X/2,oe=Z/2,he;if(ae){let S=6,N=90,$=()=>{let V=9,dt=-9,Tt=9,ft=-9;for(let _t of[-1,1])for(let bt of[-1,1]){let kt=C.set(_t*(Xe+.25),-.2,bt*(Xe+.25)).project(o);V=Math.min(V,kt.x),dt=Math.max(dt,kt.x),Tt=Math.min(Tt,kt.y),ft=Math.max(ft,kt.y)}return[(dt-V)/2*X,(ft-Tt)/2*Z,(V+dt)/4*X+X/2,Z/2-(Tt+ft)/4*Z]},G=[R.x,R.z];R.set(0,0,0);for(let V=0;V<18;V++){he=(S+N)/2,Nt(Ut,he);let[dt,Tt]=$();dt>st||Tt>at?S=he:N=he}Nt(Ut,N),[,,jt,oe]=$(),R.set(G[0],0,G[1]),Nt(Ut,N/u.zoom),o.setViewOffset(X,Z,jt-(et.l+st/2),oe-(et.t+at/2),X,Z)}else{he=u.span/2/Zt*Z/st,Nt(Ut,he/u.zoom);let S=-C.set(R.x+Math.sin(u.az)*3,-.1,R.z+Math.cos(u.az)*3).project(o).y/2*Z;o.setViewOffset(X,Z,jt-(et.l+st/2),oe-(et.t+(_?at*.5:Math.min(at*.62,at-S-4))),X,Z)}o.updateProjectionMatrix(),o.updateMatrixWorld()}function Nt(X,Z){o.position.copy(R).addScaledVector(X,Z),o.lookAt(R),o.updateProjectionMatrix(),o.updateMatrixWorld()}let Vt=new Map,vt=new Ta,me=new Hn(new H(0,1,0),0),fe=null,Dn=0,Ts=X=>{let Z=n.getBoundingClientRect();return vt.setFromCamera(new ne((X.clientX-Z.left)/Z.width*2-1,1-(X.clientY-Z.top)/Z.height*2),o),vt.ray.intersectPlane(me,new H)},Wr=X=>X?ms.findIndex(Z=>Math.abs(X.x-Z.x)<=Z.w/2&&Math.abs(X.z-Z.z)<=Z.d/2):-1,po=()=>{p||(p=!0,f())};n.addEventListener("pointerdown",X=>{n.setPointerCapture?.(X.pointerId),Vt.set(X.pointerId,[X.clientX,X.clientY]),Dn=0,fe=Vt.size>1?null:{x:X.clientX,y:X.clientY,p:Ts(X),moved:!1,touch:X.pointerType==="touch"}}),n.addEventListener("pointermove",X=>{if(!Vt.has(X.pointerId))return;if(Vt.set(X.pointerId,[X.clientX,X.clientY]),Vt.size===2){let[et,st]=[...Vt.values()],at=Math.hypot(et[0]-st[0],et[1]-st[1]);Dn&&$r(u.zoom*at/Dn),Dn=at;return}if(!fe||_)return;if(!fe.moved){if(Math.hypot(X.clientX-fe.x,X.clientY-fe.y)<(fe.touch?12:6))return;fe.moved=!0,M=null,po()}let Z=Ts(X);Z&&fe.p&&(u.fx=uc(u.fx+fe.p.x-Z.x,-Xe,Xe),u.fz=uc(u.fz+fe.p.z-Z.z,-Xe,Xe),ot(),fe.p=Ts(X),De())});let Xr=X=>{let Z=fe;Vt.delete(X.pointerId),fe=null,Dn=0,Z&&!Z.moved&&X.type==="pointerup"&&!Vt.size&&t?.(Wr(Ts(X)))};n.addEventListener("pointerup",Xr),n.addEventListener("pointercancel",Xr),n.addEventListener("wheel",X=>{X.preventDefault(),$r(u.zoom*Math.exp(-X.deltaY*.0012))},{passive:!1});function $r(X){_||(M=null,u.zoom=uc(X,.5,3),po(),ot(),De())}function De(){!m&&!y&&(m=!0,requestAnimationFrame(qr))}function qr(X){m=!1;let Z=performance.now(),et=!1;if(A.length){let st=A;A=[];for(let at of st){let Bt=(Z-at.t0)/Math.max(1,at.dur);Bt<0?A.push(at):Bt>=1?(at.step(1),at.done()):(at.step(Bt),A.push(at))}et=!0}if(Dt){let st=(Z-Dt.t)/1e3;ve.forEach((at,Bt)=>{at.rotation.set(st*9+Bt,st*7.5,st*6+Bt*2),at.position.y=1.15+Math.sin(st*8+Bt*2)*.16}),et=!0,i||ct()}if(M){let st=Math.min(1,(Z-M.t0)/M.d),at=1-(1-st)**3;for(let Bt of["az","el","zoom","fx","fz","span"])u[Bt]=Pi(M.from[Bt],M.to[Bt],at);st>=1&&(M=null),ot(),et=!0}s.render(a,o),et&&P&&(b=b*.85+Math.min(X-g,400)*.15,b>45&&r>1&&(r=Math.max(1,r-.5),b=16,Qs())),g=X,P=et,(et||A.length)&&De()}function Qs(){let X=n.clientWidth,Z=n.clientHeight;!X||!Z||(s.setPixelRatio(r),s.setSize(X,Z,!1),ot(),ct(),De())}return addEventListener("resize",()=>{_?pt.scenicView():p||Rt(!0,!0),Qs()}),n.addEventListener("webglcontextrestored",()=>{ct(),De()}),rt(!0),U(),pt}var fu=()=>[...Array(16).keys()];function Yf({first:n=0,auc:t=1}={}){return{p:[0,1,2,3].map(()=>({c:kf,s:0,j:0,k:[],o:0})),own:Array(40).fill(-1),h:Array(40).fill(0),m:Array(40).fill(0),t:n,first:n,auc:t,ph:"roll",d:[0,0],db:0,tn:1,rd:1,dk:{chance:fu(),chest:fu()},cd:null,q:[],mv:0,a:null,aq:[],of:[],on:0,bo:[0,0,0,0],ev:[],lg:[],win:-1,why:"",sn:0}}var Li=n=>[0,1,2,3].filter(t=>!n.p[t].o),xi=n=>n.ph==="over"?"over":n.q.length?"debt":n.a?"auc":n.ph,$a=n=>zf-n.h.reduce((t,e)=>t+(e<5?e:0),0),pu=n=>Vf-n.h.filter(t=>t===5).length,qa=(n,t)=>{let e=n.own[t];return e>=0&&At[t].k==="land"&&gi[At[t].g].every(i=>n.own[i]===e)},Di=(n,t)=>At[t].k==="land"&&gi[At[t].g].some(e=>n.h[e]>0),yi=n=>At[n].p/2,Gs=n=>Math.ceil(At[n].p/2*1.1),Xs=n=>Math.ceil(At[n].p/20),$f=(n,t,e)=>t.filter(i=>n.own[i]===e).length;function mu(n,t,{x:e=1,sum:i=n.d[0]+n.d[1],ten:s=!1}={}){let r=At[t],a=n.own[t];return a<0||n.m[t]?0:r.k==="station"?25*2**($f(n,Va,a)-1)*e:r.k==="company"?i*(s||$f(n,Ga,a)===2?10:4):r.r[n.h[t]]*(n.h[t]===0&&qa(n,t)?2:1)}var Hs=(n,t)=>n.p[t].c+n.own.reduce((e,i,s)=>i!==t?e:e+(n.m[s]?yi(s):At[s].p)+(n.h[s]?n.h[s]*Be[At[s].g].cost:0),0),Ws=(n,t)=>n.p[t].c+n.own.reduce((e,i,s)=>i!==t?e:e+(n.m[s]?0:yi(s))+(n.h[s]?n.h[s]*Be[At[s].g].cost/2:0),0),Ae=(n,t,e,i={})=>{n.lg.push({p:t,k:e,...i}),n.lg.length>40&&n.lg.shift(),n.ev.push({p:t,k:e,...i})};function Wy(n){for(let t=0;t<60&&n.ph!=="over";t++){let e=n.q[0];if(e){if(n.p[e.p].o){n.q.shift();continue}if(n.p[e.p].c<e.a)return;n.p[e.p].c-=e.a,e.to>=0&&!n.p[e.to].o&&(n.p[e.to].c+=e.a),n.q.shift(),Ae(n,e.p,"pay",{a:e.a,to:e.to,w:e.w,i:e.i});continue}if(n.mv){let i=n.mv;n.mv=0,Nr(n,n.t,i);continue}if(!n.a&&n.aq.length){let i=n.aq.shift();n.a={i,b:0,by:-1,in:Li(n)},Ae(n,-1,"auc",{i});return}if(n.a)return;n.ph==="dead"&&Zf(n);return}}var gs=(n,t,e,i,s,r)=>{e>0&&n.q.push({p:t,a:e,to:i,w:s,i:r})};function Zf(n){n.db=0,n.cd=null;do n.t=(n.t+1)%4,n.t===n.first&&n.rd++;while(n.p[n.t].o);n.ph="roll",n.tn++}var fc=n=>{n.ph=n.db?"roll":"end"};function gu(n,t){let e=n.p[t];Ae(n,t,"jail",{from:e.s}),e.s=hc,e.j=1,n.db=0,n.ph="end"}function Nr(n,t,e,i){let s=n.p[t],r=s.s;s.s=(r+e+40)%40,Ae(n,t,"move",{from:r,to:s.s,n:e}),e>0&&s.s<r&&(s.c+=Pr,Ae(n,t,"pass",{a:Pr})),Xy(n,t,i)}function Xy(n,t,e={}){let i=n.p[t].s,s=At[i];if(fc(n),s.k==="gojail")return gu(n,t);if(s.k==="tax")return gs(n,t,s.a,-1,"tax",i);if(s.k==="chance"||s.k==="chest"){n.ph="card";return}if(!ps(i))return;let r=n.own[i];if(r<0){n.ph="buy";return}r!==t&&!n.m[i]&&gs(n,t,mu(n,i,e),r,"rent",i)}function $y(n,t,e,i){let s=n.dk[e],r=s.splice(i,1)[0],a=Ha[e][r],o=n.p[t];if(!s.length){let l=n.p.flatMap(c=>c.k);n.dk[e]=fu().filter(c=>!l.includes(e+c)&&!(a.free&&c===r))}if(n.cd={d:e,i:r,p:t},Ae(n,t,"card",{d:e,i:r}),fc(n),a.free&&o.k.push(e+r),a.cash>0&&(o.c+=a.cash),a.cash<0&&gs(n,t,-a.cash,-1,"card"),a.each)for(let l of Li(n))l!==t&&(a.each>0?gs(n,l,a.each,t,"card"):gs(n,t,-a.each,l,"card"));if(a.fix){let l=0;n.own.forEach((c,h)=>{c===t&&n.h[h]&&(l+=n.h[h]===5?a.fix[1]:n.h[h]*a.fix[0])}),gs(n,t,l,-1,"card")}if(a.jail)return gu(n,t);if(a.back)return Nr(n,t,-a.back);if(a.go!==void 0)return Nr(n,t,(a.go-o.s+40)%40||40);if(a.near){let l=a.near==="station"?Va:Ga,c=l.find(h=>h>o.s)??l[0];Nr(n,t,(c-o.s+40)%40,a.near==="station"?{x:2}:{ten:!0})}}function du(n){let t=n.a;n.a=null,t.by>=0?(n.p[t.by].c-=t.b,n.own[t.i]=t.by,Ae(n,t.by,"won",{i:t.i,a:t.b})):Ae(n,-1,"unsold",{i:t.i})}function Ya(n,t,e){let i=At[e];if(i?.k!=="land"||n.own[e]!==t||!qa(n,e))return"set";let s=gi[i.g];return s.some(r=>n.m[r])?"mort":n.h[e]>=5?"max":s.some(r=>n.h[r]<n.h[e])?"even":(n.h[e]<4?$a(n)<1:pu(n)<1)?"bank":n.p[t].c<Be[i.g].cost?"cash":""}var pc=(n,t,e)=>At[e]?.k==="land"&&n.own[e]===t&&n.h[e]>0&&gi[At[e].g].every(i=>n.h[i]<=n.h[e]),mc=(n,t,e)=>ps(e)&&n.own[e]===t&&!n.m[e]&&!Di(n,e),Za=(n,t,e)=>ps(e)&&n.own[e]===t&&!!n.m[e]&&n.p[t].c>=Gs(e)&&!(n.a?.by===t&&n.p[t].c-Gs(e)<n.a.b);function Jf(n,t,e){let i=gi[At[e].g],s=Be[At[e].g].cost/2;if(n.h[e]===5&&$a(n)<4){let r=$a(n)+i.reduce((c,h)=>c+(n.h[h]<5?n.h[h]:0),0),a=i.reduce((c,h)=>c+n.h[h],0),o=Math.min(r,i.length*4),l=Math.floor(o/i.length);o-=l*i.length,i.forEach((c,h)=>{n.h[c]=Math.min(4,l+(h<o?1:0))}),n.p[t].c+=(a-i.reduce((c,h)=>c+n.h[h],0))*s}else n.h[e]--,n.p[t].c+=s}function qy(n,t,e){let i=n.p[t],s=()=>At.map((a,o)=>o).filter(a=>n.own[a]===t),r=(a,o)=>At[a].p-At[o].p;for(let a of[0,1,2])for(;i.c<e;){if(a===1){let l=s().filter(c=>pc(n,t,c)).sort(r)[0];if(l===void 0)break;Jf(n,t,l),Ae(n,t,"sell",{i:l});continue}let o=s().filter(l=>mc(n,t,l)&&(a||!qa(n,l))).sort(r)[0];if(o===void 0)break;n.m[o]=1,i.c+=yi(o),Ae(n,t,"mort",{i:o})}return i.c>=e}var qf=(n,t,e)=>e&&Array.isArray(e.l)&&new Set(e.l).size===e.l.length&&e.l.length<=28&&e.l.every(i=>Number.isInteger(i)&&ps(i)&&n.own[i]===t&&!Di(n,i))&&Number.isInteger(e.c)&&e.c>=0&&Number.isInteger(e.k)&&e.k>=0&&e.k<=n.p[t].k.length;function Vs(n,t){if(!t||t.f===t.t||![t.f,t.t].every(r=>Number.isInteger(r)&&n.p[r]&&!n.p[r].o))return"who";if(!qf(n,t.f,t.g)||!qf(n,t.t,t.r))return"own";let e=r=>r.l.length||r.c||r.k;if(!e(t.g)||!e(t.r))return"empty";let i=r=>r.l.reduce((a,o)=>a+(n.m[o]?Xs(o):0),0),s=r=>n.a?.by===r?n.a.b:0;return n.p[t.f].c-t.g.c+t.r.c-i(t.r)<s(t.f)||n.p[t.f].c<t.g.c?"cashF":n.p[t.t].c-t.r.c+t.g.c-i(t.g)<s(t.t)||n.p[t.t].c<t.r.c?"cashT":""}function Yy(n,t){let e=(i,s,r)=>{for(let a of r.l)n.own[a]=s,n.m[a]&&(n.p[s].c-=Xs(a));n.p[i].c-=r.c,n.p[s].c+=r.c,n.p[s].k.push(...n.p[i].k.splice(0,r.k))};e(t.f,t.t,t.g),e(t.t,t.f,t.r),Ae(n,t.f,"trade",{to:t.t,g:t.g,r:t.r})}function Zy(n,t){let e=n.q[0].to,i=n.p[t],s=At.map((a,o)=>o).filter(a=>n.own[a]===t);for(let a of s)n.h[a]&&(i.c+=n.h[a]*Be[At[a].g].cost/2,n.h[a]=0);if(i.o=1,i.j=0,n.q=n.q.filter(a=>a.p!==t),Ae(n,t,"broke",{to:e}),n.a&&(n.a.in=n.a.in.filter(a=>a!==t)),e>=0&&!n.p[e].o){n.p[e].c+=i.c;let a=0;for(let o of s)n.own[o]=e,n.m[o]&&(a+=Xs(o));n.p[e].k.push(...i.k),gs(n,e,a,-1,"fee")}else{for(let a of s)n.own[a]=-1,n.m[a]=0;for(let a of i.k){let o=a.startsWith("chance")?"chance":"chest";n.dk[o].push(+a.slice(o.length))}n.auc&&Li(n).length>1&&n.aq.push(...s)}i.c=0,i.k=[],t===n.t&&(n.ph="dead",n.mv=0);let r=Li(n);r.length===1&&Kf(n,r[0],"last")}function Kf(n,t,e){n.ph="over",n.win=t,n.why=e,n.a=null,n.q=[],n.aq=[],n.of=[],Ae(n,t,"over",{w:e})}function $s(n,t,e){if(n.ph==="over")return null;let i=structuredClone(n),s=i.p[t],r=xi(i),a=t===i.t;i.ev=[],i.sn=(n.sn??0)+1;let o=()=>(Wy(i),i.of=i.of.filter(l=>!Vs(i,l)),i);if(t===-1){if(e.t==="dice"&&r==="roll"&&e.d?.every(l=>Number.isInteger(l)&&l>=1&&l<=6)){let[l,c]=i.d=e.d,h=i.p[i.t],d=l===c;return i.cd=null,Ae(i,i.t,"dice",{d:[l,c]}),h.j?d?(h.j=0,i.db=0,Ae(i,i.t,"out",{w:"dbl"}),Nr(i,i.t,l+c)):h.j<3?(h.j++,i.ph="end"):(h.j=0,i.db=0,i.ph="end",gs(i,i.t,Zi,-1,"bail"),i.mv=l+c):(i.db=d?i.db+1:0,i.db===3?gu(i,i.t):Nr(i,i.t,l+c)),o()}if(e.t==="draw"&&r==="card"){let l=At[i.p[i.t].s].k;return e.i>=0&&e.i<i.dk[l].length?($y(i,i.t,l,e.i),o()):null}if(e.t==="aucend"&&i.a)return du(i),o();if(e.t==="time"){let l=Li(i).sort((c,h)=>Hs(i,h)-Hs(i,c)||i.p[h].c-i.p[c].c);return Kf(i,l[0],"time"),i}return null}if(!s||s.o)return null;switch(e.t){case"buy":{let l=s.s;if(!a||r!=="buy"||s.c<At[l].p)return null;s.c-=At[l].p,i.own[l]=t,Ae(i,t,"buy",{i:l,a:At[l].p}),fc(i);break}case"skip":if(!a||r!=="buy")return null;fc(i),Ae(i,t,"skip",{i:s.s}),i.auc&&i.aq.push(s.s);break;case"bid":{let l=i.a;if(r!=="auc"||!l.in.includes(t)||l.by===t||!Number.isInteger(e.n)||e.n<=l.b||e.n>s.c)return null;l.b=e.n,l.by=t,Ae(i,t,"bid",{i:l.i,a:e.n}),l.in.length===1&&du(i);break}case"pass":{let l=i.a;if(r!=="auc"||!l.in.includes(t)||l.by===t)return null;l.in=l.in.filter(c=>c!==t),Ae(i,t,"fold",{i:l.i}),(!l.in.length||l.in.length===1&&l.by===l.in[0])&&du(i);break}case"bail":if(!a||r!=="roll"||!s.j||s.c<Zi)return null;s.c-=Zi,s.j=0,Ae(i,t,"out",{w:"pay"});break;case"card":{if(!a||r!=="roll"||!s.j||!s.k.length)return null;let l=s.k.shift(),c=l.startsWith("chance")?"chance":"chest";i.dk[c].push(+l.slice(c.length)),s.j=0,Ae(i,t,"out",{w:"card"});break}case"build":if(!a||!["roll","end"].includes(r)||Ya(i,t,e.i))return null;s.c-=Be[At[e.i].g].cost,i.h[e.i]++,Ae(i,t,"build",{i:e.i,h:i.h[e.i]});break;case"sell":if(!pc(i,t,e.i))return null;Jf(i,t,e.i),Ae(i,t,"sell",{i:e.i});break;case"mort":if(!mc(i,t,e.i))return null;i.m[e.i]=1,s.c+=yi(e.i),Ae(i,t,"mort",{i:e.i});break;case"free":if(!Za(i,t,e.i))return null;i.m[e.i]=0,s.c-=Gs(e.i),Ae(i,t,"free",{i:e.i});break;case"auto":if(r!=="debt"||i.q[0].p!==t||Ws(i,t)<i.q[0].a)return null;qy(i,t,i.q[0].a);break;case"broke":if(r!=="debt"||i.q[0].p!==t||Ws(i,t)>=i.q[0].a)return null;Zy(i,t);break;case"offer":{let l={id:i.on+1,f:t,t:e.to,g:e.g,r:e.r};if(Vs(i,l))return null;i.on++,i.of=i.of.filter(c=>c.f!==t&&!(c.f===e.to&&c.t===t&&c.id===e.re)),i.of.push(l),i.bo[t]=i.tn,Ae(i,t,"offer",{to:e.to,id:l.id});break}case"yes":{let l=i.of.find(c=>c.id===e.id&&c.t===t);if(!l||Vs(i,l))return null;i.of=i.of.filter(c=>c!==l),Yy(i,l);break}case"no":{let l=i.of.find(c=>c.id===e.id&&(c.t===t||c.f===t));if(!l)return null;i.of=i.of.filter(c=>c!==l),Ae(i,t,l.t===t?"refuse":"cancel",{to:l.t===t?l.f:l.t});break}case"end":if(!a||r!=="end")return null;Zf(i);break;default:return null}return o()}var zs=(n,t,e)=>Number.isInteger(n)&&n>=t&&n<=e;function jf(n){return!!n&&Array.isArray(n.p)&&n.p.length===4&&n.p.every(t=>zs(t.c,0,1e7)&&zs(t.s,0,39)&&zs(t.j,0,3)&&Array.isArray(t.k))&&["own","h","m"].every(t=>Array.isArray(n[t])&&n[t].length===40)&&n.own.every(t=>zs(t,-1,3))&&n.h.every(t=>zs(t,0,5))&&zs(n.t,0,3)&&["roll","card","buy","end","over","dead"].includes(n.ph)&&Array.isArray(n.q)&&Array.isArray(n.of)&&Array.isArray(n.lg)&&Array.isArray(n.ev)&&!!n.dk&&Array.isArray(n.dk.chance)&&Array.isArray(n.dk.chest)&&(n.a===null||zs(n.a.i,0,39)&&Array.isArray(n.a.in))}function gc(n,t,e=n.own){let i=0;gi.forEach((a,o)=>{let l=a.filter(h=>e[h]===t).length;if(!l)return;let c=a.reduce((h,d)=>h+(e[d]===t?n.m[d]?yi(d):At[d].p:0),0);i+=c*(l===a.length?2.5:l===a.length-1?1.25:1)+(l===a.length?Be[o].cost*2:0)});let s=Va.filter(a=>e[a]===t).length,r=Ga.filter(a=>e[a]===t).length;return i+200*s*(.85+.15*s)+150*r*(.75+.2*r)}var Jy=(n,t)=>{let e=[...n.own];for(let i of t.g.l)e[i]=t.t;for(let i of t.r.l)e[i]=t.f;return e};function tp(n,t,e){let i=Jy(n,t),s=e===t.f?t.t:t.f,r=a=>{let[o,l]=a===t.f?[t.r,t.g]:[t.g,t.r];return o.c-l.c+45*(o.k-l.k)-o.l.reduce((c,h)=>c+(n.m[h]?Xs(h):0),0)+gc(n,a,i)-gc(n,a)};return[r(e),r(s)]}var ep=(n,t,e)=>{let[i,s]=tp(n,t,e),r=e===t.f?n.p[e].c-t.g.c+t.r.c:n.p[e].c-t.r.c+t.g.c;return i>15&&i>=s*.55&&r>=60};function Ky(n,t,e){let i=[];return gi.forEach(s=>{let r=s.filter(u=>n.own[u]===t),a=s.filter(u=>n.own[u]!==t);if(!r.length||a.length!==1)return;let o=a[0],l=n.own[o];if(l<0||Di(n,o))return;let c=At.map((u,p)=>p).filter(u=>n.own[u]===t&&!s.includes(u)&&!Di(n,u)&&!(At[u].k==="land"&&gi[At[u].g].every(p=>n.own[p]===t))),h={f:t,t:l,r:{l:[o],c:0,k:0}},d=n.p[t].c-120;for(let u of[null,...c])for(let p of[0,.4,.8,1.3,1.9,2.6]){let _=Math.round(At[o].p*p/10)*10;if(_>d||!u&&!_)continue;let y={...h,g:{l:u===null?[]:[u],c:_,k:0}};if(Vs(n,y))continue;let[m,g]=tp(n,y,t);ep(n,y,t)&&g>20&&g>=m*.55&&i.push([m,y])}}),i.sort((s,r)=>r[0]-s[0]),i.length?i[Math.floor(e()*Math.min(3,i.length))][1]:null}var jy=(n,t)=>{let e=0;for(let i=2;i<=12;i++){let s=(n.p[t].s+i)%40;ps(s)&&n.own[s]>=0&&n.own[s]!==t&&(e=Math.max(e,mu(n,s,{sum:7})))}return Math.min(e,500)};function Qf(n,t,e){let i=[...n.own];i[e]=t;let s=gc(n,t,i)-gc(n,t),r=At[e].k==="land"?gi[At[e].g]:null;if(r)for(let a of Li(n))a!==t&&r.every(o=>o===e||n.own[o]===a)&&(s=Math.max(s,At[e].p*1.35));return Math.floor(Math.min(s*.95,n.p[t].c-40)/5)*5}function np(n,t,e=Math.random){if(n.ph==="over"||n.p[t].o)return null;let i=n.p[t],s=xi(n),r=n.of.find(l=>l.t===t);if(r)return{t:ep(n,r,t)?"yes":"no",id:r.id};if(s==="debt")return n.q[0].p!==t?null:{t:Ws(n,t)>=n.q[0].a?"auto":"broke"};if(s==="auc"){let l=n.a;if(!l.in.includes(t)||l.by===t)return null;let c=Qf(n,t,l.i),h=l.b+(c-l.b>120?40:c-l.b>40?20:5);return h<=c&&h<=i.c?{t:"bid",n:h}:{t:"pass"}}if(n.t!==t)return null;let a=n.own.filter((l,c)=>ps(c)&&l<0).length,o=90+jy(n,t);if(s==="buy"){let l=At[i.s].p;return{t:i.c>=l+30||i.c>=l&&Qf(n,t,i.s)>l?"buy":"skip"}}if(s==="roll"&&i.j){if(i.k.length&&a>4)return{t:"card"};if(a>6&&i.c>Zi+200)return{t:"bail"}}if(s==="roll"||s==="end"){let l=At.map((h,d)=>d).filter(h=>!Ya(n,t,h)&&i.c-Be[At[h].g].cost>=o).sort((h,d)=>(At[d].r[n.h[d]+1]-At[d].r[n.h[d]])/Be[At[d].g].cost-(At[h].r[n.h[h]+1]-At[h].r[n.h[h]])/Be[At[h].g].cost)[0];if(l!==void 0)return{t:"build",i:l};let c=At.map((h,d)=>d).filter(h=>Za(n,t,h)&&i.c-Gs(h)>=o+120)[0];if(c!==void 0)return{t:"free",i:c}}if(s==="end"){if(n.tn-n.bo[t]>=8&&!n.of.some(l=>l.f===t)&&e()<.7){let l=Ky(n,t,e);if(l)return{t:"offer",to:l.t,g:l.g,r:l.r}}return{t:"end"}}return null}var Qy=new TextEncoder,ip=n=>[...new Uint8Array(n)].map(t=>t.toString(16).padStart(2,"0")).join(""),sp=async n=>ip(await crypto.subtle.digest("SHA-256",Qy.encode(n))),qs=()=>ip(crypto.getRandomValues(new Uint8Array(16))),Ja=(n,t)=>sp(`darb:commit:${n}:${t}`);async function _u(n,t,e){for(let i=0;;i++){let s=await sp(`${n}:${t}:${i}`),r=parseInt(s.slice(0,12),16),a=Math.floor(2**48/e)*e;if(r<a)return r%e}}async function _c(n,t,e,i,s){let r=`darb:${n}:${t}:${e}:${i}`;return n==="dice"?[1+await _u(r,"a",6),1+await _u(r,"b",6)]:[await _u(r,"c",s)]}async function rp(n){return!n||n.solo?!0:await Ja(n.id,n.r)===n.c&&(await _c(n.k,n.id,n.r,n.x,n.m)).join()===n.v.join()}var xu=new TextEncoder,ap=new TextDecoder,op={brokers:["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"],eager:2,ice:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]},Ni=(n=10)=>[...crypto.getRandomValues(new Uint8Array(n))].map(t=>"23456789abcdefghjkmnpqrstuvwxyz"[t%31]).join(""),yu=class{constructor(t,e,{onMsg:i,onUp:s,onDown:r}){Object.assign(this,{url:t,topic:e,onMsg:i,onUp:s,onDown:r}),this.up=!1,this.tries=0,this.dead=!1,this.open()}open(){if(this.dead)return;clearTimeout(this.retry);let t;try{t=new WebSocket(this.url,"mqtt")}catch{return this.again()}this.ws=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),this.guard=setTimeout(()=>this.up||t.close(),14e3),t.onopen=()=>this.raw(16,[...xc("MQTT"),4,2,0,40,...xc("drb"+Ni(14))]),t.onmessage=e=>this.feed(new Uint8Array(e.data)),t.onclose=()=>{this.ws===t&&(clearInterval(this.ping),clearTimeout(this.guard),this.up&&(this.up=!1,this.onDown?.()),this.again())},t.onerror=()=>{}}again(){this.dead||(this.retry=setTimeout(()=>this.open(),Math.min(1e3*1.7**this.tries++,15e3)))}kick(){this.dead||(!this.ws||this.ws.readyState>1?(this.tries=0,this.open()):this.up&&this.probe())}probe(){this.pong=!1,this.raw(192,[]),setTimeout(()=>{if(!this.pong&&this.up){let t=this.ws;this.up=!1,this.ws=null;try{t.close()}catch{}this.onDown?.(),this.tries=0,this.open()}},3500)}close(){this.dead=!0,clearInterval(this.ping),clearTimeout(this.retry),clearTimeout(this.guard);try{this.ws?.close()}catch{}}raw(t,e){if(this.ws?.readyState!==1)return;let i=[],s=e.length;do{let a=s%128;s>>=7,s&&(a|=128),i.push(a)}while(s);let r=new Uint8Array(1+i.length+e.length);r[0]=t,r.set(i,1),r.set(e,1+i.length),this.ws.send(r)}pub(t,e,i){if(!this.up)return!1;let s=xc(t),r=new Uint8Array(s.length+e.length);return r.set(s),r.set(e,s.length),this.raw(i?49:48,r),!0}feed(t){let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let i=0;for(;e.length-i>=2;){let s=0,r=1,a=i+1,o;do{if(a>=e.length){this.buf=e.slice(i);return}o=e[a++],s+=(o&127)*r,r*=128}while(o&128);if(a+s>e.length)break;this.packet(e[i],e.subarray(a,a+s)),i=a+s}this.buf=e.slice(i)}packet(t,e){let i=t>>4;if(i===2){if(e[1])return this.ws.close();this.raw(130,[0,1,...xc(this.topic+"/#"),0]),this.ping=setInterval(()=>this.raw(192,[]),25e3)}else if(i===9)this.up=!0,this.tries=0,clearTimeout(this.guard),this.onUp?.();else if(i===13)this.pong=!0;else if(i===3){let s=e[0]<<8|e[1];this.pong=!0,this.onMsg(ap.decode(e.subarray(2,2+s)),e.slice(2+s))}}},xc=n=>{let t=xu.encode(n);return[t.length>>8,t.length&255,...t]};async function lp(n,t,{onJson:e,onAudio:i,onLink:s,cfg:r}){let a=async b=>new Uint8Array(await crypto.subtle.digest("SHA-256",xu.encode("darb:"+b+":"+n))),o="darb1/"+[...(await a("topic")).slice(0,12)].map(b=>b.toString(16).padStart(2,"0")).join(""),l=await crypto.subtle.importKey("raw",await a("key"),"AES-GCM",!1,["encrypt","decrypt"]),c=async b=>{let P=crypto.getRandomValues(new Uint8Array(12)),E=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:P},l,b)),C=new Uint8Array(12+E.length);return C.set(P),C.set(E,12),C},h=async b=>new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},l,b.slice(12))),d=new Set,u=[];async function p(b,P){try{let E=await h(P),C=b.slice(o.length+1);if(C[0]==="a")return i?.(E,C.slice(2));let R=JSON.parse(ap.decode(E));if(R.f===t||d.has(R.q))return;d.add(R.q),d.size>400&&d.delete(d.values().next().value),e(R.k,R.d,R.f,R.r)}catch{}}let _=()=>s?.(u.filter(b=>b.up).length),y=b=>u.push(new yu(b,o,{onMsg:p,onUp:()=>{_(),m.onUp?.()},onDown:_})),m={get online(){return u.some(b=>b.up)},get brokers(){return u.map((b,P)=>b.up?r.brokers.indexOf(b.url):-1).filter(b=>b>=0)},async send(b,P,E,C){let R=await c(xu.encode(JSON.stringify({f:t,q:Ni(8),k:b,d:P,r:E}))),f=`${o}/${C?b+"/"+E:b}`;for(let x of u)x.pub(f,R,!!C)},async audio(b,P,E){let C=await c(b),R=u.filter(v=>v.up),f=v=>r.brokers.indexOf(v.url),x=P.filter(v=>v.length);for(;x.length;){let v=R.map(T=>[T,x.filter(w=>w.includes(f(T))).length]).sort((T,w)=>w[1]-T[1])[0];if(!v?.[1])break;v[0].pub(o+"/a/"+E,C),x=x.filter(T=>!T.includes(f(v[0])))}},kick(){u.forEach(b=>b.kick())},close(){u.forEach(b=>b.close()),clearTimeout(g)}};r.brokers.slice(0,r.eager).forEach(y);let g=setTimeout(()=>{m.online||r.brokers.slice(r.eager).forEach(y)},6e3);return m}var vu=[];for(let n=0,t=7;n<89;n++)vu.push(Math.min(32767,Math.round(t))),t=Math.max(t+1,t*1.1);var cp=[-1,-1,-1,-1,2,4,6,8],yc=(n,t,e)=>n<t?t:n>e?e:n;function tv(n){let t=n[0],e=20,i=new Uint8Array(4+n.length/2);i[0]=t&255,i[1]=t>>8&255,i[2]=e;for(let s=0;s<n.length;s++){let r=n[s]-t,a=0,o=vu[e],l=o>>3;r<0&&(a=8,r=-r),r>=o&&(a|=4,r-=o,l+=o),r>=o>>1&&(a|=2,r-=o>>1,l+=o>>1),r>=o>>2&&(a|=1,l+=o>>2),t=yc(a&8?t-l:t+l,-32768,32767),e=yc(e+cp[a&7],0,88),i[4+(s>>1)]|=s&1?a<<4:a}return i}function ev(n){let t=(n[0]|n[1]<<8)<<16>>16,e=n[2],i=new Float32Array((n.length-4)*2);for(let s=0;s<i.length;s++){let r=n[4+(s>>1)]>>(s&1?4:0)&15,a=vu[e],o=a>>3;r&4&&(o+=a),r&2&&(o+=a>>1),r&1&&(o+=a>>2),t=yc(r&8?t-o:t+o,-32768,32767),e=yc(e+cp[r&7],0,88),i[s]=t/32768}return i}var nv=`registerProcessor('tap', class extends AudioWorkletProcessor{constructor(){super();this.o=new Int16Array(1600);this.n=0;this.s=0;this.c=0;this.t=0;this.k=sampleRate/16000}
process(i){const x=i[0][0];if(x)for(let j=0;j<x.length;j++){this.s+=x[j];this.c++;this.t++;if(this.t>=this.k){this.t-=this.k;const v=this.s/this.c;this.s=this.c=0;this.o[this.n++]=Math.max(-1,Math.min(1,v))*32767;if(this.n===1600){this.port.postMessage(this.o.slice());this.n=0}}}return true}})`;function hp({me:n,canTalk:t,ice:e,send:i,relay:s,onChange:r}){let a="all",o=null,l=null,c=null,h=!1,d=null,u=null,p=0,_=0,y=!1,m=new Map,g=new Map,b=document.createElement("div");b.hidden=!0,document.body.append(b);let P=()=>r?.(),E=F=>a==="all"||F.mate,C=()=>{for(let F of m.values())F.sender?.replaceTrack(c&&E(F)?c:null).catch(()=>{})};function R(){let F=!o;if(o??(o=new(window.AudioContext||window.webkitAudioContext)),o.state!=="running"&&o.resume().catch(()=>{}),F)for(let O of m.values())O.watch();return o}let f=F=>{let O=o.createAnalyser();return O.fftSize=512,F.connect(O),O},x=F=>{if(!F)return 0;let O=new Float32Array(F.fftSize);F.getFloatTimeDomainData(O);let L=0;for(let Y of O)L+=Y*Y;return Math.min(1,Math.sqrt(L/O.length)*7)},v=F=>new Promise(O=>{if(F.iceGatheringState==="complete")return O();let L=setTimeout(O,2200);F.addEventListener("icegatheringstatechange",()=>F.iceGatheringState==="complete"&&(clearTimeout(L),O()))});class T{constructor(O){Object.assign(this,O,{mode:"connecting",pc:null,pid:null,sender:null,answer:null,remote:null,an:null,fails:0,nextT:0,rxLevel:0,rxAt:0,seen:[],dead:!1}),this.start()}start(){if(this.relayOnly){this.mode="relay",I();return}this.offerer?this.connect():this.wait=setTimeout(()=>!this.dead&&this.mode==="connecting"&&this.giveUp(),15e3)}drop(){clearTimeout(this.timer),this.pc&&(this.pc.onconnectionstatechange=this.pc.ontrack=null,this.pc.close()),this.pc=this.sender=null}end(){this.dead=!0,clearTimeout(this.retry),clearTimeout(this.wait),this.drop(),this.el?.remove(),this.node?.disconnect()}set(O){this.mode!==O&&(this.mode=O,I(),P())}fresh(O){this.drop(),this.pid=O;let L=this.pc=new RTCPeerConnection({iceServers:e});return L.ontrack=Y=>{this.remote=Y.streams[0]??new MediaStream([Y.track]),this.el||(this.el=Object.assign(document.createElement("audio"),{autoplay:!0}),this.el.setAttribute("playsinline",""),b.append(this.el)),this.el.srcObject=this.remote,this.play(),this.watch()},L.onconnectionstatechange=()=>{if(this.pc!==L)return;let Y=L.connectionState;Y==="connected"?(clearTimeout(this.timer),this.fails=0,this.set("direct")):Y==="failed"?this.giveUp():Y==="disconnected"&&(clearTimeout(this.timer),this.timer=setTimeout(()=>this.pc===L&&L.connectionState!=="connected"&&this.giveUp(),4e3))},this.timer=setTimeout(()=>this.pc===L&&L.connectionState!=="connected"&&this.giveUp(),12e3),this.mode!=="relay"&&this.set("connecting"),L}giveUp(){this.drop(),!this.dead&&(this.fails++,this.set("relay"),this.offerer&&(clearTimeout(this.retry),this.retry=setTimeout(()=>!this.dead&&this.mode!=="direct"&&this.connect(),Math.min(15e3*this.fails,6e4))))}async connect(){let O=Math.random().toString(36).slice(2,9),L=this.fresh(O);try{let Y=L.addTransceiver("audio",{direction:this.talks?"sendrecv":"sendonly"});if(this.sender=Y.sender,c&&E(this)&&await this.sender.replaceTrack(c),await L.setLocalDescription(await L.createOffer()),await v(L),this.pc!==L)return;let W={k:"offer",id:O,sdp:L.localDescription.sdp};i(this.id,W);for(let j of[3e3,6500])setTimeout(()=>this.pc===L&&L.signalingState==="have-local-offer"&&i(this.id,W),j)}catch{this.pc===L&&this.giveUp()}}async signal(O){try{if(O.k==="offer"&&!this.offerer){if(this.pc&&O.id===this.pid){this.answer?.id===this.pid&&i(this.id,this.answer);return}let L=this.fresh(O.id);await L.setRemoteDescription({type:"offer",sdp:O.sdp});let Y=L.getTransceivers()[0];if(t()?(Y.direction="sendrecv",this.sender=Y.sender,c&&E(this)&&await this.sender.replaceTrack(c)):Y.direction="recvonly",await L.setLocalDescription(await L.createAnswer()),await v(L),this.pc!==L)return;this.answer={k:"answer",id:O.id,sdp:L.localDescription.sdp},i(this.id,this.answer)}else O.k==="answer"&&this.offerer&&O.id===this.pid&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:O.sdp})}catch{this.giveUp()}}play(){this.el?.play().then(()=>{y&&(y=!1,P())}).catch(O=>{O.name==="NotAllowedError"&&!y&&(y=!0,P())})}watch(){!o||!this.remote||(this.node?.disconnect(),this.node=o.createMediaStreamSource(this.remote),this.an=f(this.node))}hear(O){if(this.mode==="direct")return;let L=O[3];if(this.seen.includes(L))return;this.seen.push(L),this.seen.length>12&&this.seen.shift();let Y=R();if(Y.state!=="running"){y||(y=!0,P());return}let W=ev(O),j=Y.createBuffer(1,W.length,16e3);j.copyToChannel(W,0);let rt=Y.createBufferSource();rt.buffer=j,rt.connect(Y.destination);let St=Y.currentTime;if(this.nextT<St+.02&&(this.nextT=St+.22),this.nextT>St+1.2)return;rt.start(this.nextT),this.nextT+=j.duration;let Pt=0;for(let Q of W)Pt+=Q*Q;this.rxLevel=Math.min(1,Math.sqrt(Pt/W.length)*7),this.rxAt=performance.now()}get level(){return this.mode==="direct"?x(this.an):performance.now()-this.rxAt<260?this.rxLevel:0}}function w(F){let O=new Map(F.map(L=>[L.id,L]));for(let[L,Y]of m){let W=O.get(L);!W||W.sn!==Y.sn||W.offerer!==Y.offerer||W.talks!==Y.talks?(Y.end(),m.delete(L),P()):Y.mate!==W.mate&&(Y.mate=W.mate,C())}for(let[L,Y]of O)if(!m.has(L)){let W=new T(Y);m.set(L,W);let j=g.get(L);j&&(g.delete(L),!W.offerer&&performance.now()-j.at<15e3&&W.signal(j.m))}}async function D(F){if(F&&!c){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error,{name:"Unsupported"});l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),c=l.getAudioTracks()[0],c.onended=()=>{c=null,h=!1,u?.disconnect(),u=null;for(let O of m.values())O.sender?.replaceTrack(null).catch(()=>{});P()},R(),d=f(o.createMediaStreamSource(l)),C()}h=F,c&&(c.enabled=F),I(),P()}let k=()=>[...m.values()].filter(F=>F.mode==="relay"&&E(F)).map(F=>F.id);async function I(){if(!(!(h&&c&&k().length)||u))try{R();let F=URL.createObjectURL(new Blob([nv],{type:"text/javascript"}));if(await o.audioWorklet.addModule(F),URL.revokeObjectURL(F),u||!l)return;u=new AudioWorkletNode(o,"tap",{numberOfOutputs:0}),o.createMediaStreamSource(l).connect(u),u.port.onmessage=O=>{let L=h?k():[];if(!L.length)return;let Y=O.data,W=0;for(let j=0;j<Y.length;j+=4)W+=Y[j]*Y[j];if(Math.sqrt(W/(Y.length/4))>220&&(p=performance.now()),performance.now()-p<700){let j=tv(Y);j[3]=_=_+1&255,s(j,L,a)}}}catch{u=null}}return{setPeers:w,setMic:D,links:m,get scope(){return a},setScope(F){a!==F&&(a=F,C(),I(),P())},onSignal(F,O){let L=m.get(F);L&&!(O.k==="offer"&&L.offerer)?L.signal(O):O.k==="offer"&&g.set(F,{m:O,at:performance.now()})},onRelay(F,O){m.get(F)?.hear(O)},get micOn(){return h},get blocked(){return y},mode(F){return m.get(F)?.mode},unlock(){R();let F=!1;for(let O of m.values())O.el&&(O.play(),F=!0),O.remote&&!O.an&&O.watch();!F&&y&&(y=!1,P())},level(F){return F===n?h?x(d):0:m.get(F)?.level??0},stats:F=>m.get(F)?.pc?.getStats()}}var Ur=function(n,t){let s=n,r=Ka[t],a=null,o=0,l=null,c=[],h={},d=function(f,x){o=s*4+17,a=(function(v){let T=new Array(v);for(let w=0;w<v;w+=1){T[w]=new Array(v);for(let D=0;D<v;D+=1)T[w][D]=null}return T})(o),u(0,0),u(o-7,0),u(0,o-7),y(),_(),g(f,x),s>=7&&m(f),l==null&&(l=E(s,r,c)),b(l,x)},u=function(f,x){for(let v=-1;v<=7;v+=1)if(!(f+v<=-1||o<=f+v))for(let T=-1;T<=7;T+=1)x+T<=-1||o<=x+T||(0<=v&&v<=6&&(T==0||T==6)||0<=T&&T<=6&&(v==0||v==6)||2<=v&&v<=4&&2<=T&&T<=4?a[f+v][x+T]=!0:a[f+v][x+T]=!1)},p=function(){let f=0,x=0;for(let v=0;v<8;v+=1){d(!0,v);let T=xs.getLostPoint(h);(v==0||f>T)&&(f=T,x=v)}return x},_=function(){for(let f=8;f<o-8;f+=1)a[f][6]==null&&(a[f][6]=f%2==0);for(let f=8;f<o-8;f+=1)a[6][f]==null&&(a[6][f]=f%2==0)},y=function(){let f=xs.getPatternPosition(s);for(let x=0;x<f.length;x+=1)for(let v=0;v<f.length;v+=1){let T=f[x],w=f[v];if(a[T][w]==null)for(let D=-2;D<=2;D+=1)for(let k=-2;k<=2;k+=1)D==-2||D==2||k==-2||k==2||D==0&&k==0?a[T+D][w+k]=!0:a[T+D][w+k]=!1}},m=function(f){let x=xs.getBCHTypeNumber(s);for(let v=0;v<18;v+=1){let T=!f&&(x>>v&1)==1;a[Math.floor(v/3)][v%3+o-8-3]=T}for(let v=0;v<18;v+=1){let T=!f&&(x>>v&1)==1;a[v%3+o-8-3][Math.floor(v/3)]=T}},g=function(f,x){let v=r<<3|x,T=xs.getBCHTypeInfo(v);for(let w=0;w<15;w+=1){let D=!f&&(T>>w&1)==1;w<6?a[w][8]=D:w<8?a[w+1][8]=D:a[o-15+w][8]=D}for(let w=0;w<15;w+=1){let D=!f&&(T>>w&1)==1;w<8?a[8][o-w-1]=D:w<9?a[8][15-w-1+1]=D:a[8][15-w-1]=D}a[o-8][8]=!f},b=function(f,x){let v=-1,T=o-1,w=7,D=0,k=xs.getMaskFunction(x);for(let I=o-1;I>0;I-=2)for(I==6&&(I-=1);;){for(let F=0;F<2;F+=1)if(a[T][I-F]==null){let O=!1;D<f.length&&(O=(f[D]>>>w&1)==1),k(T,I-F)&&(O=!O),a[T][I-F]=O,w-=1,w==-1&&(D+=1,w=7)}if(T+=v,T<0||o<=T){T-=v,v=-v;break}}},P=function(f,x){let v=0,T=0,w=0,D=new Array(x.length),k=new Array(x.length);for(let L=0;L<x.length;L+=1){let Y=x[L].dataCount,W=x[L].totalCount-Y;T=Math.max(T,Y),w=Math.max(w,W),D[L]=new Array(Y);for(let Pt=0;Pt<D[L].length;Pt+=1)D[L][Pt]=255&f.getBuffer()[Pt+v];v+=Y;let j=xs.getErrorCorrectPolynomial(W),St=ja(D[L],j.getLength()-1).mod(j);k[L]=new Array(j.getLength()-1);for(let Pt=0;Pt<k[L].length;Pt+=1){let Q=Pt+St.getLength()-k[L].length;k[L][Pt]=Q>=0?St.getAt(Q):0}}let I=0;for(let L=0;L<x.length;L+=1)I+=x[L].totalCount;let F=new Array(I),O=0;for(let L=0;L<T;L+=1)for(let Y=0;Y<x.length;Y+=1)L<D[Y].length&&(F[O]=D[Y][L],O+=1);for(let L=0;L<w;L+=1)for(let Y=0;Y<x.length;Y+=1)L<k[Y].length&&(F[O]=k[Y][L],O+=1);return F},E=function(f,x,v){let T=up.getRSBlocks(f,x),w=dp();for(let k=0;k<v.length;k+=1){let I=v[k];w.put(I.getMode(),4),w.put(I.getLength(),xs.getLengthInBits(I.getMode(),f)),I.write(w)}let D=0;for(let k=0;k<T.length;k+=1)D+=T[k].dataCount;if(w.getLengthInBits()>D*8)throw"code length overflow. ("+w.getLengthInBits()+">"+D*8+")";for(w.getLengthInBits()+4<=D*8&&w.put(0,4);w.getLengthInBits()%8!=0;)w.putBit(!1);for(;!(w.getLengthInBits()>=D*8||(w.put(236,8),w.getLengthInBits()>=D*8));)w.put(17,8);return P(w,T)};h.addData=function(f,x){x=x||"Byte";let v=null;switch(x){case"Numeric":v=iv(f);break;case"Alphanumeric":v=sv(f);break;case"Byte":v=rv(f);break;case"Kanji":v=av(f);break;default:throw"mode:"+x}c.push(v),l=null},h.isDark=function(f,x){if(f<0||o<=f||x<0||o<=x)throw f+","+x;return a[f][x]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let f=1;for(;f<40;f++){let x=up.getRSBlocks(f,r),v=dp();for(let w=0;w<c.length;w++){let D=c[w];v.put(D.getMode(),4),v.put(D.getLength(),xs.getLengthInBits(D.getMode(),f)),D.write(v)}let T=0;for(let w=0;w<x.length;w++)T+=x[w].dataCount;if(v.getLengthInBits()<=T*8)break}s=f}d(!1,p())},h.createTableTag=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let v="";v+='<table style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: "+x+"px;",v+='">',v+="<tbody>";for(let T=0;T<h.getModuleCount();T+=1){v+="<tr>";for(let w=0;w<h.getModuleCount();w+=1)v+='<td style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: 0px;",v+=" width: "+f+"px;",v+=" height: "+f+"px;",v+=" background-color: ",v+=h.isDark(T,w)?"#000000":"#ffffff",v+=";",v+='"/>';v+="</tr>"}return v+="</tbody>",v+="</table>",v},h.createSvgTag=function(f,x,v,T){let w={};typeof arguments[0]=="object"&&(w=arguments[0],f=w.cellSize,x=w.margin,v=w.alt,T=w.title),f=f||2,x=typeof x>"u"?f*4:x,v=typeof v=="string"?{text:v}:v||{},v.text=v.text||null,v.id=v.text?v.id||"qrcode-description":null,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-title":null;let D=h.getModuleCount()*f+x*2,k,I,F,O,L="",Y;for(Y="l"+f+",0 0,"+f+" -"+f+",0 0,-"+f+"z ",L+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',L+=w.scalable?"":' width="'+D+'px" height="'+D+'px"',L+=' viewBox="0 0 '+D+" "+D+'" ',L+=' preserveAspectRatio="xMinYMin meet"',L+=T.text||v.text?' role="img" aria-labelledby="'+C([T.id,v.id].join(" ").trim())+'"':"",L+=">",L+=T.text?'<title id="'+C(T.id)+'">'+C(T.text)+"</title>":"",L+=v.text?'<description id="'+C(v.id)+'">'+C(v.text)+"</description>":"",L+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',L+='<path d="',F=0;F<h.getModuleCount();F+=1)for(O=F*f+x,k=0;k<h.getModuleCount();k+=1)h.isDark(F,k)&&(I=k*f+x,L+="M"+I+","+O+Y);return L+='" stroke="transparent" fill="black"/>',L+="</svg>",L},h.createDataURL=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let v=h.getModuleCount()*f+x*2,T=x,w=v-x;return hv(v,v,function(D,k){if(T<=D&&D<w&&T<=k&&k<w){let I=Math.floor((D-T)/f),F=Math.floor((k-T)/f);return h.isDark(F,I)?0:1}else return 1})},h.createImgTag=function(f,x,v){f=f||2,x=typeof x>"u"?f*4:x;let T=h.getModuleCount()*f+x*2,w="";return w+="<img",w+=' src="',w+=h.createDataURL(f,x),w+='"',w+=' width="',w+=T,w+='"',w+=' height="',w+=T,w+='"',v&&(w+=' alt="',w+=C(v),w+='"'),w+="/>",w};let C=function(f){let x="";for(let v=0;v<f.length;v+=1){let T=f.charAt(v);switch(T){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=T;break}}return x},R=function(f){f=typeof f>"u"?2:f;let v=h.getModuleCount()*1+f*2,T=f,w=v-f,D,k,I,F,O,L={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},W="";for(D=0;D<v;D+=2){for(I=Math.floor((D-T)/1),F=Math.floor((D+1-T)/1),k=0;k<v;k+=1)O="\u2588",T<=k&&k<w&&T<=D&&D<w&&h.isDark(I,Math.floor((k-T)/1))&&(O=" "),T<=k&&k<w&&T<=D+1&&D+1<w&&h.isDark(F,Math.floor((k-T)/1))?O+=" ":O+="\u2588",W+=f<1&&D+1>=w?Y[O]:L[O];W+=`
`}return v%2&&f>0?W.substring(0,W.length-v-1)+Array(v+1).join("\u2580"):W.substring(0,W.length-1)};return h.createASCII=function(f,x){if(f=f||1,f<2)return R(x);f-=1,x=typeof x>"u"?f*2:x;let v=h.getModuleCount()*f+x*2,T=x,w=v-x,D,k,I,F,O=Array(f+1).join("\u2588\u2588"),L=Array(f+1).join("  "),Y="",W="";for(D=0;D<v;D+=1){for(I=Math.floor((D-T)/f),W="",k=0;k<v;k+=1)F=1,T<=k&&k<w&&T<=D&&D<w&&h.isDark(I,Math.floor((k-T)/f))&&(F=0),W+=F?O:L;for(I=0;I<f;I+=1)Y+=W+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(f,x){x=x||2;let v=h.getModuleCount();for(let T=0;T<v;T++)for(let w=0;w<v;w++)f.fillStyle=h.isDark(T,w)?"black":"white",f.fillRect(w*x,T*x,x,x)},h};Ur.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};Ur.createStringToBytes=function(n,t){let e=(function(){let s=lv(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),d=r(),u=String.fromCharCode(l<<8|c),p=h<<8|d;o[u]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var xn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ka={L:1,M:0,Q:3,H:2},_s={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},xs=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case _s.PATTERN000:return function(o,l){return(o+l)%2==0};case _s.PATTERN001:return function(o,l){return o%2==0};case _s.PATTERN010:return function(o,l){return l%3==0};case _s.PATTERN011:return function(o,l){return(o+l)%3==0};case _s.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case _s.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case _s.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case _s.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=ja([1],0);for(let l=0;l<a;l+=1)o=o.multiply(ja([1,ys.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case xn.MODE_NUMBER:return 10;case xn.MODE_ALPHA_NUM:return 9;case xn.MODE_8BIT_BYTE:return 8;case xn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case xn.MODE_NUMBER:return 12;case xn.MODE_ALPHA_NUM:return 11;case xn.MODE_8BIT_BYTE:return 16;case xn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case xn.MODE_NUMBER:return 14;case xn.MODE_ALPHA_NUM:return 13;case xn.MODE_8BIT_BYTE:return 16;case xn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1){let p=0,_=a.isDark(d,u);for(let y=-1;y<=1;y+=1)if(!(d+y<0||o<=d+y))for(let m=-1;m<=1;m+=1)u+m<0||o<=u+m||y==0&&m==0||_==a.isDark(d+y,u+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let d=0;d<o-1;d+=1)for(let u=0;u<o-1;u+=1){let p=0;a.isDark(d,u)&&(p+=1),a.isDark(d+1,u)&&(p+=1),a.isDark(d,u+1)&&(p+=1),a.isDark(d+1,u+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(d,u)&&!a.isDark(d,u+1)&&a.isDark(d,u+2)&&a.isDark(d,u+3)&&a.isDark(d,u+4)&&!a.isDark(d,u+5)&&a.isDark(d,u+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,d)&&!a.isDark(u+1,d)&&a.isDark(u+2,d)&&a.isDark(u+3,d)&&a.isDark(u+4,d)&&!a.isDark(u+5,d)&&a.isDark(u+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1)a.isDark(u,d)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),ys=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),ja=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=ys.gexp(ys.glog(i.getAt(a))+ys.glog(s.getAt(o)));return ja(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=ys.glog(i.getAt(0))-ys.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=ys.gexp(ys.glog(s.getAt(o))+r);return ja(a,0).mod(s)},i},up=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},i=function(s,r){switch(r){case Ka.L:return n[(s-1)*4+0];case Ka.M:return n[(s-1)*4+1];case Ka.Q:return n[(s-1)*4+2];case Ka.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],d=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(t(d,u))}return l},e})(),dp=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},iv=function(n){let t=xn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},sv=function(n){let t=xn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},rv=function(n){let t=xn.MODE_8BIT_BYTE,e=n,i=Ur.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},av=function(n){let t=xn.MODE_KANJI,e=n,i=Ur.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},fp=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},ov=function(){let n=0,t=0,e=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},lv=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},cv=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,d){s[h*e+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,d=o(h);c.writeByte(h);let u=0;for(;d.length-u>255;)c.writeByte(255),c.writeBytes(d,u,255),u+=255;c.writeByte(d.length-u),c.writeBytes(d,u,d.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,d=0,u=0,p={};return p.write=function(_,y){if(_>>>y)throw"length over";for(;d+y>=8;)h.writeByte(255&(_<<d|u)),y-=8-d,_>>>=8-d,u=0,d=0;u=_<<d|u,d=d+y},p.flush=function(){d>0&&h.writeByte(u)},p},o=function(c){let h=1<<c,d=(1<<c)+1,u=c+1,p=l();for(let b=0;b<h;b+=1)p.add(String.fromCharCode(b));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(d));let _=fp(),y=a(_);y.write(h,u);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let b=String.fromCharCode(s[m]);m+=1,p.contains(g+b)?g=g+b:(y.write(p.indexOf(g),u),p.size()<4095&&(p.size()==1<<u&&(u+=1),p.add(g+b)),g=b)}return y.write(p.indexOf(g),u),y.write(d,u),y.flush(),_.toByteArray()},l=function(){let c={},h=0,d={};return d.add=function(u){if(d.contains(u))throw"dup key:"+u;c[u]=h,h+=1},d.size=function(){return h},d.indexOf=function(u){return c[u]},d.contains=function(u){return typeof c[u]<"u"},d};return r},hv=function(n,t,e){let i=cv(n,t);for(let o=0;o<t;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,e(l,o));let s=fp();i.write(s);let r=ov(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},pp=Ur,Fb=Ur.stringToBytes;var yn,mp=()=>{try{return yn??(yn=new(window.AudioContext||window.webkitAudioContext)),yn.state==="suspended"&&yn.resume(),yn.state!=="closed"}catch{return!1}};function Cn(n,t,e,i,s="sine",r=n){let a=yn.createOscillator(),o=yn.createGain();a.type=s,a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(r,t+e),o.gain.setValueAtTime(i,t),o.gain.exponentialRampToValueAtTime(1e-4,t+e),a.connect(o).connect(yn.destination),a.start(t),a.stop(t+e)}function vs(n,t,e,i,s=1){let r=yn.sampleRate*t|0,a=yn.createBuffer(1,r,yn.sampleRate),o=a.getChannelData(0);for(let d=0;d<r;d++)o[d]=(Math.random()*2-1)*(1-d/r)**3;let l=yn.createBufferSource(),c=yn.createBiquadFilter(),h=yn.createGain();l.buffer=a,c.type="bandpass",c.frequency.value=i,c.Q.value=s,h.gain.value=e,l.connect(c).connect(h).connect(yn.destination),l.start(n)}var On=n=>()=>{mp()&&n(yn.currentTime)},ke={unlock:mp,dice:On(n=>[0,.09,.16,.3,.37].forEach((t,e)=>{vs(n+t,.045,.42-e*.05,1900-e*130,1.4),Cn(260-e*18,n+t,.05,.1,"triangle",150)})),step:On(n=>vs(n,.03,.16,1300,1.6)),coin:On(n=>{Cn(1320,n,.12,.06,"triangle"),Cn(1760,n+.07,.2,.06,"triangle")}),pay:On(n=>{Cn(440,n,.14,.08,"triangle",330),Cn(330,n+.1,.2,.08,"triangle",247)}),build:On(n=>{vs(n,.05,.4,700,1.2),vs(n+.13,.05,.4,800,1.2),Cn(190,n+.13,.1,.16,"triangle",120)}),card:On(n=>vs(n,.16,.28,3200,.6)),jail:On(n=>{for(let t of[0,.16])Cn(150,n+t,.3,.26,"square",70),vs(n+t,.06,.3,2600,2)}),bid:On(n=>Cn(880,n,.09,.07,"sine",990)),sold:On(n=>{vs(n,.05,.6,600,1),Cn(160,n,.16,.3,"sine",80)}),turn:On(n=>{Cn(523,n,.16,.09,"triangle"),Cn(784,n+.12,.26,.09,"triangle")}),ask:On(n=>[660,660,880].forEach((t,e)=>Cn(t,n+e*.12,.14,.08,"triangle"))),tick:On(n=>vs(n,.03,.22,2400,3)),join:On(n=>[392,440,587].forEach((t,e)=>Cn(t,n+e*.11,.42,.1,"triangle"))),end:On(n=>[392,523,659,784].forEach((t,e)=>{Cn(t,n+e*.14,.5,.11,"triangle"),Cn(t/2,n+e*.14,.4,.07,"sine")}))};var Yt=n=>document.querySelector(n),Qe=n=>String(n).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),se=()=>performance.now(),Uc=n=>String(n??"").replace(/[\u0000-\u001f‪-‮⁦-⁩<>]/g,"").replace(/\s+/g," ").trim().slice(0,14),Hr=n=>String(n).replace(/&#\d+;|\d%?/g,t=>t[0]==="&"?t:"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t[0]]+(t[1]?"\u066A":"")).replace(/[\ue000-\ue009]/g,t=>t.charCodeAt(0)-57344),lo=n=>String(n).replace(/\d/g,t=>String.fromCharCode(57344+ +t)),Ec=n=>n.replace(/(^|>)([^<]+)/g,(t,e,i)=>e+Hr(i)),uv=(document.currentScript?.src.match(/v=(\w+)/)??[])[1];async function dv(){try{let n=((await(await fetch(location.pathname,{cache:"no-store"})).text()).match(/app\.js\?v=(\w+)/)??[])[1];if(!n||n===uv||sessionStorage.getItem("darb:upd")===n||!oo.includes(ie))return;sessionStorage.setItem("darb:upd",n),location.reload()}catch{}}var ri={...op,...window.DARB_CFG||{}},Ou=6048e5,Vr={get(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}},set(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}},cn={get:n=>Vr.get("darb:"+n),set:(n,t)=>Vr.set("darb:"+n,t)},co={get(n){try{return sessionStorage.getItem("darb:"+n)}catch{return null}},set(n,t){try{sessionStorage.setItem("darb:"+n,t)}catch{}}},fv=()=>Uc(Vr.get("store:nm")??Vr.get("shz:nm")??""),pv=n=>Vr.set("store:nm",n);try{for(let n of Object.keys(localStorage))n.startsWith("darb:room:")&&Date.now()-(Vr.get(n)?.t??0)>Ou&&localStorage.removeItem(n)}catch{}var Op=(n={})=>({e:0,n:0,by:null,h:null,seats:[null,null,null,null],on:!1,opt:{time:0,auc:1,turn:0},g:null,gm:0,rng:null,fair:null,done:[],el:0,sc:[0,0,0,0],al:null,...n}),Ac=n=>Number.isInteger(n),Gr=n=>typeof n=="string"&&n.length<40,Bu=n=>!!n&&Ac(n.e)&&Ac(n.n)&&Array.isArray(n.seats)&&n.seats.length===4&&n.seats.every(t=>t===null||Gr(t?.id)&&typeof t.nm=="string"&&t.nm.length<24)&&!!n.opt&&Array.isArray(n.done)&&Array.isArray(n.sc)&&n.sc.length===4&&(n.g===null||jf(n.g))&&(n.rng===null||Gr(n.rng?.id)&&Array.isArray(n.rng.sk)),gp=(n,t)=>n.e-t.e||n.n-t.n,B=Op(),$e=null,Ot=null,si="p",ws=null,so=fv(),Js=(n=>({time:[0,60,90].includes(n?.time)?n.time:0,auc:[0,1].includes(n?.auc)?n.auc:1,turn:[0,60].includes(n?.turn)?n.turn:0}))(cn.get("opt")),ze=null,Ze=null,ho=0,Je=!1,ie=null,Fe=null,Rc=1/0,Me=null,Mn=null,to=[],eo=!1,ye={v:0,open:!0,mute:[],q:[]},Sn=new Map,mv=Ni(6),Bp=8,gv=6,qn=n=>B.seats.findIndex(t=>t?.id===n),be=()=>Ot?qn(Ot):-1,Ui=n=>{if(n===Ot)return!0;let t=Sn.get(n);return!!t&&se()-t.at<17e3},uo=n=>!!B.seats[n]&&Ui(B.seats[n].id),Tu=()=>B.seats.every(Boolean),ro=()=>B.h&&qn(B.h)>=0&&Ui(B.h)?B.h:B.seats.find((n,t)=>uo(t))?.id??null,kp=()=>B.seats.filter((n,t)=>uo(t)).map(n=>n.id),Or=new Map,Ki=n=>Ui(n)?(Or.delete(n),0):(Or.has(n)||Or.set(n,se()),se()-Or.get(n)),Fc=()=>[...Sn].filter(([n,t])=>t.in&&Ui(n)&&qn(n)<0).map(([n])=>n).sort(),js=()=>B.g?.ph==="over",Zn=()=>B.on&&!!B.g&&!js(),Ss=n=>lo(B.seats[n]?.nm??"")||(B.seats[n]?n===be()?"\u0623\u0646\u062A":`\u0644\u0627\u0639\u0628 ${n+1}`:`\u0643\u0645\u0628\u064A\u0648\u062A\u0631 ${n+1}`),tn=n=>n===be()?"\u0623\u0646\u062A":Ss(n),Cc=n=>{let t=qn(n);return t>=0?tn(t):lo(Sn.get(n)?.nm??"")||"\u0636\u064A\u0641"},zp=()=>location.origin+location.pathname,Eu=()=>zp()+"#"+$e,Au=()=>zp()+"#g-"+$e,_v=()=>ho>0?se()-Rc>(B.on?2500:0):B.seats.filter(Boolean).length<2,zn=()=>Je&&!!Ot&&ro()===Ot&&(B.h===Ot||B.by===Ot||se()-Rc>12e3);function vi(){return!zn()||!_v()?!1:(B.by!==Ot&&(B={...B,e:B.e+1,by:Ot,rng:null},kn({})),!0)}var Mi=0,_p=se();function kn(n){B={...B,...n,el:Math.round(Mi),n:B.n+1},kc(!0)}var Vp=n=>[...B.done.slice(-23),n];function ao(){Mi=0,kn({on:!0,g:Yf({first:Math.floor(Math.random()*4),auc:B.opt.auc}),gm:B.gm+1,rng:null,fair:null,al:null})}var Gp=["roll","buy","skip","end","bail","card"];function Hp(n,t){let e=qn(n);if(e<0||t?.p!==e||!t.a)return"seat";if(B.done.includes(t.aid))return Bc(),"";if(!Zn())return"off";if(Gp.includes(t.a.t)&&t.tn!==B.g.tn)return"late";if(t.a.t==="roll")return Xp(e,n,t.aid,t.a.c);let i=$s(B.g,e,t.a);return i?(kn({g:i,done:Vp(t.aid)}),""):t.a.t==="bid"?"bid":["yes","offer"].includes(t.a.t)?"trade":"no"}var Wp=n=>{try{let t=JSON.parse(co.get(n)??"{}");return t&&typeof t=="object"&&!Array.isArray(t)?t:{}}catch{return{}}},ii=Wp("sec"),Ms=Wp("wit"),Ys={},Mu={key:"",at:0},kr=!1,ku=(n,t)=>{ii[n]=t;for(let e of Object.keys(ii).slice(0,-6))delete ii[e];co.set("sec",JSON.stringify(ii))},bc=(n,t)=>typeof n=="string"&&n.length===t&&/^[0-9a-f]+$/.test(n);function Xp(n,t,e,i){let s=xi(B.g);if(B.rng||!["roll","card"].includes(s)||n!==B.g.t||i&&!bc(i,64))return"no";let r=s==="roll"?"dice":At[B.g.p[n].s].k;return kn({rng:{id:e,k:r,m:r==="dice"?0:B.g.dk[r].length,p:n,by:t,c:i??null,w:null,x:null,sk:[],no:[]},done:Vp(e)}),qp(),""}function $p(n,t,e){let i=$s(B.g,-1,n.k==="dice"?{t:"dice",d:t}:{t:"draw",i:t[0]});kn({rng:null,...i?{g:i,fair:e}:{}})}function qp(){let n=B.rng;if(!n||kr)return;let t=[n.id,n.by,!!n.c,n.w,!!n.x].join();Mu.key!==t&&(Mu={key:t,at:se()});let e=se()-Mu.at,i=kp(),s=a=>kn({rng:{...n,...a}});if(i.length<2){kr=!0;let a=qs(),o=qs();_c(n.k,n.id,a,o,n.m).then(l=>{kr=!1,B.rng?.id===n.id&&$p(n,l,{solo:1,id:n.id,k:n.k,v:l,p:n.p})});return}let r=a=>{B={...B,al:{k:"reroll",id:n.by,n:B.n}},s({id:Ni(12),c:null,by:a,w:null,x:null,sk:[],no:[...n.no,n.by]})};if(!n.c){if(e>5e3||!Ui(n.by)){let a=i.filter(o=>o!==n.by&&!n.no.includes(o));r(a[0]??i.find(o=>o!==n.by)??Ot)}return}if(n.x===null){if(n.w&&Ui(n.w)&&e<2e3)return;let a=i.filter(l=>l!==n.by),o=a.find(l=>l!==n.w&&!n.sk.includes(l))??(a.length>1?a.find(l=>l!==n.w):null);o&&s({w:o,sk:n.w?[...new Set([...n.sk,n.w])]:n.sk});return}if(e>5e3||!Ui(n.by)){let a=i.filter(o=>o!==n.by&&o!==n.w);a.length?r(a.find(o=>!n.no.includes(o))??a[0]):Ui(n.by)||r(Ot)}}function Yp(n,t,e){if(!vi())return;let i=B.rng;!i||i.id!==t.id||(n==="c"&&e===i.by&&!i.c&&bc(t.c,64)?kn({rng:{...i,c:t.c}}):n==="w"&&e===i.w&&i.c&&i.x===null&&bc(t.x,32)?kn({rng:{...i,x:t.x}}):n==="v"&&e===i.by&&i.x!==null&&bc(t.r,32)&&!kr&&(kr=!0,(async()=>{let s=await Ja(i.id,t.r)===i.c,r=s&&await _c(i.k,i.id,t.r,i.x,i.m);kr=!1,s&&B.rng?.id===i.id&&$p(B.rng,r,{id:i.id,k:i.k,m:i.m,p:i.p,by:i.by,w:i.w,c:i.c,x:i.x,r:t.r,v:r})})()))}var Su=(n,t)=>{Ic(n,t,Ot),zn()?setTimeout(()=>Yp(n,t,Ot)):ze?.send(n,t,"r")};function Ic(n,t,e){var r,a;if(!Gr(t?.id))return;let i=Ys[r=t.id]??(Ys[r]={xs:{}});n==="c"&&(i.c??(i.c=t.c)),n==="w"&&((a=i.xs)[e]??(a[e]={x:t.x,at:se()}));let s=Object.keys(Ys);s.length>12&&delete Ys[s[0]]}var bu={k:"",at:0};async function Zp(){let n=B.rng;if(!n||!Je)return;let t=n.by===Ot&&!n.c?"c":n.w===Ot&&n.c&&n.x===null?"w":n.by===Ot&&n.x!==null?"v":"";if(!t||t===ri.hold)return;let e=n.id+t;if(!(bu.k===e&&se()-bu.at<900)){if(bu={k:e,at:se()},t==="c"&&(ii[n.id]||ku(n.id,qs()),Su("c",{id:n.id,c:await Ja(n.id,ii[n.id])})),t==="w"){if(!Ms[n.id]){Ms[n.id]=qs();for(let i of Object.keys(Ms).slice(0,-6))delete Ms[i];co.set("wit",JSON.stringify(Ms))}Su("w",{id:n.id,x:Ms[n.id]})}t==="v"&&ii[n.id]&&Su("v",{id:n.id,r:ii[n.id]})}}var xp=new Set,Pc=0;async function xv(){let n=B.rng;if(n)for(let s of n.sk){let r=Ys[n.id]?.xs[s];r&&se()-r.at>900&&!r.told&&(r.told=1,en(`\u062A\u0646\u0628\u064A\u0647: \u0631\u0642\u0645 ${Cc(s)} \u0648\u0635\u0644 \u0648\u0645\u0627 \u0627\u0646\u062D\u0633\u0628 \u0641\u064A \u0647\u0630\u064A \u0627\u0644\u0631\u0645\u064A\u0629`,6e3))}let t=B.fair;if(!t||xp.has(t.id)||(xp.add(t.id),t.solo))return;let e=Ys[t.id],i=t.by===Ot&&ii[t.id]&&t.r!==ii[t.id];(!await rp(t)||i||t.w===Ot&&Ms[t.id]&&Ms[t.id]!==t.x||e?.c&&e.c!==t.c||e?.xs[t.w]&&e.xs[t.w].x!==t.x)&&(Pc++,en("\u062A\u0646\u0628\u064A\u0647: \u0646\u062A\u064A\u062C\u0629 \u0647\u0630\u064A \u0627\u0644\u0631\u0645\u064A\u0629 \u0645\u0627 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u0643\u0634\u0648\u0641\u0629",8e3))}var yp="",vp=0,Mp="",Jp=0,Sp="",Oc=0,bp="",Kp=0,yv=[15e3,1e4],vv=n=>n.reduce((t,e)=>t+(e.k==="dice"?850:e.k==="move"?Math.min(Math.abs(e.n),12)*165+250:e.k==="card"?1900:e.k==="jail"?800:0),0)*(ri.fast?.1:1),Mv=n=>B.opt.turn&&B.g&&(n===B.g.t&&se()-Oc>B.opt.turn*1e3||B.g.q[0]?.p===n&&se()-Kp>B.opt.turn*1e3),Sv=n=>!B.seats[n]||Ki(B.seats[n].id)>6e3||Mv(n);function bv(){let n=B.g;if(!n)return;let t=n.a?`${B.gm}.${n.a.i}.${n.a.b}.${n.a.by}`:"",e=`${B.gm}.${n.tn}`,i=n.q[0]?`${e}.${n.q[0].p}.${n.q[0].a}`:"";t!==Mp&&(Mp=t,Jp=se()),e!==Sp&&(Sp=e,Oc=se()),i!==bp&&(bp=i,Kp=se())}var jp=()=>B.g?.a?Math.max(0,yv[B.g.a.by<0?0:1]-(se()-Jp)):0;function wv(){let n=se(),t=Math.min(n-_p,3e3);if(_p=n,B.g?.a&&(Oc+=t),!vi()||!Zn())return;Mi+=t;let e=B.g,i=xi(e);if(B.rng)return qp();let s=`${B.gm}.${e.sn}`;s!==yp&&(yp=s,vp=n);let r=n-vp-vv(e.ev),a=ri.fast?.1:1;if(B.opt.time&&Mi>B.opt.time*6e4&&(i==="roll"&&!e.db||Mi>B.opt.time*6e4+12e4)){let o=$s(e,-1,{t:"time"});if(o)return kn({g:o})}if(!(r<0)){if(i==="auc"&&jp()<=0)return kn({g:$s(e,-1,{t:"aucend"})});for(let o of[0,1,2,3]){if(!Sv(o)||e.p[o].o)continue;let l=np(e,o);if(l){let c={yes:1500,no:1500,bid:650+e.sn*37%900,pass:500+e.sn*53%700,end:750,build:450,offer:900,buy:900,skip:900}[l.t]??700;if(r<c*a)continue;let h=$s(e,o,l);if(h)return kn({g:h})}else if(o===e.t&&(i==="roll"||i==="card")&&r>800*a){let c=Ni(12);ku(c,qs()),Xp(o,Ot,c,null);return}}}}var Se=null,vc=0,no=()=>{Yt("#acts")._h=null,Gu()},Lc={bid:"\u0633\u0628\u0642\u0643 \u063A\u064A\u0631\u0643 \u0628\u0645\u0632\u0627\u064A\u062F\u0629 \u0623\u0639\u0644\u0649",trade:"\u0645\u0627 \u062A\u0645\u0634\u064A \u0627\u0644\u0635\u0641\u0642\u0629\u060C \u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0623\u0648 \u0627\u0644\u0641\u0644\u0648\u0633 \u062A\u063A\u064A\u0651\u0631\u062A",late:"\u0627\u0646\u062A\u0647\u0649 \u0647\u0630\u0627 \u0627\u0644\u062F\u0648\u0631",no:"\u0645\u0627 \u062A\u0646\u0641\u0639 \u0647\u0630\u064A \u0627\u0644\u062D\u0631\u0643\u0629 \u0627\u0644\u062D\u064A\u0646"};async function fo(n){let t=be();if(t<0||!B.g)return;if(zn()&&!vi()){vc||en("\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629\u2026"),vc++<12?setTimeout(()=>fo(n),600):(vc=0,no(),en("\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0648\u0635\u0644 \u0644\u0644\u062C\u0644\u0633\u0629. \u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A"));return}vc=0;let e=Ni(12),i={aid:e,p:t,a:n,tn:B.g.tn};if(n.t==="roll"){if(Se?.a.t==="roll")return;Se={...i,t:se(),k:0},ku(e,qs()),n={t:"roll",c:await Ja(e,ii[e])},i.a=n,Ic("c",{id:e,c:n.c},Ot)}if(zn()){if(Se=null,!vi())return no();let s=Hp(Ot,i);s&&(en(Lc[s]??Lc.no),no());return}Se={...i,t:se(),k:0},ze?.send("m",i,"m"),Gu()}setInterval(()=>{Se&&se()-Se.t>1300&&(Se.k++>7?(Se=null,en("\u0645\u0627 \u0648\u0635\u0644\u062A \u062D\u0631\u0643\u062A\u0643. \u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A \u0648\u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629"),no()):(Se.t=se(),(Se.a.t!=="roll"||Se.a.c)&&ze?.send("m",{aid:Se.aid,p:Se.p,a:Se.a,tn:Se.tn},"m"))),Zp()},300);var wp="",Ru=!1,Cu="",Tp=0,Qp=0,Ep="";function zu(){if(!$e)return;let n=cn.get("room:"+$e)??{},t=(n.ids??[]).filter(e=>e.id!==Ot);t.push({id:Ot,kind:si,in:Je}),cn.set("room:"+$e,{ids:t.slice(-6),S:B,perm:ye,t:Date.now()})}var Bc=()=>{let n=be();ze&&n>=0&&(Qp=se(),ze.send("s",B,n,!0))};function kc(n){B.by!==Ot&&(Mi=Math.max(Mi,B.el??0)),qn(Ot)>=0&&si==="v"&&(si="p",cn.set("last",{room:$e,t:Date.now()}),en("\u062C\u0644\u0633\u062A \u0645\u0643\u0627\u0646 \u0644\u0627\u0639\u0628. \u0643\u0645\u0651\u0644 \u0628\u0623\u0645\u0644\u0627\u0643\u0647")),zu(),bv(),n&&Bc(),Se&&(B.done.includes(Se.aid)||Gp.includes(Se.a.t)&&Se.tn!==B.g?.tn)&&(Se=null),B.al&&B.al.n>Tp&&(Tp=B.al.n,B.al.k==="reroll"&&Je&&en(`${Cc(B.al.id)} \u0645\u0627 \u0643\u0634\u0641 \u0631\u0642\u0645\u0647. \u062A\u0646\u0639\u0627\u062F \u0627\u0644\u0631\u0645\u064A\u0629 \u0645\u0639 \u0644\u0627\u0639\u0628 \u062B\u0627\u0644\u062B`,5e3));let t=B.g?`${B.gm}.${B.g.sn}`:"";t!==wp&&(wp=t,B.g?(to.push({g:B.g,gm:B.gm}),Tv()):(Mn=null,Me.set(null))),B.rng?.k==="dice"&&!eo&&Me.tumble(),xv(),Zp(),B.on&&!Ru&&(Ru=!0,["invite","qr"].includes(ie)&&(Fe=null,zt(null)),Je&&(en("\u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629"),ke.join(),be()>=0&&!cn.get("seen")&&zt("tips"))),js()||(ie==="end"&&zt(null),Cu=""),["invite","join","guest","crowd"].includes(ie)&&zt(ie,!0),Vc(),Yn()}async function Tv(){if(!eo){for(eo=!0;to.length;){let{g:n,gm:t}=to.shift();if(!(Mn&&Mn.gm===t&&n.sn===Mn.g.sn+1)||to.length>4||document.hidden){Me.stopDice(),Mn={g:n,gm:t},Me.set(n),Me.turnTo(n.t,n.ph!=="over"),Me.setDice(n.d),Yn();continue}let i=Mn.g;Mn={g:n,gm:t,was:i};let s=ri.fast;Me.set({...n,p:i.p,own:n.own,h:n.h,m:n.m},{place:!1});for(let r of n.ev)if(r.k==="dice")Me.turnTo(r.p),ke.dice(),Yn(),await Me.roll(r.d);else if(r.k==="move"){let a=setInterval(ke.step,s?90:170);await Me.walk(r.p,r.from,r.n,s),clearInterval(a)}else r.k==="jail"?(ke.jail(),await Me.jump(r.p,hc)):r.k==="card"?(ke.card(),Ev(r),await tm(s?60:1700)):{buy:ke.coin,pass:ke.coin,pay:ke.pay,build:ke.build,bid:ke.bid,won:ke.sold,trade:ke.coin,broke:ke.jail,offer:()=>0}[r.k]?.();Me.set(n,{place:!n.ev.length}),to.length||Me.turnTo(n.t,n.ph!=="over"),Yn()}eo=!1,Yn(),Dc()}}var tm=n=>new Promise(t=>setTimeout(t,n)),$n=()=>!eo&&!!Mn&&!!B.g&&Mn.g.sn===B.g.sn,Ap="";function Dc(){if(!B.g)return;let n=B.g,t=be();if(B.rng?.k==="dice"&&Me.tumble(),js()){let s=`${B.gm}`;Cu!==s&&(Cu=s,setTimeout(()=>{js()&&Je&&(ke.end(),zt("end"))},700));return}if(t<0)return;xi(n)==="card"&&n.t===t&&!B.rng&&!Se&&fo({t:"roll"});let e=`${B.gm}.${n.tn}`;if(n.t===t&&n.ph==="roll"&&!n.db&&Ap!==e){Ap=e,ke.turn();try{navigator.vibrate?.([45,60,45])}catch{}document.hidden&&(document.title="\u062F\u0648\u0631\u0643: "+rm)}let i=n.of.find(s=>s.t===t);i&&B.gm+"."+i.id!==Ep&&(Ep=B.gm+"."+i.id,ke.ask(),ie===null&&zt("offer"))}var Rp;function Ev(n){let t=Ha[n.d][n.i],e=Yt("#pop"),i=n.d==="chance";e.innerHTML=Ec(`<div style="background:${i?"#e9b44c":"#9fc5b0"}"><b>${Lr(i?"chance":"chest","#1b2a25","transparent")}${i?"\u062D\u0638":"\u0635\u0646\u062F\u0648\u0642"}\u060C ${Qe(tn(n.p))}</b><p>${t.t}</p>${t.cash?`<i>${t.cash>0?"+":"\u2212"}${Math.abs(t.cash)}</i>`:""}</div>`),e.classList.add("show"),clearTimeout(Rp),Rp=setTimeout(()=>e.classList.remove("show"),ri.fast?300:3600)}function Av(n,t){if(!vi()||t.k!=="p"||!t.in)return;let e=qn(n),i=Uc(t.nm);if(e>=0){B.seats[e].nm!==i&&Iu({[e]:{id:n,nm:i}});return}let s=[0,1,2,3].filter(l=>!B.g?.p[l].o),r=s.filter(l=>!B.seats[l]),a=s.filter(l=>B.seats[l]&&B.seats[l].id!==Ot&&Ki(B.seats[l].id)>25e3),o=r.includes(t.want)?t.want:r[0]??(a.includes(t.want)?t.want:a[0]);o!==void 0&&Iu({[o]:{id:n,nm:i}})}function Iu(n){kn({seats:B.seats.map((t,e)=>e in n?n[e]:t)}),!B.on&&Tu()&&B.seats.every((t,e)=>uo(e))&&ao()}var em=()=>be()<0&&Je&&Zn()?[0,1,2,3].find(n=>B.seats[n]&&!B.g.p[n].o&&Ki(B.seats[n].id)>25e3):void 0,Cp=0;function Fi(n){let t=se();!ze||!n&&t-Cp<900||(Cp=t,ze.send("p",{k:si,in:Je,nm:so,want:ws,sn:mv,mic:!!Ze?.micOn,v:[B.e,B.n],br:ze.brokers,pm:ye},"p"))}function Rv(n,t,e){if(n==="s"){Bu(t)&&gp(t,B)>0&&(B=t,kc(!1));return}if(n==="m"){if(t?.a?.t==="roll"&&Ic("c",{id:t.aid,c:t.a.c},e),!vi()||!Gr(t?.aid))return;let o=Hp(e,t);o&&ze.send("r",{aid:t.aid,to:e,w:o},"r");return}if(n==="r"){t.to===Ot&&Se?.aid===t.aid&&(Se=null,en(Lc[t.w]??Lc.no),Yn(),no());return}if(n==="c"||n==="w"||n==="v")return Ic(n,t,e),Yp(n,t,e);if(n==="x"){t.to===Ot&&zc().onSignal(e,t);return}if(n==="t"){if(!vi()||!Zn())return;let o=t.p,l=Sn.get(e);Ac(o)&&l?.in&&qn(e)<0&&B.seats[o]&&!B.g.p[o].o&&Ki(B.seats[o].id)>25e3&&Iu({[o]:{id:e,nm:l.nm}});return}if(n==="g"){vi()&&qn(e)>=0&&js()&&ao();return}if(n!=="p")return;if(t.bye)return Sn.delete(e),Pu();let i=Ui(e),s={k:t.k==="v"?"v":"p",in:!!t.in,nm:Uc(t.nm),want:t.want,mic:!!t.mic,sn:t.sn,br:Array.isArray(t.br)?t.br:[],at:se()},r=Je&&s.in&&!Sn.get(e)?.in&&qn(e)<0;Sn.set(e,s),Or.delete(e),qn(e)>=0&&Iv(t.pm),Av(e,s),i||Fi(!0),r&&qn(e)<0&&be()>=0&&s.k==="v"&&en((lo(s.nm)||"\u0636\u064A\u0641")+" \u062D\u0636\u0631 \u0627\u0644\u0644\u0639\u0628\u0629");let a={e:+t.v?.[0]||0,n:+t.v?.[1]||0};gp(B,a)>0&&be()>=0&&(zn()||ro()===e||!ro())&&se()-Qp>700&&Bc(),Pu()}var Qa=0;function Cv(){Je&&si==="p"&&be()<0&&ho&&B.by&&B.seats.every((t,e)=>B.g?.p[e].o||t&&Ki(t.id)<25e3)?Qa?se()-Qa>5e3&&(Qa=0,si="v",Fi(!0),en("\u0645\u0642\u0639\u062F\u0643 \u0645\u0639 \u0644\u0627\u0639\u0628 \u062B\u0627\u0646\u064A\u060C \u0648\u0623\u0646\u062A \u0636\u064A\u0641 \u0627\u0644\u062D\u064A\u0646",6e3)):Qa=se():Qa=0}function Pu(){Cv(),Pv(),Vc(),Yn(),["join","guest","invite","crowd"].includes(ie)&&zt(ie,!0)}function Iv(n){!n||!Ac(n.v)||n.v<=ye.v||!Array.isArray(n.mute)||!Array.isArray(n.q)||(ye={v:n.v,open:!!n.open,mute:n.mute.filter(Gr).slice(0,60),q:n.q.filter(Gr).slice(0,60)},zu(),Vc())}function Vu(n){ye={...ye,...n,v:ye.v+1},zu(),Fi(!0),Vc(),Yn(),ie==="crowd"&&zt("crowd",!0)}function Pv(){if(!vi())return;let n=Fc(),t=[...ye.q.filter(e=>n.includes(e)),...n.filter(e=>!ye.q.includes(e))];t.join()!==ye.q.join()&&Vu({q:t})}var Si=n=>!ye.mute.includes(n)&&(qn(n)>=0||ye.open&&ye.q.filter(t=>!ye.mute.includes(t)).slice(0,Bp-B.seats.filter(Boolean).length).includes(n));function zc(){return window.__voice=Ze??(Ze=hp({me:Ot,canTalk:()=>Si(Ot),ice:ri.ice,send:(n,t)=>ze.send("x",{...t,to:n},"x"),relay:(n,t)=>ze.audio(n,t.map(e=>Sn.get(e)?.br??[]),Ot),onChange:()=>{Yn(),Fi(!0)}}))}function Vc(){if(!Je||!ze)return;let n=Si(Ot),t=[],e=0;for(let[i,s]of[...Sn].sort(([r],[a])=>r<a?-1:1)){if(!s.in||!Ui(i))continue;let r=Si(i);!n&&!r||t.push({id:i,sn:s.sn,offerer:n&&(!r||Ot<i),talks:r,mate:!0,relayOnly:n&&!r&&e++>=gv})}zc().setPeers(t),!n&&Ze.micOn&&(Ze.setMic(!1),en(ye.mute.includes(Ot)||!ye.open?"\u0627\u0644\u0631\u0626\u064A\u0633 \u0643\u062A\u0645 \u0645\u0627\u064A\u0643\u0643":"\u0648\u0635\u0644 \u0627\u0644\u0645\u062A\u0643\u0644\u0645\u0648\u0646 \u0627\u0644\u062D\u062F\u060C \u0645\u0627\u064A\u0643\u0643 \u0645\u0642\u0641\u0648\u0644"))}var Lv={NotAllowedError:"\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627\u0646\u0639 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0633\u0645\u062D \u0644\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",NotFoundError:"\u0645\u0627 \u0644\u0642\u064A\u0646\u0627 \u0645\u0627\u064A\u0643 \u0641\u064A \u062C\u0647\u0627\u0632\u0643. \u0648\u0635\u0651\u0644 \u0633\u0645\u0627\u0639\u0629 \u0641\u064A\u0647\u0627 \u0645\u0627\u064A\u0643 \u0648\u062C\u0631\u0651\u0628.",NotReadableError:"\u0627\u0644\u0645\u0627\u064A\u0643 \u0645\u0634\u063A\u0648\u0644 \u0628\u0628\u0631\u0646\u0627\u0645\u062C \u062B\u0627\u0646\u064A. \u0627\u0642\u0641\u0644\u0647 \u0648\u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",Unsupported:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0623\u0648 \u0643\u0631\u0648\u0645."};async function nm(n){if(ke.unlock(),n&&!Si(Ot))return en(ye.open?"\u0627\u0644\u0631\u0626\u064A\u0633 \u0643\u062A\u0645 \u0645\u0627\u064A\u0643\u0643":"\u0627\u0644\u0631\u0626\u064A\u0633 \u0645\u0642\u0641\u0644 \u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641");try{await zc().setMic(n)}catch(t){en(Lv[t.name]??"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",6e3)}Yn(),Fi(!0)}var Dv=n=>n===Ot?!!Ze?.micOn:!!Sn.get(n)?.mic&&Si(n);setInterval(()=>{if(!(!Ze||document.hidden)){Yt("#mic").style.setProperty("--lvl",Ze.level(Ot).toFixed(2));for(let n of document.querySelectorAll("[data-id]")){let t=Ze.level(n.dataset.id);n.style.setProperty("--lvl",t.toFixed(2)),n.classList.toggle("talk",t>.06)}}},110);async function Nv(n){let t=(cn.get("room:"+$e)?.ids??[]).filter(i=>i.kind===n||i.in),e=co.get("id:"+$e);t.sort((i,s)=>(s.id===e)-(i.id===e)||(s.kind===n)-(i.kind===n));for(let i of t)if((i.kind===n||i.id===e)&&await Lu(i.id,i.id===e?1500:450))return i;return null}async function Lu(n,t){if(!navigator.locks)return!0;let e=se()+t;do{if(await new Promise(s=>navigator.locks.request(`darb:${$e}:${n}`,{ifAvailable:!0},r=>(s(!!r),r?new Promise(()=>{}):null))))return!0;await tm(120)}while(se()<e);return!1}async function im(n,t){if(si=n,t)$e=Ni(12),Je=!0,Ot=Ni(),history.replaceState(null,"","#"+$e),await Lu(Ot,0),B=Op({e:1,opt:{...Js},h:Ot,by:Ot}),B.seats[0]={id:Ot,nm:so},ye={v:1,open:!0,mute:[],q:[]};else{let e=await Nv(n),i=cn.get("room:"+$e);i&&Date.now()-i.t<Ou&&Bu(i.S)&&(B=i.S,Mi=B.el??0,i.perm&&(ye={...ye,...i.perm})),e?(Ot=e.id,si=e.kind,Je=e.in):(Ot=Ni(),await Lu(Ot,0)),Ru=B.on}co.set("id:"+$e,Ot),Je&&si==="p"&&cn.set("last",{room:$e,t:Date.now()}),document.body.classList.add("in"),Je?zt(B.h===Ot&&!B.on?"invite":null):(Me.scenicView(),zt(n==="v"?"guest":"join")),kc(!1),Je&&Me.resetView(!0),ze=await lp($e,Ot,{cfg:ri,onJson:Rv,onAudio(e,i){let s=i.split("/")[0];s!==Ot&&Si(s)&&Ze?.onRelay(s,e)},onLink:e=>{ho=e,e&&Rc===1/0&&(Rc=se()),Yn(),e&&Fi()}}),ze.onUp=()=>{Fi(!0),zn()&&Bc()},setInterval(()=>{Fi();for(let[e,i]of Sn)se()-i.at>9e4&&Sn.delete(e);for(let e of B.seats)e&&Ki(e.id);Pu()},6e3),setInterval(wv,ri.fast?60:200),setInterval(lm,250),sm()}function wc(){let n=Yt("#nm");n&&(so=Uc(n.value),pv(so))}function wu(n){if(wc(),Je=!0,si==="p"&&cn.set("last",{room:$e,t:Date.now()}),ke.unlock(),zc().unlock(),zt(null),Me.resetView(),Fi(!0),kc(!1),Dc(),n){let t=se(),e=()=>Si(Ot)?nm(!0):se()-t<9e3?setTimeout(e,250):0;e()}}addEventListener("pagehide",()=>ze?.send("p",{bye:1},"p"));document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(ze?.kick(),setTimeout(()=>Fi(!0),300),sm(),document.title=rm)});addEventListener("online",()=>ze?.kick());addEventListener("pageshow",n=>n.persisted&&ze?.kick());addEventListener("hashchange",()=>{let n=fm();n&&n.room!==$e&&location.reload()});async function sm(){try{await navigator.wakeLock?.request("screen")}catch{}}var Br=null,Uv=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,Fv=()=>{let n=navigator.userAgent,t=/iPhone|iPad|iPod/.test(n)||/Macintosh/.test(n)&&navigator.maxTouchPoints>1,e=/Safari/.test(n)&&!/Chrome|Chromium|CriOS|Edg|OPR|Android/.test(n);return t?"\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u064A \u0633\u0641\u0627\u0631\u064A\u060C \u0627\u0636\u063A\u0637 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629\u060C \u062B\u0645 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.":e?"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \xAB\u0645\u0644\u0641\xBB \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0627\u062E\u062A\u0631 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 Dock\xBB.":/Firefox/.test(n)?"\u0641\u0627\u064A\u0631\u0641\u0648\u0643\u0633 \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062D\u0645\u064A\u0644. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0643\u0631\u0648\u0645 \u0648\u0627\u0636\u063A\u0637 \u0646\u0641\u0633 \u0627\u0644\u0632\u0631.":"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0643\u0631\u0648\u0645 (\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u062B\u0644\u0627\u062B \u0641\u0648\u0642) \u0627\u062E\u062A\u0631 \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0635\u0641\u062D\u0629 \u0643\u062A\u0637\u0628\u064A\u0642. \u0625\u0630\u0627 \u0645\u0627 \u0644\u0642\u064A\u062A\u0647\u0627\u060C \u0641\u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u062D\u0645\u0651\u0644\u0629 \u0639\u0646\u062F\u0643 \u0645\u0646 \u0642\u0628\u0644."};addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Br=n});addEventListener("appinstalled",()=>{Br=null,en("\u062A\u062D\u0645\u0651\u0644\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643"),ie==="home"&&zt("home")});var zr=[];async function Ov(){try{if(!ri.store){let i=cn.get("st"),s=i&&Date.now()-i.t<216e5?i.has:null;if(s===null){let r=await fetch("https://api.github.com/users/asam42916-lgtm/repos?per_page=100");if(!r.ok)return;s=(await r.json()).some(a=>a.name==="store"&&a.has_pages),cn.set("st",{t:Date.now(),has:s})}if(!s)return}let n=await fetch(ri.store??"https://asam42916-lgtm.github.io/store/games.json");if(!n.ok)return;let t=await n.json();zr=((Array.isArray(t)?t:t.games)??[]).map(i=>({n:String(i.name??i.title??i.n??""),u:String(i.url??i.link??i.u??"")})).filter(i=>i.n&&/^https:\/\//.test(i.u)),zr.length&&["home","menu"].includes(ie)&&zt(ie,!0)}catch{}}var rm=document.title,Fr=(n,t)=>{let e=Yt(n);t=Hr(t),e.textContent!==t&&(e.textContent=t)},am=(n,t)=>{let e=Yt(n);e._h!==t&&(e._h=t,e.innerHTML=Ec(t))},Xt=(n,t,e="",i="")=>`<button id="${n}" class="${e}"${i}>${t}</button>`,vn=(n,t,e="",i="")=>`<button data-a="${n}" class="${e}"${i}>${t}</button>`,Bn=n=>At[n].n,Du=n=>`<span class="dot" style="background:${Ji[n]}">${Lr("p"+n,"#fff",Ji[n])}</span>`,bs=(n,t,e,i,s)=>n===1?t:n===2?e:n<11?`${n} ${i}`:`${n} ${s}`;function om(n){let t=n.p>=0?tn(n.p)+": ":"";switch(n.k){case"dice":return`${t}${n.d[0]} \u0648${n.d[1]}${n.d[0]===n.d[1]?"\u060C \u0645\u062A\u0633\u0627\u0648\u064A\u064A\u0646":""}`;case"buy":return`${t}\u0634\u0631\u0627\u0621 ${Bn(n.i)} \u0628\u0640 ${n.a}`;case"skip":return`${t}\u062A\u0631\u0643 ${Bn(n.i)}`;case"pass":return`${t}\u0627\u0633\u062A\u0644\u0627\u0645 ${Pr} \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629`;case"pay":return`${t}\u062F\u0641\u0639 ${n.a}${n.to>=0?` \u0644\u0640 ${tn(n.to)}`:" \u0644\u0644\u0628\u0646\u0643"}${n.w==="rent"?`\u060C \u0625\u064A\u062C\u0627\u0631 ${Bn(n.i)}`:n.w==="tax"?`\u060C ${Bn(n.i)}`:""}`;case"card":return`${t}${Ha[n.d][n.i].t}`;case"jail":return`${t}\u0625\u0644\u0649 \u0627\u0644\u0633\u062C\u0646`;case"out":return`${t}\u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646 ${{dbl:"\u0628\u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0646\u0631\u062F\u064A\u0646",pay:"\u0628\u062F\u0641\u0639 50",card:"\u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0629"}[n.w]}`;case"build":return`${t}${n.h===5?"\u0641\u0646\u062F\u0642":"\u0628\u064A\u062A"} \u062C\u062F\u064A\u062F \u0641\u064A ${Bn(n.i)}`;case"sell":return`${t}\u0628\u064A\u0639 \u0628\u0646\u0627\u0621 \u0641\u064A ${Bn(n.i)}`;case"mort":return`${t}\u0631\u0647\u0646 ${Bn(n.i)}`;case"free":return`${t}\u0641\u0643 \u0631\u0647\u0646 ${Bn(n.i)}`;case"auc":return`\u0645\u0632\u0627\u062F \u0639\u0644\u0649 ${Bn(n.i)}`;case"bid":return`${t}\u0645\u0632\u0627\u064A\u062F\u0629 ${n.a}`;case"fold":return`${t}\u0627\u0646\u0633\u062D\u0627\u0628 \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u062F`;case"won":return`${t}\u0641\u0648\u0632 \u0628\u0645\u0632\u0627\u062F ${Bn(n.i)} \u0628\u0640 ${n.a}`;case"unsold":return`\u0645\u0627 \u0623\u062D\u062F \u0623\u062E\u0630 ${Bn(n.i)}`;case"trade":return`\u0635\u0641\u0642\u0629 \u062A\u0645\u062A \u0628\u064A\u0646 ${tn(n.p)} \u0648${tn(n.to)}`;case"offer":return`${t}\u0639\u0631\u0636 \u0635\u0641\u0642\u0629 \u0644\u0640 ${tn(n.to)}`;case"refuse":return`${t}\u0631\u0641\u0636 \u0639\u0631\u0636 ${tn(n.to)}`;case"cancel":return`${t}\u0633\u062D\u0628 \u0627\u0644\u0639\u0631\u0636`;case"broke":return`${t}\u0625\u0641\u0644\u0627\u0633${n.to>=0?`\u060C \u0648\u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0644\u0640 ${tn(n.to)}`:"\u060C \u0648\u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0644\u0644\u0628\u0646\u0643"}`;case"over":return`${t}\u0641\u0648\u0632`}return""}function Yn(){if(!$e||!Me)return;let n=Mn?.g??B.g,t=be(),e=Je&&t<0,i=Mn?.was;am("#who",[0,1,2,3].map(y=>{let m=B.seats[y],g=n?.p[y],b=uo(y),P=n?n.own.filter(R=>R===y).length:0,E=i&&g?g.c-i.p[y].c:0,C=!m&&!B.on?"\u0645\u0642\u0639\u062F \u0641\u0627\u0636\u064A":g?.o?"\u0623\u0641\u0644\u0633":m&&!b&&B.on?"\u063A\u0627\u064A\u0628\u060C \u064A\u0644\u0639\u0628 \u0639\u0646\u0647 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":g?.j?"\u0641\u064A \u0627\u0644\u0633\u062C\u0646":n?P?bs(P,"\u0645\u0644\u0643 \u0648\u0627\u062D\u062F","\u0645\u0644\u0643\u064A\u0646","\u0623\u0645\u0644\u0627\u0643","\u0645\u0644\u0643"):"\u0628\u062F\u0648\u0646 \u0623\u0645\u0644\u0627\u0643":b?"\u062C\u0627\u0647\u0632":"\u064A\u0646\u0636\u0645\u2026";return`<button class="pl${n&&n.t===y&&Zn()?" turn":""}${m&&!b?" away":""}${g?.o?" gone":""}${m&&Dv(m.id)?" mic":""}" data-p="${y}"${m?` data-id="${Qe(m.id)}"`:""}><span class="tk" style="background:${Ji[y]}">${Lr("p"+y,"#fff",Ji[y])}</span><span><b><span>${m||B.on?Qe(tn(y)):"\u0641\u0627\u0636\u064A"}</span><i class="ear"></i></b><small>${C}</small></span>${g?`<span class="ca${E>0?" up":E<0?" dn":""}">${g.c}</span>`:""}</button>`}).join(""));let s=B.g,r=s&&xi(s),a=s&&t>=0&&Zn()&&$n(),o=a&&(r==="debt"&&s.q[0].p===t||r==="auc"&&s.a.in.includes(t)&&s.a.by!==t||["roll","buy","end","card"].includes(r)&&s.t===t),l="",c="";if(!ho&&B.seats.filter(Boolean).length>1)l=ze?"\u0646\u0648\u0635\u0651\u0644\u0643 \u0628\u0627\u0644\u062C\u0644\u0633\u0629\u2026":"";else if(!B.on)l=e&&si==="p"?"\u0646\u062C\u0647\u0651\u0632 \u0645\u0642\u0639\u062F\u0643\u2026":e?"\u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u0644\u062D\u064A\u0646":`\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646\u060C ${B.seats.filter(Boolean).length} \u0645\u0646 4`;else if(js())l=`\u0641\u0627\u0632 ${tn(s.win)}`;else if(s){let y=(Mn?.g??s).t;$n()?r==="auc"?l=`\u0645\u0632\u0627\u062F \u0639\u0644\u0649 ${Bn(s.a.i)}`:r==="debt"?l=s.q[0].p===t?`\u0639\u0644\u064A\u0643 ${s.q[0].a}${s.q[0].to>=0?` \u0644\u0640 ${tn(s.q[0].to)}`:" \u0644\u0644\u0628\u0646\u0643"}`:`${tn(s.q[0].p)} \u064A\u062F\u0628\u0651\u0631 ${s.q[0].a}`:s.t===t?l=r==="buy"?Bn(s.p[t].s):s.p[t].j&&r==="roll"?"\u0623\u0646\u062A \u0641\u064A \u0627\u0644\u0633\u062C\u0646":s.db&&r==="roll"?"\u062A\u0633\u0627\u0648\u0649 \u0627\u0644\u0646\u0631\u062F\u060C \u0627\u0631\u0645\u0650 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629":"\u062F\u0648\u0631\u0643":l=`\u062F\u0648\u0631 ${tn(y)}`:l=y===t?"\u062F\u0648\u0631\u0643":`\u062F\u0648\u0631 ${tn(y)}`;let m=((Mn?.g??s).ev.length?(Mn?.g??s).ev:(Mn?.g??s).lg.slice(-1)).map(om).filter(Boolean);c=r==="auc"&&$n()?s.a.by<0?"\u0645\u0627 \u0623\u062D\u062F \u0632\u0627\u064A\u062F \u0644\u0644\u062D\u064A\u0646":`\u0623\u0639\u0644\u0649 \u0645\u0632\u0627\u064A\u062F\u0629 ${s.a.b} \u0645\u0646 ${tn(s.a.by)}`:r==="debt"&&$n()&&s.q[0].p===t?Ws(s,t)>=s.q[0].a?"\u0628\u0639 \u0628\u064A\u0648\u062A \u0623\u0648 \u0627\u0631\u0647\u0646 \u0623\u0648 \u0627\u0639\u0631\u0636 \u0635\u0641\u0642\u0629 \u0644\u064A\u0646 \u064A\u0643\u062A\u0645\u0644 \u0627\u0644\u0645\u0628\u0644\u063A":"\u0643\u0644 \u0623\u0645\u0644\u0627\u0643\u0643 \u0645\u0627 \u062A\u0643\u0641\u064A":m.at(-1)??"",B.rng&&$n()&&(c=B.rng.by===Ot&&B.rng.c&&B.rng.x!==null?"\u0646\u0643\u0634\u0641 \u0631\u0642\u0645\u0643\u2026":B.rng.k==="dice"?"\u0627\u0644\u0646\u0631\u062F \u064A\u0644\u0641\u2026":"\u062A\u0646\u0633\u062D\u0628 \u0627\u0644\u0628\u0637\u0627\u0642\u0629\u2026"),Se&&se()-Se.t>900&&(c="\u0646\u0631\u0633\u0644 \u062D\u0631\u0643\u062A\u0643\u2026")}e&&B.on&&!ro()&&(c="\u0646\u0646\u062A\u0638\u0631 \u0631\u062C\u0648\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646"),Fr("#status",l),Fr("#hint",c),document.body.classList.toggle("mine",!!o);let h=s&&t>=0&&Zn()&&s.of.find(y=>y.t===t);Yt("#ask").hidden=!h||ie==="offer",h&&Fr("#askText",`${tn(h.f)} \u064A\u0639\u0631\u0636 \u0639\u0644\u064A\u0643 \u0635\u0641\u0642\u0629`);let d=Fc().length+(e?1:0);Yt("#crowd").hidden=!d,Fr("#crowd",`\u0636\u064A\u0648\u0641 ${d}`);let u=!!Ze?.micOn,p=Yt("#mic");p.classList.toggle("on",u),p.setAttribute("aria-pressed",u),Fr("#micLabel",u?"\u0627\u0644\u0645\u0627\u064A\u0643 \u0634\u063A\u0651\u0627\u0644":"\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643"),p.style.opacity=Je&&!Si(Ot)&&ze?.5:1;let _=Ze?[...Ze.links].filter(([y])=>u||Sn.get(y)?.mic).map(([,y])=>y.mode):[];Fr("#voice",Ze?.blocked?"":_.includes("relay")?"\u0627\u0644\u0635\u0648\u062A \u0639\u0628\u0631 \u062E\u0627\u062F\u0645 \u0648\u0633\u064A\u0637 (\u062A\u0623\u062E\u064A\u0631 \u0628\u0633\u064A\u0637)":""),Yt("#hear").hidden=!Ze?.blocked,Gu(),lm()}function Gu(){let n=B.g,t=be(),e="";if(Je&&B.g&&Zn()){if(t<0){let i=em();i!==void 0&&(e=Xt("sit",`\u0627\u062C\u0644\u0633 \u0645\u0643\u0627\u0646 ${Qe(Ss(i))}`,"go",` data-p="${i}"`))}else if(!n.p[t].o){let i=xi(n),s=n.p[t],r=n.t===t,a=Se||B.rng||!$n()?" disabled":"";if($n()||a)if(i==="debt"&&n.q[0].p===t)e=Ws(n,t)>=n.q[0].a?vn("auto","\u0628\u0639 \u0648\u0627\u0631\u0647\u0646 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B","go",a):vn("broke","\u0623\u0639\u0644\u0646 \u0627\u0644\u0625\u0641\u0644\u0627\u0633","go",a);else if(i==="auc"&&$n()){let o=n.a;o.in.includes(t)&&o.by!==t?e=[1,10,50,100].map(l=>o.b+l).filter((l,c)=>l<=s.c&&(c||o.b<1||s.c<o.b+10)).slice(0,3).map((l,c)=>vn("bid",`\u0632\u0627\u064A\u062F ${l}`,c?"":"go",` data-n="${l}"${Se?" disabled":""}`)).join("")+vn("pass","\u0627\u0646\u0633\u062D\u0628","",Se?" disabled":""):e=`<button disabled>${o.by===t?"\u0623\u0646\u062A \u0627\u0644\u0623\u0639\u0644\u0649":"\u0637\u0644\u0639\u062A \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u062F"}</button>`}else if(r&&i==="buy"&&$n()){let o=At[s.s].p;e=vn("buy",s.c>=o?`\u0627\u0634\u062A\u0631\u0650 \u0628\u0640 ${o}`:`\u064A\u0646\u0642\u0635\u0643 ${o-s.c}`,"go",s.c>=o?a:" disabled")+vn("skip",n.auc?"\u0644\u0644\u0645\u0632\u0627\u062F":"\u0627\u062A\u0631\u0643\u0647\u0627","",a)+Xt("here","\u0628\u0637\u0627\u0642\u062A\u0647\u0627")}else r&&i==="roll"&&($n()||B.rng||Se)?e=(s.j&&$n()&&!B.rng?vn("bail",`\u0627\u062F\u0641\u0639 ${Zi} \u0648\u0627\u0637\u0644\u0639`,"",s.c>=Zi?a:" disabled")+(s.k.length?vn("card","\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629","",a):""):"")+vn("roll",s.j?"\u062C\u0631\u0651\u0628 \u0627\u0644\u062A\u0633\u0627\u0648\u064A":"\u0627\u0631\u0645\u0650 \u0627\u0644\u0646\u0631\u062F","go",a):r&&i==="end"&&$n()&&(e=vn("end","\u0623\u0646\u0647\u0650 \u062F\u0648\u0631\u0643","go",a));e+=((e.match(/<button/g)??[]).length>2?'<i class="br"></i>':"")+Xt("trade","\u0635\u0641\u0642\u0629")+Xt("mine","\u0623\u0645\u0644\u0627\u0643\u064A")}}am("#acts",e)}function lm(){let n=Yt("#clock"),t=B.g,e=null,i=10;if(Zn()&&(t.a?e=jp():B.opt.turn?e=B.opt.turn*1e3-(se()-Oc):B.opt.time&&(e=B.opt.time*6e4-(B.by===Ot?Mi:B.el),i=120)),n.hidden=e===null,e===null)return;let s=Math.max(0,Math.ceil(e/1e3)),r=Hr(`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`);n.textContent!==r&&(n.textContent=r,n.classList.toggle("low",s<i),t.a&&s<=3&&s>0&&t.a.in.includes(be())&&t.a.by!==be()&&ke.tick())}var Ip;function en(n,t=3200){let e=Yt("#toast");e.textContent=Hr(n),e.classList.add("show"),clearTimeout(Ip),Ip=setTimeout(()=>e.classList.remove("show"),t)}var Mc=()=>`<label class="field"><span>\u0627\u0633\u0645\u0643 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)</span><input id="nm" maxlength="14" autocomplete="nickname" enterkeyhint="done" value="${Qe(so)}"></label>`,Sc=(n,t,e,i)=>`<fieldset class="pickone"><legend>${t}</legend><div class="seg" style="--n:${e.length}">${e.map(([s,r])=>`<button role="radio" aria-checked="${i===s}" data-set="${n}" data-v="${s}">${r}</button>`).join("")}</div></fieldset>`,Pp=n=>[n.time?`${n.time} \u062F\u0642\u064A\u0642\u0629`:"\u0628\u062F\u0648\u0646 \u0648\u0642\u062A",n.auc?"\u0627\u0644\u0645\u0632\u0627\u062F \u0645\u0641\u062A\u0648\u062D":"\u0627\u0644\u0645\u0632\u0627\u062F \u0645\u0642\u0641\u0648\u0644",n.turn?`${n.turn} \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u062F\u0648\u0631`:"\u0627\u0644\u062F\u0648\u0631 \u0628\u062F\u0648\u0646 \u0648\u0642\u062A"].join("\u060C "),Lp=n=>`<div class="seats">${[0,1,2,3].map(t=>{let e=B.seats[t],i=!B.g?.p[t].o&&(!e||n&&Ki(e.id)>25e3);return n&&i?`<button class="seat" data-seat="${t}" aria-pressed="${ws===t}">${Du(t)}${ws===t?"\u0645\u0643\u0627\u0646\u0643":B.on?"\u0628\u062F\u0644 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":"\u0627\u062C\u0644\u0633 \u0647\u0646\u0627"}</button>`:`<div class="seat taken">${Du(t)}${e?Qe(lo(e.nm)||(e.id===Ot?"\u0623\u0646\u062A":`\u0644\u0627\u0639\u0628 ${t+1}`)):B.g?.p[t].o?"\u0623\u0641\u0644\u0633":"\u0641\u0627\u0636\u064A"}</div>`}).join("")}</div>`,cm=n=>At[n].k==="land"?Be[At[n].g].c:At[n].k==="station"?"#2b3f4a":"#5b6472",Nu=(n,t,e="")=>`<button class="lot${n.m[t]?" mo":""}" style="background-color:${cm(t)}" data-lot="${t}"${e}>${Bn(t)}${n.h[t]?` <small>${n.h[t]===5?"\u0641\u0646\u062F\u0642":bs(n.h[t],"\u0628\u064A\u062A","\u0628\u064A\u062A\u064A\u0646","\u0628\u064A\u0648\u062A","\u0628\u064A\u062A")}</small>`:n.m[t]?" <small>\u0645\u0631\u0647\u0648\u0646\u0629</small>":""}</button>`,Dp=(n,t)=>At.map((e,i)=>i).filter(e=>n.own[e]===t).sort((e,i)=>(At[e].g??9)-(At[i].g??9)||e-i),Ks=0,Gc=0,Nc="P",Re=null,io=!1,Bv={set:"\u0627\u0644\u0628\u0646\u0627\u0621 \u064A\u062D\u062A\u0627\u062C \u0643\u0644 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",mort:"\u0641\u0643 \u0631\u0647\u0646 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0648\u0644",even:"\u0627\u0628\u0646\u0650 \u0628\u0627\u0644\u062A\u0633\u0627\u0648\u064A: \u0643\u0645\u0651\u0644 \u0628\u0627\u0642\u064A \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0648\u0644",bank:"\u062E\u0644\u0635\u062A \u0627\u0644\u0628\u064A\u0648\u062A \u0623\u0648 \u0627\u0644\u0641\u0646\u0627\u062F\u0642 \u0645\u0646 \u0627\u0644\u0628\u0646\u0643",cash:"\u0641\u0644\u0648\u0633\u0643 \u0645\u0627 \u062A\u0643\u0641\u064A \u0644\u0644\u0628\u0646\u0627\u0621"};function kv(n,t){let[e,i]=t===n.f?[n.r,n.g]:[n.g,n.r],s=B.g,r=e.l.reduce((o,l)=>o+(s.m[l]?Xs(l):0),0),a=(o,l)=>`<div class="side"><h3>${o}</h3><div class="lots">${l.l.map(c=>Nu(s,c,' tabindex="-1"')).join("")}${l.c?`<span class="lot lt" style="background:#ffd772">${l.c} \u0646\u0642\u062F</span>`:""}${l.k?`<span class="lot lt" style="background:#9fc5b0">${bs(l.k,"\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C","\u0628\u0637\u0627\u0642\u062A\u064A\u0646 \u062E\u0631\u0648\u062C","\u0628\u0637\u0627\u0642\u0627\u062A","\u0628\u0637\u0627\u0642\u0629")}</span>`:""}</div></div>`;return a("\u062A\u0627\u062E\u0630",e)+a("\u0648\u062A\u0639\u0637\u064A",i)+(r?`<p class="sub">\u0648\u062A\u062F\u0641\u0639 ${r} \u0644\u0644\u0628\u0646\u0643 \u0631\u0633\u0648\u0645 \u0646\u0642\u0644 \u0627\u0644\u0631\u0647\u0646.</p>`:"")}var oo=["home","setup","join","guest"],zv={home(){let n=cn.get("last"),t=n&&Date.now()-n.t<Ou&&cn.get("room:"+n.room)?.S,e=Bu(t)&&t.on&&t.g?.ph!=="over";return`<h1>\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644</h1><p>\u0627\u0634\u062A\u0631\u0650 \u0634\u0648\u0627\u0631\u0639\u060C \u0627\u0628\u0646\u0650 \u0628\u064A\u0648\u062A \u0648\u0641\u0646\u0627\u062F\u0642\u060C \u0648\u0641\u0627\u0648\u0636 \u0631\u0628\u0639\u0643 \u0628\u0627\u0644\u0635\u0648\u062A. \u0623\u0631\u0628\u0639 \u0644\u0627\u0639\u0628\u064A\u0646 \u0628\u0631\u0627\u0628\u0637 \u0648\u0627\u062D\u062F\u060C \u0648\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0627\u0644\u0641\u0627\u0636\u064A\u0629 \u064A\u0644\u0639\u0628\u0647\u0627 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631.</p><div class="row">${Xt("setup","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629","main")}${e?Xt("resume","\u0627\u0631\u062C\u0639 \u0644\u062C\u0644\u0633\u062A\u0643"):Xt("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}</div><div class="row slim">${Uv()?"":Xt("install","\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643")}${zr.length?Xt("games","\u0623\u0644\u0639\u0627\u0628\u0646\u0627","slimb"):""}</div>`},setup:()=>`<h2>\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629</h2>${Sc("time","\u0648\u0642\u062A \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629",[[0,"\u0628\u062F\u0648\u0646"],[60,"60 \u062F\u0642\u064A\u0642\u0629"],[90,"90 \u062F\u0642\u064A\u0642\u0629"]],Js.time)}${Sc("auc","\u0627\u0644\u0645\u0632\u0627\u062F",[[1,"\u0645\u0641\u062A\u0648\u062D"],[0,"\u0645\u0642\u0641\u0648\u0644"]],Js.auc)}${Sc("turn","\u0648\u0642\u062A \u0627\u0644\u062F\u0648\u0631",[[0,"\u0628\u062F\u0648\u0646"],[60,"60 \u062B\u0627\u0646\u064A\u0629"]],Js.turn)}${Mc()}<div class="row">${Xt("new","\u0627\u0641\u062A\u062D \u0627\u0644\u062C\u0644\u0633\u0629","main")}${Xt("home","\u0631\u062C\u0648\u0639")}</div>`,install:()=>`<h2>\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643</h2><p>${Fv()}</p><div class="row">${Xt("close","\u0631\u062C\u0648\u0639")}</div>`,games:()=>`<h2>\u0623\u0644\u0639\u0627\u0628\u0646\u0627</h2><div class="list">${zr.map((n,t)=>`<button data-game="${t}">${Qe(n.n)}</button>`).join("")}${Xt("close","\u0631\u062C\u0648\u0639")}</div>`,invite(){let n=(e,i)=>`<div class="row">${Xt("share"+e,"\u0623\u0631\u0633\u0644",i)}${Xt("copy"+e,"\u0627\u0646\u0633\u062E")}${Xt("qr"+e,"QR","slimb")}</div>`,t=!Tu();return`<h2>${B.on?"\u0627\u062F\u0639\u064F \u0646\u0627\u0633":"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0644\u0627\u0639\u0628\u064A\u0646"}</h2><p class="sub">${Pp(B.opt)}</p>${B.on?"":Lp(!1)}${t?`<div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646</b><span>${B.on?"\u0627\u0644\u0644\u064A \u064A\u0641\u062A\u062D\u0647 \u064A\u0627\u062E\u0630 \u0645\u0642\u0639\u062F \u0645\u0646 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0628\u0623\u0645\u0644\u0627\u0643\u0647":"\u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u0641\u062A\u062D\u0647 \u064A\u0627\u062E\u0630 \u0645\u0642\u0639\u062F"}</span>${n("P","main")}</div>`:""}<div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641</b><span>\u064A\u0634\u0648\u0641\u0648\u0646 \u0627\u0644\u0644\u0639\u0628 \u0648\u064A\u062A\u0643\u0644\u0645\u0648\u0646 \u0645\u0639\u0643\u0645\u060C \u0648\u0645\u0627 \u064A\u0644\u0639\u0628\u0648\u0646</span>${n("G",t?"":"main")}</div>${zn()&&!B.on?`<div class="row slim">${Xt("startNow",B.seats.filter(Boolean).length<2?"\u0627\u0628\u062F\u0623 \u0636\u062F \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":"\u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u064A\u0646")}</div>`:""}${B.on||Fe?`<div class="row slim">${Xt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`:""}`},qr:()=>`<h2>${Nc==="P"?"\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641"}</h2><p class="sub">\u064A\u0648\u062C\u0651\u0647 \u0643\u0627\u0645\u064A\u0631\u0627 \u062C\u0648\u0627\u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0632 \u0648\u062A\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0646\u062F\u0647.</p><div class="qr">${Vv(Nc==="P"?Eu():Au())}</div><div class="row">${Xt("close","\u0631\u062C\u0648\u0639","main")}</div>`,tips:()=>`<h2>\u0643\u064A\u0641 \u0623\u0644\u0639\u0628</h2><ol class="tips"><li><b>\u0627\u0644\u062F\u0648\u0631:</b> \u0627\u0631\u0645\u0650 \u0627\u0644\u0646\u0631\u062F\u064A\u0646 \u0648\u0627\u0645\u0634\u0650. \u062A\u0633\u0627\u0648\u0648\u0627\u061F \u062A\u0644\u0639\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629\u060C \u0648\u062B\u0627\u0644\u062B \u062A\u0633\u0627\u0648\u064A \u0648\u0631\u0627 \u0628\u0639\u0636 \u064A\u0648\u062F\u064A\u0643 \u0627\u0644\u0633\u062C\u0646.</li><li><b>\u0627\u0644\u0623\u0631\u0636 \u0627\u0644\u0641\u0627\u0636\u064A\u0629:</b> \u0627\u0634\u062A\u0631\u0647\u0627 \u0628\u0633\u0639\u0631\u0647\u0627\u060C \u0623\u0648 \u062E\u0644\u0647\u0627 \u0644\u0644\u0645\u0632\u0627\u062F \u0648\u0627\u0644\u0643\u0644 \u064A\u0632\u0627\u064A\u062F.</li><li><b>\u0623\u0631\u0636 \u063A\u064A\u0631\u0643:</b> \u062A\u062F\u0641\u0639 \u0625\u064A\u062C\u0627\u0631\u0647\u0627. \u0627\u0644\u0645\u062D\u0637\u0627\u062A 25 \u064850 \u0648100 \u0648200 \u062D\u0633\u0628 \u0627\u0644\u0639\u062F\u062F\u060C \u0648\u0627\u0644\u0634\u0631\u0643\u0629 4 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F\u060C \u0648\u0627\u0644\u062B\u0646\u062A\u064A\u0646 10 \u0623\u0636\u0639\u0627\u0641.</li><li><b>\u0627\u0644\u0628\u0646\u0627\u0621:</b> \u0627\u0645\u0644\u0643 \u0643\u0644 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629\u060C \u0648\u0627\u0628\u0646\u0650 \u0628\u0627\u0644\u062A\u0633\u0627\u0648\u064A 4 \u0628\u064A\u0648\u062A \u062B\u0645 \u0641\u0646\u062F\u0642. \u0639\u0646\u062F \u0627\u0644\u0628\u0646\u0643 32 \u0628\u064A\u062A \u064812 \u0641\u0646\u062F\u0642 \u0628\u0633.</li><li><b>\u0645\u062D\u062A\u0627\u062C \u0641\u0644\u0648\u0633\u061F</b> \u0628\u0639 \u0627\u0644\u0628\u064A\u0648\u062A \u0628\u0646\u0635\u0641 \u0633\u0639\u0631\u0647\u0627\u060C \u0623\u0648 \u0627\u0631\u0647\u0646 \u0627\u0644\u0623\u0631\u0636 \u0648\u0641\u0643\u0647\u0627 \u0628\u0642\u064A\u0645\u062A\u0647\u0627 \u0648\u0632\u064A\u0627\u062F\u0629 10%.</li><li><b>\u0627\u0644\u0633\u062C\u0646:</b> \u062A\u0637\u0644\u0639 \u0628\u062F\u0641\u0639 50\u060C \u0623\u0648 \u0628\u0637\u0627\u0642\u0629\u060C \u0623\u0648 \u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0646\u0631\u062F\u064A\u0646. \u0628\u0639\u062F \u062B\u0627\u0644\u062B \u0645\u062D\u0627\u0648\u0644\u0629 \u062A\u062F\u0641\u0639 \u0648\u062A\u0637\u0644\u0639.</li><li><b>\u0635\u0641\u0642\u0629:</b> \u0641\u064A \u0623\u064A \u0648\u0642\u062A\u060C \u0623\u0631\u0627\u0636\u064A \u0648\u0641\u0644\u0648\u0633 \u0648\u0628\u0637\u0627\u0642\u0627\u062A \u0645\u0646 \u0627\u0644\u0637\u0631\u0641\u064A\u0646.</li><li><b>\u0627\u0644\u0641\u0648\u0632:</b> \u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0642\u064A\u060C \u0623\u0648 \u0627\u0644\u0623\u063A\u0646\u0649 \u0625\u0630\u0627 \u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A.</li><li><b>\u0627\u0644\u0637\u0627\u0648\u0644\u0629:</b> \u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0631\u0628\u0639 \u062A\u0634\u0648\u0641 \u0628\u0637\u0627\u0642\u062A\u0647. \u0627\u0633\u062D\u0628 \u0623\u0648 \u0642\u0631\u0651\u0628 \u0628\u0625\u0635\u0628\u0639\u064A\u0646\u060C \u0648\u0632\u0631 \xAB\u0631\u062C\u0651\u0639 \u0627\u0644\u0637\u0627\u0648\u0644\u0629\xBB \u064A\u0639\u062F\u0651\u0644\u0647\u0627.</li><li><b>\u0627\u0644\u0646\u0631\u062F:</b> \u0645\u0627 \u064A\u062A\u062D\u0643\u0645 \u0641\u064A\u0647 \u0623\u062D\u062F. \u0631\u0642\u0645\u0647 \u0645\u0646 \u062C\u0647\u0627\u0632\u064A\u0646\u060C \u0648\u0643\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u062A\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A\u064A\u062C\u0629.</li></ol><div class="row">${Xt("tipsOk","\u0641\u0647\u0645\u062A","main")}</div>`,join(){return Tu()&&B.seats.every((t,e)=>uo(e))||B.on&&![0,1,2,3].some(t=>!B.g?.p[t].o&&(!B.seats[t]||Ki(B.seats[t].id)>25e3))?`<h2>\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0645\u0643\u062A\u0645\u0644\u0629</h2><p>\u062A\u0642\u062F\u0631 \u062A\u062F\u062E\u0644 \u0643\u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u062A\u0643\u0644\u0645 \u0645\u0639\u0647\u0645.</p>${Mc()}<div class="row">${Xt("asGuest","\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641","main")}${Xt("fresh","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629")}</div>`:((ws===null||B.seats[ws]||B.g?.p[ws].o)&&(ws=[0,1,2,3].find(t=>!B.seats[t]&&!B.g?.p[t].o)??null),`<h2>\u0631\u0628\u0639\u0643 \u064A\u062F\u0639\u0648\u0646\u0643 \u0644\u0644\u0639\u0628</h2><p class="sub">${B.by?Pp(B.opt):"\u0646\u0648\u0635\u0651\u0644\u0643 \u0628\u0627\u0644\u062C\u0644\u0633\u0629\u2026"}</p>${Lp(!0)}${Mc()}<div class="row">${Xt("inMic","\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647\u0645","main")}${Xt("inQuiet","\u0627\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u0645\u0627\u064A\u0643")}</div>`)},guest:()=>`<h2>\u0623\u0646\u062A \u0645\u062F\u0639\u0648 \u062A\u062D\u0636\u0631 \u0627\u0644\u0644\u0639\u0628\u0629</h2><p>\u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639\u0647\u0645 \u0648\u062A\u062A\u0643\u0644\u0645 \u0645\u0639\u0647\u0645\u060C \u0648\u0645\u0627 \u062A\u0644\u0639\u0628.</p>${Mc()}<div class="row">${Xt("inMic","\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647\u0645","main")}${Xt("inQuiet","\u0627\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u0645\u0627\u064A\u0643")}</div>`,menu:()=>`<h2>\u062E\u064A\u0627\u0631\u0627\u062A</h2><div class="list">${Xt("invite","\u0627\u062F\u0639\u064F \u0644\u0627\u0639\u0628\u064A\u0646 \u0623\u0648 \u0636\u064A\u0648\u0641")}${Xt("crowdS","\u0627\u0644\u0636\u064A\u0648\u0641 \u0648\u0627\u0644\u0645\u0627\u064A\u0643\u0627\u062A")}${Xt("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}${B.g?Xt("logS","\u0633\u062C\u0644 \u0627\u0644\u0644\u0639\u0628 \u0648\u0627\u0644\u0646\u0631\u062F"):""}${zr.length?Xt("games","\u0623\u0644\u0639\u0627\u0628\u0646\u0627"):""}${Xt("leave",io?"\u0645\u062A\u0623\u0643\u062F\u061F \u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u062E\u0631\u0648\u062C":"\u0627\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u062C\u0644\u0633\u0629","danger")}${Xt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`,crowd(){let n=Fc(),t=zn(),e=be()<0;return`<h2>\u0627\u0644\u0636\u064A\u0648\u0641 \u0648\u0627\u0644\u0645\u0627\u064A\u0643\u0627\u062A</h2>${t?`<div class="row slim">${Xt("openAll",ye.open?"\u0627\u0643\u062A\u0645 \u0643\u0644 \u0627\u0644\u0636\u064A\u0648\u0641":"\u0627\u0641\u062A\u062D \u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641",ye.open?"":"main")}</div>`:""}${n.length||e?(e?`<div class="gst"><b>\u0623\u0646\u062A</b><span>${Si(Ot)?"\u062A\u0642\u062F\u0631 \u062A\u062A\u0643\u0644\u0645":"\u062A\u0633\u0645\u0639 \u0641\u0642\u0637"}</span></div>`:"")+n.map(i=>`<div class="gst"><b>${Qe(lo(Sn.get(i)?.nm??"")||"\u0636\u064A\u0641")}</b><span>${Si(i)?Sn.get(i)?.mic?"\u0645\u0627\u064A\u0643\u0647 \u0634\u063A\u0651\u0627\u0644":"\u0645\u0627\u064A\u0643\u0647 \u0645\u0642\u0641\u0648\u0644":"\u0645\u0643\u062A\u0648\u0645"}</span>${t?`<button data-mute="${Qe(i)}">${ye.mute.includes(i)?"\u0627\u0641\u062A\u062D":"\u0627\u0643\u062A\u0645"}</button>`:""}</div>`).join(""):'<p class="sub">\u0645\u0627 \u0641\u064A\u0647 \u0636\u064A\u0648\u0641 \u0627\u0644\u062D\u064A\u0646.</p>'}<p class="sub">\u064A\u062A\u0643\u0644\u0645 ${Bp} \u0628\u062D\u062F \u0623\u0642\u0635\u0649\u060C \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u064A\u0633\u0645\u0639\u0648\u0646.</p><div class="row">${Xt("close","\u0631\u062C\u0648\u0639","main")}</div>`},tile(){let n=Ks,t=At[n],e=B.g,i=e?e.own[n]:-1,s=be(),r=i>=0&&i===s&&Zn(),a=["land","station","company"].includes(t.k),o=t.k==="land"?Be[t.g].ic:t.k==="station"?{7:"plane",17:"train",27:"port",37:"metro"}[n]:t.k==="company"?n===14?"tele":"power":t.k,l=t.p?cm(n):"#d8a63f",c=a?"#fff":"#1b2a25",h=`<header style="background:${l};color:${c}">${Lr(o,c,l)}<div><b>${t.n}</b><span>${t.k==="land"?"\u0645\u062C\u0645\u0648\u0639\u0629 "+Be[t.g].n:t.k==="station"?"\u0645\u062D\u0637\u0629":t.k==="company"?"\u0634\u0631\u0643\u0629":""}</span></div>${t.p?`<i>${t.p}</i>`:""}</header>`,d=(_,y,m)=>`<dt class="${m?"now":""}">${_}</dt><dd class="${m?"now":""}">${y}</dd>`,u="",p="";if(t.k==="land"){let _=e?.h[n]??0,y=e&&i>=0&&qa(e,n),m=i>=0&&!e.m[n];u=d("\u0627\u0644\u0625\u064A\u062C\u0627\u0631",t.r[0],m&&!_&&!y)+d("\u0645\u0639 \u0643\u0644 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",t.r[0]*2,m&&!_&&y)+[1,2,3,4].map(g=>d(bs(g,"\u0628\u064A\u062A \u0648\u0627\u062D\u062F","\u0628\u064A\u062A\u064A\u0646","\u0628\u064A\u0648\u062A",""),t.r[g],m&&_===g)).join("")+d("\u0641\u0646\u062F\u0642",t.r[5],m&&_===5)+d("\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0628\u064A\u062A \u0623\u0648 \u0627\u0644\u0641\u0646\u062F\u0642",Be[t.g].cost)+d("\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0647\u0646",yi(n))}else if(t.k==="station"){let _=i>=0?[7,17,27,37].filter(y=>e.own[y]===i).length:0;u=[1,2,3,4].map(y=>d(bs(y,"\u0645\u062D\u0637\u0629 \u0648\u062D\u062F\u0629","\u0645\u062D\u0637\u062A\u064A\u0646","\u0645\u062D\u0637\u0627\u062A",""),25*2**(y-1),_===y&&!e.m[n])).join("")+d("\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0647\u0646",yi(n))}else if(t.k==="company"){let _=i>=0?[14,25].filter(y=>e.own[y]===i).length:0;u=d("\u0634\u0631\u0643\u0629 \u0648\u062D\u062F\u0629","4 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",_===1&&!e.m[n])+d("\u0627\u0644\u0634\u0631\u0643\u062A\u064A\u0646","10 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",_===2&&!e.m[n])+d("\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0647\u0646",yi(n))}else u=`<dt style="grid-column:1/-1">${{start:`\u0643\u0644 \u0645\u0627 \u0645\u0631\u0651\u064A\u062A \u0639\u0644\u064A\u0647\u0627 \u062A\u0627\u062E\u0630 ${Pr}.`,chance:"\u062A\u0646\u0633\u062D\u0628 \u0628\u0637\u0627\u0642\u0629 \u062D\u0638: \u0627\u0646\u062A\u0642\u0627\u0644 \u0623\u0648 \u0631\u0628\u062D \u0623\u0648 \u062E\u0633\u0627\u0631\u0629.",chest:"\u062A\u0646\u0633\u062D\u0628 \u0628\u0637\u0627\u0642\u0629 \u0645\u0646 \u0627\u0644\u0635\u0646\u062F\u0648\u0642.",tax:`\u062A\u062F\u0641\u0639 ${t.a} \u0644\u0644\u0628\u0646\u0643.`,free:"\u0645\u0648\u0642\u0641 \u0645\u062C\u0627\u0646\u064A\u060C \u0645\u0627 \u0641\u064A\u0647 \u0634\u064A.",jail:"\u0625\u0630\u0627 \u0648\u0642\u0641\u062A \u0647\u0646\u0627 \u0628\u0646\u0641\u0633\u0643 \u0641\u0647\u064A \u0632\u064A\u0627\u0631\u0629 \u0641\u0642\u0637.",gojail:"\u062A\u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646 \u0639\u0644\u0649 \u0637\u0648\u0644 \u0648\u0645\u0627 \u062A\u0627\u062E\u0630 200."}[t.k]}</dt>`;if(r){let _=Ya(e,s,n),y=e.t===s&&["roll","end"].includes(xi(e))&&!B.rng;p=(t.k==="land"&&(!_||_==="cash")?vn("build",`${e.h[n]===4?"\u0627\u0628\u0646\u0650 \u0641\u0646\u062F\u0642":"\u0627\u0628\u0646\u0650 \u0628\u064A\u062A"} \u0628\u0640 ${Be[t.g].cost}`,"main",` data-i="${n}"${!_&&y?"":" disabled"}`):"")+(pc(e,s,n)?vn("sell",`\u0628\u0639 ${e.h[n]===5?"\u0627\u0644\u0641\u0646\u062F\u0642":"\u0628\u064A\u062A"} \u0628\u0640 ${Be[t.g].cost/2}`,"",` data-i="${n}"`):"")+(mc(e,s,n)?vn("mort",`\u0627\u0631\u0647\u0646\u0647\u0627 \u0648\u062E\u0630 ${yi(n)}`,"",` data-i="${n}"`):"")+(e.m[n]?vn("free",`\u0641\u0643 \u0627\u0644\u0631\u0647\u0646 \u0628\u0640 ${Gs(n)}`,"main",` data-i="${n}"${Za(e,s,n)?"":" disabled"}`):""),t.k==="land"&&_&&_!=="max"?p+=`</div><p class="sub">${Bv[_]}</p><div>`:t.k==="land"&&!_&&!y&&(p+='</div><p class="sub">\u062A\u0628\u0646\u064A \u0641\u064A \u062F\u0648\u0631\u0643.</p><div>')}return`<div class="deed">${h}<dl>${u}</dl></div>${i>=0?`<p>${i===s?"\u0645\u0644\u0643\u0643":`\u0645\u0644\u0643 ${Qe(Ss(i))}`}${e.m[n]?"\u060C \u0645\u0631\u0647\u0648\u0646\u0629 \u0648\u0645\u0627 \u0639\u0644\u064A\u0647\u0627 \u0625\u064A\u062C\u0627\u0631":""}${e.h[n]?`\u060C \u0639\u0644\u064A\u0647\u0627 ${e.h[n]===5?"\u0641\u0646\u062F\u0642":bs(e.h[n],"\u0628\u064A\u062A","\u0628\u064A\u062A\u064A\u0646","\u0628\u064A\u0648\u062A","\u0628\u064A\u062A")}`:""}.</p>`:t.p&&e?"<p>\u0645\u0627 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628.</p>":""}${p?`<div class="row" style="flex-wrap:wrap">${p}</div>`:""}<div class="row slim">${i>=0&&s>=0&&i!==s&&Zn()?Xt("tradeFor","\u0627\u0639\u0631\u0636 \u0635\u0641\u0642\u0629 \u0639\u0644\u064A\u0647\u0627"):""}${Xt("close","\u0631\u062C\u0648\u0639")}</div>`},assets(){let n=B.g,t=Gc,e=be();if(!n)return`<h2>${Qe(tn(t))}</h2><p>\u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629.</p><div class="row">${Xt("close","\u0631\u062C\u0648\u0639")}</div>`;let i=Dp(n,t);return`<h2>${t===e?"\u0623\u0645\u0644\u0627\u0643\u064A":`\u0623\u0645\u0644\u0627\u0643 ${Qe(Ss(t))}`}</h2><p class="sub">\u0646\u0642\u062F ${n.p[t].c}\u060C \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0645\u0639 \u0627\u0644\u0623\u0645\u0644\u0627\u0643 ${Hs(n,t)}${n.p[t].k.length?`\u060C \u0648${bs(n.p[t].k.length,"\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646","\u0628\u0637\u0627\u0642\u062A\u064A\u0646 \u062E\u0631\u0648\u062C","\u0628\u0637\u0627\u0642\u0627\u062A","\u0628\u0637\u0627\u0642\u0629")}`:""}.</p>${i.length?`<div class="lots">${i.map(s=>Nu(n,s)).join("")}</div>${t===e?'<p class="sub">\u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0644\u0643 \u062A\u0628\u0646\u064A \u0623\u0648 \u062A\u0628\u064A\u0639 \u0623\u0648 \u062A\u0631\u0647\u0646.</p>':""}`:"<p>\u0645\u0627 \u0639\u0646\u062F\u0647 \u0623\u0645\u0644\u0627\u0643 \u0644\u0644\u062D\u064A\u0646.</p>"}<p class="sub">\u0628\u0627\u0642\u064A \u0639\u0646\u062F \u0627\u0644\u0628\u0646\u0643 ${$a(n)} \u0628\u064A\u062A \u0648${pu(n)} \u0641\u0646\u062F\u0642.</p><div class="row">${t!==e&&e>=0&&Zn()&&!n.p[t].o?Xt("tradeP","\u0627\u0639\u0631\u0636 \u0635\u0641\u0642\u0629","main"):""}${Xt("close","\u0631\u062C\u0648\u0639")}</div>`},trade(){let n=B.g,t=be();if(!n||!Re||t<0)return"";let e=Li(n).filter(a=>a!==t);e.includes(Re.t)||(Re.t=e[0]);let i=(a,o,l)=>{let c=Dp(n,o);return l.l=l.l.filter(h=>n.own[h]===o&&!Di(n,h)),l.k=Math.min(l.k,n.p[o].k.length),`<div class="side"><h3>${a==="g"?"\u062A\u0639\u0637\u064A":"\u062A\u0627\u062E\u0630"}</h3><div class="cash"><span>\u0641\u0644\u0648\u0633</span><button data-cash="${a}" data-n="-50" aria-label="\u0623\u0642\u0644">\u2212</button><input id="c_${a}" inputmode="numeric" value="${Hr(l.c)}" aria-label="\u0641\u0644\u0648\u0633"><button data-cash="${a}" data-n="50" aria-label="\u0623\u0643\u062B\u0631">+</button><span>\u0645\u0646 ${n.p[o].c}</span></div><div class="lots">${c.map(h=>Nu(n,h,` data-side="${a}" aria-pressed="${l.l.includes(h)}"${Di(n,h)?" disabled":""}`)).join("")||'<span class="sub">\u0628\u062F\u0648\u0646 \u0623\u0645\u0644\u0627\u0643</span>'}${n.p[o].k.length?`<button class="lot lt" style="background:#9fc5b0" data-jail="${a}" aria-pressed="${l.k>0}">\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C ${l.k?`(${l.k})`:""}</button>`:""}</div></div>`},s={f:t,t:Re.t,g:Re.g,r:Re.r},r=Vs(n,s);return`<h2>\u0635\u0641\u0642\u0629</h2>${Sc("tr","\u0645\u0639",e.map(a=>[a,Qe(Ss(a))]),Re.t)}${i("g",t,Re.g)}${i("r",Re.t,Re.r)}<p class="sub">${{empty:"\u062D\u0637 \u0634\u064A \u0645\u0646 \u0627\u0644\u0637\u0631\u0641\u064A\u0646.",cashF:"\u0641\u0644\u0648\u0633\u0643 \u0645\u0627 \u062A\u0643\u0641\u064A.",cashT:"\u0641\u0644\u0648\u0633\u0647 \u0645\u0627 \u062A\u0643\u0641\u064A."}[r]??(n.own.some((a,o)=>(a===t||a===Re.t)&&Di(n,o))?"\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0644\u064A \u0639\u0644\u064A\u0647\u0627 \u0628\u064A\u0648\u062A \u0645\u0627 \u062A\u062F\u062E\u0644 \u0627\u0644\u0635\u0641\u0642\u0629 \u0644\u064A\u0646 \u062A\u0646\u0628\u0627\u0639 \u0628\u064A\u0648\u062A\u0647\u0627.":"\u062A\u062A\u0646\u0641\u0630 \u0643\u0627\u0645\u0644\u0629 \u0623\u0648\u0644 \u0645\u0627 \u064A\u0648\u0627\u0641\u0642.")}</p><div class="row">${Xt("sendTr","\u0623\u0631\u0633\u0644 \u0627\u0644\u0639\u0631\u0636","main",r?" disabled":"")}${Xt("close","\u0631\u062C\u0648\u0639")}</div>`},offer(){let n=be(),t=B.g?.of.find(e=>e.t===n);return t?`<h2>\u0639\u0631\u0636 \u0645\u0646 ${Qe(Ss(t.f))}</h2>${kv(t,n)}<div class="row">${vn("yes","\u0648\u0627\u0641\u0642","main",` data-id="${t.id}"`)}${Xt("editTr","\u0639\u062F\u0651\u0644")}${vn("no","\u0627\u0631\u0641\u0636","danger",` data-id="${t.id}"`)}</div><div class="row slim">${Xt("close","\u062E\u0644\u0647 \u0628\u0639\u062F\u064A\u0646")}</div>`:`<h2>\u0627\u0646\u0633\u062D\u0628 \u0627\u0644\u0639\u0631\u0636</h2><div class="row">${Xt("close","\u0631\u062C\u0648\u0639","main")}</div>`},log(){let n=B.fair,t=B.g;return`<h2>\u0633\u062C\u0644 \u0627\u0644\u0644\u0639\u0628 \u0648\u0627\u0644\u0646\u0631\u062F</h2><p class="sub">${Pc?`\u0627\u0646\u062A\u0628\u0647: ${bs(Pc,"\u0631\u0645\u064A\u0629 \u0648\u062D\u062F\u0629","\u0631\u0645\u064A\u062A\u064A\u0646","\u0631\u0645\u064A\u0627\u062A","\u0631\u0645\u064A\u0629")} \u0645\u0627 \u0637\u0627\u0628\u0642\u062A.`:"\u0643\u0644 \u0627\u0644\u0631\u0645\u064A\u0627\u062A \u0627\u0644\u0644\u064A \u0634\u0627\u0641\u0647\u0627 \u062C\u0647\u0627\u0632\u0643 \u0645\u0637\u0627\u0628\u0642\u0629."}${n&&!n.solo?` \u0622\u062E\u0631 \u0631\u0642\u0645 \u0645\u0646 \u062C\u0647\u0627\u0632 ${Qe(Cc(n.by))} \u0648\u062C\u0647\u0627\u0632 ${Qe(Cc(n.w))}.`:""}</p><ul class="log">${[...t?.lg??[]].reverse().map(e=>om(e)).filter(Boolean).map(e=>`<li>${Qe(e)}</li>`).join("")}</ul><div class="row">${Xt("close","\u0631\u062C\u0648\u0639","main")}</div>`},end(){let n=B.g;if(!n||n.ph!=="over")return"";let t=be(),e=[0,1,2,3].sort((i,s)=>(s===n.win)-(i===n.win)||Hs(n,s)-Hs(n,i));return`<h2>${n.win===t?"\u0641\u0632\u062A":`\u0641\u0627\u0632 ${Qe(Ss(n.win))}`}</h2><p>${n.why==="time"?"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A\u060C \u0648\u0627\u0644\u0641\u0648\u0632 \u0644\u0644\u0623\u063A\u0646\u0649.":"\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0642\u064A."}</p><ol class="rank">${e.map(i=>`<li>${Du(i)}<b>${Qe(tn(i))}</b><i>${n.p[i].o?"\u0623\u0641\u0644\u0633":Hs(n,i)}</i></li>`).join("")}</ol><div class="row">${t>=0?Xt("again","\u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629","main"):""}${Xt("close","\u0634\u0641 \u0627\u0644\u0644\u0648\u062D\u0629")}</div>`}};function Vv(n){let t=pp(0,"M");t.addData(n),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" role="img" aria-label="\u0631\u0645\u0632 QR \u0644\u0644\u0631\u0627\u0628\u0637" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${e+6}" height="${e+6}" fill="#fff"/><path d="${i}" fill="#12302b"/></svg>`}function zt(n,t){let e=Yt("#sheet"),i=Yt("#sheetIn"),s=n?zv[n]():"";if(t&&ie===n){if(i._h===s)return;let r=document.activeElement,a=r?.id&&r.tagName==="INPUT"?r.id:null,o=[...i.querySelectorAll("input")].map(h=>[h.id,h.value]),l=a&&r.selectionStart,c=i.scrollTop;i._h=s,i.innerHTML=Ec(s);for(let[h,d]of o)if(h==="nm"||h===a){let u=i.querySelector("#"+h);u&&(u.value=d)}if(a){let h=i.querySelector("#"+a);h?.focus();try{h.setSelectionRange(l,l)}catch{}}return i.scrollTop=c,Zs()}ie=n,document.body.classList.toggle("home",oo.includes(n)),e.classList.toggle("open",!!n),e.dataset.k=n??"",n&&(i._h=s,i.innerHTML=Ec(s),i.scrollTop=0),Yt("#hud").inert=oo.includes(n),Zs(),$e&&Yn()}var Np="";function Zs(){if(!Me)return;let n=innerWidth,t=innerHeight,e=n>t,i=document.body.classList.contains("home"),s=ie?Yt("#sheet").offsetHeight:0,r;e?r=i?{t:20,b:20,l:20,r:Yt("#sheet").offsetWidth+20}:{t:12,b:12,l:12,r:(Yt("#hud").offsetWidth||300)+12}:r={t:i?10:Yt("#foe").offsetHeight+6,b:Math.max(i?0:Yt("#dock").offsetHeight+6,[...oo,"invite"].includes(ie)?Math.min(s,t*.62)+6:0),l:2,r:2};let a=JSON.stringify(r);a!==Np&&(Np=a,Me.setInset(r)),document.documentElement.style.setProperty("--dock",(e?0:Yt("#dock").offsetHeight)+"px"),document.documentElement.style.setProperty("--foe",(e?0:Yt("#foe").offsetHeight)+"px")}async function Uu(n){try{await navigator.clipboard.writeText(n)}catch{let t=Object.assign(document.createElement("textarea"),{value:n});document.body.append(t),t.select(),document.execCommand("copy"),t.remove()}en("\u0627\u0646\u062A\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637")}async function Up(n){if(navigator.share)try{await navigator.share({url:n})}catch(t){t.name!=="AbortError"&&Uu(n)}else open("https://wa.me/?text="+encodeURIComponent(n),"_blank","noopener")}var hm=null,Fp=()=>{hm=Fe,Fe="invite",zt("qr")},Fu=()=>({l:[],c:0,k:0});function Tc(n,t={}){let e=be();e<0||!Zn()||(Re={t:n??Li(B.g).find(i=>i!==e),g:t.g??Fu(),r:t.r??Fu(),re:t.re},Fe=null,zt("trade"))}var um={setup(){zt("setup")},home(){wc(),zt("home")},new(){wc(),cn.set("opt",Js),im("p",!0)},resume(){location.hash=cn.get("last").room,location.reload()},fresh(){history.replaceState(null,"",location.pathname),location.reload()},invite(){Fe="menu",zt("invite")},crowdS(){Fe="menu",zt("crowd")},logS(){Fe="menu",zt("log")},games(){Fe=ie,zt("games")},tips(){Fe=ie==="home"?"home":null,zt("tips")},tipsOk(){cn.set("seen",1);let n=Fe;Fe=null,zt(n),Dc()},close(){let n=Fe==="menu"&&["invite","crowd","log"].includes(ie)?null:Fe;Fe=ie==="qr"?hm:null,zt(n),n||Dc()},async install(){if(!Br)return wc(),Fe=ie,zt("install");let n=Br;Br=null,n.prompt(),(await n.userChoice).outcome!=="accepted"&&(Br=n),ie==="home"&&zt("home")},shareP:()=>Up(Eu()),copyP:()=>Uu(Eu()),shareG:()=>Up(Au()),copyG:()=>Uu(Au()),qrP(){Nc="P",Fp()},qrG(){Nc="G",Fp()},startNow(){vi()&&ao()},inMic:()=>wu(!0),inQuiet:()=>wu(!1),asGuest(){si="v",wu(!1)},openAll(){zn()&&Vu({open:!ye.open,mute:ye.open?ye.mute:[]})},tradeP(){Tc(Gc)},tradeFor(){Tc(B.g.own[Ks],{r:{l:Di(B.g,Ks)?[]:[Ks],c:0,k:0}})},sendTr(){let n={t:"offer",to:Re.t,g:Re.g,r:Re.r,re:Re.re};zt(null),fo(n),en(`\u0627\u0646\u0631\u0633\u0644 \u0627\u0644\u0639\u0631\u0636 \u0644\u0640 ${Ss(Re.t)}`)},editTr(){let n=be(),t=B.g.of.find(e=>e.t===n);t&&Tc(t.f,{g:{...t.r,l:[...t.r.l]},r:{...t.g,l:[...t.g.l]},re:t.id})},again(){zn()?vi()&&ao():ze?.send("g",{},"g"),zt(null)},leave(){if(!io){io=!0,zt("menu",!0),setTimeout(()=>{io=!1,ie==="menu"&&zt("menu",!0)},4e3);return}ze?.send("p",{bye:1},"p"),setTimeout(()=>{history.replaceState(null,"",location.pathname),location.reload()},150)}},dm=n=>{let t=n.dataset,e={t:t.a};t.n&&(e.n=+t.n),t.i&&(e.i=+t.i),t.id&&(e.id=+t.id),n.disabled=!0,fo(e)};Yt("#sheet").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset;if(ke.unlock(),Ze?.unlock(),e.set)return e.set==="tr"?(Re.t=+e.v,Re.r=Fu(),zt("trade",!0)):(Js={...Js,[e.set]:+e.v},zt("setup",!0));if(e.seat)return ws=+e.seat,zt("join",!0);if(e.mute){let i=ye.mute.includes(e.mute);return zn()&&Vu({mute:i?ye.mute.filter(s=>s!==e.mute):[...ye.mute,e.mute]})}if(e.game){location.href=zr[+e.game].u;return}if(e.side){let i=Re[e.side],s=+e.lot;return i.l=i.l.includes(s)?i.l.filter(r=>r!==s):[...i.l,s],zt("trade",!0)}if(e.cash){let i=Re[e.cash],s=e.cash==="g"?be():Re.t;return i.c=Math.max(0,Math.min(B.g.p[s].c,i.c+ +e.n)),document.activeElement?.blur(),zt("trade",!0)}if(e.jail){let i=Re[e.jail],s=e.jail==="g"?be():Re.t;return i.k=(i.k+1)%(B.g.p[s].k.length+1),zt("trade",!0)}if(e.lot)return ie==="offer"?void 0:(Ks=+e.lot,Fe=ie==="assets"?"assets":null,zt("tile"));if(e.a){dm(t),["yes","no"].includes(e.a)?zt(null):ie==="tile"&&setTimeout(()=>ie==="tile"&&zt("tile",!0),zn()?60:700);return}um[t.id]?.()});Yt("#sheet").addEventListener("input",n=>{let t=n.target.id.match(/^c_([gr])$/);if(!t)return;let e=t[1]==="g"?be():Re.t;Re[t[1]].c=Math.max(0,Math.min(B.g.p[e].c,parseInt(n.target.value.replace(/[٠-٩]/g,i=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(i)).replace(/\D/g,"")||0,10)))});Yt("#sheet").addEventListener("change",n=>{/^c_[gr]$/.test(n.target.id)&&(n.target.value=Hr(Re[n.target.id[2]].c),zt("trade",!0))});Yt("#sheet").addEventListener("keydown",n=>{n.key==="Enter"&&n.target.tagName==="INPUT"&&(n.preventDefault(),n.target.blur())});Yt("#acts").addEventListener("click",n=>{let t=n.target.closest("button");if(!(!t||t.disabled)){if(ke.unlock(),Ze?.unlock(),t.dataset.a)return dm(t);if(t.id==="trade")return Tc();if(t.id==="mine")return Gc=be(),Fe=null,zt("assets");if(t.id==="here")return Ks=B.g.p[be()].s,Fe=null,zt("tile");t.id==="sit"&&(ze?.send("t",{p:+t.dataset.p},"t"),t.disabled=!0)}});Yt("#who").addEventListener("click",n=>{let t=n.target.closest("[data-p]");t&&B.g?(Gc=+t.dataset.p,Fe=null,zt("assets")):t&&zn()&&!B.on&&zt("invite")});Yt("#pop").onclick=()=>Yt("#pop").classList.remove("show");Yt("#mic").onclick=()=>nm(!Ze?.micOn);Yt("#flip").onclick=()=>{Me.setTop(!Me.view.top),cn.set("top",Me.view.top)};Yt("#reset").onclick=()=>Me.resetView();Yt("#crowd").onclick=()=>{Fe=null,zt("crowd")};Yt("#see").onclick=()=>zt("offer");Yt("#menu").onclick=()=>{Fe=null,io=!1,zt(ie==="menu"?null:!B.on&&be()>=0?"invite":js()?"end":"menu")};Yt("#hear").onclick=()=>{Ze?.unlock(),Yn()};addEventListener("keydown",n=>{n.key==="Escape"&&ie&&!oo.includes(ie)&&!(ie==="invite"&&!B.on)&&um.close()});function Gv(n){if(ke.unlock(),Ze?.unlock(),Yt("#pop").classList.remove("show"),!document.body.classList.contains("home")){if(ie&&!["tile","assets"].includes(ie)){ie==="invite"&&!B.on||(Fe=null,zt(null));return}if(n<0)return ie&&zt(null);Ks=n,Fe=null,zt("tile")}}var fm=()=>{let n=location.hash.match(/^#(g-)?([2-9a-hjkmnp-z]{8,16})$/);return n&&{room:n[2],k:n[1]?"v":"p"}};(async()=>{let n=/[?&][rg]=/.test(location.search);location.search&&history.replaceState(null,"",location.pathname+(n?"":location.hash)),Me=await Xf(Yt("#board"),{onTap:Gv,light:ri.light,onView({off:e,top:i}){Yt("#reset").classList.toggle("show",e&&!!$e),Yt("#flip").textContent=i?"\u0645\u062C\u0633\u0651\u0645":"\u0645\u0646 \u0641\u0648\u0642"}}),Me.view.top=!!cn.get("top");let t=fm();t?($e=t.room,im(t.k)):(Me.scenicView(),zt("home")),addEventListener("resize",()=>setTimeout(Zs,30)),new ResizeObserver(()=>Zs()).observe(Yt("#dock")),new ResizeObserver(()=>Zs()).observe(Yt("#foe")),new ResizeObserver(()=>Zs()).observe(Yt("#sheet")),Me.start(),document.body.classList.add("ready"),n&&en("\u0627\u0644\u0631\u0627\u0628\u0637 \u0645\u0646 \u0646\u0633\u062E\u0629 \u0642\u062F\u064A\u0645\u0629. \u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629",6e3),dv(),Ov(),document.fonts?.ready.then(Zs),window.__game={get S(){return B},get V(){return Mn},get me(){return Ot},get perm(){return ye},get links(){return ho},get sheet(){return ie},get EL(){return Mi},set EL(e){Mi=e},table:Me,peers:Sn,boss:ro,amBoss:zn,mySeat:be,speaks:Si,guests:Fc,humans:kp,idle:$n,send:fo,act:(e,i)=>{let s=$s(B.g,e,i);return s&&kn({g:s}),!!s},put:kn,goneFor:Ki,missing:Or,secrets:ii,cfg:ri,phase:()=>B.g&&xi(B.g),get fairBad(){return Pc},show:zt,canSit:em,startGame:ao}})();})();
