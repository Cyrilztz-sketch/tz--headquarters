var Rh="180";var Ch=0,jo=1,Ih=2;var tl=1,_a=2,Xn=3,Cs=0,Sn=1,An=2,vi=0,gr=1,el=2,nl=3,il=4,Ph=5,Is=100,Lh=101,Dh=102,Uh=103,Nh=104,Fh=200,Oh=201,Bh=202,zh=203,Hh=204,kh=205,Gh=206,Vh=207,Wh=208,Xh=209,Yh=210,qh=211,Zh=212,Jh=213,$h=214,xa=0,ya=1,va=2,_r=3,Ma=4,ba=5,Sa=6,Ea=7,Kh=0,Qh=1,jh=2,ai=0,tu=1,eu=2,nu=3,Ta=4,iu=5,su=6,ru=7;var Ps=301,Bi=302,wa=303,Aa=304,xr=306,yr=1000,au=1001,ou=1002,Ls=1003,lu=1004;var vr=1005;var zi=1006,Ra=1007;var Ds=1008;var Mi=1009,cu=1010,hu=1011,Mr=1012,sl=1013,Us=1014,bi=1015,br=1016,rl=1017,al=1018,Ns=1020,uu=35902,du=35899,fu=1021,pu=1022,Yn=1023,Ca=1026,Sr=1027,mu=1028,ol=1029,gu=1030,ll=1031;var cl=1033,Ia=33776,Pa=33777,La=33778,Da=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37808,xl=37809,yl=37810,vl=37811,Ml=37812,bl=37813,Sl=37814,El=37815,Tl=37816,wl=37817,Al=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Ul=36283,Nl=36284,Fl=36285,Ol=36286;var _u=3201;var xu=0,yu=1,Hi="",oi="srgb",Er="srgb-linear",Bl="linear",Ue="srgb";var vu=512,Mu=513,bu=514,zl=515,Su=516,Eu=517,Tu=518,wu=519;var Hl="300 es",kl=2000;class Si{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jc=1234567,or=Math.PI/180,ws=180/Math.PI;function Wn(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[t&255]+rn[t>>8&255]+rn[t>>16&255]+rn[t>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function pe(t,e,n){return Math.max(e,Math.min(n,t))}function Gl(t,e){return(t%e+e)%e}function Vd(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Wd(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function lr(t,e,n){return(1-n)*t+n*e}function Xd(t,e,n,i){return lr(t,e,1-Math.exp(-n*i))}function Yd(t,e=1){return e-Math.abs(Gl(t,e*2)-e)}function qd(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Zd(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function Jd(t,e){return t+Math.floor(Math.random()*(e-t+1))}function $d(t,e){return t+Math.random()*(e-t)}function Kd(t){return t*(0.5-Math.random())}function Qd(t){if(t!==void 0)jc=t;let e=jc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jd(t){return t*or}function tf(t){return t*ws}function ef(t){return(t&t-1)===0&&t!==0}function nf(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function sf(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function rf(t,e,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((e+i)/2),d=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),g=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":t.set(o*d,l*f,l*u,o*h);break;case"YZY":t.set(l*u,o*d,l*f,o*h);break;case"ZXZ":t.set(l*f,l*u,o*d,o*h);break;case"XZX":t.set(o*d,l*v,l*g,o*h);break;case"YXY":t.set(l*g,o*d,l*v,o*h);break;case"ZYZ":t.set(l*v,l*g,o*d,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Ce(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var ze={DEG2RAD:or,RAD2DEG:ws,generateUUID:Wn,clamp:pe,euclideanModulo:Gl,mapLinear:Vd,inverseLerp:Wd,lerp:lr,damp:Xd,pingpong:Yd,smoothstep:qd,smootherstep:Zd,randInt:Jd,randFloat:$d,randFloatSpread:Kd,seededRandom:Qd,degToRad:jd,radToDeg:tf,isPowerOfTwo:ef,ceilPowerOfTwo:nf,floorPowerOfTwo:sf,setQuaternionFromProperEuler:rf,normalize:Ce,denormalize:zn};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ei{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],f=s[r+0],u=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=o,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(d!==v||o!==f||l!==u||h!==g){let _=1-a,p=o*f+l*u+h*g+d*v,m=p>=0?1:-1,D=1-p*p;if(D>Number.EPSILON){let w=Math.sqrt(D),U=Math.atan2(w,p*m);_=Math.sin(_*U)/w,a=Math.sin(a*U)/w}let S=a*m;if(o=o*_+f*S,l=l*_+u*S,h=h*_+g*S,d=d*_+v*S,_===1-a){let w=1/Math.sqrt(o*o+l*l+h*h+d*d);o*=w,l*=w,h*=w,d*=w}}t[e]=o,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],d=s[r],f=s[r+1],u=s[r+2],g=s[r+3];return t[e]=a*g+h*d+o*u-l*f,t[e+1]=o*g+h*f+l*d-a*u,t[e+2]=l*g+h*u+a*f-o*d,t[e+3]=h*g-a*d-o*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),d=a(s/2),f=o(n/2),u=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(h-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:h}=e;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a;else this.copy(t);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),h=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+o*l+r*d-a*h,this.y=n+o*h+a*l-s*d,this.z=i+o*d+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var bo=new L,th=new Ei;class le{constructor(t,e,n,i,s,r,a,o,l){if(le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=i[0],_=i[3],p=i[6],m=i[1],D=i[4],S=i[7],w=i[2],U=i[5],R=i[8];return s[0]=r*v+a*m+o*w,s[3]=r*_+a*D+o*U,s[6]=r*p+a*S+o*R,s[1]=l*v+h*m+d*w,s[4]=l*_+h*D+d*U,s[7]=l*p+h*S+d*R,s[2]=f*v+u*m+g*w,s[5]=f*_+u*D+g*U,s[8]=f*p+u*S+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],h=t[8],d=h*r-a*l,f=a*o-h*s,u=l*s-r*o,g=e*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=f*v,t[4]=(h*e-i*o)*v,t[5]=(i*s-a*e)*v,t[6]=u*v,t[7]=(n*o-l*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(So.makeScale(t,e)),this}rotate(t){return this.premultiply(So.makeRotation(-t)),this}translate(t,e){return this.premultiply(So.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var So=new le;function Vl(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ur(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Au(){let t=ur("canvas");return t.style.display="block",t}var eh={};function As(t){if(t in eh)return;eh[t]=!0,console.warn(t)}function Ru(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var nh=new le().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ih=new le().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function af(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:nh,fromXYZ:ih,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:nh,fromXYZ:ih,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ve=af();function ri(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Ts(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var cs;class Wl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(cs===void 0)cs=ur("canvas");cs.width=t.width,cs.height=t.height;let i=cs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ri(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ri(e[n]/255)*255);else e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var of=0;class Tr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(e instanceof VideoFrame)t.set(e.displayHeight,e.displayWidth,0);else if(e!==null)t.set(e.width,e.height,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Eo(i[r].image));else s.push(Eo(i[r]))}else s=Eo(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Eo(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Wl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var lf=0,To=new L;class ln extends Si{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=ln.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Wn(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=300;ln.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,i=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],h=o[4],d=o[8],f=o[1],u=o[5],g=o[9],v=o[2],_=o[6],p=o[10];if(Math.abs(h-f)<0.01&&Math.abs(d-v)<0.01&&Math.abs(g-_)<0.01){if(Math.abs(h+f)<0.1&&Math.abs(d+v)<0.1&&Math.abs(g+_)<0.1&&Math.abs(l+u+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(l+1)/2,S=(u+1)/2,w=(p+1)/2,U=(h+f)/4,R=(d+v)/4,I=(g+_)/4;if(D>S&&D>w)if(D<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(D),i=U/n,s=R/n;else if(S>w)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=U/i,s=I/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=R/s,i=I/s;return this.set(n,i,s,e),this}let m=Math.sqrt((_-g)*(_-g)+(d-v)*(d-v)+(f-h)*(f-h));if(Math.abs(m)<0.001)m=1;return this.x=(_-g)/m,this.y=(d-v)/m,this.z=(f-h)/m,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xl extends Si{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new ln(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(t!==null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Xl{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Ua extends ln{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yl extends ln{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ki{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,Nn);else Nn.fromBufferAttribute(s,r);Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Yr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Yr.copy(n.boundingBox)}Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),qr.subVectors(this.max,Qs),hs.subVectors(t.a,Qs),us.subVectors(t.b,Qs),ds.subVectors(t.c,Qs),pi.subVectors(us,hs),mi.subVectors(ds,us),Li.subVectors(hs,ds);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Li.z,Li.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Li.z,0,-Li.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Li.y,Li.x,0];if(!wo(e,hs,us,ds,qr))return!1;if(e=[1,0,0,0,1,0,0,0,1],!wo(e,hs,us,ds,qr))return!1;return Zr.crossVectors(pi,mi),e=[Zr.x,Zr.y,Zr.z],wo(e,hs,us,ds,qr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Nn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var ti=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,Yr=new ki,hs=new L,us=new L,ds=new L,pi=new L,mi=new L,Li=new L,Qs=new L,qr=new L,Zr=new L,Di=new L;function wo(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Di.fromArray(t,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=e.dot(Di),h=n.dot(Di),d=i.dot(Di);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}var cf=new ki,js=new L,Ao=new L;class wr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else cf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Ao)),this.expandByPoint(js.copy(t.center).sub(Ao));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var ei=new L,Ro=new L,Jr=new L,gi=new L,Co=new L,$r=new L,Io=new L;class Na{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Ro.copy(t).add(e).multiplyScalar(0.5),Jr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Ro);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Jr),a=gi.dot(this.direction),o=-gi.dot(Jr),l=gi.lengthSq(),h=Math.abs(1-r*r),d,f,u,g;if(h>0)if(d=r*o-a,f=r*a-o,g=s*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+r*f+2*a)+f*(r*d+f+2*o)+l}else f=s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;else f=-s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;else if(f<=-g)d=Math.max(0,-(-r*s+a)),f=d>0?-s:Math.min(Math.max(-s,-o),s),u=-d*d+f*(f+2*o)+l;else if(f<=g)d=0,f=Math.min(Math.max(-s,-o),s),u=f*(f+2*o)+l;else d=Math.max(0,-(r*s+a)),f=d>0?s:Math.min(Math.max(-s,-o),s),u=-d*d+f*(f+2*o)+l;else f=r>0?-s:s,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(Ro).addScaledVector(Jr,f);return u}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;if(l>=0)n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l;else n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l;if(h>=0)s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h;else s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(t.min.z-f.z)*d,o=(t.max.z-f.z)*d;else a=(t.max.z-f.z)*d,o=(t.min.z-f.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,i,s){Co.subVectors(e,t),$r.subVectors(n,t),Io.crossVectors(Co,$r);let r=this.direction.dot(Io),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;gi.subVectors(this.origin,t);let o=a*this.direction.dot($r.crossVectors(gi,$r));if(o<0)return null;let l=a*this.direction.dot(Co.cross(gi));if(l<0)return null;if(o+l>r)return null;let h=-a*gi.dot(Io);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(t,e,n,i,s,r,a,o,l,h,d,f,u,g,v,_){if(De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,h,d,f,u,g,v,_)}set(t,e,n,i,s,r,a,o,l,h,d,f,u,g,v,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=v,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/fs.setFromMatrixColumn(t,0).length(),s=1/fs.setFromMatrixColumn(t,1).length(),r=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=r*h,u=r*d,g=a*h,v=a*d;e[0]=o*h,e[4]=-o*d,e[8]=l,e[1]=u+g*l,e[5]=f-v*l,e[9]=-a*o,e[2]=v-f*l,e[6]=g+u*l,e[10]=r*o}else if(t.order==="YXZ"){let f=o*h,u=o*d,g=l*h,v=l*d;e[0]=f+v*a,e[4]=g*a-u,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-g,e[6]=v+f*a,e[10]=r*o}else if(t.order==="ZXY"){let f=o*h,u=o*d,g=l*h,v=l*d;e[0]=f-v*a,e[4]=-r*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let f=r*h,u=r*d,g=a*h,v=a*d;e[0]=o*h,e[4]=g*l-u,e[8]=f*l+v,e[1]=o*d,e[5]=v*l+f,e[9]=u*l-g,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let f=r*o,u=r*l,g=a*o,v=a*l;e[0]=o*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=r*o,u=r*l,g=a*o,v=a*l;e[0]=o*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=r*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hf,t,uf)}lookAt(t,e,n){let i=this.elements;if(yn.subVectors(t,e),yn.lengthSq()===0)yn.z=1;if(yn.normalize(),_i.crossVectors(n,yn),_i.lengthSq()===0){if(Math.abs(n.z)===1)yn.x+=0.0001;else yn.z+=0.0001;yn.normalize(),_i.crossVectors(n,yn)}return _i.normalize(),Kr.crossVectors(yn,_i),i[0]=_i.x,i[4]=Kr.x,i[8]=yn.x,i[1]=_i.y,i[5]=Kr.y,i[9]=yn.y,i[2]=_i.z,i[6]=Kr.z,i[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],_=n[10],p=n[14],m=n[3],D=n[7],S=n[11],w=n[15],U=i[0],R=i[4],I=i[8],H=i[12],T=i[1],M=i[5],C=i[9],k=i[13],V=i[2],W=i[6],ot=i[10],J=i[14],ht=i[3],q=i[7],St=i[11],bt=i[15];return s[0]=r*U+a*T+o*V+l*ht,s[4]=r*R+a*M+o*W+l*q,s[8]=r*I+a*C+o*ot+l*St,s[12]=r*H+a*k+o*J+l*bt,s[1]=h*U+d*T+f*V+u*ht,s[5]=h*R+d*M+f*W+u*q,s[9]=h*I+d*C+f*ot+u*St,s[13]=h*H+d*k+f*J+u*bt,s[2]=g*U+v*T+_*V+p*ht,s[6]=g*R+v*M+_*W+p*q,s[10]=g*I+v*C+_*ot+p*St,s[14]=g*H+v*k+_*J+p*bt,s[3]=m*U+D*T+S*V+w*ht,s[7]=m*R+D*M+S*W+w*q,s[11]=m*I+D*C+S*ot+w*St,s[15]=m*H+D*k+S*J+w*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],_=t[11],p=t[15];return g*(+s*o*d-i*l*d-s*a*f+n*l*f+i*a*u-n*o*u)+v*(+e*o*u-e*l*f+s*r*f-i*r*u+i*l*h-s*o*h)+_*(+e*l*d-e*a*u-s*r*d+n*r*u+s*a*h-n*l*h)+p*(-i*a*h-e*o*d+e*a*f+i*r*d-n*r*f+n*o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],_=t[14],p=t[15],m=d*_*l-v*f*l+v*o*u-a*_*u-d*o*p+a*f*p,D=g*f*l-h*_*l-g*o*u+r*_*u+h*o*p-r*f*p,S=h*v*l-g*d*l+g*a*u-r*v*u-h*a*p+r*d*p,w=g*d*o-h*v*o-g*a*f+r*v*f+h*a*_-r*d*_,U=e*m+n*D+i*S+s*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/U;return t[0]=m*R,t[1]=(v*f*s-d*_*s-v*i*u+n*_*u+d*i*p-n*f*p)*R,t[2]=(a*_*s-v*o*s+v*i*l-n*_*l-a*i*p+n*o*p)*R,t[3]=(d*o*s-a*f*s-d*i*l+n*f*l+a*i*u-n*o*u)*R,t[4]=D*R,t[5]=(h*_*s-g*f*s+g*i*u-e*_*u-h*i*p+e*f*p)*R,t[6]=(g*o*s-r*_*s-g*i*l+e*_*l+r*i*p-e*o*p)*R,t[7]=(r*f*s-h*o*s+h*i*l-e*f*l-r*i*u+e*o*u)*R,t[8]=S*R,t[9]=(g*d*s-h*v*s-g*n*u+e*v*u+h*n*p-e*d*p)*R,t[10]=(r*v*s-g*a*s+g*n*l-e*v*l-r*n*p+e*a*p)*R,t[11]=(h*a*s-r*d*s-h*n*l+e*d*l+r*n*u-e*a*u)*R,t[12]=w*R,t[13]=(h*v*i-g*d*i+g*n*f-e*v*f-h*n*_+e*d*_)*R,t[14]=(g*a*i-r*v*i-g*n*o+e*v*o+r*n*_-e*a*_)*R,t[15]=(r*d*i-h*a*i+h*n*o-e*d*o-r*n*f+e*a*f)*R,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,h=r+r,d=a+a,f=s*l,u=s*h,g=s*d,v=r*h,_=r*d,p=a*d,m=o*l,D=o*h,S=o*d,{x:w,y:U,z:R}=n;return i[0]=(1-(v+p))*w,i[1]=(u+S)*w,i[2]=(g-D)*w,i[3]=0,i[4]=(u-S)*U,i[5]=(1-(f+p))*U,i[6]=(_+m)*U,i[7]=0,i[8]=(g+D)*R,i[9]=(_-m)*R,i[10]=(1-(f+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=fs.set(i[0],i[1],i[2]).length(),r=fs.set(i[4],i[5],i[6]).length(),a=fs.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;t.x=i[12],t.y=i[13],t.z=i[14],Fn.copy(this);let l=1/s,h=1/r,d=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(e-t),d=2*s/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),g,v;if(o)g=s/(r-s),v=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),g,v;if(o)g=1/(r-s),v=r/(r-s);else if(a===2000)g=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var fs=new L,Fn=new De,hf=new L(0,0,0),uf=new L(1,1,1),_i=new L,Kr=new L,yn=new L,sh=new De,rh=new Ei;class Hn{constructor(t=0,e=0,n=0,i=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(pe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-pe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Ar{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var df=0,ah=new L,ps=new Ei,ni=new De,Qr=new L,tr=new L,ff=new L,pf=new Ei,oh=new L(1,0,0),lh=new L(0,1,0),ch=new L(0,0,1),hh={type:"added"},mf={type:"removed"},ms={type:"childadded",child:null},Po={type:"childremoved",child:null};class qe extends Si{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();let t=new L,e=new Hn,n=new Ei,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new le}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Qr.copy(t);else Qr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ni.lookAt(tr,Qr,this.up);else ni.lookAt(Qr,tr,this.up);if(this.quaternion.setFromRotationMatrix(ni),i)ni.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(ni),this.quaternion.premultiply(ps.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),ms.child=t,this.dispatchEvent(ms),ms.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),Po.child=t,this.dispatchEvent(Po),Po.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld);return t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let d=o[l];s(t.shapes,d)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),u=r(t.animations),g=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(d.length>0)n.shapes=d;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}}qe.DEFAULT_UP=new L(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new L,ii=new L,Lo=new L,si=new L,gs=new L,_s=new L,uh=new L,Do=new L,Uo=new L,No=new L,Fo=new Pe,Oo=new Pe,Bo=new Pe;class Mn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){On.subVectors(i,e),ii.subVectors(n,e),Lo.subVectors(t,e);let r=On.dot(On),a=On.dot(ii),o=On.dot(Lo),l=ii.dot(ii),h=ii.dot(Lo),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(l*o-a*h)*f,g=(r*h-a*o)*f;return s.set(1-u-g,g,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,si)===null)return!1;return si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,si)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,si.x),o.addScaledVector(r,si.y),o.addScaledVector(a,si.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return Fo.setScalar(0),Oo.setScalar(0),Bo.setScalar(0),Fo.fromBufferAttribute(t,e),Oo.fromBufferAttribute(t,n),Bo.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Fo,s.x),r.addScaledVector(Oo,s.y),r.addScaledVector(Bo,s.z),r}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),ii.subVectors(t,e),On.cross(ii).dot(i)<0?!0:!1}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),On.cross(ii).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;gs.subVectors(i,n),_s.subVectors(s,n),Do.subVectors(t,n);let o=gs.dot(Do),l=_s.dot(Do);if(o<=0&&l<=0)return e.copy(n);Uo.subVectors(t,i);let h=gs.dot(Uo),d=_s.dot(Uo);if(h>=0&&d<=h)return e.copy(i);let f=o*d-h*l;if(f<=0&&o>=0&&h<=0)return r=o/(o-h),e.copy(n).addScaledVector(gs,r);No.subVectors(t,s);let u=gs.dot(No),g=_s.dot(No);if(g>=0&&u<=g)return e.copy(s);let v=u*l-o*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(_s,a);let _=h*g-u*d;if(_<=0&&d-h>=0&&u-g>=0)return uh.subVectors(s,i),a=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(uh,a);let p=1/(_+v+f);return r=v*p,a=f*p,e.copy(n).addScaledVector(gs,r).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function zo(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=Gl(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=zo(r,s,t+0.3333333333333333),this.g=zo(r,s,t),this.b=zo(r,s,t-0.3333333333333333)}return ve.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Cu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ve.workingToColorSpace(an.copy(this),t),Math.round(pe(an.r*255,0,255))*65536+Math.round(pe(an.g*255,0,255))*256+Math.round(pe(an.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(an.copy(this),e);let{r:n,g:i,b:s}=an,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=h<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return t.h=o,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t="srgb"){ve.workingToColorSpace(an.copy(this),t);let{r:e,g:n,b:i}=an;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(jr);let n=lr(xi.h,jr.h,e),i=lr(xi.s,jr.s,e),s=lr(xi.l,jr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new te;te.NAMES=Cu;var gf=0;class Ti extends Si{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}class Ge extends Ti{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var We=new L,ta=new xt,_f=0;class bn{constructor(t,e,n=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=zn(n,this.array);return n}setComponent(t,e,n){if(this.normalized)n=Ce(n,this.array);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=zn(e,this.array);return e}setX(t,e){if(this.normalized)e=Ce(e,this.array);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=zn(e,this.array);return e}setY(t,e){if(this.normalized)e=Ce(e,this.array);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=zn(e,this.array);return e}setZ(t,e){if(this.normalized)e=Ce(e,this.array);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=zn(e,this.array);return e}setW(t,e){if(this.normalized)e=Ce(e,this.array);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=Ce(e,this.array),n=Ce(n,this.array);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),s=Ce(s,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Fa extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oa extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Be extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var xf=0,wn=new De,Ho=new qe,xs=new L,vn=new ki,er=new ki,Qe=new L;class pn extends Si{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Vl(t))?Oa:Fa)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new le().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Ho.lookAt(t),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ki;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(vn.setFromBufferAttribute(s),this.morphTargetsRelative)Qe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Qe);else this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new wr;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(er.setFromBufferAttribute(a),this.morphTargetsRelative)Qe.addVectors(vn.min,er.min),vn.expandByPoint(Qe),Qe.addVectors(vn.max,er.max),vn.expandByPoint(Qe);else vn.expandByPoint(er.min),vn.expandByPoint(er.max)}vn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Qe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Qe));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(Qe.fromBufferAttribute(a,l),o)xs.fromBufferAttribute(t,l),Qe.add(xs);i=Math.max(i,n.distanceToSquared(Qe))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let I=0;I<n.count;I++)a[I]=new L,o[I]=new L;let l=new L,h=new L,d=new L,f=new xt,u=new xt,g=new xt,v=new L,_=new L;function p(I,H,T){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,T),f.fromBufferAttribute(s,I),u.fromBufferAttribute(s,H),g.fromBufferAttribute(s,T),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let M=1/(u.x*g.y-g.x*u.y);if(!isFinite(M))return;v.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(M),_.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(M),a[I].add(v),a[H].add(v),a[T].add(v),o[I].add(_),o[H].add(_),o[T].add(_)}let m=this.groups;if(m.length===0)m=[{start:0,count:t.count}];for(let I=0,H=m.length;I<H;++I){let T=m[I],{start:M,count:C}=T;for(let k=M,V=M+C;k<V;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let D=new L,S=new L,w=new L,U=new L;function R(I){w.fromBufferAttribute(i,I),U.copy(w);let H=a[I];D.copy(H),D.sub(w.multiplyScalar(w.dot(H))).normalize(),S.crossVectors(U,H);let M=S.dot(o[I])<0?-1:1;r.setXYZW(I,D.x,D.y,D.z,M)}for(let I=0,H=m.length;I<H;++I){let T=m[I],{start:M,count:C}=T;for(let k=M,V=M+C;k<V;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new L,s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,d=new L;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),_=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),a.add(h),o.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:h,normalized:d}=a,f=new l.constructor(o.length*h),u=0,g=0;for(let v=0,_=o.length;v<_;v++){if(a.isInterleavedBufferAttribute)u=o[v]*a.data.stride+a.offset;else u=o[v]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new bn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new pn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);o.push(u)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}if(h.length>0)i[o]=h,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,h=r.length;l<h;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var dh=new De,Ui=new Na,ea=new wr,fh=new L,na=new L,ia=new L,sa=new L,ko=new L,ra=new L,ph=new L,aa=new L;class $t extends qe{constructor(t=new pn,e=new Ge){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ra.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let h=a[o],d=s[o];if(h===0)continue;if(ko.fromBufferAttribute(d,t),r)ra.addScaledVector(ko,h);else ra.addScaledVector(ko.sub(e),h)}e.add(ra)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ea.copy(n.boundingSphere),ea.applyMatrix4(s),Ui.copy(t.ray).recast(t.near),ea.containsPoint(Ui.origin)===!1){if(Ui.intersectSphere(ea,fh)===null)return;if(Ui.origin.distanceToSquared(fh)>(t.far-t.near)**2)return}if(dh.copy(s).invert(),Ui.copy(t.ray).applyMatrix4(dh),n.boundingBox!==null){if(Ui.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ui)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,{groups:f,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){let _=f[g],p=r[_.materialIndex],m=Math.max(_.start,u.start),D=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let S=m,w=D;S<w;S+=3){let U=a.getX(S),R=a.getX(S+1),I=a.getX(S+2);if(i=oa(this,p,t,n,l,h,d,U,R,I),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let _=g,p=v;_<p;_+=3){let m=a.getX(_),D=a.getX(_+1),S=a.getX(_+2);if(i=oa(this,r,t,n,l,h,d,m,D,S),i)i.faceIndex=Math.floor(_/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){let _=f[g],p=r[_.materialIndex],m=Math.max(_.start,u.start),D=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let S=m,w=D;S<w;S+=3){let U=S,R=S+1,I=S+2;if(i=oa(this,p,t,n,l,h,d,U,R,I),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=g,p=v;_<p;_+=3){let m=_,D=_+1,S=_+2;if(i=oa(this,r,t,n,l,h,d,m,D,S),i)i.faceIndex=Math.floor(_/3),e.push(i)}}}}function yf(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;aa.copy(o),aa.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(aa);if(h<n.near||h>n.far)return null;return{distance:h,point:aa.clone(),object:t}}function oa(t,e,n,i,s,r,a,o,l,h){t.getVertexPosition(o,na),t.getVertexPosition(l,ia),t.getVertexPosition(h,sa);let d=yf(t,e,n,i,na,ia,sa,ph);if(d){let f=new L;if(Mn.getBarycoord(ph,na,ia,sa,f),s)d.uv=Mn.getInterpolatedAttribute(s,o,l,h,f,new xt);if(r)d.uv1=Mn.getInterpolatedAttribute(r,o,l,h,f,new xt);if(a){if(d.normal=Mn.getInterpolatedAttribute(a,o,l,h,f,new L),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let u={a:o,b:l,c:h,normal:new L,materialIndex:0};Mn.getNormal(na,ia,sa,u.normal),d.face=u,d.barycoord=f}return d}class kn extends pn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(d,2));function g(v,_,p,m,D,S,w,U,R,I,H){let T=S/R,M=w/I,C=S/2,k=w/2,V=U/2,W=R+1,ot=I+1,J=0,ht=0,q=new L;for(let St=0;St<ot;St++){let bt=St*M-k;for(let Yt=0;Yt<W;Yt++){let ie=Yt*T-C;q[v]=ie*m,q[_]=bt*D,q[p]=V,l.push(q.x,q.y,q.z),q[v]=0,q[_]=0,q[p]=U>0?1:-1,h.push(q.x,q.y,q.z),d.push(Yt/R),d.push(1-St/I),J+=1}}for(let St=0;St<I;St++)for(let bt=0;bt<R;bt++){let Yt=f+bt+W*St,ie=f+bt+W*(St+1),we=f+(bt+1)+W*(St+1),ae=f+(bt+1)+W*St;o.push(Yt,ie,ae),o.push(ie,we,ae),ht+=6}a.addGroup(u,ht,H),u+=ht,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))e[n][i]=s.slice();else e[n][i]=s}}return e}function cn(t){let e={};for(let n=0;n<t.length;n++){let i=Gi(t[n]);for(let s in i)e[s]=i[s]}return e}function vf(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ql(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ve.workingColorSpace}var Iu={clone:Gi,merge:cn},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Ti{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}}class Ba extends qe{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var yi=new L,mh=new xt,gh=new xt;class on extends Ba{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(or*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}var ys=-90,vs=1;class Zl extends qe{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(ys,vs,t,e);i.layers=this.layers,this.add(i);let s=new on(ys,vs,t,e);s.layers=this.layers,this.add(s);let r=new on(ys,vs,t,e);r.layers=this.layers,this.add(r);let a=new on(ys,vs,t,e);a.layers=this.layers,this.add(a);let o=new on(ys,vs,t,e);o.layers=this.layers,this.add(o);let l=new on(ys,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,o),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class za extends ln{constructor(t=[],e=301,n,i,s,r,a,o,l,h){super(t,e,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jl extends li{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new za(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kn(5,5,5),s=new qn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;let r=new $t(i,s),a=e.minFilter;if(e.minFilter===1008)e.minFilter=1006;return new Zl(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class jt extends qe{constructor(){super();this.isGroup=!0,this.type="Group"}}var Sf={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let v of t.hand.values()){let _=e.getJointPose(v,n),p=this._getHandJoint(l,v);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=0.02,g=0.005;if(l.inputState.pinching&&f>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&f<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Sf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Cr{constructor(t,e=1,n=1000){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new Cr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ha extends qe{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){if(super.copy(t,e),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)e.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)e.object.backgroundIntensity=this.backgroundIntensity;if(e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)e.object.environmentIntensity=this.environmentIntensity;return e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $l{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Wn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Wn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var dn=new L;class dr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];if(this.normalized)n=zn(n,this.array);return n}setComponent(t,e,n){if(this.normalized)n=Ce(n,this.array);return this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){if(this.normalized)e=Ce(e,this.array);return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){if(this.normalized)e=Ce(e,this.array);return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){if(this.normalized)e=Ce(e,this.array);return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){if(this.normalized)e=Ce(e,this.array);return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];if(this.normalized)e=zn(e,this.array);return e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)e=zn(e,this.array);return e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)e=zn(e,this.array);return e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)e=zn(e,this.array);return e}setXY(t,e,n){if(t=t*this.data.stride+this.offset,this.normalized)e=Ce(e,this.array),n=Ce(n,this.array);return this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){if(t=t*this.data.stride+this.offset,this.normalized)e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),s=Ce(s,this.array);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class wi extends Ti{constructor(t){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Ms,nr=new L,bs=new L,Ss=new L,Es=new xt,ir=new xt,Pu=new De,la=new L,sr=new L,ca=new L,_h=new xt,Go=new xt,xh=new xt;class Zn extends qe{constructor(t=new wi){super();if(this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new pn;let e=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new $l(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new dr(n,3,0,!1)),Ms.setAttribute("uv",new dr(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new xt(0.5,0.5),this.count=1}raycast(t,e){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(bs.setFromMatrixScale(this.matrixWorld),Pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)bs.multiplyScalar(-Ss.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;ha(la.set(-0.5,-0.5,0),Ss,r,bs,i,s),ha(sr.set(0.5,-0.5,0),Ss,r,bs,i,s),ha(ca.set(0.5,0.5,0),Ss,r,bs,i,s),_h.set(0,0),Go.set(1,0),xh.set(1,1);let a=t.ray.intersectTriangle(la,sr,ca,!1,nr);if(a===null){if(ha(sr.set(-0.5,0.5,0),Ss,r,bs,i,s),Go.set(0,1),a=t.ray.intersectTriangle(la,ca,sr,!1,nr),a===null)return}let o=t.ray.origin.distanceTo(nr);if(o<t.near||o>t.far)return;e.push({distance:o,point:nr.clone(),uv:Mn.getInterpolation(nr,la,sr,ca,_h,Go,xh,new xt),face:null,object:this})}copy(t,e){if(super.copy(t,e),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function ha(t,e,n,i,s,r){if(Es.subVectors(t,n).addScalar(0.5).multiply(i),s!==void 0)ir.x=r*Es.x-s*Es.y,ir.y=s*Es.x+r*Es.y;else ir.copy(Es);t.copy(e),t.x+=ir.x,t.y+=ir.y,t.applyMatrix4(Pu)}var Vo=new L,Ef=new L,Tf=new le;class Bn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Vo.subVectors(n,e).cross(Ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vo),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let s=-(t.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tf.getNormalMatrix(t),i=this.coplanarPoint(Vo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ni=new wr,wf=new xt(0.5,0.5),ua=new L;class Ir{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,s=new Bn,r=new Bn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],d=s[5],f=s[6],u=s[7],g=s[8],v=s[9],_=s[10],p=s[11],m=s[12],D=s[13],S=s[14],w=s[15];if(i[0].setComponents(l-r,u-h,p-g,w-m).normalize(),i[1].setComponents(l+r,u+h,p+g,w+m).normalize(),i[2].setComponents(l+a,u+d,p+v,w+D).normalize(),i[3].setComponents(l-a,u-d,p-v,w-D).normalize(),n)i[4].setComponents(o,f,_,S).normalize(),i[5].setComponents(l-o,u-f,p-_,w-S).normalize();else if(i[4].setComponents(l-o,u-f,p-_,w-S).normalize(),e===2000)i[5].setComponents(l+o,u+f,p+_,w+S).normalize();else if(e===2001)i[5].setComponents(o,f,_,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){Ni.center.set(0,0,0);let e=wf.distanceTo(t.center);return Ni.radius=0.7071067811865476+e,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ua.x=i.normal.x>0?t.max.x:t.min.x,ua.y=i.normal.y>0?t.max.y:t.min.y,ua.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ai extends ln{constructor(t,e,n,i,s,r,a,o,l){super(t,e,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ka extends ln{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,h=1026,d=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);if(this.compareFunction!==null)e.compareFunction=this.compareFunction;return e}}class Ga extends ln{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vi extends pn{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],a=[],o=[],l=new L,h=new xt;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,o.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wi extends pn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],f=[],u=[],g=0,v=[],_=n/2,p=0;if(m(),r===!1){if(t>0)D(!0);if(e>0)D(!1)}this.setIndex(h),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(u,2));function m(){let S=new L,w=new L,U=0,R=(e-t)/n;for(let I=0;I<=s;I++){let H=[],T=I/s,M=T*(e-t)+t;for(let C=0;C<=i;C++){let k=C/i,V=k*o+a,W=Math.sin(V),ot=Math.cos(V);w.x=M*W,w.y=-T*n+_,w.z=M*ot,d.push(w.x,w.y,w.z),S.set(W,R,ot).normalize(),f.push(S.x,S.y,S.z),u.push(k,1-T),H.push(g++)}v.push(H)}for(let I=0;I<i;I++)for(let H=0;H<s;H++){let T=v[H][I],M=v[H+1][I],C=v[H+1][I+1],k=v[H][I+1];if(t>0||H!==0)h.push(T,M,k),U+=3;if(e>0||H!==s-1)h.push(M,C,k),U+=3}l.addGroup(p,U,0),p+=U}function D(S){let w=g,U=new xt,R=new L,I=0,H=S===!0?t:e,T=S===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,_*T,0),f.push(0,T,0),u.push(0.5,0.5),g++;let M=g;for(let C=0;C<=i;C++){let V=C/i*o+a,W=Math.cos(V),ot=Math.sin(V);R.x=H*ot,R.y=_*T,R.z=H*W,d.push(R.x,R.y,R.z),f.push(0,T,0),U.x=W*0.5+0.5,U.y=ot*0.5*T+0.5,u.push(U.x,U.y),g++}for(let C=0;C<i;C++){let k=w+C,V=M+C;if(S===!0)h.push(V,V+1,k);else h.push(V+1,V,k);I+=3}l.addGroup(p,I,S===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xi extends Wi{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Xi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let h=n[i],f=n[i+1]-h,u=(r-h)/f;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new xt:new L);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],s=[],r=[],a=new L,o=new De;for(let u=0;u<=t;u++){let g=u/t;i[u]=this.getTangentAt(g,new L)}s[0]=new L,r[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);if(h<=l)l=h,n.set(1,0,0);if(d<=l)l=d,n.set(0,1,0);if(f<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pe(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,g))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(pe(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)u=-u;for(let g=1;g<=t;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Pr extends Rn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new xt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=o-this.aX,u=l-this.aY;o=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kl extends Pr{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,d,f){let u=(a-r)/h-(o-r)/(h+d)+(o-a)/d,g=(o-a)/d-(l-a)/(d+f)+(l-o)/f;u*=d,g*=d,s(a,o,u,g)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var da=new L,Wo=new Ql,Xo=new Ql,Yo=new Ql;class jl extends Rn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,h;if(this.closed||a>0)l=i[(a-1)%s];else da.subVectors(i[0],i[1]).add(i[0]),l=da;let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s)h=i[(a+2)%s];else da.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=da;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(h),u);if(v<0.0001)v=1;if(g<0.0001)g=v;if(_<0.0001)_=v;Wo.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,v,_),Xo.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,v,_),Yo.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,v,_)}else if(this.curveType==="catmullrom")Wo.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Xo.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Yo.initCatmullRom(l.z,d.z,f.z,h.z,this.tension);return n.set(Wo.calc(o),Xo.calc(o),Yo.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yh(t,e,n,i,s){let r=(i-e)*0.5,a=(s-n)*0.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function Af(t,e){let n=1-t;return n*n*e}function Rf(t,e){return 2*(1-t)*t*e}function Cf(t,e){return t*t*e}function cr(t,e,n,i){return Af(t,e)+Rf(t,n)+Cf(t,i)}function If(t,e){let n=1-t;return n*n*n*e}function Pf(t,e){let n=1-t;return 3*n*n*t*e}function Lf(t,e){return 3*(1-t)*t*t*e}function Df(t,e){return t*t*t*e}function hr(t,e,n,i,s){return If(t,e)+Pf(t,n)+Lf(t,i)+Df(t,s)}class Va extends Rn{constructor(t=new xt,e=new xt,n=new xt,i=new xt){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new xt){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(hr(t,i.x,s.x,r.x,a.x),hr(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tc extends Rn{constructor(t=new L,e=new L,n=new L,i=new L){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(hr(t,i.x,s.x,r.x,a.x),hr(t,i.y,s.y,r.y,a.y),hr(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wa extends Rn{constructor(t=new xt,e=new xt){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ec extends Rn{constructor(t=new L,e=new L){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xa extends Rn{constructor(t=new xt,e=new xt,n=new xt){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(cr(t,i.x,s.x,r.x),cr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nc extends Rn{constructor(t=new L,e=new L,n=new L){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(cr(t,i.x,s.x,r.x),cr(t,i.y,s.y,r.y),cr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ya extends Rn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(yh(a,o.x,l.x,h.x,d.x),yh(a,o.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new xt().fromArray(i))}return this}}var Jo=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:jl,CubicBezierCurve:Va,CubicBezierCurve3:tc,EllipseCurve:Pr,LineCurve:Wa,LineCurve3:ec,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:nc,SplineCurve:Ya});class ic extends Rn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let h=o[l];if(n&&n.equals(h))continue;e.push(h),n=h}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Jo[i.type]().fromJSON(i))}return this}}class ga extends ic{constructor(t){super();if(this.type="Path",this.currentPoint=new xt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wa(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Xa(this.currentPoint.clone(),new xt(t,e),new xt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new Va(this.currentPoint.clone(),new xt(t,e),new xt(n,i),new xt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new Pr(t,e,n,i,s,r,a,o);if(this.curves.length>0){let d=l.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Lr extends ga{constructor(t){super(t);this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ga().fromJSON(i))}return this}}function Uf(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Lu(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i)r=zf(t,e,r,n);if(t.length>80*n){o=1/0,l=1/0;let d=-1/0,f=-1/0;for(let u=n;u<s;u+=n){let g=t[u],v=t[u+1];if(g<o)o=g;if(v<l)l=v;if(g>d)d=g;if(v>f)f=v}h=Math.max(d-o,f-l),h=h!==0?32767/h:0}return fr(r,a,n,o,l,h,0),a}function Lu(t,e,n,i,s){let r;if(s===$f(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=vh(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=vh(a/i|0,t[a],t[a+1],r);if(r&&Rs(r,r.next))mr(r),r=r.next;return r}function Oi(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Rs(n,n.next)||Oe(n.prev,n,n.next)===0)){if(mr(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function fr(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)Wf(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,h=t.next;if(r?Ff(t,i,s,r):Nf(t)){e.push(l.i,t.i,h.i),mr(t),t=h.next,o=h.next;continue}if(t=h,t===o){if(!a)fr(Oi(t),e,n,i,s,r,1);else if(a===1)t=Of(Oi(t),e),fr(t,e,n,i,s,r,2);else if(a===2)Bf(t,e,n,i,s,r);break}}}function Nf(t){let e=t.prev,n=t,i=t.next;if(Oe(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,h=i.y,d=Math.min(s,r,a),f=Math.min(o,l,h),u=Math.max(s,r,a),g=Math.max(o,l,h),v=i.next;while(v!==e){if(v.x>=d&&v.x<=u&&v.y>=f&&v.y<=g&&ar(s,o,r,l,a,h,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ff(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,d=s.y,f=r.y,u=a.y,g=Math.min(o,l,h),v=Math.min(d,f,u),_=Math.max(o,l,h),p=Math.max(d,f,u),m=$o(g,v,e,n,i),D=$o(_,p,e,n,i),{prevZ:S,nextZ:w}=t;while(S&&S.z>=m&&w&&w.z<=D){if(S.x>=g&&S.x<=_&&S.y>=v&&S.y<=p&&S!==s&&S!==a&&ar(o,d,l,f,h,u,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,w.x>=g&&w.x<=_&&w.y>=v&&w.y<=p&&w!==s&&w!==a&&ar(o,d,l,f,h,u,w.x,w.y)&&Oe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(S&&S.z>=m){if(S.x>=g&&S.x<=_&&S.y>=v&&S.y<=p&&S!==s&&S!==a&&ar(o,d,l,f,h,u,S.x,S.y)&&Oe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(w&&w.z<=D){if(w.x>=g&&w.x<=_&&w.y>=v&&w.y<=p&&w!==s&&w!==a&&ar(o,d,l,f,h,u,w.x,w.y)&&Oe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Of(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Rs(i,s)&&Uu(i,n,n.next,s)&&pr(i,s)&&pr(s,i))e.push(i.i,n.i,s.i),mr(n),mr(n.next),n=t=s;n=n.next}while(n!==t);return Oi(n)}function Bf(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&qf(a,o)){let l=Nu(a,o);a=Oi(a,a.next),l=Oi(l,l.next),fr(a,e,n,i,s,r,0),fr(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function zf(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,h=Lu(t,o,l,i,!1);if(h===h.next)h.steiner=!0;s.push(Yf(h))}s.sort(Hf);for(let r=0;r<s.length;r++)n=kf(s[r],n);return n}function Hf(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function kf(t,e){let n=Gf(t,e);if(!n)return e;let i=Nu(n,t);return Oi(i,i.next),Oi(n,n.next)}function Gf(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(Rs(t,n))return n;do{if(Rs(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r){if(r=f,a=n.x<n.next.x?n:n.next,f===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,h=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Du(s<h?i:r,s,l,h,s<h?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(pr(n,t)&&(f<d||f===d&&(n.x>a.x||n.x===a.x&&Vf(a,n))))a=n,d=f}n=n.next}while(n!==o);return a}function Vf(t,e){return Oe(t.prev,t,e.prev)<0&&Oe(e.next,t,t.next)<0}function Wf(t,e,n,i){let s=t;do{if(s.z===0)s.z=$o(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Xf(s)}function Xf(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let h=0;h<n;h++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function $o(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Yf(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Du(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function ar(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&Du(t,e,n,i,s,r,a,o)}function qf(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Zf(t,e)&&(pr(t,e)&&pr(e,t)&&Jf(t,e)&&(Oe(t.prev,t,e.prev)||Oe(t,e.prev,e))||Rs(t,e)&&Oe(t.prev,t,t.next)>0&&Oe(e.prev,e,e.next)>0)}function Oe(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Rs(t,e){return t.x===e.x&&t.y===e.y}function Uu(t,e,n,i){let s=pa(Oe(t,e,n)),r=pa(Oe(t,e,i)),a=pa(Oe(n,i,t)),o=pa(Oe(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&fa(t,n,e))return!0;if(r===0&&fa(t,i,e))return!0;if(a===0&&fa(n,t,i))return!0;if(o===0&&fa(n,e,i))return!0;return!1}function fa(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function pa(t){return t>0?1:t<0?-1:0}function Zf(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Uu(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function pr(t,e){return Oe(t.prev,t,t.next)<0?Oe(t,e,t.next)>=0&&Oe(t,t.prev,e)>=0:Oe(t,e,t.prev)<0||Oe(t,t.next,e)<0}function Jf(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Nu(t,e){let n=Ko(t.i,t.x,t.y),i=Ko(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function vh(t,e,n,i){let s=Ko(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function mr(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Ko(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $f(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class Fu{static triangulate(t,e,n=2){return Uf(t,e,n)}}class Fi{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Fi.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Mh(t),bh(n,t);let r=t.length;e.forEach(Mh);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,bh(n,e[o]);let a=Fu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Mh(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function bh(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Fs extends pn{constructor(t=new Lr([new xt(0.5,0.5),new xt(-0.5,0.5),new xt(-0.5,-0.5),new xt(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,g=e.bevelSize!==void 0?e.bevelSize:u-0.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,m=e.UVGenerator!==void 0?e.UVGenerator:Kf,D,S=!1,w,U,R,I;if(p)D=p.getSpacedPoints(h),S=!0,f=!1,w=p.computeFrenetFrames(h,!1),U=new L,R=new L,I=new L;if(!f)_=0,u=0,g=0,v=0;let H=a.extractPoints(l),{shape:T,holes:M}=H;if(!Fi.isClockWise(T)){T=T.reverse();for(let lt=0,tt=M.length;lt<tt;lt++){let et=M[lt];if(Fi.isClockWise(et))M[lt]=et.reverse()}}function k(lt){let it=lt[0];for(let yt=1;yt<=lt.length;yt++){let gt=yt%lt.length,ft=lt[gt],re=ft.x-it.x,Kt=ft.y-it.y,oe=re*re+Kt*Kt,A=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(it.x),Math.abs(it.y)),y=0.000000000000000000010000000000000001*A*A;if(oe<=y){lt.splice(gt,1),yt--;continue}it=ft}}k(T),M.forEach(k);let V=M.length,W=T;for(let lt=0;lt<V;lt++){let tt=M[lt];T=T.concat(tt)}function ot(lt,tt,et){if(!tt)console.error("THREE.ExtrudeGeometry: vec does not exist");return lt.clone().addScaledVector(tt,et)}let J=T.length;function ht(lt,tt,et){let it,yt,gt,ft=lt.x-tt.x,re=lt.y-tt.y,Kt=et.x-lt.x,oe=et.y-lt.y,A=ft*ft+re*re,y=ft*oe-re*Kt;if(Math.abs(y)>Number.EPSILON){let O=Math.sqrt(A),nt=Math.sqrt(Kt*Kt+oe*oe),ct=tt.x-re/O,K=tt.y+ft/O,Pt=et.x-oe/nt,_t=et.y+Kt/nt,Nt=((Pt-ct)*oe-(_t-K)*Kt)/(ft*oe-re*Kt);it=ct+ft*Nt-lt.x,yt=K+re*Nt-lt.y;let Wt=it*it+yt*yt;if(Wt<=2)return new xt(it,yt);else gt=Math.sqrt(Wt/2)}else{let O=!1;if(ft>Number.EPSILON){if(Kt>Number.EPSILON)O=!0}else if(ft<-Number.EPSILON){if(Kt<-Number.EPSILON)O=!0}else if(Math.sign(re)===Math.sign(oe))O=!0;if(O)it=-re,yt=ft,gt=Math.sqrt(A);else it=ft,yt=re,gt=Math.sqrt(A/2)}return new xt(it/gt,yt/gt)}let q=[];for(let lt=0,tt=W.length,et=tt-1,it=lt+1;lt<tt;lt++,et++,it++){if(et===tt)et=0;if(it===tt)it=0;q[lt]=ht(W[lt],W[et],W[it])}let St=[],bt,Yt=q.concat();for(let lt=0,tt=V;lt<tt;lt++){let et=M[lt];bt=[];for(let it=0,yt=et.length,gt=yt-1,ft=it+1;it<yt;it++,gt++,ft++){if(gt===yt)gt=0;if(ft===yt)ft=0;bt[it]=ht(et[it],et[gt],et[ft])}St.push(bt),Yt=Yt.concat(bt)}let ie;if(_===0)ie=Fi.triangulateShape(W,M);else{let lt=[],tt=[];for(let et=0;et<_;et++){let it=et/_,yt=u*Math.cos(it*Math.PI/2),gt=g*Math.sin(it*Math.PI/2)+v;for(let ft=0,re=W.length;ft<re;ft++){let Kt=ot(W[ft],q[ft],gt);if(Lt(Kt.x,Kt.y,-yt),it===0)lt.push(Kt)}for(let ft=0,re=V;ft<re;ft++){let Kt=M[ft];bt=St[ft];let oe=[];for(let A=0,y=Kt.length;A<y;A++){let O=ot(Kt[A],bt[A],gt);if(Lt(O.x,O.y,-yt),it===0)oe.push(O)}if(it===0)tt.push(oe)}}ie=Fi.triangulateShape(lt,tt)}let we=ie.length,ae=g+v;for(let lt=0;lt<J;lt++){let tt=f?ot(T[lt],Yt[lt],ae):T[lt];if(!S)Lt(tt.x,tt.y,0);else R.copy(w.normals[0]).multiplyScalar(tt.x),U.copy(w.binormals[0]).multiplyScalar(tt.y),I.copy(D[0]).add(R).add(U),Lt(I.x,I.y,I.z)}for(let lt=1;lt<=h;lt++)for(let tt=0;tt<J;tt++){let et=f?ot(T[tt],Yt[tt],ae):T[tt];if(!S)Lt(et.x,et.y,d/h*lt);else R.copy(w.normals[lt]).multiplyScalar(et.x),U.copy(w.binormals[lt]).multiplyScalar(et.y),I.copy(D[lt]).add(R).add(U),Lt(I.x,I.y,I.z)}for(let lt=_-1;lt>=0;lt--){let tt=lt/_,et=u*Math.cos(tt*Math.PI/2),it=g*Math.sin(tt*Math.PI/2)+v;for(let yt=0,gt=W.length;yt<gt;yt++){let ft=ot(W[yt],q[yt],it);Lt(ft.x,ft.y,d+et)}for(let yt=0,gt=M.length;yt<gt;yt++){let ft=M[yt];bt=St[yt];for(let re=0,Kt=ft.length;re<Kt;re++){let oe=ot(ft[re],bt[re],it);if(!S)Lt(oe.x,oe.y,d+et);else Lt(oe.x,oe.y+D[h-1].y,D[h-1].x+et)}}}rt(),Tt();function rt(){let lt=i.length/3;if(f){let tt=0,et=J*tt;for(let it=0;it<we;it++){let yt=ie[it];Vt(yt[2]+et,yt[1]+et,yt[0]+et)}tt=h+_*2,et=J*tt;for(let it=0;it<we;it++){let yt=ie[it];Vt(yt[0]+et,yt[1]+et,yt[2]+et)}}else{for(let tt=0;tt<we;tt++){let et=ie[tt];Vt(et[2],et[1],et[0])}for(let tt=0;tt<we;tt++){let et=ie[tt];Vt(et[0]+J*h,et[1]+J*h,et[2]+J*h)}}n.addGroup(lt,i.length/3-lt,0)}function Tt(){let lt=i.length/3,tt=0;Mt(W,tt),tt+=W.length;for(let et=0,it=M.length;et<it;et++){let yt=M[et];Mt(yt,tt),tt+=yt.length}n.addGroup(lt,i.length/3-lt,1)}function Mt(lt,tt){let et=lt.length;while(--et>=0){let it=et,yt=et-1;if(yt<0)yt=lt.length-1;for(let gt=0,ft=h+_*2;gt<ft;gt++){let re=J*gt,Kt=J*(gt+1),oe=tt+it+re,A=tt+yt+re,y=tt+yt+Kt,O=tt+it+Kt;ee(oe,A,y,O)}}}function Lt(lt,tt,et){o.push(lt),o.push(tt),o.push(et)}function Vt(lt,tt,et){Me(lt),Me(tt),Me(et);let it=i.length/3,yt=m.generateTopUV(n,i,it-3,it-2,it-1);P(yt[0]),P(yt[1]),P(yt[2])}function ee(lt,tt,et,it){Me(lt),Me(tt),Me(it),Me(tt),Me(et),Me(it);let yt=i.length/3,gt=m.generateSideWallUV(n,i,yt-6,yt-3,yt-2,yt-1);P(gt[0]),P(gt[1]),P(gt[3]),P(gt[1]),P(gt[2]),P(gt[3])}function Me(lt){i.push(o[lt*3+0]),i.push(o[lt*3+1]),i.push(o[lt*3+2])}function P(lt){s.push(lt.x),s.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qf(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Jo[i.type]().fromJSON(i);return new Fs(n,t.options)}}var Kf={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],d=e[s*3+1];return[new xt(r,a),new xt(o,l),new xt(h,d)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],h=e[i*3],d=e[i*3+1],f=e[i*3+2],u=e[s*3],g=e[s*3+1],v=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];if(Math.abs(o-d)<Math.abs(a-h))return[new xt(a,1-l),new xt(h,1-f),new xt(u,1-v),new xt(_,1-m)];else return[new xt(o,1-l),new xt(d,1-f),new xt(g,1-v),new xt(p,1-m)]}};function Qf(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Xe extends pn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,d=t/a,f=e/o,u=[],g=[],v=[],_=[];for(let p=0;p<h;p++){let m=p*f-r;for(let D=0;D<l;D++){let S=D*d-s;g.push(S,-m,0),v.push(0,0,1),_.push(D/a),_.push(1-p/o)}}for(let p=0;p<o;p++)for(let m=0;m<a;m++){let D=m+l*p,S=m+l*(p+1),w=m+1+l*(p+1),U=m+1+l*p;u.push(D,S,U),u.push(S,w,U)}this.setIndex(u),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yi extends pn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,h=[],d=new L,f=new L,u=[],g=[],v=[],_=[];for(let p=0;p<=n;p++){let m=[],D=p/n,S=0;if(p===0&&r===0)S=0.5/e;else if(p===n&&o===Math.PI)S=-0.5/e;for(let w=0;w<=e;w++){let U=w/e;d.x=-t*Math.cos(i+U*s)*Math.sin(r+D*a),d.y=t*Math.cos(r+D*a),d.z=t*Math.sin(i+U*s)*Math.sin(r+D*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),_.push(U+S,1-D),m.push(l++)}h.push(m)}for(let p=0;p<n;p++)for(let m=0;m<e;m++){let D=h[p][m+1],S=h[p][m],w=h[p+1][m],U=h[p+1][m+1];if(p!==0||r>0)u.push(D,S,U);if(p!==n-1||o<Math.PI)u.push(S,w,U)}this.setIndex(u),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ri extends pn{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],o=[],l=[],h=new L,d=new L,f=new L;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){let v=g/i*s,_=u/n*Math.PI*2;d.x=(t+e*Math.cos(_))*Math.cos(v),d.y=(t+e*Math.cos(_))*Math.sin(v),d.z=e*Math.sin(_),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),o.push(f.x,f.y,f.z),l.push(g/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){let v=(i+1)*u+g-1,_=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,m=(i+1)*u+g;r.push(v,_,m),r.push(_,p,m)}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Gn extends Ti{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sc extends Ti{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rc extends Ti{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ma(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function jf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}class Os{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class ac extends Os{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),v=g*g,_=v*g,p=-f*_+2*f*v-f*g,m=(1+f)*_+(-1.5-2*f)*v+(-0.5+f)*g+1,D=(-1-u)*_+(1.5+u)*v+0.5*g,S=u*_-u*v;for(let w=0;w!==a;++w)s[w]=p*r[h+w]+m*r[l+w]+D*r[o+w]+S*r[d+w];return s}}class oc extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)s[f]=r[l+f]*d+r[o+f]*h;return s}}class lc extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Cn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ma(e,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ma(t.times,Array),values:ma(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(jf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(!i){let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[u+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let d=a*n,f=r*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=2301;class qi extends Cn{constructor(t,e,n){super(t,e,n)}}qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=2300;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;class cc extends Cn{constructor(t,e,n,i){super(t,e,n,i)}}cc.prototype.ValueTypeName="color";class hc extends Cn{constructor(t,e,n,i){super(t,e,n,i)}}hc.prototype.ValueTypeName="number";class uc extends Os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ei.slerpFlat(s,0,r,l-a,r,l,o);return s}}class qa extends Cn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}}qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;class Zi extends Cn{constructor(t,e,n){super(t,e,n)}}Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=2300;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;class dc extends Cn{constructor(t,e,n,i){super(t,e,n,i)}}dc.prototype.ValueTypeName="vector";class fc{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global)u.lastIndex=0;if(u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Ou=new fc;class pc{constructor(t){this.manager=t!==void 0?t:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}pc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Dr extends qe{constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);if(e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0)e.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)e.object.distance=this.distance;if(this.angle!==void 0)e.object.angle=this.angle;if(this.decay!==void 0)e.object.decay=this.decay;if(this.penumbra!==void 0)e.object.penumbra=this.penumbra;if(this.shadow!==void 0)e.object.shadow=this.shadow.toJSON();if(this.target!==void 0)e.object.target=this.target.uuid;return e}}class Za extends Dr{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}var qo=new De,Sh=new L,Eh=new L;class mc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;if(Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo,e.coordinateSystem,e.reversedDepth),e.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Th=new De,rr=new L,Zo=new L;class Bu extends mc{constructor(){super(new on(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(rr),Zo.copy(n.position),Zo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zo),n.updateMatrixWorld(),i.makeTranslation(-rr.x,-rr.y,-rr.z),Th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th,n.coordinateSystem,n.reversedDepth)}}class Ur extends Dr{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ja extends Ba{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class zu extends mc{constructor(){super(new Ja(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Nr extends Dr{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gc extends on{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class $a{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1000,this.oldTime=e,this.elapsedTime+=t}return t}}var _c="\\[\\]\\.:\\/",tp=new RegExp("["+_c+"]","g"),xc="[^"+_c+"]",ep="[^"+_c.replace("\\.","")+"]",np=/((?:WC+[\/:])*)/.source.replace("WC",xc),ip=/(WCOD+)?/.source.replace("WCOD",ep),sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),ap=new RegExp("^"+np+ip+sp+rp+"$"),op=["material","materials","bones","map"];class Hu{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ie{constructor(t,e,n){this.path=e,this.parsedPath=n||Ie.parseTrackName(e),this.node=Ie.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ie(t,e,n);else return new Ie.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tp,"")}static parseTrackName(t){let e=ap.exec(t);if(e===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(op.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ie.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ie.Composite=Hu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var wh=new De;class Ka{constructor(t,e,n=0,i=1/0){this.ray=new Na(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wh),this}intersectObject(t,e=!0,n=[]){return Qo(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Qo(t[i],this,n,e);return n.sort(Ah),n}}function Ah(t,e){return t.distance-e.distance}function Qo(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)Qo(r[a],e,n,!0)}}function yc(t,e,n,i){let s=lp(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lp(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function hd(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){if(e===!0)return;if(n===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function cp(t){let e=new WeakMap;function n(o,l){let{array:h,usage:d}=o,f=h.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,h,d),o.onUploadCallback();let g;if(h instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=t.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)g=t.HALF_FLOAT;else g=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=t.SHORT;else if(h instanceof Uint32Array)g=t.UNSIGNED_INT;else if(h instanceof Int32Array)g=t.INT;else if(h instanceof Int8Array)g=t.BYTE;else if(h instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,h){let{array:d,updateRanges:f}=l;if(t.bindBuffer(h,o),f.length===0)t.bufferSubData(h,0,d);else{f.sort((g,v)=>g.start-v.start);let u=0;for(let g=1;g<f.length;g++){let v=f[u],_=f[g];if(_.start<=v.start+v.count+1)v.count=Math.max(v.count,_.start+_.count-v.start);else++u,f[u]=_}f.length=u+1;for(let g=0,v=f.length;g<v;g++){let _=f[g];t.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let d=e.get(o);if(!d||d.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Np=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,nm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`;var w0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,A0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,I0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P0=`#define PHONG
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
}`,L0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,D0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,N0=`#define TOON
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
}`,F0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,H0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,k0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:fp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:_p,batching_pars_vertex:xp,batching_vertex:yp,begin_vertex:vp,beginnormal_vertex:Mp,bsdfs:bp,iridescence_fragment:Sp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Rp,color_fragment:Cp,color_pars_fragment:Ip,color_pars_vertex:Pp,color_vertex:Lp,common:Dp,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Np,displacementmap_pars_vertex:Fp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:Hp,colorspace_pars_fragment:kp,envmap_fragment:Gp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:nm,envmap_vertex:Yp,fog_vertex:qp,fog_pars_vertex:Zp,fog_fragment:Jp,fog_pars_fragment:$p,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:Qp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:tm,lights_pars_begin:em,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:am,lights_physical_fragment:om,lights_physical_pars_fragment:lm,lights_fragment_begin:cm,lights_fragment_maps:hm,lights_fragment_end:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:_m,map_particle_fragment:xm,map_particle_pars_fragment:ym,metalnessmap_fragment:vm,metalnessmap_pars_fragment:Mm,morphinstance_vertex:bm,morphcolor_vertex:Sm,morphnormal_vertex:Em,morphtarget_pars_vertex:Tm,morphtarget_vertex:wm,normal_fragment_begin:Am,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Im,normal_vertex:Pm,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Fm,opaque_fragment:Om,packing:Bm,premultiplied_alpha_fragment:zm,project_vertex:Hm,dithering_fragment:km,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:Ym,shadowmap_vertex:qm,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:$m,skinning_vertex:Km,skinnormal_vertex:Qm,specularmap_fragment:jm,specularmap_pars_fragment:t0,tonemapping_fragment:e0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:o0,worldpos_vertex:l0,background_vert:c0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distanceRGBA_vert:_0,distanceRGBA_frag:x0,equirect_vert:y0,equirect_frag:v0,linedashed_vert:M0,linedashed_frag:b0,meshbasic_vert:S0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:w0,meshmatcap_vert:A0,meshmatcap_frag:R0,meshnormal_vert:C0,meshnormal_frag:I0,meshphong_vert:P0,meshphong_frag:L0,meshphysical_vert:D0,meshphysical_frag:U0,meshtoon_vert:N0,meshtoon_frag:F0,points_vert:O0,points_frag:B0,shadow_vert:z0,shadow_frag:H0,sprite_vert:k0,sprite_frag:G0},Ct={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new xt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:cn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:cn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:cn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:cn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:cn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:cn([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:cn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:cn([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:cn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:cn([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:cn([Ct.common,Ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:cn([Ct.lights,Ct.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Qa={r:0,b:0,g:0},Ji=new Hn,V0=new De;function W0(t,e,n,i,s,r,a){let o=new te(0),l=r===!0?0:1,h,d,f=null,u=0,g=null;function v(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture)w=(S.backgroundBlurriness>0?n:e).get(w);return w}function _(S){let w=!1,U=v(S);if(U===null)m(o,l);else if(U&&U.isColor)m(U,1),w=!0;let R=t.xr.getEnvironmentBlendMode();if(R==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(R==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||w)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function p(S,w){let U=v(w);if(U&&(U.isCubeTexture||U.mapping===xr)){if(d===void 0)d=new $t(new kn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Gi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,I,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d);if(Ji.copy(w.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1)Ji.y*=-1,Ji.z*=-1;if(d.material.uniforms.envMap.value=U,d.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(Ji)),d.material.toneMapped=ve.getTransfer(U.colorSpace)!==Ue,f!==U||u!==U.version||g!==t.toneMapping)d.material.needsUpdate=!0,f=U,u=U.version,g=t.toneMapping;d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)}else if(U&&U.isTexture){if(h===void 0)h=new $t(new Xe(2,2),new qn({name:"BackgroundMaterial",uniforms:Gi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=U,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=ve.getTransfer(U.colorSpace)!==Ue,U.matrixAutoUpdate===!0)U.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(U.matrix),f!==U||u!==U.version||g!==t.toneMapping)h.material.needsUpdate=!0,f=U,u=U.version,g=t.toneMapping;h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)}}function m(S,w){S.getRGB(Qa,ql(t)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,w,a)}function D(){if(d!==void 0)d.geometry.dispose(),d.material.dispose(),d=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),l=w,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:_,addToRenderList:p,dispose:D}}function X0(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,C,k,V,W){let ot=!1,J=f(V,k,C);if(r!==J)r=J,h(r.object);if(ot=g(M,V,k,W),ot)v(M,V,k,W);if(W!==null)e.update(W,t.ELEMENT_ARRAY_BUFFER);if(ot||a){if(a=!1,w(M,C,k,V),W!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer)}}function l(){return t.createVertexArray()}function h(M){return t.bindVertexArray(M)}function d(M){return t.deleteVertexArray(M)}function f(M,C,k){let V=k.wireframe===!0,W=i[M.id];if(W===void 0)W={},i[M.id]=W;let ot=W[C.id];if(ot===void 0)ot={},W[C.id]=ot;let J=ot[V];if(J===void 0)J=u(l()),ot[V]=J;return J}function u(M){let C=[],k=[],V=[];for(let W=0;W<n;W++)C[W]=0,k[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:V,object:M,attributes:{},index:null}}function g(M,C,k,V){let W=r.attributes,ot=C.attributes,J=0,ht=k.getAttributes();for(let q in ht)if(ht[q].location>=0){let bt=W[q],Yt=ot[q];if(Yt===void 0){if(q==="instanceMatrix"&&M.instanceMatrix)Yt=M.instanceMatrix;if(q==="instanceColor"&&M.instanceColor)Yt=M.instanceColor}if(bt===void 0)return!0;if(bt.attribute!==Yt)return!0;if(Yt&&bt.data!==Yt.data)return!0;J++}if(r.attributesNum!==J)return!0;if(r.index!==V)return!0;return!1}function v(M,C,k,V){let W={},ot=C.attributes,J=0,ht=k.getAttributes();for(let q in ht)if(ht[q].location>=0){let bt=ot[q];if(bt===void 0){if(q==="instanceMatrix"&&M.instanceMatrix)bt=M.instanceMatrix;if(q==="instanceColor"&&M.instanceColor)bt=M.instanceColor}let Yt={};if(Yt.attribute=bt,bt&&bt.data)Yt.data=bt.data;W[q]=Yt,J++}r.attributes=W,r.attributesNum=J,r.index=V}function _(){let M=r.newAttributes;for(let C=0,k=M.length;C<k;C++)M[C]=0}function p(M){m(M,0)}function m(M,C){let k=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;if(k[M]=1,V[M]===0)t.enableVertexAttribArray(M),V[M]=1;if(W[M]!==C)t.vertexAttribDivisor(M,C),W[M]=C}function D(){let M=r.newAttributes,C=r.enabledAttributes;for(let k=0,V=C.length;k<V;k++)if(C[k]!==M[k])t.disableVertexAttribArray(k),C[k]=0}function S(M,C,k,V,W,ot,J){if(J===!0)t.vertexAttribIPointer(M,C,k,W,ot);else t.vertexAttribPointer(M,C,k,V,W,ot)}function w(M,C,k,V){_();let W=V.attributes,ot=k.getAttributes(),J=C.defaultAttributeValues;for(let ht in ot){let q=ot[ht];if(q.location>=0){let St=W[ht];if(St===void 0){if(ht==="instanceMatrix"&&M.instanceMatrix)St=M.instanceMatrix;if(ht==="instanceColor"&&M.instanceColor)St=M.instanceColor}if(St!==void 0){let bt=St.normalized,Yt=St.itemSize,ie=e.get(St);if(ie===void 0)continue;let{buffer:we,type:ae,bytesPerElement:rt}=ie,Tt=ae===t.INT||ae===t.UNSIGNED_INT||St.gpuType===sl;if(St.isInterleavedBufferAttribute){let Mt=St.data,Lt=Mt.stride,Vt=St.offset;if(Mt.isInstancedInterleavedBuffer){for(let ee=0;ee<q.locationSize;ee++)m(q.location+ee,Mt.meshPerAttribute);if(M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=Mt.meshPerAttribute*Mt.count}else for(let ee=0;ee<q.locationSize;ee++)p(q.location+ee);t.bindBuffer(t.ARRAY_BUFFER,we);for(let ee=0;ee<q.locationSize;ee++)S(q.location+ee,Yt/q.locationSize,ae,bt,Lt*rt,(Vt+Yt/q.locationSize*ee)*rt,Tt)}else{if(St.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)m(q.location+Mt,St.meshPerAttribute);if(M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0)V._maxInstanceCount=St.meshPerAttribute*St.count}else for(let Mt=0;Mt<q.locationSize;Mt++)p(q.location+Mt);t.bindBuffer(t.ARRAY_BUFFER,we);for(let Mt=0;Mt<q.locationSize;Mt++)S(q.location+Mt,Yt/q.locationSize,ae,bt,Yt*rt,Yt/q.locationSize*Mt*rt,Tt)}}else if(J!==void 0){let bt=J[ht];if(bt!==void 0)switch(bt.length){case 2:t.vertexAttrib2fv(q.location,bt);break;case 3:t.vertexAttrib3fv(q.location,bt);break;case 4:t.vertexAttrib4fv(q.location,bt);break;default:t.vertexAttrib1fv(q.location,bt)}}}}D()}function U(){H();for(let M in i){let C=i[M];for(let k in C){let V=C[k];for(let W in V)d(V[W].object),delete V[W];delete C[k]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let k in C){let V=C[k];for(let W in V)d(V[W].object),delete V[W];delete C[k]}delete i[M.id]}function I(M){for(let C in i){let k=i[C];if(k[M.id]===void 0)continue;let V=k[M.id];for(let W in V)d(V[W].object),delete V[W];delete k[M.id]}}function H(){if(T(),a=!0,r===s)return;r=s,h(r.object)}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:T,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:p,disableUnusedAttributes:D}}function Y0(t,e,n){let i;function s(h){i=h}function r(h,d){t.drawArrays(i,h,d),n.update(d,i,1)}function a(h,d,f){if(f===0)return;t.drawArraysInstanced(i,h,d,f),n.update(d,i,f)}function o(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v];n.update(g,i,1)}function l(h,d,f,u){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<h.length;v++)a(h[v],d[v],u[v]);else{g.multiDrawArraysInstancedWEBGL(i,h,0,d,0,u,0,f);let v=0;for(let _=0;_<f;_++)v+=d[_]*u[_];n.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function q0(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){if(I!==Yn&&i.convert(I)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(I){let H=I===br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(I!==Mi&&i.convert(I)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==bi&&!H)return!1;return!0}function l(I){if(I==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",d=l(h);if(d!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d;let f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),D=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),U=v>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:D,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:U,maxSamples:R}}function Z0(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Bn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||i!==0||s;return s=u,i=f.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=d(f,u,0)},this.setState=function(f,u,g){let{clippingPlanes:v,clipIntersection:_,clipShadows:p}=f,m=t.get(f);if(!s||v===null||v.length===0||r&&!p)if(r)d(null);else h();else{let D=r?0:i,S=D*4,w=m.clippingState||null;l.value=w,w=d(v,u,S,g);for(let U=0;U!==S;++U)w[U]=n[U];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=D}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function d(f,u,g,v){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,v!==!0||p===null){let m=g+_*4,D=u.matrixWorldInverse;if(o.getNormalMatrix(D),p===null||p.length<m)p=new Float32Array(m);for(let S=0,w=g;S!==_;++S,w+=4)a.copy(f[S]).applyMatrix4(D,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function J0(t){let e=new WeakMap;function n(a,o){if(o===wa)a.mapping=Ps;else if(o===Aa)a.mapping=Bi;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===wa||o===Aa)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Jl(l.height);return h.fromEquirectangularTexture(t,a),e.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);if(l!==void 0)e.delete(o),l.dispose()}function r(){e=new WeakMap}return{get:i,dispose:r}}var zs=4,ku=[0.125,0.215,0.35,0.446,0.526,0.582],Qi=20,vc=new Ja,Gu=new te,Mc=null,bc=0,Sc=0,Ec=!1,Ki=(1+Math.sqrt(5))/2,Bs=1/Ki,Vu=[new L(-Ki,Bs,0),new L(Ki,Bs,0),new L(-Bs,0,Ki),new L(Bs,0,Ki),new L(0,Ki,-Bs),new L(0,Ki,Bs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],$0=new L;class wc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=$0}=s;Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o,a),e>0)this._blur(o,0,0,e);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Xu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mc,bc,Sc),this._renderer.xr.enabled=Ec,t.scissorTest=!1,ja(t,0,0,t.width,t.height)}_fromTexture(t,e){if(t.mapping===Ps||t.mapping===Bi)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:br,format:Yn,colorSpace:Er,depthBuffer:!1},i=Wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Wu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K0(s)),this._blurMaterial=Q0(s,t,e)}return i}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,n,i,s){let o=new on(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:f,toneMapping:u}=d;if(d.getClearColor(Gu),d.toneMapping=ai,d.autoClear=!1,d.state.buffers.depth.getReversed())d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null);let v=new Ge({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),_=new $t(new kn,v),p=!1,m=t.background;if(m){if(m.isColor)v.color.copy(m),t.background=null,p=!0}else v.color.copy(Gu),p=!0;for(let D=0;D<6;D++){let S=D%3;if(S===0)o.up.set(0,l[D],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[D],s.y,s.z);else if(S===1)o.up.set(0,0,l[D]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[D],s.z);else o.up.set(0,l[D],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[D]);let w=this._cubeSize;if(ja(i,S*w,D>2?w:0,w,w),d.setRenderTarget(i),p)d.render(_,o);d.render(t,o)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ps||t.mapping===Bi;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Yu();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Xu();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new $t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let o=this._cubeSize;ja(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(r,vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vu[(i-s-1)%Vu.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new $t(this._lodPlanes[i],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Qi-1),v=s/g,_=isFinite(s)?1+Math.floor(h*v):Qi;if(_>Qi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Qi}`);let p=[],m=0;for(let R=0;R<Qi;++R){let I=R/v,H=Math.exp(-I*I/2);if(p.push(H),R===0)m+=H;else if(R<_)m+=2*H}for(let R=0;R<p.length;R++)p[R]=p[R]/m;if(f.envMap.value=t.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a)f.poleAxis.value=a;let{_lodMax:D}=this;f.dTheta.value=g,f.mipInt.value=D-n;let S=this._sizeLods[i],w=3*S*(i>D-zs?i-D+zs:0),U=4*(this._cubeSize-S);ja(e,w,U,3*S,2*S),o.setRenderTarget(e),o.render(d,vc)}}function K0(t){let e=[],n=[],i=[],s=t,r=t-zs+1+ku.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>t-zs)l=ku[a-t+zs-1];else if(a===0)l=0;i.push(l);let h=1/(o-2),d=-h,f=1+h,u=[d,d,f,d,f,f,d,d,f,f,d,f],g=6,v=6,_=3,p=2,m=1,D=new Float32Array(_*v*g),S=new Float32Array(p*v*g),w=new Float32Array(m*v*g);for(let R=0;R<g;R++){let I=R%3*2/3-1,H=R>2?0:-1,T=[I,H,0,I+0.6666666666666666,H,0,I+0.6666666666666666,H+1,0,I,H,0,I+0.6666666666666666,H+1,0,I,H+1,0];D.set(T,_*v*R),S.set(u,p*v*R);let M=[R,R,R,R,R,R];w.set(M,m*v*R)}let U=new pn;if(U.setAttribute("position",new bn(D,_)),U.setAttribute("uv",new bn(S,p)),U.setAttribute("faceIndex",new bn(w,m)),e.push(U),s>zs)s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Wu(t,e,n){let i=new li(t,e,n);return i.texture.mapping=xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ja(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Q0(t,e,n){let i=new Float32Array(Qi),s=new L(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Xu(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Yu(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Rc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function j0(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===wa||l===Aa,d=l===Ps||l===Bi;if(h||d){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new wc(t);return f=h?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture}else if(f!==void 0)return f.texture;else{let g=o.image;if(h&&g&&g.height>0||d&&g&&s(g)){if(n===null)n=new wc(t);return f=h?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let d=0;d<h;d++)if(o[d]!==void 0)l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);if(h!==void 0)e.delete(l),h.dispose()}function a(){if(e=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function tg(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)As("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function eg(t,e,n,i){let s={},r=new WeakMap;function a(f){let u=f.target;if(u.index!==null)e.remove(u.index);for(let v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let g=r.get(u);if(g)e.remove(g),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(f,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(f){let u=f.attributes;for(let g in u)e.update(u[g],t.ARRAY_BUFFER)}function h(f){let u=[],g=f.index,v=f.attributes.position,_=0;if(g!==null){let D=g.array;_=g.version;for(let S=0,w=D.length;S<w;S+=3){let U=D[S+0],R=D[S+1],I=D[S+2];u.push(U,R,R,I,I,U)}}else if(v!==void 0){let D=v.array;_=v.version;for(let S=0,w=D.length/3-1;S<w;S+=3){let U=S+0,R=S+1,I=S+2;u.push(U,R,R,I,I,U)}}else return;let p=new((Vl(u))?Oa:Fa)(u,1);p.version=_;let m=r.get(f);if(m)e.remove(m);r.set(f,p)}function d(f){let u=r.get(f);if(u){let g=f.index;if(g!==null){if(u.version<g.version)h(f)}}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function ng(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,g){t.drawElements(i,g,r,u*a),n.update(g,i,1)}function h(u,g,v){if(v===0)return;t.drawElementsInstanced(i,g,r,u*a,v),n.update(g,i,v)}function d(u,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,u,0,v);let p=0;for(let m=0;m<v;m++)p+=g[m];n.update(p,i,1)}function f(u,g,v,_){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)h(u[m]/a,g[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,g,0,r,u,0,_,0,v);let m=0;for(let D=0;D<v;D++)m+=g[D]*_[D];n.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function ig(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function sg(t,e,n){let i=new WeakMap,s=new Pe;function r(a,o,l){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==f){let T=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",T)};if(u!==void 0)u.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],D=o.morphAttributes.color||[],S=0;if(g===!0)S=1;if(v===!0)S=2;if(_===!0)S=3;let w=o.attributes.position.count*S,U=1;if(w>e.maxTextureSize)U=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize;let R=new Float32Array(w*U*4*f),I=new Ua(R,w,U,f);I.type=bi,I.needsUpdate=!0;let H=S*4;for(let M=0;M<f;M++){let C=p[M],k=m[M],V=D[M],W=w*U*4*M;for(let ot=0;ot<C.count;ot++){let J=ot*H;if(g===!0)s.fromBufferAttribute(C,ot),R[W+J+0]=s.x,R[W+J+1]=s.y,R[W+J+2]=s.z,R[W+J+3]=0;if(v===!0)s.fromBufferAttribute(k,ot),R[W+J+4]=s.x,R[W+J+5]=s.y,R[W+J+6]=s.z,R[W+J+7]=0;if(_===!0)s.fromBufferAttribute(V,ot),R[W+J+8]=s.x,R[W+J+9]=s.y,R[W+J+10]=s.z,R[W+J+11]=V.itemSize===4?s.w:1}}u={count:f,texture:I,size:new xt(w,U)},i.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let _=0;_<h.length;_++)g+=h[_];let v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function rg(t,e,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==h)e.update(f),s.set(f,h);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==h){if(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,t.ARRAY_BUFFER);s.set(l,h)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return f}function a(){s=new WeakMap}function o(l){let h=l.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var ud=new ln,qu=new ka(1,1),dd=new Ua,fd=new Yl,pd=new za,Zu=[],Ju=[],$u=new Float32Array(16),Ku=new Float32Array(9),Qu=new Float32Array(4);function Hs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Zu[s];if(r===void 0)r=new Float32Array(s),Zu[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Ze(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Je(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function eo(t,e){let n=Ju[e];if(n===void 0)n=new Int32Array(e),Ju[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function ag(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function og(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2fv(this.addr,e),Je(n,e)}}function lg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ze(n,e))return;t.uniform3fv(this.addr,e),Je(n,e)}}function cg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4fv(this.addr,e),Je(n,e)}}function hg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Je(n,e)}else{if(Ze(n,i))return;Qu.set(i),t.uniformMatrix2fv(this.addr,!1,Qu),Je(n,i)}}function ug(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Je(n,e)}else{if(Ze(n,i))return;Ku.set(i),t.uniformMatrix3fv(this.addr,!1,Ku),Je(n,i)}}function dg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ze(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Je(n,e)}else{if(Ze(n,i))return;$u.set(i),t.uniformMatrix4fv(this.addr,!1,$u),Je(n,i)}}function fg(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function pg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2iv(this.addr,e),Je(n,e)}}function mg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ze(n,e))return;t.uniform3iv(this.addr,e),Je(n,e)}}function gg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4iv(this.addr,e),Je(n,e)}}function _g(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function xg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ze(n,e))return;t.uniform2uiv(this.addr,e),Je(n,e)}}function yg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ze(n,e))return;t.uniform3uiv(this.addr,e),Je(n,e)}}function vg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ze(n,e))return;t.uniform4uiv(this.addr,e),Je(n,e)}}function Mg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)qu.compareFunction=zl,r=qu;else r=ud;n.setTexture2D(e||r,s)}function bg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||fd,s)}function Sg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(e||pd,s)}function Eg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||dd,s)}function Tg(t){switch(t){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return xg;case 36295:return yg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Eg}}function wg(t,e){t.uniform1fv(this.addr,e)}function Ag(t,e){let n=Hs(e,this.size,2);t.uniform2fv(this.addr,n)}function Rg(t,e){let n=Hs(e,this.size,3);t.uniform3fv(this.addr,n)}function Cg(t,e){let n=Hs(e,this.size,4);t.uniform4fv(this.addr,n)}function Ig(t,e){let n=Hs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Pg(t,e){let n=Hs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Lg(t,e){let n=Hs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Dg(t,e){t.uniform1iv(this.addr,e)}function Ug(t,e){t.uniform2iv(this.addr,e)}function Ng(t,e){t.uniform3iv(this.addr,e)}function Fg(t,e){t.uniform4iv(this.addr,e)}function Og(t,e){t.uniform1uiv(this.addr,e)}function Bg(t,e){t.uniform2uiv(this.addr,e)}function zg(t,e){t.uniform3uiv(this.addr,e)}function Hg(t,e){t.uniform4uiv(this.addr,e)}function kg(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),Je(i,r);for(let a=0;a!==s;++a)n.setTexture2D(e[a]||ud,r[a])}function Gg(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),Je(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||fd,r[a])}function Vg(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),Je(i,r);for(let a=0;a!==s;++a)n.setTextureCube(e[a]||pd,r[a])}function Wg(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Ze(i,r))t.uniform1iv(this.addr,r),Je(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||dd,r[a])}function Xg(t){switch(t){case 5126:return wg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Ig;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}class md{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tg(e.type)}}class gd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}}class _d{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var Tc=/(\w+)(\])?(\[|\.)?/g;function ju(t,e){t.seq.push(e),t.map[e.id]=e}function Yg(t,e,n){let i=t.name,s=i.length;Tc.lastIndex=0;while(!0){let r=Tc.exec(i),a=Tc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){ju(n,h===void 0?new md(o,t,e):new gd(o,t,e));break}else{let f=n.map[o];if(f===void 0)f=new _d(o),ju(n,f);n=f}}}class Or{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Yg(s,r,this)}}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function td(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var qg=37297,Zg=0;function Jg(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var ed=new le;function $g(t){ve._getMatrix(ed,ve.workingColorSpace,t);let e=`mat3( ${ed.elements.map((n)=>n.toFixed(4))} )`;switch(ve.getTransfer(t)){case Bl:return[e,"LinearTransferOETF"];case Ue:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function nd(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Jg(t.getShaderSource(e),o)}else return r}function Kg(t,e){let n=$g(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Qg(t,e){let n;switch(e){case tu:n="Linear";break;case eu:n="Reinhard";break;case nu:n="Cineon";break;case Ta:n="ACESFilmic";break;case su:n="AgX";break;case ru:n="Neutral";break;case iu:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var to=new L;function jg(){ve.getLuminanceCoefficients(to);let t=to.x.toFixed(4),e=to.y.toFixed(4),n=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function t_(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function e_(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function n_(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Fr(t){return t!==""}function id(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(t){return t.replace(i_,r_)}var s_=new Map;function r_(t,e){let n=ue[e];if(n===void 0){let i=s_.get(e);if(i!==void 0)n=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw Error("Can not resolve #include <"+e+">")}return Ac(n)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(t){return t.replace(a_,o_)}function o_(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}function l_(t){let e="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===tl)e="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===_a)e="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===Xn)e="SHADOWMAP_TYPE_VSM";return e}function c_(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ps:case Bi:e="ENVMAP_TYPE_CUBE";break;case xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h_(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Bi:e="ENVMAP_MODE_REFRACTION";break}return e}function u_(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Kh:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case jh:e="ENVMAP_BLENDING_ADD";break}return e}function d_(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function f_(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=l_(n),h=c_(n),d=h_(n),f=u_(n),u=d_(n),g=t_(n),v=e_(r),_=s.createProgram(),p,m,D=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Fr).join(`
`),p.length>0)p+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Fr).join(`
`),m.length>0)m+=`
`}else p=[ad(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),m=[ad(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ai?"#define TONE_MAPPING":"",n.toneMapping!==ai?ue.tonemapping_pars_fragment:"",n.toneMapping!==ai?Qg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Kg("linearToOutputTexel",n.outputColorSpace),jg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Fr).join(`
`);if(a=Ac(a),a=id(a,n),a=sd(a,n),o=Ac(o),o=id(o,n),o=sd(o,n),a=rd(a),o=rd(o),n.isRawShaderMaterial!==!0)D=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",n.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let S=D+p+a,w=D+m+o,U=td(s,s.VERTEX_SHADER,S),R=td(s,s.FRAGMENT_SHADER,w);if(s.attachShader(_,U),s.attachShader(_,R),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function I(C){if(t.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(U)||"",W=s.getShaderInfoLog(R)||"",ot=k.trim(),J=V.trim(),ht=W.trim(),q=!0,St=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,U,R);else{let bt=nd(s,U,"vertex"),Yt=nd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+ot+`
`+bt+`
`+Yt)}else if(ot!=="")console.warn("THREE.WebGLProgram: Program Info Log:",ot);else if(J===""||ht==="")St=!1;if(St)C.diagnostics={runnable:q,programLog:ot,vertexShader:{log:J,prefix:p},fragmentShader:{log:ht,prefix:m}}}s.deleteShader(U),s.deleteShader(R),H=new Or(s,_),T=n_(s,_)}let H;this.getUniforms=function(){if(H===void 0)I(this);return H};let T;this.getAttributes=function(){if(T===void 0)I(this);return T};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(_,qg);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=R,this}var p_=0;class xd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:e,fragmentShader:n}=t,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new yd(t),e.set(t,n);return n}}class yd{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}}function m_(t,e,n,i,s,r,a){let o=new Ar,l=new xd,h=new Set,d=[],{logarithmicDepthBuffer:f,vertexTextures:u,precision:g}=s,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){if(h.add(T),T===0)return"uv";return`uv${T}`}function p(T,M,C,k,V){let W=k.fog,ot=V.geometry,J=T.isMeshStandardMaterial?k.environment:null,ht=(T.isMeshStandardMaterial?n:e).get(T.envMap||J),q=!!ht&&ht.mapping===xr?ht.image.height:null,St=v[T.type];if(T.precision!==null){if(g=s.getMaxPrecision(T.precision),g!==T.precision)console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead.")}let bt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Yt=bt!==void 0?bt.length:0,ie=0;if(ot.morphAttributes.position!==void 0)ie=1;if(ot.morphAttributes.normal!==void 0)ie=2;if(ot.morphAttributes.color!==void 0)ie=3;let we,ae,rt,Tt;if(St){let Ee=Jn[St];we=Ee.vertexShader,ae=Ee.fragmentShader}else we=T.vertexShader,ae=T.fragmentShader,l.update(T),rt=l.getVertexShaderID(T),Tt=l.getFragmentShaderID(T);let Mt=t.getRenderTarget(),Lt=t.state.buffers.depth.getReversed(),Vt=V.isInstancedMesh===!0,ee=V.isBatchedMesh===!0,Me=!!T.map,P=!!T.matcap,lt=!!ht,tt=!!T.aoMap,et=!!T.lightMap,it=!!T.bumpMap,yt=!!T.normalMap,gt=!!T.displacementMap,ft=!!T.emissiveMap,re=!!T.metalnessMap,Kt=!!T.roughnessMap,oe=T.anisotropy>0,A=T.clearcoat>0,y=T.dispersion>0,O=T.iridescence>0,nt=T.sheen>0,ct=T.transmission>0,K=oe&&!!T.anisotropyMap,Pt=A&&!!T.clearcoatMap,_t=A&&!!T.clearcoatNormalMap,Nt=A&&!!T.clearcoatRoughnessMap,Wt=O&&!!T.iridescenceMap,mt=O&&!!T.iridescenceThicknessMap,At=nt&&!!T.sheenColorMap,Et=nt&&!!T.sheenRoughnessMap,kt=!!T.specularMap,It=!!T.specularColorMap,ce=!!T.specularIntensityMap,N=ct&&!!T.transmissionMap,Rt=ct&&!!T.thicknessMap,ut=!!T.gradientMap,Ut=!!T.alphaMap,dt=T.alphaTest>0,st=!!T.alphaHash,Bt=!!T.extensions,Qt=ai;if(T.toneMapped){if(Mt===null||Mt.isXRRenderTarget===!0)Qt=t.toneMapping}let Se={shaderID:St,shaderType:T.type,shaderName:T.name,vertexShader:we,fragmentShader:ae,defines:T.defines,customVertexShaderID:rt,customFragmentShaderID:Tt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:ee,batchingColor:ee&&V._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&V.instanceColor!==null,instancingMorph:Vt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Mt===null?t.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Er,alphaToCoverage:!!T.alphaToCoverage,map:Me,matcap:P,envMap:lt,envMapMode:lt&&ht.mapping,envMapCubeUVHeight:q,aoMap:tt,lightMap:et,bumpMap:it,normalMap:yt,displacementMap:u&&gt,emissiveMap:ft,normalMapObjectSpace:yt&&T.normalMapType===yu,normalMapTangentSpace:yt&&T.normalMapType===xu,metalnessMap:re,roughnessMap:Kt,anisotropy:oe,anisotropyMap:K,clearcoat:A,clearcoatMap:Pt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Nt,dispersion:y,iridescence:O,iridescenceMap:Wt,iridescenceThicknessMap:mt,sheen:nt,sheenColorMap:At,sheenRoughnessMap:Et,specularMap:kt,specularColorMap:It,specularIntensityMap:ce,transmission:ct,transmissionMap:N,thicknessMap:Rt,gradientMap:ut,opaque:T.transparent===!1&&T.blending===gr&&T.alphaToCoverage===!1,alphaMap:Ut,alphaTest:dt,alphaHash:st,combine:T.combine,mapUv:Me&&_(T.map.channel),aoMapUv:tt&&_(T.aoMap.channel),lightMapUv:et&&_(T.lightMap.channel),bumpMapUv:it&&_(T.bumpMap.channel),normalMapUv:yt&&_(T.normalMap.channel),displacementMapUv:gt&&_(T.displacementMap.channel),emissiveMapUv:ft&&_(T.emissiveMap.channel),metalnessMapUv:re&&_(T.metalnessMap.channel),roughnessMapUv:Kt&&_(T.roughnessMap.channel),anisotropyMapUv:K&&_(T.anisotropyMap.channel),clearcoatMapUv:Pt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:_t&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(T.sheenRoughnessMap.channel),specularMapUv:kt&&_(T.specularMap.channel),specularColorMapUv:It&&_(T.specularColorMap.channel),specularIntensityMapUv:ce&&_(T.specularIntensityMap.channel),transmissionMapUv:N&&_(T.transmissionMap.channel),thicknessMapUv:Rt&&_(T.thicknessMap.channel),alphaMapUv:Ut&&_(T.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(yt||oe),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ot.attributes.uv&&(Me||Ut),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Lt,skinning:V.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Me&&T.map.isVideoTexture===!0&&ve.getTransfer(T.map.colorSpace)===Ue,decodeVideoTextureEmissive:ft&&T.emissiveMap.isVideoTexture===!0&&ve.getTransfer(T.emissiveMap.colorSpace)===Ue,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===An,flipSided:T.side===Sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Bt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&T.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Se.vertexUv1s=h.has(1),Se.vertexUv2s=h.has(2),Se.vertexUv3s=h.has(3),h.clear(),Se}function m(T){let M=[];if(T.shaderID)M.push(T.shaderID);else M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID);if(T.defines!==void 0)for(let C in T.defines)M.push(C),M.push(T.defines[C]);if(T.isRawShaderMaterial===!1)D(M,T),S(M,T),M.push(t.outputColorSpace);return M.push(T.customProgramCacheKey),M.join()}function D(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function S(T,M){if(o.disableAll(),M.supportsVertexTextures)o.enable(0);if(M.instancing)o.enable(1);if(M.instancingColor)o.enable(2);if(M.instancingMorph)o.enable(3);if(M.matcap)o.enable(4);if(M.envMap)o.enable(5);if(M.normalMapObjectSpace)o.enable(6);if(M.normalMapTangentSpace)o.enable(7);if(M.clearcoat)o.enable(8);if(M.iridescence)o.enable(9);if(M.alphaTest)o.enable(10);if(M.vertexColors)o.enable(11);if(M.vertexAlphas)o.enable(12);if(M.vertexUv1s)o.enable(13);if(M.vertexUv2s)o.enable(14);if(M.vertexUv3s)o.enable(15);if(M.vertexTangents)o.enable(16);if(M.anisotropy)o.enable(17);if(M.alphaHash)o.enable(18);if(M.batching)o.enable(19);if(M.dispersion)o.enable(20);if(M.batchingColor)o.enable(21);if(M.gradientMap)o.enable(22);if(T.push(o.mask),o.disableAll(),M.fog)o.enable(0);if(M.useFog)o.enable(1);if(M.flatShading)o.enable(2);if(M.logarithmicDepthBuffer)o.enable(3);if(M.reversedDepthBuffer)o.enable(4);if(M.skinning)o.enable(5);if(M.morphTargets)o.enable(6);if(M.morphNormals)o.enable(7);if(M.morphColors)o.enable(8);if(M.premultipliedAlpha)o.enable(9);if(M.shadowMapEnabled)o.enable(10);if(M.doubleSided)o.enable(11);if(M.flipSided)o.enable(12);if(M.useDepthPacking)o.enable(13);if(M.dithering)o.enable(14);if(M.transmission)o.enable(15);if(M.sheen)o.enable(16);if(M.opaque)o.enable(17);if(M.pointsUvs)o.enable(18);if(M.decodeVideoTexture)o.enable(19);if(M.decodeVideoTextureEmissive)o.enable(20);if(M.alphaToCoverage)o.enable(21);T.push(o.mask)}function w(T){let M=v[T.type],C;if(M){let k=Jn[M];C=Iu.clone(k.uniforms)}else C=T.uniforms;return C}function U(T,M){let C;for(let k=0,V=d.length;k<V;k++){let W=d[k];if(W.cacheKey===M){C=W,++C.usedTimes;break}}if(C===void 0)C=new f_(t,M,T,r),d.push(C);return C}function R(T){if(--T.usedTimes===0){let M=d.indexOf(T);d[M]=d[d.length-1],d.pop(),T.destroy()}}function I(T){l.remove(T)}function H(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:U,releaseProgram:R,releaseShaderCache:I,programs:d,dispose:H}}function g_(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function __(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function od(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function ld(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(f,u,g,v,_,p){let m=t[e];if(m===void 0)m={id:f.id,object:f,geometry:u,material:g,groupOrder:v,renderOrder:f.renderOrder,z:_,group:p},t[e]=m;else m.id=f.id,m.object=f,m.geometry=u,m.material=g,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=_,m.group=p;return e++,m}function o(f,u,g,v,_,p){let m=a(f,u,g,v,_,p);if(g.transmission>0)i.push(m);else if(g.transparent===!0)s.push(m);else n.push(m)}function l(f,u,g,v,_,p){let m=a(f,u,g,v,_,p);if(g.transmission>0)i.unshift(m);else if(g.transparent===!0)s.unshift(m);else n.unshift(m)}function h(f,u){if(n.length>1)n.sort(f||__);if(i.length>1)i.sort(u||od);if(s.length>1)s.sort(u||od)}function d(){for(let f=e,u=t.length;f<u;f++){let g=t[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:d,sort:h}}function x_(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new ld,t.set(i,[a]);else if(s>=r.length)a=new ld,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function y_(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new L,color:new te};break;case"SpotLight":n={position:new L,direction:new L,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new te,groundColor:new te};break;case"RectAreaLight":n={color:new te,position:new L,halfWidth:new L,halfHeight:new L};break}return t[e.id]=n,n}}}function v_(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var M_=0;function b_(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function S_(t){let e=new y_,n=v_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let s=new L,r=new De,a=new De;function o(h){let d=0,f=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let g=0,v=0,_=0,p=0,m=0,D=0,S=0,w=0,U=0,R=0,I=0;h.sort(b_);for(let T=0,M=h.length;T<M;T++){let C=h[T],{color:k,intensity:V,distance:W}=C,ot=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=k.r*V,f+=k.g*V,u+=k.b*V;else if(C.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(C.sh.coefficients[J],V);I++}else if(C.isDirectionalLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ht=C.shadow,q=n.get(C);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=ot,i.directionalShadowMatrix[g]=C.shadow.matrix,D++}i.directional[g]=J,g++}else if(C.isSpotLight){let J=e.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(k).multiplyScalar(V),J.distance=W,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,i.spot[_]=J;let ht=C.shadow;if(C.map){if(i.spotLightMap[U]=C.map,U++,ht.updateMatrices(C),C.castShadow)R++}if(i.spotLightMatrix[_]=ht.matrix,C.castShadow){let q=n.get(C);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=ot,w++}_++}else if(C.isRectAreaLight){let J=e.get(C);J.color.copy(k).multiplyScalar(V),J.halfWidth.set(C.width*0.5,0,0),J.halfHeight.set(0,C.height*0.5,0),i.rectArea[p]=J,p++}else if(C.isPointLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let ht=C.shadow,q=n.get(C);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,q.shadowCameraNear=ht.camera.near,q.shadowCameraFar=ht.camera.far,i.pointShadow[v]=q,i.pointShadowMap[v]=ot,i.pointShadowMatrix[v]=C.shadow.matrix,S++}i.point[v]=J,v++}else if(C.isHemisphereLight){let J=e.get(C);J.skyColor.copy(C.color).multiplyScalar(V),J.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[m]=J,m++}}if(p>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2;else i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;let H=i.hash;if(H.directionalLength!==g||H.pointLength!==v||H.spotLength!==_||H.rectAreaLength!==p||H.hemiLength!==m||H.numDirectionalShadows!==D||H.numPointShadows!==S||H.numSpotShadows!==w||H.numSpotMaps!==U||H.numLightProbes!==I)i.directional.length=g,i.spot.length=_,i.rectArea.length=p,i.point.length=v,i.hemi.length=m,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+U-R,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,H.directionalLength=g,H.pointLength=v,H.spotLength=_,H.rectAreaLength=p,H.hemiLength=m,H.numDirectionalShadows=D,H.numPointShadows=S,H.numSpotShadows=w,H.numSpotMaps=U,H.numLightProbes=I,i.version=M_++}function l(h,d){let f=0,u=0,g=0,v=0,_=0,p=d.matrixWorldInverse;for(let m=0,D=h.length;m<D;m++){let S=h[m];if(S.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(S.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*0.5,0,0),w.halfHeight.set(0,S.height*0.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function cd(t){let e=new S_(t),n=[],i=[];function s(d){h.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function a(d){i.push(d)}function o(){e.setup(n)}function l(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function E_(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new cd(t),e.set(s,[o]);else if(r>=a.length)o=new cd(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function A_(t,e,n){let i=new Ir,s=new xt,r=new xt,a=new Pe,o=new sc({depthPacking:_u}),l=new rc,h={},d=n.maxTextureSize,f={[Cs]:Sn,[Sn]:Cs,[An]:An},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:T_,fragmentShader:w_}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let v=new pn;v.setAttribute("position",new bn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new $t(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let m=this.type;this.render=function(R,I,H){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(R.length===0)return;let T=t.getRenderTarget(),M=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),k=t.state;if(k.setBlending(vi),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=m!==Xn&&this.type===Xn,W=m===Xn&&this.type!==Xn;for(let ot=0,J=R.length;ot<J;ot++){let ht=R[ot],q=ht.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let St=q.getFrameExtents();if(s.multiply(St),r.copy(q.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/St.x),s.x=r.x*St.x,q.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/St.y),s.y=r.y*St.y,q.mapSize.y=r.y}if(q.map===null||V===!0||W===!0){let Yt=this.type!==Xn?{minFilter:Ls,magFilter:Ls}:{};if(q.map!==null)q.map.dispose();q.map=new li(s.x,s.y,Yt),q.map.texture.name=ht.name+".shadowMap",q.camera.updateProjectionMatrix()}t.setRenderTarget(q.map),t.clear();let bt=q.getViewportCount();for(let Yt=0;Yt<bt;Yt++){let ie=q.getViewport(Yt);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),k.viewport(a),q.updateMatrices(ht,Yt),i=q.getFrustum(),w(I,H,q.camera,ht,this.type)}if(q.isPointLightShadow!==!0&&this.type===Xn)D(q,H);q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(T,M,C)};function D(R,I){let H=e.update(_);if(u.defines.VSM_SAMPLES!==R.blurSamples)u.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new li(s.x,s.y);u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(I,null,H,u,_,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(I,null,H,g,_,null)}function S(R,I,H,T){let M=null,C=H.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=H.isPointLight===!0?l:o,t.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let k=M.uuid,V=I.uuid,W=h[k];if(W===void 0)W={},h[k]=W;let ot=W[V];if(ot===void 0)ot=M.clone(),W[V]=ot,I.addEventListener("dispose",U);M=ot}if(M.visible=I.visible,M.wireframe=I.wireframe,T===Xn)M.side=I.shadowSide!==null?I.shadowSide:I.side;else M.side=I.shadowSide!==null?I.shadowSide:f[I.side];if(M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,H.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=t.properties.get(M);k.light=H}return M}function w(R,I,H,T,M){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&M===Xn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,R.matrixWorld);let V=e.update(R),W=R.material;if(Array.isArray(W)){let ot=V.groups;for(let J=0,ht=ot.length;J<ht;J++){let q=ot[J],St=W[q.materialIndex];if(St&&St.visible){let bt=S(R,St,T,M);R.onBeforeShadow(t,R,I,H,V,bt,q),t.renderBufferDirect(H,null,V,bt,R,q),R.onAfterShadow(t,R,I,H,V,bt,q)}}}else if(W.visible){let ot=S(R,W,T,M);R.onBeforeShadow(t,R,I,H,V,ot,null),t.renderBufferDirect(H,null,V,ot,R,null),R.onAfterShadow(t,R,I,H,V,ot,null)}}}let k=R.children;for(let V=0,W=k.length;V<W;V++)w(k[V],I,H,T,M)}function U(R){R.target.removeEventListener("dispose",U);for(let H in h){let T=h[H],M=R.target.uuid;if(M in T)T[M].dispose(),delete T[M]}}}var R_={[xa]:ya,[va]:Sa,[Ma]:Ea,[_r]:ba,[ya]:xa,[Sa]:va,[Ea]:Ma,[ba]:_r};function C_(t,e){function n(){let N=!1,Rt=new Pe,ut=null,Ut=new Pe(0,0,0,0);return{setMask:function(dt){if(ut!==dt&&!N)t.colorMask(dt,dt,dt,dt),ut=dt},setLocked:function(dt){N=dt},setClear:function(dt,st,Bt,Qt,Se){if(Se===!0)dt*=Qt,st*=Qt,Bt*=Qt;if(Rt.set(dt,st,Bt,Qt),Ut.equals(Rt)===!1)t.clearColor(dt,st,Bt,Qt),Ut.copy(Rt)},reset:function(){N=!1,ut=null,Ut.set(-1,0,0,0)}}}function i(){let N=!1,Rt=!1,ut=null,Ut=null,dt=null;return{setReversed:function(st){if(Rt!==st){let Bt=e.get("EXT_clip_control");if(st)Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT);else Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);Rt=st;let Qt=dt;dt=null,this.setClear(Qt)}},getReversed:function(){return Rt},setTest:function(st){if(st)Mt(t.DEPTH_TEST);else Lt(t.DEPTH_TEST)},setMask:function(st){if(ut!==st&&!N)t.depthMask(st),ut=st},setFunc:function(st){if(Rt)st=R_[st];if(Ut!==st){switch(st){case xa:t.depthFunc(t.NEVER);break;case ya:t.depthFunc(t.ALWAYS);break;case va:t.depthFunc(t.LESS);break;case _r:t.depthFunc(t.LEQUAL);break;case Ma:t.depthFunc(t.EQUAL);break;case ba:t.depthFunc(t.GEQUAL);break;case Sa:t.depthFunc(t.GREATER);break;case Ea:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ut=st}},setLocked:function(st){N=st},setClear:function(st){if(dt!==st){if(Rt)st=1-st;t.clearDepth(st),dt=st}},reset:function(){N=!1,ut=null,Ut=null,dt=null,Rt=!1}}}function s(){let N=!1,Rt=null,ut=null,Ut=null,dt=null,st=null,Bt=null,Qt=null,Se=null;return{setTest:function(Ee){if(!N)if(Ee)Mt(t.STENCIL_TEST);else Lt(t.STENCIL_TEST)},setMask:function(Ee){if(Rt!==Ee&&!N)t.stencilMask(Ee),Rt=Ee},setFunc:function(Ee,gn,En){if(ut!==Ee||Ut!==gn||dt!==En)t.stencilFunc(Ee,gn,En),ut=Ee,Ut=gn,dt=En},setOp:function(Ee,gn,En){if(st!==Ee||Bt!==gn||Qt!==En)t.stencilOp(Ee,gn,En),st=Ee,Bt=gn,Qt=En},setLocked:function(Ee){N=Ee},setClear:function(Ee){if(Se!==Ee)t.clearStencil(Ee),Se=Ee},reset:function(){N=!1,Rt=null,ut=null,Ut=null,dt=null,st=null,Bt=null,Qt=null,Se=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,d={},f={},u=new WeakMap,g=[],v=null,_=!1,p=null,m=null,D=null,S=null,w=null,U=null,R=null,I=new te(0,0,0),H=0,T=!1,M=null,C=null,k=null,V=null,W=null,ot=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ht=0,q=t.getParameter(t.VERSION);if(q.indexOf("WebGL")!==-1)ht=parseFloat(/^WebGL (\d)/.exec(q)[1]),J=ht>=1;else if(q.indexOf("OpenGL ES")!==-1)ht=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),J=ht>=2;let St=null,bt={},Yt=t.getParameter(t.SCISSOR_BOX),ie=t.getParameter(t.VIEWPORT),we=new Pe().fromArray(Yt),ae=new Pe().fromArray(ie);function rt(N,Rt,ut,Ut){let dt=new Uint8Array(4),st=t.createTexture();t.bindTexture(N,st),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Bt=0;Bt<ut;Bt++)if(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texImage3D(Rt,0,t.RGBA,1,1,Ut,0,t.RGBA,t.UNSIGNED_BYTE,dt);else t.texImage2D(Rt+Bt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,dt);return st}let Tt={};Tt[t.TEXTURE_2D]=rt(t.TEXTURE_2D,t.TEXTURE_2D,1),Tt[t.TEXTURE_CUBE_MAP]=rt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[t.TEXTURE_2D_ARRAY]=rt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Tt[t.TEXTURE_3D]=rt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(t.DEPTH_TEST),a.setFunc(_r),it(!1),yt(jo),Mt(t.CULL_FACE),tt(vi);function Mt(N){if(d[N]!==!0)t.enable(N),d[N]=!0}function Lt(N){if(d[N]!==!1)t.disable(N),d[N]=!1}function Vt(N,Rt){if(f[N]!==Rt){if(t.bindFramebuffer(N,Rt),f[N]=Rt,N===t.DRAW_FRAMEBUFFER)f[t.FRAMEBUFFER]=Rt;if(N===t.FRAMEBUFFER)f[t.DRAW_FRAMEBUFFER]=Rt;return!0}return!1}function ee(N,Rt){let ut=g,Ut=!1;if(N){if(ut=u.get(Rt),ut===void 0)ut=[],u.set(Rt,ut);let dt=N.textures;if(ut.length!==dt.length||ut[0]!==t.COLOR_ATTACHMENT0){for(let st=0,Bt=dt.length;st<Bt;st++)ut[st]=t.COLOR_ATTACHMENT0+st;ut.length=dt.length,Ut=!0}}else if(ut[0]!==t.BACK)ut[0]=t.BACK,Ut=!0;if(Ut)t.drawBuffers(ut)}function Me(N){if(v!==N)return t.useProgram(N),v=N,!0;return!1}let P={[Is]:t.FUNC_ADD,[Lh]:t.FUNC_SUBTRACT,[Dh]:t.FUNC_REVERSE_SUBTRACT};P[Uh]=t.MIN,P[Nh]=t.MAX;let lt={[Fh]:t.ZERO,[Oh]:t.ONE,[Bh]:t.SRC_COLOR,[Hh]:t.SRC_ALPHA,[Yh]:t.SRC_ALPHA_SATURATE,[Wh]:t.DST_COLOR,[Gh]:t.DST_ALPHA,[zh]:t.ONE_MINUS_SRC_COLOR,[kh]:t.ONE_MINUS_SRC_ALPHA,[Xh]:t.ONE_MINUS_DST_COLOR,[Vh]:t.ONE_MINUS_DST_ALPHA,[qh]:t.CONSTANT_COLOR,[Zh]:t.ONE_MINUS_CONSTANT_COLOR,[Jh]:t.CONSTANT_ALPHA,[$h]:t.ONE_MINUS_CONSTANT_ALPHA};function tt(N,Rt,ut,Ut,dt,st,Bt,Qt,Se,Ee){if(N===vi){if(_===!0)Lt(t.BLEND),_=!1;return}if(_===!1)Mt(t.BLEND),_=!0;if(N!==Ph){if(N!==p||Ee!==T){if(m!==Is||w!==Is)t.blendEquation(t.FUNC_ADD),m=Is,w=Is;if(Ee)switch(N){case gr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case el:t.blendFunc(t.ONE,t.ONE);break;case nl:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case il:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case el:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}D=null,S=null,U=null,R=null,I.set(0,0,0),H=0,p=N,T=Ee}return}if(dt=dt||Rt,st=st||ut,Bt=Bt||Ut,Rt!==m||dt!==w)t.blendEquationSeparate(P[Rt],P[dt]),m=Rt,w=dt;if(ut!==D||Ut!==S||st!==U||Bt!==R)t.blendFuncSeparate(lt[ut],lt[Ut],lt[st],lt[Bt]),D=ut,S=Ut,U=st,R=Bt;if(Qt.equals(I)===!1||Se!==H)t.blendColor(Qt.r,Qt.g,Qt.b,Se),I.copy(Qt),H=Se;p=N,T=!1}function et(N,Rt){N.side===An?Lt(t.CULL_FACE):Mt(t.CULL_FACE);let ut=N.side===Sn;if(Rt)ut=!ut;it(ut),N.blending===gr&&N.transparent===!1?tt(vi):tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ut=N.stencilWrite;if(o.setTest(Ut),Ut)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Mt(t.SAMPLE_ALPHA_TO_COVERAGE):Lt(t.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){if(M!==N){if(N)t.frontFace(t.CW);else t.frontFace(t.CCW);M=N}}function yt(N){if(N!==Ch){if(Mt(t.CULL_FACE),N!==C)if(N===jo)t.cullFace(t.BACK);else if(N===Ih)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Lt(t.CULL_FACE);C=N}function gt(N){if(N!==k){if(J)t.lineWidth(N);k=N}}function ft(N,Rt,ut){if(N){if(Mt(t.POLYGON_OFFSET_FILL),V!==Rt||W!==ut)t.polygonOffset(Rt,ut),V=Rt,W=ut}else Lt(t.POLYGON_OFFSET_FILL)}function re(N){if(N)Mt(t.SCISSOR_TEST);else Lt(t.SCISSOR_TEST)}function Kt(N){if(N===void 0)N=t.TEXTURE0+ot-1;if(St!==N)t.activeTexture(N),St=N}function oe(N,Rt,ut){if(ut===void 0)if(St===null)ut=t.TEXTURE0+ot-1;else ut=St;let Ut=bt[ut];if(Ut===void 0)Ut={type:void 0,texture:void 0},bt[ut]=Ut;if(Ut.type!==N||Ut.texture!==Rt){if(St!==ut)t.activeTexture(ut),St=ut;t.bindTexture(N,Rt||Tt[N]),Ut.type=N,Ut.texture=Rt}}function A(){let N=bt[St];if(N!==void 0&&N.type!==void 0)t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function y(){try{t.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{t.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{t.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{t.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{t.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{t.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{t.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{t.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{t.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{t.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){if(we.equals(N)===!1)t.scissor(N.x,N.y,N.z,N.w),we.copy(N)}function Et(N){if(ae.equals(N)===!1)t.viewport(N.x,N.y,N.z,N.w),ae.copy(N)}function kt(N,Rt){let ut=h.get(Rt);if(ut===void 0)ut=new WeakMap,h.set(Rt,ut);let Ut=ut.get(N);if(Ut===void 0)Ut=t.getUniformBlockIndex(Rt,N.name),ut.set(N,Ut)}function It(N,Rt){let Ut=h.get(Rt).get(N);if(l.get(Rt)!==Ut)t.uniformBlockBinding(Rt,Ut,N.__bindingPointIndex),l.set(Rt,Ut)}function ce(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},St=null,bt={},f={},u=new WeakMap,g=[],v=null,_=!1,p=null,m=null,D=null,S=null,w=null,U=null,R=null,I=new te(0,0,0),H=0,T=!1,M=null,C=null,k=null,V=null,W=null,we.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Lt,bindFramebuffer:Vt,drawBuffers:ee,useProgram:Me,setBlending:tt,setMaterial:et,setFlipSided:it,setCullFace:yt,setLineWidth:gt,setPolygonOffset:ft,setScissorTest:re,activeTexture:Kt,bindTexture:oe,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Wt,texImage3D:mt,updateUBOMapping:kt,uniformBlockBinding:It,texStorage2D:_t,texStorage3D:Nt,texSubImage2D:nt,texSubImage3D:ct,compressedTexSubImage2D:K,compressedTexSubImage3D:Pt,scissor:At,viewport:Et,reset:ce}}function I_(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xt,d=new WeakMap,f,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function v(A,y){return g?new OffscreenCanvas(A,y):ur("canvas")}function _(A,y,O){let nt=1,ct=oe(A);if(ct.width>O||ct.height>O)nt=O/Math.max(ct.width,ct.height);if(nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(nt*ct.width),Pt=Math.floor(nt*ct.height);if(f===void 0)f=v(K,Pt);let _t=y?v(K,Pt):f;return _t.width=K,_t.height=Pt,_t.getContext("2d").drawImage(A,0,0,K,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+K+"x"+Pt+")."),_t}else{if("data"in A)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+").");return A}return A}function p(A){return A.generateMipmaps}function m(A){t.generateMipmap(A)}function D(A){if(A.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function S(A,y,O,nt,ct=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=y;if(y===t.RED){if(O===t.FLOAT)K=t.R32F;if(O===t.HALF_FLOAT)K=t.R16F;if(O===t.UNSIGNED_BYTE)K=t.R8}if(y===t.RED_INTEGER){if(O===t.UNSIGNED_BYTE)K=t.R8UI;if(O===t.UNSIGNED_SHORT)K=t.R16UI;if(O===t.UNSIGNED_INT)K=t.R32UI;if(O===t.BYTE)K=t.R8I;if(O===t.SHORT)K=t.R16I;if(O===t.INT)K=t.R32I}if(y===t.RG){if(O===t.FLOAT)K=t.RG32F;if(O===t.HALF_FLOAT)K=t.RG16F;if(O===t.UNSIGNED_BYTE)K=t.RG8}if(y===t.RG_INTEGER){if(O===t.UNSIGNED_BYTE)K=t.RG8UI;if(O===t.UNSIGNED_SHORT)K=t.RG16UI;if(O===t.UNSIGNED_INT)K=t.RG32UI;if(O===t.BYTE)K=t.RG8I;if(O===t.SHORT)K=t.RG16I;if(O===t.INT)K=t.RG32I}if(y===t.RGB_INTEGER){if(O===t.UNSIGNED_BYTE)K=t.RGB8UI;if(O===t.UNSIGNED_SHORT)K=t.RGB16UI;if(O===t.UNSIGNED_INT)K=t.RGB32UI;if(O===t.BYTE)K=t.RGB8I;if(O===t.SHORT)K=t.RGB16I;if(O===t.INT)K=t.RGB32I}if(y===t.RGBA_INTEGER){if(O===t.UNSIGNED_BYTE)K=t.RGBA8UI;if(O===t.UNSIGNED_SHORT)K=t.RGBA16UI;if(O===t.UNSIGNED_INT)K=t.RGBA32UI;if(O===t.BYTE)K=t.RGBA8I;if(O===t.SHORT)K=t.RGBA16I;if(O===t.INT)K=t.RGBA32I}if(y===t.RGB){if(O===t.UNSIGNED_INT_5_9_9_9_REV)K=t.RGB9_E5;if(O===t.UNSIGNED_INT_10F_11F_11F_REV)K=t.R11F_G11F_B10F}if(y===t.RGBA){let Pt=ct?Bl:ve.getTransfer(nt);if(O===t.FLOAT)K=t.RGBA32F;if(O===t.HALF_FLOAT)K=t.RGBA16F;if(O===t.UNSIGNED_BYTE)K=Pt===Ue?t.SRGB8_ALPHA8:t.RGBA8;if(O===t.UNSIGNED_SHORT_4_4_4_4)K=t.RGBA4;if(O===t.UNSIGNED_SHORT_5_5_5_1)K=t.RGB5_A1}if(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)e.get("EXT_color_buffer_float");return K}function w(A,y){let O;if(A){if(y===null||y===Us||y===Ns)O=t.DEPTH24_STENCIL8;else if(y===bi)O=t.DEPTH32F_STENCIL8;else if(y===Mr)O=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===Us||y===Ns)O=t.DEPTH_COMPONENT24;else if(y===bi)O=t.DEPTH_COMPONENT32F;else if(y===Mr)O=t.DEPTH_COMPONENT16;return O}function U(A,y){if(p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ls&&A.minFilter!==zi)return Math.log2(Math.max(y.width,y.height))+1;else if(A.mipmaps!==void 0&&A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return y.mipmaps.length;else return 1}function R(A){let y=A.target;if(y.removeEventListener("dispose",R),H(y),y.isVideoTexture)d.delete(y)}function I(A){let y=A.target;y.removeEventListener("dispose",I),M(y)}function H(A){let y=i.get(A);if(y.__webglInit===void 0)return;let O=A.source,nt=u.get(O);if(nt){let ct=nt[y.__cacheKey];if(ct.usedTimes--,ct.usedTimes===0)T(A);if(Object.keys(nt).length===0)u.delete(O)}i.remove(A)}function T(A){let y=i.get(A);t.deleteTexture(y.__webglTexture);let O=A.source,nt=u.get(O);delete nt[y.__cacheKey],a.memory.textures--}function M(A){let y=i.get(A);if(A.depthTexture)A.depthTexture.dispose(),i.remove(A.depthTexture);if(A.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(y.__webglFramebuffer[nt]))for(let ct=0;ct<y.__webglFramebuffer[nt].length;ct++)t.deleteFramebuffer(y.__webglFramebuffer[nt][ct]);else t.deleteFramebuffer(y.__webglFramebuffer[nt]);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer[nt])}else{if(Array.isArray(y.__webglFramebuffer))for(let nt=0;nt<y.__webglFramebuffer.length;nt++)t.deleteFramebuffer(y.__webglFramebuffer[nt]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)t.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let nt=0;nt<y.__webglColorRenderbuffer.length;nt++)if(y.__webglColorRenderbuffer[nt])t.deleteRenderbuffer(y.__webglColorRenderbuffer[nt])}if(y.__webglDepthRenderbuffer)t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=A.textures;for(let nt=0,ct=O.length;nt<ct;nt++){let K=i.get(O[nt]);if(K.__webglTexture)t.deleteTexture(K.__webglTexture),a.memory.textures--;i.remove(O[nt])}i.remove(A)}let C=0;function k(){C=0}function V(){let A=C;if(A>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures);return C+=1,A}function W(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ot(A,y){let O=i.get(A);if(A.isVideoTexture)re(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let nt=A.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(O,A,y);return}}else if(A.isExternalTexture)O.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+y)}function J(A,y){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Tt(O,A,y);return}n.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+y)}function ht(A,y){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Tt(O,A,y);return}n.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+y)}function q(A,y){let O=i.get(A);if(A.version>0&&O.__version!==A.version){Mt(O,A,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+y)}let St={[yr]:t.REPEAT,[au]:t.CLAMP_TO_EDGE,[ou]:t.MIRRORED_REPEAT},bt={[Ls]:t.NEAREST,[lu]:t.NEAREST_MIPMAP_NEAREST,[vr]:t.NEAREST_MIPMAP_LINEAR,[zi]:t.LINEAR,[Ra]:t.LINEAR_MIPMAP_NEAREST,[Ds]:t.LINEAR_MIPMAP_LINEAR},Yt={[vu]:t.NEVER,[wu]:t.ALWAYS,[Mu]:t.LESS,[zl]:t.LEQUAL,[bu]:t.EQUAL,[Tu]:t.GEQUAL,[Su]:t.GREATER,[Eu]:t.NOTEQUAL};function ie(A,y){if(y.type===bi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===zi||y.magFilter===Ra||y.magFilter===vr||y.magFilter===Ds||y.minFilter===zi||y.minFilter===Ra||y.minFilter===vr||y.minFilter===Ds))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(A,t.TEXTURE_WRAP_S,St[y.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,St[y.wrapT]),A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)t.texParameteri(A,t.TEXTURE_WRAP_R,St[y.wrapR]);if(t.texParameteri(A,t.TEXTURE_MAG_FILTER,bt[y.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,bt[y.minFilter]),y.compareFunction)t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Yt[y.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ls)return;if(y.minFilter!==vr&&y.minFilter!==Ds)return;if(y.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function we(A,y){let O=!1;if(A.__webglInit===void 0)A.__webglInit=!0,y.addEventListener("dispose",R);let nt=y.source,ct=u.get(nt);if(ct===void 0)ct={},u.set(nt,ct);let K=W(y);if(K!==A.__cacheKey){if(ct[K]===void 0)ct[K]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,O=!0;ct[K].usedTimes++;let Pt=ct[A.__cacheKey];if(Pt!==void 0){if(ct[A.__cacheKey].usedTimes--,Pt.usedTimes===0)T(y)}A.__cacheKey=K,A.__webglTexture=ct[K].texture}return O}function ae(A,y,O){return Math.floor(Math.floor(A/O)/y)}function rt(A,y,O,nt){let K=A.updateRanges;if(K.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,O,nt,y.data);else{K.sort((mt,At)=>mt.start-At.start);let Pt=0;for(let mt=1;mt<K.length;mt++){let At=K[Pt],Et=K[mt],kt=At.start+At.count,It=ae(Et.start,y.width,4),ce=ae(At.start,y.width,4);if(Et.start<=kt+1&&It===ce&&ae(Et.start+Et.count-1,y.width,4)===It)At.count=Math.max(At.count,Et.start+Et.count-At.start);else++Pt,K[Pt]=Et}K.length=Pt+1;let _t=t.getParameter(t.UNPACK_ROW_LENGTH),Nt=t.getParameter(t.UNPACK_SKIP_PIXELS),Wt=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let mt=0,At=K.length;mt<At;mt++){let Et=K[mt],kt=Math.floor(Et.start/4),It=Math.ceil(Et.count/4),ce=kt%y.width,N=Math.floor(kt/y.width),Rt=It,ut=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(t.UNPACK_SKIP_ROWS,N),n.texSubImage2D(t.TEXTURE_2D,0,ce,N,Rt,1,O,nt,y.data)}A.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,_t),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Nt),t.pixelStorei(t.UNPACK_SKIP_ROWS,Wt)}}function Tt(A,y,O){let nt=t.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)nt=t.TEXTURE_2D_ARRAY;if(y.isData3DTexture)nt=t.TEXTURE_3D;let ct=we(A,y),K=y.source;n.bindTexture(nt,A.__webglTexture,t.TEXTURE0+O);let Pt=i.get(K);if(K.version!==Pt.__version||ct===!0){n.activeTexture(t.TEXTURE0+O);let _t=ve.getPrimaries(ve.workingColorSpace),Nt=y.colorSpace===Hi?null:ve.getPrimaries(y.colorSpace),Wt=y.colorSpace===Hi||_t===Nt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let mt=_(y.image,!1,s.maxTextureSize);mt=Kt(y,mt);let At=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),kt=S(y.internalFormat,At,Et,y.colorSpace,y.isVideoTexture);ie(nt,y);let It,ce=y.mipmaps,N=y.isVideoTexture!==!0,Rt=Pt.__version===void 0||ct===!0,ut=K.dataReady,Ut=U(y,mt);if(y.isDepthTexture){if(kt=w(y.format===Sr,y.type),Rt)if(N)n.texStorage2D(t.TEXTURE_2D,1,kt,mt.width,mt.height);else n.texImage2D(t.TEXTURE_2D,0,kt,mt.width,mt.height,0,At,Et,null)}else if(y.isDataTexture)if(ce.length>0){if(N&&Rt)n.texStorage2D(t.TEXTURE_2D,Ut,kt,ce[0].width,ce[0].height);for(let dt=0,st=ce.length;dt<st;dt++)if(It=ce[dt],N){if(ut)n.texSubImage2D(t.TEXTURE_2D,dt,0,0,It.width,It.height,At,Et,It.data)}else n.texImage2D(t.TEXTURE_2D,dt,kt,It.width,It.height,0,At,Et,It.data);y.generateMipmaps=!1}else if(N){if(Rt)n.texStorage2D(t.TEXTURE_2D,Ut,kt,mt.width,mt.height);if(ut)rt(y,mt,At,Et)}else n.texImage2D(t.TEXTURE_2D,0,kt,mt.width,mt.height,0,At,Et,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(N&&Rt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ut,kt,ce[0].width,ce[0].height,mt.depth);for(let dt=0,st=ce.length;dt<st;dt++)if(It=ce[dt],y.format!==Yn)if(At!==null)if(N){if(ut)if(y.layerUpdates.size>0){let Bt=yc(It.width,It.height,y.format,y.type);for(let Qt of y.layerUpdates){let Se=It.data.subarray(Qt*Bt/It.data.BYTES_PER_ELEMENT,(Qt+1)*Bt/It.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,dt,0,0,Qt,It.width,It.height,1,At,Se)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,dt,0,0,0,It.width,It.height,mt.depth,At,It.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,dt,kt,It.width,It.height,mt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N){if(ut)n.texSubImage3D(t.TEXTURE_2D_ARRAY,dt,0,0,0,It.width,It.height,mt.depth,At,Et,It.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,dt,kt,It.width,It.height,mt.depth,0,At,Et,It.data)}else{if(N&&Rt)n.texStorage2D(t.TEXTURE_2D,Ut,kt,ce[0].width,ce[0].height);for(let dt=0,st=ce.length;dt<st;dt++)if(It=ce[dt],y.format!==Yn)if(At!==null)if(N){if(ut)n.compressedTexSubImage2D(t.TEXTURE_2D,dt,0,0,It.width,It.height,At,It.data)}else n.compressedTexImage2D(t.TEXTURE_2D,dt,kt,It.width,It.height,0,It.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(N){if(ut)n.texSubImage2D(t.TEXTURE_2D,dt,0,0,It.width,It.height,At,Et,It.data)}else n.texImage2D(t.TEXTURE_2D,dt,kt,It.width,It.height,0,At,Et,It.data)}else if(y.isDataArrayTexture)if(N){if(Rt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ut,kt,mt.width,mt.height,mt.depth);if(ut)if(y.layerUpdates.size>0){let dt=yc(mt.width,mt.height,y.format,y.type);for(let st of y.layerUpdates){let Bt=mt.data.subarray(st*dt/mt.data.BYTES_PER_ELEMENT,(st+1)*dt/mt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,st,mt.width,mt.height,1,At,Et,Bt)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Et,mt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,kt,mt.width,mt.height,mt.depth,0,At,Et,mt.data);else if(y.isData3DTexture)if(N){if(Rt)n.texStorage3D(t.TEXTURE_3D,Ut,kt,mt.width,mt.height,mt.depth);if(ut)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Et,mt.data)}else n.texImage3D(t.TEXTURE_3D,0,kt,mt.width,mt.height,mt.depth,0,At,Et,mt.data);else if(y.isFramebufferTexture){if(Rt)if(N)n.texStorage2D(t.TEXTURE_2D,Ut,kt,mt.width,mt.height);else{let dt=mt.width,st=mt.height;for(let Bt=0;Bt<Ut;Bt++)n.texImage2D(t.TEXTURE_2D,Bt,kt,dt,st,0,At,Et,null),dt>>=1,st>>=1}}else if(ce.length>0){if(N&&Rt){let dt=oe(ce[0]);n.texStorage2D(t.TEXTURE_2D,Ut,kt,dt.width,dt.height)}for(let dt=0,st=ce.length;dt<st;dt++)if(It=ce[dt],N){if(ut)n.texSubImage2D(t.TEXTURE_2D,dt,0,0,At,Et,It)}else n.texImage2D(t.TEXTURE_2D,dt,kt,At,Et,It);y.generateMipmaps=!1}else if(N){if(Rt){let dt=oe(mt);n.texStorage2D(t.TEXTURE_2D,Ut,kt,dt.width,dt.height)}if(ut)n.texSubImage2D(t.TEXTURE_2D,0,0,0,At,Et,mt)}else n.texImage2D(t.TEXTURE_2D,0,kt,At,Et,mt);if(p(y))m(nt);if(Pt.__version=K.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Mt(A,y,O){if(y.image.length!==6)return;let nt=we(A,y),ct=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+O);let K=i.get(ct);if(ct.version!==K.__version||nt===!0){n.activeTexture(t.TEXTURE0+O);let Pt=ve.getPrimaries(ve.workingColorSpace),_t=y.colorSpace===Hi?null:ve.getPrimaries(y.colorSpace),Nt=y.colorSpace===Hi||Pt===_t?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Wt=y.isCompressedTexture||y.image[0].isCompressedTexture,mt=y.image[0]&&y.image[0].isDataTexture,At=[];for(let st=0;st<6;st++){if(!Wt&&!mt)At[st]=_(y.image[st],!0,s.maxCubemapSize);else At[st]=mt?y.image[st].image:y.image[st];At[st]=Kt(y,At[st])}let Et=At[0],kt=r.convert(y.format,y.colorSpace),It=r.convert(y.type),ce=S(y.internalFormat,kt,It,y.colorSpace),N=y.isVideoTexture!==!0,Rt=K.__version===void 0||nt===!0,ut=ct.dataReady,Ut=U(y,Et);ie(t.TEXTURE_CUBE_MAP,y);let dt;if(Wt){if(N&&Rt)n.texStorage2D(t.TEXTURE_CUBE_MAP,Ut,ce,Et.width,Et.height);for(let st=0;st<6;st++){dt=At[st].mipmaps;for(let Bt=0;Bt<dt.length;Bt++){let Qt=dt[Bt];if(y.format!==Yn)if(kt!==null)if(N){if(ut)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,0,0,Qt.width,Qt.height,kt,Qt.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,ce,Qt.width,Qt.height,0,Qt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(N){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,0,0,Qt.width,Qt.height,kt,It,Qt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,ce,Qt.width,Qt.height,0,kt,It,Qt.data)}}}else{if(dt=y.mipmaps,N&&Rt){if(dt.length>0)Ut++;let st=oe(At[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ut,ce,st.width,st.height)}for(let st=0;st<6;st++)if(mt){if(N){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,At[st].width,At[st].height,kt,It,At[st].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ce,At[st].width,At[st].height,0,kt,It,At[st].data);for(let Bt=0;Bt<dt.length;Bt++){let Se=dt[Bt].image[st].image;if(N){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,0,0,Se.width,Se.height,kt,It,Se.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,ce,Se.width,Se.height,0,kt,It,Se.data)}}else{if(N){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,kt,It,At[st])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ce,kt,It,At[st]);for(let Bt=0;Bt<dt.length;Bt++){let Qt=dt[Bt];if(N){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,0,0,kt,It,Qt.image[st])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,ce,kt,It,Qt.image[st])}}}if(p(y))m(t.TEXTURE_CUBE_MAP);if(K.__version=ct.version,y.onUpdate)y.onUpdate(y)}A.__version=y.version}function Lt(A,y,O,nt,ct,K){let Pt=r.convert(O.format,O.colorSpace),_t=r.convert(O.type),Nt=S(O.internalFormat,Pt,_t,O.colorSpace),Wt=i.get(y),mt=i.get(O);if(mt.__renderTarget=y,!Wt.__hasExternalTextures){let At=Math.max(1,y.width>>K),Et=Math.max(1,y.height>>K);if(ct===t.TEXTURE_3D||ct===t.TEXTURE_2D_ARRAY)n.texImage3D(ct,K,Nt,At,Et,y.depth,0,Pt,_t,null);else n.texImage2D(ct,K,Nt,At,Et,0,Pt,_t,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,A),ft(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,nt,ct,mt.__webglTexture,0,gt(y));else if(ct===t.TEXTURE_2D||ct>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,nt,ct,mt.__webglTexture,K);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Vt(A,y,O){if(t.bindRenderbuffer(t.RENDERBUFFER,A),y.depthBuffer){let nt=y.depthTexture,ct=nt&&nt.isDepthTexture?nt.type:null,K=w(y.stencilBuffer,ct),Pt=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_t=gt(y);if(ft(y))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t,K,y.width,y.height);else if(O)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t,K,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,K,y.width,y.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Pt,t.RENDERBUFFER,A)}else{let nt=y.textures;for(let ct=0;ct<nt.length;ct++){let K=nt[ct],Pt=r.convert(K.format,K.colorSpace),_t=r.convert(K.type),Nt=S(K.internalFormat,Pt,_t,K.colorSpace),Wt=gt(y);if(O&&ft(y)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,Wt,Nt,y.width,y.height);else if(ft(y))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Wt,Nt,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,Nt,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ee(A,y){if(y&&y.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(y.depthTexture);if(nt.__renderTarget=y,!nt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0;ot(y.depthTexture,0);let ct=nt.__webglTexture,K=gt(y);if(y.depthTexture.format===Ca)if(ft(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ct,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ct,0);else if(y.depthTexture.format===Sr)if(ft(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ct,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ct,0);else throw Error("Unknown depthTexture format")}function Me(A){let y=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(nt){let ct=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",ct)};nt.addEventListener("dispose",ct),y.__depthDisposeCallback=ct}y.__boundDepthTexture=nt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");let nt=A.texture.mipmaps;if(nt&&nt.length>0)ee(y.__webglFramebuffer[0],A);else ee(y.__webglFramebuffer,A)}else if(O){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=t.createRenderbuffer(),Vt(y.__webglDepthbuffer[nt],A,!1);else{let ct=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[nt];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,ct,t.RENDERBUFFER,K)}}else{let nt=A.texture.mipmaps;if(nt&&nt.length>0)n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),Vt(y.__webglDepthbuffer,A,!1);else{let ct=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,ct,t.RENDERBUFFER,K)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function P(A,y,O){let nt=i.get(A);if(y!==void 0)Lt(nt.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(O!==void 0)Me(A)}function lt(A){let y=A.texture,O=i.get(A),nt=i.get(y);A.addEventListener("dispose",I);let ct=A.textures,K=A.isWebGLCubeRenderTarget===!0,Pt=ct.length>1;if(!Pt){if(nt.__webglTexture===void 0)nt.__webglTexture=t.createTexture();nt.__version=y.version,a.memory.textures++}if(K){O.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[_t]=[];for(let Nt=0;Nt<y.mipmaps.length;Nt++)O.__webglFramebuffer[_t][Nt]=t.createFramebuffer()}else O.__webglFramebuffer[_t]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let _t=0;_t<y.mipmaps.length;_t++)O.__webglFramebuffer[_t]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(Pt)for(let _t=0,Nt=ct.length;_t<Nt;_t++){let Wt=i.get(ct[_t]);if(Wt.__webglTexture===void 0)Wt.__webglTexture=t.createTexture(),a.memory.textures++}if(A.samples>0&&ft(A)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){let Nt=ct[_t];O.__webglColorRenderbuffer[_t]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[_t]);let Wt=r.convert(Nt.format,Nt.colorSpace),mt=r.convert(Nt.type),At=S(Nt.internalFormat,Wt,mt,Nt.colorSpace,A.isXRRenderTarget===!0),Et=gt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Et,At,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_t,t.RENDERBUFFER,O.__webglColorRenderbuffer[_t])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer)O.__webglDepthRenderbuffer=t.createRenderbuffer(),Vt(O.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){n.bindTexture(t.TEXTURE_CUBE_MAP,nt.__webglTexture),ie(t.TEXTURE_CUBE_MAP,y);for(let _t=0;_t<6;_t++)if(y.mipmaps&&y.mipmaps.length>0)for(let Nt=0;Nt<y.mipmaps.length;Nt++)Lt(O.__webglFramebuffer[_t][Nt],A,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt);else Lt(O.__webglFramebuffer[_t],A,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);if(p(y))m(t.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Pt){for(let _t=0,Nt=ct.length;_t<Nt;_t++){let Wt=ct[_t],mt=i.get(Wt),At=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)At=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(At,mt.__webglTexture),ie(At,Wt),Lt(O.__webglFramebuffer,A,Wt,t.COLOR_ATTACHMENT0+_t,At,0),p(Wt))m(At)}n.unbindTexture()}else{let _t=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)_t=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(_t,nt.__webglTexture),ie(_t,y),y.mipmaps&&y.mipmaps.length>0)for(let Nt=0;Nt<y.mipmaps.length;Nt++)Lt(O.__webglFramebuffer[Nt],A,y,t.COLOR_ATTACHMENT0,_t,Nt);else Lt(O.__webglFramebuffer,A,y,t.COLOR_ATTACHMENT0,_t,0);if(p(y))m(_t);n.unbindTexture()}if(A.depthBuffer)Me(A)}function tt(A){let y=A.textures;for(let O=0,nt=y.length;O<nt;O++){let ct=y[O];if(p(ct)){let K=D(A),Pt=i.get(ct).__webglTexture;n.bindTexture(K,Pt),m(K),n.unbindTexture()}}}let et=[],it=[];function yt(A){if(A.samples>0){if(ft(A)===!1){let{textures:y,width:O,height:nt}=A,ct=t.COLOR_BUFFER_BIT,K=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Pt=i.get(A),_t=y.length>1;if(_t)for(let Wt=0;Wt<y.length;Wt++)n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Wt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Wt,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Nt=A.texture.mipmaps;if(Nt&&Nt.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Wt=0;Wt<y.length;Wt++){if(A.resolveDepthBuffer){if(A.depthBuffer)ct|=t.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)ct|=t.STENCIL_BUFFER_BIT}if(_t){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Pt.__webglColorRenderbuffer[Wt]);let mt=i.get(y[Wt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,mt,0)}if(t.blitFramebuffer(0,0,O,nt,0,0,O,nt,ct,t.NEAREST),l===!0){if(et.length=0,it.length=0,et.push(t.COLOR_ATTACHMENT0+Wt),A.depthBuffer&&A.resolveDepthBuffer===!1)et.push(K),it.push(K),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,it);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,et)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),_t)for(let Wt=0;Wt<y.length;Wt++){n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Wt,t.RENDERBUFFER,Pt.__webglColorRenderbuffer[Wt]);let mt=i.get(y[Wt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Wt,t.TEXTURE_2D,mt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function gt(A){return Math.min(s.maxSamples,A.samples)}function ft(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function re(A){let y=a.render.frame;if(d.get(A)!==y)d.set(A,y),A.update()}function Kt(A,y){let{colorSpace:O,format:nt,type:ct}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return y;if(O!==Er&&O!==Hi)if(ve.getTransfer(O)===Ue){if(nt!==Yn||ct!==Mi)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",O);return y}function oe(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)h.width=A.displayWidth,h.height=A.displayHeight;else h.width=A.width,h.height=A.height;return h}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=ot,this.setTexture2DArray=J,this.setTexture3D=ht,this.setTextureCube=q,this.rebindTextures=P,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=ft}function P_(t,e){function n(i,s=Hi){let r,a=ve.getTransfer(s);if(i===Mi)return t.UNSIGNED_BYTE;if(i===rl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===al)return t.UNSIGNED_SHORT_5_5_5_1;if(i===uu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===du)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===cu)return t.BYTE;if(i===hu)return t.SHORT;if(i===Mr)return t.UNSIGNED_SHORT;if(i===sl)return t.INT;if(i===Us)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===br)return t.HALF_FLOAT;if(i===fu)return t.ALPHA;if(i===pu)return t.RGB;if(i===Yn)return t.RGBA;if(i===Ca)return t.DEPTH_COMPONENT;if(i===Sr)return t.DEPTH_STENCIL;if(i===mu)return t.RED;if(i===ol)return t.RED_INTEGER;if(i===gu)return t.RG;if(i===ll)return t.RG_INTEGER;if(i===cl)return t.RGBA_INTEGER;if(i===Ia||i===Pa||i===La||i===Da)if(a===Ue)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===ul||i===dl||i===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pl||i===ml||i===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pl||i===ml)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_l||i===xl||i===yl||i===vl||i===Ml||i===bl||i===Sl||i===El||i===Tl||i===wl||i===Al||i===Rl||i===Cl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pl)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Nl||i===Fl||i===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ns)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`;class vd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ga(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:L_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Xe(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Md extends Si{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,d=null,f=null,u=null,g=null,v=typeof XRWebGLBinding<"u",_=new vd,p={},m=e.getContextAttributes(),D=null,S=null,w=[],U=[],R=new xt,I=null,H=new on;H.viewport=new Pe;let T=new on;T.viewport=new Pe;let M=[H,T],C=new gc,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let Tt=w[rt];if(Tt===void 0)Tt=new Rr,w[rt]=Tt;return Tt.getTargetRaySpace()},this.getControllerGrip=function(rt){let Tt=w[rt];if(Tt===void 0)Tt=new Rr,w[rt]=Tt;return Tt.getGripSpace()},this.getHand=function(rt){let Tt=w[rt];if(Tt===void 0)Tt=new Rr,w[rt]=Tt;return Tt.getHandSpace()};function W(rt){let Tt=U.indexOf(rt.inputSource);if(Tt===-1)return;let Mt=w[Tt];if(Mt!==void 0)Mt.update(rt.inputSource,rt.frame,l||r),Mt.dispatchEvent({type:rt.type,data:rt.inputSource})}function ot(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",ot),i.removeEventListener("inputsourceschange",J);for(let rt=0;rt<w.length;rt++){let Tt=U[rt];if(Tt===null)continue;U[rt]=null,w[rt].disconnect(Tt)}k=null,V=null,_.reset();for(let rt in p)delete p[rt];t.setRenderTarget(D),u=null,f=null,d=null,i=null,S=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){if(s=rt,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){if(a=rt,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(rt){l=rt},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(d===null&&v)d=new XRWebGLBinding(i,e);return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(rt){if(i=rt,i!==null){if(D=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",ot),i.addEventListener("inputsourceschange",J),m.xrCompatible!==!0)await e.makeXRCompatible();if(I=t.getPixelRatio(),t.getSize(R),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new li(u.framebufferWidth,u.framebufferHeight,{format:Yn,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt=null,Lt=null,Vt=null;if(m.depth)Vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=m.stencil?Sr:Ca,Lt=m.stencil?Ns:Us;let ee={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ee),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new li(f.textureWidth,f.textureHeight,{format:Yn,type:Mi,depthTexture:new ka(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(rt){for(let Tt=0;Tt<rt.removed.length;Tt++){let Mt=rt.removed[Tt],Lt=U.indexOf(Mt);if(Lt>=0)U[Lt]=null,w[Lt].disconnect(Mt)}for(let Tt=0;Tt<rt.added.length;Tt++){let Mt=rt.added[Tt],Lt=U.indexOf(Mt);if(Lt===-1){for(let ee=0;ee<w.length;ee++)if(ee>=U.length){U.push(Mt),Lt=ee;break}else if(U[ee]===null){U[ee]=Mt,Lt=ee;break}if(Lt===-1)break}let Vt=w[Lt];if(Vt)Vt.connect(Mt)}}let ht=new L,q=new L;function St(rt,Tt,Mt){ht.setFromMatrixPosition(Tt.matrixWorld),q.setFromMatrixPosition(Mt.matrixWorld);let Lt=ht.distanceTo(q),Vt=Tt.projectionMatrix.elements,ee=Mt.projectionMatrix.elements,Me=Vt[14]/(Vt[10]-1),P=Vt[14]/(Vt[10]+1),lt=(Vt[9]+1)/Vt[5],tt=(Vt[9]-1)/Vt[5],et=(Vt[8]-1)/Vt[0],it=(ee[8]+1)/ee[0],yt=Me*et,gt=Me*it,ft=Lt/(-et+it),re=ft*-et;if(Tt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(re),rt.translateZ(ft),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Vt[10]===-1)rt.projectionMatrix.copy(Tt.projectionMatrix),rt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse);else{let Kt=Me+ft,oe=P+ft,A=yt-re,y=gt+(Lt-re),O=lt*P/oe*Kt,nt=tt*P/oe*Kt;rt.projectionMatrix.makePerspective(A,y,O,nt,Kt,oe),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function bt(rt,Tt){if(Tt===null)rt.matrixWorld.copy(rt.matrix);else rt.matrixWorld.multiplyMatrices(Tt.matrixWorld,rt.matrix);rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(i===null)return;let{near:Tt,far:Mt}=rt;if(_.texture!==null){if(_.depthNear>0)Tt=_.depthNear;if(_.depthFar>0)Mt=_.depthFar}if(C.near=T.near=H.near=Tt,C.far=T.far=H.far=Mt,k!==C.near||V!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,V=C.far;C.layers.mask=rt.layers.mask|6,H.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let Lt=rt.parent,Vt=C.cameras;bt(C,Lt);for(let ee=0;ee<Vt.length;ee++)bt(Vt[ee],Lt);if(Vt.length===2)St(C,H,T);else C.projectionMatrix.copy(H.projectionMatrix);Yt(rt,C,Lt)};function Yt(rt,Tt,Mt){if(Mt===null)rt.matrix.copy(Tt.matrixWorld);else rt.matrix.copy(Mt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(Tt.matrixWorld);if(rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(Tt.projectionMatrix),rt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),rt.isPerspectiveCamera)rt.fov=ws*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(f===null&&u===null)return;return o},this.setFoveation=function(rt){if(o=rt,f!==null)f.fixedFoveation=rt;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=rt},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(rt){return p[rt]};let ie=null;function we(rt,Tt){if(h=Tt.getViewerPose(l||r),g=Tt,h!==null){let Mt=h.views;if(u!==null)t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S);let Lt=!1;if(Mt.length!==C.cameras.length)C.cameras.length=0,Lt=!0;for(let P=0;P<Mt.length;P++){let lt=Mt[P],tt=null;if(u!==null)tt=u.getViewport(lt);else{let it=d.getViewSubImage(f,lt);if(tt=it.viewport,P===0)t.setRenderTargetTextures(S,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(S)}let et=M[P];if(et===void 0)et=new on,et.layers.enable(P),et.viewport=new Pe,M[P]=et;if(et.matrix.fromArray(lt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(lt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(tt.x,tt.y,tt.width,tt.height),P===0)C.matrix.copy(et.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(Lt===!0)C.cameras.push(et)}let Vt=i.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let P=d.getDepthInformation(Mt[0]);if(P&&P.isValid&&P.texture)_.init(P,i.renderState)}if(Vt&&Vt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let P=0;P<Mt.length;P++){let lt=Mt[P].camera;if(lt){let tt=p[lt];if(!tt)tt=new Ga,p[lt]=tt;let et=d.getCameraImage(lt);tt.sourceTexture=et}}}}for(let Mt=0;Mt<w.length;Mt++){let Lt=U[Mt],Vt=w[Mt];if(Lt!==null&&Vt!==void 0)Vt.update(Lt,Tt,l||r)}if(ie)ie(rt,Tt);if(Tt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Tt});g=null}let ae=new hd;ae.setAnimationLoop(we),this.setAnimationLoop=function(rt){ie=rt},this.dispose=function(){}}}var $i=new Hn,U_=new De;function N_(t,e){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,ql(t)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,D,S,w){if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial)r(p,m);else if(m.isMeshToonMaterial)r(p,m),f(p,m);else if(m.isMeshPhongMaterial)r(p,m),d(p,m);else if(m.isMeshStandardMaterial){if(r(p,m),u(p,m),m.isMeshPhysicalMaterial)g(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),v(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),_(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(a(p,m),m.isLineDashedMaterial)o(p,m)}else if(m.isPointsMaterial)l(p,m,D,S);else if(m.isSpriteMaterial)h(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Sn)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Sn)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let D=e.get(m),{envMap:S,envMapRotation:w}=D;if(S){if(p.envMap.value=S,$i.copy(w),$i.x*=-1,$i.y*=-1,$i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)$i.y*=-1,$i.z*=-1;p.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler($i)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function a(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,D,S){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*D,p.scale.value=S*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function f(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function u(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function g(p,m,D){if(p.ior.value=m.ior,m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=D.texture,p.transmissionSamplerSize.value.set(D.width,D.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function v(p,m){if(m.matcap)p.matcap.value=m.matcap}function _(p,m){let D=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(D.matrixWorld),p.nearDistance.value=D.shadow.camera.near,p.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function F_(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(D,S){let w=S.program;i.uniformBlockBinding(D,w)}function h(D,S){let w=s[D.id];if(w===void 0)v(D),w=d(D),s[D.id]=w,D.addEventListener("dispose",p);let U=S.program;i.updateUBOMapping(D,U);let R=e.render.frame;if(r[D.id]!==R)u(D),r[D.id]=R}function d(D){let S=f();D.__bindingPointIndex=S;let w=t.createBuffer(),{__size:U,usage:R}=D;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,U,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,w),w}function f(){for(let D=0;D<o;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(D){let S=s[D.id],{uniforms:w,__cache:U}=D;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let R=0,I=w.length;R<I;R++){let H=Array.isArray(w[R])?w[R]:[w[R]];for(let T=0,M=H.length;T<M;T++){let C=H[T];if(g(C,R,T,U)===!0){let k=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],W=0;for(let ot=0;ot<V.length;ot++){let J=V[ot],ht=_(J);if(typeof J==="number"||typeof J==="boolean")C.__data[0]=J,t.bufferSubData(t.UNIFORM_BUFFER,k+W,C.__data);else if(J.isMatrix3)C.__data[0]=J.elements[0],C.__data[1]=J.elements[1],C.__data[2]=J.elements[2],C.__data[3]=0,C.__data[4]=J.elements[3],C.__data[5]=J.elements[4],C.__data[6]=J.elements[5],C.__data[7]=0,C.__data[8]=J.elements[6],C.__data[9]=J.elements[7],C.__data[10]=J.elements[8],C.__data[11]=0;else J.toArray(C.__data,W),W+=ht.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,k,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(D,S,w,U){let R=D.value,I=S+"_"+w;if(U[I]===void 0){if(typeof R==="number"||typeof R==="boolean")U[I]=R;else U[I]=R.clone();return!0}else{let H=U[I];if(typeof R==="number"||typeof R==="boolean"){if(H!==R)return U[I]=R,!0}else if(H.equals(R)===!1)return H.copy(R),!0}return!1}function v(D){let S=D.uniforms,w=0,U=16;for(let I=0,H=S.length;I<H;I++){let T=Array.isArray(S[I])?S[I]:[S[I]];for(let M=0,C=T.length;M<C;M++){let k=T[M],V=Array.isArray(k.value)?k.value:[k.value];for(let W=0,ot=V.length;W<ot;W++){let J=V[W],ht=_(J),q=w%U,St=q%ht.boundary,bt=q+St;if(w+=St,bt!==0&&U-bt<ht.storage)w+=U-bt;k.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=ht.storage}}}let R=w%U;if(R>0)w+=U-R;return D.__size=w,D.__cache={},this}function _(D){let S={boundary:0,storage:0};if(typeof D==="number"||typeof D==="boolean")S.boundary=4,S.storage=4;else if(D.isVector2)S.boundary=8,S.storage=8;else if(D.isVector3||D.isColor)S.boundary=16,S.storage=12;else if(D.isVector4)S.boundary=16,S.storage=16;else if(D.isMatrix3)S.boundary=48,S.storage=48;else if(D.isMatrix4)S.boundary=64,S.storage=64;else if(D.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D);return S}function p(D){let S=D.target;S.removeEventListener("dispose",p);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),t.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let D in s)t.deleteBuffer(s[D]);a=[],s={},r={}}return{bind:l,update:h,dispose:m}}class Cc{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let g=new Uint32Array(4),v=new Int32Array(4),_=null,p=null,m=[],D=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,w=!1;this._outputColorSpace=oi;let U=0,R=0,I=null,H=-1,T=null,M=new Pe,C=new Pe,k=null,V=new te(0),W=0,{width:ot,height:J}=e,ht=1,q=null,St=null,bt=new Pe(0,0,ot,J),Yt=new Pe(0,0,ot,J),ie=!1,we=new Ir,ae=!1,rt=!1,Tt=new De,Mt=new L,Lt=new Pe,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Me(){return I===null?ht:1}let P=n;function lt(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Rh}`);if(e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),P===null){if(P=lt("webgl2",E),P===null)if(lt("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let tt,et,it,yt,gt,ft,re,Kt,oe,A,y,O,nt,ct,K,Pt,_t,Nt,Wt,mt,At,Et,kt,It;function ce(){if(tt=new tg(P),tt.init(),Et=new P_(P,tt),et=new q0(P,tt,t,Et),it=new C_(P,tt),et.reversedDepthBuffer&&f)it.buffers.depth.setReversed(!0);yt=new ig(P),gt=new g_,ft=new I_(P,tt,it,gt,et,Et,yt),re=new J0(S),Kt=new j0(S),oe=new cp(P),kt=new X0(P,oe),A=new eg(P,oe,yt,kt),y=new rg(P,A,oe,yt),Wt=new sg(P,et,ft),Pt=new Z0(gt),O=new m_(S,re,Kt,tt,et,kt,Pt),nt=new N_(S,gt),ct=new x_,K=new E_(tt),Nt=new W0(S,re,Kt,it,y,u,o),_t=new A_(S,y,et),It=new F_(P,yt,et,it),mt=new Y0(P,tt,yt),At=new ng(P,tt,yt),yt.programs=O.programs,S.capabilities=et,S.extensions=tt,S.properties=gt,S.renderLists=ct,S.shadowMap=_t,S.state=it,S.info=yt}ce();let N=new Md(S,P);this.xr=N,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=tt.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=tt.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(E){if(E===void 0)return;ht=E,this.setSize(ot,J,!1)},this.getSize=function(E){return E.set(ot,J)},this.setSize=function(E,B,G=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ot=E,J=B,e.width=Math.floor(E*ht),e.height=Math.floor(B*ht),G===!0)e.style.width=E+"px",e.style.height=B+"px";this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(ot*ht,J*ht).floor()},this.setDrawingBufferSize=function(E,B,G){ot=E,J=B,ht=G,e.width=Math.floor(E*G),e.height=Math.floor(B*G),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(M)},this.getViewport=function(E){return E.copy(bt)},this.setViewport=function(E,B,G,X){if(E.isVector4)bt.set(E.x,E.y,E.z,E.w);else bt.set(E,B,G,X);it.viewport(M.copy(bt).multiplyScalar(ht).round())},this.getScissor=function(E){return E.copy(Yt)},this.setScissor=function(E,B,G,X){if(E.isVector4)Yt.set(E.x,E.y,E.z,E.w);else Yt.set(E,B,G,X);it.scissor(C.copy(Yt).multiplyScalar(ht).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){it.setScissorTest(ie=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,G=!0){let X=0;if(E){let z=!1;if(I!==null){let pt=I.texture.format;z=pt===cl||pt===ll||pt===ol}if(z){let pt=I.texture.type,wt=pt===Mi||pt===Us||pt===Mr||pt===Ns||pt===rl||pt===al,Ft=Nt.getClearColor(),Dt=Nt.getClearAlpha(),{r:qt,g:Zt,b:Gt}=Ft;if(wt)g[0]=qt,g[1]=Zt,g[2]=Gt,g[3]=Dt,P.clearBufferuiv(P.COLOR,0,g);else v[0]=qt,v[1]=Zt,v[2]=Gt,v[3]=Dt,P.clearBufferiv(P.COLOR,0,v)}else X|=P.COLOR_BUFFER_BIT}if(B)X|=P.DEPTH_BUFFER_BIT;if(G)X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Nt.dispose(),ct.dispose(),K.dispose(),gt.dispose(),re.dispose(),Kt.dispose(),y.dispose(),kt.dispose(),It.dispose(),O.dispose(),N.dispose(),N.removeEventListener("sessionstart",gn),N.removeEventListener("sessionend",En),Ln.stop()};function Rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=yt.autoReset,B=_t.enabled,G=_t.autoUpdate,X=_t.needsUpdate,z=_t.type;ce(),yt.autoReset=E,_t.enabled=B,_t.autoUpdate=G,_t.needsUpdate=X,_t.type=z}function Ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function dt(E){let B=E.target;B.removeEventListener("dispose",dt),st(B)}function st(E){Bt(E),gt.remove(E)}function Bt(E){let B=gt.get(E).programs;if(B!==void 0){if(B.forEach(function(G){O.releaseProgram(G)}),E.isShaderMaterial)O.releaseShaderCache(E)}}this.renderBufferDirect=function(E,B,G,X,z,pt){if(B===null)B=Vt;let wt=z.isMesh&&z.matrixWorld.determinant()<0,Ft=Br(E,B,G,X,z);it.setMaterial(X,wt);let Dt=G.index,qt=1;if(X.wireframe===!0){if(Dt=A.getWireframeAttribute(G),Dt===void 0)return;qt=2}let Zt=G.drawRange,Gt=G.attributes.position,de=Zt.start*qt,be=(Zt.start+Zt.count)*qt;if(pt!==null)de=Math.max(de,pt.start*qt),be=Math.min(be,(pt.start+pt.count)*qt);if(Dt!==null)de=Math.max(de,0),be=Math.min(be,Dt.count);else if(Gt!==void 0&&Gt!==null)de=Math.max(de,0),be=Math.min(be,Gt.count);let Le=be-de;if(Le<0||Le===1/0)return;kt.setup(z,X,Ft,G,Dt);let xe,me=mt;if(Dt!==null)xe=oe.get(Dt),me=At,me.setIndex(xe);if(z.isMesh)if(X.wireframe===!0)it.setLineWidth(X.wireframeLinewidth*Me()),me.setMode(P.LINES);else me.setMode(P.TRIANGLES);else if(z.isLine){let Xt=X.linewidth;if(Xt===void 0)Xt=1;if(it.setLineWidth(Xt*Me()),z.isLineSegments)me.setMode(P.LINES);else if(z.isLineLoop)me.setMode(P.LINE_LOOP);else me.setMode(P.LINE_STRIP)}else if(z.isPoints)me.setMode(P.POINTS);else if(z.isSprite)me.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(!tt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Xt,_multiDrawCounts:Te,_multiDrawCount:ne}=z,hn=Dt?oe.get(Dt).bytesPerElement:1,di=gt.get(X).currentProgram.getUniforms();for(let je=0;je<ne;je++)di.setValue(P,"_gl_DrawID",je),me.render(Xt[je]/hn,Te[je])}else me.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)me.renderInstances(de,Le,z.count);else if(G.isInstancedBufferGeometry){let Xt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,Xt);me.renderInstances(de,Le,Te)}else me.render(de,Le)};function Qt(E,B,G){if(E.transparent===!0&&E.side===An&&E.forceSinglePass===!1)E.side=Sn,E.needsUpdate=!0,Ci(E,B,G),E.side=Cs,E.needsUpdate=!0,Ci(E,B,G),E.side=An;else Ci(E,B,G)}this.compile=function(E,B,G=null){if(G===null)G=E;if(p=K.get(G),p.init(B),D.push(p),G.traverseVisible(function(z){if(z.isLight&&z.layers.test(B.layers)){if(p.pushLight(z),z.castShadow)p.pushShadow(z)}}),E!==G)E.traverseVisible(function(z){if(z.isLight&&z.layers.test(B.layers)){if(p.pushLight(z),z.castShadow)p.pushShadow(z)}});p.setupLights();let X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pt=z.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){let Ft=pt[wt];Qt(Ft,G,z),X.add(Ft)}else Qt(pt,G,z),X.add(pt)}),p=D.pop(),X},this.compileAsync=function(E,B,G=null){let X=this.compile(E,B,G);return new Promise((z)=>{function pt(){if(X.forEach(function(wt){if(gt.get(wt).currentProgram.isReady())X.delete(wt)}),X.size===0){z(E);return}setTimeout(pt,10)}if(tt.get("KHR_parallel_shader_compile")!==null)pt();else setTimeout(pt,10)})};let Se=null;function Ee(E){if(Se)Se(E)}function gn(){Ln.stop()}function En(){Ln.start()}let Ln=new hd;if(Ln.setAnimationLoop(Ee),typeof self<"u")Ln.setContext(self);this.setAnimationLoop=function(E){Se=E,N.setAnimationLoop(E),E===null?Ln.stop():Ln.start()},N.addEventListener("sessionstart",gn),N.addEventListener("sessionend",En),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(N.enabled===!0&&N.isPresenting===!0){if(N.cameraAutoUpdate===!0)N.updateCamera(B);B=N.getCamera()}if(E.isScene===!0)E.onBeforeRender(S,E,B,I);if(p=K.get(E,D.length),p.init(B),D.push(p),Tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),we.setFromProjectionMatrix(Tt,kl,B.reversedDepth),rt=this.localClippingEnabled,ae=Pt.init(this.clippingPlanes,rt),_=ct.get(E,m.length),_.init(),m.push(_),N.enabled===!0&&N.isPresenting===!0){let pt=S.xr.getDepthSensingMesh();if(pt!==null)ts(pt,B,-1/0,S.sortObjects)}if(ts(E,B,0,S.sortObjects),_.finish(),S.sortObjects===!0)_.sort(q,St);if(ee=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,ee)Nt.addToRenderList(_,E);if(this.info.render.frame++,ae===!0)Pt.beginShadows();let G=p.state.shadowsArray;if(_t.render(G,E,B),ae===!0)Pt.endShadows();if(this.info.autoReset===!0)this.info.reset();let X=_.opaque,z=_.transmissive;if(p.setupLights(),B.isArrayCamera){let pt=B.cameras;if(z.length>0)for(let wt=0,Ft=pt.length;wt<Ft;wt++){let Dt=pt[wt];ns(X,z,E,Dt)}if(ee)Nt.render(E);for(let wt=0,Ft=pt.length;wt<Ft;wt++){let Dt=pt[wt];es(_,E,Dt,Dt.viewport)}}else{if(z.length>0)ns(X,z,E,B);if(ee)Nt.render(E);es(_,E,B)}if(I!==null&&R===0)ft.updateMultisampleRenderTarget(I),ft.updateRenderTargetMipmap(I);if(E.isScene===!0)E.onAfterRender(S,E,B);if(kt.resetDefaultState(),H=-1,T=null,D.pop(),D.length>0){if(p=D[D.length-1],ae===!0)Pt.setGlobalState(S.clippingPlanes,p.state.camera)}else p=null;if(m.pop(),m.length>0)_=m[m.length-1];else _=null};function ts(E,B,G,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(B)}else if(E.isLight){if(p.pushLight(E),E.castShadow)p.pushShadow(E)}else if(E.isSprite){if(!E.frustumCulled||we.intersectsSprite(E)){if(X)Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);let wt=y.update(E),Ft=E.material;if(Ft.visible)_.push(E,wt,Ft,G,Lt.z,null)}}else if(E.isMesh||E.isLine||E.isPoints){if(!E.frustumCulled||we.intersectsObject(E)){let wt=y.update(E),Ft=E.material;if(X){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();Lt.copy(E.boundingSphere.center)}else{if(wt.boundingSphere===null)wt.computeBoundingSphere();Lt.copy(wt.boundingSphere.center)}Lt.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)}if(Array.isArray(Ft)){let Dt=wt.groups;for(let qt=0,Zt=Dt.length;qt<Zt;qt++){let Gt=Dt[qt],de=Ft[Gt.materialIndex];if(de&&de.visible)_.push(E,wt,de,G,Lt.z,Gt)}}else if(Ft.visible)_.push(E,wt,Ft,G,Lt.z,null)}}}let pt=E.children;for(let wt=0,Ft=pt.length;wt<Ft;wt++)ts(pt[wt],B,G,X)}function es(E,B,G,X){let{opaque:z,transmissive:pt,transparent:wt}=E;if(p.setupLightsView(G),ae===!0)Pt.setGlobalState(S.clippingPlanes,G);if(X)it.viewport(M.copy(X));if(z.length>0)$n(z,B,G);if(pt.length>0)$n(pt,B,G);if(wt.length>0)$n(wt,B,G);it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function ns(E,B,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[X.id]===void 0)p.state.transmissionRenderTarget[X.id]=new li(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?br:Mi,minFilter:Ds,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace});let pt=p.state.transmissionRenderTarget[X.id],wt=X.viewport||M;pt.setSize(wt.z*S.transmissionResolutionScale,wt.w*S.transmissionResolutionScale);let Ft=S.getRenderTarget(),Dt=S.getActiveCubeFace(),qt=S.getActiveMipmapLevel();if(S.setRenderTarget(pt),S.getClearColor(V),W=S.getClearAlpha(),W<1)S.setClearColor(16777215,0.5);if(S.clear(),ee)Nt.render(G);let Zt=S.toneMapping;S.toneMapping=ai;let Gt=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(p.setupLightsView(X),ae===!0)Pt.setGlobalState(S.clippingPlanes,X);if($n(E,G,X),ft.updateMultisampleRenderTarget(pt),ft.updateRenderTargetMipmap(pt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let be=0,Le=B.length;be<Le;be++){let xe=B[be],{object:me,geometry:Xt,material:Te,group:ne}=xe;if(Te.side===An&&me.layers.test(X.layers)){let hn=Te.side;Te.side=Sn,Te.needsUpdate=!0,qs(me,G,X,Xt,Te,ne),Te.side=hn,Te.needsUpdate=!0,de=!0}}if(de===!0)ft.updateMultisampleRenderTarget(pt),ft.updateRenderTargetMipmap(pt)}if(S.setRenderTarget(Ft,Dt,qt),S.setClearColor(V,W),Gt!==void 0)X.viewport=Gt;S.toneMapping=Zt}function $n(E,B,G){let X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,pt=E.length;z<pt;z++){let wt=E[z],{object:Ft,geometry:Dt,group:qt,material:Zt}=wt;if(Zt.allowOverride===!0&&X!==null)Zt=X;if(Ft.layers.test(G.layers))qs(Ft,B,G,Dt,Zt,qt)}}function qs(E,B,G,X,z,pt){if(E.onBeforeRender(S,B,G,X,z,pt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(S,B,G,X,E,pt),z.transparent===!0&&z.side===An&&z.forceSinglePass===!1)z.side=Sn,z.needsUpdate=!0,S.renderBufferDirect(G,B,X,z,E,pt),z.side=Cs,z.needsUpdate=!0,S.renderBufferDirect(G,B,X,z,E,pt),z.side=An;else S.renderBufferDirect(G,B,X,z,E,pt);E.onAfterRender(S,B,G,X,z,pt)}function Ci(E,B,G){if(B.isScene!==!0)B=Vt;let X=gt.get(E),z=p.state.lights,pt=p.state.shadowsArray,wt=z.state.version,Ft=O.getParameters(E,z.state,pt,B,G),Dt=O.getProgramCacheKey(Ft),qt=X.programs;if(X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?Kt:re).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,qt===void 0)E.addEventListener("dispose",dt),qt=new Map,X.programs=qt;let Zt=qt.get(Dt);if(Zt!==void 0){if(X.currentProgram===Zt&&X.lightsStateVersion===wt)return hi(E,Ft),Zt}else Ft.uniforms=O.getUniforms(E),E.onBeforeCompile(Ft,S),Zt=O.acquireProgram(Ft,Dt),qt.set(Dt,Zt),X.uniforms=Ft.uniforms;let Gt=X.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Gt.clippingPlanes=Pt.uniform;if(hi(E,Ft),X.needsLights=ro(E),X.lightsStateVersion=wt,X.needsLights)Gt.ambientLightColor.value=z.state.ambient,Gt.lightProbe.value=z.state.probe,Gt.directionalLights.value=z.state.directional,Gt.directionalLightShadows.value=z.state.directionalShadow,Gt.spotLights.value=z.state.spot,Gt.spotLightShadows.value=z.state.spotShadow,Gt.rectAreaLights.value=z.state.rectArea,Gt.ltc_1.value=z.state.rectAreaLTC1,Gt.ltc_2.value=z.state.rectAreaLTC2,Gt.pointLights.value=z.state.point,Gt.pointLightShadows.value=z.state.pointShadow,Gt.hemisphereLights.value=z.state.hemi,Gt.directionalShadowMap.value=z.state.directionalShadowMap,Gt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Gt.spotShadowMap.value=z.state.spotShadowMap,Gt.spotLightMatrix.value=z.state.spotLightMatrix,Gt.spotLightMap.value=z.state.spotLightMap,Gt.pointShadowMap.value=z.state.pointShadowMap,Gt.pointShadowMatrix.value=z.state.pointShadowMatrix;return X.currentProgram=Zt,X.uniformsList=null,Zt}function Vn(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Or.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function hi(E,B){let G=gt.get(E);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function Br(E,B,G,X,z){if(B.isScene!==!0)B=Vt;ft.resetTextureUnits();let pt=B.fog,wt=X.isMeshStandardMaterial?B.environment:null,Ft=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Er,Dt=(X.isMeshStandardMaterial?Kt:re).get(X.envMap||wt),qt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Zt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!G.morphAttributes.position,de=!!G.morphAttributes.normal,be=!!G.morphAttributes.color,Le=ai;if(X.toneMapped){if(I===null||I.isXRRenderTarget===!0)Le=S.toneMapping}let xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,me=xe!==void 0?xe.length:0,Xt=gt.get(X),Te=p.state.lights;if(ae===!0){if(rt===!0||E!==T){let Ye=E===T&&X.id===H;Pt.setState(X,E,Ye)}}let ne=!1;if(X.version===Xt.__version){if(Xt.needsLights&&Xt.lightsStateVersion!==Te.state.version)ne=!0;else if(Xt.outputColorSpace!==Ft)ne=!0;else if(z.isBatchedMesh&&Xt.batching===!1)ne=!0;else if(!z.isBatchedMesh&&Xt.batching===!0)ne=!0;else if(z.isBatchedMesh&&Xt.batchingColor===!0&&z.colorTexture===null)ne=!0;else if(z.isBatchedMesh&&Xt.batchingColor===!1&&z.colorTexture!==null)ne=!0;else if(z.isInstancedMesh&&Xt.instancing===!1)ne=!0;else if(!z.isInstancedMesh&&Xt.instancing===!0)ne=!0;else if(z.isSkinnedMesh&&Xt.skinning===!1)ne=!0;else if(!z.isSkinnedMesh&&Xt.skinning===!0)ne=!0;else if(z.isInstancedMesh&&Xt.instancingColor===!0&&z.instanceColor===null)ne=!0;else if(z.isInstancedMesh&&Xt.instancingColor===!1&&z.instanceColor!==null)ne=!0;else if(z.isInstancedMesh&&Xt.instancingMorph===!0&&z.morphTexture===null)ne=!0;else if(z.isInstancedMesh&&Xt.instancingMorph===!1&&z.morphTexture!==null)ne=!0;else if(Xt.envMap!==Dt)ne=!0;else if(X.fog===!0&&Xt.fog!==pt)ne=!0;else if(Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Pt.numPlanes||Xt.numIntersection!==Pt.numIntersection))ne=!0;else if(Xt.vertexAlphas!==qt)ne=!0;else if(Xt.vertexTangents!==Zt)ne=!0;else if(Xt.morphTargets!==Gt)ne=!0;else if(Xt.morphNormals!==de)ne=!0;else if(Xt.morphColors!==be)ne=!0;else if(Xt.toneMapping!==Le)ne=!0;else if(Xt.morphTargetsCount!==me)ne=!0}else ne=!0,Xt.__version=X.version;let hn=Xt.currentProgram;if(ne===!0)hn=Ci(X,B,z);let di=!1,je=!1,Ii=!1,Re=hn.getUniforms(),un=Xt.uniforms;if(it.useProgram(hn.program))di=!0,je=!0,Ii=!0;if(X.id!==H)H=X.id,je=!0;if(di||T!==E){if(it.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();Re.setValue(P,"projectionMatrix",E.projectionMatrix),Re.setValue(P,"viewMatrix",E.matrixWorldInverse);let tn=Re.map.cameraPosition;if(tn!==void 0)tn.setValue(P,Mt.setFromMatrixPosition(E.matrixWorld));if(et.logarithmicDepthBuffer)Re.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)Re.setValue(P,"isOrthographic",E.isOrthographicCamera===!0);if(T!==E)T=E,je=!0,Ii=!0}if(z.isSkinnedMesh){Re.setOptional(P,z,"bindMatrix"),Re.setOptional(P,z,"bindMatrixInverse");let Ye=z.skeleton;if(Ye){if(Ye.boneTexture===null)Ye.computeBoneTexture();Re.setValue(P,"boneTexture",Ye.boneTexture,ft)}}if(z.isBatchedMesh){if(Re.setOptional(P,z,"batchingTexture"),Re.setValue(P,"batchingTexture",z._matricesTexture,ft),Re.setOptional(P,z,"batchingIdTexture"),Re.setValue(P,"batchingIdTexture",z._indirectTexture,ft),Re.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null)Re.setValue(P,"batchingColorTexture",z._colorsTexture,ft)}let nn=G.morphAttributes;if(nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)Wt.update(z,G,hn);if(je||Xt.receiveShadow!==z.receiveShadow)Xt.receiveShadow=z.receiveShadow,Re.setValue(P,"receiveShadow",z.receiveShadow);if(X.isMeshGouraudMaterial&&X.envMap!==null)un.envMap.value=Dt,un.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1;if(X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null)un.envMapIntensity.value=B.environmentIntensity;if(je){if(Re.setValue(P,"toneMappingExposure",S.toneMappingExposure),Xt.needsLights)zr(un,Ii);if(pt&&X.fog===!0)nt.refreshFogUniforms(un,pt);nt.refreshMaterialUniforms(un,X,ht,J,p.state.transmissionRenderTarget[E.id]),Or.upload(P,Vn(Xt),un,ft)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)Or.upload(P,Vn(Xt),un,ft),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)Re.setValue(P,"center",z.center);if(Re.setValue(P,"modelViewMatrix",z.modelViewMatrix),Re.setValue(P,"normalMatrix",z.normalMatrix),Re.setValue(P,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ye=X.uniformsGroups;for(let tn=0,Zs=Ye.length;tn<Zs;tn++){let Dn=Ye[tn];It.update(Dn,hn),It.bind(Dn,hn)}}return hn}function zr(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function ro(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,B,G){let X=gt.get(E);if(X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;gt.get(E.texture).__webglTexture=B,gt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let G=gt.get(E);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let ui=P.createFramebuffer();this.setRenderTarget=function(E,B=0,G=0){I=E,U=B,R=G;let X=!0,z=null,pt=!1,wt=!1;if(E){let Dt=gt.get(E);if(Dt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Dt.__webglFramebuffer===void 0)ft.setupRenderTarget(E);else if(Dt.__hasExternalTextures)ft.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Gt=E.depthTexture;if(Dt.__boundDepthTexture!==Gt){if(Gt!==null&&gt.has(Gt)&&(E.width!==Gt.image.width||E.height!==Gt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(E)}}let qt=E.texture;if(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)wt=!0;let Zt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Zt[B]))z=Zt[B][G];else z=Zt[B];pt=!0}else if(E.samples>0&&ft.useMultisampledRTT(E)===!1)z=gt.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Zt))z=Zt[G];else z=Zt;M.copy(E.viewport),C.copy(E.scissor),k=E.scissorTest}else M.copy(bt).multiplyScalar(ht).floor(),C.copy(Yt).multiplyScalar(ht).floor(),k=ie;if(G!==0)z=ui;if(it.bindFramebuffer(P.FRAMEBUFFER,z)&&X)it.drawBuffers(E,z);if(it.viewport(M),it.scissor(C),it.setScissorTest(k),pt){let Dt=gt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Dt.__webglTexture,G)}else if(wt){let Dt=B;for(let qt=0;qt<E.textures.length;qt++){let Zt=gt.get(E.textures[qt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+qt,Zt.__webglTexture,G,Dt)}}else if(E!==null&&G!==0){let Dt=gt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dt.__webglTexture,G)}H=-1},this.readRenderTargetPixels=function(E,B,G,X,z,pt,wt,Ft=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0)Dt=Dt[wt];if(Dt){it.bindFramebuffer(P.FRAMEBUFFER,Dt);try{let qt=E.textures[Ft],{format:Zt,type:Gt}=qt;if(!et.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=E.width-X&&(G>=0&&G<=E.height-z)){if(E.textures.length>1)P.readBuffer(P.COLOR_ATTACHMENT0+Ft);P.readPixels(B,G,X,z,Et.convert(Zt),Et.convert(Gt),pt)}}finally{let qt=I!==null?gt.get(I).__webglFramebuffer:null;it.bindFramebuffer(P.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,B,G,X,z,pt,wt,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0)Dt=Dt[wt];if(Dt)if(B>=0&&B<=E.width-X&&(G>=0&&G<=E.height-z)){it.bindFramebuffer(P.FRAMEBUFFER,Dt);let qt=E.textures[Ft],{format:Zt,type:Gt}=qt;if(!et.textureFormatReadable(Zt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Gt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=P.createBuffer();if(P.bindBuffer(P.PIXEL_PACK_BUFFER,de),P.bufferData(P.PIXEL_PACK_BUFFER,pt.byteLength,P.STREAM_READ),E.textures.length>1)P.readBuffer(P.COLOR_ATTACHMENT0+Ft);P.readPixels(B,G,X,z,Et.convert(Zt),Et.convert(Gt),0);let be=I!==null?gt.get(I).__webglFramebuffer:null;it.bindFramebuffer(P.FRAMEBUFFER,be);let Le=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ru(P,Le,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,de),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pt),P.deleteBuffer(de),P.deleteSync(Le),pt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,G=0){let X=Math.pow(2,-G),z=Math.floor(E.image.width*X),pt=Math.floor(E.image.height*X),wt=B!==null?B.x:0,Ft=B!==null?B.y:0;ft.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,wt,Ft,z,pt),it.unbindTexture()};let is=P.createFramebuffer(),Kn=P.createFramebuffer();if(this.copyTextureToTexture=function(E,B,G=null,X=null,z=0,pt=null){if(pt===null)if(z!==0)As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=z,z=0;else pt=0;let wt,Ft,Dt,qt,Zt,Gt,de,be,Le,xe=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(G!==null)wt=G.max.x-G.min.x,Ft=G.max.y-G.min.y,Dt=G.isBox3?G.max.z-G.min.z:1,qt=G.min.x,Zt=G.min.y,Gt=G.isBox3?G.min.z:0;else{let nn=Math.pow(2,-z);if(wt=Math.floor(xe.width*nn),Ft=Math.floor(xe.height*nn),E.isDataArrayTexture)Dt=xe.depth;else if(E.isData3DTexture)Dt=Math.floor(xe.depth*nn);else Dt=1;qt=0,Zt=0,Gt=0}if(X!==null)de=X.x,be=X.y,Le=X.z;else de=0,be=0,Le=0;let me=Et.convert(B.format),Xt=Et.convert(B.type),Te;if(B.isData3DTexture)ft.setTexture3D(B,0),Te=P.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)ft.setTexture2DArray(B,0),Te=P.TEXTURE_2D_ARRAY;else ft.setTexture2D(B,0),Te=P.TEXTURE_2D;P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let ne=P.getParameter(P.UNPACK_ROW_LENGTH),hn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),di=P.getParameter(P.UNPACK_SKIP_PIXELS),je=P.getParameter(P.UNPACK_SKIP_ROWS),Ii=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gt);let Re=E.isDataArrayTexture||E.isData3DTexture,un=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let nn=gt.get(E),Ye=gt.get(B),tn=gt.get(nn.__renderTarget),Zs=gt.get(Ye.__renderTarget);it.bindFramebuffer(P.READ_FRAMEBUFFER,tn.__webglFramebuffer),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,Zs.__webglFramebuffer);for(let Dn=0;Dn<Dt;Dn++){if(Re)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(E).__webglTexture,z,Gt+Dn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(B).__webglTexture,pt,Le+Dn);P.blitFramebuffer(qt,Zt,wt,Ft,de,be,wt,Ft,P.DEPTH_BUFFER_BIT,P.NEAREST)}it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||gt.has(E)){let nn=gt.get(E),Ye=gt.get(B);it.bindFramebuffer(P.READ_FRAMEBUFFER,is),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,Kn);for(let tn=0;tn<Dt;tn++){if(Re)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,z,Gt+tn);else P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,z);if(un)P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ye.__webglTexture,pt,Le+tn);else P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ye.__webglTexture,pt);if(z!==0)P.blitFramebuffer(qt,Zt,wt,Ft,de,be,wt,Ft,P.COLOR_BUFFER_BIT,P.NEAREST);else if(un)P.copyTexSubImage3D(Te,pt,de,be,Le+tn,qt,Zt,wt,Ft);else P.copyTexSubImage2D(Te,pt,de,be,qt,Zt,wt,Ft)}it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(un)if(E.isDataTexture||E.isData3DTexture)P.texSubImage3D(Te,pt,de,be,Le,wt,Ft,Dt,me,Xt,xe.data);else if(B.isCompressedArrayTexture)P.compressedTexSubImage3D(Te,pt,de,be,Le,wt,Ft,Dt,me,xe.data);else P.texSubImage3D(Te,pt,de,be,Le,wt,Ft,Dt,me,Xt,xe);else if(E.isDataTexture)P.texSubImage2D(P.TEXTURE_2D,pt,de,be,wt,Ft,me,Xt,xe.data);else if(E.isCompressedTexture)P.compressedTexSubImage2D(P.TEXTURE_2D,pt,de,be,xe.width,xe.height,me,xe.data);else P.texSubImage2D(P.TEXTURE_2D,pt,de,be,wt,Ft,me,Xt,xe);if(P.pixelStorei(P.UNPACK_ROW_LENGTH,ne),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,hn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,di),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ii),pt===0&&B.generateMipmaps)P.generateMipmap(Te);it.unbindTexture()},this.initRenderTarget=function(E){if(gt.get(E).__webglFramebuffer===void 0)ft.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)ft.setTextureCube(E,0);else if(E.isData3DTexture)ft.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)ft.setTexture2DArray(E,0);else ft.setTexture2D(E,0);it.unbindTexture()},this.resetState=function(){U=0,R=0,I=null,it.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}var bd={chairman:{outfit:2171689,pants:2895411,hair:1513500,skin:15911332,accent:13936428,shoes:15921128},muse:{outfit:2303531,pants:2303531,hair:3815996,skin:15647644,accent:13936428,shoes:1842206},codex:{outfit:3027256,pants:3817287,hair:2369067,skin:15647644,accent:10470632,shoes:3355183},antigravity:{outfit:16118506,pants:9414856,hair:5981750,skin:15911332,accent:9138136,shoes:16777215},workbuddy:{outfit:3050356,pants:3494988,hair:2374453,skin:15911332,accent:15909424,shoes:16777215},doubao:{outfit:15981007,pants:14207164,hair:7031354,skin:16176051,accent:15240352,shoes:16777215,grey:!0},deepseek:{outfit:4157365,pants:3099246,hair:2241613,skin:15647644,accent:10470632,shoes:2830134}},ci={chairman:[-7.6,-4.9],muse:[-3.5,-4.9],codex:[-7.6,-0.8],antigravity:[-4.3,-0.8],workbuddy:[-1,-0.8],doubao:[-7.6,2.2],deepseek:[-4.3,2.2]},In=[-1,2.2],ji=[6,2],Ic=[[6.1,-3.55,Math.PI],[7.4,-3.55,Math.PI],[8.7,-3.55,Math.PI],[6.1,-5.45,0],[7.4,-5.45,0],[8.7,-5.45,0]];function Pn(t,e=0.85,n=0.02){return new Gn({color:t,roughness:e,metalness:n})}function j(t,e,n,i,s=0,r=0,a=0,o=0.85){let l=new $t(new kn(t,e,n),Pn(i,o));return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function zt(t,e,n,i,s=0,r=0,a=0,o=20,l=0.85){let h=new $t(new Wi(t,e,n,o),Pn(i,l));return h.position.set(s,r,a),h.castShadow=!0,h.receiveShadow=!0,h}function he(t,e,n=0,i=0,s=0,r=0.65){let a=new $t(new Yi(t,24,18),Pn(e,r));return a.position.set(n,i,s),a.castShadow=!0,a}function en(t,e,n){let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d");if(s)n(s);let r=new Ai(i);return r.anisotropy=4,r.colorSpace=oi,r}var B_=()=>en(512,512,(t)=>{t.fillStyle="#e3cda6",t.fillRect(0,0,512,512);for(let e=0;e<8;e++){t.fillStyle=e%2?"#dec49c":"#e8d2ac",t.fillRect(0,e*64,512,64),t.strokeStyle="rgba(160,128,84,0.35)",t.lineWidth=2,t.beginPath(),t.moveTo(0,e*64),t.lineTo(512,e*64),t.stroke(),t.strokeStyle="rgba(176,144,96,0.18)";for(let n=0;n<5;n++){let i=e*64+10+n*12;t.beginPath(),t.moveTo(0,i),t.bezierCurveTo(150,i+3,340,i-3,512,i+2),t.stroke()}t.fillStyle="rgba(160,128,84,0.4)",t.fillRect(e*197%512,e*64,3,64)}}),z_={"可用":"#2e8b5b","执行中":"#3f6fb5","额度耗尽":"#d97706","需要登录":"#c0392b","等待验收":"#7c5cbf","待接入":"#9a958c","通道":"#4a7fb5","董事长":"#b8860b","未知":"#9a958c"};function no(t,e,n){let i=en(440,140,(r)=>{if(r.clearRect(0,0,440,140),r.fillStyle="rgba(255,252,246,0.96)",r.beginPath(),r.roundRect(46,8,348,88,40),r.fill(),r.strokeStyle="rgba(60,55,45,0.20)",r.lineWidth=3,r.stroke(),r.fillStyle=z_[e]??"#9a958c",r.beginPath(),r.arc(92,52,14,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.arc(92,52,6,0,Math.PI*2),r.fill(),r.fillStyle="#23231f",r.textBaseline="middle",r.font="700 40px sans-serif",r.fillText(t,120,n?38:54),n)r.fillStyle="#7a7466",r.font=n.length>14?"24px sans-serif":"27px sans-serif",r.fillText(n,122,78);r.fillStyle="rgba(255,252,246,0.96)",r.beginPath(),r.moveTo(204,94),r.lineTo(236,94),r.lineTo(220,120),r.closePath(),r.fill()}),s=new Zn(new wi({map:i,transparent:!0,depthTest:!1}));return s.scale.set(2.5,0.8,1),s.renderOrder=20,s}function Sd(t){let e=en(512,150,(i)=>{i.clearRect(0,0,512,150),i.fillStyle="rgba(255,255,255,0.97)",i.beginPath(),i.roundRect(16,10,480,96,34),i.fill(),i.strokeStyle="rgba(31,92,70,0.35)",i.lineWidth=3,i.stroke(),i.fillStyle="#2b2b28",i.font="500 37px sans-serif",i.textAlign="center",i.textBaseline="middle";let s=t.length>16?`${t.slice(0,16)}…`:t;i.fillText(s,256,60),i.fillStyle="rgba(255,255,255,0.97)",i.beginPath(),i.moveTo(232,104),i.lineTo(268,104),i.lineTo(244,134),i.closePath(),i.fill()}),n=new Zn(new wi({map:e,transparent:!0,depthTest:!1,opacity:0}));return n.scale.set(2.7,0.79,1),n.renderOrder=21,n}function Pc(t,e){let n=en(128,128,(s)=>{s.clearRect(0,0,128,128),s.fillStyle=e,s.beginPath(),s.arc(64,64,48,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,255,255,0.9)",s.lineWidth=6,s.stroke(),s.fillStyle="#fff",s.font="700 60px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(t,64,69)}),i=new Zn(new wi({map:n,transparent:!0,depthTest:!1}));return i.scale.set(0.58,0.58,1),i.renderOrder=22,i}function H_(t){let e=bd[t]??bd.codex,n=e.grey===!0,i=n?13288116:e.outfit,s=n?12170152:e.pants,r=n?14472390:e.skin,a=n?11050898:e.hair,o=new jt,l=new jt;o.add(l);let h=he(0.34,s,0,0.68,0.02);h.scale.set(1.05,0.72,0.95);let d=zt(0.29,0.37,0.74,i,0,1.08,0),f=he(0.35,i,0,1.42,0);if(f.scale.set(1.12,0.68,0.9),l.add(h,d,f),t==="muse")l.add(j(0.3,0.56,0.05,16777215,0,1.24,0.31),j(0.09,0.46,0.06,e.accent,0,1.18,0.34),j(0.13,0.13,0.04,16777215,-0.22,1.36,0.3));else if(t==="chairman")l.add(j(0.05,0.6,0.04,3948358,0,1.16,0.33),he(0.055,e.accent,0.2,1.38,0.31));else if(t==="codex"){let M=he(0.3,i,0,1.52,-0.24);M.scale.set(1,0.8,0.7),l.add(M,j(0.34,0.18,0.05,2500911,0,0.92,0.33),j(0.035,0.3,0.03,14212322,-0.09,1.3,0.35),j(0.035,0.3,0.03,14212322,0.09,1.3,0.35))}else if(t==="antigravity"){l.add(j(0.62,0.09,0.05,3057824,0,1.28,0.3),j(0.62,0.09,0.05,9138136,0,1.16,0.32),j(0.62,0.09,0.05,15909424,0,1.04,0.33));let M=new $t(new Ri(0.24,0.045,10,24,Math.PI),Pn(3817287,0.5));M.position.set(0,1.5,0.08),M.rotation.set(0.5,0,Math.PI),M.castShadow=!0,l.add(M)}else if(t==="workbuddy")l.add(j(0.05,0.62,0.04,15267054,0,1.16,0.33),he(0.07,e.accent,-0.2,1.34,0.3));else if(t==="doubao")l.add(j(0.4,0.22,0.05,16777215,0,1.28,0.3),he(0.06,e.accent,0,1.14,0.35));else if(t==="deepseek")l.add(j(0.05,0.6,0.04,14477815,0,1.16,0.33),j(0.2,0.12,0.04,16777215,0.19,1.32,0.31));let u=new jt;u.position.set(0,1.78,0),u.add(he(0.34,r,0,0,0,0.55)),u.add(he(0.09,r,-0.34,-0.02,0),he(0.09,r,0.34,-0.02,0));let g=he(0.36,a,0,0.1,-0.06,0.75);if(g.scale.set(1,0.82,1),u.add(g),t==="codex")for(let[M,C]of[[-0.2,0.5],[-0.05,0.15],[0.12,-0.3],[0.24,-0.6]]){let k=new $t(new Xi(0.09,0.3,10),Pn(a,0.8));k.position.set(M,0.38,-0.02),k.rotation.z=C,k.castShadow=!0,u.add(k)}else if(t==="doubao"){u.add(he(0.15,a,-0.3,0.3,-0.05),he(0.15,a,0.3,0.3,-0.05),j(0.52,0.62,0.16,a,0,-0.28,-0.28));let M=he(0.35,a,0,0.16,0.1,0.8);M.scale.set(1,0.55,0.9),u.add(M)}else if(t==="antigravity"){let M=he(0.3,a,0.12,0.24,0.08,0.8);M.scale.set(1.1,0.55,0.9),u.add(M)}else{let M=he(0.35,a,0,0.2,0.07,0.8);M.scale.set(1,0.5,0.92),u.add(M)}let v=[];for(let M of[-1,1]){let C=he(0.045,2302751,0.125*M,0,0.315,0.35);C.scale.set(0.85,1.25,0.5),u.add(C),v.push(C);let k=j(0.11,0.025,0.02,a,0.125*M,0.13,0.325);k.rotation.z=-0.12*M,u.add(k);let V=he(0.065,15771022,0.21*M,-0.11,0.26,0.8);V.scale.z=0.35,u.add(V)}u.add(he(0.035,r,0,-0.07,0.34));let _=new $t(new Ri(0.07,0.016,8,20,Math.PI),Pn(11034447,0.6));if(_.position.set(0,-0.15,0.315),_.rotation.z=Math.PI,u.add(_),t==="codex"||t==="deepseek"){let M=t==="codex"?1842206:5925757;for(let C of[-1,1]){let k=new $t(new Ri(0.105,0.018,8,28),Pn(M,0.4,0.3));k.position.set(0.13*C,0.01,0.33),u.add(k),u.add(j(0.03,0.03,0.3,M,0.26*C,0.05,0.16))}u.add(j(0.07,0.025,0.03,M,0,0.03,0.34))}l.add(u);let p=(M)=>{let C=new jt;C.position.set(0.4*M,1.44,0.04);let k=zt(0.105,0.095,0.5,i,0.02*M,-0.24,0);C.add(k);let V=new jt;V.position.set(0.03*M,-0.48,0);let W=zt(0.085,0.075,0.44,i,0,-0.2,0),ot=he(0.095,r,0,-0.45,0.02,0.55);return V.add(W,ot),C.add(V),l.add(C),{shoulder:C,elbow:V}},m=p(-1),D=p(1),S=new jt;S.position.set(0,-0.52,0.08),S.add(zt(0.075,0.06,0.16,16777215,0,0,0,14,0.4),zt(0.064,0.064,0.015,7031343,0,0.085,0,14,0.3)),S.visible=!1,D.elbow.add(S);let w=j(0.15,0.28,0.03,2830134,0,-0.55,0.08,0.35);w.rotation.x=0.5,w.visible=!1,m.elbow.add(w);let U=j(0.34,0.44,0.035,15914130,0,-0.58,0.1,0.7);U.rotation.x=0.35,U.visible=!1,m.elbow.add(U);let R=(M)=>{let C=new jt;C.position.set(0.17*M,0.64,0.02),C.add(zt(0.13,0.115,0.52,s,0,-0.26,0));let k=new jt;k.position.set(0,-0.52,0),k.add(zt(0.105,0.09,0.54,s,0,-0.27,0));let V=j(0.17,0.1,0.34,e.shoes,0,-0.54,0.09,0.6);return k.add(V),C.add(k),o.add(C),{thigh:C,shin:k}},I=R(-1),H=R(1);if(n)o.traverse((M)=>{if(M instanceof $t){let C=M.material;C.transparent=!0,C.opacity=0.72}});let T={pos:new L,approach:new L,rotY:0,kind:"seat"};return{group:o,body:l,head:u,eyes:v,shoulderL:m.shoulder,shoulderR:D.shoulder,elbowL:m.elbow,elbowR:D.elbow,thighL:I.thigh,thighR:H.thigh,shinL:I.shin,shinR:H.shin,cup:S,phone:w,file:U,badgeShort:null,badgeFull:null,badgeKey:"",badgeLift:0,badgeShift:0,icon:null,bubble:null,bubbleText:"",member:{id:t,name:t,status:"未知",busy:!1,awaiting:!1},phase:Math.random()*Math.PI*2,home:T,dest:{pos:new L,approach:new L,rotY:0,kind:"seat"},baseRotY:0,mode:"seated",sit:1,path:[],pathIdx:0,walkPhase:Math.random()*6,moving:!1,waveUntil:0,placed:!1,idleNext:16+Math.random()*34,actionUntil:0,actionKind:"",tripHome:!0,stuckTime:0,lastX:0,lastZ:0,catNext:0,seatApproach:new L}}function Ed(t,e,n,i){let s=new jt,r=i?1.18:1.05,a=he(0.3*r,e,0,0.34,0,0.95);a.scale.set(0.92,0.82,1.25);let o=he(0.24*r,n,0,0.3,0.2,0.95);o.scale.set(0.9,0.8,0.9),s.add(a,o);let l=new jt;l.position.set(0,0.52,0.36);let h=he(0.24*r,e,0,0,0,0.95);if(h.scale.set(1.05,0.92,0.95),l.add(h),i)l.add(he(0.16,e,-0.18,-0.1,0.08,0.95),he(0.16,e,0.18,-0.1,0.08,0.95));for(let _ of[-1,1]){let p=new $t(new Xi(0.09,0.17,10),Pn(e,0.95));p.position.set(0.15*_,0.22,-0.02),p.rotation.z=-0.25*_,p.castShadow=!0,l.add(p);let m=new $t(new Xi(0.045,0.09,8),Pn(15907014,0.9));m.position.set(0.15*_,0.2,0.05),m.rotation.z=-0.25*_,l.add(m)}let d=[];for(let _ of[-1,1]){let p=he(0.032,2829096,0.1*_,0.03,0.21,0.3);p.scale.set(0.8,1.3,0.5),l.add(p),d.push(p)}l.add(he(0.03,15240352,0,-0.05,0.23)),s.add(l);let f=[],u=i?0.2:0.3;for(let[_,p]of[[-0.16,0.22],[0.16,0.22],[-0.16,-0.24],[0.16,-0.24]]){let m=new jt;m.position.set(_,u+0.06,p),m.add(zt(0.065,0.055,u,e,0,-u/2,0,12,0.95),he(0.07,n,0,-u,0.03,0.95)),s.add(m),f.push(m)}let g=new jt;g.position.set(0,0.44,-0.36);let v=g;for(let _=0;_<3;_++){let p=new jt;p.position.set(0,_===0?0:0.16,_===0?-0.05:-0.03),p.add(zt(i?0.085:0.055,i?0.075:0.045,0.2,e,0,0.09,0,12,0.95)),p.rotation.x=-0.5+_*0.35,v.add(p),v=p}return s.add(g),{group:s,tail:g,head:l,legs:f,eyes:d,state:"sit",until:0,stateAt:0,target:new L,speed:0.55,phase:Math.random()*9,hopUntil:0,jumpFromY:0,jumpDist:1,heart:null,name:t}}var Gs=[];function Vs(t,e,n=0.92,i=0.58){let s=document.createElement("canvas");s.width=256,s.height=160;let r=new Ai(s);r.colorSpace=oi;let a={canvas:s,tex:r,kind:e,memberId:t,seed:Math.random()*100};Gs.push(a);let o=new jt;o.add(j(n+0.07,i+0.07,0.05,2830134,0,0,0,0.45));let l=new $t(new Xe(n,i),new Ge({map:r}));return l.position.z=0.028,o.add(l),o.add(zt(0.035,0.035,0.3,3815992,0,-i/2-0.16,-0.03),j(0.34,0.035,0.24,3815992,0,-i/2-0.32,0)),o}function k_(t,e,n,i){let s=t.canvas.getContext("2d");if(!s)return;let r=t.kind==="code"||i;s.fillStyle=r?"#1d2733":"#f7f5ee",s.fillRect(0,0,256,160),s.fillStyle=r?"#2b3a4a":"#e6e0d0",s.fillRect(0,0,256,20);for(let a=0;a<3;a++)s.fillStyle=["#e0655f","#e8b84b","#5fae7a"][a],s.beginPath(),s.arc(14+a*16,10,4.5,0,Math.PI*2),s.fill();if(t.kind==="code"){let a=["#8fd0a8","#9fc4e8","#e8c98a","#c9a8e8","#d8e2ec"],o=e?Math.floor(n*2.2):0;for(let l=0;l<9;l++){let h=l+o,d=14+(h*37+t.seed)%3*18,f=2+h*13%3;for(let u=0;u<f;u++){let g=26+(h*29+u*41)%52;if(s.fillStyle=a[(h+u)%a.length],s.globalAlpha=e?0.95:0.45,s.beginPath(),s.roundRect(d,32+l*14,Math.min(g,240-d),7,3.5),s.fill(),d+=g+10,d>225)break}}if(s.globalAlpha=1,e&&Math.floor(n*2)%2===0)s.fillStyle="#ffffff",s.fillRect(238,140,3,12)}else if(t.kind==="doc"){s.fillStyle=r?"#d8e2ec":"#4a463c",s.font="700 15px sans-serif",s.fillText("工作文档",16,44);for(let a=0;a<6;a++)s.fillStyle=r?"#5a6b7d":"#c9c2ae",s.beginPath(),s.roundRect(16,58+a*15,224-a*53%70,7,3.5),s.fill();if(e)s.fillStyle="#2e8b74",s.fillRect(16,58+Math.floor(n)%6*15,60,7)}else if(t.kind==="chart")s.strokeStyle=r?"#5a6b7d":"#b9c9bc",s.lineWidth=2,s.beginPath(),s.moveTo(24,138),s.lineTo(24,34),s.lineTo(238,138),s.stroke(),[46,72,58,92,80,108].forEach((o,l)=>{let h=e?Math.sin(n*2+l)*5:0;s.fillStyle=["#2e8b74","#3f6fb5","#d4a72c"][l%3],s.fillRect(40+l*34,138-o-h,22,o+h)});else{let a=["#f2c230","#8fd0a8","#9fc4e8","#f0a58e"];for(let o=0;o<3;o++){s.fillStyle=r?"#2b3a4a":"#eee8da",s.fillRect(14+o*82,30,72,118);for(let l=0;l<3;l++)s.fillStyle=a[(o+l)%4],s.globalAlpha=e&&l===Math.floor(n)%3&&o===1?1:0.75,s.beginPath(),s.roundRect(20+o*82,38+l*38,60,30,5),s.fill()}s.globalAlpha=1}t.tex.needsUpdate=!0}function so(t,e=!1){let n=new jt,i=j(0.66,0.13,0.62,t,0,0.55,0,0.95),s=j(0.62,e?1:0.82,0.12,t,0,e?1.18:1.05,0.34,0.95);if(s.rotation.x=0.09,n.add(i,s),e)n.add(j(0.4,0.2,0.1,t,0,1.78,0.4,0.95));for(let r of[-1,1])n.add(j(0.08,0.3,0.08,5591886,0.38*r,0.72,0.12),j(0.1,0.06,0.44,3815992,0.38*r,0.9,0.05));n.add(zt(0.045,0.045,0.48,10132116,0,0.28,0.05,12,0.4));for(let r=0;r<5;r++){let a=r/5*Math.PI*2,o=j(0.42,0.05,0.08,5591886,Math.cos(a)*0.2,0.07,0.05+Math.sin(a)*0.2,0.5);o.rotation.y=-a,n.add(o),n.add(he(0.055,3355183,Math.cos(a)*0.4,0.055,0.05+Math.sin(a)*0.4,0.5))}return n}function io(t){let e=new jt,n=t.exec?2.7:2.15,i=t.dark?7031347:14268812,s=j(n,0.11,1.05,i,0,0.8,0,0.55);e.add(s,j(n-0.15,0.05,0.95,t.dark?6111019:13084792,0,0.73,0));for(let _ of[-1,1])e.add(j(0.09,0.72,0.92,t.dark?5519402:12163694,(n/2-0.14)*_,0.36,0));e.add(j(0.62,0.62,0.85,t.dark?6111019:13480072,n/2-0.48,0.38,0));for(let _=0;_<3;_++)e.add(j(0.5,0.03,0.03,9076584,n/2-0.48,0.58-_*0.2,0.45,0.4));let r=1.32;if(t.dual){let _=Vs(t.id,t.kind);_.position.set(-0.52,r,-0.3),_.rotation.y=0.16;let p=Vs(t.id,t.kind==="code"?"chart":"doc");p.position.set(0.52,r,-0.3),p.rotation.y=-0.16,e.add(_,p)}else{let _=Vs(t.id,t.kind);_.position.set(-0.15,r,-0.3),e.add(_)}if(t.exec){let _=new jt;_.position.set(0.95,0.87,0.12),_.rotation.y=-0.4,_.add(j(0.62,0.035,0.44,12172482,0,0,0,0.35));let p=Vs(t.id,"plan",0.56,0.36);p.position.set(0,0.22,-0.2),p.rotation.x=-0.18,_.add(p),e.add(_)}e.add(j(0.88,0.04,0.32,15921128,t.dual?0:-0.15,0.88,0.24,0.6));for(let _=0;_<3;_++)for(let p=0;p<10;p++)e.add(j(0.065,0.015,0.06,14209734,(t.dual?0:-0.15)-0.38+p*0.084,0.905,0.16+_*0.085));let a=he(0.075,5591886,0.68,0.89,0.24,0.45);a.scale.set(0.85,0.55,1.25),e.add(a);let o=zt(0.075,0.065,0.17,t.accent,-n/2+0.3,0.95,0.2,16,0.4),l=zt(0.062,0.062,0.015,7031343,-n/2+0.3,1.03,0.2,16,0.3);e.add(o,l);let h=j(0.42,0.025,0.3,16777215,-n/2+0.42,0.87,-0.22);h.rotation.y=0.18,e.add(h),[15909424,15771022,9425064].forEach((_,p)=>{let m=j(0.14,0.14,0.012,_,(t.dual?-1.06:-0.72)+p*0.02,1.18+p*0.17,-0.24);m.rotation.z=(p-1)*0.12,e.add(m)});let f=new jt;f.position.set(n/2-0.28,0.86,-0.32),f.add(zt(0.09,0.07,0.14,11892303,0,0.07,0,12),he(0.13,6130271,0,0.26,0,0.9),he(0.1,7314796,0.09,0.2,0.04,0.9)),e.add(f),e.add(j(0.16,0.025,0.3,2830134,0.92,0.87,0.34,0.35));let u=en(320,80,(_)=>{_.fillStyle="#1f5c46",_.fillRect(0,0,320,80),_.fillStyle="#d4a72c",_.font="700 34px monospace",_.fillText("TZ",18,52),_.fillStyle="#ffffff",_.font="600 32px sans-serif",_.fillText(t.name,92,52)}),g=new $t(new Xe(0.72,0.18),new Ge({map:u}));if(g.position.set(-n/2+0.55,0.62,0.54),g.rotation.x=-0.1,e.add(g),t.id==="codex"){e.add(zt(0.03,0.03,0.42,3355183,-0.95,1.07,-0.3,10));let _=new $t(new Ri(0.17,0.035,8,24,Math.PI),Pn(2303531,0.5));_.position.set(-0.95,1.28,-0.3),_.castShadow=!0,e.add(_),e.add(he(0.09,2303531,-1.12,1.26,-0.3),he(0.09,2303531,-0.78,1.26,-0.3))}if(t.id==="workbuddy")e.add(he(0.09,15909424,0.95,0.98,-0.3),zt(0.05,0.07,0.14,3050356,0.95,0.9,-0.3,12));if(t.id==="antigravity"){e.add(zt(0.09,0.11,0.04,9138136,0.92,0.88,-0.3,14),zt(0.025,0.025,0.44,9138136,0.88,1.1,-0.3,8));let _=zt(0.07,0.13,0.16,15909424,0.78,1.34,-0.22,14);_.rotation.z=0.5,e.add(_)}if(t.id==="deepseek")e.add(j(0.34,0.06,0.26,4157365,0.9,0.89,-0.28),j(0.3,0.05,0.24,15262422,0.9,0.95,-0.28),j(0.26,0.05,0.2,3099246,0.9,1,-0.28));if(t.id==="doubao")e.add(he(0.13,15981007,0.9,0.98,-0.28,0.95),he(0.06,15981007,0.8,1.12,-0.28,0.95),he(0.06,15981007,1,1.12,-0.28,0.95));let v=so(t.chairColor,t.exec);return v.position.set(0,0,1.02),e.add(v),e}function mn(t,e,n=1){let i=new jt;return i.position.set(t,0,e),i.scale.setScalar(n),i.add(zt(0.24,0.18,0.4,11892303,0,0.2,0,16,0.9),zt(0.26,0.26,0.07,10512452,0,0.42,0,16,0.9),zt(0.04,0.05,0.55,5981750,0,0.65,0,10)),[6130271,7314796,5143122,8367738].forEach((r,a)=>{let o=he(0.3-a*0.03,r,Math.cos(a*1.9)*0.2,1.05+a%2*0.22,Math.sin(a*1.9)*0.2,0.95);o.scale.y=1.25,i.add(o)}),i}function Lc(t=2.2,e=2.5){let n=new jt;n.userData.occluder=!0,n.add(j(t,e,0.08,11043934,0,e/2,-0.18));for(let r of[-1,1])n.add(j(0.08,e,0.42,13084792,(t/2-0.04)*r,e/2,0));n.add(j(t,0.08,0.42,13084792,0,e-0.04,0),j(t,0.1,0.42,12163694,0,0.05,0));let i=[13193039,4157365,3050356,13936428,9138136,15262422,3494988],s=Math.max(2,Math.floor(e/0.72));for(let r=0;r<s;r++){let a=0.14+r*0.72;n.add(j(t-0.16,0.06,0.38,12163694,0,a,0));let o=-t/2+0.22,l=0;while(o<t/2-0.3){if((r*7+l)%6===5)n.add(j(0.3,0.34,0.3,15260868,o+0.13,a+0.2,0)),o+=0.42;else{let h=0.42+(l*7+r*3)%3*0.07,d=j(0.11,h,0.28,i[(l+r*3)%i.length],o,a+0.03+h/2,0);if((l+r)%7===6)d.rotation.z=0.14;n.add(d),o+=0.15}l++}}return n}function Dc(t,e,n){let i=new jt;i.add(j(t,0.5,1.1,e,0,0.42,0,0.98),j(t,0.8,0.3,e,0,0.88,-0.44,0.98));for(let o of[-1,1])i.add(j(0.32,0.62,1.1,e,(t/2-0.16)*o,0.66,0,0.98));let s=Math.max(2,Math.round(t/1.1));for(let o=0;o<s;o++){let l=-t/2+(o+0.5)*(t/s);i.add(j(t/s-0.1,0.16,0.78,n,l,0.72,0.08,0.98));let h=j(t/s-0.16,0.5,0.16,n,l,0.95,-0.3,0.98);h.rotation.x=-0.16,i.add(h)}let r=j(0.42,0.42,0.14,13936428,-t/2+0.55,0.92,-0.18,0.98);r.rotation.set(-0.2,0.2,0.15),i.add(r);let a=j(0.4,0.4,0.14,15260868,t/2-0.55,0.92,-0.18,0.98);a.rotation.set(-0.2,-0.15,-0.1),i.add(a);for(let o of[-1,1])for(let l of[-1,1])i.add(zt(0.035,0.035,0.18,7031343,(t/2-0.25)*o,0.09,0.42*l,8));return i}function ks(t,e=2.7,n){let i=new jt;i.userData.occluder=!0;let s=new Gn({color:14216434,transparent:!0,opacity:0.15,roughness:0.35,metalness:0}),r=4614234,a=n===void 0?[[-t/2,t/2]]:[[-t/2,n-0.5],[n+0.5,t/2]];for(let[o,l]of a){let h=l-o;if(h<0.08)continue;let d=(o+l)/2,f=new $t(new kn(h,e,0.035),s);f.position.set(d,e/2,0),f.userData.noAnchor=!0,i.add(f),i.add(j(h,0.055,0.07,r,d,e+0.01,0,0.5),j(h,0.07,0.07,r,d,0.035,0,0.5));let u=Math.max(1,Math.round(h/1.6));for(let _=0;_<=u;_++)i.add(j(0.045,e,0.055,r,o+_*h/u,e/2,0,0.5));let g=en(512,64,(_)=>{_.clearRect(0,0,512,64),_.fillStyle="rgba(255,255,255,0.4)",_.fillRect(0,0,512,64),_.fillStyle="rgba(31,92,70,0.7)",_.font="700 36px monospace",_.textAlign="center",_.fillText("TZ · TZ · TZ · TZ",256,44)});g.wrapS=yr;let v=new $t(new Xe(h,0.26),new Ge({map:g,transparent:!0,opacity:0.75,side:An}));v.position.set(d,1.55,0.03),v.userData.noAnchor=!0,i.add(v)}if(n!==void 0)i.add(j(1,0.055,0.07,r,n,e+0.01,0,0.5));return i}class wd{theta=0.72;phi=0.96;radius=24;target=new L(0,0.6,-0.7);_pos=new L;_fwd=new L;_right=new L;_up=new L;_v=new L;clamp(){this.radius=ze.clamp(this.radius,3.4,34),this.theta=ze.clamp(this.theta,-1.15,2.25);let t=Math.acos(ze.clamp((0.5-this.target.y)/this.radius,-1,1));this.phi=ze.clamp(this.phi,0.16,Math.min(1.42,t)),this.target.x=ze.clamp(this.target.x,-10.6,10.6),this.target.z=ze.clamp(this.target.z,-7.6,7.6),this.target.y=ze.clamp(this.target.y,0.15,2.8)}frame(){return this._pos.set(this.target.x+this.radius*Math.sin(this.phi)*Math.sin(this.theta),this.target.y+this.radius*Math.cos(this.phi),this.target.z+this.radius*Math.sin(this.phi)*Math.cos(this.theta)),this._fwd.subVectors(this.target,this._pos).normalize(),this._right.crossVectors(this._fwd,new L(0,1,0)).normalize(),this._up.crossVectors(this._right,this._fwd),{pos:this._pos,fwd:this._fwd,right:this._right,up:this._up}}groundPoint(t,e,n,i,s){let{pos:r,fwd:a,right:o,up:l}=this.frame(),h=Math.tan(ze.degToRad(s/2)),d=t/n*2-1,f=1-e/i*2;if(this._v.copy(a).addScaledVector(o,d*h*(n/i)).addScaledVector(l,f*h).normalize(),Math.abs(this._v.y)<0.02)return null;let u=(this.target.y-r.y)/this._v.y;if(u<0)return null;return r.clone().addScaledVector(this._v,u)}panByPixels(t,e,n,i,s,r=n/2,a=i/2){let o=this.groundPoint(r,a,n,i,s),l=this.groundPoint(r+t,a+e,n,i,s);if(o&&l)this.target.x-=l.x-o.x,this.target.z-=l.z-o.z;else{let{right:h,fwd:d}=this.frame(),f=2*this.radius*Math.tan(ze.degToRad(s/2))/Math.max(1,i);this.target.addScaledVector(h,-t*f),this._v.set(d.x,0,d.z).normalize(),this.target.addScaledVector(this._v,e*f)}this.clamp()}project(t,e,n,i){let{pos:s,fwd:r,right:a,up:o}=this.frame();this._v.subVectors(t,s);let l=this._v.dot(r);if(l<0.1)return null;let h=Math.tan(ze.degToRad(i/2)),d=this._v.dot(a)/(l*h*(e/n)),f=this._v.dot(o)/(l*h);return{x:(d+1)/2*e,y:(1-f)/2*n}}pinAnchor(t,e,n,i,s,r){for(let a=0;a<14;a++){let o=this.project(t,i,s,r);if(!o)return;let l=e-o.x,h=n-o.y;if(Math.abs(l)<0.4&&Math.abs(h)<0.4)return;this.panByPixels(l,h,i,s,r,e,n)}}}var ge={x0:-9.9,z0:-6.9,cell:0.34,nx:59,nz:41},Ws=[[-10.3,-7.3,-9.98,7.3],[9.98,-7.3,10.3,7.3],[-10.3,-7.3,10.3,-6.98],[-10.3,6.98,10.3,7.3],[-9.95,-2.48,-6.5,-2.22],[-5.5,-2.48,-5.25,-2.22],[-5.38,-6.9,-5.12,-2.35],[-5.35,-2.48,-2.6,-2.22],[-1.73,-6.9,-1.47,-2.35],[4.95,-2.33,5.1,-2.07],[6.1,-2.33,9.85,-2.07],[4.82,-6.9,5.08,-2.2],[-8.85,-3.6,-6.55,-2.5],[-6.45,-3.3,-5.85,-2.7],[-9.85,-5.5,-9.05,-4.7],[-10,-6.65,-9.1,-6.05],[-10,-4.75,-9.55,-2.65],[-9.85,-3.05,-9.25,-2.45],[-5.8,-6.95,-4.2,-6.45],[-3.9,-3.75,-3.1,-2.95],[-2.28,-6.72,-1.68,-6.12],[-5.4,-3.1,-4.6,-2.5],[0.25,-6.9,3.95,-6.2],[-0.25,-6.8,0.55,-6],[3.65,-6.8,4.45,-6],[5.45,-5.4,9.35,-3.6],[9.1,-6.9,9.9,-6.1],[4.95,-6.9,5.75,-6.1],[4.25,1.4,7.75,2.6],[5.15,2.75,6.85,4.45],[2.9,2.75,4.3,4.05],[8.9,-1.75,9.8,0.75],[9.1,0.8,9.8,1.5],[9.15,2.1,9.85,3.7],[2.45,5.25,3.55,6.25],[9.3,4.3,9.9,6.3],[7.75,1.15,8.55,1.85],[8.5,5.5,9.3,6.3],[2.2,-1.9,3,-1.1],[-7.3,4.3,-5.5,6.1],[-8.1,4.8,-7.3,5.6],[-5.5,4.8,-4.7,5.6],[-6.85,6.05,-5.95,6.85],[-9.7,3.85,-8.9,4.75],[-4.3,6.2,3.2,6.9],[-9.9,6,-9.1,6.85],[-0.6,4.2,0.2,5]];for(let[t,[e,n]]of Object.entries(ci)){let i=t==="chairman"||t==="muse",s=i?2.7:2.15;Ws.push([e-s/2-0.08,n-0.62,e+s/2+0.08,n+0.62]);let r=i?n-1.02:n+1.02;if(Ws.push([e-0.45,r-0.42,e+0.45,r+0.42]),!i)Ws.push([e-1.15,n-0.72,e+1.15,n-0.52])}Ws.push([In[0]-1.15,In[1]-0.62,In[0]+1.15,In[1]+0.62]);Ws.push([In[0]-0.45,In[1]+0.6,In[0]+0.45,In[1]+1.44]);var Ad=new Uint8Array(ge.nx*ge.nz);for(let t=0;t<ge.nz;t++)for(let e=0;e<ge.nx;e++){let n=ge.x0+(e+0.5)*ge.cell,i=ge.z0+(t+0.5)*ge.cell;for(let[s,r,a,o]of Ws)if(n>s-0.12&&n<a+0.12&&i>r-0.12&&i<o+0.12){Ad[t*ge.nx+e]=1;break}}function Rd(t,e){return[ze.clamp(Math.floor((t-ge.x0)/ge.cell),0,ge.nx-1),ze.clamp(Math.floor((e-ge.z0)/ge.cell),0,ge.nz-1)]}function Xs(t,e){return t>=0&&e>=0&&t<ge.nx&&e<ge.nz&&Ad[e*ge.nx+t]===0}function Td(t,e){let[n,i]=Rd(t,e);if(Xs(n,i))return[n,i];for(let s=1;s<9;s++){let r=null,a=1/0;for(let o=-s;o<=s;o++)for(let l=-s;l<=s;l++){if(Math.max(Math.abs(l),Math.abs(o))!==s)continue;let h=n+l,d=i+o;if(!Xs(h,d))continue;let f=l*l+o*o;if(f<a)a=f,r=[h,d]}if(r)return r}return[n,i]}function G_(t,e,n,i){let s=Math.hypot(n-t,i-e),r=Math.max(1,Math.ceil(s/0.16));for(let a=0;a<=r;a++){let o=t+(n-t)*a/r,l=e+(i-e)*a/r,[h,d]=Rd(o,l);if(!Xs(h,d))return!1}return!0}function V_(t,e){let[n,i]=Td(t.x,t.z),[s,r]=Td(e.x,e.z),a=i*ge.nx+n,o=r*ge.nx+s,l=new Float32Array(ge.nx*ge.nz).fill(1/0),h=new Int32Array(ge.nx*ge.nz).fill(-1),d=new Uint8Array(ge.nx*ge.nz),f=[[0,a]],u=(U)=>{f.push(U);let R=f.length-1;while(R>0){let I=R-1>>1;if(f[I][0]<=f[R][0])break;[f[I],f[R]]=[f[R],f[I]],R=I}},g=()=>{let U=f[0],R=f.pop();if(f.length){f[0]=R;let I=0;for(;;){let H=I*2+1,T=H+1,M=I;if(H<f.length&&f[H][0]<f[M][0])M=H;if(T<f.length&&f[T][0]<f[M][0])M=T;if(M===I)break;[f[M],f[I]]=[f[I],f[M]],I=M}}return U};l[a]=0;let v=(U)=>{let R=U%ge.nx,I=Math.floor(U/ge.nx);return Math.hypot(R-s,I-r)},_=a===o,p=0;while(f.length&&p++<40000){let[,U]=g();if(U===o){_=!0;break}if(d[U])continue;d[U]=1;let R=U%ge.nx,I=Math.floor(U/ge.nx);for(let H=-1;H<=1;H++)for(let T=-1;T<=1;T++){if(T===0&&H===0)continue;let M=R+T,C=I+H;if(!Xs(M,C))continue;if(T!==0&&H!==0&&(!Xs(R+T,I)||!Xs(R,I+H)))continue;let k=C*ge.nx+M;if(d[k])continue;let V=l[U]+Math.hypot(T,H);if(V<l[k])l[k]=V,h[k]=U,u([V+v(k),k])}}let m=[];if(_){let U=o,R=[];while(U!==-1){if(R.push(U),U===a)break;U=h[U]}R.reverse();for(let I of R){let H=I%ge.nx,T=Math.floor(I/ge.nx);m.push(new L(ge.x0+(H+0.5)*ge.cell,0,ge.z0+(T+0.5)*ge.cell))}}m.push(new L(e.x,0,e.z));let D=[],S=new L(t.x,0,t.z),w=0;while(w<m.length){let U=w;for(let R=m.length-1;R>w;R--)if(G_(S.x,S.z,m[R].x,m[R].z)){U=R;break}D.push(m[U]),S=m[U],w=U+1}return D}function Cd(t,e,n){Gs.length=0;let i=new Cc({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.type=_a,i.shadowMap.autoUpdate=!1,i.outputColorSpace=oi,i.toneMapping=Ta,i.toneMappingExposure=1.12,t.appendChild(i.domElement),i.domElement.style.display="block",i.domElement.style.touchAction="none";let s=new Ha;s.background=new te(14674396),s.fog=new Cr(14674396,42,78);let r=new on(37,1,0.1,140),a=new Za(16774888,13621448,1.05);s.add(a);let o=new Nr(16771524,2.1);o.position.set(9,15,5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-14,o.shadow.camera.right=14,o.shadow.camera.top=14,o.shadow.camera.bottom=-14,o.shadow.bias=-0.0004,o.shadow.radius=4,s.add(o);let l=new Nr(14478079,0.45);l.position.set(-9,9,11),s.add(l);let h=[],d=[],f=[];for(let c=0;c<2;c++){let x=new Ur(16767392,0,7,1.6);s.add(x),f.push(x)}let u=new jt;s.add(u);let g=[],v=(c,x)=>(c.userData.selectId=x,u.add(c),g.push(c),c),_=B_();_.wrapS=_.wrapT=yr,_.repeat.set(3,2.2);let p=new $t(new kn(20.4,0.3,14.4),new Gn({map:_,roughness:0.72}));p.position.y=-0.15,p.receiveShadow=!0,u.add(p),u.add(j(21.2,0.36,15.2,9072461,0,-0.42,0,0.7));let m=new Gn({color:13490372,roughness:1}),D=new $t(new Vi(58,48),m);D.rotation.x=-Math.PI/2,D.position.y=-0.7,D.userData.noAnchor=!0,s.add(D),u.add(j(21.2,0.1,15.2,3494988,0,-0.62,0,0.7));let S=(c,x,F,b,Y,Z=!1)=>{let at=Z?zt(c/2,c/2,0.035,F,b,0.02,Y,40,1):j(c,0.035,x,F,b,0.02,Y,1);return at.receiveShadow=!0,u.add(at),at};S(4.2,4.2,14997954,-7.6,-4.6),S(3.6,4.2,14213842,-3.5,-4.6),S(9.6,6.4,15328468,-4.3,0.7),S(4.6,4.2,14477018,7.4,-4.5),S(7.4,6.2,15129798,6,2.6),S(3.2,3.2,14213842,-6.4,5.2,!0);let w=en(256,256,(c)=>{c.clearRect(0,0,256,256),c.fillStyle="#1f5c46",c.beginPath(),c.arc(128,128,118,0,Math.PI*2),c.fill(),c.strokeStyle="#d4a72c",c.lineWidth=7,c.beginPath(),c.arc(128,128,104,0,Math.PI*2),c.stroke(),c.fillStyle="#ffffff",c.font="700 92px monospace",c.textAlign="center",c.fillText("TZ",128,162)}),U=new $t(new Vi(0.85,40),new Ge({map:w,transparent:!0}));U.rotation.x=-Math.PI/2,U.position.set(0.9,0.045,0.9),u.add(U);let R=(c,x,F,b,Y,Z,at=16446956)=>{let vt=j(c,x,F,at,b,Y,Z,0.95);return vt.userData.occluder=!0,u.add(vt),vt};R(20.4,5.6,0.3,0,2.8,-7.2),R(0.3,5.6,14.4,-10.2,2.8,0,16117730),R(20.4,1.05,0.34,0,0.52,-7.18,3494988),R(0.34,1.05,14.4,-10.18,0.52,0,3494988),R(20.4,0.14,0.36,0,1.12,-7.17,14268812),R(20.4,0.18,0.36,0,5.5,-7.17,14273972);let I=document.createElement("canvas");I.width=512,I.height=340;let H=new Ai(I);H.colorSpace=oi;let T=(c)=>{let x=I.getContext("2d");if(!x)return;let F={dawn:["#f6c9a0","#f9e3c2","#cfe0c0"],day:["#a8d4f0","#e2f2e4","#c4dfae"],dusk:["#e88a5f","#f6c98f","#9db98e"],night:["#16233d","#24365a","#2c4034"],late:["#0d1626","#1a2947","#22352a"]},[b,Y,Z]=F[c]??F.day,at=x.createLinearGradient(0,0,0,340);if(at.addColorStop(0,b),at.addColorStop(0.72,Y),at.addColorStop(1,Z),x.fillStyle=at,x.fillRect(0,0,512,340),c==="night"||c==="late"){x.fillStyle="#f4ead0",x.beginPath(),x.arc(428,62,27,0,Math.PI*2),x.fill(),x.fillStyle=b,x.beginPath(),x.arc(442,54,23,0,Math.PI*2),x.fill(),x.fillStyle="rgba(255,255,255,0.9)";for(let vt=0;vt<46;vt++)x.fillRect(vt*113%512,vt*67%190,2.4,2.4)}else{x.fillStyle=c==="day"?"#fff3c4":"#ffb066",x.beginPath(),x.arc(c==="dusk"?400:430,c==="day"?58:150,c==="day"?32:40,0,Math.PI*2),x.fill(),x.fillStyle="rgba(255,255,255,0.85)";for(let[vt,se,Q]of[[90,62,25],[132,54,19],[300,46,21],[210,84,16]])x.beginPath(),x.arc(vt,se,Q,0,Math.PI*2),x.fill()}x.fillStyle=c==="night"||c==="late"?"#31473a":"#a8c3a0",x.beginPath(),x.moveTo(0,340),x.quadraticCurveTo(140,228,300,288),x.quadraticCurveTo(420,326,512,276),x.lineTo(512,340),x.closePath(),x.fill(),x.fillStyle=c==="night"||c==="late"?"#22344d":"#8fb4c9";for(let[vt,se,Q]of[[26,46,128],[88,36,92],[376,42,110],[434,34,80]])if(x.fillRect(vt,340-Q,se,Q),c==="night"||c==="late"){x.fillStyle="#ffd98a";for(let Ht=340-Q+12;Ht<326;Ht+=18)for(let Ot=vt+7;Ot<vt+se-8;Ot+=14)if((Ot*7+Ht*13)%3!==0)x.fillRect(Ot,Ht,6,8);x.fillStyle="#22344d"}H.needsUpdate=!0};T("day");let M=(c,x,F,b,Y,Z=0)=>{let at=new jt;at.position.set(c,x,F),at.rotation.y=Z;let vt=new $t(new Xe(b,Y),new Ge({map:H}));at.add(vt),at.add(j(b+0.18,0.12,0.1,14273972,0,Y/2+0.04,0.02),j(b+0.18,0.12,0.1,14273972,0,-Y/2-0.04,0.02),j(0.12,Y+0.18,0.1,14273972,-b/2-0.04,0,0.02),j(0.12,Y+0.18,0.1,14273972,b/2+0.04,0,0.02),j(0.07,Y,0.07,14998214,0,0,0.03),j(b,0.07,0.07,14998214,0,0,0.03));for(let se of[-1,1]){let Q=j(0.34,Y+0.1,0.06,15985368,(b/2-0.12)*se,0,0.09,1);at.add(Q)}u.add(at)};M(-7.6,3.35,-7.02,3.4,2.5),M(-3.5,3.35,-7.02,2.9,2.5),M(-10.02,3.35,1.4,3.6,2.5,Math.PI/2),M(-10.02,3.35,5.4,2.6,2.5,Math.PI/2);let C=en(1280,240,(c)=>{c.clearRect(0,0,1280,240),c.fillStyle="#1f5c46",c.beginPath(),c.roundRect(8,28,150,150,30),c.fill(),c.fillStyle="#ffffff",c.font="700 88px monospace",c.textAlign="center",c.fillText("TZ",83,138),c.fillStyle="#d4a72c",c.fillRect(8,192,150,10),c.textAlign="left",c.fillStyle="#1f5c46",c.font="700 92px monospace",c.fillText("TZ HEADQUARTERS",196,116),c.fillStyle="#8a7f68",c.font="52px sans-serif",c.fillText("T Z 总 部",200,190)}),k=new $t(new Xe(7.6,1.42),new Ge({map:C,transparent:!0}));k.position.set(2.1,4.85,-7),u.add(k);let V=document.createElement("canvas");V.width=720,V.height=440;let W=new Ai(V);W.colorSpace=oi;let ot=new $t(new Xe(3.7,2.26),new Ge({map:W}));ot.position.set(2.1,2.62,-6.98),u.add(j(3.9,2.46,0.1,2241836,2.1,2.62,-7.05,0.4)),v(ot,"datawall");let J=(c)=>{let x=V.getContext("2d");if(!x)return;let F=x.createLinearGradient(0,0,720,440);F.addColorStop(0,"#1c2f28"),F.addColorStop(1,"#274a3a"),x.fillStyle=F,x.fillRect(0,0,720,440),x.strokeStyle="rgba(143,208,168,0.25)",x.lineWidth=1;for(let Y=0;Y<720;Y+=45)x.beginPath(),x.moveTo(Y,0),x.lineTo(Y,440),x.stroke();x.fillStyle="#d4a72c",x.font="700 30px monospace",x.fillText("TZ",34,52),x.fillStyle="#eaf4ec",x.font="700 34px sans-serif",x.fillText("总部数据墙",92,54),x.fillStyle="#8fd0a8",x.font="24px sans-serif",x.fillText(`当前项目：${c.runningProject}`,34,98),[["今日完成",c.todayDone],["正在执行",c.running],["等待验收",c.awaiting],["待领取",c.queued],["累计完成",c.totalDone],["可用成员",c.availableMembers]].forEach(([Y,Z],at)=>{let vt=34+at%3*228,se=126+Math.floor(at/3)*118;x.fillStyle="rgba(255,255,255,0.07)",x.beginPath(),x.roundRect(vt,se,204,100,16),x.fill(),x.fillStyle="#a8d8bc",x.font="25px sans-serif",x.fillText(Y,vt+20,se+40),x.fillStyle="#ffffff",x.font="700 48px sans-serif",x.fillText(String(Z),vt+20,se+90)}),x.fillStyle="#a8d8bc",x.font="23px sans-serif",x.fillText(`可用：${c.availableNames||"—"}`,34,396),x.fillStyle="#7fae92",x.font="21px sans-serif",x.fillText(`最近更新 ${c.updatedLabel}`,34,426),W.needsUpdate=!0};J({todayDone:0,totalDone:0,running:0,awaiting:0,queued:0,availableMembers:0,runningProject:"—",updatedLabel:"—",availableNames:""});let ht=new jt;ht.position.set(2.1,0,-6.55),ht.add(j(3.6,0.72,0.55,13084792,0,0.4,0),j(3.7,0.07,0.62,14268812,0,0.79,0));for(let c=0;c<4;c++)ht.add(j(0.03,0.5,0.03,9076584,-1.35+c*0.9,0.42,0.29));u.add(ht),u.add(mn(0.15,-6.4,0.95),mn(4.05,-6.4,0.95));let q=(c,x,F)=>{let b=new jt;b.position.set(c,0,x),b.add(zt(0.018,0.018,1.5,5591886,0,4.85,0,8));let Y=zt(0.13,0.34,0.34,3494988,0,3.98,0,24,0.45);b.add(Y);let Z=new Gn({color:16773848,emissive:16767392,emissiveIntensity:0.25,roughness:0.4});d.push(Z);let at=new $t(new Yi(0.11,16,12),Z);if(at.position.y=3.84,b.add(at),F){let vt=new Ur(16767392,0,10,1.7);vt.position.set(c,3.7,x),s.add(vt),h.push(vt)}u.add(b)};q(-7.6,-4.6,!0),q(-3.5,-4.6,!1),q(-4.3,0.7,!0),q(7.4,-4.5,!0),q(6,2.6,!0),q(-6.4,5.2,!1);let St=ks(4.7,2.7,1.6);St.position.set(-7.6,0,-2.35),u.add(St);let bt=ks(4.5);bt.position.set(-5.25,0,-4.6),bt.rotation.y=Math.PI/2,u.add(bt);let Yt=en(512,160,(c)=>{c.fillStyle="#1f5c46",c.beginPath(),c.roundRect(0,0,512,160,24),c.fill(),c.fillStyle="#d4a72c",c.font="700 64px monospace",c.fillText("TZ",30,102),c.fillStyle="#ffffff",c.font="600 44px sans-serif",c.fillText("董事长办公室",160,100)}),ie=new $t(new Xe(1.7,0.53),new Ge({map:Yt}));ie.position.set(-8.9,2.15,-2.28),u.add(ie);let we=io({id:"chairman",name:"张同舟 · 董事长",dual:!0,dark:!0,exec:!0,accent:2830134,chairColor:3817287,kind:"plan"});we.position.set(ci.chairman[0],0,ci.chairman[1]),we.rotation.y=Math.PI,v(we,"chairman");let ae=new jt;ae.position.set(-8.62,0.87,-5.28),ae.rotation.y=0.5;let rt=j(0.92,0.17,0.4,13225170,0,0.13,0,0.3),Tt=j(0.3,0.12,0.38,12172482,0.52,0.1,0,0.3),Mt=j(0.48,0.16,0.36,1513500,-0.05,0.29,0,0.25);ae.add(rt,Tt,Mt,j(0.94,0.05,0.42,9080728,0,0.04,0,0.4));for(let[c,x]of[[-0.32,0.2],[0.34,0.2],[-0.32,-0.2],[0.34,-0.2]]){let F=zt(0.085,0.085,0.05,1842206,c,0.085,x,16,0.6);F.rotation.x=Math.PI/2,ae.add(F);let b=zt(0.04,0.04,0.055,14212322,c,0.085,x,12,0.3);b.rotation.x=Math.PI/2,ae.add(b)}ae.add(j(0.03,0.06,0.3,16773828,0.68,0.12,0,0.3)),u.add(ae);let Lt=Lc(2,2.6);Lt.position.set(-9.78,0,-3.7),Lt.rotation.y=Math.PI/2,u.add(Lt);let Vt=new jt;Vt.position.set(-9.55,0,-6.35),Vt.add(j(0.85,1.5,0.55,10134428,0,0.75,0,0.5));for(let c=0;c<4;c++)Vt.add(j(0.68,0.28,0.03,9081996,0,0.28+c*0.34,0.29,0.5),j(0.3,0.035,0.03,5591886,0,0.28+c*0.34,0.32,0.4));u.add(Vt);let ee=en(512,360,(c)=>{c.fillStyle="#ffffff",c.fillRect(0,0,512,360),c.fillStyle="#1f5c46",c.font="700 36px sans-serif",c.fillText("项目计划板",28,54);let x=["#f2c230","#8fd0a8","#9fc4e8"];["德阳检测","ETS知识库","TZ总部"].forEach((b,Y)=>{c.fillStyle="#f2efe4",c.fillRect(24+Y*162,78,148,252),c.fillStyle="#4a463c",c.font="600 25px sans-serif",c.fillText(b,40+Y*162,116);for(let Z=0;Z<3;Z++)c.fillStyle=x[(Y+Z)%3],c.beginPath(),c.roundRect(38+Y*162,134+Z*62,120,48,8),c.fill()})}),Me=new $t(new Xe(1.9,1.34),new Ge({map:ee}));Me.rotation.y=Math.PI/2,Me.position.set(-10,2.6,-6.1),u.add(Me);let P=en(420,320,(c)=>{c.fillStyle="#f4f8fb",c.fillRect(0,0,420,320),c.strokeStyle="#c3d9ea",c.lineWidth=1.5;for(let x=0;x<420;x+=30)c.beginPath(),c.moveTo(x,0),c.lineTo(x,320),c.stroke();for(let x=0;x<320;x+=30)c.beginPath(),c.moveTo(0,x),c.lineTo(420,x),c.stroke();c.strokeStyle="#2f5d84",c.lineWidth=4,c.strokeRect(60,60,190,150),c.beginPath(),c.arc(320,190,56,0,Math.PI*2),c.stroke(),c.beginPath(),c.moveTo(60,262),c.lineTo(360,262),c.stroke(),c.fillStyle="#2f5d84",c.font="600 24px sans-serif",c.fillText("工程图纸",60,42)}),lt=Dc(2.3,3494988,4614234);lt.position.set(-7.7,0,-3),lt.rotation.y=Math.PI,u.add(lt),u.add(zt(0.42,0.42,0.06,7031343,-6.15,0.52,-3,24,0.5),zt(0.05,0.05,0.5,5519402,-6.15,0.26,-3,10)),u.add(mn(-9.55,-2.75,0.9));let tt=new jt;tt.position.set(-5.78,0.06,-3.05),tt.rotation.set(-0.1,0.95,0.06),tt.scale.setScalar(1.18);let et=new Lr;et.moveTo(0,-0.52),et.bezierCurveTo(0.42,-0.52,0.5,-0.18,0.4,0.08),et.bezierCurveTo(0.34,0.22,0.2,0.2,0.17,0.34),et.bezierCurveTo(0.15,0.46,0.24,0.52,0.14,0.56),et.bezierCurveTo(0.05,0.5,0.06,0.4,0,0.4),et.bezierCurveTo(-0.06,0.4,-0.05,0.5,-0.14,0.56),et.bezierCurveTo(-0.24,0.52,-0.15,0.46,-0.17,0.34),et.bezierCurveTo(-0.2,0.2,-0.34,0.22,-0.4,0.08),et.bezierCurveTo(-0.5,-0.18,-0.42,-0.52,0,-0.52);let it=new $t(new Fs(et,{depth:0.13,bevelEnabled:!0,bevelSize:0.03,bevelThickness:0.03}),Pn(9057060,0.32,0.08));it.position.set(0,0.62,-0.065),it.castShadow=!0,tt.add(it);let yt=new $t(new Fs(et,{depth:0.015,bevelEnabled:!1}),Pn(15919832,0.5));yt.scale.set(0.78,0.8,1),yt.position.set(0,0.56,0.1),tt.add(yt),tt.add(j(0.3,0.07,0.04,2830134,0,0.78,0.12,0.4),j(0.3,0.07,0.04,2830134,0,0.56,0.12,0.4),j(0.34,0.05,0.04,13225170,0,0.38,0.12,0.3));for(let[c,x]of[[0.24,0.34],[0.3,0.5]]){let F=zt(0.045,0.045,0.05,15919832,c,x,0.13,14,0.4);F.rotation.x=Math.PI/2,tt.add(F)}let gt=j(0.13,1.05,0.06,7031343,0,1.62,0.02,0.5);tt.add(gt,j(0.11,1,0.02,3811870,0,1.62,0.06,0.5));for(let c=0;c<8;c++)tt.add(j(0.12,0.012,0.015,13225170,0,1.22+c*0.115,0.075,0.3));let ft=j(0.16,0.34,0.055,9057060,0.03,2.3,0.02,0.4);ft.rotation.z=-0.12,tt.add(ft);for(let c=0;c<6;c++)tt.add(he(0.028,14212322,-0.1,2.16+c*0.055,0.05,0.3));let re=[];for(let c=0;c<6;c++){let x=j(0.008,1.95,0.008,15265010,-0.05+c*0.02,1.32,0.14,0.25);tt.add(x),re.push(x)}tt.add(j(0.5,0.05,0.4,3355183,0,0.03,-0.05),zt(0.025,0.025,0.7,5591886,0,0.35,-0.16,8)),v(tt,"guitar");let Kt=new jt;Kt.position.set(-5.85,0,-3.95),Kt.rotation.y=0.9;let oe=en(256,200,(c)=>{c.fillStyle="#2b2b28",c.fillRect(0,0,256,200),c.strokeStyle="rgba(216,190,140,0.5)",c.lineWidth=2;for(let x=0;x<256;x+=9)c.beginPath(),c.moveTo(x,0),c.lineTo(x,200),c.stroke();for(let x=0;x<200;x+=9)c.beginPath(),c.moveTo(0,x),c.lineTo(256,x),c.stroke()});Kt.add(j(0.78,0.68,0.42,3813160,0,0.36,0,0.7));let A=new $t(new Xe(0.66,0.5),new Ge({map:oe}));A.position.set(0,0.32,0.22),Kt.add(A),Kt.add(j(0.66,0.1,0.03,13936428,0,0.62,0.22,0.4));for(let c=0;c<4;c++){let x=zt(0.032,0.032,0.04,15919832,-0.2+c*0.13,0.62,0.25,12,0.4);x.rotation.x=Math.PI/2,Kt.add(x)}v(Kt,"guitar");let y=Ed("奶油",15983554,16512226,!0);y.group.scale.setScalar(1.3),y.group.position.set(-6.35,0,-2.78),y.target.set(-6.35,0,-2.78),v(y.group,"cat-cream");let O=Ed("英短",10134445,13225684,!1);O.group.scale.setScalar(1.3),O.group.position.set(-8.95,0,-2.82),O.target.set(-8.95,0,-2.82),v(O.group,"cat-british");let nt=[y,O],ct=new jt;ct.position.set(-9.45,0,-5.1),ct.add(zt(0.3,0.34,0.08,14207150,0,0.04,0,18,0.95),zt(0.09,0.09,1.15,13218444,0,0.62,0,12,0.95),zt(0.34,0.34,0.1,15260868,0,1.24,0,20,0.95),zt(0.26,0.26,0.08,15260868,0.3,0.72,0.15,18,0.95)),u.add(ct),u.add(zt(0.16,0.12,0.09,15240352,-8.95,0.05,-2.75,16,0.5),zt(0.16,0.12,0.09,10470632,-8.55,0.05,-2.75,16,0.5));let K=ks(3.7,2.7,1.4);K.position.set(-3.5,0,-2.35),u.add(K);let Pt=ks(4.5);Pt.position.set(-1.6,0,-4.6),Pt.rotation.y=Math.PI/2,u.add(Pt);let _t=io({id:"muse",name:"Muse · 总经理",dual:!0,exec:!0,accent:13936428,chairColor:3494988,kind:"plan"});_t.position.set(ci.muse[0],0,ci.muse[1]),_t.rotation.y=Math.PI,v(_t,"muse");let Nt=en(512,360,(c)=>{c.fillStyle="#ffffff",c.fillRect(0,0,512,360),c.fillStyle="#1f5c46",c.font="700 36px sans-serif",c.fillText("任务调度看板",28,54),[["WorkBuddy","#2e8b74"],["Antigravity","#d97706"],["Codex","#3f6fb5"],["等待验收","#7c5cbf"]].forEach(([F,b],Y)=>{c.fillStyle=b,c.beginPath(),c.arc(48,106+Y*60,13,0,Math.PI*2),c.fill(),c.fillStyle="#4a463c",c.font="29px sans-serif",c.fillText(F,78,116+Y*60),c.fillStyle="#d8d2c6",c.beginPath(),c.roundRect(300,92+Y*60,170-Y*24,22,11),c.fill()})}),Wt=new $t(new Xe(1.85,1.3),new Ge({map:Nt}));Wt.rotation.y=-Math.PI/2,Wt.position.set(-1.72,2.15,-4.9),u.add(Wt);let mt=Lc(1.5,2.2);mt.position.set(-5,0,-6.72),u.add(mt),u.add(mn(-1.98,-6.42,0.95),mn(-5,-2.8,0.8));let At=so(8231812);At.position.set(-3.5,0,-3.35),At.rotation.y=Math.PI,u.add(At);let Et=new Map,kt=[{id:"codex",name:"Codex · 技术总监",dual:!0,accent:3817287,chairColor:3817287,kind:"code"},{id:"antigravity",name:"Antigravity · AGY",dual:!1,accent:15909424,chairColor:9414856,kind:"code"},{id:"workbuddy",name:"WorkBuddy · WB",dual:!0,accent:3050356,chairColor:3050356,kind:"doc"},{id:"doubao",name:"豆包 · 待接入",dual:!1,accent:15240352,chairColor:13351342,kind:"doc"},{id:"deepseek",name:"DeepSeek · WB通道",dual:!0,accent:4157365,chairColor:4157365,kind:"chart"}];for(let c of kt){let[x,F]=ci[c.id],b=io(c);b.position.set(x,0,F),v(b,c.id);let Y=j(2.2,0.85,0.06,15262422,x,1.15,F-0.62,0.95);Y.userData.occluder=!0,u.add(Y,j(2.2,0.09,0.07,c.accent,x,1.6,F-0.62,0.7))}let It=io({id:"reserved",name:"预留工位 · 招聘中",accent:13936428,chairColor:10130828,kind:"doc"});It.position.set(In[0],0,In[1]),v(It,"reserved");let ce=en(320,200,(c)=>{c.fillStyle="#fff8ea",c.fillRect(0,0,320,200),c.strokeStyle="#d4a72c",c.lineWidth=9,c.strokeRect(8,8,304,184),c.fillStyle="#1f5c46",c.font="700 72px sans-serif",c.textAlign="center",c.fillText("招聘中",160,102),c.fillStyle="#8a7f68",c.font="30px sans-serif",c.fillText("预留工位 · TZ",160,158)}),N=new $t(new Xe(0.95,0.6),new Ge({map:ce}));N.position.set(In[0],1.35,In[1]-0.15),N.rotation.x=-0.1,v(N,"reserved");let Rt=(c)=>{let[x,F]=ci[c];if(c==="chairman"||c==="muse")return{pos:new L(x,0,F-1.02),approach:new L(x,0,F-1.78),rotY:0,kind:"seat"};return{pos:new L(x,0,F+1.02),approach:new L(x,0,F+1.95),rotY:Math.PI,kind:"seat"}};for(let c of["chairman","muse","codex","antigravity","workbuddy","doubao","deepseek"]){let x=H_(c),F=Rt(c);x.group.position.copy(F.pos),x.group.rotation.y=F.rotY,x.home=F,x.dest={pos:F.pos.clone(),approach:F.approach.clone(),rotY:F.rotY,kind:F.kind},x.baseRotY=F.rotY,x.lastX=F.pos.x,x.lastZ=F.pos.z,x.seatApproach.copy(F.approach),v(x.group,c),Et.set(c,x)}let ut=Et.get("chairman");ut.member={id:"chairman",name:"张同舟",title:"董事长",status:"董事长",busy:!1,awaiting:!1,bubble:"大家辛苦了，按计划推进。"};let Ut=ks(4.9,2.7,-1.8);Ut.position.set(7.4,0,-2.2),u.add(Ut);let dt=ks(4.7);dt.position.set(4.95,0,-4.55),dt.rotation.y=Math.PI/2,u.add(dt);let st=new jt;st.position.set(7.4,0,-4.5);let Bt=zt(1,1,0.11,14268812,0,0.78,0,36,0.5);Bt.scale.set(1.95,1,0.85),st.add(Bt,j(3,0.08,0.5,12163694,0,0.68,0));for(let c of[-1.45,1.45])st.add(j(0.12,0.72,0.9,11043934,c,0.36,0));Ic.forEach(([c,x,F])=>{let b=so(8231812);b.position.set(c-7.4,0,x+4.5),b.rotation.y=F+Math.PI,st.add(b)}),st.add(j(0.46,0.03,0.34,16777215,-0.9,0.86,0.25),j(0.42,0.03,0.3,15266024,0.75,0.86,-0.28),j(0.4,0.03,0.3,16777215,1.35,0.86,0.3));for(let[c,x]of[[-1.3,-0.3],[0.1,0.42],[1.1,-0.42]])st.add(zt(0.07,0.06,0.15,16777215,c,0.92,x,14,0.4),zt(0.058,0.058,0.015,7031343,c,0.995,x,14,0.3));let Qt=new jt;Qt.position.set(-0.25,0.85,-0.3),Qt.rotation.y=0.3,Qt.add(j(0.6,0.035,0.42,12172482,0,0,0,0.35));let Se=Vs("meeting","chart",0.54,0.35);Se.position.set(0,0.21,-0.19),Se.rotation.x=-0.15,Qt.add(Se),st.add(Qt);let Ee=mn(0,0,0.5);Ee.position.set(0.55,0.84,0.05),st.add(Ee),v(st,"meeting");let gn=Vs("meeting","chart",2.5,1.45);gn.position.set(7.4,2.9,-6.95),u.add(gn),u.add(j(2.7,1.65,0.08,3095092,7.4,2.9,-7.02,0.4));let En=en(512,384,(c)=>{c.fillStyle="#ffffff",c.fillRect(0,0,512,384),c.fillStyle="#1f5c46",c.font="700 34px sans-serif",c.fillText("协作流程",28,52),["需求","拆分","执行","审查","验收"].forEach((F,b)=>{let Y=40+b*92,Z=150+b%2*90;if(c.fillStyle=["#8fd0a8","#9fc4e8","#f2c230","#f0a58e","#7c5cbf"][b],c.beginPath(),c.roundRect(Y-36,Z-34,78,68,14),c.fill(),c.fillStyle="#2b2b28",c.font="600 27px sans-serif",c.textAlign="center",c.fillText(F,Y+3,Z+10),c.textAlign="left",b<4)c.strokeStyle="#8a7f68",c.lineWidth=4,c.beginPath(),c.moveTo(Y+44,Z),c.lineTo(Y+92-38,150+(b+1)%2*90),c.stroke()}),c.fillStyle="#8a7f68",c.font="24px sans-serif",c.fillText("TZ HEADQUARTERS · 会议室",28,348)}),Ln=new $t(new Xe(1.9,1.42),new Ge({map:En}));Ln.rotation.y=Math.PI/2,Ln.position.set(5.08,2.3,-4.5),u.add(Ln),u.add(mn(9.5,-6.5,1),mn(5.35,-6.5,0.85));let ts=Dc(3.4,9416340,11060396);ts.position.set(ji[0],0,ji[1]),v(ts,"rest");let es=Dc(1.35,14207150,15260868);es.position.set(3.6,0,3.4),es.rotation.y=0.7,u.add(es);let ns=new jt;ns.position.set(ji[0],0,ji[1]+1.6),ns.add(zt(0.85,0.85,0.07,14268812,0,0.44,0,32,0.5),zt(0.07,0.09,0.42,12163694,0,0.21,0,12),j(0.4,0.05,0.3,4157365,-0.25,0.51,0.1),zt(0.07,0.06,0.15,16777215,0.35,0.56,-0.15,14,0.4)),u.add(ns);let $n=new jt;$n.position.set(8.15,0,1.5),$n.add(zt(0.24,0.28,0.06,5591886,0,0.03,0,18),zt(0.03,0.03,1.6,9076584,0,0.85,0,10));let qs=new Gn({color:16181448,emissive:16767392,emissiveIntensity:0.2,roughness:0.9});d.push(qs);let Ci=new $t(new Wi(0.26,0.36,0.44,22,1,!0),qs);Ci.position.y=1.78,$n.add(Ci),u.add($n);let Vn=new jt;Vn.position.set(9.35,0,-0.5),Vn.rotation.y=-Math.PI/2,Vn.add(j(2.4,0.92,0.62,13084792,0,0.46,0),j(2.5,0.07,0.7,7031347,0,0.96,0,0.5),j(2.4,0.06,0.4,12163694,0,1.95,-0.1));for(let c=0;c<5;c++)Vn.add(zt(0.065,0.055,0.14,[16777215,3050356,13936428,15240352,4157365][c],-0.9+c*0.24,2.05,-0.1,12,0.4));let hi=new jt;hi.position.set(-0.55,1,0.02),hi.add(j(0.62,0.72,0.52,2830134,0,0.36,0,0.4),j(0.5,0.16,0.06,10470632,0,0.6,0.27,0.3),zt(0.05,0.05,0.16,13225170,0,0.34,0.26,12,0.3),j(0.44,0.04,0.36,5591886,0,0.03,0.18,0.4));let Br=new Gn({color:6270586,emissive:3050331,emissiveIntensity:0.4,roughness:0.4}),zr=new $t(new Yi(0.035,12,10),Br);zr.position.set(0.2,0.62,0.29),hi.add(zr);let ro=zt(0.075,0.06,0.15,16777215,0,0.13,0.26,14,0.4),ui=zt(0.062,0.062,0.02,7031343,0,0.15,0.26,14,0.25);ui.scale.y=0.2,hi.add(ro,ui),Vn.add(hi),Vn.add(zt(0.16,0.13,0.34,15262422,0.45,1.17,0,14,0.6),j(0.4,0.5,0.3,3494988,0.92,1.25,-0.05)),v(Vn,"coffee");let is=new jt;is.position.set(9.45,0,1.15),is.rotation.y=-Math.PI/2,is.add(j(0.55,1.15,0.55,15921128,0,0.58,0,0.5),zt(0.24,0.24,0.52,10470632,0,1.44,0,18,0.25),j(0.1,0.08,0.06,12597547,-0.12,0.92,0.3),j(0.1,0.08,0.06,4157365,0.12,0.92,0.3),zt(0.06,0.05,0.13,16777215,0,0.68,0.3,12,0.4)),u.add(is);let Kn=new jt;Kn.position.set(9.5,0,2.9),Kn.rotation.y=-Math.PI/2,Kn.add(j(1.5,2,0.5,3494988,0,1,-0.05,0.6));let E=[15909424,15240352,9425064,10470632,15771022,13193039];for(let c=0;c<4;c++){Kn.add(j(1.34,0.05,0.4,14268812,0,0.32+c*0.46,0.08));for(let x=0;x<5;x++)Kn.add(j(0.2,0.3,0.16,E[(c*5+x)%E.length],-0.52+x*0.27,0.5+c*0.46,0.1,0.7))}let B=new $t(new kn(1.4,1.85,0.04),new Gn({color:13625070,transparent:!0,opacity:0.22,roughness:0.15}));B.position.set(0,1.05,0.24),Kn.add(B),v(Kn,"rest");let G=new jt;G.position.set(3,0,5.75),G.rotation.y=0.55,G.add(j(0.85,1.7,0.7,3494988,0,0.85,0,0.55),j(0.9,0.28,0.72,13936428,0,1.82,0,0.55));let X=document.createElement("canvas");X.width=256,X.height=300;let z=new Ai(X);z.colorSpace=oi;let pt=(c)=>{let x=X.getContext("2d");if(!x)return;x.fillStyle="#16233d",x.fillRect(0,0,256,300),x.fillStyle="#8fd0a8",x.font="700 30px monospace",x.textAlign="center",x.fillText("TZ ARCADE",128,48);let F=["#f2c230","#e88ca0","#9fc4e8","#8fd0a8"];for(let Z=0;Z<4;Z++)for(let at=0;at<6;at++)if(x.fillStyle=F[(Z+at)%4],(Z*6+at+Math.floor(c))%9!==0)x.fillRect(24+at*36,80+Z*26,30,18);x.fillStyle="#ffffff";let b=128+Math.sin(c*1.7)*70,Y=250-Math.abs(Math.sin(c*2.3))*60;x.beginPath(),x.arc(b,Y,9,0,Math.PI*2),x.fill(),x.fillRect(128+Math.sin(c*1.7)*70-36,272,72,10),z.needsUpdate=!0};pt(0);let wt=new $t(new Xe(0.62,0.74),new Ge({map:z}));wt.position.set(0,1.28,0.36),wt.rotation.x=-0.08,G.add(wt),G.add(j(0.8,0.08,0.34,2830134,0,0.78,0.42,0.5));let Ft=zt(0.02,0.02,0.2,13225170,-0.2,0.92,0.44,8,0.3);Ft.rotation.x=0.25,G.add(Ft,he(0.055,12597547,-0.2,1.02,0.47,0.35));for(let c=0;c<3;c++)G.add(zt(0.045,0.045,0.03,E[c],0.08+c*0.14,0.84,0.48,14,0.35));v(G,"arcade"),u.add(mn(8.9,5.9,1.15),mn(2.6,-1.5,1),mn(9.4,4.6,0.9));let Dt=Lc(1.9,2.2);Dt.position.set(9.62,0,5.3),Dt.rotation.y=-Math.PI/2,u.add(Dt);let qt=new jt;qt.position.set(-6.4,0,5.2),qt.add(zt(0.85,0.85,0.08,14268812,0,0.74,0,32,0.5),zt(0.09,0.13,0.7,12163694,0,0.37,0,12),j(0.44,0.04,0.32,16777215,0.15,0.8,0.1),zt(0.07,0.06,0.15,3050356,-0.4,0.86,-0.2,14,0.4)),u.add(qt);for(let[c,x,F]of[[-7.7,5.2,Math.PI/2],[-5.1,5.2,-Math.PI/2],[-6.4,6.45,Math.PI]]){let b=so(8231812);b.position.set(c,0,x),b.rotation.y=F+Math.PI,u.add(b)}let Zt=new jt;Zt.position.set(-9.3,0,4.3),Zt.rotation.y=Math.PI/2+0.25,Zt.add(j(0.08,2.1,0.08,9072461,-0.55,1,0),j(0.08,2.1,0.08,9072461,0.55,1,0),j(1.3,0.08,0.1,9072461,0,0.55,0.05));let Gt=new $t(new Xe(1.45,1.1),new Ge({map:P}));Gt.position.set(0,1.35,0.06),Gt.rotation.x=-0.07,Zt.add(Gt),u.add(Zt);for(let c=0;c<4;c++){let x=new jt;x.position.set(-3.4+c*1.9,0,6.55),x.add(j(1.7,0.42,0.55,13084792,0,0.21,0,0.8));for(let F=0;F<4;F++)x.add(he(0.24,[6130271,7314796,8367738,5143122][F],-0.6+F*0.4,0.58,0,0.95));u.add(x)}u.add(mn(-9.5,6.4,1.1),mn(0.9,-6.5,0.8),mn(-0.2,4.6,0.9));let de=en(200,200,(c)=>{c.fillStyle="#ffffff",c.beginPath(),c.arc(100,100,94,0,Math.PI*2),c.fill(),c.strokeStyle="#35544c",c.lineWidth=10,c.stroke(),c.fillStyle="#2b2b28";for(let x=0;x<12;x++){let F=x/12*Math.PI*2;c.beginPath(),c.arc(100+Math.sin(F)*76,100-Math.cos(F)*76,x%3===0?6:3.5,0,Math.PI*2),c.fill()}c.strokeStyle="#2b2b28",c.lineWidth=9,c.lineCap="round",c.beginPath(),c.moveTo(100,100),c.lineTo(100,48),c.stroke(),c.lineWidth=6,c.beginPath(),c.moveTo(100,100),c.lineTo(142,122),c.stroke(),c.fillStyle="#d4a72c",c.beginPath(),c.arc(100,100,9,0,Math.PI*2),c.fill()}),be=new $t(new Vi(0.42,36),new Ge({map:de,transparent:!0}));be.rotation.y=Math.PI/2,be.position.set(-10,3.9,-0.6),u.add(be);let Le="auto",xe="standard",me=!0,Xt=!1,Te="day",ne={bg:new te(14674396),hemi:1.05,sun:2.1,sunColor:new te(16771524),fill:0.45,lamp:0,bulb:0.25,exposure:1.12},hn={dawn:{bg:new te(15917772),hemi:0.95,sun:1.7,sunColor:new te(16763279),fill:0.35,lamp:6,bulb:0.9,exposure:1.08},day:{bg:new te(14674396),hemi:1.05,sun:2.1,sunColor:new te(16771524),fill:0.45,lamp:0,bulb:0.25,exposure:1.12},dusk:{bg:new te(15784381),hemi:0.85,sun:1.45,sunColor:new te(16754790),fill:0.3,lamp:10,bulb:1.4,exposure:1.06},night:{bg:new te(1911357),hemi:0.42,sun:0.35,sunColor:new te(10470632),fill:0.12,lamp:26,bulb:2.2,exposure:1},late:{bg:new te(1318704),hemi:0.3,sun:0.22,sunColor:new te(9417944),fill:0.08,lamp:20,bulb:1.9,exposure:0.96}},di=()=>{try{return Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"numeric",hour12:!1}).format(new Date))%24}catch{return new Date().getHours()}},je=()=>{let c=di(),x=Le==="day"?"day":Le==="night"?"night":c>=6&&c<9?"dawn":c>=9&&c<17?"day":c>=17&&c<19?"dusk":c>=19?"night":"late";if(x!==Te)Te=x,T(Te);let F=hn[Te];ne.bg.copy(F.bg),ne.hemi=F.hemi,ne.sun=F.sun,ne.sunColor.copy(F.sunColor),ne.fill=F.fill,ne.lamp=F.lamp,ne.bulb=F.bulb,ne.exposure=F.exposure};je();let Ii=()=>{let c=window.devicePixelRatio||1;i.setPixelRatio(xe==="high"?Math.min(c,2):xe==="standard"?Math.min(c,1.35):1),o.castShadow=xe!=="eco";let x=xe==="high"?2048:1024;if(o.shadow.mapSize.x!==x){if(o.shadow.mapSize.set(x,x),o.shadow.map)o.shadow.map.dispose(),o.shadow.map=null}Vr()},Re=null,un=()=>{if(!Xt)return;try{Re??=new AudioContext,[329.63,392,493.88,659.25].forEach((x,F)=>{let b=Re.createOscillator(),Y=Re.createGain();b.type="triangle",b.frequency.value=x;let Z=Re.currentTime+F*0.07;Y.gain.setValueAtTime(0.12,Z),Y.gain.exponentialRampToValueAtTime(0.001,Z+0.7),b.connect(Y).connect(Re.destination),b.start(Z),b.stop(Z+0.75)})}catch{}},nn=0,Ye=0,tn=0,Zs=en(96,96,(c)=>{let x=c.createRadialGradient(48,48,4,48,48,46);x.addColorStop(0,"rgba(255,255,255,0.95)"),x.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=x,c.fillRect(0,0,96,96)}),Dn=[];for(let c=0;c<7;c++){let x=new Zn(new wi({map:Zs,transparent:!0,opacity:0,depthWrite:!1}));x.scale.set(0.22,0.22,1),x.position.set(9.07,2,-1.05),s.add(x),Dn.push(x)}let ss=Pc("♪","#8a3324");ss.position.set(-5.78,2.9,-3),ss.material.opacity=0,ss.material.transparent=!0,s.add(ss);let He={theta:0.72,phi:0.96,radius:24,target:new L(0,0.6,-0.7)},Jt=new wd,rs={theta:0.72,phi:0.96,radius:24,target:new L(0,0.6,-0.7)},fi=!1,ao=0,oo=-10,fn=null,Hr=!0,Js=!1,Nc=["chairman","muse","codex","antigravity","workbuddy","deepseek","doubao"],Un=()=>Jt.clamp(),$s=()=>{if(fi)fi=!1,n?.({type:"manual"})},Qn=(c)=>{if(fn!==c)fn=c,n?.({type:"follow",id:c})},lo=(c)=>{if(fi=!1,!c){as();return}let x=Et.get(c);if(x)Jt.target.set(x.group.position.x,1.1,x.group.position.z);else if(ci[c]){let[F,b]=ci[c];Jt.target.set(F,1.05,b+0.2)}else{as();return}Jt.radius=8.5,Jt.phi=1.02,Jt.theta=c==="chairman"||c==="muse"?0.55:0.85,Un()},as=()=>{fi=!1,Qn(null),Jt.theta=rs.theta,Jt.phi=rs.phi,Jt.radius=rs.radius,Jt.target.copy(rs.target),Un()},Id=()=>{let c=[...Et.values()].find((F)=>F.member.busy&&F.member.id!=="chairman"),x=[...Et.values()].find((F)=>F.member.awaiting);lo((c??x)?.member.id??"muse")},_n=new L,kr=(c,x,F,b)=>Jt.panByPixels(c,x,t.clientWidth||360,t.clientHeight||320,r.fov,F,b),co=(c,x,F)=>Jt.pinAnchor(c,x,F,t.clientWidth||360,t.clientHeight||320,r.fov),jn=new Ka,ho=(c,x)=>{let F=Fe.getBoundingClientRect(),b=new xt((c-F.left)/F.width*2-1,-((x-F.top)/F.height)*2+1);jn.setFromCamera(b,r);let Y=jn.intersectObjects([...g,p],!0);for(let vt of Y){if(vt.object instanceof Zn)continue;if(vt.object.userData.noAnchor)continue;let se=vt.object.material;if(se&&se.transparent&&se.opacity<0.45)continue;return vt.point.clone()}let Z=new Bn(new L(0,1,0),-0.75),at=new L;if(jn.ray.intersectPlane(Z,at))return at;return Jt.target.clone()},Fc=(c,x)=>{let F=Fe.getBoundingClientRect(),b=new xt((c-F.left)/F.width*2-1,-((x-F.top)/F.height)*2+1);jn.setFromCamera(b,r);let Y=jn.intersectObjects(g,!0);for(let Z of Y){if(Z.object instanceof Zn)continue;let at=Z.object;while(at&&!at.userData.selectId)at=at.parent;if(at?.userData.selectId)return String(at.userData.selectId)}return null},Oc=(c,x)=>{let F=ho(c,x);F.y=ze.clamp(F.y,0.3,2.2),Jt.target.copy(F),Jt.radius=Jt.radius<5.5?13:Math.max(4.2,Jt.radius*0.52),Jt.phi=ze.clamp(Jt.phi,0.7,1.12),Un()},Pd=(c,x)=>{let F=Et.get(c);if(F)F.waveUntil=x+2.2;if(c==="cat-cream"||c==="cat-british"){let b=c==="cat-cream"?y:O;if(b.hopUntil=x+0.55,b.state="sit",b.until=x+2.5,!b.heart)b.heart=Pc("♥","#e0658a"),b.heart.scale.set(0.42,0.42,1),b.group.add(b.heart);b.heart.position.set(0,1.05,0.2),b.heart.material.opacity=1}if(c==="guitar")nn=x+1.6,un();if(c==="coffee")Ye=x+3.2;if(c==="arcade")tn=x+2.5},$e=new Map,uo=0,os={x:0,y:0},fo=-1,Pi=!1,po=!1,xn=null,Gr=0,mo={x:0,y:0},ke=null,ye={panX:0,panY:0,theta:0,phi:0},go=0,Fe=i.domElement;Fe.tabIndex=0,Fe.style.outline="none",Fe.setAttribute("aria-label","3D微缩办公室：单指拖动平移，双指缩放旋转，双击聚焦，长按人物跟随，单击人物查看详情"),Fe.addEventListener("contextmenu",(c)=>c.preventDefault());let Ld=()=>{let[c,x]=[...$e.values()];if(!c||!x)return;let F=(c.x+x.x)/2,b=(c.y+x.y)/2;if(ke={dist:Math.hypot(c.x-x.x,c.y-x.y),angle:Math.atan2(x.y-c.y,x.x-c.x),midX:F,midY:b,anchor:ho(F,b),tiltMode:!1},xn)clearTimeout(xn),xn=null};Fe.addEventListener("pointerdown",(c)=>{Fe.focus({preventScroll:!0}),$e.set(c.pointerId,{x:c.clientX,y:c.clientY,button:c.button,type:c.pointerType});try{Fe.setPointerCapture(c.pointerId)}catch{}if(Js=!0,ye.panX=ye.panY=ye.theta=ye.phi=0,$s(),$e.size===1){if(uo=performance.now(),os={x:c.clientX,y:c.clientY},fo=c.pointerId,Pi=!1,po=!1,c.pointerType==="touch"||c.pointerType==="pen"){let{clientX:x,clientY:F}=c;xn=setTimeout(()=>{if($e.size!==1||Pi)return;let b=Fc(x,F);if(b&&Et.has(b)){po=!0,Qn(b),Jt.radius=Math.min(Jt.radius,8),Un();try{navigator.vibrate?.(12)}catch{}}},550)}}else if($e.size===2)Pi=!0,Ld()}),Fe.addEventListener("pointermove",(c)=>{let x=$e.get(c.pointerId);if(!x)return;let F=c.clientX-x.x,b=c.clientY-x.y;$e.set(c.pointerId,{...x,x:c.clientX,y:c.clientY});let Y=performance.now(),Z=Math.max(8,Y-go)/1000;if(go=Y,$e.size===2&&ke){let[vt,se]=[...$e.values()];if(!vt||!se)return;let Q=Math.hypot(vt.x-se.x,vt.y-se.y),Ht=Math.atan2(se.y-vt.y,se.x-vt.x),Ot=(vt.x+se.x)/2,_e=(vt.y+se.y)/2,Ae=Ot-ke.midX,Ve=_e-ke.midY,fe=Ht-ke.angle;while(fe>Math.PI)fe-=Math.PI*2;while(fe<-Math.PI)fe+=Math.PI*2;let Ke=ke.dist>0?Q/ke.dist:1;if(!ke.tiltMode&&Math.abs(Ve)>3&&Math.abs(Ve)>Math.abs(Ae)*1.7&&Math.abs(Ke-1)<0.012&&Math.abs(fe)<0.012)ke.tiltMode=!0;if(ke.tiltMode&&Math.abs(Ke-1)<0.03&&Math.abs(fe)<0.03){Jt.phi-=Ve*0.0032,Un();let Tn=Fe.getBoundingClientRect();co(ke.anchor,Ot-Tn.left,_e-Tn.top)}else{if(ke.tiltMode=!1,Q>0&&ke.dist>0)Jt.radius/=Ke;if(Math.abs(fe)>0.0015)Jt.theta+=fe*0.9;Un();let Tn=Fe.getBoundingClientRect();co(ke.anchor,Ot-Tn.left,_e-Tn.top)}ke.dist=Q,ke.angle=Ht,ke.midX=Ot,ke.midY=_e;return}if($e.size!==1)return;if(Math.hypot(c.clientX-os.x,c.clientY-os.y)>7){if(Pi=!0,xn)clearTimeout(xn),xn=null}if(!Pi)return;if(x.button===2||x.button===1||c.altKey)Jt.theta-=F*0.0052,Jt.phi-=b*0.0042,Un(),ye.theta=-F*0.0052/Z,ye.phi=-b*0.0042/Z;else{if(fn)Qn(null);let vt=Fe.getBoundingClientRect();kr(F,b,x.x-vt.left,x.y-vt.top),ye.panX=F/Z,ye.panY=b/Z}});let Dd=(c)=>{let x=$e.size===1&&c.pointerId===fo,F=performance.now()-uo<350,b=Math.hypot(c.clientX-os.x,c.clientY-os.y)<9;if($e.delete(c.pointerId),xn)clearTimeout(xn),xn=null;if($e.size===1&&ke){ke=null;let[vt]=[...$e.entries()];if(vt)fo=vt[0],os={x:vt[1].x,y:vt[1].y},uo=performance.now(),Pi=!0;return}if($e.size===0){if(ke=null,Js=!1,ye.panX=ze.clamp(ye.panX,-900,900),ye.panY=ze.clamp(ye.panY,-900,900),ye.theta=ze.clamp(ye.theta,-1.6,1.6),ye.phi=ze.clamp(ye.phi,-1.2,1.2),performance.now()-go>90)ye.panX=ye.panY=ye.theta=ye.phi=0}if(!x||!F||!b||Pi||po)return;ye.panX=ye.panY=0;let Y=performance.now(),Z=Y-Gr<360&&Math.hypot(c.clientX-mo.x,c.clientY-mo.y)<52;if(Gr=Y,mo={x:c.clientX,y:c.clientY},Z){$s(),Qn(null),Oc(c.clientX,c.clientY),Gr=0;return}let at=Fc(c.clientX,c.clientY);if(at)Pd(at,yo.getElapsedTime()),e(at)};Fe.addEventListener("pointerup",Dd),Fe.addEventListener("pointercancel",(c)=>{if($e.delete(c.pointerId),$e.size<2)ke=null;if($e.size===0)Js=!1;if(xn)clearTimeout(xn),xn=null}),Fe.addEventListener("wheel",(c)=>{c.preventDefault(),$s();let x=Fe.getBoundingClientRect();if(c.shiftKey){if(fn)Qn(null);kr(-c.deltaX,-c.deltaY);return}let F=ho(c.clientX,c.clientY),b=Math.exp(c.deltaY*(c.ctrlKey?0.01:0.0016));Jt.radius*=b,Un(),co(F,c.clientX-x.left,c.clientY-x.top)},{passive:!1}),Fe.addEventListener("dblclick",(c)=>{if(performance.now()-Gr<500)return;$s(),Qn(null),Oc(c.clientX,c.clientY)});let sn=new Set;Fe.addEventListener("keydown",(c)=>{let x=c.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(x))c.preventDefault();if(x==="escape"){if(fn)Qn(null);else as();return}if(x==="r"){as();return}sn.add(x),$s()}),Fe.addEventListener("keyup",(c)=>sn.delete(c.key.toLowerCase())),Fe.addEventListener("blur",()=>sn.clear()),s.traverse((c)=>{if(c instanceof $t&&c.castShadow){if(c.geometry.computeBoundingSphere(),(c.geometry.boundingSphere?.radius??1)<0.17)c.castShadow=!1}});let _o=[],Bc=[];u.traverse((c)=>{if(!c.userData.occluder)return;let x={mats:[],fade:0,wantFade:!1};if(c.traverse((F)=>{if(F instanceof $t){let b=F.material;if(!x.mats.some((Y)=>Y.mat===b))x.mats.push({mat:b,base:b.opacity});F.userData.occ=x,Bc.push(F)}}),x.mats.length)_o.push(x)});let zc=-1,Hc=new L(1e9,0,0),Ud=(c,x)=>{if(c-zc>0.2&&(r.position.distanceToSquared(Hc)>0.04||fn)){Hc.copy(r.position),zc=c;let F=fn&&Et.get(fn)?_n.set(Et.get(fn).group.position.x,1.3,Et.get(fn).group.position.z).clone():Jt.target.clone(),b=r.position.distanceTo(F);jn.set(r.position,F.clone().sub(r.position).normalize()),jn.far=Math.max(0.5,b-0.55);let Y=jn.intersectObjects(Bc,!1);for(let Z of _o)Z.wantFade=!1;for(let Z of Y){let at=Z.object.userData.occ;if(at)at.wantFade=!0}jn.far=1/0}for(let F of _o){let b=F.wantFade?1:0;if(Math.abs(F.fade-b)<0.005)continue;F.fade+=(b-F.fade)*Math.min(1,x*7);for(let{mat:Y,base:Z}of F.mats)Y.transparent=!0,Y.opacity=Z*(1-F.fade*0.88),Y.depthWrite=F.fade<0.4}},kc=!0;function Vr(){let c=t.clientWidth||360,x=t.clientHeight||320;if(i.setSize(c,x),r.aspect=c/x,r.updateProjectionMatrix(),kc){if(kc=!1,c/x<1.05)rs.radius=27.5,He.radius=27.5,Jt.radius=27.5;else if(c/x>1.7)rs.radius=21.5,He.radius=21.5,Jt.radius=21.5}}Vr();let Gc=new ResizeObserver(Vr);Gc.observe(t);let Nd=(c,x)=>c.kind===x.kind&&c.pos.distanceToSquared(x.pos)<0.001,Fd=(c,x)=>{J(x);let F=c.filter((Y)=>Y.inMeeting).map((Y)=>Y.id),b=c.filter((Y)=>Y.status==="额度耗尽").map((Y)=>Y.id);for(let Y of c){let Z=Et.get(Y.id);if(!Z)continue;Z.member=Y;let at=`${Y.name}|${Y.title??""}|${Y.status}|${Y.stale?"stale":""}`;if(at!==Z.badgeKey){if(Z.badgeKey=at,Z.badgeShort)Z.group.remove(Z.badgeShort);if(Z.badgeFull)Z.group.remove(Z.badgeFull);let Ae=Y.id==="deepseek"?"WorkBuddy 通道":`${Y.title?`${Y.title} · `:""}${Y.status}${Y.stale?" · 待同步":""}`;Z.badgeShort=no(Y.name,Y.status),Z.badgeFull=no(Y.name,Y.status,Ae),Z.badgeShort.position.set(0,2.62,0),Z.badgeFull.position.set(0,2.62,0),Z.group.add(Z.badgeShort,Z.badgeFull)}if(Z.icon)Z.group.remove(Z.icon),Z.icon=null;let vt={"额度耗尽":["Z","#d97706"],"需要登录":["!","#c0392b"],"等待验收":["✓","#7c5cbf"],"等待核查":["?","#d97706"]},se=Y.failed?["!","#c0392b"]:Y.awaiting?vt["等待验收"]:Y.completed?["✓","#2e8b5b"]:Y.stale?["◷","#9a958c"]:vt[Y.status];if(se)Z.icon=Pc(se[0],se[1]),Z.icon.position.set(0.82,2.98,0),Z.group.add(Z.icon);if(Y.bubble&&Y.bubble!==Z.bubbleText){if(Z.bubbleText=Y.bubble,Z.bubble)Z.group.remove(Z.bubble);Z.bubble=Sd(Y.bubble),Z.bubble.position.set(0,3.5,0),Z.group.add(Z.bubble)}else if(!Y.bubble&&Z.bubble)Z.group.remove(Z.bubble),Z.bubble=null,Z.bubbleText="";let Q=F.indexOf(Y.id),Ht=b.indexOf(Y.id),Ot;if(Q>=0&&Ic[Q]){let[Ae,Ve,fe]=Ic[Q],Ke=Ve<-4.5?-1:1;Ot={pos:new L(Ae,0,Ve),approach:new L(Ae,0,Ve+Ke*0.95),rotY:fe,kind:"seat"}}else if(Ht>=0){let Ae=ji[0]+0.55+Ht*0.95;Ot={pos:new L(Ae,0.2,ji[1]+0.02),approach:new L(7.5,0,ji[1]+1.3),rotY:0.35,kind:"sofa"}}else Ot=Rt(Y.id);let _e=!Nd(Z.home,Ot);if(Z.home=Ot,Z.baseRotY=Ot.rotY,!Z.placed)Z.placed=!0,Z.dest={pos:Ot.pos.clone(),approach:Ot.approach.clone(),rotY:Ot.rotY,kind:Ot.kind},Z.group.position.copy(Ot.pos),Z.group.rotation.y=Ot.rotY,Z.sit=Ot.kind==="stand"?0:1,Z.mode=Ot.kind==="stand"?"standing":"seated",Z.lastX=Ot.pos.x,Z.lastZ=Ot.pos.z,Z.seatApproach.copy(Ot.approach);else if(_e&&Z.tripHome)Z.dest={pos:Ot.pos.clone(),approach:Ot.approach.clone(),rotY:Ot.rotY,kind:Ot.kind},Z.path=[];else if(!Z.tripHome&&(Y.busy||Y.awaiting||Y.inMeeting))Z.tripHome=!0,Z.dest={pos:Ot.pos.clone(),approach:Ot.approach.clone(),rotY:Ot.rotY,kind:Ot.kind},Z.path=[],Z.actionKind=""}if(!ut.badgeShort)ut.badgeShort=no("张同舟","董事长"),ut.badgeFull=no("张同舟","董事长","董事长"),ut.badgeShort.position.set(0,2.62,0),ut.badgeFull.position.set(0,2.62,0),ut.group.add(ut.badgeShort,ut.badgeFull),ut.bubbleText=ut.member.bubble??"",ut.bubble=Sd(ut.bubbleText),ut.bubble.position.set(0,3.5,0),ut.group.add(ut.bubble),ut.placed=!0},Vc=0,Wr=60,Xr=0,Wc=-1,Xc=-1,Yc=0,qc=0,xo=0,Zc=null,yo=new $a,Jc=[[-8.7,0,-3.35],[-6.5,0,-3.5],[-8.9,0,-5.9],[-6.1,0,-4.3],[-7.15,0.82,-3.05],[-8.25,0.82,-3.05],[-9.45,1.3,-5.1],[-7.6,0,-2.85],[-5.85,0,-5.6]],Od={chairman:[{x:-6.35,z:-3.55,rotY:0.9,kind:"stand",action:"guitar"},{x:-7.7,y:0.2,z:-3,rotY:Math.PI,kind:"sofa",action:"rest"},{x:-8.7,z:-6.35,rotY:Math.PI,kind:"stand",action:"look"}],muse:[{x:-3.5,z:-2.95,rotY:0,kind:"stand",action:"patrol"},{x:-2.35,z:-4.9,rotY:Math.PI/2,kind:"stand",action:"board"},{x:8.5,z:-0.5,rotY:Math.PI/2,kind:"stand",action:"coffee"}],codex:[{x:8.5,z:-1.05,rotY:Math.PI/2,kind:"stand",action:"coffee"},{x:-4.95,z:5.2,rotY:-Math.PI/2,kind:"stand",action:"think"}],antigravity:[{x:3,z:4.8,rotY:0,kind:"stand",action:"arcade"},{x:8.75,z:2.9,rotY:Math.PI/2,kind:"stand",action:"snack"},{x:8.5,z:-0.5,rotY:Math.PI/2,kind:"stand",action:"coffee"}],workbuddy:[{x:2.1,z:-5.75,rotY:Math.PI,kind:"stand",action:"files"},{x:8.5,z:-0.5,rotY:Math.PI/2,kind:"stand",action:"coffee"}],deepseek:[{x:8.85,z:5.3,rotY:Math.PI/2,kind:"stand",action:"read"},{x:-4.95,z:5.2,rotY:-Math.PI/2,kind:"stand",action:"read"}]},vo={guitar:9,rest:10,look:7,patrol:7,board:8,coffee:8,think:8,arcade:10,snack:7,files:8,read:9},Ne=(c,x,F,b)=>c+(x-c)*Math.min(1,b*F),Ks=(c,x,F,b=6)=>{let Y=x-c.group.rotation.y;while(Y>Math.PI)Y-=Math.PI*2;while(Y<-Math.PI)Y+=Math.PI*2;return c.group.rotation.y+=Y*Math.min(1,F*b),Math.abs(Y)},Mo=(c)=>{c.path=V_(c.group.position,c.dest.approach),c.pathIdx=0,c.mode="walking",c.stuckTime=0},$c=(c,x)=>{c.tripHome=!0,c.actionKind="",c.actionUntil=0,c.dest={pos:c.home.pos.clone(),approach:c.home.approach.clone(),rotY:c.home.rotY,kind:c.home.kind},c.path=[],c.idleNext=x+(c.member.status==="额度耗尽"?50+Math.random()*50:24+Math.random()*40)},Bd=(c)=>{let x=c.member;if(!me||!c.tripHome)return!1;if(x.id==="doubao")return!1;if(x.busy||x.awaiting||x.inMeeting||x.failed)return!1;if(["待接入","需要登录"].includes(x.status))return!1;return!0},zd=(c,x,F)=>{let b=c.group.position;if((c.mode==="seated"||c.mode==="standing")&&x>c.idleNext&&Bd(c)&&c.dest.pos.distanceToSquared(c.home.pos)<0.01){let Z=[...Et.values()].filter((vt)=>!vt.tripHome).length,at=Od[c.member.id];if(at&&Z<2){let vt=at[Math.floor(Math.random()*at.length)];if(c.tripHome=!1,c.actionKind=vt.action,c.actionUntil=0,c.dest={pos:new L(vt.x,vt.y??0,vt.z),approach:new L(vt.x,0,vt.z+(vt.kind==="sofa"?-1.25:0)),rotY:vt.rotY,kind:vt.kind},vt.kind==="sofa")c.dest.approach.set(vt.x,0,vt.z-1.25);c.path=[]}else c.idleNext=x+8+Math.random()*10}let Y=c.mode==="seated"?c.dest.kind==="stand"||b.distanceTo(c.dest.pos)>0.2:b.distanceTo(c.dest.approach)>0.14;switch(c.mode){case"seated":{if(Y){c.mode="rising";break}if(Ks(c,x<c.waveUntil&&c.baseRotY>2?0.75:c.dest.rotY,F,4),c.actionKind&&c.actionUntil===0)c.actionUntil=x+(vo[c.actionKind]??8);if(c.actionKind&&x>c.actionUntil&&!c.tripHome)$c(c,x);break}case"rising":{if(c.sit=Math.max(0,c.sit-F/0.78),c.sit<0.6)b.x=Ne(b.x,c.seatApproach.x,3.2,F),b.z=Ne(b.z,c.seatApproach.z,3.2,F);if(b.y=Ne(b.y,0,4,F),c.sit<=0)Mo(c);break}case"walking":{if(c.actionKind==="cat"&&x<c.actionUntil){c.moving=!1;break}if(c.actionKind==="cat")c.actionKind=c.tripHome?"":c.actionKind;let Z=c.path[c.pathIdx];if(!Z){if(c.dest.kind==="stand"){if(c.mode="standing",c.actionKind&&c.actionUntil===0){if(c.actionUntil=x+(vo[c.actionKind]??8),c.actionKind==="coffee")Ye=x+3.4;if(c.actionKind==="guitar")nn=x+8,un()}if(c.tripHome)c.idleNext=x+(c.member.status==="额度耗尽"?50+Math.random()*50:24+Math.random()*40)}else c.mode="sitting";c.moving=!1;break}let at=Z.x-b.x,vt=Z.z-b.z,se=Math.hypot(at,vt);if(se<0.12){c.pathIdx+=1;break}let Q=Math.atan2(at,vt),Ht=Ks(c,Q,F,7),Ot=(c.member.id==="chairman"?1.2:1.45)*(Ht>0.9?0.35:1)*Math.min(1,0.35+se),_e=0,Ae=0;for(let fe of Et.values()){if(fe===c||fe.mode!=="walking")continue;let Ke=b.x-fe.group.position.x,Tn=b.z-fe.group.position.z,ls=Math.hypot(Ke,Tn);if(ls>0.01&&ls<0.62)_e+=Ke/ls*0.35,Ae+=Tn/ls*0.35}let Ve=Math.min(se,Ot*F);if(b.x+=at/se*Ve+_e*F,b.z+=vt/se*Ve+Ae*F,b.y=Ne(b.y,0,6,F),c.walkPhase+=Ve*Math.PI/0.62,c.moving=!0,me&&x>c.catNext&&c.member.id!=="doubao"){for(let fe of nt)if(fe.group.position.distanceTo(b)<1.05){c.catNext=x+40+Math.random()*40,c.actionKind="cat",c.actionUntil=x+2.3,fe.state="sit",fe.until=x+2.6;break}}if(Math.hypot(b.x-c.lastX,b.z-c.lastZ)<F*0.08){if(c.stuckTime+=F,c.stuckTime>2.5)c.stuckTime=0,Mo(c)}else c.stuckTime=0;break}case"sitting":{if(Ks(c,c.dest.rotY,F,5),b.x=Ne(b.x,c.dest.pos.x,3.6,F),b.z=Ne(b.z,c.dest.pos.z,3.6,F),b.y=Ne(b.y,c.dest.pos.y,3.6,F),c.sit=Math.min(1,c.sit+F/0.78),c.sit>=1&&b.distanceTo(c.dest.pos)<0.08){if(c.mode="seated",c.seatApproach.copy(c.dest.approach),c.actionKind&&c.actionUntil===0)c.actionUntil=x+(vo[c.actionKind]??8);if(c.tripHome)c.idleNext=x+(c.member.status==="额度耗尽"?50+Math.random()*50:24+Math.random()*40)}break}case"standing":{if(Y&&b.distanceTo(c.dest.approach)>0.14){Mo(c);break}if(Ks(c,c.dest.rotY,F,4),c.actionKind&&x>c.actionUntil&&c.actionUntil>0&&!c.tripHome)$c(c,x);break}}c.lastX=b.x,c.lastZ=b.z},Hd=(c,x)=>{let F=c.member,b={shL:[-0.12,0.1],shR:[-0.12,-0.1],elL:-0.35,elR:-0.35,head:[0,0,0],pitch:0.02,cup:!1,phone:!1,file:!1},Y=(x+c.phase*2.3)%16;if(c.mode==="walking"){let at=Math.sin(c.walkPhase);if(b.shL=[at*0.55,0.12],b.shR=[-at*0.55,-0.12],b.elL=-0.45-Math.max(0,-at)*0.3,b.elR=-0.45-Math.max(0,at)*0.3,b.pitch=0.08,b.head=[0.05,Math.sin(x*0.8+c.phase)*0.14,0],c.actionKind==="cat"&&x<c.actionUntil)b.pitch=0.52,b.shR=[-0.85,-0.15],b.elR=-0.25,b.shL=[-0.3,0.2],b.head=[0.42,0,0.1];return b}if(c.mode==="rising"||c.mode==="sitting"){let at=Math.sin(c.sit*Math.PI);return b.pitch=0.1+at*0.34,b.shL=[-0.75,0.22],b.shR=[-0.75,-0.22],b.elL=-0.3,b.elR=-0.3,b.head=[0.18,0,0],b}if(c.mode==="standing"){switch(c.actionKind){case"coffee":if(b.shR=[-0.95+Math.sin(x*2.2)*0.07,-0.12],b.elR=-0.5,b.shL=[-0.25,0.14],b.cup=x>c.actionUntil-4.5,b.cup&&Y%5>3.6)b.shR=[-1.9,-0.3],b.elR=-0.7,b.head=[-0.14,0,0];break;case"arcade":b.shL=[-0.8+Math.sin(x*7)*0.09,0.16],b.shR=[-0.8+Math.cos(x*8.3)*0.09,-0.16],b.elL=-0.55,b.elR=-0.55,b.pitch=0.14,b.head=[0.16,Math.sin(x*1.6)*0.12,0];break;case"guitar":b.shL=[-1.15,0.55],b.elL=-0.85,b.shR=[-0.55+Math.sin(x*9)*0.22,-0.35],b.elR=-0.75,b.pitch=0.1,b.head=[0.2,0.25,0.12];break;case"files":b.shL=[-0.85,0.2],b.shR=[-0.85+Math.sin(x*3.4)*0.16,-0.2],b.elL=-0.7,b.elR=-0.7,b.file=!0,b.head=[0.3,Math.sin(x*0.9)*0.2,0],b.pitch=0.12;break;case"read":b.shL=[-0.7,0.28],b.shR=[-0.7,-0.28],b.elL=-0.95,b.elR=-0.95,b.file=!0,b.head=[0.34,Math.sin(x*0.6+c.phase)*0.16,0],b.pitch=0.08;break;case"board":b.shR=[-1.5+Math.sin(x*1.8)*0.18,-0.25],b.elR=-0.35,b.shL=[-0.4,0.2],b.elL=-0.8,b.file=!0,b.head=[0,0.2,0];break;case"patrol":case"look":b.shL=[0.22,0.16],b.shR=[0.22,-0.16],b.elL=-0.5,b.elR=-0.5,b.head=[0,Math.sin(x*0.55+c.phase)*0.5,0];break;case"snack":b.shR=[-1,-0.15],b.elR=-0.6,b.head=[0.22,0,0],b.pitch=0.1;break;case"think":b.shR=[-0.55,-0.3],b.elR=-2.15,b.shL=[-0.2,0.35],b.elL=-1.5,b.head=[0.24,0.18,0.08];break;default:b.head=[0,Math.sin(x*0.5+c.phase)*0.3,0]}if(x<c.waveUntil)b.shR=[-0.25,2.55+Math.sin(x*9)*0.35],b.elR=-0.25;return b}let Z=F.status==="额度耗尽";if(x<c.waveUntil)b.shR=[-0.25,2.55+Math.sin(x*9)*0.35],b.elR=-0.25,b.shL=[-0.5,0.12],b.elL=-0.7,b.head=[-0.06,0.2,0.06];else if(F.completed){let at=Math.sin(x*8+c.phase)*0.18;b.shL=[-0.3,-2.6+at],b.shR=[-0.3,2.6-at],b.elL=-0.3,b.elR=-0.3,b.head=[-0.12,0,0]}else if(F.awaiting)b.shR=[-0.35,2.45+Math.sin(x*3.2)*0.12],b.elR=-0.2,b.shL=[-0.65,0.3],b.elL=-0.85,b.file=!0,b.head=[-0.05,Math.sin(x*0.9)*0.2,0];else if(F.busy)if(Y<9.5)b.shL=[-0.78+Math.sin(x*10.5+c.phase)*0.07,0.14],b.shR=[-0.78+Math.sin(x*10.5+c.phase+Math.PI)*0.07,-0.14],b.elL=-0.62+Math.sin(x*10.5+c.phase+0.7)*0.1,b.elR=-0.62+Math.sin(x*10.5+c.phase+Math.PI+0.7)*0.1,b.pitch=0.1,b.head=[0.14,Math.sin(x*0.55+c.phase)*0.3,0];else if(Y<12)b.shL=[-0.7+Math.sin(x*6)*0.04,0.16],b.elL=-0.6,b.shR=[-0.72,-0.34],b.elR=-0.55+Math.sin(x*2.6)*0.09,b.pitch=0.11,b.head=[0.15,0.22,0];else if(Y<14)b.shR=[-0.5,-0.3],b.elR=-2.1,b.shL=[-0.65,0.16],b.elL=-0.6,b.pitch=0.17,b.head=[0.2,-0.12,0.06];else b.shL=[-0.5,-2.45],b.shR=[-0.5,2.45],b.elL=-0.25,b.elR=-0.25,b.head=[-0.18,0,0],b.pitch=-0.04;else if(Z||c.actionKind==="rest")if(b.pitch=-0.06,Y>12.5)b.shR=[-0.7,-0.25],b.elR=-2.3,b.head=[-0.22,0,0.08],b.shL=[-0.2,0.3],b.elL=-0.5;else if(Y>8)b.shL=[-0.62,0.3],b.elL=-0.95,b.phone=!0,b.shR=[-0.35,-0.2],b.elR=-0.7,b.head=[0.36,0,0];else if(Y>5.5)b.shR=[-1.85,-0.32],b.elR=-0.75,b.cup=!0,b.shL=[-0.2,0.3],b.elL=-0.5,b.head=[-0.13,0,0];else b.shL=[-0.18,0.34],b.shR=[-0.18,-0.34],b.elL=-0.45,b.elR=-0.45,b.head=[0.14,Math.sin(x*0.4+c.phase)*0.3,0.14];else if(F.status==="待接入")b.shL=[-0.45,0.14],b.shR=[-0.45,-0.14],b.elL=-0.75,b.elR=-0.75,b.head=[0.2,0,0],b.pitch=0.06;else if(!me)b.shL=[-0.62,0.13],b.shR=[-0.62,-0.13],b.elL=-0.65,b.elR=-0.65,b.head=[0.1,0,0],b.pitch=0.07;else if(Y>13.8)b.shR=[-1.85,-0.32],b.elR=-0.75,b.cup=!0,b.shL=[-0.62,0.13],b.elL=-0.65,b.head=[-0.13,0,0];else if(Y>12.6)b.shL=[-0.5,-2.45],b.shR=[-0.5,2.45],b.elL=-0.25,b.elR=-0.25,b.head=[-0.16,0,0],b.pitch=-0.03;else if(Y>10.8&&F.id!=="chairman")b.shL=[-0.62,0.3],b.elL=-0.95,b.phone=!0,b.shR=[-0.62,-0.13],b.elR=-0.65,b.head=[0.34,0,0];else if(F.id==="chairman"&&Y>10.8)b.shL=[-0.7,0.28],b.shR=[-0.7,-0.28],b.elL=-0.95,b.elR=-0.95,b.file=!0,b.head=[0.32,Math.sin(x*0.6)*0.14,0],b.pitch=0.09;else b.shL=[-0.7+Math.sin(x*3.2+c.phase)*0.035,0.14],b.shR=[-0.7+Math.cos(x*2.9+c.phase)*0.035,-0.14],b.elL=-0.62,b.elR=-0.62,b.pitch=0.08,b.head=[0.12,Math.sin(x*0.45+c.phase)*0.34,0];if(F.failed)b.head=[0.34,0,0.1],b.pitch=0.14;return b},kd=(c,x,F)=>{let b=Hd(c,x),Y=c.mode==="walking"?16:9;c.shoulderL.rotation.x=Ne(c.shoulderL.rotation.x,b.shL[0],Y,F),c.shoulderL.rotation.z=Ne(c.shoulderL.rotation.z,b.shL[1],Y,F),c.shoulderR.rotation.x=Ne(c.shoulderR.rotation.x,b.shR[0],Y,F),c.shoulderR.rotation.z=Ne(c.shoulderR.rotation.z,b.shR[1],Y,F),c.elbowL.rotation.x=Ne(c.elbowL.rotation.x,b.elL,Y,F),c.elbowR.rotation.x=Ne(c.elbowR.rotation.x,b.elR,Y,F),c.head.rotation.x=Ne(c.head.rotation.x,b.head[0],7,F),c.head.rotation.y=Ne(c.head.rotation.y,b.head[1],7,F),c.head.rotation.z=Ne(c.head.rotation.z,b.head[2],7,F),c.body.rotation.x=Ne(c.body.rotation.x,b.pitch,7,F),c.cup.visible=b.cup,c.phone.visible=b.phone,c.file.visible=b.file;let Z=c.member.completed===!0&&c.mode==="seated",at=c.mode==="walking"&&c.moving?Math.abs(Math.sin(c.walkPhase))*0.045:Z?Math.abs(Math.sin(x*6+c.phase))*0.07:Math.sin(x*1.7+c.phase)*0.012,vt=0.48*(1-c.sit);c.body.position.y=vt+at;let se=0.64+vt+at;c.thighL.position.y=se,c.thighR.position.y=se;let Q=c.mode==="walking"&&c.moving?Math.sin(c.walkPhase):0,Ht=-1.5*c.sit,Ot=1.5*c.sit;c.thighL.rotation.x=Ht+Q*0.62*(1-c.sit),c.thighR.rotation.x=Ht-Q*0.62*(1-c.sit);let _e=0.12+0.85*Math.max(0,-Math.cos(c.walkPhase)),Ae=0.12+0.85*Math.max(0,Math.cos(c.walkPhase));c.shinL.rotation.x=Ot+(c.mode==="walking"&&c.moving?_e:0.04)*(1-c.sit),c.shinR.rotation.x=Ot+(c.mode==="walking"&&c.moving?Ae:0.04)*(1-c.sit),c.thighL.rotation.z=0.05*(1-c.sit),c.thighR.rotation.z=-0.05*(1-c.sit);let fe=(x+c.phase*1.7)%3.6<0.11?0.12:1;for(let Ke of c.eyes)Ke.scale.y=1.25*fe;if(c.icon)c.icon.position.y=2.98+vt+Math.sin(x*2.6+c.phase)*0.07;if(c.bubble)c.bubble.position.y=3.5+vt},Kc=-1,Gd=(c,x)=>{let F=ze.clamp(He.radius/15,0.5,1.12);for(let at of Et.values()){let vt=0.48*(1-at.sit),se=r.position.distanceTo(at.group.position),Q=se<12.5?!0:se>15?!1:at.badgeFull?.visible===!0;if(at.badgeShort)at.badgeShort.center.set(0.5+at.badgeShift,0.5),at.badgeShort.visible=Hr&&!Q,at.badgeShort.scale.set(2.5*F,0.8*F,1),at.badgeShort.position.y=Ne(at.badgeShort.position.y,2.62+vt+at.badgeLift,8,x);if(at.badgeFull)at.badgeFull.center.set(0.5+at.badgeShift,0.5),at.badgeFull.visible=Hr&&Q,at.badgeFull.scale.set(2.5*F,0.8*F,1),at.badgeFull.position.y=Ne(at.badgeFull.position.y,2.62+vt+at.badgeLift,8,x)}if(c-Kc<0.15||!Hr)return;Kc=c;let b=t.clientWidth||360,Y=t.clientHeight||320,Z=[...Et.values()].map((at)=>(_n.copy(at.group.position),_n.y+=2.62+0.48*(1-at.sit),_n.project(r),{ch:at,x:(_n.x+1)/2*b,y:(1-_n.y)/2*Y})).sort((at,vt)=>at.y-vt.y);for(let at of Z)at.ch.badgeLift=0,at.ch.badgeShift=at.x<78?Math.min(0.42,(78-at.x)/190):at.x>b-78?-Math.min(0.42,(at.x-(b-78))/190):0;for(let at=0;at<Z.length;at++)for(let vt=at+1;vt<Z.length;vt++){let se=Z[at],Q=Z[vt];if(Math.abs(se.x-Q.x)<86&&Math.abs(se.y-Q.y)<36)Q.ch.badgeLift=Math.min(0.85,Q.ch.badgeLift+0.4)}},Qc=()=>{if(Vc=requestAnimationFrame(Qc),document.hidden)return;let c=Math.min(yo.getDelta(),0.05),x=yo.elapsedTime;if(Xr+=1,c>0)Wr=Wr*0.95+1/Math.max(c,0.001)*0.05;if(x-Yc>30)Yc=x,je();if(Xr%180===0&&x>6&&Wr<22&&xe!=="eco"){if(i.getPixelRatio()>1.01)i.setPixelRatio(1),Vr();else if(o.castShadow)o.castShadow=!1}let F=1-Math.exp(-c*1.6);s.background.lerp(ne.bg,F),s.fog.color.copy(s.background),m.color.copy(s.background).multiplyScalar(0.9),a.intensity+=(ne.hemi-a.intensity)*F,o.intensity+=(ne.sun-o.intensity)*F,o.color.lerp(ne.sunColor,F),l.intensity+=(ne.fill-l.intensity)*F,i.toneMappingExposure+=(ne.exposure-i.toneMappingExposure)*F;for(let Q of h)Q.intensity+=(ne.lamp-Q.intensity)*F;for(let Q of d)Q.emissiveIntensity+=(ne.bulb-Q.emissiveIntensity)*F;let b=Te==="night"||Te==="late"||Te==="dusk",Y=[...Et.values()].filter((Q)=>Q.member.busy);if(f.forEach((Q,Ht)=>{let Ot=b&&Y[Ht]?7:0;Q.intensity+=(Ot-Q.intensity)*F;let _e=Y[Ht];if(_e)Q.position.set(_e.group.position.x,2.1,_e.group.position.z)}),fi&&x-oo>3){oo=x;let Q=Nc[ao%Nc.length];ao+=1;let Ht=fi;lo(Q),fi=Ht}if(fn){let Q=Et.get(fn);if(Q)Jt.target.x=Ne(Jt.target.x,Q.group.position.x,5,c),Jt.target.z=Ne(Jt.target.z,Q.group.position.z,5,c),Jt.target.y=Ne(Jt.target.y,1.15,5,c)}if(!Js&&(Math.abs(ye.panX)>4||Math.abs(ye.panY)>4||Math.abs(ye.theta)>0.02||Math.abs(ye.phi)>0.02)){kr(ye.panX*c,ye.panY*c),Jt.theta+=ye.theta*c,Jt.phi+=ye.phi*c,Un();let Q=Math.exp(-c*3.2);ye.panX*=Q,ye.panY*=Q,ye.theta*=Q,ye.phi*=Q}if(sn.size){let Q=520*c*(Jt.radius/16),Ht=0,Ot=0;if(sn.has("a")||sn.has("arrowleft"))Ht+=Q;if(sn.has("d")||sn.has("arrowright"))Ht-=Q;if(sn.has("w")||sn.has("arrowup"))Ot+=Q;if(sn.has("s")||sn.has("arrowdown"))Ot-=Q;if(Ht||Ot){if(fn)Qn(null);kr(Ht,Ot)}if(sn.has("+")||sn.has("="))Jt.radius*=1-c*0.9,Un();if(sn.has("-")||sn.has("_"))Jt.radius*=1+c*0.9,Un()}let Z=1-Math.exp(-c*(Js?15:3.4));if(He.theta+=(Jt.theta-He.theta)*Z,He.phi+=(Jt.phi-He.phi)*Z,He.radius+=(Jt.radius-He.radius)*Z,He.target.lerp(Jt.target,Z),r.position.set(He.target.x+He.radius*Math.sin(He.phi)*Math.sin(He.theta),Math.max(0.45,He.target.y+He.radius*Math.cos(He.phi)),He.target.z+He.radius*Math.sin(He.phi)*Math.cos(He.theta)),r.lookAt(He.target),Ud(x,c),me&&x>xo){let Q=[...Et.values()].filter((Ht)=>Ht.bubble);if(Q.length)Zc=Q[qc%Q.length],qc+=1,xo=x+4.6}for(let Q of Et.values())if(Q.bubble){let Ht=Q.bubble.material,Ot=me&&Q===Zc&&x<=xo?1:0;Ht.opacity+=(Ot-Ht.opacity)*Math.min(1,c*5)}for(let Q of Et.values()){zd(Q,x,c);let Ot=r.position.distanceTo(Q.group.position)>19||xe==="eco";if(!Ot||Xr%2===0||Q.mode==="walking")kd(Q,x,Ot&&Q.mode!=="walking"?c*2:c)}Gd(x,c);for(let Q of nt){let Ht=Q.group;if(Q.heart){let _e=Q.heart.material;_e.opacity=Math.max(0,_e.opacity-c*0.55),Q.heart.position.y+=c*0.35}let Ot=x<Q.hopUntil?Math.sin((Q.hopUntil-x)/0.55*Math.PI)*0.22:0;if(!me){Ht.position.y=Q.target.y+Ot;continue}if(Q.state==="walk"){_n.subVectors(Q.target,Ht.position),_n.y=0;let _e=_n.length();if(_e<0.09){Ht.position.y=Q.target.y;let Ae=Math.random();Q.state=Ae<0.38?"sleep":Ae<0.58?"lick":Ae<0.72?"stretch":"sit",Q.stateAt=x,Q.until=x+(Q.state==="sleep"?6+Math.random()*8:Q.state==="sit"?3.5+Math.random()*5:2.4)}else{_n.normalize();let Ae=Math.min(_e,Q.speed*c);Ht.position.addScaledVector(_n,Ae),Ks({group:Ht},Math.atan2(_n.x,_n.z),c,6);let Ve=Math.abs(Q.target.y-Q.jumpFromY)>0.05?Math.sin(Math.min(1,Math.max(0,1-_e/Math.max(0.4,Q.jumpDist)))*Math.PI)*0.34:0,fe=Q.jumpFromY+(Q.target.y-Q.jumpFromY)*Math.min(1,Math.max(0,1-_e/Math.max(0.4,Q.jumpDist)));Ht.position.y=fe+Ve+Ot,Q.phase+=Ae*Math.PI/0.34;let Ke=[0,Math.PI,Math.PI,0];Q.legs.forEach((Tn,ls)=>{Tn.rotation.x=Math.sin(Q.phase+Ke[ls])*0.6}),Ht.rotation.x=Ne(Ht.rotation.x,0,6,c)}}else{let _e=Q.state==="sleep",Ae=Q.state==="stretch",Ve=Q.state==="lick";Q.legs.forEach((fe,Ke)=>{let Tn=Ae&&Ke<2?-1.05:Ve&&Ke===0?-1.85+Math.sin(x*5)*0.14:0;fe.rotation.x=Ne(fe.rotation.x,Tn,6,c)}),Ht.rotation.x=Ne(Ht.rotation.x,Ae?0.3:0,5,c),Ht.scale.y+=((_e?0.82:1)*Ht.scale.x-Ht.scale.y)*Math.min(1,c*3),Q.head.rotation.x=_e?0.42:Ve?0.55+Math.sin(x*5)*0.09:Ae?-0.25:Math.sin(x*0.7+Q.phase)*0.12,Q.head.rotation.y=_e||Ve?0:Math.sin(x*0.5+Q.phase)*0.4;for(let fe of Q.eyes)fe.scale.y=_e?0.15:1.3;if(Ht.position.y=Q.target.y+Ot+(_e?Math.sin(x*1.4+Q.phase)*0.012:0),x>Q.until){let fe;if(Math.random()<0.28){let Ke=ut.group.position;fe=[ze.clamp(Ke.x+(Math.random()-0.5)*1.8,-9.4,-5.75),0,ze.clamp(Ke.z+0.9+Math.random()*0.7,-6.4,-2.85)]}else fe=Jc[Math.floor(Math.random()*Jc.length)];Q.jumpFromY=Ht.position.y,Q.target.set(fe[0],fe[1],fe[2]),Q.jumpDist=Math.max(0.4,Math.hypot(fe[0]-Ht.position.x,fe[2]-Ht.position.z)),Q.state="walk",Q.speed=0.5+Math.random()*0.4}}Q.tail.rotation.z=Math.sin(x*(Q.state==="sleep"?0.8:2.2)+Q.phase)*0.3,Q.tail.rotation.x=Math.sin(x*1.4+Q.phase)*0.12}let at=x<nn;tt.rotation.z=0.06+(at?Math.sin(x*26)*0.02:0),re.forEach((Q,Ht)=>{Q.position.x=-0.05+Ht*0.02+(at?Math.sin(x*40+Ht*1.7)*0.006:0)});let vt=ss.material;vt.opacity+=((at?1:0)-vt.opacity)*Math.min(1,c*6),ss.position.y=2.9+(at?Math.sin(x*3)*0.12:0);let se=x<Ye;if(Br.emissiveIntensity=se?1.6+Math.sin(x*10)*0.8:0.4,ui.scale.y+=((se?2.6:0.2)-ui.scale.y)*Math.min(1,c*1.5),ui.position.y=0.15+ui.scale.y*0.008,Dn.forEach((Q,Ht)=>{let Ot=(x*0.55+Ht/Dn.length)%1;Q.position.set(9.07+Math.sin(x*2+Ht*2.1)*0.05,1.95+Ot*0.75,-1.05+Math.cos(x*1.7+Ht)*0.04);let _e=Q.material;_e.opacity=se||me?(1-Ot)*(se?0.75:0.18):0;let Ae=0.16+Ot*0.3;Q.scale.set(Ae,Ae,1)}),me&&x-Xc>(x<tn?0.08:0.4))Xc=x,pt(x);if(x-Wc>0.45){Wc=x;let Q=Math.ceil(Gs.length/3),Ht=Math.floor(x/0.45)*Q%Math.max(1,Gs.length);for(let Ot=0;Ot<Q;Ot++){let _e=Gs[(Ht+Ot)%Gs.length];if(!_e)continue;let Ae=Et.get(_e.memberId),Ve=_e.memberId==="meeting"?[...Et.values()].some((fe)=>fe.member.inMeeting):Ae?.member.busy===!0||Ae?.member.awaiting===!0;k_(_e,Ve,x,b)}}if(Xr%2===0)i.shadowMap.needsUpdate=!0;i.render(s,r)};return Qc(),{update:Fd,focusMember:lo,focusWorking:Id,resetView:as,setPatrol:(c)=>{if(fi=c,oo=-10,ao=0,!c)as()},setLabelsVisible:(c)=>{Hr=c},exitFollow:()=>Qn(null),debugState:()=>({theta:Jt.theta,phi:Jt.phi,radius:Jt.radius,target:[Jt.target.x,Jt.target.y,Jt.target.z],followId:fn,characters:Object.fromEntries([...Et.values()].map((c)=>[c.member.id,{x:c.group.position.x,z:c.group.position.z,mode:c.mode,sit:c.sit}]))}),setEnvironment:(c,x,F,b)=>{if(Le=c,me=F,Xt=b,x!==xe)xe=x,Ii();je()},fps:()=>Math.round(Math.min(Wr,120)),dispose:()=>{if(cancelAnimationFrame(Vc),Gc.disconnect(),s.traverse((c)=>{if(c instanceof $t||c instanceof Zn){c.geometry?.dispose?.();let x=c.material;(Array.isArray(x)?x:[x]).forEach((F)=>{F.map?.dispose(),F.dispose()})}}),i.dispose(),Fe.parentElement===t)t.removeChild(Fe)}}}var W_=[{id:"muse",name:"Muse",title:"总经理",status:"可用",busy:!0,awaiting:!1,bubble:"正在协调演示任务。"},{id:"codex",name:"Codex",title:"技术总监",status:"可用",busy:!0,awaiting:!1,bubble:"正在检查代码。"},{id:"antigravity",name:"Antigravity",title:"高级开发工程师",status:"额度耗尽",busy:!1,awaiting:!1,bubble:"额度恢复后我再上班。"},{id:"workbuddy",name:"WorkBuddy",title:"综合执行工程师",status:"执行中",busy:!0,awaiting:!0,bubble:"报告已经整理好了！"},{id:"doubao",name:"豆包",title:"中文资料助理",status:"待接入",busy:!1,awaiting:!1,bubble:"我还没正式入职呢。"},{id:"deepseek",name:"DeepSeek",title:"逻辑分析师",status:"通道",busy:!1,awaiting:!1,bubble:"逻辑分析待命（WB通道）。"}],X_=document.getElementById("office"),Y_=document.getElementById("notice"),Ys=Cd(X_,(t)=>{Y_.textContent=`点击了：${t}（演示版仅提示，真实平台在此打开详情/派活）`});Ys.update(W_,{todayDone:2,totalDone:4,running:2,awaiting:1,queued:0,availableMembers:4,runningProject:"演示项目（非真实数据）",updatedLabel:"演示数据",availableNames:"Muse · Codex · WorkBuddy"});Ys.setEnvironment("auto","standard",!0,!1);document.getElementById("patrol").addEventListener("click",()=>Ys.setPatrol(!0));document.getElementById("home").addEventListener("click",()=>Ys.resetView());document.getElementById("working").addEventListener("click",()=>Ys.focusWorking());var Uc=!1;document.getElementById("night").addEventListener("click",()=>{Uc=!Uc,Ys.setEnvironment(Uc?"night":"day","standard",!0,!1)});
