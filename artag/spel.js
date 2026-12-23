(()=>{var Fd=0,uu=1,Od=2;var Xs=1,Bd=2,Hr=3,Ms=0,mn=1,ke=2,qs=0,Wr=1,Ss=2,fu=3,du=4,zd=5;var Ys=100,kd=101,Gd=102,Vd=103,Hd=104,Wd=200,Xd=201,qd=202,Yd=203,pu=204,mu=205,$d=206,Zd=207,Jd=208,Kd=209,jd=210,Qd=211,tp=212,ep=213,np=214,gl=0,xl=1,_l=2,Er=3,vl=4,yl=5,Ml=6,Sl=7,gu=0,ip=1,sp=2,ti=0,xu=1,_u=2,vu=3,yu=4,Mu=5,Su=6,bu=7;var Tu=300,ts=301,bs=302,io=303,so=304,Ji=1e3,Ci=1001,bl=1002,We=1003,jl=1004;var wu=1005;var Ge=1006,rp=1007;var Fn=1008;var On=1009,Au=1010,Eu=1011,Xr=1012,Ql=1013,mi=1014,Pn=1015,sn=1016,tc=1017,ec=1018,$s=1020,Cu=35902,Ru=35899,Iu=1021,Pu=1022,gi=1023,Ii=1026,Fi=1027,nc=1028,ic=1029,Ts=1030,sc=1031;var rc=1033,ro=33776,ao=33777,oo=33778,lo=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,co=37490,mc=37491,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,Mc=37813,Sc=37814,bc=37815,Tc=37816,wc=37817,Ac=37818,Ec=37819,Cc=37820,Rc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Nc=36284,ho=36285,Uc=36286;var Aa=2300,Tl=2301,pl=2302,Qh=2303,tu=2400,eu=2401,nu=2402;var ap=3200;var Fc=0,op=1,es="",Ke="srgb",ks="srgb-linear",Ea="linear",Ae="srgb";var ml=7680;var lp=519,cp=512,hp=513,up=514,Lu=515,fp=516,dp=517,Du=518,Nu=519,Uu=35044;var Fu="300 es",Jn=2e3,Cr=2001;function b0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var T0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(T0.Float16Array=Float16Array);function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pp(){let i=Ca("canvas");return i.style.display="block",i}var Kf={},Rr=null;function Ra(...i){let t="THREE."+i.shift();Rr?Rr("log",t,...i):console.log(t,...i)}function mp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=mp(i);let t="THREE."+i.shift();if(Rr)Rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=mp(i);let t="THREE."+i.shift();if(Rr)Rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ri(...i){let t=i.join(" ");t in Kf||(Kf[t]=!0,Yt(...i))}function gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xp={[gl]:gl,[_l]:Ml,[vl]:vl,[Er]:yl,[xl]:xl,[Ml]:_l,[Sl]:Sl,[yl]:Er},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wh=Math.PI/180,wl=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function A0(i,t){return(i%t+t)%t}function Ah(i,t,e){return(1-e)*i+e*t}function Oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vu=class Vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vu.prototype.isVector2=!0;var et=Vu,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let x=1-o;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);x=Math.sin(x*M)/b,o=Math.sin(o*M)/b,l=l*x+d*o,c=c*x+f*o,h=h*x+m*o,u=u*x+_*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+m*o,u=u*x+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var N=Hu,Eh=new N,jf=new Kn,Wu=class Wu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],p=s[3],x=s[6],M=s[1],b=s[4],v=s[7],w=s[2],y=s[5],g=s[8];return r[0]=a*_+o*M+l*w,r[3]=a*p+o*b+l*y,r[6]=a*x+o*v+l*g,r[1]=c*_+h*M+u*w,r[4]=c*p+h*b+u*y,r[7]=c*x+h*v+u*g,r[2]=d*_+f*M+m*w,r[5]=d*p+f*b+m*y,r[8]=d*x+f*v+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var Jt=Wu,Ch=new Jt,Qf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:Ea,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Qf,fromXYZ:td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var pe=E0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,Al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=Ca("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},C0=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var R0=0,Ih=new N,In=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Ge,a=Fn,o=gi,l=On,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ws(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Tu;In.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,w=(x+1)/2,y=(h+d)/4,g=(u+_)/4,S=(m+p)/4;return b>v&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=g/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var Se=Xu,El=class extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends El{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ia=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kl=class Kl{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=_,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(I0,t,P0)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),us.crossVectors(n,zn),us.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),us.crossVectors(n,zn)),us.normalize(),Uo.crossVectors(zn,us),s[0]=us.x,s[4]=Uo.x,s[8]=zn.x,s[1]=us.y,s[5]=Uo.y,s[9]=zn.y,s[2]=us.z,s[6]=Uo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],p=n[10],x=n[14],M=n[3],b=n[7],v=n[11],w=n[15],y=s[0],g=s[4],S=s[8],R=s[12],E=s[1],I=s[5],D=s[9],P=s[13],O=s[2],z=s[6],H=s[10],B=s[14],Y=s[3],X=s[7],tt=s[11],ht=s[15];return r[0]=a*y+o*E+l*O+c*Y,r[4]=a*g+o*I+l*z+c*X,r[8]=a*S+o*D+l*H+c*tt,r[12]=a*R+o*P+l*B+c*ht,r[1]=h*y+u*E+d*O+f*Y,r[5]=h*g+u*I+d*z+f*X,r[9]=h*S+u*D+d*H+f*tt,r[13]=h*R+u*P+d*B+f*ht,r[2]=m*y+_*E+p*O+x*Y,r[6]=m*g+_*I+p*z+x*X,r[10]=m*S+_*D+p*H+x*tt,r[14]=m*R+_*P+p*B+x*ht,r[3]=M*y+b*E+v*O+w*Y,r[7]=M*g+b*I+v*z+w*X,r[11]=M*S+b*D+v*H+w*tt,r[15]=M*R+b*P+v*B+w*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],x=t[15],M=l*f-c*d,b=o*f-c*u,v=o*d-l*u,w=a*f-c*h,y=a*d-l*h,g=a*u-o*h;return e*(_*M-p*b+x*v)-n*(m*M-p*w+x*y)+s*(m*b-_*w+x*g)-r*(m*v-_*y+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],x=t[15],M=e*o-n*a,b=e*l-s*a,v=e*c-r*a,w=n*l-s*o,y=n*c-r*o,g=s*c-r*l,S=h*_-u*m,R=h*p-d*m,E=h*x-f*m,I=u*p-d*_,D=u*x-f*_,P=d*x-f*p,O=M*P-b*D+v*I+w*E-y*R+g*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*P-l*D+c*I)*z,t[1]=(s*D-n*P-r*I)*z,t[2]=(_*g-p*y+x*w)*z,t[3]=(d*y-u*g-f*w)*z,t[4]=(l*E-a*P-c*R)*z,t[5]=(e*P-s*E+r*R)*z,t[6]=(p*v-m*g-x*b)*z,t[7]=(h*g-d*v+f*b)*z,t[8]=(a*D-o*E+c*S)*z,t[9]=(n*E-e*D-r*S)*z,t[10]=(m*y-_*v+x*M)*z,t[11]=(u*v-h*y-f*M)*z,t[12]=(o*R-a*I-l*S)*z,t[13]=(e*I-n*R+s*S)*z,t[14]=(_*b-m*w-p*M)*z,t[15]=(h*w-u*b+d*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,p=a*u,x=o*u,M=l*c,b=l*h,v=l*u,w=n.x,y=n.y,g=n.z;return s[0]=(1-(_+x))*w,s[1]=(f+v)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(f-v)*y,s[5]=(1-(d+x))*y,s[6]=(p+M)*y,s[7]=0,s[8]=(m+b)*g,s[9]=(p-M)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Jn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Cr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Jn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Cr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Kl.prototype.isMatrix4=!0;var jt=Kl,cr=new N,ci=new jt,I0=new N(0,0,0),P0=new N(1,1,1),us=new N,Uo=new N,zn=new N,ed=new jt,nd=new Kn,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nd.setFromEuler(this),this.setFromQuaternion(nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},L0=0,id=new N,hr=new Kn,Wi=new jt,Fo=new N,pa=new N,D0=new N,N0=new Kn,sd=new N(1,0,0),rd=new N(0,1,0),ad=new N(0,0,1),od={type:"added"},U0={type:"removed"},ur={type:"childadded",child:null},Ph={type:"childremoved",child:null},Lh=!0,Dh=!0,nn=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new di,n=new Kn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Jt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Lh,this.matrixWorldAutoUpdate=Dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(pa,Fo,this.up):Wi.lookAt(Fo,pa,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Wi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),ur.child=t,this.dispatchEvent(ur),ur.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U0),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,N0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh=t}};nn.DEFAULT_UP=new N(0,1,0);var Ue=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),x=this._getHandJoint(c,_);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Nh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=A0(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nh(a,r,t+1/3),this.g=Nh(a,r,t),this.b=Nh(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return pe.workingToColorSpace(Tn.copy(this),t),Math.round(oe(Tn.r*255,0,255))*65536+Math.round(oe(Tn.g*255,0,255))*256+Math.round(oe(Tn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Ke){pe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ns),hi.s===0&&(hi.h=Ns.h),Ns.s===0&&(Ns.h=hi.h);let n=Ah(hi.h,Ns.h,e),s=Ah(hi.s,Ns.s,e),r=Ah(hi.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new yt;yt.NAMES=yp;var La=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nn=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new N,Xi=new N,Uh=new N,qi=new N,fr=new N,dr=new N,ld=new N,Fh=new N,Oh=new N,Bh=new N,zh=new Se,kh=new Se,Gh=new Se,Lr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Xi.subVectors(n,e),Uh.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Xi),l=ui.dot(Uh),c=Xi.dot(Xi),h=Xi.dot(Uh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return zh.setScalar(0),kh.setScalar(0),Gh.setScalar(0),zh.fromBufferAttribute(t,e),kh.fromBufferAttribute(t,n),Gh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zh,r.x),a.addScaledVector(kh,r.y),a.addScaledVector(Gh,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Xi.subVectors(t,e),ui.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ui.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),dr.subVectors(r,n),Fh.subVectors(t,n);let l=fr.dot(Fh),c=dr.dot(Fh);if(l<=0&&c<=0)return e.copy(n);Oh.subVectors(t,s);let h=fr.dot(Oh),u=dr.dot(Oh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(fr,a);Bh.subVectors(t,r);let f=fr.dot(Bh),m=dr.dot(Bh);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(dr,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return ld.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(ld,o);let x=1/(p+_+d);return a=_*x,o=d*x,e.copy(n).addScaledVector(fr,a).addScaledVector(dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ma),Bo.subVectors(this.max,ma),pr.subVectors(t.a,ma),mr.subVectors(t.b,ma),gr.subVectors(t.c,ma),!Vh(O0,pr,mr,gr,Bo)))return!1;fs.subVectors(mr,pr),ds.subVectors(gr,mr),Us.subVectors(pr,gr);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Us.z,Us.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Us.z,0,-Us.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Us.y,Us.x,0];return Vh(e,pr,mr,gr,Bo)?(zo.crossVectors(fs,ds),e=[zo.x,zo.y,zo.z],Vh(e,pr,mr,gr,Bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,Oo=new Li,pr=new N,mr=new N,gr=new N,fs=new N,ds=new N,Us=new N,ma=new N,Bo=new N,zo=new N,Fs=new N,O0=[1,0,0,0,1,0,0,0,1];function Vh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new N,ko=new et,B0=0,we=class extends Pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vp(t,this.array)}};var Gs=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vs=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var wt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},z0=new Li,ga=new N,Hh=new N,Ki=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(Hh)),this.expandByPoint(ga.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k0=0,Zn=new jt,Wh=new nn,xr=new N,kn=new Li,xa=new Li,Ai=new N,Go=new N,Vo=new N,Qt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b0(t)?Vs:Gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Wh.lookAt(t),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,kn.min),Vo.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(Vo)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Go.addVectors(kn.min,xa.min),Vo.addVectors(kn.max,xa.max),kn.expandByPoint(Go),kn.expandByPoint(Vo)):(kn.expandByPoint(xa.min),kn.expandByPoint(xa.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ai.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(t,c),Ai.add(xr)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;let h=new N,u=new N,d=new N,f=new et,m=new et,_=new et,p=new N,x=new N;function M(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(D),o[R].add(p),o[E].add(p),o[I].add(p),l[R].add(x),l[E].add(x),l[I].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,E=b.length;R<E;++R){let I=b[R],D=I.start,P=I.count;for(let O=D,z=Math.min(t.count,D+P);O<z;O+=3)M(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new N,w=new N,y=new N,g=new N;function S(R){y.fromBufferAttribute(s,R),g.copy(y);let E=o[R];v.copy(E),v.sub(y.multiplyScalar(y.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),w.crossVectors(g,E);let D=w.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,E=n.count;R<E;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new we(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Da=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new N,Dr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_p(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vp(t,this.data.array)}},Xh=new N,G0=new N,V0=new Jt,Gn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xh.subVectors(n,e).cross(G0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||V0.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H0=0,Di=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Wr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Nr=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,_a=new N,vr=new N,yr=new N,Mr=new et,va=new et,Mp=new jt,Ho=new N,ya=new N,Wo=new N,hd=new et,qh=new et,ud=new et,Na=class extends nn{constructor(t=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new Qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Da(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Dr(n,3,0,!1)),_r.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=_r,this.material=t,this.center=new et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),Mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xo(Ho.set(-.5,-.5,0),yr,a,vr,s,r),Xo(ya.set(.5,-.5,0),yr,a,vr,s,r),Xo(Wo.set(.5,.5,0),yr,a,vr,s,r),hd.set(0,0),qh.set(1,0),ud.set(1,1);let o=t.ray.intersectTriangle(Ho,ya,Wo,!1,_a);if(o===null&&(Xo(ya.set(-.5,.5,0),yr,a,vr,s,r),qh.set(0,1),o=t.ray.intersectTriangle(Ho,Wo,ya,!1,_a),o===null))return;let l=t.ray.origin.distanceTo(_a);l<t.near||l>t.far||e.push({distance:l,point:_a.clone(),uv:Lr.getInterpolation(_a,Ho,ya,Wo,hd,qh,ud,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xo(i,t,e,n,s,r){Mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(va.x=r*Mr.x-s*Mr.y,va.y=s*Mr.x+r*Mr.y):va.copy(Mr),i.copy(t),i.x+=va.x,i.y+=va.y,i.applyMatrix4(Mp)}var $i=new N,Yh=new N,qo=new N,Yo=new N,Ua=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yh.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yh).addScaledVector(qo,d),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,x=n.x-a.x,M=n.y-a.y,b=n.z-a.z,v=Math.abs(l),w=Math.abs(c),y=Math.abs(h),g,S,R,E,I,D,P,O,z,H,B,Y;if(v>=w&&v>=y?(R=l,D=u,z=m,Y=x,l>=0?(g=c,S=h,E=d,I=f,P=_,O=p,H=M,B=b):(g=h,S=c,E=f,I=d,P=p,O=_,H=b,B=M)):w>=y?(R=c,D=d,z=_,Y=M,c>=0?(g=h,S=l,E=f,I=u,P=p,O=m,H=b,B=x):(g=l,S=h,E=u,I=f,P=m,O=p,H=x,B=b)):(R=h,D=f,z=p,Y=b,h>=0?(g=l,S=c,E=u,I=d,P=m,O=_,H=x,B=M):(g=c,S=l,E=d,I=u,P=_,O=m,H=M,B=x)),R===0)return null;let X=g/R,tt=S/R,ht=1/R,Mt=E-X*D,Gt=I-tt*D,$=P-X*z,xt=O-tt*z,Ct=H-X*Y,Ot=B-tt*Y,_t=Ct*xt-Ot*$,Rt=Mt*Ot-Gt*Ct,be=$*Gt-xt*Mt;if(s){if(_t<0||Rt<0||be<0)return null}else if((_t<0||Rt<0||be<0)&&(_t>0||Rt>0||be>0))return null;let It=_t+Rt+be;if(It===0)return null;let ee=ht*(_t*D+Rt*z+be*Y);return(It>0?ee<0:ee>0)?null:this.at(ee/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new jt,Os=new Ua,$o=new Ki,dd=new N,Zo=new N,Jo=new N,Ko=new N,pd=new N,md=new N,gd=new N,jo=new et,Qo=new et,tl=new et,$h=new Se,el=new Se,xd=new N,nl=new N,ne=class extends nn{constructor(t=new Qt,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&($h.fromBufferAttribute(a[c],e),o?el.addScaledVector($h,u):el.addScaledVector($h.sub(n),u))}n.add(el)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!($o.containsPoint(Os.origin)===!1&&(Os.intersectSphere($o,dd)===null||Os.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Os.copy(t.ray).applyMatrix4(fd),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],x=a[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let y=o.getX(v),g=o.getX(v+1),S=o.getX(v+2);s=il(this,x,t,n,c,h,u,y,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,x=_;p<x;p+=3){let M=o.getX(p),b=o.getX(p+1),v=o.getX(p+2);s=il(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],x=a[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,w=b;v<w;v+=3){let y=v,g=v+1,S=v+2;s=il(this,x,t,n,c,h,u,y,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,x=_;p<x;p+=3){let M=p,b=p+1,v=p+2;s=il(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function W0(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ms,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zo),i.getVertexAttribute("position",l,Jo),i.getVertexAttribute("position",c,Ko);let h=W0(i,t,e,n,Zo,Jo,Ko,xd);if(h){let u=new N;Lr.getBarycoord(xd,Zo,Jo,Ko,u),s&&(i.getVertexAttribute("uv",o,jo),i.getVertexAttribute("uv",l,Qo),i.getVertexAttribute("uv",c,tl),h.uv=new et().addScaledVector(jo,u.x).addScaledVector(Qo,u.y).addScaledVector(tl,u.z)),r&&(i.getVertexAttribute("uv1",o,jo),i.getVertexAttribute("uv1",l,Qo),i.getVertexAttribute("uv1",c,tl),h.uv1=new et().addScaledVector(jo,u.x).addScaledVector(Qo,u.y).addScaledVector(tl,u.z)),a&&(i.getVertexAttribute("normal",o,pd),i.getVertexAttribute("normal",l,md),i.getVertexAttribute("normal",c,gd),h.normal=new N().addScaledVector(pd,u.x).addScaledVector(md,u.y).addScaledVector(gd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Lr.getNormal(Zo,Jo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var pi=class extends In{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,h=We,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new jt,_d=new jt,sl=[],vd=new Li,X0=new jt,Ma=new ne,Sa=new Ki,Ni=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,X0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),vd.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Sa.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),t.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),_d.multiplyMatrices(n,Sr),Ma.matrixWorld=_d,Ma.raycast(t,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(s*this.count),s,this.count,nc,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new Ki,q0=new et(.5,.5),rl=new N,ms=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],p=r[10],x=r[11],M=r[12],b=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,x-m,w-M).normalize(),s[1].setComponents(c+a,f+h,x+m,w+M).normalize(),s[2].setComponents(c+o,f+u,x+_,w+b).normalize(),s[3].setComponents(c-o,f-u,x-_,w-b).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,x-p,w-v).normalize();else if(s[4].setComponents(c-l,f-d,x-p,w-v).normalize(),e===Jn)s[5].setComponents(c+l,f+d,x+p,w+v).normalize();else if(e===Cr)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=q0.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new jt,Rl=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Il=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Md=new jt,iu=new Ua,al=new Ki,ol=new N,gs=class extends nn{constructor(t=new Qt,e=new Il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;Md.copy(s).invert(),iu.copy(t.ray).applyMatrix4(Md);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let p=c.getX(m);ol.fromBufferAttribute(u,p),Sd(ol,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)ol.fromBufferAttribute(u,m),Sd(ol,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sd(i,t,e,n,s,r,a){let o=iu.distanceSqToPoint(i);if(o<e){let l=new N;iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fa=class extends In{constructor(t=[],e=ts,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends In{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends In{constructor(t,e,n=mi,s,r,a,o=We,l=We,c,h=Ii,u=1){if(h!==Ii&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends ji{constructor(t,e=mi,n=ts,s,r,a=We,o=We,l,c=Ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ve=class i extends Qt{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function m(_,p,x,M,b,v,w,y,g,S,R){let E=v/g,I=w/S,D=v/2,P=w/2,O=y/2,z=g+1,H=S+1,B=0,Y=0,X=new N;for(let tt=0;tt<H;tt++){let ht=tt*I-P;for(let Mt=0;Mt<z;Mt++){let Gt=Mt*E-D;X[_]=Gt*M,X[p]=ht*b,X[x]=O,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[x]=y>0?1:-1,h.push(X.x,X.y,X.z),u.push(Mt/g),u.push(1-tt/S),B+=1}}for(let tt=0;tt<S;tt++)for(let ht=0;ht<g;ht++){let Mt=d+ht+z*tt,Gt=d+ht+z*(tt+1),$=d+(ht+1)+z*(tt+1),xt=d+(ht+1)+z*tt;l.push(Mt,Gt,xt),l.push(Gt,$,xt),Y+=6}o.addGroup(f,Y,R),f+=Y,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hs=class i extends Qt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ee=class i extends Qt{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],p=n/2,x=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function M(){let v=new N,w=new N,y=0,g=(e-t)/n;for(let S=0;S<=r;S++){let R=[],E=S/r,I=E*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,O=P*l+o,z=Math.sin(O),H=Math.cos(O);w.x=I*z,w.y=-E*n+p,w.z=I*H,u.push(w.x,w.y,w.z),v.set(z,g,H).normalize(),d.push(v.x,v.y,v.z),f.push(P,1-E),R.push(m++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let E=_[R][S],I=_[R+1][S],D=_[R+1][S+1],P=_[R][S+1];(t>0||R!==0)&&(h.push(E,I,P),y+=3),(e>0||R!==r-1)&&(h.push(I,D,P),y+=3)}c.addGroup(x,y,0),x+=y}function b(v){let w=m,y=new et,g=new N,S=0,R=v===!0?t:e,E=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let O=D/s*l+o,z=Math.cos(O),H=Math.sin(O);g.x=R*H,g.y=p*E,g.z=R*z,u.push(g.x,g.y,g.z),d.push(0,E,0),y.x=z*.5+.5,y.y=H*.5*E+.5,f.push(y.x,y.y),m++}for(let D=0;D<s;D++){let P=w+D,O=I+D;v===!0?h.push(O,O+1,P):h.push(O+1,O,P),S+=3}c.addGroup(x,S,v===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ur=class i extends Ee{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pl=class i extends Qt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new N,v=new N,w=new N;for(let y=0;y<e.length;y+=3)f(e[y+0],b),f(e[y+1],v),f(e[y+2],w),l(b,v,w,M)}function l(M,b,v,w){let y=w+1,g=[];for(let S=0;S<=y;S++){g[S]=[];let R=M.clone().lerp(v,S/y),E=b.clone().lerp(v,S/y),I=y-S;for(let D=0;D<=I;D++)D===0&&S===y?g[S][D]=R:g[S][D]=R.clone().lerp(E,D/I)}for(let S=0;S<y;S++)for(let R=0;R<2*(y-S)-1;R++){let E=Math.floor(R/2);R%2===0?(d(g[S][E+1]),d(g[S+1][E]),d(g[S][E])):(d(g[S][E+1]),d(g[S+1][E+1]),d(g[S+1][E]))}}function c(M){let b=new N;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let M=new N;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=p(M)/2/Math.PI+.5,w=x(M)/Math.PI+.5;a.push(v,1-w)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let b=a[M+0],v=a[M+2],w=a[M+4],y=Math.max(b,v,w),g=Math.min(b,v,w);y>.9&&g<.1&&(b<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function m(){let M=new N,b=new N,v=new N,w=new N,y=new et,g=new et,S=new et;for(let R=0,E=0;R<r.length;R+=9,E+=6){M.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),y.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(M).add(b).add(v).divideScalar(3);let I=p(w);_(y,E+0,M,I),_(g,E+2,b,I),_(S,E+4,v,I)}}function _(M,b,v,w){w<0&&M.x===1&&(a[b]=M.x-1),v.x===0&&v.z===0&&(a[b]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new jt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends Fr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var bd=new N,Td=new N,Zh=new Ou,Jh=new Ou,Kh=new Ou,Ui=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Td.subVectors(s[0],s[1]).add(s[0]),c=Td);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Zh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,p),Jh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,p),Kh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Zh.calc(l),Jh.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Y0(i,t){let e=1-i;return e*e*t}function $0(i,t){return 2*(1-i)*i*t}function Z0(i,t){return i*i*t}function Ta(i,t,e,n){return Y0(i,t)+$0(i,e)+Z0(i,n)}function J0(i,t){let e=1-i;return e*e*e*t}function K0(i,t){let e=1-i;return 3*e*e*i*t}function j0(i,t){return 3*(1-i)*i*i*t}function Q0(i,t){return i*i*i*t}function wa(i,t,e,n,s){return J0(i,t)+K0(i,e)+j0(i,n)+Q0(i,s)}var za=class extends Hn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends Hn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y),wa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Hn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Hn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Hn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ta(t,s.x,r.x,a.x),Ta(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Hn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ta(t,s.x,r.x,a.x),Ta(t,s.y,r.y,a.y),Ta(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(wd(o,l.x,c.x,h.x,u.x),wd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Ui,CubicBezierCurve:za,CubicBezierCurve3:Dl,EllipseCurve:Fr,LineCurve:ka,LineCurve3:Nl,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Va,SplineCurve:Ha}),Fl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wa=class extends Fl{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ka(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ga(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new za(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Fr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Or=class extends Wa{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wa().fromJSON(s))}return this}};function tg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xa(r,a,e,o,l,c,0),a}function Sp(i,t,e,n,s){let r;if(s===gg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ad(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ad(a/n|0,i[a],i[a+1],r);return r&&Br(r,r.next)&&(Ya(r),r=r.next),r}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||He(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ng(i,n,s,r):eg(i)){t.push(l.i,i.i,c.i),Ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ig(Ws(i),t),Xa(i,t,e,n,s,r,2)):a===2&&sg(i,t,e,n,s,r):Xa(Ws(i),t,e,n,s,r,1);break}}}function eg(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ba(s,o,r,l,a,c,m.x,m.y)&&He(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ng(i,t,e,n){let s=i.prev,r=i,a=i.next;if(He(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),_=Math.max(o,l,c),p=Math.max(h,u,d),x=su(f,m,t,e,n),M=su(_,p,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=x&&v&&v.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&ba(o,h,l,u,c,d,b.x,b.y)&&He(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&ba(o,h,l,u,c,d,v.x,v.y)&&He(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&ba(o,h,l,u,c,d,b.x,b.y)&&He(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&ba(o,h,l,u,c,d,v.x,v.y)&&He(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ig(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Br(n,s)&&Tp(n,e,e.next,s)&&qa(n,s)&&qa(s,n)&&(t.push(n.i,e.i,s.i),Ya(e),Ya(e.next),e=i=s),e=e.next}while(e!==i);return Ws(e)}function sg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dg(a,o)){let l=wp(a,o);a=Ws(a,a.next),l=Ws(l,l.next),Xa(a,t,e,n,s,r,0),Xa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Sp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fg(c))}s.sort(ag);for(let r=0;r<s.length;r++)e=og(s[r],e);return e}function ag(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function og(i,t){let e=lg(i,t);if(!e)return t;let n=wp(e,i);return Ws(n,n.next),Ws(e,e.next)}function lg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);qa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&cg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function cg(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function hg(i,t,e,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ba(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&bp(i,t,e,n,s,r,a,o)}function dg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pg(i,t)&&(qa(i,t)&&qa(t,i)&&mg(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||Br(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function Tp(i,t,e,n){let s=cl(He(i,t,e)),r=cl(He(i,t,n)),a=cl(He(e,n,i)),o=cl(He(e,n,t));return!!(s!==r&&a!==o||s===0&&ll(i,e,t)||r===0&&ll(i,n,t)||a===0&&ll(e,i,n)||o===0&&ll(e,t,n))}function ll(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function cl(i){return i>0?1:i<0?-1:0}function pg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qa(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function mg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wp(i,t){let e=ru(i.i,i.x,i.y),n=ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ad(i,t,e,n){let s=ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var au=class{static triangulate(t,e,n=2){return tg(t,e,n)}},zs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ed(t),Cd(n,t);let a=t.length;e.forEach(Ed);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Cd(n,e[l]);let o=au.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $a=class i extends Qt{constructor(t=new Or([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:xg,b,v=!1,w,y,g,S;if(x){b=x.getSpacedPoints(h),v=!0,d=!1;let J=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,J),y=new N,g=new N,S=new N}d||(p=0,f=0,m=0,_=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!zs.isClockWise(E)&&(E=E.reverse());for(let J=0,nt=I.length;J<nt;J++){let at=I[J];zs.isClockWise(at)&&(I[J]=at.reverse())}function P(J){let at=10000000000000001e-36,Et=J[0];for(let lt=1;lt<=J.length;lt++){let Vt=lt%J.length,Ut=J[Vt],le=Ut.x-Et.x,fe=Ut.y-Et.y,Me=le*le+fe*fe,F=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Et.x),Math.abs(Et.y)),Qe=at*F*F;if(Me<=Qe){J.splice(Vt,1),lt--;continue}Et=Ut}}P(E),I.forEach(P);let O=I.length,z=E;for(let J=0;J<O;J++){let nt=I[J];E=E.concat(nt)}function H(J,nt,at){return nt||Wt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(nt,at)}let B=E.length;function Y(J,nt,at){let Et,lt,Vt,Ut=J.x-nt.x,le=J.y-nt.y,fe=at.x-J.x,Me=at.y-J.y,F=Ut*Ut+le*le,Qe=Ut*Me-le*fe;if(Math.abs(Qe)>Number.EPSILON){let ce=Math.sqrt(F),De=Math.sqrt(fe*fe+Me*Me),ut=nt.x-le/ce,qe=nt.y+Ut/ce,Ht=at.x-Me/De,Zt=at.y+fe/De,C=((Ht-ut)*Me-(Zt-qe)*fe)/(Ut*Me-le*fe);Et=ut+Ut*C-J.x,lt=qe+le*C-J.y;let T=Et*Et+lt*lt;if(T<=2)return new et(Et,lt);Vt=Math.sqrt(T/2)}else{let ce=!1;Ut>Number.EPSILON?fe>Number.EPSILON&&(ce=!0):Ut<-Number.EPSILON?fe<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(Me)&&(ce=!0),ce?(Et=-le,lt=Ut,Vt=Math.sqrt(F)):(Et=Ut,lt=le,Vt=Math.sqrt(F/2))}return new et(Et/Vt,lt/Vt)}let X=[];for(let J=0,nt=z.length,at=nt-1,Et=J+1;J<nt;J++,at++,Et++)at===nt&&(at=0),Et===nt&&(Et=0),X[J]=Y(z[J],z[at],z[Et]);let tt=[],ht,Mt=X.concat();for(let J=0,nt=O;J<nt;J++){let at=I[J];ht=[];for(let Et=0,lt=at.length,Vt=lt-1,Ut=Et+1;Et<lt;Et++,Vt++,Ut++)Vt===lt&&(Vt=0),Ut===lt&&(Ut=0),ht[Et]=Y(at[Et],at[Vt],at[Ut]);tt.push(ht),Mt=Mt.concat(ht)}let Gt;if(p===0)Gt=zs.triangulateShape(z,I);else{let J=[],nt=[];for(let at=0;at<p;at++){let Et=at/p,lt=f*Math.cos(Et*Math.PI/2),Vt=m*Math.sin(Et*Math.PI/2)+_;for(let Ut=0,le=z.length;Ut<le;Ut++){let fe=H(z[Ut],X[Ut],Vt);Rt(fe.x,fe.y,-lt),Et===0&&J.push(fe)}for(let Ut=0,le=O;Ut<le;Ut++){let fe=I[Ut];ht=tt[Ut];let Me=[];for(let F=0,Qe=fe.length;F<Qe;F++){let ce=H(fe[F],ht[F],Vt);Rt(ce.x,ce.y,-lt),Et===0&&Me.push(ce)}Et===0&&nt.push(Me)}}Gt=zs.triangulateShape(J,nt)}let $=Gt.length,xt=m+_;for(let J=0;J<B;J++){let nt=d?H(E[J],Mt[J],xt):E[J];v?(g.copy(w.normals[0]).multiplyScalar(nt.x),y.copy(w.binormals[0]).multiplyScalar(nt.y),S.copy(b[0]).add(g).add(y),Rt(S.x,S.y,S.z)):Rt(nt.x,nt.y,0)}for(let J=1;J<=h;J++)for(let nt=0;nt<B;nt++){let at=d?H(E[nt],Mt[nt],xt):E[nt];v?(g.copy(w.normals[J]).multiplyScalar(at.x),y.copy(w.binormals[J]).multiplyScalar(at.y),S.copy(b[J]).add(g).add(y),Rt(S.x,S.y,S.z)):Rt(at.x,at.y,u/h*J)}for(let J=p-1;J>=0;J--){let nt=J/p,at=f*Math.cos(nt*Math.PI/2),Et=m*Math.sin(nt*Math.PI/2)+_;for(let lt=0,Vt=z.length;lt<Vt;lt++){let Ut=H(z[lt],X[lt],Et);Rt(Ut.x,Ut.y,u+at)}for(let lt=0,Vt=I.length;lt<Vt;lt++){let Ut=I[lt];ht=tt[lt];for(let le=0,fe=Ut.length;le<fe;le++){let Me=H(Ut[le],ht[le],Et);v?Rt(Me.x,Me.y+b[h-1].y,b[h-1].x+at):Rt(Me.x,Me.y,u+at)}}}Ct(),Ot();function Ct(){let J=s.length/3;if(d){let nt=0,at=B*nt;for(let Et=0;Et<$;Et++){let lt=Gt[Et];be(lt[2]+at,lt[1]+at,lt[0]+at)}nt=h+p*2,at=B*nt;for(let Et=0;Et<$;Et++){let lt=Gt[Et];be(lt[0]+at,lt[1]+at,lt[2]+at)}}else{for(let nt=0;nt<$;nt++){let at=Gt[nt];be(at[2],at[1],at[0])}for(let nt=0;nt<$;nt++){let at=Gt[nt];be(at[0]+B*h,at[1]+B*h,at[2]+B*h)}}n.addGroup(J,s.length/3-J,0)}function Ot(){let J=s.length/3,nt=0;_t(z,nt),nt+=z.length;for(let at=0,Et=I.length;at<Et;at++){let lt=I[at];_t(lt,nt),nt+=lt.length}n.addGroup(J,s.length/3-J,1)}function _t(J,nt){let at=J.length;for(;--at>=0;){let Et=at,lt=at-1;lt<0&&(lt=J.length-1);for(let Vt=0,Ut=h+p*2;Vt<Ut;Vt++){let le=B*Vt,fe=B*(Vt+1),Me=nt+Et+le,F=nt+lt+le,Qe=nt+lt+fe,ce=nt+Et+fe;It(Me,F,Qe,ce)}}}function Rt(J,nt,at){l.push(J),l.push(nt),l.push(at)}function be(J,nt,at){ee(J),ee(nt),ee(at);let Et=s.length/3,lt=M.generateTopUV(n,s,Et-3,Et-2,Et-1);Xt(lt[0]),Xt(lt[1]),Xt(lt[2])}function It(J,nt,at,Et){ee(J),ee(nt),ee(Et),ee(nt),ee(at),ee(Et);let lt=s.length/3,Vt=M.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Xt(Vt[0]),Xt(Vt[1]),Xt(Vt[3]),Xt(Vt[1]),Xt(Vt[2]),Xt(Vt[3])}function ee(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Xt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _g(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ul[s.type]().fromJSON(s)),new i(n,t.options)}},xg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(d,1-m),new et(_,1-x)]:[new et(o,1-l),new et(h,1-u),new et(f,1-m),new et(p,1-x)]}};function _g(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Za=class i extends Pl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ja=class i extends Qt{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new et,f=new N,m=new N,_=new N,p=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-p,f.z=x*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=e;M++){let b=n+M*h*s,v=Math.sin(b),w=Math.cos(b);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*v,u.y=t[y].y,u.z=t[y].x*w,a.push(u.x,u.y,u.z),d.x=M/e,d.y=y/(t.length-1),o.push(d.x,d.y);let g=l[3*y+0]*v,S=l[3*y+1],R=l[3*y+0]*w;c.push(g,S,R)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let v=b+M*t.length,w=v,y=v+t.length,g=v+t.length+1,S=v+1;r.push(w,y,S),r.push(g,S,y)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Wn=class i extends Qt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],_=[],p=[];for(let x=0;x<h;x++){let M=x*d-a;for(let b=0;b<c;b++){let v=b*u-r;m.push(v,-M,0),_.push(0,0,1),p.push(b/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let b=M+c*x,v=M+c*(x+1),w=M+1+c*(x+1),y=M+1+c*x;f.push(b,v,y),f.push(v,w,y)}this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ka=class i extends Qt{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new N,m=new et;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let x=r+p/n*a;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let x=0;x<n;x++){let M=x+p,b=M,v=M+n+1,w=M+n+2,y=M+1;o.push(b,v,y),o.push(v,w,y)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xe=class i extends Qt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],m=[],_=[],p=[];for(let x=0;x<=n;x++){let M=[],b=x/n,v=a+b*o,w=t*Math.cos(v),y=Math.sqrt(t*t-w*w),g=0;x===0&&a===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let R=S/e,E=s+R*r;u.x=-y*Math.cos(E),u.y=w,u.z=y*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(R+g,1-b),M.push(c++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<e;M++){let b=h[x][M+1],v=h[x][M],w=h[x+1][M],y=h[x+1][M+1];(x!==0||a>0)&&f.push(b,v,y),(x!==n-1||l<Math.PI)&&f.push(v,w,y)}this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xs=class i extends Qt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,m=new N;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let x=0;x<=s;x++){let M=x/s*r;f.x=(t+e*Math.cos(p))*Math.cos(M),f.y=(t+e*Math.cos(p))*Math.sin(M),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let x=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,b=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(x,M,v),l.push(M,b,v)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zr=class i extends Qt{constructor(t=new Va(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new et,h=new N,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function _(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),M(),x()}function p(b){h=t.getPointAt(b/e,h);let v=a.normals[b],w=a.binormals[b];for(let y=0;y<=s;y++){let g=y/s*Math.PI*2,S=Math.sin(g),R=-Math.cos(g);l.x=R*v.x+S*w.x,l.y=R*v.y+S*w.y,l.z=R*v.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let w=(s+1)*(b-1)+(v-1),y=(s+1)*b+(v-1),g=(s+1)*b+v,S=(s+1)*(b-1)+v;m.push(w,y,S),m.push(y,g,S)}}function M(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)c.x=b/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rd(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Ap={clone:Zs,merge:wn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ol=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ze=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bl=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=t,o=2*e-n;break;case nu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:a=t,l=2*n-e;break;case nu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,x=-d*p+2*d*_-d*m,M=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-f)*p+(1.5+f)*_+.5*m,v=f*p-f*_;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+M*a[c+w]+b*a[l+w]+v*a[u+w];return r}},Gl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hl=class extends _s{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],x=f*d+m*2,M=u[x],b=u[x+1],v=t*d+m*2,w=h[v],y=h[v+1],g=bg(n,e,M,w,s);r[m]=Ep(g,_,b,y,p)}return r}};function Ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ep(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),hl(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case Qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;hl(this.settings)&&(Id(this.settings.inTangents,t),Id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;hl(this.settings)&&(Pd(this.settings.inTangents,t),Pd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&w0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Id(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Tl;var vs=class extends Xn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Aa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ja=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Xn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Aa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new $l,Zl=class{constructor(t){this.manager=t!==void 0?t:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qa=class extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jh=new jt,Ld=new N,Dd=new N,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new N,fl=new Kn,Ei=new N,eo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,fl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ul,fl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new N,Nd=new et,Ud=new et,pn=class extends eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,Nd,Ud),e.subVectors(Ud,Nd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ou=class extends to{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},no=class extends kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qn=class extends eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lu=class extends to{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qi=class extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tr=-90,wr=1,Vr=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new pn(Tr,wr,t,e);r.layers=this.layers,this.add(r);let a=new pn(Tr,wr,t,e);a.layers=this.layers,this.add(a);let o=new pn(Tr,wr,t,e);o.layers=this.layers,this.add(o);let l=new pn(Tr,wr,t,e);l.layers=this.layers,this.add(l);let c=new pn(Tr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Jl=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",Tg=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",wg="[^"+zu.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",ku),Eg=/(WCOD+)?/.source.replace("WCOD",wg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Ig=new RegExp("^"+Ag+Eg+Cg+Rg+"$"),Pg=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],cu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(n)||dl.includes(e.objectIndex)||dl.includes(s)||dl.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=cu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _1=new Float32Array(1);var qu=class qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var hu=qu;function Gu(i,t,e,n){let s=Lg(n);switch(e){case Iu:return i*t;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case co:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case On:case Au:return{byteLength:1,components:1};case Xr:case Eu:case sn:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case mi:case Ql:case Pn:return{byteLength:4,components:1};case Cu:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let _=d[f],p=d[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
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
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ANISOTROPY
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ux=`PhysicalMaterial material;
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
#endif`,Fx=`uniform sampler2D dfgLUT;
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
}`,Ox=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,A_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,C_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform float backgroundBlurriness;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,fv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:zg,alphahash_pars_fragment:kg,alphamap_fragment:Gg,alphamap_pars_fragment:Vg,alphatest_fragment:Hg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:$g,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:Kg,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:tx,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:fx,emissivemap_pars_fragment:dx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:xx,envmap_pars_fragment:_x,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Ix,envmap_vertex:yx,fog_vertex:Mx,fog_pars_vertex:Sx,fog_fragment:bx,fog_pars_fragment:Tx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Cx,lights_pars_begin:Rx,lights_toon_fragment:Px,lights_toon_pars_fragment:Lx,lights_phong_fragment:Dx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Ux,lights_physical_pars_fragment:Fx,lights_fragment_begin:Ox,lights_fragment_maps:Bx,lights_fragment_end:zx,lightprobes_pars_fragment:kx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Wx,map_fragment:Xx,map_pars_fragment:qx,map_particle_fragment:Yx,map_particle_pars_fragment:$x,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:Kx,morphcolor_vertex:jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:f_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:x_,roughnessmap_fragment:__,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:M_,shadowmap_vertex:S_,shadowmask_pars_fragment:b_,skinbase_vertex:T_,skinning_pars_vertex:w_,skinning_vertex:A_,skinnormal_vertex:E_,specularmap_fragment:C_,specularmap_pars_fragment:R_,tonemapping_fragment:I_,tonemapping_pars_fragment:P_,transmission_fragment:L_,transmission_pars_fragment:D_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:F_,worldpos_vertex:O_,background_vert:B_,background_frag:z_,backgroundCube_vert:k_,backgroundCube_frag:G_,cube_vert:V_,cube_frag:H_,depth_vert:W_,depth_frag:X_,distance_vert:q_,distance_frag:Y_,equirect_vert:$_,equirect_frag:Z_,linedashed_vert:J_,linedashed_frag:K_,meshbasic_vert:j_,meshbasic_frag:Q_,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:av,meshphong_frag:ov,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:fv,points_frag:dv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},po=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:qs});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ge),new Vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new ne(new Ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ts||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(i,t,e){return new po(i,{minFilter:Fn,generateMipmaps:t,type:sn,colorSpace:ks,depthBuffer:e})}function $r(i,t,e){return new Re({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:mn,blending:qs,depthTest:!1,depthWrite:!1})}function Rp(i){return $r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(i){return $r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _v=256,Pp=256,vv=512,Zu=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oc(6/r),16),_v),o=Math.min(2*a,Pp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vc(a,!1,!1),n.texture.minFilter=Ge);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=yv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ts||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oc(s),Pp),vv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function yv(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Bi={basic:{uniforms:wn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:wn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:wn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:wn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:wn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:wn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:wn([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:wn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:wn([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:wn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:wn([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:wn([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:wn([Tt.lights,Tt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Bi.physical={uniforms:wn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var zc={r:0,b:0,g:0},Mv=new jt,Kp=new Jt;Kp.set(-1,0,0,0,1,0,0,0,1);function Sv(i,t,e,n,s,r){let a=new yt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function _(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let g=y.mapping;(g===ts||g===bs||g===io||g===so)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(w):y=t.get(y)}return y}function p(w){let y=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let S=w.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==S){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Zu(i)),g.renderTarget=m.fromTexture(y,S,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(w){let y=!1,g=_(w);g===null?b(a,o):g&&g.isColor&&(b(g,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,y){let g=_(y);g&&g.isCubeTexture?(c===void 0&&(c=new ne(new Ve(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Zs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kp),c.material.toneMapped=pe.getTransfer(g.colorSpace)!==Ae,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ne(new Wn(2,2),new Re({name:"BackgroundMaterial",uniforms:Zs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pe.getTransfer(g.colorSpace)!==Ae,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,y){w.getRGB(zc,Bu(i)),e.buffers.color.setClear(zc.r,zc.g,zc.b,y,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:x,addToRenderList:M,dispose:v}}function bv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,D,P,O,z){let H=!1,B=u(I,O,P,D);r!==B&&(r=B,c(r.object)),H=f(I,O,P,z),H&&m(I,O,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(I,D,P,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,D,P,O){let z=O.wireframe===!0,H=n[D.id];H===void 0&&(H={},n[D.id]=H);let B=I.isInstancedMesh===!0?I.id:0,Y=H[B];Y===void 0&&(Y={},H[B]=Y);let X=Y[P.id];X===void 0&&(X={},Y[P.id]=X);let tt=X[z];return tt===void 0&&(tt=d(l()),X[z]=tt),tt}function d(I){let D=[],P=[],O=[];for(let z=0;z<e;z++)D[z]=0,P[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,D,P,O){let z=r.attributes,H=D.attributes,B=0,Y=P.getAttributes();for(let X in Y)if(Y[X].location>=0){let ht=z[X],Mt=H[X];if(Mt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Mt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Mt=I.instanceColor)),ht===void 0||ht.attribute!==Mt||Mt&&ht.data!==Mt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function m(I,D,P,O){let z={},H=D.attributes,B=0,Y=P.getAttributes();for(let X in Y)if(Y[X].location>=0){let ht=H[X];ht===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));let Mt={};Mt.attribute=ht,ht&&ht.data&&(Mt.data=ht.data),z[X]=Mt,B++}r.attributes=z,r.attributesNum=B,r.index=O}function _(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function p(I){x(I,0)}function x(I,D){let P=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;P[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),z[I]!==D&&(i.vertexAttribDivisor(I,D),z[I]=D)}function M(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,O=D.length;P<O;P++)D[P]!==I[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function b(I,D,P,O,z,H,B){B===!0?i.vertexAttribIPointer(I,D,P,z,H):i.vertexAttribPointer(I,D,P,O,z,H)}function v(I,D,P,O){_();let z=O.attributes,H=P.getAttributes(),B=D.defaultAttributeValues;for(let Y in H){let X=H[Y];if(X.location>=0){let tt=z[Y];if(tt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let ht=tt.normalized,Mt=tt.itemSize,Gt=t.get(tt);if(Gt===void 0)continue;let $=Gt.buffer,xt=Gt.type,Ct=Gt.bytesPerElement,Ot=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===Ql;if(tt.isInterleavedBufferAttribute){let _t=tt.data,Rt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,be=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let It=0;It<X.locationSize;It++)x(X.location+It,_t.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let It=0;It<X.locationSize;It++)p(X.location+It);i.bindBuffer(i.ARRAY_BUFFER,$);for(let It=0;It<X.locationSize;It++)b(X.location+It,Mt/X.locationSize,xt,ht,Rt*Ct,(be+Mt/X.locationSize*It)*Ct,Ot)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)x(X.location+_t,tt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<X.locationSize;_t++)p(X.location+_t);i.bindBuffer(i.ARRAY_BUFFER,$);for(let _t=0;_t<X.locationSize;_t++)b(X.location+_t,Mt/X.locationSize,xt,ht,Mt*Ct,Mt/X.locationSize*_t*Ct,Ot)}}else if(B!==void 0){let ht=B[Y];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(X.location,ht);break;case 3:i.vertexAttrib3fv(X.location,ht);break;case 4:i.vertexAttrib4fv(X.location,ht);break;default:i.vertexAttrib1fv(X.location,ht)}}}}M()}function w(){R();for(let I in n){let D=n[I];for(let P in D){let O=D[P];for(let z in O){let H=O[z];for(let B in H)h(H[B].object),delete H[B];delete O[z]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let P in D){let O=D[P];for(let z in O){let H=O[z];for(let B in H)h(H[B].object),delete H[B];delete O[z]}}delete n[I.id]}function g(I){for(let D in n){let P=n[D];for(let O in P){let z=P[O];if(z[I.id]===void 0)continue;let H=z[I.id];for(let B in H)h(H[B].object),delete H[B];delete z[I.id]}}}function S(I){for(let D in n){let P=n[D],O=I.isInstancedMesh===!0?I.id:0,z=P[O];if(z!==void 0){for(let H in z){let B=z[H];for(let Y in B)h(B[Y].object),delete B[Y];delete z[H]}delete P[O],Object.keys(P).length===0&&delete n[D]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Tv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==gi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==On&&g!==Pn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:y}}function Av(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,b=M*4,v=x.clippingState||null;l.value=v,v=h(m,d,b,f);for(let w=0;w!==b;++w)v[w]=e[w];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let x=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<x)&&(p=new Float32Array(x));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Lp=256,Ev=3,Cv=20,jp=256,Qp=16,Rv=3,Iv=new N,Pv=new yt,Yr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Iv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Pv));let p=new Vr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lp,Oc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===bs?this._setSize(t.image.length===0?Lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vc(t,!1,!1),n=Math.log2(t)-Ev;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lv(),this._integrationMaterial=Dv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Rv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Lv(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jp}u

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
	`)}function Dv(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qp}},`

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
	`)}function Nv(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cv}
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
	`)}function Uv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===io||f===so)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new po(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===io||f===so,_=f===ts||f===bs;if(m||_){let p=e.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Yr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return m&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Yr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===io?d.mapping=ts:f===so&&(d.mapping=bs),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Fv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function Ov(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let M=_!==null?_.count:p.count-1,b=p.count>=65535?Vs:Gs,v=new b(Math.ceil(M/3)*6,1),w=v.array;if(_!==null){let g=_.array;x=_.version;for(let S=0,R=0;S<M;S+=3){let E=g[S+0],I=g[S+1],D=g[S+2];w[R++]=E,w[R++]=I,w[R++]=I,w[R++]=D,w[R++]=D,w[R++]=E}}else{x=p.version;for(let g=0,S=0;g<M;g+=3){let R=g+0,E=g+1,I=g+2;w[S++]=R,w[S++]=E,w[S++]=E,w[S++]=I,w[S++]=I,w[S++]=R}}v.version=x;let y=r.get(m);y&&t.remove(y),r.set(m,v)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Bv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kv(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*w*4*u),g=new Ia(y,v,w,u);g.type=Pn,g.needsUpdate=!0;let S=b*4;for(let E=0;E<u;E++){let I=p[E],D=x[E],P=M[E],O=v*w*4*E;for(let z=0;z<I.count;z++){let H=z*S;f===!0&&(s.fromBufferAttribute(I,z),y[O+H+0]=s.x,y[O+H+1]=s.y,y[O+H+2]=s.z,y[O+H+3]=0),m===!0&&(s.fromBufferAttribute(D,z),y[O+H+4]=s.x,y[O+H+5]=s.y,y[O+H+6]=s.z,y[O+H+7]=0),_===!0&&(s.fromBufferAttribute(P,z),y[O+H+8]=s.x,y[O+H+9]=s.y,y[O+H+10]=s.z,y[O+H+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new et(v,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Vv={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function Hv(i,t,e,n,s,r){let a=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qt;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let u=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ne(h,u),f=new Qn(-1,1,1,-1,0,1),m=null,_=null,p=!1,x,M=null,b=[],v=!1,w=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(y,g)}},this.setEffects=function(y){b=y,v=b.length>0&&b[0].isRenderPass===!0;let g=a.width,S=a.height;b.length>0&&o===null&&(o=new $e(g,S,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(g,S,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ji(g,S),r===!0&&(c.format=Fi,c.type=$s)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<b.length;E++){let I=b[E];I.setSize&&I.setSize(g,S),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,g){if(p||y.toneMapping===ti&&b.length===0)return!1;if(M=g,g!==null){let S=g.width,R=g.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return v===!1&&y.setRenderTarget(a),x=y.toneMapping,y.toneMapping=ti,!0},this.hasRenderPass=function(){return v},this.end=function(y){y.toneMapping=x,p=!0;let g=performance.now(),S=(g-w)/1e3;w=g;let R=a,E=o;for(let I=0;I<b.length;I++){let D=b[I];D.enabled!==!1&&(D.render(y,E,R,S),D.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,u.defines={},pe.getTransfer(m)===Ae&&(u.defines.SRGB_TRANSFER="");let I=Vv[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(M),y.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tm=new In,em=new ji(1,1),nm=new Oa(1),im=new Ia,sm=new Cl,rm=new Fa,Dp=[],Np=[],Up=new Float32Array(16),Fp=new Float32Array(9),Op=new Float32Array(4);function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wc(i,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function $v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Op.set(n),i.uniformMatrix2fv(this.addr,!1,Op),hn(e,n)}}function Zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Fp.set(n),i.uniformMatrix3fv(this.addr,!1,Fp),hn(e,n)}}function Jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Up.set(n),i.uniformMatrix4fv(this.addr,!1,Up),hn(e,n)}}function Kv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Xc(i){return i.version===0&&(i.compareFunction=Nu,i.needsUpdate=!0),i}function ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(em):r=tm,e.setTexture2D(t||r,s)}function ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sm,s)}function oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc(nm):r=rm,e.setTextureCube(t||r,s)}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||im,s)}function cy(i){switch(i){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return $v;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}function hy(i,t){i.uniform1fv(this.addr,t)}function uy(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function fy(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function dy(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function py(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function my(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gy(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xy(i,t){i.uniform1iv(this.addr,t)}function _y(i,t){i.uniform2iv(this.addr,t)}function vy(i,t){i.uniform3iv(this.addr,t)}function yy(i,t){i.uniform4iv(this.addr,t)}function My(i,t){i.uniform1uiv(this.addr,t)}function Sy(i,t){i.uniform2uiv(this.addr,t)}function by(i,t){i.uniform3uiv(this.addr,t)}function Ty(i,t){i.uniform4uiv(this.addr,t)}function wy(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xc(em):a=tm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ay(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sm,r[a])}function Ey(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xc(nm):a=rm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Cy(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||im,r[a])}function Ry(i){switch(i){case 5126:return hy;case 35664:return uy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return _y;case 35668:case 35672:return vy;case 35669:case 35673:return yy;case 5125:return My;case 36294:return Sy;case 36295:return by;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Cy}}var Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ry(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Bp(i,t){i.seq.push(t),i.map[t.id]=t}function Iy(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),a=Yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bp(e,c===void 0?new Ju(o,i,t):new Ku(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ju(o),Bp(e,u)),e=u}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Iy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Py=37297,Ly=0;function Dy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kp=new Jt;function Ny(i){pe._getMatrix(kp,pe.workingColorSpace,i);let t=`mat3( ${kp.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ea:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dy(i.getShaderSource(t),o)}else return r}function Uy(i,t){let e=Ny(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fy={[xu]:"Linear",[_u]:"Reinhard",[vu]:"Cineon",[yu]:"ACESFilmic",[Su]:"AgX",[bu]:"Neutral",[Mu]:"Custom"};function Oy(i,t){let e=Fy[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new N;function By(){pe.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fo(i){return i!==""}function Vp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(i){return i.replace(Vy,Hy)}function Hy(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qu(e)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(i){return i.replace(Wy,Xy)}function Xy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qy={[Xs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function Yy(i){return qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $y={[bs]:"ENVMAP_MODE_REFRACTION"};function Zy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$y[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jy={[gu]:"ENVMAP_BLENDING_MULTIPLY",[ip]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function Ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jy[i.combine]||"ENVMAP_BLENDING_NONE"}function jy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zy(e),u=Ky(e),d=zy(e),f=ky(r),m=s.createProgram(),_,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(_=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?te.tonemapping_pars_fragment:"",e.toneMapping!==ti?Oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),By(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),a=Qu(a),a=Vp(a,e),a=Hp(a,e),o=Qu(o),o=Vp(o,e),o=Hp(o,e),a=Wp(a),o=Wp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+_+a,b=x+p+o,v=zp(s,s.VERTEX_SHADER,M),w=zp(s,s.FRAGMENT_SHADER,b);s.attachShader(m,v),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(w)||"",O=I.trim(),z=D.trim(),H=P.trim(),B=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,w);else{let X=Gp(s,v,"vertex"),tt=Gp(s,w,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+X+`
`+tt)}else O!==""?Yt("WebGLProgram: Program Info Log:",O):(z===""||H==="")&&(Y=!1);Y&&(E.diagnostics={runnable:B,programLog:O,vertexShader:{log:z,prefix:_},fragmentShader:{log:H,prefix:p}})}s.deleteShader(v),s.deleteShader(w),g=new qr(s,m),S=Gy(s,m)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Py)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ly++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=w,this}var Qy=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ef(t),e.set(t,n)),n}},ef=class{constructor(t){this.id=Qy++,this.code=t,this.usedTimes=0}};function tM(i){return i===Ts||i===co||i===ho}function eM(i,t,e,n,s,r){let a=new Pa,o=new tf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,R,E,I,D){let P=E.fog,O=I.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||z,H),Y=d[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&Yt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=tt!==void 0?tt.length:0,Mt=0;O.morphAttributes.position!==void 0&&(Mt=1),O.morphAttributes.normal!==void 0&&(Mt=2),O.morphAttributes.color!==void 0&&(Mt=3);let Gt,$,xt,Ct;if(Y){let bt=Bi[Y];Gt=bt.vertexShader,$=bt.fragmentShader}else{Gt=g.vertexShader,$=g.fragmentShader;let bt=o.getVertexShaderStage(g),re=o.getFragmentShaderStage(g);o.update(g,bt,re),xt=bt.id,Ct=re.id}let Ot=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Rt=I.isInstancedMesh===!0,be=I.isBatchedMesh===!0,It=!!g.map,ee=!!g.matcap,Xt=!!B,J=Xt&&B.isPMREMTexture===!0,nt=!!g.aoMap,at=!!g.lightMap,Et=!!g.bumpMap&&g.wireframe===!1,lt=!!g.normalMap,Vt=!!g.displacementMap,Ut=!!g.emissiveMap,le=!!g.metalnessMap,fe=!!g.roughnessMap,Me=g.anisotropy>0,F=g.clearcoat>0,Qe=g.diffuseRoughness>0,ce=g.dispersion>0,De=g.retroreflectivity>0,ut=g.iridescence>0,qe=g.sheen>0,Ht=g.transmission>0,Zt=Me&&!!g.anisotropyMap,C=F&&!!g.clearcoatMap,T=F&&!!g.clearcoatNormalMap,k=F&&!!g.clearcoatRoughnessMap,it=Qe&&!!g.diffuseRoughnessMap,Q=ut&&!!g.iridescenceMap,ft=ut&&!!g.iridescenceThicknessMap,pt=qe&&!!g.sheenColorMap,K=qe&&!!g.sheenRoughnessMap,j=!!g.specularMap,dt=!!g.specularColorMap,Pt=!!g.specularIntensityMap,L=Ht&&!!g.transmissionMap,Z=Ht&&!!g.thicknessMap,st=!!g.gradientMap,ot=!!g.alphaMap,vt=g.alphaTest>0,St=!!g.alphaHash,qt=!!g.extensions,rt=ti;g.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(rt=i.toneMapping);let se=J?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ft={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Gt,fragmentShader:$,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:Ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:be,batchingColor:be&&I._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&I.instanceColor!==null,instancingMorph:Rt&&I.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:It,matcap:ee,envMap:Xt,envMapMode:Xt&&B.mapping,envMapPMREM:J,envMapMaxLod:J?se.length-1:null,envMapSize:J?se[0].width:null,aoMap:nt,lightMap:at,bumpMap:Et,normalMap:lt,displacementMap:Vt,emissiveMap:Ut,normalMapObjectSpace:lt&&g.normalMapType===op,normalMapTangentSpace:lt&&g.normalMapType===Fc,packedNormalMap:lt&&g.normalMapType===Fc&&tM(g.normalMap.format),metalnessMap:le,roughnessMap:fe,anisotropy:Me,anisotropyMap:Zt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Qe,diffuseRoughnessMap:it,dispersion:ce,retroreflection:De,iridescence:ut,iridescenceMap:Q,iridescenceThicknessMap:ft,sheen:qe,sheenColorMap:pt,sheenRoughnessMap:K,specularMap:j,specularColorMap:dt,specularIntensityMap:Pt,transmission:Ht,transmissionMap:L,thicknessMap:Z,gradientMap:st,opaque:g.transparent===!1&&g.blending===Wr&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:vt,alphaHash:St,combine:g.combine,mapUv:It&&f(g.map.channel),aoMapUv:nt&&f(g.aoMap.channel),lightMapUv:at&&f(g.lightMap.channel),bumpMapUv:Et&&f(g.bumpMap.channel),normalMapUv:lt&&f(g.normalMap.channel),displacementMapUv:Vt&&f(g.displacementMap.channel),emissiveMapUv:Ut&&f(g.emissiveMap.channel),metalnessMapUv:le&&f(g.metalnessMap.channel),roughnessMapUv:fe&&f(g.roughnessMap.channel),anisotropyMapUv:Zt&&f(g.anisotropyMap.channel),clearcoatMapUv:C&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:dt&&f(g.specularColorMap.channel),specularIntensityMapUv:Pt&&f(g.specularIntensityMap.channel),transmissionMapUv:L&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:ot&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(lt||Me),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(It||ot),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&lt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:It&&g.map.isVideoTexture===!0&&pe.getTransfer(g.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ut&&g.emissiveMap.isVideoTexture===!0&&pe.getTransfer(g.emissiveMap.colorSpace)===Ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ke,flipSided:g.side===mn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&g.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)S.push(R),S.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(p(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=d[g.type],R;if(S){let E=Bi[S];R=Ap.clone(E.uniforms)}else R=g.uniforms;return R}function b(g,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new jy(i,S,g,s),c.push(R),h.set(S,R)),R}function v(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:M,acquireProgram:b,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:y}}function nM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,p,x){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:x},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=p,M.group=x),t++,M}function l(d,f,m,_,p,x,M){M.reversedDepth===!0&&(p=-p);let b=o(d,f,m,_,p,x);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(d,f,m,_,p,x){let M=o(d,f,m,_,p,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||iM),n.length>1&&n.sort(f||qp),s.length>1&&s.sort(f||qp)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function sM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yp,i.set(n,[a])):s>=r.length?(a=new Yp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new yt};break;case"SpotLight":e={position:new N,direction:new N,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function aM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var oM=0;function lM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cM(i){let t=new rM,e=aM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new jt,a=new jt;function o(c){let h=0,u=0,d=0,f=0,m=0,_=0,p=0,x=0,M=0,b=0,v=0,w=0,y=0,g=0,S=0,R=0;c.sort(lM);for(let I=0,D=c.length;I<D;I++){let P=c[I],O=P.color,z=P.intensity,H=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ts?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,tt=e.get(P);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=B;let ht=X.getViewportCount();for(let Mt=0;Mt<ht;Mt++)n.sunShadowMatrix[_+Mt]=X.getMatrix(Mt),n.sunShadowCascade[_+Mt]=X._cascadeData[Mt];_+=ht,m++}n.sun[f]=Y,f++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,tt=e.get(P);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=Y,p++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(O).multiplyScalar(z),Y.distance=H,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[M]=Y;let X=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[M]=X.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=B,g++}M++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(O).multiplyScalar(z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=Y,b++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let X=P.shadow,tt=e.get(P);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[x]=tt,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=P.shadow.matrix,y++}n.point[x]=Y,x++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(z),Y.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[v]=Y,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==x||E.spotLength!==M||E.rectAreaLength!==b||E.hemiLength!==v||E.numSunShadows!==m||E.numDirectionalShadows!==w||E.numPointShadows!==y||E.numSpotShadows!==g||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=b,n.point.length=x,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=p,E.pointLength=x,E.spotLength=M,E.rectAreaLength=b,E.hemiLength=v,E.numSunShadows=m,E.numDirectionalShadows=w,E.numPointShadows=y,E.numSpotShadows=g,E.numSpotMaps=S,n.version=oM++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,p=0,x=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let v=c[M];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(v.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(v.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function $p(i){let t=new cM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $p(i),t.set(s,[o])):r>=a.length?(o=new $p(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,dM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],pM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Zp=new jt,uo=new N,$u=new N;function mM(i,t,e){let n=new ms,s=new et,r=new et,a=new Se,o=new Bl,l=new zl,c={},h=e.maxTextureSize,u={[Ms]:mn,[mn]:Ms,[ke]:ke},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:uM,fragmentShader:fM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Qt;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let x=this.type;this.render=function(y,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Bd&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(qs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=x!==this.type;P&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=y.length;O<z;O++){let H=y[O],B=H.shadow;if(B===void 0){Yt("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Hr){if(H.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $e(s.x,s.y,{format:Ts,type:sn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new ji(s.x,s.y,Pn),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Ii,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=We,B.map.depthTexture.magFilter=We}else H.isPointLight?(B.map=new po(s.x),B.map.depthTexture=new Oa(s.x,mi)):(B.map=new $e(s.x,s.y),B.map.depthTexture=new ji(s.x,s.y,mi)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Ii,this.type===Xs?(B.map.depthTexture.compareFunction=X?Du:Lu,B.map.depthTexture.minFilter=Ge,B.map.depthTexture.magFilter=Ge):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=We,B.map.depthTexture.magFilter=We);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,S);let ht=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Mt=0;Mt<tt;Mt++){let Gt=B.getCamera(Mt);if(H.isPointLight){let $=B.camera,xt=B.matrix,Ct=H.distance||$.far;Ct!==$.far&&($.far=Ct,$.updateProjectionMatrix()),uo.setFromMatrixPosition(H.matrixWorld),$.position.copy(uo),$u.copy($.position),$u.add(dM[Mt]),$.up.copy(pM[Mt]),$.lookAt($u),$.updateMatrixWorld(),xt.makeTranslation(-uo.x,-uo.y,-uo.z),Zp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Zp,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(Mt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}n=B.getFrustum(Mt),v(g,S,Gt,H,ht,this.type)}B.isPointLightShadow!==!0&&this.type===Hr&&M(B,S),B.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(R,E,I)};function M(y,g){let S=t.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new $e(s.x,s.y,{format:Ts,type:sn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,S,f,_,null)}function b(y,g,S,R){let E=null,I=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)E=I;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=E.uuid,P=g.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let z=O[P];z===void 0&&(z=E.clone(),O[P]=z,g.addEventListener("dispose",w)),E=z}if(E.visible=g.visible,E.wireframe=g.wireframe,R===Hr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=S}return E}function v(y,g,S,R,E,I){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===Hr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let O=t.update(y),z=y.material;if(Array.isArray(z)){let H=O.groups;for(let B=0,Y=H.length;B<Y;B++){let X=H[B],tt=z[X.materialIndex];if(tt&&tt.visible){let ht=b(y,tt,R,I);y.onBeforeShadow(i,y,g,S,O,ht,X),i.renderBufferDirect(S,null,O,ht,y,X),y.onAfterShadow(i,y,g,S,O,ht,X)}}}else if(z.visible){let H=b(y,z,R,I);y.onBeforeShadow(i,y,g,S,O,H,null),i.renderBufferDirect(S,null,O,H,y,null),y.onAfterShadow(i,y,g,S,O,H,null)}}let P=y.children;for(let O=0,z=P.length;O<z;O++)v(P[O],g,S,R,E,I)}function w(y){y.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function gM(i,t){function e(){let L=!1,Z=new Se,st=null,ot=new Se(0,0,0,0);return{setMask:function(vt){st!==vt&&!L&&(i.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){L=vt},setClear:function(vt,St,qt,rt,se){se===!0&&(vt*=rt,St*=rt,qt*=rt),Z.set(vt,St,qt,rt),ot.equals(Z)===!1&&(i.clearColor(vt,St,qt,rt),ot.copy(Z))},reset:function(){L=!1,st=null,ot.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,st=null,ot=null,vt=null;return{setReversed:function(St){if(Z!==St){let qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Z=St;let rt=vt;vt=null,this.setClear(rt)}},getReversed:function(){return Z},setTest:function(St){St?_t(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(St){st!==St&&!L&&(i.depthMask(St),st=St)},setFunc:function(St){if(Z&&(St=xp[St]),ot!==St){switch(St){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=St}},setLocked:function(St){L=St},setClear:function(St){vt!==St&&(vt=St,Z&&(St=1-St),i.clearDepth(St))},reset:function(){L=!1,st=null,ot=null,vt=null,Z=!1}}}function s(){let L=!1,Z=null,st=null,ot=null,vt=null,St=null,qt=null,rt=null,se=null;return{setTest:function(Ft){L||(Ft?_t(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!L&&(i.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,bt,re){(st!==Ft||ot!==bt||vt!==re)&&(i.stencilFunc(Ft,bt,re),st=Ft,ot=bt,vt=re)},setOp:function(Ft,bt,re){(St!==Ft||qt!==bt||rt!==re)&&(i.stencilOp(Ft,bt,re),St=Ft,qt=bt,rt=re)},setLocked:function(Ft){L=Ft},setClear:function(Ft){se!==Ft&&(i.clearStencil(Ft),se=Ft)},reset:function(){L=!1,Z=null,st=null,ot=null,vt=null,St=null,qt=null,rt=null,se=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,p=!1,x=null,M=null,b=null,v=null,w=null,y=null,g=null,S=new yt(0,0,0),R=0,E=!1,I=null,D=null,P=null,O=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Y>=2);let tt=null,ht={},Mt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),$=new Se().fromArray(Mt),xt=new Se().fromArray(Gt);function Ct(L,Z,st,ot){let vt=new Uint8Array(4),St=i.createTexture();i.bindTexture(L,St),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<st;qt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Z+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return St}let Ot={};Ot[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Er),lt(!1),Vt(uu),_t(i.CULL_FACE),at(qs);function _t(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Rt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function be(L,Z){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[L]===Z?!1:(i.bindFramebuffer(L,Z),d[L]=Z,!0)}function It(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function ee(L,Z){let st=m,ot=!1;if(L){st=f.get(Z),st===void 0&&(st=[],f.set(Z,st));let vt=L.textures;if(st.length!==vt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let St=0,qt=vt.length;St<qt;St++)st[St]=i.COLOR_ATTACHMENT0+St;st.length=vt.length,ot=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ot=!0);ot&&i.drawBuffers(st)}function Xt(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let J={[Ys]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};J[Vd]=i.MIN,J[Hd]=i.MAX;let nt={[Wd]:i.ZERO,[Xd]:i.ONE,[qd]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Jd]:i.DST_COLOR,[$d]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function at(L,Z,st,ot,vt,St,qt,rt,se,Ft){if(L===qs){p===!0&&(Rt(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),L!==zd){if(L!==x||Ft!==E){if((M!==Ys||w!==Ys)&&(i.blendEquation(i.FUNC_ADD),M=Ys,w=Ys),Ft)switch(L){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}b=null,v=null,y=null,g=null,S.set(0,0,0),R=0,x=L,E=Ft}return}vt=vt||Z,St=St||st,qt=qt||ot,(Z!==M||vt!==w)&&(i.blendEquationSeparate(J[Z],J[vt]),M=Z,w=vt),(st!==b||ot!==v||St!==y||qt!==g)&&(i.blendFuncSeparate(nt[st],nt[ot],nt[St],nt[qt]),b=st,v=ot,y=St,g=qt),(rt.equals(S)===!1||se!==R)&&(i.blendColor(rt.r,rt.g,rt.b,se),S.copy(rt),R=se),x=L,E=!1}function Et(L,Z){L.side===ke?Rt(i.CULL_FACE):_t(i.CULL_FACE);let st=L.side===mn;Z&&(st=!st),lt(st),L.blending===Wr&&L.transparent===!1?at(qs):at(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;o.setTest(ot),ot&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Vt(L){L!==Fd?(_t(i.CULL_FACE),L!==D&&(L===uu?i.cullFace(i.BACK):L===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),D=L}function Ut(L){L!==P&&(B&&i.lineWidth(L),P=L)}function le(L,Z,st){L?(_t(i.POLYGON_OFFSET_FILL),(O!==Z||z!==st)&&(O=Z,z=st,a.getReversed()&&(Z=-Z,st=-st),i.polygonOffset(Z,st))):Rt(i.POLYGON_OFFSET_FILL)}function fe(L){L?_t(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Me(L){L===void 0&&(L=i.TEXTURE0+H-1),tt!==L&&(i.activeTexture(L),tt=L)}function F(L,Z,st){st===void 0&&(tt===null?st=i.TEXTURE0+H-1:st=tt);let ot=ht[st];ot===void 0&&(ot={type:void 0,texture:void 0},ht[st]=ot),(ot.type!==L||ot.texture!==Z)&&(tt!==st&&(i.activeTexture(st),tt=st),i.bindTexture(L,Z||Ot[L]),ot.type=L,ot.texture=Z)}function Qe(){let L=ht[tt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function ut(){try{i.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function qe(){try{i.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function it(){try{i.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Q(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ft(L,Z){u[L]!==Z&&(i.pixelStorei(L,Z),u[L]=Z)}function pt(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function K(L){xt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),xt.copy(L))}function j(L,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let ot=st.get(L);ot===void 0&&(ot=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,ot,ot),st.set(L,ot))}function dt(L,Z,st){let vt=c.get(Z).get(L);l[vt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,st),l[vt]=st)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,ht={},d={},l={},f=new WeakMap,m=[],_=null,p=!1,x=null,M=null,b=null,v=null,w=null,y=null,g=null,S=new yt(0,0,0),R=0,E=!1,I=null,D=null,P=null,O=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Rt,bindFramebuffer:be,getBoundFramebuffer:It,drawBuffers:ee,useProgram:Xt,setBlending:at,setMaterial:Et,setFlipSided:lt,setCullFace:Vt,setLineWidth:Ut,setPolygonOffset:le,setScissorTest:fe,activeTexture:Me,bindTexture:F,unbindTexture:Qe,compressedTexImage2D:ce,compressedTexImage3D:De,texImage2D:k,texImage3D:it,pixelStorei:ft,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:C,texStorage3D:T,texSubImage2D:ut,texSubImage3D:qe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Zt,scissor:pt,viewport:K,reset:Pt}}function xM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,T){return p?new OffscreenCanvas(C,T):Ca("canvas")}function M(C,T,k){let it=1,Q=Zt(C);if((Q.width>k||Q.height>k)&&(it=k/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ft=Math.floor(it*Q.width),pt=Math.floor(it*Q.height);d===void 0&&(d=x(ft,pt));let K=T?x(ft,pt):d;return K.width=ft,K.height=pt,K.getContext("2d").drawImage(C,0,0,ft,pt),Yt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ft+"x"+pt+")."),K}else return"data"in C&&Yt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function b(C){return C.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,T,k,it,Q,ft=!1){if(C!==null){if(i[C]!==void 0)return i[C];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;it&&(pt=t.get("EXT_texture_norm16"),pt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&pt&&(K=pt.R16_EXT),k===i.SHORT&&pt&&(K=pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),T===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&pt&&(K=pt.RG16_EXT),k===i.SHORT&&pt&&(K=pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&pt&&(K=pt.RGB16_EXT),k===i.SHORT&&pt&&(K=pt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let j=ft?Ea:pe.getTransfer(Q);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=j===Ae?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&pt&&(K=pt.RGBA16_EXT),k===i.SHORT&&pt&&(K=pt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(C,T){let k;return C?T===null||T===mi||T===$s?k=i.DEPTH24_STENCIL8:T===Pn?k=i.DEPTH32F_STENCIL8:T===Xr&&(k=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===$s?k=i.DEPTH_COMPONENT24:T===Pn?k=i.DEPTH_COMPONENT32F:T===Xr&&(k=i.DEPTH_COMPONENT16),k}function S(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==Ge?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function I(C){P(C.target)}function D(C){O(C.target)}function P(C){C.removeEventListener("dispose",I),E(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function O(C){C.removeEventListener("dispose",D),E(C),Y(C)}function z(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):P(T))}m.clear(),u.clear()}function H(C){let T=n.get(C);if(T.__webglInit===void 0)return;let k=C.source,it=f.get(k);if(it){let Q=it[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(it).length===0&&f.delete(k)}n.remove(C)}function B(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let k=C.source,it=f.get(k);delete it[T.__cacheKey],a.memory.textures--}function Y(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&P(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ft=0;ft<T.__webglFramebuffer[Q].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=C.textures;for(let Q=0,ft=it.length;Q<ft;Q++){let pt=n.get(it[Q]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(C)}let X=0;function tt(){X=0}function ht(){return X}function Mt(C){X=C}function Gt(){let C=X;return C>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function xt(C,T){let k=n.get(C);if(C.isVideoTexture&&qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let it=C.image;if(it===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function Ct(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){at(k,C,T);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function Ot(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){at(k,C,T);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function _t(C,T){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Et(k,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let Rt={[Ji]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},be={[We]:i.NEAREST,[jl]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[rp]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},It={[cp]:i.NEVER,[Nu]:i.ALWAYS,[hp]:i.LESS,[Lu]:i.LEQUAL,[up]:i.EQUAL,[Du]:i.GEQUAL,[fp]:i.GREATER,[dp]:i.NOTEQUAL};function ee(C,T){let k=T.magFilter,it=T.minFilter;if(T.type===Pn&&T.format!==Ii&&T.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((k!==We||it!==We&&it!==jl)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=We,it=it!==We&&it!==Ge&&T.mipmaps.length>0?jl:We),i.texParameteri(C,i.TEXTURE_WRAP_S,Rt[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Rt[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Rt[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,be[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,be[it]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===We||T.minFilter!==wu&&T.minFilter!==Fn||T.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Xt(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let it=T.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let ft=$(T);if(ft!==C.__cacheKey){Q[ft]===void 0&&(Q[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ft].usedTimes++;let pt=Q[C.__cacheKey];pt!==void 0&&(Q[C.__cacheKey].usedTimes--,pt.usedTimes===0&&B(T)),C.__cacheKey=ft,C.__webglTexture=Q[ft].texture}return k}function J(C,T,k){return Math.floor(Math.floor(C/k)/T)}function nt(C,T,k,it){let ft=C.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,it,T.data);else{ft.sort((Pt,L)=>Pt.start-L.start);let pt=0;for(let Pt=1;Pt<ft.length;Pt++){let L=ft[pt],Z=ft[Pt],st=L.start+L.count,ot=J(Z.start,T.width,4),vt=J(L.start,T.width,4);Z.start<=st+1&&ot===vt&&J(Z.start+Z.count-1,T.width,4)===ot?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++pt,ft[pt]=Z)}ft.length=pt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Pt=0,L=ft.length;Pt<L;Pt++){let Z=ft[Pt],st=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),vt=st%T.width,St=Math.floor(st/T.width),qt=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,vt,St,qt,rt,k,it,T.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function at(C,T,k){let it=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=i.TEXTURE_3D);let Q=Xt(C,T),ft=T.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+k);let pt=n.get(ft);if(ft.version!==pt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=pe.getPrimaries(pe.workingColorSpace),se=T.colorSpace===es?null:pe.getPrimaries(T.colorSpace),Ft=T.colorSpace===es||rt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=M(T.image,!1,s.maxTextureSize);j=Ht(T,j);let dt=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),L=y(T.internalFormat,dt,Pt,T.normalized,T.colorSpace,T.isVideoTexture);ee(it,T);let Z,st=T.mipmaps,ot=T.isVideoTexture!==!0,vt=pt.__version===void 0||Q===!0,St=ft.dataReady,qt=S(T,j);if(T.isDepthTexture)L=g(T.format===Fi,T.type),vt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,L,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,dt,Pt,null));else if(T.isDataTexture)if(st.length>0){ot&&vt&&e.texStorage2D(i.TEXTURE_2D,qt,L,st[0].width,st[0].height);for(let rt=0,se=st.length;rt<se;rt++)Z=st[rt],ot?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,dt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,rt,L,Z.width,Z.height,0,dt,Pt,Z.data);T.generateMipmaps=!1}else ot?(vt&&e.texStorage2D(i.TEXTURE_2D,qt,L,j.width,j.height),St&&nt(T,j,dt,Pt)):e.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,dt,Pt,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,L,st[0].width,st[0].height,j.depth);for(let rt=0,se=st.length;rt<se;rt++)if(Z=st[rt],T.format!==gi)if(dt!==null)if(ot){if(St)if(T.layerUpdates.size>0){let Ft=Gu(Z.width,Z.height,T.format,T.type);for(let bt of T.layerUpdates){let re=Z.data.subarray(bt*Ft/Z.data.BYTES_PER_ELEMENT,(bt+1)*Ft/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,bt,Z.width,Z.height,1,dt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,j.depth,dt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,L,Z.width,Z.height,j.depth,0,Z.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,j.depth,dt,Pt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,L,Z.width,Z.height,j.depth,0,dt,Pt,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&vt&&e.texStorage2D(i.TEXTURE_2D,qt,L,st[0].width,st[0].height);for(let rt=0,se=st.length;rt<se;rt++)Z=st[rt],T.format!==gi?dt!==null?ot?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,L,Z.width,Z.height,0,Z.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,dt,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,rt,L,Z.width,Z.height,0,dt,Pt,Z.data)}else if(T.isDataArrayTexture)if(ot){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,L,j.width,j.height,j.depth),St)if(T.layerUpdates.size>0){let rt=Gu(j.width,j.height,T.format,T.type);for(let se of T.layerUpdates){let Ft=j.data.subarray(se*rt/j.data.BYTES_PER_ELEMENT,(se+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,j.width,j.height,1,dt,Pt,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,Pt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,dt,Pt,j.data);else if(T.isData3DTexture)ot?(vt&&e.texStorage3D(i.TEXTURE_3D,qt,L,j.width,j.height,j.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,Pt,j.data)):e.texImage3D(i.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,dt,Pt,j.data);else if(T.isFramebufferTexture){if(vt)if(ot)e.texStorage2D(i.TEXTURE_2D,qt,L,j.width,j.height);else{let rt=j.width,se=j.height;for(let Ft=0;Ft<qt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,L,rt,se,0,dt,Pt,null),rt>>=1,se>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),u.add(T),rt.onpaint=re=>{let tn=re.changedElements;for(let oi of u)tn.includes(oi.image)&&(oi.needsUpdate=!0)},rt.requestPaint();return}let se;try{se=rt.getElementImageDefaultSize(j)}catch(re){if(re.name!=="InvalidStateError")throw re;rt.requestPaint();return}let Ft=Math.ceil(se.width),bt=Math.ceil(se.height);if(Ft===0||bt===0)return;(vt||C.__width!==Ft||C.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ft,C.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ft,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&vt){let rt=Zt(st[0]);e.texStorage2D(i.TEXTURE_2D,qt,L,rt.width,rt.height)}for(let rt=0,se=st.length;rt<se;rt++)Z=st[rt],ot?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,dt,Pt,Z):e.texImage2D(i.TEXTURE_2D,rt,L,dt,Pt,Z);T.generateMipmaps=!1}else if(ot){if(vt){let rt=Zt(j);e.texStorage2D(i.TEXTURE_2D,qt,L,rt.width,rt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Pt,j)}else e.texImage2D(i.TEXTURE_2D,0,L,dt,Pt,j);b(T)&&T.mipmapsAutoUpdate===!0&&v(it),pt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Et(C,T,k){if(T.image.length!==6)return;let it=Xt(C,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ft=n.get(Q);if(Q.version!==ft.__version||it===!0){e.activeTexture(i.TEXTURE0+k);let pt=pe.getPrimaries(pe.workingColorSpace),K=T.colorSpace===es?null:pe.getPrimaries(T.colorSpace),j=T.colorSpace===es||pt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,Pt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let bt=0;bt<6;bt++)!dt&&!Pt?L[bt]=M(T.image[bt],!0,s.maxCubemapSize):L[bt]=Pt?T.image[bt].image:T.image[bt],L[bt]=Ht(T,L[bt]);let Z=L[0],st=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),vt=y(T.internalFormat,st,ot,T.normalized,T.colorSpace),St=T.isVideoTexture!==!0,qt=ft.__version===void 0||it===!0,rt=Q.dataReady,se=S(T,Z);ee(i.TEXTURE_CUBE_MAP,T);let Ft;if(T.isDepthTexture){if(vt=g(T.format===Fi,T.type),qt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,Z.width,Z.height,0,st,ot,null)}else if(dt){St&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,vt,Z.width,Z.height);for(let bt=0;bt<6;bt++){Ft=L[bt].mipmaps;for(let re=0;re<Ft.length;re++){let tn=Ft[re];T.format!==gi?st!==null?St?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re,0,0,tn.width,tn.height,st,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re,vt,tn.width,tn.height,0,tn.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re,0,0,tn.width,tn.height,st,ot,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re,vt,tn.width,tn.height,0,st,ot,tn.data)}}}else{if(Ft=T.mipmaps,St&&qt){Ft.length>0&&se++;let bt=Zt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Pt){St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,L[bt].width,L[bt].height,st,ot,L[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,L[bt].width,L[bt].height,0,st,ot,L[bt].data);for(let re=0;re<Ft.length;re++){let oi=Ft[re].image[bt].image;St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re+1,0,0,oi.width,oi.height,st,ot,oi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re+1,vt,oi.width,oi.height,0,st,ot,oi.data)}}else{St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,st,ot,L[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,st,ot,L[bt]);for(let re=0;re<Ft.length;re++){let tn=Ft[re];St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re+1,0,0,st,ot,tn.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,re+1,vt,st,ot,tn.image[bt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ft.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function lt(C,T,k,it,Q,ft){let pt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),j=y(k.internalFormat,pt,K,k.normalized,k.colorSpace),dt=n.get(T),Pt=n.get(k);if(Pt.__renderTarget=T,!dt.__hasExternalTextures){let L=Math.max(1,T.width>>ft),Z=Math.max(1,T.height>>ft);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ft,j,L,Z,T.depth,0,pt,K,null):e.texImage2D(Q,ft,j,L,Z,0,pt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,Pt.__webglTexture,0,De(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,Pt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(C,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let it=T.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ft=g(T.stencilBuffer,Q),pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),ft,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let it=T.textures;for(let Q=0;Q<it.length;Q++){let ft=it[Q],pt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),j=y(ft.internalFormat,pt,K,ft.normalized,ft.colorSpace);ut(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),j,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,T,k){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ft=it?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),it?_t(T.depthTexture,0):xt(T.depthTexture,0);let pt=Q.__webglTexture,K=De(T),j=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,dt=T.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ii)ut(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,pt,0);else if(T.depthTexture.format===Fi)ut(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(C){let T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=it}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Ut(T.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Ut(T.__webglFramebuffer[0],C,0):Ut(T.__webglFramebuffer,C,0);else if(k){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=i.createRenderbuffer(),Vt(T.__webglDepthbuffer[it],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ft)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Vt(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,T,k){let it=n.get(C);T!==void 0&&lt(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&le(C)}function Me(C){let T=C.texture,k=n.get(C),it=n.get(T);C.addEventListener("dispose",D),R(C);let Q=C.textures,ft=C.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=T.version,a.memory.textures++),ft){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<T.mipmaps.length;j++)k.__webglFramebuffer[K][j]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(pt)for(let K=0,j=Q.length;K<j;K++){let dt=n.get(Q[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let dt=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),L=y(j.internalFormat,dt,Pt,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),Z=De(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ee(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)lt(k.__webglFramebuffer[K][j],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else lt(k.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let K=0,j=Q.length;K<j;K++){let dt=Q[K],Pt=n.get(dt),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Pt.__webglTexture),ee(L,dt),lt(k.__webglFramebuffer,C,dt,i.COLOR_ATTACHMENT0+K,L,0),b(dt)&&v(L)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),ee(K,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)lt(k.__webglFramebuffer[j],C,T,i.COLOR_ATTACHMENT0,K,j);else lt(k.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,K,0);b(T)?v(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&le(C)}function F(C){let T=C.textures;for(let k=0,it=T.length;k<it;k++){let Q=T[k];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let ft=w(C),pt=n.get(Q).__webglTexture;e.bindTexture(ft,pt),v(ft),e.unbindTexture()}}}let Qe=[];function ce(C){if(C.samples>0){if(ut(C)===!1){let T=C.textures,k=C.width,it=C.height,Q=i.COLOR_BUFFER_BIT,ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),K=T.length>1;if(K)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Pt=n.get(T[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,k,it,0,0,k,it,Q,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qe.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Pt=n.get(T[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function De(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ht(C,T){let k=C.colorSpace,it=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ks&&k!==es&&(pe.getTransfer(k)===Ae?(it!==gi||Q!==On)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",k)),T}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=tt,this.getTextureUnits=ht,this.setTextureUnits=Mt,this.setTexture2D=xt,this.setTexture2DArray=Ct,this.setTexture3D=Ot,this.setTextureCube=_t,this.rebindTextures=fe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ut,this.dispose=z}function _M(i,t){function e(n,s=es){let r,a=pe.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Eu)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===gi)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===ro||n===ao||n===oo||n===lo)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===co||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Cc||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===ho||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:vM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new nf,x={},M=e.getContextAttributes(),b=null,v=null,w=[],y=[],g=new et,S=null,R=null,E=new pn;E.viewport=new Se;let I=new pn;I.viewport=new Se;let D=[E,I],P=new Jl,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xt=w[$];return xt===void 0&&(xt=new Pr,w[$]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function($){let xt=w[$];return xt===void 0&&(xt=new Pr,w[$]=xt),xt.getGripSpace()},this.getHand=function($){let xt=w[$];return xt===void 0&&(xt=new Pr,w[$]=xt),xt.getHandSpace()};function H($){let xt=y.indexOf($.inputSource);if(xt===-1)return;let Ct=w[xt];Ct!==void 0&&(Ct.update($.inputSource,$.frame,c||a),Ct.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<w.length;$++){let xt=y[$];xt!==null&&(y[$]=null,w[$].disconnect(xt))}O=null,z=null,p.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ot=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=M.stencil?Fi:Ii,Ot=M.stencil?$s:mi);let Rt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new $e(d.textureWidth,d.textureHeight,{format:gi,type:On,depthTexture:new ji(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new $e(f.framebufferWidth,f.framebufferHeight,{format:gi,type:On,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y($){for(let xt=0;xt<$.removed.length;xt++){let Ct=$.removed[xt],Ot=y.indexOf(Ct);Ot>=0&&(y[Ot]=null,w[Ot].disconnect(Ct))}for(let xt=0;xt<$.added.length;xt++){let Ct=$.added[xt],Ot=y.indexOf(Ct);if(Ot===-1){for(let Rt=0;Rt<w.length;Rt++)if(Rt>=y.length){y.push(Ct),Ot=Rt;break}else if(y[Rt]===null){y[Rt]=Ct,Ot=Rt;break}if(Ot===-1)break}let _t=w[Ot];_t&&_t.connect(Ct)}}function X($,xt){xt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xt=$.near,Ct=$.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(Ct=p.depthFar)),P.near=I.near=E.near=xt,P.far=I.far=E.far=Ct,(O!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,z=P.far),P.layers.mask=$.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Ot=$.parent,_t=P.cameras;X(P,Ot);for(let Rt=0;Rt<_t.length;Rt++)X(_t[Rt],Ot);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),tt($,P,Ot)};function tt($,xt,Ct){Ct===null?$.matrix.copy(xt.matrixWorld):($.matrix.copy(Ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(xt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xt.projectionMatrix),$.projectionMatrixInverse.copy(xt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function($){return x[$]};let ht=null;function Mt($,xt){if(h=xt.getViewerPose(c||a),m=xt,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ot=!1;Ct.length!==P.cameras.length&&(P.cameras.length=0,Ot=!0);for(let It=0;It<Ct.length;It++){let ee=Ct[It],Xt=null;if(f!==null)Xt=f.getViewport(ee);else{let nt=u.getViewSubImage(d,ee);Xt=nt.viewport,It===0&&(t.setRenderTargetTextures(v,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(v))}let J=D[It];J===void 0&&(J=new pn,J.layers.enable(It),J.viewport=new Se,D[It]=J),J.matrix.fromArray(ee.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ee.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),It===0&&(P.matrix.copy(J.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ot===!0&&P.cameras.push(J)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let It=u.getDepthInformation(Ct[0]);It&&It.isValid&&It.texture&&p.init(It,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let It=0;It<Ct.length;It++){let ee=Ct[It].camera;if(ee){let Xt=x[ee];Xt||(Xt=new Ba,x[ee]=Xt);let J=u.getCameraImage(ee);Xt.sourceTexture=J}}}}for(let Ct=0;Ct<w.length;Ct++){let Ot=y[Ct],_t=w[Ct];Ot!==null&&_t!==void 0&&_t.update(Ot,xt,c||a)}ht&&ht($,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),m=null}let Gt=new Jp;Gt.setAnimationLoop(Mt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},MM=new jt,am=new Jt;am.set(-1,0,0,0,1,0,0,0,1);function SM(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Bu(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,M,b,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,v)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),_(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,M,b):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===mn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===mn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let M=t.get(x),b=M.envMap,v=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(am),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,M,b){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*M,p.scale.value=b*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,M){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===mn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function _(p,x){let M=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bM(i,t,e,n){let s={},r={};function a(M,b){let v=b.program;n.uniformBlockBinding(M,v,s[M.id])}function o(M,b){let v=s[M.id];v===void 0&&(m(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",p));let w=b.program;n.updateUBOMapping(M,w);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let b=i.createBuffer(),v=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,g=v.length;y<g;y++){let S=v[y];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)h(S[R],y,R,w);else h(S,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,v,w){if(d(M,b,v,w)===!0){let y=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let R=0;R<g.length;R++){let E=g[R],I=_(E,!0);u(E,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function u(M,b,v){typeof M=="number"||typeof M=="boolean"?b[v]=M:M.isMatrix3?(b[v]=M.elements[0],b[v+1]=M.elements[1],b[v+2]=M.elements[2],b[v+3]=0,b[v+4]=M.elements[3],b[v+5]=M.elements[4],b[v+6]=M.elements[5],b[v+7]=0,b[v+8]=M.elements[6],b[v+9]=M.elements[7],b[v+10]=M.elements[8],b[v+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-v),v):M.toArray(b,v)}function d(M,b,v,w){let y=M.value,g=b+"_"+v;if(Array.isArray(y)){w[g]===void 0&&(w[g]=[]);let S=w[g],R=!1;for(let E=0;E<y.length;E++)f(y[E],S,E)===!0&&(R=!0);return R}return f(y,w,g)}function f(M,b,v){if(b[v]===void 0)return typeof M=="number"||typeof M=="boolean"?b[v]=M:ArrayBuffer.isView(M)?b[v]=M.slice():b[v]=M.clone(),!0;{let w=b[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return b[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function m(M){let b=M.uniforms,v=0,w=16;for(let g=0,S=b.length;g<S;g++){let R=Array.isArray(b[g])?b[g]:[b[g]];for(let E=0,I=R.length;E<I;E++){let D=R[E],P=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(b[g])||Array.isArray(D.value),z=v;for(let B=0,Y=P.length;B<Y;B++){let X=P[B],tt=_(X,O),ht=v%w,Mt=ht%tt.boundary,Gt=ht+Mt;v+=Mt,Gt!==0&&w-Gt<tt.storage&&(v+=w-Gt),B===0&&(z=v),v+=tt.storage}let H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((v-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let y=v%w;return y>0&&(v+=w-y),M.__size=v,M.__cache={},this}function _(M,b){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(M){let b=M.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var TM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function wM(){return Oi===null&&(Oi=new pi(TM,16,16,Ts,sn),Oi.name="DFG_LUT",Oi.minFilter=Ge,Oi.magFilter=Ge,Oi.wrapS=Ci,Oi.wrapT=Ci,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Hc=class{constructor(t={}){let{canvas:e=pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([rc,sc,ic]),x=new Set([On,mi,Xr,$s,tc,ec]),M=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,g=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,P=null,O=null,z=null;this._outputColorSpace=Ke;let H=0,B=0,Y=null,X=-1,tt=null,ht=new Se,Mt=new Se,Gt=null,$=new yt(0),xt=0,Ct=e.width,Ot=e.height,_t=1,Rt=null,be=null,It=new Se(0,0,Ct,Ot),ee=new Se(0,0,Ct,Ot),Xt=!1,J=new ms,nt=new Rl,at=!1,Et=!1,lt=new jt,Vt=new N,Ut=new Se,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Me(){return Y===null?_t:1}let F=n;function Qe(A,U){return e.getContext(A,U)}let ce,De,ut,qe,Ht,Zt,C,T,k,it,Q,ft,pt,K,j,dt,Pt,L,Z,st,ot,vt,St;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let U="webgl2";if(F=Qe(U,A),F===null)throw Qe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Wt("WebGLRenderer: "+A.message),A}function qt(){ce=new Fv(F),ce.init(),ot=new _M(F,ce),De=new wv(F,ce,t,ot),ut=new gM(F,ce),De.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),P=F.createFramebuffer(),O=F.createFramebuffer(),z=F.createFramebuffer(),qe=new zv(F),Ht=new nM,Zt=new xM(F,ce,ut,Ht,De,ot,qe),C=new Uv(E),T=new Bg(F),vt=new bv(F,T),k=new Ov(F,T,qe,vt),it=new Gv(F,k,T,vt,qe),L=new kv(F,De,Zt),j=new Av(Ht),Q=new eM(E,C,ce,De,vt,j),ft=new SM(E,Ht),pt=new sM,K=new hM(ce),Pt=new Sv(E,C,ut,it,m,l),dt=new mM(E,it,De),St=new bM(F,qe,De,ut),Z=new Tv(F,ce,qe),st=new Bv(F,ce,qe),qe.programs=Q.programs,E.capabilities=De,E.extensions=ce,E.properties=Ht,E.renderLists=pt,E.shadowMap=dt,E.state=ut,E.info=qe}_!==On&&(R=new Hv(_,e.width,e.height,o,s,r));let rt=new sf(E,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A===void 0||A===_t||(_t=A,this.setSize(Ct,Ot,!1))},this.getSize=function(A){return A.set(Ct,Ot)},this.setSize=function(A,U,W=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=A,Ot=U,e.width=Math.floor(A*_t),e.height=Math.floor(U*_t),W===!0&&(e.style.width=A+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Ct*_t,Ot*_t).floor()},this.setDrawingBufferSize=function(A,U,W){Ct=A,Ot=U,_t=W,e.width=Math.floor(A*W),e.height=Math.floor(U*W),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===On){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ht)},this.getViewport=function(A){return A.copy(It)},this.setViewport=function(A,U,W,G){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,U,W,G),ut.viewport(ht.copy(It).multiplyScalar(Me()).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,U,W,G){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,U,W,G),ut.scissor(Mt.copy(ee).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(A){ut.setScissorTest(Xt=A)},this.setOpaqueSort=function(A){Rt=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,W=!0){let G=0;if(A){let V=!1;if(Y!==null){let mt=Y.texture.format;V=p.has(mt)}if(V){let mt=Y.texture.type,Lt=x.has(mt),gt=Pt.getClearColor(),At=Pt.getClearAlpha(),Bt=gt.r,$t=gt.g,de=gt.b;Lt?(M[0]=Bt,M[1]=$t,M[2]=de,M[3]=At,F.clearBufferuiv(F.COLOR,0,M)):(b[0]=Bt,b[1]=$t,b[2]=de,b[3]=At,F.clearBufferiv(F.COLOR,0,b))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),R!==null&&R.dispose(),Pt.dispose(),pt.dispose(),K.dispose(),Zt.dispose(),Ht.dispose(),C.dispose(),it.dispose(),k.dispose(),vt.dispose(),St.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Gf),rt.removeEventListener("sessionend",Vf),Ps.stop()};function se(A){A.preventDefault(),Ra("WebGLRenderer: Context Lost."),I=!0}function Ft(){Ra("WebGLRenderer: Context Restored."),I=!1;let A=qe.autoReset,U=dt.enabled,W=dt.autoUpdate,G=dt.needsUpdate,V=dt.type;qt(),qe.autoReset=A,dt.enabled=U,dt.autoUpdate=W,dt.needsUpdate=G,dt.type=V}function bt(A){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let U=A.target;U.removeEventListener("dispose",re),tn(U)}function tn(A){oi(A),Ht.remove(A)}function oi(A){let U=Ht.get(A).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,W,G,V,mt){U===null&&(U=le);let Lt=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=y0(A,U,W,G,V);ut.setMaterial(G,Lt);let At=W.index,Bt=1;if(G.wireframe===!0){if(At=k.getWireframeAttribute(W),At===void 0)return;Bt=2}let $t=W.drawRange,de=W.attributes.position,Nt=$t.start*Bt,he=($t.start+$t.count)*Bt;mt!==null&&(Nt=Math.max(Nt,mt.start*Bt),he=Math.min(he,(mt.start+mt.count)*Bt)),At!==null?(Nt=Math.max(Nt,0),he=Math.min(he,At.count)):de!=null&&(Nt=Math.max(Nt,0),he=Math.min(he,de.count));let Ye=he-Nt;if(Ye<0||Ye===1/0)return;vt.setup(V,G,gt,W,At);let Fe,Ne=Z;if(At!==null&&(Fe=T.get(At),Ne=st,Ne.setIndex(Fe)),V.isMesh)G.wireframe===!0?(ut.setLineWidth(G.wireframeLinewidth*Me()),Ne.setMode(F.LINES)):Ne.setMode(F.TRIANGLES);else if(V.isLine){let Mn=G.linewidth;Mn===void 0&&(Mn=1),ut.setLineWidth(Mn*Me()),V.isLineSegments?Ne.setMode(F.LINES):V.isLineLoop?Ne.setMode(F.LINE_LOOP):Ne.setMode(F.LINE_STRIP)}else V.isPoints?Ne.setMode(F.POINTS):V.isSprite&&Ne.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Mn=V._multiDrawStarts,Dt=V._multiDrawCounts,Cn=V._multiDrawCount,Te=At?T.get(At).bytesPerElement:1,Ls=Ht.get(G).currentProgram.getUniforms();for(let Sn=0;Sn<Cn;Sn++)Ls.setValue(F,"_gl_DrawID",Sn),Ne.render(Mn[Sn]/Te,Dt[Sn])}else if(V.isInstancedMesh)Ne.renderInstances(Nt,Ye,V.count);else if(W.isInstancedBufferGeometry){let Mn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Dt=Math.min(W.instanceCount,Mn);Ne.renderInstances(Nt,Ye,Dt)}else Ne.render(Nt,Ye)};function kf(A,U,W,G){D!==null&&A.isNodeMaterial&&D.setObject(G,A),at===!0&&j.setState(A,W,!1),A.transparent===!0&&A.side===ke&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,da(A,U,G),A.side=Ms,A.needsUpdate=!0,da(A,U,G),A.side=ke):da(A,U,G)}this.compile=function(A,U,W=null){W===null&&(W=A),D!==null&&D.renderStart(A,U,W),y=K.get(W),y.init(U),S.push(y),W.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),A!==W&&A.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),Et=this.localClippingEnabled,at=j.init(this.clippingPlanes,Et),at===!0&&j.setGlobalState(this.clippingPlanes,U),D!==null&&dt.render(y.state.shadowsArray,W,U);let G=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let Lt=0;Lt<mt.length;Lt++){let gt=mt[Lt];kf(gt,W,U,V),G.add(gt)}else kf(mt,W,U,V),G.add(mt)}),y=S.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(A,U,W=null){let G=this.compile(A,U,W);return new Promise(V=>{function mt(){if(G.forEach(function(Lt){let At=Ht.get(Lt).currentProgram;(At===void 0||At.isReady())&&G.delete(Lt)}),G.size===0){V(A);return}setTimeout(mt,10)}ce.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let bh=null;function _0(A){bh&&bh(A)}function Gf(){Ps.stop()}function Vf(){Ps.start()}let Ps=new Jp;Ps.setAnimationLoop(_0),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(A){bh=A,rt.setAnimationLoop(A),A===null?Ps.stop():Ps.start()},rt.addEventListener("sessionstart",Gf),rt.addEventListener("sessionend",Vf),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,U);let W=rt.enabled===!0&&rt.isPresenting===!0,G=R!==null&&(Y===null||W)&&R.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,U,Y),y=K.get(A,S.length),y.init(U),y.state.textureUnits=Zt.getTextureUnits(),S.push(y),lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?nt.setFromArrayCamera(U):J.setFromProjectionMatrix(lt,Jn,U.reversedDepth),Et=this.localClippingEnabled,at=j.init(this.clippingPlanes,Et),w=pt.get(A,g.length),w.init(),g.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=E.xr.getDepthSensingMesh();Lt!==null&&Th(Lt,U,-1/0,E.sortObjects)}Th(A,U,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(y.state.lightsArray),E.sortObjects===!0&&w.sort(Rt,be),fe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,fe&&Pt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),at===!0&&j.beginShadows();let V=y.state.shadowsArray;if(dt.render(V,A,U),at===!0&&j.endShadows(),(G&&R.hasRenderPass())===!1){let Lt=w.opaque,gt=w.transmissive;if(y.setupLights(),U.isArrayCamera){let At=U.cameras;if(gt.length>0)for(let Bt=0,$t=At.length;Bt<$t;Bt++){let de=At[Bt];Wf(Lt,gt,A,de)}fe&&Pt.render(A);for(let Bt=0,$t=At.length;Bt<$t;Bt++){let de=At[Bt];Hf(w,A,de,de.viewport)}}else gt.length>0&&Wf(Lt,gt,A,U),fe&&Pt.render(A),Hf(w,A,U)}Y!==null&&B===0&&(Zt.updateMultisampleRenderTarget(Y),Zt.updateRenderTargetMipmap(Y)),G&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,U),vt.resetDefaultState(),X=-1,tt=null,S.pop(),S.length>0?(y=S[S.length-1],Zt.setTextureUnits(y.state.textureUnits),at===!0&&j.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function Th(A,U,W,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Lt=U.isArrayCamera?nt:J;if(!A.frustumCulled||A.intersectsFrustum(Lt)){G&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);let gt=it.update(A),At=A.material;At.visible&&w.push(A,gt,At,W,Ut.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=U.isArrayCamera?nt:J;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let gt=it.update(A),At=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ut.copy(gt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(At)){let Bt=gt.groups;for(let $t=0,de=Bt.length;$t<de;$t++){let Nt=Bt[$t],he=At[Nt.materialIndex];he&&he.visible&&w.push(A,gt,he,W,Ut.z,Nt,U)}}else At.visible&&w.push(A,gt,At,W,Ut.z,null,U)}}}let mt=A.children;for(let Lt=0,gt=mt.length;Lt<gt;Lt++)Th(mt[Lt],U,W,G)}function Hf(A,U,W,G){let{opaque:V,transmissive:mt,transparent:Lt}=A;y.setupLightsView(W),at===!0&&j.setGlobalState(E.clippingPlanes,W),G&&ut.viewport(ht.copy(G)),V.length>0&&Do(V,U,W),mt.length>0&&Do(mt,U,W),Lt.length>0&&Do(Lt,U,W),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Wf(A,U,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[G.id]===void 0){let Nt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[G.id]=new $e(1,1,{generateMipmaps:!0,type:Nt?sn:On,minFilter:Fn,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let mt=y.state.transmissionRenderTarget[G.id],Lt=G.viewport||ht;mt.setSize(Lt.z*E.transmissionResolutionScale,Lt.w*E.transmissionResolutionScale);let gt=E.getRenderTarget(),At=E.getActiveCubeFace(),Bt=E.getActiveMipmapLevel();E.setRenderTarget(mt),E.getClearColor($),xt=E.getClearAlpha(),xt<1&&E.setClearColor(16777215,.5),E.clear(),fe&&Pt.render(W);let $t=E.toneMapping;E.toneMapping=ti;let de=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),y.setupLightsView(G),at===!0&&j.setGlobalState(E.clippingPlanes,G),Do(A,W,G),Zt.updateMultisampleRenderTarget(mt),Zt.updateRenderTargetMipmap(mt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let he=0,Ye=U.length;he<Ye;he++){let Fe=U[he],{object:Ne,geometry:Mn,material:Dt,group:Cn}=Fe;if(Dt.side===ke&&Ne.layers.test(G.layers)){let Te=Dt.side;Dt.side=mn,Dt.needsUpdate=!0,Xf(Ne,W,G,Mn,Dt,Cn),Dt.side=Te,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Zt.updateMultisampleRenderTarget(mt),Zt.updateRenderTargetMipmap(mt))}E.setRenderTarget(gt,At,Bt),E.setClearColor($,xt),de!==void 0&&(G.viewport=de),E.toneMapping=$t}function Do(A,U,W){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,mt=A.length;V<mt;V++){let Lt=A[V],{object:gt,geometry:At,group:Bt}=Lt,$t=Lt.material;$t.allowOverride===!0&&G!==null&&($t=G),gt.layers.test(W.layers)&&Xf(gt,U,W,At,$t,Bt)}}function Xf(A,U,W,G,V,mt){D!==null&&V.isNodeMaterial&&D.setObject(A,V),A.onBeforeRender(E,U,W,G,V,mt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(E,U,W,G,A,mt),V.transparent===!0&&V.side===ke&&V.forceSinglePass===!1?(V.side=mn,V.needsUpdate=!0,E.renderBufferDirect(W,U,G,V,A,mt),V.side=Ms,V.needsUpdate=!0,E.renderBufferDirect(W,U,G,V,A,mt),V.side=ke):E.renderBufferDirect(W,U,G,V,A,mt),A.onAfterRender(E,U,W,G,V,mt)}function qf(A){let U=0;for(let W of A)W.texture!==null&&U++;return U}function da(A,U,W){U.isScene!==!0&&(U=le);let G=Ht.get(A),V=y.state.lights,mt=y.state.shadowsArray,Lt=V.state.version,gt=Q.getParameters(A,V.state,mt,U,W,y.state.lightProbeGridArray),At=Q.getProgramCacheKey(gt),Bt=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let $t=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=C.get(A.envMap||G.environment,$t),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",re),Bt=new Map,G.programs=Bt,G.programVariants=new Map);let de=Bt.get(At);if(de!==void 0){if(G.currentProgram===de&&G.lightsStateVersion===Lt)return $f(A,gt),de}else gt.uniforms=Q.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,W,gt),A.onBeforeCompile(gt,E),de=Q.acquireProgram(gt,At),Bt.set(At,de),G.uniforms=gt.uniforms;let Nt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=j.uniform),$f(A,gt),G.needsLights=S0(A),G.lightsStateVersion=Lt,G.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=qf(y.state.lightProbeGridArray),G.currentProgram=de,G.uniformsList=null,de}function v0(A,U,W,G,V){let mt=Ht.get(A),Lt=mt.currentProgram.id+","+G+","+V,gt=mt.programVariants.get(Lt);return gt===void 0?(gt=da(A,U,W),mt.programVariants.set(Lt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=V),gt}function Yf(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function $f(A,U){let W=Ht.get(A);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function y0(A,U,W,G,V){U.isScene!==!0&&(U=le),Zt.resetTextureUnits();let mt=U.fog,Lt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,gt=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:pe.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Bt=C.get(G.envMap||Lt,At),$t=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,de=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Nt=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,Ye=!!W.morphAttributes.color,Fe=ti;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Fe=E.toneMapping);let Ne=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Mn=Ne!==void 0?Ne.length:0,Dt=Ht.get(G),Cn=y.state.lights;if(at===!0&&(Et===!0||A!==tt)){let Be=A===tt&&G.id===X;j.setState(G,A,Be)}let Te=!1,Ls=!1;G.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Cn.state.version||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==Bt||G.fog===!0&&Dt.fog!==mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==de||Dt.morphTargets!==Nt||Dt.morphNormals!==he||Dt.morphColors!==Ye||Dt.morphTargetsCount!==Mn||Dt.numLightProbeGrids!==qf(y.state.lightProbeGridArray)?Te=!0:(Dt.outputColorSpace!==gt||Dt.toneMapping!==Fe)&&(Ls=!0):(Te=!0,Dt.__version=G.version);let Sn=Dt.currentProgram;(Te===!0||Ls===!0)&&(Sn=Ls===!0?v0(G,U,V,gt,Fe):da(G,U,V),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Sn,Dt));let No=!1,hs=!1,Ds=!1,_e=Sn.getUniforms(),dn=Dt.uniforms;if(ut.useProgram(Sn.program)&&(No=!0,hs=!0,Ds=!0),G.id!==X&&(X=G.id,hs=!0),No||tt!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(F,"projectionMatrix",A.projectionMatrix),_e.setValue(F,"viewMatrix",A.matrixWorldInverse);let ln=_e.map.cameraPosition;ln!==void 0&&ln.setValue(F,Vt.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_e.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,hs=!0,Ds=!0)}if(Dt.needsLights&&(Cn.state.sunShadowMap.length>0&&_e.setValue(F,"sunShadowMap",Cn.state.sunShadowMap,Zt),Cn.state.directionalShadowMap.length>0&&_e.setValue(F,"directionalShadowMap",Cn.state.directionalShadowMap,Zt),Cn.state.spotShadowMap.length>0&&_e.setValue(F,"spotShadowMap",Cn.state.spotShadowMap,Zt),Cn.state.pointShadowMap.length>0&&_e.setValue(F,"pointShadowMap",Cn.state.pointShadowMap,Zt)),V.isSkinnedMesh){_e.setOptional(F,V,"bindMatrix"),_e.setOptional(F,V,"bindMatrixInverse");let Be=V.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),_e.setValue(F,"boneTexture",Be.boneTexture,Zt))}V.isBatchedMesh&&(_e.setOptional(F,V,"batchingTexture"),_e.setValue(F,"batchingTexture",V._matricesTexture,Zt),_e.setOptional(F,V,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",V._indirectTexture,Zt),_e.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",V._colorsTexture,Zt));let li=W.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&L.update(V,W,Sn),(hs||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,_e.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(dn.envMapIntensity.value=U.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=wM()),hs){if(_e.setValue(F,"toneMappingExposure",E.toneMappingExposure),Dt.needsLights&&M0(dn,Ds),mt&&G.fog===!0&&ft.refreshFogUniforms(dn,mt),ft.refreshMaterialUniforms(dn,G,_t,Ot,y.state.transmissionRenderTarget[A.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Be=v,ln=0;for(let wi of y.state.lightProbeGridArray)wi.texture!==null&&(Be.textures[ln]=wi.texture,Be.min[ln]=wi.boundingBox.min,Be.max[ln]=wi.boundingBox.max,Be.resolution[ln]=wi.resolution,Be.intensity[ln]=wi.intensity,ln++);for(let wi in Be)Be[wi].length=ln;dn.probesSH.value=Be.textures,dn.probesMin.value=Be.min,dn.probesMax.value=Be.max,dn.probesResolution.value=Be.resolution,dn.probesIntensity.value=Be.intensity}qr.upload(F,Yf(Dt),dn,Zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qr.upload(F,Yf(Dt),dn,Zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_e.setValue(F,"center",V.center),_e.setValue(F,"modelViewMatrix",V.modelViewMatrix),_e.setValue(F,"normalMatrix",V.normalMatrix),_e.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Be=G.uniformsGroups;for(let ln=0,wi=Be.length;ln<wi;ln++){let Jf=Be[ln];St.update(Jf,Sn),St.bind(Jf,Sn)}}return Sn}function M0(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function S0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,U,W){let G=Ht.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=U,Ht.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let W=Ht.get(A);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,W=0){Y=A,H=U,B=W;let G=null,V=!1,mt=!1;if(A){let gt=Ht.get(A);if(gt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),ht.copy(A.viewport),Mt.copy(A.scissor),Gt=A.scissorTest,ut.viewport(ht),ut.scissor(Mt),ut.setScissorTest(Gt),X=-1;return}else if(gt.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(gt.__hasExternalTextures)Zt.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $t=A.depthTexture;if(gt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(mt=!0);let Bt=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?G=Bt[U][W]:G=Bt[U],V=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?G=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?G=Bt[W]:G=Bt,ht.copy(A.viewport),Mt.copy(A.scissor),Gt=A.scissorTest}else ht.copy(It).multiplyScalar(_t).round(),Mt.copy(ee).multiplyScalar(_t).round(),Gt=Xt;if(W!==0&&(G=P),ut.bindFramebuffer(F.FRAMEBUFFER,G)&&ut.drawBuffers(A,G),ut.viewport(ht),ut.scissor(Mt),ut.setScissorTest(Gt),V){let gt=Ht.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,W)}else if(mt){let gt=U;for(let At=0;At<A.textures.length;At++){let Bt=Ht.get(A.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Bt.__webglTexture,W,gt)}}else if(A!==null&&W!==0){let gt=Ht.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,W)}X=-1};function Zf(A){let U=Ht.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=De.textureFormatReadable(A.format),U.__typeReadable=De.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,W,G,V,mt,Lt,gt=0){if(!(A&&A.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let Bt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,At);try{let $t=A.textures[gt],de=$t.format,Nt=$t.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let he=Zf($t);if(he.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&W>=0&&W<=A.height-V&&F.readPixels(U,W,G,V,ot.convert(de),ot.convert(Nt),mt)}finally{ut.bindFramebuffer(F.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,U,W,G,V,mt,Lt,gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(U>=0&&U<=A.width-G&&W>=0&&W<=A.height-V){let Bt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,At);let $t=A.textures[gt],de=$t.format,Nt=$t.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let he=Zf($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ye),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(U,W,G,V,ot.convert(de),ot.convert(Nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let Fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gp(F,Fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ye),F.deleteSync(Fe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,W=0){let G=Math.pow(2,-W),V=Math.floor(A.image.width*G),mt=Math.floor(A.image.height*G),Lt=U!==null?U.x:0,gt=U!==null?U.y:0;Zt.setTexture2D(A,0),ut.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Lt,gt,V,mt),ut.unbindTexture()},this.copyTextureToTexture=function(A,U,W=null,G=null,V=0,mt=0){let Lt,gt,At,Bt,$t,de,Nt,he,Ye,Fe=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(W!==null)Lt=W.max.x-W.min.x,gt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,$t=W.min.y,de=W.isBox3?W.min.z:0;else{let _e=Math.pow(2,-V);Lt=Math.floor(A.width*_e),gt=Math.floor(A.height*_e),A.isDataArrayTexture?At=Fe.depth:A.isData3DTexture?At=Math.floor(Fe.depth*_e):At=1,Bt=0,$t=0,de=0}G!==null?(Nt=G.x,he=G.y,Ye=G.z):(Nt=0,he=0,Ye=0);let Ne=ot.convert(U.format),Mn=ot.convert(U.type),Dt;U.isData3DTexture?(Zt.setTexture3D(U,0),Dt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Zt.setTexture2DArray(U,0),Dt=F.TEXTURE_2D_ARRAY):(Zt.setTexture2D(U,0),Dt=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Cn=ut.getParameter(F.UNPACK_ROW_LENGTH),Te=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),Ls=ut.getParameter(F.UNPACK_SKIP_PIXELS),Sn=ut.getParameter(F.UNPACK_SKIP_ROWS),No=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,$t),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,de);let hs=A.isDataArrayTexture||A.isData3DTexture,Ds=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let _e=Ht.get(A),dn=Ht.get(U),li=Ht.get(_e.__renderTarget),Be=Ht.get(dn.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,li.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let ln=0;ln<At;ln++)hs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,V,de+ln),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,mt,Ye+ln)),F.blitFramebuffer(Bt,$t,Bt+Lt,$t+gt,Nt,he,Nt+Lt,he+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Ht.has(A)){let _e=Ht.get(A),dn=Ht.get(U);ut.bindFramebuffer(F.READ_FRAMEBUFFER,O),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let li=0;li<At;li++)hs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,V,de+li):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,V),Ds?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dn.__webglTexture,mt,Ye+li):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dn.__webglTexture,mt),V!==0?F.blitFramebuffer(Bt,$t,Bt+Lt,$t+gt,Nt,he,Nt+Lt,he+gt,F.COLOR_BUFFER_BIT,F.NEAREST):Ds?F.copyTexSubImage3D(Dt,mt,Nt,he,Ye+li,Bt,$t,Lt,gt):F.copyTexSubImage2D(Dt,mt,Nt,he,Bt,$t,Lt,gt);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ds?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Dt,mt,Nt,he,Ye,Lt,gt,At,Ne,Mn,Fe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,mt,Nt,he,Ye,Fe.width,Fe.height,At,Ne,Fe.data):F.texSubImage3D(Dt,mt,Nt,he,Ye,Lt,gt,At,Ne,Mn,Fe):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Nt,he,Lt,gt,Ne,Mn,Fe.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Nt,he,Fe.width,Fe.height,Ne,Fe.data):F.texSubImage2D(F.TEXTURE_2D,mt,Nt,he,Lt,gt,Ne,Mn,Fe);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Cn),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Ls),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,No),mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Dt),ut.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){H=0,B=0,Y=null,ut.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Ie=(i,t,e)=>i<t?t:i>e?e:i,Ce=(i,t,e)=>(e=Ie((e-i)/(t-i),0,1),e*e*(3-2*e)),zt=(i,t,e)=>i+(t-i)*e;function js(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qc=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function zi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return zt(zt(qc(e,n),qc(e+1,n),a),zt(qc(e,n+1),qc(e+1,n+1),a),o)}var jr=(i,t)=>zi(i,t)*.5+zi(i*2.1+5,t*2.1)*.27+zi(i*4.3,t*4.3+9)*.15+zi(i*8.9,t*8.9)*.08,ns={x0:-1500,z0:-3300,st:8,nx:451,nz:476},mo=null,om=i=>{mo=new Uint8Array(i)};function un(i,t){let e=Ie((i-ns.x0)/ns.st,0,ns.nx-1.001),n=Ie((t-ns.z0)/ns.st,0,ns.nz-1.001),s=e|0,r=n|0,a=e-s,o=n-r,l=r*ns.nx+s;return((mo[l]*(1-a)+mo[l+1]*a)*(1-o)+(mo[l+ns.nx]*(1-a)+mo[l+ns.nx+1]*a)*o-127)*2}function _n(i,t){let e=un(i,t);if(e<-4)return-.6;let n=Ce(10,200,e);return-.6+1.5*Ce(-4,9,e)+e*.012+n*(4+30*Math.pow(jr(i*.0021+3,t*.0021),1.6))+(jr(i*.03,t*.03)-.45)*2.2*Ce(4,40,e)}var Kr=[[196,-92],[222,-118],[318,-196],[430,-214],[540,-286],[596,-376],[566,-468],[462,-486],[350,-436],[262,-352],[160,-318],[72,-360],[8,-416],[-40,-398],[-66,-346],[-100,-314],[-142,-305]],xi=[];{let i=(n,s,r,a,o)=>.5*(2*s+(r-n)*o+(2*n-5*s+4*r-a)*o*o+(3*s-n-3*r+a)*o*o*o),t=[];for(let n=0;n<Kr.length-1;n++)for(let s=0;s<80;s++){let r=[Kr[Math.max(0,n-1)],Kr[n],Kr[n+1],Kr[Math.min(Kr.length-1,n+2)]];t.push([0,1].map(a=>i(r[0][a],r[1][a],r[2][a],r[3][a],s/80)))}let e=0;xi.push({x:t[0][0],z:t[0][1]});for(let n=1;n<t.length;n++){let s=t[n-1],r=t[n],a=Math.hypot(r[0]-s[0],r[1]-s[1]),o=1-e;for(;o<=a;)xi.push({x:zt(s[0],r[0],o/a),z:zt(s[1],r[1],o/a)}),o+=1;e=a-(o-1)}}var Yc=34,Js=xi.length,gn=Js-Yc-30,ve={x:-162,z:-312};for(let i=0;i<Js;i++){let t=xi[Math.max(0,i-4)],e=xi[Math.min(Js-1,i+4)],n=Math.hypot(e.x-t.x,e.z-t.z);xi[i].tx=(e.x-t.x)/n,xi[i].tz=(e.z-t.z)/n}function Qr(i){let t=Ie(i+Yc,0,Js-1.001),e=t|0,n=t-e,s=xi[e],r=xi[e+1];return{x:zt(s.x,r.x,n),z:zt(s.z,r.z,n),tx:zt(s.tx,r.tx,n),tz:zt(s.tz,r.tz,n)}}function qn(i,t){let e=Qr(i);return{x:e.x-e.tz*t,z:e.z+e.tx*t,m:e}}function lm(i,t,e){let n=0,s=1e9,r=c=>{let h=xi[c],u=(h.x-i)**2+(h.z-t)**2;u<s&&(s=u,n=c)};if(e!=null){let c=Math.round(e+Yc);for(let h=Math.max(0,c-14);h<=Math.min(Js-1,c+14);h++)r(h)}else{for(let c=0;c<Js;c+=6)r(c);for(let c=Math.max(0,n-6),h=Math.min(Js-1,n+6);c<=h;c++)r(c)}let a=xi[n],o=i-a.x,l=t-a.z;return{s:n-Yc+Ie(o*a.tx+l*a.tz,-1,1),d:-o*a.tz+l*a.tx}}var Ks=qn(505,-9),rf=["pr\xE4stkrage","bl\xE5klint","vallmo","sm\xF6rblomma","midsommarblomster","r\xF6dkl\xF6ver","hundkex"];function cm(){let i=js(622),t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=[];for(let[c,h,u]of[[128,-9,9],[205,10,10],[262,-12,11],[352,12,9],[418,-10,10],[590,-11,11],[655,10,9],[742,-9,11],[815,11,10],[905,-10,10],[985,9,11],[1052,-11,9]]){if(c>gn-40)continue;let d=qn(c,h);n.push({s:c,d:h,x:d.x,z:d.z,r:u});for(let f=0;f<u*u*1.5;f++){let m=i()*6.283,_=Math.sqrt(i())*u*(.75+.35*zi(Math.cos(m)*2+c,Math.sin(m)*2));e.push([d.x+Math.cos(m)*_,d.z+Math.sin(m)*_,.2+i()*.24,i()*6.283,i()<.1?i()<.7?1:2:0])}}for(let c=0,h=0;c<6e4&&h<2600;c++){let u=-260+i()*980,d=-620+i()*560,f=un(u,d);f<-26||f>-3||jr(u*.02+9,d*.02+3)<.52||(e.push([u,d,.2+i()*.26,i()*6.283,i()<.07?1:0]),h++)}[[92,4.5],[238,-5],[385,5.5],[548,-5.5],[700,5],[895,-5],[1010,4.5]].forEach(([c,h],u)=>{c*=gn/1130,a.push({...qn(c,h),s:c,d:h,i:u})});for(let c=24,h=0;c<gn-8;c+=40,h++)for(let u of[-1,1]){let d=u*15.5;r.push({...qn(c,d),s:c,d,i:h})}for(let[c,h,u]of[[170,1,.9],[318,-3,1.1],[470,-6,1],[628,2,1],[780,-1,1.1],[945,1,1]]){let d=qn(c,h);s.push({x:d.x,z:d.z,r:u,v:i()*6,s:c}),t.push({typ:"sten",x:d.x,z:d.z,r:u*.95,s:c,d:h})}for(let c=0;c<500;c++){let h=-300+i()*1100,u=-700+i()*660,d=un(h,u);d<-9||d>3||s.push({x:h,z:u,r:.3+i()*i()*1.3,v:i()*6})}for(let[c,h,u]of[[60,-12.5,.4],[72,-14,.9],[84,12.5,-.5],[gn-66,13,.5],[gn-52,14,.2]])o.push({...qn(c,h),s:c,d:h,v:u});for(let c of o)t.push({typ:"bat",x:c.x,z:c.z,r:1.3,s:c.s,d:c.d});t.push({typ:"boj",x:Ks.x,z:Ks.z,r:1.1,s:505,d:-9});for(let[c,h]of[[290,0],[gn-260,1]])l.push({s:c,i:h});return{hinder:t,blad:e,falt:n,stenar:s,marken:r,blom:a,batar:o,svanar:l}}var AM=.82,EM=.58,CM=1,xo=class{constructor(t,e,n){this.P=n,this.h=[];let s=qn(t,e);this.x=s.x,this.z=s.z,this.s=t,this.d=e,this.gir=Math.atan2(s.m.tx,s.m.tz),this.vx=this.vz=0,this.gv=0,this.fas=0,this.drar=!1,this.tid=0,this.ork=1,this.flyt=0,this.kraft=0,this.start=0,this.auto=!1,this.lut=0,this.nick=0,this.blad=0,this.krock=0,this.styrka=1,this.redo=0,this.nere=!1,this.skjuts=0}blomma(){this.skjuts=3.2,this.ork=1,this.flyt=1}get v(){return Math.hypot(this.vx,this.vz)}steg(t,e,n,s){this.krock=Math.max(0,this.krock-t),this.skjuts=Math.max(0,this.skjuts-t),this.lut+=(n-this.lut)*Math.min(1,t*7);let r=Math.sin(this.gir),a=Math.cos(this.gir),o=this.vx*r+this.vz*a,l=this.vx*-a+this.vz*r;if(!e){if(this.lagt=!1,this.drar){let _=this.fas;this.drar=!1;let p=Ce(.6,.82,_)*(this.start<.18?1:.55);this.h.push({typ:"slut",q:p,fint:_>.8&&this.start<.18}),this.flyt=Ie(this.flyt+(p>.8?.16:-.1),0,1),p>.8&&(this.vx+=r*.42,this.vz+=a*.42)}this.auto=!1}if((e&&!this.drar&&!s&&!this.lagt&&this.fas<=.12||e&&this.auto&&this.fas<=0&&!s)&&(this.drar||(this.drar=!0,this.start=this.fas,this.over=0,this.h.push({typ:"i",q:1-this.fas,auto:this.auto}),this.lagt=!0)),this.kraft=0,s)this.drar=!1,this.lagt=!1,this.fas+=(.5-this.fas)*Math.min(1,t*6),o*=Math.exp(-t*1.25);else if(this.drar){this.fas+=t/AM,this.ork=Math.max(0,this.ork-t*.115);let _=Ce(0,.22,this.ork)*.45+.55,p=Ie(this.fas,0,1),x=Math.sin(Math.PI*Math.min(1,p*.92+.06));this.kraft=x*(this.auto?.84:1)*(.82+.3*this.flyt)*_*this.styrka*(1+.3*Ce(0,.8,this.skjuts)),this.fas>=1&&(this.fas=1,this.over+=t,this.kraft=0,this.over>.16&&(this.drar=!1,this.auto=!0,this.flyt=Math.max(0,this.flyt-.08),this.h.push({typ:"slut",q:.35,auto:1})))}else this.fas=Math.max(0,this.fas-t/(this.auto?CM:EM)),this.ork=Math.min(1,this.ork+t*(this.auto?.15:.165));let c=this.drar&&this.fas<1;this.nere=c,this.redo=!this.drar&&this.fas<=.1?1:0,o+=this.kraft*7.5*t;let h=.052*o*Math.abs(o)+.1*o;this.i=0;for(let _ of this.P.falt)if(Math.abs(_.s-this.s)<20){let p=Math.hypot(this.x-_.x,this.z-_.z);p<_.r&&(this.i=Math.max(this.i,Ce(_.r,_.r-2.5,p)))}h+=this.i*o*.85,this.s>gn+3&&(h+=o*.7),o-=h*t,this.gv+=this.lut*(c?2.5:1.35)*(.45+.55*Ce(0,4,Math.abs(o)))*t,this.gv*=Math.exp(-t*2.1),this.gir-=this.gv*t,l*=Math.exp(-t*1.7);let u=Math.sin(this.gir),d=Math.cos(this.gir);this.vx=u*o-d*l,this.vz=d*o+u*l,this.x+=this.vx*t,this.z+=this.vz*t;let f=lm(this.x,this.z,this.s);this.s=f.s,this.d=f.d;let m=un(this.x,this.z);if(m>-3.5){let p=un(this.x+4,this.z)-un(this.x-4,this.z),x=un(this.x,this.z+4)-un(this.x,this.z-4),M=Math.hypot(p,x)||1;this.x-=p/M*(m+3.5)*.4,this.z-=x/M*(m+3.5)*.4,this.vx*=Math.exp(-t*3),this.vz*=Math.exp(-t*3)}if(Math.abs(this.d)>30){let _=Qr(this.s+16),p=Math.atan2(_.x-this.x,_.z-this.z);this.gir+=Math.atan2(Math.sin(p-this.gir),Math.cos(p-this.gir))*t*.9}for(let _ of this.P.hinder)if(!(Math.abs(_.s-this.s)>7))for(let p of[1.35,0,-1.2]){let x=this.x+u*p,M=this.z+d*p,b=x-_.x,v=M-_.z,w=Math.hypot(b,v),y=_.r+.62-w;if(y>0){let g=b/(w||1),S=v/(w||1);this.x+=g*y,this.z+=S*y;let R=this.vx*g+this.vz*S;R<0&&(this.vx-=R*g*1.35,this.vz-=R*S*1.35,this.gv+=(g*-d+S*u)*p*.5,R<-1&&!this.krock&&(this.krock=1,this.flyt=0,this.h.push({typ:"krock",av:_.typ,hart:-R})))}}}},go={fore:.007,efter:.008,lag:.55,hog:1.35,st:[.61,.78,.71]},hm=(i,t,e=1)=>Ie(1-i*(i>0?go.fore:go.efter),go.lag,go.hog)*go.st[t]*e,_o=class{constructor(t,e,n){this.b=t,this.mal=e,this.skick=n,this.hall=!1,this.slapp=.95,this.i=.05,this.t=0}styr(t,e=[]){let n=this.b,s=Math.max(3,n.v);this.t+=t;let r=7+s*1.3,a=this.mal+Math.sin(n.s*.013+this.mal*2)*2.5,o=[];for(let u of n.P.hinder)u.s>n.s-2&&u.s<n.s+s*4+6&&o.push([u.d,u.r+2.2]);for(let u of n.P.falt)u.s>n.s-u.r&&u.s<n.s+s*4+u.r&&o.push([u.d,u.r+.8]);for(let u of e)u!==n&&u.s>n.s&&u.s<n.s+9&&o.push([u.d,3.6]);for(let u=0;u<3;u++)for(let[d,f]of o)Math.abs(a-d)<f&&(a=d+(a>=d?f:-f)*(Math.abs(d+(a>=d?f:-f))>13?-1:1));this.dm=this.dm==null?a:this.dm+(a-this.dm)*Math.min(1,t*1.6);let l=qn(n.s+r,this.dm),c=Math.atan2(l.x-n.x,l.z-n.z),h=Math.atan2(Math.sin(n.gir-c),Math.cos(n.gir-c));return this.hall?(n.fas>=this.slapp||n.auto)&&(this.hall=!1,this.i=.02+Math.random()*.3*(1-this.skick)):n.fas<=this.i&&(this.hall=!0,this.slapp=1-Math.random()*.5*(1-this.skick)-.05),[this.hall,Ie(h*2.6-n.gv*.5,-1,1)]}};var ki=new et(-.8,-.6).normalize(),of=(i,t=new N)=>t.set(ki.x,.3,ki.y).normalize(),af=`vec2(${ki.x.toFixed(4)},${ki.y.toFixed(4)})`,_i=`
vec3 solr(float t){return normalize(vec3(${ki.x.toFixed(4)},.10,${ki.y.toFixed(4)}));}
vec3 disfarg(vec3 r,float t){vec2 h=normalize(r.xz+1e-5);float a=max(dot(h,${af}),0.),b=max(-dot(h,${af}),0.);vec3 c=mix(vec3(.46,.55,.66),vec3(.17,.30,.43),t);c=mix(c,mix(vec3(1.30,.88,.56),vec3(.86,.66,.50),t),pow(a,2.6)*.90);c+=mix(vec3(.20,.05,.10),vec3(.07,.02,.09),t)*pow(b,1.4)+vec3(.45,.24,.10)*pow(a,16.)*(1.-.6*t);return c;}
float dismangd(float d){return 1.-exp(-pow(d*.00062,1.25));}
float dimma(vec3 k,vec3 v){float l=length(v),b=.55,y0=max(k.y,0.),dy=v.y;float e=exp(-b*y0),q=abs(dy)>.02?(1.-exp(-b*max(dy,-y0)))/(b*dy):1.;return 1.-exp(-l*.0030*e*max(q,0.));}
vec3 disa(vec3 c,vec3 v,float t){float l=length(v);vec3 r=v/l,f=disfarg(r,t);c=mix(c,f,dismangd(l));return mix(c,f*.92+vec3(.05,.06,.07),dimma(cameraPosition,v)*.7);}`;te.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vDis;
#endif`;te.fog_vertex=`#ifdef USE_FOG
vDis=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;
#endif`;te.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vDis;uniform vec3 fogColor;uniform float fogNear;uniform float fogFar;
`+_i+`
#endif`;te.fog_fragment=`#ifdef USE_FOG
gl_FragColor.rgb=disa(gl_FragColor.rgb,vDis,fogNear);
#endif`;var rn={value:0};function um(i,t){let e=new $e(2048,1024,{type:sn,depthBuffer:!1,wrapS:Ji}),n=new ne(new Wn(2,2),new Re({depthTest:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
    void main(){float a=u.x*6.2831853,e=(u.y-.5)*3.14159265;vec3 r=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e));float d=0.,k=0.,t=0.;if(r.y>.004){vec2 q=r.xz/(r.y+.10);q=mat2(${ki.y.toFixed(3)},${(-ki.x).toFixed(3)},${ki.x.toFixed(3)},${ki.y.toFixed(3)})*q;
      vec2 w=q+vec2(fb(q*.7),fb(q*.7+9.))*1.1;float v=fb(vec2(w.x*2.2,w.y*.55));float rip=.5+.5*sin(w.x*34.+fb(w*2.4)*11.+w.y*3.);float rip2=.5+.5*sin(w.x*15.-w.y*19.+fb(w*1.6)*13.);d=smoothstep(.46,.72,v)*(.16+.62*rip*rip*rip+.45*rip2*rip2*rip2)*smoothstep(.02,.16,r.y)*smoothstep(1.,.45,r.y);
      vec2 g=q*vec2(.45,1.3)+vec2(7.,2.);float x=fb(g*.6+fb(g*.5)*.9);k=smoothstep(.60,.80,x)*smoothstep(0.,.05,r.y)*smoothstep(.55,.20,r.y);t=fb(g*1.8+x*2.);}gl_FragColor=vec4(d,k,t,1.);}`})),s=new Nn;s.add(n),i.setRenderTarget(e),i.render(s,new Qn(-1,1,1,-1,0,1)),i.setRenderTarget(null);let r=`varying vec3 r;uniform sampler2D t;uniform float dag;${_i}float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    void main(){vec3 d=normalize(r);float y=max(d.y,0.);vec2 u=vec2(fract(atan(d.x,d.z)/6.2831853),asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec4 m=textureLod(t,u,0.);float a=max(dot(normalize(d.xz+1e-5),${af}),0.);
      vec3 z=mix(vec3(.12,.31,.64),vec3(.030,.105,.27),dag),c=mix(disfarg(d,dag),z,1.-exp(-y*mix(3.0,3.4,dag)));c+=mix(vec3(.10,.05,.14),vec3(.03,.05,.10),dag)*exp(-pow((y-.20)*5.,2.))*(1.-a)+mix(vec3(.20,.20,.05),vec3(.07,.15,.11),dag)*exp(-pow((y-.26)*4.2,2.))*a;
      c=mix(c,mix(mix(vec3(.72,.64,.78),vec3(.17,.24,.37),dag),mix(vec3(1.55,.80,.60),vec3(.62,.42,.42),dag),pow(a,1.5))*(.72+.5*m.z),m.y*.50);
      c+=mix(vec3(.10,.13,.15),vec3(.34,.78,1.02),smoothstep(.1,.8,dag))*m.x*(.55+.85*pow(a,.8));
      if(d.y>0.){vec3 g=floor(d*150.);c+=vec3(.9,.95,1.)*step(.9975,h3(g))*smoothstep(.5,.1,length(fract(d*150.)-.5))*dag*dag*.7*smoothstep(.15,.5,y);vec3 M=normalize(vec3(.50,.26,.82));float k=dot(d,M),mk=smoothstep(.99960,.99968,k);vec2 mu=vec2(dot(d,normalize(vec3(M.z,0.,-M.x))),d.y-M.y)*70.;c=mix(c,vec3(1.75,1.55,1.18)*(.80+.25*sin(mu.x*2.1+1.)*sin(mu.y*2.7)),mk);c+=vec3(.60,.52,.36)*pow(max(k,0.),500.)*.5+vec3(.2,.18,.14)*pow(max(k,0.),40.)*.35;}gl_FragColor=vec4(c,1.);}`,a=new Re({vertexShader:"varying vec3 r;void main(){r=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:r,uniforms:{t:{value:e.texture},dag:rn},side:mn,depthWrite:!1}),o=new ne(new Xe(10,32,20),a);o.frustumCulled=!1,o.renderOrder=-10,t.add(o);let l=new Nn,c=new Re({fragmentShader:r,uniforms:{t:{value:e.texture},dag:{value:.35}},side:mn,depthWrite:!1,vertexShader:"varying vec3 r;void main(){r=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"});return l.add(new ne(new Xe(10,32,20),c)),{env:new Yr(i).fromScene(l,.03).texture}}function fm(i=512){let t=new Float32Array(i*i),e=new Float32Array(65536),n=7;for(let o=0;o<65536;o++)n=Math.imul(n,1664525)+1013904223|0,e[o]=(n>>>8&65535)/65535;let s=.5;for(let o=4;o<=256;o*=2){let l=i/o;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/l,d=c/l,f=u|0,m=d|0,_=u-f,p=d-m,x=_*_*(3-2*_),M=p*p*(3-2*p),b=(v,w)=>e[v%o+w%o*257+o*91&65535];t[c*i+h]+=s*((b(f,m)*(1-x)+b(f+1,m)*x)*(1-M)+(b(f,m+1)*(1-x)+b(f+1,m+1)*x)*M)}s*=.55}let r=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=o*i+l,h=t[o*i+(l+1)%i]-t[o*i+(l+i-1)%i],u=t[(o+1)%i*i+l]-t[(o+i-1)%i*i+l];r[c*4]=Math.max(0,Math.min(255,128+h*900)),r[c*4+1]=Math.max(0,Math.min(255,128+u*900)),r[c*4+2]=Math.min(255,t[c]*230),r[c*4+3]=e[l*7919+o*104729&65535]*255}let a=new pi(r,i,i);return a.wrapS=a.wrapT=Ji,a.magFilter=Ge,a.minFilter=Fn,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var $c=class{constructor(t,e){this.R=t,this.msaa=e,this.kam=new Qn(-1,1,1,-1,0,1),this.scen=new Nn,this.q=new ne(new Qt().setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),null),this.q.frustumCulled=!1,this.scen.add(this.q);let n="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",s=(r,a)=>new Re({vertexShader:n,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 px;"+r,uniforms:{t:{value:null},px:{value:new et},...a},depthTest:!1,depthWrite:!1});this.ljus=s("void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)c+=min(texture2D(t,u+px*vec2(i,j)).rgb,vec3(24.));c*=.25;float l=dot(c,vec3(.3,.6,.1));gl_FragColor=vec4(c*smoothstep(.9,2.6,l),smoothstep(1.7,4.5,l));}"),this.ner=s("void main(){vec4 c=texture2D(t,u)*4.;c+=texture2D(t,u+px*vec2(1,1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,-1));gl_FragColor=c/8.;}"),this.upp=s("uniform sampler2D b;void main(){vec4 c=vec4(0.);c+=texture2D(t,u+px*vec2(-1,0))*2.+texture2D(t,u+px*vec2(1,0))*2.+texture2D(t,u+px*vec2(0,1))*2.+texture2D(t,u+px*vec2(0,-1))*2.+texture2D(t,u+px)+texture2D(t,u-px)+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,1));gl_FragColor=texture2D(b,u)+c/12.*.85;}",{b:{value:null}}),this.stral=s("uniform vec2 sol;uniform float langd;void main(){vec2 d=(sol-u)*langd/16.;vec2 p=u;float s=0.,w=1.,g=0.;for(int i=0;i<16;i++){float a=clamp(texture2D(t,p).a,0.,1.);s+=a*w;g+=w;w*=.955;p+=d;}gl_FragColor=vec4(vec3(s/g),s/g);}",{sol:{value:new et},langd:{value:.8}}),this.slut=s(`uniform sampler2D b,g;uniform vec2 sol,mitt;uniform float synlig,fart,tid,asp,vit,morka,expo;
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 agx(vec3 c){c=mat3(.842479,.0423282,.0423756,.0784336,.878468,.0784336,.0792237,.0791661,.879142)*c;c=clamp((log2(max(c,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
        float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c*vec3(1.04,1.0,.985),0.),vec3(1.22));c=l+(c-l)*1.46;c=mat3(1.19687,-.0528968,-.0529716,-.0980208,1.1519,-.0980434,-.0990297,-.0989611,1.15107)*c;return pow(max(c,0.),vec3(2.2));}
      void main(){vec2 v=(u-mitt)*vec2(asp,1.);float r=length(v),k=fart*smoothstep(.4,1.1,r)*.012;vec2 ak=(u-vec2(.5,.30))*vec2(asp,1.);k*=smoothstep(.13,.30,length(ak*vec2(1.,.72)));vec3 c=vec3(0.);float j=hs(gl_FragCoord.xy+fract(tid)*61.);
        if(k>.0008){for(int i=0;i<9;i++){float f=(float(i)+j)/9.-.5;c+=min(texture2D(t,u-(u-mitt)*f*k*2.).rgb,vec3(30.));}c/=9.;}else c=texture2D(t,u).rgb;
        c+=texture2D(b,u).rgb*.085;float sr=texture2D(g,u).r;c+=vec3(1.,.8,.6)*sr*.0;
        vec2 ds=(u-sol)*vec2(asp,1.);c+=vec3(1.,.7,.45)*synlig*.05*exp(-dot(ds,ds)*5.);
        c*=1.-.42*pow(length((u-.5)*vec2(1.,.92))*1.25,2.6);c=mix(c,vec3(dot(c,vec3(.33))),morka*.6)*(1.-morka*.35);
        c=agx(c*expo);c=mix(c,vec3(1.),vit);c=pow(c,vec3(1./2.2));c+=(j-.5)*.022*(1.-c*.5);gl_FragColor=vec4(c,1.);}`,{b:{value:null},g:{value:null},sol:{value:new et},mitt:{value:new et(.5,.55)},synlig:{value:0},fart:{value:0},tid:{value:0},asp:{value:1},vit:{value:0},morka:{value:0},expo:{value:1.6}})}storlek(t,e){for(let s of this.alla||[])s.dispose();let n=(s,r,a={})=>new $e(Math.max(1,s|0),Math.max(1,r|0),{type:sn,depthBuffer:!1,...a});this.rt=n(t,e,{depthBuffer:!0,samples:this.msaa}),this.kedja=[];for(let s=0;s<6;s++)this.kedja.push([n(t>>s+1,e>>s+1),n(t>>s+1,e>>s+1)]);this.s1=n(t>>2,e>>2),this.s2=n(t>>2,e>>2),this.alla=[this.rt,this.s1,this.s2,...this.kedja.flat()],this.slut.uniforms.asp.value=t/e}pass(t,e,n){t.uniforms.t.value=e;let s=e.image;t.uniforms.px.value.set(1/s.width,1/s.height),this.q.material=t,this.R.setRenderTarget(n),this.R.render(this.scen,this.kam)}rita(t,e,n){let s=this.R,r=this.kedja;s.setRenderTarget(this.rt),s.render(t,e),this.pass(this.ljus,this.rt.texture,r[0][0]);for(let h=1;h<6;h++)this.pass(this.ner,r[h-1][0].texture,r[h][0]);let a=r[5][0];for(let h=4;h>=0;h--)this.upp.uniforms.b.value=r[h][0].texture,this.pass(this.upp,a.texture,r[h][1]),a=r[h][1];let o=of(rn.value).multiplyScalar(1e3).add(e.position).project(e),l=o.z<1?Math.max(0,1-Math.max(0,Math.max(Math.abs(o.x),Math.abs(o.y))-1)*1.6):0,c=this.slut.uniforms;this.stral.uniforms.sol.value.set(o.x*.5+.5,o.y*.5+.5),this.stral.uniforms.langd.value=.85,this.pass(this.stral,r[1][0].texture,this.s1),this.stral.uniforms.langd.value=.16,this.pass(this.stral,this.s1.texture,this.s2),c.b.value=a.texture,c.g.value=this.s2.texture,c.sol.value.copy(this.stral.uniforms.sol.value),c.synlig.value=l,c.fart.value=n.fart||0,c.tid.value=n.tid,c.vit.value=n.vit||0,c.morka.value=n.morka||0,c.expo.value=n.expo,n.mitt&&c.mitt.value.lerp(n.mitt,.2),this.pass(this.slut,this.rt.texture,null)}};function fn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Qt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let m=dm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function dm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new we(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var gm=new Float64Array(1),pm=new Int32Array(gm.buffer);function xm(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let y of n)s+=y.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),u=0;for(let y of n){let g=y.itemSize;for(let S=0;S<r;S++)for(let R=0;R<g;R++){let E=Math.trunc(y.getComponent(S,R)*l+c)+0;h[S*s+u+R]=E===E?E:.5}u+=g}let d=1;for(;d<r*2;)d<<=1;let f=d-1,m=new Uint32Array(d).fill(4294967295),_=new Uint32Array(r).fill(4294967295),p=new Uint32Array(r),x=new Uint32Array(a),M=0;for(let y=0;y<a;y++){let g=e?e.getX(y):y,S=_[g];if(S===4294967295){let R=g*s,E=-2128831035;for(let D=0;D<s;D++)gm[0]=h[R+D],E^=pm[0]^pm[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let I=E&f;for(;;){let D=m[I];if(D===4294967295){p[M]=g,S=M++,m[I]=g;break}let P=D*s,O=!0;for(let z=0;z<s;z++)if(h[P+z]!==h[R+z]){O=!1;break}if(O){S=_[D];break}I=I+1&f}_[g]=S}x[y]=S}let b=p.subarray(0,M),v=new Map,w=i.clone();for(let y in i.attributes)w.setAttribute(y,mm(i.attributes[y],b,v));for(let y in i.morphAttributes)w.morphAttributes[y]=i.morphAttributes[y].map(g=>mm(g,b,v));return w.setIndex(M>65535?new Vs(x.buffer,1):new Gs(x,1)),w}function mm(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var ct=js(77),is=Math.PI*2;function hf(i,t,e,n){let s=()=>{let u=document.createElement("canvas");return u.width=i,u.height=t,u.getContext("2d",{willReadFrequently:!0})},r=s(),a=s();r.fillStyle=e,r.fillRect(0,0,i,t),r.lineCap=a.lineCap="round",a.strokeStyle=a.fillStyle="#fff",n({linje(u,d,f,m,_,p){for(let x of[r,a])x.lineWidth=_,x===r&&(x.strokeStyle=p),x.beginPath(),x.moveTo(u,d),x.lineTo(f,m),x.stroke()},klump(u,d,f,m,_,p){for(let x of[r,a])x===r&&(x.fillStyle=p),x.beginPath(),x.ellipse(u,d,f,m,_,0,is),x.fill()}});let l=r.getImageData(0,0,i,t),c=a.getImageData(0,0,i,t);for(let u=0;u<l.data.length;u+=4)l.data[u+3]=c.data[u+3];let h=new pi(new Uint8Array(l.data.buffer),i,t);return h.colorSpace=Ke,h.flipY=!1,h.generateMipmaps=!0,h.minFilter=Fn,h.magFilter=Ge,h.anisotropy=4,h.needsUpdate=!0,h}var RM=()=>hf(512,256,"#1f3a26",i=>{let t=(e,n,s,r,a)=>{let o=r/1.9;for(let l=0;l<o;l++){let c=l/o,h=e+Math.cos(s)*r*c,u=n+Math.sin(s)*r*c,d=(13-6*c)*(.8+ct()*.4);for(let f of[-1,1])i.linje(h,u,h+Math.cos(s+f*(.75+ct()*.3))*d,u+Math.sin(s+f*(.75+ct()*.3))*d,1.8,`hsl(${zt(105,140,ct())} ${34+ct()*18}% ${13+16*c+ct()*9}%)`)}i.linje(e,n,e+Math.cos(s)*r,n+Math.sin(s)*r,a,"#3a2c20")};for(let e=0;e<17;e++){let n=e/17,s=14+n*430;for(let r of[-1,1])t(s,128,r*(.95-n*.25+(ct()-.5)*.2),(112-78*n)*(.8+ct()*.3),3)}t(14,128,0,478,3)}),IM=()=>hf(256,256,"#2c4a2c",i=>{for(let t=0;t<15;t++){let e=ct()*is,n=ct()*72,s=128+Math.cos(e)*n,r=132+Math.sin(e)*n*.8;i.linje(128,150,s,r,3,"#6a4630");for(let a=0;a<130;a++){let o=-Math.PI/2+(ct()-.5)*4.4,l=26+ct()*24;i.linje(s,r,s+Math.cos(o)*l,r+Math.sin(o)*l,1.7,`hsl(${88+ct()*34} ${30+ct()*18}% ${19+ct()*16}%)`)}}}),PM=()=>hf(256,512,"#4f7a2e",i=>{for(let t=0;t<17;t++){let e=128+(ct()-.5)*196,n=Math.abs(e-128)/98,s=26+n*n*150+ct()*46;for(let o=0;o<16;o++){let l=ct()*is,c=Math.sqrt(ct())*(22-8*n);i.klump(e+Math.cos(l)*c,s+6+Math.sin(l)*c*.8,4.6+ct()*4,3.2+ct()*2.6,ct()*3,`hsl(${80+ct()*30} ${36+ct()*18}% ${26+ct()*20}%)`)}let r=(ct()-.5)*1.3,a=Math.min((496-s)/9,(30+ct()*24)*(1-.25*n));for(let o=0;o<a;o++){let l=e+r+(ct()-.5)*3,c=s+9;i.linje(e,s,l,c,1.6,"#5a4a3a");for(let h=0;h<5;h++){let u=27+ct()*24;i.klump(l+(ct()-.5)*(36-14*o/a),c+(ct()-.5)*20,4.4+ct()*4.2,3+ct()*2.6,ct()*3,`hsl(${78+ct()*32} ${38+ct()*18}% ${u-5}%)`)}e=l,s=c}}});function LM(i){let t=document.createElement("canvas");t.width=128,t.height=512;let e=t.getContext("2d");if(i==="bjork"){e.fillStyle="#d9d6d0",e.fillRect(0,0,128,512);for(let s=0;s<260;s++){e.fillStyle=`rgba(${40+ct()*50},${36+ct()*40},${36+ct()*36},${.25+ct()*.6})`;let r=6+ct()*ct()*60;e.fillRect(ct()*128,ct()*512,r,1+ct()*3)}for(let s=0;s<16;s++)e.fillStyle="#1f1b1b",e.beginPath(),e.ellipse(ct()*128,ct()*512,10+ct()*16,4+ct()*8,0,0,is),e.fill()}else{e.fillStyle=i==="tall"?"#7d5236":"#4b3b31",e.fillRect(0,0,128,512);for(let s=0;s<1500;s++){let r=i==="tall"?18+ct()*34:12+ct()*24;e.fillStyle=`hsl(${i==="tall"?18+ct()*8:22} ${i==="tall"?38:18}% ${r}%)`,e.fillRect(ct()*128,ct()*512,3+ct()*7,8+ct()*26)}}let n=new jn(t);return n.colorSpace=Ke,n.wrapS=n.wrapT=Ji,n.anisotropy=4,n}var ge=(i,t,e)=>new N(i,t,e),vo=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}band(t,e,n=0){let s=this.p.length/3;for(let[r,a,o]of t)for(let[l,c]of[[-1,0],[0,.5],[1,1]]){let h=r.clone().addScaledVector(a,l);l&&(h.y-=n*a.length()),this.p.push(h.x,h.y,h.z);let u=h.clone().sub(e).normalize();u.y+=.35,u.normalize(),this.n.push(u.x,u.y,u.z),this.u.push(o,c)}for(let r=0;r<t.length-1;r++)for(let a=0;a<2;a++){let o=s+r*3+a;this.i.push(o,o+1,o+3,o+1,o+4,o+3)}}geo(){let t=new Qt;return t.setAttribute("position",new wt(this.p,3)),t.setAttribute("normal",new wt(this.n,3)),t.setAttribute("uv",new wt(this.u,2)),t.setIndex(this.i),t}};function yo(i,t=9){let e=[],n=[],s=[],r=[],a=0;i.forEach(([l,c],h)=>{h&&(a+=l.distanceTo(i[h-1][0]));for(let u=0;u<=t;u++){let d=u/t*is;e.push(l.x+Math.cos(d)*c,l.y,l.z+Math.sin(d)*c),n.push(Math.cos(d),.1,Math.sin(d)),s.push(u/t*2,a*.35)}});for(let l=0;l<i.length-1;l++)for(let c=0;c<t;c++){let h=l*(t+1)+c,u=h+t+1;r.push(h,u,h+1,h+1,u,u+1)}let o=new Qt;return o.setAttribute("position",new wt(e,3)),o.setAttribute("normal",new wt(n,3)),o.setAttribute("uv",new wt(s,2)),o.setIndex(r),o}function lf(){let i=new vo,t=9.5;for(let e=.55;e<t-.25;e+=.3+.1*(1-e/t)){let n=e/t,s=2.35*Math.pow(1-n,.82)+.12,r=Math.max(4,Math.round(8.5-n*4));for(let a=0;a<r;a++){let o=(a+ct()*.6)/r*is+e*2.1,l=s*(.68+ct()*.48),c=ge(Math.sin(o),0,Math.cos(o)),h=l*.34+.1,u=(ct()-.5)*.34,d=.22+.3*(1-n),f=[];for(let m=0;m<=2;m++){let _=m/2;f.push([ge(0,e+u,0).addScaledVector(c,l*_).add(ge(0,-d*l*_*(1.1-.45*_)+.1*l,0)),_])}for(let m of[.5+ct()*.25,-.5-ct()*.25]){let _=ge(c.z*Math.cos(m),Math.sin(m),-c.x*Math.cos(m)).multiplyScalar(h*1.12);i.band(f.map(([p,x])=>[p,_.clone().multiplyScalar(1-.1*x),x]),ge(0,e-s*.5,0),.5)}}}return i.band([[ge(0,t-1,0),ge(.16,0,0),0],[ge(0,t+.15,0),ge(.13,0,0),1]],ge(0,t-2,0)),i.band([[ge(0,t-1,0),ge(0,0,.16),0],[ge(0,t+.15,0),ge(0,0,.13),1]],ge(0,t-2,0)),[i.geo(),yo([[ge(0,-.6,0),.24],[ge(0,3,0),.16],[ge(0,t-.3,0),.03]],7)]}function _m(){let i=new vo,t=13,e=[],n=ge((ct()-.5)*.9,0,(ct()-.5)*.9),s=a=>ge(n.x*Math.sin(a/t*2.2),a,n.z*Math.sin(a/t*2.6));for(let a=0;a<=8;a++){let o=-.6+(t+.1)*a/8;e.push([s(o),.3*(1-a/8*.82)])}let r=[yo(e,9)];for(let a=0;a<26;a++){let o=t*(.46+.54*Math.pow(a/26,.8)),l=a*2.4+ct(),c=(3*(1-Math.pow((o/t-.46)/.62,2))+.5)*(.6+ct()*.5),h=s(o),u=h.clone().add(ge(Math.sin(l)*c,c*.22+.2,Math.cos(l)*c));r.push(yo([[h,.07],[h.clone().lerp(u,.5).add(ge(0,-.08,0)),.05],[u,.02]],5));for(let d=0;d<5;d++){let f=h.clone().lerp(u,.55+ct()*.5).add(ge((ct()-.5)*.9,(ct()-.2)*.5,(ct()-.5)*.9)),m=ct()*is,_=.75+ct()*.45,p=ge(Math.cos(m)*_,(ct()-.5)*.3,Math.sin(m)*_),x=ge((ct()-.5)*.8,1,(ct()-.5)*.8).normalize().multiplyScalar(_),M=i.p.length/3,b=ge(0,o-1.6,0);for(let[v,w,y,g]of[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,1,0,0]]){let S=f.clone().addScaledVector(p,v).addScaledVector(x,w);i.p.push(S.x,S.y,S.z);let R=S.clone().sub(b).normalize();i.n.push(R.x,R.y,R.z),i.u.push(y,g)}i.i.push(M,M+1,M+2,M,M+2,M+3)}}return[i.geo(),fn(r)]}function cf(){let i=new vo,t=12,e=[],n=ge((ct()-.5)*1.2,0,(ct()-.5)*1.2),s=a=>ge(n.x*(a/t)**2,a,n.z*(a/t)**2),r=[];for(let a=0;a<=8;a++){let o=-.6+t*.96*a/8;r.push([s(o),.19*(1-a/8*.88)])}e.push(yo(r,9));for(let a=0;a<21;a++){let o=t*(.26+.68*a/21),l=a*2.4+ct(),c=(2.5*Math.sin(Math.PI*Math.min(1,.22+(o/t-.26)*.95))+.5)*(.8+ct()*.4),h=s(o),u=h.clone().add(ge(Math.sin(l)*c,c*.95,Math.cos(l)*c));e.push(yo([[h,.055],[h.clone().lerp(u,.55).add(ge(0,.1,0)),.035],[u,.012]],5));for(let d=0;d<4;d++){let f=h.clone().lerp(u,.5+d*.17),m=ct()*is,_=.75+ct()*.4,p=2.2+ct()*1.4,x=ge(Math.cos(m)*_,0,Math.sin(m)*_),M=i.p.length/3,b=ge(0,o,0);for(let[v,w]of[[-1,0],[1,0],[1,1],[-1,1]]){let y=f.clone().addScaledVector(x,v).add(ge(Math.sin(l)*w*.5,.35-w*p,Math.cos(l)*w*.5));i.p.push(y.x,y.y,y.z);let g=y.clone().sub(b).normalize();i.n.push(g.x,g.y*.5+.3,g.z),i.u.push((v+1)/2,w)}i.i.push(M,M+1,M+2,M,M+2,M+3)}}for(let a=0;a<9;a++){let o=s(t*(.9+.02*a)),l=ct()*is,c=.62-a*.035,h=ge(Math.cos(l)*c,0,Math.sin(l)*c),u=i.p.length/3;for(let[d,f]of[[-1,0],[1,0],[1,.55],[-1,.55]]){let m=o.clone().addScaledVector(h,d).add(ge((ct()-.5)*.2,.75-f*2.6,0));i.p.push(m.x,m.y,m.z);let _=m.clone().sub(s(t*.86)).normalize();i.n.push(_.x,_.y*.5+.5,_.z),i.u.push((d+1)/2,f)}i.i.push(u,u+1,u+2,u,u+2,u+3)}return[i.geo(),fn(e)]}function vm(i,t,e){let n={gran:RM(),tall:IM(),bjork:PM()},s={gran:[lf(),lf(),lf()],tall:[_m(),_m()],bjork:[cf(),cf(),cf()]},r=[],a={};for(let I in s){a[I]=LM(I);for(let[D,P]of s[I])r.push({typ:I,k:D,s:P})}let o=r.length,l=matchMedia("(pointer:coarse)").matches?256:384,c=[0,1].map(()=>new $e(l*o,l*2,{type:sn,depthBuffer:!1,generateMipmaps:!0,minFilter:Fn})),h=new $e(l*o,l*2,{type:sn,samples:4}),u=new Nn,d=new Re({depthTest:!1,depthWrite:!1,uniforms:{t:{value:h.texture}},vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}"}),f=new ne(new Qt().setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),d),m=new Nn,_="varying vec2 u;varying vec3 n;void main(){u=uv;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";f.frustumCulled=!1,u.add(f);let p={};for(let I in n)p[I]=[n[I],a[I]].map((D,P)=>[0,1].map(O=>new Re({uniforms:{t:{value:D}},side:ke,vertexShader:_,fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 n;void main(){vec4 c=texture2D(t,u);${P?"":"if(c.a<.3)discard;"}gl_FragColor=vec4(${O?"normalize(n)*.5+.5":"c.rgb"},1.);}`})));let x=[];r.forEach((I,D)=>{[I.k,I.s].forEach((P,O)=>{let z=new ne(P,p[I.typ][O][0]);z.position.x=D*7,m.add(z),x.push([z,p[I.typ][O]])})});let M=new Qn(-(7*o-3.5),3.5,14,0,.1,100);M.position.set(0,0,-40),M.lookAt(0,0,0),M.updateProjectionMatrix();let b=i.getClearAlpha(),v=i.getClearColor(new yt);i.setClearColor(0,0),[0,1].forEach(I=>{for(let[D,P]of x)D.material=P[I];i.setRenderTarget(h),i.clear(),i.render(m,M),i.setRenderTarget(c[I]),i.render(u,M)}),i.setRenderTarget(null),h.dispose(),d.dispose(),i.setClearColor(v,b);let w=new Qi;w.setAttribute("position",new wt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),w.setIndex([0,1,2,0,2,3]);let y=e.length,g=new Float32Array(y*4),S=new Float32Array(y*2);e.forEach((I,D)=>{let P=r.filter(O=>O.typ===I.typ);g.set([I.x,I.y-.3,I.z,I.sk],D*4),S.set([r.indexOf(P[D%P.length]),(.75+ct()*.5)*(ct()<.5?-1:1)],D*2)}),w.setAttribute("ip",new Un(g,4)),w.setAttribute("iv",new Un(S,2)),w.instanceCount=y;let R=new Re({uniforms:{t:{value:c[0].texture},nt:{value:c[1].texture},dag:rn},vertexShader:`attribute vec4 ip;attribute vec2 iv;varying vec2 u;varying float l;varying vec3 d;varying vec2 f;void main(){vec3 k=cameraPosition-ip.xyz;f=normalize(k.xz);vec3 w=ip.xyz+vec3(f.y,0.,-f.x)*position.x*7.*ip.w+vec3(0.,position.y*14.*ip.w,0.);u=vec2((${o}.-1.-iv.x+(position.x*sign(iv.y)+.5)*.98+.01)/${o}.,position.y);l=iv.y;d=w-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform sampler2D t,nt;uniform float dag;varying vec2 u;varying float l;varying vec3 d;varying vec2 f;${_i}void main(){vec4 c=texture2D(t,u);if(c.a<.34)discard;vec3 al=c.rgb/c.a*abs(l),q=texture2D(nt,u).rgb/c.a*2.-1.;q.x*=sign(l);vec3 n=normalize(vec3(f.y,0.,-f.x)*-q.x+vec3(0.,q.y,0.)+vec3(f.x,0.,f.y)*-q.z);vec3 S=solr(dag);float nl=max(dot(n,S)*.6+.4,0.),mot=pow(max(dot(normalize(d),S),0.),4.);vec3 am=mix(vec3(.62,.76,.90),vec3(.20,.34,.52),dag)*(.26+.74*pow(clamp(n.y*.5+.5,0.,1.),1.6))*(.72+.28*smoothstep(0.,.5,u.y));al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.80);vec3 L=al*(am+mix(vec3(1.75,1.02,.58),vec3(.62,.42,.34),dag)*(nl*nl*nl*1.25+mot*.60));gl_FragColor=vec4(disa(L,d,dag),1.);}`,side:ke}),E=new ne(w,R);return E.frustumCulled=!1,t.add(E),{bild:n,bark:a,m:E}}var na=(i,t,e)=>.022*Math.sin(i*.55+t*.32+e*1.1)+.016*Math.sin(-i*.38+t*.81+e*1.45)+.009*Math.sin(i*1.7-t*1.1+e*2.3),DM="float vag(vec2 p,float t){return .022*sin(p.x*.55+p.y*.32+t*1.1)+.016*sin(-p.x*.38+p.y*.81+t*1.45)+.009*sin(p.x*1.7-p.y*1.1+t*2.3);}",ss=72,ea=512,ta=40,Zc=class{constructor(t){this.R=t;let e=()=>new $e(ea,ea,{type:sn,depthBuffer:!1,minFilter:Ge,magFilter:Ge});this.a=e(),this.b=e(),this.c=new et,this.ko=[],this.rest=0,this.d=Array.from({length:ta},()=>new Se),this.e=new Float32Array(ta),this.m=new Re({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},fl:{value:new et},d:{value:this.d},e:{value:this.e},n:{value:0}},vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 fl;uniform vec4 d[${ta}];uniform float e[${ta}];uniform int n;void main(){vec2 p=u+fl;float x=1./${ea}.;vec4 c=texture2D(t,p);float l=texture2D(t,p+vec2(x,0.)).r+texture2D(t,p-vec2(x,0.)).r+texture2D(t,p+vec2(0.,x)).r+texture2D(t,p-vec2(0.,x)).r;float v=(c.g+(l*.25-c.r)*.62)*.9935,h=c.r+v;h*=.9985;float s=c.b*.978;s=mix(s,(texture2D(t,p+vec2(x,x)).b+texture2D(t,p-vec2(x,x)).b+texture2D(t,p+vec2(x,-x)).b+texture2D(t,p-vec2(x,-x)).b)*.25*.978,.35);
      for(int i=0;i<${ta};i++){if(i>=n)break;vec2 q=(u-d[i].xy)*${ss}.;float g=exp(-dot(q,q)/(d[i].z*d[i].z));h+=g*d[i].w;s+=g*e[i];}vec2 k=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(1.),vec2(.94),u);float w=k.x*k.y;if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)w=0.;gl_FragColor=vec4(clamp(h,-.6,.6)*w,clamp(v,-.4,.4)*w,min(s,1.6)*w,1.);}`}),this.s=new Nn;let n=new Qt().setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),s=new ne(n,this.m);s.frustumCulled=!1,this.s.add(s),this.k=new Qn(-1,1,1,-1,0,1)}tom(){for(let t of[this.a,this.b])this.R.setRenderTarget(t),this.R.clear();this.R.setRenderTarget(null),this.ko.length=0}stor(t,e,n,s,r=0){this.ko.length<160&&this.ko.push([t,e,n,s,r])}steg(t,e,n){this.rest=Math.min(this.rest+t,.05);let s=ss/ea;for(;this.rest>=1/60;){this.rest-=1/60;let r=Math.round(e/s)*s,a=Math.round(n/s)*s,o=this.m.uniforms;o.fl.value.set((r-this.c.x)/ss,(a-this.c.y)/ss),this.c.set(r,a);let l=0;for(let c of this.ko){let h=(c[0]-r)/ss+.5,u=(c[1]-a)/ss+.5;h<.02||u<.02||h>.98||u>.98||l<ta&&(this.d[l].set(h,u,c[2],c[3]),this.e[l]=c[4],l++)}this.ko.length=0,o.n.value=l,o.t.value=this.a.texture,this.R.setRenderTarget(this.b),this.R.render(this.s,this.k),[this.a,this.b]=[this.b,this.a]}this.R.setRenderTarget(null)}};function ym(i,t){let n=new Uint8Array(1048576),s={x:-420,z:-900,b:1360,h:1e3};for(let f=0;f<512;f++)for(let m=0;m<512;m++){let _=un(s.x+(m+.5)/512*s.b,s.z+(f+.5)/512*s.h),p=(f*512+m)*4;n[p]=Ie(-_*5,0,255),n[p+3]=255}let r=new pi(n,512,512);r.magFilter=Ge,r.minFilter=Ge,r.needsUpdate=!0;let a=150,o=168,l=new Float32Array(a*o*3),c=[];for(let f=0;f<a;f++){let m=f/(a-1),_=.25+30*Math.pow(m,1.35)+5200*Math.pow(m,11);for(let p=0;p<o;p++){let x=p/o*Math.PI*2;if(l.set([Math.cos(x)*_,0,Math.sin(x)*_],(f*o+p)*3),f){let M=(f-1)*o+p,b=(f-1)*o+(p+1)%o,v=M+o,w=b+o;c.push(M,b,v,b,w,v)}}}let h=new Qt;h.setAttribute("position",new we(l,3)),h.setIndex(c);let u={refl:{value:null},rm:{value:new jt},sim:{value:null},sc:{value:new et},b:{value:t},kt:{value:r},dag:rn,tid:{value:0},mitt:{value:new et},lp:{value:new Se(0,0,0,0)}},d=new ne(h,new Re({uniforms:u,vertexShader:`uniform vec2 mitt,sc;uniform float tid;uniform sampler2D sim;uniform mat4 rm;varying vec3 vW;varying vec4 vR;${DM}void main(){vec3 w=position+vec3(mitt.x,0.,mitt.y);vR=rm*vec4(w,1.);float l=length(position.xz);vec2 u=(w.xz-sc)/${ss}.+.5;float s=u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.?texture2D(sim,u).r:0.;w.y=(vag(w.xz,tid)+s*.85)*smoothstep(70.,15.,l);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform sampler2D refl,sim,b,kt;uniform vec2 sc;uniform float dag,tid;uniform vec4 lp;varying vec3 vW;varying vec4 vR;${_i}
    void main(){vec3 v=vW-cameraPosition;float l=length(v);vec3 V=-v/l;vec2 p=vW.xz;float djup=texture2D(kt,(p-vec2(${s.x}.,${s.z}.))/vec2(${s.b}.,${s.h}.)).r;if(p.x<${s.x}.||p.y<${s.z}.||p.x>${s.x+s.b}.)djup=1.;
      vec2 w0=p+(texture2D(b,p*.011).rg-.5)*8.;float vind=smoothstep(.40,.64,texture2D(b,w0*.0042+tid*.0009).b*.75+texture2D(b,w0*.013-tid*.0015).b*.35);
      vec2 n1=texture2D(b,p*.052+vec2(tid*.010,tid*.006)).rg-.5,n2=texture2D(b,p*.17-vec2(tid*.017,-tid*.021)).rg-.5,n3=texture2D(b,p*.61+vec2(-tid*.05,tid*.04)).rg-.5;float nr=1./(1.+l*.022);vec2 g=n1*.11+(n2*.16+n3*.15*nr)*(.16+vind*.95);
      vec2 su=(p-sc)/${ss}.+.5;float sk=0.;if(su.x>0.&&su.y>0.&&su.x<1.&&su.y<1.){float x=1./${ea}.;vec4 c=texture2D(sim,su);float hx=texture2D(sim,su+vec2(x,0.)).r-texture2D(sim,su-vec2(x,0.)).r,hz=texture2D(sim,su+vec2(0.,x)).r-texture2D(sim,su-vec2(0.,x)).r;g+=vec2(hx,hz)*${(ea/ss/2*.75).toFixed(3)};sk=c.b;}
      vec3 n=normalize(vec3(-g.x,1.,-g.y));float nv=max(dot(n,V),.02),fr=.03+.97*pow(1.-nv,4.3);
      vec2 ru=vR.xy/vR.w;vec2 of=vec2(n.x,n.z);float sp=.030+.55/(1.+l*.16);vec3 vh=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]));vec2 fr2=normalize(v.xz);ru+=vec2(dot(of,vh.xz),-dot(of,fr2)*1.6)*sp*vec2(.55,1.);float lod=clamp(.4+vind*1.3*smoothstep(4.,60.,l)+l*.004,0.,3.6);
      ru=1.-abs(1.-abs(ru));vec3 re=textureLod(refl,ru,lod).rgb;vec3 rr=reflect(-V,n);vec3 himl=mix(disfarg(rr,dag),mix(vec3(.17,.33,.60),vec3(.045,.13,.31),dag),1.-exp(-max(rr.y,0.)*3.));re=mix(re,himl,vind*.35*smoothstep(8.,50.,l));
      vec3 am=mix(vec3(.60,.72,.82),vec3(.21,.33,.47),dag);vec3 botten=mix(vec3(.12,.105,.045),vec3(.055,.085,.040),smoothstep(0.,.10,djup));vec3 vatt=mix(vec3(.012,.060,.062),vec3(.005,.028,.042),dag);float gr=exp(-djup*9.);vec3 un=mix(vatt+vec3(.012,.055,.045)*am*max(g.x*-.5+g.y*.4+.25,0.),botten*am*(.7+.6*n2.x+.3*texture2D(b,p*.33).b),gr*.75*nv);
      vec3 c=mix(un,re,fr*.97+.012);
      vec3 L=solr(dag),H=normalize(L+V);c+=mix(vec3(1.3,.74,.42),vec3(.5,.36,.30),dag)*pow(max(dot(n,H),0.),260.)*.55;
      if(lp.w>0.){vec3 q=lp.xyz-vW;float a=length(q);vec3 h2=normalize(q/a+V);c+=vec3(1.,.55,.20)*lp.w*(pow(max(dot(n,h2),0.),180.)*2.4/(1.+a*a*.05)+.030/(1.+a*a*.35));}
      float f1=texture2D(b,p*.9+n1*.3).b,f2=texture2D(b,p*3.1).b;float fo=smoothstep(.34,.95,sk*(.55+f1*.75)+(f2-.5)*.32*step(.05,sk));c=mix(c,(am*1.05+vec3(.35,.22,.14)*(1.-dag))*.92,clamp(fo*.85,0.,.9));
      gl_FragColor=vec4(disa(c,v,dag),1.);}`}));return d.frustumCulled=!1,d.renderOrder=2,d.layers.set(1),i.add(d),{m:d,U:u}}var Jc=class{constructor(){this.k=new pn,this.rt=null,this.p=new N,this.r=new jt,this.l=new N,this.u=new N}storlek(t,e){this.rt&&this.rt.dispose(),this.rt=new $e(Math.max(2,t|0),Math.max(2,e|0),{type:sn,generateMipmaps:!0,minFilter:Fn,samples:0})}rita(t,e,n,s){let r=this.k;n.updateMatrixWorld(),this.p.setFromMatrixPosition(n.matrixWorld),this.r.extractRotation(n.matrixWorld),this.l.set(0,0,-1).applyMatrix4(this.r).add(this.p),this.u.set(0,1,0).applyMatrix4(this.r),r.position.set(this.p.x,-this.p.y,this.p.z),r.up.set(-this.u.x,this.u.y,-this.u.z),r.lookAt(this.l.x,-this.l.y,this.l.z),r.far=n.far,r.near=n.near,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[9]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.layers.set(0),this.pl||(this.pl=new Gn),this.cp||(this.cp=new Se),this.q||(this.q=new Se),s.rm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);{let o=r.projectionMatrix.elements,l=this.cp,c=this.q;this.pl.set(new N(0,1,0),.01).applyMatrix4(r.matrixWorldInverse),l.set(this.pl.normal.x,this.pl.normal.y,this.pl.normal.z,this.pl.constant),c.set((Math.sign(l.x)+o[8])/o[0],(Math.sign(l.y)+o[9])/o[5],-1,(1+o[10])/o[14]),l.multiplyScalar(2/l.dot(c)),o[2]=l.x,o[6]=l.y,o[10]=l.z+1,o[14]=l.w}let a=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.render(e,r),t.setRenderTarget(null),t.shadowMap.autoUpdate=a,s.refl.value=this.rt.texture}};var ue=js(1907),ff=Math.PI*2,Mm=(i,t,e)=>new N(i,t,e),bm=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new jn(n);return s.colorSpace=Ke,s.anisotropy=8,s},Qs=(i,t,e,n=0,s=0,r=0)=>new Ve(i,t,e).translate(n,s,r),ia=class{constructor(){this.l={}}lagg(t,e,n,s="#ffffff"){var l;e=e.index?e.toNonIndexed():e.clone();let r=e.attributes.position.count,a=s.isColor?s:new yt(s),o=new Float32Array(r*3);for(let c=0;c<r;c++)o.set([a.r,a.g,a.b],c*3);e.setAttribute("color",new we(o,3));for(let c in e.attributes)["position","normal","uv","color"].includes(c)||e.deleteAttribute(c);return e.attributes.uv||e.setAttribute("uv",new we(new Float32Array(r*2),2)),n&&e.applyMatrix4(n),((l=this.l)[t]||(l[t]=[])).push(e),this}klar(t,e,n=!0){for(let s in this.l){let r=new ne(fn(this.l[s]),e[s]);r.castShadow=n&&s!=="ljus",r.receiveShadow=!0,t.add(r)}}};async function Tm(i,t,e){let n=new Ze({roughness:.95,envMapIntensity:.3});n.onBeforeCompile=r=>{r.uniforms.brusT={value:t},r.vertexShader=`varying vec3 vW;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`uniform sampler2D brusT;varying vec3 vW;
`+r.fragmentShader.replace("#include <color_fragment>","vec4 b1=texture2D(brusT,vW.xz*.017),b2=texture2D(brusT,vW.xz*.16);vec4 b3=texture2D(brusT,vW.xz*.9);float f=smoothstep(.34,.66,b1.b*.6+b2.b*.5);diffuseColor.rgb=mix(vec3(.055,.115,.028),vec3(.16,.24,.055),f)*(.75+.6*b3.b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.17,.10),smoothstep(1.1,.35,vW.y+b2.b*.5));float bl=step(.965,b3.a)*smoothstep(.45,.65,b1.b);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.9,.9,.8),vec3(.95,.75,.1),step(.985,b3.a)),bl*.8);").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4((b2.r-.5)*.9,0.,(b2.g-.5)*.9,0.)).xyz);")};let s=async(r,a,o,l,c,h,u,d)=>{let f=Math.round((a-r)/c)+1,m=Math.round((l-o)/c)+1,_=new Float32Array(f*m*3),p=new Float32Array(f*m),x=[];for(let v=0;v<m;v++){for(let w=0;w<f;w++){let y=r+w*c,g=o+v*c,S=v*f+w;p[S]=un(y,g);let R=_n(y,g);h&&y>h[0]&&y<h[1]&&g>h[2]&&g<h[3]&&(R-=9),_.set([y,R,g],S*3)}v%20===0&&await e(u+(d-u)*v/m)}for(let v=0;v<m-1;v++)for(let w=0;w<f-1;w++){let y=v*f+w;Math.max(p[y],p[y+1],p[y+f],p[y+f+1])<-6||x.push(y,y+f,y+1,y+1,y+f,y+f+1)}let M=new Qt;M.setAttribute("position",new we(_,3)),M.setIndex(new we(new Uint32Array(x),1)),M.computeVertexNormals();let b=new ne(M,n);b.frustumCulled=!1,b.receiveShadow=!0,i.add(b)};await s(-520,1400,-1150,480,9,null,0,.7),await s(-2300,3e3,-4200,1500,50,[-480,1360,-1110,440],.7,1)}function wm(i){let t=[],e=(s,r)=>{for(let a of i)if(Math.abs(a[0]-s)<a[2]*.6+5&&Math.abs(a[1]-r)<a[2]*.6+5)return!1;return!0},n=(s,r)=>s>-640&&s<420&&r>-190&&r<260;for(let s=0,r=0;r<5200&&s<6e4;s++){let a=-560+ue()*2e3,o=-1250+ue()*1650,l=un(a,o);if(l<5||l>230)continue;let c=n(a,o);if(ue()>(c?.1:Ce(260,20,l)*.9+.1)||!c&&jr(a*.006,o*.006)<.36&&l>14||Math.hypot(a-240,o+60)<60||Math.hypot(a-ve.x,o-ve.z)<40||!e(a,o))continue;let h=l<16;t.push({typ:h?ue()<.62?"bjork":"tall":ue()<.5?"gran":ue()<.55?"tall":"bjork",x:a,z:o,y:_n(a,o),sk:(h?.62:.85)+ue()*.5}),r++}for(let s=0,r=0;s<4200&&r<5e4;r++){let a=-1450+ue()*3400,o=-3280+ue()*2200,l=un(a,o);l<4||l>250||ue()>Ce(260,0,l)||(t.push({typ:ue()<.6?"gran":ue()<.6?"tall":"bjork",x:a,z:o,y:_n(a,o),sk:.95+ue()*.7}),s++)}return t}function Am(i){let t=bm(512,512,a=>{a.clearRect(0,0,512,512);for(let o=0;o<210;o++){let l=14+ue()*484,c=210+ue()*250,h=(ue()-.5)*70,u=`hsl(${74+ue()*26} ${36+ue()*20}% ${26+ue()*22}%)`;if(a.strokeStyle=u,a.lineWidth=1.6+ue()*2,a.beginPath(),a.moveTo(l,512),a.quadraticCurveTo(l+h*.2,512-c*.6,l+h,512-c),a.stroke(),ue()<.6){a.fillStyle=`hsl(${28+ue()*10} ${26+ue()*12}% ${32+ue()*22}%)`,a.save(),a.translate(l+h,512-c),a.rotate(h*.012+.2);for(let d=0;d<9;d++)a.beginPath(),a.ellipse((ue()-.5)*7,d*6-24,3.4,9,(ue()-.5)*.8,0,ff),a.fill();a.restore()}ue()<.5&&(a.beginPath(),a.moveTo(l+h*.4,512-c*.5),a.quadraticCurveTo(l+h+30*(ue()-.5)*2,512-c*.72,l+h+(ue()-.5)*90,512-c*.55),a.stroke())}}),e=[];for(let a=0;a<9e4&&e.length<5200;a++){let o=-260+ue()*1380,l=-960+ue()*960,c=un(o,l);c<-11||c>1.5||jr(o*.017+30,l*.017)<.455||Math.hypot(o-235,l+70)<95||Math.hypot(o+128,l+318)<72||e.push([o,l,.75+ue()*.55,ue()*ff])}let n=new Qi;n.setAttribute("position",new wt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("ip",new Un(new Float32Array(e.flat()),4)),n.instanceCount=e.length;let s={value:0},r=new ne(n,new Re({side:ke,uniforms:{t:{value:t},dag:rn,tid:s},vertexShader:"attribute vec4 ip;uniform float tid;varying vec2 u;varying vec3 d;varying float l;void main(){float v=sin(tid*1.1+ip.x*.3+ip.y*.2)*.05*position.y*position.y;vec3 w=vec3(ip.x,-.05,ip.y)+vec3(cos(ip.w),0.,sin(ip.w))*position.x*1.35*ip.z+vec3(v,position.y*2.5*ip.z,v*.5);u=vec2(position.x*.5+.5,position.y);l=fract(ip.w*7.);d=w-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`uniform sampler2D t;uniform float dag;varying vec2 u;varying vec3 d;varying float l;${_i}void main(){vec4 c=texture2D(t,u);if(c.a<.4)discard;vec3 S=solr(dag);float m=pow(max(dot(normalize(d),S),0.),3.);vec3 a=c.rgb*(.7+.5*l)*(.35+.65*u.y);vec3 L=a*(mix(vec3(.62,.76,.86),vec3(.22,.35,.50),dag)+mix(vec3(1.6,.95,.55),vec3(.6,.42,.34),dag)*(.3+1.2*m));gl_FragColor=vec4(disa(L,d,dag),1.);}`}));return r.frustumCulled=!1,i.add(r),{tid:s}}function NM(i){let t=new Ze({vertexColors:!0,roughness:.88,envMapIntensity:.3});return t.onBeforeCompile=e=>{e.uniforms.dag2=rn,e.vertexShader=`attribute vec4 fa;varying vec4 vF;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vF=fa;`),e.fragmentShader=`varying vec4 vF;uniform float dag2;float hF(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.54);}
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`{vec2 c=floor(vF.xy),f=fract(vF.xy);float k=step(0.,vF.y)*step(vF.y,vF.w)*step(.5,vF.w);vec2 a=abs(f-vec2(.5,.52));float ram=step(a.x,.27)*step(a.y,.27)*k,ruta=step(a.x,.235)*step(a.y,.235)*k*step(.012,abs(f.x-.5));float h=hF(c+vF.z*17.),pa=step(h,${i});diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.80,.77),ram);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.045,.07),ruta);float gard=.55+.45*smoothstep(.05,.2,abs(f.x-.5));vec3 varm=mix(vec3(1.,.58,.24),vec3(1.,.74,.42),hF(c*3.1+vF.z));totalEmissiveRadiance+=varm*ruta*pa*gard*mix(.55,1.7,dag2)*(.55+.7*hF(c+9.));if(h>.93)totalEmissiveRadiance+=vec3(1.,.30,.08)*ram*0.;}`)},t}var uf=(i,t,e,n,s,r,a,o,l,c)=>{let h=Math.hypot(e[0]-t[0],e[1]-t[1]),u=Math.max(1,Math.round(h/c)),d=new yt(a),f=(s-n-.4)/2.9,m=[[t,n,0,-.14],[e,n,u,-.14],[e,s,u,f],[t,s,0,f]];for(let _ of[0,1,2,0,2,3]){let[p,x,M,b]=m[_];i.p.push(p[0],x,p[1]),i.n.push(r[0],0,r[1]),i.c.push(d.r,d.g,d.b),i.f.push(M,b,o,l)}},Sm=i=>{let t=new Qt;return t.setAttribute("position",new wt(i.p,3)),t.setAttribute("normal",new wt(i.n,3)),t.setAttribute("color",new wt(i.c,3)),t.setAttribute("fa",new wt(i.f,4)),t};function Em(i,t,e){let n={p:[],n:[],c:[],f:[]},s={p:[],n:[],c:[],f:[]},r=new ia,a=new jt,o=0,l=(y,g,S,R)=>{let E=g.clone().sub(y).cross(S.clone().sub(y)).normalize();E.y<-.01&&([g,S]=[S,g],E.negate());for(let I of[y,g,S])s.p.push(I.x,I.y,I.z),s.n.push(E.x,E.y,E.z),s.c.push(R.r,R.g,R.b),s.f.push(0,0,0,0)};for(let[y,g,S,R,E,I,D,P,O,z,H]of t.hus){o++;let B=S,Y=R,X=E;Y>B&&([B,Y]=[Y,B],X+=Math.PI/2);let tt=_n(y,g)-.3,ht=Math.max(1,I)*2.9+(D==="hall"?2:.5),Mt=Math.cos(X),Gt=Math.sin(X),$=(nt,at)=>[y+nt*Mt-at*Gt,g+nt*Gt+at*Mt],xt=[$(-B/2,-Y/2),$(B/2,-Y/2),$(B/2,Y/2),$(-B/2,Y/2)],Ct=D==="bod"&&!H,Ot=Ct?0:I,_t=[[Gt,-Mt],[Mt,Gt],[-Gt,Mt],[-Mt,-Gt]];for(let nt=0;nt<4;nt++)uf(n,xt[nt],xt[(nt+1)%4],tt-2,tt+(Ct?2.6:ht),_t[nt],P||"#c9b48a",o,Ot?Ot+.02:0,D==="hall"?4.5:2.7);let Rt=tt+(Ct?2.6:ht),be=new yt(z||"#555555"),It=(nt,at,Et)=>{let lt=$(nt,at);return Mm(lt[0],Et,lt[1])},ee=.5,Xt=B/2+ee,J=Y/2+ee;if(O==="platt"||O==="pulpet"){let nt=O==="pulpet"?Y*.12:0;l(It(-Xt,-J,Rt+.1),It(Xt,-J,Rt+.1),It(Xt,J,Rt+.1+nt),be),l(It(-Xt,-J,Rt+.1),It(Xt,J,Rt+.1+nt),It(-Xt,J,Rt+.1+nt),be)}else{let nt=Y*.36,at=O==="valm"?Math.min(Xt*.8,J):0,Et=It(-Xt+at,0,Rt+nt),lt=It(Xt-at,0,Rt+nt);for(let Vt of[-1,1]){l(It(-Xt,Vt*J,Rt-.15),It(Xt,Vt*J,Rt-.15),lt,be),l(It(-Xt,Vt*J,Rt-.15),lt,Et,be);let Ut=at?be:new yt(P||"#c9b48a");l(It(Vt*(Xt-(at?0:ee)),-J,Rt-.15),It(Vt*(Xt-(at?0:ee)),J,Rt-.15),Vt<0?Et:lt,Ut)}D==="villa"&&ue()<.55&&r.lagg("slat",Qs(.7,1.5,.7),new jt().setPosition(...It(B*.2,Y*.1,Rt+nt).toArray()),"#8a4a36")}H==="Fr\xF6sunda Strandbar"&&e.push([y+4,tt+3,g-3,3.2,"#ffb050"],[y-4,tt+3,g+3,3.2,"#ffb050"])}let c=NM(".26"),h=new ne(Sm(n),c);h.frustumCulled=!1,i.add(h);let u=new ne(Sm(s),new Ze({vertexColors:!0,roughness:.9,envMapIntensity:.3,side:ke}));u.frustumCulled=!1,i.add(u);let d=y=>new yt("#8d8172").multiplyScalar(.75+.4*(y*7919%13)/13);for(let y of t.bryggor.slice(0,9))for(let g=0;g<y.length-1;g++){let[S,R]=y[g],[E,I]=y[g+1],D=Math.hypot(E-S,I-R),P=Math.atan2(E-S,I-R);if(D<3||S>480&&R>100)continue;let O=new jt().makeRotationY(P).setPosition((S+E)/2,0,(R+I)/2),z=Math.floor(D/.32);for(let H=0;H<z;H++)r.lagg("slat",Qs(2.2,.05,.27,0,.55,-D/2+(H+.5)*D/z),O,d(H));for(let H of[-1,1])r.lagg("slat",Qs(.12,.2,D,H*.95,.5,0),O,"#5d5449");for(let H=-D/2;H<=D/2;H+=5)for(let B of[-1,1])r.lagg("slat",new Ee(.09,.1,2,8).translate(B*1.08,.35,H),O,"#4e463c"),r.lagg("slat",new Ee(.095,.095,.03,8).translate(B*1.08,1.36,H),O,"#8f8878");for(let H=-D/2+3;H<D/2;H+=11)if(S>150&&S<300||S<-80&&R<-300){r.lagg("slat",new Ee(.035,.05,2.6,8).translate(-1.05,1.8,H),O,"#2c3136"),r.lagg("ljus",new Xe(.11,10,8).translate(-1.05,3.12,H),O,new yt("#ffc070").multiplyScalar(4));let B=Mm(-1.05,3.12,H).applyMatrix4(O);e.push([B.x,B.y,B.z,2.6,"#ffb45c"])}}for(let y=-20;y<=130;y+=12)e.push([y,_n(y,-30)+6,-22-(125-y)*.1,3.4,"#ffd9a0"]);for(let y=-140;y<=330;y+=26){let g=-30;for(;g>-200&&un(y,g)>9;)g-=3;e.push([y,_n(y,g)+4,g,2.8,"#ffb45c"])}r.klar(i,{slat:new Ze({vertexColors:!0,roughness:.85,envMapIntensity:.3}),ljus:new Vn({vertexColors:!0})});let f={p:[],n:[],c:[],f:[]},m=[],_=1.5;for(let y of[[-_,-1],[_,1]])uf(f,[-12,y[0]],[12,y[0]],.9,2,[0,y[1]],"#1d4f9e",3,0,2),uf(f,[-12,y[0]],[12,y[0]],2,3.9,[0,y[1]],"#c9d2dc",5,0,2);let p=bm(1024,64,y=>{y.fillStyle="#10151c",y.fillRect(0,0,1024,64);for(let g=0;g<15;g++){let S=y.createLinearGradient(0,0,0,64);S.addColorStop(0,"#fff0cc"),S.addColorStop(1,"#ffd48c"),y.fillStyle=S,y.fillRect(12+g*68,8,54,48),ue()<.7&&(y.fillStyle="rgba(60,40,30,.75)",y.beginPath(),y.arc(30+g*68+ue()*16,38,8,0,ff),y.fill(),y.fillRect(18+g*68+ue()*10,45,26,12))}}),x=new ia;x.lagg("slat",Qs(24,1.1,3,0,1.45,0),null,"#1d4f9e").lagg("slat",Qs(24,1.7,2.96,0,2.85,0),null,"#c3ccd6").lagg("slat",Qs(23.6,.35,2.5,0,3.85,0),null,"#59636e").lagg("slat",Qs(20,.6,2.2,0,.6,0),null,"#15181c").lagg("fr",new Wn(22.4,.95).translate(0,2.75,1.5),null).lagg("fr",new Wn(22.4,.95).rotateY(Math.PI).translate(0,2.75,-1.5),null);let M={slat:new Ze({vertexColors:!0,roughness:.4}),fr:new Vn({map:p,color:new yt(2.1,2.1,2.1)})};for(let y=0;y<6;y++){let g=new Ue;x.klar(g,M),i.add(g),m.push(g)}let b=t.spar,v=[0];for(let y=1;y<b.length;y++)v.push(v[y-1]+Math.hypot(b[y][0]-b[y-1][0],b[y][1]-b[y-1][1]));let w=y=>{y=Ie(y,0,v[v.length-1]-.01);let g=0;for(;v[g+1]<y;)g++;let S=(y-v[g])/(v[g+1]-v[g]);return[b[g][0]+(b[g+1][0]-b[g][0])*S,b[g][1]+(b[g+1][1]-b[g][1])*S]};{let y=[],g=[],S=0;for(let E=0;E<v[v.length-1];E+=12){let I=w(E),D=w(E+2),P=Math.hypot(D[0]-I[0],D[1]-I[1])||1,O=-(D[1]-I[1])/P,z=(D[0]-I[0])/P,H=Math.max(2.2,_n(...I)+.5);for(let[B,Y]of[[-6,-2.4],[-2.6,0],[2.6,0],[6,-2.4]])y.push(I[0]+O*B,H+Y,I[1]+z*B);if(S)for(let B=0;B<3;B++){let Y=S*4+B;g.push(Y-4,Y,Y-3,Y-3,Y,Y+1)}S++}let R=new Qt;R.setAttribute("position",new wt(y,3)),R.setIndex(g),R.computeVertexNormals(),i.add(new ne(R,new Ze({color:"#4b4c52",roughness:1,side:ke})))}return{tag(y){m.forEach((g,S)=>{let R=y-S*25,E=w(R-8),I=w(R+8);g.visible=R>10&&R<v[v.length-1]-10,g.position.set((E[0]+I[0])/2,Math.max(2.2,_n((E[0]+I[0])/2,(E[1]+I[1])/2)+.5),(E[1]+I[1])/2),g.rotation.y=-Math.atan2(I[1]-E[1],I[0]-E[0])})},taglangd:v[v.length-1]}}function Cm(i,t){let e=[],n=[],s=[];for(let[o,l,c,h,u]of t){e.push(o,l,c);let d=new yt(u);n.push(d.r,d.g,d.b),s.push(h)}let r=new Qt;r.setAttribute("position",new wt(e,3)),r.setAttribute("color",new wt(n,3)),r.setAttribute("st",new wt(s,1));let a=new gs(r,new Re({transparent:!0,depthWrite:!1,blending:Ss,uniforms:{h:{value:800},dag:rn},vertexShader:"attribute vec3 color;attribute float st;uniform float h;varying vec3 c;varying float a;void main(){c=color;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float p=st*h/-m.z;a=min(1.,p/5.);gl_PointSize=max(p,5.);}",fragmentShader:"uniform float dag;varying vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.,k=max(0.,1.-r);gl_FragColor=vec4(c*(k*k*k*1.1+smoothstep(.22,.05,r)*5.)*a*mix(.40,1.,dag),1.);}"}));return a.frustumCulled=!1,i.add(a),a.material.uniforms.h}var Pe=js(24),ii=Math.PI*2,Kt=(i,t,e)=>new N(i,t,e),er=(i,t=0)=>new yt(i).offsetHSL(0,0,t),q={},UM=i=>{i.vertexShader=`attribute float ru;varying float vRu;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRu=ru;`),i.fragmentShader=`varying float vRu;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vRu;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{float kant=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.5);reflectedLight.indirectDiffuse+=diffuseColor.rgb*kant*vec3(.30,.34,.42);}`)},sa=new Ze({vertexColors:!0,envMapIntensity:.8}),Dm=new Ze({vertexColors:!0,envMapIntensity:.8,side:ke});sa.onBeforeCompile=Dm.onBeforeCompile=UM;var mf=(i,t,e)=>new Vn({color:new yt(i,t,e)});function an(i,t,e=.7,n){i=i.clone(),n&&i.applyMatrix4(n);let s=i.attributes.position,r=s.count,a=new Float32Array(r*3),o=new Float32Array(r).fill(e),l=typeof t=="function"?null:t.isColor?t:new yt(t);for(let c=0;c<r;c++){let h=l||t(s.getX(c),s.getY(c),s.getZ(c));a[c*3]=h.r,a[c*3+1]=h.g,a[c*3+2]=h.b}i.setAttribute("color",new we(a,3)),i.setAttribute("ru",new we(o,1));for(let c of Object.keys(i.attributes))["position","normal","color","ru"].includes(c)||i.deleteAttribute(c);if(!i.index){let c=new Uint32Array(r);for(let h=0;h<r;h++)c[h]=h;i.setIndex(new we(c,1))}return i}var Je=class{constructor(){this.g=[]}till(t,e,n,s){return this.g.push(t.attributes.ru?s?t.clone().applyMatrix4(s):t:an(t,e,n,s)),this}klar(t,e,n=!0){let s=new ne(fn(this.g),e?Dm:sa);return s.castShadow=n,t.add(s),s}},th=(i,t,e)=>new jt().makeTranslation(i,t,e),me=(i,t,e,n=0,s=0,r=0,a=14)=>new Xe(1,a,Math.max(4,Math.round(a*.7))).scale(i,t,e).translate(n,s,r);function Kc(i,t=20,e=!0,n){let s=new Ui(i.map(h=>Kt(h[1],h[0],h[2]))),r=new Ui(i.map(h=>Kt(h[3]||0,h[0],0))),a=(i.length-1)*4,o=[],l=[];for(let h=0;h<=a;h++){let u=s.getPoint(h/a),d=r.getPoint(h/a);for(let f=0;f<=t;f++){let m=f/t*ii,_=Math.cos(m),p=Math.sin(m),x=.86,M=n?n(m,h/a):1;if(o.push(Math.sign(_)*Math.pow(Math.abs(_),x)*u.x*M,u.y,Math.sign(p)*Math.pow(Math.abs(p),x)*u.z*M+d.x),h<a&&f<t){let b=h*(t+1)+f;l.push(b,b+t+1,b+1,b+1,b+t+1,b+t+2)}}}if(e)for(let[h,u]of[[0,1],[a,0]]){let d=h*(t+1);for(let f=1;f<t-1;f++)u?l.push(d,d+f,d+f+1):l.push(d,d+f+1,d+f)}let c=new Qt;return c.setAttribute("position",new wt(o,3)),c.setIndex(l),c.computeVertexNormals(),c}function Mo(i,t,e,n){let s=new Ee(1,1,i,12,6).translate(0,-i/2,0),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=-r.getY(a)/i,l=o<.5?zt(t,e,Ce(0,.5,o)):zt(e,n,Ce(.5,1,o));r.setX(a,r.getX(a)*l),r.setZ(a,r.getZ(a)*l)}return s.computeVertexNormals(),s}var as=(i,t,e,n=6)=>new zr(new Ui(i),t,e,n),ei=(i,t,e,n,s=0,r=.25,a=.006,o=5)=>Array.from({length:i},(l,c)=>an(new Xe(1,o,4).scale(e,a,t*.5).translate(0,0,t*.55).rotateX(-r).rotateY(c/i*ii).translate(0,s,0),n,.7));function nr(i,t=1,e=0){let n=[],s=e?9:5;if(i===0&&n.push(...ei(e?15:11,.1,e?.016:.02,"#fbfaf2",0,.25,.006,s),an(me(.034,.018,.034,0,.008,0,8),"#f5b915")),i===1&&n.push(...ei(9,.1,.022,"#3454d8",0,.55,.006,s),...ei(6,.055,.012,"#5a34c0",.015,.9,.006,s),an(me(.018,.02,.018,0,.02,0,6),"#2b1f7a")),i===2&&n.push(...ei(4,.11,.062,"#e52a1c",0,.5,.006,s+2),...ei(4,.09,.05,"#f0402a",.012,.7,.006,s+2),an(me(.024,.026,.024,0,.02,0,8),"#1c1418")),i===3&&n.push(...ei(5,.085,.042,"#ffd61a",0,.6,.006,s+1),an(me(.026,.022,.026,0,.016,0,8),"#e0a800")),i===4&&n.push(...ei(5,.1,.045,"#8a5fd6",0,.2,.006,s+1),...ei(5,.07,.035,"#b48aef",.01,.45,.006,s+1),an(me(.02,.016,.02,0,.014,0,8),"#f4e9b0")),i===5){let a=e?40:18;for(let o=0;o<a;o++){let l=o*2.4,c=1-o/a*1.6,h=Math.sqrt(Math.max(0,1-c*c));n.push(an(new Xe(1,4,3).scale(e?.012:.017,.03,e?.012:.017).rotateZ(-h*.9).rotateY(-l).translate(Math.cos(l)*h*.05,.05+c*.045,Math.sin(l)*h*.05),o%3?"#d8468a":"#ee86b4"))}}if(i===6)for(let a=0;a<13;a++){let o=a*2.4,l=Math.sqrt(a/13)*.1,c=e?5:1;for(let h=0;h<c;h++)n.push(an(me(e?.014:.026,.01,e?.014:.026,Math.cos(o)*l+Math.cos(h*1.26)*.016*(c>1),.035-l*.15,Math.sin(o)*l+Math.sin(h*1.26)*.016*(c>1),5),"#fffef6"))}let r=fn(n);return r.scale(t,t,t),r}var rh=(i,t,e)=>new Xe(1,5,3).scale(i,t,e);function Nm(i=.118,t=1){let e=[];for(let n=0;n<46;n++){let s=n/46*ii+Pe()*.1,r=i+(Pe()-.5)*.018*t;e.push(an(rh(.012*t,.006*t,.032*t).rotateX((Pe()-.5)*1.6).rotateY(-s+(Pe()-.5)*1.3).translate(Math.cos(s)*r,(Pe()-.5)*.026*t,Math.sin(s)*r),er("#3f7a2a",(Pe()-.5)*.12),.8))}for(let n=0;n<12;n++){let s=n/12*ii,r=nr([0,1,3,4,2,0,5][n%7],.37*t);r.rotateX(Math.PI/2*.8).rotateY(-s+Math.PI/2).translate(Math.cos(s)*(i+.012*t),.006*t,Math.sin(s)*(i+.012*t)),e.push(r)}return fn(e)}var ni={rx:.094,ry:.12,rz:.104,y:.083},tr=(i,t)=>{let e=(t-ni.y)/ni.ry,n=Math.max(0,-e),s=1-.27*n*n,r=i/(ni.rx*s);return Math.sqrt(Math.max(0,1-e*e-r*r))*ni.rz*(1-.16*n*n)+.01*n};function FM(){if(q.skalle)return q.skalle;let i=new Xe(1,40,30),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=Math.max(0,-s),o=1-.27*a*a;t.setXYZ(e,n*ni.rx*o,s*ni.ry+ni.y,r*ni.rz*(1-.16*a*a)+(r>0?.01*a:-.012*a))}return i.computeVertexNormals(),q.skalle=i}function OM(){if(q.har)return q.har;let i=new Xe(1,44,26),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=Math.atan2(n,r),o=Ce(1.55,.95,Math.abs(a)),l=zt(-.62,.4+.1*Math.sin(a*5+1),o),c=s<l?Ce(l,l-.14,s):0,h=zt(1.115,.86,c)+.022*Math.sin(a*17+s*3)*(1-c);t.setXYZ(e,n*ni.rx*h,s*ni.ry*zt(1.08,.92,c)+ni.y+.003,r*ni.rz*h-.004)}return i.computeVertexNormals(),q.har=i}var BM=(i,t,e)=>as(Array.from({length:9},(n,s)=>{let r=s/4-1,a=r*i,o=e+t*r*r;return Kt(a,o,tr(a,o)+7e-4)}),18,.0021);function Rm(){if(q.skratt)return q.skratt;let i=18,t=16,e=[],n=[],s=[],r=new yt("#fffdf4"),a=new yt("#4a1015"),o=new yt("#e0707a"),l=new yt,c=.0415;for(let u=0;u<=t;u++)for(let d=0;d<=i;d++){let f=d/i*2-1,m=u/t,_=f*.0265,p=.004*f*f,x=-.0235*Math.sqrt(Math.max(0,1-f*f))+.004*f*f,M=c+zt(p,x,m);e.push(_,M-c,tr(_,M)+.0012);let b=p-zt(p,x,m);if(l.copy(b<.0062?r:a),b>=.0062&&M-c<-.0135&&Math.abs(f)<.72&&l.copy(o),n.push(l.r,l.g,l.b),d<i&&u<t){let v=u*(i+1)+d;s.push(v,v+i+1,v+1,v+1,v+i+1,v+i+2)}}let h=new Qt;return h.setAttribute("position",new wt(e,3)),h.setAttribute("color",new wt(n,3)),h.setIndex(s),h.computeVertexNormals(),h.setAttribute("ru",new we(new Float32Array(e.length/3).fill(.35),1)),q.skratt=h}var ih=class{constructor(t){var m,_,p,x,M,b;let e=this.g=new Ue,n=this.bal=new Ue,s=this.huvud=new Ue,r=new yt(t.hud),a=new yt(t.har),o=r.clone().multiplyScalar(.78),l=new yt(t.kind||"#e8705e"),c=r.clone().lerp(new yt("#8e2f2c"),.62),h=new Je,u=new Je;if(e.add(n),n.add(s),s.position.set(0,.6,0),s.scale.setScalar(1.15),this.o=t,h.till(q.bal||(q.bal=Kc([[-.1,.135,.105,0],[0,.15,.112,0],[.14,.128,.096,0],[.3,.152,.106,.004],[.42,.16,.096,0],[.485,.112,.078,-.004],[.52,.056,.056,-.004]])),t.troja,.88).till(q.hals||(q.hals=new Ee(.045,.054,.13,14).translate(0,.545,-.004)),r,.55),t.vast){let v=(w,y)=>1+.055*Math.pow(Math.abs(Math.sin(w*3.5+1.1)),.55)-.06*Math.exp(-(((w-Math.PI/2)/.1)**2));h.till(q.vast||(q.vast=Kc([[.02,.15,.12,.004],[.06,.162,.136,.008],[.2,.17,.146,.012],[.34,.162,.138,.012],[.43,.128,.112,.006],[.475,.092,.09,0]],44,!1,v)),t.vast,.5);for(let w of[.105,.215,.325])h.till(q[m="band"+w]||(q[m]=new xs(1,.01,5,40).rotateX(Math.PI/2).scale(.1835,1,.159).translate(0,w,.0115)),"#1d232b",.6);for(let w of[.105,.215,.325])h.till(q[_="spanne"+w]||(q[_]=new Ve(.034,.024,.01).translate(0,w,.173)),"#f4f2ea",.35);h.till(q.kedja||(q.kedja=new Ve(.007,.37,.008).translate(0,.235,.159)),"#f4f2ea",.4);for(let w of[-1,1])h.till(q[p="axelrem"+w]||(q[p]=as([Kt(w*.08,.36,.125),Kt(w*.092,.455,.07),Kt(w*.09,.5,0),Kt(w*.082,.455,-.085),Kt(w*.076,.36,-.118)],16,.024,8)),t.vast,.5);h.till(q.krage||(q.krage=as(Array.from({length:9},(w,y)=>{let g=Math.PI+(y/8-.5)*-3-Math.PI/2;return Kt(Math.cos(g)*.082,.512+.022*Math.sin(y/8*Math.PI),Math.sin(g)*.08-.004)}),18,.025,8)),t.vast,.5)}t.kjol&&h.till(q.kjol||(q.kjol=Kc([[.03,.146,.114,0],[-.02,.158,.128,0],[-.14,.196,.172,0],[-.36,.28,.255,0],[-.52,.32,.296,0]],30,!1,(v,w)=>1+.05*w*Math.sin(v*9))),t.kjol,.9),h.klar(n,!!t.kjol),u.till(FM(),(v,w,y)=>{let g=y>0?Math.exp(-(((Math.abs(v)-.053)**2+(w-.052)**2)/42e-5))*.5:0,S=y>0?Math.exp(-(((Math.abs(v)-.036)**2+(w-.088)**2)/3e-4))*.13:0;return r.clone().lerp(l,g).lerp(o,S)},.52),u.till(q.nasa||(q.nasa=fn([me(.0118,.0105,.0125,0,.0635,tr(0,.0635)+.0035,14),me(.0072,.02,.008,0,.076,tr(0,.076)-.0015,10)])),r.clone().lerp(l,.22),.5);for(let v of[-1,1])u.till(q[x="ora"+v]||(q[x]=me(.012,.024,.016,v*.096,.076,-.004,12)),r.clone().lerp(l,.18),.55);if(t.frakner)for(let v=0;v<16;v++){let w=v%2?1:-1,y=w*(.026+v*37%17/17*.036),g=.055+v*53%13/13*.017;u.till(me(.0017,.0015,9e-4,y,g,tr(y,g)+2e-4,5),o,.6)}if(u.till(OM(),a,.62),t.frisyr==="flator")for(let v of[-1,1]){let w="fl"+v;if(!q[w]){let y=new Ui([Kt(v*.082,.045,-.04),Kt(v*.114,.004,-.026),Kt(v*.124,-.066,.004),Kt(v*.12,-.15,.034)]),g=[];for(let S=0;S<15;S++){let R=y.getPoint(S/14.5),E=1-S*.022;g.push(me(.0185*E,.015*E,.0175*E,R.x+(S%2?.0062:-.0062),R.y,R.z+(S%2?.003:-.003),9))}q[w]=fn(g)}u.till(q[w],a,.6).till(q[M="sn"+v]||(q[M]=new xs(.013,.0062,6,12).rotateX(Math.PI/2).translate(v*.1195,-.15,.034)),"#e52a3c",.6).till(q[b="to"+v]||(q[b]=me(.0125,.022,.0125,v*.118,-.172,.042,8)),a,.7)}t.frisyr==="tofs"&&u.till(q.tofs||(q.tofs=fn([me(.038,.036,.036,0,.212,-.045),me(.03,.028,.028,.012,.238,-.05)])),a,.65),t.frisyr==="langt"&&u.till(q.langt||(q.langt=Kc([[.1,.098,.07,-.045],[0,.104,.06,-.06],[-.1,.098,.045,-.066],[-.19,.06,.024,-.062]],20)),a,.6);let d=(v,w)=>new jt().makeRotationX(-.1).setPosition(0,v,w);t.huvud==="krans"&&u.till(q.krans||(q.krans=Nm()),0,0,d(.156,-.006)),t.huvud==="halm"&&u.till(q.halm||(q.halm=new Ja([[0,.115],[.05,.114],[.082,.105],[.094,.08],[.098,.02],[.105,.006],[.15,0],[.205,-.006],[.214,.002],[.205,.008],[.15,.012],[.1,.016]].map(v=>new et(...v)),32)),"#e6c67e",.95,d(.154,-.008)).till(q.hband||(q.hband=new Ee(.1005,.1035,.03,28,1,!0).translate(0,.022,0)),"#c8283a",.7,d(.154,-.008)),t.huvud==="keps"&&u.till(q.keps||(q.keps=new Xe(1,26,12,0,ii,0,Math.PI/2).scale(.108,.098,.118)),t.keps,.8,th(0,.128,-.006)).till(q.skarm||(q.skarm=new Ee(.092,.092,.008,24,1,!1,-Math.PI/2,Math.PI).scale(1,1,1.05).rotateX(.16)),t.keps,.8,th(0,.133,.06)).till(q.knapp||(q.knapp=me(.01,.006,.01,0,.226,-.006,8)),t.keps,.8);let f=(v,w)=>v;this.ogon=[],this.bryn=[];for(let v of[-1,1]){let w=v*.0365,y=.0865,g=tr(.0365,y)-.0022,S=new Ue;S.position.set(w,y,g),S.rotation.y=v*.3,s.add(S);let R=q.vita||(q.vita=me(.0192,.0205,.0098,0,0,0,18)),E=an(q.iris||(q.iris=me(.0122,.0132,.0046,0,0,.007,16)),t.ogon||"#3b6fa8",.15),I=an(q.pup||(q.pup=me(.0074,.0084,.004,0,0,.0092,12)),"#0b0c10",.1),D=q.glans||(q.glans=fn([me(.003,.0033,.002,.0044,.0052,.0122,7),me(.0015,.0016,.0015,-.004,-.0046,.0124,6)]));if(t.enkel){new Je().till(R,"#ffffff",.25).till(E.clone().translate(-v*.0036,0,0)).till(I.clone().translate(-v*.0036,0,0)).klar(S,0,!1);continue}new Je().till(R,"#ffffff",.22).klar(S,0,!1);let P=new Je().till(E).till(I).till(D,"#ffffff",.1).klar(S,0,!1);P.material=sa;let O=new Je().till(q.lock||(q.lock=new Xe(1,18,8,0,ii,0,Math.PI/2).scale(.0206,.0216,.0113)),r.clone().lerp(o,.18),.55).till(q.frans||(q.frans=as(Array.from({length:9},(H,B)=>{let Y=B/8*Math.PI;return Kt(Math.cos(Y)*.0211,0,Math.sin(Y)*.0119)}),18,.0013,5)),"#2a1a16",.6).klar(S,0,!1);this.ogon.push({s:v,p:P,l:O});let z=new Je().till(q.bryn||(q.bryn=as([Kt(-.019,-.0035,0),Kt(-.007,.0018,.0022),Kt(.007,.002,.0022),Kt(.019,-.003,0)],14,.0032,6)),a.clone().multiplyScalar(.8),.8).klar(s,0,!1);z.position.set(v*.038,.1165,tr(.038,.1165)+.0012),z.rotation.y=v*.36,this.bryn.push(z)}t.enkel?u.till(Rm(),0,0,th(0,.0415,0)):(this.mun=new Je().till(q.leende||(q.leende=BM(.0245,.0085,.0335)),c,.5).klar(s,0,!1),this.gap=new Ue,this.gap.position.y=.0415,s.add(this.gap),new Je().till(Rm()).klar(this.gap,1,!1),this.gap.visible=!1),u.klar(s,1),this.arm=[];for(let v of[-1,1]){let w=new Ue,y=new Ue;n.add(w,y),w.position.set(v*.16,.425,0),new Je().till(q.over||(q.over=Mo(.26,.043,.04,.033)),r,.55).till(q.arm||(q.arm=Mo(.155,.06,.064,.06)),t.troja,.88).till(q.axel||(q.axel=me(.06,.056,.057,0,0,0,12)),t.troja,.88).klar(w),new Je().till(q.armb||(q.armb=me(.0335,.0335,.0335,0,0,0,10)),r,.55).till(q.under||(q.under=Mo(.235,.033,.032,.021)),r,.55).till(q.hand||(q.hand=fn([me(.027,.03,.02,0,-.256,0,12),...[0,1,2,3].map(g=>me(.0078,.0165,.015,-.0205+g*.0137,-.272,.015,8)),me(.01,.021,.011,-.024,-.254,.017,8)])),r,.55).klar(y),this.arm.push({s:v,a:w,u:y,mal:Kt(v*.2,0,.2)})}this.ben=[];for(let v of[-1,1]){let w=new Ue,y=new Ue;e.add(w,y),new Je().till(q.lar||(q.lar=Mo(.4,.076,.068,.054)),t.kjol?r:t.byxa,.85).klar(w),new Je().till(q.vad||(q.vad=Mo(.4,.05,.05,.032)),r,.55).till(q.kna||(q.kna=me(.053,.053,.053,0,0,0,10)),t.kjol?r:t.byxa,.85).till(q.fot||(q.fot=fn([me(.036,.026,.072,0,-.415,.04,12),me(.034,.034,.036,0,-.395,-.006,10)])),r,.55).klar(y),this.ben.push({s:v,l:w,v:y})}this.fas=Pe()*9,this.blick=[0,0]}led(t,e,n,s,r,a){let o=zM.copy(r).sub(t.position),l=Math.min(o.length(),n+s-.002);o.normalize();let c=(n*n-s*s+l*l)/(2*l),h=Math.sqrt(Math.max(0,n*n-c*c)),u=kM.copy(a).addScaledVector(o,-a.dot(o)).normalize(),d=Um.copy(t.position).addScaledVector(o,c).addScaledVector(u,h);Lm(t,Im.copy(d).sub(t.position),u),e.position.copy(d),Lm(e,Im.copy(r).sub(d),u)}armar(){for(let t of this.arm)this.led(t.a,t.u,.26,.262,t.mal,Pm.set(t.s*.55,-.8,-.45))}stall(t){for(let e of this.ben){e.l.position.set(e.s*.078,-.02,.02);let n=t[e.s<0?0:1];this.led(e.l,e.v,.4,.4,GM.set(n[0],n[1],n[2]),Pm.set(e.s*.25,.5,1))}}ansikte(t,e=0,n=0){if(!this.mun)return;let s=(t+this.fas)%3.9<.12,r=e>.55;for(let a of this.ogon)a.l.rotation.x=s?1.25:zt(zt(-.86,-.56,e),-.34,n),a.p.position.set(-a.s*.003+this.blick[0]*.0045,this.blick[1]*.004,0);this.bryn.forEach((a,o)=>{a.position.y=.1165+e*.0055-n*.006,a.rotation.z=(o?-1:1)*(.02-n*.3)}),this.gap.visible=r,this.mun.visible=!r,this.gap.scale.set(1,.55+.45*Ce(.55,1,e),1),this.mun.scale.set(1-n*.28,1,1)}},zM=Kt(),kM=Kt(),Um=Kt(),Im=Kt(),GM=Kt(),Pm=Kt(),eh=Kt(),jc=Kt(),pf=Kt(),sh=new jt,VM=new di,Qc=new Kn;function Lm(i,t,e){jc.copy(t).normalize().negate(),eh.crossVectors(jc,e).normalize(),pf.crossVectors(eh,jc),sh.makeBasis(eh,jc,pf),i.quaternion.setFromRotationMatrix(sh)}var df=40,Gi=30,HM=i=>.76*Math.pow(Math.sin(Math.PI*Math.min(1,.235+i*.765)),.62),nh=i=>.5+.34*Math.pow(Math.max(0,i-.38)/.62,2.1)+.1*Math.pow(Math.max(0,.38-i)/.38,2),Fm=i=>-.17+.1*Math.pow(Math.max(0,.3-i)/.3,2)+.62*Math.pow(Math.max(0,i-.7)/.3,2.8),vi=(i,t)=>-2.05+4.45*i+.16*Math.pow(i,6)*t;function rs(i,t,e){let n=Math.max(.012,HM(i)-e),s=t*Math.PI/2,r=Fm(i)+e,a=nh(i);return[n*Math.pow(Math.sin(s),.72),r+(a-r)*Math.pow(1-Math.cos(s),.8)]}function gf(i,t,e){let n=new Ue,s=d=>{let f=[],m=[],_=[];for(let x of[-1,1]){let M=f.length/3;for(let b=0;b<=df;b++)for(let v=0;v<=Gi;v++){let w=b/df,y=v/Gi,g=y*6%1,[S,R]=rs(w,y,d),E=d?0:.017*(1-g)*Ce(0,.1,y);f.push(x*(S+E),R-E*.25,vi(w,y));let I=Math.min(5,Math.floor(y*6)),D=d?er("#a06a38",(zi(w*70,I*7)-.5)*.09-(g<.1?.06:0)):I>=5?new yt(i):I===4?new yt("#fbf7ea"):er("#f6f0de",-.02*I);if(!d&&g<.12&&v&&D.multiplyScalar(.62),m.push(D.r,D.g,D.b),b<df&&v<Gi){let P=M+b*(Gi+1)+v;x>0!=!!d?_.push(P,P+1,P+Gi+1,P+1,P+Gi+2,P+Gi+1):_.push(P,P+Gi+1,P+1,P+1,P+Gi+1,P+Gi+2)}}}let p=new Qt;return p.setAttribute("position",new wt(f,3)),p.setIndex(_),p.computeVertexNormals(),p.setAttribute("color",new wt(m,3)),p.setAttribute("ru",new we(new Float32Array(f.length/3).fill(d?.72:.38),1)),p};new Je().till(s(0)).till(s(.026)).klar(n,1);let r=new Je,a=d=>new Ui(Array.from({length:24},(f,m)=>{let _=m/23,[p,x]=rs(_,1,0);return Kt(d*(p-.008),x+.012,vi(_,1))}));for(let d of[-1,1]){let f=a(d),m=f.getPoint(0);r.till(new zr(f,50,.026,7),"#8a5326",.5).till(me(.029,.029,.029,m.x,m.y,m.z,10),"#8a5326",.5)}{let d=new Or;for(let f=0;f<=18;f++){let[m,_]=rs(0,f/18,-.024);f?d.lineTo(m,_):d.moveTo(m,_)}for(let f=18;f>=0;f--){let[m,_]=rs(0,f/18,-.024);d.lineTo(-m,_)}r.till(new $a(d,{depth:.035,bevelEnabled:!1}).translate(0,0,vi(0,0)-.02),i,.38);for(let f of[.13,.29,.45]){let m=(()=>{for(let _=0;_<=40;_++){let p=rs(0,_/40,0);if(p[1]>=f)return p[0]}return .3})();r.till(new Ve(m*2-.03,.007,.006).translate(0,f,vi(0,0)-.022),new yt(i).multiplyScalar(.55),.6)}}if(t){let d=document.createElement("canvas");d.width=512,d.height=128;let f=d.getContext("2d");f.fillStyle="#fff9e8",f.font='400 84px "Young Serif",Georgia,serif',f.textAlign="center",f.textBaseline="middle",f.fillText(t,256,68);let m=new jn(d);m.colorSpace=Ke,m.anisotropy=8;let _=new ne(new Wn(.86,.215).rotateY(Math.PI),new Ze({map:m,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));_.position.set(0,.37,vi(0,0)-.027),n.add(_)}r.till(as([.72,.8,.88,.95,1].map(d=>Kt(0,Fm(d)-.012,vi(d,0))).concat([Kt(0,nh(1)+.1,vi(1,1)+.03)]),24,.03,7),"#8a5326",.5).till(new Ve(.045,.07,3.1).translate(0,-.2,-.45),"#7a4a24",.6);for(let d of[.14,.25,.36,.47,.58,.69,.79])for(let f of[-1,1])r.till(as(Array.from({length:15},(m,_)=>{let p=.1+.89*_/14,[x,M]=rs(d,p,.044);return Kt(f*x,M,vi(d,p))}),22,.014,5),"#84501f",.65);let o=(d,f)=>{for(let m=0;m<=60;m++){let _=rs(d,m/60,.036);if(_[1]>=f)return _[0]}return rs(d,1,.036)[0]},l=(d,f,m)=>{let _=m/8.9,p=Math.min(o(d-_,f-.016),o(d+_,f-.016));r.till(new Ve(p*2,.032,m).translate(0,f,vi(d,.7)),"#bd8047",.6)};l(.12,.27,.34),l(.505,.29,.25),l(.8,.37,.26);for(let d=-3;d<=3;d++)r.till(new Ve(.085,.018,2.5).translate(d*.098,-.045+Math.abs(d)*.01,-.25),d%2?"#a96c38":"#9c6130",.75);r.till(new Ve(.62,.03,.05).translate(0,.015,-.62),"#84501f",.7);for(let d of[-1,1])r.till(new Ve(.06,.05,.22).translate(d*.735,.545,-.28),"#7a4a24",.6).till(new xs(.036,.009,6,14,Math.PI*1.3).rotateZ(-Math.PI*.15+Math.PI).rotateY(Math.PI/2).translate(d*.735,.612,-.28),"#c9cdd0",.3);let c=Kt(0,nh(1)+.42,vi(.93,1));r.till(new Ee(.012,.015,.62,7).translate(0,c.y-.18,c.z),"#3a2f28",.5).till(new Ur(.075,.06,10).translate(0,c.y+.155,c.z),"#26221f",.4).till(new Ee(.064,.064,.02,10).translate(0,c.y+.008,c.z),"#26221f",.4);for(let d=0;d<4;d++)r.till(new Ve(.008,.11,.008).translate(Math.cos(d*Math.PI/2+.78)*.058,c.y+.07,c.z+Math.sin(d*Math.PI/2+.78)*.058),"#26221f",.4);if(e)for(let f of[-1,1]){let m=a(f);for(let _=0;_<40;_++){let p=m.getPoint(.36+.62*_/40+Pe()*.008);if(!(Math.abs(p.z+.28)<.22)){for(let x=0;x<3;x++)r.till(rh(.015,.006,.044).rotateX((Pe()-.5)*2).rotateY(Pe()*ii).translate(p.x+f*.022+(Pe()-.5)*.03,p.y+(Pe()-.5)*.05,p.z),er("#4a8a30",(Pe()-.5)*.14),.8);_%4===1&&r.till(nr([0,2,1,3,4,0][(_>>2)%6],.52).rotateZ(-f*1).translate(p.x+f*.045,p.y+.01,p.z))}}}r.klar(n);let h=new ne(q.lyktglas||(q.lyktglas=new Ee(.05,.056,.11,10)),q.lyktm||(q.lyktm=mf(5,2.7,1)));h.position.set(0,c.y+.07,c.z),n.add(h);{let d=[],f=[];for(let p=0;p<=40;p++){let x=p/40,M=Math.max(.002,rs(x,1,0)[0]-.012),b=nh(x)-.004,v=vi(x,1);d.push(-M,b,v,M,b,v),p&&f.push(p*2-2,p*2,p*2-1,p*2-1,p*2,p*2+1)}let m=new Qt;m.setAttribute("position",new wt(d,3)),m.setIndex(f);let _=new ne(m,q.lockm||(q.lockm=new Vn({colorWrite:!1,side:ke})));_.renderOrder=1,_.layers.set(1),n.add(_)}let u=[-1,1].map(d=>{let f=new Ue,m=new Je;m.till(new Ee(.021,.021,1.95,9).rotateZ(Math.PI/2).translate(.4,0,0),"#cc9252",.5).till(new Ee(.017,.017,.16,9).rotateZ(Math.PI/2).translate(-.64,0,0),"#6b3d1a",.7).till(new Ee(.027,.027,.12,9).rotateZ(Math.PI/2),"#3a2414",.7);let _=new Xe(1,16,8).scale(.36,.012,.078).translate(1.68,0,0),p=_.attributes.position;for(let x=0;x<p.count;x++){let M=(p.getX(x)-1.32)/.72;p.setZ(x,p.getZ(x)*(.55+.6*M))}return _.computeVertexNormals(),m.till(_,(x,M,b)=>x>1.9?new yt("#fbf7ea"):new yt(i),.4),m.klar(f),f.position.set(d*.735,.6,-.28),n.add(f),{s:d,a:f}});return{o:n,aror:u,lykta:c}}var So=class{constructor(t,e,n,s){this.e=gf(n,e.bat,s),this.p=new ih(e),this.p.g.position.set(0,.335,.16),this.p.g.rotation.y=Math.PI,this.e.o.add(this.p.g),t.add(this.e.o),this.o=this.e.o,this.p.stall([[-.13,-.28,.6],[.13,-.28,.6]]),this.blad=[Kt(),Kt()],this.sv=0,this.nere=0,this.glad=.3,this.anst=0,this.rull=0,this.n0=0}rita(t,e,n,s,r={}){let a=t.fas;this.sv+=(a-this.sv)*Math.min(1,n*26),this.nere+=((t.nere?1:t.brs?.8:0)-this.nere)*Math.min(1,n*17);let o=this.sv,l=zt(-.52,.44,Ce(0,1,o)),c=this.p,h=zt(.4,-.24,Ce(.02,.9,o)),u=r.jubel||0;c.bal.rotation.set(u?-.05:h,0,0),c.g.updateMatrix(),c.bal.updateMatrix(),sh.multiplyMatrices(c.g.matrix,c.bal.matrix).invert();let d=sh.clone();this.e.aror.forEach((w,y)=>{let g=w.s,S=l+g*t.lut*(t.drar?.1:.05),R=zt(-.115,-.375,this.nere)+(u?.06:0),E=zt(1.35,0,this.nere);w.a.quaternion.setFromEuler(VM.set(0,g>0?S:Math.PI-S,0,"YXZ")),Qc.setFromAxisAngle(pf.set(0,0,1),R),w.a.quaternion.multiply(Qc),Qc.setFromAxisAngle(eh.set(1,0,0),Math.PI/2-E*g),w.a.quaternion.multiply(Qc),w.a.updateMatrix(),this.blad[y].set(1.7,0,0).applyMatrix4(w.a.matrix);let I=Um.set(-.63,0,0).applyMatrix4(w.a.matrix);u&&I.set(g*(.42+.05*Math.sin(e*8)),1.5+.06*Math.sin(e*8+g),.1),I.applyMatrix4(d),c.arm[g<0?1:0].mal.lerp(I,u?Math.min(1,n*7):1)}),c.armar();let f=r.titt||0;c.huvud.rotation.x+=((u?-.12:-h*.75-.04)-c.huvud.rotation.x)*Math.min(1,n*14),c.huvud.rotation.y+=(f-c.huvud.rotation.y)*Math.min(1,n*5),c.blick[0]+=(Ie(f*1.5,-1,1)-c.blick[0])*Math.min(1,n*9),this.glad+=((r.glad||u?1:.3)-this.glad)*Math.min(1,n*5),this.anst+=((t.drar&&!r.glad&&!u?.22+.6*(1-t.ork):0)-this.anst)*Math.min(1,n*8),c.ansikte(e,this.glad,this.anst);let m=Math.cos(t.gir),_=Math.sin(t.gir),p=s(t.x,t.z,e),x=s(t.x+_*1.7,t.z+m*1.7,e),M=s(t.x-_*1.7,t.z-m*1.7,e),b=s(t.x+m*.6,t.z-_*.6,e),v=s(t.x-m*.6,t.z+_*.6,e);this.n0+=((t.drar?-.022:.012)*Math.min(1,t.kraft+.3)-this.n0)*Math.min(1,n*5),this.rull+=(-t.lut*.055+(b-v)*.7-this.rull)*Math.min(1,n*4),this.o.position.set(t.x,p*.8+.012,t.z),this.o.rotation.set(-(x-M)/3.4+this.n0,t.gir,this.rull,"YXZ"),this.o.updateMatrixWorld(!0)}varld(t,e){return e.copy(this.blad[t]).applyMatrix4(this.o.matrixWorld)}};function bo(i){let t=new Ue,e=i?"#a7a39b":"#fbfaf6",n=i?.42:1;{let o=new Xe(1,24,16),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c),d=l.getZ(c),f=Math.max(0,-d);l.setXYZ(c,h*.2*(1-.45*f*f),u*.15*(1-.3*f)+.1+f*f*.13,d*.4)}o.computeVertexNormals(),new Je().till(o,e,.85).klar(t)}let s=[-1,1].map(o=>{let l=new Ue;l.position.set(o*.12,.2,.08),t.add(l);let c=new Je;for(let h=0;h<6;h++)c.till(me(.03,.075-h*.005,.24-h*.02,o*(.03+h*.007),.02+h*.008,-.17-h*.012,10),er(e,-.012*h),.85);return c.klar(l),{w:l,k:o}}),r=new Ue;r.position.set(0,.14,.32),t.add(r);let a=new Je().till(as([Kt(0,-.04,-.06),Kt(0,.1,.06),Kt(0,.26,.03),Kt(0,.42,-.03),Kt(0,.54,.02),Kt(0,.555,.09)],26,.04,9),e,.85).till(me(.044,.046,.062,0,.56,.1),e,.85).till(new Ur(.026,.11,9).rotateX(Math.PI/2).translate(0,.545,.195),i?"#4a4648":"#f0782a",.5);i||a.till(me(.017,.018,.017,0,.577,.15,8),"#15161a",.5);for(let o of[-1,1])a.till(me(.007,.007,.007,o*.036,.57,.125,7),"#08090b",.1);return a.klar(r),t.scale.setScalar(n*1.15),{g:t,vi:s,hals:r}}function Om(i,t){let e=new ia,n=_n(ve.x,ve.z),s=new jt().makeRotationY(1.45).setPosition(ve.x,n,ve.z),r=(f,m,_,p,x,M=s)=>{for(let b=0;b<p;b++)e.lagg("v",rh(.05,.02,.13).rotateX(Pe()*3).rotateY(Pe()*ii).translate(f+(Pe()-.5)*x,m+(Pe()-.5)*x,_+(Pe()-.5)*x),M,er("#4c8c2e",(Pe()-.5)*.14))},a=["#fbfaf2","#4a62e0","#e8352a","#ffd61a","#9a6fe0","#e0508f","#ffffff"],o=(f,m,_,p,x=s)=>e.lagg("f",nr(p,1.7).rotateX(Math.PI/2).translate(f,m,_+.08),x);e.lagg("v",new Ee(.06,.09,9,10).translate(0,4.5,0),s,"#6b4c30");for(let f=1.2;f<8.9;f+=.16)r(0,f,0,5,.22);for(let f=-1.8;f<=1.8;f+=.14)r(f,6.4,0,5,.2);for(let f of[-1,1]){for(let m=0;m<28;m++){let _=m/28*ii;if(r(f*1.4+Math.cos(_)*.58,5.4+Math.sin(_)*.58,0,5,.18),m%3===0)for(let p of[0,1])o(f*1.4+Math.cos(_)*.58,5.4+Math.sin(_)*.58,p?-.16:0,(m/3|0)%7)}e.lagg("v",new Ee(.01,.01,.5,5).translate(f*1.4,6.2,0),s,"#3f6a28")}for(let f=0;f<10;f++)o(-1.7+f*.38,6.4,.06,f%7);e.lagg("v",new Ve(1.15,.72,.015).translate(.62,9.05,0),s,"#1f5fb0"),e.lagg("v",new Ve(1.15,.13,.022).translate(.62,9.05,0),s,"#ffd21f"),e.lagg("v",new Ve(.13,.72,.022).translate(.42,9.05,0),s,"#ffd21f");let l=(f,m,_)=>{let p=Math.round(f.distanceTo(m)/.72);for(let x=1;x<p;x++){let M=x/p,b=f.clone().lerp(m,M);b.y-=_*4*M*(1-M),e.lagg("l",new Xe(.065,6,4).translate(b.x,b.y,b.z),null,new yt(["#ffc060","#ff9a50","#ffe0a0"][x%3]).multiplyScalar(3.4)),t.push([b.x,b.y,b.z,.9,"#ffb45c"])}},c=[[9,-10],[10,9],[-6,13],[-15,1],[-7,-13]].map(([f,m])=>Kt(ve.x+f,_n(ve.x+f,ve.z+m),ve.z+m));c.forEach((f,m)=>{e.lagg("v",new Ee(.05,.07,4.4,8).translate(0,2,0),th(f.x,f.y,f.z),"#5d4630"),r(f.x,f.y+3.9,f.z,14,.5,new jt);let _=c[(m+1)%5];l(f.clone().setY(f.y+4),_.clone().setY(_.y+4),1),l(f.clone().setY(f.y+4),Kt(ve.x,n+7.2,ve.z),1.2)});for(let[f,m,_]of[[-9,7,.5],[-9,-6,-.4]]){let p=new jt().makeRotationY(_).setPosition(ve.x+f,_n(ve.x+f,ve.z+m),ve.z+m);e.lagg("v",new Ve(5,.06,.95).translate(0,.75,0),p,"#fbf8ee"),e.lagg("v",new Ve(5.04,.35,.98).translate(0,.6,0),p,"#f3eee0");for(let x of[-1,1])e.lagg("v",new Ve(5,.05,.3).translate(0,.45,x*.85),p,"#8a5f38");for(let x=-2;x<=2;x++){e.lagg("l",new Xe(.05,7,5).translate(x*.95,.95,0),p,new yt("#ffb050").multiplyScalar(4));let M=Kt(x*.95,1,0).applyMatrix4(p);t.push([M.x,M.y,M.z,1.1,"#ffa850"]),e.lagg("f",nr(x+2,1.5).translate(x*.95+.4,.84,.1),p)}}{let f=qn(gn,0),m=Math.atan2(f.m.tx,f.m.tz),_=new jt().makeRotationY(m).setPosition(f.x,0,f.z),p=12.5;for(let g of[-1,1]){e.lagg("v",new Ee(.07,.09,6.4,8).translate(g*p,2.2,0),_,"#6b4c30");for(let S=.6;S<5.4;S+=.35)r(g*p,S,0,4,.34,_);o(g*p,5.4,0,0,_)}for(let[g,S]of[[5.3,.9]]){for(let E=1;E<46;E++){let I=E/46,D=zt(-p,p,I),P=g-S*4*I*(1-I);if(Math.abs(D)<2.5)continue;let O=.19,z=new Qt;z.setAttribute("position",new wt([D-O,P,0,D,P-.46,.03*Math.sin(E),D+O,P,0,D+O,P,0,D,P-.46,.03*Math.sin(E),D-O,P,0],3)),z.setAttribute("normal",new wt([0,0,1,0,0,1,0,0,1,0,0,-1,0,0,-1,0,0,-1],3)),e.lagg("v",z,_,["#2f52cf","#ffd01f","#e2331f","#fff9e8","#3f8a4a"][E%5])}e.lagg("v",as(Array.from({length:13},(E,I)=>{let D=I/12;return Kt(zt(-p,p,D),g-S*4*D*(1-D)+.02,0)}),40,.014,5),_,"#f3eee0");for(let E=1;E<30;E++){let I=E/30,D=Kt(zt(-p,p,I),g+.02-S*4*I*(1-I),0).applyMatrix4(_);e.lagg("l",new Xe(.05,6,4).translate(D.x,D.y,D.z),null,new yt("#ffc060").multiplyScalar(3.4)),t.push([D.x,D.y,D.z,.8,"#ffb45c"])}}let x=document.createElement("canvas");x.width=768,x.height=192;let M=x.getContext("2d");M.fillStyle="#fff9e8",M.fillRect(0,0,768,192),M.fillStyle="#2f52cf",M.fillRect(0,0,768,12),M.fillRect(0,180,768,12),M.font='400 142px "Young Serif",Georgia,serif',M.textAlign="center",M.textBaseline="middle",M.fillText("M\xE5l",384,100);let b=new jn(x);b.colorSpace=Ke,b.anisotropy=8;let v=new Wn(4.8,1.2,24,2),w=v.attributes.position;for(let g=0;g<w.count;g++)w.setZ(g,Math.sin(w.getX(g)*2.1)*.07);v.computeVertexNormals();let y=new ne(v,new Ze({map:b,side:ke,roughness:.95,emissive:"#ffcf9a",emissiveMap:b,emissiveIntensity:.18}));y.position.set(f.x,3.82,f.z),y.rotation.y=m+Math.PI,i.add(y)}e.klar(i,{v:new Ze({vertexColors:!0,roughness:.85}),f:WM(),l:new Vn({vertexColors:!0})});let u=[["#f1c9a6","#c98a3e","#fbf7ea","#2f52cf","krans","flator"],["#f0c9a8","#d8a850","#fbf7ee","#fbf7ee","krans","flator"],["#e8b793","#5a3a24","#2f6fb0","#2b3a55","","kort"],["#f0c9a8","#8a4a24","#ffd86a","#e8a0b0","krans","langt"],["#8a5a3c","#1c1512","#fbf7ee","#7fb0e0","krans","tofs"],["#efc4a0","#c9a060","#c8384a","#3a4358","keps","kort"],["#f3d0b4","#e6c27a","#a8d0f0","#fbf7ee","krans","flator"],["#e2b08c","#3a2a20","#7ab05a","#34465e","halm","kort"],["#c08a62","#241a16","#f2a0b8","#f2a0b8","krans","langt"],["#f0c9a8","#b86a34","#fbf7ee","#5a8a4a","krans","tofs"]].map((f,m)=>{let _=new ih({hud:f[0],har:f[1],troja:f[2],byxa:f[3],huvud:f[4],frisyr:f[5],kjol:f[4]==="krans"?f[3]:0,keps:"#2f8a5a",enkel:1}),p=m?.86+m*7%4*.07:.98;return _.g.scale.setScalar(p),_.sk=p,_.g.traverse(x=>x.layers.set(1)),i.add(_.g),_}),d=3.9;return{rita(f,m,_){u.forEach((p,x)=>{if(p.g.visible=m&&(x>0||_),!p.g.visible)return;let M=u.length,b=x/M*ii+f*.32,v=Math.sin(f*4.4+x%2*Math.PI),w=Math.abs(v)*.09,y=ve.x+Math.cos(b)*d,g=ve.z+Math.sin(b)*d;p.g.position.set(y,_n(y,g)+.8*p.sk+w,g),p.g.rotation.y=Math.atan2(-Math.cos(b),-Math.sin(b)),p.stall([[-.09+.02*v,-.79+Math.max(0,v)*.12,.1*v],[.09+.02*v,-.79+Math.max(0,-v)*.12,-.1*v]]),p.bal.rotation.set(0,v*.1,v*.04);for(let S of p.arm)S.mal.set(S.s*.5,.22+.05*Math.sin(f*4.4),.13);p.armar()})}}}var WM=()=>XM,XM=new Ze({vertexColors:!0,roughness:.75});function Bm(i,t){let e=new Ue;new Je().till(new Ee(.75,.85,.5,24).translate(0,.1,0),"#e8352a",.4).till(new Ee(.42,.7,.9,24).translate(0,.8,0),"#fbf7ea",.4).till(new Ee(.12,.4,.8,20).translate(0,1.65,0),"#e8352a",.4).till(Nm(.86,3.4).translate(0,.42,0)).klar(e);let n=new ne(new Xe(.14,14,10),mf(5,2.4,.8));return n.position.y=2.15,e.add(n),e.position.set(Ks.x,0,Ks.z),i.add(e),t.push([Ks.x,2.15,Ks.z,4,"#ffa850"]),e}function zm(i,t,e){let n=[an(new Ee(.24,.26,.07,14).translate(0,.03,0),"#a8713c")];for(let h=0;h<26;h++){let u=h/26*ii;n.push(an(rh(.026,.012,.075).rotateX(-.5+Pe()).rotateY(-u+Pe()).translate(Math.cos(u)*.21,.09+Pe()*.05,Math.sin(u)*.21),er("#4a8a30",(Pe()-.5)*.14)))}for(let h=0;h<4;h++){let u=h*1.57+.4;n.push(nr([0,1,3,2][h],.8).rotateX(.7).rotateY(-u+1.57).translate(Math.cos(u)*.24,.1,Math.sin(u)*.24))}let s=fn([an(new Ee(.24,.26,.07,8,1).translate(0,.03,0),"#a8713c"),an(new xs(.215,.045,4,9).rotateX(Math.PI/2).translate(0,.1,0),"#4a8a30"),...[["#fbfaf2",0],["#3454d8",1.57],["#ffd61a",3.14],["#e52a1c",4.71]].map(([h,u])=>an(me(.055,.03,.055,Math.cos(u+.4)*.24,.12,Math.sin(u+.4)*.24,5),h))]),r=12,a=new Ni(fn(n),sa,r),o=new Ni(s,sa,t.length),l=new Ni(new Ee(.095,.115,.24,10).translate(0,.19,0),mf(3.6,1.85,.68),t.length),c=new nn;for(let h of[a,o,l])h.frustumCulled=!1,i.add(h);for(let h of t)e.push([h.x,.24,h.z,2,"#ffa850"]);return{rita(h,u,d){let f=0,m=0,_=0;t.forEach((p,x)=>{let M=Math.hypot(p.x-d.x,p.z-d.z);M>240||(c.position.set(p.x,u(p.x,p.z,h),p.z),c.rotation.set(Math.sin(h*1.1+x)*.05,x,Math.cos(h*.9+x)*.05),c.scale.setScalar(1.3),c.updateMatrix(),M<24&&f<r?a.setMatrixAt(f++,c.matrix):o.setMatrixAt(m++,c.matrix),l.setMatrixAt(_++,c.matrix))}),a.count=f,o.count=m,l.count=_;for(let p of[a,o,l])p.instanceMatrix.needsUpdate=!0}}}function km(i,t){let e=(()=>{let h=new Hs(1,16,.22,ii-.44).rotateX(-Math.PI/2),u=h.attributes.position,d=[];for(let f=0;f<u.count;f++){let m=u.getX(f),_=u.getZ(f),p=Math.hypot(m,_);u.setY(f,p*p*.05);let x=new yt("#4f8a34").lerp(new yt("#a8b04a"),f?.22:0).multiplyScalar(f%3?1:.82);d.push(x.r,x.g,x.b)}return h.setAttribute("color",new wt(d,3)),h.computeVertexNormals(),h})(),n=new Ze({vertexColors:!0,roughness:.52,envMapIntensity:.55,side:ke}),s=new nn,r=new yt,a=new Map,o=80;for(let h of t){let u=Math.floor(h[0]/o)+","+Math.floor(h[1]/o),d=a.get(u);d||a.set(u,d={x:(Math.floor(h[0]/o)+.5)*o,z:(Math.floor(h[1]/o)+.5)*o,l:[],bl:[],m:[]}),d.l.push(h),h[4]&&d.bl.push(h)}for(let h of a.values()){let u=new Ni(e,n,h.l.length);h.l.forEach((d,f)=>{s.position.set(d[0],.018+f%5*.004,d[1]),s.rotation.set((Pe()-.5)*.05,d[3],(Pe()-.5)*.05),s.scale.setScalar(d[2]),s.updateMatrix(),u.setMatrixAt(f,s.matrix),u.setColorAt(f,r.setHSL(.25+Pe()*.05,.15,.6+Pe()*.4))}),u.layers.set(1),i.add(u),h.m.push([u,210])}let l=fn([...ei(8,.15,.04,"#ffffff",.02,.35,.012,4),...ei(7,.125,.034,"#fff4f4",.035,.75,.012,4),...ei(5,.085,.028,"#ffe9ee",.05,1.1,.01,4),an(me(.03,.036,.03,0,.06,0,6),"#f5b915")]),c=fn([...ei(5,.085,.05,"#ffcf1a",.09,1,.016,4),an(me(.036,.03,.036,0,.1,0,6),"#e0b000"),an(new Ee(.01,.01,.1,5).translate(0,.045,0),"#4f8a34")]);for(let h of a.values())for(let[u,d]of[[1,l],[2,c]]){let f=h.bl.filter(_=>_[4]===u);if(!f.length)continue;let m=new Ni(d,sa,f.length);f.forEach((_,p)=>{s.position.set(_[0]+Math.cos(_[3])*_[2]*.8,.02,_[1]+Math.sin(_[3])*_[2]*.8),s.rotation.set(0,_[3],0),s.scale.setScalar(1.15+Pe()*.5),s.updateMatrix(),m.setMatrixAt(p,s.matrix)}),i.add(m),h.m.push([m,130])}return{rita(h){for(let u of a.values()){let d=Math.hypot(u.x-h.x,u.z-h.z)-o*.7;for(let[f,m]of u.m)f.visible=d<m}}}}function Gm(i,t){let e=r=>{let a=new Za(1,r);a.deleteAttribute("uv"),a.deleteAttribute("normal"),a=xm(a,1e-4);let o=a.attributes.position;for(let l=0;l<o.count;l++){let c=.72+.46*zi(o.getX(l)*1.7+5,o.getZ(l)*1.7+o.getY(l))+.12*zi(o.getX(l)*4.6+9,o.getZ(l)*4.6-o.getY(l)*3)-.06*zi(o.getX(l)*11,o.getZ(l)*11+o.getY(l)*9);o.setXYZ(l,o.getX(l)*c,o.getY(l)*c*.62,o.getZ(l)*c)}return a.computeVertexNormals(),a},n=new Ze({color:"#7d7a76",roughness:.9});n.onBeforeCompile=r=>{r.vertexShader=`varying float vH;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vH=(modelMatrix*instanceMatrix*vec4(position,1.)).y;`),r.fragmentShader=`varying float vH;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","float bl=smoothstep(.16,.03,vH);diffuseColor.rgb*=mix(1.,.42,bl);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.20,.07),smoothstep(.25,.6,vH)*.45);float roughnessFactor=mix(.9,.25,bl);")};let s=new nn;for(let[r,a]of[[6,t.filter(o=>o.s!=null)],[1,t.filter(o=>o.s==null)]]){if(!a.length)continue;let o=new Ni(e(r),n,a.length);a.forEach((l,c)=>{s.position.set(l.x,l.r*.06,l.z),s.rotation.set(0,l.v,0),s.scale.setScalar(l.r*1.15),s.updateMatrix(),o.setMatrixAt(c,s.matrix)}),o.frustumCulled=!1,i.add(o)}}var ie,Vi,yi,sr,vf,ah,Hm=!0,ir=0,xf=0,Vm=4,_f=0;function To(){if(ie){ie.state!=="running"&&ie.resume();return}try{ie=new(window.AudioContext||window.webkitAudioContext);let i=ie.createDynamicsCompressor();i.connect(ie.destination),Vi=ie.createGain(),Vi.gain.value=Hm?.9:0,Vi.connect(i),ah=ie.createBuffer(1,ie.sampleRate*3,ie.sampleRate);let t=ah.getChannelData(0),e=0;for(let c=0;c<t.length;c++){let h=Math.random()*2-1;e=e*.96+h*.04,t[c]=h*.4+e*2.2}let n=ie.createBuffer(2,ie.sampleRate*2.6,ie.sampleRate);for(let c=0;c<2;c++){let h=n.getChannelData(c);for(let u=0;u<h.length;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/h.length,3)}yi=ie.createConvolver(),yi.buffer=n;let s=ie.createGain();s.gain.value=.5,yi.connect(s),s.connect(Vi),sr=ie.createGain(),sr.gain.value=.25;let r=ie.createBiquadFilter();r.type="lowpass",r.frequency.value=2600,sr.connect(r),r.connect(Vi),r.connect(yi);let a=ie.createBufferSource();a.buffer=ah,a.loop=!0;let o=ie.createBiquadFilter();o.type="bandpass",o.frequency.value=700,o.Q.value=.8;let l=ie.createGain();l.gain.value=0,a.connect(o),o.connect(l),l.connect(Vi),a.start(),vf=[l,o]}catch{ie=null}}var yf=i=>{Hm=i,Vi&&Vi.gain.setTargetAtTime(i?.9:0,ie.currentTime,.04)},Wm=i=>{ie&&(i?ie.suspend():ie.resume())},os=i=>440*2**((i-69)/12);function An(i,t,e,n,s="sine",r,a=Vi,o=.006){let l=ie.createOscillator(),c=ie.createGain();l.type=s,l.frequency.setValueAtTime(i,t),r&&l.frequency.exponentialRampToValueAtTime(r,t+e),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(n,t+o),c.gain.exponentialRampToValueAtTime(1e-4,t+e),l.connect(c),c.connect(a),l.start(t),l.stop(t+e+.03)}function ra(i,t,e,n,s="bandpass",r,a=1,o=.01){let l=ie.createBufferSource(),c=ie.createBiquadFilter(),h=ie.createGain();l.buffer=ah,c.type=s,c.Q.value=a,c.frequency.setValueAtTime(n,i),r&&c.frequency.exponentialRampToValueAtTime(r,i+t),h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(e,i+o),h.gain.exponentialRampToValueAtTime(1e-4,i+t),l.connect(c),c.connect(h),h.connect(Vi),l.start(i,Math.random()*2),l.stop(i+t+.03)}function qM(i,t,e,n){let s=ie.createOscillator(),r=ie.createOscillator(),a=ie.createOscillator(),o=ie.createGain(),l=ie.createGain(),c=ie.createBiquadFilter();s.type=r.type="sawtooth",s.frequency.value=os(i),r.frequency.value=os(i)*1.004,a.frequency.value=5.6,o.gain.value=os(i)*.006,a.connect(o),o.connect(s.frequency),c.type="lowpass",c.frequency.value=2300,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+.045),l.gain.setValueAtTime(n*.85,t+e*.75),l.gain.linearRampToValueAtTime(0,t+e+.04),s.connect(c),r.connect(c),c.connect(l),l.connect(sr);for(let h of[s,r,a])h.start(t),h.stop(t+e+.08)}var YM=[[50,57,62,66],[50,57,62,66],[45,57,61,64],[50,57,62,66],[43,55,59,62],[50,57,62,66],[45,57,61,64],[50,57,62,66],[47,54,59,62],[43,55,59,62],[50,57,62,66],[45,57,61,64],[47,54,59,62],[43,55,59,62],[45,57,61,64],[50,57,62,66]],$M=[[78,1],[81,.5],[78,.5],[76,1],[74,1],[78,1],[81,1],[79,1],[78,.5],[76,.5],[73,1],[74,2],[0,1],[71,1],[74,.5],[79,.5],[78,1],[78,1],[74,1],[69,1],[73,1],[76,.5],[73,.5],[69,1],[74,2],[0,1],[83,1.5],[81,.5],[78,1],[79,1],[83,1],[86,1],[81,1.5],[78,.5],[74,1],[76,1],[79,.5],[78,.5],[76,1],[83,1],[78,.5],[74,.5],[71,1],[74,1],[71,1],[67,1],[69,1],[73,1],[76,1],[74,2],[0,1]],Xm=[];{let i=0;for(let[t,e]of $M)Xm.push([i,t,e]),i+=e}function qm(i){if(!ie||ie.state!=="running")return;let t=ie.currentTime,e=Math.min(1,i.v/8);_f=i.fest,vf[0].gain.setTargetAtTime(.012+e*e*.16,t,.12),vf[1].frequency.setTargetAtTime(420+e*520,t,.15),sr.gain.setTargetAtTime(.1+.55*_f*_f,t,.4),ir<t&&(ir=t+.1);let n=60/138;for(;ir<t+.25;){let s=xf%48,r=s/3|0,a=s%3,o=YM[r];if(a===0)An(os(o[0]),ir,.42,.3,"triangle",0,sr);else for(let l of o.slice(1))An(os(l),ir,.17,.055,"square",0,sr,.012);for(let[l,c,h]of Xm)c&&l>=s&&l<s+1&&qM(c-(xf/48&1?12:0),ir+(l-s)*n,h*n*.92,.085);ir+=n,xf++}if(t>Vm){let s=Math.random();if(s<.35)for(let[r,a]of[[0,660],[.38,524]])An(a,t+r,.26,.035,"sine",a*.98,yi,.03);else if(s<.65)An(420,t,1,.035,"sine",610,yi,.25),An(610,t+.95,1.3,.035,"sine",380,yi,.1);else for(let r=0;r<7;r++)An(2100+Math.random()*1500,t+r*.11,.08,.012,"sine",1700+Math.random()*2e3,yi);Vm=t+5+Math.random()*9}}function Mi(i,t=0){if(!ie||ie.state!=="running")return;let e=ie.currentTime;if(i==="i"&&(ra(e,.22,.3,900,"bandpass",420,1.1),An(230,e,.1,.1,"sine",120),An(140+Math.random()*20,e+.05,.2,.025,"sawtooth",118)),i==="slut"){ra(e,.34,.16+.22*t,1300,"bandpass",2600,.8,.05);for(let n=0;n<4;n++)An(700+Math.random()*900,e+.14+n*.09+Math.random()*.04,.07,.022,"sine",1300+Math.random()*900)}if(i==="fint"&&An(os([74,76,78,81,83,86][Math.min(5,t)]),e,.5,.05,"sine",0,yi),i==="krock"&&(An(120,e,.26,.6,"triangle",60),ra(e,.2,.4,500,"lowpass",160)),i==="blomma"&&[0,4,7,12].forEach((n,s)=>An(os(78+t+n),e+s*.07,.9,.07,"sine",0,yi)),i==="svan"){ra(e,.55,.34,3200,"bandpass",2200,1.4,.05);for(let n=0;n<6;n++)ra(e+.1+n*.13,.1,.25,500,"lowpass",200)}i==="plask"&&ra(e,.5,.3,1500,"lowpass",300),i==="pip"&&An(t?1046:523,e,t?.6:.16,.14,"triangle"),i==="knapp"&&An(660,e,.06,.06,"triangle"),i==="mal"&&[74,78,81,86,81,86,90].forEach((n,s)=>{An(os(n),e+s*.13,1.2,.1,"triangle",0,yi),An(os(n),e+s*.13,.5,.07)})}var ae=i=>document.getElementById(i),ha=document.body,Is=matchMedia("(pointer:coarse)").matches,Ym=matchMedia("(prefers-reduced-motion:reduce)").matches,vn={ljud:!0,tid:0,blom:0};try{vn={...vn,...JSON.parse(localStorage.getItem("artag")||"{}")}}catch{}var e0=()=>{try{localStorage.setItem("artag",JSON.stringify(vn))}catch{}};yf(vn.ljud);Is&&ha.classList.add("tum");var Ff=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Dn;try{Dn=new Hc({canvas:ae("duk"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(i){throw ae("laddtxt").textContent="Spelet beh\xF6ver 3D-grafik (WebGL), och den verkar vara avst\xE4ngd h\xE4r.",i}Dn.toneMapping=ti;Dn.outputColorSpace=ks;Dn.shadowMap.enabled=!0;Dn.shadowMap.type=Xs;Dn.info.autoReset=!1;var Le=new Nn,ye=new pn(55,1,.1,6e3);Le.fog=new La(16777215,0,1);ye.layers.enable(1);var Of=new $c(Dn,2),Bf=new Jc,uh=1,Bn=new Gr("#fff",1),fh=new Qa("#fff","#000",1),rr=new Gr("#fff",.6),Af=new no("#ffae5c",0,9,1.6);Le.add(Bn,Bn.target,fh,rr,rr.target,Af);Bn.castShadow=!0;Bn.shadow.mapSize.set(1024,1024);Object.assign(Bn.shadow.camera,{left:-4,right:4,top:3.2,bottom:-3.2,near:1,far:40});Bn.shadow.bias=-6e-4;Bn.shadow.normalBias=.02;Bn.shadow.radius=2;var Ti=N,aa=new Ti,ar=new Ti,ri=new Ti,JM=new Ti(0,1,0),Yn,cs,yn,KM,n0,Ef,i0,s0,r0,a0,Lo,Oe,xn=[],zf=[],yh=[],kt="laddar",$m="",je=0,jM=0,o0=0,Cf=0,oh=0,ai=0,la=0,bi=0,si=0,gh=0,QM=[],Ao=300,Rf=-1,Ro,As=()=>new Promise(i=>setTimeout(i,0)),Es=i=>{ae("stapel").style.width=i*100+"%"},Mf=[{namn:"Du",bat:"Bl\xE5klint",hud:"#f1c9a6",har:"#c98a3e",troja:"#fbf7ea",byxa:"#2f52cf",vast:"#ff6a1f",huvud:"krans",frisyr:"flator",ogon:"#2f6fb0"},{namn:"Sixten",bat:"Vallmo",hud:"#eebd98",har:"#5b3a22",troja:"#3a7bd0",byxa:"#29364a",vast:"#ffd01f",huvud:"keps",keps:"#c8283a",frisyr:"kort",ogon:"#5a7a3a",frakner:1},{namn:"Farmor",bat:"Gun-Britt",hud:"#f0c8ac",har:"#e9e6df",troja:"#d8486a",byxa:"#6a5a8a",vast:"#3fa05a",huvud:"halm",frisyr:"kort",ogon:"#3b6fa8",kind:"#e07a6a"},{namn:"Samira",bat:"Solrosen",hud:"#8a5a3c",har:"#1c1512",troja:"#ffd86a",byxa:"#3a5a4a",vast:"#e2331f",huvud:"",frisyr:"tofs",ogon:"#3a2416"}],If=["#2f52cf","#c8283a","#3f8a4a","#e8a020"],t1=[0,.72,.93,.86],Io=700,En={p:new Float32Array(Io*3),v:new Float32Array(Io*3),l:new Float32Array(Io*4),i:0},Rs,Eo,or;function Pf(i,t,e,n,s,r,a,o){let l=En.i=(En.i+1)%Io;En.p.set([i,t,e],l*3),En.v.set([n,s,r],l*3),En.l.set([o,o,a,Math.random()],l*4)}var Lf=(i,t,e,n,s=0,r=0)=>{for(let a=0;a<e;a++){let o=Math.random()*6.28,l=Math.random();Pf(i+Math.cos(o)*.08,.04,t+Math.sin(o)*.08,s*.5+Math.cos(o)*n*l*.55,n*(.35+Math.random()*.8),r*.5+Math.sin(o)*n*l*.55,.018+Math.random()*.03,.4+Math.random()*.5)}};function e1(){let i=new Qt;i.setAttribute("position",new we(En.p,3)),i.setAttribute("l",new we(En.l,4)),Rs=new gs(i,new Re({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},dag:rn},vertexShader:"attribute vec4 l;uniform float h;varying float a;varying vec3 d;void main(){vec4 m=modelViewMatrix*vec4(position,1.);a=l.x>0.?smoothstep(0.,.25,l.x/max(l.y,.01)):0.;d=position-cameraPosition;gl_Position=projectionMatrix*m;gl_PointSize=l.x>0.?clamp(l.z*h/-m.z*.95,1.2,h*.03):0.;}",fragmentShader:_i+"uniform float dag;varying float a;varying vec3 d;void main(){vec2 p=gl_PointCoord-.5;float r=length(p);if(r>.5)discard;vec3 c=disfarg(normalize(d),dag)*(.8+.6*smoothstep(.1,-.4,p.y))+vec3(1.4)*smoothstep(.16,.05,length(p+vec2(.12,.14)));gl_FragColor=vec4(c,a*smoothstep(.5,.35,r)*.85);}"})),Rs.frustumCulled=!1,Rs.renderOrder=5,Rs.layers.set(1),Le.add(Rs);let t=[],e=[];for(let o=0,l=0;o<80&&l<9e3;l++){let c=-240+Math.random()*1e3,h=-650+Math.random()*560,u=un(c,h);u>6||u<-60||(t.push(c,.4+Math.random()*1.2,h),e.push(20+Math.random()*34,Math.random()*6,.5+Math.random()*.5),o++)}let n=new Qi;n.setAttribute("position",new wt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("ip",new Un(new Float32Array(t),3)),n.setAttribute("ik",new Un(new Float32Array(e),3)),n.instanceCount=e.length/3,Eo=new ne(n,new Re({transparent:!0,depthWrite:!1,uniforms:{dag:rn,tid:{value:0},b:{value:cs.U.b.value}},vertexShader:"attribute vec3 ip,ik;uniform float tid;varying vec2 u;varying vec3 d;varying float a,f;void main(){vec3 c=ip+vec3(sin(tid*.06+ik.y)*10.,0.,cos(tid*.05+ik.y)*8.),k=cameraPosition-c;vec2 h=normalize(k.xz);vec3 w=c+vec3(h.y,0.,-h.x)*position.x*ik.x+vec3(0.,position.y*ik.x*.085+.3,0.);u=position.xy;f=ik.y;float l=length(k);a=ik.z*smoothstep(8.,40.,l)*smoothstep(520.,220.,l);d=w-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:_i+"uniform float dag,tid;uniform sampler2D b;varying vec2 u;varying vec3 d;varying float a,f;void main(){float r=1.-smoothstep(.2,1.,length(u));float n=texture2D(b,vec2(u.x*.26+f+tid*.006,u.y*.07+f*.3-tid*.003)).b;gl_FragColor=vec4(disfarg(normalize(d),dag)*.95+vec3(.10,.12,.13),r*smoothstep(.30,.70,n)*a*.62);}"})),Eo.frustumCulled=!1,Eo.renderOrder=4,Le.add(Eo);let s=Is?160:300,r=new Float32Array(s*3);for(let o=0;o<r.length;o++)r[o]=Math.random();let a=new Qt;a.setAttribute("position",new we(r,3)),or=new gs(a,new Re({transparent:!0,depthWrite:!1,blending:Ss,uniforms:{h:{value:800},t:{value:0},c:{value:new Ti},dag:rn},vertexShader:"uniform float h,t;uniform vec3 c;varying float a;void main(){vec3 L=vec3(34.,3.6,34.),p=position*L+vec3(sin(t*.5+position.y*50.)*1.1,sin(t*.8+position.x*40.)*.35,cos(t*.4+position.z*50.)*1.1);p.xz=mod(p.xz-c.xz+17.,34.)-17.+c.xz;p.y+=.15;vec4 m=viewMatrix*vec4(p,1.);float l=-m.z;a=pow(.5+.5*sin(t*(1.+position.x*1.6)+position.z*60.),3.)*smoothstep(17.,11.,l)*smoothstep(1.2,3.,l);gl_Position=projectionMatrix*m;gl_PointSize=clamp(.075*h/l,1.5,14.);}",fragmentShader:"uniform float dag;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.3,1.15,.42)*(pow(max(0.,1.-r),3.)*1.1+smoothstep(.25,.05,r)*2.4)*a*(.25+.75*dag),1.);}"})),or.frustumCulled=!1,or.renderOrder=6,Le.add(or)}function n1(i){for(let t=0;t<Io;t++)if(!(En.l[t*4]<=0)){En.l[t*4]-=i,En.v[t*3+1]-=9*i;for(let e=0;e<3;e++)En.p[t*3+e]+=En.v[t*3+e]*i;En.p[t*3+1]<0&&(En.l[t*4]=0,Math.random()<.25&&yn.stor(En.p[t*3],En.p[t*3+2],.1,.012))}Rs.geometry.attributes.position.needsUpdate=Rs.geometry.attributes.l.needsUpdate=!0}function Hi(i,t="",e){let n=ae("pop");n.className="",n.offsetWidth,n.children[0].textContent=i,n.children[1].textContent=t,n.className="syns"+(e?" stor":"")}var xh=0,_h=new Set;function l0(i,t=5){ae("tips").textContent=i,ae("tips").classList.add("syns"),xh=t}function Co(i,t,e){_h.has(i)||(_h.add(i),l0(t,e))}var i1=['<g fill="#fff">'+Array.from({length:12},(i,t)=>`<ellipse cx="16" cy="6.5" rx="2.3" ry="6.5" transform="rotate(${t*30} 16 16)"/>`).join("")+'</g><circle cx="16" cy="16" r="4.6" fill="#f5b915"/>','<g fill="#3f62ea">'+Array.from({length:9},(i,t)=>`<path d="M16 16L12 3l4 3 4-3z" transform="rotate(${t*40} 16 16)"/>`).join("")+'</g><circle cx="16" cy="16" r="3.6" fill="#1f1f80"/>','<g fill="#e8331f">'+[0,90,180,270].map(i=>`<ellipse cx="16" cy="9" rx="8" ry="7.5" transform="rotate(${i} 16 16)"/>`).join("")+'</g><circle cx="16" cy="16" r="4" fill="#1c1418"/>','<g fill="#ffd61a">'+[0,72,144,216,288].map(i=>`<ellipse cx="16" cy="8.4" rx="5.6" ry="7" transform="rotate(${i} 16 16)"/>`).join("")+'</g><circle cx="16" cy="16" r="3.8" fill="#d89a00"/>','<g fill="#9a70e2">'+[0,72,144,216,288].map(i=>`<path d="M16 16C9 11 11 4 16 1c5 3 7 10 0 15z" transform="rotate(${i} 16 16)"/>`).join("")+'</g><circle cx="16" cy="16" r="3.4" fill="#f4e9b0"/>','<circle cx="16" cy="16" r="10" fill="#d8468a"/><g fill="#f3a0c6">'+Array.from({length:14},(i,t)=>`<ellipse cx="16" cy="6.5" rx="1.4" ry="4.4" transform="rotate(${t*25.7} 16 16)"/>`).join("")+"</g>",'<g fill="#fffef6">'+Array.from({length:13},(i,t)=>{let e=t*2.4,n=Math.sqrt(t/13)*12;return`<circle cx="${(16+Math.cos(e)*n).toFixed(1)}" cy="${(16+Math.sin(e)*n).toFixed(1)}" r="3.3"/>`}).join("")+"</g>"];ae("blom").innerHTML=i1.map(i=>`<li><svg viewBox="0 0 32 32">${i}</svg></li>`).join("");function c0(){jM++,ua=h0=0,ai=la=bi=si=gh=0,QM=[],Rf=-1,xh=0,ae("tips").classList.remove("syns");let i=[1.8,-2.4,6.2,-6.6];Oe.b=new xo(2,i[0],Yn),xn.forEach((t,e)=>{t.b=new xo(2,i[e+1],Yn),t.r=new _o(t.b,[-7,7,-3.4][e],t1[e+1]),t.klar=0,t.form=.96+Math.random()*.08}),Yn.blom.forEach((t,e)=>{t.tagen=0,yh[e].visible=!0}),[...ae("blom").children].forEach(t=>t.className=""),zf.forEach(t=>{t.arg=0,t.d=-13,t.r=1}),yn.tom(),Cs=null,dh=1}var dh=1,ua=0,h0=0;function Mh(){kt="meny",ha.className=(Is?"tum ":"")+"meny",ae("ruta").classList.remove("syns"),c0(),ae("ljud").textContent=vn.ljud?"Ljud p\xE5":"Ljud av",ae("bast").innerHTML=vn.tid?`B\xE4sta tid ${Ff(vn.tid)}<br>Flest blommor ${vn.blom} av 7`:"",ae("lar").innerHTML=(Is?["<span><b>H\xE5ll</b> tummen p\xE5 sk\xE4rmen f\xF6r att dra \xE5rorna</span>","<span><b>Sl\xE4pp</b> n\xE4r ringen \xE4r full, d\xE5 glider du snabbast</span>","<span><b>Dra tummen i sidled</b> f\xF6r att sv\xE4nga</span>"]:["<span><b>H\xE5ll</b> <kbd>mellanslag</kbd> eller musknappen f\xF6r att dra \xE5rorna</span>","<span><b>Sl\xE4pp</b> n\xE4r ringen \xE4r full, d\xE5 glider du snabbast</span>","<span><b>Sv\xE4ng</b> med <kbd>\u2190</kbd> <kbd>\u2192</kbd> eller genom att dra musen i sidled</span>"]).map((i,t)=>`<li style="--f:${["#2f52cf","#e2331f","#e0a800"][t]}">${i}</li>`).join("")}function fa(){To(),ha.className=(Is?"tum ":"")+"kor",ae("ruta").classList.remove("syns"),c0(),_h.clear(),rn.value=.12,kt="nedr",o0=2.99,Cf=4,l0(Is?"H\xE5ll tummen nere f\xF6r att dra. Sl\xE4pp n\xE4r ringen \xE4r full.":"H\xE5ll mellanslag f\xF6r att dra. Sl\xE4pp n\xE4r ringen \xE4r full.",9)}function u0(i,t,e,n,s){ae("ruta").querySelector("h2").textContent=i,ae("rtxt").textContent=t,ae("summa").innerHTML=e.map(([r,a,o])=>`<div class="${o?"ny":""}"><dt>${r}</dt><dd>${a}</dd></div>`).join(""),ae("ja").textContent=n,ae("ja").onclick=()=>{To(),Mi("knapp"),s()},ae("ruta").classList.add("syns")}function Sh(){kt!=="kor"&&kt!=="nedr"||($m=kt,kt="paus",u0("Paus","\xC5rorna vilar. H\xF6r du g\xF6ken?",[],"Ro vidare",()=>{ae("ruta").classList.remove("syns"),kt=$m}))}var s1=()=>1+xn.filter(i=>i.klar||i.b.s>Oe.b.s).length;function r1(){kt="mal",ai=0,la=ua;let i=1+xn.filter(n=>n.klar).length,t=!vn.tid||la<vn.tid;t&&(vn.tid=Math.floor(la*10)/10);let e=bi>vn.blom;e&&(vn.blom=bi),e0(),Mi("mal"),Ro={p:i,nyT:t,nyB:e},Hi(["F\xF6rst till dansen!","Tv\xE5a!","Trea!","Framme!"][i-1],bi===7?"Med sju sorters blommor":"")}ae("ak").onclick=fa;ae("nej").onclick=Mh;ae("paus").onclick=Sh;ae("ljud").onclick=()=>{vn.ljud=!vn.ljud,To(),yf(vn.ljud),e0(),ae("ljud").textContent=vn.ljud?"Ljud p\xE5":"Ljud av"};document.addEventListener("visibilitychange",()=>{document.hidden&&Sh(),Wm(document.hidden)});var $n={},xe=null,f0=!1,Zm=[],ls={x:0,h:0,b:0},Jm=ae("duk"),Si=ae("ring"),Ln=null,d0=i=>{xe=i,i.t&&(Si.style.cssText=`left:${Ie(i.x,90,innerWidth-90)}px;top:${Ie(i.y,180,innerHeight-84)-80}px;bottom:auto`)};Jm.addEventListener("pointerdown",i=>{if(To(),i.button)return;let t={id:i.pointerId,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY,t:i.pointerType!=="mouse"};try{Jm.setPointerCapture(i.pointerId)}catch{}xe?Ln=t:d0(t)});addEventListener("pointermove",i=>{if(xe&&i.pointerId===xe.id){xe.x=i.clientX,xe.y=i.clientY;let t=74;xe.x-xe.x0>t&&(xe.x0=xe.x-t),xe.x0-xe.x>t&&(xe.x0=xe.x+t)}else Ln&&i.pointerId===Ln.id&&(Ln.x=Ln.x0=i.clientX,Ln.y=Ln.y0=i.clientY)});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{xe&&t.pointerId===xe.id?(p0=xe.t?m0():0,ph=.9,xe=null,Df=Ln?.05:0):Ln&&t.pointerId===Ln.id&&(Ln=null)});var p0=0,ph=0,Df=0;addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{let t=i.key.length===1?i.key.toLowerCase():i.key;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(t)&&kt!=="meny"&&kt!=="resultat"&&i.preventDefault(),!i.repeat){if(t==="r"&&["kor","mal","paus","nedr","resultat"].includes(kt))fa();else if(t==="Escape"||t==="p")kt==="paus"?ae("ja").click():Sh();else if((t===" "||t==="Enter")&&(kt==="meny"||kt==="resultat")&&document.activeElement===ha){i.preventDefault(),fa();return}}$n[t]=1});addEventListener("keyup",i=>{$n[i.key.length===1?i.key.toLowerCase():i.key]=0});addEventListener("blur",()=>{for(let i in $n)$n[i]=0;xe=Ln=null});function a1(){let i=null;try{for(let s of navigator.getGamepads?navigator.getGamepads():[])if(s&&s.connected&&s.buttons.length>9){i=s;break}}catch{}if(!i){ls.x=ls.h=ls.b=0;return}let t=s=>i.buttons[s]&&i.buttons[s].pressed,e=i.buttons.map(s=>s.pressed),n=s=>e[s]&&!Zm[s];ls.x=Math.abs(i.axes[0])>.16?i.axes[0]:(t(15)?1:0)-(t(14)?1:0),ls.h=t(0)||t(5)||t(7),ls.b=t(1)||t(6),(n(0)||n(9))&&(kt==="meny"||kt==="resultat"?fa():kt==="paus"?ae("ja").click():n(9)&&Sh()),n(1)&&kt==="resultat"&&Mh(),Zm=e}var m0=()=>{let i=($n.ArrowRight||$n.d?1:0)-($n.ArrowLeft||$n.a?1:0)+ls.x;return xe&&(i+=Math.sign(xe.x-xe.x0)*Math.pow(Ie((Math.abs(xe.x-xe.x0)-7)/58,0,1),1.15)),Ie(i,-1,1)},o1=()=>!!($n[" "]||$n.ArrowUp||$n.w||ls.h||xe&&xe.y-xe.y0<74),l1=()=>!!($n.ArrowDown||$n.s||ls.b||xe&&xe.y-xe.y0>=74),on=new Ti,Km=0;function c1(i,t,e){let n=i.b,s=n.v,r=Math.sin(n.gir),a=Math.cos(n.gir);if(Math.hypot(n.x-Lo.x,n.z-Lo.z)>32)return;let l=Ie(s/7,0,1.2);if(s>.5){for(let c of[-1,1])yn.stor(n.x+r*1.75-a*c*.3,n.z+a*1.75+r*c*.3,.2,.017*l,.05*l*l);yn.stor(n.x+r*.2,n.z+a*.2,.62,-.016*l),yn.stor(n.x-r*2.2,n.z-a*2.2,.28,.01*l,.035*l*l)}for(let c=0;c<2;c++)i.varld(c,on),n.nere?(yn.stor(on.x,on.z,.17,-.03*n.kraft,.16*n.kraft+.02),Math.random()<.3*n.kraft&&e&&Pf(on.x,.05,on.z,(Math.random()-.5)*1.2-r*1.4,.7+Math.random(),(Math.random()-.5)*1.2-a*1.4,.02,.5)):!n.drar&&n.fas>.1&&Math.random()<.2&&Pf(on.x,on.y-.04,on.z,n.vx*.6,-.2,n.vz*.6,.017,.6),n.brs&&s>.6&&yn.stor(on.x,on.z,.2,.03,.2)}function jm(i,t){let e=i.b;for(let n of e.h.splice(0)){let s=Math.hypot(e.x-Lo.x,e.z-Lo.z)<26;if(n.typ==="i"&&s)for(let r of[0,1])i.varld(r,on),Lf(on.x,on.z,t?5:3,1.3,e.vx,e.vz),yn.stor(on.x,on.z,.15,-.07,.28);if(n.typ==="slut"&&s)for(let r of[0,1])i.varld(r,on),Lf(on.x,on.z,4,1.5,-e.vx*.3,-e.vz*.3),yn.stor(on.x,on.z,.16,.05,.22);if(t){if(n.typ==="i"&&Mi("i"),n.typ==="slut")if(Mi("slut",n.q),n.fint&&kt==="kor"){if(si++,xe&&xe.t&&navigator.vibrate)try{navigator.vibrate(10)}catch{}gh=Math.max(gh,si),Mi("fint",si),si===3&&Hi("Fin takt!"),si===10&&Hi("Tio i rad!","B\xE5ten flyger fram"),si===25&&Hi("Som en maskin!","25 fina tag")}else n.fint||(si=0,n.auto&&kt==="kor"&&++h0===2&&Co("slapp","Sl\xE4pp n\xE4r ringen \xE4r full, s\xE5 glider b\xE5ten l\xE4ngre.",4.5));n.typ==="krock"&&(si=0,Mi("krock"),mh=.5,Hi({sten:"Skrap! En sten",bat:"Dunk!",boj:"Pang i bojen!"}[n.av]||"Dunk!"))}}}function h1(i){if(kt!=="kor"&&kt!=="mal")return;Df>0&&(Df-=i)<=0&&Ln&&!xe&&(d0(Ln),Ln=null);let t=Oe.b,e=o1(),n=m0(),s=l1();ph>0&&(ph-=i,!xe&&!n&&(n=p0*Ce(0,.5,ph))),(f0||kt==="mal")&&((!Oe.r||Oe.r.b!==t)&&(Oe.r=new _o(t,1,1)),[e,n]=Oe.r.styr(i),s=!1,kt==="mal"&&(e=!1)),t.brs=s&&kt==="kor",t.steg(i,e,n,t.brs);for(let a of xn){let o=a.b.s-t.s;a.b.styrka=hm(o,xn.indexOf(a),a.form);let[l,c]=a.r.styr(i,[t,...xn.map(h=>h.b)]);a.b.steg(i,a.b.s<gn+4&&l,c,0),a.b.s>=gn&&!a.klar&&(a.klar=ua||1)}let r=[t,...xn.map(a=>a.b)];for(let a=0;a<4;a++)for(let o=a+1;o<4;o++){let l=r[a],c=r[o];if(!(Math.hypot(l.x-c.x,l.z-c.z)>5))for(let h of[1.3,0,-1.3])for(let u of[1.3,0,-1.3]){let d=l.x+Math.sin(l.gir)*h,f=l.z+Math.cos(l.gir)*h,m=c.x+Math.sin(c.gir)*u,_=c.z+Math.cos(c.gir)*u,p=d-m,x=f-_,M=Math.hypot(p,x)||1,b=1.45-M;if(b>0){let v=b*.5;l.x+=p/M*v,l.z+=x/M*v,c.x-=p/M*v,c.z-=x/M*v,l.vx+=p/M*v*1.5,l.vz+=x/M*v*1.5,c.vx-=p/M*v*1.5,c.vz-=x/M*v*1.5,a===0&&!l.krock&&(l.krock=2.5,Math.hypot(l.vx-c.vx,l.vz-c.vz)>1.6&&l.h.push({typ:"krock",av:"bat",hart:1}))}}}if(kt==="kor"){ua+=i,Yn.blom.forEach((l,c)=>{if(l.tagen)return;let h=Math.sin(t.gir),u=Math.cos(t.gir),d=l.x-t.x,f=l.z-t.z,m=Ie(d*h+f*u,-2,2.4);Math.hypot(d-h*m,f-u*m)<1.75&&(l.tagen=1,bi++,t.blomma(),yh[c].visible=!1,ae("blom").children[c].className="pa",Mi("blomma",bi),Lf(l.x,l.z,14,1.8),yn.stor(l.x,l.z,.4,-.12,.3),Oe.gl=1.6,Hi(rf[c][0].toUpperCase()+rf[c].slice(1)+"!",bi===7?"Sju sorter! L\xE4gg dem under kudden i natt.":`${bi} av 7`))}),t.i>.4&&Co("nack","N\xE4ckrosorna bromsar. Ta dig runt dem.",3),Yn.blom.find(l=>!l.tagen&&l.s>t.s&&l.s<t.s+38)&&Co("blom","Styr \xF6ver blomman, den ger ny kraft.",3.5),t.ork<.2&&Co("ork","Du blir tr\xF6tt. Glid lite l\xE4ngre mellan tagen.",3.5),_h.size===0&&t.s>26&&Co("sv",Is?"Dra tummen i sidled f\xF6r att sv\xE4nga.":"Sv\xE4ng med piltangenterna eller musen.",4);let o=[330,520,900,gn-170].filter(l=>t.s>l).length-1;if(o>Rf){Rf=o;let l=[["Runt bojen",""],["Ut p\xE5 sj\xF6n",""],["Dimman l\xE4ttar","Musiken h\xF6rs"],["Nu syns st\xE5ngen!","Allt du har kvar"]][o];Hi(...l),o===1&&(Ao=0)}t.s>=gn&&r1()}jm(Oe,!0);for(let a of xn)jm(a,!1)}function u1(i){zf.forEach(t=>{t.arg=Math.max(0,t.arg-i),kt!=="paus"&&(t.d+=t.r*i*(t.arg>0?3.2:.8)),t.d>12&&(t.r=-1),t.d<-12&&(t.r=1);let e=qn(t.s,t.d),n=Math.atan2(-e.m.tz*t.r,e.m.tx*t.r);t.x=e.x,t.z=e.z;let s=Oe.b,r=Math.hypot(s.x-e.x,s.z-e.z);kt==="kor"&&r<3.4&&!t.arg&&(t.arg=2.4,t.r=Math.sign(t.d-s.d)||1,Mi("svan"),Hi("V\xE4\xE4\xE4s!","Svanen vaktar sina ungar"),r<2&&(s.vx*=.55,s.vz*=.55,si=0)),t.f.forEach((a,o)=>{let l=o?.9+o*.75:0,c=e.x-Math.sin(n)*l+Math.cos(n)*(o%2?.3:-.3)*(o?1:0),h=e.z-Math.cos(n)*l-Math.sin(n)*(o%2?.3:-.3)*(o?1:0);a.g.position.set(c,na(c,h,je)-.03,h),a.g.rotation.set(Math.sin(je*1.3+o)*.02,n,0),a.g.visible=Math.hypot(c-ye.position.x,h-ye.position.z)<160;let u=o?0:Math.min(1,t.arg*1.5);a.vi.forEach(d=>d.w.rotation.set(u*-.35,0,-d.k*u*(.9+.55*Math.sin(je*17)))),a.hals.rotation.x=u*.55+Math.sin(je*.7+o)*.05,a.g.visible&&Math.random()<i*9&&yn.stor(c,h,.16,.012+u*.05,u*.2)})})}var Cs=null,oa=new Ti(0,0,1),mh=0,lh=55,Sf=0,bf=0,wo=new Ti,Qm=new Ti,$T=new Ti,ZT=new Ti;function ch(i,t,e){Sf+=(i-Sf)*e,bf+=(t-bf)*e,ye.setViewOffset(innerWidth,innerHeight,-Sf*innerWidth,bf*innerHeight,innerWidth,innerHeight)}function f1(i){let t=Oe.b,e=innerWidth<innerHeight,n=Math.sin(t.gir),s=Math.cos(t.gir);if(kt==="meny"){let _=je*.09;ye.fov=e?58:38;let p=Math.cos(t.gir),x=e?-.5:-.72+Math.sin(_)*.05,M=e?3.9:4.1,b=Math.sin(t.gir+Math.PI+x),v=Math.cos(t.gir+Math.PI+x);ye.position.set(t.x+b*M,.98+Math.sin(_*1.7)*.05,t.z+v*M),aa.set(t.x,e?.55:.86,t.z),ye.lookAt(aa),e?ch(0,.07,1):ch(.17,.03,1),ye.updateMatrixWorld(),oa.set(-b,0,-v);return}let r=Qr(t.s+9);aa.set(n,0,s).lerp(ar.set(r.x-t.x,0,r.z-t.z).normalize(),.25).normalize(),Cs||oa.copy(aa),oa.lerp(aa,Math.min(1,i*2.4)).normalize(),ar.copy(oa);let a=e?4.5:4,o=e?1.95:1.62,l=5,c=kt==="mal"||kt==="resultat";if(c){let _=Ce(0,4.5,ai);ar.applyAxisAngle(JM,-_*.75),a=zt(a,4.6,_),o=zt(o,1.25,_),l=zt(5,1.2,_)}ri.set(t.x,0,t.z).addScaledVector(ar,-a),ri.y=o,Cs||(Cs=ri.clone());let h=Math.min(1,i*9);Cs.lerp(ri,h),Cs.y=Math.max(Cs.y,.5),mh=Math.max(0,mh-i*1.8);let u=Ym?0:mh*.06;ye.position.copy(Cs),ye.position.x+=(Math.random()-.5)*u,ye.position.y+=(Math.random()-.5)*u,ri.set(t.x,c?1:e?.42:.74,t.z).addScaledVector(ar,l),lh+=((e?71:53)+Ie(t.v-3,0,6)*1.3+(Ym?0:t.kraft*1.1)-lh)*Math.min(1,i*2.5);let f=lh;if(c&&ai>3){let _=Ce(3,14,ai),p=Math.atan2(t.x-ve.x,t.z-ve.z)+zt(0,.3,_)+Math.sin(Math.max(0,ai-12)*.1)*.35*Ce(12,18,ai),x=zt(Math.hypot(ye.position.x-ve.x,ye.position.z-ve.z),e?15:12.5,_);wo.set(ve.x+Math.sin(p)*x,0,ve.z+Math.cos(p)*x),wo.y=zt(ye.position.y,Math.max(1.2,_n(wo.x,wo.z)+1.75),Ce(0,.6,_)),ye.position.lerp(wo,Ce(0,.25,_)),Qm.set(ve.x,_n(ve.x,ve.z)+zt(3.6,e?2.4:2.7,_),ve.z),ri.lerp(Qm,Ce(0,.45,_)),f=zt(lh,e?62:46,_)}ye.lookAt(ri),ye.fov=f;let m=c?Ce(3.2,6.5,ai):0;e?ch(0,zt(.09,.29,m),dh?1:Math.min(1,i*3)):ch(.17*m,.05*m,dh?1:Math.min(1,i*3)),dh=0,ye.updateMatrixWorld()}function d1(){let i=rn.value,t=of(i,aa),e=Oe.b;Bn.color.setRGB(1,zt(.72,.74,i),zt(.48,.62,i)),Bn.intensity=zt(3.5,1.7,i),fh.color.setRGB(zt(.72,.38,i),zt(.86,.58,i),zt(1,.86,i)),fh.groundColor.setRGB(zt(.3,.12,i),zt(.34,.2,i),zt(.34,.24,i)),fh.intensity=zt(2,1.55,i),rr.color.setRGB(.75,.86,1),rr.intensity=zt(1.15,.95,i),Le.environmentIntensity=zt(1,.55,i),Le.fog.near=i,Bn.target.position.set(e.x,.4,e.z),Bn.position.copy(Bn.target.position).addScaledVector(t,18),Bn.target.updateMatrixWorld(),rr.target.position.set(e.x,.8,e.z),rr.position.copy(ye.position).add(ar.set(1.5,3.5,0)),rr.target.updateMatrixWorld(),ri.copy(Oe.e.lykta).applyMatrix4(Oe.o.matrixWorld),Af.position.copy(ri).add(ar.set(0,.1,0)),Af.intensity=zt(.8,3.2,i)*(1+.06*Math.sin(je*13)*Math.sin(je*7.7)),cs.U.lp.value.set(ri.x,ri.y+.07,ri.z,zt(.25,.95,i))}var Po=2*Math.PI*66;for(let[i,t,e]of[[".zon",.8,1]]){let n=Si.querySelector(i);n.style.strokeDasharray=`${(e-t)*Po} ${Po}`,n.style.strokeDashoffset=-t*Po}var ca=ae("karta"),Tf;function p1(){let i=[];for(let a=0;a<=gn;a+=12){let o=Qr(a);i.push([o.x,o.z])}let t=Math.min(...i.map(a=>a[0])),e=Math.max(...i.map(a=>a[0])),n=Math.min(...i.map(a=>a[1])),s=Math.max(...i.map(a=>a[1]));ca.setAttribute("viewBox",`${t} ${n} ${e-t} ${s-n}`);let r=i.map((a,o)=>(o?"L":"M")+a[0].toFixed(0)+" "+a[1].toFixed(0)).join("");for(let a of[".k",".b"]){let o=ca.querySelector(a);o.setAttribute("d",r),o.style.strokeWidth=(e-t)*.028}ca.querySelector("g").innerHTML=[3,2,1,0].map(a=>`<circle r="${(e-t)*(a?.026:.036)}" fill="${If[a]}" style="stroke-width:${(e-t)*.01}"/>`).join("")}var g0=["","a","a","e","e"];function m1(i){let t=Oe.b,e=kt==="mal"?Ro.p:s1();ae("plats").firstElementChild.textContent=e+":"+g0[e];let n=[...xn].sort((u,d)=>d.b.s-u.b.s),s=n.filter(u=>u.b.s>t.s).pop(),r=n.find(u=>u.b.s<=t.s);ae("plats").lastElementChild.textContent=kt==="nedr"?"":`${Ff(kt==="mal"?la:ua)}
`+(s?`${Math.max(1,Math.round(s.b.s-t.s))} m till ${s.namn}`:r?`${Math.max(1,Math.round(t.s-r.b.s))} m f\xF6re ${r.namn}`:""),ae("fart").firstElementChild.textContent=Math.round(t.v*3.6),ae("takt").textContent=si>1?`${si} fina tag`:"",xh>0&&(xh-=i)<=0&&ae("tips").classList.remove("syns");let a=Si.querySelector(".fas");a.style.strokeDasharray=`${Math.max(.001,t.fas)*Po} ${Po}`;let o=t.drar&&t.fas>.82,l=t.lut;Si.className=(t.drar?"i ":"")+(o?"nu ":"")+(t.ork<.22?"trott":""),Si.querySelector(".ork").style.transform=`scale(${.25+.75*t.ork})`,Si.querySelector("b").textContent=kt!=="kor"&&kt!=="nedr"?"":t.brs?"Broms":o?"Sl\xE4pp":!t.drar&&t.fas<.12?"Dra":"",Si.querySelector(".v").classList.toggle("pa",l<-.25),Si.querySelector(".h").classList.toggle("pa",l>.25),Si.style.visibility=kt==="mal"?"hidden":"",!xe&&Si.style.top&&!t.drar&&t.fas<=0&&kt!=="kor"&&(Si.style.cssText=""),Tf||(Tf=ca.querySelector(".b").getTotalLength());let c=ca.querySelector(".b");c.style.strokeDasharray=Tf,c.style.strokeDashoffset=Tf*(1-Ie(t.s/gn,0,1));let h=ca.querySelectorAll("circle");[t,...xn.map(u=>u.b)].forEach((u,d)=>{h[3-d].setAttribute("cx",u.x),h[3-d].setAttribute("cy",u.z)})}function vh(i,t=!0){if(a1(),kt!=="paus"){if(je+=i,Lo=Oe.b,kt==="nedr"){let r=Math.ceil(o0-=i);r<Cf&&(Cf=r,r>0?(Hi(String(r),"",1),Mi("pip")):(Hi("Ro!","",1),Mi("pip",1),kt="kor"))}for(oh=Math.min(oh+i,.1);oh>=1/120;)h1(1/120),oh-=1/120;let e=kt==="mal"||kt==="resultat";if(e&&(ai+=i,kt==="mal"&&ai>4)){kt="resultat",ha.classList.remove("kor");let r=Ro,a=xn.filter(o=>o.klar).map(o=>o.namn);u0(["F\xF6rst till dansen!","Tv\xE5a!","Trea!","Framme!"][r.p-1],r.p===1?"Du f\xE5r f\xF6rsta dansen. De andra f\xE5r diska saftglasen.":`${a[0]} har redan dansat tv\xE5 varv runt st\xE5ngen.`,[["Placering",r.p+":"+g0[r.p]],["Tid",Ff(la),r.nyT],["Blommor",bi+" av 7",r.nyB||bi===7],["Fina tag i rad",gh]],"Ro en g\xE5ng till",fa)}let n=Oe.b;if(rn.value=kt==="meny"?.22:zt(rn.value,.12+.76*Math.pow(Ie(n.s/gn,0,1),1.1),Math.min(1,i)),Ao<Ef.taglangd+250?Ao+=i*17:kt==="meny"&&(Ao=60),Ef.tag(Ao),kt==="meny"){Km+=i;let r=Km%2.6/2.6;for(let a of[Oe,...xn])a.b.fas=r<.45?r/.45:1-(r-.45)/.55,a.b.drar=r<.45,a.b.nere=r<.45,a.b.kraft=r<.45?.4:0}if(Oe.gl=Math.max(0,(Oe.gl||0)-i),Oe.rita(n,je,i,na,{jubel:e&&Ro&&Ro.p===1&&ai>.8?1:0,glad:Oe.gl>0||e||kt==="meny",titt:kt==="meny"?.5:e?.3:Math.sin(je*.45)>.94?1.15:0}),xn.forEach((r,a)=>{r.o.visible=Math.hypot(r.b.x-ye.position.x,r.b.z-ye.position.z)<260,r.rita(r.b,je+a*3,i,na,{glad:r.klar>0,jubel:r.klar&&a===0&&xn[0].klar<=Math.min(...xn.map(o=>o.klar||1e9))?1:0})}),Math.floor(je*60)!==Math.floor((je-i)*60)&&kt!=="nedr")for(let r of[Oe,...xn])c1(r,i,r===Oe);if(u1(i),Math.random()<i*.5){let r=Math.random()*6.28,a=6+Math.random()*20;yn.stor(n.x+Math.cos(r)*a,n.z+Math.sin(r)*a,.14,-.09)}n1(i),f1(i),t!==!1?yn.steg(i,n.x+oa.x*14,n.z+oa.z*14):yn.ko.length=0,Yn.blom.forEach((r,a)=>{let o=yh[a];if(!o.visible)return;o.position.set(r.x,na(r.x,r.z,je)+.03,r.z),o.rotation.y=Math.atan2(ye.position.x-r.x,ye.position.z-r.z);let l=o.children,c=.5+.5*Math.sin(je*2.2+a);l[1].rotation.set(.92+.08*Math.sin(je*1.3+a),0,.1*Math.sin(je*.9+a),"ZXY"),l[1].position.y=.42+c*.07,l[2].scale.setScalar(1+c*.35),l[2].material.opacity=.85-c*.45,l[3].material.opacity=.3+.14*c}),r0.rita(je,na,ye.position),a0.rita(ye.position);let s=Math.hypot(n.x-ve.x,n.z-ve.z);s0.rita(je,s<280,e&&ai>3.6),d1(),cs.U.tid.value=n0.tid.value=Eo.material.uniforms.tid.value=or.material.uniforms.t.value=je,or.material.uniforms.c.value.copy(ye.position),cs.U.mitt.value.set(ye.position.x,ye.position.z),cs.U.sim.value=yn.a.texture,cs.U.sc.value.copy(yn.c),qm({v:kt==="kor"||kt==="mal"?n.v:.5,fest:Ie(1-(s-30)/420,0,1)})}ha.classList.contains("kor")&&m1(i),t&&(Dn.info.reset(),Bf.rita(Dn,Le,ye,cs.U),Of.rita(Le,ye,{tid:je,fart:0,expo:zt(.96,1.42,rn.value)}))}function Nf(){let i=Math.min(devicePixelRatio||1,Is?1.4:1.45)*uh,t=Math.round(innerWidth*i),e=Math.round(innerHeight*i);Dn.setPixelRatio(1),Dn.setSize(t,e,!1),Of.storlek(t,e),Bf.storlek(t*.42,e*.42),ye.aspect=t/e,ye.updateProjectionMatrix(),Rs.material.uniforms.h.value=or.material.uniforms.h.value=i0.value=e}var Uf=0,hh=.016,t0=0;function x0(i){requestAnimationFrame(x0);let t=(i-Uf)/1e3;Uf=i,vh(Ie(t,.001,.05)),t<.2&&++t0>60&&(hh=hh*.96+t*.04,hh>.0225&&uh>.5&&(uh=Math.max(.5,uh-.12),hh=.016,t0=0,Nf()))}var wf,g1=()=>{if(wf)return wf;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.25,"rgba(255,255,255,.35)"),e.addColorStop(.6,"rgba(255,255,255,.08)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),wf=new jn(i)};async function x1(){let i=async(l,c)=>{let h=await fetch("data/"+l);if(!h.ok)throw Error(l);return c?h.json():h.arrayBuffer()},t=Promise.all([i("sjo.bin"),i("gnesta.json",1)]);await As();let e=um(Dn,Le);Le.environment=e.env;let n=fm();Es(.08);let[s,r]=await t;om(s),Yn=cm(),p1(),cs=ym(Le,n),yn=new Zc(Dn),Es(.16),await As(),await Tm(Le,n,async l=>{Es(.16+l*.26),await As()}),ae("laddtxt").textContent="L\xF6ven sl\xE5r ut \u2026";let a=[],o=wm(r.hus);await As(),KM=vm(Dn,Le,o),Es(.64),await As(),n0=Am(Le),Ef=Em(Le,r,a),ae("laddtxt").textContent="Kl\xE4r st\xE5ngen \u2026";try{await Promise.race([document.fonts.load('84px "Young Serif"'),new Promise(l=>setTimeout(l,1500))])}catch{}Es(.74),await As(),s0=Om(Le,a),Bm(Le,a),r0=zm(Le,Yn.marken,a),a0=km(Le,Yn.blad),Gm(Le,Yn.stenar);for(let[l,c]of Yn.batar.entries()){let h=gf(["#e8a020","#fbf7ea","#3f8a4a","#c8283a","#2f52cf"][l],"");h.o.position.set(c.x,.02,c.z),h.o.rotation.y=c.v,h.aror.forEach(u=>{u.a.rotation.set(0,u.s>0?-1.35:Math.PI+1.35,0)}),Le.add(h.o)}Es(.84),await As(),Oe=new So(Le,Mf[0],If[0],!0),xn=[1,2,3].map(l=>{let c=new So(Le,Mf[l],If[l],!1);return c.namn=Mf[l].namn,c});for(let l of Yn.svanar){let c=[bo(0),bo(1),bo(1),bo(1)];for(let h of c)Le.add(h.g);zf.push({s:l.s,d:-13,r:1,arg:0,f:c})}Yn.blom.forEach((l,c)=>{let h=new Ue,u=new ne(new Hs(.55,24,.2,5.9).rotateX(-Math.PI/2),new Ze({color:"#5a9a3a",roughness:.4,side:ke})),d=new ne(nr(c,6.2,1),new Ze({vertexColors:!0,roughness:.6,emissive:"#ffffff",emissiveIntensity:.06,side:ke}));d.rotation.x=.25,d.position.y=.12;let f=new ne(new Ka(.62,.72,40).rotateX(-Math.PI/2),new Vn({color:new yt(2.2,1.8,.7),transparent:!0,opacity:.75,depthWrite:!1}));f.position.y=.03,f.renderOrder=3;let m=new Na(new Nr({map:g1(),color:new yt(1.6,1.15,.55),blending:Ss,transparent:!0,depthWrite:!1,fog:!1}));m.scale.setScalar(3.4),m.position.y=.5,h.add(u,d,f,m),Le.add(h),yh.push(h)}),e1(),i0=Cm(Le,a),Es(.96),await As(),Nf(),addEventListener("resize",Nf),Mh();for(let l=0;l<25;l++)vh(.04,!1);vh(.016),Es(1),Uf=performance.now(),window.__stilla||requestAnimationFrame(x0)}window.artag={bild:vh,borja:fa,meny:Mh,R:Dn,S:Le,kam:ye,efter:Of,spegel:Bf,auto(i){f0=i},get jag(){return Oe},get mot(){return xn},get lage(){return kt},get tid(){return ua},get plockat(){return bi},DAG:rn,get vat(){return cs}};x1().catch(i=>{console.error(i),ae("laddtxt").textContent="N\xE5got gick fel n\xE4r sj\xF6n skulle laddas. Prova att ladda om sidan."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
