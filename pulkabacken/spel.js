(()=>{var id=0,Ih=1,sd=2;var Ts=1,rd=2,Er=3,es=0,nn=1,sn=2,ws=0,Rr=1,As=2,Ph=3,Lh=4,ad=5;var Es=100,od=101,ld=102,cd=103,hd=104,ud=200,fd=201,dd=202,pd=203,Dh=204,Nh=205,md=206,gd=207,xd=208,_d=209,vd=210,yd=211,Md=212,Sd=213,bd=214,Wo=0,Xo=1,qo=2,lr=3,Yo=4,Zo=5,$o=6,Jo=7,Uh=0,Td=1,wd=2,Xn=0,Fh=1,Oh=2,Bh=3,zh=4,kh=5,Gh=6,Vh=7,_h="attached",Ad="detached",Hh=300,Bi=301,ns=302,Da=303,Na=304,Dn=1e3,gi=1001,Ko=1002,Ne=1003,Rl=1004;var Wh=1005;var Ye=1006,Ed=1007;var qn=1008;var Rn=1009,Xh=1010,qh=1011,Cr=1012,Cl=1013,ai=1014,pn=1015,mn=1016,Il=1017,Pl=1018,Rs=1020,Yh=35902,Zh=35899,$h=1021,Jh=1022,Yn=1023,vi=1026,Ai=1027,Ll=1028,Dl=1029,is=1030,Nl=1031;var Ul=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Gl=37492,Vl=37496,Hl=37488,Wl=37489,za=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,$l=37811,Jl=37812,Kl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,ka=36285,uc=36286;var aa=2300,jo=2301,Vo=2302,vh=2303,yh=2400,Mh=2401,Sh=2402;var Rd=3200;var fc=0,Cd=1,zi="",He="srgb",vs="srgb-linear",oa="linear",xe="srgb";var Ho=7680;var Id=519,Pd=512,Ld=513,Dd=514,Kh=515,Nd=516,Ud=517,jh=518,Qh=519,tu=35044;var eu="300 es",Hn=2e3,cr=2001;function xm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_m.Float16Array=Float16Array);function vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){let i=la("canvas");return i.style.display="block",i}var df={},hr=null;function ca(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function Od(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Od(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Od(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in df||(df[t]=!0,kt(...i))}function Bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zd={[Wo]:Wo,[qo]:$o,[Yo]:Yo,[lr]:Zo,[Xo]:Xo,[$o]:qo,[Jo]:Jo,[Zo]:lr},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Qo=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function ym(i,t){return(i%t+t)%t}function Hc(i,t,e){return(1-e)*i+e*t}function dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ou=class ou{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var st=ou,Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],d=r[a+2],y=r[a+3];if(u!==y||l!==p||c!==f||h!==d){let x=l*p+c*f+h*d+u*y;x<0&&(p=-p,f=-f,d=-d,y=-y,x=-x);let g=1-o;if(x<.9995){let M=Math.acos(x),A=Math.sin(M);g=Math.sin(g*M)/A,o=Math.sin(o*M)/A,l=l*g+p*o,c=c*g+f*o,h=h*g+d*o,u=u*g+y*o}else{l=l*g+p*o,c=c*g+f*o,h=h*g+d*o,u=u*g+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*f-c*p,t[e+1]=l*d+h*p+c*u-o*f,t[e+2]=c*d+h*f+o*p-l*u,t[e+3]=h*d-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),f=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var U=lu,Wc=new U,pf=new Mn,cu=class cu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],y=s[0],x=s[3],g=s[6],M=s[1],A=s[4],S=s[7],R=s[2],_=s[5],m=s[8];return r[0]=a*y+o*M+l*R,r[3]=a*x+o*A+l*_,r[6]=a*g+o*S+l*m,r[1]=c*y+h*M+u*R,r[4]=c*x+h*A+u*_,r[7]=c*g+h*S+u*m,r[2]=p*y+f*M+d*R,r[5]=p*x+f*A+d*_,r[8]=p*g+f*S+d*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,d=e*u+n*p+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var Yt=cu,Xc=new Yt,mf=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var he=Mm();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=la("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sm=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var bm=0,Yc=new U,Sn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=Ye,a=qn,o=Yn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ki(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Hh;Sn.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(d+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(f+1)/2,R=(g+1)/2,_=(h+p)/4,m=(u+y)/4,v=(d+x)/4;return A>S&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=_/n,r=m/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=m/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-d)*(x-d)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(x-d)/M,this.y=(u-y)/M,this.z=(p-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var de=hu,el=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var El=class El{constructor(t,e,n,s,r,a,o,l,c,h,u,p,f,d,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,f,d,y,x)}set(t,e,n,s,r,a,o,l,c,h,u,p,f,d,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=f,g[7]=d,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new El().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,d=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=p-y*c,e[9]=-o*l,e[2]=y-p*c,e[6]=d+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,d=c*h,y=c*u;e[0]=p+y*o,e[4]=d*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-d,e[6]=y+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,d=c*h,y=c*u;e[0]=p-y*o,e[4]=-a*u,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*h,e[9]=y-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,d=o*h,y=o*u;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+y,e[1]=l*u,e[5]=y*c+p,e[9]=f*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,d=o*l,y=o*c;e[0]=l*h,e[4]=y-p*u,e[8]=d*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+d,e[10]=p-y*u}else if(t.order==="XZY"){let p=a*l,f=a*c,d=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+y,e[5]=a*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=o*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tm,t,wm)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Xi.crossVectors(n,Pn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Xi.crossVectors(n,Pn)),Xi.normalize(),oo.crossVectors(Pn,Xi),s[0]=Xi.x,s[4]=oo.x,s[8]=Pn.x,s[1]=Xi.y,s[5]=oo.y,s[9]=Pn.y,s[2]=Xi.z,s[6]=oo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],y=n[6],x=n[10],g=n[14],M=n[3],A=n[7],S=n[11],R=n[15],_=s[0],m=s[4],v=s[8],T=s[12],b=s[1],P=s[5],L=s[9],C=s[13],D=s[2],z=s[6],O=s[10],F=s[14],X=s[3],H=s[7],Y=s[11],tt=s[15];return r[0]=a*_+o*b+l*D+c*X,r[4]=a*m+o*P+l*z+c*H,r[8]=a*v+o*L+l*O+c*Y,r[12]=a*T+o*C+l*F+c*tt,r[1]=h*_+u*b+p*D+f*X,r[5]=h*m+u*P+p*z+f*H,r[9]=h*v+u*L+p*O+f*Y,r[13]=h*T+u*C+p*F+f*tt,r[2]=d*_+y*b+x*D+g*X,r[6]=d*m+y*P+x*z+g*H,r[10]=d*v+y*L+x*O+g*Y,r[14]=d*T+y*C+x*F+g*tt,r[3]=M*_+A*b+S*D+R*X,r[7]=M*m+A*P+S*z+R*H,r[11]=M*v+A*L+S*O+R*Y,r[15]=M*T+A*C+S*F+R*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],d=t[3],y=t[7],x=t[11],g=t[15],M=l*f-c*p,A=o*f-c*u,S=o*p-l*u,R=a*f-c*h,_=a*p-l*h,m=a*u-o*h;return e*(y*M-x*A+g*S)-n*(d*M-x*R+g*_)+s*(d*A-y*R+g*m)-r*(d*S-y*_+x*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],d=t[12],y=t[13],x=t[14],g=t[15],M=e*o-n*a,A=e*l-s*a,S=e*c-r*a,R=n*l-s*o,_=n*c-r*o,m=s*c-r*l,v=h*y-u*d,T=h*x-p*d,b=h*g-f*d,P=u*x-p*y,L=u*g-f*y,C=p*g-f*x,D=M*C-A*L+S*P+R*b-_*T+m*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=(o*C-l*L+c*P)*z,t[1]=(s*L-n*C-r*P)*z,t[2]=(y*m-x*_+g*R)*z,t[3]=(p*_-u*m-f*R)*z,t[4]=(l*b-a*C-c*T)*z,t[5]=(e*C-s*b+r*T)*z,t[6]=(x*S-d*m-g*A)*z,t[7]=(h*m-p*S+f*A)*z,t[8]=(a*L-o*b+c*v)*z,t[9]=(n*b-e*L-r*v)*z,t[10]=(d*_-y*S+g*M)*z,t[11]=(u*S-h*_-f*M)*z,t[12]=(o*T-a*P-l*v)*z,t[13]=(e*P-n*T+s*v)*z,t[14]=(y*A-d*R-x*M)*z,t[15]=(h*R-u*A+p*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,d=r*u,y=a*h,x=a*u,g=o*u,M=l*c,A=l*h,S=l*u,R=n.x,_=n.y,m=n.z;return s[0]=(1-(y+g))*R,s[1]=(f+S)*R,s[2]=(d-A)*R,s[3]=0,s[4]=(f-S)*_,s[5]=(1-(p+g))*_,s[6]=(x+M)*_,s[7]=0,s[8]=(d+A)*m,s[9]=(x-M)*m,s[10]=(1-(p+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),d,y;if(l)d=r/(a-r),y=a*r/(a-r);else if(o===Hn)d=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===cr)d=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),d,y;if(l)d=1/(a-r),y=a/(a-r);else if(o===Hn)d=-2/(a-r),y=-(a+r)/(a-r);else if(o===cr)d=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};El.prototype.isMatrix4=!0;var Pt=El,Ws=new U,Qn=new Pt,Tm=new U(0,0,0),wm=new U(1,1,1),Xi=new U,oo=new U,Pn=new U,xf=new Pt,_f=new Mn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _f.setFromEuler(this),this.setFromQuaternion(_f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Am=0,vf=new U,Xs=new Mn,Ci=new Pt,lo=new U,qr=new U,Em=new U,Rm=new Mn,yf=new U(1,0,0),Mf=new U(0,1,0),Sf=new U(0,0,1),bf={type:"added"},Cm={type:"removed"},qs={type:"childadded",child:null},Zc={type:"childremoved",child:null},$c=!0,Jc=!0,en=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Nn,n=new Mn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Yt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(Sf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(Sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(qr,lo,this.up):Ci.lookAt(lo,qr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),qs.child=t,this.dispatchEvent(qs),qs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cm),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};en.DEFAULT_UP=new U(0,1,0);var qe=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(c,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=ym(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kc(a,r,t+1/3),this.g=Kc(a,r,t),this.b=Kc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return he.workingToColorSpace(dn.copy(this),t),Math.round(oe(dn.r*255,0,255))*65536+Math.round(oe(dn.g*255,0,255))*256+Math.round(oe(dn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=He){he.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(ps),ti.s===0&&(ti.h=ps.h),ps.s===0&&(ps.h=ti.h);let n=Hc(ti.h,ps.h,e),s=Hc(ti.s,ps.s,e),r=Hc(ti.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Dt;Dt.NAMES=Vd;var fa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new U,Ii=new U,jc=new U,Pi=new U,Ys=new U,Zs=new U,Tf=new U,Qc=new U,th=new U,eh=new U,nh=new de,ih=new de,sh=new de,dr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ii.subVectors(n,e),jc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ii),l=ei.dot(jc),c=Ii.dot(Ii),h=Ii.dot(jc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,n),sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ii.subVectors(t,e),ei.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),Zs.subVectors(r,n),Qc.subVectors(t,n);let l=Ys.dot(Qc),c=Zs.dot(Qc);if(l<=0&&c<=0)return e.copy(n);th.subVectors(t,s);let h=Ys.dot(th),u=Zs.dot(th);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ys,a);eh.subVectors(t,r);let f=Ys.dot(eh),d=Zs.dot(eh);if(d>=0&&f<=d)return e.copy(r);let y=f*c-l*d;if(y<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Zs,o);let x=h*d-f*u;if(x<=0&&u-h>=0&&f-d>=0)return Tf.subVectors(r,s),o=(u-h)/(u-h+(f-d)),e.copy(s).addScaledVector(Tf,o);let g=1/(x+y+p);return a=y*g,o=p*g,e.copy(n).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yr),ho.subVectors(this.max,Yr),$s.subVectors(t.a,Yr),Js.subVectors(t.b,Yr),Ks.subVectors(t.c,Yr),!rh(Pm,$s,Js,Ks,ho)))return!1;qi.subVectors(Js,$s),Yi.subVectors(Ks,Js),ms.subVectors($s,Ks);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ms.z,ms.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ms.z,0,-ms.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ms.y,ms.x,0];return rh(e,$s,Js,Ks,ho)?(uo.crossVectors(qi,Yi),e=[uo.x,uo.y,uo.z],rh(e,$s,Js,Ks,ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],ni=new U,co=new ri,$s=new U,Js=new U,Ks=new U,qi=new U,Yi=new U,ms=new U,Yr=new U,ho=new U,uo=new U,gs=new U,Pm=[1,0,0,0,1,0,0,0,1];function rh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new U,fo=new st,Lm=0,te=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gd(t,this.array)}};var pr=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dm=new ri,Zr=new U,ah=new U,Un=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(ah)),this.expandByPoint(Zr.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nm=0,Vn=new Pt,oh=new en,js=new U,Ln=new ri,$r=new ri,pi=new U,po=new U,mo=new U,jt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xm(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,Ln.min),mo.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(po.addVectors(Ln.min,$r.min),mo.addVectors(Ln.max,$r.max),Ln.expandByPoint(po),Ln.expandByPoint(mo)):(Ln.expandByPoint($r.min),Ln.expandByPoint($r.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pi.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(t,c),pi.add(js)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new U,l[T]=new U;let h=new U,u=new U,p=new U,f=new st,d=new st,y=new st,x=new U,g=new U;function M(T,b,P){c[T]=c[b]=c[P]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),p.fromBufferAttribute(n,P),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),y.fromBufferAttribute(r,P),u.sub(h),p.sub(h),d.sub(f),y.sub(f);let L=1/(d.x*y.y-y.x*d.y);isFinite(L)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(p,-d.y).multiplyScalar(L),g.copy(p).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(L),o[T].add(x),o[b].add(x),o[P].add(x),l[T].add(g),l[b].add(g),l[P].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let T=0,b=A.length;T<b;++T){let P=A[T],L=P.start,C=P.count;for(let D=L,z=Math.min(t.count,L+C);D<z;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new U,R=new U,_=new U,m=new U;function v(T){_.fromBufferAttribute(s,T),m.copy(_);let b=o[T];S.copy(b),S.sub(_.multiplyScalar(_.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),R.crossVectors(m,b);let L=R.dot(l[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,L)}for(let T=0,b=n.count;T<b;++T)c[T]&&v(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),y=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)p[d++]=c[f++]}return new te(p,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new U,gr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gd(t,this.data.array)}},lh=new U,Um=new U,Fm=new Yt,ii=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lh.subVectors(n,e).cross(Um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fm.getNormalMatrix(t),s=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Om=0,Mi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Rr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xr=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qs,Jr=new U,tr=new U,er=new U,nr=new st,Kr=new st,Hd=new Pt,go=new U,jr=new U,xo=new U,Af=new st,ch=new st,Ef=new st,pa=class extends en{constructor(t=new xr){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new da(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new gr(n,3,0,!1)),Qs.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_o(go.set(-.5,-.5,0),er,a,tr,s,r),_o(jr.set(.5,-.5,0),er,a,tr,s,r),_o(xo.set(.5,.5,0),er,a,tr,s,r),Af.set(0,0),ch.set(1,0),Ef.set(1,1);let o=t.ray.intersectTriangle(go,jr,xo,!1,Jr);if(o===null&&(_o(jr.set(-.5,.5,0),er,a,tr,s,r),ch.set(0,1),o=t.ray.intersectTriangle(go,xo,jr,!1,Jr),o===null))return;let l=t.ray.origin.distanceTo(Jr);l<t.near||l>t.far||e.push({distance:l,point:Jr.clone(),uv:dr.getInterpolation(Jr,go,jr,xo,Af,ch,Ef,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _o(i,t,e,n,s,r){nr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*nr.x-s*nr.y,Kr.y=s*nr.x+r*nr.y):Kr.copy(nr),i.copy(t),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(Hd)}var Di=new U,hh=new U,vo=new U,yo=new U,_r=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),yo.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),l=-yo.dot(vo),c=yo.lengthSq(),h=Math.abs(1-a*a),u,p,f,d;if(h>0)if(u=a*l-o,p=a*o-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let y=1/h;u*=y,p*=y,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hh).addScaledVector(vo,p),f}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,p=t.y-a.y,f=t.z-a.z,d=e.x-a.x,y=e.y-a.y,x=e.z-a.z,g=n.x-a.x,M=n.y-a.y,A=n.z-a.z,S=Math.abs(l),R=Math.abs(c),_=Math.abs(h),m,v,T,b,P,L,C,D,z,O,F,X;if(S>=R&&S>=_?(T=l,L=u,z=d,X=g,l>=0?(m=c,v=h,b=p,P=f,C=y,D=x,O=M,F=A):(m=h,v=c,b=f,P=p,C=x,D=y,O=A,F=M)):R>=_?(T=c,L=p,z=y,X=M,c>=0?(m=h,v=l,b=f,P=u,C=x,D=d,O=A,F=g):(m=l,v=h,b=u,P=f,C=d,D=x,O=g,F=A)):(T=h,L=f,z=x,X=A,h>=0?(m=l,v=c,b=u,P=p,C=d,D=y,O=g,F=M):(m=c,v=l,b=p,P=u,C=y,D=d,O=M,F=g)),T===0)return null;let H=m/T,Y=v/T,tt=1/T,ot=b-H*L,zt=P-Y*L,Z=C-H*z,dt=D-Y*z,wt=O-H*X,Ft=F-Y*X,vt=wt*dt-Ft*Z,Ot=ot*Ft-zt*wt,Ae=Z*zt-dt*ot;if(s){if(vt<0||Ot<0||Ae<0)return null}else if((vt<0||Ot<0||Ae<0)&&(vt>0||Ot>0||Ae>0))return null;let Gt=vt+Ot+Ae;if(Gt===0)return null;let Qt=tt*(vt*L+Ot*z+Ae*X);return(Gt>0?Qt<0:Qt>0)?null:this.at(Qt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rf=new Pt,xs=new _r,Mo=new Un,Cf=new U,So=new U,bo=new U,To=new U,If=new U,Pf=new U,Lf=new U,wo=new st,Ao=new st,Eo=new st,uh=new de,Ro=new de,Df=new U,Co=new U,ee=class extends en{constructor(t=new jt,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ro.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(uh.fromBufferAttribute(a[c],e),o?Ro.addScaledVector(uh,u):Ro.addScaledVector(uh.sub(n),u))}n.add(Ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Mo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Mo,Cf)===null||xs.origin.distanceToSquared(Cf)>(t.far-t.near)**2))&&(Rf.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Rf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,y=p.length;d<y;d++){let x=p[d],g=a[x.materialIndex],M=Math.max(x.start,f.start),A=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let S=M,R=A;S<R;S+=3){let _=o.getX(S),m=o.getX(S+1),v=o.getX(S+2);s=Io(this,g,t,n,c,h,u,_,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let x=d,g=y;x<g;x+=3){let M=o.getX(x),A=o.getX(x+1),S=o.getX(x+2);s=Io(this,a,t,n,c,h,u,M,A,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,y=p.length;d<y;d++){let x=p[d],g=a[x.materialIndex],M=Math.max(x.start,f.start),A=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let S=M,R=A;S<R;S+=3){let _=S,m=S+1,v=S+2;s=Io(this,g,t,n,c,h,u,_,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let x=d,g=y;x<g;x+=3){let M=x,A=x+1,S=x+2;s=Io(this,a,t,n,c,h,u,M,A,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Bm(i,t,e,n,s,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Co);return c<e.near||c>e.far?null:{distance:c,point:Co.clone(),object:i}}function Io(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,So),i.getVertexAttribute("position",l,bo),i.getVertexAttribute("position",c,To);let h=Bm(i,t,e,n,So,bo,To,Df);if(h){let u=new U;dr.getBarycoord(Df,So,bo,To,u),s&&(i.getVertexAttribute("uv",o,wo),i.getVertexAttribute("uv",l,Ao),i.getVertexAttribute("uv",c,Eo),h.uv=new st().addScaledVector(wo,u.x).addScaledVector(Ao,u.y).addScaledVector(Eo,u.z)),r&&(i.getVertexAttribute("uv1",o,wo),i.getVertexAttribute("uv1",l,Ao),i.getVertexAttribute("uv1",c,Eo),h.uv1=new st().addScaledVector(wo,u.x).addScaledVector(Ao,u.y).addScaledVector(Eo,u.z)),a&&(i.getVertexAttribute("normal",o,If),i.getVertexAttribute("normal",l,Pf),i.getVertexAttribute("normal",c,Lf),h.normal=new U().addScaledVector(If,u.x).addScaledVector(Pf,u.y).addScaledVector(Lf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new U,materialIndex:0};dr.getNormal(So,bo,To,p.normal),h.face=p,h.barycoord=u}return h}var Qr=new de,Nf=new de,Uf=new de,Ff=new de,ta=new de,Po=new U,fh=new Un,Of=new Pt,dh=new _r,ys=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_h,this.bindMatrix=new Pt,this.bindMatrixInverse=new Pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Po),this.boundingSphere.expandByPoint(Po)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fh.copy(this.boundingSphere),fh.applyMatrix4(s),t.ray.intersectsSphere(fh)!==!1&&(Of.copy(s).invert(),dh.copy(t.ray).applyMatrix4(Of),!(this.boundingBox!==null&&dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,dh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ta.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ta),n.x=ta.x,n.y=ta.y,n.z=ta.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Nf.fromBufferAttribute(s.attributes.skinIndex,t),Uf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Qr.copy(e),e.set(0,0,0,0)):(Qr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Uf.getComponent(r);if(a!==0){let o=Nf.getComponent(r);Ff.copy(Qr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Ff,a)}}return e.isVector4&&(e.w=Qr.w),e.applyMatrix4(this.bindMatrixInverse)}},vr=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Si=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ne,h=Ne,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bf=new Pt,zm=new Pt,ma=class i{constructor(t=[],e=[]){this.uuid=ki(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Pt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Pt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:zm;Bf.multiplyMatrices(o,e[r]),Bf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Si(e,t,t,Yn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(kt("Skeleton: No bone found with UUID:",r),a=new vr),this.bones.push(a),this.boneInverses.push(new Pt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ui=class extends te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Pt,zf=new Pt,Lo=[],kf=new ri,km=new Pt,ea=new ee,na=new Un,yr=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),kf.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),na.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),zf.multiplyMatrices(n,ir),ea.matrixWorld=zf,ea.raycast(t,Lo);for(let a=0,o=Lo.length;a<o;a++){let l=Lo[a];l.instanceId=r,l.object=this,e.push(l)}Lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,Ll,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Un,Gm=new st(.5,.5),Do=new U,Ji=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],d=r[8],y=r[9],x=r[10],g=r[11],M=r[12],A=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,g-d,R-M).normalize(),s[1].setComponents(c+a,f+h,g+d,R+M).normalize(),s[2].setComponents(c+o,f+u,g+y,R+A).normalize(),s[3].setComponents(c-o,f-u,g-y,R-A).normalize(),n)s[4].setComponents(l,p,x,S).normalize(),s[5].setComponents(c-l,f-p,g-x,R-S).normalize();else if(s[4].setComponents(c-l,f-p,g-x,R-S).normalize(),e===Hn)s[5].setComponents(c+l,f+p,g+x,R+S).normalize();else if(e===cr)s[5].setComponents(l,p,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Gm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Pt,il=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sl=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vf=new Pt,bh=new _r,No=new Un,Uo=new U,Mr=class extends en{constructor(t=new jt,e=new sl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;Vf.copy(s).invert(),bh.copy(t.ray).applyMatrix4(Vf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let d=p,y=f;d<y;d++){let x=c.getX(d);Uo.fromBufferAttribute(u,x),Hf(Uo,x,l,s,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let d=p,y=f;d<y;d++)Uo.fromBufferAttribute(u,d),Hf(Uo,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hf(i,t,e,n,s,r,a){let o=bh.distanceSqToPoint(i);if(o<e){let l=new U;bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ga=class extends Sn{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fi=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Sn{constructor(t,e,n=ai,s,r,a,o=Ne,l=Ne,c,h=vi,u=1){if(h!==vi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends Oi{constructor(t,e=ai,n=Bi,s,r,a=Ne,o=Ne,l,c=vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class i extends jt{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function d(y,x,g,M,A,S,R,_,m,v,T){let b=S/m,P=R/v,L=S/2,C=R/2,D=_/2,z=m+1,O=v+1,F=0,X=0,H=new U;for(let Y=0;Y<O;Y++){let tt=Y*P-C;for(let ot=0;ot<z;ot++){let zt=ot*b-L;H[y]=zt*M,H[x]=tt*A,H[g]=D,c.push(H.x,H.y,H.z),H[y]=0,H[x]=0,H[g]=_>0?1:-1,h.push(H.x,H.y,H.z),u.push(ot/m),u.push(1-Y/v),F+=1}}for(let Y=0;Y<v;Y++)for(let tt=0;tt<m;tt++){let ot=p+tt+z*Y,zt=p+tt+z*(Y+1),Z=p+(tt+1)+z*(Y+1),dt=p+(tt+1)+z*Y;l.push(ot,zt,dt),l.push(zt,Z,dt),X+=6}o.addGroup(f,X,T),f+=X,p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var va=class i extends jt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends jt{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,y=[],x=n/2,g=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2));function M(){let S=new U,R=new U,_=0,m=(e-t)/n;for(let v=0;v<=r;v++){let T=[],b=v/r,P=b*(e-t)+t;for(let L=0;L<=s;L++){let C=L/s,D=C*l+o,z=Math.sin(D),O=Math.cos(D);R.x=P*z,R.y=-b*n+x,R.z=P*O,u.push(R.x,R.y,R.z),S.set(z,m,O).normalize(),p.push(S.x,S.y,S.z),f.push(C,1-b),T.push(d++)}y.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){let b=y[T][v],P=y[T+1][v],L=y[T+1][v+1],C=y[T][v+1];(t>0||T!==0)&&(h.push(b,P,C),_+=3),(e>0||T!==r-1)&&(h.push(P,L,C),_+=3)}c.addGroup(g,_,0),g+=_}function A(S){let R=d,_=new st,m=new U,v=0,T=S===!0?t:e,b=S===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,x*b,0),p.push(0,b,0),f.push(.5,.5),d++;let P=d;for(let L=0;L<=s;L++){let D=L/s*l+o,z=Math.cos(D),O=Math.sin(D);m.x=T*O,m.y=x*b,m.z=T*z,u.push(m.x,m.y,m.z),p.push(0,b,0),_.x=z*.5+.5,_.y=O*.5*b+.5,f.push(_.x,_.y),d++}for(let L=0;L<s;L++){let C=R+L,D=P+L;S===!0?h.push(D,D+1,C):h.push(D+1,D,C),v+=3}c.addGroup(g,v,S===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sr=class i extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rl=class i extends jt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new U,S=new U,R=new U;for(let _=0;_<e.length;_+=3)f(e[_+0],A),f(e[_+1],S),f(e[_+2],R),l(A,S,R,M)}function l(M,A,S,R){let _=R+1,m=[];for(let v=0;v<=_;v++){m[v]=[];let T=M.clone().lerp(S,v/_),b=A.clone().lerp(S,v/_),P=_-v;for(let L=0;L<=P;L++)L===0&&v===_?m[v][L]=T:m[v][L]=T.clone().lerp(b,L/P)}for(let v=0;v<_;v++)for(let T=0;T<2*(_-v)-1;T++){let b=Math.floor(T/2);T%2===0?(p(m[v][b+1]),p(m[v+1][b]),p(m[v][b])):(p(m[v][b+1]),p(m[v+1][b+1]),p(m[v+1][b]))}}function c(M){let A=new U;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(M),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function h(){let M=new U;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let S=x(M)/2/Math.PI+.5,R=g(M)/Math.PI+.5;a.push(S,1-R)}d(),u()}function u(){for(let M=0;M<a.length;M+=6){let A=a[M+0],S=a[M+2],R=a[M+4],_=Math.max(A,S,R),m=Math.min(A,S,R);_>.9&&m<.1&&(A<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function f(M,A){let S=M*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function d(){let M=new U,A=new U,S=new U,R=new U,_=new st,m=new st,v=new st;for(let T=0,b=0;T<r.length;T+=9,b+=6){M.set(r[T+0],r[T+1],r[T+2]),A.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),_.set(a[b+0],a[b+1]),m.set(a[b+2],a[b+3]),v.set(a[b+4],a[b+5]),R.copy(M).add(A).add(S).divideScalar(3);let P=x(R);y(_,b+0,M,P),y(m,b+2,A,P),y(v,b+4,S,P)}}function y(M,A,S,R){R<0&&M.x===1&&(a[A]=M.x-1),S.x===0&&S.z===0&&(a[A]=R/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Pt;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends br{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Wf=new U,Xf=new U,ph=new nu,mh=new nu,gh=new nu,On=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xf.subVectors(s[0],s[1]).add(s[0]),c=Xf);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);y<1e-4&&(y=1),d<1e-4&&(d=y),x<1e-4&&(x=y),ph.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,d,y,x),mh.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,d,y,x),gh.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,d,y,x)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),mh.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),gh.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Vm(i,t){let e=1-i;return e*e*t}function Hm(i,t){return 2*(1-i)*i*t}function Wm(i,t){return i*i*t}function sa(i,t,e,n){return Vm(i,t)+Hm(i,e)+Wm(i,n)}function Xm(i,t){let e=1-i;return e*e*e*t}function qm(i,t){let e=1-i;return 3*e*e*i*t}function Ym(i,t){return 3*(1-i)*i*i*t}function Zm(i,t){return i*i*i*t}function ra(i,t,e,n,s){return Xm(i,t)+qm(i,e)+Ym(i,n)+Zm(i,s)}var ya=class extends Fn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Fn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,s.x,r.x,a.x,o.x),ra(t,s.y,r.y,a.y,o.y),ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Fn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Fn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Fn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Fn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sa(t,s.x,r.x,a.x),sa(t,s.y,r.y,a.y),sa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(qf(o,l.x,c.x,h.x,u.x),qf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:On,CubicBezierCurve:ya,CubicBezierCurve3:ol,EllipseCurve:br,LineCurve:Ma,LineCurve3:ll,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:ba,SplineCurve:Ta}),hl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wa=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sa(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ya(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new br(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bi=class extends wa{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}};function $m(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let p=e;p<s;p+=e){let f=i[p],d=i[p+1];f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Aa(r,a,e,o,l,c,0),a}function Wd(i,t,e,n,s){let r;if(s===ug(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Yf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Yf(a/n|0,i[a],i[a+1],r);return r&&Tr(r,r.next)&&(Ra(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||De(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Aa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Km(i,n,s,r):Jm(i)){t.push(l.i,i.i,c.i),Ra(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jm(Ms(i),t),Aa(i,t,e,n,s,r,2)):a===2&&Qm(i,t,e,n,s,r):Aa(Ms(i),t,e,n,s,r,1);break}}}function Jm(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),p=Math.max(s,r,a),f=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&ia(s,o,r,l,a,c,d.x,d.y)&&De(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Km(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,p=a.y,f=Math.min(o,l,c),d=Math.min(h,u,p),y=Math.max(o,l,c),x=Math.max(h,u,p),g=Th(f,d,t,e,n),M=Th(y,x,t,e,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=g&&S&&S.z<=M;){if(A.x>=f&&A.x<=y&&A.y>=d&&A.y<=x&&A!==s&&A!==a&&ia(o,h,l,u,c,p,A.x,A.y)&&De(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=f&&S.x<=y&&S.y>=d&&S.y<=x&&S!==s&&S!==a&&ia(o,h,l,u,c,p,S.x,S.y)&&De(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=y&&A.y>=d&&A.y<=x&&A!==s&&A!==a&&ia(o,h,l,u,c,p,A.x,A.y)&&De(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=y&&S.y>=d&&S.y<=x&&S!==s&&S!==a&&ia(o,h,l,u,c,p,S.x,S.y)&&De(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function jm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&qd(n,e,e.next,s)&&Ea(n,s)&&Ea(s,n)&&(t.push(n.i,e.i,s.i),Ra(e),Ra(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function Qm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lg(a,o)){let l=Yd(a,o);a=Ms(a,a.next),l=Ms(l,l.next),Aa(a,t,e,n,s,r,0),Aa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(og(c))}s.sort(eg);for(let r=0;r<s.length;r++)e=ng(s[r],e);return e}function eg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ng(i,t){let e=ig(i,t);if(!e)return t;let n=Yd(e,i);return Ms(n,n.next),Ms(e,e.next)}function ig(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ea(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&sg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function sg(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function rg(i,t,e,n){let s=i;do s.z===0&&(s.z=Th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ag(s)}function ag(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function og(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ia(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xd(i,t,e,n,s,r,a,o)}function lg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cg(i,t)&&(Ea(i,t)&&Ea(t,i)&&hg(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Tr(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function qd(i,t,e,n){let s=Oo(De(i,t,e)),r=Oo(De(i,t,n)),a=Oo(De(e,n,i)),o=Oo(De(e,n,t));return!!(s!==r&&a!==o||s===0&&Fo(i,e,t)||r===0&&Fo(i,n,t)||a===0&&Fo(e,i,n)||o===0&&Fo(e,t,n))}function Fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oo(i){return i>0?1:i<0?-1:0}function cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ea(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function hg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yd(i,t){let e=wh(i.i,i.x,i.y),n=wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yf(i,t,e,n){let s=wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ug(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ah=class{static triangulate(t,e,n=2){return $m(t,e,n)}},_i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zf(t),$f(n,t);let a=t.length;e.forEach(Zf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$f(n,e[l]);let o=Ah.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $f(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends jt{constructor(t=new bi([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:fg,A,S=!1,R,_,m,v;if(g){A=g.getSpacedPoints(h),S=!0,p=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,Q),_=new U,m=new U,v=new U}p||(x=0,f=0,d=0,y=0);let T=o.extractPoints(c),b=T.shape,P=T.holes;!_i.isClockWise(b)&&(b=b.reverse());for(let Q=0,ht=P.length;Q<ht;Q++){let at=P[Q];_i.isClockWise(at)&&(P[Q]=at.reverse())}function C(Q){let at=10000000000000001e-36,Tt=Q[0];for(let xt=1;xt<=Q.length;xt++){let $t=xt%Q.length,Lt=Q[$t],se=Lt.x-Tt.x,le=Lt.y-Tt.y,me=se*se+le*le,k=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Tt.x),Math.abs(Tt.y)),ke=at*k*k;if(me<=ke){Q.splice($t,1),xt--;continue}Tt=Lt}}C(b),P.forEach(C);let D=P.length,z=b;for(let Q=0;Q<D;Q++){let ht=P[Q];b=b.concat(ht)}function O(Q,ht,at){return ht||Ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ht,at)}let F=b.length;function X(Q,ht,at){let Tt,xt,$t,Lt=Q.x-ht.x,se=Q.y-ht.y,le=at.x-Q.x,me=at.y-Q.y,k=Lt*Lt+se*se,ke=Lt*me-se*le;if(Math.abs(ke)>Number.EPSILON){let re=Math.sqrt(k),Me=Math.sqrt(le*le+me*me),lt=ht.x-se/re,Oe=ht.y+Lt/re,Vt=at.x-me/Me,qt=at.y+le/Me,I=((Vt-lt)*me-(qt-Oe)*le)/(Lt*me-se*le);Tt=lt+Lt*I-Q.x,xt=Oe+se*I-Q.y;let w=Tt*Tt+xt*xt;if(w<=2)return new st(Tt,xt);$t=Math.sqrt(w/2)}else{let re=!1;Lt>Number.EPSILON?le>Number.EPSILON&&(re=!0):Lt<-Number.EPSILON?le<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(me)&&(re=!0),re?(Tt=-se,xt=Lt,$t=Math.sqrt(k)):(Tt=Lt,xt=se,$t=Math.sqrt(k/2))}return new st(Tt/$t,xt/$t)}let H=[];for(let Q=0,ht=z.length,at=ht-1,Tt=Q+1;Q<ht;Q++,at++,Tt++)at===ht&&(at=0),Tt===ht&&(Tt=0),H[Q]=X(z[Q],z[at],z[Tt]);let Y=[],tt,ot=H.concat();for(let Q=0,ht=D;Q<ht;Q++){let at=P[Q];tt=[];for(let Tt=0,xt=at.length,$t=xt-1,Lt=Tt+1;Tt<xt;Tt++,$t++,Lt++)$t===xt&&($t=0),Lt===xt&&(Lt=0),tt[Tt]=X(at[Tt],at[$t],at[Lt]);Y.push(tt),ot=ot.concat(tt)}let zt;if(x===0)zt=_i.triangulateShape(z,P);else{let Q=[],ht=[];for(let at=0;at<x;at++){let Tt=at/x,xt=f*Math.cos(Tt*Math.PI/2),$t=d*Math.sin(Tt*Math.PI/2)+y;for(let Lt=0,se=z.length;Lt<se;Lt++){let le=O(z[Lt],H[Lt],$t);Ot(le.x,le.y,-xt),Tt===0&&Q.push(le)}for(let Lt=0,se=D;Lt<se;Lt++){let le=P[Lt];tt=Y[Lt];let me=[];for(let k=0,ke=le.length;k<ke;k++){let re=O(le[k],tt[k],$t);Ot(re.x,re.y,-xt),Tt===0&&me.push(re)}Tt===0&&ht.push(me)}}zt=_i.triangulateShape(Q,ht)}let Z=zt.length,dt=d+y;for(let Q=0;Q<F;Q++){let ht=p?O(b[Q],ot[Q],dt):b[Q];S?(m.copy(R.normals[0]).multiplyScalar(ht.x),_.copy(R.binormals[0]).multiplyScalar(ht.y),v.copy(A[0]).add(m).add(_),Ot(v.x,v.y,v.z)):Ot(ht.x,ht.y,0)}for(let Q=1;Q<=h;Q++)for(let ht=0;ht<F;ht++){let at=p?O(b[ht],ot[ht],dt):b[ht];S?(m.copy(R.normals[Q]).multiplyScalar(at.x),_.copy(R.binormals[Q]).multiplyScalar(at.y),v.copy(A[Q]).add(m).add(_),Ot(v.x,v.y,v.z)):Ot(at.x,at.y,u/h*Q)}for(let Q=x-1;Q>=0;Q--){let ht=Q/x,at=f*Math.cos(ht*Math.PI/2),Tt=d*Math.sin(ht*Math.PI/2)+y;for(let xt=0,$t=z.length;xt<$t;xt++){let Lt=O(z[xt],H[xt],Tt);Ot(Lt.x,Lt.y,u+at)}for(let xt=0,$t=P.length;xt<$t;xt++){let Lt=P[xt];tt=Y[xt];for(let se=0,le=Lt.length;se<le;se++){let me=O(Lt[se],tt[se],Tt);S?Ot(me.x,me.y+A[h-1].y,A[h-1].x+at):Ot(me.x,me.y,u+at)}}}wt(),Ft();function wt(){let Q=s.length/3;if(p){let ht=0,at=F*ht;for(let Tt=0;Tt<Z;Tt++){let xt=zt[Tt];Ae(xt[2]+at,xt[1]+at,xt[0]+at)}ht=h+x*2,at=F*ht;for(let Tt=0;Tt<Z;Tt++){let xt=zt[Tt];Ae(xt[0]+at,xt[1]+at,xt[2]+at)}}else{for(let ht=0;ht<Z;ht++){let at=zt[ht];Ae(at[2],at[1],at[0])}for(let ht=0;ht<Z;ht++){let at=zt[ht];Ae(at[0]+F*h,at[1]+F*h,at[2]+F*h)}}n.addGroup(Q,s.length/3-Q,0)}function Ft(){let Q=s.length/3,ht=0;vt(z,ht),ht+=z.length;for(let at=0,Tt=P.length;at<Tt;at++){let xt=P[at];vt(xt,ht),ht+=xt.length}n.addGroup(Q,s.length/3-Q,1)}function vt(Q,ht){let at=Q.length;for(;--at>=0;){let Tt=at,xt=at-1;xt<0&&(xt=Q.length-1);for(let $t=0,Lt=h+x*2;$t<Lt;$t++){let se=F*$t,le=F*($t+1),me=ht+Tt+se,k=ht+xt+se,ke=ht+xt+le,re=ht+Tt+le;Gt(me,k,ke,re)}}}function Ot(Q,ht,at){l.push(Q),l.push(ht),l.push(at)}function Ae(Q,ht,at){Qt(Q),Qt(ht),Qt(at);let Tt=s.length/3,xt=M.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);ue(xt[0]),ue(xt[1]),ue(xt[2])}function Gt(Q,ht,at,Tt){Qt(Q),Qt(ht),Qt(Tt),Qt(ht),Qt(at),Qt(Tt);let xt=s.length/3,$t=M.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);ue($t[0]),ue($t[1]),ue($t[3]),ue($t[1]),ue($t[2]),ue($t[3])}function Qt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ue(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cl[s.type]().fromJSON(s)),new i(n,t.options)}},fg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],d=t[s*3+2],y=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(p,1-d),new st(y,1-g)]:[new st(o,1-l),new st(h,1-u),new st(f,1-d),new st(x,1-g)]}};function dg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wr=class i extends rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ti=class i extends jt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],d=[],y=[],x=[];for(let g=0;g<h;g++){let M=g*p-a;for(let A=0;A<c;A++){let S=A*u-r;d.push(S,-M,0),y.push(0,0,1),x.push(A/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let A=M+c*g,S=M+c*(g+1),R=M+1+c*(g+1),_=M+1+c*g;f.push(A,S,_),f.push(S,R,_)}this.setIndex(f),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ca=class i extends jt{constructor(t=new bi([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(a,2));function c(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,d=p.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=d.length;x<g;x++){let M=d[x];_i.isClockWise(M)===!0&&(d[x]=M.reverse())}let y=_i.triangulateShape(f,d);for(let x=0,g=d.length;x<g;x++){let M=d[x];f=f.concat(M)}for(let x=0,g=f.length;x<g;x++){let M=f[x];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let x=0,g=y.length;x<g;x++){let M=y[x],A=M[0]+u,S=M[1]+u,R=M[2]+u;n.push(A,S,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function pg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fe=class i extends jt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,p=new U,f=[],d=[],y=[],x=[];for(let g=0;g<=n;g++){let M=[],A=g/n,S=a+A*o,R=t*Math.cos(S),_=Math.sqrt(t*t-R*R),m=0;g===0&&a===0?m=.5/e:g===n&&l===Math.PI&&(m=-.5/e);for(let v=0;v<=e;v++){let T=v/e,b=s+T*r;u.x=-_*Math.cos(b),u.y=R,u.z=_*Math.sin(b),d.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),x.push(T+m,1-A),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let A=h[g][M+1],S=h[g][M],R=h[g+1][M],_=h[g+1][M+1];(g!==0||a>0)&&f.push(A,S,_),(g!==n-1||l<Math.PI)&&f.push(S,R,_)}this.setIndex(f),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class i extends jt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new U,f=new U,d=new U;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(t+e*Math.cos(x))*Math.cos(M),f.y=(t+e*Math.cos(x))*Math.sin(M),f.z=e*Math.sin(x),c.push(f.x,f.y,f.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let g=(s+1)*y+x-1,M=(s+1)*(y-1)+x-1,A=(s+1)*(y-1)+x,S=(s+1)*y+x;l.push(g,M,S),l.push(M,A,S)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wn=class i extends jt{constructor(t=new ba(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new st,h=new U,u=[],p=[],f=[],d=[];y(),this.setIndex(d),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2));function y(){for(let A=0;A<e;A++)x(A);x(r===!1?e:0),M(),g()}function x(A){h=t.getPointAt(A/e,h);let S=a.normals[A],R=a.binormals[A];for(let _=0;_<=s;_++){let m=_/s*Math.PI*2,v=Math.sin(m),T=-Math.cos(m);l.x=T*S.x+v*R.x,l.y=T*S.y+v*R.y,l.z=T*S.z+v*R.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=e;A++)for(let S=1;S<=s;S++){let R=(s+1)*(A-1)+(S-1),_=(s+1)*A+(S-1),m=(s+1)*A+S,v=(s+1)*(A-1)+S;d.push(R,_,v),d.push(_,m,v)}}function M(){for(let A=0;A<=e;A++)for(let S=0;S<=s;S++)c.x=A/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jf(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Zd={clone:Cs,merge:gn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fl=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=t,o=2*e-n;break;case Sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=t,l=2*n-e;break;case Sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),y=d*d,x=y*d,g=-p*x+2*p*y-p*d,M=(1+p)*x+(-1.5-2*p)*y+(-.5+p)*d+1,A=(-1-f)*x+(1.5+f)*y+.5*d,S=f*x-f*y;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+M*a[c+R]+A*a[l+R]+S*a[u+R];return r}},ml=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},gl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),y=1-d;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*d;return r}let p=o*2,f=t-1;for(let d=0;d!==o;++d){let y=a[c+d],x=a[l+d],g=f*p+d*2,M=u[g],A=u[g+1],S=t*p+d*2,R=h[S],_=h[S+1],m=vg(n,e,M,R,s);r[d]=$d(m,y,A,_,x)}return r}};function $d(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _g(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$d(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_g(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bo(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case vh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bo(this.settings)&&(Kf(this.settings.inTangents,t),Kf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bo(this.settings)&&(jf(this.settings.inTangents,t),jf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let y=e[u+d];if(y!==e[p+d]||y!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=jo;var Qi=class extends Bn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=aa;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="color";var vl=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="number";var yl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ia=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Bn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=aa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new Sl,bl=class{constructor(t){this.manager=t!==void 0?t:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tl=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var xh=new Pt,Qf=new U,td=new U,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qf),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new U,ko=new Mn,mi=new U,Pa=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,ko,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(zo,ko,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new U,ed=new st,nd=new st,yn=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wi=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eh=class extends wl{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var La=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rr=-90,ar=1,Ar=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(rr,ar,t,e);s.layers=this.layers,this.add(s);let r=new yn(rr,ar,t,e);r.layers=this.layers,this.add(r);let a=new yn(rr,ar,t,e);a.layers=this.layers,this.add(a);let o=new yn(rr,ar,t,e);o.layers=this.layers,this.add(o);let l=new yn(rr,ar,t,e);l.layers=this.layers,this.add(l);let c=new yn(rr,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Al=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",yg=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Mg="[^"+su.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",ru),bg=/(WCOD+)?/.source.replace("WCOD",Mg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Ag=new RegExp("^"+Sg+bg+Tg+wg+"$"),Eg=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],Rh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(t){let e=Ag.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(n)||Go.includes(e.objectIndex)||Go.includes(s)||Go.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Rh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var uu=class uu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uu.prototype.isMatrix2=!0;var Ch=uu;function au(i,t,e,n){let s=Rg(n);switch(e){case $h:return i*t;case Ll:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case kl:case Gl:case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vl:case za:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ac:case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(i){switch(i){case Rn:case Xh:return{byteLength:1,components:1};case Cr:case qh:case mn:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case ai:case Cl:case pn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _p(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ng(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let d=1;d<p.length;d++){let y=p[f],x=p[d];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++f,p[f]=x)}p.length=f+1;for(let d=0,y=p.length;d<y;d++){let x=p[d];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,$g=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ANISOTROPY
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform float backgroundBlurriness;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Ug,alphahash_pars_fragment:Fg,alphamap_fragment:Og,alphamap_pars_fragment:Bg,alphatest_fragment:zg,alphatest_pars_fragment:kg,aomap_fragment:Gg,aomap_pars_fragment:Vg,batching_pars_vertex:Hg,batching_vertex:Wg,begin_vertex:Xg,beginnormal_vertex:qg,bsdfs:Yg,iridescence_fragment:Zg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:Kg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:a0,displacementmap_vertex:o0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:f0,envmap_common_pars_fragment:d0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:A0,envmap_vertex:g0,fog_vertex:x0,fog_pars_vertex:_0,fog_fragment:v0,fog_pars_fragment:y0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:T0,lights_pars_begin:w0,lights_toon_fragment:E0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:I0,lights_physical_fragment:P0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:U0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:k0,map_fragment:G0,map_pars_fragment:V0,map_particle_fragment:H0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:$0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:tx,normal_pars_vertex:ex,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:bx,specularmap_fragment:Tx,specularmap_pars_fragment:wx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Ex,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Ix,uv_pars_vertex:Px,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Nx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:Ox,cube_vert:Bx,cube_frag:zx,depth_vert:kx,depth_frag:Gx,distance_vert:Vx,distance_frag:Hx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Yx,meshbasic_vert:Zx,meshbasic_frag:$x,meshlambert_vert:Jx,meshlambert_frag:Kx,meshmatcap_vert:jx,meshmatcap_frag:Qx,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:f_,sprite_frag:d_},Ha=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ws});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=Ye),new Ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new ee(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _c(i,t,e){return new Ha(i,{minFilter:qn,generateMipmaps:t,type:mn,colorSpace:vs,depthBuffer:e})}function Lr(i,t,e){return new ze({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:nn,blending:ws,depthTest:!1,depthWrite:!1})}function Kd(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jd(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p_=256,Qd=256,m_=512,pu=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dc(6/r),16),p_),o=Math.min(2*a,Qd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_c(a,!1,!1),n.texture.minFilter=Ye);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=g_());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),Qd),m_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_c(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function g_(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ri={basic:{uniforms:gn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:gn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:gn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:gn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:gn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:gn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:gn([St.points,St.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:gn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:gn([St.common,St.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:gn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:gn([St.sprite,St.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:gn([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:gn([St.lights,St.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Ri.physical={uniforms:gn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var mc={r:0,b:0,g:0},x_=new Pt,vp=new Yt;vp.set(-1,0,0,0,1,0,0,0,1);function __(i,t,e,n,s,r){let a=new Dt(0),o=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,d=null;function y(R){let _=R.isScene===!0?R.background:null;if(_&&_.isTexture){let m=_.mapping;(m===Bi||m===ns||m===Da||m===Na)&&R.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=x(R):_=t.get(_)}return _}function x(R){let _=R.background,m=f.get(R);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(R,m));let v=R.backgroundBlurriness;if(m.texture!==_||m.version!==_.pmremVersion||m.blurriness!==v){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;d===null&&(d=new pu(i)),m.renderTarget=d.fromTexture(_,v,m.renderTarget),m.texture!==_&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),_.addEventListener("dispose",m.onTextureDispose),m.texture=_),m.version=_.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function g(R){let _=!1,m=y(R);m===null?A(a,o):m&&m.isColor&&(A(m,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,_){let m=y(_);m&&m.isCubeTexture?(c===void 0&&(c=new ee(new En(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Cs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(_.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vp),c.material.toneMapped=he.getTransfer(m.colorSpace)!==xe,(h!==m||u!==m.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ee(new Ti(2,2),new ze({name:"BackgroundMaterial",uniforms:Cs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=he.getTransfer(m.colorSpace)!==xe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,_){R.getRGB(mc,iu(i)),e.buffers.color.setClear(mc.r,mc.g,mc.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,_=1){a.set(R),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:g,addToRenderList:M,dispose:S}}function v_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(P,L,C,D,z){let O=!1,F=u(P,D,C,L);r!==F&&(r=F,c(r.object)),O=f(P,D,C,z),O&&d(P,D,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,S(P,L,C,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,L,C,D){let z=D.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let F=P.isInstancedMesh===!0?P.id:0,X=O[F];X===void 0&&(X={},O[F]=X);let H=X[C.id];H===void 0&&(H={},X[C.id]=H);let Y=H[z];return Y===void 0&&(Y=p(l()),H[z]=Y),Y}function p(P){let L=[],C=[],D=[];for(let z=0;z<e;z++)L[z]=0,C[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,L,C,D){let z=r.attributes,O=L.attributes,F=0,X=C.getAttributes();for(let H in X)if(X[H].location>=0){let tt=z[H],ot=O[H];if(ot===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function d(P,L,C,D){let z={},O=L.attributes,F=0,X=C.getAttributes();for(let H in X)if(X[H].location>=0){let tt=O[H];tt===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),z[H]=ot,F++}r.attributes=z,r.attributesNum=F,r.index=D}function y(){let P=r.newAttributes;for(let L=0,C=P.length;L<C;L++)P[L]=0}function x(P){g(P,0)}function g(P,L){let C=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;C[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),z[P]!==L&&(i.vertexAttribDivisor(P,L),z[P]=L)}function M(){let P=r.newAttributes,L=r.enabledAttributes;for(let C=0,D=L.length;C<D;C++)L[C]!==P[C]&&(i.disableVertexAttribArray(C),L[C]=0)}function A(P,L,C,D,z,O,F){F===!0?i.vertexAttribIPointer(P,L,C,z,O):i.vertexAttribPointer(P,L,C,D,z,O)}function S(P,L,C,D){y();let z=D.attributes,O=C.getAttributes(),F=L.defaultAttributeValues;for(let X in O){let H=O[X];if(H.location>=0){let Y=z[X];if(Y===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let tt=Y.normalized,ot=Y.itemSize,zt=t.get(Y);if(zt===void 0)continue;let Z=zt.buffer,dt=zt.type,wt=zt.bytesPerElement,Ft=dt===i.INT||dt===i.UNSIGNED_INT||Y.gpuType===Cl;if(Y.isInterleavedBufferAttribute){let vt=Y.data,Ot=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ae=Y.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Gt=0;Gt<H.locationSize;Gt++)g(H.location+Gt,vt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Gt=0;Gt<H.locationSize;Gt++)x(H.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Gt=0;Gt<H.locationSize;Gt++)A(H.location+Gt,ot/H.locationSize,dt,tt,Ot*wt,(Ae+ot/H.locationSize*Gt)*wt,Ft)}else{if(Y.isInstancedBufferAttribute){for(let vt=0;vt<H.locationSize;vt++)g(H.location+vt,Y.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let vt=0;vt<H.locationSize;vt++)x(H.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let vt=0;vt<H.locationSize;vt++)A(H.location+vt,ot/H.locationSize,dt,tt,ot*wt,ot/H.locationSize*vt*wt,Ft)}}else if(F!==void 0){let tt=F[X];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(H.location,tt);break;case 3:i.vertexAttrib3fv(H.location,tt);break;case 4:i.vertexAttrib4fv(H.location,tt);break;default:i.vertexAttrib1fv(H.location,tt)}}}}M()}function R(){T();for(let P in n){let L=n[P];for(let C in L){let D=L[C];for(let z in D){let O=D[z];for(let F in O)h(O[F].object),delete O[F];delete D[z]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let C in L){let D=L[C];for(let z in D){let O=D[z];for(let F in O)h(O[F].object),delete O[F];delete D[z]}}delete n[P.id]}function m(P){for(let L in n){let C=n[L];for(let D in C){let z=C[D];if(z[P.id]===void 0)continue;let O=z[P.id];for(let F in O)h(O[F].object),delete O[F];delete z[P.id]}}}function v(P){for(let L in n){let C=n[L],D=P.isInstancedMesh===!0?P.id:0,z=C[D];if(z!==void 0){for(let O in z){let F=z[O];for(let X in F)h(F[X].object),delete F[X];delete z[O]}delete C[D],Object.keys(C).length===0&&delete n[L]}}}function T(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:x,disableUnusedAttributes:M}}function y_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Yn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let v=m===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Rn&&m!==pn&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:S,maxSamples:R,samples:_}}function S_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let d=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,A=M*4,S=g.clippingState||null;l.value=S,S=h(d,p,A,f);for(let R=0;R!==A;++R)S[R]=e[R];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,d){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=l.value,d!==!0||x===null){let g=f+y*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<g)&&(x=new Float32Array(g));for(let A=0,S=f;A!==y;++A,S+=4)a.copy(u[A]).applyMatrix4(M,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var tp=256,b_=3,T_=20,yp=256,Mp=16,w_=3,A_=new U,E_=new Dt,Pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=A_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(E_));let x=new Ar(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tp,dc(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ns?this._setSize(t.image.length===0?tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_c(t,!1,!1),n=Math.log2(t)-b_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_c(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-w_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function R_(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function C_(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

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
	`)}function I_(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T_}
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
	`)}function P_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Da||f===Na)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let y=new Ha(d.height);return y.fromEquirectangularTexture(i,p),t.set(p,y),p.addEventListener("dispose",c),o(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===Da||f===Na,y=f===Bi||f===ns;if(d||y){let x=e.get(p),g=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new Pr(i)),x=d?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let M=p.image;return d&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Pr(i)),x=d?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",h),x.texture):null}}}return p}function o(p,f){return f===Da?p.mapping=Bi:f===Na&&(p.mapping=ns),p}function l(p){let f=0,d=6;for(let y=0;y<d;y++)p[y]!==void 0&&f++;return f===d}function c(p){let f=p.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function L_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function u(d){let y=d.index,x=d.attributes.position,g=0;if(x===void 0)return;let M=y!==null?y.count:x.count-1,A=x.count>=65535?mr:pr,S=new A(Math.ceil(M/3)*6,1),R=S.array;if(y!==null){let m=y.array;g=y.version;for(let v=0,T=0;v<M;v+=3){let b=m[v+0],P=m[v+1],L=m[v+2];R[T++]=b,R[T++]=P,R[T++]=P,R[T++]=L,R[T++]=L,R[T++]=b}}else{g=x.version;for(let m=0,v=0;m<M;m+=3){let T=m+0,b=m+1,P=m+2;R[v++]=T,R[v++]=b,R[v++]=b,R[v++]=P,R[v++]=P,R[v++]=T}}S.version=g;let _=r.get(d);_&&t.remove(_),r.set(d,S)}function p(d){let y=r.get(d);if(y){let x=d.index;x!==null&&y.version<x.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let y=s[d].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function N_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*a,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let y=0;for(let x=0;x<f;x++)y+=p[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F_(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let T=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),d===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*R*4*u),m=new ha(_,S,R,u);m.type=pn,m.needsUpdate=!0;let v=A*4;for(let b=0;b<u;b++){let P=x[b],L=g[b],C=M[b],D=S*R*4*b;for(let z=0;z<P.count;z++){let O=z*v;f===!0&&(s.fromBufferAttribute(P,z),_[D+O+0]=s.x,_[D+O+1]=s.y,_[D+O+2]=s.z,_[D+O+3]=0),d===!0&&(s.fromBufferAttribute(L,z),_[D+O+4]=s.x,_[D+O+5]=s.y,_[D+O+6]=s.z,_[D+O+7]=0),y===!0&&(s.fromBufferAttribute(C,z),_[D+O+8]=s.x,_[D+O+9]=s.y,_[D+O+10]=s.z,_[D+O+11]=C.itemSize===4?s.w:1)}}p={count:u,texture:m,size:new st(S,R)},n.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function O_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var B_={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function z_(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new jt;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let u=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ee(h,u),f=new wi(-1,1,1,-1,0,1),d=null,y=null,x=!1,g,M=null,A=[],S=!1,R=performance.now();this.setSize=function(_,m){a.setSize(_,m),o!==null&&o.setSize(_,m),l!==null&&l.setSize(_,m);for(let v=0;v<A.length;v++){let T=A[v];T.setSize&&T.setSize(_,m)}},this.setEffects=function(_){A=_,S=A.length>0&&A[0].isRenderPass===!0;let m=a.width,v=a.height;A.length>0&&o===null&&(o=new tn(m,v,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(m,v,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&A.some(b=>b.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Oi(m,v),r===!0&&(c.format=Ai,c.type=Rs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let b=0;b<A.length;b++){let P=A[b];P.setSize&&P.setSize(m,v),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(_,m){if(x||_.toneMapping===Xn&&A.length===0)return!1;if(M=m,m!==null){let v=m.width,T=m.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return S===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Xn,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=g,x=!0;let m=performance.now(),v=(m-R)/1e3;R=m;let T=a,b=o;for(let P=0;P<A.length;P++){let L=A[P];L.enabled!==!1&&(L.render(_,b,T,v),L.needsSwap!==!1&&(T=b,b=b===o?l:o))}if(d!==_.outputColorSpace||y!==_.toneMapping){d=_.outputColorSpace,y=_.toneMapping,u.defines={},he.getTransfer(d)===xe&&(u.defines.SRGB_TRANSFER="");let P=B_[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(M),_.render(p,f),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Sp=new Sn,bp=new Oi(1,1),Tp=new xa(1),wp=new ha,Ap=new nl,Ep=new ga,ep=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);function Dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=np[t];e===void 0&&(e=new Int32Array(t),np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),$e(e,n)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),$e(e,n)}}function q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),$e(e,n)}}function Y_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Mc(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(bp):r=Sp,e.setTexture2D(t||r,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Tp):r=Ep,e.setTextureCube(t||r,s)}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wp,s)}function rv(i){switch(i){case 5126:return k_;case 35664:return G_;case 35665:return V_;case 35666:return H_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return $_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function av(i,t){i.uniform1fv(this.addr,t)}function ov(i,t){let e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function lv(i,t){let e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function cv(i,t){let e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function hv(i,t){let e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uv(i,t){let e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fv(i,t){let e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dv(i,t){i.uniform1iv(this.addr,t)}function pv(i,t){i.uniform2iv(this.addr,t)}function mv(i,t){i.uniform3iv(this.addr,t)}function gv(i,t){i.uniform4iv(this.addr,t)}function xv(i,t){i.uniform1uiv(this.addr,t)}function _v(i,t){i.uniform2uiv(this.addr,t)}function vv(i,t){i.uniform3uiv(this.addr,t)}function yv(i,t){i.uniform4uiv(this.addr,t)}function Mv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc(bp):a=Sp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ap,r[a])}function bv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mc(Tp):a=Ep;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wp,r[a])}function wv(i){switch(i){case 5126:return av;case 35664:return ov;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return _v;case 36295:return vv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Tv}}var mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rv(e.type)}},gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function ap(i,t){i.seq.push(t),i.map[t.id]=t}function Av(i,t,e){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ap(e,c===void 0?new mu(o,i,t):new gu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new xu(o),ap(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Av(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ev=37297,Rv=0;function Cv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var lp=new Yt;function Iv(i){he._getMatrix(lp,he.workingColorSpace,i);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cv(i.getShaderSource(t),o)}else return r}function Pv(i,t){let e=Iv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lv={[Fh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[zh]:"ACESFilmic",[Gh]:"AgX",[Vh]:"Neutral",[kh]:"Custom"};function Dv(i,t){let e=Lv[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new U;function Nv(){he.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Fv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ov(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Va(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(Bv,zv)}function zv(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _u(e)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(kv,Gv)}function Gv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vv={[Ts]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Hv(i){return Vv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wv={[ns]:"ENVMAP_MODE_REFRACTION"};function Xv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qv={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Td]:"ENVMAP_BLENDING_MIX",[wd]:"ENVMAP_BLENDING_ADD"};function Yv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qv[i.combine]||"ENVMAP_BLENDING_NONE"}function Zv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xv(e),u=Yv(e),p=Uv(e),f=Fv(r),d=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Va).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Va).join(`
`),x.length>0&&(x+=`
`)):(y=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),x=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?Dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=_u(a),a=hp(a,e),a=up(a,e),o=_u(o),o=hp(o,e),o=up(o,e),a=fp(a),o=fp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=g+y+a,A=g+x+o,S=op(s,s.VERTEX_SHADER,M),R=op(s,s.FRAGMENT_SHADER,A);s.attachShader(d,S),s.attachShader(d,R),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function _(b){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(R)||"",D=P.trim(),z=L.trim(),O=C.trim(),F=!0,X=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,R);else{let H=cp(s,S,"vertex"),Y=cp(s,R,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+H+`
`+Y)}else D!==""?kt("WebGLProgram: Program Info Log:",D):(z===""||O==="")&&(X=!1);X&&(b.diagnostics={runnable:F,programLog:D,vertexShader:{log:z,prefix:y},fragmentShader:{log:O,prefix:x}})}s.deleteShader(S),s.deleteShader(R),m=new Ir(s,d),v=Ov(s,d)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(d,Ev)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=R,this}var $v=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yu(t),e.set(t,n)),n}},yu=class{constructor(t){this.id=$v++,this.code=t,this.usedTimes=0}};function Jv(i){return i===is||i===za||i===ka}function Kv(i,t,e,n,s,r){let a=new ua,o=new vu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,v,T,b,P,L){let C=b.fog,D=P.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?b.environment:null,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=t.get(m.envMap||z,O),X=p[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&kt("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,tt=Y!==void 0?Y.length:0,ot=0;D.morphAttributes.position!==void 0&&(ot=1),D.morphAttributes.normal!==void 0&&(ot=2),D.morphAttributes.color!==void 0&&(ot=3);let zt,Z,dt,wt;if(X){let Mt=Ri[X];zt=Mt.vertexShader,Z=Mt.fragmentShader}else{zt=m.vertexShader,Z=m.fragmentShader;let Mt=o.getVertexShaderStage(m),Kt=o.getFragmentShaderStage(m);o.update(m,Mt,Kt),dt=Mt.id,wt=Kt.id}let Ft=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,Ae=P.isBatchedMesh===!0,Gt=!!m.map,Qt=!!m.matcap,ue=!!F,Q=ue&&F.isPMREMTexture===!0,ht=!!m.aoMap,at=!!m.lightMap,Tt=!!m.bumpMap&&m.wireframe===!1,xt=!!m.normalMap,$t=!!m.displacementMap,Lt=!!m.emissiveMap,se=!!m.metalnessMap,le=!!m.roughnessMap,me=m.anisotropy>0,k=m.clearcoat>0,ke=m.diffuseRoughness>0,re=m.dispersion>0,Me=m.retroreflectivity>0,lt=m.iridescence>0,Oe=m.sheen>0,Vt=m.transmission>0,qt=me&&!!m.anisotropyMap,I=k&&!!m.clearcoatMap,w=k&&!!m.clearcoatNormalMap,G=k&&!!m.clearcoatRoughnessMap,et=ke&&!!m.diffuseRoughnessMap,j=lt&&!!m.iridescenceMap,ct=lt&&!!m.iridescenceThicknessMap,pt=Oe&&!!m.sheenColorMap,J=Oe&&!!m.sheenRoughnessMap,K=!!m.specularMap,ut=!!m.specularColorMap,At=!!m.specularIntensityMap,N=Vt&&!!m.transmissionMap,$=Vt&&!!m.thicknessMap,nt=!!m.gradientMap,rt=!!m.alphaMap,_t=m.alphaTest>0,yt=!!m.alphaHash,Wt=!!m.extensions,it=Xn;m.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(it=i.toneMapping);let Jt=Q?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,It={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:zt,fragmentShader:Z,defines:m.defines,customVertexShaderID:dt,customFragmentShaderID:wt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:Ae,batchingColor:Ae&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Gt,matcap:Qt,envMap:ue,envMapMode:ue&&F.mapping,envMapPMREM:Q,envMapMaxLod:Q?Jt.length-1:null,envMapSize:Q?Jt[0].width:null,aoMap:ht,lightMap:at,bumpMap:Tt,normalMap:xt,displacementMap:$t,emissiveMap:Lt,normalMapObjectSpace:xt&&m.normalMapType===Cd,normalMapTangentSpace:xt&&m.normalMapType===fc,packedNormalMap:xt&&m.normalMapType===fc&&Jv(m.normalMap.format),metalnessMap:se,roughnessMap:le,anisotropy:me,anisotropyMap:qt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:ke,diffuseRoughnessMap:et,dispersion:re,retroreflection:Me,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Oe,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:K,specularColorMap:ut,specularIntensityMap:At,transmission:Vt,transmissionMap:N,thicknessMap:$,gradientMap:nt,opaque:m.transparent===!1&&m.blending===Rr&&m.alphaToCoverage===!1,alphaMap:rt,alphaTest:_t,alphaHash:yt,combine:m.combine,mapUv:Gt&&f(m.map.channel),aoMapUv:ht&&f(m.aoMap.channel),lightMapUv:at&&f(m.lightMap.channel),bumpMapUv:Tt&&f(m.bumpMap.channel),normalMapUv:xt&&f(m.normalMap.channel),displacementMapUv:$t&&f(m.displacementMap.channel),emissiveMapUv:Lt&&f(m.emissiveMap.channel),metalnessMapUv:se&&f(m.metalnessMap.channel),roughnessMapUv:le&&f(m.roughnessMap.channel),anisotropyMapUv:qt&&f(m.anisotropyMap.channel),clearcoatMapUv:I&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(m.sheenRoughnessMap.channel),specularMapUv:K&&f(m.specularMap.channel),specularColorMapUv:ut&&f(m.specularColorMap.channel),specularIntensityMapUv:At&&f(m.specularIntensityMap.channel),transmissionMapUv:N&&f(m.transmissionMap.channel),thicknessMapUv:$&&f(m.thicknessMap.channel),alphaMapUv:rt&&f(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||me),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Gt||rt),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ot,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Gt&&m.map.isVideoTexture===!0&&he.getTransfer(m.map.colorSpace)===xe,decodeVideoTextureEmissive:Lt&&m.emissiveMap.isVideoTexture===!0&&he.getTransfer(m.emissiveMap.colorSpace)===xe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===sn,flipSided:m.side===nn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Wt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&m.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function y(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)v.push(T),v.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(x(v,m),g(v,m)),v.push(m.customProgramCacheKey),v.join()}function x(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let v=p[m.type],T;if(v){let b=Ri[v];T=Zd.clone(b.uniforms)}else T=m.uniforms;return T}function A(m,v){let T=h.get(v);return T!==void 0?++T.usedTimes:(T=new Zv(i,v,m,s),c.push(T),h.set(v,T)),T}function S(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function R(m){o.remove(m)}function _(){o.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:M,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:_}}function jv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,d,y,x,g){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:f,material:d,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:x,group:g},i[t]=M):(M.id=p.id,M.object=p,M.geometry=f,M.material=d,M.materialVariant=a(p),M.groupOrder=y,M.renderOrder=p.renderOrder,M.z=x,M.group=g),t++,M}function l(p,f,d,y,x,g,M){M.reversedDepth===!0&&(x=-x);let A=o(p,f,d,y,x,g);d.transmission>0?n.push(A):d.transparent===!0?s.push(A):e.push(A)}function c(p,f,d,y,x,g){let M=o(p,f,d,y,x,g);d.transmission>0?n.unshift(M):d.transparent===!0?s.unshift(M):e.unshift(M)}function h(p,f){e.length>1&&e.sort(p||Qv),n.length>1&&n.sort(f||pp),s.length>1&&s.sort(f||pp)}function u(){for(let p=t,f=i.length;p<f;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ty(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new mp,i.set(n,[a])):s>=r.length?(a=new mp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Dt};break;case"SpotLight":e={position:new U,direction:new U,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var iy=0;function sy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ry(i){let t=new ey,e=ny(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Pt,a=new Pt;function o(c){let h=0,u=0,p=0,f=0,d=0,y=0,x=0,g=0,M=0,A=0,S=0,R=0,_=0,m=0,v=0,T=0;c.sort(sy);for(let P=0,L=c.length;P<L;P++){let C=c[P],D=C.color,z=C.intensity,O=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===is?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*z,u+=D.g*z,p+=D.b*z;else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[d]=Y,n.sunShadowMap[d]=F;let tt=H.getViewportCount();for(let ot=0;ot<tt;ot++)n.sunShadowMatrix[y+ot]=H.getMatrix(ot),n.sunShadowCascade[y+ot]=H._cascadeData[ot];y+=tt,d++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[x]=Y,n.directionalShadowMap[x]=F,n.directionalShadowMatrix[x]=C.shadow.matrix,R++}n.directional[x]=X,x++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(D).multiplyScalar(z),X.distance=O,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[M]=X;let H=C.shadow;if(C.map&&(n.spotLightMap[v]=C.map,v++,H.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[M]=H.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=F,m++}M++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(D).multiplyScalar(z),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=X,A++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let H=C.shadow,Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(z),X.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[S]=X,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let b=n.hash;(b.sunLength!==f||b.directionalLength!==x||b.pointLength!==g||b.spotLength!==M||b.rectAreaLength!==A||b.hemiLength!==S||b.numSunShadows!==d||b.numDirectionalShadows!==R||b.numPointShadows!==_||b.numSpotShadows!==m||b.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=x,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,b.sunLength=f,b.directionalLength=x,b.pointLength=g,b.spotLength=M,b.rectAreaLength=A,b.hemiLength=S,b.numSunShadows=d,b.numDirectionalShadows=R,b.numPointShadows=_,b.numSpotShadows=m,b.numSpotMaps=v,n.version=iy++)}function l(c,h){let u=0,p=0,f=0,d=0,y=0,x=0,g=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let S=c[M];if(S.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let R=n.directional[p];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(S.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function gp(i){let t=new ry(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ay(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gp(i),t.set(s,[o])):r>=a.length?(o=new gp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,cy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],hy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],xp=new Pt,Ga=new U,du=new U;function uy(i,t,e){let n=new Ji,s=new st,r=new st,a=new de,o=new fl,l=new dl,c={},h=e.maxTextureSize,u={[es]:nn,[nn]:es,[sn]:sn},p=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:oy,fragmentShader:ly}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new jt;d.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ee(d,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(_,m,v){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===rd&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let T=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ws),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let C=g!==this.type;C&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=_.length;D<z;D++){let O=_[D],F=O.shadow;if(F===void 0){kt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Er){if(O.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new tn(s.x,s.y,{format:is,type:mn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new Oi(s.x,s.y,pn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=vi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ne,F.map.depthTexture.magFilter=Ne}else O.isPointLight?(F.map=new Ha(s.x),F.map.depthTexture=new xa(s.x,ai)):(F.map=new tn(s.x,s.y),F.map.depthTexture=new Oi(s.x,s.y,ai)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=vi,this.type===Ts?(F.map.depthTexture.compareFunction=H?jh:Kh,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ne,F.map.depthTexture.magFilter=Ne);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,v);let tt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let ot=0;ot<Y;ot++){let zt=F.getCamera(ot);if(O.isPointLight){let Z=F.camera,dt=F.matrix,wt=O.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),Ga.setFromMatrixPosition(O.matrixWorld),Z.position.copy(Ga),du.copy(Z.position),du.add(cy[ot]),Z.up.copy(hy[ot]),Z.lookAt(du),Z.updateMatrixWorld(),dt.makeTranslation(-Ga.x,-Ga.y,-Ga.z),xp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(xp,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(ot);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(a)}n=F.getFrustum(ot),S(m,v,zt,O,tt,this.type)}F.isPointLightShadow!==!0&&this.type===Er&&M(F,v),F.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(T,b,P)};function M(_,m){let v=t.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new tn(s.x,s.y,{format:is,type:mn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),p.uniforms.shadow_pass.value=_.map.depthTexture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(m,null,v,p,y,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(m,null,v,f,y,null)}function A(_,m,v,T){let b=null,P=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)b=P;else if(b=v.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=b.uuid,C=m.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let z=D[C];z===void 0&&(z=b.clone(),D[C]=z,m.addEventListener("dispose",R)),b=z}if(b.visible=m.visible,b.wireframe=m.wireframe,T===Er?b.side=m.shadowSide!==null?m.shadowSide:m.side:b.side=m.shadowSide!==null?m.shadowSide:u[m.side],b.alphaMap=m.alphaMap,b.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,b.map=m.map,b.clipShadows=m.clipShadows,b.clippingPlanes=m.clippingPlanes,b.clipIntersection=m.clipIntersection,b.displacementMap=m.displacementMap,b.displacementScale=m.displacementScale,b.displacementBias=m.displacementBias,b.wireframeLinewidth=m.wireframeLinewidth,b.linewidth=m.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=v}return b}function S(_,m,v,T,b,P){if(_.visible===!1)return;if(_.layers.test(b)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Er)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let D=t.update(_),z=_.material;if(Array.isArray(z)){let O=D.groups;for(let F=0,X=O.length;F<X;F++){let H=O[F],Y=z[H.materialIndex];if(Y&&Y.visible){let tt=A(_,Y,T,P);_.onBeforeShadow(i,_,m,v,D,tt,H),i.renderBufferDirect(v,null,D,tt,_,H),_.onAfterShadow(i,_,m,v,D,tt,H)}}}else if(z.visible){let O=A(_,z,T,P);_.onBeforeShadow(i,_,m,v,D,O,null),i.renderBufferDirect(v,null,D,O,_,null),_.onAfterShadow(i,_,m,v,D,O,null)}}let C=_.children;for(let D=0,z=C.length;D<z;D++)S(C[D],m,v,T,b,P)}function R(_){_.target.removeEventListener("dispose",R);for(let v in c){let T=c[v],b=_.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}function fy(i,t){function e(){let N=!1,$=new de,nt=null,rt=new de(0,0,0,0);return{setMask:function(_t){nt!==_t&&!N&&(i.colorMask(_t,_t,_t,_t),nt=_t)},setLocked:function(_t){N=_t},setClear:function(_t,yt,Wt,it,Jt){Jt===!0&&(_t*=it,yt*=it,Wt*=it),$.set(_t,yt,Wt,it),rt.equals($)===!1&&(i.clearColor(_t,yt,Wt,it),rt.copy($))},reset:function(){N=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,nt=null,rt=null,_t=null;return{setReversed:function(yt){if($!==yt){let Wt=t.get("EXT_clip_control");yt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),$=yt;let it=_t;_t=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(yt){yt?vt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(yt){nt!==yt&&!N&&(i.depthMask(yt),nt=yt)},setFunc:function(yt){if($&&(yt=zd[yt]),rt!==yt){switch(yt){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=yt}},setLocked:function(yt){N=yt},setClear:function(yt){_t!==yt&&(_t=yt,$&&(yt=1-yt),i.clearDepth(yt))},reset:function(){N=!1,nt=null,rt=null,_t=null,$=!1}}}function s(){let N=!1,$=null,nt=null,rt=null,_t=null,yt=null,Wt=null,it=null,Jt=null;return{setTest:function(It){N||(It?vt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(It){$!==It&&!N&&(i.stencilMask(It),$=It)},setFunc:function(It,Mt,Kt){(nt!==It||rt!==Mt||_t!==Kt)&&(i.stencilFunc(It,Mt,Kt),nt=It,rt=Mt,_t=Kt)},setOp:function(It,Mt,Kt){(yt!==It||Wt!==Mt||it!==Kt)&&(i.stencilOp(It,Mt,Kt),yt=It,Wt=Mt,it=Kt)},setLocked:function(It){N=It},setClear:function(It){Jt!==It&&(i.clearStencil(It),Jt=It)},reset:function(){N=!1,$=null,nt=null,rt=null,_t=null,yt=null,Wt=null,it=null,Jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,d=[],y=null,x=!1,g=null,M=null,A=null,S=null,R=null,_=null,m=null,v=new Dt(0,0,0),T=0,b=!1,P=null,L=null,C=null,D=null,z=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=X>=2);let Y=null,tt={},ot=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Z=new de().fromArray(ot),dt=new de().fromArray(zt);function wt(N,$,nt,rt){let _t=new Uint8Array(4),yt=i.createTexture();i.bindTexture(N,yt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<nt;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D($+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return yt}let Ft={};Ft[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(lr),xt(!1),$t(Ih),vt(i.CULL_FACE),at(ws);function vt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ae(N,$){return N===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===$&&p[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),p[i.DRAW_FRAMEBUFFER]=$,p[i.READ_FRAMEBUFFER]=$,!0):p[N]===$?!1:(i.bindFramebuffer(N,$),p[N]=$,!0)}function Gt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),p[N]||null}function Qt(N,$){let nt=d,rt=!1;if(N){nt=f.get($),nt===void 0&&(nt=[],f.set($,nt));let _t=N.textures;if(nt.length!==_t.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Wt=_t.length;yt<Wt;yt++)nt[yt]=i.COLOR_ATTACHMENT0+yt;nt.length=_t.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function ue(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let Q={[Es]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};Q[cd]=i.MIN,Q[hd]=i.MAX;let ht={[ud]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[Nh]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[Sd]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function at(N,$,nt,rt,_t,yt,Wt,it,Jt,It){if(N===ws){x===!0&&(Ot(i.BLEND),x=!1);return}if(x===!1&&(vt(i.BLEND),x=!0),N!==ad){if(N!==g||It!==b){if((M!==Es||R!==Es)&&(i.blendEquation(i.FUNC_ADD),M=Es,R=Es),It)switch(N){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",N);break}else switch(N){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",N);break}A=null,S=null,_=null,m=null,v.set(0,0,0),T=0,g=N,b=It}return}_t=_t||$,yt=yt||nt,Wt=Wt||rt,($!==M||_t!==R)&&(i.blendEquationSeparate(Q[$],Q[_t]),M=$,R=_t),(nt!==A||rt!==S||yt!==_||Wt!==m)&&(i.blendFuncSeparate(ht[nt],ht[rt],ht[yt],ht[Wt]),A=nt,S=rt,_=yt,m=Wt),(it.equals(v)===!1||Jt!==T)&&(i.blendColor(it.r,it.g,it.b,Jt),v.copy(it),T=Jt),g=N,b=!1}function Tt(N,$){N.side===sn?Ot(i.CULL_FACE):vt(i.CULL_FACE);let nt=N.side===nn;$&&(nt=!nt),xt(nt),N.blending===Rr&&N.transparent===!1?at(ws):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let rt=N.stencilWrite;o.setTest(rt),rt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function $t(N){N!==id?(vt(i.CULL_FACE),N!==L&&(N===Ih?i.cullFace(i.BACK):N===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),L=N}function Lt(N){N!==C&&(F&&i.lineWidth(N),C=N)}function se(N,$,nt){N?(vt(i.POLYGON_OFFSET_FILL),(D!==$||z!==nt)&&(D=$,z=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):Ot(i.POLYGON_OFFSET_FILL)}function le(N){N?vt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function me(N){N===void 0&&(N=i.TEXTURE0+O-1),Y!==N&&(i.activeTexture(N),Y=N)}function k(N,$,nt){nt===void 0&&(Y===null?nt=i.TEXTURE0+O-1:nt=Y);let rt=tt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},tt[nt]=rt),(rt.type!==N||rt.texture!==$)&&(Y!==nt&&(i.activeTexture(nt),Y=nt),i.bindTexture(N,$||Ft[N]),rt.type=N,rt.texture=$)}function ke(){let N=tt[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function lt(){try{i.texSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function G(){try{i.texImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function et(){try{i.texImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function j(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ct(N,$){u[N]!==$&&(i.pixelStorei(N,$),u[N]=$)}function pt(N){Z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function J(N){dt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function K(N,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let rt=nt.get(N);rt===void 0&&(rt=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,rt,rt),nt.set(N,rt))}function ut(N,$,nt){let _t=c.get($).get(N);l[_t]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,nt),l[_t]=nt)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,tt={},p={},l={},f=new WeakMap,d=[],y=null,x=!1,g=null,M=null,A=null,S=null,R=null,_=null,m=null,v=new Dt(0,0,0),T=0,b=!1,P=null,L=null,C=null,D=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ot,bindFramebuffer:Ae,getBoundFramebuffer:Gt,drawBuffers:Qt,useProgram:ue,setBlending:at,setMaterial:Tt,setFlipSided:xt,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:se,setScissorTest:le,activeTexture:me,bindTexture:k,unbindTexture:ke,compressedTexImage2D:re,compressedTexImage3D:Me,texImage2D:G,texImage3D:et,pixelStorei:ct,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ut,texStorage2D:I,texStorage3D:w,texSubImage2D:lt,texSubImage3D:Oe,compressedTexSubImage2D:Vt,compressedTexSubImage3D:qt,scissor:pt,viewport:J,reset:At}}function dy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,y=new FinalizationRegistry(I=>d.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return x?new OffscreenCanvas(I,w):la("canvas")}function M(I,w,G){let et=1,j=qt(I);if((j.width>G||j.height>G)&&(et=G/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ct=Math.floor(et*j.width),pt=Math.floor(et*j.height);p===void 0&&(p=g(ct,pt));let J=w?g(ct,pt):p;return J.width=ct,J.height=pt,J.getContext("2d").drawImage(I,0,0,ct,pt),kt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+pt+")."),J}else return"data"in I&&kt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function A(I){return I.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,w,G,et,j,ct=!1){if(I!==null){if(i[I]!==void 0)return i[I];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),G===i.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),w===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),G===i.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),G===i.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let K=ct?oa:he.getTransfer(j);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===xe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),G===i.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function m(I,w){let G;return I?w===null||w===ai||w===Rs?G=i.DEPTH24_STENCIL8:w===pn?G=i.DEPTH32F_STENCIL8:w===Cr&&(G=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ai||w===Rs?G=i.DEPTH_COMPONENT24:w===pn?G=i.DEPTH_COMPONENT32F:w===Cr&&(G=i.DEPTH_COMPONENT16),G}function v(I,w){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ne&&I.minFilter!==Ye?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function T(I){let w=new WeakRef(I);n.get(I).__ref=w,d.add(w),y.register(I,w,w)}function b(I){let w=n.get(I).__ref;w!==void 0&&(d.delete(w),y.unregister(w))}function P(I){C(I.target)}function L(I){D(I.target)}function C(I){I.removeEventListener("dispose",P),b(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",L),b(I),X(I)}function z(){for(let I of d){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):C(w))}d.clear(),u.clear()}function O(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,et=f.get(G);if(et){let j=et[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(I),Object.keys(et).length===0&&f.delete(G)}n.remove(I)}function F(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,et=f.get(G);delete et[w.__cacheKey],a.memory.textures--}function X(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&C(G),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ct=0;ct<w.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=I.textures;for(let j=0,ct=et.length;j<ct;j++){let pt=n.get(et[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(I)}let H=0;function Y(){H=0}function tt(){return H}function ot(I){H=I}function zt(){let I=H;return I>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function Z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function dt(I,w){let G=n.get(I);if(I.isVideoTexture&&Oe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let et=I.image;if(et===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function wt(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){at(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Ft(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){at(G,I,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function vt(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Tt(G,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Ot={[Dn]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},Ae={[Ne]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[Wh]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Ed]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},Gt={[Pd]:i.NEVER,[Qh]:i.ALWAYS,[Ld]:i.LESS,[Kh]:i.LEQUAL,[Dd]:i.EQUAL,[jh]:i.GEQUAL,[Nd]:i.GREATER,[Ud]:i.NOTEQUAL};function Qt(I,w){let G=w.magFilter,et=w.minFilter;if(w.type===pn&&w.format!==vi&&w.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((G!==Ne||et!==Ne&&et!==Rl)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ne,et=et!==Ne&&et!==Ye&&w.mipmaps.length>0?Rl:Ne),i.texParameteri(I,i.TEXTURE_WRAP_S,Ot[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ot[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ot[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ae[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ae[et]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ne||w.minFilter!==Wh&&w.minFilter!==qn||w.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ue(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",P),T(w));let et=w.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let ct=Z(w);if(ct!==I.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ct].usedTimes++;let pt=j[I.__cacheKey];pt!==void 0&&(j[I.__cacheKey].usedTimes--,pt.usedTimes===0&&F(w)),I.__cacheKey=ct,I.__webglTexture=j[ct].texture}return G}function Q(I,w,G){return Math.floor(Math.floor(I/G)/w)}function ht(I,w,G,et){let ct=I.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,et,w.data);else{ct.sort((At,N)=>At.start-N.start);let pt=0;for(let At=1;At<ct.length;At++){let N=ct[pt],$=ct[At],nt=N.start+N.count,rt=Q($.start,w.width,4),_t=Q(N.start,w.width,4);$.start<=nt+1&&rt===_t&&Q($.start+$.count-1,w.width,4)===rt?N.count=Math.max(N.count,$.start+$.count-N.start):(++pt,ct[pt]=$)}ct.length=pt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let At=0,N=ct.length;At<N;At++){let $=ct[At],nt=Math.floor($.start/4),rt=Math.ceil($.count/4),_t=nt%w.width,yt=Math.floor(nt/w.width),Wt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,_t,yt,Wt,it,G,et,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function at(I,w,G){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let j=ue(I,w),ct=w.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+G);let pt=n.get(ct);if(ct.version!==pt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=he.getPrimaries(he.workingColorSpace),Jt=w.colorSpace===zi?null:he.getPrimaries(w.colorSpace),It=w.colorSpace===zi||it===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let K=M(w.image,!1,s.maxTextureSize);K=Vt(w,K);let ut=r.convert(w.format,w.colorSpace),At=r.convert(w.type),N=_(w.internalFormat,ut,At,w.normalized,w.colorSpace,w.isVideoTexture);Qt(et,w);let $,nt=w.mipmaps,rt=w.isVideoTexture!==!0,_t=pt.__version===void 0||j===!0,yt=ct.dataReady,Wt=v(w,K);if(w.isDepthTexture)N=m(w.format===Ai,w.type),_t&&(rt?e.texStorage2D(i.TEXTURE_2D,1,N,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,ut,At,null));else if(w.isDataTexture)if(nt.length>0){rt&&_t&&e.texStorage2D(i.TEXTURE_2D,Wt,N,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)$=nt[it],rt?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ut,At,$.data):e.texImage2D(i.TEXTURE_2D,it,N,$.width,$.height,0,ut,At,$.data);w.generateMipmaps=!1}else rt?(_t&&e.texStorage2D(i.TEXTURE_2D,Wt,N,K.width,K.height),yt&&ht(w,K,ut,At)):e.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,ut,At,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,N,nt[0].width,nt[0].height,K.depth);for(let it=0,Jt=nt.length;it<Jt;it++)if($=nt[it],w.format!==Yn)if(ut!==null)if(rt){if(yt)if(w.layerUpdates.size>0){let It=au($.width,$.height,w.format,w.type);for(let Mt of w.layerUpdates){let Kt=$.data.subarray(Mt*It/$.data.BYTES_PER_ELEMENT,(Mt+1)*It/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Mt,$.width,$.height,1,ut,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,ut,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,N,$.width,$.height,K.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,ut,At,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,N,$.width,$.height,K.depth,0,ut,At,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&_t&&e.texStorage2D(i.TEXTURE_2D,Wt,N,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)$=nt[it],w.format!==Yn?ut!==null?rt?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,N,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ut,At,$.data):e.texImage2D(i.TEXTURE_2D,it,N,$.width,$.height,0,ut,At,$.data)}else if(w.isDataArrayTexture)if(rt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,N,K.width,K.height,K.depth),yt)if(w.layerUpdates.size>0){let it=au(K.width,K.height,w.format,w.type);for(let Jt of w.layerUpdates){let It=K.data.subarray(Jt*it/K.data.BYTES_PER_ELEMENT,(Jt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,K.width,K.height,1,ut,At,It)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,At,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,ut,At,K.data);else if(w.isData3DTexture)rt?(_t&&e.texStorage3D(i.TEXTURE_3D,Wt,N,K.width,K.height,K.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,At,K.data)):e.texImage3D(i.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,ut,At,K.data);else if(w.isFramebufferTexture){if(_t)if(rt)e.texStorage2D(i.TEXTURE_2D,Wt,N,K.width,K.height);else{let it=K.width,Jt=K.height;for(let It=0;It<Wt;It++)e.texImage2D(i.TEXTURE_2D,It,N,it,Jt,0,ut,At,null),it>>=1,Jt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),u.add(w),it.onpaint=Kt=>{let Ge=Kt.changedElements;for(let Kn of u)Ge.includes(Kn.image)&&(Kn.needsUpdate=!0)},it.requestPaint();return}let Jt;try{Jt=it.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;it.requestPaint();return}let It=Math.ceil(Jt.width),Mt=Math.ceil(Jt.height);if(It===0||Mt===0)return;(_t||I.__width!==It||I.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=It,I.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:It,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&_t){let it=qt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,N,it.width,it.height)}for(let it=0,Jt=nt.length;it<Jt;it++)$=nt[it],rt?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ut,At,$):e.texImage2D(i.TEXTURE_2D,it,N,ut,At,$);w.generateMipmaps=!1}else if(rt){if(_t){let it=qt(K);e.texStorage2D(i.TEXTURE_2D,Wt,N,it.width,it.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,At,K)}else e.texImage2D(i.TEXTURE_2D,0,N,ut,At,K);A(w)&&w.mipmapsAutoUpdate===!0&&S(et),pt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Tt(I,w,G){if(w.image.length!==6)return;let et=ue(I,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ct=n.get(j);if(j.version!==ct.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let pt=he.getPrimaries(he.workingColorSpace),J=w.colorSpace===zi?null:he.getPrimaries(w.colorSpace),K=w.colorSpace===zi||pt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=w.isCompressedTexture||w.image[0].isCompressedTexture,At=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Mt=0;Mt<6;Mt++)!ut&&!At?N[Mt]=M(w.image[Mt],!0,s.maxCubemapSize):N[Mt]=At?w.image[Mt].image:w.image[Mt],N[Mt]=Vt(w,N[Mt]);let $=N[0],nt=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),_t=_(w.internalFormat,nt,rt,w.normalized,w.colorSpace),yt=w.isVideoTexture!==!0,Wt=ct.__version===void 0||et===!0,it=j.dataReady,Jt=v(w,$);Qt(i.TEXTURE_CUBE_MAP,w);let It;if(w.isDepthTexture){if(_t=m(w.format===Ai,w.type),Wt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,$.width,$.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,_t,$.width,$.height,0,nt,rt,null)}else if(ut){yt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,_t,$.width,$.height);for(let Mt=0;Mt<6;Mt++){It=N[Mt].mipmaps;for(let Kt=0;Kt<It.length;Kt++){let Ge=It[Kt];w.format!==Yn?nt!==null?yt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,Ge.width,Ge.height,nt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,_t,Ge.width,Ge.height,0,Ge.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,0,0,Ge.width,Ge.height,nt,rt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt,_t,Ge.width,Ge.height,0,nt,rt,Ge.data)}}}else{if(It=w.mipmaps,yt&&Wt){It.length>0&&Jt++;let Mt=qt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,_t,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,N[Mt].width,N[Mt].height,nt,rt,N[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,_t,N[Mt].width,N[Mt].height,0,nt,rt,N[Mt].data);for(let Kt=0;Kt<It.length;Kt++){let Kn=It[Kt].image[Mt].image;yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,Kn.width,Kn.height,nt,rt,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,_t,Kn.width,Kn.height,0,nt,rt,Kn.data)}}else{yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt,rt,N[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,_t,nt,rt,N[Mt]);for(let Kt=0;Kt<It.length;Kt++){let Ge=It[Kt];yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,0,0,nt,rt,Ge.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Kt+1,_t,nt,rt,Ge.image[Mt])}}}A(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ct.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xt(I,w,G,et,j,ct){let pt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=_(G.internalFormat,pt,J,G.normalized,G.colorSpace),ut=n.get(w),At=n.get(G);if(At.__renderTarget=w,!ut.__hasExternalTextures){let N=Math.max(1,w.width>>ct),$=Math.max(1,w.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,K,N,$,w.depth,0,pt,J,null):e.texImage2D(j,ct,K,N,$,0,pt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,At.__webglTexture,0,Me(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,At.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let et=w.depthTexture,j=et&&et.isDepthTexture?et.type:null,ct=m(w.stencilBuffer,j),pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),ct,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,I)}else{let et=w.textures;for(let j=0;j<et.length;j++){let ct=et[j],pt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),K=_(ct.internalFormat,pt,J,ct.normalized,ct.colorSpace);lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),K,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(I,w,G){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let ct=et?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),et?vt(w.depthTexture,0):dt(w.depthTexture,0);let pt=j.__webglTexture,J=Me(w),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ut=w.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===vi)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,pt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,pt,0);else if(w.depthTexture.format===Ai)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,pt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=et}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)Lt(w.__webglFramebuffer[et],I,et);else I.texture.mipmaps.length>0?Lt(w.__webglFramebuffer[0],I,0):Lt(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),$t(w.__webglDepthbuffer[et],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$t(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(I,w,G){let et=n.get(I);w!==void 0&&xt(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&se(I)}function me(I){let w=I.texture,G=n.get(I),et=n.get(w);I.addEventListener("dispose",L),T(I);let j=I.textures,ct=I.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pt)for(let J=0,K=j.length;J<K;J++){let ut=n.get(j[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&lt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ut=r.convert(K.format,K.colorSpace),At=r.convert(K.type),N=_(K.internalFormat,ut,At,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),$=Me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)xt(G.__webglFramebuffer[J][K],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else xt(G.__webglFramebuffer[J],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,K=j.length;J<K;J++){let ut=j[J],At=n.get(ut),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,At.__webglTexture),Qt(N,ut),xt(G.__webglFramebuffer,I,ut,i.COLOR_ATTACHMENT0+J,N,0),A(ut)&&S(N)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Qt(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)xt(G.__webglFramebuffer[K],I,w,i.COLOR_ATTACHMENT0,J,K);else xt(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,J,0);A(w)?S(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&se(I)}function k(I){let w=I.textures;for(let G=0,et=w.length;G<et;G++){let j=w[G];if(A(j)&&j.mipmapsAutoUpdate===!0){let ct=R(I),pt=n.get(j).__webglTexture;e.bindTexture(ct,pt),S(ct),e.unbindTexture()}}}let ke=[];function re(I){if(I.samples>0){if(lt(I)===!1){let w=I.textures,G=I.width,et=I.height,j=i.COLOR_BUFFER_BIT,ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(I),J=w.length>1;if(J)for(let ut=0;ut<w.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<w.length;ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let At=n.get(w[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,j,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+ut),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ke.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<w.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let At=n.get(w[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Me(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Oe(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Vt(I,w){let G=I.colorSpace,et=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==vs&&G!==zi&&(he.getTransfer(G)===xe?(et!==Yn||j!==Rn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",G)),w}function qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=Y,this.getTextureUnits=tt,this.setTextureUnits=ot,this.setTexture2D=dt,this.setTexture2DArray=wt,this.setTexture3D=Ft,this.setTextureCube=vt,this.rebindTextures=le,this.setupRenderTarget=me,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=lt,this.dispose=z}function py(i,t){function e(n,s=zi){let r,a=he.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Yn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===za||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Gl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===ka||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,y=typeof XRWebGLBinding<"u",x=new Mu,g={},M=e.getContextAttributes(),A=null,S=null,R=[],_=[],m=new st,v=null,T=null,b=new yn;b.viewport=new de;let P=new yn;P.viewport=new de;let L=[b,P],C=new Al,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=R[Z];return dt===void 0&&(dt=new fr,R[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=R[Z];return dt===void 0&&(dt=new fr,R[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=R[Z];return dt===void 0&&(dt=new fr,R[Z]=dt),dt.getHandSpace()};function O(Z){let dt=_.indexOf(Z.inputSource);if(dt===-1)return;let wt=R[dt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<R.length;Z++){let dt=_[Z];dt!==null&&(_[Z]=null,R[Z].disconnect(dt))}D=null,z=null,x.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(A),f=null,p=null,u=null,s=null,S=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ft=null,vt=null;M.depth&&(vt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?Ai:vi,Ft=M.stencil?Rs:ai);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ot),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new tn(p.textureWidth,p.textureHeight,{format:Yn,type:Rn,depthTexture:new Oi(p.textureWidth,p.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new tn(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Z){for(let dt=0;dt<Z.removed.length;dt++){let wt=Z.removed[dt],Ft=_.indexOf(wt);Ft>=0&&(_[Ft]=null,R[Ft].disconnect(wt))}for(let dt=0;dt<Z.added.length;dt++){let wt=Z.added[dt],Ft=_.indexOf(wt);if(Ft===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=_.length){_.push(wt),Ft=Ot;break}else if(_[Ot]===null){_[Ot]=wt,Ft=Ot;break}if(Ft===-1)break}let vt=R[Ft];vt&&vt.connect(wt)}}function H(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let dt=Z.near,wt=Z.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),C.near=P.near=b.near=dt,C.far=P.far=b.far=wt,(D!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,z=C.far),C.layers.mask=Z.layers.mask|6,b.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let Ft=Z.parent,vt=C.cameras;H(C,Ft);for(let Ot=0;Ot<vt.length;Ot++)H(vt[Ot],Ft);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,C,Ft)};function Y(Z,dt,wt){wt===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(Z){return g[Z]};let tt=null;function ot(Z,dt){if(h=dt.getViewerPose(c||a),d=dt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ft=!1;wt.length!==C.cameras.length&&(C.cameras.length=0,Ft=!0);for(let Gt=0;Gt<wt.length;Gt++){let Qt=wt[Gt],ue=null;if(f!==null)ue=f.getViewport(Qt);else{let ht=u.getViewSubImage(p,Qt);ue=ht.viewport,Gt===0&&(t.setRenderTargetTextures(S,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(S))}let Q=L[Gt];Q===void 0&&(Q=new yn,Q.layers.enable(Gt),Q.viewport=new de,L[Gt]=Q),Q.matrix.fromArray(Qt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Qt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ue.x,ue.y,ue.width,ue.height),Gt===0&&(C.matrix.copy(Q.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ft===!0&&C.cameras.push(Q)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Gt=u.getDepthInformation(wt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(Gt,s.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<wt.length;Gt++){let Qt=wt[Gt].camera;if(Qt){let ue=g[Qt];ue||(ue=new _a,g[Qt]=ue);let Q=u.getCameraImage(Qt);ue.sourceTexture=Q}}}}for(let wt=0;wt<R.length;wt++){let Ft=_[wt],vt=R[wt];Ft!==null&&vt!==void 0&&vt.update(Ft,dt,c||a)}tt&&tt(Z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),d=null}let zt=new _p;zt.setAnimationLoop(ot),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}},xy=new Pt,Rp=new Yt;Rp.set(-1,0,0,0,1,0,0,0,1);function _y(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,iu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,M,A,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&f(x,g,S)):g.isMeshMatcapMaterial?(r(x,g),d(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,M,A):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===nn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===nn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let M=t.get(g),A=M.envMap,S=M.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Rp),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,M,A){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*M,x.scale.value=A*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,M){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let M=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vy(i,t,e,n){let s={},r={};function a(M,A){let S=A.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,A){let S=s[M.id];S===void 0&&(d(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",x));let R=A.program;n.updateUBOMapping(M,R);let _=t.render.frame;r[M.id]!==_&&(c(M),r[M.id]=_)}function l(M){let A=i.createBuffer(),S=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],S=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,m=S.length;_<m;_++){let v=S[_];if(Array.isArray(v))for(let T=0,b=v.length;T<b;T++)h(v[T],_,T,R);else h(v,_,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,S,R){if(p(M,A,S,R)===!0){let _=M.__offset,m=M.value;if(Array.isArray(m)){let v=0;for(let T=0;T<m.length;T++){let b=m[T],P=y(b,!0);u(b,M.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function u(M,A,S){typeof M=="number"||typeof M=="boolean"?A[S]=M:M.isMatrix3?(A[S]=M.elements[0],A[S+1]=M.elements[1],A[S+2]=M.elements[2],A[S+3]=0,A[S+4]=M.elements[3],A[S+5]=M.elements[4],A[S+6]=M.elements[5],A[S+7]=0,A[S+8]=M.elements[6],A[S+9]=M.elements[7],A[S+10]=M.elements[8],A[S+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-S),S):M.toArray(A,S)}function p(M,A,S,R){let _=M.value,m=A+"_"+S;if(Array.isArray(_)){R[m]===void 0&&(R[m]=[]);let v=R[m],T=!1;for(let b=0;b<_.length;b++)f(_[b],v,b)===!0&&(T=!0);return T}return f(_,R,m)}function f(M,A,S){if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:ArrayBuffer.isView(M)?A[S]=M.slice():A[S]=M.clone(),!0;{let R=A[S];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function d(M){let A=M.uniforms,S=0,R=16;for(let m=0,v=A.length;m<v;m++){let T=Array.isArray(A[m])?A[m]:[A[m]];for(let b=0,P=T.length;b<P;b++){let L=T[b],C=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(A[m])||Array.isArray(L.value),z=S;for(let F=0,X=C.length;F<X;F++){let H=C[F],Y=y(H,D),tt=S%R,ot=tt%Y.boundary,zt=tt+ot;S+=ot,zt!==0&&R-zt<Y.storage&&(S+=R-zt),F===0&&(z=S),S+=Y.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((S-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let _=S%R;return _>0&&(S+=R-_),M.__size=S,M.__cache={},this}function y(M,A){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(M){let A=M.target;A.removeEventListener("dispose",x),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function My(){return Ei===null&&(Ei=new Si(yy,16,16,is,mn),Ei.name="DFG_LUT",Ei.minFilter=Ye,Ei.magFilter=Ye,Ei.wrapS=gi,Ei.wrapT=gi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var vc=class{constructor(t={}){let{canvas:e=Fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let y=f,x=new Set([Ul,Nl,Dl]),g=new Set([Rn,ai,Cr,Rs,Il,Pl]),M=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,_=null,m=[],v=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,L=null,C=null,D=null,z=null;this._outputColorSpace=He;let O=0,F=0,X=null,H=-1,Y=null,tt=new de,ot=new de,zt=null,Z=new Dt(0),dt=0,wt=e.width,Ft=e.height,vt=1,Ot=null,Ae=null,Gt=new de(0,0,wt,Ft),Qt=new de(0,0,wt,Ft),ue=!1,Q=new Ji,ht=new il,at=!1,Tt=!1,xt=new Pt,$t=new U,Lt=new de,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function me(){return X===null?vt:1}let k=n;function ke(E,B){return e.getContext(E,B)}let re,Me,lt,Oe,Vt,qt,I,w,G,et,j,ct,pt,J,K,ut,At,N,$,nt,rt,_t,yt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){let B="webgl2";if(k=ke(B,E),k===null)throw ke(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(E){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht("WebGLRenderer: "+E.message),E}function Wt(){re=new L_(k),re.init(),rt=new py(k,re),Me=new M_(k,re,t,rt),lt=new fy(k,re),Me.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),C=k.createFramebuffer(),D=k.createFramebuffer(),z=k.createFramebuffer(),Oe=new U_(k),Vt=new jv,qt=new dy(k,re,lt,Vt,Me,rt,Oe),I=new P_(b),w=new Ng(k),_t=new v_(k,w),G=new D_(k,w,Oe,_t),et=new O_(k,G,w,_t,Oe),N=new F_(k,Me,qt),K=new S_(Vt),j=new Kv(b,I,re,Me,_t,K),ct=new _y(b,Vt),pt=new ty,J=new ay(re),At=new __(b,I,lt,et,d,l),ut=new uy(b,et,Me),yt=new vy(k,Oe,Me,lt),$=new y_(k,re,Oe),nt=new N_(k,re,Oe),Oe.programs=j.programs,b.capabilities=Me,b.extensions=re,b.properties=Vt,b.renderLists=pt,b.shadowMap=ut,b.state=lt,b.info=Oe}y!==Rn&&(T=new z_(y,e.width,e.height,o,s,r));let it=new Su(b,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(E){E===void 0||E===vt||(vt=E,this.setSize(wt,Ft,!1))},this.getSize=function(E){return E.set(wt,Ft)},this.setSize=function(E,B,q=!0){if(it.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Ft=B,e.width=Math.floor(E*vt),e.height=Math.floor(B*vt),q===!0&&(e.style.width=E+"px",e.style.height=B+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(wt*vt,Ft*vt).floor()},this.setDrawingBufferSize=function(E,B,q){wt=E,Ft=B,vt=q,e.width=Math.floor(E*q),e.height=Math.floor(B*q),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(y===Rn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Gt)},this.setViewport=function(E,B,q,V){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,B,q,V),lt.viewport(tt.copy(Gt).multiplyScalar(me()).round())},this.getScissor=function(E){return E.copy(Qt)},this.setScissor=function(E,B,q,V){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,B,q,V),lt.scissor(ot.copy(Qt).multiplyScalar(me()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){lt.setScissorTest(ue=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,q=!0){let V=0;if(E){let W=!1;if(X!==null){let mt=X.texture.format;W=x.has(mt)}if(W){let mt=X.texture.type,Et=g.has(mt),gt=At.getClearColor(),bt=At.getClearAlpha(),Nt=gt.r,Xt=gt.g,ce=gt.b;Et?(M[0]=Nt,M[1]=Xt,M[2]=ce,M[3]=bt,k.clearBufferuiv(k.COLOR,0,M)):(A[0]=Nt,A[1]=Xt,A[2]=ce,A[3]=bt,k.clearBufferiv(k.COLOR,0,A))}else V|=k.COLOR_BUFFER_BIT}B&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),T!==null&&T.dispose(),At.dispose(),pt.dispose(),J.dispose(),qt.dispose(),Vt.dispose(),I.dispose(),et.dispose(),G.dispose(),_t.dispose(),yt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",nf),it.removeEventListener("sessionend",sf),us.stop()};function Jt(E){E.preventDefault(),ca("WebGLRenderer: Context Lost."),P=!0}function It(){ca("WebGLRenderer: Context Restored."),P=!1;let E=Oe.autoReset,B=ut.enabled,q=ut.autoUpdate,V=ut.needsUpdate,W=ut.type;Wt(),Oe.autoReset=E,ut.enabled=B,ut.autoUpdate=q,ut.needsUpdate=V,ut.type=W}function Mt(E){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){let B=E.target;B.removeEventListener("dispose",Kt),Ge(B)}function Ge(E){Kn(E),Vt.remove(E)}function Kn(E){let B=Vt.get(E).programs;B!==void 0&&(B.forEach(function(q){j.releaseProgram(q)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,V,W,mt){B===null&&(B=se);let Et=W.isMesh&&W.matrixWorld.determinantAffine()<0,gt=pm(E,B,q,V,W);lt.setMaterial(V,Et);let bt=q.index,Nt=1;if(V.wireframe===!0){if(bt=G.getWireframeAttribute(q),bt===void 0)return;Nt=2}let Xt=q.drawRange,ce=q.attributes.position,Ct=Xt.start*Nt,ae=(Xt.start+Xt.count)*Nt;mt!==null&&(Ct=Math.max(Ct,mt.start*Nt),ae=Math.min(ae,(mt.start+mt.count)*Nt)),bt!==null?(Ct=Math.max(Ct,0),ae=Math.min(ae,bt.count)):ce!=null&&(Ct=Math.max(Ct,0),ae=Math.min(ae,ce.count));let Be=ae-Ct;if(Be<0||Be===1/0)return;_t.setup(W,V,gt,q,bt);let Te,Se=$;if(bt!==null&&(Te=w.get(bt),Se=nt,Se.setIndex(Te)),W.isMesh)V.wireframe===!0?(lt.setLineWidth(V.wireframeLinewidth*me()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(W.isLine){let hn=V.linewidth;hn===void 0&&(hn=1),lt.setLineWidth(hn*me()),W.isLineSegments?Se.setMode(k.LINES):W.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else W.isPoints?Se.setMode(k.POINTS):W.isSprite&&Se.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Se.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let hn=W._multiDrawStarts,Rt=W._multiDrawCounts,_n=W._multiDrawCount,ge=bt?w.get(bt).bytesPerElement:1,fs=Vt.get(V).currentProgram.getUniforms();for(let un=0;un<_n;un++)fs.setValue(k,"_gl_DrawID",un),Se.render(hn[un]/ge,Rt[un])}else if(W.isInstancedMesh)Se.renderInstances(Ct,Be,W.count);else if(q.isInstancedBufferGeometry){let hn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,hn);Se.renderInstances(Ct,Be,Rt)}else Se.render(Ct,Be)};function ef(E,B,q,V){L!==null&&E.isNodeMaterial&&L.setObject(V,E),at===!0&&K.setState(E,q,!1),E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,Xr(E,B,V),E.side=es,E.needsUpdate=!0,Xr(E,B,V),E.side=sn):Xr(E,B,V)}this.compile=function(E,B,q=null){q===null&&(q=E),L!==null&&L.renderStart(E,B,q),_=J.get(q),_.init(B),v.push(_),q.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),E!==q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights(),L!==null&&L.updateLights(_.state.lightsArray),Tt=this.localClippingEnabled,at=K.init(this.clippingPlanes,Tt),at===!0&&K.setGlobalState(this.clippingPlanes,B),L!==null&&ut.render(_.state.shadowsArray,q,B);let V=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let gt=mt[Et];ef(gt,q,B,W),V.add(gt)}else ef(mt,q,B,W),V.add(mt)}),_=v.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(E,B,q=null){let V=this.compile(E,B,q);return new Promise(W=>{function mt(){if(V.forEach(function(Et){let bt=Vt.get(Et).currentProgram;(bt===void 0||bt.isReady())&&V.delete(Et)}),V.size===0){W(E);return}setTimeout(mt,10)}re.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let kc=null;function fm(E){kc&&kc(E)}function nf(){us.stop()}function sf(){us.start()}let us=new _p;us.setAnimationLoop(fm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(E){kc=E,it.setAnimationLoop(E),E===null?us.stop():us.start()},it.addEventListener("sessionstart",nf),it.addEventListener("sessionend",sf),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(E,B);let q=it.enabled===!0&&it.isPresenting===!0,V=T!==null&&(X===null||q)&&T.begin(b,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,B,X),_=J.get(E,v.length),_.init(B),_.state.textureUnits=qt.getTextureUnits(),v.push(_),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ht.setFromArrayCamera(B):Q.setFromProjectionMatrix(xt,Hn,B.reversedDepth),Tt=this.localClippingEnabled,at=K.init(this.clippingPlanes,Tt),R=pt.get(E,m.length),R.init(),m.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=b.xr.getDepthSensingMesh();Et!==null&&Gc(Et,B,-1/0,b.sortObjects)}Gc(E,B,0,b.sortObjects),R.finish(),L!==null&&L.updateLights(_.state.lightsArray),b.sortObjects===!0&&R.sort(Ot,Ae),le=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,le&&At.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let W=_.state.shadowsArray;if(ut.render(W,E,B),at===!0&&K.endShadows(),(V&&T.hasRenderPass())===!1){let Et=R.opaque,gt=R.transmissive;if(_.setupLights(),B.isArrayCamera){let bt=B.cameras;if(gt.length>0)for(let Nt=0,Xt=bt.length;Nt<Xt;Nt++){let ce=bt[Nt];af(Et,gt,E,ce)}le&&At.render(E);for(let Nt=0,Xt=bt.length;Nt<Xt;Nt++){let ce=bt[Nt];rf(R,E,ce,ce.viewport)}}else gt.length>0&&af(Et,gt,E,B),le&&At.render(E),rf(R,E,B)}X!==null&&F===0&&(qt.updateMultisampleRenderTarget(X),qt.updateRenderTargetMipmap(X)),V&&T.end(b),E.isScene===!0&&E.onAfterRender(b,E,B),_t.resetDefaultState(),H=-1,Y=null,v.pop(),v.length>0?(_=v[v.length-1],qt.setTextureUnits(_.state.textureUnits),at===!0&&K.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,L!==null&&L.renderEnd()};function Gc(E,B,q,V){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let Et=B.isArrayCamera?ht:Q;if(!E.frustumCulled||E.intersectsFrustum(Et)){V&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);let gt=et.update(E),bt=E.material;bt.visible&&R.push(E,gt,bt,q,Lt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=B.isArrayCamera?ht:Q;if(!E.frustumCulled||E.intersectsFrustum(Et)){let gt=et.update(E),bt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Lt.copy(gt.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(bt)){let Nt=gt.groups;for(let Xt=0,ce=Nt.length;Xt<ce;Xt++){let Ct=Nt[Xt],ae=bt[Ct.materialIndex];ae&&ae.visible&&R.push(E,gt,ae,q,Lt.z,Ct,B)}}else bt.visible&&R.push(E,gt,bt,q,Lt.z,null,B)}}}let mt=E.children;for(let Et=0,gt=mt.length;Et<gt;Et++)Gc(mt[Et],B,q,V)}function rf(E,B,q,V){let{opaque:W,transmissive:mt,transparent:Et}=E;_.setupLightsView(q),at===!0&&K.setGlobalState(b.clippingPlanes,q),V&&lt.viewport(tt.copy(V)),W.length>0&&ro(W,B,q),mt.length>0&&ro(mt,B,q),Et.length>0&&ro(Et,B,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function af(E,B,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Ct=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new tn(1,1,{generateMipmaps:!0,type:Ct?mn:Rn,minFilter:qn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let mt=_.state.transmissionRenderTarget[V.id],Et=V.viewport||tt;mt.setSize(Et.z*b.transmissionResolutionScale,Et.w*b.transmissionResolutionScale);let gt=b.getRenderTarget(),bt=b.getActiveCubeFace(),Nt=b.getActiveMipmapLevel();b.setRenderTarget(mt),b.getClearColor(Z),dt=b.getClearAlpha(),dt<1&&b.setClearColor(16777215,.5),b.clear(),le&&At.render(q);let Xt=b.toneMapping;b.toneMapping=Xn;let ce=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),at===!0&&K.setGlobalState(b.clippingPlanes,V),ro(E,q,V),qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ae=0,Be=B.length;ae<Be;ae++){let Te=B[ae],{object:Se,geometry:hn,material:Rt,group:_n}=Te;if(Rt.side===sn&&Se.layers.test(V.layers)){let ge=Rt.side;Rt.side=nn,Rt.needsUpdate=!0,of(Se,q,V,hn,Rt,_n),Rt.side=ge,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt))}b.setRenderTarget(gt,bt,Nt),b.setClearColor(Z,dt),ce!==void 0&&(V.viewport=ce),b.toneMapping=Xt}function ro(E,B,q){let V=B.isScene===!0?B.overrideMaterial:null;for(let W=0,mt=E.length;W<mt;W++){let Et=E[W],{object:gt,geometry:bt,group:Nt}=Et,Xt=Et.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),gt.layers.test(q.layers)&&of(gt,B,q,bt,Xt,Nt)}}function of(E,B,q,V,W,mt){L!==null&&W.isNodeMaterial&&L.setObject(E,W),E.onBeforeRender(b,B,q,V,W,mt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(b,B,q,V,E,mt),W.transparent===!0&&W.side===sn&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,b.renderBufferDirect(q,B,V,W,E,mt),W.side=es,W.needsUpdate=!0,b.renderBufferDirect(q,B,V,W,E,mt),W.side=sn):b.renderBufferDirect(q,B,V,W,E,mt),E.onAfterRender(b,B,q,V,W,mt)}function lf(E){let B=0;for(let q of E)q.texture!==null&&B++;return B}function Xr(E,B,q){B.isScene!==!0&&(B=se);let V=Vt.get(E),W=_.state.lights,mt=_.state.shadowsArray,Et=W.state.version,gt=j.getParameters(E,W.state,mt,B,q,_.state.lightProbeGridArray),bt=j.getProgramCacheKey(gt),Nt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=I.get(E.envMap||V.environment,Xt),V.envMapRotation=V.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Kt),Nt=new Map,V.programs=Nt,V.programVariants=new Map);let ce=Nt.get(bt);if(ce!==void 0){if(V.currentProgram===ce&&V.lightsStateVersion===Et)return hf(E,gt),ce}else gt.uniforms=j.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,q,gt),E.onBeforeCompile(gt,b),ce=j.acquireProgram(gt,bt),Nt.set(bt,ce),V.uniforms=gt.uniforms;let Ct=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=K.uniform),hf(E,gt),V.needsLights=gm(E),V.lightsStateVersion=Et,V.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=lf(_.state.lightProbeGridArray),V.currentProgram=ce,V.uniformsList=null,ce}function dm(E,B,q,V,W){let mt=Vt.get(E),Et=mt.currentProgram.id+","+V+","+W,gt=mt.programVariants.get(Et);return gt===void 0?(gt=Xr(E,B,q),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=W),gt}function cf(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function hf(E,B){let q=Vt.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function pm(E,B,q,V,W){B.isScene!==!0&&(B=se),qt.resetTextureUnits();let mt=B.fog,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,gt=X===null?b.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:he.workingColorSpace,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Nt=I.get(V.envMap||Et,bt),Xt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ce=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!q.morphAttributes.position,ae=!!q.morphAttributes.normal,Be=!!q.morphAttributes.color,Te=Xn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Te=b.toneMapping);let Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,hn=Se!==void 0?Se.length:0,Rt=Vt.get(V),_n=_.state.lights;if(at===!0&&(Tt===!0||E!==Y)){let Ee=E===Y&&V.id===H;K.setState(V,E,Ee)}let ge=!1,fs=!1;V.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==_n.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==Nt||V.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Xt||Rt.vertexTangents!==ce||Rt.morphTargets!==Ct||Rt.morphNormals!==ae||Rt.morphColors!==Be||Rt.morphTargetsCount!==hn||Rt.numLightProbeGrids!==lf(_.state.lightProbeGridArray)?ge=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==Te)&&(fs=!0):(ge=!0,Rt.__version=V.version);let un=Rt.currentProgram;(ge===!0||fs===!0)&&(un=fs===!0?dm(V,B,W,gt,Te):Xr(V,B,W),L&&V.isNodeMaterial&&L.onUpdateProgram(V,un,Rt));let ao=!1,Wi=!1,ds=!1,fe=un.getUniforms(),Qe=Rt.uniforms;if(lt.useProgram(un.program)&&(ao=!0,Wi=!0,ds=!0),V.id!==H&&(H=V.id,Wi=!0),ao||Y!==E){lt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),fe.setValue(k,"projectionMatrix",E.projectionMatrix),fe.setValue(k,"viewMatrix",E.matrixWorldInverse);let Xe=fe.map.cameraPosition;Xe!==void 0&&Xe.setValue(k,$t.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&fe.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,Wi=!0,ds=!0)}if(Rt.needsLights&&(_n.state.sunShadowMap.length>0&&fe.setValue(k,"sunShadowMap",_n.state.sunShadowMap,qt),_n.state.directionalShadowMap.length>0&&fe.setValue(k,"directionalShadowMap",_n.state.directionalShadowMap,qt),_n.state.spotShadowMap.length>0&&fe.setValue(k,"spotShadowMap",_n.state.spotShadowMap,qt),_n.state.pointShadowMap.length>0&&fe.setValue(k,"pointShadowMap",_n.state.pointShadowMap,qt)),W.isSkinnedMesh){fe.setOptional(k,W,"bindMatrix"),fe.setOptional(k,W,"bindMatrixInverse");let Ee=W.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),fe.setValue(k,"boneTexture",Ee.boneTexture,qt))}W.isBatchedMesh&&(fe.setOptional(k,W,"batchingTexture"),fe.setValue(k,"batchingTexture",W._matricesTexture,qt),fe.setOptional(k,W,"batchingIdTexture"),fe.setValue(k,"batchingIdTexture",W._indirectTexture,qt),fe.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&fe.setValue(k,"batchingColorTexture",W._colorsTexture,qt));let jn=q.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&N.update(W,q,un),(Wi||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,fe.setValue(k,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Qe.envMapIntensity.value=B.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=My()),Wi){if(fe.setValue(k,"toneMappingExposure",b.toneMappingExposure),Rt.needsLights&&mm(Qe,ds),mt&&V.fog===!0&&ct.refreshFogUniforms(Qe,mt),ct.refreshMaterialUniforms(Qe,V,vt,Ft,_.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ee=S,Xe=0;for(let di of _.state.lightProbeGridArray)di.texture!==null&&(Ee.textures[Xe]=di.texture,Ee.min[Xe]=di.boundingBox.min,Ee.max[Xe]=di.boundingBox.max,Ee.resolution[Xe]=di.resolution,Ee.intensity[Xe]=di.intensity,Xe++);for(let di in Ee)Ee[di].length=Xe;Qe.probesSH.value=Ee.textures,Qe.probesMin.value=Ee.min,Qe.probesMax.value=Ee.max,Qe.probesResolution.value=Ee.resolution,Qe.probesIntensity.value=Ee.intensity}Ir.upload(k,cf(Rt),Qe,qt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ir.upload(k,cf(Rt),Qe,qt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(k,"center",W.center),fe.setValue(k,"modelViewMatrix",W.modelViewMatrix),fe.setValue(k,"normalMatrix",W.normalMatrix),fe.setValue(k,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ee=V.uniformsGroups;for(let Xe=0,di=Ee.length;Xe<di;Xe++){let ff=Ee[Xe];yt.update(ff,un),yt.bind(ff,un)}}return un}function mm(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function gm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,B,q){let V=Vt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Vt.get(E.texture).__webglTexture=B,Vt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let q=Vt.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,q=0){X=E,O=B,F=q;let V=null,W=!1,mt=!1;if(E){let gt=Vt.get(E);if(gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(k.FRAMEBUFFER,gt.__webglFramebuffer),tt.copy(E.viewport),ot.copy(E.scissor),zt=E.scissorTest,lt.viewport(tt),lt.scissor(ot),lt.setScissorTest(zt),H=-1;return}else if(gt.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(gt.__hasExternalTextures)qt.rebindTextures(E,Vt.get(E.texture).__webglTexture,Vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(gt.__boundDepthTexture!==Xt){if(Xt!==null&&Vt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let bt=E.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Nt=Vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[B])?V=Nt[B][q]:V=Nt[B],W=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?V=Vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?V=Nt[q]:V=Nt,tt.copy(E.viewport),ot.copy(E.scissor),zt=E.scissorTest}else tt.copy(Gt).multiplyScalar(vt).round(),ot.copy(Qt).multiplyScalar(vt).round(),zt=ue;if(q!==0&&(V=C),lt.bindFramebuffer(k.FRAMEBUFFER,V)&&lt.drawBuffers(E,V),lt.viewport(tt),lt.scissor(ot),lt.setScissorTest(zt),W){let gt=Vt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,gt.__webglTexture,q)}else if(mt){let gt=B;for(let bt=0;bt<E.textures.length;bt++){let Nt=Vt.get(E.textures[bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+bt,Nt.__webglTexture,q,gt)}}else if(E!==null&&q!==0){let gt=Vt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,q)}H=-1};function uf(E){let B=Vt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Me.textureFormatReadable(E.format),B.__typeReadable=Me.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,q,V,W,mt,Et,gt=0){if(!(E&&E.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt){let Nt=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,bt);try{let Xt=E.textures[gt],ce=Xt.format,Ct=Xt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+gt);let ae=uf(Xt);if(ae.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-V&&q>=0&&q<=E.height-W&&k.readPixels(B,q,V,W,rt.convert(ce),rt.convert(Ct),mt)}finally{lt.bindFramebuffer(k.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,V,W,mt,Et,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt)if(B>=0&&B<=E.width-V&&q>=0&&q<=E.height-W){let Nt=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,bt);let Xt=E.textures[gt],ce=Xt.format,Ct=Xt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+gt);let ae=uf(Xt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Be),k.bufferData(k.PIXEL_PACK_BUFFER,mt.byteLength,k.STREAM_READ),k.readPixels(B,q,V,W,rt.convert(ce),rt.convert(Ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(k.READ_FRAMEBUFFER,Nt);let Te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bd(k,Te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Be),k.deleteSync(Te),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,q=0){let V=Math.pow(2,-q),W=Math.floor(E.image.width*V),mt=Math.floor(E.image.height*V),Et=B!==null?B.x:0,gt=B!==null?B.y:0;qt.setTexture2D(E,0),lt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Et,gt,W,mt),lt.unbindTexture()},this.copyTextureToTexture=function(E,B,q=null,V=null,W=0,mt=0){let Et,gt,bt,Nt,Xt,ce,Ct,ae,Be,Te=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(q!==null)Et=q.max.x-q.min.x,gt=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,Xt=q.min.y,ce=q.isBox3?q.min.z:0;else{let fe=Math.pow(2,-W);Et=Math.floor(E.width*fe),gt=Math.floor(E.height*fe),E.isDataArrayTexture?bt=Te.depth:E.isData3DTexture?bt=Math.floor(Te.depth*fe):bt=1,Nt=0,Xt=0,ce=0}V!==null?(Ct=V.x,ae=V.y,Be=V.z):(Ct=0,ae=0,Be=0);let Se=rt.convert(B.format),hn=rt.convert(B.type),Rt;B.isData3DTexture?(qt.setTexture3D(B,0),Rt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qt.setTexture2DArray(B,0),Rt=k.TEXTURE_2D_ARRAY):(qt.setTexture2D(B,0),Rt=k.TEXTURE_2D),lt.activeTexture(k.TEXTURE0),lt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),lt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),lt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let _n=lt.getParameter(k.UNPACK_ROW_LENGTH),ge=lt.getParameter(k.UNPACK_IMAGE_HEIGHT),fs=lt.getParameter(k.UNPACK_SKIP_PIXELS),un=lt.getParameter(k.UNPACK_SKIP_ROWS),ao=lt.getParameter(k.UNPACK_SKIP_IMAGES);lt.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,Nt),lt.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,ce);let Wi=E.isDataArrayTexture||E.isData3DTexture,ds=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let fe=Vt.get(E),Qe=Vt.get(B),jn=Vt.get(fe.__renderTarget),Ee=Vt.get(Qe.__renderTarget);lt.bindFramebuffer(k.READ_FRAMEBUFFER,jn.__webglFramebuffer),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Xe=0;Xe<bt;Xe++)Wi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(E).__webglTexture,W,ce+Xe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,mt,Be+Xe)),k.blitFramebuffer(Nt,Xt,Nt+Et,Xt+gt,Ct,ae,Ct+Et,ae+gt,k.DEPTH_BUFFER_BIT,k.NEAREST);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Vt.has(E)){let fe=Vt.get(E),Qe=Vt.get(B);lt.bindFramebuffer(k.READ_FRAMEBUFFER,D),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let jn=0;jn<bt;jn++)Wi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.__webglTexture,W,ce+jn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fe.__webglTexture,W),ds?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qe.__webglTexture,mt,Be+jn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qe.__webglTexture,mt),W!==0?k.blitFramebuffer(Nt,Xt,Nt+Et,Xt+gt,Ct,ae,Ct+Et,ae+gt,k.COLOR_BUFFER_BIT,k.NEAREST):ds?k.copyTexSubImage3D(Rt,mt,Ct,ae,Be+jn,Nt,Xt,Et,gt):k.copyTexSubImage2D(Rt,mt,Ct,ae,Nt,Xt,Et,gt);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ds?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Rt,mt,Ct,ae,Be,Et,gt,bt,Se,hn,Te.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Rt,mt,Ct,ae,Be,Te.width,Te.height,bt,Se,Te.data):k.texSubImage3D(Rt,mt,Ct,ae,Be,Et,gt,bt,Se,hn,Te):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,mt,Ct,ae,Et,gt,Se,hn,Te.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,mt,Ct,ae,Te.width,Te.height,Se,Te.data):k.texSubImage2D(k.TEXTURE_2D,mt,Ct,ae,Et,gt,Se,hn,Te);lt.pixelStorei(k.UNPACK_ROW_LENGTH,_n),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ge),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,fs),lt.pixelStorei(k.UNPACK_SKIP_ROWS,un),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,ao),mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Rt),lt.unbindTexture()},this.initRenderTarget=function(E){Vt.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){O=0,F=0,X=null,lt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var _e=(i,t,e)=>i<t?t:i>e?e:i,rn=(i,t,e)=>(e=_e((e-i)/(t-i),0,1),e*e*(3-2*e)),ln=(i,t,e)=>i+(t-i)*e;function Xa(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Sc=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function bc(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return ln(ln(Sc(e,n),Sc(e+1,n),a),ln(Sc(e,n+1),Sc(e+1,n+1),a),o)}var Ur=[[0,-46],[0,0],[0,62],[-13,130],[-38,200],[-46,275],[-20,348],[6,410],[14,480],[-6,560],[-46,645],[-58,735],[-22,825],[28,905],[44,985],[24,1065],[2,1140],[0,1240],[0,1300]],Sy=[[0,.02],[14,.05],[32,.15],[90,.17],[170,.13],[250,.18],[330,.15],[372,.1],[392,.02],[412,.03],[428,.17],[480,.25],[560,.19],[620,.24],[700,.16],[770,.17],[850,.24],[930,.2],[1010,.17],[1070,.08],[1115,.015],[1300,0]],by=[[0,10],[22,8.5],[44,4.6],[180,4.4],[300,5.2],[370,7.5],[415,9],[470,15],[600,17],[760,14],[900,18],[1080,17],[1300,18]],Cp=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<i[e][0])return ln(i[e-1][1],i[e][1],rn(i[e-1][0],i[e][0],t));return i[i.length-1][1]},We=i=>Cp(by,i),Je=[];{let i=(n,s,r,a,o)=>.5*(2*s+(r-n)*o+(2*n-5*s+4*r-a)*o*o+(3*s-n-3*r+a)*o*o*o),t=[];for(let n=0;n<Ur.length-1;n++)for(let s=0;s<60;s++){let r=[Ur[Math.max(0,n-1)],Ur[n],Ur[n+1],Ur[Math.min(Ur.length-1,n+2)]];t.push([i(r[0][0],r[1][0],r[2][0],r[3][0],s/60),i(r[0][1],r[1][1],r[2][1],r[3][1],s/60)])}let e=0;Je.push({x:t[0][0],z:t[0][1]});for(let n=1;n<t.length;n++){let s=t[n-1],r=t[n],a=Math.hypot(r[0]-s[0],r[1]-s[1]),o=1-e;for(;o<=a;)Je.push({x:ln(s[0],r[0],o/a),z:ln(s[1],r[1],o/a)}),o+=1;e=a-(o-1)}}var Gi=46,Cn=Je.length;{let i=0;for(let n=0;n<Cn;n++){let s=Je[Math.max(0,n-3)],r=Je[Math.min(Cn-1,n+3)],a=Math.hypot(r.x-s.x,r.z-s.z);Je[n].tx=(r.x-s.x)/a,Je[n].tz=(r.z-s.z)/a,i-=Cp(Sy,n-Gi)*.86,Je[n].h=i}let t=Je[Gi].h,e=Je[Cn-1].h;for(let n of Je)n.h-=e;for(let n=0;n<Cn;n++){let s=Je[Math.max(0,n-8)],r=Je[Math.min(Cn-1,n+8)];Je[n].k=Math.atan2(r.tx*s.tz-r.tz*s.tx,s.tx*r.tx+s.tz*r.tz)/-16}}var jS=Cn-Gi,In=1092,bn=402;function oi(i){let t=_e(i+Gi,0,Cn-1.001),e=t|0,n=t-e,s=Je[e],r=Je[e+1];return{x:ln(s.x,r.x,n),z:ln(s.z,r.z,n),h:ln(s.h,r.h,n),tx:ln(s.tx,r.tx,n),tz:ln(s.tz,r.tz,n),k:ln(s.k,r.k,n)}}function Tn(i,t){let e=oi(i);return{x:e.x-e.tz*t,z:e.z+e.tx*t,m:e}}function Zn(i,t,e){let n=0,s=1e9,r=c=>{let h=Je[c],u=(h.x-i)**2+(h.z-t)**2;u<s&&(s=u,n=c)};if(e!=null){let c=Math.round(e+Gi);for(let h=Math.max(0,c-12);h<=Math.min(Cn-1,c+12);h++)r(h)}else{for(let c=0;c<Cn;c+=8)r(c);for(let c=Math.max(0,n-8),h=Math.min(Cn-1,n+8);c<=h;c++)r(c)}let a=Je[n],o=i-a.x,l=t-a.z;return{s:n-Gi+_e(o*a.tx+l*a.tz,-1,1),d:-o*a.tz+l*a.tx}}var bu=[{s:236,d:0,b:2.6,l:9,h:.8},{s:392,d:0,b:12,l:13,h:1.75,vag:1},{s:508,d:-5,b:3,l:9,h:1.25},{s:566,d:6,b:3,l:9,h:1.3},{s:706,d:0,b:3.4,l:10,h:1.5},{s:858,d:-7,b:3,l:9,h:1.4},{s:884,d:6,b:3,l:9,h:1.4},{s:986,d:0,b:4.2,l:12,h:1.9}];function Ty(i,t){let e=0;for(let n of bu){let s=i-n.s+n.l;if(s<0||s>n.l+1)continue;let r=s<n.l?(s/n.l)**1.9:1-(s-n.l),a=rn(n.b+.9,n.b-.3,Math.abs(t-n.d));e=Math.max(e,n.h*r*a)}return e}var Ip=[];for(let i=0;i<Cn;i+=6)Ip.push(Je[i]);function wy(i,t){let e=0,n=0;for(let a of Ip){let o=(a.x-i)**2+(a.z-t)**2+60,l=1/(o*o*Math.sqrt(o));e+=l*a.h,n+=l}let s=e/n,r=Math.max(0,t-1330);return s+=150*rn(120,1050,r)*(.75+.5*bc(i*.0022+7,3)),s}function an(i,t,e,n){let s=oi(e),r=Math.abs(n),a=We(e),o=rn(a+3,a+30,r),l=s.h,c=rn(9,5.5,Math.abs(e-bn));o>0&&(l=ln(l,wy(i,t),o));let h=rn(a+6,a,r);l+=_e(-s.k*n*26,-1.6,1.6)*h*(1-c),l+=(bc(i*.045,t*.045)-.5)*3.4*rn(a+2,a+26,r)*(1-c),l+=(bc(i*.33+9,t*.33)-.5)*(.1+.32*rn(a-1,a+5,r))*(1-c);let u=e<385?.75:e<425?.35:.3*rn(440,470,e);return l+=u*Math.exp(-(((r-a-.5)/.8)**2))*(1-c)*(.75+.5*bc(e*.25,n>0?3:8)),l+=c*.12+.75*Math.exp(-(((e-bn-6.6)/1.1)**2))*rn(10,14,r)+.9*Math.exp(-(((e-bn+6.6)/1.1)**2))*rn(13,16,r),e>610&&e<690&&r<a&&(l+=.2*Math.sin((e-610)*.62)*Math.cos(n*.75)*rn(610,622,e)*rn(690,678,e)),l+Ty(e,n)}function Wa(i,t,e){let n=Zn(i,t,e);return an(i,t,n.s,n.d)}function Pp(){let i=Xa(1224),t=[],e=[],n=[],s=[],r=[],a=[],o=(f,d)=>{let y=Tn(f,d);return{x:y.x,z:y.z,y:an(y.x,y.z,f,d),s:f,d,v:Math.atan2(y.m.tx,y.m.tz)}},l=(f,d,y,x,g={})=>{let M=o(d,y);n.push({typ:f,...M,v:M.v+x,...g})};l("gul",30,-25,.25,{l:"gulahuset"}),l("villa",6,26,-.2,{f:"#8f2f22"}),l("villa",74,30,.1,{f:"#b9ad8d"}),l("villa",104,-34,.1,{f:"#d9b95c"}),l("villa",168,31,.2,{f:"#8f2f22"}),l("villa",214,-33,-.2,{f:"#9fb0ba"}),l("villa",286,33,0,{f:"#e2d3a4"}),l("villa",338,-34,.1,{f:"#8f2f22"}),l("villa",372,40,.1,{f:"#c9b48a"}),l("rodavillan",452,-29,.2,{l:"rodavillan"}),l("morkt",520,48,.1,{f:"#34383a"}),l("villa",640,52,-.1,{f:"#a9b9a0"}),l("terrass",640,-50,.06,{l:"terrasshuset"}),l("villa",800,50,.2,{f:"#8f2f22"}),l("terrass",800,-66,.05),l("villa",930,-52,0,{f:"#d9b95c"});for(let f of[-150,-84,-20,46,112,178])c(f,1200+Math.abs(f)*.04);function c(f,d){n.push({typ:"tegel",x:f,z:d,y:Wa(f,d)-.2,v:0})}for(let[f,d,y]of[[-110,1262,"#8f2f22"],[-40,1270,"#d9b95c"],[30,1274,"#c8c4bc"],[96,1266,"#9fb0ba"],[160,1330,"#8f2f22"],[-190,1290,"#e2d3a4"]])n.push({typ:"villa",x:f,z:d,y:Wa(f,d),v:i()*.6,f:y});let h=(f,d,y)=>n.every(x=>Math.hypot(x.x-f,x.z-d)>y+(x.typ==="terrass"?22:x.typ==="tegel"?24:9)),u=(f,d,y,x)=>{let g=o(d,y);if(!h(g.x,g.z,2)||Math.abs(d-bn)<8||!x&&y<-We(d)-1&&(d>408&&d<470||d>540&&d<700)&&i()<.85)return;let M={typ:f,...g,sk:x||.8+i()*.5,rot:i()*6.28,id:t.length};t.push(M),Math.abs(y)<We(d)+14&&e.push({typ:"trad",x:g.x,z:g.z,r:f==="gran"?.75:.42,s:d,d:y})};for(let[f,d,y]of[[34,-8.4,1.25],[41,-10.5,1.1],[47,-7.6,1.3],[52,-9.4,1.15],[59,-7.2,1.2],[66,-9.8,1.05]])u("bjork",f,d,y);for(let[f,d,y]of[[33,15,1.3],[40,19,1.4],[47,14.5,1.2],[28,20,1.3]])u("tall",f,d,y);for(let f=72;f<372;f+=3.4)for(let d of[-1,1]){let y=We(f);i()<.82&&u(f<250?i()<.6?"bjork":i()<.5?"gran":"tall":i()<.55?"gran":i()<.5?"bjork":"tall",f+i()*2,d*(y+2.6+i()*i()*14)),i()<.5&&u(i()<.7?"gran":"tall",f+i()*3,d*(y+16+i()*34))}for(let f=418;f<1090;f+=5)for(let d of[-1,1]){let y=We(f);i()<.5&&u(i()<.45?"gran":i()<.6?"bjork":"tall",f+i()*4,d*(y+4+i()*16)),i()<.75&&u(i()<.65?"gran":"tall",f+i()*4,d*(y+20+i()*50))}for(let[f,d,y]of[[474,3,"bjork"],[540,-9,"gran"],[592,-2,"bjork"],[738,-6,"bjork"],[752,7,"gran"],[828,1,"tall"],[930,-3,"bjork"],[944,9,"gran"]])u(y,f,d,1);for(let f=0;f<5200;f++){let d=(i()-.5)*2300-60,y=1350+Math.pow(i(),.8)*1050;y<1390&&i()<.8||t.push({typ:i()<.72?"gran":"tall",x:d,z:y,y:Wa(d,y,1200),sk:1+i()*.7,rot:0,fjarr:1,id:t.length})}for(let f=0;f<1500;f++){let d=-40+i()*1200,y=i()<.5?-1:1,x=y*(72+i()*210),g=Tn(d,x),M=Zn(g.x,g.z);Math.abs(M.d)<66||!h(g.x,g.z,4)||t.push({typ:i()<.6?"gran":i()<.6?"tall":"bjork",x:g.x,z:g.z,y:an(g.x,g.z,M.s,M.d),sk:.9+i()*.6,rot:i()*6,fjarr:1,id:t.length})}let p=(f,d,y)=>{let x=o(d,y);s.push({typ:f,...x,sida:Math.sign(y)}),e.push({typ:"stolpe",x:x.x,z:x.z,r:.16,s:d,d:y})};p("arm",45,-5.9);for(let f of[104,164,222,280,338])p("arm",f,(f%3?1:-1)*(We(f)+1.1));for(let f of[470,560,650,740,830,920,1010])p("bage",f,We(f)+2.2);for(let f of[-26,-12,12,26])p("bage",1128,f);for(let[f,d]of[[128,1.8],[206,-2.2],[312,2.6],[452,-6],[532,8],[604,10],[668,-10],[722,8],[800,-8],[842,9],[914,11],[960,-10],[1030,8],[1044,-9]]){let y=o(f,d);r.push({...y,r:.55})}for(let[f,d]of[[486,10],[584,-11],[630,9],[690,-9],[776,10],[812,-10],[872,13],[948,-13],[1e3,12]])a.push({s:f,d,d0:d,gar:1,fas:i()*6});for(let[f,d]of[[1098,-9],[1100,-7.4],[1097,8.4],[1101,10],[1099,12],[18,-6.4],[1064,-13]])a.push({s:f,d,d0:d,gar:0,fas:i()*6});return{trad:t,hinder:e,hus:n,lyktor:s,snogubbar:r,barn:a,satt:o}}var Is={pulka:{namn:"Pulkan",mu:.034,cd:.0031,grepp:2.5,svang:1.55,sladd:.85,puder:.05,text:"L\xE4tt och sladdig. Flyter b\xE4st i l\xF6ssn\xF6."},kalke:{namn:"Tr\xE4k\xE4lken",mu:.022,cd:.0027,grepp:4.2,svang:1.15,sladd:1.5,puder:.13,text:"Snabbast p\xE5 h\xE5rt underlag, men tr\xF6g i kurvorna."},ratt:{namn:"Rattk\xE4lken",mu:.03,cd:.003,grepp:4.8,svang:1.6,sladd:1.4,puder:.09,text:"Sv\xE4nger dit du vill. L\xE4ttast att b\xF6rja med."}},Lp=9.81,qa=class{constructor(t,e,n,s){this.don=Is[t],this.typ=t,this.hinder=s,this.satt(e,n,0),this.h=[],this.poangLuft=0}satt(t,e,n){let s=Tn(t,e);this.x=s.x,this.z=s.z,this.s=t,this.d=e,this.y=an(s.x,s.z,t,e),this.gir=Math.atan2(s.m.tx,s.m.tz),this.vx=s.m.tx*n,this.vz=s.m.tz*n,this.vy=0,this.mark=!0,this.luft=0,this.lut=0,this.gv=0,this.slir=0,this.n=[0,1,0],this.vurpa=0,this.odod=1.2}H(t,e){let n=Zn(t,e,this.s);return an(t,e,n.s,n.d)}get fart(){return Math.hypot(this.vx,this.vy,this.vz)}steg(t,e,n,s){let r=this.don;if(this.odod=Math.max(0,this.odod-t),this.vurpa>0){this.vurpa-=t;let T=Math.exp(-t*1.9);if(this.vx*=T,this.vz*=T,e=0,n=s=!1,this.vurpa<=0){let b=We(this.s)*.55;this.satt(this.s,_e(this.d,-b,b),5),this.h.push({typ:"upp"});return}}this.lut+=(e-this.lut)*Math.min(1,t*7);let a=Math.hypot(this.vx,this.vz),o=Math.sin(this.gir),l=Math.cos(this.gir),c=this.mark?this.lut*r.svang*(s?1.55:1)*_e(a/5,.25,1)/(1+a*.012):this.lut*.7;if(this.gv+=(c-this.gv)*Math.min(1,t*(s?9:7)),this.gir-=this.gv*t,this.vy-=Lp*t,this.mark){let T=We(this.s),b=_e((Math.abs(this.d)-T)/2,0,1),P=this.vx*-l+this.vz*o,L=this.vx*o+this.vz*l,C=(s?r.sladd:r.grepp)*t,D=P*(1-Math.exp(-C));if(this.vx-=D*-l,this.vz-=D*o,L>0&&a>1){let F=Math.abs(D)*Math.abs(P)/a*.5;this.vx+=o*F,this.vz+=l*F}this.slir=a>2?Math.atan2(P,Math.abs(L)):0;let z=r.mu+b*(.1+r.puder)+Math.abs(Math.sin(this.slir))*(s?.3:.1)+(this.s>In+6?.5:0),O=Math.min(z*Lp*t,a);a>.01&&(this.vx-=this.vx/a*O,this.vz-=this.vz/a*O),a<3&&this.s<In&&(this.vx+=o*3.2*t,this.vz+=l*3.2*t)}else this.slir*=Math.exp(-t*3);let h=r.cd*(n?.62:1)*this.fart*t;this.vx*=1-h,this.vz*=1-h,this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;let u=Zn(this.x,this.z,this.s);this.s=u.s,this.d=u.d;let p=an(this.x,this.z,u.s,u.d),f=.35,d=Math.hypot(this.vx,this.vz)||1,y=this.vx/d,x=this.vz/d,g=_e((p-this.H(this.x-y*.5,this.z-x*.5))/.5,-.7,.8),M=(this.H(this.x-x*f,this.z+y*f)-this.H(this.x+x*f,this.z-y*f))/(2*f),A=y*g-x*M,S=x*g+y*M,R=Math.hypot(A,1,S),_=[-A/R,1/R,-S/R],m=this.y-p;if(m<=0||this.mark&&m<.045){this.y=p;let T=this.vx*_[0]+this.vy*_[1]+this.vz*_[2];if((T<0||this.mark)&&(this.vx-=T*_[0],this.vy-=T*_[1],this.vz-=T*_[2]),!this.mark){let b=-T;this.luft>.28&&this.h.push({typ:"land",luft:this.luft,hart:b}),this.mark=!0,b>11&&!this.odod&&this.krock("land")}this.luft=0;for(let b=0;b<3;b++)this.n[b]+=(_[b]-this.n[b])*Math.min(1,t*16)}else{this.mark&&(this.mark=!1,this.h.push({typ:"luft"})),this.luft+=t;for(let T=0;T<3;T++)this.n[T]+=(_[T]-this.n[T])*Math.min(1,t*2)}let v=We(this.s)+24;if(Math.abs(this.d)>v&&!this.vurpa){let T=oi(this.s),b=-Math.sign(this.d);this.vx+=-T.tz*b*30*t,this.vz+=T.tx*b*30*t}if(!(this.vurpa>0))for(let T of this.hinder){if(Math.abs(T.s-this.s)>3)continue;let b=this.x-T.x,P=this.z-T.z,L=Math.hypot(b,P)-T.r-.36;if(L<0&&m<2.2&&!this.odod){this.krock(T.typ);return}L<1&&a>9&&T.nara!==this.varv&&(T.nara=this.varv,this.h.push({typ:"nara",o:T}))}}krock(t){if(this.vurpa>0||this.odod>0)return;let e=this.fart;if(e<3.5){this.vx*=-.4,this.vz*=-.4;return}if(this.vurpa=1.9,this.fartVid=e,this.vx*=.35,this.vz*=.35,t!=="land"){let n=oi(this.s),s=-Math.sign(this.d||1);this.vx+=-n.tz*s*2,this.vz+=n.tx*s*2}this.h.push({typ:"krock",av:t,fart:e})}},Fr=class{constructor(t,e=0,n=1){this.a=t,this.mal=e,this.takt=n,this.t=0}styr(t,e=[]){let n=this.a,s=Math.max(4,Math.hypot(n.vx,n.vz));this.t+=t;let r=5+s*.75,a=We(n.s+r)*.62,o=_e(this.mal+Math.sin(this.t*.55+this.mal)*a*.3,-a,a),l=[];for(let d of n.hinder)d.s>n.s+1&&d.s<n.s+s*2.1+6&&Math.abs(d.d)<We(d.s)+2&&l.push([d.d,d.r+1.2,d.s]);for(let d of e)d.s>n.s+1&&d.s<n.s+s*1.7+4&&l.push([d.d,1.5,d.s]);for(let d=0;d<3;d++)for(let[y,x]of l)Math.abs(o-y)<x&&(o=y+(o>=y?x:-x)*(Math.abs(y+(o>=y?x:-x))>a+1.5?-1:1));this.dm=this.dm==null?o:this.dm+(o-this.dm)*Math.min(1,t*4);let c=Tn(n.s+r,this.dm),h=Math.atan2(c.x-n.x,c.z-n.z),u=s>5?Math.atan2(n.vx,n.vz)*.5:0,p=s>5?u*2:n.gir,f=Math.atan2(Math.sin(p-h),Math.cos(p-h))*.7+Math.atan2(Math.sin(n.gir-h),Math.cos(n.gir-h))*.5;return _e(f*3.2,-1,1)}};var li=new U(-.42,.46,1).normalize(),Ay=i=>`vec3(${i.x.toFixed(5)},${i.y.toFixed(5)},${i.z.toFixed(5)})`,ss=`
const vec3 SOL=${Ay(li)};
vec3 disfarg(vec3 r){float m=max(dot(r,SOL),0.);vec3 c=mix(vec3(.38,.66,1.08),vec3(.80,.95,1.15),pow(m,3.)*.8);return c+vec3(.9,.88,.78)*pow(m,24.)*.5;}
float dismangd(float d){return 1.-exp(-pow(d*.00078,1.3));}`;Zt.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vDis;
#endif`;Zt.fog_vertex=`#ifdef USE_FOG
vDis=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;
#endif`;Zt.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vDis;uniform vec3 fogColor;uniform float fogNear;uniform float fogFar;
`+ss+`
#endif`;Zt.fog_fragment=`#ifdef USE_FOG
{float dd=length(vDis);gl_FragColor.rgb=mix(gl_FragColor.rgb,disfarg(vDis/dd),dismangd(dd));}
#endif`;function Dp(i,t){let e="varying vec3 r;void main(){r=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",n=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
  vec3 himmel(vec3 r){float y=max(r.y,0.),m=max(dot(r,SOL),0.);vec3 z=vec3(.018,.12,.56),c=mix(disfarg(normalize(vec3(r.x,.0,r.z))),z,1.-exp(-y*3.4));c+=vec3(.9,.9,.8)*pow(m,9.)*.22;
    if(r.y>.005){vec2 q=r.xz/(r.y+.10);q=q*vec2(1.0,1.15)+vec2(1.,6.7);float w=fb(q*.62+.45*fb(q*.9)),d=smoothstep(.625,.73,w),t=smoothstep(.5,.95,fb(q*1.5+w*2.)+w*.35);float sk=smoothstep(.0,.10,r.y);
      vec3 kant=mix(vec3(1.9,1.95,2.0),vec3(3.,2.95,2.8),pow(m,3.)),skugga=mix(vec3(1.0,1.12,1.3),vec3(1.5,1.52,1.55),pow(m,2.6));c=mix(c,mix(kant,skugga,smoothstep(.25,1.,d*t*1.25)),d*.86*sk);
      float cirr=pow(fb(vec2(q.x*.35+q.y*.1,q.y*2.6)),3.)*1.5;c=mix(c,mix(vec3(.95,1.0,1.08),vec3(1.7,1.65,1.5),pow(m,3.)),clamp(cirr*.5,0.,.3)*sk*(1.-d));}
    return c;}`,s=new tn(2048,1024,{type:mn,depthBuffer:!1,wrapS:Dn}),r=new ee(new Ti(2,2),new ze({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;"+ss+n+"void main(){float a=u.x*6.2831853,e=(u.y-.5)*3.14159265;gl_FragColor=vec4(himmel(vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e))),1.);}",depthTest:!1})),a=new si;a.add(r);let o=new wi(-1,1,1,-1,0,1);i.setRenderTarget(s),i.render(a,o),i.setRenderTarget(null);let l="varying vec3 r;uniform sampler2D t;uniform float disk;"+ss+"void main(){vec3 d=normalize(r);vec2 u=vec2(atan(d.x,d.z)/6.2831853,asin(clamp(d.y,-1.,1.))/3.14159265+.5);u.x=fract(u.x);vec3 c=textureLod(t,u,0.).rgb;float m=dot(d,SOL);c+=disk*(vec3(60.,56.,46.)*smoothstep(.99988,.99994,m)+vec3(3.2,3.0,2.5)*pow(max(m,0.),900.)+vec3(.7,.68,.55)*pow(max(m,0.),120.));gl_FragColor=vec4(c,1.);}",c=y=>new ze({vertexShader:e,fragmentShader:l,uniforms:{t:{value:s.texture},disk:{value:y}},side:nn,depthWrite:!1}),h=new ee(new Fe(10,32,20),c(1));h.frustumCulled=!1,h.renderOrder=-10,t.add(h);let u=new si,p=new ee(new Fe(10,32,20),new ze({side:nn,uniforms:{t:{value:s.texture}},vertexShader:"varying vec3 r;void main(){r=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 r;uniform sampler2D t;void main(){vec3 d=normalize(r);vec2 u=vec2(fract(atan(d.x,d.z)/6.2831853),asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec3 c=d.y>0.?min(textureLod(t,u,0.).rgb,vec3(3.)):vec3(.62,.72,.90);gl_FragColor=vec4(c,1.);}"}));return u.add(p),{env:new Pr(i).fromScene(u,.02).texture}}function Np(i=512){let t=new Float32Array(i*i),e=new Float32Array(65536),n=7;for(let o=0;o<65536;o++)n=Math.imul(n,1664525)+1013904223|0,e[o]=(n>>>8&65535)/65535;let s=.5;for(let o=4;o<=256;o*=2){let l=i/o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/l,p=c/l,f=u|0,d=p|0,y=u-f,x=p-d,g=y*y*(3-2*y),M=x*x*(3-2*x),A=(S,R)=>e[S%o+R%o*257+o*91&65535];t[c*i+h]+=s*((A(f,d)*(1-g)+A(f+1,d)*g)*(1-M)+(A(f,d+1)*(1-g)+A(f+1,d+1)*g)*M)}s*=.55}let r=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=o*i+l,h=t[o*i+(l+1)%i]-t[o*i+(l+i-1)%i],u=t[(o+1)%i*i+l]-t[(o+i-1)%i*i+l];r[c*4]=Math.max(0,Math.min(255,128+h*900)),r[c*4+1]=Math.max(0,Math.min(255,128+u*900)),r[c*4+2]=Math.min(255,t[c]*230),r[c*4+3]=e[l*7919+o*104729&65535]*255}let a=new Si(r,i,i);return a.wrapS=a.wrapT=Dn,a.magFilter=Ye,a.minFilter=qn,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var Tc=class{constructor(t,e){this.R=t,this.msaa=e,this.kam=new wi(-1,1,1,-1,0,1),this.scen=new si,this.q=new ee(new jt().setAttribute("position",new Ut([-1,-1,0,3,-1,0,-1,3,0],3)),null),this.q.frustumCulled=!1,this.scen.add(this.q);let n="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",s=(r,a)=>new ze({vertexShader:n,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 px;"+r,uniforms:{t:{value:null},px:{value:new st},...a},depthTest:!1,depthWrite:!1});this.ljus=s("void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)c+=min(texture2D(t,u+px*vec2(i,j)).rgb,vec3(24.));c*=.25;float l=dot(c,vec3(.3,.6,.1));gl_FragColor=vec4(c*smoothstep(.9,2.6,l),smoothstep(1.7,4.5,l));}"),this.ner=s("void main(){vec4 c=texture2D(t,u)*4.;c+=texture2D(t,u+px*vec2(1,1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,-1));gl_FragColor=c/8.;}"),this.upp=s("uniform sampler2D b;void main(){vec4 c=vec4(0.);c+=texture2D(t,u+px*vec2(-1,0))*2.+texture2D(t,u+px*vec2(1,0))*2.+texture2D(t,u+px*vec2(0,1))*2.+texture2D(t,u+px*vec2(0,-1))*2.+texture2D(t,u+px)+texture2D(t,u-px)+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,1));gl_FragColor=texture2D(b,u)+c/12.*.85;}",{b:{value:null}}),this.stral=s("uniform vec2 sol;uniform float langd;void main(){vec2 d=(sol-u)*langd/16.;vec2 p=u;float s=0.,w=1.,g=0.;for(int i=0;i<16;i++){float a=clamp(texture2D(t,p).a,0.,1.);s+=a*w;g+=w;w*=.955;p+=d;}gl_FragColor=vec4(vec3(s/g),s/g);}",{sol:{value:new st},langd:{value:.8}}),this.slut=s(`uniform sampler2D b,g;uniform vec2 sol,mitt;uniform float synlig,fart,tid,asp,vit,morka;
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 agx(vec3 c){c=mat3(.842479,.0423282,.0423756,.0784336,.878468,.0784336,.0792237,.0791661,.879142)*c;c=clamp((log2(max(c,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
        float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c*vec3(.985,1.0,1.03),0.),vec3(1.20));c=l+(c-l)*1.52;c=mat3(1.19687,-.0528968,-.0529716,-.0980208,1.1519,-.0980434,-.0990297,-.0989611,1.15107)*c;return pow(max(c,0.),vec3(2.2));}
      void main(){vec2 v=(u-mitt)*vec2(asp,1.);float r=length(v),k=fart*smoothstep(.3,1.0,r)*.034;vec2 ak=(u-vec2(.5,.30))*vec2(asp,1.);k*=smoothstep(.13,.30,length(ak*vec2(1.,.72)));vec3 c=vec3(0.);float j=hs(gl_FragCoord.xy+fract(tid)*61.);
        if(k>.0008){for(int i=0;i<9;i++){float f=(float(i)+j)/9.-.5;c+=min(texture2D(t,u-(u-mitt)*f*k*2.).rgb,vec3(30.));}c/=9.;}else c=texture2D(t,u).rgb;
        c+=texture2D(b,u).rgb*.055;float sr=texture2D(g,u).r;c+=vec3(.95,.95,.85)*sr*.16*synlig;
        vec2 ds=(u-sol)*vec2(asp,1.);c+=vec3(1.,.95,.8)*synlig*.05*exp(-dot(ds,ds)*5.);
        c*=1.-.24*pow(length((u-.5)*vec2(1.,.92))*1.25,2.6);c=mix(c,vec3(dot(c,vec3(.33))),morka*.6)*(1.-morka*.35);
        c=agx(c*1.22);c=mix(c,vec3(1.),vit);c=pow(c,vec3(1./2.2));c+=(j-.5)*.022*(1.-c*.5);gl_FragColor=vec4(c,1.);}`,{b:{value:null},g:{value:null},sol:{value:new st},mitt:{value:new st(.5,.55)},synlig:{value:0},fart:{value:0},tid:{value:0},asp:{value:1},vit:{value:0},morka:{value:0}})}storlek(t,e){for(let s of this.alla||[])s.dispose();let n=(s,r,a={})=>new tn(Math.max(1,s|0),Math.max(1,r|0),{type:mn,depthBuffer:!1,...a});this.rt=n(t,e,{depthBuffer:!0,samples:this.msaa}),this.kedja=[];for(let s=0;s<6;s++)this.kedja.push([n(t>>s+1,e>>s+1),n(t>>s+1,e>>s+1)]);this.s1=n(t>>2,e>>2),this.s2=n(t>>2,e>>2),this.alla=[this.rt,this.s1,this.s2,...this.kedja.flat()],this.slut.uniforms.asp.value=t/e}pass(t,e,n){t.uniforms.t.value=e;let s=e.image;t.uniforms.px.value.set(1/s.width,1/s.height),this.q.material=t,this.R.setRenderTarget(n),this.R.render(this.scen,this.kam)}rita(t,e,n){let s=this.R,r=this.kedja;s.setRenderTarget(this.rt),s.render(t,e),this.pass(this.ljus,this.rt.texture,r[0][0]);for(let h=1;h<6;h++)this.pass(this.ner,r[h-1][0].texture,r[h][0]);let a=r[5][0];for(let h=4;h>=0;h--)this.upp.uniforms.b.value=r[h][0].texture,this.pass(this.upp,a.texture,r[h][1]),a=r[h][1];let o=li.clone().multiplyScalar(1e3).add(e.position).project(e),l=o.z<1?Math.max(0,1-Math.max(0,Math.max(Math.abs(o.x),Math.abs(o.y))-1)*1.6):0,c=this.slut.uniforms;this.stral.uniforms.sol.value.set(o.x*.5+.5,o.y*.5+.5),this.stral.uniforms.langd.value=.85,this.pass(this.stral,r[1][0].texture,this.s1),this.stral.uniforms.langd.value=.16,this.pass(this.stral,this.s1.texture,this.s2),c.b.value=a.texture,c.g.value=this.s2.texture,c.sol.value.copy(this.stral.uniforms.sol.value),c.synlig.value=l,c.fart.value=n.fart||0,c.tid.value=n.tid,c.vit.value=n.vit||0,c.morka.value=n.morka||0,n.mitt&&c.mitt.value.lerp(n.mitt,.2),this.pass(this.slut,this.rt.texture,null)}};function Ya(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Up(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][p]);let d=Up(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Up(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?pn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new te(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let d=0;d<e;d++){let y=h.getComponent(p,d);o.setComponent(p+u,d,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ey=new Float64Array(1),sb=new Int32Array(Ey.buffer);function Fp(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let R=0;R<r;R++)a[3*R+0]=s.getX(R),a[3*R+1]=s.getY(R),a[3*R+2]=s.getZ(R)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let R=0;R<c;R++){let _=9*R,m=a[_+0],v=a[_+1],T=a[_+2],b=a[_+3],P=a[_+4],L=a[_+5],C=a[_+6],D=a[_+7],z=a[_+8],O=C-b,F=D-P,X=z-L,H=m-b,Y=v-P,tt=T-L,ot=F*tt-X*Y,zt=X*H-O*tt,Z=O*Y-F*H,dt=1/(Math.sqrt(ot*ot+zt*zt+Z*Z)||1);h[3*R+0]=ot*dt,h[3*R+1]=zt*dt,h[3*R+2]=Z*dt}let u=new Int32Array(r),p=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let d=f-1,y=new Int32Array(f),x=0;for(let R=0;R<r;R++){let _=3*R,m=Math.trunc(a[_+0]*l),v=Math.trunc(a[_+1]*l),T=Math.trunc(a[_+2]*l),b=(Math.imul(m,73856093)^Math.imul(v,19349663)^Math.imul(T,83492791))&d;for(;;){let P=y[b];if(P===0){let C=3*x;p[C+0]=m,p[C+1]=v,p[C+2]=T,y[b]=x+1,u[R]=x++;break}let L=3*(P-1);if(p[L+0]===m&&p[L+1]===v&&p[L+2]===T){u[R]=P-1;break}b=b+1&d}}let g=new Int32Array(x+1);for(let R=0;R<r;R++)g[u[R]+1]++;for(let R=0;R<x;R++)g[R+1]+=g[R];let M=new Int32Array(r),A=g.slice(0,x);for(let R=0;R<c;R++){let _=3*R;M[A[u[_+0]]++]=R,M[A[u[_+1]]++]=R,M[A[u[_+2]]++]=R}let S=new Float32Array(r*3);for(let R=0;R<c;R++){let _=3*R,m=h[_+0],v=h[_+1],T=h[_+2];for(let b=0;b<3;b++){let P=_+b,L=u[P],C=0,D=0,z=0;for(let F=g[L],X=g[L+1];F<X;F++){let H=3*M[F],Y=h[H+0],tt=h[H+1],ot=h[H+2];m*Y+v*tt+T*ot>o&&(C+=Y,D+=tt,z+=ot)}let O=1/(Math.sqrt(C*C+D*D+z*z)||1);S[3*P+0]=C*O,S[3*P+1]=D*O,S[3*P+2]=z*O}}return n.setAttribute("normal",new te(S,3,!1)),n}var ft=Xa(77),rs=Math.PI*2;function Au(i,t,e,n){let s=()=>{let u=document.createElement("canvas");return u.width=i,u.height=t,u.getContext("2d",{willReadFrequently:!0})},r=s(),a=s();r.fillStyle=e,r.fillRect(0,0,i,t),r.lineCap=a.lineCap="round",a.strokeStyle=a.fillStyle="#fff",n({linje(u,p,f,d,y,x){for(let g of[r,a])g.lineWidth=y,g===r&&(g.strokeStyle=x),g.beginPath(),g.moveTo(u,p),g.lineTo(f,d),g.stroke()},klump(u,p,f,d,y,x){for(let g of[r,a])g===r&&(g.fillStyle=x),g.beginPath(),g.ellipse(u,p,f,d,y,0,rs),g.fill()}});let l=r.getImageData(0,0,i,t),c=a.getImageData(0,0,i,t);for(let u=0;u<l.data.length;u+=4)l.data[u+3]=c.data[u+3];let h=new Si(new Uint8Array(l.data.buffer),i,t);return h.colorSpace=He,h.flipY=!1,h.generateMipmaps=!0,h.minFilter=qn,h.magFilter=Ye,h.anisotropy=4,h.needsUpdate=!0,h}var Bp=(i,t=0)=>`hsl(${ln(118,150,ft())+t} ${30+ft()*18}% ${i+ft()*9}%)`,zp=()=>{let i=84+ft()*14;return`hsl(214 ${30+ft()*20}% ${i}%)`},Ry=()=>Au(512,256,"#6d7f86",i=>{let t=(s,r,a,o,l)=>{let c=o/2.1;for(let h=0;h<c;h++){let u=h/c,p=s+Math.cos(a)*o*u,f=r+Math.sin(a)*o*u,d=(13-6*u)*(.8+ft()*.4);for(let y of[-1,1])i.linje(p,f,p+Math.cos(a+y*(.75+ft()*.3))*d,f+Math.sin(a+y*(.75+ft()*.3))*d,1.7,Bp(12+10*u))}i.linje(s,r,s+Math.cos(a)*o,r+Math.sin(a)*o,l,"#3a2c20")},e=(s,r,a,o,l)=>{for(let c=0;c<o/5;c++){if(ft()<.74)continue;let h=c*5/o;i.klump(s+Math.cos(a)*o*h+(ft()-.5)*4,r+Math.sin(a)*o*h+(ft()-.5)*5,4+ft()*6*(1-h*.4),(3+ft()*l)*(1-h*.5),a+(ft()-.5)*.6,zp())}},n=[];for(let s=0;s<17;s++){let r=s/17,a=14+r*430;for(let o of[-1,1])n.push([a,128,o*(.95-r*.25+(ft()-.5)*.2),(112-78*r)*(.8+ft()*.3)])}n.push([14,128,0,478]);for(let s of n)t(...s,3);for(let s of n)e(...s,6)}),Cy=()=>Au(256,256,"#66786f",i=>{for(let t=0;t<13;t++){let e=ft()*rs,n=ft()*72,s=128+Math.cos(e)*n,r=132+Math.sin(e)*n*.8;i.linje(128,150,s,r,3,"#6a4630");for(let a=0;a<120;a++){let o=-Math.PI/2+(ft()-.5)*4.4,l=26+ft()*24;i.linje(s,r,s+Math.cos(o)*l,r+Math.sin(o)*l,1.6,Bp(17+ft()*10,-34))}}for(let t=0;t<22;t++){let e=ft()*rs,n=ft()*80;i.klump(128+Math.cos(e)*n,112+Math.sin(e)*n*.7,7+ft()*13,4+ft()*5,(ft()-.5)*.6,zp())}}),Iy=()=>Au(256,512,"#c9ccd6",i=>{let t=(e,n,s,r,a,o)=>{let l=e+Math.cos(s)*r,c=n+Math.sin(s)*r;if(i.linje(e,n,l,c,a,a>2.2?"#6d5d58":`hsl(${220+ft()*20} ${14+ft()*14}% ${70+ft()*24}%)`),o>0)for(let h=0;h<3;h++)t(ln(e,l,.45+ft()*.55),ln(n,c,.45+ft()*.55),s+(ft()-.5)*1.05+(Math.PI/2-s)*.22,r*(.62+ft()*.24),Math.max(1.25,a*.66),o-1)};for(let e=0;e<5;e++)t(128+(ft()-.5)*70,6,Math.PI/2+(ft()-.5)*1.1,120+ft()*40,4,5)});function Py(i){let t=document.createElement("canvas");t.width=128,t.height=512;let e=t.getContext("2d");if(i==="bjork"){e.fillStyle="#d9d6d0",e.fillRect(0,0,128,512);for(let s=0;s<260;s++){e.fillStyle=`rgba(${40+ft()*50},${36+ft()*40},${36+ft()*36},${.25+ft()*.6})`;let r=6+ft()*ft()*60;e.fillRect(ft()*128,ft()*512,r,1+ft()*3)}for(let s=0;s<16;s++)e.fillStyle="#1f1b1b",e.beginPath(),e.ellipse(ft()*128,ft()*512,10+ft()*16,4+ft()*8,0,0,rs),e.fill()}else{e.fillStyle=i==="tall"?"#7d5236":"#4b3b31",e.fillRect(0,0,128,512);for(let s=0;s<1500;s++){let r=i==="tall"?18+ft()*34:12+ft()*24;e.fillStyle=`hsl(${i==="tall"?18+ft()*8:22} ${i==="tall"?38:18}% ${r}%)`,e.fillRect(ft()*128,ft()*512,3+ft()*7,8+ft()*26)}}let n=new Fi(t);return n.colorSpace=He,n.wrapS=n.wrapT=Dn,n.anisotropy=4,n}var pe=(i,t,e)=>new U(i,t,e),Za=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}band(t,e,n=0){let s=this.p.length/3;for(let[r,a,o]of t)for(let[l,c]of[[-1,0],[0,.5],[1,1]]){let h=r.clone().addScaledVector(a,l);l&&(h.y-=n*a.length()),this.p.push(h.x,h.y,h.z);let u=h.clone().sub(e).normalize();u.y+=.35,u.normalize(),this.n.push(u.x,u.y,u.z),this.u.push(o,c)}for(let r=0;r<t.length-1;r++)for(let a=0;a<2;a++){let o=s+r*3+a;this.i.push(o,o+1,o+3,o+1,o+4,o+3)}}geo(){let t=new jt;return t.setAttribute("position",new Ut(this.p,3)),t.setAttribute("normal",new Ut(this.n,3)),t.setAttribute("uv",new Ut(this.u,2)),t.setIndex(this.i),t}};function $a(i,t=9){let e=[],n=[],s=[],r=[],a=0;i.forEach(([l,c],h)=>{h&&(a+=l.distanceTo(i[h-1][0]));for(let u=0;u<=t;u++){let p=u/t*rs;e.push(l.x+Math.cos(p)*c,l.y,l.z+Math.sin(p)*c),n.push(Math.cos(p),.1,Math.sin(p)),s.push(u/t*2,a*.35)}});for(let l=0;l<i.length-1;l++)for(let c=0;c<t;c++){let h=l*(t+1)+c,u=h+t+1;r.push(h,u,h+1,h+1,u,u+1)}let o=new jt;return o.setAttribute("position",new Ut(e,3)),o.setAttribute("normal",new Ut(n,3)),o.setAttribute("uv",new Ut(s,2)),o.setIndex(r),o}function Tu(){let i=new Za,t=9.5;for(let e=.55;e<t-.25;e+=.3+.1*(1-e/t)){let n=e/t,s=2.35*Math.pow(1-n,.82)+.12,r=Math.max(4,Math.round(8.5-n*4));for(let a=0;a<r;a++){let o=(a+ft()*.6)/r*rs+e*2.1,l=s*(.68+ft()*.48),c=pe(Math.sin(o),0,Math.cos(o)),h=l*.34+.1,u=(ft()-.5)*.34,p=.22+.3*(1-n),f=[];for(let d=0;d<=2;d++){let y=d/2;f.push([pe(0,e+u,0).addScaledVector(c,l*y).add(pe(0,-p*l*y*(1.1-.45*y)+.1*l,0)),y])}for(let d of[.5+ft()*.25,-.5-ft()*.25]){let y=pe(c.z*Math.cos(d),Math.sin(d),-c.x*Math.cos(d)).multiplyScalar(h*1.12);i.band(f.map(([x,g])=>[x,y.clone().multiplyScalar(1-.1*g),g]),pe(0,e-s*.5,0),.5)}}}return i.band([[pe(0,t-1,0),pe(.16,0,0),0],[pe(0,t+.15,0),pe(.13,0,0),1]],pe(0,t-2,0)),i.band([[pe(0,t-1,0),pe(0,0,.16),0],[pe(0,t+.15,0),pe(0,0,.13),1]],pe(0,t-2,0)),[i.geo(),$a([[pe(0,-.6,0),.24],[pe(0,3,0),.16],[pe(0,t-.3,0),.03]],7)]}function Op(){let i=new Za,t=13,e=[],n=pe((ft()-.5)*.9,0,(ft()-.5)*.9),s=a=>pe(n.x*Math.sin(a/t*2.2),a,n.z*Math.sin(a/t*2.6));for(let a=0;a<=8;a++){let o=-.6+(t+.1)*a/8;e.push([s(o),.3*(1-a/8*.82)])}let r=[$a(e,9)];for(let a=0;a<26;a++){let o=t*(.46+.54*Math.pow(a/26,.8)),l=a*2.4+ft(),c=(3*(1-Math.pow((o/t-.46)/.62,2))+.5)*(.6+ft()*.5),h=s(o),u=h.clone().add(pe(Math.sin(l)*c,c*.22+.2,Math.cos(l)*c));r.push($a([[h,.07],[h.clone().lerp(u,.5).add(pe(0,-.08,0)),.05],[u,.02]],5));for(let p=0;p<5;p++){let f=h.clone().lerp(u,.55+ft()*.5).add(pe((ft()-.5)*.9,(ft()-.2)*.5,(ft()-.5)*.9)),d=ft()*rs,y=.75+ft()*.45,x=pe(Math.cos(d)*y,(ft()-.5)*.3,Math.sin(d)*y),g=pe((ft()-.5)*.8,1,(ft()-.5)*.8).normalize().multiplyScalar(y),M=i.p.length/3,A=pe(0,o-1.6,0);for(let[S,R,_,m]of[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,1,0,0]]){let v=f.clone().addScaledVector(x,S).addScaledVector(g,R);i.p.push(v.x,v.y,v.z);let T=v.clone().sub(A).normalize();i.n.push(T.x,T.y,T.z),i.u.push(_,m)}i.i.push(M,M+1,M+2,M,M+2,M+3)}}return[i.geo(),Ya(r)]}function wu(){let i=new Za,t=12,e=[],n=pe((ft()-.5)*1.2,0,(ft()-.5)*1.2),s=a=>pe(n.x*(a/t)**2,a,n.z*(a/t)**2),r=[];for(let a=0;a<=8;a++){let o=-.6+t*.96*a/8;r.push([s(o),.19*(1-a/8*.88)])}e.push($a(r,9));for(let a=0;a<21;a++){let o=t*(.26+.68*a/21),l=a*2.4+ft(),c=(2.5*Math.sin(Math.PI*Math.min(1,.22+(o/t-.26)*.95))+.5)*(.8+ft()*.4),h=s(o),u=h.clone().add(pe(Math.sin(l)*c,c*.95,Math.cos(l)*c));e.push($a([[h,.055],[h.clone().lerp(u,.55).add(pe(0,.1,0)),.035],[u,.012]],5));for(let p=0;p<4;p++){let f=h.clone().lerp(u,.5+p*.17),d=ft()*rs,y=.75+ft()*.4,x=2.2+ft()*1.4,g=pe(Math.cos(d)*y,0,Math.sin(d)*y),M=i.p.length/3,A=pe(0,o,0);for(let[S,R]of[[-1,0],[1,0],[1,1],[-1,1]]){let _=f.clone().addScaledVector(g,S).add(pe(Math.sin(l)*R*.5,.35-R*x,Math.cos(l)*R*.5));i.p.push(_.x,_.y,_.z);let m=_.clone().sub(A).normalize();i.n.push(m.x,m.y*.5+.3,m.z),i.u.push((S+1)/2,R)}i.i.push(M,M+1,M+2,M,M+2,M+3)}}return[i.geo(),Ya(e)]}function kp(i,t,e,n,s){let r={gran:Ry(),tall:Cy(),bjork:Iy()},a={},o={},l={value:0};for(let D in r){let z=a[D]=new Ce({map:r[D],alphaTest:D==="bjork"?.22:.32,side:sn,roughness:.9,envMapIntensity:D==="bjork"?.8:1});z.alphaToCoverage=!0,z.onBeforeCompile=O=>{O.uniforms.tid=l,O.vertexShader=`uniform float tid;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float vj=sin(tid*1.3+instanceMatrix[3].x*.4+position.y*.6)*.012*position.y*.35;transformed.x+=vj;transformed.z+=vj*.6;
#endif`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
const vec3 SOLR=vec3(-0.3565,0.3904,0.8488);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);vec3 solv=normalize((viewMatrix*vec4(SOLR,0.)).xyz);float mot=pow(max(dot(normalize(vViewPosition),-solv),0.),3.);normal=normalize(mix(normal,solv,.42));nonPerturbedNormal=normal;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.+mot*${D==="bjork"?"2.6":"1.1"};`)},o[D]=new Ce({map:Py(D),roughness:.95})}let c={gran:[Tu(),Tu(),Tu()],tall:[Op(),Op()],bjork:[wu(),wu(),wu()]},h=170,u=[];for(let D in c)c[D].forEach(([z,O],F)=>{let X=new yr(z,a[D],h),H=new yr(O,o[D],h);for(let Y of[X,H])Y.castShadow=!0,Y.receiveShadow=D!=="gran"||Y===H,Y.count=0,Y.frustumCulled=!1,t.add(Y);u.push({typ:D,i:F,a:X,b:H,k:z,s:O})});let p=u.length,f=new tn(256*p,512,{type:mn,generateMipmaps:!0,minFilter:qn,samples:4}),d=new si;d.environment=n;let y=new bs(s.color,s.intensity);y.position.copy(s.riktning).multiplyScalar(50),d.add(y,y.target),u.forEach((D,z)=>{let O=new qe,F=new ee(D.k,a[D.typ]),X=new ee(D.s,o[D.typ]);O.add(F,X),O.position.x=z*7,d.add(O)});let x=new wi(-3.5,7*p-3.5,14,0,.1,100);x.position.set(0,0,-40),x.up.set(0,1,0),x.lookAt(0,0,0),x.left=-(7*p-3.5),x.right=3.5,x.updateProjectionMatrix();let g=i.getClearAlpha(),M=i.getClearColor(new Dt);i.setClearColor(0,0),i.setRenderTarget(f),i.clear(),i.render(d,x),i.setRenderTarget(null),i.setClearColor(M,g);let A=new La;A.setAttribute("position",new Ut([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),A.setIndex([0,1,2,0,2,3]);let S=e.length,R=new Float32Array(S*4),_=new Float32Array(S*2);e.forEach((D,z)=>{let O=u.filter(X=>X.typ===D.typ),F=O[D.id%O.length];D.sort=F,R.set([D.x,D.y-.3,D.z,D.sk],z*4),_.set([u.indexOf(F),.8+ft()*.4],z*2)}),A.setAttribute("ip",new Ui(R,4));let m=new Ui(_,2);A.setAttribute("iv",m),A.instanceCount=S;let v=new ze({uniforms:{t:{value:f.texture}},vertexShader:`attribute vec4 ip;attribute vec2 iv;varying vec2 u;varying float l;varying vec3 d;void main(){vec3 k=cameraPosition-ip.xyz;vec2 f=normalize(k.xz);vec3 w=ip.xyz+vec3(f.y,0.,-f.x)*position.x*7.*ip.w+vec3(0.,position.y*14.*ip.w,0.);if(iv.y<0.)w=vec3(0.,-9999.,0.);u=vec2((${p}.-1.-iv.x+(position.x+.5)*.98+.01)/${p}.,position.y);l=abs(iv.y);d=w-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform sampler2D t;varying vec2 u;varying float l;varying vec3 d;${ss}void main(){vec4 c=texture2D(t,u);if(c.a<.3)discard;float a=length(d);vec3 q=c.rgb/c.a*l;gl_FragColor=vec4(mix(q,disfarg(d/a),dismangd(a)),1.);}`,side:sn}),T=new ee(A,v);T.frustumCulled=!1,t.add(T);let b=e.filter(D=>!D.fjarr||Math.abs(D.d||99)<130),P=new en,L=null;function C(D,z,O){if(!(!O&&L&&Math.hypot(D-L[0],z-L[1])<5)){L=[D,z];for(let F of u)F.a.count=F.b.count=0;for(let F of b){let X=F.x-D,H=F.z-z,Y=H>-22&&H<105&&Math.abs(X)<75,tt=F.sort,ot=!1;Y&&tt.a.count<h&&(P.position.set(F.x,F.y-.15,F.z),P.rotation.y=F.rot,P.scale.setScalar(F.sk),P.updateMatrix(),tt.a.setMatrixAt(tt.a.count++,P.matrix),tt.b.setMatrixAt(tt.b.count++,P.matrix),ot=!0);let zt=Math.abs(_[F.id*2+1]);_[F.id*2+1]=ot?-zt:zt}m.needsUpdate=!0;for(let F of u)F.a.instanceMatrix.needsUpdate=F.b.instanceMatrix.needsUpdate=!0}}return{uppdatera:C,tid:l,rt:f,blad:a}}var Ly=`vec3(${li.x.toFixed(4)},${li.y.toFixed(4)},${li.z.toFixed(4)})`;function Dy(i,t={}){let e=new Ce({color:"#ffffff",roughness:.82,envMapIntensity:.95,...t});return e.onBeforeCompile=n=>{n.uniforms.brusT={value:i},n.vertexShader=`attribute vec4 yta;varying vec4 vY;varying vec3 vW;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vY=yta;vW=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=`uniform sampler2D brusT;varying vec4 vY;varying vec3 vW;float gGnist;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float av=length(vViewPosition);vec4 b1=texture2D(brusT,vW.xz*.021),b2=texture2D(brusT,vW.xz*.13),b3=texture2D(brusT,vW.xz*.9),sp=texture2D(brusT,vec2(vY.z*.11,vY.w*.006)),sp2=texture2D(brusT,vec2(vY.z*.42+.3,vY.w*.011));
        float pack=clamp(vY.x*(.65+b1.b*.9),0.,1.),vag=smoothstep(.25,.75,vY.y);
        vec3 sno=mix(vec3(.93,.95,.99),vec3(.86,.90,.97),pack*.8)*(.93+.12*b2.b);float grus=smoothstep(.62,.80,b3.b*.6+b1.b*.5)*pack*.22;sno=mix(sno,vec3(.50,.44,.40),grus);
        vec3 asf=mix(vec3(.30,.30,.32),vec3(.74,.77,.83),smoothstep(.34,.62,b2.b*.7+sp.b*.5));diffuseColor.rgb*=mix(sno,asf,vag);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.86,.50,pack),.72,vag);").replace("#include <normal_fragment_maps>",`{float nara=1./(1.+av*.03);vec2 g=(b1.rg-.5)*.7+(b2.rg-.5)*mix(1.5,.6,pack)+(b3.rg-.5)*mix(1.2,.8,pack)*nara;vec3 wn=inverseTransformDirection(normal,viewMatrix);
        float sr=((sp.r-.5)*1.9+(sp2.r-.5)*1.4*nara)*pack*(1.-vag*.6);vec2 tv=vec2(dFdx(vY.z),dFdy(vY.z));vec3 px=dFdx(vW),py=dFdy(vW);vec3 rv=normalize(px*tv.x+py*tv.y+1e-5);wn=normalize(wn-vec3(g.x,0.,g.y)-rv*sr);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
        vec3 q1=vW*70.;vec3 c=floor(q1);float p1=smoothstep(.45,.15,length(q1-c-.5));float hh=h3(c);vec3 gn=normalize(vec3(h3(c+3.1),h3(c+7.7),h3(c+1.3))-.5);vec3 vv=normalize(cameraPosition-vW),hv=normalize(vv+${Ly});gGnist=p1*step(.86,hh)*pow(max(dot(gn,hv),0.),30.)*smoothstep(22.,3.,av)*(1.-vag);
        vec3 q2=vW*24.;vec3 c2=floor(q2);float p2=smoothstep(.42,.12,length(q2-c2-.5));vec3 gn2=normalize(vec3(h3(c2+3.1),h3(c2+7.7),h3(c2+1.3))-.5);gGnist+=p2*step(.93,h3(c2))*pow(max(dot(gn2,hv),0.),60.)*smoothstep(90.,18.,av)*smoothstep(4.,18.,av)*.5;}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {float dl=dot(reflectedLight.directDiffuse,vec3(.333));reflectedLight.directSpecular*=.55;reflectedLight.directSpecular+=vec3(1.,.98,.92)*gGnist*min(dl*26.,14.);reflectedLight.indirectDiffuse*=vec3(.96,1.,1.05);}`)},e}var Gp=(()=>{let i=[];for(let t=0;t<=64;t++){let e=t/64*2-1;i.push(Math.sign(e)*(Math.abs(e)*15+Math.pow(Math.abs(e),3.2)*19))}return i})();async function Vp(i,t,e){let n=Dy(t),s=Gp.length,r=.5,a=-44,o=Math.floor((Cn-Gi-3-a)/r),l=new Float32Array(o*s*3),c=new Float32Array(o*s*4);for(let f=0;f<o;f++){let d=a+f*r,y=We(d);for(let x=0;x<s;x++){let g=Gp[x],M=Tn(d,g),A=f*s+x,S=an(M.x,M.z,d,g);(x===0||x===s-1)&&(S-=1.1),l[A*3]=M.x,l[A*3+1]=S,l[A*3+2]=M.z;let R=Math.abs(g);c[A*4]=rn(y+.6,y-1.6,R)*(d>440?.72:1),c[A*4+1]=Math.max(rn(4.6,3.6,Math.abs(d-bn)),rn(3.6,2.8,Math.abs(d-1146))),c[A*4+2]=g,c[A*4+3]=d}f%300===0&&await e(f/o*.7)}let h=new Float32Array(o*s*3);for(let f=0;f<o;f++)for(let d=0;d<s;d++){let y=Math.max(0,f-1)*s+d,x=Math.min(o-1,f+1)*s+d,g=f*s+Math.max(1,d-1),M=f*s+Math.min(s-2,d+1),A=l[x*3]-l[y*3],S=l[x*3+1]-l[y*3+1],R=l[x*3+2]-l[y*3+2],_=l[M*3]-l[g*3],m=l[M*3+1]-l[g*3+1],v=l[M*3+2]-l[g*3+2],T=S*v-R*m,b=R*_-A*v,P=A*m-S*_,L=(Math.hypot(T,b,P)||1)*(b<0?-1:1),C=(f*s+d)*3;h[C]=T/L,h[C+1]=b/L,h[C+2]=P/L}let u=100;for(let f=0;f<o-1;f+=u){let d=Math.min(u,o-1-f)+1,y=new jt,x=(A,S)=>A.slice(f*s*S,(f+d)*s*S);y.setAttribute("position",new te(x(l,3),3)),y.setAttribute("normal",new te(x(h,3),3)),y.setAttribute("yta",new te(x(c,4),4));let g=[];for(let A=0;A<d-1;A++)for(let S=0;S<s-1;S++){let R=A*s+S;g.push(R,R+1,R+s,R+1,R+s+1,R+s)}y.setIndex(g);let M=new ee(y,n);M.receiveShadow=!0,i.add(M)}let p=async(f,d,y,x,g,M,A,S)=>{let R=Math.round((d-f)/g)+1,_=Math.round((x-y)/g)+1,m=new Float32Array(R*_*3),v=new Float32Array(R*_*4),T=[];for(let L=0;L<_;L++){for(let C=0;C<R;C++){let D=f+C*g,z=y+L*g,O=Zn(D,z),F=L*R+C,X=an(D,z,O.s,O.d);M&&O.s<Cn-Gi-6&&(X-=2.4*rn(33,27,Math.abs(O.d))),m.set([D,X,z],F*3),v.set([0,0,D,z],F*4),C<R-1&&L<_-1&&T.push(F,F+R,F+1,F+1,F+R,F+R+1)}L%24===0&&await e(A+(S-A)*L/_)}let b=new jt;b.setAttribute("position",new te(m,3)),b.setAttribute("yta",new te(v,4)),b.setIndex(new te(new Uint32Array(T),1)),b.computeVertexNormals();let P=new ee(b,n);P.receiveShadow=!0,P.frustumCulled=!1,i.add(P)};await p(-360,360,-160,1400,6,!0,.7,.92),await p(-1500,1400,1394,2500,34,!1,.92,1);for(let[f,d]of[[bn,3.6],[1146,3]]){let y=[],x=[],g=[],M=0;for(let _=-230;_<=230;_+=4){let m=Tn(f,_),v=-1e9;for(let T of[-3,0,3]){let b=Tn(f+T,_);v=Math.max(v,Wa(b.x,b.z))}v+=Math.abs(_)<32?-1.5:.22;for(let T of[-d,d]){let b=Tn(f+T,_);y.push(b.x,v,b.z),x.push(0,1,_,f+T)}M&&g.push(M*2-2,M*2-1,M*2,M*2,M*2-1,M*2+1),M++}let A=new jt;if(A.setAttribute("position",new Ut(y,3)),A.setAttribute("yta",new Ut(x,4)),A.setIndex(g),A.computeVertexNormals(),A.attributes.normal.getY(4)<0){for(let _=0;_<g.length;_+=3)[g[_+1],g[_+2]]=[g[_+2],g[_+1]];A.setIndex(g),A.computeVertexNormals()}let R=new ee(A,n);R.receiveShadow=!0,R.frustumCulled=!1,i.add(R)}return n}var Pe=Xa(5),zn=Math.PI*2,ve=(i,t,e)=>new U(i,t,e),Ny=(i,t)=>{let e=new Dt(i);return e.offsetHSL(0,0,t),e},Ps=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"));let r=new Fi(s);return r.colorSpace=He,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Dn),r},Ja=class{constructor(){this.l={},this.m=new Pt}lagg(t,e,n,s="#ffffff"){var l;e=e.index?e.toNonIndexed():e.clone();let r=e.attributes.position.count,a=new Dt(s),o=new Float32Array(r*3);for(let c=0;c<r;c++)o.set([a.r,a.g,a.b],c*3);e.setAttribute("color",new te(o,3));for(let c in e.attributes)["position","normal","uv","color"].includes(c)||e.deleteAttribute(c);n&&e.applyMatrix4(n),((l=this.l)[t]||(l[t]=[])).push(e)}klar(t,e,n=120){for(let s in this.l){let r={};for(let a of this.l[s]){a.computeBoundingBox();let o=Math.floor((a.boundingBox.min.z+a.boundingBox.max.z)/2/n);(r[o]||(r[o]=[])).push(a)}for(let a in r){let o=new ee(Ya(r[a]),e[s]);o.castShadow=!["ljus","karm","karmsno","mork","tand"].includes(s),o.receiveShadow=!0,t.add(o)}}}},ne=(i,t,e,n=0,s=0,r=0)=>new En(i,t,e).translate(n,s,r),Eu=(i,t)=>{let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;for(let r=0;r<e.count;r++){let a=Math.abs(n.getX(r));s.setXY(r,(a>.6?e.getZ(r):e.getX(r))*t,e.getY(r)*t)}return i};function Wp(i,t,e){let n=new Ja,s=new Pt,r=Ps(256,256,_=>{_.fillStyle="#fff",_.fillRect(0,0,256,256);for(let m=0;m<16;m++){let v=226+Pe()*28;_.fillStyle=`rgb(${v},${v},${v})`,_.fillRect(m*16,0,16,256),_.fillStyle="#8d8d8d",_.fillRect(m*16,0,1.6,256),_.fillStyle="#ffffff",_.fillRect(m*16+2,0,4,256)}for(let m=0;m<300;m++)_.fillStyle="rgba(0,0,0,.05)",_.fillRect(Pe()*256,Pe()*256,1,20+Pe()*60)},1),a=Ps(256,256,_=>{_.fillStyle="#b9b2a8",_.fillRect(0,0,256,256);for(let m=0;m<16;m++)for(let v=-1;v<9;v++){let T=196+Pe()*54;_.fillStyle=`rgb(${T},${T-4+Pe()*8},${T-4+Pe()*8})`,_.fillRect(v*32+m%2*16+1,m*16+1,30,14)}},1),o=Ps(128,128,_=>{_.fillStyle="#f4f4f4",_.fillRect(0,0,128,128);for(let m=0;m<2600;m++){let v=215+Pe()*40;_.fillStyle=`rgba(${v},${v},${v},.6)`,_.fillRect(Pe()*128,Pe()*128,2,2)}},1),l=Ps(512,256,_=>{let m=(v,T,b)=>{let P=_.createLinearGradient(0,0,0,256);T?(P.addColorStop(0,"#ffdf9a"),P.addColorStop(1,"#ff9f45")):(P.addColorStop(0,"#2a3546"),P.addColorStop(1,"#141a24")),_.fillStyle=P,_.fillRect(v,0,128,256),_.fillStyle=T?"rgba(255,236,200,.85)":"rgba(190,200,214,.35)";for(let L of[0,104])_.fillRect(v+L,0,24,256);if(b===1){_.fillStyle="#5a2412",_.beginPath(),_.moveTo(v+16,236),_.lineTo(v+64,150),_.lineTo(v+112,236),_.lineTo(v+100,236),_.lineTo(v+64,172),_.lineTo(v+28,236),_.fill(),_.fillStyle="#fffbe8";for(let L=-3;L<=3;L++)_.beginPath(),_.arc(v+64+L*14,134+Math.abs(L)*22,7,0,zn),_.fill()}if(b===2){_.fillStyle="#ff5a1c",_.beginPath();for(let L=0;L<14;L++){let C=L*Math.PI/7,D=L%2?20:46;_.lineTo(v+64+Math.sin(C)*D,90+Math.cos(C)*D)}_.fill(),_.fillStyle="#ffd08a",_.beginPath(),_.arc(v+64,90,15,0,zn),_.fill()}};m(0,0,0),m(128,1,0),m(256,1,1),m(384,1,2)}),c={panel:new Ce({map:r,vertexColors:!0,roughness:.85}),tegel:new Ce({map:a,vertexColors:!0,roughness:.9}),puts:new Ce({map:o,vertexColors:!0,roughness:.95}),slat:new Ce({vertexColors:!0,roughness:.6}),metall:new Ce({vertexColors:!0,roughness:.35,metalness:.7}),sno:new Ce({vertexColors:!0,roughness:.85,envMapIntensity:.95}),mork:new Ce({map:l,vertexColors:!0,roughness:.12,metalness:.25,envMapIntensity:1.6}),tand:new Ce({map:l,emissiveMap:l,emissive:"#ffffff",emissiveIntensity:.35,vertexColors:!0,roughness:.3}),ljus:new $i({vertexColors:!0})};c.karm=c.slat,c.karmsno=c.sno;let h="#f2f5fb",u=(_,m,v,T,b,P)=>{let L=new bi,C=Math.min(.12,v*.45);return L.moveTo(-_/2,0),L.lineTo(_/2,0),L.lineTo(_/2+.05,v*.5),L.quadraticCurveTo(_/2,v,_/2-C*1.6,v),L.lineTo(-_/2+C*1.6,v),L.quadraticCurveTo(-_/2,v,-_/2-.05,v*.5),new Ss(L,{depth:m,bevelEnabled:!1}).translate(T,b,P-m/2)};function p(_,m,v,T,b,P,L,C={}){let D=new Pt().makeRotationY(L).setPosition(m,v,T).premultiply(_),z=C.val??(Pe()<.3?1:0),O=z?Pe()<.42?2:Pe()<.3?3:1:0,F=new Ti(b,P).translate(0,0,.05),X=F.attributes.uv;for(let tt=0;tt<4;tt++)X.setX(tt,(X.getX(tt)+O)/4);n.lagg(z?"tand":"mork",F,D);let H=C.karm||"#f3f1ea",Y=.11;n.lagg("karm",ne(b+Y*2,Y,.12,0,P/2+Y/2,.06),D,H),n.lagg("karm",ne(b+Y*2,Y,.16,0,-P/2-Y/2,.07),D,H);for(let tt of[-1,1])n.lagg("karm",ne(Y,P,.12,tt*(b/2+Y/2),0,.06),D,H);n.lagg("karm",ne(.05,P,.05,0,0,.07),D,H),P>1.1&&n.lagg("karm",ne(b,.05,.05,0,P*.12,.07),D,H),n.lagg("karmsno",ne(b+.2,.07,.15,0,-P/2+0,.12),D,h)}function f(_,m,v,T,b,P,L,C={}){let D=new bi;D.moveTo(-T/2,-2.5),D.lineTo(T/2,-2.5),D.lineTo(T/2,v),D.lineTo(0,v+b),D.lineTo(-T/2,v);let z=new Ss(D,{depth:m,bevelEnabled:!1}).translate(0,0,-m/2).rotateY(Math.PI/2);z.computeVertexNormals(),n.lagg(L,Eu(z,L==="panel"?.32:.5),_,P);let O=Math.hypot(T/2,b),F=Math.atan2(b,T/2),X=C.ut??.55,H=C.tj??.3;for(let Y of[-1,1]){let tt=new Pt().makeRotationX(Y*F).setPosition(0,v+b/2+.06,Y*T/4).premultiply(_),ot=Y*X/2;n.lagg("slat",ne(m+X*2,.16,O+X,0,0,ot),tt,C.takf||"#4a3a34"),n.lagg("sno",u(m+X*2-.1,O+X-.12,H,0,.08,ot),tt,h),n.lagg("slat",ne(.12,.32,O+X,m/2+X,-.06,ot),tt,C.vit||"#f1eee6"),n.lagg("slat",ne(.12,.32,O+X,-m/2-X,-.06,ot),tt,C.vit||"#f1eee6")}if(C.knut)for(let Y of[-1,1])for(let tt of[-1,1])n.lagg("slat",ne(.24,v+2.5,.24,Y*(m/2),v/2-1.25,tt*(T/2)),_,"#f3f1ea");n.lagg("puts",ne(m+.08,3,T+.08,0,-1.1,0),_,"#8f8d8a"),C.skor!==!1&&(n.lagg("tegel",Eu(ne(.8,1.7,.8,m*.22,v+b+.2,0),.5),_,"#a4553c"),n.lagg("sno",ne(.9,.22,.9,m*.22,v+b+1.14,0),_,h),d.push(ve(m*.22,v+b+1.3,0).applyMatrix4(_)))}let d=[];for(let _ of t.hus){let m=new Pt().makeRotationY(_.v).setPosition(_.x,_.y,_.z);if(_.typ==="villa"){let v=9+Pe()*3,T=7.4+Pe()*1.4,b=Pe()<.45?3.4:5.5,P=Pe()<.5?new Pt().makeRotationY(Math.PI/2).premultiply(m):m;f(P,v,b,T,T*.42,_.f,"panel",{knut:1});for(let L of[-1,1])for(let C=1.7;C<b;C+=2.6)for(let D=-v/2+1.6;D<v/2-.8;D+=2.3)Pe()<.85&&p(P,D,C,L*T/2,1,1.25,L>0?0:Math.PI);for(let L of[-1,1])for(let C=1.7;C<b+1.8;C+=2.6)for(let D of C>b?[0]:[-T/4,T/4])p(P,L*v/2,C,D,1,1.2,L*Math.PI/2)}else if(_.typ==="gul"){let v=new Pt().makeRotationY(Math.PI/2).premultiply(m),T=17,b=9.5;f(v,T,5.9,b,2.5,"#e3dcab","puts",{takf:"#5b4338",tj:.32});for(let P of[-1,1])for(let L of[.5,2.4,4.9])for(let C=-7;C<=7;C+=2.3)p(v,C,L,P*b/2,L<1?.9:1.15,L<1?.5:1.35,P>0?0:Math.PI,{karm:"#e9e6da"});for(let P of[-1,1])for(let L of[2.4,4.9,6.9])for(let C of L>6?[0]:[-2.6,0,2.6])p(v,P*T/2,L,C,1.1,1.3,P*Math.PI/2);for(let P of[-1,1]){n.lagg("slat",ne(1.5,.16,3.4,P*(T/2+.75),3.6,1.4),v,"#d8d2b8");for(let L=0;L<=14;L++)n.lagg("metall",ne(.035,1,.035,P*(T/2+1.46),4.15,-.25+L*.235),v,"#23262a");n.lagg("metall",ne(.06,.06,3.4,P*(T/2+1.46),4.66,1.4),v,"#23262a"),n.lagg("sno",ne(1.3,.12,3.2,P*(T/2+.72),3.74,1.4),v,h)}}else if(_.typ==="rodavillan"){let v=m,T=new Pt().makeRotationY(Math.PI/2).premultiply(m),b="#8e2a20";f(T,9,3.4,7,4.4,b,"panel",{knut:1,ut:.8,takf:"#6d655f",tj:.26});let P=new Pt().makeTranslation(-4.6,0,-.6).premultiply(v);f(P,6.5,2.9,5.8,2.7,b,"panel",{knut:1,skor:!1,ut:.5,takf:"#6d655f",tj:.26});for(let C of[-1,1]){for(let D of[-1.9,0,1.9])p(v,D,1.7,C*4.5,1.15,1.4,C>0?0:Math.PI,{val:1});for(let D of[-.85,0,.85])p(v,D,4.7,C*4.5,.7,1.25,C>0?0:Math.PI,{val:1});n.lagg("slat",ne(5.6,.2,.1,0,3.4,C*4.56),v,"#f3f1ea")}for(let C of[-6,-3.9])p(v,C,1.6,2.3,1,1.2,0,{val:1});n.lagg("slat",ne(3.2,2.7,2.2,-5.5,1.1,3.4),v,"#f1efe8");for(let C=-1;C<=1;C++)p(v,-5.5+C,1.7,4.5,.8,1.3,0,{val:1});n.lagg("sno",u(3.5,2.5,.3,-5.5,2.45,3.4),v,h);let L=new Ue(.05,.07,9,8).translate(6.2,4.5,3);n.lagg("slat",L,v,"#ffffff")}else if(_.typ==="morkt"){f(m,13,5.2,8,2.2,"#3a3f42","panel",{takf:"#a2472f",tj:.24});for(let v of[-1,1])for(let T of[1.6,4.1])for(let b=-5;b<=5;b+=2.5)p(m,b,T,v*4,1.2,1.25,v>0?0:Math.PI);for(let v of[-1,1])for(let T of[1.6,4.1])for(let b of[-2,2])p(m,v*6.5,T,b,1.1,1.2,v*Math.PI/2)}else if(_.typ==="terrass"){for(let T=0;T<4;T++){let b=13-T*2.2,P=T*2.9;for(let L=0;L<5;L++){let C=-18+L*9;n.lagg("tegel",Eu(ne(b,2.9+(T?0:3),8.6,-T*1.1*1,P+1.45-(T?0:1.5),C),.5),m,"#c06a42");let D=-T*1.1*1+b/2*1;n.lagg("slat",ne(.14,1.05,8.2,D+1.9,P+.55,C),m,"#6d2a20"),n.lagg("slat",ne(2,.18,8.4,D+.95,P+.02,C),m,"#d8d4cc"),n.lagg("sno",ne(.3,.12,8.2,D+1.9,P+1.13,C),m,h);for(let z of[-2.6,0,2.6])p(m,D,P+1.5,C+z,1.7,1.7,Math.PI/2);p(m,-T*1.1-b/2,P+1.5,C-2,1,1.2,-Math.PI/2),p(m,-T*1.1-b/2,P+1.5,C+2,1,1.2,-Math.PI/2)}for(let L of[-1,1])for(let C of[-3,0,3])Math.abs(C)<b/2-.8&&p(m,-T*1.1+C,P+1.5,L*22.3,1,1.15,L>0?0:Math.PI)}n.lagg("slat",ne(7.4,.3,46,-3.3,11.75,0),m,"#efece4"),n.lagg("sno",u(7.4,46,.35,-3.3,11.9,0),m,h)}else{f(m,44,9.2,11,1.5,"#d8c7a4","tegel",{ut:.4,takf:"#4b4a48",vit:"#e6e2d8",skor:!1,tj:.34}),n.lagg("slat",ne(44.1,1,11.1,0,.55,0),m,"#4c4238");for(let v of[3.05,6.05])n.lagg("slat",ne(44.1,.22,11.12,0,v,0),m,"#dedad0");for(let v of[-1,1])for(let T of[1.65,4.6,7.6])for(let b=-20.5;b<=20.5;b+=2.56)Math.abs((b+60)%11-5.5)>1.2&&p(m,b,T,v*5.5,1.35,1.35,v>0?0:Math.PI);for(let v of[-16.5,-5.5,5.5,16.5])for(let T of[3.2,6.2])n.lagg("slat",ne(3.6,.16,1.5,v,T,-6.2),m,"#d9d6ce"),n.lagg("slat",ne(3.6,.95,.08,v,T+.55,-6.92),m,"#c7703c"),n.lagg("sno",ne(3.7,.1,.2,v,T+1.07,-6.92),m,h)}}let y=Ps(64,64,_=>{let m=_.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"#fff"),m.addColorStop(.2,"rgba(255,255,255,.6)"),m.addColorStop(.5,"rgba(255,255,255,.14)"),m.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=m,_.fillRect(0,0,64,64)}),x=(_,m,v,T=1)=>{let b=new pa(new xr({map:y,color:_,blending:As,depthWrite:!1,transparent:!0,opacity:T,fog:!1}));return b.scale.setScalar(m),b.position.copy(v),i.add(b),b};for(let _ of t.lyktor){let m=new Pt().makeRotationY(_.v+(_.sida>0?Math.PI/2:-Math.PI/2)+Math.PI).setPosition(_.x,_.y,_.z);if(_.typ==="arm"){n.lagg("metall",new Ue(.05,.085,6.2,10).translate(0,2.9,0),m,"#7c878c"),n.lagg("metall",new Ue(.035,.04,1.1,8).rotateX(Math.PI/2-.18).translate(0,6.05,.5),m,"#7c878c");let v=new Fe(.24,14,8).scale(.75,.34,1.35).translate(0,6.16,1.2);n.lagg("metall",v,m,"#aab2b4"),n.lagg("ljus",new Fe(.15,10,6).scale(.8,.3,1.3).translate(0,6.09,1.2),m,new Dt("#ffcf8a").multiplyScalar(2.4)),n.lagg("sno",new Fe(.22,12,8,0,zn,0,1.6).scale(.75,.5,1.3).translate(0,6.2,1.2),m,h),x("#ffb765",1.7,ve(0,6,1.2).applyMatrix4(m),.55)}else{n.lagg("metall",new Ue(.09,.1,1.5,10).translate(0,.5,0),m,"#a9b0b3");let v=new On([ve(0,0,0),ve(0,3.6,0),ve(0,4.15,.12),ve(0,4.35,.42),ve(0,4.15,.72),ve(0,3.9,.78)]);n.lagg("metall",new Wn(v,28,.05,8),m,"#a9b0b3"),n.lagg("slat",new Fe(.25,16,10,0,zn,0,1.7).translate(0,3.72,.78),m,"#eef0ee"),n.lagg("ljus",new Fe(.17,12,8).scale(1,.6,1).translate(0,3.68,.78),m,new Dt("#ffd79a").multiplyScalar(2.4)),n.lagg("sno",new Fe(.25,14,6,0,zn,0,1.1).translate(0,3.77,.78),m,h),x("#ffb765",1.6,ve(0,3.6,.78).applyMatrix4(m),.55)}}let g=(_,m,v=0)=>{let T=t.satt(_,m);return new Pt().makeRotationY(T.v+v).setPosition(T.x,T.y,T.z)};{let _=Ps(256,256,T=>{T.fillStyle="#fff",T.beginPath(),T.arc(128,128,127,0,zn),T.fill(),T.fillStyle="#0a5cb8",T.beginPath(),T.arc(128,128,117,0,zn),T.fill(),T.strokeStyle=T.fillStyle="#fff",T.lineWidth=9,T.lineCap="round",T.beginPath(),T.arc(128,52,13,0,zn),T.fill();for(let b of[[128,72,128,104],[128,104,112,132],[128,104,146,132],[128,80,106,98],[128,80,150,98]])T.beginPath(),T.moveTo(b[0],b[1]),T.lineTo(b[2],b[3]),T.stroke();T.fillRect(60,146,136,7),T.lineWidth=7;for(let b of[92,164])T.beginPath(),T.arc(b,194,20,0,zn),T.stroke();T.beginPath(),T.moveTo(92,194),T.lineTo(112,168),T.lineTo(150,168),T.lineTo(164,194),T.moveTo(112,168),T.lineTo(126,194),T.lineTo(150,168),T.moveTo(126,194),T.lineTo(92,194),T.stroke()}),m=g(44,5.8,Math.PI);n.lagg("metall",new Ue(.035,.035,2.9,8).translate(0,1.3,0),m,"#8f979b");let v=new ee(new va(.36,32),new Ce({map:_,roughness:.4}));v.position.copy(ve(0,2.55,.045).applyMatrix4(m)),v.rotation.y=t.satt(44,5.8).v+Math.PI,v.castShadow=!0,i.add(v),n.lagg("metall",new Ue(.36,.36,.02,28).rotateX(Math.PI/2).translate(0,2.55,.02),m,"#8f979b"),n.lagg("sno",new Fe(.16,10,6).scale(1.6,.5,.7).translate(0,2.93,.02),m,h)}{let _=g(38,9.6);n.lagg("slat",new Ue(.11,.16,9.4,10).rotateZ(-.03).translate(0,4.2,0),_,"#6f6257"),n.lagg("sno",new Fe(.17,10,6).translate(.14,8.95,0),_,h)}{let _=g(24,-9.8,.3);n.lagg("slat",ne(.75,1.3,.45,0,.5,0),_,"#b9bfbf"),n.lagg("sno",u(.8,.5,.22,0,1.15,0),_,h);let m=g(27.5,-8.8,.2);n.lagg("slat",ne(.62,1.05,.7,0,.45,0),m,"#1d2022"),n.lagg("sno",u(.66,.74,.26,0,.97,0),m,h)}for(let[_,m,v]of[[4,-9.6,9],[88,8.2,10],[88,-8.2,8],[206,8.4,12],[346,-9.6,9]])for(let T=0;T<v;T+=.9){let b=g(_+T,m,Pe()*3);n.lagg("slat",new wr(.75,1).scale(1,.95,1).translate(0,.45,0),b,Ny("#3c4a34",(Pe()-.5)*.05)),n.lagg("sno",new Fe(.76,12,7,0,zn,0,1.15).scale(1.02,.85,1.02).translate((Pe()-.5)*.1,.62,0),b,h)}for(let _ of[600,780,960,1062]){let m=g(_,We(_)+3.4,-Math.PI/2);for(let v of[-.7,.7])n.lagg("metall",ne(.07,.5,.5,v,.2,0),m,"#33383a");for(let v of[-.16,0,.16])n.lagg("slat",ne(1.9,.05,.13,0,.46,v),m,"#4c5a4c");for(let v of[.68,.86])n.lagg("slat",ne(1.9,.12,.04,0,v,-.27),m,"#4c5a4c");n.lagg("sno",u(1.85,.45,.18,0,.49,0),m,h)}for(let _ of bu)if(!_.vag)for(let m of[-1,1]){let v=g(_.s-.3,_.d+m*(_.b+.5));n.lagg("slat",new Ue(.03,.03,1.9,6).translate(0,.9,0),v,"#ff5a1f"),n.lagg("slat",new jt().setAttribute("position",new Ut([0,1.85,0,-m*.55,1.68,0,0,1.5,0,0,1.5,0,-m*.55,1.68,0,0,1.85,0],3)).setAttribute("uv",new Ut(new Array(12).fill(0),2)).setAttribute("normal",new Ut([0,0,-1,0,0,-1,0,0,-1,0,0,1,0,0,1,0,0,1],3)),v,"#ff5a1f")}function M(_,m,v={}){let b=C=>{let D=new bi;return C.forEach((z,O)=>O?D.lineTo(...z):D.moveTo(...z)),D},P=(C,D,z=0)=>new Ss(C,{depth:D-.12,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2}).translate(0,z,-D/2+.06);n.lagg("metall",P(b([[-2.2,.38],[2.2,.38],[2.25,.62],[2.18,.86],[.95,.95],[-2.15,.97],[-2.25,.7]]),1.7),_,m);let L=v.epa?[[.95,.93],[.38,1.42],[-.55,1.44],[-.72,.93]]:[[.95,.93],[.35,1.42],[-1.45,1.42],[-2.05,.95]];n.lagg("mork",P(b(L),1.5),_,"#ffffff"),n.lagg("metall",P(b(v.epa?[[.4,1.4],[-.55,1.42],[-.55,1.48],[.36,1.47]]:[[.4,1.4],[-1.5,1.4],[-1.45,1.47],[.32,1.47]]),1.52),_,m);for(let[C,D]of[[1.4,.8],[1.4,-.8],[-1.4,.8],[-1.4,-.8]])n.lagg("slat",new Ue(.33,.33,.22,18).rotateX(Math.PI/2).translate(C,.33,D),_,"#121314"),n.lagg("metall",new Ue(.19,.19,.24,14).rotateX(Math.PI/2).translate(C,.33,D),_,"#b9bdc0");for(let C of[-.62,.62])n.lagg("ljus",ne(.05,.16,.34,2.24,.7,C),_,new Dt("#fff0cf").multiplyScalar(v.ljus?5:.5)),n.lagg("ljus",ne(.05,.16,.3,-2.24,.74,C),_,new Dt("#ff2a18").multiplyScalar(v.ljus?2.4:.3));if(v.sno&&(n.lagg("sno",u(1.75,1.35,.26,-.55,1.47,0),_,h),n.lagg("sno",u(1.15,1.5,.2,1.6,.92,0),_,h)),v.epa){n.lagg("slat",ne(1.5,.1,1.5,-1.45,.98,0),_,"#7a5636");for(let D of[-.76,.76])n.lagg("slat",ne(1.55,.32,.05,-1.45,1.12,D),_,"#7a5636");let C=new bi;C.moveTo(-.3,0),C.lineTo(.3,0),C.lineTo(0,.52),n.lagg("ljus",new Ca(C).rotateY(-Math.PI/2).translate(-2.32,.86,0),_,new Dt("#ff3b12").multiplyScalar(1.3))}}for(let[_,m,v,T]of[[12,11.5,.1,"#8b1f22"],[352,13.5,1.4,"#34506e"],[1141,-34,1.57,"#c9c7c0"],[1141,-27,1.57,"#34506e"],[1141,30,1.57,"#7c1b1f"],[1141,38,1.57,"#d8d4c8"],[1141,-46,1.57,"#23262a"]]){let b=t.satt(_,m);M(new Pt().makeRotationY(b.v+v-Math.PI/2).setPosition(b.x,b.y+.02,b.z),T,{sno:1})}{let _=t.satt(In,0),m=13,v=new Pt().makeRotationY(_.v).setPosition(_.x,0,_.z),T=[-1,1].map(O=>t.satt(In,-O*m).y);[-1,1].forEach((O,F)=>{n.lagg("slat",new Ue(.08,.1,6.4,8).translate(O*m,T[F]+2.6,0),v,"#7a5636")});let b=Math.max(...T)+5.3,P=Ps(1024,192,O=>{O.fillStyle="#efe9dc",O.fillRect(0,0,1024,192);for(let F=0;F<60;F++)O.fillStyle="rgba(80,90,120,.05)",O.fillRect(Pe()*1024,0,8+Pe()*30,192);O.fillStyle="#b3192a",O.font='900 158px "Arial Black",Impact,sans-serif',O.textAlign="center",O.textBaseline="middle",O.fillText("M\xC5L",512,104),O.fillRect(40,20,250,14),O.fillRect(734,20,250,14),O.fillRect(40,158,250,14),O.fillRect(734,158,250,14)}),L=new Ti(9,1.7,40,8),C=L.attributes.position;for(let O=0;O<C.count;O++){let F=C.getX(O);C.setZ(O,Math.sin(F*1.7)*.14+Math.sin(F*4.1)*.05),C.setY(O,C.getY(O)-.3*(1-(F/4.5)**2))}L.computeVertexNormals();let D=new ee(L,new Ce({map:P,side:sn,roughness:1,emissive:"#ffb070",emissiveMap:P,emissiveIntensity:.28}));D.position.set(_.x,b-.35,_.z),D.rotation.y=_.v+Math.PI,D.castShadow=!0,i.add(D);let z=new On([-1,-.5,0,.5,1].map(O=>ve(O*m,b+.75-.5*(1-O*O),0)));n.lagg("slat",new Wn(z,40,.018,5),v,"#15171a");for(let O=1;O<30;O++){let F=z.getPoint(O/30);n.lagg("ljus",new Fe(.07,8,6).translate(F.x,F.y-.1,F.z),v,new Dt(["#ffb040","#ff5030","#ffd880","#60b0ff"][O%4]).multiplyScalar(3))}for(let[O,F]of[[-24,-9],[-24,9],[-12,-10],[-12,10],[4,-11],[4,11]]){let X=t.satt(In+O,F),H=new Pt().setPosition(X.x,X.y,X.z);n.lagg("metall",new Ue(.13,.11,.12,14).translate(0,.06,0),H,"#b8bcc0"),n.lagg("ljus",new Sr(.07,.32,8).translate(0,.28,0),H,new Dt("#ff9a30").multiplyScalar(4)),Hp.push(x("#ff8a30",1.6,ve(X.x,X.y+.3,X.z),.9))}}n.klar(i,c);let A=new Ja,S=new qe;{let _=n.l;n.l={},M(s,"#c7641c",{epa:1,ljus:1}),n.klar(S,c),n.l=_}for(let _ of[-.62,.62]){let m=x("#ffe2ae",2.4,ve(2.4,.7,_),.8);S.add(m)}i.add(S);let R=t.snogubbar.map((_,m)=>{let v=new Ja,T=new qe,b=(L,C)=>{let D=new wr(L,3),z=D.attributes.position;for(let O=0;O<z.count;O++){let F=1+Math.sin(z.getX(O)*19)*Math.cos(z.getY(O)*17+z.getZ(O)*15)*.018;z.setXYZ(O,z.getX(O)*F,z.getY(O)*F*.94,z.getZ(O)*F)}return new jt().copy(Fp(D,2)).translate(0,C,0)};v.lagg("sno",b(.5,.36),null,h),v.lagg("sno",b(.37,1),null,h),v.lagg("sno",b(.26,1.5),null,h),v.lagg("slat",new Sr(.045,.32,8).rotateX(-Math.PI/2).translate(0,1.5,-.38),null,"#ff7a1a");for(let L of[-.09,.09])v.lagg("slat",new Fe(.03,8,6).translate(L,1.58,-.23),null,"#111111");for(let L of[.88,1.04,1.18])v.lagg("slat",new Fe(.032,8,6).translate(0,L,-.36),null,"#111111");let P=["#b3192a","#1f5f8f","#d99a1c","#2f6b4f"][m%4];v.lagg("slat",new Ki(.24,.065,8,20).rotateX(Math.PI/2).translate(0,1.28,0),null,P),v.lagg("slat",ne(.12,.42,.05,.16,1.08,-.33),null,P),v.lagg("slat",new Fe(.27,16,8,0,zn,0,1.45).translate(0,1.55,.01),null,P),v.lagg("sno",new Fe(.075,10,8).translate(0,1.86,.01),null,"#ffffff");for(let L of[-1,1])v.lagg("slat",new Ue(.015,.024,.75,5).rotateZ(L*1.1).translate(L*.62,1.18,0),null,"#4a3524");return v.klar(T,c),T.position.set(_.x,_.y,_.z),T.rotation.y=_.v+(Pe()-.5)*.8,i.add(T),T});return{M:c,epa:S,gub:R,rok:d,glod:y,glodar:x,eldar:Hp}}var Hp=[];function Ru(i,t="#c8141f"){let e=new qe,n=l=>new Ce(l),s=(l,c,h=0,u=0,p=0)=>{let f=new ee(l,c);return f.position.set(h,u,p),f.castShadow=!0,f.receiveShadow=!0,e.add(f),f},r=n({color:"#b5793e",roughness:.55}),a=n({color:"#50565c",roughness:.35,metalness:.85}),o=n({color:t,roughness:.32,side:sn,envMapIntensity:1.2});if(i==="pulka"){let h=new jt,u=[],p=[];for(let d=0;d<=28;d++)for(let y=0;y<=24;y++){let x=y/24*2-1,g=d/28*2-1,M=Math.abs(x),A=Math.abs(g),S=Math.max(Math.pow(M,5),Math.pow(A,9)),R=1-.22*Math.pow(A,5);u.push(x*.33*R*(g>0?1:1.04),.03+S*.17+(g>.55?Math.pow((g-.55)/.45,2)*.13:0)-.018*Math.cos(x*Math.PI*3)*(1-S),g*.62)}for(let d=0;d<28;d++)for(let y=0;y<24;y++){let x=d*25+y;p.push(x,x+24+1,x+1,x+1,x+24+1,x+24+2)}h.setAttribute("position",new Ut(u,3)),h.setIndex(p),h.computeVertexNormals(),s(h,o);let f=[];for(let d=0;d<=60;d++){let y=d/60*zn,x=Math.sign(Math.cos(y))*Math.pow(Math.abs(Math.cos(y)),.32),g=Math.sign(Math.sin(y))*Math.pow(Math.abs(Math.sin(y)),.32);f.push(ve(x*.33*(1-.22*Math.pow(Math.abs(g),5)),.2+(g>.55?Math.pow((g-.55)/.45,2)*.13:0),g*.62))}s(new Wn(new On(f,!0),90,.018,8,!0),o),e.userData.sits=.06}if(i==="kalke"){for(let l of[-1,1]){let c=new On([ve(l*.23,.02,-.62),ve(l*.23,.015,.35),ve(l*.23,.06,.6),ve(l*.22,.2,.78),ve(l*.2,.34,.74)]);s(new Wn(c,40,.02,8),a);let h=new On([ve(l*.23,.055,-.62),ve(l*.23,.05,.33),ve(l*.23,.1,.57),ve(l*.22,.23,.72),ve(l*.2,.33,.7)]);s(new Wn(h,30,.024,6),r);for(let u of[-.42,0,.36])s(new En(.035,.2,.05),r,l*.225,.15,u)}for(let l of[-.42,0,.36])s(new En(.5,.035,.06),r,0,.24,l);for(let l=0;l<5;l++)s(new En(.085,.024,1.12),r,(l-2)*.105,.27,-.06);s(new Ue(.018,.018,.44,8).rotateZ(Math.PI/2),r,0,.33,.72),e.userData.sits=.22}if(i==="ratt"){let l=n({color:"#17191c",roughness:.5});for(let[p,f,d]of[[-.24,-.32,.62],[.24,-.32,.62],[0,.48,.55]]){let y=new En(.11,.022,d,1,1,12),x=y.attributes.position;for(let A=0;A<x.count;A++){let S=x.getZ(A)/d+.5;S>.7&&x.setY(A,x.getY(A)+((S-.7)/.3)**2*.11)}y.computeVertexNormals();let g=new qe;g.position.set(p,.02,f),e.add(g);let M=new ee(y,f>0?o:l);M.castShadow=!0,g.add(M),f>0&&(e.userData.fram=g)}for(let p of[-1,1])s(new Wn(new On([ve(p*.24,.04,-.32),ve(p*.16,.2,-.3),ve(p*.1,.24,.1),ve(0,.26,.44)]),24,.018,8),a);s(new En(.34,.07,.52,2,1,6),l,0,.27,-.16),s(new En(.2,.14,.42),o,0,.29,.28);let c=new qe;c.position.set(0,.36,.4),c.rotation.x=-.95,e.add(c);let h=new ee(new Ki(.145,.016,8,28),l);h.position.z=.22,h.castShadow=!0,c.add(h);for(let p=0;p<3;p++){let f=new ee(new Ue(.01,.01,.145,6).translate(0,.07,0),l);f.position.z=.22,f.rotation.z=p*zn/3,c.add(f)}let u=new ee(new Ue(.016,.016,.42,8).rotateX(Math.PI/2),a);c.add(u),e.userData.ratt=h,e.userData.sits=.24}return e}function Pu(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=e.n,r=(g,M)=>{let A=new g(i.slice(n,n+s*M*g.BYTES_PER_ELEMENT));return n+=A.byteLength,A},a=r(Uint16Array,4),o=r(Int8Array,4),l=r(Int16Array,2),c=r(Uint8Array,4),h=r(Uint8Array,4),u=r(Uint8Array,4),p=new Uint32Array(i.slice(n,n+e.t*12)),f=new Float32Array(s*3);for(let g=0;g<s;g++)for(let M=0;M<3;M++)f[g*3+M]=e.lo[M]+a[g*4+M]/65535*(e.hi[M]-e.lo[M]);let d=new jt;d.setAttribute("position",new te(f,3)),d.setAttribute("normal",new te(o,4,!0));let y=new Float32Array(s*2);for(let g=0;g<y.length;g++)y[g]=l[g]/4096;d.setAttribute("uv",new te(y,2)),d.setAttribute("del",new te(c,4)),d.setAttribute("skinIndex",new te(h,4)),d.setAttribute("skinWeight",new te(u,4,!0)),d.setIndex(new te(p,1));let x=new Int8Array(s*3);for(let g=0;g<s;g++)for(let M=0;M<3;M++)x[g*3+M]=o[g*4+M];return d.setAttribute("normal",new te(x,3,!0)),d.boundingSphere=new Un(new U(0,.9,0),2),d.userData=e,d}var Uy=i=>{let t=new Dt(i);return new U(t.r,t.g,t.b)},Ls=[["#1d4f8f","#e8e4da","#22262e","#3a2f28","#c4382f","#c9a227","#c4382f","#e0b49a","#16181c","#ff9a3c","#f2ede2","#15171b"],["#c33a2a","#a32c20","#2d3b52","#22201f","#e9e4d8","#35543c","#f0ebe0","#c98f70","#22252a","#6fb7ff","#c33a2a","#17191d"],["#ffc414","#ffc414","#1f4f9c","#4a3527","#e8293a","#e8293a","#e8293a","#e6bfa6","#ececec","#ff6a4a","#fff4dc","#1b1c20"],["#2f6b4f","#24543e","#6b5a44","#2a2523","#8d3b2f","#d8d2c4","#8d3b2f","#8a5a41","#14161a","#ffc24a","#d8d2c4","#1a1b1e"],["#7a3f7d","#e6dcea","#1f2230","#3b3a40","#e6dcea","#4c8c9b","#4c8c9b","#d9a98d","#f4f4f4","#a77bff","#e6dcea","#191a1f"],["#d9d5cb","#c0522d","#3c4a5e","#5a4030","#c0522d","#8c2f39","#2c3e57","#e3b698","#202329","#58d0ff","#8c2f39","#25272c"]].map(i=>i.map(Uy)),Fy=[.52,.52,.72,.6,.95,.97,.97,.55,.45,.06,1,.4],Oy=`attribute vec4 del;flat varying float vD;varying float vS;varying vec2 vV;varying vec3 vB;
`;function By(i){let t=new Ce({color:16777215,roughness:1,metalness:0,envMapIntensity:1});return t.userData.pal={value:i},t.userData.vit={value:0},t.userData.fuzz={value:.35},t.onBeforeCompile=e=>{Object.assign(e.uniforms,t.userData),e.vertexShader=Oy+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=del.x;vS=del.y/255.;vV=uv;vB=position;`),e.fragmentShader=`float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}flat varying float vD;varying float vS;varying vec2 vV;varying vec3 vB;uniform vec3 pal[12];uniform float vit,fuzz;const float RF[12]=float[12](${Fy.map(n=>n.toFixed(2)).join()});
float hh(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float nn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}
float stick(vec2 q){q*=vec2(95.,80.);float r=floor(q.x);vec2 f=vec2(fract(q.x)-.5,fract(q.y+abs(fract(q.x)-.5)*1.1));return (1.-ss(.12,.5,abs(abs(f.x)-.24)*2.2))*(.45+.55*sin(f.y*3.1416));}
float tyg(vec2 q){return .5*nn(q*vec2(60.,110.))+.35*nn(q*vec2(170.,260.));}
float relief(vec2 q){int d=int(vD+.5);return d==5||d==6||d==4?stick(q)*1.0:d==10?nn(q*300.):tyg(q)*.45;}
`+e.fragmentShader.replace("#include <color_fragment>","int dl=int(vD+.5);float lod=ss(.012,.003,fwidth(vV.x)+fwidth(vV.y));vec3 kf=pal[dl];if(dl==0){float ok=ss(1.312,1.318,vB.y+.02*abs(vB.x));kf=mix(kf,pal[1],ok);float som=ss(.004,.0,abs(vB.y+.02*abs(vB.x)-1.315));kf*=1.-.5*som;float zx=abs(vB.x);if(vB.z>.05&&vB.y<1.45){kf=mix(kf,pal[11],ss(.0085,.0065,zx));kf+=.25*ss(.0035,.002,zx)*step(.5,fract(vB.y*170.));}}if(dl==3)kf=mix(pal[11],kf,ss(.034,.038,vB.y));float rl=relief(vV);if(dl==5||dl==6||dl==4)kf*=mix(.82,.62+.5*rl,lod);if(dl==5)kf=mix(kf,kf*.42,step(.62,fract(vB.y*9.)));if(dl==6&&vB.y<1.706)kf*=.86;kf*=.9+.2*nn(vV*9.+3.);float gra=dot(kf,vec3(.3,.6,.1));kf=mix(vec3(gra),kf,.84);if(dl==9)kf*=.55;diffuseColor.rgb=kf;").replace("#include <roughnessmap_fragment>","float roughnessFactor=RF[int(vD+.5)];").replace("#include <metalnessmap_fragment>","float metalnessFactor=int(vD+.5)==9?.85:0.;").replace("#include <normal_fragment_maps>",`{float e=.0011;float h0=relief(vV),hx=relief(vV+vec2(e,0.))-h0,hy=relief(vV+vec2(0.,e))-h0;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 ux=dFdx(vV),uy=dFdy(vV);float dt=ux.x*uy.y-ux.y*uy.x;float st=(int(vD+.5)>=4&&int(vD+.5)<=6?.0022:.0010)*ss(.012,.003,fwidth(vV.x)+fwidth(vV.y));if(abs(dt)>1e-12){vec3 T=normalize((px*uy.y-py*ux.y)*sign(dt)),B=normalize((py*ux.x-px*uy.x)*sign(dt));normal=normalize(normal-(T*hx+B*hy)/e*st);}}
float upp=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);float gr=.6*nn(vV*46.+9.)+.4*nn(vV*140.);float puder=ss(.70,1.05,upp+.5*(gr-.5)+vit*.8)*.6+ss(.80-vit*1.1,.88-vit*1.1,gr)*.8+ss(.28,.02,vB.y)*ss(.42,.62,gr)*.6;puder*=step(vD,8.5)*(vD>6.5&&vD<7.5?0.:1.);puder=clamp(puder,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.95),puder);roughnessFactor=mix(roughnessFactor,.8,puder);`).replace("#include <aomap_fragment>","float ao=mix(vS,1.,.12);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao*ao;reflectedLight.directDiffuse*=mix(ao,1.,.4);float kant=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);int dk=int(vD+.5);if(dk==4||dk==5||dk==6||dk==10)reflectedLight.indirectDiffuse+=pal[dk]*kant*.16*fuzz;")},t}var ci=()=>({hy:0,hz:0,h:[0,0,0],r:[0,0,0],b:[0,0,0],n:[0,0,0],av:[-.2,0,-.5],fv:.7,ah:[-.2,0,.5],fh:.7,lv:[0,0,.03],kv:.06,lh:[0,0,-.03],kh:.06,tv:0,th:0}),Ds={star:i=>({...ci(),hy:Math.sin(i*2.2)*.008,b:[.05,Math.sin(i*.8)*.08,0],n:[.02,Math.sin(i*.6)*.25,0],av:[-.35,0,-.45],fv:1.1,ah:[-.35,0,.45],fh:1.1}),spring:(i,t=1)=>{let e=i,n=Math.sin(e),s=Math.cos(e),r=a=>.25+1.25*Math.max(0,a)**1.2;return{...ci(),hy:-.05+Math.abs(s)*.055*t,h:[.16,n*.14,0],r:[.08,-n*.12,0],b:[.06,-n*.22,0],n:[-.22,n*.1,0],lv:[-.28-n*.78*t,0,.02],kv:r(s)*t,lh:[-.28+n*.78*t,0,-.02],kh:r(-s)*t,av:[-.15+n*.85,0,-.42],fv:1.55,ah:[-.15-n*.85,0,.42],fh:1.55,tv:-.1,th:-.1}},huk:i=>({...ci(),hy:-.5,hz:-.08,h:[.35,0,0],r:[.3,0,0],b:[.28,0,0],n:[-.55,Math.sin(i*1.3)*.2,0],lv:[-1.95,0,.22],kv:2.25,lh:[-1.95,0,-.22],kh:2.25,tv:-.15,th:-.15,av:[-1,0,-.55],fv:1.2+Math.sin(i*9)*.12,ah:[-1,0,.55],fh:1.2+Math.cos(i*9)*.12}),sats:()=>({...ci(),hy:-.06,h:[-.05,-.45,0],r:[-.1,-.25,0],b:[-.12,-.5,.1],n:[0,.95,0],ah:[-2,.3,-1.05],fh:1.75,av:[-1.45,.2,-.35],fv:.35,lv:[-.5,0,.1],kv:.35,lh:[.25,0,-.15],kh:.5}),slapp:()=>({...ci(),hy:-.09,h:[.22,.35,0],r:[.2,.25,0],b:[.28,.5,-.1],n:[-.4,-.8,0],ah:[-1.15,-.2,-.05],fh:.25,av:[.5,0,-.7],fv:1,lv:[-.65,0,.05],kv:.65,lh:[.45,0,-.1],kh:.35,th:.5}),fall:i=>({...ci(),hy:-.74,hz:-.35,h:[-1.42,.1,0],r:[.12,0,0],b:[.15,0,0],n:[.35,.2,0],av:[-.3,0,.75],fv:.5,ah:[-.4,0,-.8],fh:.7,lv:[-.55,0,.3],kv:.9+.2*Math.sin(i*14),lh:[-.25,0,-.25],kh:.4}),sitt:i=>({...ci(),hy:-.72,hz:-.2,h:[-.15,0,0],r:[.15,0,0],b:[.1,Math.sin(i*9)*.1,0],n:[0,Math.sin(i*9)*.35,0],lv:[-1.45,0,.22],kv:.5,lh:[-1.4,0,-.24],kh:.35,av:[-.3,0,-.2],fv:.5,ah:[-1.6,0,.1],fh:1.8}),jubel:i=>({...ci(),hy:Math.abs(Math.sin(i*7))*.14,av:[-.2,0,1.75],fv:.5,ah:[-.2,0,-1.75],fh:.5,n:[-.25,0,0],lv:[-.2,0,.1],kv:.4,lh:[-.2,0,-.1],kh:.4}),vink:i=>({...ci(),ah:[-.2,0,-1.7+Math.sin(i*10)*.25],fh:.6,n:[0,.1,0]})},zy=new U(-.766,-.643,0).normalize(),ky=new U(-.766,.643,0).normalize(),Tb=new Mn,Gy=new Nn,Vy=Object.keys(ci()),Xp=[["#5b3a22","kort"],["#e9bd62","flator"],["#d9903a","svans"],["#8a4a24","kort"],["#c9793a","flata"],["#e2c078","kort"]],Hy={},as=null;function Wy(){if(as)return as;let i=document.createElement("canvas");i.width=256,i.height=256;let t=i.getContext("2d");t.fillStyle="#c8c8c8",t.fillRect(0,0,256,256);for(let e=0;e<900;e++){let n=Math.random()*256,s=120+Math.random()*135,r=(Math.random()-.5)*16;t.strokeStyle=`rgba(${s|0},${s|0},${s|0},.55)`,t.lineWidth=.8+Math.random()*2.2,t.beginPath(),t.moveTo(n,-5),t.bezierCurveTo(n+r,80,n-r,170,n+r*.6,262),t.stroke()}return as=new Fi(i),as.colorSpace=He,as.wrapS=as.wrapT=Dn,as.anisotropy=4,as}function wc(i,t,e,n,s,r,a){let o=new Fe(1,30,20),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=Math.atan2(l.getX(c),l.getZ(c)),u=1+(a?.035*Math.sin(h*13+l.getY(c)*2.2)+.02*Math.sin(h*29):0);l.setXYZ(c,l.getX(c)*i*u+n,l.getY(c)*t+s,l.getZ(c)*e*u+r)}return o.computeVertexNormals(),o}function Cu(i,t){let e=new On(i.map(a=>new U(...a))),n=new Wn(e,40,1,10),s=n.attributes.position,r=11;for(let a=0;a<=40;a++){let o=e.getPointAt(a/40),l=a/40,c=t*(.62+.42*Math.abs(Math.sin(l*Math.PI*4.5)))*(1-.35*l);for(let h=0;h<r;h++){let u=a*r+h;s.setXYZ(u,o.x+(s.getX(u)-o.x)*c,o.y+(s.getY(u)-o.y)*c,o.z+(s.getZ(u)-o.z)*c)}}return n.computeVertexNormals(),n}function Xy(i,t,e){let[n,s]=Xp[e%Xp.length],r=t.huvud,a=t.nacke,o=new Dt().setRGB(...Ls[e%6][7].toArray?Ls[e%6][7].toArray():Ls[e%6][7]),l=(d,y,x,g)=>{let M=new ee(d,y);return M.position.set(-g[0],-g[1],-g[2]),i.B[x].add(M),M},c=new Ce({color:n,map:Wy(),roughness:.62,envMapIntensity:.8}),h=new Ce({color:o,roughness:.6}),u=Hy;if(u.skalle||(u.skalle=wc(.088,.112,.09,0,1.652,-.022,0)),u.nacke||(u.nacke=new Ue(.052,.062,.2,18).translate(0,1.515,-.022)),u.kort||(u.kort=wc(.099,.098,.094,0,1.64,-.044,1)),u.lang||(u.lang=wc(.103,.125,.098,0,1.622,-.046,1)),u.ora||(u.ora=wc(.012,.024,.017,0,0,0,0)),l(u.skalle,h,"huvud",r),l(u.nacke,h,"nacke",a),l(s==="kort"?u.kort:u.lang,c,"huvud",r),s==="kort")for(let d of[-1,1]){let y=l(u.ora,h,"huvud",r);y.position.x+=d*.098,y.position.y+=1.622,y.position.z+=.012}let p=new Ce({color:"#c8283a",roughness:.6}),f=(d,y,x)=>{let g=l(u.snodd||(u.snodd=new Ki(.017,.008,8,16).rotateX(Math.PI/2)),p,"huvud",r);g.position.x+=d,g.position.y+=y,g.position.z+=x};if(s==="flator")for(let d of[-1,1]){let y="fl"+d;l(u[y]||(u[y]=Cu([[d*.072,1.595,-.085],[d*.118,1.575,-.15],[d*.152,1.515,-.215],[d*.16,1.42,-.245]],.03)),c,"huvud",r),f(d*.16,1.437,-.242)}s==="flata"&&(l(u.en||(u.en=Cu([[0,1.595,-.12],[.004,1.565,-.195],[0,1.49,-.25],[-.004,1.38,-.27]],.035)),c,"huvud",r),f(-.004,1.4,-.268)),s==="svans"&&(l(u.sv||(u.sv=Cu([[0,1.615,-.12],[0,1.62,-.195],[.01,1.55,-.25],[.014,1.44,-.262]],.036)),c,"huvud",r),f(0,1.608,-.145))}var Ka=class{constructor(t,e,n,s=1){let r=t.userData,a={},o={rygg:"hoft",brost:"rygg",nacke:"brost",huvud:"nacke",overarmV:"brost",underarmV:"overarmV",handV:"underarmV",overarmH:"brost",underarmH:"overarmH",handH:"underarmH",larV:"hoft",vadV:"larV",fotV:"vadV",larH:"hoft",vadH:"larH",fotH:"vadH"},l=r.ben.map(h=>{let u=new vr;return u.name=h,a[h]=u});for(let h of r.ben){let u=o[h],p=r.leder[h],f=u?r.leder[u]:[0,0,0];a[h].position.set(p[0]-f[0],p[1]-f[1],p[2]-f[2]),u&&a[u].add(a[h])}this.B=a,this.h0=a.hoft.position.y,this.rot=new qe,this.rot.add(a.hoft),this.rot.updateMatrixWorld(!0);let c=new ma(l);this.mat=By(n),this.m=[t,e].map(h=>{let u=new ys(h,this.mat);return u.frustumCulled=!1,u.bind(c,new Pt),this.rot.add(u),u}),a.huvud.scale.setScalar(1.13),this.rot.scale.setScalar(s),this.skala=s,Xy(this,r.leder,Math.max(0,Ls.indexOf(n))),this.p=ci(),this.hand=new U,this.huvud=new U,this.brost=new U,this.hoft=new U,this.kna=new U}klader(t){this.mat.userData.pal.value=t}mot(t,e){let n=this.p;for(let s of Vy)if(typeof t[s]=="number")n[s]+=(t[s]-n[s])*e;else for(let r=0;r<3;r++)n[s][r]+=(t[s][r]-n[s][r])*e}klar(t){let{B:e,p:n}=this,s=(r,a)=>r.quaternion.setFromEuler(Gy.set(a[0],a[1],a[2]));e.hoft.position.set(0,this.h0+n.hy,n.hz),s(e.hoft,n.h),s(e.rygg,n.r),s(e.brost,n.b),s(e.nacke,n.n.map(r=>r*.4)),s(e.huvud,n.n.map(r=>r*.6)),s(e.overarmV,n.av),s(e.overarmH,n.ah),e.underarmV.quaternion.setFromAxisAngle(zy,n.fv),e.underarmH.quaternion.setFromAxisAngle(ky,n.fh),s(e.larV,n.lv),s(e.larH,n.lh),s(e.vadV,[n.kv,0,0]),s(e.vadH,[n.kh,0,0]),s(e.fotV,[n.tv-Math.min(.5,n.kv*.15),0,0]),s(e.fotH,[n.th-Math.min(.5,n.kh*.15),0,0]),this.m[0].visible=t<13,this.m[1].visible=t>=13,this.rot.updateMatrixWorld(!0),this.hand.set(-.62,.9,.03).applyMatrix4(Iu.multiplyMatrices(e.handH.matrixWorld,this.inv("handH"))),this.huvud.set(0,1.64,.02).applyMatrix4(Iu.multiplyMatrices(e.huvud.matrixWorld,this.inv("huvud"))),this.brost.set(0,1.28,.02).applyMatrix4(Iu.multiplyMatrices(e.brost.matrixWorld,this.inv("brost"))),this.hoft.setFromMatrixPosition(e.hoft.matrixWorld),this.kna.setFromMatrixPosition(e.vadV.matrixWorld).add(qy.setFromMatrixPosition(e.vadH.matrixWorld)).multiplyScalar(.5)}inv(t){let e=this.m[0].skeleton;return e.boneInverses[e.bones.indexOf(this.B[t])]}},Iu=new Pt,qy=new U;var ye,ls,qp,Yp,Zp,$p,Ac,Jp=!0;function Or(){if(ye){ye.state!=="running"&&ye.resume();return}try{ye=new(window.AudioContext||window.webkitAudioContext);let i=ye.createDynamicsCompressor();i.connect(ye.destination),ls=ye.createGain(),ls.gain.value=Jp?.9:0,ls.connect(i),Ac=ye.createBuffer(1,ye.sampleRate*3,ye.sampleRate);let t=Ac.getChannelData(0),e=0;for(let s=0;s<t.length;s++){let r=Math.random()*2-1;e=e*.96+r*.04,t[s]=r*.45+e*2.2}let n=(s,r,a)=>{let o=ye.createBufferSource();o.buffer=Ac,o.loop=!0;let l=ye.createBiquadFilter();l.type=s,l.frequency.value=r,l.Q.value=a;let c=ye.createGain();return c.gain.value=0,o.connect(l),l.connect(c),c.connect(ls),o.start(0,Math.random()*2),[c,l]};[qp,Zp]=n("bandpass",900,.7),[Yp,$p]=n("lowpass",400,.4)}catch{ye=null}}var Du=i=>{Jp=i,ls&&ls.gain.setTargetAtTime(i?.9:0,ye.currentTime,.04)},Kp=i=>{ye&&(i?ye.suspend():ye.resume())};function Ec(i,t,e,n){if(!ye)return;let s=ye.currentTime,r=Math.min(1,i/24);qp.gain.setTargetAtTime(t?r*(.16+Math.min(.4,e*.7))+n*r*.14:0,s,.05),Zp.frequency.setTargetAtTime(500+r*1500+e*1200-n*500,s,.06),Yp.gain.setTargetAtTime(r*r*.42,s,.12),$p.frequency.setTargetAtTime(220+r*900,s,.15)}function os(i,t,e,n,s="sine",r){let a=ye.createOscillator(),o=ye.createGain();a.type=s,a.frequency.setValueAtTime(i,t),r&&a.frequency.exponentialRampToValueAtTime(r,t+e),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(n,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+e),a.connect(o),o.connect(ls),a.start(t),a.stop(t+e+.03)}function ja(i,t,e,n,s="lowpass",r){let a=ye.createBufferSource(),o=ye.createBiquadFilter(),l=ye.createGain();a.buffer=Ac,o.type=s,o.frequency.setValueAtTime(n,i),r&&o.frequency.exponentialRampToValueAtTime(r,i+t),l.gain.setValueAtTime(e,i),l.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(o),o.connect(l),l.connect(ls),a.start(i,Math.random()*2),a.stop(i+t+.03)}var Lu=(i,t,e=.14)=>{let n=440*2**((i-69)/12);os(n,t,1.2,e),os(n*2.76,t,.5,e*.3),os(n*5.4,t,.2,e*.15)};function $n(i,t=0){if(!ye||ye.state!=="running")return;let e=ye.currentTime;if(i==="duns"){let n=Math.min(1,t/9);os(110,e,.22,.3+.4*n,"sine",42),ja(e,.28+.25*n,.3+.5*n,1400,"lowpass",220)}if(i==="krock"){os(90,e,.4,.7,"sine",32),ja(e,.7,.9,2600,"lowpass",160);for(let n=0;n<3;n++)ja(e+.3+n*.28,.2,.35-n*.08,900,"lowpass",200)}if(i==="puff"&&ja(e,.4,.7,2200,"lowpass",260),i==="poang"&&Lu(84+t*2,e,.09),i==="nara"&&ja(e,.3,.5,500,"bandpass",2600),i==="pip"&&os(t?1046:523,e,t?.5:.16,.16,"triangle"),i==="knapp"&&os(660,e,.06,.07,"triangle"),i==="tut")for(let n of[349,440])os(n,e,.5,.09,"sawtooth");i==="mal"&&[72,76,79,84,79,84,88].forEach((n,s)=>Lu(n,e+s*.13,.15)),i==="mal2"&&[72,74,76,72].forEach((n,s)=>Lu(n,e+s*.17,.12))}var ie=i=>document.getElementById(i),ks=document.body,Hi=matchMedia("(pointer:coarse)").matches,rm=matchMedia("(prefers-reduced-motion:reduce)").matches,we={don:"ratt",ljud:!0,tid:{},poang:0};try{we={...we,...JSON.parse(localStorage.getItem("pulkabacken")||"{}")}}catch{}var qu=()=>{try{localStorage.setItem("pulkabacken",JSON.stringify(we))}catch{}};Du(we.ljud);Hi&&ks.classList.add("tum");var to=i=>i.toFixed(1).replace(".",","),Gn;try{Gn=new vc({canvas:ie("duk"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(i){throw ie("laddtxt").textContent="Spelet beh\xF6ver 3D-grafik (WebGL), och den verkar vara avst\xE4ngd h\xE4r.",i}Gn.toneMapping=Xn;Gn.outputColorSpace=vs;Gn.shadowMap.enabled=!0;Gn.shadowMap.type=Ts;Gn.info.autoReset=!1;var cn=new si,Ie=new yn(60,1,.15,4e3);cn.fog=new fa(16777215,1,2);var Yu=new Tc(Gn,2),Ic=1,xn=new bs(new Dt(1,.975,.9),7);cn.add(xn,xn.target);xn.castShadow=!0;xn.shadow.mapSize.set(Hi?1536:3072,Hi?1024:1536);Object.assign(xn.shadow.camera,{left:-66,right:66,top:44,bottom:-34,near:1,far:420});xn.shadow.bias=-6e-4;xn.shadow.normalBias=.035;xn.shadow.radius=1.1;var fi=U,Fu=new fi(0,1,0),An=new fi,kn=new fi,hi=new fi,jp=new Pt,Br=new Mn,zr=new Mn,Vi,Ou,io,Zu,Uc,Le,be,Bt="laddar",on=0,Wr=0,hs=0,Pc=0,ui=1,Gs=0,am=0,Rc=0,so=0,Us=0,Lc=0,Fc=0,Qp=0,Fs=0,om=0,Dc=0,Bu=-1,zs=0,cs=()=>new Promise(i=>setTimeout(i,0)),Ns=i=>{ie("stapel").style.width=i*100+"%"},Oc=class{constructor(t,e,n,s){this.g=new qe,cn.add(this.g),this.fig=new Ka(Zu,Uc,Ls[t]),this.fig.fig=1,cn.add(this.fig.rot),this.skala=s,this.fig.rot.scale.setScalar(s);for(let r of this.fig.m)r.castShadow=r.receiveShadow=!0;this.fig.m[0].castShadow=!1,this.skugg=new ys(Uc,new $i({colorWrite:!1,depthWrite:!1})),this.skugg.bind(this.fig.m[0].skeleton,new Pt),this.skugg.castShadow=!0,this.skugg.frustumCulled=!1,this.fig.rot.add(this.skugg),this.farg=n,this.byt(e),this.vit=0,this.luta=0,this.fl=new fi,this.fp=new fi,this.spar=new zu,this.fas=Math.random()*6}byt(t){this.don&&this.g.remove(this.don),this.typ=t,this.don=Ru(t,this.farg),this.g.add(this.don)}bas(t){An.set(...t.n),kn.set(Math.sin(t.gir),0,Math.cos(t.gir)),kn.addScaledVector(An,-kn.dot(An)).normalize(),hi.crossVectors(An,kn),jp.makeBasis(hi,An,kn),Br.setFromRotationMatrix(jp)}rita(t,e,n,s){this.bas(t),this.luta+=(-t.lut*.3-_e(t.slir,-.6,.6)*.25-this.luta)*Math.min(1,e*9),zr.setFromAxisAngle(new fi(0,0,1),-this.luta*.45),Br.multiply(zr),this.g.position.set(t.x,t.y+.01,t.z),this.g.quaternion.copy(Br);let r=this.don.userData,a=this.fig,o=_e(t.lut,-1,1);r.fram&&(r.fram.rotation.y=-o*.45),r.ratt&&(r.ratt.parent.rotation.z=o*.7),this.vit+=((t.vurpa>0?.85:0)-this.vit)*Math.min(1,e*(t.vurpa>0?5:.35)),a.mat.userData.vit.value=this.vit;let l=Math.sin(on*13+this.fas)*.02*_e(t.fart/12,0,1);if(t.vurpa>0){let h=1.9-t.vurpa,u=Math.max(0,Math.sin(Math.min(1,h/.75)*Math.PI))*1.5;a.mot({...Ds.fall(on*1.4),av:[-1.2+Math.sin(on*9)*.6,0,.9],ah:[-1.2-Math.sin(on*8)*.6,0,-.9]},Math.min(1,e*10));let p=Math.min(h,1.3)*5.4;a.rot.position.set(t.x,t.y+.25+u,t.z),zr.setFromAxisAngle(new fi(1,0,0),p),a.rot.quaternion.copy(Br).multiply(zr);let f=Math.min(1,h*1.2)*3;this.g.position.x+=Math.sin(t.gir+.5)*f,this.g.position.z+=Math.cos(t.gir+.5)*f,this.g.position.y=an(this.g.position.x,this.g.position.z,...Object.values(Zn(this.g.position.x,this.g.position.z,t.s)))+.1+u*.4,zr.setFromEuler(new Nn(h*2.2*(1-h*.25),h*3,Math.min(1,h)*2.6)),this.g.quaternion.multiply(zr),a.klar(t.kd||3);return}let c={hy:-.72,hz:0,h:[-.32-(n?.38:0)+l,0,-this.luta*.55],r:[.16+(n?.05:0),o*.12,-this.luta*.35],b:[.16+(n?.1:0),o*.2,-this.luta*.2],n:[.12+(n?.34:0),-o*.35,this.luta*.7],lv:[-1.3,0,.13],kv:.62,lh:[-1.3,0,-.13],kh:.62,tv:.05,th:.05,av:[-.3,0,-.56],fv:.42,ah:[-.3,0,.56],fh:.42};if(this.typ==="ratt"&&Object.assign(c,{av:[-.86-o*.16,0,-.7],fv:.62,ah:[-.86+o*.16,0,.7],fh:.62}),this.typ==="kalke"&&Object.assign(c,{av:[-.55,0,-.62],ah:[-.55,0,.62],fv:.5,fh:.5}),!t.mark&&t.luft>.12){let h=Math.min(1,t.luft*2.4),u=Math.sin(on*11)*.16;c.lv=[-1.3-.15*h,0,.13+.28*h],c.lh=[-1.3-.15*h,0,-.13-.28*h],this.typ!=="ratt"&&(c.ah=[-.4,0,.42-1.9*h+u]),c.h[0]+=.12*h}else if(Math.abs(t.slir)>.16&&this.typ!=="ratt"){let h=Math.sign(t.slir),u=_e(Math.abs(t.slir)*2,0,1);h>0?c.av=[-.3,0,-.42+1.25*u]:c.ah=[-.3,0,.42-1.25*u],h>0?c.lv=[-1.05,0,.13+.3*u]:c.lh=[-1.05,0,-.13-.3*u]}if(s){let h=Math.sin(on*9)*.2;c.av=[-.2,0,1.75+h],c.ah=[-.2,0,-1.75+h],c.n=[-.25,0,0],c.h[0]=-.1}a.mot(c,Math.min(1,e*12)),this.don.position.y=0,An.set(0,r.sits-.115,this.typ==="ratt"?-.24:this.typ==="kalke"?-.22:-.26).applyQuaternion(Br),a.rot.position.copy(this.g.position).add(An),a.rot.quaternion.copy(Br),a.klar(t.kd||3),this.spar.lagg(t,this.typ)}},lm,zu=class{constructor(){let t=this.n=420;this.p=new Float32Array(t*2*3),this.u=new Float32Array(t*2*2);let e=[];for(let s=0;s<t-1;s++)e.push(s*2,s*2+2,s*2+1,s*2+1,s*2+2,s*2+3);let n=this.g=new jt;n.setAttribute("position",new te(this.p,3)),n.setAttribute("uv",new te(this.u,2)),n.setIndex(e),this.m=new ee(n,lm),this.m.frustumCulled=!1,this.m.renderOrder=1,cn.add(this.m),this.tom()}tom(){this.k=[],this.g.setDrawRange(0,0)}lagg(t,e){let n=this.k[this.k.length-1];if(n&&Math.hypot(t.x-n.x,t.z-n.z)<.45)return;let s=e==="pulka"?.33:.29,r=Math.atan2(t.vx,t.vz)||t.gir,a=Math.cos(r),o=-Math.sin(r),l=c=>{let h=t.x+a*s*c,u=t.z+o*s*c,p=Zn(h,u,t.s);return[h,an(h,u,p.s,p.d)+.022,u]};this.k.push({x:t.x,z:t.z,l:l(-1),r:l(1),o:t.mark?1:0}),this.k.length>this.n&&this.k.shift(),this.k.forEach((c,h)=>{this.p.set(c.l,h*6),this.p.set(c.r,h*6+3),this.u.set([0,c.o,1,c.o],h*4)}),this.g.attributes.position.needsUpdate=this.g.attributes.uv.needsUpdate=!0,this.g.setDrawRange(0,(this.k.length-1)*6)}},eo=1800,wn={p:new Float32Array(eo*3),v:new Float32Array(eo*3),l:new Float32Array(eo*4),i:0},Os,Bs;function cm(i,t,e,n,s,r,a,o){let l=wn.i=(wn.i+1)%eo;wn.p.set([i,t,e],l*3),wn.v.set([n,s,r],l*3),wn.l.set([o,o,a,Math.random()],l*4)}function Zy(){let i=new jt;i.setAttribute("position",new te(wn.p,3)),i.setAttribute("l",new te(wn.l,4)),Os=new Mr(i,new ze({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 l;uniform float h;varying float a,k;varying vec3 d;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float t=1.-l.x/max(l.y,.01);a=l.x>0.?(1.-t)*smoothstep(0.,.08,t):0.;k=l.w;d=position-cameraPosition;gl_Position=projectionMatrix*m;gl_PointSize=l.x>0.?clamp(l.z*(.5+t*1.7)*h/-m.z,1.,h*.4):0.;}",fragmentShader:ss+"varying float a,k;varying vec3 d;void main(){vec2 p=gl_PointCoord-.5;float r=length(p),q=smoothstep(.5,.0,r);q*=q;if(q*a<.004)discard;float l=length(d),m=pow(max(dot(d/l,SOL),0.),3.);vec3 c=mix(vec3(.95,1.05,1.2),vec3(2.4,2.35,2.2),.25+.75*m);gl_FragColor=vec4(mix(c,disfarg(d/l),dismangd(l)),q*a*(.28+.3*k));}"})),Os.frustumCulled=!1,Os.renderOrder=5,cn.add(Os);let t=Hi?700:1600,e=new Float32Array(t*3);for(let s=0;s<e.length;s++)e[s]=Math.random();let n=new jt;n.setAttribute("position",new te(e,3)),Bs=new Mr(n,new ze({transparent:!0,depthWrite:!1,blending:As,uniforms:{h:{value:800},t:{value:0},c:{value:new fi}},vertexShader:"uniform float h,t;uniform vec3 c;varying float a;varying vec3 d;void main(){vec3 L=vec3(26.,11.,34.),p=position*L+vec3(sin(t*.7+position.y*40.)*.4,-t*(.35+.5*position.x),t*.3);p=mod(p-c+L*.5,L)-L*.5+c;d=p-c;vec4 m=viewMatrix*vec4(p,1.);float tw=pow(.5+.5*sin(t*(3.+9.*position.z)+position.x*90.),7.);a=(.18+1.5*tw)*smoothstep(16.,9.,length(d))*smoothstep(.6,2.,length(d));gl_Position=projectionMatrix*m;gl_PointSize=clamp(.024*h/-m.z,1.,6.);}",fragmentShader:ss+"varying float a;varying vec3 d;void main(){float r=length(gl_PointCoord-.5);float m=pow(max(dot(normalize(d),SOL),0.),4.);gl_FragColor=vec4(vec3(1.5,1.5,1.45)*(.25+1.2*m)*a*smoothstep(.5,.1,r),1.);}"})),Bs.frustumCulled=!1,Bs.renderOrder=6,cn.add(Bs)}function $y(i){for(let t=0;t<eo;t++){if(wn.l[t*4]<=0)continue;wn.l[t*4]-=i;let e=Math.exp(-i*1.6);wn.v[t*3]*=e,wn.v[t*3+2]*=e,wn.v[t*3+1]=wn.v[t*3+1]*e-2.6*i;for(let n=0;n<3;n++)wn.p[t*3+n]+=wn.v[t*3+n]*i}Os.geometry.attributes.position.needsUpdate=Os.geometry.attributes.l.needsUpdate=!0}var Qa=(i,t,e,n,s,r=.5,a=0,o=0)=>{for(let l=0;l<n;l++){let c=Math.random()*6.28,h=Math.random();cm(i+Math.cos(c)*.3,t+.1+h*.4,e+Math.sin(c)*.3,a*.6+Math.cos(c)*s*(.4+h),s*(.3+Math.random()*.9),o*.6+Math.sin(c)*s*(.4+h),r*(.5+Math.random()),.5+Math.random()*.9)}};function tm(i,t,e=1){let n=Math.hypot(i.vx,i.vz);if(!i.mark||n<3||i.vurpa>0)return;let s=Math.abs(i.slir),r=_e((Math.abs(i.d)-We(i.s)+1)/2,0,1),a=(n*.5+s*n*7+r*n*2.6+Math.abs(i.lut)*n*.7)*t*e*7,o=Math.sign(i.slir)||Math.sign(-i.lut)||1,l=Math.floor(a+Math.random());for(;l-- >0;){let c=s>.1?o:Math.random()<.5?-1:1,h=Math.sin(i.gir),u=Math.cos(i.gir),p=-u*c,f=h*c,d=Math.random();cm(i.x+p*.3-h*(d*.7),i.y+.05,i.z+f*.3-u*(d*.7),i.vx*.45+p*(1+s*5)*(.4+d),.7+Math.random()*(1+s*4.5+r*1.6),i.vz*.45+f*(1+s*5)*(.4+d),.08+Math.random()*Math.random()*(.34+s*.8+r*.4),.35+Math.random()*(.5+s*.6))}}var ku=class{constructor(t,e){Object.assign(this,t),this.fig=new Ka(Zu,Uc,Ls[[1,3,4,5,3,1,4][e%7]]),this.sk=.66+e*37%10*.017,this.fig.rot.scale.setScalar(this.sk);for(let n of this.fig.m)n.castShadow=!0;cn.add(this.fig.rot),this.s0=t.s,this.hopp=0,t.gar&&(this.pulka=Ru("pulka",["#c8141f","#1c62b8","#e0a01a","#2f8a4c"][e%4]),this.pulka.scale.setScalar(.85),cn.add(this.pulka))}nolla(){this.s=this.s0,this.d=this.d0,this.hopp=0,this.radd=0}rita(t){let e=Math.abs(this.s-Le.a.s),n=e<130&&this.s>Le.a.s-25;if(this.fig.rot.visible=n,this.pulka&&(this.pulka.visible=n),this.gar&&Bt!=="paus"&&(this.s-=.8*t*(this.hopp>0?0:1)),!n)return;let s=Le.a,r=s.fart;this.gar&&!this.radd&&r>6&&!s.vurpa&&this.s>s.s&&this.s-s.s<r*.62+1.5&&Math.abs(this.d-s.d)<1.9&&(this.radd=1,this.hopp=.55,this.hd=(this.d>=s.d?1:-1)*2.7,Gr("Oj! Se upp!",40)),this.hopp>0&&(this.hopp-=t,this.d+=this.hd*t/.55);let a=Tn(this.s,this.d),o=an(a.x,a.z,this.s,this.d),l=this.fig,c=this.hopp>0?Math.sin((1-this.hopp/.55)*Math.PI)*.7:0,h=Math.atan2(a.m.tx,a.m.tz);if(l.rot.position.set(a.x,o+c,a.z),this.gar){l.mot(this.hopp>0?Ds.jubel(on):{...Ds.spring(on*4.4+this.fas,.35),ah:[.75,0,.2],fh:.15},Math.min(1,t*12)),l.rot.rotation.set(0,h+Math.PI,0);let p=this.s+1.75*this.sk,f=Tn(p,this.d-.1),d=an(f.x,f.z,p,this.d-.1);this.pulka.position.set(f.x,d+.02,f.z),this.pulka.rotation.set(Math.atan2(o-d,1.7)*-1,h+Math.PI,0,"YXZ")}else{let p=s.s>this.s-45;l.mot(p?this.fas%2<1?Ds.jubel(on+this.fas):Ds.vink(on+this.fas):Ds.star(on+this.fas),Math.min(1,t*8)),l.rot.rotation.set(0,Math.atan2(s.x-a.x,s.z-a.z),0)}l.klar(e<7?6:30);let u=e<45;for(let p of l.m)p.castShadow=u}},zc=[];function Vs(i,t="",e){let n=ie("pop");n.className="",n.offsetWidth,n.children[0].textContent=i,n.children[1].textContent=t,n.className="syns"+(e?" stor":"")}function Gr(i,t){if(Bt!=="kor")return;ui=Gs>0?Math.min(6,ui+1):1,Gs=4.5;let e=Math.round(t*ui);hs+=e,Vs(i,"+"+e+(ui>1?`  \xD7${ui}`:"")),$n("poang",ui)}function $u(){Qp++,Wr=hs=Pc=Gs=Us=Lc=Fc=so=zs=0,ui=1,Bu=-1,om=(Math.random()-.5)*9,Dc=0;for(let i of Vi.hinder)i.nara=0;Le.a=new qa(we.don,4,1.7,Vi.hinder),Le.a.varv=Qp,be.a=new qa("kalke",5,-1.9,Vi.hinder),be.a.varv=-1,be.f=new Fr(be.a,-3.2),be.klar=0;for(let i of[Le,be])i.spar.tom(),i.vit=0,i.luta=0;Le.typ!==we.don&&Le.byt(we.don),io.gub.forEach((i,t)=>{i.visible=!0,Vi.snogubbar[t].borta=0}),zc.forEach(i=>i.nolla()),Ke=null}function Ju(){Bt="meny",ks.className=(Hi?"tum ":"")+"meny",ie("ruta").classList.remove("syns"),$u(),Ku(),Ec(0,0,0,0)}function Ku(){ie("don").innerHTML="";for(let t in Is){let e=document.createElement("button");e.textContent=Is[t].namn,e.setAttribute("role","radio"),e.setAttribute("aria-checked",t===we.don),e.onclick=()=>{we.don=t,qu(),Or(),$n("knapp"),$u(),Ku()},ie("don").append(e)}ie("dontxt").textContent=Is[we.don].text,ie("ljud").textContent=we.ljud?"Ljud p\xE5":"Ljud av";let i=we.tid[we.don];ie("bast").innerHTML=i?`B\xE4sta tid ${to(i)} s<br>Mest po\xE4ng ${we.poang}`:"",ie("styr").innerHTML=Hi?"H\xE5ll fingret p\xE5 sk\xE4rmen och dra i sidled f\xF6r att sv\xE4nga.":"<kbd>\u2190</kbd><kbd>\u2192</kbd> sv\xE4ng &nbsp; <kbd>\u2191</kbd> huka dig &nbsp; <kbd>mellanslag</kbd> sladda &nbsp; <kbd>R</kbd> b\xF6rja om"}function Vr(){Or(),ks.className=(Hi?"tum ":"")+"kor",ie("ruta").classList.remove("syns"),$u(),Bt="nedr",am=2.99,Gu=4}var Gu=0;function ju(){Bt!=="kor"&&Bt!=="nedr"||(em=Bt,Bt="paus",Ec(0,0,0,0),hm("Paus","Sixten v\xE4ntar inte. Jo, just nu g\xF6r han det.",[],"Forts\xE4tt",()=>{ie("ruta").classList.remove("syns"),Bt=em}))}var em="";function hm(i,t,e,n,s){ie("ruta").querySelector("h2").textContent=i,ie("rtxt").textContent=t,ie("summa").innerHTML=e.map(([r,a,o])=>`<div class="${o?"ny":""}"><dt>${r}</dt><dd>${a}</dd></div>`).join(""),ie("ja").textContent=n,ie("ja").onclick=()=>{Or(),$n("knapp"),s()},ie("ruta").classList.add("syns")}function Jy(){Bt="mal",so=0,zs=Wr;let i=!be.klar,t=we.tid[we.don],e=!t||zs<t;i&&(hs+=500);let n=hs>we.poang;e&&(we.tid[we.don]=+zs.toFixed(2)),n&&(we.poang=hs),qu(),$n(i?"mal":"mal2"),Vs(i?"Du vann!":"I m\xE5l!",i?"F\xF6re Sixten +500":"Sixten hann f\xF6re"),Nc={vann:i,nyT:e,nyP:n}}var Nc;ie("ak").onclick=Vr;ie("nej").onclick=Ju;ie("paus").onclick=ju;ie("ljud").onclick=()=>{we.ljud=!we.ljud,Or(),Du(we.ljud),qu(),Ku()};document.addEventListener("visibilitychange",()=>{document.hidden&&ju(),Kp(document.hidden)});var Jn={},je=null;var Qu=!1;addEventListener("keydown",i=>{let t=i.key.length===1?i.key.toLowerCase():i.key;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(t)&&Bt!=="meny"&&Bt!=="resultat"&&i.preventDefault(),!i.repeat){if(t==="r"&&["kor","mal","paus","nedr","resultat"].includes(Bt))Vr();else if(t==="Escape"||t==="p")Bt==="paus"?ie("ja").click():ju();else if((t===" "||t==="Enter")&&Bt==="meny"&&document.activeElement===ks){i.preventDefault(),Vr();return}else if((t===" "||t==="Enter")&&Bt==="resultat"&&document.activeElement===ks){Vr();return}}Jn[t]=1});addEventListener("keyup",i=>{Jn[i.key.length===1?i.key.toLowerCase():i.key]=0});addEventListener("blur",()=>{for(let i in Jn)Jn[i]=0});var Ky=ie("duk");Ky.addEventListener("pointerdown",i=>{Or(),!(i.pointerType==="mouse"||je)&&(je={id:i.pointerId,x0:i.clientX,x:i.clientX})});addEventListener("pointermove",i=>{if(je&&i.pointerId===je.id){je.x=i.clientX;let t=62;je.x-je.x0>t&&(je.x0=je.x-t),je.x0-je.x>t&&(je.x0=je.x+t)}});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{je&&t.pointerId===je.id&&(je=null)});ie("sladd").addEventListener("pointerdown",i=>{i.preventDefault(),Qu=!0,ie("sladd").classList.add("ner")});for(let i of["pointerup","pointercancel","pointerleave"])ie("sladd").addEventListener(i,()=>{Qu=!1,ie("sladd").classList.remove("ner")});addEventListener("contextmenu",i=>i.preventDefault());function nm(i,t){for(let e of i.h.splice(0)){if(!t){e.typ==="krock"&&Qa(i.x,i.y,i.z,30,3),e.typ==="land"&&Qa(i.x,i.y,i.z,14,1.8,.45,i.vx*.5,i.vz*.5);continue}if(e.typ==="land"){let n=Math.min(46,10+e.hart*4)|0;Qa(i.x,i.y,i.z,n,1.2+e.hart*.28,.55,i.vx*.7,i.vz*.7),$n("duns",e.hart),Hr=Math.min(1,e.hart*.09),e.luft>.55&&Gr(e.luft>1.35?"Flygtur!":"Snyggt hopp!",Math.round(e.luft*100))}e.typ==="nara"&&!i.vurpa&&(Gr("N\xE4ra \xF6gat!",50),$n("nara")),e.typ==="krock"&&(Qa(i.x,i.y+.4,i.z,90,3.8,.7,i.vx,i.vz),$n("krock"),Hr=1,ui=1,Gs=0,Us=0,Vs(e.av==="trad"?"Aj, tr\xE4det!":e.av==="stolpe"?"Pang i stolpen!":e.av==="epa"?"EPA-traktor!":"Magplask!","Upp igen!"))}}function jy(i){let t=Le.a;if(Bt==="kor"||Bt==="mal"){let e=(Jn.ArrowRight||Jn.d?1:0)-(Jn.ArrowLeft||Jn.a?1:0);je&&(e=_e((je.x-je.x0)/52,-1,1)),(Bt==="mal"||Hu)&&(e=(Le.f||(Le.f=new Fr(t,0))).a===t?Le.f.styr(i,zc.filter(l=>l.gar)):(Le.f=new Fr(t,1)).styr(i)),Vu=!!(Jn.ArrowUp||Jn.w||Hu)||Hi&&Math.abs(e)<.25;let n=Bt==="kor"&&!!(Jn[" "]||Qu||Jn.ArrowDown);t.steg(i,e,Vu,n),Math.abs(t.slir)>.22&&t.mark&&t.fart>7&&!t.vurpa&&Bt==="kor"?Us+=Math.abs(t.slir)*t.fart*i*5:Us>0&&(Us>26&&!t.vurpa&&Gr("Fin sladd!",Math.round(Us)),Us=0);let s=be.a;if(s.s<In+30){let l=t.s-s.s;s.don={...Is.kalke,cd:Is.kalke.cd*_e(1.1-l*.012,.78,1.75)},s.steg(i,be.f.styr(i,[{s:t.s,d:t.d}]),s.fart<22&&l>-10,!1)}let r=t.x-s.x,a=t.z-s.z,o=Math.hypot(r,a);if(o<1.15&&Math.abs(t.y-s.y)<1){let l=(1.15-o)*14*i/(o+.01);t.vx+=r*l,t.vz+=a*l,s.vx-=r*l,s.vz-=a*l}if(Vi.snogubbar.forEach((l,c)=>{if(!(l.borta||Math.abs(l.s-t.s)>3)&&Math.hypot(t.x-l.x,t.z-l.z)<.95&&t.y-l.y<1.7&&!t.vurpa){l.borta=1,io.gub[c].visible=!1;for(let h=0;h<3;h++)Qa(l.x,l.y+.3+h*.5,l.z,30,2.6,.75,t.vx*.8,t.vz*.8);$n("puff"),t.vx*=.9,t.vz*=.9,Hr=.35,Gr("Sn\xF6gubbe!",75)}}),Fs=om+(t.s-bn)*.36,Math.abs(t.s-bn)<3.2&&!Dc&&(t.y-oi(bn).h>1.62&&Math.abs(t.d-Fs)<3.4?(Dc=1,Gr("\xD6ver EPA:n!",250)):Math.abs(t.d-Fs)<2.5&&Math.abs(t.s-bn)<1.4&&(Dc=1,t.krock("epa"))),Bt==="kor"){Wr+=i,Gs-=i,Gs<=0&&(ui=1),Fc=Math.max(Fc,t.fart);let l=t.s>445?2:t.s>330?1:0;l>Bu&&(Bu=l,l===1&&($n("tut"),Vs("Ringv\xE4gen","Hoppa!")),l===2&&setTimeout(()=>Bt==="kor"&&Vs("Pulkabacken"),900))}s.s>=In&&!be.klar&&(be.klar=Wr),t.s>=In&&Bt==="kor"&&Jy()}nm(t,!0),nm(be.a,!1)}var Vu=!1,Hu=!1,Ke=null,kr=new fi(0,0,1),Hr=0,Nu=60;function Qy(i){let t=Le.a,e=t.fart;if(Bt==="meny"){let h=on*.07,u=oi(t.s);Ie.fov=innerWidth<innerHeight?66:42,An.set(t.x+1.5+Math.sin(h)*.35,t.y+.98+Math.sin(h*1.7)*.1,t.z-4.6+Math.cos(h)*.2),Ie.position.copy(An);let p=innerWidth>innerHeight;Ie.lookAt(t.x+(p?1:-.7),t.y+(p?1:1.4),t.z+3),Ie.updateProjectionMatrix(),Ie.updateMatrixWorld();return}let n=e>3?An.set(t.vx,0,t.vz).normalize().multiplyScalar(.72).add(kn.set(Math.sin(t.gir),0,Math.cos(t.gir)).multiplyScalar(.28)).normalize():An.set(Math.sin(t.gir),0,Math.cos(t.gir));kr.lerp(n,Math.min(1,i*4.5)).normalize();let s=3.7+e*.035,r=1.42+e*.008;if(Bt==="mal"||Bt==="resultat"){let h=Math.min(1,so/3),u=h*h*(3-2*h),p=u*2.35;kr.applyAxisAngle(Fu,0),kn.copy(kr).applyAxisAngle(Fu,p),s=3.9,r=1.2}else kn.copy(kr);hi.set(t.x,t.y,t.z).addScaledVector(kn,-s),hi.y=t.y+r,Ke||(Ke=hi.clone()),Ke.x+=(hi.x-Ke.x)*Math.min(1,i*14),Ke.z+=(hi.z-Ke.z)*Math.min(1,i*14),Ke.y+=(hi.y-Ke.y)*Math.min(1,i*(t.mark?9:4));let a=Zn(Ke.x,Ke.z,t.s),o=an(Ke.x,Ke.z,a.s,a.d)+.5;Ke.y<o&&(Ke.y=o),Math.hypot(Ke.x-t.x,Ke.z-t.z)<1.6&&Bt==="kor"&&Ke.addScaledVector(kn,-1),Hr=Math.max(0,Hr-i*2.4);let l=rm?0:Hr*.13+_e((e-14)/14,0,1)*(t.mark?.01:.002);Ie.position.copy(Ke),Ie.position.x+=(Math.random()-.5)*l,Ie.position.y+=(Math.random()-.5)*l,hi.set(t.x,t.y+.95,t.z).addScaledVector(kn,Bt==="kor"||Bt==="nedr"?5.5:0),Ie.lookAt(hi),Bt==="kor"&&Ie.rotateZ(-Le.luta*.16);let c=innerWidth<innerHeight?74:56;Nu+=(c+_e(e-4,0,24)*1.05-Nu)*Math.min(1,i*3),Ie.fov=Nu,Ie.updateProjectionMatrix(),Ie.updateMatrixWorld()}function tM(){let i=Le.a,t=An.set(Ie.position.x,0,Ie.position.z).add(kn.set(kr.x,0,kr.z).multiplyScalar(Bt==="meny"?22:32));t.y=an(t.x,t.z,...Object.values(Zn(t.x,t.z,i.s+25)));let e=hi.crossVectors(Fu,li).normalize(),n=new fi().crossVectors(li,e),s=132/xn.shadow.mapSize.x,r=78/xn.shadow.mapSize.y,a=t.dot(e),o=t.dot(n);t.addScaledVector(e,Math.round(a/s)*s-a).addScaledVector(n,Math.round(o/r)*r-o),xn.target.position.copy(t),xn.position.copy(t).addScaledVector(li,210),xn.target.updateMatrixWorld()}var tf=(()=>{let i="",t=[];for(let e=0;e<=In;e+=12){let n=oi(e);t.push([50-(n.x+5)*-.42,8+n.z*.254])}return t.forEach((e,n)=>i+=(n?"L":"M")+e[0].toFixed(1)+" "+e[1].toFixed(1)),{d:i,p:e=>{let n=oi(_e(e,0,In));return[50+(n.x+5)*.42,8+n.z*.254]}}})(),no=ie("karta");no.querySelector(".k").setAttribute("d",tf.d);no.querySelector(".b").setAttribute("d",tf.d);var Uu,im=new st(.5,.55);function eM(){let i=Le.a;ie("fart").firstElementChild.textContent=Math.round(i.fart*3.6),ie("tid").firstElementChild.textContent=to(Bt==="kor"||Bt==="nedr"||Bt==="paus"?Wr:zs);let t=i.s-be.a.s;ie("tid").lastElementChild.textContent=Bt==="nedr"?"":Math.abs(t)<2?"J\xE4msides med Sixten":`${Math.round(Math.abs(t))} m ${t>0?"f\xF6re":"efter"} Sixten`,Pc+=Math.ceil((hs-Pc)*.16),ie("poang").lastElementChild.textContent=Pc,ie("gg").textContent=ui>1&&Gs>0?"\xD7"+ui:"",Uu||(Uu=no.querySelector(".b").getTotalLength());let e=no.querySelector(".b");e.style.strokeDasharray=Uu,e.style.strokeDashoffset=Uu*(1-_e(i.s/In,0,1));for(let[n,s]of[[".j",i.s],[".s",be.a.s]]){let r=tf.p(s),a=no.querySelector(n);a.setAttribute("cx",r[0]),a.setAttribute("cy",r[1])}}function Bc(i,t=!0){if(Bt!=="paus"){if(on+=i,Bt==="nedr"){let s=Math.ceil(am-=i);if(s<Gu)if(Gu=s,s>0)Vs(String(s),"",1),$n("pip");else{Vs("\xC5k!","",1),$n("pip",1),Bt="kor";for(let r of[Le,be]){let a=oi(r.a.s);r.a.vx=a.tx*4.5,r.a.vz=a.tz*4.5}}}for(Rc=Math.min(Rc+i,.1);Rc>=1/120;)jy(1/120),Rc-=1/120;if((Bt==="mal"||Bt==="resultat")&&(so+=i,Bt==="mal"&&so>3)){Bt="resultat",ks.classList.remove("kor");let s=Nc,r=be.klar?zs-be.klar:0;hm(s.vann?"Du vann!":"Sixten vann",s.vann?"Sixten s\xE4ger att han hade grus under medarna.":`Han var ${to(r)} sekunder f\xF6re. En g\xE5ng till?`,[["Tid",to(zs)+" s",s.nyT],["Po\xE4ng",hs,s.nyP],["Toppfart",Math.round(Fc*3.6)+" km/h"],[s.nyT?"Rekord":"B\xE4sta tid",to(we.tid[we.don])+" s",s.nyT]],"\xC5k igen",Vr)}let n=Le.a;tm(n,i),tm(be.a,i,.5),$y(i),Qy(i),be.a.kd=Math.hypot(be.a.x-Ie.position.x,be.a.z-Ie.position.z),Le.rita(n,i,Vu&&Bt==="kor",(Bt==="mal"||Bt==="resultat")&&Nc.vann&&!n.vurpa),be.rita(be.a,i,be.a.fart>9&&Math.abs(be.a.lut)<.4,(Bt==="mal"||Bt==="resultat")&&!Nc.vann);for(let s of zc)s.rita(i);{let s=Tn(bn,Fs),r=Tn(bn,Fs+1),a=an(s.x,s.z,bn,Fs),o=io.epa;o.visible=Math.abs(Fs)<200,o.position.set(s.x,a+.02,s.z),o.rotation.y=Math.atan2(-(r.z-s.z),r.x-s.x)}Lc+=((n.vurpa>0?1:0)-Lc)*Math.min(1,i*6),Ec(Bt==="kor"||Bt==="mal"?n.fart:0,n.mark,Math.abs(n.slir),_e((Math.abs(n.d)-We(n.s))/2,0,1)),Ou.tid.value=on,Bs.material.uniforms.t.value=on,Bs.material.uniforms.c.value.copy(Ie.position),io.eldar.forEach((s,r)=>s.material.opacity=.7+.3*Math.sin(on*13+r*2)*Math.sin(on*7.7+r)),Ou.uppdatera(Ie.position.x,Ie.position.z),tM()}if(ks.classList.contains("kor")&&eM(),!t)return;let e=Le.a;An.set(e.x,e.y+.9,e.z).addScaledVector(kn.set(e.vx,e.vy,e.vz).multiplyScalar(3),1).project(Ie),im.set(_e(An.x*.5+.5,.2,.8),_e(An.y*.5+.5,.35,.75)),Gn.info.reset(),Yu.rita(cn,Ie,{tid:on,fart:rm?0:_e((e.fart-7)/17,0,1.15)*(Bt==="kor"||Bt==="mal"?1:0),mitt:im,morka:Lc})}function Wu(){let i=Math.min(devicePixelRatio||1,Hi?1.5:1.75)*Ic,t=Math.round(innerWidth*i),e=Math.round(innerHeight*i);Gn.setPixelRatio(1),Gn.setSize(t,e,!1),Yu.storlek(t,e),Ie.aspect=t/e,Ie.updateProjectionMatrix(),Os.material.uniforms.h.value=Bs.material.uniforms.h.value=e}var Xu=0,Cc=.016,sm=0;function um(i){requestAnimationFrame(um);let t=(i-Xu)/1e3;Xu=i,Bc(_e(t,.001,.05)),t<.2&&++sm>60&&(Cc=Cc*.96+t*.04,Cc>.0225&&Ic>.5&&(Ic=Math.max(.5,Ic-.12),Cc=.016,sm=0,Wu()))}async function nM(){let i=async o=>{let l=await fetch("data/"+o);if(!l.ok)throw Error(o);return l.arrayBuffer()},t=Promise.all([i("figur.bin"),i("figur_lod.bin")]);await cs();let e=Dp(Gn,cn);cn.environment=e.env,cn.environmentIntensity=.92;let n=Np();Ns(.06),await cs(),Vi=Pp(),Ns(.12),await cs();let s=await Vp(cn,n,async o=>{Ns(.12+o*.5),await cs()});ie("laddtxt").textContent="Kl\xE4r granarna \u2026",await cs(),Ou=kp(Gn,cn,Vi.trad,e.env,{color:xn.color,intensity:xn.intensity,riktning:li}),Ns(.75),ie("laddtxt").textContent="T\xE4nder i f\xF6nstren \u2026",await cs(),io=Wp(cn,Vi,s),Ns(.88),await cs(),lm=new ze({transparent:!0,depthWrite:!1,side:sn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 u;varying vec3 d;void main(){u=uv;d=position-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 d;void main(){float a=abs(u.x-.5)*2.,m=smoothstep(.55,.68,a)*smoothstep(.98,.86,a),k=smoothstep(.86,.95,a)*smoothstep(1.,.96,a);float l=length(d),s=smoothstep(60.,20.,l)*smoothstep(.3,.7,u.y);gl_FragColor=vec4(mix(vec3(.12,.17,.32),vec3(.12,.17,.32),k),(m*.40+(1.-m)*.09*step(a,.9)+0.)*s);}"});let[r,a]=await t;Zu=Pu(r),Uc=Pu(a),Zy(),Le=new Oc(2,we.don,"#c8141f",.92),be=new Oc(0,"kalke","#1c62b8",.92),zc=Vi.barn.map((o,l)=>new ku(o,l)),Ns(.96),await cs(),Wu(),addEventListener("resize",Wu),Ju();for(let o=0;o<25;o++)Bc(.04,!1);Bc(.016),Ns(1),Xu=performance.now(),window.__stilla||requestAnimationFrame(um)}window.pulka={bild:Bc,borja:Vr,meny:Ju,R:Gn,S:cn,kam:Ie,efter:Yu,sol:xn,auto(i){Hu=i},get spelare(){return Le},get rival(){return be},get lage(){return Bt},get poang(){return hs},get tid(){return Wr},ruta:()=>ie("ruta").innerText};nM().catch(i=>{console.error(i),ie("laddtxt").textContent="N\xE5got gick fel n\xE4r backen skulle laddas. Prova att ladda om sidan."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
