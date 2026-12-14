(()=>{var Tc=0,sl=1,wc=2;var rl=1,oa=2,Ci=3,zi=0,Ue=1,ci=2,Vi=0,_n=1,Ze=2,al=3,ol=4,Ac=5,nn=100,Rc=101,Cc=102,Ic=103,Pc=104,Dc=200,Lc=201,Nc=202,Oc=203,Nr=204,Or=205,Uc=206,Fc=207,Bc=208,zc=209,kc=210,Hc=211,Vc=212,Gc=213,Wc=214,la=0,ca=1,ha=2,yn=3,ua=4,da=5,fa=6,pa=7,ma=0,Xc=1,qc=2,Gi=0,$c=1,Yc=2,Kc=3,ga=4,Zc=5,Jc=6,Qc=7;var ll=300,Tn=301,wn=302,xa=303,_a=304,Ks=306,Ur=1e3,tn=1001,Fr=1002,Ke=1003,jc=1004;var Zs=1005;var xi=1006,ya=1007;var an=1008;var yi=1009,cl=1010,hl=1011,ls=1012,va=1013,on=1014,vi=1015,cs=1016,Ma=1017,Sa=1018,hs=1020,ul=35902,dl=35899,fl=1021,pl=1022,hi=1023,jn=1026,us=1027,Ea=1028,ba=1029,ml=1030,Ta=1031;var wa=1033,Js=33776,Qs=33777,js=33778,tr=33779,Aa=35840,Ra=35841,Ca=35842,Ia=35843,Pa=36196,Da=37492,La=37496,Na=37808,Oa=37809,Ua=37810,Fa=37811,Ba=37812,za=37813,ka=37814,Ha=37815,Va=37816,Ga=37817,Wa=37818,Xa=37819,qa=37820,$a=37821,Ya=36492,Ka=36494,Za=36495,Ja=36283,Qa=36284,ja=36285,to=36286;var As=2300,Br=2301,Lr=2302,Zo=2400,Jo=2401,Qo=2402;var th=3200,eh=3201;var gl=0,ih=1,Wi="",Oe="srgb",vn="srgb-linear",Rs="linear",ae="srgb";var xn=7680;var jo=519,nh=512,sh=513,rh=514,xl=515,ah=516,oh=517,lh=518,ch=519,zr=35044,eo=35048;var _l="300 es",gi=2e3,Cs=2001;var ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bo=Math.PI/180,kr=180/Math.PI;function en(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function hu(s,t){return(s%t+t)%t}function To(s,t,e){return(1-e)*s+e*t}function bi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],x=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==x){let m=1-o,p=l*d+c*f+h*x+u*_,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let R=Math.sqrt(T),A=Math.atan2(R,p*b);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let S=o*b;if(l=l*m+d*S,c=c*m+f*S,h=h*m+x*S,u=u*m+_*S,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new I,jl=new _i,Gt=class s{constructor(t,e,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],_=n[0],m=n[3],p=n[6],b=n[1],T=n[4],S=n[7],R=n[2],A=n[5],D=n[8];return r[0]=a*_+o*b+l*R,r[3]=a*m+o*T+l*A,r[6]=a*p+o*S+l*D,r[1]=c*_+h*b+u*R,r[4]=c*m+h*T+u*A,r[7]=c*p+h*S+u*D,r[2]=d*_+f*b+x*R,r[5]=d*m+f*T+x*A,r[8]=d*p+f*S+x*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+i*d+n*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new Gt;function yl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Is(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hh(){let s=Is("canvas");return s.style.display="block",s}var tc={};function ts(s){s in tc||(tc[s]=!0,console.warn(s))}function uh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ec=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){let s={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(n.r=Bi(n.r),n.g=Bi(n.g),n.b=Bi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wi?Rs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vn]:{primaries:t,whitePoint:i,transfer:Rs,toXYZ:ec,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:ec,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),s}var jt=uu();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var On,Hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{On===void 0&&(On=Is("canvas")),On.width=t.width,On.height=t.height;let n=On.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=On}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},du=0,es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=en(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ro(n[a].image)):r.push(Ro(n[a]))}else r=Ro(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ro(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fu=0,Co=new I,Xe=class s extends ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=tn,n=tn,r=xi,a=an,o=hi,l=yi,c=s.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=en(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case tn:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case tn:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=ll;Xe.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(f+1)/2,R=(p+1)/2,A=(h+d)/4,D=(u+_)/4,U=(x+m)/4;return T>S&&T>R?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=A/i,r=D/i):S>R?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=A/n,r=U/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=D/r,n=U/r),this.set(i,n,r,e),this}let b=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new Xe(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new es(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Vr{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ps=class extends Xe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Xe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),hr.subVectors(this.max,xs),Un.subVectors(t.a,xs),Fn.subVectors(t.b,xs),Bn.subVectors(t.c,xs),Yi.subVectors(Fn,Un),Ki.subVectors(Bn,Fn),fn.subVectors(Un,Bn);let e=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-fn.z,fn.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,fn.z,0,-fn.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-fn.y,fn.x,0];return!Io(e,Un,Fn,Bn,hr)||(e=[1,0,0,0,1,0,0,0,1],!Io(e,Un,Fn,Bn,hr))?!1:(ur.crossVectors(Yi,Ki),e=[ur.x,ur.y,ur.z],Io(e,Un,Fn,Bn,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new I,new I,new I,new I,new I,new I,new I,new I],fi=new I,cr=new wi,Un=new I,Fn=new I,Bn=new I,Yi=new I,Ki=new I,fn=new I,xs=new I,hr=new I,ur=new I,pn=new I;function Io(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){pn.fromArray(s,r);let o=n.x*Math.abs(pn.x)+n.y*Math.abs(pn.y)+n.z*Math.abs(pn.z),l=t.dot(pn),c=e.dot(pn),h=i.dot(pn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pu=new wi,_s=new I,Po=new I,Hi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(_s,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Po)),this.expandByPoint(_s.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Li=new I,Do=new I,dr=new I,Zi=new I,Lo=new I,fr=new I,No=new I,Ds=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Do.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Do);let r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=Zi.dot(this.direction),l=-Zi.dot(dr),c=Zi.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Do).addScaledVector(dr,d),f}intersectSphere(t,e){Li.subVectors(t.center,this.origin);let i=Li.dot(this.direction),n=Li.dot(Li)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,i,n,r){Lo.subVectors(e,t),fr.subVectors(i,t),No.crossVectors(Lo,fr);let a=this.direction.dot(No),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);let l=o*this.direction.dot(fr.crossVectors(Zi,fr));if(l<0)return null;let c=o*this.direction.dot(Lo.cross(Zi));if(c<0||l+c>a)return null;let h=-o*Zi.dot(No);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class s{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,x,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,x,_,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/zn.setFromMatrixColumn(t,0).length(),r=1/zn.setFromMatrixColumn(t,1).length(),a=1/zn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d+_*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,_=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mu,t,gu)}lookAt(t,e,i){let n=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ji.crossVectors(i,ti),Ji.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ji.crossVectors(i,ti)),Ji.normalize(),pr.crossVectors(ti,Ji),n[0]=Ji.x,n[4]=pr.x,n[8]=ti.x,n[1]=Ji.y,n[5]=pr.y,n[9]=ti.y,n[2]=Ji.z,n[6]=pr.z,n[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],_=i[6],m=i[10],p=i[14],b=i[3],T=i[7],S=i[11],R=i[15],A=n[0],D=n[4],U=n[8],g=n[12],y=n[1],w=n[5],N=n[9],L=n[13],B=n[2],G=n[6],V=n[10],Z=n[14],k=n[3],it=n[7],ot=n[11],xt=n[15];return r[0]=a*A+o*y+l*B+c*k,r[4]=a*D+o*w+l*G+c*it,r[8]=a*U+o*N+l*V+c*ot,r[12]=a*g+o*L+l*Z+c*xt,r[1]=h*A+u*y+d*B+f*k,r[5]=h*D+u*w+d*G+f*it,r[9]=h*U+u*N+d*V+f*ot,r[13]=h*g+u*L+d*Z+f*xt,r[2]=x*A+_*y+m*B+p*k,r[6]=x*D+_*w+m*G+p*it,r[10]=x*U+_*N+m*V+p*ot,r[14]=x*g+_*L+m*Z+p*xt,r[3]=b*A+T*y+S*B+R*k,r[7]=b*D+T*w+S*G+R*it,r[11]=b*U+T*N+S*V+R*ot,r[15]=b*g+T*L+S*Z+R*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*l*u-n*c*u-r*o*d+i*c*d+n*o*f-i*l*f)+_*(+e*l*f-e*c*d+r*a*d-n*a*f+n*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-n*o*h-e*l*u+e*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,T=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,S=h*_*c-x*u*c+x*o*f-a*_*f-h*o*p+a*u*p,R=x*u*l-h*_*l-x*o*d+a*_*d+h*o*m-a*u*m,A=e*b+i*T+n*S+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/A;return t[0]=b*D,t[1]=(_*d*r-u*m*r-_*n*f+i*m*f+u*n*p-i*d*p)*D,t[2]=(o*m*r-_*l*r+_*n*c-i*m*c-o*n*p+i*l*p)*D,t[3]=(u*l*r-o*d*r-u*n*c+i*d*c+o*n*f-i*l*f)*D,t[4]=T*D,t[5]=(h*m*r-x*d*r+x*n*f-e*m*f-h*n*p+e*d*p)*D,t[6]=(x*l*r-a*m*r-x*n*c+e*m*c+a*n*p-e*l*p)*D,t[7]=(a*d*r-h*l*r+h*n*c-e*d*c-a*n*f+e*l*f)*D,t[8]=S*D,t[9]=(x*u*r-h*_*r-x*i*f+e*_*f+h*i*p-e*u*p)*D,t[10]=(a*_*r-x*o*r+x*i*c-e*_*c-a*i*p+e*o*p)*D,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*D,t[12]=R*D,t[13]=(h*_*n-x*u*n+x*i*d-e*_*d-h*i*m+e*u*m)*D,t[14]=(x*o*n-a*_*n-x*i*l+e*_*l+a*i*m-e*o*m)*D,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*d+e*o*d)*D,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,_=a*h,m=a*u,p=o*u,b=l*c,T=l*h,S=l*u,R=i.x,A=i.y,D=i.z;return n[0]=(1-(_+p))*R,n[1]=(f+S)*R,n[2]=(x-T)*R,n[3]=0,n[4]=(f-S)*A,n[5]=(1-(d+p))*A,n[6]=(m+b)*A,n[7]=0,n[8]=(x+T)*D,n[9]=(m-b)*D,n[10]=(1-(d+_))*D,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=zn.set(n[0],n[1],n[2]).length(),a=zn.set(n[4],n[5],n[6]).length(),o=zn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],pi.copy(this);let c=1/r,h=1/a,u=1/o;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===gi)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Cs)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===gi)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Cs)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zn=new I,pi=new te,mu=new I(0,0,0),gu=new I(1,1,1),Ji=new I,pr=new I,ti=new I,nc=new te,sc=new _i,Le=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sc.setFromEuler(this),this.setFromQuaternion(sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Le.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xu=0,rc=new I,kn=new _i,Ni=new te,mr=new I,ys=new I,_u=new I,yu=new _i,ac=new I(1,0,0),oc=new I(0,1,0),lc=new I(0,0,1),cc={type:"added"},vu={type:"removed"},Hn={type:"childadded",child:null},Oo={type:"childremoved",child:null},we=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=en(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Le,i=new _i,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new te},normalMatrix:{value:new Gt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.multiply(kn),this}rotateOnWorldAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.premultiply(kn),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(oc,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return rc.copy(t).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(oc,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mr.copy(t):mr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ys,mr,this.up):Ni.lookAt(mr,ys,this.up),this.quaternion.setFromRotationMatrix(Ni),n&&(Ni.extractRotation(n.matrixWorld),kn.setFromRotationMatrix(Ni),this.quaternion.premultiply(kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cc),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vu),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cc),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,_u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new I,Oi=new I,Uo=new I,Ui=new I,Vn=new I,Gn=new I,hc=new I,Fo=new I,Bo=new I,zo=new I,ko=new re,Ho=new re,Vo=new re,Fi=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),mi.subVectors(t,e),n.cross(mi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){mi.subVectors(n,e),Oi.subVectors(i,e),Uo.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(Oi),l=mi.dot(Uo),c=Oi.dot(Oi),h=Oi.dot(Uo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ko.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),ko.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,i),Vo.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(t,e,i,n){return mi.subVectors(i,e),Oi.subVectors(t,e),mi.cross(Oi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),mi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Vn.subVectors(n,i),Gn.subVectors(r,i),Fo.subVectors(t,i);let l=Vn.dot(Fo),c=Gn.dot(Fo);if(l<=0&&c<=0)return e.copy(i);Bo.subVectors(t,n);let h=Vn.dot(Bo),u=Gn.dot(Bo);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Vn,a);zo.subVectors(t,r);let f=Vn.dot(zo),x=Gn.dot(zo);if(x>=0&&f<=x)return e.copy(r);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Gn,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return hc.subVectors(r,n),o=(u-h)/(u-h+(f-x)),e.copy(n).addScaledVector(hc,o);let p=1/(m+_+d);return a=_*p,o=d*p,e.copy(i).addScaledVector(Vn,a).addScaledVector(Gn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Go(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=jt.workingColorSpace){if(t=hu(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Go(a,r,t+1/3),this.g=Go(a,r,t),this.b=Go(a,r,t-1/3)}return jt.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=dh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return jt.workingToColorSpace(ze.copy(this),t),Math.round(Jt(ze.r*255,0,255))*65536+Math.round(Jt(ze.g*255,0,255))*256+Math.round(Jt(ze.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(ze.copy(this),e);let i=ze.r,n=ze.g,r=ze.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Oe){jt.workingToColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,n=ze.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(gr);let i=To(Qi.h,gr.h,e),n=To(Qi.s,gr.s,e),r=To(Qi.l,gr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Ft;Ft.NAMES=dh;var Mu=0,Ai=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=en(),this.name="",this.type="Material",this.blending=_n,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Or,this.blendEquation=nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=yn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xn,this.stencilZFail=xn,this.stencilZPass=xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_n&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nr&&(i.blendSrc=this.blendSrc),this.blendDst!==Or&&(i.blendDst=this.blendDst),this.blendEquation!==nn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Re=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.combine=ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new I,xr=new Xt,Su=0,Ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zr,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zr&&(t.usage=this.usage),t}};var Ns=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Os=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},Eu=0,oi=new te,Wo=new we,Wn=new I,ei=new wi,vs=new wi,De=new I,He=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=en(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yl(t)?Os:Ns)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(ei.min,vs.min),ei.expandByPoint(De),De.addVectors(ei.max,vs.max),ei.expandByPoint(De)):(ei.expandByPoint(vs.min),ei.expandByPoint(vs.max))}ei.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(Wn.fromBufferAttribute(t,c),De.add(Wn)),n=Math.max(n,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new I,l[U]=new I;let c=new I,h=new I,u=new I,d=new Xt,f=new Xt,x=new Xt,_=new I,m=new I;function p(U,g,y){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,g),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,g),x.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(w),o[U].add(_),o[g].add(_),o[y].add(_),l[U].add(m),l[g].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let U=0,g=b.length;U<g;++U){let y=b[U],w=y.start,N=y.count;for(let L=w,B=w+N;L<B;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let T=new I,S=new I,R=new I,A=new I;function D(U){R.fromBufferAttribute(n,U),A.copy(R);let g=o[U];T.copy(g),T.sub(R.multiplyScalar(R.dot(g))).normalize(),S.crossVectors(A,g);let w=S.dot(l[U])<0?-1:1;a.setXYZW(U,T.x,T.y,T.z,w)}for(let U=0,g=b.length;U<g;++U){let y=b[U],w=y.start,N=y.count;for(let L=w,B=w+N;L<B;L+=3)D(t.getX(L+0)),D(t.getX(L+1)),D(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uc=new te,mn=new Ds,_r=new Hi,dc=new I,yr=new I,vr=new I,Mr=new I,Xo=new I,Sr=new I,fc=new I,Er=new I,$t=class extends we{constructor(t=new He,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xo.fromBufferAttribute(u,t),a?Sr.addScaledVector(Xo,h):Sr.addScaledVector(Xo.sub(e),h))}e.add(Sr)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(r),mn.copy(t.ray).recast(t.near),!(_r.containsPoint(mn.origin)===!1&&(mn.intersectSphere(_r,dc)===null||mn.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(uc.copy(r).invert(),mn.copy(t.ray).applyMatrix4(uc),!(i.boundingBox!==null&&mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,R=T;S<R;S+=3){let A=o.getX(S),D=o.getX(S+1),U=o.getX(S+2);n=br(this,p,t,i,c,h,u,A,D,U),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let b=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);n=br(this,a,t,i,c,h,u,b,T,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,R=T;S<R;S+=3){let A=S,D=S+1,U=S+2;n=br(this,p,t,i,c,h,u,A,D,U),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let b=m,T=m+1,S=m+2;n=br(this,a,t,i,c,h,u,b,T,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function bu(s,t,e,i,n,r,a,o){let l;if(t.side===Ue?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===zi,o),l===null)return null;Er.copy(o),Er.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:s}}function br(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,yr),s.getVertexPosition(l,vr),s.getVertexPosition(c,Mr);let h=bu(s,t,e,i,yr,vr,Mr,fc);if(h){let u=new I;Fi.getBarycoord(fc,yr,vr,Mr,u),n&&(h.uv=Fi.getInterpolatedAttribute(n,o,l,c,u,new Xt)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,o,l,c,u,new Xt)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Fi.getNormal(yr,vr,Mr,d.normal),h.face=d,h.barycoord=u}return h}var fe=class s extends He{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,n,a,2),x("x","z","y",1,-1,t,i,-e,n,a,3),x("x","y","z",1,-1,t,e,i,n,r,4),x("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function x(_,m,p,b,T,S,R,A,D,U,g){let y=S/D,w=R/U,N=S/2,L=R/2,B=A/2,G=D+1,V=U+1,Z=0,k=0,it=new I;for(let ot=0;ot<V;ot++){let xt=ot*w-L;for(let lt=0;lt<G;lt++){let mt=lt*y-N;it[_]=mt*b,it[m]=xt*T,it[p]=B,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[p]=A>0?1:-1,h.push(it.x,it.y,it.z),u.push(lt/D),u.push(1-ot/U),Z+=1}}for(let ot=0;ot<U;ot++)for(let xt=0;xt<D;xt++){let lt=d+xt+G*ot,mt=d+xt+G*(ot+1),Dt=d+(xt+1)+G*(ot+1),Nt=d+(xt+1)+G*ot;l.push(lt,mt,Nt),l.push(mt,Dt,Nt),k+=6}o.addGroup(f,k,g),f+=k,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function An(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ve(s){let t={};for(let e=0;e<s.length;e++){let i=An(s[e]);for(let n in i)t[n]=i[n]}return t}function Tu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var fh={clone:An,merge:Ve},wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=An(t.uniforms),this.uniformsGroups=Tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Us=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new I,pc=new Xt,mc=new Xt,Ae=class extends Us{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,pc,mc),e.subVectors(mc,pc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xn=-90,qn=1,Wr=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ae(Xn,qn,t,e);n.layers=this.layers,this.add(n);let r=new Ae(Xn,qn,t,e);r.layers=this.layers,this.add(r);let a=new Ae(Xn,qn,t,e);a.layers=this.layers,this.add(a);let o=new Ae(Xn,qn,t,e);o.layers=this.layers,this.add(o);let l=new Ae(Xn,qn,t,e);l.layers=this.layers,this.add(l);let c=new Ae(Xn,qn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Fs=class extends Xe{constructor(t=[],e=Tn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xr=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Fs(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new fe(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:An(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:Vi});r.uniforms.tEquirect.value=e;let a=new $t(n,r),o=e.minFilter;return e.minFilter===an&&(e.minFilter=xi),new Wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Kt=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ru={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ru)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Bs=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Le,this.environmentIntensity=1,this.environmentRotation=new Le,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zr,this.updateRanges=[],this.version=0,this.uuid=en()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},We=new I,zs=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ni=class extends Ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$n,Ms=new I,Yn=new I,Kn=new I,Zn=new Xt,Ss=new Xt,ph=new te,Tr=new I,Es=new I,wr=new I,gc=new Xt,qo=new Xt,xc=new Xt,li=class extends we{constructor(t=new ni){if(super(),this.isSprite=!0,this.type="Sprite",$n===void 0){$n=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qr(e,5);$n.setIndex([0,1,2,0,2,3]),$n.setAttribute("position",new zs(i,3,0,!1)),$n.setAttribute("uv",new zs(i,2,3,!1))}this.geometry=$n,this.material=t,this.center=new Xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yn.setFromMatrixScale(this.matrixWorld),ph.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yn.multiplyScalar(-Kn.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Ar(Tr.set(-.5,-.5,0),Kn,a,Yn,n,r),Ar(Es.set(.5,-.5,0),Kn,a,Yn,n,r),Ar(wr.set(.5,.5,0),Kn,a,Yn,n,r),gc.set(0,0),qo.set(1,0),xc.set(1,1);let o=t.ray.intersectTriangle(Tr,Es,wr,!1,Ms);if(o===null&&(Ar(Es.set(-.5,.5,0),Kn,a,Yn,n,r),qo.set(0,1),o=t.ray.intersectTriangle(Tr,wr,Es,!1,Ms),o===null))return;let l=t.ray.origin.distanceTo(Ms);l<t.near||l>t.far||e.push({distance:l,point:Ms.clone(),uv:Fi.getInterpolation(Ms,Tr,Es,wr,gc,qo,xc,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ar(s,t,e,i,n,r){Zn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Ss.x=r*Zn.x-n*Zn.y,Ss.y=n*Zn.x+r*Zn.y):Ss.copy(Zn),s.copy(t),s.x+=Ss.x,s.y+=Ss.y,s.applyMatrix4(ph)}var $r=class extends Xe{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ke,h=Ke,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends Ee{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jn=new te,_c=new te,Rr=[],yc=new wi,Cu=new te,bs=new $t,Ts=new Hi,ss=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Cu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jn),yc.copy(t.boundingBox).applyMatrix4(Jn),this.boundingBox.union(yc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jn),Ts.copy(t.boundingSphere).applyMatrix4(Jn),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(i),t.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Jn),_c.multiplyMatrices(i,Jn),bs.matrixWorld=_c,bs.raycast(t,Rr);for(let a=0,o=Rr.length;a<o;a++){let l=Rr[a];l.instanceId=r,l.object=this,e.push(l)}Rr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(n*this.count),n,this.count,Ea,vi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$o=new I,Iu=new I,Pu=new Gt,Ei=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=$o.subVectors(i,e).cross(Iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($o),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Pu.getNormalMatrix(t),n=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gn=new Hi,Du=new Xt(.5,.5),Cr=new I,rs=class{constructor(t=new Ei,e=new Ei,i=new Ei,n=new Ei,r=new Ei,a=new Ei){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],_=r[9],m=r[10],p=r[11],b=r[12],T=r[13],S=r[14],R=r[15];if(n[0].setComponents(c-a,f-h,p-x,R-b).normalize(),n[1].setComponents(c+a,f+h,p+x,R+b).normalize(),n[2].setComponents(c+o,f+u,p+_,R+T).normalize(),n[3].setComponents(c-o,f-u,p-_,R-T).normalize(),i)n[4].setComponents(l,d,m,S).normalize(),n[5].setComponents(c-l,f-d,p-m,R-S).normalize();else if(n[4].setComponents(c-l,f-d,p-m,R-S).normalize(),e===gi)n[5].setComponents(c+l,f+d,p+m,R+S).normalize();else if(e===Cs)n[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gn)}intersectsSprite(t){gn.center.set(0,0,0);let e=Du.distanceTo(t.center);return gn.radius=.7071067811865476+e,gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(gn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Cr.x=n.normal.x>0?t.max.x:t.min.x,Cr.y=n.normal.y>0?t.max.y:t.min.y,Cr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var as=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vc=new te,tl=new Ds,Ir=new Hi,Pr=new I,Hs=class extends we{constructor(t=new He,e=new as){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(n),Ir.radius+=r,t.ray.intersectsSphere(Ir)===!1)return;vc.copy(n).invert(),tl.copy(t.ray).applyMatrix4(vc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,_=f;x<_;x++){let m=c.getX(x);Pr.fromBufferAttribute(u,m),Mc(Pr,m,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,_=f;x<_;x++)Pr.fromBufferAttribute(u,x),Mc(Pr,x,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mc(s,t,e,i,n,r,a){let o=tl.distanceSqToPoint(s);if(o<e){let l=new I;tl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vs=class extends Xe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends Xe{constructor(t,e,i=on,n,r,a,o=Ke,l=Ke,c,h=jn,u=1){if(h!==jn&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ws=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Mn=class s extends He{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let T=0;T<c;T++){let S=T*u-r;x.push(S,-b,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let T=b+c*p,S=b+c*(p+1),R=b+1+c*(p+1),A=b+1+c*p;f.push(T,S,A),f.push(S,R,A)}this.setIndex(f),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Xs=class s extends He{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new I,x=new Xt;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let _=0;_<n;_++){let m=_*(i+1);for(let p=0;p<i;p++){let b=p+m,T=b,S=b+i+1,R=b+i+2,A=b+1;o.push(T,S,A),o.push(S,R,A)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qs=class s extends He{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],x=[],_=[],m=[];for(let p=0;p<=i;p++){let b=[],T=p/i,S=0;p===0&&a===0?S=.5/e:p===i&&l===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let A=R/e;u.x=-t*Math.cos(n+A*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(n+A*r)*Math.sin(a+T*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+S,1-T),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let T=h[p][b+1],S=h[p][b],R=h[p+1][b],A=h[p+1][b+1];(p!==0||a>0)&&f.push(T,S,A),(p!==i-1||l<Math.PI)&&f.push(S,R,A)}this.setIndex(f),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oe=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.combine=ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yr=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kr=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Dr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Lu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Sn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zr=class extends Sn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jo:r=t,o=2*e-i;break;case Qo:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jo:a=t,l=2*i-e;break;case Qo:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-e)/(n-e),_=x*x,m=_*x,p=-d*m+2*d*_-d*x,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,T=(-1-f)*m+(1.5+f)*_+.5*x,S=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+b*a[c+R]+T*a[l+R]+S*a[u+R];return r}},Jr=class extends Sn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Qr=class extends Sn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case As:e=this.InterpolantFactoryMethodDiscrete;break;case Br:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Lr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Lu(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Lr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let _=e[u+x];if(_!==e[d+x]||_!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Br;var sn=class extends si{constructor(t,e,i){super(t,e,i)}};sn.prototype.ValueTypeName="bool";sn.prototype.ValueBufferType=Array;sn.prototype.DefaultInterpolation=As;sn.prototype.InterpolantFactoryMethodLinear=void 0;sn.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends si{constructor(t,e,i,n){super(t,e,i,n)}};jr.prototype.ValueTypeName="color";var ta=class extends si{constructor(t,e,i,n){super(t,e,i,n)}};ta.prototype.ValueTypeName="number";var ea=class extends Sn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)_i.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends si{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var rn=class extends si{constructor(t,e,i){super(t,e,i)}};rn.prototype.ValueTypeName="string";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=As;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends si{constructor(t,e,i,n){super(t,e,i,n)}};ia.prototype.ValueTypeName="vector";var na=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mh=new na,sa=class{constructor(t){this.manager=t!==void 0?t:mh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},En=class extends os{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yo=new te,Sc=new I,Ec=new I,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sc),Ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ec),e.updateMatrixWorld(),Yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bc=new te,ws=new I,Ko=new I,el=class extends ra{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ws.setFromMatrixPosition(t.matrixWorld),i.position.copy(ws),Ko.copy(i.position),Ko.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ko),i.updateMatrixWorld(),n.makeTranslation(-ws.x,-ws.y,-ws.z),bc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,i.coordinateSystem,i.reversedDepth)}},bn=class extends os{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new el}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ys=class extends Us{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},il=class extends ra{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new il}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var aa=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ml="\\[\\]\\.:\\/",Nu=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",Ou="[^"+Ml.replace("\\.","")+"]",Uu=/((?:WC+[\/:])*)/.source.replace("WC",Sl),Fu=/(WCOD+)?/.source.replace("WCOD",Ou),Bu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),ku=new RegExp("^"+Uu+Fu+Bu+zu+"$"),Hu=["material","materials","bones","map"],nl=class{constructor(t,e,i){let n=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nu,"")}static parseTrackName(t){let e=ku.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Hu.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=nl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Om=new Float32Array(1);function El(s,t,e,i){let n=Vu(i);switch(e){case fl:return s*t;case Ea:return s*t/n.components*n.byteLength;case ba:return s*t/n.components*n.byteLength;case ml:return s*t*2/n.components*n.byteLength;case Ta:return s*t*2/n.components*n.byteLength;case pl:return s*t*3/n.components*n.byteLength;case hi:return s*t*4/n.components*n.byteLength;case wa:return s*t*4/n.components*n.byteLength;case Js:case Qs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case js:case tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Ia:return Math.max(s,16)*Math.max(t,8)/4;case Aa:case Ca:return Math.max(s,8)*Math.max(t,8)/2;case Pa:case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Ka:case Za:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ja:case Qa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ja:case to:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vu(s){switch(s){case yi:case cl:return{byteLength:1,components:1};case ls:case hl:case cs:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case on:case va:case vi:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zh(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Wu(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],_=u[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sd=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pd=`#define PI 3.141592653589793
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
} // validated`,md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gd=`vec3 transformedNormal = objectNormal;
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
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Gd=`struct PhysicalMaterial {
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tf=`#if defined( USE_POINTS_UV )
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
#endif`,ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`#ifdef USE_MORPHTARGETS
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
#endif`,lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pf=`#ifdef USE_NORMALMAP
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
#endif`,mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,If=`float getShadowMask() {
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,Of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`#include <common>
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
}`,Qf=`#if DEPTH_PACKING == 3200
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
}`,jf=`#define DISTANCE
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
}`,tp=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,ap=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define MATCAP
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
}`,hp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,dp=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,pp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,_p=`#define TOON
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
}`,yp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 color;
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
}`,Ep=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:$u,alphamap_pars_fragment:Yu,alphatest_fragment:Ku,alphatest_pars_fragment:Zu,aomap_fragment:Ju,aomap_pars_fragment:Qu,batching_pars_vertex:ju,batching_vertex:td,begin_vertex:ed,beginnormal_vertex:id,bsdfs:nd,iridescence_fragment:sd,bumpmap_pars_fragment:rd,clipping_planes_fragment:ad,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ld,clipping_planes_vertex:cd,color_fragment:hd,color_pars_fragment:ud,color_pars_vertex:dd,color_vertex:fd,common:pd,cube_uv_reflection_fragment:md,defaultnormal_vertex:gd,displacementmap_pars_vertex:xd,displacementmap_vertex:_d,emissivemap_fragment:yd,emissivemap_pars_fragment:vd,colorspace_fragment:Md,colorspace_pars_fragment:Sd,envmap_fragment:Ed,envmap_common_pars_fragment:bd,envmap_pars_fragment:Td,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Fd,envmap_vertex:Ad,fog_vertex:Rd,fog_pars_vertex:Cd,fog_fragment:Id,fog_pars_fragment:Pd,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Od,lights_pars_begin:Ud,lights_toon_fragment:Bd,lights_toon_pars_fragment:zd,lights_phong_fragment:kd,lights_phong_pars_fragment:Hd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,logdepthbuf_fragment:$d,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:Zd,map_fragment:Jd,map_pars_fragment:Qd,map_particle_fragment:jd,map_particle_pars_fragment:tf,metalnessmap_fragment:ef,metalnessmap_pars_fragment:nf,morphinstance_vertex:sf,morphcolor_vertex:rf,morphnormal_vertex:af,morphtarget_pars_vertex:of,morphtarget_vertex:lf,normal_fragment_begin:cf,normal_fragment_maps:hf,normal_pars_fragment:uf,normal_pars_vertex:df,normal_vertex:ff,normalmap_pars_fragment:pf,clearcoat_normal_fragment_begin:mf,clearcoat_normal_fragment_maps:gf,clearcoat_pars_fragment:xf,iridescence_pars_fragment:_f,opaque_fragment:yf,packing:vf,premultiplied_alpha_fragment:Mf,project_vertex:Sf,dithering_fragment:Ef,dithering_pars_fragment:bf,roughnessmap_fragment:Tf,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:Af,shadowmap_pars_vertex:Rf,shadowmap_vertex:Cf,shadowmask_pars_fragment:If,skinbase_vertex:Pf,skinning_pars_vertex:Df,skinning_vertex:Lf,skinnormal_vertex:Nf,specularmap_fragment:Of,specularmap_pars_fragment:Uf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Bf,transmission_fragment:zf,transmission_pars_fragment:kf,uv_pars_fragment:Hf,uv_pars_vertex:Vf,uv_vertex:Gf,worldpos_vertex:Wf,background_vert:Xf,background_frag:qf,backgroundCube_vert:$f,backgroundCube_frag:Yf,cube_vert:Kf,cube_frag:Zf,depth_vert:Jf,depth_frag:Qf,distanceRGBA_vert:jf,distanceRGBA_frag:tp,equirect_vert:ep,equirect_frag:ip,linedashed_vert:np,linedashed_frag:sp,meshbasic_vert:rp,meshbasic_frag:ap,meshlambert_vert:op,meshlambert_frag:lp,meshmatcap_vert:cp,meshmatcap_frag:hp,meshnormal_vert:up,meshnormal_frag:dp,meshphong_vert:fp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:xp,meshtoon_frag:_p,points_vert:yp,points_frag:vp,shadow_vert:Mp,shadow_frag:Sp,sprite_vert:Ep,sprite_frag:bp},dt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Ii={basic:{uniforms:Ve([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ve([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ve([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ve([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ve([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ve([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ve([dt.points,dt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ve([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ve([dt.common,dt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ve([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ve([dt.sprite,dt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ve([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ve([dt.lights,dt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ii.physical={uniforms:Ve([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var io={r:0,b:0,g:0},Rn=new Le,Tp=new te;function wp(s,t,e,i,n,r,a){let o=new Ft(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function _(T){let S=!1,R=x(T);R===null?p(o,l):R&&R.isColor&&(p(R,1),S=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,S){let R=x(S);R&&(R.isCubeTexture||R.mapping===Ks)?(h===void 0&&(h=new $t(new fe(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:An(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Rn.copy(S.backgroundRotation),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Rn)),h.material.toneMapped=jt.getTransfer(R.colorSpace)!==ae,(u!==R||d!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new $t(new Mn(2,2),new ii({name:"BackgroundMaterial",uniforms:An(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=jt.getTransfer(R.colorSpace)!==ae,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,S){T.getRGB(io,vl(s)),i.buffers.color.setClear(io.r,io.g,io.b,S,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:_,addToRenderList:m,dispose:b}}function Ap(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(y,w,N,L,B){let G=!1,V=u(L,N,w);r!==V&&(r=V,c(r.object)),G=f(y,L,N,B),G&&x(y,L,N,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(y,w,N,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,w,N){let L=N.wireframe===!0,B=i[y.id];B===void 0&&(B={},i[y.id]=B);let G=B[w.id];G===void 0&&(G={},B[w.id]=G);let V=G[L];return V===void 0&&(V=d(l()),G[L]=V),V}function d(y){let w=[],N=[],L=[];for(let B=0;B<e;B++)w[B]=0,N[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:L,object:y,attributes:{},index:null}}function f(y,w,N,L){let B=r.attributes,G=w.attributes,V=0,Z=N.getAttributes();for(let k in Z)if(Z[k].location>=0){let ot=B[k],xt=G[k];if(xt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),ot===void 0||ot.attribute!==xt||xt&&ot.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function x(y,w,N,L){let B={},G=w.attributes,V=0,Z=N.getAttributes();for(let k in Z)if(Z[k].location>=0){let ot=G[k];ot===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));let xt={};xt.attribute=ot,ot&&ot.data&&(xt.data=ot.data),B[k]=xt,V++}r.attributes=B,r.attributesNum=V,r.index=L}function _(){let y=r.newAttributes;for(let w=0,N=y.length;w<N;w++)y[w]=0}function m(y){p(y,0)}function p(y,w){let N=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;N[y]=1,L[y]===0&&(s.enableVertexAttribArray(y),L[y]=1),B[y]!==w&&(s.vertexAttribDivisor(y,w),B[y]=w)}function b(){let y=r.newAttributes,w=r.enabledAttributes;for(let N=0,L=w.length;N<L;N++)w[N]!==y[N]&&(s.disableVertexAttribArray(N),w[N]=0)}function T(y,w,N,L,B,G,V){V===!0?s.vertexAttribIPointer(y,w,N,B,G):s.vertexAttribPointer(y,w,N,L,B,G)}function S(y,w,N,L){_();let B=L.attributes,G=N.getAttributes(),V=w.defaultAttributeValues;for(let Z in G){let k=G[Z];if(k.location>=0){let it=B[Z];if(it===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let ot=it.normalized,xt=it.itemSize,lt=t.get(it);if(lt===void 0)continue;let mt=lt.buffer,Dt=lt.type,Nt=lt.bytesPerElement,J=Dt===s.INT||Dt===s.UNSIGNED_INT||it.gpuType===va;if(it.isInterleavedBufferAttribute){let tt=it.data,yt=tt.stride,Ot=it.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<k.locationSize;Ct++)p(k.location+Ct,tt.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)m(k.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Ct=0;Ct<k.locationSize;Ct++)T(k.location+Ct,xt/k.locationSize,Dt,ot,yt*Nt,(Ot+xt/k.locationSize*Ct)*Nt,J)}else{if(it.isInstancedBufferAttribute){for(let tt=0;tt<k.locationSize;tt++)p(k.location+tt,it.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let tt=0;tt<k.locationSize;tt++)m(k.location+tt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let tt=0;tt<k.locationSize;tt++)T(k.location+tt,xt/k.locationSize,Dt,ot,xt*Nt,xt/k.locationSize*tt*Nt,J)}}else if(V!==void 0){let ot=V[Z];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(k.location,ot);break;case 3:s.vertexAttrib3fv(k.location,ot);break;case 4:s.vertexAttrib4fv(k.location,ot);break;default:s.vertexAttrib1fv(k.location,ot)}}}}b()}function R(){U();for(let y in i){let w=i[y];for(let N in w){let L=w[N];for(let B in L)h(L[B].object),delete L[B];delete w[N]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let w=i[y.id];for(let N in w){let L=w[N];for(let B in L)h(L[B].object),delete L[B];delete w[N]}delete i[y.id]}function D(y){for(let w in i){let N=i[w];if(N[y.id]===void 0)continue;let L=N[y.id];for(let B in L)h(L[B].object),delete L[B];delete N[y.id]}}function U(){g(),a=!0,r!==n&&(r=n,c(r.object))}function g(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:U,resetDefaultState:g,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Rp(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*d[_];e.update(x,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Cp(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(D){return!(D!==hi&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let U=D===cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==yi&&i.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==vi&&!U)}function l(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:R,maxSamples:A}}function Ip(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ei,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||x===null||x.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,T=b*4,S=p.clippingState||null;l.value=S,S=h(x,d,T,f);for(let R=0;R!==T;++R)S[R]=e[R];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,S=f;T!==_;++T,S+=4)a.copy(u[T]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Pp(s){let t=new WeakMap;function e(a,o){return o===xa?a.mapping=Tn:o===_a&&(a.mapping=wn),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xa||o===_a)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Xr(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fs=4,gh=[.125,.215,.35,.446,.526,.582],Pn=20,bl=new Ys,xh=new Ft,Tl=null,wl=0,Al=0,Rl=!1,In=(1+Math.sqrt(5))/2,ds=1/In,_h=[new I(-In,ds,0),new I(In,ds,0),new I(-ds,0,In),new I(ds,0,In),new I(0,In,-ds),new I(0,In,ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Dp=new I,ro=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Dp}=r;Tl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tl,wl,Al),this._renderer.xr.enabled=Rl,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tn||t.mapping===wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:cs,format:hi,colorSpace:vn,depthBuffer:!1},n=yh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lp(r)),this._blurMaterial=Np(r,t,e)}return n}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,bl)}_sceneToCubeUV(t,e,i,n,r){let l=new Ae(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(xh),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let _=new Re({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),m=new $t(new fe,_),p=!1,b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(xh),p=!0);for(let T=0;T<6;T++){let S=T%3;S===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):S===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let R=this._cubeSize;no(n,S*R,T>2?R:0,R,R),u.setRenderTarget(n),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Tn||t.mapping===wn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;no(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,bl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_h[(n-r-1)%_h.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pn-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):Pn;m>Pn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pn}`);let p=[],b=0;for(let D=0;D<Pn;++D){let U=D/_,g=Math.exp(-U*U/2);p.push(g),D===0?b+=g:D<m&&(b+=2*g)}for(let D=0;D<p.length;D++)p[D]=p[D]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=x,d.mipInt.value=T-i;let S=this._sizeLods[n],R=3*S*(n>T-fs?n-T+fs:0),A=4*(this._cubeSize-S);no(e,R,A,3*S,2*S),l.setRenderTarget(e),l.render(u,bl)}};function Lp(s){let t=[],e=[],i=[],n=s,r=s-fs+1+gh.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-fs?l=gh[a-s+fs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,_=3,m=2,p=1,b=new Float32Array(_*x*f),T=new Float32Array(m*x*f),S=new Float32Array(p*x*f);for(let A=0;A<f;A++){let D=A%3*2/3-1,U=A>2?0:-1,g=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];b.set(g,_*x*A),T.set(d,m*x*A);let y=[A,A,A,A,A,A];S.set(y,p*x*A)}let R=new He;R.setAttribute("position",new Ee(b,_)),R.setAttribute("uv",new Ee(T,m)),R.setAttribute("faceIndex",new Ee(S,p)),t.push(R),n>fs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yh(s,t,e){let i=new Ti(s,t,e);return i.texture.mapping=Ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Np(s,t,e){let i=new Float32Array(Pn),n=new I(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:Pn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function vh(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Mh(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function Op(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===xa||l===_a,h=l===Tn||l===wn;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ro(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ro(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Up(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Fp(s,t,e,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let T=0,S=b.length;T<S;T+=3){let R=b[T+0],A=b[T+1],D=b[T+2];d.push(R,A,A,D,D,R)}}else if(x!==void 0){let b=x.array;_=x.version;for(let T=0,S=b.length/3-1;T<S;T+=3){let R=T+0,A=T+1,D=T+2;d.push(R,A,A,D,D,R)}}else return;let m=new(yl(d)?Os:Ns)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Bp(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,x){x!==0&&(s.drawElementsInstanced(i,f,r,d*a,x),e.update(f,i,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,i,1)}function u(d,f,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,x);let p=0;for(let b=0;b<x;b++)p+=f[b]*_[b];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zp(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function kp(s,t,e){let i=new WeakMap,n=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let g=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*R*4*u),D=new Ps(A,S,R,u);D.type=vi,D.needsUpdate=!0;let U=T*4;for(let y=0;y<u;y++){let w=m[y],N=p[y],L=b[y],B=S*R*4*y;for(let G=0;G<w.count;G++){let V=G*U;f===!0&&(n.fromBufferAttribute(w,G),A[B+V+0]=n.x,A[B+V+1]=n.y,A[B+V+2]=n.z,A[B+V+3]=0),x===!0&&(n.fromBufferAttribute(N,G),A[B+V+4]=n.x,A[B+V+5]=n.y,A[B+V+6]=n.z,A[B+V+7]=0),_===!0&&(n.fromBufferAttribute(L,G),A[B+V+8]=n.x,A[B+V+9]=n.y,A[B+V+10]=n.z,A[B+V+11]=L.itemSize===4?n.w:1)}}d={count:u,texture:D,size:new Xt(S,R)},i.set(o,d),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Hp(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var kh=new Xe,Sh=new Gs(1,1),Hh=new Ps,Vh=new Gr,Gh=new Fs,Eh=[],bh=[],Th=new Float32Array(16),wh=new Float32Array(9),Ah=new Float32Array(4);function ms(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Eh[n];if(r===void 0&&(r=new Float32Array(n),Eh[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function oo(s,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Vp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function Wp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function Xp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function qp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;Ah.set(i),s.uniformMatrix2fv(this.addr,!1,Ah),Ie(e,i)}}function $p(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;wh.set(i),s.uniformMatrix3fv(this.addr,!1,wh),Ie(e,i)}}function Yp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,i))return;Th.set(i),s.uniformMatrix4fv(this.addr,!1,Th),Ie(e,i)}}function Kp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Zp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function Jp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function Qp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function jp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function t0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function e0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function i0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function n0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Sh.compareFunction=xl,r=Sh):r=kh,e.setTexture2D(t||r,n)}function s0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Vh,n)}function r0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Gh,n)}function a0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Hh,n)}function o0(s){switch(s){case 5126:return Vp;case 35664:return Gp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return $p;case 35676:return Yp;case 5124:case 35670:return Kp;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return Qp;case 5125:return jp;case 36294:return t0;case 36295:return e0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}function l0(s,t){s.uniform1fv(this.addr,t)}function c0(s,t){let e=ms(t,this.size,2);s.uniform2fv(this.addr,e)}function h0(s,t){let e=ms(t,this.size,3);s.uniform3fv(this.addr,e)}function u0(s,t){let e=ms(t,this.size,4);s.uniform4fv(this.addr,e)}function d0(s,t){let e=ms(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function f0(s,t){let e=ms(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function p0(s,t){let e=ms(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function m0(s,t){s.uniform1iv(this.addr,t)}function g0(s,t){s.uniform2iv(this.addr,t)}function x0(s,t){s.uniform3iv(this.addr,t)}function _0(s,t){s.uniform4iv(this.addr,t)}function y0(s,t){s.uniform1uiv(this.addr,t)}function v0(s,t){s.uniform2uiv(this.addr,t)}function M0(s,t){s.uniform3uiv(this.addr,t)}function S0(s,t){s.uniform4uiv(this.addr,t)}function E0(s,t,e){let i=this.cache,n=t.length,r=oo(e,n);Ce(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||kh,r[a])}function b0(s,t,e){let i=this.cache,n=t.length,r=oo(e,n);Ce(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Vh,r[a])}function T0(s,t,e){let i=this.cache,n=t.length,r=oo(e,n);Ce(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Gh,r[a])}function w0(s,t,e){let i=this.cache,n=t.length,r=oo(e,n);Ce(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Hh,r[a])}function A0(s){switch(s){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return y0;case 36294:return v0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return w0}}var Il=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o0(e.type)}},Pl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A0(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function Rh(s,t){s.seq.push(t),s.map[t.id]=t}function R0(s,t,e){let i=s.name,n=i.length;for(Cl.lastIndex=0;;){let r=Cl.exec(i),a=Cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Rh(e,c===void 0?new Il(o,s,t):new Pl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Dl(o),Rh(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);R0(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ch(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var C0=37297,I0=0;function P0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ih=new Gt;function D0(s){jt._getMatrix(Ih,jt.workingColorSpace,s);let t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Rs:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ph(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+P0(s.getShaderSource(t),o)}else return r}function L0(s,t){let e=D0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N0(s,t){let e;switch(t){case $c:e="Linear";break;case Yc:e="Reinhard";break;case Kc:e="Cineon";break;case ga:e="ACESFilmic";break;case Jc:e="AgX";break;case Qc:e="Neutral";break;case Zc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var so=new I;function O0(){jt.getLuminanceCoefficients(so);let s=so.x.toFixed(4),t=so.y.toFixed(4),e=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function F0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function B0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function er(s){return s!==""}function Dh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(s){return s.replace(z0,H0)}var k0=new Map;function H0(s,t){let e=Yt[t];if(e===void 0){let i=k0.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}var V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(s){return s.replace(V0,G0)}function G0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Oh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function W0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===oa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function X0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Tn:case wn:t="ENVMAP_TYPE_CUBE";break;case Ks:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case wn:t="ENVMAP_MODE_REFRACTION";break}return t}function $0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ma:t="ENVMAP_BLENDING_MULTIPLY";break;case Xc:t="ENVMAP_BLENDING_MIX";break;case qc:t="ENVMAP_BLENDING_ADD";break}return t}function Y0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function K0(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=W0(e),c=X0(e),h=q0(e),u=$0(e),d=Y0(e),f=U0(e),x=F0(r),_=n.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(er).join(`
`),p.length>0&&(p+=`
`)):(m=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Gi?N0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,L0("linearToOutputTexel",e.outputColorSpace),O0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=Ll(a),a=Dh(a,e),a=Lh(a,e),o=Ll(o),o=Dh(o,e),o=Lh(o,e),a=Nh(a),o=Nh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=b+m+a,S=b+p+o,R=Ch(n,n.VERTEX_SHADER,T),A=Ch(n,n.FRAGMENT_SHADER,S);n.attachShader(_,R),n.attachShader(_,A),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function D(w){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(_)||"",L=n.getShaderInfoLog(R)||"",B=n.getShaderInfoLog(A)||"",G=N.trim(),V=L.trim(),Z=B.trim(),k=!0,it=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,R,A);else{let ot=Ph(n,R,"vertex"),xt=Ph(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+ot+`
`+xt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||Z==="")&&(it=!1);it&&(w.diagnostics={runnable:k,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:Z,prefix:p}})}n.deleteShader(R),n.deleteShader(A),U=new ps(n,_),g=B0(n,_)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let g;this.getAttributes=function(){return g===void 0&&D(this),g};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(_,C0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}var Z0=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ol(t),e.set(t,i)),i}},Ol=class{constructor(t){this.id=Z0++,this.code=t,this.usedTimes=0}};function J0(s,t,e,i,n,r,a){let o=new Ls,l=new Nl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,y,w,N,L){let B=N.fog,G=L.geometry,V=g.isMeshStandardMaterial?N.environment:null,Z=(g.isMeshStandardMaterial?e:t).get(g.envMap||V),k=Z&&Z.mapping===Ks?Z.image.height:null,it=x[g.type];g.precision!==null&&(f=n.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=ot!==void 0?ot.length:0,lt=0;G.morphAttributes.position!==void 0&&(lt=1),G.morphAttributes.normal!==void 0&&(lt=2),G.morphAttributes.color!==void 0&&(lt=3);let mt,Dt,Nt,J;if(it){let ne=Ii[it];mt=ne.vertexShader,Dt=ne.fragmentShader}else mt=g.vertexShader,Dt=g.fragmentShader,l.update(g),Nt=l.getVertexShaderID(g),J=l.getFragmentShaderID(g);let tt=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,Qt=!!g.map,Fe=!!g.matcap,P=!!Z,ge=!!g.aoMap,Vt=!!g.lightMap,Bt=!!g.bumpMap,Et=!!g.normalMap,xe=!!g.displacementMap,bt=!!g.emissiveMap,qt=!!g.metalnessMap,Pe=!!g.roughnessMap,Se=g.anisotropy>0,C=g.clearcoat>0,v=g.dispersion>0,H=g.iridescence>0,Q=g.sheen>0,et=g.transmission>0,K=Se&&!!g.anisotropyMap,Rt=C&&!!g.clearcoatMap,ct=C&&!!g.clearcoatNormalMap,Tt=C&&!!g.clearcoatRoughnessMap,wt=H&&!!g.iridescenceMap,rt=H&&!!g.iridescenceThicknessMap,gt=Q&&!!g.sheenColorMap,Ut=Q&&!!g.sheenRoughnessMap,At=!!g.specularMap,ft=!!g.specularColorMap,Wt=!!g.specularIntensityMap,O=et&&!!g.transmissionMap,at=et&&!!g.thicknessMap,ht=!!g.gradientMap,vt=!!g.alphaMap,nt=g.alphaTest>0,j=!!g.alphaHash,St=!!g.extensions,kt=Gi;g.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(kt=s.toneMapping);let de={shaderID:it,shaderType:g.type,shaderName:g.name,vertexShader:mt,fragmentShader:Dt,defines:g.defines,customVertexShaderID:Nt,customFragmentShaderID:J,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:vn,alphaToCoverage:!!g.alphaToCoverage,map:Qt,matcap:Fe,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:k,aoMap:ge,lightMap:Vt,bumpMap:Bt,normalMap:Et,displacementMap:d&&xe,emissiveMap:bt,normalMapObjectSpace:Et&&g.normalMapType===ih,normalMapTangentSpace:Et&&g.normalMapType===gl,metalnessMap:qt,roughnessMap:Pe,anisotropy:Se,anisotropyMap:K,clearcoat:C,clearcoatMap:Rt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Tt,dispersion:v,iridescence:H,iridescenceMap:wt,iridescenceThicknessMap:rt,sheen:Q,sheenColorMap:gt,sheenRoughnessMap:Ut,specularMap:At,specularColorMap:ft,specularIntensityMap:Wt,transmission:et,transmissionMap:O,thicknessMap:at,gradientMap:ht,opaque:g.transparent===!1&&g.blending===_n&&g.alphaToCoverage===!1,alphaMap:vt,alphaTest:nt,alphaHash:j,combine:g.combine,mapUv:Qt&&_(g.map.channel),aoMapUv:ge&&_(g.aoMap.channel),lightMapUv:Vt&&_(g.lightMap.channel),bumpMapUv:Bt&&_(g.bumpMap.channel),normalMapUv:Et&&_(g.normalMap.channel),displacementMapUv:xe&&_(g.displacementMap.channel),emissiveMapUv:bt&&_(g.emissiveMap.channel),metalnessMapUv:qt&&_(g.metalnessMap.channel),roughnessMapUv:Pe&&_(g.roughnessMap.channel),anisotropyMapUv:K&&_(g.anisotropyMap.channel),clearcoatMapUv:Rt&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(g.sheenRoughnessMap.channel),specularMapUv:At&&_(g.specularMap.channel),specularColorMapUv:ft&&_(g.specularColorMap.channel),specularIntensityMapUv:Wt&&_(g.specularIntensityMap.channel),transmissionMapUv:O&&_(g.transmissionMap.channel),thicknessMapUv:at&&_(g.thicknessMap.channel),alphaMapUv:vt&&_(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Et||Se),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Qt||vt),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:kt,decodeVideoTexture:Qt&&g.map.isVideoTexture===!0&&jt.getTransfer(g.map.colorSpace)===ae,decodeVideoTextureEmissive:bt&&g.emissiveMap.isVideoTexture===!0&&jt.getTransfer(g.emissiveMap.colorSpace)===ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ci,flipSided:g.side===Ue,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:St&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&g.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let w in g.defines)y.push(w),y.push(g.defines[w]);return g.isRawShaderMaterial===!1&&(b(y,g),T(y,g),y.push(s.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function b(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function T(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)}function S(g){let y=x[g.type],w;if(y){let N=Ii[y];w=fh.clone(N.uniforms)}else w=g.uniforms;return w}function R(g,y){let w;for(let N=0,L=h.length;N<L;N++){let B=h[N];if(B.cacheKey===y){w=B,++w.usedTimes;break}}return w===void 0&&(w=new K0(s,y,g,r),h.push(w)),w}function A(g){if(--g.usedTimes===0){let y=h.indexOf(g);h[y]=h[h.length-1],h.pop(),g.destroy()}}function D(g){l.remove(g)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:R,releaseProgram:A,releaseShaderCache:D,programs:h,dispose:U}}function Q0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function j0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Uh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,f,x,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,x,_,m){let p=a(u,d,f,x,_,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,x,_,m){let p=a(u,d,f,x,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||j0),i.length>1&&i.sort(d||Uh),n.length>1&&n.sort(d||Uh)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function tm(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Fh,s.set(i,[a])):n>=r.length?(a=new Fh,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function em(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ft};break;case"SpotLight":e={position:new I,direction:new I,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function im(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var nm=0;function sm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rm(s){let t=new em,e=im(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,r=new te,a=new te;function o(c){let h=0,u=0,d=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let f=0,x=0,_=0,m=0,p=0,b=0,T=0,S=0,R=0,A=0,D=0;c.sort(sm);for(let g=0,y=c.length;g<y;g++){let w=c[g],N=w.color,L=w.intensity,B=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=N.r*L,u+=N.g*L,d+=N.b*L;else if(w.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(w.sh.coefficients[V],L);D++}else if(w.isDirectionalLight){let V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Z=w.shadow,k=e.get(w);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=w.shadow.matrix,b++}i.directional[f]=V,f++}else if(w.isSpotLight){let V=t.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(N).multiplyScalar(L),V.distance=B,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,i.spot[_]=V;let Z=w.shadow;if(w.map&&(i.spotLightMap[R]=w.map,R++,Z.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[_]=Z.matrix,w.castShadow){let k=e.get(w);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=G,S++}_++}else if(w.isRectAreaLight){let V=t.get(w);V.color.copy(N).multiplyScalar(L),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=V,m++}else if(w.isPointLight){let V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){let Z=w.shadow,k=e.get(w);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,k.shadowCameraNear=Z.camera.near,k.shadowCameraFar=Z.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=w.shadow.matrix,T++}i.point[x]=V,x++}else if(w.isHemisphereLight){let V=t.get(w);V.skyColor.copy(w.color).multiplyScalar(L),V.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==f||U.pointLength!==x||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==b||U.numPointShadows!==T||U.numSpotShadows!==S||U.numSpotMaps!==R||U.numLightProbes!==D)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=D,U.directionalLength=f,U.pointLength=x,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=b,U.numPointShadows=T,U.numSpotShadows=S,U.numSpotMaps=R,U.numLightProbes=D,i.version=nm++)}function l(c,h){let u=0,d=0,f=0,x=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let T=c[p];if(T.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(T.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let S=i.hemi[_];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Bh(s){let t=new rm(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function am(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Bh(s),t.set(n,[o])):r>=a.length?(o=new Bh(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lm=`uniform sampler2D shadow_pass;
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
}`;function cm(s,t,e){let i=new rs,n=new Xt,r=new Xt,a=new re,o=new Yr({depthPacking:eh}),l=new Kr,c={},h=e.maxTextureSize,u={[zi]:Ue,[Ue]:zi,[ci]:ci},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:om,fragmentShader:lm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new He;x.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let p=this.type;this.render=function(A,D,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let g=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Vi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==Ci&&this.type===Ci,B=p===Ci&&this.type!==Ci;for(let G=0,V=A.length;G<V;G++){let Z=A[G],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let it=k.getFrameExtents();if(n.multiply(it),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/it.x),n.x=r.x*it.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/it.y),n.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||L===!0||B===!0){let xt=this.type!==Ci?{minFilter:Ke,magFilter:Ke}:{};k.map!==null&&k.map.dispose(),k.map=new Ti(n.x,n.y,xt),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let ot=k.getViewportCount();for(let xt=0;xt<ot;xt++){let lt=k.getViewport(xt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),N.viewport(a),k.updateMatrices(Z,xt),i=k.getFrustum(),S(D,U,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Ci&&b(k,U),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(g,y,w)};function b(A,D){let U=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ti(n.x,n.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(D,null,U,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(D,null,U,f,_,null)}function T(A,D,U,g){let y=null,w=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)y=w;else if(y=U.isPointLight===!0?l:o,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let N=y.uuid,L=D.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let G=B[L];G===void 0&&(G=y.clone(),B[L]=G,D.addEventListener("dispose",R)),y=G}if(y.visible=D.visible,y.wireframe=D.wireframe,g===Ci?y.side=D.shadowSide!==null?D.shadowSide:D.side:y.side=D.shadowSide!==null?D.shadowSide:u[D.side],y.alphaMap=D.alphaMap,y.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=s.properties.get(y);N.light=U}return y}function S(A,D,U,g,y){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Ci)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let L=t.update(A),B=A.material;if(Array.isArray(B)){let G=L.groups;for(let V=0,Z=G.length;V<Z;V++){let k=G[V],it=B[k.materialIndex];if(it&&it.visible){let ot=T(A,it,g,y);A.onBeforeShadow(s,A,D,U,L,ot,k),s.renderBufferDirect(U,null,L,ot,A,k),A.onAfterShadow(s,A,D,U,L,ot,k)}}}else if(B.visible){let G=T(A,B,g,y);A.onBeforeShadow(s,A,D,U,L,G,null),s.renderBufferDirect(U,null,L,G,A,null),A.onAfterShadow(s,A,D,U,L,G,null)}}let N=A.children;for(let L=0,B=N.length;L<B;L++)S(N[L],D,U,g,y)}function R(A){A.target.removeEventListener("dispose",R);for(let U in c){let g=c[U],y=A.target.uuid;y in g&&(g[y].dispose(),delete g[y])}}}var hm={[la]:ca,[ha]:fa,[ua]:pa,[yn]:da,[ca]:la,[fa]:ha,[pa]:ua,[da]:yn};function um(s,t){function e(){let O=!1,at=new re,ht=null,vt=new re(0,0,0,0);return{setMask:function(nt){ht!==nt&&!O&&(s.colorMask(nt,nt,nt,nt),ht=nt)},setLocked:function(nt){O=nt},setClear:function(nt,j,St,kt,de){de===!0&&(nt*=kt,j*=kt,St*=kt),at.set(nt,j,St,kt),vt.equals(at)===!1&&(s.clearColor(nt,j,St,kt),vt.copy(at))},reset:function(){O=!1,ht=null,vt.set(-1,0,0,0)}}}function i(){let O=!1,at=!1,ht=null,vt=null,nt=null;return{setReversed:function(j){if(at!==j){let St=t.get("EXT_clip_control");j?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),at=j;let kt=nt;nt=null,this.setClear(kt)}},getReversed:function(){return at},setTest:function(j){j?tt(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(j){ht!==j&&!O&&(s.depthMask(j),ht=j)},setFunc:function(j){if(at&&(j=hm[j]),vt!==j){switch(j){case la:s.depthFunc(s.NEVER);break;case ca:s.depthFunc(s.ALWAYS);break;case ha:s.depthFunc(s.LESS);break;case yn:s.depthFunc(s.LEQUAL);break;case ua:s.depthFunc(s.EQUAL);break;case da:s.depthFunc(s.GEQUAL);break;case fa:s.depthFunc(s.GREATER);break;case pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=j}},setLocked:function(j){O=j},setClear:function(j){nt!==j&&(at&&(j=1-j),s.clearDepth(j),nt=j)},reset:function(){O=!1,ht=null,vt=null,nt=null,at=!1}}}function n(){let O=!1,at=null,ht=null,vt=null,nt=null,j=null,St=null,kt=null,de=null;return{setTest:function(ne){O||(ne?tt(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(ne){at!==ne&&!O&&(s.stencilMask(ne),at=ne)},setFunc:function(ne,Pi,Si){(ht!==ne||vt!==Pi||nt!==Si)&&(s.stencilFunc(ne,Pi,Si),ht=ne,vt=Pi,nt=Si)},setOp:function(ne,Pi,Si){(j!==ne||St!==Pi||kt!==Si)&&(s.stencilOp(ne,Pi,Si),j=ne,St=Pi,kt=Si)},setLocked:function(ne){O=ne},setClear:function(ne){de!==ne&&(s.clearStencil(ne),de=ne)},reset:function(){O=!1,at=null,ht=null,vt=null,nt=null,j=null,St=null,kt=null,de=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,_=!1,m=null,p=null,b=null,T=null,S=null,R=null,A=null,D=new Ft(0,0,0),U=0,g=!1,y=null,w=null,N=null,L=null,B=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=Z>=2);let it=null,ot={},xt=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),mt=new re().fromArray(xt),Dt=new re().fromArray(lt);function Nt(O,at,ht,vt){let nt=new Uint8Array(4),j=s.createTexture();s.bindTexture(O,j),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let St=0;St<ht;St++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,nt):s.texImage2D(at+St,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,nt);return j}let J={};J[s.TEXTURE_2D]=Nt(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=Nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=Nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=Nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(s.DEPTH_TEST),a.setFunc(yn),Bt(!1),Et(sl),tt(s.CULL_FACE),ge(Vi);function tt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function yt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ot(O,at){return u[O]!==at?(s.bindFramebuffer(O,at),u[O]=at,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Ct(O,at){let ht=f,vt=!1;if(O){ht=d.get(at),ht===void 0&&(ht=[],d.set(at,ht));let nt=O.textures;if(ht.length!==nt.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let j=0,St=nt.length;j<St;j++)ht[j]=s.COLOR_ATTACHMENT0+j;ht.length=nt.length,vt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,vt=!0);vt&&s.drawBuffers(ht)}function Qt(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let Fe={[nn]:s.FUNC_ADD,[Rc]:s.FUNC_SUBTRACT,[Cc]:s.FUNC_REVERSE_SUBTRACT};Fe[Ic]=s.MIN,Fe[Pc]=s.MAX;let P={[Dc]:s.ZERO,[Lc]:s.ONE,[Nc]:s.SRC_COLOR,[Nr]:s.SRC_ALPHA,[kc]:s.SRC_ALPHA_SATURATE,[Bc]:s.DST_COLOR,[Uc]:s.DST_ALPHA,[Oc]:s.ONE_MINUS_SRC_COLOR,[Or]:s.ONE_MINUS_SRC_ALPHA,[zc]:s.ONE_MINUS_DST_COLOR,[Fc]:s.ONE_MINUS_DST_ALPHA,[Hc]:s.CONSTANT_COLOR,[Vc]:s.ONE_MINUS_CONSTANT_COLOR,[Gc]:s.CONSTANT_ALPHA,[Wc]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(O,at,ht,vt,nt,j,St,kt,de,ne){if(O===Vi){_===!0&&(yt(s.BLEND),_=!1);return}if(_===!1&&(tt(s.BLEND),_=!0),O!==Ac){if(O!==m||ne!==g){if((p!==nn||S!==nn)&&(s.blendEquation(s.FUNC_ADD),p=nn,S=nn),ne)switch(O){case _n:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ze:s.blendFunc(s.ONE,s.ONE);break;case al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ol:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case _n:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ze:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,T=null,R=null,A=null,D.set(0,0,0),U=0,m=O,g=ne}return}nt=nt||at,j=j||ht,St=St||vt,(at!==p||nt!==S)&&(s.blendEquationSeparate(Fe[at],Fe[nt]),p=at,S=nt),(ht!==b||vt!==T||j!==R||St!==A)&&(s.blendFuncSeparate(P[ht],P[vt],P[j],P[St]),b=ht,T=vt,R=j,A=St),(kt.equals(D)===!1||de!==U)&&(s.blendColor(kt.r,kt.g,kt.b,de),D.copy(kt),U=de),m=O,g=!1}function Vt(O,at){O.side===ci?yt(s.CULL_FACE):tt(s.CULL_FACE);let ht=O.side===Ue;at&&(ht=!ht),Bt(ht),O.blending===_n&&O.transparent===!1?ge(Vi):ge(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let vt=O.stencilWrite;o.setTest(vt),vt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),bt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function Et(O){O!==Tc?(tt(s.CULL_FACE),O!==w&&(O===sl?s.cullFace(s.BACK):O===wc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),w=O}function xe(O){O!==N&&(V&&s.lineWidth(O),N=O)}function bt(O,at,ht){O?(tt(s.POLYGON_OFFSET_FILL),(L!==at||B!==ht)&&(s.polygonOffset(at,ht),L=at,B=ht)):yt(s.POLYGON_OFFSET_FILL)}function qt(O){O?tt(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function Pe(O){O===void 0&&(O=s.TEXTURE0+G-1),it!==O&&(s.activeTexture(O),it=O)}function Se(O,at,ht){ht===void 0&&(it===null?ht=s.TEXTURE0+G-1:ht=it);let vt=ot[ht];vt===void 0&&(vt={type:void 0,texture:void 0},ot[ht]=vt),(vt.type!==O||vt.texture!==at)&&(it!==ht&&(s.activeTexture(ht),it=ht),s.bindTexture(O,at||J[O]),vt.type=O,vt.texture=at)}function C(){let O=ot[it];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(O){mt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),mt.copy(O))}function Ut(O){Dt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Dt.copy(O))}function At(O,at){let ht=c.get(at);ht===void 0&&(ht=new WeakMap,c.set(at,ht));let vt=ht.get(O);vt===void 0&&(vt=s.getUniformBlockIndex(at,O.name),ht.set(O,vt))}function ft(O,at){let vt=c.get(at).get(O);l.get(at)!==vt&&(s.uniformBlockBinding(at,vt,O.__bindingPointIndex),l.set(at,vt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},it=null,ot={},u={},d=new WeakMap,f=[],x=null,_=!1,m=null,p=null,b=null,T=null,S=null,R=null,A=null,D=new Ft(0,0,0),U=0,g=!1,y=null,w=null,N=null,L=null,B=null,mt.set(0,0,s.canvas.width,s.canvas.height),Dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:yt,bindFramebuffer:Ot,drawBuffers:Ct,useProgram:Qt,setBlending:ge,setMaterial:Vt,setFlipSided:Bt,setCullFace:Et,setLineWidth:xe,setPolygonOffset:bt,setScissorTest:qt,activeTexture:Pe,bindTexture:Se,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:H,texImage2D:wt,texImage3D:rt,updateUBOMapping:At,uniformBlockBinding:ft,texStorage2D:ct,texStorage3D:Tt,texSubImage2D:Q,texSubImage3D:et,compressedTexSubImage2D:K,compressedTexSubImage3D:Rt,scissor:gt,viewport:Ut,reset:Wt}}function dm(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,v){return f?new OffscreenCanvas(C,v):Is("canvas")}function _(C,v,H){let Q=1,et=Se(C);if((et.width>H||et.height>H)&&(Q=H/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(Q*et.width),Rt=Math.floor(Q*et.height);u===void 0&&(u=x(K,Rt));let ct=v?x(K,Rt):u;return ct.width=K,ct.height=Rt,ct.getContext("2d").drawImage(C,0,0,K,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Rt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,v,H,Q,et=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=v;if(v===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8)),v===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),v===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8)),v===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),v===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),v===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),v===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),v===s.RGBA){let Rt=et?Rs:jt.getTransfer(Q);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=Rt===ae?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function S(C,v){let H;return C?v===null||v===on||v===hs?H=s.DEPTH24_STENCIL8:v===vi?H=s.DEPTH32F_STENCIL8:v===ls&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===on||v===hs?H=s.DEPTH_COMPONENT24:v===vi?H=s.DEPTH_COMPONENT32F:v===ls&&(H=s.DEPTH_COMPONENT16),H}function R(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ke&&C.minFilter!==xi?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function A(C){let v=C.target;v.removeEventListener("dispose",A),U(v),v.isVideoTexture&&h.delete(v)}function D(C){let v=C.target;v.removeEventListener("dispose",D),y(v)}function U(C){let v=i.get(C);if(v.__webglInit===void 0)return;let H=C.source,Q=d.get(H);if(Q){let et=Q[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&g(C),Object.keys(Q).length===0&&d.delete(H)}i.remove(C)}function g(C){let v=i.get(C);s.deleteTexture(v.__webglTexture);let H=C.source,Q=d.get(H);delete Q[v.__cacheKey],a.memory.textures--}function y(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let et=0;et<v.__webglFramebuffer[Q].length;et++)s.deleteFramebuffer(v.__webglFramebuffer[Q][et]);else s.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[Q]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=C.textures;for(let Q=0,et=H.length;Q<et;Q++){let K=i.get(H[Q]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(H[Q])}i.remove(C)}let w=0;function N(){w=0}function L(){let C=w;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),w+=1,C}function B(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function G(C,v){let H=i.get(C);if(C.isVideoTexture&&qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,C,v);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+v)}function V(C,v){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){J(H,C,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+v)}function Z(C,v){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){J(H,C,v);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+v)}function k(C,v){let H=i.get(C);if(C.version>0&&H.__version!==C.version){tt(H,C,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+v)}let it={[Ur]:s.REPEAT,[tn]:s.CLAMP_TO_EDGE,[Fr]:s.MIRRORED_REPEAT},ot={[Ke]:s.NEAREST,[jc]:s.NEAREST_MIPMAP_NEAREST,[Zs]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[ya]:s.LINEAR_MIPMAP_NEAREST,[an]:s.LINEAR_MIPMAP_LINEAR},xt={[nh]:s.NEVER,[ch]:s.ALWAYS,[sh]:s.LESS,[xl]:s.LEQUAL,[rh]:s.EQUAL,[lh]:s.GEQUAL,[ah]:s.GREATER,[oh]:s.NOTEQUAL};function lt(C,v){if(v.type===vi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===xi||v.magFilter===ya||v.magFilter===Zs||v.magFilter===an||v.minFilter===xi||v.minFilter===ya||v.minFilter===Zs||v.minFilter===an)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,it[v.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,it[v.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,it[v.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ot[v.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ot[v.minFilter]),v.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ke||v.minFilter!==Zs&&v.minFilter!==an||v.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function mt(C,v){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",A));let Q=v.source,et=d.get(Q);et===void 0&&(et={},d.set(Q,et));let K=B(v);if(K!==C.__cacheKey){et[K]===void 0&&(et[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[K].usedTimes++;let Rt=et[C.__cacheKey];Rt!==void 0&&(et[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&g(v)),C.__cacheKey=K,C.__webglTexture=et[K].texture}return H}function Dt(C,v,H){return Math.floor(Math.floor(C/H)/v)}function Nt(C,v,H,Q){let K=C.updateRanges;if(K.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,H,Q,v.data);else{K.sort((rt,gt)=>rt.start-gt.start);let Rt=0;for(let rt=1;rt<K.length;rt++){let gt=K[Rt],Ut=K[rt],At=gt.start+gt.count,ft=Dt(Ut.start,v.width,4),Wt=Dt(gt.start,v.width,4);Ut.start<=At+1&&ft===Wt&&Dt(Ut.start+Ut.count-1,v.width,4)===ft?gt.count=Math.max(gt.count,Ut.start+Ut.count-gt.start):(++Rt,K[Rt]=Ut)}K.length=Rt+1;let ct=s.getParameter(s.UNPACK_ROW_LENGTH),Tt=s.getParameter(s.UNPACK_SKIP_PIXELS),wt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let rt=0,gt=K.length;rt<gt;rt++){let Ut=K[rt],At=Math.floor(Ut.start/4),ft=Math.ceil(Ut.count/4),Wt=At%v.width,O=Math.floor(At/v.width),at=ft,ht=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),e.texSubImage2D(s.TEXTURE_2D,0,Wt,O,at,ht,H,Q,v.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ct),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),s.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function J(C,v,H){let Q=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=s.TEXTURE_3D);let et=mt(C,v),K=v.source;e.bindTexture(Q,C.__webglTexture,s.TEXTURE0+H);let Rt=i.get(K);if(K.version!==Rt.__version||et===!0){e.activeTexture(s.TEXTURE0+H);let ct=jt.getPrimaries(jt.workingColorSpace),Tt=v.colorSpace===Wi?null:jt.getPrimaries(v.colorSpace),wt=v.colorSpace===Wi||ct===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let rt=_(v.image,!1,n.maxTextureSize);rt=Pe(v,rt);let gt=r.convert(v.format,v.colorSpace),Ut=r.convert(v.type),At=T(v.internalFormat,gt,Ut,v.colorSpace,v.isVideoTexture);lt(Q,v);let ft,Wt=v.mipmaps,O=v.isVideoTexture!==!0,at=Rt.__version===void 0||et===!0,ht=K.dataReady,vt=R(v,rt);if(v.isDepthTexture)At=S(v.format===us,v.type),at&&(O?e.texStorage2D(s.TEXTURE_2D,1,At,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,At,rt.width,rt.height,0,gt,Ut,null));else if(v.isDataTexture)if(Wt.length>0){O&&at&&e.texStorage2D(s.TEXTURE_2D,vt,At,Wt[0].width,Wt[0].height);for(let nt=0,j=Wt.length;nt<j;nt++)ft=Wt[nt],O?ht&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,ft.width,ft.height,gt,Ut,ft.data):e.texImage2D(s.TEXTURE_2D,nt,At,ft.width,ft.height,0,gt,Ut,ft.data);v.generateMipmaps=!1}else O?(at&&e.texStorage2D(s.TEXTURE_2D,vt,At,rt.width,rt.height),ht&&Nt(v,rt,gt,Ut)):e.texImage2D(s.TEXTURE_2D,0,At,rt.width,rt.height,0,gt,Ut,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,At,Wt[0].width,Wt[0].height,rt.depth);for(let nt=0,j=Wt.length;nt<j;nt++)if(ft=Wt[nt],v.format!==hi)if(gt!==null)if(O){if(ht)if(v.layerUpdates.size>0){let St=El(ft.width,ft.height,v.format,v.type);for(let kt of v.layerUpdates){let de=ft.data.subarray(kt*St/ft.data.BYTES_PER_ELEMENT,(kt+1)*St/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,kt,ft.width,ft.height,1,gt,de)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,rt.depth,gt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,At,ft.width,ft.height,rt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,rt.depth,gt,Ut,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,At,ft.width,ft.height,rt.depth,0,gt,Ut,ft.data)}else{O&&at&&e.texStorage2D(s.TEXTURE_2D,vt,At,Wt[0].width,Wt[0].height);for(let nt=0,j=Wt.length;nt<j;nt++)ft=Wt[nt],v.format!==hi?gt!==null?O?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,ft.width,ft.height,gt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,At,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ht&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,ft.width,ft.height,gt,Ut,ft.data):e.texImage2D(s.TEXTURE_2D,nt,At,ft.width,ft.height,0,gt,Ut,ft.data)}else if(v.isDataArrayTexture)if(O){if(at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,At,rt.width,rt.height,rt.depth),ht)if(v.layerUpdates.size>0){let nt=El(rt.width,rt.height,v.format,v.type);for(let j of v.layerUpdates){let St=rt.data.subarray(j*nt/rt.data.BYTES_PER_ELEMENT,(j+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,rt.width,rt.height,1,gt,Ut,St)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,Ut,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,At,rt.width,rt.height,rt.depth,0,gt,Ut,rt.data);else if(v.isData3DTexture)O?(at&&e.texStorage3D(s.TEXTURE_3D,vt,At,rt.width,rt.height,rt.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,Ut,rt.data)):e.texImage3D(s.TEXTURE_3D,0,At,rt.width,rt.height,rt.depth,0,gt,Ut,rt.data);else if(v.isFramebufferTexture){if(at)if(O)e.texStorage2D(s.TEXTURE_2D,vt,At,rt.width,rt.height);else{let nt=rt.width,j=rt.height;for(let St=0;St<vt;St++)e.texImage2D(s.TEXTURE_2D,St,At,nt,j,0,gt,Ut,null),nt>>=1,j>>=1}}else if(Wt.length>0){if(O&&at){let nt=Se(Wt[0]);e.texStorage2D(s.TEXTURE_2D,vt,At,nt.width,nt.height)}for(let nt=0,j=Wt.length;nt<j;nt++)ft=Wt[nt],O?ht&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,gt,Ut,ft):e.texImage2D(s.TEXTURE_2D,nt,At,gt,Ut,ft);v.generateMipmaps=!1}else if(O){if(at){let nt=Se(rt);e.texStorage2D(s.TEXTURE_2D,vt,At,nt.width,nt.height)}ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Ut,rt)}else e.texImage2D(s.TEXTURE_2D,0,At,gt,Ut,rt);m(v)&&p(Q),Rt.__version=K.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function tt(C,v,H){if(v.image.length!==6)return;let Q=mt(C,v),et=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let K=i.get(et);if(et.version!==K.__version||Q===!0){e.activeTexture(s.TEXTURE0+H);let Rt=jt.getPrimaries(jt.workingColorSpace),ct=v.colorSpace===Wi?null:jt.getPrimaries(v.colorSpace),Tt=v.colorSpace===Wi||Rt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let wt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,gt=[];for(let j=0;j<6;j++)!wt&&!rt?gt[j]=_(v.image[j],!0,n.maxCubemapSize):gt[j]=rt?v.image[j].image:v.image[j],gt[j]=Pe(v,gt[j]);let Ut=gt[0],At=r.convert(v.format,v.colorSpace),ft=r.convert(v.type),Wt=T(v.internalFormat,At,ft,v.colorSpace),O=v.isVideoTexture!==!0,at=K.__version===void 0||Q===!0,ht=et.dataReady,vt=R(v,Ut);lt(s.TEXTURE_CUBE_MAP,v);let nt;if(wt){O&&at&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Wt,Ut.width,Ut.height);for(let j=0;j<6;j++){nt=gt[j].mipmaps;for(let St=0;St<nt.length;St++){let kt=nt[St];v.format!==hi?At!==null?O?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,kt.width,kt.height,At,kt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,Wt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,kt.width,kt.height,At,ft,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,Wt,kt.width,kt.height,0,At,ft,kt.data)}}}else{if(nt=v.mipmaps,O&&at){nt.length>0&&vt++;let j=Se(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Wt,j.width,j.height)}for(let j=0;j<6;j++)if(rt){O?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,gt[j].width,gt[j].height,At,ft,gt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,gt[j].width,gt[j].height,0,At,ft,gt[j].data);for(let St=0;St<nt.length;St++){let de=nt[St].image[j].image;O?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,de.width,de.height,At,ft,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,Wt,de.width,de.height,0,At,ft,de.data)}}else{O?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,At,ft,gt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,At,ft,gt[j]);for(let St=0;St<nt.length;St++){let kt=nt[St];O?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,At,ft,kt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,Wt,At,ft,kt.image[j])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),K.__version=et.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function yt(C,v,H,Q,et,K){let Rt=r.convert(H.format,H.colorSpace),ct=r.convert(H.type),Tt=T(H.internalFormat,Rt,ct,H.colorSpace),wt=i.get(v),rt=i.get(H);if(rt.__renderTarget=v,!wt.__hasExternalTextures){let gt=Math.max(1,v.width>>K),Ut=Math.max(1,v.height>>K);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,K,Tt,gt,Ut,v.depth,0,Rt,ct,null):e.texImage2D(et,K,Tt,gt,Ut,0,Rt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),bt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,et,rt.__webglTexture,0,xe(v)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,et,rt.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(C,v,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),v.depthBuffer){let Q=v.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,K=S(v.stencilBuffer,et),Rt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=xe(v);bt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,K,v.width,v.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,K,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,K,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,C)}else{let Q=v.textures;for(let et=0;et<Q.length;et++){let K=Q[et],Rt=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),Tt=T(K.internalFormat,Rt,ct,K.colorSpace),wt=xe(v);H&&bt(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,Tt,v.width,v.height):bt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,Tt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(v.depthTexture);Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let et=Q.__webglTexture,K=xe(v);if(v.depthTexture.format===jn)bt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(v.depthTexture.format===us)bt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Qt(C){let v=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=Q}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Q=C.texture.mipmaps;Q&&Q.length>0?Ct(v.__webglFramebuffer[0],C):Ct(v.__webglFramebuffer,C)}else if(H){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=s.createRenderbuffer(),Ot(v.__webglDepthbuffer[Q],C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,K)}}else{let Q=C.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Ot(v.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,K)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(C,v,H){let Q=i.get(C);v!==void 0&&yt(Q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Qt(C)}function P(C){let v=C.texture,H=i.get(C),Q=i.get(v);C.addEventListener("dispose",D);let et=C.textures,K=C.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=v.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let Tt=0;Tt<v.mipmaps.length;Tt++)H.__webglFramebuffer[ct][Tt]=s.createFramebuffer()}else H.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)H.__webglFramebuffer[ct]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let ct=0,Tt=et.length;ct<Tt;ct++){let wt=i.get(et[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&bt(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<et.length;ct++){let Tt=et[ct];H.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);let wt=r.convert(Tt.format,Tt.colorSpace),rt=r.convert(Tt.type),gt=T(Tt.internalFormat,wt,rt,Tt.colorSpace,C.isXRRenderTarget===!0),Ut=xe(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,gt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ot(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),lt(s.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)yt(H.__webglFramebuffer[ct][Tt],C,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt);else yt(H.__webglFramebuffer[ct],C,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ct=0,Tt=et.length;ct<Tt;ct++){let wt=et[ct],rt=i.get(wt),gt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),lt(gt,wt),yt(H.__webglFramebuffer,C,wt,s.COLOR_ATTACHMENT0+ct,gt,0),m(wt)&&p(gt)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),lt(ct,v),v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)yt(H.__webglFramebuffer[Tt],C,v,s.COLOR_ATTACHMENT0,ct,Tt);else yt(H.__webglFramebuffer,C,v,s.COLOR_ATTACHMENT0,ct,0);m(v)&&p(ct),e.unbindTexture()}C.depthBuffer&&Qt(C)}function ge(C){let v=C.textures;for(let H=0,Q=v.length;H<Q;H++){let et=v[H];if(m(et)){let K=b(C),Rt=i.get(et).__webglTexture;e.bindTexture(K,Rt),p(K),e.unbindTexture()}}}let Vt=[],Bt=[];function Et(C){if(C.samples>0){if(bt(C)===!1){let v=C.textures,H=C.width,Q=C.height,et=s.COLOR_BUFFER_BIT,K=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(C),ct=v.length>1;if(ct)for(let wt=0;wt<v.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Tt=C.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<v.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let rt=i.get(v[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,H,Q,0,0,H,Q,et,s.NEAREST),l===!0&&(Vt.length=0,Bt.length=0,Vt.push(s.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Vt.push(K),Bt.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Bt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let wt=0;wt<v.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let rt=i.get(v[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function xe(C){return Math.min(n.maxSamples,C.samples)}function bt(C){let v=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function qt(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function Pe(C,v){let H=C.colorSpace,Q=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==vn&&H!==Wi&&(jt.getTransfer(H)===ae?(Q!==hi||et!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function Se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=k,this.rebindTextures=Fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=bt}function fm(s,t){function e(i,n=Wi){let r,a=jt.getTransfer(n);if(i===yi)return s.UNSIGNED_BYTE;if(i===Ma)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Sa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ul)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===dl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===cl)return s.BYTE;if(i===hl)return s.SHORT;if(i===ls)return s.UNSIGNED_SHORT;if(i===va)return s.INT;if(i===on)return s.UNSIGNED_INT;if(i===vi)return s.FLOAT;if(i===cs)return s.HALF_FLOAT;if(i===fl)return s.ALPHA;if(i===pl)return s.RGB;if(i===hi)return s.RGBA;if(i===jn)return s.DEPTH_COMPONENT;if(i===us)return s.DEPTH_STENCIL;if(i===Ea)return s.RED;if(i===ba)return s.RED_INTEGER;if(i===ml)return s.RG;if(i===Ta)return s.RG_INTEGER;if(i===wa)return s.RGBA_INTEGER;if(i===Js||i===Qs||i===js||i===tr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Aa||i===Ra||i===Ca||i===Ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===Da||i===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pa||i===Da)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===La)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Na||i===Oa||i===Ua||i===Fa||i===Ba||i===za||i===ka||i===Ha||i===Va||i===Ga||i===Wa||i===Xa||i===qa||i===$a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Na)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ua)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ba)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===za)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ha)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Va)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ga)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$a)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ya||i===Ka||i===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ya)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ja||i===Qa||i===ja||i===to)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ii({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends ki{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,_=typeof XRWebGLBinding<"u",m=new Ul,p={},b=e.getContextAttributes(),T=null,S=null,R=[],A=[],D=new Xt,U=null,g=new Ae;g.viewport=new re;let y=new Ae;y.viewport=new re;let w=[g,y],N=new aa,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=R[J];return tt===void 0&&(tt=new is,R[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=R[J];return tt===void 0&&(tt=new is,R[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=R[J];return tt===void 0&&(tt=new is,R[J]=tt),tt.getHandSpace()};function G(J){let tt=A.indexOf(J.inputSource);if(tt===-1)return;let yt=R[tt];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Z);for(let J=0;J<R.length;J++){let tt=A[J];tt!==null&&(A[J]=null,R[J].disconnect(tt))}L=null,B=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(T),f=null,d=null,u=null,n=null,S=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ot=null,Ct=null;b.depth&&(Ct=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=b.stencil?us:jn,Ot=b.stencil?hs:on);let Qt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Qt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ti(d.textureWidth,d.textureHeight,{format:hi,type:yi,depthTexture:new Gs(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ti(f.framebufferWidth,f.framebufferHeight,{format:hi,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let tt=0;tt<J.removed.length;tt++){let yt=J.removed[tt],Ot=A.indexOf(yt);Ot>=0&&(A[Ot]=null,R[Ot].disconnect(yt))}for(let tt=0;tt<J.added.length;tt++){let yt=J.added[tt],Ot=A.indexOf(yt);if(Ot===-1){for(let Qt=0;Qt<R.length;Qt++)if(Qt>=A.length){A.push(yt),Ot=Qt;break}else if(A[Qt]===null){A[Qt]=yt,Ot=Qt;break}if(Ot===-1)break}let Ct=R[Ot];Ct&&Ct.connect(yt)}}let k=new I,it=new I;function ot(J,tt,yt){k.setFromMatrixPosition(tt.matrixWorld),it.setFromMatrixPosition(yt.matrixWorld);let Ot=k.distanceTo(it),Ct=tt.projectionMatrix.elements,Qt=yt.projectionMatrix.elements,Fe=Ct[14]/(Ct[10]-1),P=Ct[14]/(Ct[10]+1),ge=(Ct[9]+1)/Ct[5],Vt=(Ct[9]-1)/Ct[5],Bt=(Ct[8]-1)/Ct[0],Et=(Qt[8]+1)/Qt[0],xe=Fe*Bt,bt=Fe*Et,qt=Ot/(-Bt+Et),Pe=qt*-Bt;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Pe),J.translateZ(qt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Se=Fe+qt,C=P+qt,v=xe-Pe,H=bt+(Ot-Pe),Q=ge*P/C*Se,et=Vt*P/C*Se;J.projectionMatrix.makePerspective(v,H,Q,et,Se,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function xt(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let tt=J.near,yt=J.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),N.near=y.near=g.near=tt,N.far=y.far=g.far=yt,(L!==N.near||B!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,B=N.far),N.layers.mask=J.layers.mask|6,g.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;let Ot=J.parent,Ct=N.cameras;xt(N,Ot);for(let Qt=0;Qt<Ct.length;Qt++)xt(Ct[Qt],Ot);Ct.length===2?ot(N,g,y):N.projectionMatrix.copy(g.projectionMatrix),lt(J,N,Ot)};function lt(J,tt,yt){yt===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=kr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let mt=null;function Dt(J,tt){if(h=tt.getViewerPose(c||a),x=tt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ot=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,Ot=!0);for(let P=0;P<yt.length;P++){let ge=yt[P],Vt=null;if(f!==null)Vt=f.getViewport(ge);else{let Et=u.getViewSubImage(d,ge);Vt=Et.viewport,P===0&&(t.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(S))}let Bt=w[P];Bt===void 0&&(Bt=new Ae,Bt.layers.enable(P),Bt.viewport=new re,w[P]=Bt),Bt.matrix.fromArray(ge.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(ge.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),P===0&&(N.matrix.copy(Bt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ot===!0&&N.cameras.push(Bt)}let Ct=n.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let P=u.getDepthInformation(yt[0]);P&&P.isValid&&P.texture&&m.init(P,n.renderState)}if(Ct&&Ct.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<yt.length;P++){let ge=yt[P].camera;if(ge){let Vt=p[ge];Vt||(Vt=new Ws,p[ge]=Vt);let Bt=u.getCameraImage(ge);Vt.sourceTexture=Bt}}}}for(let yt=0;yt<R.length;yt++){let Ot=A[yt],Ct=R[yt];Ot!==null&&Ct!==void 0&&Ct.update(Ot,tt,c||a)}mt&&mt(J,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),x=null}let Nt=new zh;Nt.setAnimationLoop(Dt),this.setAnimationLoop=function(J){mt=J},this.dispose=function(){}}},Cn=new Le,gm=new te;function xm(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,vl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,b,T,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),T=b.envMap,S=b.envMapRotation;T&&(m.envMap.value=T,Cn.copy(S),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),m.envMapRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Cn)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _m(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let S=T.program;i.uniformBlockBinding(b,S)}function c(b,T){let S=n[b.id];S===void 0&&(x(b),S=h(b),n[b.id]=S,b.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(b,R);let A=t.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function h(b){let T=u();b.__bindingPointIndex=T;let S=s.createBuffer(),R=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,S),S}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let T=n[b.id],S=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let A=0,D=S.length;A<D;A++){let U=Array.isArray(S[A])?S[A]:[S[A]];for(let g=0,y=U.length;g<y;g++){let w=U[g];if(f(w,A,g,R)===!0){let N=w.__offset,L=Array.isArray(w.value)?w.value:[w.value],B=0;for(let G=0;G<L.length;G++){let V=L[G],Z=_(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+B,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):(V.toArray(w.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,T,S,R){let A=b.value,D=T+"_"+S;if(R[D]===void 0)return typeof A=="number"||typeof A=="boolean"?R[D]=A:R[D]=A.clone(),!0;{let U=R[D];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return R[D]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function x(b){let T=b.uniforms,S=0,R=16;for(let D=0,U=T.length;D<U;D++){let g=Array.isArray(T[D])?T[D]:[T[D]];for(let y=0,w=g.length;y<w;y++){let N=g[y],L=Array.isArray(N.value)?N.value:[N.value];for(let B=0,G=L.length;B<G;B++){let V=L[B],Z=_(V),k=S%R,it=k%Z.boundary,ot=k+it;S+=it,ot!==0&&R-ot<Z.storage&&(S+=R-ot),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=Z.storage}}}let A=S%R;return A>0&&(S+=R-A),b.__size=S,b.__cache={},this}function _(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function p(){for(let b in n)s.deleteBuffer(n[b]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}var ao=class{constructor(t={}){let{canvas:e=hh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1;this._outputColorSpace=Oe;let A=0,D=0,U=null,g=-1,y=null,w=new re,N=new re,L=null,B=new Ft(0),G=0,V=e.width,Z=e.height,k=1,it=null,ot=null,xt=new re(0,0,V,Z),lt=new re(0,0,V,Z),mt=!1,Dt=new rs,Nt=!1,J=!1,tt=new te,yt=new I,Ot=new re,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Fe(){return U===null?k:1}let P=i;function ge(E,F){return e.getContext(E,F)}try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),P===null){let F="webgl2";if(P=ge(F,E),P===null)throw ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Vt,Bt,Et,xe,bt,qt,Pe,Se,C,v,H,Q,et,K,Rt,ct,Tt,wt,rt,gt,Ut,At,ft,Wt;function O(){Vt=new Up(P),Vt.init(),At=new fm(P,Vt),Bt=new Cp(P,Vt,t,At),Et=new um(P,Vt),Bt.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),xe=new zp(P),bt=new Q0,qt=new dm(P,Vt,Et,bt,Bt,At,xe),Pe=new Pp(S),Se=new Op(S),C=new Wu(P),ft=new Ap(P,C),v=new Fp(P,C,xe,ft),H=new Hp(P,v,C,xe),rt=new kp(P,Bt,qt),ct=new Ip(bt),Q=new J0(S,Pe,Se,Vt,Bt,ft,ct),et=new xm(S,bt),K=new tm,Rt=new am(Vt),wt=new wp(S,Pe,Se,Et,H,f,l),Tt=new cm(S,H,Bt),Wt=new _m(P,xe,Bt,Et),gt=new Rp(P,Vt,xe),Ut=new Bp(P,Vt,xe),xe.programs=Q.programs,S.capabilities=Bt,S.extensions=Vt,S.properties=bt,S.renderLists=K,S.shadowMap=Tt,S.state=Et,S.info=xe}O();let at=new Fl(S,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(V,Z,!1))},this.getSize=function(E){return E.set(V,Z)},this.setSize=function(E,F,W=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,Z=F,e.width=Math.floor(E*k),e.height=Math.floor(F*k),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*k,Z*k).floor()},this.setDrawingBufferSize=function(E,F,W){V=E,Z=F,k=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,F,W,X){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,F,W,X),Et.viewport(w.copy(xt).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,F,W,X){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,F,W,X),Et.scissor(N.copy(lt).multiplyScalar(k).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(E){Et.setScissorTest(mt=E)},this.setOpaqueSort=function(E){it=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,W=!0){let X=0;if(E){let z=!1;if(U!==null){let st=U.texture.format;z=st===wa||st===Ta||st===ba}if(z){let st=U.texture.type,pt=st===yi||st===on||st===ls||st===hs||st===Ma||st===Sa,Mt=wt.getClearColor(),_t=wt.getClearAlpha(),Lt=Mt.r,zt=Mt.g,It=Mt.b;pt?(x[0]=Lt,x[1]=zt,x[2]=It,x[3]=_t,P.clearBufferuiv(P.COLOR,0,x)):(_[0]=Lt,_[1]=zt,_[2]=It,_[3]=_t,P.clearBufferiv(P.COLOR,0,_))}else X|=P.COLOR_BUFFER_BIT}F&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),wt.dispose(),K.dispose(),Rt.dispose(),bt.dispose(),Pe.dispose(),Se.dispose(),H.dispose(),ft.dispose(),Wt.dispose(),Q.dispose(),at.dispose(),at.removeEventListener("sessionstart",Si),at.removeEventListener("sessionend",$l),un.stop()};function ht(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=xe.autoReset,F=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,z=Tt.type;O(),xe.autoReset=E,Tt.enabled=F,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=z}function nt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let F=E.target;F.removeEventListener("dispose",j),St(F)}function St(E){kt(E),bt.remove(E)}function kt(E){let F=bt.get(E).programs;F!==void 0&&(F.forEach(function(W){Q.releaseProgram(W)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,X,z,st){F===null&&(F=Ct);let pt=z.isMesh&&z.matrixWorld.determinant()<0,Mt=su(E,F,W,X,z);Et.setMaterial(X,pt);let _t=W.index,Lt=1;if(X.wireframe===!0){if(_t=v.getWireframeAttribute(W),_t===void 0)return;Lt=2}let zt=W.drawRange,It=W.attributes.position,Zt=zt.start*Lt,le=(zt.start+zt.count)*Lt;st!==null&&(Zt=Math.max(Zt,st.start*Lt),le=Math.min(le,(st.start+st.count)*Lt)),_t!==null?(Zt=Math.max(Zt,0),le=Math.min(le,_t.count)):It!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,It.count));let Me=le-Zt;if(Me<0||Me===1/0)return;ft.setup(z,X,Mt,W,_t);let pe,ue=gt;if(_t!==null&&(pe=C.get(_t),ue=Ut,ue.setIndex(pe)),z.isMesh)X.wireframe===!0?(Et.setLineWidth(X.wireframeLinewidth*Fe()),ue.setMode(P.LINES)):ue.setMode(P.TRIANGLES);else if(z.isLine){let Pt=X.linewidth;Pt===void 0&&(Pt=1),Et.setLineWidth(Pt*Fe()),z.isLineSegments?ue.setMode(P.LINES):z.isLineLoop?ue.setMode(P.LINE_LOOP):ue.setMode(P.LINE_STRIP)}else z.isPoints?ue.setMode(P.POINTS):z.isSprite&&ue.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Pt=z._multiDrawStarts,ye=z._multiDrawCounts,ee=z._multiDrawCount,Qe=_t?C.get(_t).bytesPerElement:1,Nn=bt.get(X).currentProgram.getUniforms();for(let je=0;je<ee;je++)Nn.setValue(P,"_gl_DrawID",je),ue.render(Pt[je]/Qe,ye[je])}else if(z.isInstancedMesh)ue.renderInstances(Zt,Me,z.count);else if(W.isInstancedBufferGeometry){let Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ye=Math.min(W.instanceCount,Pt);ue.renderInstances(Zt,Me,ye)}else ue.render(Zt,Me)};function de(E,F,W){E.transparent===!0&&E.side===ci&&E.forceSinglePass===!1?(E.side=Ue,E.needsUpdate=!0,lr(E,F,W),E.side=zi,E.needsUpdate=!0,lr(E,F,W),E.side=ci):lr(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),p=Rt.get(W),p.init(F),T.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let st=z.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){let Mt=st[pt];de(Mt,W,z),X.add(Mt)}else de(st,W,z),X.add(st)}),p=T.pop(),X},this.compileAsync=function(E,F,W=null){let X=this.compile(E,F,W);return new Promise(z=>{function st(){if(X.forEach(function(pt){bt.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){z(E);return}setTimeout(st,10)}Vt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ne=null;function Pi(E){ne&&ne(E)}function Si(){un.stop()}function $l(){un.start()}let un=new zh;un.setAnimationLoop(Pi),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(E){ne=E,at.setAnimationLoop(E),E===null?un.stop():un.start()},at.addEventListener("sessionstart",Si),at.addEventListener("sessionend",$l),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,F,U),p=Rt.get(E,T.length),p.init(F),T.push(p),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Dt.setFromProjectionMatrix(tt,gi,F.reversedDepth),J=this.localClippingEnabled,Nt=ct.init(this.clippingPlanes,J),m=K.get(E,b.length),m.init(),b.push(m),at.enabled===!0&&at.isPresenting===!0){let st=S.xr.getDepthSensingMesh();st!==null&&So(st,F,-1/0,S.sortObjects)}So(E,F,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(it,ot),Qt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Qt&&wt.addToRenderList(m,E),this.info.render.frame++,Nt===!0&&ct.beginShadows();let W=p.state.shadowsArray;Tt.render(W,E,F),Nt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(p.setupLights(),F.isArrayCamera){let st=F.cameras;if(z.length>0)for(let pt=0,Mt=st.length;pt<Mt;pt++){let _t=st[pt];Kl(X,z,E,_t)}Qt&&wt.render(E);for(let pt=0,Mt=st.length;pt<Mt;pt++){let _t=st[pt];Yl(m,E,_t,_t.viewport)}}else z.length>0&&Kl(X,z,E,F),Qt&&wt.render(E),Yl(m,E,F);U!==null&&D===0&&(qt.updateMultisampleRenderTarget(U),qt.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(S,E,F),ft.resetDefaultState(),g=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],Nt===!0&&ct.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function So(E,F,W,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Dt.intersectsSprite(E)){X&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);let pt=H.update(E),Mt=E.material;Mt.visible&&m.push(E,pt,Mt,W,Ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Dt.intersectsObject(E))){let pt=H.update(E),Mt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ot.copy(pt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Mt)){let _t=pt.groups;for(let Lt=0,zt=_t.length;Lt<zt;Lt++){let It=_t[Lt],Zt=Mt[It.materialIndex];Zt&&Zt.visible&&m.push(E,pt,Zt,W,Ot.z,It)}}else Mt.visible&&m.push(E,pt,Mt,W,Ot.z,null)}}let st=E.children;for(let pt=0,Mt=st.length;pt<Mt;pt++)So(st[pt],F,W,X)}function Yl(E,F,W,X){let z=E.opaque,st=E.transmissive,pt=E.transparent;p.setupLightsView(W),Nt===!0&&ct.setGlobalState(S.clippingPlanes,W),X&&Et.viewport(w.copy(X)),z.length>0&&or(z,F,W),st.length>0&&or(st,F,W),pt.length>0&&or(pt,F,W),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Kl(E,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ti(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?cs:yi,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let st=p.state.transmissionRenderTarget[X.id],pt=X.viewport||w;st.setSize(pt.z*S.transmissionResolutionScale,pt.w*S.transmissionResolutionScale);let Mt=S.getRenderTarget(),_t=S.getActiveCubeFace(),Lt=S.getActiveMipmapLevel();S.setRenderTarget(st),S.getClearColor(B),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear(),Qt&&wt.render(W);let zt=S.toneMapping;S.toneMapping=Gi;let It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Nt===!0&&ct.setGlobalState(S.clippingPlanes,X),or(E,W,X),qt.updateMultisampleRenderTarget(st),qt.updateRenderTargetMipmap(st),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let le=0,Me=F.length;le<Me;le++){let pe=F[le],ue=pe.object,Pt=pe.geometry,ye=pe.material,ee=pe.group;if(ye.side===ci&&ue.layers.test(X.layers)){let Qe=ye.side;ye.side=Ue,ye.needsUpdate=!0,Zl(ue,W,X,Pt,ye,ee),ye.side=Qe,ye.needsUpdate=!0,Zt=!0}}Zt===!0&&(qt.updateMultisampleRenderTarget(st),qt.updateRenderTargetMipmap(st))}S.setRenderTarget(Mt,_t,Lt),S.setClearColor(B,G),It!==void 0&&(X.viewport=It),S.toneMapping=zt}function or(E,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,st=E.length;z<st;z++){let pt=E[z],Mt=pt.object,_t=pt.geometry,Lt=pt.group,zt=pt.material;zt.allowOverride===!0&&X!==null&&(zt=X),Mt.layers.test(W.layers)&&Zl(Mt,F,W,_t,zt,Lt)}}function Zl(E,F,W,X,z,st){E.onBeforeRender(S,F,W,X,z,st),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(S,F,W,X,E,st),z.transparent===!0&&z.side===ci&&z.forceSinglePass===!1?(z.side=Ue,z.needsUpdate=!0,S.renderBufferDirect(W,F,X,z,E,st),z.side=zi,z.needsUpdate=!0,S.renderBufferDirect(W,F,X,z,E,st),z.side=ci):S.renderBufferDirect(W,F,X,z,E,st),E.onAfterRender(S,F,W,X,z,st)}function lr(E,F,W){F.isScene!==!0&&(F=Ct);let X=bt.get(E),z=p.state.lights,st=p.state.shadowsArray,pt=z.state.version,Mt=Q.getParameters(E,z.state,st,F,W),_t=Q.getProgramCacheKey(Mt),Lt=X.programs;X.environment=E.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(E.isMeshStandardMaterial?Se:Pe).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Lt===void 0&&(E.addEventListener("dispose",j),Lt=new Map,X.programs=Lt);let zt=Lt.get(_t);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===pt)return Ql(E,Mt),zt}else Mt.uniforms=Q.getUniforms(E),E.onBeforeCompile(Mt,S),zt=Q.acquireProgram(Mt,_t),Lt.set(_t,zt),X.uniforms=Mt.uniforms;let It=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ct.uniform),Ql(E,Mt),X.needsLights=au(E),X.lightsStateVersion=pt,X.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function Jl(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=ps.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Ql(E,F){let W=bt.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function su(E,F,W,X,z){F.isScene!==!0&&(F=Ct),qt.resetTextureUnits();let st=F.fog,pt=X.isMeshStandardMaterial?F.environment:null,Mt=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:vn,_t=(X.isMeshStandardMaterial?Se:Pe).get(X.envMap||pt),Lt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,le=!!W.morphAttributes.color,Me=Gi;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Me=S.toneMapping);let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ue=pe!==void 0?pe.length:0,Pt=bt.get(X),ye=p.state.lights;if(Nt===!0&&(J===!0||E!==y)){let Ge=E===y&&X.id===g;ct.setState(X,E,Ge)}let ee=!1;X.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ye.state.version||Pt.outputColorSpace!==Mt||z.isBatchedMesh&&Pt.batching===!1||!z.isBatchedMesh&&Pt.batching===!0||z.isBatchedMesh&&Pt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pt.instancing===!1||!z.isInstancedMesh&&Pt.instancing===!0||z.isSkinnedMesh&&Pt.skinning===!1||!z.isSkinnedMesh&&Pt.skinning===!0||z.isInstancedMesh&&Pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pt.instancingMorph===!1&&z.morphTexture!==null||Pt.envMap!==_t||X.fog===!0&&Pt.fog!==st||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ct.numPlanes||Pt.numIntersection!==ct.numIntersection)||Pt.vertexAlphas!==Lt||Pt.vertexTangents!==zt||Pt.morphTargets!==It||Pt.morphNormals!==Zt||Pt.morphColors!==le||Pt.toneMapping!==Me||Pt.morphTargetsCount!==ue)&&(ee=!0):(ee=!0,Pt.__version=X.version);let Qe=Pt.currentProgram;ee===!0&&(Qe=lr(X,F,z));let Nn=!1,je=!1,gs=!1,ve=Qe.getUniforms(),ri=Pt.uniforms;if(Et.useProgram(Qe.program)&&(Nn=!0,je=!0,gs=!0),X.id!==g&&(g=X.id,je=!0),Nn||y!==E){Et.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(P,"projectionMatrix",E.projectionMatrix),ve.setValue(P,"viewMatrix",E.matrixWorldInverse);let Ye=ve.map.cameraPosition;Ye!==void 0&&Ye.setValue(P,yt.setFromMatrixPosition(E.matrixWorld)),Bt.logarithmicDepthBuffer&&ve.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,je=!0,gs=!0)}if(z.isSkinnedMesh){ve.setOptional(P,z,"bindMatrix"),ve.setOptional(P,z,"bindMatrixInverse");let Ge=z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ve.setValue(P,"boneTexture",Ge.boneTexture,qt))}z.isBatchedMesh&&(ve.setOptional(P,z,"batchingTexture"),ve.setValue(P,"batchingTexture",z._matricesTexture,qt),ve.setOptional(P,z,"batchingIdTexture"),ve.setValue(P,"batchingIdTexture",z._indirectTexture,qt),ve.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&ve.setValue(P,"batchingColorTexture",z._colorsTexture,qt));let ai=W.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&rt.update(z,W,Qe),(je||Pt.receiveShadow!==z.receiveShadow)&&(Pt.receiveShadow=z.receiveShadow,ve.setValue(P,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ri.envMap.value=_t,ri.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(ri.envMapIntensity.value=F.environmentIntensity),je&&(ve.setValue(P,"toneMappingExposure",S.toneMappingExposure),Pt.needsLights&&ru(ri,gs),st&&X.fog===!0&&et.refreshFogUniforms(ri,st),et.refreshMaterialUniforms(ri,X,k,Z,p.state.transmissionRenderTarget[E.id]),ps.upload(P,Jl(Pt),ri,qt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ps.upload(P,Jl(Pt),ri,qt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(P,"center",z.center),ve.setValue(P,"modelViewMatrix",z.modelViewMatrix),ve.setValue(P,"normalMatrix",z.normalMatrix),ve.setValue(P,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ge=X.uniformsGroups;for(let Ye=0,Eo=Ge.length;Ye<Eo;Ye++){let dn=Ge[Ye];Wt.update(dn,Qe),Wt.bind(dn,Qe)}}return Qe}function ru(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function au(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,F,W){let X=bt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),bt.get(E.texture).__webglTexture=F,bt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let W=bt.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let ou=P.createFramebuffer();this.setRenderTarget=function(E,F=0,W=0){U=E,A=F,D=W;let X=!0,z=null,st=!1,pt=!1;if(E){let _t=bt.get(E);if(_t.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(_t.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(_t.__hasExternalTextures)qt.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(_t.__boundDepthTexture!==It){if(It!==null&&bt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(pt=!0);let zt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?z=zt[F][W]:z=zt[F],st=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?z=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[W]:z=zt,w.copy(E.viewport),N.copy(E.scissor),L=E.scissorTest}else w.copy(xt).multiplyScalar(k).floor(),N.copy(lt).multiplyScalar(k).floor(),L=mt;if(W!==0&&(z=ou),Et.bindFramebuffer(P.FRAMEBUFFER,z)&&X&&Et.drawBuffers(E,z),Et.viewport(w),Et.scissor(N),Et.setScissorTest(L),st){let _t=bt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,W)}else if(pt){let _t=F;for(let Lt=0;Lt<E.textures.length;Lt++){let zt=bt.get(E.textures[Lt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Lt,zt.__webglTexture,W,_t)}}else if(E!==null&&W!==0){let _t=bt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,W)}g=-1},this.readRenderTargetPixels=function(E,F,W,X,z,st,pt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t){Et.bindFramebuffer(P.FRAMEBUFFER,_t);try{let Lt=E.textures[Mt],zt=Lt.format,It=Lt.type;if(!Bt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&W>=0&&W<=E.height-z&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),P.readPixels(F,W,X,z,At.convert(zt),At.convert(It),st))}finally{let Lt=U!==null?bt.get(U).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,F,W,X,z,st,pt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(_t=_t[pt]),_t)if(F>=0&&F<=E.width-X&&W>=0&&W<=E.height-z){Et.bindFramebuffer(P.FRAMEBUFFER,_t);let Lt=E.textures[Mt],zt=Lt.format,It=Lt.type;if(!Bt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),P.readPixels(F,W,X,z,At.convert(zt),At.convert(It),0);let le=U!==null?bt.get(U).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,le);let Me=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await uh(P,Me,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(Zt),P.deleteSync(Me),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,W=0){let X=Math.pow(2,-W),z=Math.floor(E.image.width*X),st=Math.floor(E.image.height*X),pt=F!==null?F.x:0,Mt=F!==null?F.y:0;qt.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,pt,Mt,z,st),Et.unbindTexture()};let lu=P.createFramebuffer(),cu=P.createFramebuffer();this.copyTextureToTexture=function(E,F,W=null,X=null,z=0,st=null){st===null&&(z!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=z,z=0):st=0);let pt,Mt,_t,Lt,zt,It,Zt,le,Me,pe=E.isCompressedTexture?E.mipmaps[st]:E.image;if(W!==null)pt=W.max.x-W.min.x,Mt=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,zt=W.min.y,It=W.isBox3?W.min.z:0;else{let ai=Math.pow(2,-z);pt=Math.floor(pe.width*ai),Mt=Math.floor(pe.height*ai),E.isDataArrayTexture?_t=pe.depth:E.isData3DTexture?_t=Math.floor(pe.depth*ai):_t=1,Lt=0,zt=0,It=0}X!==null?(Zt=X.x,le=X.y,Me=X.z):(Zt=0,le=0,Me=0);let ue=At.convert(F.format),Pt=At.convert(F.type),ye;F.isData3DTexture?(qt.setTexture3D(F,0),ye=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qt.setTexture2DArray(F,0),ye=P.TEXTURE_2D_ARRAY):(qt.setTexture2D(F,0),ye=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let ee=P.getParameter(P.UNPACK_ROW_LENGTH),Qe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Nn=P.getParameter(P.UNPACK_SKIP_PIXELS),je=P.getParameter(P.UNPACK_SKIP_ROWS),gs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Lt),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,It);let ve=E.isDataArrayTexture||E.isData3DTexture,ri=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ai=bt.get(E),Ge=bt.get(F),Ye=bt.get(ai.__renderTarget),Eo=bt.get(Ge.__renderTarget);Et.bindFramebuffer(P.READ_FRAMEBUFFER,Ye.__webglFramebuffer),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,Eo.__webglFramebuffer);for(let dn=0;dn<_t;dn++)ve&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,z,It+dn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,st,Me+dn)),P.blitFramebuffer(Lt,zt,pt,Mt,Zt,le,pt,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||bt.has(E)){let ai=bt.get(E),Ge=bt.get(F);Et.bindFramebuffer(P.READ_FRAMEBUFFER,lu),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,cu);for(let Ye=0;Ye<_t;Ye++)ve?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ai.__webglTexture,z,It+Ye):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ai.__webglTexture,z),ri?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,st,Me+Ye):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,st),z!==0?P.blitFramebuffer(Lt,zt,pt,Mt,Zt,le,pt,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):ri?P.copyTexSubImage3D(ye,st,Zt,le,Me+Ye,Lt,zt,pt,Mt):P.copyTexSubImage2D(ye,st,Zt,le,Lt,zt,pt,Mt);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ri?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(ye,st,Zt,le,Me,pt,Mt,_t,ue,Pt,pe.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(ye,st,Zt,le,Me,pt,Mt,_t,ue,pe.data):P.texSubImage3D(ye,st,Zt,le,Me,pt,Mt,_t,ue,Pt,pe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,Zt,le,pt,Mt,ue,Pt,pe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,Zt,le,pe.width,pe.height,ue,pe.data):P.texSubImage2D(P.TEXTURE_2D,st,Zt,le,pt,Mt,ue,Pt,pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Qe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nn),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,gs),st===0&&F.generateMipmaps&&P.generateMipmap(ye),Et.unbindTexture()},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),Et.unbindTexture()},this.resetState=function(){A=0,D=0,U=null,Et.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var M={AIR:0,SAND:1,PAVE:2,ASPHALT:3,GRASS:4,SANDSTONE:5,SANDSTONE_DARK:6,CONCRETE:7,CONCRETE_DARK:8,BRICK:9,ROOF:10,TEAL:11,CORAL:12,MUSTARD:13,CRATE_WOOD:14,CRATE_OLIVE:15,WOOD:16,METAL_DARK:17,BARREL:18,ROCK:19,GLOW_WARM:20,GLOW_CYAN:21,GLOW_RED:22,GLOW_SCREEN:23,SANDBAG:24,OLIVE_METAL:25,WHITE_PAINT:26,TIRE:27,WINDOW:28,ACCENT:29,SAND_DARK:30,TRIM:31},Xi=[null,{name:"Packed Sand",top:13215599,side:11701336,bottom:9400132,hp:45,vary:.06,debris:[13215599,11701336,10189391]},{name:"Paving",top:11183258,side:9408135,bottom:7829103,hp:65,vary:.045,debris:[11183258,9408135]},{name:"Asphalt",top:5791075,side:4869973,bottom:3948613,hp:55,vary:.04,debris:[5791075,4475472]},{name:"Dry Scrub",top:10065245,side:8944720,bottom:8154182,hp:30,vary:.07,debris:[10065245,8354378]},{name:"Sandstone",top:13344359,side:11896146,bottom:10383940,hp:48,vary:.055,debris:[13344359,11896146,9660995]},{name:"Weathered Stone",top:11173200,side:9989444,bottom:8740153,hp:52,vary:.065,debris:[11173200,9200704]},{name:"Concrete",top:11119524,side:9409684,bottom:7699324,hp:82,vary:.04,debris:[11119524,9409684,8094082]},{name:"Gunmetal Concrete",top:7239291,side:5989481,bottom:4870743,hp:92,vary:.035,debris:[7239291,5792102]},{name:"Terracotta Brick",top:11361601,side:9980981,bottom:8338732,hp:46,vary:.07,debris:[11361601,9783860,13666914]},{name:"Corrugated Roof",top:7110019,side:5662830,bottom:4609628,hp:78,vary:.045,debris:[7110019,5399658]},{name:"Teal Container",top:3114635,side:2585208,bottom:2054751,hp:130,vary:.035,debris:[3114635,2387058,1791323]},{name:"Coral Container",top:13262912,side:11817013,bottom:9321769,hp:130,vary:.035,debris:[13262912,11029041,9058855]},{name:"Mustard Container",top:14000960,side:12225588,bottom:9859111,hp:130,vary:.035,debris:[14000960,11765296,9267494]},{name:"Wood Crate",top:11697219,side:9461553,bottom:8015400,hp:30,vary:.07,debris:[11697219,9330225,13672550]},{name:"Olive Crate",top:8161106,side:6713922,bottom:5529654,hp:40,vary:.055,debris:[8161106,6582338,5200437]},{name:"Timber",top:10251584,side:8673844,bottom:7030825,hp:26,vary:.07,debris:[10251584,8213809]},{name:"Dark Steel",top:4147022,side:3291455,bottom:2567474,hp:75,vary:.035,debris:[4147022,3028283]},{name:"Fuel Barrel",top:13190961,side:10958631,bottom:8464669,hp:10,vary:.03,explosive:!0,debris:[13190961,14725701,8005147]},{name:"Mesa Rock",top:9335388,side:7954251,bottom:6441786,hp:0,vary:.07,debris:[9335388,7954251]},{name:"Work Lamp",top:16768405,side:16760424,bottom:14126398,glow:!0,hp:0},{name:"Cyan Strip",top:6485224,side:4119506,bottom:2930354,glow:!0,hp:0},{name:"Red Beacon",top:16734280,side:15746102,bottom:13578280,glow:!0,hp:0},{name:"Terminal Screen",top:6864639,side:4103403,bottom:2782649,glow:!0,hp:0},{name:"Sandbag",top:12888953,side:11112546,bottom:9139791,hp:32,vary:.065,debris:[12888953,10849375]},{name:"Olive Steel",top:6054973,side:4936755,bottom:4015659,hp:85,vary:.04,debris:[6054973,4673586]},{name:"Paint Marking",top:15393741,side:13748918,bottom:11577748,hp:40,vary:.03,debris:[15393741,13156780]},{name:"Rubber",top:2435115,side:1908770,bottom:1447962,hp:25,vary:.04,debris:[2435115,4738386]},{name:"Tinted Glass",top:3969957,side:3243662,bottom:2582649,hp:20,vary:.05,debris:[5879494,3111819,14087415]},{name:"Hazard Orange",top:16751679,side:14843176,bottom:12149276,hp:75,vary:.04,debris:[16751679,14646313]},{name:"Dark Sand",top:11701594,side:10123339,bottom:8479549,hp:45,vary:.06,debris:[11701594,9663047]},{name:"Trim Slate",top:5332321,side:4213326,bottom:3357760,hp:88,vary:.035,debris:[5332321,4015947]}],Q_=Xi.map(s=>s?{top:[(s.top>>16&255)/255,(s.top>>8&255)/255,(s.top&255)/255],side:[(s.side>>16&255)/255,(s.side>>8&255)/255,(s.side&255)/255],bottom:[(s.bottom>>16&255)/255,(s.bottom>>8&255)/255,(s.bottom&255)/255]}:null);function lo(s){let t=[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255],e=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);return[e(t[0]),e(t[1]),e(t[2])]}var se=Math.PI*2,Dn=Math.PI/180,ut=(s,t,e)=>s<t?t:s>e?e:s,ie=(s,t,e)=>s+(t-s)*e;var Ne=s=>(s=ut(s,0,1),s*s*(3-2*s));var _e=(s,t,e,i)=>ie(s,t,1-Math.exp(-e*i)),$=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s),Wh=(s,t)=>Math.floor($(s,t+1)),ln=s=>s[Math.floor(Math.random()*s.length)];function nr(s,t){let e=Math.imul(s|0,374761393)^Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function zl(s,t,e){let i=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function kl(s,t,e,i,n,r,a,o,l,c,h,u){let d=-1/0,f=1/0,x,_,m;if(Math.abs(i)<1e-9){if(s<a||s>c)return 1/0}else if(x=(a-s)/i,_=(c-s)/i,x>_&&(m=x,x=_,_=m),x>d&&(d=x),_<f&&(f=_),d>f)return 1/0;if(Math.abs(n)<1e-9){if(t<o||t>h)return 1/0}else if(x=(o-t)/n,_=(h-t)/n,x>_&&(m=x,x=_,_=m),x>d&&(d=x),_<f&&(f=_),d>f)return 1/0;if(Math.abs(r)<1e-9){if(e<l||e>u)return 1/0}else if(x=(l-e)/r,_=(u-e)/r,x>_&&(m=x,x=_,_=m),x>d&&(d=x),_<f&&(f=_),d>f)return 1/0;return f<0?1/0:d>=0?d:0}function co(s){s=Math.max(0,Math.floor(s));let t=Math.floor(s/60),e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function Hl(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,a=n*n*(3-2*n),o=r*r*(3-2*r),l=nr(e,i),c=nr(e+1,i),h=nr(e,i+1),u=nr(e+1,i+1);return ie(ie(l,c,a),ie(h,u,a),o)}var $e=80,ui=24,di=80,he=40,qe=16,Je=$e/qe,Xh=(s,t,e)=>(t*di+(e+he))*$e+(s+he),ho=(s,t,e)=>s>=-he&&s<$e-he&&e>=-he&&e<di-he&&t>=0&&t<ui,ym=[{n:[1,0,0],c:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],shade:.9,color:"side"},{n:[-1,0,0],c:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],shade:.86,color:"side"},{n:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1,color:"top"},{n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],shade:.58,color:"bottom"},{n:[0,0,1],c:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],shade:.92,color:"side"},{n:[0,0,-1],c:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],shade:.84,color:"side"}],vm=[.46,.65,.84,1],uo=Xi.map(s=>{if(!s)return null;let t=lo(s.top),e=lo(s.side),i=lo(s.bottom);return{top:t,side:e,bottom:i,vary:s.vary||.04,glow:!!s.glow,hp:s.hp||0,explosive:!!s.explosive}}),Mi=class{constructor(){let t=$e*ui*di;this.data=new Uint8Array(t),this.hp=new Int16Array(t),this.group=new Kt,this.group.name="voxel-world",this.solidMat=new oe({vertexColors:!0}),this.glowMat=new Re({vertexColors:!0,toneMapped:!1}),this.chunks=new Array(Je*Je).fill(null),this.glowChunks=new Array(Je*Je).fill(null),this.dirty=new Set,this.bulk=!1,this._buildNavBuffers()}_buildNavBuffers(){let t=$e*ui*di;this._g=new Float32Array(t),this._f=new Float32Array(t),this._parent=new Int32Array(t),this._seen=new Uint32Array(t),this._closed=new Uint32Array(t),this._stamp=0,this._heap=[]}get(t,e,i){return e<0?M.ROCK:e>=ui?0:t<-he||i<-he||t>=$e-he||i>=di-he?M.ROCK:this.data[(e*di+(i+he))*$e+(t+he)]}isSolid(t,e,i){return this.get(t,e,i)!==0}raw(t,e,i,n){if(!ho(t,e,i))return;let r=Xh(t,e,i);this.data[r]=n,this.hp[r]=n&&uo[n]?.hp||0}markDirty(t,e){if(this.bulk)return;let i=Math.floor((t+he)/qe),n=Math.floor((e+he)/qe),r=((t+he)%qe+qe)%qe,a=((e+he)%qe+qe)%qe,o=(l,c)=>{l>=0&&l<Je&&c>=0&&c<Je&&this.dirty.add(c*Je+l)};o(i,n),r===0?o(i-1,n):r===qe-1&&o(i+1,n),a===0?o(i,n-1):a===qe-1&&o(i,n+1)}set(t,e,i,n){ho(t,e,i)&&(this.raw(t,e,i,n),this.markDirty(t,i))}fill(t,e,i,n,r,a,o){t>n&&([t,n]=[n,t]),e>r&&([e,r]=[r,e]),i>a&&([i,a]=[a,i]);for(let l=e;l<=r;l++)for(let c=i;c<=a;c++)for(let h=t;h<=n;h++)this.raw(h,l,c,o)}clear(t,e,i,n,r,a){this.fill(t,e,i,n,r,a,0)}initMeshes(){this.disposeMeshes();for(let t=0;t<Je;t++)for(let e=0;e<Je;e++)this._rebuildChunk(t*Je+e)}disposeMeshes(){for(let t=0;t<Je*Je;t++)for(let e of[this.chunks,this.glowChunks]){let i=e[t];i&&(this.group.remove(i),i.geometry.dispose(),e[t]=null)}}flushDirty(){if(!this.dirty.size)return;let t=[...this.dirty];this.dirty.clear();for(let e of t)this._rebuildChunk(e)}_rebuildChunk(t){let e=t%Je,i=t/Je|0;for(let[n,r]of[[this.chunks,!1],[this.glowChunks,!0]]){let a=n[t];a&&(this.group.remove(a),a.geometry.dispose(),n[t]=null);let o=this._meshChunk(e,i,r);if(!o)continue;let l=new He;l.setAttribute("position",new Ee(o.pos,3)),l.setAttribute("color",new Ee(o.col,3)),l.setIndex(new Ee(o.idx,1)),l.computeVertexNormals(),l.computeBoundingSphere();let c=new $t(l,r?this.glowMat:this.solidMat);c.castShadow=!r,c.receiveShadow=!r,c.matrixAutoUpdate=!1,c.frustumCulled=!0,c.name=`chunk-${e}-${i}-${r?"glow":"solid"}`,this.group.add(c),n[t]=c}}_meshChunk(t,e,i){let n=[],r=[],a=[],o=t*qe-he,l=e*qe-he,c=o+qe,h=l+qe,u=(d,f,x)=>this.get(d,f,x)!==0?1:0;for(let d=0;d<ui;d++)for(let f=l;f<h;f++)for(let x=o;x<c;x++){let _=this.data[(d*di+(f+he))*$e+(x+he)];if(!_)continue;let m=uo[_];if(!!m.glow!==i)continue;let b=1+(zl(x,d,f)-.5)*2*m.vary;for(let T=0;T<6;T++){let S=ym[T],R=S.n;if(u(x+R[0],d+R[1],f+R[2]))continue;let A=n.length/3,D=m[S.color],U=R[0]!==0?1:0,g=R[2]!==0?1:2,y=[0,0,0,0];for(let w=0;w<4;w++){let N=S.c[w],L=S.shade*b;if(!i){let B=N[U]?1:-1,G=N[g]?1:-1,V=x+R[0],Z=d+R[1],k=f+R[2],it=[V,Z,k];it[U]+=B;let ot=[V,Z,k];ot[g]+=G;let xt=[V,Z,k];xt[U]+=B,xt[g]+=G;let lt=u(it[0],it[1],it[2]),mt=u(ot[0],ot[1],ot[2]),Dt=u(xt[0],xt[1],xt[2]);y[w]=lt&&mt?0:3-(lt+mt+Dt),L*=vm[y[w]]}if(n.push(x+N[0],d+N[1],f+N[2]),i){let B=.88+.12*(S.color==="top"?1:S.color==="bottom"?-.6:0);r.push(D[0]*B,D[1]*B,D[2]*B)}else r.push(D[0]*L,D[1]*L,D[2]*L)}i||y[0]+y[2]>y[1]+y[3]?a.push(A,A+1,A+2,A,A+2,A+3):a.push(A+1,A+2,A+3,A+1,A+3,A)}}return a.length?{pos:new Float32Array(n),col:new Float32Array(r),idx:new Uint32Array(a)}:null}raycast(t,e,i,n,r,a,o=120){let l=Math.floor(t),c=Math.floor(e),h=Math.floor(i),u=n>0?1:-1,d=r>0?1:-1,f=a>0?1:-1,x=n!==0?Math.abs(1/n):1e9,_=r!==0?Math.abs(1/r):1e9,m=a!==0?Math.abs(1/a):1e9,p=n!==0?(u>0?l+1-t:t-l)*x:1e9,b=r!==0?(d>0?c+1-e:e-c)*_:1e9,T=a!==0?(f>0?h+1-i:i-h)*m:1e9,S=0,R=[0,1,0],A=this.get(l,c,h);if(A)return{x:l,y:c,z:h,n:R,t:0,type:A,px:t,py:e,pz:i};for(let D=0;D<420;D++){if(p<b&&p<T?(l+=u,S=p,p+=x,R=[-u,0,0]):b<T?(c+=d,S=b,b+=_,R=[0,-d,0]):(h+=f,S=T,T+=m,R=[0,0,-f]),S>o)return null;let U=this.get(l,c,h);if(U)return{x:l,y:c,z:h,n:R,t:S,type:U,px:t+n*S,py:e+r*S,pz:i+a*S}}return null}losClear(t,e,i,n,r,a,o=.05){let l=n-t,c=r-e,h=a-i,u=Math.hypot(l,c,h);return u<1e-4?!0:!this.raycast(t,e,i,l/u,c/u,h/u,Math.max(0,u-o))}collides(t,e,i,n,r){let o=Math.floor(t-n+.001),l=Math.floor(t+n-.001),c=Math.floor(e+.001),h=Math.floor(e+r-.001),u=Math.floor(i-n+.001),d=Math.floor(i+n-.001);for(let f=c;f<=h;f++)for(let x=u;x<=d;x++)for(let _=o;_<=l;_++)if(this.get(_,f,x)!==0)return!0;return!1}floorAt(t,e){let i=Math.floor(t),n=Math.floor(e);for(let r=ui-1;r>=0;r--)if(this.get(i,r,n)!==0)return r+1;return 1}findStandY(t,e,i){let n=Math.floor(t),r=Math.floor(e),a=c=>this.get(n,c,r)===0&&this.get(n,c+1,r)===0,o=c=>this.get(n,c-1,r)!==0,l=[0,1,-1,2,-2,-3,-4];for(let c of l){let h=i+c;if(!(h<1||h>=ui-1)&&a(h)&&o(h))return h}return null}cellStandable(t,e,i){return e<1||e>=ui-1?!1:this.get(t,e,i)===0&&this.get(t,e+1,i)===0&&this.get(t,e-1,i)!==0}};function fo(s,t,e,i,n,r,a=!0){let o=!1,l=1,c=e.x*i;if(c!==0){let d=t.x+c;s.collides(d,t.y,t.z,n,r)?a&&e.y<=.15&&!s.collides(d,t.y+l,t.z,n,r)?(t.x=d,t.y+=l,e.y<0&&(e.y=0),o=!0):e.x=0:t.x=d}let h=e.z*i;if(h!==0){let d=t.z+h;s.collides(t.x,t.y,d,n,r)?a&&e.y<=.15&&!s.collides(t.x,t.y+l,d,n,r)?(t.z=d,t.y+=l,e.y<0&&(e.y=0),o=!0):e.z=0:t.z=d}let u=e.y*i;if(u!==0){let d=t.y,f=t.y+u;if(u<0)if(!s.collides(t.x,f,t.z,n,r))t.y=f;else{let x=f,_=d;for(let m=0;m<12;m++){let p=(x+_)*.5;s.collides(t.x,p,t.z,n,r)?x=p:_=p}t.y=_,e.y=0,o=!0}else if(!s.collides(t.x,f,t.z,n,r))t.y=f;else{let x=d,_=f;for(let m=0;m<12;m++){let p=(x+_)*.5;s.collides(t.x,p,t.z,n,r)?_=p:x=p}t.y=x,e.y=0}}return!o&&e.y<=0&&s.collides(t.x,t.y-.03,t.z,n,r)&&(o=!0,t.y=Math.round(t.y*1e3)/1e3,e.y<0&&(e.y=0)),o}var Vl=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]];Mi.prototype.standableCell=function(s,t,e){return t>=1&&t<ui-2&&this.get(s,t-1,e)!==0&&this.get(s,t,e)===0&&this.get(s,t+1,e)===0};Mi.prototype._stepY=function(s,t,e){if(this.get(s,e,t)===0&&this.get(s,e+1,t)===0){if(this.get(s,e-1,t)!==0)return e;for(let i=e-1;i>=e-5&&i>=1;i--)if(this.get(s,i,t)===0&&this.get(s,i+1,t)===0&&this.get(s,i-1,t)!==0)return i;return-1}return e+2<ui&&this.get(s,e,t)!==0&&this.get(s,e+1,t)===0&&this.get(s,e+2,t)===0?e+1:-1};Mi.prototype.standCellNear=function(s,t,e){let i=Math.floor(s),n=Math.floor(t);for(let r of[0,1,-1,2,-2,-3]){let a=e+r;if(this.standableCell(i,a,n))return{x:i,y:a,z:n}}return null};Mi.prototype.findPath=function(s,t,e,i,n,r,a=4500){this._stamp>4e9&&(this._seen.fill(0),this._closed.fill(0),this._stamp=0);let o=++this._stamp;if(!ho(s,t,e)||!ho(i,n,r))return null;let l=(w,N,L)=>(N*di+(L+he))*$e+(w+he),c=l(s,t,e),h=l(i,n,r);if(c===h)return[];let u=this._seen,d=this._closed,f=this._g,x=this._f,_=this._parent,m=this._heap;m.length=0;let p=i,b=r,T=(w,N,L)=>{let B=Math.abs(w-p),G=Math.abs(L-b);return Math.max(B,G)+.4142*Math.min(B,G)+Math.abs(N-n)*.6},S=(w,N)=>{m.push(w);let L=m.length-1;for(;L>0;){let B=L-1>>1;if(x[m[B]]<=N)break;let G=m[B];m[B]=m[L],m[L]=G,L=B}},R=()=>{let w=m[0],N=m.pop();if(m.length){m[0]=N;let L=0;for(;;){let B=L*2+1,G=B+1,V=L;if(B<m.length&&x[m[B]]<x[m[V]]&&(V=B),G<m.length&&x[m[G]]<x[m[V]]&&(V=G),V===L)break;let Z=m[V];m[V]=m[L],m[L]=Z,L=V}}return w};u[c]=o,f[c]=0,x[c]=T(s,t,e),_[c]=-1,S(c,x[c]);let A=0,D=!1;for(;m.length&&A<a;){let w=R();if(d[w]===o)continue;if(d[w]=o,w===h){D=!0;break}A++;let N=w%$e,L=(w/$e|0)%di,B=w/($e*di)|0,G=N-he,V=L-he,Z=B,k=f[w];for(let it=0;it<8;it++){let ot=Vl[it][0],xt=Vl[it][1],lt=G+ot,mt=V+xt;if(lt<-34||lt>34||mt<-34||mt>34)continue;if(ot!==0&&xt!==0){let yt=this._stepY(G+ot,V,Z),Ot=this._stepY(G,V+xt,Z);if(yt<0||Ot<0||Math.abs(yt-Z)>1||Math.abs(Ot-Z)>1)continue}let Dt=this._stepY(lt,mt,Z);if(Dt<1||Mm(Dt,Z)>1)continue;let Nt=l(lt,Dt,mt);if(d[Nt]===o)continue;let J=Vl[it][2]+Math.abs(Dt-Z)*.18,tt=k+J;(u[Nt]!==o||tt<f[Nt])&&(u[Nt]=o,f[Nt]=tt,_[Nt]=w,x[Nt]=tt+T(lt,Dt,mt),S(Nt,x[Nt]))}}if(!D)return null;let U=[],g=h,y=0;for(;g!==c&&g!==-1&&y++<2e3;){let w=g%$e,N=(g/$e|0)%di,L=g/($e*di)|0;U.push({x:w-he+.5,y:L,z:N-he+.5,cx:w-he,cy:L,cz:N-he}),g=_[g]}return U.reverse(),U};function Mm(s,t){return s-t>1?s-t:0}Mi.prototype.damageBlock=function(s,t,e,i){let n=this.get(s,t,e);if(!n)return{hit:!1,destroyed:!1};let r=uo[n],a=Xi[n];if(!r.hp)return{hit:!0,destroyed:!1,type:n,def:a,indestructible:!0};if(t<=0||Math.abs(s)>=35||Math.abs(e)>=35)return{hit:!0,destroyed:!1,type:n,def:a,indestructible:!0};let o=Xh(s,t,e);return this.hp[o]-=i,this.hp[o]<=0?(this.set(s,t,e,0),{hit:!0,destroyed:!0,type:n,explosive:r.explosive,def:a}):{hit:!0,destroyed:!1,type:n,def:a}};Mi.prototype.carveSphere=function(s,t,e,i,n=.22){let r=[],a=Math.max(-34,Math.floor(s-i)),o=Math.min(34,Math.ceil(s+i)),l=Math.max(1,Math.floor(t-i)),c=Math.min(ui-1,Math.ceil(t+i)),h=Math.max(-34,Math.floor(e-i)),u=Math.min(34,Math.ceil(e+i));for(let d=l;d<=c;d++)for(let f=h;f<=u;f++)for(let x=a;x<=o;x++){let _=this.get(x,d,f);if(!_)continue;let m=uo[_];!m.hp||Math.hypot(x+.5-s,d+.5-t,f+.5-e)>i*(1-n*zl(x,d,f))||(this.set(x,d,f,0),r.push({x,y:d,z:f,type:_,explosive:m.explosive,def:Xi[_]}))}return r};Mi.prototype.getTopMap=function(s=-36,t=36,e=-36,i=36){let n=t-s+1,r=i-e+1,a=new Uint8Array(n*r),o=new Uint8Array(n*r);for(let l=e;l<=i;l++)for(let c=s;c<=t;c++){let h=0,u=0;for(let f=ui-1;f>=0;f--){let x=this.get(c,f,l);if(x){h=f+1,u=x;break}}let d=(l-e)*n+(c-s);a[d]=u,o[d]=h}return{cols:n,rows:r,minX:s,minZ:e,topType:a,topY:o}};var qi={name:"DUSTLINE OUTPOST",sector:"SECTOR 07 // SAHEL PERIMETER",playerSpawn:{x:.5,y:1,z:30.5,yaw:0},playerSpawns:[{x:.5,y:1,z:30.5,yaw:0},{x:-3.5,y:1,z:31.5,yaw:0},{x:4.5,y:1,z:31.5,yaw:0}],enemySpawns:[{x:-32.5,y:1,z:-24.5,label:"WEST DEPOT"},{x:-19.5,y:1,z:-31.5,label:"GENERATOR"},{x:.5,y:1,z:-31.5,label:"NORTH GATE"},{x:16.5,y:1,z:-30.5,label:"RADIO YARD"},{x:32.5,y:1,z:-20.5,label:"EAST FLANK"},{x:32.5,y:1,z:18.5,label:"EAST ALLEY"},{x:20.5,y:1,z:32.5,label:"SOUTH-EAST"},{x:-20.5,y:1,z:32.5,label:"SOUTH-WEST"},{x:18.5,y:1,z:13.5,label:"MARKET"},{x:-24.5,y:1,z:13.5,label:"WEST YARD"}],waypoints:[{x:.5,y:1,z:22.5},{x:.5,y:1,z:8.5},{x:.5,y:1,z:-10.5},{x:.5,y:1,z:-19.5},{x:-11.5,y:1,z:5.5},{x:-20.5,y:1,z:13.5},{x:-24.5,y:1,z:7.5},{x:-19.5,y:1,z:-1.5},{x:-23.5,y:1,z:-9.5},{x:-10.5,y:1,z:-10.5},{x:13.5,y:1,z:-6.5},{x:11.5,y:1,z:-19.5},{x:19.5,y:1,z:15.5},{x:22.5,y:1,z:5.5},{x:35-1.5,y:1,z:-8.5},{x:-8.5,y:1,z:21.5},{x:8.5,y:1,z:19.5},{x:-17.5,y:1,z:22.5},{x:17.5,y:1,z:26.5},{x:.5,y:4,z:-25.5},{x:27.5,y:4,z:-29.5},{x:-23.5,y:7,z:-8.5},{x:21.5,y:6,z:-11.5},{x:-27.5,y:5,z:21.5}]};function Gl(s){s.bulk=!0,s.data.fill(0),s.hp.fill(0),s.pointLights=[],s.glows=[];let t=(g,y,w,N)=>s.raw(g,y,w,N),e=s.fill.bind(s),i=s.clear.bind(s),n=(g,y,w,N)=>t(g,y,w,N),r=(g,y,w,N,L,B,G)=>e(g,y,w,N,L,B,G),a=(g,y,w,N,L,B)=>{e(g,L,y,w,L,y,B),e(g,L,N,w,L,N,B),e(g,L,y,g,L,N,B),e(w,L,y,w,L,N,B)},o=(g,y,w,N,L,B)=>e(g,y,w,N,L,B,M.WINDOW),l=(g,y,w=1,N=1,L=M.CRATE_WOOD)=>{for(let B=0;B<w;B++)t(g,N+B,y,L)},c=(g,y,w=1)=>{t(g,w,y,M.BARREL),t(g,w+1,y,M.BARREL)},h=(g,y,w,N=M.GLOW_WARM)=>t(g,y,w,N),u=(g,y,w,N,L=2)=>e(g,1,y,w,L,N,M.SANDBAG),d=(g,y,w,N,L=2)=>e(g,1,y,w,L,N,M.CONCRETE);for(let g=-38;g<=38;g++)for(let y=-38;y<=38;y++){if(Math.abs(y)>=37||Math.abs(g)>=37){t(y,0,g,M.ROCK);continue}let w=Hl(y*.09+11,g*.09-4),N=Hl(y*.21-7,g*.21+19),L=M.SAND;w>.66?L=M.GRASS:w<.35&&(L=M.SAND_DARK),N>.82&&(L=M.SAND_DARK),t(y,0,g,L)}let f=(g,y,w,N,L)=>e(g,0,y,w,0,N,L);f(-34,-34,-32,34,M.PAVE),f(31,-34,34,34,M.PAVE),f(-34,-34,34,-30,M.PAVE),f(-34,31,34,34,M.PAVE),f(-12,-8,12,21,M.PAVE),f(13,9,31,12,M.PAVE),f(-32,9,-13,12,M.PAVE),f(-3,-22,3,34,M.ASPHALT),f(-11,21,11,33,M.PAVE),f(-3,21,3,34,M.ASPHALT),f(-30,-17,-16,-3,M.PAVE),f(15,-15,29,-2,M.PAVE),f(-30,18,-25,27,M.PAVE),f(25,24,29,28,M.PAVE),f(-28,-31,-23,-29,M.PAVE),f(-26,-1,-19,0,M.ACCENT),f(-15,-12,-14,-9,M.ACCENT),f(3,27,8,32,M.CONCRETE_DARK);for(let g=28;g<=31;g++)t(4,0,g,M.WHITE_PAINT),t(7,0,g,M.WHITE_PAINT);t(5,0,29,M.WHITE_PAINT),t(5,0,30,M.WHITE_PAINT),t(6,0,29,M.WHITE_PAINT),t(6,0,30,M.WHITE_PAINT),t(5,0,28,M.ACCENT),t(6,0,28,M.CONCRETE_DARK),t(5,0,31,M.CONCRETE_DARK),t(6,0,31,M.ACCENT);for(let g=1;g<=7;g++){let y=g===1?M.CONCRETE_DARK:g===7?M.SANDSTONE_DARK:M.SANDSTONE;e(-36,g,-36,36,g,-35,y),e(-36,g,35,36,g,36,y),e(-36,g,-36,-35,g,36,y),e(35,g,-36,36,g,36,y)}for(let g=-36;g<=36;g++){let y=M.SANDSTONE_DARK;(g&1)===0&&(t(g,8,-36,y),t(g,8,-35,M.SANDSTONE),t(g,8,35,M.SANDSTONE),t(g,8,36,y),t(-36,8,g,y),t(-35,8,g,M.SANDSTONE),t(35,8,g,M.SANDSTONE),t(36,8,g,y))}for(let[g,y]of[[-36,-36],[35,-36],[-36,35],[35,35]]){e(g,1,y,g+1,10,y+1,M.SANDSTONE_DARK),e(g,7,y,g+1,7,y+1,M.CONCRETE_DARK),e(g,11,y,g+1,11,y+1,M.SANDSTONE),t(g+(g<0?0:1),12,y+(y<0?0:1),M.GLOW_RED);let w=g<0?-34:34,N=y<0?-34:34;e(g<0?-36:35,1,y<0?-36:35,g<0?-35:36,8,y<0?-36:36,M.SANDSTONE_DARK),t(w,1,N,M.CONCRETE),t(w,2,N,M.CONCRETE_DARK)}let x=(g,y,w=M.CORAL,N=M.MUSTARD)=>{for(let L=4;L<=6;L++)t(g,L,y,L===5?N:w)};for(let g of[-22,-8,8,22])x(g,34),x(g,-34);for(let g of[-20,0,20])x(-34,g,M.TEAL,M.MUSTARD),x(34,g,M.CORAL,M.WHITE_PAINT);e(-6,1,-29,6,3,-23,M.CONCRETE),e(-6,1,-29,6,1,-23,M.CONCRETE_DARK),e(-2,1,-22,2,2,-22,M.CONCRETE),e(-2,1,-21,2,1,-21,M.CONCRETE),e(-6,4,-29,-6,4,-25,M.CONCRETE_DARK),e(6,4,-29,6,4,-25,M.CONCRETE_DARK),e(-5,4,-24,-3,4,-24,M.SANDBAG),e(3,4,-24,5,4,-24,M.SANDBAG),e(-1,4,-25,1,4,-25,M.SANDBAG),t(-5,4,-28,M.CRATE_OLIVE),t(5,4,-28,M.CRATE_WOOD),t(5,5,-28,M.CRATE_WOOD),e(6,4,-29,6,5,-29,M.METAL_DARK),t(6,6,-29,M.GLOW_RED);for(let g=-5;g<=5;g+=2)t(g,3,-23,M.ACCENT);e(-29,1,-32,-22,3,-28,M.SANDSTONE),e(-29,1,-32,-22,1,-28,M.SANDSTONE_DARK),i(-28,1,-31,-23,3,-29),i(-26,1,-28,-24,3,-28),o(-22,2,-30,-22,3,-29),o(-29,2,-31,-29,2,-30),e(-30,4,-33,-21,4,-27,M.ROOF),e(-30,4,-33,-21,4,-33,M.CONCRETE_DARK),e(-28,5,-31,-27,5,-30,M.METAL_DARK),e(-27,1,-31,-25,2,-31,M.METAL_DARK),t(-26,2,-31,M.GLOW_SCREEN),t(-25,1,-31,M.ACCENT),h(-25,3,-30,M.GLOW_WARM),s.pointLights.push({x:-25.5,y:2.6,z:-30.2,color:16758366,intensity:10,distance:7}),l(-20,-31,1,1,M.CRATE_WOOD),l(-19,-31,1,1,M.CRATE_OLIVE),c(-21,-29),e(23,1,-32,31,3,-27,M.CONCRETE),e(23,1,-32,31,1,-27,M.CONCRETE_DARK),e(26,1,-26,28,2,-26,M.CONCRETE),e(26,1,-25,28,1,-25,M.CONCRETE),e(23,4,-31,23,4,-28,M.SANDSTONE),e(31,4,-32,31,4,-28,M.SANDSTONE_DARK),e(25,4,-32,29,4,-32,M.SANDSTONE),e(24,4,-30,25,4,-30,M.SANDBAG),e(30,4,-30,30,6,-30,M.METAL_DARK),t(30,7,-30,M.GLOW_RED),t(26,4,-31,M.CRATE_OLIVE),t(27,4,-31,M.CRATE_OLIVE);for(let g=24;g<=30;g+=2)t(g,3,-27,M.ACCENT);e(14,1,-29,14,2,-26,M.CONCRETE),t(14,2,-29,M.ACCENT),t(14,2,-26,M.ACCENT),u(9,-24,12,-24,2),l(18,-31,2,1,M.CRATE_WOOD),l(19,-31,1,1,M.CRATE_WOOD),l(18,-30,1,1,M.CRATE_OLIVE),c(21,-30),c(21,-29),l(10,-28,1,1,M.CRATE_OLIVE),e(8,1,-33,8,2,-33,M.CONCRETE_DARK),t(8,3,-33,M.ACCENT),e(-8,1,-33,-8,2,-33,M.CONCRETE_DARK),t(-8,3,-33,M.ACCENT);let _=-31,m=-15,p=-18,b=-2;e(_,1,p,m,6,p,M.SANDSTONE),e(_,1,b,m,6,b,M.SANDSTONE),e(_,1,p,_,6,b,M.SANDSTONE),e(m,1,p,m,6,b,M.SANDSTONE),a(_,p,m,b,1,M.CONCRETE_DARK);for(let[g,y]of[[_,p],[m,p],[_,b],[m,b]])e(g-0,1,y,g,6,y,M.SANDSTONE_DARK);e(_,6,p,m,6,b,M.ROOF),a(_,p,m,b,6,M.CONCRETE_DARK),e(-27,6,-13,-23,6,-10,0),i(-15,1,-12,-15,4,-9),i(-26,1,-2,-19,4,-2),i(-31,1,-15,-31,3,-14);for(let g=-12;g<=-9;g++)t(-15,5,g,M.ACCENT);for(let g=-26;g<=-19;g++)t(g,5,-2,M.ACCENT);t(-31,4,-15,M.ACCENT),t(-31,4,-14,M.ACCENT),o(-28,3,-18,-26,4,-18),o(-21,3,-18,-19,4,-18),o(-15,3,-16,-15,4,-14),o(-15,3,-6,-15,4,-4),o(-29,3,-2,-28,4,-2),o(-17,3,-2,-16,4,-2),o(-31,3,-10,-31,4,-8);for(let[g,y]of[[-26,-12],[-20,-12],[-26,-6],[-20,-6]])e(g,1,y,g,5,y,M.CONCRETE_DARK);h(-28,5,-15,M.GLOW_WARM),h(-18,5,-10,M.GLOW_WARM),h(-24,5,-4,M.GLOW_WARM),h(-24,5,-15,M.GLOW_WARM),s.pointLights.push({x:-28.5,y:4.4,z:-14.5,color:16757854,intensity:20,distance:13}),s.pointLights.push({x:-18.5,y:4.4,z:-9.5,color:16757854,intensity:20,distance:13}),l(-29,-16,2,1,M.CRATE_WOOD),l(-28,-16,1),l(-29,-15,1),l(-29,-7,2,1,M.CRATE_OLIVE),l(-28,-7,2,1,M.CRATE_OLIVE),l(-23,-15,1,1,M.CRATE_WOOD),l(-22,-15,1,1,M.CRATE_WOOD),l(-18,-13,2,1,M.CRATE_WOOD),l(-29,-4,1,1,M.CRATE_WOOD),l(-28,-4,1,1,M.CRATE_WOOD),c(-30,-11),c(-30,-10),l(-22,-4,1,1,M.CRATE_OLIVE),e(-31,7,-18,-27,7,-18,M.SANDSTONE_DARK),e(-19,7,-18,-15,7,-18,M.SANDSTONE_DARK),e(-20,7,-17,-18,8,-15,M.CONCRETE_DARK),t(-18,8,-15,M.GLOW_CYAN),l(-28,-16,2,7,M.CRATE_WOOD),l(-27,-16,1,7,M.CRATE_OLIVE),e(-24,7,-3,-21,7,-3,M.SANDBAG),c(-16,7,-16),c(-30,7,-5);for(let g=0;g<6;g++){let y=3-g,w=2+g;e(-14,1,y,-12,w-1,y,g%2===0?M.CONCRETE:M.SANDSTONE)}t(-14,7,-2,M.ACCENT),t(-12,7,-2,M.ACCENT),l(-11,5,1,1,M.CRATE_WOOD);let T=14,S=30,R=-16,A=-1;e(T,1,R,S,4,R,M.SANDSTONE),e(T,1,A,S,4,A,M.SANDSTONE),e(T,1,R,T,4,A,M.SANDSTONE),e(S,1,R,S,4,A,M.SANDSTONE),a(T,R,S,A,1,M.SANDSTONE_DARK),a(T,R,S,A,4,M.BRICK),i(14,1,-10,14,3,-8),i(18,1,-1,21,3,-1),i(23,1,-16,25,3,-16),o(14,2,-14,14,3,-12),o(14,2,-6,14,3,-4),o(30,2,-12,30,3,-10),o(30,2,-6,30,3,-4),o(15,2,-1,16,3,-1),o(26,2,-1,28,3,-1),o(17,2,-16,19,3,-16),o(28,2,-16,29,3,-16),e(T,5,R,S,5,-8,M.ROOF),a(T,R,S,-8,5,M.CONCRETE_DARK);for(let g=0;g<5;g++){let y=-3-g,w=2+g;e(26,1,y,29,w-1,y,M.SANDSTONE_DARK)}e(T,6,R,T,8,-8,M.SANDSTONE),e(S,6,R,S,8,-8,M.SANDSTONE),e(T,6,R,S,8,R,M.SANDSTONE),a(T,R,S,-8,6,M.BRICK),i(14,7,-13,14,8,-11),i(20,7,-16,23,8,-16),o(30,7,-13,30,8,-11),e(T,6,-8,25,6,-8,M.SANDSTONE_DARK),t(T,6,-8,M.SANDSTONE),t(25,6,-8,M.SANDSTONE),e(19,6,-9,23,6,-9,M.SANDBAG),l(17,-13,2,6,M.CRATE_WOOD),l(18,-13,1,6,M.CRATE_OLIVE),c(29,6,-15),l(24,-5,1,1,M.CRATE_OLIVE),e(21,1,-14,21,2,-11,M.BRICK),l(16,-6,2,1,M.CRATE_WOOD),l(17,-6,1,1,M.CRATE_WOOD),l(16,-5,1,1,M.CRATE_OLIVE),l(25,-13,1,1,M.CRATE_OLIVE),h(22,4,-12,M.GLOW_WARM),s.pointLights.push({x:22.5,y:3.4,z:-11.5,color:16757854,intensity:14,distance:11}),u(11,-11,11,-8,2),l(12,-14,2,1,M.CRATE_OLIVE),c(12,-3),l(13,-3,1,1,M.CRATE_WOOD),l(32,-13,2,1,M.CRATE_WOOD),e(-31,1,17,-24,4,17,M.BRICK),e(-31,1,28,-24,4,28,M.BRICK),e(-31,1,17,-31,4,28,M.BRICK),e(-24,1,17,-24,4,28,M.BRICK),a(-31,17,-24,28,1,M.SANDSTONE_DARK),a(-31,17,-24,28,4,M.SANDSTONE),i(-24,1,20,-24,3,22),i(-29,1,17,-27,3,17),o(-29,2,28,-27,3,28),o(-31,2,20,-31,3,22),o(-26,2,17,-25,3,17),o(-24,2,25,-24,3,26),e(-31,4,17,-24,4,28,M.ROOF),a(-31,17,-24,28,4,M.CONCRETE_DARK),i(-29,4,24,-28,4,25),e(-30,1,26,-28,1,26,M.WOOD),h(-28,3,22,M.GLOW_WARM),s.pointLights.push({x:-27.5,y:2.8,z:21.5,color:16757854,intensity:13,distance:10}),l(-30,18,2,1,M.CRATE_OLIVE),l(-29,27,1,1,M.CRATE_WOOD),l(-25,27,1,1,M.CRATE_WOOD),e(-31,5,28,-24,5,28,M.SANDSTONE_DARK),e(-30,5,25,-29,5,26,M.CONCRETE_DARK),t(-29,5,25,M.GLOW_CYAN),e(-28,5,19,-26,5,19,M.SANDBAG),l(-25,27,1,5,M.CRATE_OLIVE);for(let g=0;g<4;g++){let y=26-g,w=2+g;e(-23,1,y,-21,w-1,y,g%2===0?M.CONCRETE:M.BRICK)}t(-21,5,23,M.ACCENT),e(24,1,23,30,4,23,M.CONCRETE),e(24,1,29,30,4,29,M.CONCRETE),e(24,1,23,24,4,29,M.CONCRETE),e(30,1,23,30,4,29,M.CONCRETE),a(24,23,30,29,1,M.CONCRETE_DARK),a(24,23,30,29,4,M.SANDSTONE_DARK),i(24,1,25,24,3,27),i(26,1,23,28,3,23),o(30,2,25,30,3,27),o(25,2,29,27,3,29),e(24,4,23,30,4,29,M.ROOF),a(24,23,30,29,4,M.CONCRETE_DARK),e(28,1,24,29,2,26,M.METAL_DARK),t(28,2,24,M.GLOW_SCREEN),t(29,1,26,M.ACCENT),h(26,3,26,M.GLOW_CYAN),s.pointLights.push({x:26.5,y:2.8,z:26.5,color:5564128,intensity:13,distance:10}),l(29,28,1,1,M.CRATE_OLIVE),l(28,28,1,1,M.CRATE_WOOD),e(28,5,25,29,6,26,M.CONCRETE_DARK),t(28,6,25,M.GLOW_RED),e(25,5,28,29,5,29,M.SANDSTONE_DARK),l(26,24,1,5,M.CRATE_WOOD),e(-3,1,-5,3,1,1,M.CONCRETE_DARK),e(-2,2,-4,2,3,0,M.CONCRETE),e(-2,2,-4,2,2,0,M.CONCRETE_DARK),e(-1,4,-3,1,9,-1,M.CONCRETE_DARK),t(0,7,-1,M.GLOW_CYAN),t(0,8,-1,M.GLOW_CYAN),t(0,7,-3,M.GLOW_CYAN),t(0,8,-3,M.GLOW_CYAN),t(-1,7,-2,M.GLOW_CYAN),t(1,7,-2,M.GLOW_CYAN),t(-1,5,-2,M.GLOW_SCREEN),t(1,5,-2,M.GLOW_SCREEN),e(-2,10,-4,2,10,0,M.CONCRETE),e(-2,11,-4,2,11,0,M.CONCRETE_DARK),t(0,12,-2,M.METAL_DARK),t(0,13,-2,M.METAL_DARK),t(0,14,-2,M.GLOW_RED);let D=(g,y,w,N,L,B,G="x0")=>{e(g,L,y,w,L+2,N,B);let V=L+2;if(G==="x0"||G==="x1"){let Z=G==="x0"?g:w;for(let k=L;k<=V;k++)t(Z,k,y,M.METAL_DARK),t(Z,k,N,M.METAL_DARK),(y+N)%2===0&&t(Z,k,y+N>>1,M.METAL_DARK),t(Z,k,y+1,k===L+1?M.ACCENT:B===M.CORAL?M.METAL_DARK:M.METAL_DARK)}else{let Z=G==="z0"?y:N;for(let k=L;k<=V;k++)t(g,k,Z,M.METAL_DARK),t(w,k,Z,M.METAL_DARK),(g+w)%2===0&&t(g+w>>1,k,Z,M.METAL_DARK),t(g+1,k,Z,k===L+1?M.ACCENT:B)}for(let[Z,k]of[[g,y],[g,N],[w,y],[w,N]])t(Z,V,k,M.METAL_DARK)};e(-13,1,14,-6,3,16,M.TEAL);for(let g=1;g<=3;g++)t(-13,g,14,M.METAL_DARK),t(-13,g,16,M.METAL_DARK),t(-13,g,15,M.METAL_DARK),t(-13,g,15,M.METAL_DARK);e(-13,4,10,-11,6,16,M.CORAL);for(let g=4;g<=6;g++)t(-13,g,10,M.METAL_DARK),t(-11,g,10,M.METAL_DARK),t(-12,g,10,g===5?M.ACCENT:M.METAL_DARK),t(-13,g,16,M.METAL_DARK),t(-11,g,16,M.METAL_DARK),t(-12,g,16,g===5?M.ACCENT:M.METAL_DARK);for(let[g,y]of[[-13,14],[-13,16],[-6,14],[-6,16]])t(g,3,y,M.METAL_DARK);e(7,1,7,9,3,13,M.MUSTARD);for(let g=1;g<=3;g++)t(7,g,13,M.METAL_DARK),t(9,g,13,M.METAL_DARK),t(8,g,13,g===2?M.ACCENT:M.METAL_DARK),t(7,g,7,M.METAL_DARK),t(9,g,7,M.METAL_DARK);l(-5,14,1,1,M.CRATE_WOOD),l(-5,15,2,1,M.CRATE_WOOD),t(-5,3,15,M.CRATE_OLIVE),l(10,8,1,1,M.CRATE_OLIVE),l(10,9,2,1,M.CRATE_OLIVE),l(10,13,1,1,M.CRATE_WOOD);for(let[g,y]of[[-22,8],[-22,11],[-18,8],[-18,11]])e(g,1,y,g,3,y,M.WOOD);for(let g=-23;g<=-17;g++)for(let y=7;y<=12;y++)t(g,4,y,g+y&1?M.CORAL:M.TEAL);e(-23,4,7,-23,4,12,M.METAL_DARK),l(-21,10,2,1,M.CRATE_WOOD),l(-20,10,1,1,M.CRATE_OLIVE),l(-19,9,2,1,M.CRATE_WOOD),c(-21,9);for(let[g,y]of[[17,7],[17,10],[21,7],[21,10]])e(g,1,y,g,3,y,M.WOOD);for(let g=16;g<=22;g++)for(let y=6;y<=11;y++)t(g,4,y,g+y&1?M.MUSTARD:M.CORAL);e(16,4,6,22,4,6,M.METAL_DARK),l(19,9,2,1,M.CRATE_OLIVE),l(20,9,1,1,M.CRATE_WOOD),l(18,8,1,1,M.CRATE_WOOD),c(20,8),h(-23,3,8,M.GLOW_WARM),h(16,3,8,M.GLOW_WARM),d(-9,4,-7,4,2),t(-9,2,4,M.ACCENT),t(-7,2,4,M.ACCENT),d(6,5,8,5,2),t(6,2,5,M.ACCENT),t(8,2,5,M.ACCENT),u(-6,8,-4,8,2),u(4,9,6,9,2),d(11,2,11,4,2),t(11,2,2,M.SANDSTONE),t(11,2,4,M.SANDSTONE),d(-12,-6,-10,-6,2),d(12,-8,12,-6,2),d(-2,11,2,11,1),u(8,17,11,17,2),u(-10,17,-7,17,2),l(12,15,2,1,M.CRATE_OLIVE),l(13,15,1,1,M.CRATE_WOOD),l(-4,18,1,1,M.CRATE_WOOD);let U=(g,y,w=1)=>{e(g,1,y,g+4,2,y+1,M.OLIVE_METAL);for(let Z of[g+1,g+3])for(let k of[y,y+1])t(Z,1,k,M.TIRE);let N=w>0?g+2:g,L=w>0?g+4:g+2;e(N,3,y,L,3,y+1,M.OLIVE_METAL);let B=w>0?g+4:g;t(B,3,y,M.WINDOW),t(B,3,y+1,M.WINDOW),t(N+1-(w>0?0:1),3,y,M.WINDOW);let G=w>0?g:g+4;t(G,2,y,M.METAL_DARK),t(G,2,y+1,M.METAL_DARK),t(G+(w>0?1:-1),2,y,M.ACCENT);let V=w>0?g:g+3;t(V,3,y,M.CRATE_WOOD),t(V+(w>0?1:-1),3,y+1,M.CRATE_OLIVE),t(B,1,y,M.GLOW_WARM),t(B,1,y+1,M.GLOW_WARM)};U(-13,27,1),U(11,29,-1),u(-9,25,-5,25,2),u(5,25,9,25,2),l(-11,23,2,1,M.CRATE_WOOD),l(-11,22,1,1,M.CRATE_OLIVE),l(10,23,1,1,M.CRATE_WOOD),c(10,22),d(-2,19,2,19,2),t(-2,2,19,M.ACCENT),t(2,2,19,M.ACCENT),t(0,2,19,M.ACCENT),l(-16,29,2,1,M.CRATE_OLIVE),l(-17,29,1,1,M.CRATE_OLIVE),u(-17,21,-14,21,2),c(-14,20),c(-13,20),l(-32,3,2,1,M.CRATE_WOOD),l(-33,3,1,1,M.CRATE_WOOD),c(-33,-7),c(-33,-6),u(-34,15,-34,17,2),l(-33,22,2,1,M.CRATE_OLIVE),l(-13,-14,2,1,M.CRATE_WOOD),l(-12,-14,1,1,M.CRATE_OLIVE),l(-13,-5,1,1,M.CRATE_OLIVE),c(-13,-4),l(32,3,2,1,M.CRATE_OLIVE),l(33,3,1,1,M.CRATE_WOOD),l(32,19,1,1,M.CRATE_WOOD),c(33,21),l(20,19,2,1,M.CRATE_WOOD),l(21,19,1,1,M.CRATE_OLIVE),d(24,17,24,20,2),t(24,2,17,M.ACCENT),u(27,14,29,14,2),c(18,24),l(19,24,1,1,M.CRATE_OLIVE),l(16,16,2,1,M.CRATE_WOOD),d(16,-21,19,-21,2),u(29,-21,31,-21,2),l(12,-22,2,1,M.CRATE_OLIVE),c(21,-22),c(22,-22),l(-11,20,1,1,M.CRATE_OLIVE),h(11,3,9,M.GLOW_WARM),c(4,-10),c(-4,6),c(13,10),c(-10,13),c(22,-7),c(-17,-20),s.bulk=!1,s.dirty.clear()}var cy=Math.PI/180,be=[{id:"ar",slot:1,name:"MK-7 CARBINE",short:"MK-7",cls:"ASSAULT RIFLE",tag:"BALANCED",desc:"Select-fire 5.56 carbine. Controllable climb, strong mid-range damage and the best all-round handling in the squad.",mode:"AUTO",rpm:655,damage:27,falloffStart:26,falloffEnd:62,falloffMin:.62,headMult:2,mag:30,reserve:150,reload:2.05,reloadEmpty:2.5,adsTime:.21,zoom:1.38,spreadHip:1.45,spreadAds:.2,moveSpread:1.15,jumpSpread:2.6,crouchSpread:.72,bloomPerShot:.27,bloomMax:2,bloomRecover:4.8,pellets:1,recoil:[[.55,.05],[.62,-.05],[.68,.11],[.6,.19],[.52,.3],[.58,.32],[.55,.17],[.6,-.1],[.62,-.27],[.57,-.29],[.54,-.15],[.6,.12],[.61,.27],[.56,.24],[.54,.09],[.59,-.08]],recoilRecover:8,switchTime:.36,moveMult:1,adsMoveMult:.64,kick:1,shake:.045,tracerColor:16765562,tracerWidth:.035,audio:"ar",sightY:.14,hipPos:[.275,-.24,-.54],hipRot:[.005,.055,-.032],adsPos:[0,-.142,-.62],stats:{damage:72,fireRate:70,range:78,handling:68,mag:66},icon:'<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M8 42h34l8-8h14v-5h22v5h70v6h16l26 2v10l-26 2h-14v-5h-42l-8 28h-20l5-30h-24l-8 20h-18l4-22H50l-12 10H20v14H8z"/><rect x="72" y="27" width="46" height="4" rx="1"/><rect x="166" y="57" width="40" height="9" rx="1"/></g><g fill="#ff8a2a"><rect x="88" y="29" width="10" height="2"/><rect x="104" y="29" width="10" height="2"/><rect x="184" y="36" width="20" height="3"/></g><g fill="none" stroke="currentColor" stroke-width="4"><rect x="108" y="33" width="28" height="16" rx="2"/></g></svg>'},{id:"smg",slot:2,name:"VXR-9 WASP",short:"VXR-9",cls:"SUBMACHINE GUN",tag:"CQC",desc:"Hair-trigger machine pistol in a compact frame. Blistering fire rate, rapid handling and heavy falloff past 30 metres.",mode:"AUTO",rpm:920,damage:20,falloffStart:11,falloffEnd:34,falloffMin:.5,headMult:1.8,mag:36,reserve:180,reload:1.75,reloadEmpty:2.15,adsTime:.16,zoom:1.28,spreadHip:1.15,spreadAds:.34,moveSpread:.72,jumpSpread:2,crouchSpread:.78,bloomPerShot:.2,bloomMax:2.2,bloomRecover:6.5,pellets:1,recoil:[[.4,.07],[.44,-.1],[.46,-.24],[.42,-.2],[.44,.04],[.47,.25],[.43,.27],[.41,.1],[.44,-.12],[.46,-.25],[.42,-.16],[.45,.12]],recoilRecover:9.5,switchTime:.28,moveMult:1.07,adsMoveMult:.76,kick:.82,shake:.032,tracerColor:9172223,tracerWidth:.028,audio:"smg",sightY:.142,hipPos:[.268,-.232,-.5],hipRot:[.005,.055,-.03],adsPos:[0,-.158,-.56],stats:{damage:54,fireRate:96,range:46,handling:94,mag:76},icon:'<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M22 40h18v-8h18v8h58v7h28l44 4v12l-44 4h-32l-6 28h-18l3-28h-22l-8 26h-16l5-28H40l-10 8v12H22z"/><rect x="74" y="30" width="42" height="5" rx="1"/><rect x="64" y="61" width="46" height="8" rx="1"/></g><g fill="#5fe7e0"><rect x="96" y="50" width="28" height="3"/><rect x="142" y="51" width="6" height="8"/><rect x="194" y="51" width="6" height="8"/><rect x="84" y="34" width="8" height="2"/></g><g fill="none" stroke="currentColor" stroke-width="4"><rect x="98" y="34" width="26" height="15" rx="2"/></g></svg>'},{id:"shotgun",slot:3,name:"M12 BREACHER",short:"M12",cls:"PUMP SHOTGUN",tag:"CLOSE RANGE",desc:"Twelve-gauge pump action. Nine-pellet spread deletes anything inside ten metres, but reach falls off sharply.",mode:"PUMP",rpm:70,damage:12,falloffStart:6,falloffEnd:21,falloffMin:.22,headMult:1.5,mag:6,reserve:36,reload:2.9,reloadEmpty:2.9,adsTime:.24,zoom:1.16,spreadHip:2.9,spreadAds:1.65,moveSpread:.5,jumpSpread:1.4,crouchSpread:.8,bloomPerShot:.8,bloomMax:2,bloomRecover:5,pellets:9,pelletSpread:1.5,recoil:[[3.3,.75],[3.5,-.85],[3.2,.6]],recoilRecover:6.5,switchTime:.46,moveMult:.96,adsMoveMult:.7,kick:1.9,shake:.18,tracerColor:16757611,tracerWidth:.024,audio:"shotgun",sightY:.1,hipPos:[.285,-.242,-.57],hipRot:[.005,.05,-.03],adsPos:[0,-.118,-.66],stats:{damage:92,fireRate:20,range:28,handling:56,mag:26},icon:'<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M14 42h30l8-6h34v-4h68l6 4h52v12h-52l-6 4h-40l-5 24h-19l4-25H70l-4 22H48l5-24H38l-12 12H14z"/><rect x="114" y="55" width="42" height="11" rx="2"/></g><g fill="#ff8a2a"><rect x="120" y="58" width="4" height="5"/><rect x="132" y="58" width="4" height="5"/><rect x="144" y="58" width="4" height="5"/><rect x="194" y="44" width="22" height="3"/></g><circle cx="216" cy="37" r="3" fill="currentColor"/></svg>'},{id:"sniper",slot:4,name:"LONGSHOT .50",short:"LONGSHOT",cls:"BOLT-ACTION SNIPER",tag:"LONG RANGE",desc:"Anti-materiel bolt rifle with a 4x optic. One shot to the chest, catastrophic to the head \u2014 punished hard at close range.",mode:"BOLT",rpm:42,damage:132,falloffStart:90,falloffEnd:140,falloffMin:.82,headMult:2.5,mag:5,reserve:25,reload:3.1,reloadEmpty:3.45,adsTime:.32,zoom:4,spreadHip:5.4,spreadAds:.035,moveSpread:3.2,jumpSpread:5.5,crouchSpread:.5,bloomPerShot:2.2,bloomMax:3.2,bloomRecover:2.6,pellets:1,recoil:[[5,1.25],[5.3,-1.05],[5.1,.85]],recoilRecover:4.2,switchTime:.56,moveMult:.9,adsMoveMult:.52,kick:2.3,shake:.3,tracerColor:16773828,tracerWidth:.04,audio:"sniper",sightY:.135,scope:!0,hipPos:[.3,-.242,-.6],hipRot:[.005,.05,-.028],adsPos:[0,-.142,-.52],stats:{damage:100,fireRate:10,range:100,handling:30,mag:16},icon:'<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M14 44h28l6-5h40v-5h26v5h91l6 3h41v9h-41l-6 3h-56l-4 22h-17l3-22h-36l-6 22H68l6-24H42l-8 8H14z"/><rect x="92" y="21" width="60" height="9" rx="3"/><rect x="86" y="19" width="10" height="13" rx="2"/><rect x="148" y="19" width="10" height="13" rx="2"/><rect x="110" y="30" width="5" height="9"/><rect x="130" y="30" width="5" height="9"/><rect x="161" y="54" width="5" height="24"/><rect x="190" y="54" width="5" height="24"/><rect x="186" y="66" width="52" height="4" rx="2"/></g><g fill="#5fe7e0"><circle cx="152" cy="25.5" r="2"/><rect x="88" y="37" width="11" height="2"/></g><g fill="#ff8a2a"><rect x="32" y="44" width="8" height="4"/></g></svg>'}],$h=Object.fromEntries(be.map(s=>[s.id,s])),Yh=Object.fromEntries(be.map(s=>[s.id,60/s.rpm])),hy=Object.fromEntries(be.map(s=>[s.id,s.reload]));var qh=new Map;function $i(s,t={}){let e=`${s}|${t.emissive||0}|${t.ei||1}|${t.opacity??1}`,i=qh.get(e);return i||(i=new oe({color:s,emissive:t.emissive||0,emissiveIntensity:t.ei||1,transparent:t.opacity!==void 0&&t.opacity<1,opacity:t.opacity??1,depthWrite:t.opacity===void 0}),qh.set(e,i)),i}var q={metal:2369838,metalMid:3423042,metalLight:5858156,polymer:2764596,polymerDark:1514013,tan:9666653,tanDark:7299142,olive:4937784,oliveDark:3621162,wood:9329203,woodLight:11565895,glove:1777442,gloveAccent:3818056,sleeve:5003836,sleeveCamo:6648400,rubber:1184790,brass:13146946,cyan:6285280,orange:16747050,red:16729144,lensCyan:5889511,glass:10149862};function Y(s,t,e,i,n,r,a,o,l={}){let c=new $t(new fe(t,e,i),typeof o=="number"?$i(o,l):o);return c.position.set(n,r,a),l.rot&&c.rotation.set(l.rot[0],l.rot[1],l.rot[2]),c.renderOrder=l.order||0,s.add(c),c}function Wl(s,t,e,i,n,r={}){let a=new I(...t),o=new I(...e),l=o.clone().sub(a),c=l.length(),h=new $t(new fe(i,i,c),$i(n,r));return h.position.copy(a).add(o).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new I(0,0,1),l.normalize()),s.add(h),h}function cn(s,t,e,i,n=!0){let r=[e[0]+(t>0?.05:-.045),e[1]-.025,e[2]+.075];if(Wl(s,i,r,.092,q.sleeve),n){let a=[(i[0]*2+r[0])/3,(i[1]*2+r[1])/3,(i[2]*2+r[2])/3];Y(s,.096,.035,.11,a[0],a[1],a[2],q.sleeveCamo,{rot:[.25,0,t*.2]})}Y(s,.094,.085,.115,e[0],e[1],e[2],q.glove,{rot:[.12,t*.1,0]}),Y(s,.098,.03,.06,e[0],e[1]+.03,e[2]-.02,q.gloveAccent)}function Sm(s){let t=new ni({map:s,color:16777215,transparent:!0,blending:Ze,depthTest:!1,depthWrite:!1}),e=new li(t);return e.visible=!1,e.renderOrder=50,e}function Em(s){let t=new Kt;s.add(t),Y(t,.085,.13,.3,0,-.025,.365,q.polymer),Y(t,.102,.172,.038,0,-.038,.525,q.rubber),Y(t,.07,.036,.17,0,.052,.36,q.tan),Y(t,.062,.026,.08,0,-.105,.33,q.metalMid),Y(s,.104,.132,.4,0,0,.035,q.metalMid),Y(s,.09,.062,.23,0,-.088,.065,q.metal),Y(s,.108,.022,.2,0,.012,.095,q.tan),Y(s,.11,.03,.04,0,-.012,.235,q.metal),Y(s,.012,.04,.07,.058,.02,.07,q.metalLight),Y(s,.02,.02,.055,0,.078,.165,q.metalLight),Y(s,.092,.098,.45,0,.006,-.4,q.tan),Y(s,.066,.026,.46,0,.066,-.4,q.metal),Y(s,.06,.018,.4,0,-.05,-.4,q.tanDark);for(let i of[-.24,-.36,-.48])Y(s,.098,.022,.075,0,-.015,i,q.tanDark),Y(s,.1,.014,.03,0,.018,i-.03,q.metalMid);Y(s,.05,.1,.06,0,-.1,-.37,q.polymer,{rot:[.25,0,0]}),Y(s,.034,.034,.35,0,.016,-.8,q.metalLight),Y(s,.058,.058,.11,0,.016,-.975,q.metal),Y(s,.044,.044,.022,0,.016,-1.038,q.metalMid),Y(s,.07,.068,.028,0,.016,-.74,q.metalMid),Y(s,.062,.155,.08,0,-.148,.135,q.polymer,{rot:[-.28,0,0]}),Y(s,.066,.05,.03,0,-.22,.11,q.tanDark,{rot:[-.28,0,0]}),Y(s,.024,.012,.1,0,-.11,.035,q.metal);let e=new Kt;return e.position.set(0,-.075,-.075),s.add(e),Y(e,.064,.215,.108,0,-.105,0,q.metalMid,{rot:[.16,0,0]}),Y(e,.07,.038,.114,0,-.15,.014,q.tan,{rot:[.16,0,0]}),Y(e,.058,.022,.1,0,-.225,.033,q.metal,{rot:[.16,0,0]}),Y(s,.09,.028,.15,0,.092,-.02,q.metal),Y(s,.014,.076,.042,-.04,.14,.034,q.metal),Y(s,.014,.076,.042,.04,.14,.034,q.metal),Y(s,.094,.014,.042,0,.18,.034,q.metal),Y(s,.072,.064,.01,0,.142,.044,$i(q.glass,{opacity:.18})),Y(s,.009,.009,.008,0,.142,.012,$i(q.red,{emissive:q.red,ei:3})),Y(s,.036,.024,.05,.052,.112,.03,q.metalMid),Y(s,.012,.02,.055,.086,.03,.14,q.orange),cn(s,1,[.012,-.165,.15],[.27,-.37,.58]),cn(s,-1,[-.018,-.082,-.38],[-.25,-.4,.22]),{muzzle:[0,.016,-1.07],mag:e,stock:t,sightLocal:[0,.142,.034]}}function bm(s){let t=new Kt;s.add(t),Y(t,.028,.028,.21,-.028,.052,.29,q.metal),Y(t,.028,.028,.21,-.028,-.045,.29,q.metal),Y(t,.07,.165,.036,-.028,.004,.4,q.rubber),Y(t,.035,.07,.035,0,0,.21,q.metalMid),Y(s,.102,.132,.38,0,.005,.03,q.polymer),Y(s,.086,.03,.345,0,.083,.01,q.metalMid),Y(s,.106,.03,.2,0,-.01,.05,q.metalMid),Y(s,.009,.028,.14,.055,.032,.03,q.cyan),Y(s,.009,.028,.14,-.055,.032,.03,q.cyan),Y(s,.05,.03,.06,0,.09,.19,q.metal),Y(s,.036,.05,.036,.064,.03,.12,q.metalLight),Y(s,.088,.09,.2,0,.004,-.26,q.metalMid),Y(s,.094,.024,.16,0,-.01,-.26,q.polymerDark),Y(s,.052,.052,.07,0,.008,-.39,q.metalLight),Y(s,.08,.08,.34,0,.008,-.59,q.metal),Y(s,.086,.086,.035,0,.008,-.43,q.cyan),Y(s,.086,.086,.03,0,.008,-.74,q.metalMid),Y(s,.062,.062,.025,0,.008,-.772,q.rubber),Y(s,.05,.095,.055,0,-.085,-.23,q.polymer,{rot:[-.3,0,0]}),Y(s,.062,.15,.078,0,-.148,.13,q.polymer,{rot:[-.27,0,0]}),Y(s,.068,.036,.082,0,-.21,.11,q.cyan,{rot:[-.27,0,0]});let e=new Kt;return e.position.set(0,-.068,-.04),s.add(e),Y(e,.058,.26,.095,0,-.125,0,q.metalMid,{rot:[.1,0,0]}),Y(e,.064,.032,.1,0,-.12,.006,q.cyan,{rot:[.1,0,0]}),Y(e,.064,.028,.1,0,-.258,.019,q.metal,{rot:[.1,0,0]}),Y(s,.09,.028,.13,0,.112,-.015,q.metal),Y(s,.016,.074,.045,-.036,.158,.028,q.metal),Y(s,.016,.074,.045,.036,.158,.028,q.metal),Y(s,.088,.014,.045,0,.196,.028,q.metal),Y(s,.062,.06,.01,0,.158,.038,$i(q.lensCyan,{opacity:.2})),Y(s,.02,.02,.008,0,.156,.004,$i(q.cyan,{emissive:q.cyan,ei:3})),cn(s,1,[.014,-.16,.145],[.26,-.36,.56]),cn(s,-1,[-.018,-.078,-.24],[-.23,-.38,.16]),{muzzle:[0,.008,-.8],mag:e,stock:t,sightLocal:[0,.158,.028]}}function Tm(s){let t=new Kt;s.add(t),Y(t,.086,.15,.35,0,-.04,.36,q.wood,{rot:[.07,0,0]}),Y(t,.092,.04,.2,0,.052,.33,q.woodLight,{rot:[.07,0,0]}),Y(t,.1,.178,.038,0,-.056,.545,q.rubber,{rot:[.07,0,0]}),Y(t,.088,.08,.065,0,-.035,.2,q.metalMid),Y(s,.112,.145,.42,0,0,.02,q.metalMid),Y(s,.118,.032,.25,0,.03,.03,q.metal),Y(s,.118,.028,.16,0,-.048,.02,q.orange),Y(s,.052,.018,.08,0,.083,.12,q.metal),Y(s,.078,.078,.8,0,.03,-.57,q.metalLight),Y(s,.034,.018,.8,0,.078,-.57,q.metalMid),Y(s,.062,.062,.63,0,-.048,-.48,q.metal),Y(s,.088,.088,.045,0,-.048,-.795,q.metalMid),Y(s,.092,.092,.04,0,.03,-.945,q.metalMid);for(let i of[-.28,-.4,-.52,-.64,-.76])Y(s,.084,.018,.055,0,.075,i,q.metal),Y(s,.084,.016,.045,0,.03,i-.02,q.metalMid);let e=new Kt;e.position.set(0,-.052,-.45),s.add(e),Y(e,.118,.105,.27,0,0,0,q.woodLight);for(let i of[-.09,-.03,.03,.09])Y(e,.124,.112,.022,0,0,i,q.wood);Y(e,.122,.085,.06,0,-.005,-.2,q.metal);for(let i=0;i<4;i++){let n=.06-i*.052;Y(s,.034,.052,.042,-.083,-.025,n,q.red),Y(s,.036,.016,.044,-.083,-.052,n,q.brass)}return Y(s,.014,.07,.24,-.066,-.025,0,q.metalMid),Y(s,.068,.155,.085,0,-.145,.15,q.wood,{rot:[-.32,0,0]}),Y(s,.072,.035,.088,0,-.215,.125,q.woodLight,{rot:[-.32,0,0]}),Y(s,.03,.032,.036,0,.102,-.925,q.orange),Y(s,.012,.014,.012,0,.122,-.925,$i(q.orange,{emissive:q.orange,ei:1.3})),Y(s,.058,.014,.022,0,.102,.1,q.metal),Y(s,.014,.04,.022,-.025,.118,.1,q.metal),Y(s,.014,.04,.022,.025,.118,.1,q.metal),cn(s,1,[.014,-.16,.165],[.27,-.36,.57]),cn(s,-1,[-.02,-.105,-.43],[-.25,-.4,.12]),{muzzle:[0,.03,-.99],pump:e,mag:e,stock:t,sightLocal:[0,.118,.1]}}function wm(s){let t=new Kt;s.add(t),Y(t,.08,.14,.38,0,-.032,.37,q.olive),Y(t,.086,.045,.22,0,.05,.33,q.oliveDark),Y(t,.064,.1,.08,0,-.105,.22,q.oliveDark,{rot:[-.25,0,0]}),Y(t,.096,.185,.04,0,-.042,.575,q.rubber),Y(t,.09,.03,.15,0,-.03,.48,q.orange),Y(s,.104,.13,.44,0,0,.03,q.metalMid),Y(s,.11,.026,.3,0,.075,.04,q.metal),Y(s,.11,.028,.17,0,-.038,.02,q.olive),Y(s,.04,.04,.95,0,.02,-.86,q.metalLight),Y(s,.065,.065,.26,0,.018,-.5,q.metalMid);for(let n of[-.42,-.5,-.58])Y(s,.07,.07,.022,0,.018,n,q.metal);Y(s,.086,.086,.17,0,.02,-1.34,q.metal);for(let n of[-1.3,-1.38])Y(s,.092,.022,.045,0,.02,n,q.polymerDark);Y(s,.066,.066,.03,0,.02,-1.44,q.rubber),Wl(s,[-.03,-.045,-.72],[-.075,-.095,-.34],.026,q.metal),Wl(s,[.03,-.045,-.72],[.075,-.095,-.34],.026,q.metal),Y(s,.075,.045,.05,0,-.04,-.72,q.metalMid),Y(s,.062,.15,.08,0,-.15,.15,q.polymer,{rot:[-.3,0,0]});let e=new Kt;e.position.set(0,-.07,-.06),s.add(e),Y(e,.068,.17,.115,0,-.08,0,q.metalMid),Y(e,.072,.03,.12,0,-.155,0,q.orange),Y(s,.074,.074,.38,0,.142,-.02,q.metal),Y(s,.118,.118,.095,0,.142,-.27,q.metalMid),Y(s,.1,.1,.085,0,.142,.205,q.metalMid),Y(s,.036,.056,.045,0,.092,-.12,q.metal),Y(s,.036,.056,.045,0,.092,.08,q.metal),Y(s,.03,.03,.06,0,.19,-.02,q.metalLight),Y(s,.03,.06,.03,.048,.142,-.02,q.metalLight),Y(s,.086,.086,.012,0,.142,-.321,$i(q.lensCyan,{emissive:q.lensCyan,ei:.55,opacity:.92})),Y(s,.07,.07,.012,0,.142,.25,$i(q.glass,{opacity:.25})),Y(s,.09,.09,.03,0,.142,-.225,q.orange);let i=new Kt;return i.position.set(.066,.032,.075),s.add(i),Y(i,.04,.03,.04,.04,0,0,q.metalLight),Y(i,.07,.024,.028,.1,0,0,q.metal),Y(i,.038,.038,.05,.14,0,0,q.metalMid),cn(s,1,[.014,-.165,.165],[.27,-.36,.58]),cn(s,-1,[-.02,-.085,-.42],[-.25,-.4,.16]),{muzzle:[0,.02,-1.47],mag:e,bolt:i,stock:t,sightLocal:[0,.142,.24]}}var Am={ar:Em,smg:bm,shotgun:Tm,sniper:wm};function Kh(s,t){let e=$h[s],i=new Kt;i.name=`viewmodel-${s}`;let n=new Kt;i.add(n);let r=Am[s](n),a=Sm(t);return a.position.set(r.muzzle[0],r.muzzle[1],r.muzzle[2]),a.scale.set(.26,.26,.26),n.add(a),i.visible=!1,{id:s,root:i,rig:n,def:e,flash:a,mag:r.mag||null,pump:r.pump||null,bolt:r.bolt||null,stock:r.stock||null,muzzle:r.muzzle,sightLocal:r.sightLocal,hipPos:new I(...e.hipPos),hipRot:new Le(...e.hipRot),adsPos:new I(...e.adsPos),adsRot:new Le(0,0,0)}}function Zh(s,t){let e=new Ae(58,t,.01,12),i=new En(13886190,3814445,1.45);s.add(i);let n=new Ri(16769725,2.7);n.position.set(-.7,1.2,.9),s.add(n);let r=new Ri(6479078,.85);r.position.set(1.2,.3,-.6),s.add(r);let a=new Ri(16751189,.55);return a.position.set(.8,-.4,-1),s.add(a),e}var po=class{constructor(){this.ctx=null,this.master=null,this.comp=null,this.noiseBuf=null,this.distCurve=null,this.volume=.72,this.ambientNodes=null,this.gunshipNodes=null,this._lastStep=0}init(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.comp=this.ctx.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.knee.value=20,this.comp.ratio.value=5,this.comp.attack.value=.003,this.comp.release.value=.22,this.master.connect(this.comp),this.comp.connect(this.ctx.destination);let e=this.ctx.sampleRate,i=e*2;this.noiseBuf=this.ctx.createBuffer(1,i,e);let n=this.noiseBuf.getChannelData(0);for(let o=0;o<i;o++)n[o]=Math.random()*2-1;let r=1024,a=new Float32Array(r);for(let o=0;o<r;o++){let l=o/(r-1)*2-1;a[o]=Math.tanh(l*2.2)}this.distCurve=a,this._buildAmbient()}resume(){this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.03)}get t(){return this.ctx?this.ctx.currentTime:0}get ready(){return!!(this.ctx&&this.master)}_chain(t,e){if(e){let i=this.ctx.createStereoPanner();i.pan.value=Math.max(-1,Math.min(1,e)),t.connect(i),i.connect(this.master)}else t.connect(this.master)}_gainEnv(t,e,i,n){let r=this.ctx.createGain();return r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(Math.max(3e-4,n),t+Math.max(.001,e)),r.gain.exponentialRampToValueAtTime(1e-4,t+Math.max(e+.005,i)),r}noise({dur:t=.15,vol:e=.4,type:i="bandpass",f0:n=1e3,f1:r=null,q:a=.8,delay:o=0,attack:l=.002,pan:c=0,dist:h=0,rate:u=1}={}){if(!this.ready)return;let d=this.ctx,f=d.currentTime+o,x=d.createBufferSource();x.buffer=this.noiseBuf,x.loop=!0,x.playbackRate.value=u;let _=d.createBiquadFilter();_.type=i,_.frequency.setValueAtTime(n,f),_.Q.value=a,r!==null&&_.frequency.exponentialRampToValueAtTime(Math.max(20,r),f+t);let m=this._gainEnv(f,l,t,e);if(x.connect(_),h>0){let p=d.createWaveShaper();p.curve=this.distCurve,p.oversample="2x";let b=d.createGain();b.gain.value=h*.7+.6,_.connect(b),b.connect(p),p.connect(m)}else _.connect(m);this._chain(m,c),x.start(f,Math.random()*1.5),x.stop(f+t+.05)}osc({type:t="sine",f0:e=440,f1:i=null,dur:n=.12,vol:r=.2,delay:a=0,attack:o=.003,pan:l=0,dist:c=0,curve:h="exp"}={}){if(!this.ready)return;let u=this.ctx,d=u.currentTime+a,f=u.createOscillator();f.type=t,f.frequency.setValueAtTime(e,d),i!==null&&(h==="exp"?f.frequency.exponentialRampToValueAtTime(Math.max(15,i),d+n):f.frequency.linearRampToValueAtTime(i,d+n));let x=this._gainEnv(d,o,n,r);if(c>0){let _=u.createWaveShaper();_.curve=this.distCurve,_.oversample="2x";let m=u.createGain();m.gain.value=c*.7+.6,f.connect(m),m.connect(_),_.connect(x)}else f.connect(x);this._chain(x,l),f.start(d),f.stop(d+n+.04)}_click(t,e=1100,i=.1,n=3){if(!this.ready)return;let r=this.ctx,a=r.currentTime+t,o=r.createBufferSource();o.buffer=this.noiseBuf;let l=r.createBiquadFilter();l.type="bandpass",l.frequency.value=e,l.Q.value=n;let c=r.createGain();c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(1e-4,a+.045),o.connect(l),l.connect(c),c.connect(this.master),o.start(a,Math.random()),o.stop(a+.07)}_thud(t,e=120,i=55,n=.25,r=.12){this.osc({type:"sine",f0:e,f1:i,dur:r,vol:n,delay:t}),this.noise({dur:r*.5,vol:n*.5,type:"lowpass",f0:500,f1:150,delay:t})}_buildAmbient(){if(!this.ready||this.ambientNodes)return;let t=this.ctx,e=t.createGain();e.gain.value=.55,e.connect(this.master);let i=t.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=300,n.Q.value=.4;let r=t.createGain();r.gain.value=.04,i.connect(n),n.connect(r),r.connect(e),i.start();let a=t.createOscillator();a.frequency.value=.11;let o=t.createGain();o.gain.value=.016,a.connect(o),o.connect(r.gain),a.start();let l=t.createGain();l.gain.value=.022;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=190,c.Q.value=1.2;for(let[h,u]of[[55,.6],[82.4,.3],[110.2,.15]]){let d=t.createOscillator();d.type="triangle",d.frequency.value=h;let f=t.createGain();f.gain.value=u,d.connect(f),f.connect(c),d.start()}c.connect(l),l.connect(e),this.ambientNodes={out:e,droneG:l}}playGun(t,e={}){if(!this.ready)return;let i=e.vol??1,n=e.pan||0,r=e.delay||0;t==="ar"?(this.noise({dur:.115,vol:.5*i,type:"bandpass",f0:1500,f1:420,q:.75,delay:r,pan:n,dist:.5}),this.noise({dur:.036,vol:.2*i,type:"highpass",f0:3200,delay:r,pan:n}),this.osc({type:"square",f0:155,f1:52,dur:.085,vol:.24*i,delay:r,pan:n,dist:.4}),this.osc({type:"sine",f0:92,f1:42,dur:.13,vol:.42*i,delay:r,pan:n}),this._click(r,2100,.1*i,2)):t==="smg"?(this.noise({dur:.075,vol:.34*i,type:"bandpass",f0:2300,f1:850,q:.9,delay:r,pan:n,dist:.45}),this.noise({dur:.025,vol:.16*i,type:"highpass",f0:3800,delay:r,pan:n}),this.osc({type:"square",f0:210,f1:88,dur:.055,vol:.15*i,delay:r,pan:n,dist:.3}),this.osc({type:"sine",f0:110,f1:58,dur:.085,vol:.25*i,delay:r,pan:n})):t==="shotgun"?(this.noise({dur:.36,vol:.75*i,type:"lowpass",f0:1700,f1:160,q:.6,delay:r,pan:n,dist:.9}),this.noise({dur:.12,vol:.34*i,type:"bandpass",f0:2600,f1:380,q:.7,delay:r,pan:n}),this.osc({type:"sine",f0:105,f1:32,dur:.34,vol:.62*i,delay:r,pan:n,dist:.25}),this.osc({type:"square",f0:128,f1:44,dur:.18,vol:.22*i,delay:r,pan:n,dist:.7}),this._click(r+.38,1250,.16*i,2.5),this._click(r+.5,900,.18*i,2.2),this._thud(r+.5,180,90,.1*i,.05)):t==="sniper"&&(this.noise({dur:.26,vol:.68*i,type:"highpass",f0:2100,f1:380,q:.6,delay:r,pan:n,dist:.8}),this.noise({dur:.4,vol:.55*i,type:"bandpass",f0:1e3,f1:220,q:.55,delay:r,pan:n,dist:.55}),this.osc({type:"sine",f0:135,f1:30,dur:.48,vol:.68*i,delay:r,pan:n,dist:.3}),this.osc({type:"square",f0:310,f1:55,dur:.07,vol:.25*i,delay:r,pan:n,dist:.6}),this.noise({dur:.45,vol:.17*i,type:"bandpass",f0:820,f1:300,q:.7,delay:r+.13,pan:n,dist:.2}),this._click(r+.46,950,.13*i,2.5),this._click(r+.62,1400,.12*i,3))}playDryFire(){this._click(0,1900,.1,4),this.osc({type:"square",f0:1200,f1:800,dur:.025,vol:.05})}playWeaponSwitch(){this.noise({dur:.11,vol:.11,type:"bandpass",f0:900,f1:1900,q:.8}),this._click(.12,1300,.11,2.5),this._thud(.12,190,110,.08,.05)}playReload(t,e,i=!1){if(!this.ready)return;let n=e;if(t==="shotgun"){for(let a=0;a<5;a++){let o=.1+a/5*(n*.72);this._click(o,1100+a%2*180,.13,3),this._thud(o+.02,190,105,.067,.05)}this._click(n*.88,900,.18,2.2),this._click(n*.94,1250,.18,2.5)}else t==="sniper"?(this._click(n*.08,1200,.13,3),this.noise({dur:.09,vol:.1,type:"bandpass",f0:1500,q:.8,delay:n*.16}),this._thud(n*.33,170,90,.12,.07),this._click(n*.42,1050,.15,2.8),this._click(n*.66,1550,.16,2.8),this._thud(n*.67,220,110,.12,.06),this._click(n*.84,1800,.15,3),this._click(n*.92,1400,.18,2.5)):(this._click(n*.04,1300,.12,3),this.noise({dur:.1,vol:.09,type:"bandpass",f0:1700,f1:1100,q:.8,delay:n*.12}),this._thud(n*.28,180,95,.11,.06),this._click(n*.66,1600,.16,2.8),this._thud(n*.67,220,110,.13,.06),this._click(n*.86,1250,.16,2.6),i&&this._click(n*.93,2e3,.13,3))}playEnemyShot(t,e=20,i=0){if(!this.ready)return;let n=Math.max(.07,Math.min(.48,.65/(1+e*.055)));t==="smg"||t==="scout"?(this.noise({dur:.07,vol:.32*n,type:"bandpass",f0:1700,f1:600,q:.9,pan:i,dist:.25}),this.osc({type:"sine",f0:125,f1:60,dur:.07,vol:.24*n,pan:i})):t==="shotgun"||t==="bruiser"?(this.noise({dur:.25,vol:.55*n,type:"lowpass",f0:1300,f1:180,q:.6,pan:i,dist:.6}),this.osc({type:"sine",f0:96,f1:38,dur:.22,vol:.42*n,pan:i})):t==="sniper"||t==="marksman"?(this.noise({dur:.3,vol:.55*n,type:"bandpass",f0:1500,f1:300,q:.6,pan:i,dist:.6}),this.osc({type:"sine",f0:120,f1:38,dur:.3,vol:.4*n,pan:i})):(this.noise({dur:.1,vol:.36*n,type:"bandpass",f0:1250,f1:420,q:.8,pan:i,dist:.35}),this.osc({type:"sine",f0:102,f1:48,dur:.1,vol:.3*n,pan:i}))}playFootstep(t=!1,e=!1){if(!this.ready)return;let i=this.ctx.currentTime;if(i-this._lastStep<.12)return;this._lastStep=i;let n=e?.06:t?.21:.14;this.noise({dur:.085,vol:n,type:"lowpass",f0:520,f1:130,q:.8}),this.noise({dur:.035,vol:n*.55,type:"highpass",f0:1900}),this.osc({type:"sine",f0:82,f1:52,dur:.075,vol:n*.85})}playJump(){this.noise({dur:.09,vol:.1,type:"bandpass",f0:520,f1:900,q:.6})}playLand(t=1){this._thud(0,95,45,.16*t,.12),this.noise({dur:.09,vol:.12*t,type:"lowpass",f0:480,f1:160})}playEquip(){this._click(0,1400,.12,2.5),this._thud(.02,170,95,.1,.06)}playGrenadeThrow(){this.noise({dur:.16,vol:.12,type:"bandpass",f0:700,f1:1500,q:.8}),this._thud(.04,200,130,.08,.05),this._click(.1,1700,.08,3)}playGrenadeBounce(t=.12){this._thud(0,260,120,t,.05),this._click(0,900,t*.6,2)}playHit(t=!1,e=!1){this.ready&&(t?(this.osc({type:"triangle",f0:2100,f1:1700,dur:.07,vol:.15}),this.osc({type:"sine",f0:3100,f1:2700,dur:.08,vol:.1,delay:.012}),this._click(0,4200,.13,4)):(this.osc({type:"square",f0:1500,f1:1050,dur:.032,vol:.09}),this._click(0,2600,.12,3)),e&&(this.osc({type:"triangle",f0:620,f1:880,dur:.07,vol:.15,delay:.055}),this.osc({type:"triangle",f0:880,f1:1320,dur:.11,vol:.13,delay:.115}),this._thud(.055,150,80,.18,.09)))}playPlayerHurt(){this.noise({dur:.14,vol:.26,type:"lowpass",f0:650,f1:160,q:.7}),this.osc({type:"sine",f0:150,f1:62,dur:.2,vol:.28}),this.noise({dur:.045,vol:.12,type:"highpass",f0:2400,delay:.02})}playShieldHit(){this.osc({type:"triangle",f0:900,f1:500,dur:.09,vol:.1})}playExplosion(t=8,e=0,i=1){if(!this.ready)return;let n=Math.max(.16,Math.min(1,1.15/(1+t*.045)*i)),r=Math.min(.35,t*.006);this.noise({dur:.85,vol:.8*n,type:"lowpass",f0:3400,f1:110,q:.5,delay:r,pan:e,dist:1}),this.noise({dur:.7,vol:.5*n,type:"bandpass",f0:1500,f1:180,q:.5,delay:r,pan:e,dist:.6}),this.osc({type:"sine",f0:88,f1:24,dur:1.05,vol:.85*n,delay:r,pan:e,dist:.4}),this.osc({type:"square",f0:64,f1:28,dur:.6,vol:.25*n,delay:r,pan:e,dist:.9}),this.noise({dur:.26,vol:.28*n,type:"highpass",f0:2800,delay:r,pan:e}),this.noise({dur:.95,vol:.24*n,type:"lowpass",f0:190,f1:75,delay:r+.12,pan:e})}playBounceCredit(){this._click(0,1700,.08,3)}playUavPing(){this.osc({type:"sine",f0:1320,f1:1320,dur:.2,vol:.12}),this.osc({type:"sine",f0:1760,f1:1760,dur:.16,vol:.08,delay:.06}),this.osc({type:"sine",f0:1320,f1:1320,dur:.22,vol:.07,delay:.42}),this.noise({dur:.45,vol:.06,type:"bandpass",f0:600,f1:2400,q:1.5})}startGunship(){if(!this.ready||this.gunshipNodes)return;let t=this.ctx,e=t.createGain();e.gain.value=1e-4,e.gain.linearRampToValueAtTime(.5,t.currentTime+1.2),e.connect(this.master);let i=t.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=180,n.Q.value=.7;let r=t.createGain();r.gain.value=.09,i.connect(n),n.connect(r),r.connect(e),i.start();let a=t.createOscillator();a.type="sawtooth",a.frequency.value=58;let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=220;let l=t.createGain();l.gain.value=.05,a.connect(o),o.connect(l),l.connect(e),a.start();let c=t.createOscillator();c.frequency.value=6.5;let h=t.createGain();h.gain.value=.014,c.connect(h),h.connect(r.gain),c.start(),this.gunshipNodes={out:e,src:i,o:a,lfo:c}}stopGunship(){if(!this.gunshipNodes)return;let{out:t,src:e,o:i,lfo:n}=this.gunshipNodes;this.gunshipNodes=null;let r=this.ctx.currentTime;t.gain.cancelScheduledValues(r),t.gain.setValueAtTime(Math.max(1e-4,t.gain.value),r),t.gain.exponentialRampToValueAtTime(1e-4,r+.8);try{e.stop(r+.9),i.stop(r+.9),n.stop(r+.9)}catch{}}playGunshipShot(t=20){if(!this.ready)return;let e=Math.max(.2,.7/(1+t*.02));this.noise({dur:.11,vol:.45*e,type:"bandpass",f0:1900,f1:600,q:.7,dist:.6}),this.osc({type:"sine",f0:150,f1:55,dur:.13,vol:.42*e,dist:.3})}playJetFlyby(t=2.2){this.ready&&(this.noise({dur:t,vol:.34,type:"bandpass",f0:240,f1:1900,q:.7,attack:t*.55}),this.noise({dur:t,vol:.16,type:"highpass",f0:1400,f1:400,attack:t*.45}),this.osc({type:"sawtooth",f0:76,f1:190,dur:t*.8,vol:.09,attack:t*.4}))}playSting(t="unlock"){if(!this.ready)return;let e=(i,n,r=.34,a=.1,o="triangle")=>{this.osc({type:o,f0:i,dur:r,vol:a,delay:n,attack:.02,dist:.15}),this.osc({type:o,f0:i*1.006,dur:r,vol:a*.55,delay:n+.008,attack:.025}),this.osc({type:"sine",f0:i/2,dur:r,vol:a*.5,delay:n,attack:.02})};t==="unlock"?(this.noise({dur:.5,vol:.09,type:"bandpass",f0:500,f1:3e3,q:1.2,attack:.2}),e(293.66,0,.24),e(440,.09,.26),e(587.33,.18,.3),e(880,.28,.55,.12,"sawtooth"),this.osc({type:"sine",f0:1760,dur:.5,vol:.045,delay:.28})):t==="uav"?(e(659.25,0,.16,.08),e(880,.09,.16,.08),e(1318.5,.18,.42,.09),this.playUavPing()):t==="airstrike"?(e(146.83,0,.5,.12,"sawtooth"),e(185,.04,.5,.08,"sawtooth"),e(220,.1,.75,.11,"sawtooth"),this.noise({dur:.9,vol:.12,type:"bandpass",f0:300,f1:1800,q:.8,attack:.5})):t==="gunship"?(e(110,0,.55,.15,"sawtooth"),e(164.81,.12,.55,.11,"sawtooth"),e(220,.24,.6,.12,"sawtooth"),e(329.63,.38,1,.14,"sawtooth"),this.osc({type:"sine",f0:55,dur:1.1,vol:.2,delay:.2})):t==="victory"?(e(293.66,0,.3,.1),e(369.99,.14,.3,.1),e(440,.28,.3,.1),e(587.33,.42,.9,.14,"sawtooth"),e(739.99,.42,.9,.07,"triangle")):t==="defeat"?(e(220,0,.45,.12,"sawtooth"),e(196,.24,.45,.11,"sawtooth"),e(146.83,.48,1.1,.14,"sawtooth")):t==="wave"?(this.osc({type:"sawtooth",f0:98,f1:98,dur:1,vol:.1,attack:.12,dist:.2}),this.osc({type:"sawtooth",f0:146.8,f1:146.8,dur:1,vol:.07,attack:.12,delay:.02}),this.osc({type:"sine",f0:49,dur:1.1,vol:.17,attack:.1})):t==="waveClear"?(e(392,0,.2,.085),e(523.25,.11,.2,.085),e(659.25,.22,.45,.1)):t==="redeploy"&&(e(246.94,0,.2,.08),e(369.99,.1,.2,.08),e(493.88,.2,.4,.09))}playDeath(){this.ready&&(this.osc({type:"sine",f0:120,f1:32,dur:1.2,vol:.4}),this.noise({dur:1.1,vol:.22,type:"lowpass",f0:900,f1:90,q:.6}),this.osc({type:"sawtooth",f0:180,f1:60,dur:.8,vol:.08,dist:.3}))}uiHover(){this._click(0,1500,.035,4)}uiClick(){this.osc({type:"triangle",f0:660,f1:990,dur:.055,vol:.07}),this._click(0,2200,.06,3)}uiBack(){this.osc({type:"triangle",f0:700,f1:460,dur:.065,vol:.06})}uiDeploy(){this._thud(0,110,48,.22,.18),this._click(.02,1300,.12,2.5),this.osc({type:"sawtooth",f0:110,f1:165,dur:.25,vol:.07,delay:.05,dist:.2})}};function sr(s){let t=document.createElement("canvas");return t.width=t.height=s,t}function Jh(){let s=sr(128);{let a=s.getContext("2d");a.translate(64,64);let o=a.createRadialGradient(0,0,2,0,0,62);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.18,"rgba(255,240,170,0.98)"),o.addColorStop(.42,"rgba(255,160,55,0.72)"),o.addColorStop(1,"rgba(255,90,10,0)");for(let l=0;l<7;l++){a.save(),a.rotate(l/7*se+$(-.25,.25));let c=l%2===0?$(54,63):$(30,46),h=a.createLinearGradient(0,0,c,0);h.addColorStop(0,"rgba(255,255,235,0.98)"),h.addColorStop(.45,"rgba(255,190,80,0.8)"),h.addColorStop(1,"rgba(255,110,20,0)"),a.fillStyle=h,a.beginPath(),a.moveTo(4,-$(5,9)),a.lineTo(c,0),a.lineTo(4,$(5,9)),a.closePath(),a.fill(),a.restore()}a.fillStyle=o,a.beginPath(),a.arc(0,0,60,0,se),a.fill(),a.fillStyle="rgba(255,255,245,1)",a.beginPath(),a.arc(0,0,12,0,se),a.fill()}let t=sr(128);{let a=t.getContext("2d"),o=a.createRadialGradient(64,64,2,64,64,62);o.addColorStop(0,"rgba(255,250,225,1)"),o.addColorStop(.22,"rgba(255,205,110,0.9)"),o.addColorStop(.55,"rgba(255,130,45,0.35)"),o.addColorStop(1,"rgba(255,90,20,0)"),a.fillStyle=o,a.fillRect(0,0,128,128)}let e=sr(128);{let a=e.getContext("2d");for(let o=0;o<16;o++){let l=64+$(-26,26),c=64+$(-26,26),h=$(18,38),u=a.createRadialGradient(l,c,1,l,c,h);u.addColorStop(0,"rgba(255,255,255,0.20)"),u.addColorStop(.55,"rgba(255,255,255,0.12)"),u.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=u,a.beginPath(),a.arc(l,c,h,0,se),a.fill()}}let i=sr(64);{let a=i.getContext("2d");a.translate(32,32);let o=a.createRadialGradient(0,0,0,0,0,28);o.addColorStop(0,"rgba(8,8,8,1)"),o.addColorStop(.28,"rgba(18,14,10,0.95)"),o.addColorStop(.55,"rgba(60,45,32,0.55)"),o.addColorStop(1,"rgba(60,45,32,0)"),a.fillStyle=o,a.beginPath(),a.arc(0,0,28,0,se),a.fill(),a.strokeStyle="rgba(15,12,10,0.8)",a.lineWidth=1.6;for(let l=0;l<6;l++)a.save(),a.rotate(l*se/6+$(-.3,.3)),a.beginPath(),a.moveTo(5,0),a.lineTo($(12,22),$(-3,3)),a.stroke(),a.restore();a.fillStyle="rgba(255,220,160,0.16)",a.beginPath(),a.arc(-5,-5,14,0,se),a.fill()}let n=sr(128);{let a=n.getContext("2d");a.translate(64,64);let o=a.createRadialGradient(0,0,4,0,0,62);o.addColorStop(0,"rgba(8,7,6,0.9)"),o.addColorStop(.35,"rgba(18,14,11,0.72)"),o.addColorStop(.7,"rgba(30,22,16,0.3)"),o.addColorStop(1,"rgba(30,22,16,0)"),a.fillStyle=o,a.beginPath(),a.arc(0,0,62,0,se),a.fill();for(let l=0;l<26;l++)a.save(),a.rotate($(0,se)),a.fillStyle=`rgba(10,8,7,${$(.15,.5)})`,a.beginPath(),a.ellipse($(18,58),0,$(4,16),$(2,6),0,0,se),a.fill(),a.restore()}let r=a=>{let o=new Vs(a);return o.colorSpace=Oe,o.needsUpdate=!0,o};return{flash:r(s),glow:r(t),smoke:r(e),decal:r(i),scorch:r(n)}}var mo=class{constructor(t,e,i){this.scene=t,this.world=e,this.tex=i,this.time=0;let n=new fe(1,1,1);this.debrisMax=360,this.debrisMesh=new ss(n,new oe({color:16777215}),this.debrisMax),this.debrisMesh.instanceMatrix.setUsage(eo),this.debrisMesh.frustumCulled=!1,this.debrisMesh.castShadow=!1,t.add(this.debrisMesh),this.debris=[];let r=new te().makeScale(0,0,0);for(let l=0;l<this.debrisMax;l++)this.debris.push({alive:!1,pos:new I,vel:new I,rot:new Le,rv:new I,size:.1,life:0,maxLife:1,floor:1,color:new Ft}),this.debrisMesh.setMatrixAt(l,r),this.debrisMesh.setColorAt(l,new Ft(1,1,1));this.debrisCursor=0,this.sparkMax=180,this.sparkMesh=new ss(n,new Re({color:16777215,blending:Ze,transparent:!0,depthWrite:!1,toneMapped:!1}),this.sparkMax),this.sparkMesh.instanceMatrix.setUsage(eo),this.sparkMesh.frustumCulled=!1,t.add(this.sparkMesh),this.sparks=[];for(let l=0;l<this.sparkMax;l++)this.sparks.push({alive:!1,pos:new I,vel:new I,size:.05,life:0,maxLife:.4,color:new Ft,floor:1,stretch:1}),this.sparkMesh.setMatrixAt(l,r),this.sparkMesh.setColorAt(l,new Ft(1,1,1));this.sparkCursor=0,this.smokeMax=34,this.smokes=[];for(let l=0;l<this.smokeMax;l++){let c=new ni({map:i.smoke,transparent:!0,depthWrite:!1,opacity:0,color:9075564}),h=new li(c);h.visible=!1,t.add(h),this.smokes.push({sprite:h,alive:!1,vel:new I,life:0,maxLife:1,size0:1,size1:2,op0:.5,spin:0,rot:0})}this.smokeCursor=0,this.tracerMax=36,this.tracers=[];for(let l=0;l<this.tracerMax;l++){let c=new Re({color:16777215,transparent:!0,opacity:1,blending:Ze,depthWrite:!1,toneMapped:!1}),h=new $t(n,c);h.visible=!1,h.frustumCulled=!1,t.add(h),this.tracers.push({mesh:h,alive:!1,from:new I,to:new I,t:0,dur:.1,width:.03,trail:.32,color:new Ft})}this.tracerCursor=0;let a=new Mn(1,1);this.decalMax=80,this.decals=[],this.decalCursor=0;for(let l=0;l<this.decalMax;l++){let c=new $t(a,new Re({map:i.decal,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,opacity:.95}));c.visible=!1,t.add(c),this.decals.push(c)}this.scorchPool=[];for(let l=0;l<12;l++){let c=new $t(a,new Re({map:i.scorch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,opacity:0}));c.visible=!1,t.add(c),this.scorchPool.push(c)}this.scorchCursor=0,this.flashes=[];for(let l=0;l<8;l++){let c=new ni({map:i.glow,color:16767136,transparent:!0,opacity:0,blending:Ze,depthWrite:!1,depthTest:!1}),h=new li(c);h.visible=!1,h.renderOrder=20,t.add(h),this.flashes.push({sprite:h,alive:!1,life:0,maxLife:.25,s0:1,s1:7})}this.rings=[];let o=new Xs(.82,1,48);for(let l=0;l<6;l++){let c=new $t(o,new Re({color:16767392,transparent:!0,opacity:0,blending:Ze,depthWrite:!1,side:ci}));c.rotation.x=-Math.PI/2,c.visible=!1,t.add(c),this.rings.push({mesh:c,alive:!1,life:0,maxLife:.4,r0:.5,r1:6})}this.light=new bn(16756821,0,26,1.6),t.add(this.light),this.lightLife=0,this.lightMax=0,this.lightPeak=0}reset(){let t=new te().makeScale(0,0,0);for(let e=0;e<this.debrisMax;e++)this.debris[e].alive=!1,this.debrisMesh.setMatrixAt(e,t);for(let e=0;e<this.sparkMax;e++)this.sparks[e].alive=!1,this.sparkMesh.setMatrixAt(e,t);this.debrisMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceMatrix.needsUpdate=!0;for(let e of this.smokes)e.alive=!1,e.sprite.visible=!1;for(let e of this.tracers)e.alive=!1,e.mesh.visible=!1;for(let e of this.decals)e.visible=!1;for(let e of this.scorchPool)e.visible=!1,e.material.opacity=0;for(let e of this.flashes)e.alive=!1,e.sprite.visible=!1;for(let e of this.rings)e.alive=!1,e.mesh.visible=!1;this.light.intensity=0,this.lightLife=0}spawnDebris(t,e,i,n={}){let r=n.speed??3.6,a=n.up??2.4,o=n.sizeMin??.055,l=n.sizeMax??.14,c=n.lifeMin??.7,h=n.lifeMax??1.5,u=n.dir||null,d=n.spread??.9;for(let f=0;f<e;f++){let x=0,_=null;for(;x++<12;){let S=this.debris[this.debrisCursor];if(this.debrisCursor=(this.debrisCursor+1)%this.debrisMax,!S.alive){_=S;break}}_||(_=this.debris[this.debrisCursor],this.debrisCursor=(this.debrisCursor+1)%this.debrisMax),_.alive=!0,_.pos.set(t.x+$(-.12,.12),t.y+$(-.08,.12),t.z+$(-.12,.12));let m=$(-1,1)*d,p=$(.15,1)*d,b=$(-1,1)*d;u&&(m+=u.x*.9,p+=Math.max(-.3,u.y*.6),b+=u.z*.9);let T=$(r*.45,r);_.vel.set(m*T,p*T*.75+a*$(.35,1),b*T),_.size=$(o,l),_.life=_.maxLife=$(c,h),_.rot.set($(se),$(se),$(se)),_.rv.set($(-9,9),$(-9,9),$(-9,9)),_.floor=(n.floor??this.world.floorAt(_.pos.x,_.pos.z))+_.size*.5,_.color.set(ln(i))}}spawnSparks(t,e,i={}){let n=i.color??16761451,r=i.speed??6,a=i.life??.34,o=i.size??.055,l=i.dir||null,c=i.gravity??10;for(let h=0;h<e;h++){let u=0,d=null;for(;u++<10;){let _=this.sparks[this.sparkCursor];if(this.sparkCursor=(this.sparkCursor+1)%this.sparkMax,!_.alive){d=_;break}}d||(d=this.sparks[this.sparkCursor],this.sparkCursor=(this.sparkCursor+1)%this.sparkMax),d.alive=!0,d.pos.set(t.x,t.y,t.z);let f=new I($(-1,1),$(-1,1),$(-1,1)).normalize();l&&f.multiplyScalar(.75).addScaledVector(l,$(.5,1.2)).normalize();let x=$(r*.35,r);d.vel.copy(f).multiplyScalar(x),d.life=d.maxLife=$(a*.55,a*1.25),d.size=$(o*.6,o*1.3),d.gravity=c,d.color.set(n),d.stretch=$(1.5,3.2)}}spawnSmoke(t,e={}){let i=this.smokes[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.smokeMax,i.alive=!0,i.life=i.maxLife=e.life??$(1.4,2.6),i.sprite.position.copy(t),i.sprite.visible=!0,i.vel.set($(-1,1)*(e.spread??.4),e.rise??$(.4,1.1),$(-1,1)*(e.spread??.4)),i.size0=e.size0??.5,i.size1=e.size1??$(1.8,3.2),i.op0=e.opacity??$(.25,.45),i.rot=$(se),i.spin=$(-.5,.5),i.sprite.material.color.set(e.color??8022619),i.sprite.material.rotation=i.rot,i.sprite.material.opacity=i.op0,i.sprite.scale.setScalar(i.size0)}spawnTracer(t,e,i=16765562,n=.035,r=.1){let a=e.x-t.x,o=e.y-t.y,l=e.z-t.z,c=Math.hypot(a,o,l);if(c<.6)return;let h=this.tracers[this.tracerCursor];this.tracerCursor=(this.tracerCursor+1)%this.tracerMax,h.alive=!0,h.from.copy(t),h.to.copy(e),h.t=0,h.dur=Math.min(r*Math.max(1,c/35),.22),h.width=n,h.trail=.28,h.mesh.material.color.set(i),h.mesh.visible=!0}bulletImpact(t,e,i){let n=Xi[i],r=new I(t.px,t.py,t.pz),a=new I(t.n[0],t.n[1],t.n[2]),o=this.decals[this.decalCursor];this.decalCursor=(this.decalCursor+1)%this.decalMax,o.visible=!0,o.position.copy(r).addScaledVector(a,.015),o.lookAt(r.clone().add(a)),o.rotateZ($(se)),o.scale.setScalar($(.13,.23));let l=n?.debris||[10128506,7103319],c=Math.abs(a.y)<.6;this.spawnDebris(r,i===14||i===15||i===24?4:3,l,{speed:2.6,up:1.2,sizeMin:.035,sizeMax:.085,lifeMin:.45,lifeMax:.95,dir:a,spread:.55}),this.spawnSparks(r,2,{color:16764805,speed:4.5,life:.22,size:.04,dir:a}),Math.random()<.42&&this.spawnSmoke(r,{life:$(.5,.9),size0:.18,size1:$(.5,.9),opacity:$(.16,.28),rise:.25,color:11049088,spread:.15})}enemyHit(t,e,i){let n=i==="head"?[14136455,4082230,16765562]:[7042124,3950130,12866362];this.spawnDebris(t,i==="head"?5:3,n,{speed:3.2,up:1.3,sizeMin:.04,sizeMax:.09,lifeMin:.4,lifeMax:.85,dir:e?new I(-e.x,.3,-e.z):null,spread:.5}),this.spawnSparks(t,2,{color:16757611,speed:3.2,life:.2,size:.04})}explosion(t,e=5,i={}){let n=new I(t.x,t.y,t.z),r=this.flashes.find(l=>!l.alive)||this.flashes[0];r.alive=!0,r.life=r.maxLife=.24,r.s0=e*.42,r.s1=e*1.75,r.sprite.position.copy(n),r.sprite.visible=!0,r.sprite.scale.setScalar(r.s0),r.sprite.material.opacity=1;let a=this.rings.find(l=>!l.alive)||this.rings[0];a.alive=!0,a.life=a.maxLife=.38,a.r0=e*.2,a.r1=e*1.35,a.mesh.position.set(n.x,Math.max(this.world.floorAt(n.x,n.z)+.06,n.y-.6),n.z),a.mesh.visible=!0,a.mesh.scale.setScalar(a.r0),a.mesh.material.opacity=.75,this.flashLight(n,95,16753226,.3,20),this.spawnSparks(n,34,{color:16756810,speed:e*3.2,life:.65,size:.075,gravity:9}),this.spawnSparks(n,14,{color:16773312,speed:e*2,life:.38,size:.05,gravity:5});let o=i.palette||[7234134,9141352,3946547,10254928,5984584,2960169];this.spawnDebris(n,30,o,{speed:e*1.9,up:e*1.1,sizeMin:.07,sizeMax:.2,lifeMin:.9,lifeMax:2.1});for(let l=0;l<8;l++)this.spawnSmoke(new I(n.x+$(-e*.35,e*.35),n.y+$(0,.8),n.z+$(-e*.35,e*.35)),{life:$(1.6,3),size0:e*.35,size1:$(e*.9,e*1.5),opacity:$(.4,.64),rise:$(.8,1.9),spread:.7,color:l<3?3814704:6971219});for(let l=0;l<6;l++){let c=l/6*se;this.spawnSmoke(new I(n.x+Math.cos(c)*e*.4,Math.max(this.world.floorAt(n.x,n.z)+.3,n.y-.4),n.z+Math.sin(c)*e*.4),{life:$(.9,1.5),size0:e*.25,size1:e*.8,opacity:.34,rise:.15,spread:.3,color:11311742})}if(i.scorch!==!1){let l=this.world.floorAt(n.x,n.z);if(Math.abs(l-n.y)<e+1.5){let c=this.scorchPool[this.scorchCursor];this.scorchCursor=(this.scorchCursor+1)%this.scorchPool.length,c.visible=!0,c.position.set(n.x,l+.025,n.z),c.rotation.set(-Math.PI/2,0,$(se)),c.scale.setScalar(e*$(1.15,1.55)),c.material.opacity=.82}}}flashLight(t,e,i=16756821,n=.08,r=26){this.light.position.copy(t),this.light.color.set(i),this.light.distance=r,this.lightPeak=e,this.light.intensity=e,this.lightLife=this.lightMax=n}update(t){this.time+=t;let e=new te,i=new _i,n=new I;for(let r=0;r<this.debrisMax;r++){let a=this.debris[r];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.debrisMesh.setMatrixAt(r,new te().makeScale(0,0,0));continue}a.vel.y-=16*t,a.pos.addScaledVector(a.vel,t),a.pos.y<a.floor&&(a.pos.y=a.floor,Math.abs(a.vel.y)>.8?(a.vel.y=-a.vel.y*.36,a.vel.x*=.62,a.vel.z*=.62,a.rv.multiplyScalar(.6)):(a.vel.set(0,0,0),a.rv.set(0,0,0))),a.rot.x+=a.rv.x*t,a.rot.y+=a.rv.y*t,a.rot.z+=a.rv.z*t;let o=a.size*ut(a.life/.25,0,1);i.setFromEuler(a.rot),n.set(o,o,o),e.compose(a.pos,i,n),this.debrisMesh.setMatrixAt(r,e)}this.debrisMesh.instanceMatrix.needsUpdate=!0,this.debrisMesh.instanceColor&&(this.debrisMesh.instanceColor.needsUpdate=!0);for(let r=0;r<this.sparkMax;r++){let a=this.sparks[r];if(!a.alive)continue;if(a.life-=t,a.life<=0){a.alive=!1,this.sparkMesh.setMatrixAt(r,new te().makeScale(0,0,0));continue}a.vel.y-=a.gravity*t,a.vel.multiplyScalar(1-.9*t),a.pos.addScaledVector(a.vel,t);let o=a.life/a.maxLife,l=a.size*(.4+o*.9),c=a.vel.length();if(c>.01){let h=n.copy(a.vel).multiplyScalar(1/c);i.setFromUnitVectors(new I(0,1,0),h),n.set(l,l*ut(c*.035*a.stretch,1,5),l)}else i.identity(),n.set(l,l,l);e.compose(a.pos,i,n),this.sparkMesh.setMatrixAt(r,e)}this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0);for(let r of this.smokes){if(!r.alive)continue;if(r.life-=t,r.life<=0){r.alive=!1,r.sprite.visible=!1;continue}let a=1-r.life/r.maxLife;r.vel.x*=1-.5*t,r.vel.z*=1-.5*t,r.sprite.position.addScaledVector(r.vel,t),r.rot+=r.spin*t;let o=ie(r.size0,r.size1,Math.pow(a,.55));r.sprite.scale.setScalar(o),r.sprite.material.rotation=r.rot,r.sprite.material.opacity=r.op0*Math.pow(1-a,1.35)*ut(a*9,0,1)}for(let r of this.tracers){if(!r.alive)continue;if(r.t+=t/r.dur,r.t>=1.15){r.alive=!1,r.mesh.visible=!1;continue}let a=ut(r.t,0,1),o=ut(r.t-r.trail,0,1);if(o>=1){r.alive=!1,r.mesh.visible=!1;continue}let l=new I().lerpVectors(r.from,r.to,o),c=new I().lerpVectors(r.from,r.to,a),h=l.distanceTo(c);r.mesh.position.copy(l).add(c).multiplyScalar(.5),r.mesh.lookAt(c),r.mesh.scale.set(r.width,r.width,Math.max(.03,h)),r.mesh.material.opacity=ut((1.15-r.t)*3,0,1)}for(let r of this.flashes){if(!r.alive)continue;if(r.life-=t,r.life<=0){r.alive=!1,r.sprite.visible=!1;continue}let a=1-r.life/r.maxLife;r.sprite.scale.setScalar(ie(r.s0,r.s1,Math.pow(a,.45))),r.sprite.material.opacity=Math.pow(1-a,2.1)}for(let r of this.rings){if(!r.alive)continue;if(r.life-=t,r.life<=0){r.alive=!1,r.mesh.visible=!1;continue}let a=1-r.life/r.maxLife;r.mesh.scale.setScalar(ie(r.r0,r.r1,Math.pow(a,.5))),r.mesh.material.opacity=.75*Math.pow(1-a,1.5)}for(let r of this.scorchPool)r.visible&&(r.material.opacity-=t*.012,r.material.opacity<=.02&&(r.visible=!1));if(this.lightLife>0){this.lightLife-=t;let r=Math.max(0,this.lightLife/this.lightMax);this.light.intensity=this.lightPeak*r*r,this.lightLife<=0&&(this.light.intensity=0)}}};var Qh={assault:{id:"assault",label:"RIFLEMAN",weapon:"ar",audio:"ar",hp:100,speed:3.5,damage:11,interval:.105,burstMin:3,burstMax:5,pauseMin:.8,pauseMax:1.5,spread:1.5,pellets:1,reaction:.5,range:[9,18],scale:1,aggressive:!1,push:!1,tracer:16756821,score:100,colors:{cloth:7105097,cloth2:5658427,armor:3554611,armor2:2501412,accent:12608566,skin:11897960,helmet:4870973,gun:2369837,visor:16756810}},scout:{id:"scout",label:"RAIDER",weapon:"smg",audio:"smg",hp:84,speed:4.75,damage:7,interval:.078,burstMin:4,burstMax:7,pauseMin:.55,pauseMax:1,spread:2.15,pellets:1,reaction:.38,range:[5,11],scale:.97,aggressive:!0,push:!0,tracer:16765562,score:100,colors:{cloth:5003876,cloth2:3819343,armor:2633782,armor2:1909544,accent:14132540,skin:11897960,helmet:3490378,gun:2106408,visor:16764766}},bruiser:{id:"bruiser",label:"BREACHER",weapon:"shotgun",audio:"shotgun",hp:150,speed:3.15,damage:8,pellets:5,interval:.9,burstMin:1,burstMax:1,pauseMin:.95,pauseMax:1.45,spread:4,reaction:.55,range:[3.5,7.5],scale:1.09,aggressive:!0,push:!0,tracer:16757611,score:125,colors:{cloth:6374206,cloth2:4928818,armor:3026738,armor2:2105636,accent:14701372,skin:11107931,helmet:3882304,gun:2698288,visor:16738890}},marksman:{id:"marksman",label:"MARKSMAN",weapon:"sniper",audio:"sniper",hp:90,speed:3,damage:24,interval:1.7,burstMin:1,burstMax:1,pauseMin:.7,pauseMax:1.2,spread:.55,pellets:1,reaction:.78,range:[18,34],scale:1,aggressive:!1,push:!1,tracer:16733512,score:125,colors:{cloth:6116928,cloth2:4735795,armor:2962737,armor2:2106916,accent:12798010,skin:11897960,helmet:3950138,gun:2237994,visor:16731200}}};function Ht(s,t,e,i,n,r,a,o,l=0,c=0,h=0){let u=new $t(new fe(t,e,i),o);return u.position.set(n,r,a),u.rotation.set(l,c,h),u.castShadow=!0,u.receiveShadow=!1,s.add(u),u}function go(s,t,e,i,n){let r=new I(...t),a=new I(...e),o=a.clone().sub(r),l=o.length(),c=new $t(new fe(i,i,l),n);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new I(0,0,1),o.normalize()),c.castShadow=!0,s.add(c),c}function Rm(s,t){let e=s.colors,i={cloth:new oe({color:e.cloth}),cloth2:new oe({color:e.cloth2}),armor:new oe({color:e.armor}),armor2:new oe({color:e.armor2}),accent:new oe({color:e.accent}),skin:new oe({color:e.skin}),helmet:new oe({color:e.helmet}),gun:new oe({color:e.gun}),gunMetal:new oe({color:4871003}),visor:new oe({color:e.visor,emissive:e.visor,emissiveIntensity:1.1})},n={};for(let b in i)i[b].userData.baseEmissive=i[b].emissive.getHex(),i[b].userData.baseEI=i[b].emissiveIntensity,n[b]=i[b];let r=new Kt;r.name=`enemy-${s.id}`;let a=new Kt;r.add(a);let o=new Kt;o.position.set(-.17,.86,0),a.add(o);let l=new Kt;l.position.set(.17,.86,0),a.add(l);for(let[b,T]of[[o,-1],[l,1]])Ht(b,.25,.42,.28,0,-.21,0,n.cloth),Ht(b,.23,.34,.27,0,-.58,0,n.cloth2),Ht(b,.25,.16,.36,0,-.78,-.04,n.armor2),Ht(b,.27,.11,.13,0,-.42,-.085,n.armor),Ht(b,.26,.1,.29,0,-.02,0,n.armor2);let c=new Kt;a.add(c),Ht(c,.6,.58,.36,0,1.25,0,n.cloth),Ht(c,.68,.44,.42,0,1.29,0,n.armor),Ht(c,.74,.14,.46,0,1.48,0,n.cloth2),Ht(c,.47,.48,.22,0,1.3,.27,n.armor2),Ht(c,.32,.14,.08,0,1.42,.4,n.accent);for(let b of[-.2,0,.2])Ht(c,.15,.17,.1,b,1.1,-.23,n.armor2);Ht(c,.16,.24,.08,-.23,1.36,-.245,n.accent),s.id==="marksman"&&Ht(c,.5,.26,.5,0,1.5,.15,n.cloth2);let h=new Kt;h.position.set(0,1.56,0),a.add(h),Ht(h,.3,.34,.32,0,.17,0,n.skin),Ht(h,.1,.13,.08,0,.1,-.17,n.skin),Ht(h,.42,.2,.44,0,.34,0,n.helmet),Ht(h,.46,.07,.48,0,.25,0,n.armor2),Ht(h,.34,.12,.07,0,.2,-.17,n.armor2),Ht(h,.13,.055,.036,-.085,.2,-.21,n.visor),Ht(h,.13,.055,.036,.085,.2,-.21,n.visor),Ht(h,.16,.15,.18,0,.06,.08,n.cloth2),(s.id==="assault"||s.id==="scout")&&Ht(h,.37,.09,.3,0,.25,-.06,n.accent),s.id==="bruiser"&&(Ht(h,.5,.26,.5,0,.33,0,n.armor),Ht(h,.54,.06,.54,0,.2,0,n.armor2)),s.id==="marksman"&&Ht(h,.12,.08,.2,0,.47,-.03,n.accent);let u=new Kt;a.add(u),go(u,[.4,1.46,0],[.46,1.2,-.12],.2,n.cloth),go(u,[.46,1.2,-.12],[.23,1.2,-.48],.18,n.cloth2),Ht(u,.17,.17,.17,.22,1.2,-.5,n.armor2),Ht(u,.21,.14,.21,.42,1.45,0,n.accent);let d=new Kt;a.add(d),go(d,[-.4,1.46,0],[-.47,1.22,-.2],.2,n.cloth),go(d,[-.47,1.22,-.2],[-.05,1.24,-.68],.18,n.cloth2),Ht(d,.17,.17,.17,-.04,1.24,-.7,n.armor2),Ht(d,.21,.14,.21,-.42,1.45,0,n.accent);let f=new Kt;f.position.set(.18,1.23,-.46),a.add(f);let x=s.id==="marksman"?1.35:s.id==="shotgun"?.95:s.id==="scout"?.75:1;Ht(f,.1,.15,.42,0,0,0,n.gun),Ht(f,.08,.1,.26,0,.015,.32,n.gun),Ht(f,.06,.06,x,0,.03,-.2-x*.5,n.gunMetal),Ht(f,.075,.075,.16,0,.03,-.2-x,n.gun),s.id==="scout"&&Ht(f,.085,.085,.22,0,.03,-.32,n.armor2),Ht(f,.07,.2,.1,0,-.16,-.06,n.gun,.15,0,0),Ht(f,.065,.15,.08,0,-.14,.17,n.gun,-.3,0,0),s.id==="marksman"?(Ht(f,.09,.09,.4,0,.13,.02,n.gun),Ht(f,.12,.12,.1,0,.13,-.2,n.gunMetal),Ht(f,.05,.02,.3,0,.07,.02,n.gunMetal)):(Ht(f,.07,.075,.12,0,.12,.02,n.gunMetal),Ht(f,.075,.05,.02,0,.13,.085,n.armor2)),s.id==="bruiser"&&Ht(f,.11,.1,.26,0,-.055,-.34,n.accent),s.id==="scout"&&Ht(f,.11,.11,.18,0,0,-.58,n.armor2);let _=new we;_.position.set(0,.03,-.24-x-.14),f.add(_);let m=new ni({map:t,transparent:!0,blending:Ze,depthTest:!0,depthWrite:!1,color:16769712}),p=new li(m);return p.scale.set(.7,.7,.7),p.visible=!1,_.add(p),{group:r,rig:a,legL:o,legR:l,torso:c,head:h,armL:d,armR:u,gun:f,muzzle:_,flash:p,mats:n}}function _o(s,t,e,i,n,r,a,o){if(!s.alive)return null;let l=s.hitScale(),c=s.pos.x,h=s.pos.y,u=s.pos.z,d=.35*s.size,f=.25*s.size,x=.3*s.size,_=null,m=(p,b,T,S)=>{let R=kl(t,e,i,n,r,a,c-b,h+T*l,u-b,c+b,h+S*l,u+b);R<o&&R>=0&&(!_||R<_.dist)&&(_={enemy:s,zone:p,dist:R,x:t+n*R,y:e+r*R,z:i+a*R})};return m("head",f,1.56,2),m("body",d,.84,1.57),m("legs",x,0,.86),_}var xo=class{constructor(t,e,i){this.game=t,this.cls=Qh[e],this.type=e,this.pos=new I(i.x,i.y,i.z),this.vel=new I,this.yaw=i.yaw??$(-Math.PI,Math.PI),this.size=this.cls.scale,this.alive=!0,this.state="idle";let n=t.diff;this.maxHp=Math.round(this.cls.hp*n.enemyHp),this.hp=this.maxHp,this.alerted=!1,this.canSee=!1,this.canSeePrev=!1,this.reactTimer=0,this.burstLeft=0,this.burstDelay=0,this.shotTimer=0,this.thinkTimer=$(.05,.2),this.lastSeen=new I(i.x,i.y,i.z),this.lastSeenTime=-99,this.searchTimer=0,this.searchYawDir=1,this.coverCooldown=0,this.lastCoverTry=-99,this.forcedCoverAt=0,this.cover=null,this.coverPhase="move",this.phaseTimer=0,this.abandonAt=0,this.reposition=0,this.suppress=0,this.hitFlash=0,this.flashTimer=0,this.path=[],this.patrolWait=$(.4,2.2),this.repathTimer=0,this.stuck=0,this.hitWall=!1,this.strafeDir=ln([-1,1]),this.strafeTimer=$(.5,1.4),this.crouch=!1,this.sy=this.size,this.walkPhase=$(se),this.moving=0,this.grounded=!0,this.gunCooldown=0,this.deadTime=0;let r=Rm(this.cls,t.textures.flash);this.model=r.group,this.rig=r.rig,this.legL=r.legL,this.legR=r.legR,this.head=r.head,this.muzzle=r.muzzle,this.flash=r.flash,this.mats=r.mats,this.model.position.copy(this.pos),this.model.rotation.y=this.yaw,t.scene.add(this.model),this._syncModel(0,!0),this.choosePatrol(!0)}hitScale(){return this.size*(this.crouch?.74:1)}eyePos(t=this.crouch){let e=this.size*(t?.74:1);return{x:this.pos.x,y:this.pos.y+1.68*e,z:this.pos.z}}chestPos(){let t=this.hitScale();return{x:this.pos.x,y:this.pos.y+1.25*t,z:this.pos.z}}choosePatrol(t=!1){let e=this.game,i=e.groundWaypoints;if(this.pos.y>2.5){let o=e.upperWaypoints.filter(l=>Math.abs(l.y-this.pos.y)<1.2);i=o.length?o:e.groundWaypoints}let n=null,r=null,a=0;for(let o=0;o<7&&!r&&(n=ln(i),!!n);o++){let l=n.x-this.pos.x,c=n.z-this.pos.z;if(!t&&Math.hypot(l,c)<4)continue;let h=this._cell();r=e.world.findPath(h.x,h.y,h.z,Math.floor(n.x),n.y,Math.floor(n.z),3800)}this.state="patrol",this.target=n,this.path=r||[],this.crouch=!1,this.patrolWait=t?$(.6,2.4):$(1,2.8),this.searchTimer=0}_cell(){return{x:Math.floor(this.pos.x),y:ut(Math.round(this.pos.y),1,22),z:Math.floor(this.pos.z)}}startEngage(){this.state!=="engage"&&(this.state="engage",this.crouch=!1,this.path=[],this.cover=null,this.burstLeft=0,this.burstDelay=$(.05,.25),this.shotTimer=0,this.repathTimer=0,this.strafeDir=ln([-1,1]),this.strafeTimer=$(.6,1.4),this.forcedCoverAt=0,this.reposition=0,this.stuck=0,this._approachPlanned=!1)}startSearch(t,e=9){let i=this.game;this.state="search",this.crouch=!1,this.lastSeen.copy(t),this.searchTimer=e,this.searchYawDir=ln([-1,1]);let n=i.world.standCellNear(t.x,t.z,ut(Math.round(t.y),1,22)),r=this._cell();this.path=n?i.world.findPath(r.x,r.y,r.z,n.x,n.y,n.z,3200)||[]:[],this.burstLeft=0}hearNoise(t,e){!this.alive||Math.hypot(t.x-this.pos.x,t.z-this.pos.z)>e||(this.state==="patrol"||this.state==="idle"?(this.alerted=!0,this.startSearch(t,10)):this.state==="search"&&(this.lastSeen.copy(t),this.searchTimer=Math.max(this.searchTimer,8),this.game.time-(this.lastNoiseRepath||-99)>1.1&&(this.lastNoiseRepath=this.game.time,this.startSearch(t,10))))}_leaveCover(){this.cover=null,this.crouch=!1,this.abandonAt=0,this.startEngage(),this.forcedCoverAt=this.game.time+$(.4,.9)}_setCrouch(t){return t===this.crouch?!0:t?(this.crouch=!0,!0):this.game.world.collides(this.pos.x,this.pos.y,this.pos.z,.3*this.size,1.82*this.size)?!1:(this.crouch=!1,!0)}think(){let t=this.game,e=t.player,i=t.world,n=e.pos.x-this.pos.x,r=e.pos.z-this.pos.z,a=Math.hypot(n,r),o=this.eyePos(!1),l=!1;if(e.alive){let h=-Math.sin(this.yaw),u=-Math.cos(this.yaw),d=a>.01?(n*h+r*u)/a:1;if((this.alerted||d>.1||a<6.5)&&a<64){let x=e.eyePos(),_={x:e.pos.x,y:e.pos.y+e.currentHeight*.7,z:e.pos.z};(t.diff.enemyVision>1?a<50:!0)&&(l=i.losClear(o.x,o.y,o.z,x.x,x.y,x.z,.08)||i.losClear(o.x,o.y,o.z,_.x,_.y,_.z,.08))}}let c=this.canSeePrev;if(this.canSee=l,l){let h=!c,u=this.state==="patrol"||this.state==="idle"||this.state==="search";this.lastSeen.copy(e.pos),this.lastSeenTime=t.time,h&&!this.alerted&&(this.alerted=!0),h&&u&&(this.reactTimer=this.reactionTime(a),this.startEngage()),(this.state==="search"||this.state==="patrol"||this.state==="idle")&&this.startEngage()}else{if(this.state==="cover"&&(this.coverPhase==="hide"||this.coverPhase==="peek"||this.coverPhase==="return")){let h=this.eyePos(!0),u=e.eyePos();!!(e.alive&&a<21&&i.losClear(u.x,u.y,u.z,h.x,h.y,h.z,.08))||a<6.5?this.abandonAt||(this.abandonAt=t.time+$(.15,.35)):a>10&&(this.abandonAt=0)}this.state==="engage"&&t.time-this.lastSeenTime>2&&this.startSearch(this.lastSeen,9.5)}this.canSeePrev=l,this.state==="engage"&&(this.forcedCoverAt&&t.time>=this.forcedCoverAt?(this.forcedCoverAt=0,this.tryTakeCover()||(this.coverCooldown=t.time+$(2,3.5))):this.suppress>.3&&t.time>=this.coverCooldown&&t.time-this.lastCoverTry>1.1?this.tryTakeCover()||(this.coverCooldown=t.time+$(2.2,4)):this.hp<this.maxHp*.45&&t.time>=this.coverCooldown&&Math.random()<.45&&(this.tryTakeCover()||(this.coverCooldown=t.time+$(2.5,4.5))))}reactionTime(t){return this.cls.reaction*this.game.diff.enemyReaction*$(.85,1.15)*(t>24?1.2:1)}findCover(){let t=this.game,e=t.world,i=t.player,n=i.eyePos(),r=ut(Math.round(this.pos.y),1,22),a=this._cell(),o=[];for(let l of[2.2,3.2,4.4,5.6])for(let c=0;c<14;c++){let h=c/14*se+l*.7,u=this.pos.x+Math.cos(h)*l,d=this.pos.z+Math.sin(h)*l;if(Math.abs(u)>33.5||Math.abs(d)>33.5)continue;let f=e.standCellNear(u,d,r);if(!f)continue;let x=f.x+.5,_=f.z+.5,m=Math.hypot(i.pos.x-x,i.pos.z-_);if(m<7.5||Math.abs(f.y-this.pos.y)>2.2)continue;let p={x,y:f.y+1.68*this.size,z:_},b={x,y:f.y+1.24*this.size,z:_},T=e.losClear(n.x,n.y,n.z,p.x,p.y,p.z,.08),S=e.losClear(n.x,n.y,n.z,b.x,b.y,b.z,.08);if(T)S||o.push({cell:f,mode:"half",peek:{x,y:f.y,z:_},score:74-l*5-Math.abs(m-13)*.5+$(0,8)});else{let R=null;for(let[A,D]of[[1,0],[-1,0],[0,1],[0,-1]]){let U=e.standCellNear(x+A,_+D,f.y);if(!U||Math.abs(U.y-f.y)>1||U.x===f.x&&U.z===f.z)continue;let g={x:U.x+.5,y:U.y+1.66*this.size,z:U.z+.5};if(e.losClear(n.x,n.y,n.z,g.x,g.y,g.z,.08)){R={x:g.x,y:U.y,z:g.z};break}}R&&o.push({cell:f,mode:"lateral",peek:R,score:56-l*5-Math.abs(m-15)*.4+$(0,7)})}}o.sort((l,c)=>c.score-l.score);for(let l=0;l<Math.min(o.length,5);l++){let c=o[l],h=e.findPath(a.x,a.y,a.z,c.cell.x,c.cell.y,c.cell.z,2200);if(h&&h.length<=24)return{cell:c.cell,mode:c.mode,path:h,pos:{x:c.cell.x+.5,y:c.cell.y,z:c.cell.z+.5},peek:c.peek}}return null}tryTakeCover(){if(this.state==="cover"||!this.alive)return!1;this.lastCoverTry=this.game.time;let t=this.findCover();return t?(this.cover=t,this.coverPhase="move",this.phaseTimer=0,this.abandonAt=0,this.reposition=0,this.path=t.path,this.crouch=!1,this.burstLeft=0,this.coverArrived=!1,this.state="cover",!0):!1}updateCover(t){let e=this.game,i=this.cover.mode==="half";if(this.coverPhase==="move"){this._setCrouch(!1),this.followPath(t,this.cls.speed*1.08)&&(this.coverArrived=!0,this.coverPhase="hide",this.phaseTimer=$(.8,1.7)),this.coverArrived&&(this._setCrouch(!0),this._move(t,0,0),this._facePlayer(t,12));return}if(this.coverPhase==="hide"){if(this._setCrouch(!0),this._move(t,0,0),this._facePlayer(t,11),this.abandonAt&&e.time>=this.abandonAt){this._leaveCover();return}this.phaseTimer-=t,this.phaseTimer<=0&&this._setCrouch(!1)&&(this.coverPhase="peek",this.phaseTimer=$(1.05,1.85),this.burstLeft=0,this.burstDelay=$(.1,.25),this.peekReached=i);return}if(this.coverPhase==="peek"){if(this.abandonAt&&e.time>=this.abandonAt){this._leaveCover();return}if(this.reactTimer>0&&(this.reactTimer=Math.max(0,this.reactTimer-t)),this._facePlayer(t,11),i)this._move(t,0,0);else{let n=this.cover.peek.x-this.pos.x,r=this.cover.peek.z-this.pos.z;Math.hypot(n,r)>.16?this._steer(n,r,this.cls.speed*1.15,t):(this._move(t,0,0),this.peekReached=!0)}this.peekReached&&this.canSee&&this._updateBurst(t),this.phaseTimer-=t,this.phaseTimer<=0&&(this.coverPhase="return",this.burstLeft=0);return}if(this.coverPhase==="return"){if(this._facePlayer(t,11),!i){let n=this.cover.pos.x-this.pos.x,r=this.cover.pos.z-this.pos.z;if(Math.hypot(n,r)>.16){this._steer(n,r,this.cls.speed*1.2,t);return}}this._setCrouch(!0),this.coverPhase="hide",this.phaseTimer=$(.95,1.75),this._move(t,0,0)}}_planApproach(){let t=this.game,e=t.player,i=t.world,n=i.standCellNear(e.pos.x,e.pos.z,ut(Math.round(e.pos.y),1,22));if(!n){this.path=[];return}let r=this._cell();if(n.x===r.x&&n.z===r.z&&n.y===r.y){this.path=[];return}let a=i.findPath(r.x,r.y,r.z,n.x,n.y,n.z,3200);this.path=a||[]}_updateBurst(t){this.game.player.alive&&(this.reactTimer>0||this.canSee&&(this.burstLeft>0?(this.shotTimer-=t,this.shotTimer<=0&&(this._fireShot(),this.burstLeft--,this.shotTimer=this.cls.interval,this.burstLeft===0&&(this.burstDelay=$(this.cls.pauseMin,this.cls.pauseMax)))):(this.burstDelay-=t,this.burstDelay<=0&&(this.burstLeft=Wh(this.cls.burstMin,this.cls.burstMax),this.shotTimer=0))))}_fireShot(){let t=this.game,e=t.player,i=t.world,n=this.cls;this.model.updateMatrixWorld(!0);let r=this.muzzle.getWorldPosition(new I),a={x:e.pos.x,y:e.pos.y+e.currentHeight*.66,z:e.pos.z},o=Math.hypot(a.x-r.x,a.y-r.y,a.z-r.z);o<.1&&(o=.1);let l=(a.x-r.x)/o,c=(a.y-r.y)/o,h=(a.z-r.z)/o,u=Math.hypot(e.vel.x,e.vel.z),d=Math.max(.55,1+(u>3.2?.32:0)+(this.moving>2?.22:0)-(this.crouch?.16:0)),f=n.spread*t.diff.enemySpread*d*Dn,x=-h,_=l,m=Math.hypot(x,_)||1;x/=m,_/=m;let p=-_*c,b=_*l-x*h,T=x*c,S=!1,R=n.pellets;for(let U=0;U<R;U++){let g=$(se),y=Math.sqrt(Math.random())*Math.tan(f),w=l+x*Math.cos(g)*y+p*Math.sin(g)*y,N=c+b*Math.sin(g)*y,L=h+_*Math.cos(g)*y+T*Math.sin(g)*y,B=Math.hypot(w,N,L);w/=B,N/=B,L/=B;let G=i.raycast(r.x,r.y,r.z,w,N,L,110),V=G?G.t:110,Z={x:r.x+w*V,y:r.y+N*V,z:r.z+L*V},k=.34,it=e.currentHeight,ot=kl(r.x,r.y,r.z,w,N,L,e.pos.x-k,e.pos.y,e.pos.z-k,e.pos.x+k,e.pos.y+it,e.pos.z+k);ot<V-.05&&ot<110&&(Z={x:r.x+w*ot,y:r.y+N*ot,z:r.z+L*ot},S=!0,t.damagePlayer(n.damage*t.diff.enemyDamage,r,this)),t.effects.spawnTracer(r,Z,n.tracer,.026,.085),G&&!(ot<V-.05&&ot<110)&&t.effects.bulletImpact(G,{x:w,y:N,z:L},G.type)}this.flash.visible=!0,this.flash.material.rotation=$(se);let A=$(.55,.9)*(n.id==="bruiser"||n.id==="marksman"?1.35:1);this.flash.scale.set(A,A,A),this.flashTimer=.055;let D=Math.hypot(r.x-e.pos.x,r.z-e.pos.z);t.audio.playEnemyShot(n.audio,D,t.audioPan(r)),t.effects.flashLight(r,28,16753226,.05,9),t.onEnemyGunfire(this,r)}takeHit(t,e,i,n={}){this.game._damageEnemy(this,t,e,i,n)}applyDamage(t,e,i,n={}){if(!this.alive)return!1;this.hp-=t,e==="legs"&&(this.hp+=t*.15),this.hitFlash=.12,this.suppress=1;let r=this.game;return this.alerted=!0,this.reactTimer>.14&&(this.reactTimer=.14),this.lastSeen.copy(r.player.pos),this.lastSeenTime=r.time,this.state==="patrol"||this.state==="idle"||this.state==="search"?(this.reactTimer=.14,this.startEngage(),this.forcedCoverAt=r.time>=this.coverCooldown?r.time+$(.18,.5):0):this.state==="engage"?(this.canSee===!1&&(this.canSee=!0),Math.random()<.55&&r.time>=this.coverCooldown&&(this.forcedCoverAt=r.time+$(.15,.45))):this.state==="cover"&&(this.reposition=r.time+$(.5,1.2),this.coverPhase==="hide"&&Math.random()<.45&&(this.phaseTimer=Math.min(this.phaseTimer,.25))),this.hp<=0?(this.die(e,i,n),!0):!1}die(t,e,i){if(!this.alive)return;this.alive=!1,this.state="dead",this.hp=0,this.deadTime=0,this.flash.visible=!1,this.model.visible=!1;let n=this.game,r=t==="head",a=[this.cls.colors.cloth,this.cls.colors.cloth2,this.cls.colors.armor,this.cls.colors.accent,this.cls.colors.helmet,this.cls.colors.gun,2764080],o=new I(this.pos.x,this.pos.y+1.1*this.hitScale(),this.pos.z);n.effects.spawnDebris(o,r?30:24,a,{speed:4.4,up:3.2,sizeMin:.06,sizeMax:.18,lifeMin:.8,lifeMax:1.9,dir:e?new I(e.x,.35,e.z):null,spread:.8}),r&&n.effects.spawnDebris(new I(this.pos.x,this.pos.y+1.8*this.hitScale(),this.pos.z),7,[this.cls.colors.helmet,this.cls.colors.armor2,this.cls.colors.visor],{speed:5.2,up:4,sizeMin:.06,sizeMax:.14,lifeMin:1,lifeMax:1.8}),n.effects.spawnSmoke(o,{life:1.1,size0:.7,size1:2.2,opacity:.34,rise:.9,color:9403494}),n.onEnemyKilled(this,{zone:t,headshot:r,dir:e,...i})}_move(t,e,i){let n=this.game.world,r=(this.crouch?1.3:1.82)*this.size,a=.3*this.size;this.vel.x=_e(this.vel.x,e,11,t),this.vel.z=_e(this.vel.z,i,11,t),this.vel.y-=20*t;let o=this.pos.x,l=this.pos.z;fo(n,this.pos,this.vel,t,a,r,!this.crouch)?(this.vel.y<0&&(this.vel.y=0),this.grounded=!0):this.grounded=!1,this.pos.x=ut(this.pos.x,-34.3,34.3),this.pos.z=ut(this.pos.z,-34.3,34.3),this.pos.y<1&&(this.pos.y=1,this.vel.y=0);let h=Math.hypot(e,i),u=Math.hypot(this.pos.x-o,this.pos.z-l)/Math.max(t,1e-4);this.hitWall=h>.5&&u<h*.32,this.moving=Math.hypot(this.vel.x,this.vel.z)}_steer(t,e,i,n){let r=Math.hypot(t,e)||1;this._move(n,t/r*i,e/r*i),this.hitWall&&this._move(n,-e/r*i*.6,t/r*i*.6),this._faceMove(n,t,e)}followPath(t,e){if(!this.path||!this.path.length)return!0;let i=this.path[0],n=i.x-this.pos.x,r=i.z-this.pos.z,a=Math.hypot(n,r),o=i.y-this.pos.y;if(a<.33&&Math.abs(o)<.95)return this.path.shift(),this.path.length===0;if(a<.05)return this._move(t,0,0),!1;if(this._steer(n,r,e,t),this.hitWall){if(this.stuck+=t,this.stuck>.55)return this.stuck=0,this.path=[],!0}else this.stuck=Math.max(0,this.stuck-t*.5);return!1}_yawToPlayer(){let t=this.game.player;return Math.atan2(-(t.pos.x-this.pos.x),-(t.pos.z-this.pos.z))}_facePlayer(t,e){let n=this._yawToPlayer()-this.yaw;n=Math.atan2(Math.sin(n),Math.cos(n));let r=e*t;this.yaw+=ut(n,-r,r)}_faceMove(t,e,i){let r=Math.atan2(-e,-i)-this.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),this.yaw+=ut(r,-9*t,9*t)}update(t){let e=this.game,i=e.player;if(!this.alive){this.deadTime+=t;return}switch(this.thinkTimer-=t,this.thinkTimer<=0&&(this.think(),this.thinkTimer=$(.14,.24)),this.suppress=Math.max(0,this.suppress-t*.32),this.coverCooldown=Math.max(0,this.coverCooldown),this.flashTimer>0&&(this.flashTimer-=t,this.flashTimer<=0&&(this.flash.visible=!1)),this.hitFlash>0&&(this.hitFlash=Math.max(0,this.hitFlash-t)),this.reactTimer>0&&this.state!=="cover"&&(this.reactTimer=Math.max(0,this.reactTimer-t)),this.state){case"patrol":{this.path.length?this.followPath(t,this.cls.speed*.52)&&(this.patrolWait=$(1.1,2.8)):(this._move(t,0,0),this.patrolWait-=t,this.patrolWait<=0&&this.choosePatrol());break}case"search":{this.path.length?this.followPath(t,this.cls.speed*.94)&&(this.searchTimer=5):(this._move(t,0,0),this.yaw+=t*1.25*this.searchYawDir,this.searchTimer-=t),this.searchTimer<=0&&this.choosePatrol();break}case"engage":{this._facePlayer(t,8.5);let r=i.pos.x-this.pos.x,a=i.pos.z-this.pos.z,o=Math.hypot(r,a),[l,c]=this.cls.range;if(this.repathTimer-=t,this.path.length)if(o<=c)this.path.length=0;else{this.followPath(t,this.cls.speed*.9),this._updateBurst(t);break}if(this.repathTimer<=0||o>c+2&&!this._approachPlanned)if(o>c-(this.cls.push?1.5:0)){if(this._planApproach(),this._approachPlanned=!0,this.repathTimer=$(1.1,1.8),this.path.length&&o>c){this.followPath(t,this.cls.speed*.9),this._updateBurst(t);break}}else this.repathTimer=$(.6,1.1),this._approachPlanned=!1;this.strafeTimer-=t,this.strafeTimer<=0&&(this.strafeTimer=$(.65,1.55),this.strafeDir=Math.random()<.3?-this.strafeDir:ln([-1,1]));let h=r/(o||1),u=a/(o||1),d=-u*this.strafeDir,f=h*this.strafeDir;if(o<l){let _=ut((l-o)/l+.25,.2,1);d-=h*_,f-=u*_}else this.cls.push&&o<c&&o>l&&(d+=h*.28,f+=u*.28);let x=this.cls.speed*(this.canSee?.72:.85);this._move(t,d*x,f*x),this.hitWall&&(this.strafeDir*=-1,this.strafeTimer=$(.8,1.5)),this._updateBurst(t);break}case"cover":{this.updateCover(t);break}default:{this._move(t,0,0);break}}let n=e.enemies;for(let r=0;r<n.length;r++){let a=n[r];if(a===this||!a.alive)continue;let o=this.pos.x-a.pos.x,l=this.pos.z-a.pos.z,c=Math.hypot(o,l);if(c>.001&&c<.78&&Math.abs(this.pos.y-a.pos.y)<1.2){let h=(.78-c)*.5,u=this.pos.x+o/c*h,d=this.pos.z+l/c*h,f=(this.crouch?1.3:1.82)*this.size;e.world.collides(u,this.pos.y,d,.3*this.size,f)||(this.pos.x=u,this.pos.z=d)}}}_syncModel(t,e=!1){this.model.position.copy(this.pos),this.model.rotation.y=this.yaw;let i=this.size*(this.crouch?.74:1);this.sy=e?i:_e(this.sy,i,16,t),this.model.scale.set(this.size,this.sy,this.size);let n=ut(this.moving/2.4,0,1);this.walkPhase+=this.moving*t*2.6;let r=Math.sin(this.walkPhase)*.6*n;this.legL.rotation.x=r,this.legR.rotation.x=-r,this.rig.position.y=Math.abs(Math.sin(this.walkPhase))*.035*n;let a=this.hitFlash>0?1:0;for(let o in this.mats){let l=this.mats[o];a?(l.emissive.setHex(16757370),l.emissiveIntensity=.62*(this.hitFlash/.12)):(l.userData.baseEmissive!==0||l.emissiveIntensity!==l.userData.baseEI)&&(l.emissive.setHex(l.userData.baseEmissive),l.emissiveIntensity=l.userData.baseEI||1)}}syncVisual(t){this.alive&&this._syncModel(t)}};var rr=1.64,Cm=1.06,Ln=1.8,jh=1.18,yo=.3,Xl=76,Im=1.085,ql=4.2,Pm=24,hn=8,vo={uav:{at:3,name:"TACTICAL UAV",key:"Z"},airstrike:{at:5,name:"STRAFING RUN",key:"X"},gunship:{at:7,name:"VANGUARD GUNSHIP",key:"V"}},Dm=[{assault:5},{assault:4,scout:2},{assault:5,scout:2,marksman:1},{assault:5,scout:2,marksman:1,bruiser:1},{assault:6,scout:2,marksman:1,bruiser:2},{assault:7,scout:3,marksman:1,bruiser:1},{assault:7,scout:4,marksman:2,bruiser:1},{assault:8,scout:4,marksman:2,bruiser:2}],Lm=["FIRST CONTACT","PROBING ATTACK","PRESSURE RISING","BREACH TEAMS","CROSSFIRE","SIEGE TACTICS","ONSLAUGHT","LAST STAND"],ar={recruit:{id:"recruit",label:"RECRUIT",tag:"FORGIVING",desc:"Slower reactions, wider enemy spread, fewer hostiles. 3 respawns.",enemyHp:.8,enemyDamage:.62,enemySpread:1.65,enemyReaction:1.45,countMod:-1,lives:4,scoreMult:.85},regular:{id:"regular",label:"REGULAR",tag:"STANDARD",desc:"The intended fight. Trained hostiles, 2 respawns, full score.",enemyHp:1,enemyDamage:1,enemySpread:1.12,enemyReaction:1,countMod:0,lives:3,scoreMult:1},veteran:{id:"veteran",label:"VETERAN",tag:"BRUTAL",desc:"Deadly accurate, fast-reacting enemies with extra bodies. 1 respawn. +35% score.",enemyHp:1.25,enemyDamage:1.4,enemySpread:.72,enemyReaction:.66,countMod:1,lives:2,scoreMult:1.35}},Nm=[[0,"E1"],[700,"E2"],[1500,"E3"],[2600,"E4"],[4e3,"E5"],[5800,"E6"],[8e3,"E7"],[11e3,"E8"],[15e3,"O1"],[21e3,"O2"],[28e3,"O3"]],tu="voxelstrike.best.v2",eu="voxelstrike.settings.v1",iu={ar:"\u25B8",smg:"\xBB",shotgun:"\u25B8",sniper:"\u2316",frag:"\u2738",barrel:"\u2738",airstrike:"\u2708",gunship:"\u2708",explosion:"\u2738"},Mo=class{constructor(){this.app=document.getElementById("app"),this.canvas=document.getElementById("game-canvas"),this.state="loading",this.textures=null,this.rigs={},this.enemies=[],this.grenades=[],this.timedExplosions=[],this.arsenal=[],this.diffs=ar,this.selectedWeapon=0,this.selectedDiff="regular",this.best=null,this.settings={sensitivity:1,volume:.72,invertY:!1},this.mouseSensCache=1,this.boundLoop=this.loop.bind(this),this._v1=new I,this._v2=new I,this._v3=new I,this._cached={},this.init().catch(t=>{console.error(t),this.showFatal(t)})}el(t){return document.getElementById(t)}wait(t){return new Promise(e=>setTimeout(e,t))}async loadStep(t,e){let i=this.el("load-status"),n=this.el("load-fill");i&&(i.textContent=t),n&&(n.style.width=e+"%"),await this.wait(40)}async init(){this.cacheEls(),this.loadSettings(),this.loadBest(),this.setupRenderer(),await this.loadStep("GENERATING VOXEL TERRAIN\u2026",14),this.world=new Mi,Gl(this.world),await this.loadStep("MESHING DUSTLINE OUTPOST\u2026",34),this.scene.add(this.world.group),this.world.initMeshes(),await this.loadStep("LIGHTING THE OUTPOST\u2026",52),this.setupAtmosphere(),this.textures=Jh(),this.setupWorldLights(),await this.loadStep("SYNTHESISING AUDIO ENGINE\u2026",66),this.audio=new po,this.audio.volume=this.settings.volume,this.effects=new mo(this.scene,this.world,this.textures),await this.loadStep("CALIBRATING ARSENAL\u2026",80),this.setupViewModels(),this.groundWaypoints=qi.waypoints.filter(t=>t.y<=1.2),this.upperWaypoints=qi.waypoints.filter(t=>t.y>1.2),this.buildRadarBase(),await this.loadStep("BRIEFING OPERATOR\u2026",92),this.buildMenuUI(),this.bindEvents(),this.populateMenuRecord(),this.showOnlyScreen("screen-menu"),this.state="menu",this.app.dataset.state="menu",this.menuT=0,this.realTime=0,this.time=0,this.updateMenuCamera(0),await this.loadStep("READY FOR DEPLOYMENT",100),await this.wait(280),this.lastFrame=performance.now(),requestAnimationFrame(this.boundLoop)}cacheEls(){let t=["hud","radar-mode","radar-canvas","radar-coords","compass-canvas","heading-deg","obj-text","hud-wave","hud-hostiles","hud-timer","rank-code","score-val","best-val","streak-val","streak-next","streak-slots","killfeed","crosshair","hitmarker","score-popups","hit-dirs","enemy-markers","health-state","health-fill","health-num","lives-pips","stance-readout","regen-readout","weapon-slots","weapon-class","weapon-name","weapon-mode","ammo-mag","ammo-reserve","ammo-label","reload-wrap","reload-fill","reload-text","grenade-count","ads-readout","announce","announce-kicker","announce-title","announce-sub","streak-toast","toast-kicker","toast-text","toast-key","kill-banner","kill-banner-top","kill-banner-main","kill-banner-sub","lock-hint","hud-hints","fx-damage","fx-hitflash","fx-scope","fx-respawn","screen-death","death-by","respawn-fill","respawn-count","lives-left","menu-best-score","menu-best-wave","menu-best-diff","weapon-cards","weapon-detail","difficulty-cards","deploy-summary","pause-wave","pause-score","pause-time","pause-hostiles","sens-slider","sens-val","vol-slider","vol-val","invert-toggle","screen-result","result-title","result-sub","result-eyebrow","record-badge","res-score","res-kills","res-headshots","res-accuracy","res-time","res-streak","res-waves","res-diff","res-deaths","screen-touch","webgl-error","screen-manual","screen-pause","screen-loadout","screen-menu","screen-loading"];this.$={};for(let e of t)this.$[e]=this.el(e);this.ammoNums=this.$["ammo-mag"].parentElement,this.vitalsBar=this.$["health-fill"].parentElement,this.screens=["screen-loading","screen-menu","screen-loadout","screen-pause","screen-result"],this.radarCtx=this.$["radar-canvas"].getContext("2d"),this.compassCtx=this.$["compass-canvas"].getContext("2d"),this.streakButtons=[...document.querySelectorAll(".streak-slot")],this.pipEls=[...document.querySelectorAll(".streak-pips i")]}showFatal(t){let e=this.el("webgl-error");e&&(e.classList.remove("hidden"),e.querySelector("p").textContent="VOXEL STRIKE could not start: "+(t?.message||t))}loadSettings(){try{let t=JSON.parse(localStorage.getItem(eu)||"null");t&&Object.assign(this.settings,t)}catch{}}saveSettings(){try{localStorage.setItem(eu,JSON.stringify(this.settings))}catch{}}loadBest(){try{this.best=JSON.parse(localStorage.getItem(tu)||"null")}catch{this.best=null}}saveBest(t){try{localStorage.setItem(tu,JSON.stringify(t))}catch{}}setupRenderer(){this.renderer=new ao({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Oe,this.renderer.toneMapping=ga,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oa,this.renderer.autoClear=!1,this.renderer.setClearColor(658703,1),this.scene=new ns,this.scene.fog=new Bs(14465167,42,138),this.camera=new Ae(Xl,window.innerWidth/window.innerHeight,.05,420),this.camera.rotation.order="YXZ",this.weaponScene=new ns,this.weaponCamera=Zh(this.weaponScene,window.innerWidth/window.innerHeight),this.weaponRoot=new Kt,this.weaponRoot.name="weapon-root",this.weaponScene.add(this.weaponRoot)}setupAtmosphere(){let t=new I(-.58,.46,.48).normalize();this.sunDir=t;let e=new ii({side:Ue,depthWrite:!1,fog:!1,uniforms:{cTop:{value:new Ft(3961512)},cHorizon:{value:new Ft(15910544)},cHaze:{value:new Ft(15185795)},sunDir:{value:t}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 cTop; uniform vec3 cHorizon; uniform vec3 cHaze; uniform vec3 sunDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float h = max(d.y, 0.0);
          vec3 col = mix(cHorizon, cTop, pow(h, 0.52));
          float s = max(dot(d, sunDir), 0.0);
          col += vec3(1.0, 0.55, 0.26) * pow(s, 6.0) * 0.34;
          col += vec3(1.0, 0.82, 0.58) * pow(s, 90.0) * 0.7;
          col += vec3(1.0, 0.95, 0.82) * smoothstep(0.9994, 0.99975, s) * 2.2;
          col = mix(col, cHaze, (1.0 - smoothstep(0.0, 0.16, h)) * 0.45);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),i=new $t(new qs(300,32,18),e);i.frustumCulled=!1,i.renderOrder=-10,this.scene.add(i);let n=new Ri(16765600,3);n.position.copy(t).multiplyScalar(86),n.target.position.set(0,2,0),n.castShadow=!0,n.shadow.mapSize.set(1024,1024);let r=n.shadow.camera;r.left=-54,r.right=54,r.top=54,r.bottom=-54,r.near=8,r.far=170,n.shadow.bias=-5e-4,n.shadow.normalBias=.035,this.scene.add(n),this.scene.add(n.target),this.sun=n;let a=new En(11061736,10187602,1.25);this.scene.add(a);let o=new Ri(16758400,.32);o.position.set(40,14,-30),this.scene.add(o);let l=[9268825,8282190,10123875,7427654].map(f=>new oe({color:f})),c=[[-68,-24,30,26,22,0],[-56,36,26,18,24,1],[68,-32,34,30,24,2],[62,30,24,20,26,3],[-8,-76,54,24,20,1],[12,78,48,19,18,0],[-82,8,24,32,18,2],[86,4,26,24,20,3]];for(let[f,x,_,m,p,b]of c){let T=new Kt,S=new $t(new fe(_,m*.55,p),l[b]);S.position.y=m*.275;let R=new $t(new fe(_*.72,m*.32,p*.74),l[(b+1)%4]);R.position.set(_*.06,m*.55+m*.16,p*.03);let A=new $t(new fe(_*.36,m*.24,p*.45),l[(b+2)%4]);A.position.set(-_*.1,m*.87+m*.12,-p*.06),T.add(S,R,A),T.position.set(f,0,x),this.scene.add(T)}let h=240,u=new Float32Array(h*3);for(let f=0;f<h;f++)u[f*3]=$(-36,36),u[f*3+1]=$(1.2,15),u[f*3+2]=$(-36,36);let d=new He;d.setAttribute("position",new Ee(u,3)),this.dust=new Hs(d,new as({color:16771268,size:.085,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0})),this.dust.frustumCulled=!1,this.scene.add(this.dust)}setupWorldLights(){this.worldLightObjs=[];for(let t of this.world.pointLights||[]){let e=new bn(t.color,t.intensity*1.25,t.distance,1.8);e.position.set(t.x,t.y,t.z),this.scene.add(e),this.worldLightObjs.push(e);let i=new li(new ni({map:this.textures.glow,color:t.color,transparent:!0,opacity:.34,blending:Ze,depthWrite:!1}));i.position.set(t.x,t.y,t.z),i.scale.set(2.1,2.1,2.1),this.scene.add(i),this.worldLightObjs.push(i)}}buildRadarBase(){let t=this.world.getTopMap(-36,36,-36,36),e=4,i=document.createElement("canvas");i.width=t.cols*e,i.height=t.rows*e;let n=i.getContext("2d");for(let r=0;r<t.rows;r++)for(let a=0;a<t.cols;a++){let o=t.topType[r*t.cols+a],l=t.topY[r*t.cols+a],c=Xi[o];if(!c)continue;let h=ut(.36+l*.042,.3,.92),u=Math.round((c.top>>16&255)*.62+46),d=Math.round((c.top>>8&255)*.7+54),f=Math.round((c.top&255)*.74+60);n.fillStyle=`rgb(${Math.min(255,u*h+9)},${Math.min(255,d*h+13)},${Math.min(255,f*h+16)})`,n.fillRect(a*e,r*e,e,e),l>=4&&(n.fillStyle="rgba(255,255,255,0.055)",n.fillRect(a*e,r*e,e,1))}n.strokeStyle="rgba(120, 220, 220, 0.07)",n.lineWidth=1;for(let r=0;r<=73;r+=6)n.beginPath(),n.moveTo(r*e,0),n.lineTo(r*e,i.height),n.stroke(),n.beginPath(),n.moveTo(0,r*e),n.lineTo(i.width,r*e),n.stroke();this.radarBase=i}setupViewModels(){for(let e of be){let i=Kh(e.id,this.textures.flash);i.root.visible=!1,this.weaponRoot.add(i.root),i.base={};for(let n of["mag","pump","bolt"]){let r=i[n];r&&(i.base[n]={x:r.position.x,y:r.position.y,z:r.position.z,rx:r.rotation.x,ry:r.rotation.y,rz:r.rotation.z})}this.rigs[e.id]=i}this.muzzleFlashTime=0,this.shells=[];let t=new oe({color:14198854,emissive:4861704,emissiveIntensity:.5});for(let e=0;e<7;e++){let i=new $t(new fe(.014,.014,.045),t);i.visible=!1,this.weaponScene.add(i),this.shells.push({mesh:i,alive:!1,vel:new I,spin:new I,life:0})}this.shellCursor=0}buildMenuUI(){let t=this.$["weapon-cards"];t.innerHTML="",be.forEach((i,n)=>{let r=document.createElement("button");r.type="button",r.className="wcard",r.dataset.index=n,r.innerHTML=`<div class="wc-top"><span class="wc-slot">SLOT 0${i.slot}</span><span class="wc-tag">${i.tag}</span></div>
        <div class="wc-top" style="margin-top:2px"><b></b></div>
        <div class="wc-art">${i.icon}</div>
        <div class="wc-name"><b>${i.name}</b><small>${i.cls}</small></div>`,r.querySelector(".wc-top").innerHTML=`<span class="wc-slot">SLOT 0${i.slot}</span>`,r.querySelectorAll(".wc-top")[1].remove();let a=document.createElement("span");a.className="wc-tag",a.textContent=i.tag,r.appendChild(a),r.addEventListener("click",()=>{this.audio.uiClick(),this.selectWeaponCard(n)}),r.addEventListener("mouseenter",()=>this.audio.uiHover()),t.appendChild(r)}),this.renderDifficultyCards(),this.selectWeaponCard(this.selectedWeapon,!0),this.selectDifficultyCard(this.selectedDiff,!0);let e=this.settings;this.$["sens-slider"].value=e.sensitivity,this.$["vol-slider"].value=e.volume,this.$["invert-toggle"].checked=e.invertY,this.$["sens-val"].textContent=Number(e.sensitivity).toFixed(2),this.$["vol-val"].textContent=Math.round(e.volume*100)+"%"}selectWeaponCard(t,e=!1){this.selectedWeapon=t,document.querySelectorAll(".wcard").forEach(h=>h.classList.toggle("selected",+h.dataset.index===t));let i=be[t],n=(h,u)=>`<div class="stat-row"><span>${h}</span><i><b style="width:${u}%"></b></i><em>${u}</em></div>`,r=i.pellets>1?`${i.pellets}\xD7${i.damage}`:i.damage,a=ut(i.falloffEnd/100,.3,1)*100,o=ut(i.falloffStart/i.falloffEnd,.05,.95)*100,l={ar:"Anchor medium lanes. Fire in 4\u20136 round bursts so the recoil pattern resets, and use the red-dot sight for 25m+ fights.",smg:"Own the interiors and alley ring. Your first 10 metres are lethal \u2014 stay moving, pre-aim corners and reload behind hard cover.",shotgun:"Aim down sights to tighten the nine-pellet cone. One-shot range ends near six metres; use alleys, doorways and the warehouse.",sniper:"Right mouse raises a 4\xD7 optic with a breathing sway. Stand still or crouch before the trigger pull; swap to the SMG if they close in."},c=Math.round(i.falloffMin*100);this.$["weapon-detail"].innerHTML=`
      <div class="wd-head"><div><small>${i.cls} // SLOT 0${i.slot}</small><h3>${i.name}</h3></div><span class="wd-role">${i.tag}</span></div>
      <div class="wd-art">${i.icon}</div>
      <p class="wd-desc">${i.desc}</p>
      <div class="wd-stats">${n("DAMAGE",i.stats.damage)}${n("FIRE RATE",i.stats.fireRate)}${n("RANGE",i.stats.range)}${n("HANDLING",i.stats.handling)}${n("MAGAZINE",i.stats.mag)}</div>
      <div class="wd-profile">
        <div class="wdp-head"><small>DAMAGE FALLOFF PROFILE</small><b>${i.falloffStart}M \u2192 ${i.falloffEnd}M</b></div>
        <div class="wdp-bar"><i class="full"></i><i class="soft" style="width:${o.toFixed(1)}%"></i><i class="drop" style="left:${o.toFixed(1)}%"></i><i class="min" style="left:${(o+(100-o)*(1-c/100)).toFixed(1)}%"></i></div>
        <div class="wdp-labels"><span>0M</span><span>100%</span><span>${i.falloffStart}M</span><span>${i.falloffEnd}M</span><span>${c}% MIN</span></div>
      </div>
      <div class="wd-numbers">
        <div><small>FIRE MODE</small><b>${i.mode}</b></div>
        <div><small>DMG / SHOT</small><b>${r}</b></div>
        <div><small>HEADSHOT</small><b>${i.headMult.toFixed(1)}\xD7</b></div>
        <div><small>ADS ZOOM</small><b>${i.zoom.toFixed(2)}\xD7</b></div>
        <div><small>RELOAD</small><b>${i.reload.toFixed(2)}S</b></div>
        <div><small>SWAP</small><b>${i.switchTime.toFixed(2)}S</b></div>
      </div>
      <div class="wd-tip"><small>TACTICAL NOTE</small><p>${l[i.id]||""}</p></div>`,this.refreshDeploySummary(),this.weaponDetailKey=t}renderDifficultyCards(){let t=this.$["difficulty-cards"];t.innerHTML="";for(let e of["recruit","regular","veteran"]){let i=ar[e],n=document.createElement("button");n.type="button",n.className="dcard"+(e==="veteran"?" warn":""),n.dataset.diff=e;let r=`RESPAWNS ${i.lives-1} \xB7 ${i.countMod>0?"+1 HOSTILE":i.countMod<0?"\u22121 HOSTILE":"STANDARD COUNT"} \xB7 SCORE \xD7${i.scoreMult.toFixed(2)}`;n.innerHTML=`<b>${i.label}</b><small>${r}</small>`,n.title=i.desc,n.addEventListener("click",()=>{this.audio.uiClick(),this.selectDifficultyCard(e)}),n.addEventListener("mouseenter",()=>this.audio.uiHover()),t.appendChild(n)}}selectDifficultyCard(t,e=!1){this.selectedDiff=t,document.querySelectorAll(".dcard").forEach(i=>i.classList.toggle("selected",i.dataset.diff===t)),this.refreshDeploySummary()}refreshDeploySummary(){let t=be[this.selectedWeapon],e=ar[this.selectedDiff];!t||!e||(this.$["deploy-summary"].innerHTML=`<span>START <b>${t.short}</b></span><span>THREAT <b>${e.label}</b></span><span>WAVES <b>8</b></span><span>LIVES <b>${e.lives}</b></span>`)}populateMenuRecord(){let t=this.best,e=(i,n)=>{this.$[i].textContent=n};e("menu-best-score",t?String(t.score).padStart(6,"0"):"000000"),e("menu-best-wave",t?`WAVE ${String(t.wave).padStart(2,"0")}`:"\u2014"),e("menu-best-diff",t&&t.difficulty?(ar[t.difficulty]?.label||String(t.difficulty).toUpperCase())+(t.victory?" \xB7 CLEAR":""):"\u2014"),this.$["best-val"].textContent=t?String(t.score):"0"}showOnlyScreen(t){for(let e of this.screens)this.$[e].classList.toggle("active",e===t);this.$["screen-manual"].classList.remove("active")}openLoadout(){this.state="loadout",this.app.dataset.state="loadout",this.showOnlyScreen("screen-loadout")}goMenu(){this.audio.uiBack(),this.audio.stopGunship(),this.audio.resume(),this.rebuildArena(),this.state="menu",this.app.dataset.state="menu",this.$.hud.classList.add("hidden"),this.$["screen-death"].classList.remove("show"),this.$["fx-scope"].classList.remove("active"),this.$["fx-damage"].style.opacity=0,this.$["fx-hitflash"].style.opacity=0,this.hideWeapon(),document.pointerLockElement&&document.exitPointerLock(),this.showOnlyScreen("screen-menu"),this.populateMenuRecord(),this.menuT=.6}openManual(){let t=this.state==="paused"?"paused":this.state==="menu"?"menu":this.state==="loadout"?"loadout":null;t&&(this.manualFrom=t,this.audio.resume(),this.audio.uiClick(),this.$["screen-manual"].classList.add("active"))}closeManual(){this.$["screen-manual"].classList.remove("active"),this.audio.uiBack(),this.manualFrom=null}hideWeapon(){this.weaponRoot.visible=!1;for(let t of be)this.rigs[t.id]&&(this.rigs[t.id].root.visible=!1)}bindEvents(){let t=(e,i,n)=>{let r=this.$[e]||this.el(e);r&&r.addEventListener(i,n)};t("btn-deploy","click",()=>{this.audio.resume(),this.audio.uiDeploy(),this.openLoadout()}),t("btn-loadout","click",()=>{this.audio.resume(),this.audio.uiClick(),this.openLoadout()}),t("btn-manual","click",()=>this.openManual()),t("btn-loadout-back","click",()=>{this.audio.uiBack(),this.goMenu()}),t("loadout-back","click",()=>{this.audio.uiBack(),this.goMenu()}),t("btn-launch","click",()=>this.startMatch()),t("manual-close","click",()=>this.closeManual()),t("manual-done","click",()=>this.closeManual()),t("btn-resume","click",()=>this.resumeGame()),t("btn-pause-manual","click",()=>this.openManual()),t("btn-restart","click",()=>{this.audio.uiClick(),this.startMatch()}),t("btn-abort","click",()=>{this.$["screen-pause"].classList.remove("active"),this.goMenu()}),t("btn-retry","click",()=>{this.audio.uiClick(),this.startMatch()}),t("btn-result-menu","click",()=>this.goMenu()),document.querySelectorAll(".menu-btn, .deploy-btn, .ghost-btn").forEach(e=>e.addEventListener("mouseenter",()=>this.audio.uiHover())),t("sens-slider","input",e=>{this.settings.sensitivity=parseFloat(e.target.value),this.$["sens-val"].textContent=this.settings.sensitivity.toFixed(2),this.saveSettings()}),t("vol-slider","input",e=>{this.settings.volume=parseFloat(e.target.value),this.$["vol-val"].textContent=Math.round(this.settings.volume*100)+"%",this.audio.setVolume(this.settings.volume),this.saveSettings()}),t("invert-toggle","change",e=>{this.settings.invertY=e.target.checked,this.saveSettings()});for(let e of this.streakButtons)e.addEventListener("click",()=>{this.state==="playing"&&this.activateStreak(e.dataset.streak)});window.addEventListener("keydown",e=>this.onKeyDown(e)),window.addEventListener("keyup",e=>this.onKeyUp(e)),window.addEventListener("blur",()=>this.clearInput()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="playing"&&this.pauseGame()}),document.addEventListener("pointerlockchange",()=>{let e=document.pointerLockElement===this.canvas;!e&&this.state==="playing"&&(this._resuming||this.pauseGame()),e&&(this.$["lock-hint"].classList.remove("show"),this.audio.resume())}),document.addEventListener("pointerlockerror",()=>{this.state==="playing"&&this.$["lock-hint"].classList.add("show")}),this.canvas.addEventListener("mousedown",e=>this.onMouseDown(e)),window.addEventListener("mouseup",e=>this.onMouseUp(e)),window.addEventListener("mousemove",e=>this.onMouseMove(e)),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),this.canvas.addEventListener("wheel",e=>this.onWheel(e),{passive:!1}),window.addEventListener("resize",()=>this.onResize()),this.updateViewportMode()}updateViewportMode(){let t=window.matchMedia&&window.matchMedia("(hover: none) and (pointer: coarse)").matches,e=window.innerWidth<=860||window.innerHeight<=480,i=t||e;this.$["screen-touch"].classList.toggle("active",i),i&&this.state==="playing"&&this.pauseGame()}clearInput(){this.keys&&this.keys.clear(),this.inp&&(this.inp.fireHeld=!1,this.inp.ads=!1,this.inp.fireBuffer=0,this.inp.jumpBuffer=0)}onResize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix()),this.weaponCamera&&(this.weaponCamera.aspect=t/e,this.weaponCamera.updateProjectionMatrix()),this.updateViewportMode()}onKeyDown(t){if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")){t.code==="Escape"&&t.target.blur();return}let e=t.code;if(this.$["screen-manual"].classList.contains("active")){e==="Escape"&&(t.preventDefault(),this.closeManual());return}if(e==="Escape"){t.preventDefault(),this.state==="playing"?this.pauseGame():this.state==="paused"?this.resumeGame():this.state==="loadout"&&this.goMenu();return}if(this.state==="loadout"&&e==="Enter"){t.preventDefault(),this.startMatch();return}if(this.state==="result"&&e==="KeyR"){this.startMatch();return}this.state!=="playing"&&this.state!=="dead"||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e)&&t.preventDefault(),!t.repeat&&(this.keys.add(e),!(this.state!=="playing"||!this.player?.alive)&&(e==="Space"&&(this.inp.jumpBuffer=.12),e==="KeyR"&&this.startReload(),e==="KeyG"&&this.throwGrenade(),e==="KeyC"&&(this.crouchToggle=!this.crouchToggle),e==="KeyQ"&&this.switchWeapon((this.weaponIndex+3)%be.length),e==="KeyE"&&this.switchWeapon((this.weaponIndex+1)%be.length),e==="Digit1"&&this.switchWeapon(0),e==="Digit2"&&this.switchWeapon(1),e==="Digit3"&&this.switchWeapon(2),e==="Digit4"&&this.switchWeapon(3),e==="KeyZ"&&this.activateStreak("uav"),e==="KeyX"&&this.activateStreak("airstrike"),e==="KeyV"&&this.activateStreak("gunship"))))}onKeyUp(t){this.keys&&this.keys.delete(t.code)}requestLock(){if(this.canvas.requestPointerLock&&!(window.matchMedia&&window.matchMedia("(hover: none) and (pointer: coarse)").matches))try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.state==="playing"&&this.$["lock-hint"].classList.add("show")})}catch{this.state==="playing"&&this.$["lock-hint"].classList.add("show")}}onMouseDown(t){if(!(this.state!=="playing"||!this.inp)&&t.target===this.canvas){if(document.pointerLockElement!==this.canvas){this.requestLock();return}this.player?.alive&&(t.button===0&&(this.inp.fireHeld=!0,this.inp.fireBuffer=.22),t.button===2&&(this.inp.ads=!0),t.button===1&&(t.preventDefault(),this.throwGrenade()))}}onMouseUp(t){this.inp&&(t.button===0&&(this.inp.fireHeld=!1),t.button===2&&(this.inp.ads=!1))}onMouseMove(t){if(this.state!=="playing"||document.pointerLockElement!==this.canvas||!this.player?.alive)return;let e=t.movementX||0,i=t.movementY||0;if(Math.abs(e)>500||Math.abs(i)>500)return;let n=this.gun,r=this.currentDef(),a=r?r.zoom:1,o=ie(1,.42+.58/a,Ne(n.adsT)),l=.00215*this.settings.sensitivity*o;this.player.yaw-=e*l,this.player.pitch-=i*l*(this.settings.invertY?-1:1),this.player.pitch=ut(this.player.pitch,-1.46,1.46),n.mouseSwayX+=e,n.mouseSwayY+=i}onWheel(t){if(this.state!=="playing"||(t.preventDefault(),document.pointerLockElement!==this.canvas))return;let e=t.deltaY>0?1:-1;this.switchWeapon((this.weaponIndex+e+be.length)%be.length)}rebuildArena(){for(let t of this.enemies)this.disposeEnemyModel(t);this.enemies.length=0,Gl(this.world),this.world.initMeshes(),this.buildRadarBase(),this.effects.reset(),this.mapDirty=!1}disposeEnemyModel(t){!t||!t.model||(this.scene.remove(t.model),t.model.traverse(e=>{e.isMesh&&(e.geometry?.dispose?.(),Array.isArray(e.material)?e.material.forEach(i=>i.dispose?.()):e.material?.dispose?.()),e.isSprite&&e.material?.dispose?.()}))}startMatch(){this.audio.resume(),this.audio.uiDeploy(),this.$["screen-manual"].classList.remove("active"),this.rebuildArena(),this.mapDirty=!1,this.diff=ar[this.selectedDiff],this.resetMatchState(),this.showOnlyScreen(null),this.$.hud.classList.remove("hidden"),this.$["screen-death"].classList.remove("show"),this.$["fx-respawn"].style.opacity="0",this.$["lock-hint"].classList.remove("show"),this.app.dataset.state="playing",this.state="playing",this.audio.resume(),this.lastFrame=performance.now(),this._lockPending=!0,this.requestLock()}resetMatchState(){let t=qi.playerSpawn;this.time=0,this.accum=0,this.lastFrame=performance.now(),this.score=0,this.streak=0,this.killChain=0,this.lastKillTime=-99,this.rewards={uav:!1,airstrike:!1,gunship:!1},this.streakAwarded={uav:!1,airstrike:!1,gunship:!1},this.uavUntil=0,this.uavNextPing=0,this.gunshipUntil=0,this.gunshipNextShot=0,this.airstrikeActiveUntil=0,this.wave=0,this.nextWave=1,this.waveState="intermission",this.intermissionT=3.8,this.waveQueue=[],this.aliveCap=4,this.spawnTimer=0,this.wavesCleared=0,this.endAt=0,this.endVictory=!1,this.pendingDefeat=!1,this.timedExplosions.length=0;for(let e of this.grenades)this.scene.remove(e.mesh);this.grenades.length=0,this.pendingThrows=[],this.jetModel&&(this.jetModel.visible=!1),this.gunshipModel&&(this.gunshipModel.visible=!1),this.mapDirty=!1,this.hitFlash=0,this.shake=0,this.scopeOn=!1,this.announceUntil=0,this.toastUntil=0,this.hitUntil=0,this.killBannerUntil=0,this.endAnnounced=!1,this.airstrikeJet=null,this.jetLockUntil=0,this.gunshipLockUntil=0,this.gunshipPlaneActive=!1,this.orbitA=.5,this.stats={shots:0,hits:0,kills:0,headshots:0,deaths:0,grenadeKills:0,streakKills:0,time:0,score:0,bestStreak:0},this._pipTotal=this.diff.lives,this.crouchToggle=!1,this.player={pos:new I(t.x,t.y,t.z),vel:new I,yaw:t.yaw||0,pitch:0,onGround:!0,crouching:!1,currentHeight:Ln,eye:rr,camY:t.y+rr,sprinting:!1,sprintT:0,health:100,maxHealth:100,lastDamageTime:-99,alive:!0,lives:this.diff.lives,spawnProtection:2.2,stepDist:0,bobPhase:0,bobAmt:0,landDip:0,deadT:0,strafeInput:0,eyePos(){return{x:this.pos.x,y:this.pos.y+(this.crouching?1.06:1.64),z:this.pos.z}}},this.inp={fireHeld:!1,ads:!1,fireBuffer:0,jumpBuffer:0},this.keys=new Set,this.weaponIndex=ut(this.selectedWeapon,0,be.length-1),this.arsenal=be.map(e=>({def:e,mag:e.mag,reserve:e.reserve})),this.gun={fireCooldown:0,fireBuffer:0,bloom:0,lastShotTime:-99,recoilIndex:0,recoilPitch:0,recoilYaw:0,recoilRecoverDelay:0,reloading:!1,reloadT:0,reloadDur:0,reloadEmpty:!1,adsT:0,kick:0,flashT:0,cycleT:0,lowerT:0,switchT:0,switchPhase:"idle",switching:!1,pendingIndex:-1,throwT:0,throwSpawned:!0,mouseSwayX:0,mouseSwayY:0,lookIdleX:0,extraSpread:0,bobTime:0},this.clearEnemies(),this.weaponRoot.visible=!0,this.setWeaponRig(this.weaponIndex),this.$["grenade-count"].textContent="3",this.player.grenades=3,this.$["hud-hints"].classList.remove("fade"),this.hintsHideAt=14,this.$["fx-scope"].classList.remove("active");for(let e of this.$["enemy-markers"].children)e.classList.add("hidden");this.$.killfeed.innerHTML="",this.$["score-popups"].innerHTML="",this.$["hit-dirs"].innerHTML="",this.cache={},this.updateLivesPips(),this.buildWeaponSlots(),this.syncCamera(.016,!0),this.announce("SECTOR 07 // DUSTLINE OUTPOST","HOLD THE SECTOR","WAVE 01 INBOUND IN 4 SECONDS","",3.2)}clearEnemies(){for(let t of this.enemies)this.disposeEnemyModel(t);this.enemies.length=0}pauseGame(){this.state==="playing"&&(this.state="paused",this.app.dataset.state="paused",this.clearInput(),document.pointerLockElement&&document.exitPointerLock(),this.$["lock-hint"].classList.remove("show"),this.$["pause-wave"].textContent=`${String(Math.max(1,this.wave)).padStart(2,"0")} / 0${hn}`,this.$["pause-score"].textContent=this.score.toLocaleString("en-US"),this.$["pause-time"].textContent=co(this.time),this.$["pause-hostiles"].textContent=String(this.aliveHostileCount()).padStart(2,"0"),this.showOnlyScreen("screen-pause"))}resumeGame(){this.state==="paused"&&(this.audio.uiClick(),this.audio.resume(),this.showOnlyScreen(null),this.state="playing",this.app.dataset.state="playing",this.lastFrame=performance.now(),this.clearInput(),this.requestLock())}loop(t){requestAnimationFrame(this.boundLoop);let e=(t-this.lastFrame)/1e3;this.lastFrame=t,e>0||(e=.016),e=Math.min(e,.05),this.realTime+=e,this.state==="menu"||this.state==="loadout"?(this.menuT+=e,this.updateMenuCamera(e),this.effects&&this.effects.update(e*.25)):this.state==="playing"||this.state==="dead"?this.update(e):(this.state==="paused"||this.state==="result")&&this.effects&&this.state==="result"&&this.effects.update(e*.4),this.render()}updateMenuCamera(t){let e=this.menuT,i=.64+Math.sin(e*.055)*.42,n=43;this.camera.fov=52,this.camera.updateProjectionMatrix(),this.camera.position.set(Math.cos(i)*n,17.5+Math.sin(e*.13)*1.3,Math.sin(i)*n+2),this.camera.rotation.set(0,0,0),this.camera.lookAt(0,4.2,1.5),this.dust&&(this.dust.rotation.y=e*.008)}render(){this.renderer&&(this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.state==="playing"&&this.weaponRoot.visible&&(this.renderer.clearDepth(),this.renderer.render(this.weaponScene,this.weaponCamera)))}update(t){this.time+=t,this.state==="playing"&&(this.stats.time=this.time),this.inp.fireBuffer=Math.max(0,this.inp.fireBuffer-t),this.inp.jumpBuffer=Math.max(0,this.inp.jumpBuffer-t),this.hitFlash=Math.max(0,this.hitFlash-t*2.2),this.shake=Math.max(0,this.shake-t*(1.6+this.shake*2.2)),this.state==="playing"&&this.player.alive&&this.updatePlayer(t),this.player&&this.state==="dead"&&this.updateDead(t),this.syncCamera(t,!1),this.state==="playing"&&this.player.alive&&(this.updateWeapon(t),this.updateGrenades(t)),this.updateTimedExplosions(),this.updateEnemies(t),this.updateWaves(t),this.updateStreaks(t),this.updateAirstrikeVisuals(t),this.updateGunshipVisuals(t),this.world.flushDirty(),this.effects.update(t),this.dust&&(this.dust.rotation.y+=t*.008),this.announceUntil&&this.time>this.announceUntil&&(this.announceUntil=0,this.$.announce.classList.remove("show")),this.toastUntil&&this.time>this.toastUntil&&(this.toastUntil=0,this.$["streak-toast"].classList.remove("show")),this.killBannerUntil&&this.time>this.killBannerUntil&&(this.killBannerUntil=0,this.$["kill-banner"].classList.remove("show")),this.hintsHideAt&&this.time>this.hintsHideAt&&(this.hintsHideAt=0,this.$["hud-hints"].classList.add("fade")),this.updateHUD(t)}updatePlayer(t){let e=this.player,i=this.gun,n=this.currentDef(),r=this.world,a=this.keys,o=a.has("ControlLeft")||a.has("ControlRight")||a.has("KeyC")||this.crouchToggle;o&&!e.crouching?(e.crouching=!0,e.currentHeight=jh):!o&&e.crouching&&(r.collides(e.pos.x,e.pos.y,e.pos.z,yo,Ln+.02)||(e.crouching=!1,e.currentHeight=Ln));let l=(a.has("KeyW")||a.has("ArrowUp")?1:0)-(a.has("KeyS")||a.has("ArrowDown")?1:0),c=(a.has("KeyD")||a.has("ArrowRight")?1:0)-(a.has("KeyA")||a.has("ArrowLeft")?1:0),h=0,u=0;if(l||c){let A=-Math.sin(e.yaw),D=-Math.cos(e.yaw),U=Math.cos(e.yaw),g=-Math.sin(e.yaw);h=A*l+U*c,u=D*l+g*c;let y=Math.hypot(h,u);h/=y,u/=y}let d=this.inp.fireHeld||this.inp.fireBuffer>0||i.fireCooldown>0,x=(a.has("ShiftLeft")||a.has("ShiftRight"))&&l>0&&!c&&!e.crouching&&!this.inp.ads&&!i.reloading&&!i.switching&&i.throwT<=0&&!d&&e.onGround;e.sprinting=x,e.sprintT=_e(e.sprintT,x?1:0,x?9:13,t);let _=e.crouching?2.55:4.55;e.sprinting&&(_=6.55),_*=n.moveMult;let m=Ne(i.adsT);_*=ie(1,n.adsMoveMult,m),i.reloading&&(_*=.94),i.throwT>0&&(_*=.85);let p=!e.onGround;if(h!==0||u!==0){let A=h*_,D=u*_;e.vel.x=_e(e.vel.x,A,p?4:12.5,t),e.vel.z=_e(e.vel.z,D,p?4:12.5,t)}else e.vel.x=_e(e.vel.x,0,p?1.1:10.5,t),e.vel.z=_e(e.vel.z,0,p?1.1:10.5,t);this.inp.jumpBuffer>0&&e.onGround&&(e.crouching&&(r.collides(e.pos.x,e.pos.y,e.pos.z,yo,Ln+.02)||(e.crouching=!1,this.crouchToggle=!1,e.currentHeight=Ln)),e.crouching||(e.vel.y=6.35,e.onGround=!1,this.inp.jumpBuffer=0,this.audio.playJump())),e.onGround||(e.vel.y-=19.5*t);let b=e.onGround,T=Math.max(0,-e.vel.y);if(fo(r,e.pos,e.vel,t,yo,e.crouching?jh:Ln,!e.crouching)){if(!b){let A=ut(T/9,0,1);e.landDip=Math.min(.16,-.03-A*.12),T>2&&(this.audio.playLand(.45+A*.65),this.shake=Math.max(this.shake,.06+A*.1))}e.vel.y<0&&(e.vel.y=0),e.onGround=!0}else e.onGround=!1;e.pos.x=ut(e.pos.x,-34.35,34.35),e.pos.z=ut(e.pos.z,-34.35,34.35);for(let A of this.enemies){if(!A.alive||Math.abs(A.pos.y-e.pos.y)>1.4)continue;let D=e.pos.x-A.pos.x,U=e.pos.z-A.pos.z,g=Math.hypot(D,U),y=.64*Math.max(1,A.size);if(g>.001&&g<y){let w=e.pos.x+D/g*(y-g),N=e.pos.z+U/g*(y-g);r.collides(w,e.pos.y,e.pos.z,yo,e.currentHeight)||(e.pos.x=w,e.pos.z=N)}}e.pos.y<.5&&this.respawnPlayer();let R=Math.hypot(e.vel.x,e.vel.z);if(e.onGround&&R>1.1){e.stepDist+=R*t;let A=e.sprinting?2.25:e.crouching?1.75:1.85;e.stepDist>A&&(e.stepDist=0,this.audio.playFootstep(e.sprinting,e.crouching))}else e.stepDist=0;e.strafeInput=c,e.landDip=_e(e.landDip,0,10,t),e.health<e.maxHealth&&this.time-e.lastDamageTime>ql&&(e.health=Math.min(e.maxHealth,e.health+Pm*t),e.health>=e.maxHealth&&(e.health=e.maxHealth)),e.spawnProtection=Math.max(0,e.spawnProtection-t)}updateDead(t){let e=this.player;e.deadT+=t,this.deathTimer-=t;let i=this.deathTotal||3.2,n=Math.max(0,this.deathTimer);this.$["respawn-fill"].style.width=`${ut(n/i,0,1)*100}%`,this.$["respawn-count"].textContent=n.toFixed(1),this.deathTimer<=0&&(e.lives>0?this.respawnPlayer():this.endMatch(!1))}respawnPlayer(){let t=this.player,e=this.gun,i=this.world,n=qi.playerSpawns[0],r=-1;for(let a of qi.playerSpawns){let o=0;for(let c of this.enemies)c.alive&&(o+=Math.max(0,1-Math.hypot(c.pos.x-a.x,c.pos.z-a.z)/16));let l=-o+(a===qi.playerSpawns[0]?.1:0);l>r&&(r=l,n=a)}t.pos.set(n.x,n.y,n.z),t.vel.set(0,0,0),t.yaw=n.yaw||0,t.pitch=0,t.alive=!0,t.onGround=!0,t.crouching=!1,this.crouchToggle=!1,t.currentHeight=Ln,t.eye=rr,t.camY=t.pos.y+rr,t.health=t.maxHealth,t.lastDamageTime=-99,t.spawnProtection=2.8,t.sprinting=!1,t.sprintT=0,t.deadT=0,t.landDip=0,t.bobAmt=0;for(let a of this.arsenal)a.mag=a.def.mag,a.reserve=a.def.reserve;t.grenades=3,this.$["grenade-count"].textContent="3",Object.assign(e,{fireCooldown:0,fireBuffer:0,bloom:0,recoilPitch:0,recoilYaw:0,recoilIndex:0,reloading:!1,adsT:0,kick:0,flashT:0,cycleT:0,switching:!1,switchPhase:"idle",switchT:0,lowerT:0,throwT:0,pendingIndex:-1,extraSpread:0}),this.inp.fireHeld=!1,this.inp.ads=!1,this.inp.fireBuffer=0,this.weaponRoot.visible=!0,this.setWeaponRig(this.weaponIndex),this.$["screen-death"].classList.remove("show"),this.$["fx-respawn"].style.opacity="1",requestAnimationFrame(()=>{this.$["fx-respawn"].style.opacity="0"}),this.app.dataset.state="playing",this.state="playing",this.hitFlash=0,this.shake=0,this.streak=0,this.killChain=0,this.streakAwarded={uav:!1,airstrike:!1,gunship:!1},this.updateLivesPips(),this.announce("REINFORCEMENTS","OPERATOR REDEPLOYED","STREAK RESET \u2014 RESUPPLIED AT SOUTH GATE","teal",2.4),this.audio.playSting("redeploy"),this.cache={}}syncCamera(t,e=!1){let i=this.player;if(!i)return;let n=this.gun;if(!n)return;let r=this.currentDef(),a=i.crouching?Cm:rr,o=Math.hypot(i.vel.x,i.vel.z);i.bobAmt=_e(i.bobAmt,i.onGround&&i.alive?ut(o/4.6,0,1.35):0,9,t),i.onGround&&o>.5&&i.alive&&(i.bobPhase+=t*(i.sprinting?11.5:8.8)*ut(o/4.6,.6,1.45));let l=ie(1,.22,Ne(n.adsT)),c=Math.sin(i.bobPhase*2)*.026*i.bobAmt*l,h=Math.sin(i.bobPhase)*.02*i.bobAmt*l,u=!i.alive,d=Ne(ut((i.deadT||0)/1.15,0,1)),f=i.pos.y+a;e?i.camY=f:i.camY=_e(i.camY,u?i.pos.y+ie(a,.28,d):f,u?4:16,t),i.eye===void 0&&(i.eye=a),i.eye=e?a:_e(i.eye,a,14,t);let x=this.shake,_=this.time,m=(Math.sin(_*93.1)+Math.sin(_*61.3+1.7))*.5*x*.035,p=(Math.sin(_*77.3+.6)+Math.sin(_*49.9))*.5*x*.03,b=Math.sin(_*68.7+2.1)*x*.03,T=i.pitch+n.recoilPitch*Dn+m,S=i.yaw-n.recoilYaw*Dn+Math.cos(i.bobPhase)*.0016*i.bobAmt*l+p,R=-i.strafeInput*.012*(1-Ne(n.adsT)*.6)+b;if(u&&(R+=d*.7,T=ie(i.pitch,-.22,d)+n.recoilPitch*Dn),this.camera.position.set(i.pos.x+h+0,i.camY+c+i.landDip+0,i.pos.z),this.camera.position.x+=Math.sin(_*87.7)*x*.03,this.camera.position.y+=Math.cos(_*91.1)*x*.028,this.camera.rotation.set(T,S,R),r&&!u){let A=Ne(n.adsT),D=Xl/ie(1,r.zoom,A)*(1+(Im-1)*Ne(i.sprintT)*(1-A)),U=e?D:_e(this.camera.fov,D,18,t);(Math.abs(U-this.camera.fov)>.005||e)&&(this.camera.fov=U,this.camera.updateProjectionMatrix())}else u&&(this.camera.fov=_e(this.camera.fov,Xl,6,t),this.camera.updateProjectionMatrix());this.camera.updateMatrixWorld(),this.weaponCamera.rotation.z=u?0:ie(0,R,.45)+Math.sin(_*68.7)*x*.01,this.weaponCamera.updateMatrixWorld()}currentEntry(){return this.arsenal[this.weaponIndex]}currentDef(){return be[this.weaponIndex]}currentRig(){return this.rigs[this.currentDef().id]}setWeaponRig(t){let e=be[t].id;for(let n of be)this.rigs[n.id].root.visible=n.id===e;let i=this.rigs[e];i.flash.visible=!1,this.resetRigParts(i),this.gun.flashT=0}resetRigParts(t){for(let e of["mag","pump","bolt"]){let i=t[e],n=t.base[e];!i||!n||(i.position.set(n.x,n.y,n.z),i.rotation.set(n.rx,n.ry,n.rz))}}startReload(){let t=this.gun,e=this.currentEntry(),i=e.def,n=this.player;t.reloading||t.switching||t.throwT>0||!n.alive||e.mag>=i.mag||e.reserve<=0||(t.reloading=!0,t.reloadEmpty=e.mag===0,t.reloadDur=t.reloadEmpty?i.reloadEmpty:i.reload,t.reloadT=t.reloadDur,this.audio.playReload(i.audio,t.reloadDur,t.reloadEmpty))}cancelReload(){let t=this.gun;t.reloading&&(t.reloading=!1,t.reloadT=0)}finishReload(){let t=this.gun,e=this.currentEntry(),n=e.def.mag-e.mag,r=Math.min(n,e.reserve);e.mag+=r,e.reserve-=r,t.reloading=!1,t.reloadT=0}switchWeapon(t){let e=this.gun;if(!(!this.player.alive||t===this.weaponIndex&&!e.switching)&&!(t===this.weaponIndex&&e.switching)&&!(e.switching&&e.pendingIndex===t)){if(e.switching){e.pendingIndex=t;return}e.switching=!0,e.switchPhase="lower",e.pendingIndex=t,e.switchT=be[this.weaponIndex].switchTime*.42,e.adsT=0,this.inp.ads=!1,e.reloading&&(e.reloading=!1,e.reloadT=0),e.throwT>0&&(e.throwT=0),this.audio.playWeaponSwitch()}}updateSwitch(t){let e=this.gun;if(!e.switching){e.lowerT=_e(e.lowerT,0,18,t);return}if(e.lowerT=_e(e.lowerT,e.switchPhase==="lower"?1:0,e.switchPhase==="lower"?22:15,t),e.switchT-=t,e.switchT<=0){if(e.switchPhase==="lower")e.pendingIndex>=0&&e.pendingIndex!==this.weaponIndex&&(this.weaponIndex=e.pendingIndex,e.pendingIndex=-1,this.setWeaponRig(this.weaponIndex),e.recoilIndex=0,e.bloom=0,e.fireBuffer=0),e.switchPhase="raise",e.switchT=be[this.weaponIndex].switchTime*.58,this.audio.playEquip();else if(e.switching=!1,e.switchPhase="idle",e.switchT=0,e.lowerT=0,e.pendingIndex>=0){let i=e.pendingIndex;e.pendingIndex=-1,this.switchWeapon(i)}}}effectiveSpread(t=this.currentDef()){let e=this.gun,i=this.player,n=Ne(e.adsT),r=Math.hypot(i.vel.x,i.vel.z),a=ie(t.spreadHip,t.spreadAds,n);return a+=t.moveSpread*ut(r/4.55,0,1.45)*ie(1,.5,n),a+=Math.abs(i.vel.y)*.25*ie(1,.35,n),i.onGround||(a+=t.jumpSpread*ie(1,.25,n)*.35),i.sprinting&&(a+=1.4*(1-n)),i.crouching&&(a*=t.crouchSpread),a+=e.bloom*ie(1,.5,n),Math.max(a,t.spreadAds)}updateWeapon(t){let e=this.gun,i=this.player,n=this.currentDef(),r=this.currentEntry(),a=this.inp;e.fireCooldown=Math.max(0,e.fireCooldown-t),e.fireBuffer=Math.max(0,e.fireBuffer-t),this.updateSwitch(t);let o=a.ads&&!e.switching&&!e.reloading&&e.throwT<=0&&i.sprintT<.5&&i.alive;if((e.switching||e.reloading||e.throwT>0)&&(a.ads=a.ads&&!e.reloading),e.adsT=ut(e.adsT+(o?1:-1)*t/n.adsTime,0,1),e.throwT>0&&(e.throwT-=t,!e.throwSpawned&&e.throwT<=.34&&(e.throwSpawned=!0,this.spawnGrenade()),e.throwT<0&&(e.throwT=0)),e.reloading&&(e.reloadT-=t,e.reloadT<=0&&this.finishReload()),!e.switching&&e.throwT<=0&&e.fireCooldown<=0&&(n.mode==="AUTO"&&a.fireHeld||a.fireBuffer>0)&&!e.reloading)if(r.mag>0)this.fireWeapon(n);else if(r.reserve>0)a.fireBuffer=0,this.audio.playDryFire(),e.fireCooldown=.18,this.startReload();else{a.fireBuffer=0,this.audio.playDryFire(),e.fireCooldown=.28;let u=this.arsenal.findIndex((d,f)=>f!==this.weaponIndex&&(d.mag>0||d.reserve>0));u>=0&&this.switchWeapon(u)}r.mag===0&&!e.reloading&&!e.switching&&e.throwT<=0&&r.reserve>0&&this.startReload(),this.time-e.lastShotTime>.11&&(e.recoilPitch=_e(e.recoilPitch,0,7.2,t),e.recoilYaw=_e(e.recoilYaw,0,7.2,t),e.bloom=Math.max(0,e.bloom-n.bloomRecover*t)),e.kick=_e(e.kick,0,19,t),e.extraSpread=_e(e.extraSpread,0,8,t),e.flashT>0&&(e.flashT-=t,e.flashT<=0&&(this.currentRig().flash.visible=!1)),e.cycleT>0&&(e.cycleT=Math.max(0,e.cycleT-t/(n.id==="shotgun"?.46:.52))),e.mouseSwayX=_e(e.mouseSwayX,0,10,t),e.mouseSwayY=_e(e.mouseSwayY,0,10,t);let l=!!n.scope&&e.adsT>.78&&!e.switching&&!e.reloading;l!==this.scopeOn&&(this.scopeOn=l,this.$["fx-scope"].classList.toggle("active",l),this.$.crosshair.classList.toggle("scoped",l),l&&this.audio.noise?.({dur:.12,vol:.03,type:"bandpass",f0:500,f1:1600,q:2})),this.updateViewModel(t),this.updateShells(t)}fireWeapon(t){let e=this.gun,i=this.player,n=this.currentEntry(),r=this.world,a=this.effects;n.mag--,e.fireCooldown=Yh[t.id],e.fireBuffer=0,this.inp.fireBuffer=0,e.lastShotTime=this.time;let o=t.recoil[e.recoilIndex%t.recoil.length];e.recoilIndex++,e.recoilPitch=ut(e.recoilPitch+o[0]*(.9+Math.random()*.2),-6,17),e.recoilYaw=ut(e.recoilYaw+o[1]*(.85+Math.random()*.3),-9,9);let l=this._v1.set(i.pos.x,i.camY,i.pos.z).clone(),c=this.camera.getWorldDirection(new I),h=new I().crossVectors(c,new I(0,1,0));h.lengthSq()<1e-5&&h.set(1,0,0),h.normalize();let u=new I().crossVectors(h,c).normalize(),d=this.effectiveSpread(t),f=135,x=!1,_=!1,m=!1,p=0,b=t.pellets||1;for(let A=0;A<b;A++){let D=(b>1?d+(t.pelletSpread||0):d)*Dn,U=$(se),g=Math.tan(D)*Math.sqrt(Math.random()),y=c.clone().addScaledVector(h,Math.cos(U)*g).addScaledVector(u,Math.sin(U)*g).normalize(),w=r.raycast(l.x,l.y,l.z,y.x,y.y,y.z,f),N=w?w.t:f,L=null;for(let G of this.enemies){if(!G.alive)continue;let V=_o(G,l.x,l.y,l.z,y.x,y.y,y.z,L?L.dist:N);V&&(L=V)}let B;if(L){x=!0,p++,B=new I(L.x,L.y,L.z);let G=ut((L.dist-t.falloffStart)/(t.falloffEnd-t.falloffStart),0,1),V=ie(1,t.falloffMin,G),Z=L.zone==="head"?t.headMult:L.zone==="legs"?.8:1,k=t.damage*V*Z,it=L.enemy.applyDamage(k,L.zone,y,{weaponId:t.id,weaponName:t.short,headshot:L.zone==="head",source:"player",pellet:b>1});L.zone==="head"&&(_=!0),it&&(m=!0),a.enemyHit(B,y,L.zone)}else w?(a.bulletImpact(w,y,w.type),this.damageBlockAt(w,t),B=new I(w.px,w.py,w.pz)):B=l.clone().addScaledVector(y,f);a.spawnTracer(l.clone().addScaledVector(y,.9).addScaledVector(h,.12).addScaledVector(u,-.12),B,t.tracerColor,t.tracerWidth,.09)}this.stats.shots++,x&&this.stats.hits++,x&&(this.showHitmarker(_,m),this.audio.playHit(_,m)),e.bloom=Math.min(t.bloomMax,e.bloom+t.bloomPerShot),e.kick=Math.min(2.2,e.kick+.8),this.shake=Math.min(1.2,this.shake+t.shake),e.extraSpread=Math.min(.6,e.extraSpread+.08);let T=this.currentRig();T.flash.visible=!0,T.flash.material.rotation=$(se);let S=$(.22,.34)*(t.id==="shotgun"||t.id==="sniper"?1.45:1);T.flash.scale.set(S,S,S),this.muzzleFlashTime=.045,e.flashT=.045,(t.id==="shotgun"||t.id==="sniper")&&(e.cycleT=1);let R=this._v3.set(i.pos.x,i.camY,i.pos.z).addScaledVector(c,1.2);a.flashLight(R,26,16757854,.055,12),this.audio.playGun(t.audio),this.ejectShell();for(let A of this.enemies)A.alive&&A.hearNoise({x:i.pos.x,y:i.pos.y,z:i.pos.z},42)}damageBlockAt(t,e){let i=e.id==="sniper"?44:e.id==="shotgun"?10:e.id==="smg"?9:15,n=this.world.damageBlock(t.x,t.y,t.z,i);n.destroyed&&(this.mapDirty=!0,n.explosive&&this.igniteBarrel(t.x,t.y,t.z))}updateViewModel(t){let e=this.gun,i=this.player,n=this.currentRig(),r=n.def,a=Ne(e.adsT),o=this._v1.copy(n.hipPos).lerp(n.adsPos,a),l=new Le(ie(n.hipRot.x,n.adsRot.x,a),ie(n.hipRot.y,n.adsRot.y,a),ie(n.hipRot.z,n.adsRot.z,a)),c=ut(e.mouseSwayX*9e-4,-.05,.05),h=ut(e.mouseSwayY*8e-4,-.04,.04),u=1-a*.72,d=this.time;o.x+=-c*u+Math.sin(d*1.25)*.0024*(1-a*.6),o.y+=h*u+Math.sin(d*1.85+.7)*.0028*(1-a*.5),l.y+=-c*.75*u+Math.sin(d*.9)*.003*u,l.x+=-h*.8*u+Math.sin(d*1.4)*.002*u,l.z+=c*.7*u;let f=1-a*.86;o.x+=Math.sin(i.bobPhase)*.011*i.bobAmt*f,o.y+=Math.abs(Math.cos(i.bobPhase))*.011*i.bobAmt*f-.008*i.bobAmt*f,l.z+=Math.sin(i.bobPhase)*.012*i.bobAmt*f,o.y+=ut(-i.vel.y*.0045,-.03,.035)*(1-a*.6),l.x+=ut(-i.vel.y*.008,-.06,.06)*(1-a*.5);let x=Ne(i.sprintT)*(1-a);o.y-=.085*x,o.x+=.035*x,o.z+=.035*x,l.x-=.33*x,l.y+=.44*x,l.z+=.22*x,o.y+=i.landDip*.5;let _=e.kick;o.z+=.052*_*(1-a*.28),o.y+=.007*_,l.x+=.042*_*(1-a*.3),l.z+=$(-1,1)*.006*_;let m=e.lowerT;if(o.y-=.36*m,o.x+=.03*m,o.z+=.05*m,l.x-=.72*m,l.y-=.18*m,l.z+=.2*m,e.throwT>0){let p=ut(1-e.throwT/.55,0,1),b=Math.sin(p*Math.PI);o.y-=.11*b,o.x-=.025*b,l.z+=.28*b,l.x-=.12*b}if(this.resetRigParts(n),e.reloading){let p=ut(1-e.reloadT/e.reloadDur,0,1),b=Math.sin(Math.min(1,p*1.08)*Math.PI);o.y-=.085*b,o.x-=.025*b,o.z+=.015*b,l.z+=.3*b,l.x+=.16*b+.16*Math.sin(p*Math.PI*2)*.35;let T=Ne(ut((p-.12)/.2,0,1))*(1-Ne(ut((p-.56)/.2,0,1)));if(r.id==="shotgun"){if(n.pump&&n.base.pump){let S=.5-.5*Math.cos(ut((p-.08)/.78,0,1)*Math.PI*2);n.pump.position.z=n.base.pump.z+.12*Math.pow(Math.abs(Math.sin(ut((p-.08)/.78,0,1)*Math.PI*2)),1.5)}}else if(n.mag&&n.base.mag&&(n.mag.position.y=n.base.mag.y-.3*T,n.mag.position.z=n.base.mag.z+.05*T,n.mag.rotation.x=n.base.mag.rx+.45*T,n.mag.rotation.z=.2*T),n.bolt&&n.base.bolt&&r.id==="sniper"){let S=Ne(ut((p-.8)/.16,0,1));n.bolt.position.z=n.base.bolt.z+.1*Math.sin(S*Math.PI),n.bolt.rotation.x=.9*Math.sin(S*Math.PI)}}else if(e.cycleT>0){let p=1-e.cycleT,b=Math.sin(ut((p-.12)/.82,0,1)*Math.PI);r.id==="shotgun"&&n.pump&&n.base.pump?(n.pump.position.z=n.base.pump.z+.13*b,n.pump.rotation.x=n.base.pump.rx-.12*b,o.y-=.018*b,l.x+=.06*b,l.z-=.05*b):r.id==="sniper"&&n.bolt&&n.base.bolt&&(n.bolt.position.z=n.base.bolt.z+.11*b,n.bolt.rotation.x=1.05*b,o.z+=.02*b,l.z+=.06*b,l.x-=.045*b)}n.stock&&(n.stock.visible=a<.9),n.root.position.copy(o),n.root.rotation.set(l.x,l.y,l.z),n.flash.visible&&e.flashT<=0&&(n.flash.visible=!1)}ejectShell(){let t=this.gun,e=this.shells[this.shellCursor];this.shellCursor=(this.shellCursor+1)%this.shells.length;let i=Ne(t.adsT);e.mesh.visible=!0,e.alive=!0,e.life=.5,e.mesh.position.set(ie(.24,.05,i),ie(-.17,-.115,i),ie(-.38,-.32,i)),e.vel.set($(1.1,1.8),$(1,1.6),$(.2,.6)),e.spin.set($(-14,14),$(-14,14),$(-14,14))}updateShells(t){for(let e of this.shells)if(e.alive){if(e.life-=t,e.life<=0){e.alive=!1,e.mesh.visible=!1;continue}e.vel.y-=7.5*t,e.mesh.position.addScaledVector(e.vel,t),e.mesh.rotation.x+=e.spin.x*t,e.mesh.rotation.y+=e.spin.y*t,e.mesh.rotation.z+=e.spin.z*t}}throwGrenade(){let t=this.gun,e=this.player;if(!(t.throwT>0||t.switching||!e.alive)){if(e.grenades<=0){this.audio.playDryFire();return}e.grenades--,this.$["grenade-count"].textContent=String(e.grenades),t.throwT=.55,t.throwSpawned=!1,t.reloading&&(t.reloading=!1,t.reloadT=0),this.audio.playGrenadeThrow()}}spawnGrenade(){let t=this.player,e=this.gun,i=this.camera.getWorldDirection(new I),n=new I(Math.cos(t.yaw),0,-Math.sin(t.yaw)),r=new I(t.pos.x,t.camY,t.pos.z).addScaledVector(i,.55).addScaledVector(n,.24);r.y-=.14;let a=i.clone().multiplyScalar(15.2);a.y+=4.6,a.x+=t.vel.x*.35,a.z+=t.vel.z*.35,this.grenades.push({pos:r,vel:a,fuse:2.35,spin:new I($(-9,9),$(-9,9),$(-9,9)),mesh:this.makeGrenadeMesh(),radius:6.3,damage:190,bounceSound:0}),this.scene.add(this.grenades[this.grenades.length-1].mesh)}makeGrenadeMesh(){let t=new Kt,e=(l,c)=>new oe({color:l,emissive:c||0,emissiveIntensity:c?1.8:1}),i=new $t(new fe(.2,.24,.2),e(5069365));t.add(i);let n=new $t(new fe(.22,.055,.22),e(15037484));t.add(n);let r=new $t(new fe(.11,.08,.11),e(3357246));r.position.y=.15,t.add(r);let a=new $t(new fe(.035,.16,.06),e(12173250));a.position.set(.075,.1,0),t.add(a);let o=new $t(new fe(.05,.035,.05),e(16726831,16726831));return o.position.set(-.06,.15,.03),t.add(o),t}updateGrenades(t){let e=this.world,i=.16;for(let n=this.grenades.length-1;n>=0;n--){let r=this.grenades[n];if(r.fuse-=t,r.fuse<=0){this.scene.remove(r.mesh),this.grenades.splice(n,1),this.explode(new I(r.pos.x,r.pos.y,r.pos.z),{radius:r.radius,damage:r.damage,carve:2.35,source:"frag",label:"FRAG GRENADE",selfMult:.72,shake:.72,audioScale:1});continue}r.vel.y-=20*t;let a=2,o=t/a;for(let l=0;l<a;l++){let c=r.pos.x+r.vel.x*o;e.collides(c,r.pos.y-i,r.pos.z,i,i*2)?(Math.abs(r.vel.x)>1.2&&r.bounceSound<=0&&(this.audio.playGrenadeBounce(ut(Math.abs(r.vel.x)*.02,.04,.16)),r.bounceSound=.08),r.vel.x*=-.46,r.vel.z*=.82):r.pos.x=c;let h=r.pos.z+r.vel.z*o;e.collides(r.pos.x,r.pos.y-i,h,i,i*2)?(Math.abs(r.vel.z)>1.2&&r.bounceSound<=0&&(this.audio.playGrenadeBounce(ut(Math.abs(r.vel.z)*.02,.04,.16)),r.bounceSound=.08),r.vel.z*=-.46,r.vel.x*=.82):r.pos.z=h;let u=r.pos.y+r.vel.y*o;e.collides(r.pos.x,u-i,r.pos.z,i,i*2)?r.vel.y<-2.2?(this.audio.playGrenadeBounce(ut(Math.abs(r.vel.y)*.012,.04,.16)),r.vel.y*=-.38,r.vel.x*=.72,r.vel.z*=.72):(r.vel.y=0,r.vel.x*=Math.exp(-7*o),r.vel.z*=Math.exp(-7*o),Math.hypot(r.vel.x,r.vel.z)<.35&&(r.vel.x=0,r.vel.z=0)):r.pos.y=u,r.bounceSound>0&&(r.bounceSound-=o)}r.pos.x=ut(r.pos.x,-34.4,34.4),r.pos.z=ut(r.pos.z,-34.4,34.4),r.mesh.position.copy(r.pos),r.mesh.rotation.x+=r.spin.x*t,r.mesh.rotation.y+=r.spin.y*t,r.mesh.rotation.z+=r.spin.z*t}}igniteBarrel(t,e,i){let n=e;for(;this.world.get(t,n-1,i)===M.BARREL;)n--;let r=0;for(;this.world.get(t,n,i)===M.BARREL&&r++<4;)this.world.set(t,n,i,0),n++;this.world.flushDirty(),this.timedExplosions.push({time:this.time+.14,x:t+.5,y:Math.max(1.6,n-.4),z:i+.5,opts:{radius:4.9,damage:135,carve:2.05,source:"barrel",label:"FUEL BARREL",selfMult:.8,shake:.62,audioScale:.8}})}updateTimedExplosions(){for(let t=this.timedExplosions.length-1;t>=0;t--){let e=this.timedExplosions[t];e.traceFrom&&!e.traced&&this.time>=e.time-.24&&(e.traced=!0,this.effects.spawnTracer(e.traceFrom,new I(e.x,e.y,e.z),e.traceColor||16765562,e.traceWidth||.09,.17)),this.time>=e.time&&(this.timedExplosions.splice(t,1),this.explode(new I(e.x,e.y,e.z),e.opts))}}explode(t,e={}){let i=e.radius??6,n=e.damage??180,r=e.carve??2.2,a=e.source||"explosion",o=e.label||"EXPLOSION",l=e.selfMult??.6,c=this.effects,h=this.world,u=this.player,d=r>0?h.carveSphere(t.x,t.y,t.z,r,.22):[];d.length&&(this.mapDirty=!0);let f=[],x=new Set;for(let p of d)if(p.def?.debris&&f.push(...p.def.debris),p.explosive){let b=`${p.x},${p.z}`;x.has(b)||(x.add(b),this.timedExplosions.push({time:this.time+$(.06,.2),x:p.x+.5,y:p.y+.5,z:p.z+.5,opts:{radius:4.7,damage:125,carve:1.9,source:"barrel",label:"FUEL BARREL",selfMult:.8,shake:.55,audioScale:.75}}))}c.explosion(t,i,{palette:f.length?f.slice(0,12):void 0}),h.flushDirty();let _=this.camera.position.distanceTo(t);this.audio.playExplosion(_,this.audioPan(t),(e.audioScale??1)*(i/6)),this.shake=Math.min(1.7,this.shake+(e.shake??.62)*ut(1.15-_/42,.05,1));let m=[...this.enemies];for(let p of m){if(!p.alive)continue;let b=p.hitScale(),T=p.pos.x,S=p.pos.y+1.05*b,R=p.pos.z,A=Math.hypot(T-t.x,S-t.y,R-t.z);if(A>i+.9)continue;let D=!h.losClear(t.x,t.y+.35,t.z,T,S,R,.15),U=ut(1-A/(i+.6),0,1),g=n*Math.pow(U,.72);if(D&&(g*=.35),g<4)continue;let y=new I(T-t.x,.3,R-t.z).normalize();p.applyDamage(g,"body",y,{weaponId:a,weaponName:o,headshot:!1,source:a,explosive:!0})}if(u&&u.alive&&l>0){let p=this._v1.set(u.pos.x,u.pos.y+u.currentHeight*.5,u.pos.z),b=Math.hypot(p.x-t.x,p.y-t.y,p.z-t.z);if(b<i+.5){let T=!h.losClear(t.x,t.y+.35,t.z,p.x,p.y+.35,p.z,.15),S=ut(1-b/(i+.5),0,1),R=n*l*Math.pow(S,.85);T&&(R*=.3),a==="frag"&&e.owner==="player"&&(R=Math.min(R,65*l)),R>2&&this.damagePlayer(R,null,{label:a==="frag"?"OWN FRAG GRENADE":a==="barrel"?"FUEL BARREL BLAST":o})}}}damagePlayer(t,e,i={}){let n=this.player;if(!n.alive||this.state!=="playing")return;if(n.spawnProtection>0){(!this._shieldSoundAt||this.time-this._shieldSoundAt>.35)&&(this._shieldSoundAt=this.time,this.audio.playShieldHit());return}t=Math.max(1,t),n.health-=t,n.lastDamageTime=this.time;let r=ut(t/35,.12,.65);this.hitFlash=Math.min(1.25,this.hitFlash+.28+r*.55),this.shake=Math.min(1.3,this.shake+ut(t*.012,.04,.22)),n.pitch+=$(-.012,.012)+.018*ut(t/25,.2,1.3),n.yaw+=$(-.01,.01),this.audio.playPlayerHurt(),e&&this.addHitDirection(e),n.health<=0&&(n.health=0,this.diePlayer(i.label||"HOSTILE FIRE"))}diePlayer(t){let e=this.player;e.alive&&(e.alive=!1,e.health=0,e.lives=Math.max(0,e.lives-1),e.deadT=0,this.stats.deaths++,this.deathTimer=3.2,this.deathTotal=3.2,this.gun.reloading=!1,this.gun.switching=!1,this.gun.adsT=0,this.gun.throwT=0,this.gun.flashT=0,this.gun.lowerT=0,this.inp.fireHeld=!1,this.inp.ads=!1,this.inp.fireBuffer=0,this.streak=0,this.killChain=0,this.streakAwarded={uav:!1,airstrike:!1,gunship:!1},this.weaponRoot.visible=!1,this.scopeOn=!1,this.$["fx-scope"].classList.remove("active"),this.$.crosshair.classList.remove("scoped"),this.app.dataset.state="dead",this.state="dead",this.clearInput(),this.announceUntil=0,this.$.announce.classList.remove("show"),this.toastUntil=0,this.$["streak-toast"].classList.remove("show"),this.killBannerUntil=0,this.$["kill-banner"].classList.remove("show"),this.updateLivesPips(),this.$["death-by"].textContent=`TAKEN OUT BY ${String(t||"HOSTILE FIRE").toUpperCase()}`,this.$["respawn-count"].textContent="3.2",this.$["respawn-fill"].style.width="100%",this.$["lives-left"].innerHTML=e.lives>0?`REINFORCEMENTS REMAINING ${this.lifePipsHtml(e.lives)}`:"NO REINFORCEMENTS REMAINING \u2014 SIGNAL LOST",this.$["screen-death"].classList.add("show"),this.audio.playDeath(),this.cache={})}lifePipsHtml(t){let e="";for(let i=0;i<Math.max(0,t);i++)e+="\u25C6";return e||"\u2014"}updateLivesPips(){let t=this.player;if(!t)return;let e=Math.max(this.diff.lives,t.lives,this._pipTotal||0);this._pipTotal=Math.max(this.diff.lives,t.lives);let i="";for(let n=0;n<this._pipTotal;n++)i+=`<i class="${n<t.lives?"":"lost"}"></i>`;this.$["lives-pips"].innerHTML=i}spawnEnemy(t,e){let i=new xo(this,t,e);return i.lastFireTime=-99,this.enemies.push(i),this.effects.spawnSmoke(new I(e.x,e.y+.8,e.z),{life:1.4,size0:.5,size1:1.8,opacity:.32,rise:.8,color:11952200}),this.effects.spawnSparks(new I(e.x,e.y+.3,e.z),6,{color:16740424,speed:3.2,life:.4,size:.045}),i}chooseSpawnPoint(){let t=this.player,e=null,i=-1/0;for(let n of qi.enemySpawns){let r=Math.hypot(n.x-t.pos.x,n.z-t.pos.z);if(r<15)continue;let a=0,o=!1;for(let c of this.enemies)c.alive&&Math.hypot(c.pos.x-n.x,c.pos.z-n.z)<2.8&&a++;if(a>0)continue;o=r<26&&this.world.losClear(t.pos.x,t.camY,t.pos.z,n.x,n.y+1.4,n.z,.1);let l=-Math.abs(r-25)*.11+(o?0:2.4)+$(0,3.2);l>i&&(i=l,e=n)}if(!e){let n=-1;for(let r of qi.enemySpawns){let a=Math.hypot(r.x-t.pos.x,r.z-t.pos.z);a>n&&(n=a,e=r)}}return{x:e.x,y:e.y,z:e.z}}aliveHostileCount(){let t=0;for(let e of this.enemies)e.alive&&t++;return t}updateEnemies(t){let e=this.enemies;for(let i=0;i<e.length;i++){let n=e[i];n.alive&&(n.update(t),n.alive&&n.syncVisual(t))}e.some(i=>!i.alive)&&(this.enemies=e.filter(i=>i.alive?!0:(this.disposeEnemyModel(i),!1)))}onEnemyGunfire(t,e){t.lastFireTime=this.time}_damageEnemy(t,e,i,n,r){t.applyDamage(e,i,n,r)}onEnemyKilled(t,e){let i=e.zone||"body",n=i==="head"||!!e.headshot,r=e.source||"player";this.stats.kills++,n&&this.stats.headshots++,r==="frag"&&this.stats.grenadeKills++,(r==="airstrike"||r==="gunship")&&this.stats.streakKills++;let a=this.diff.scoreMult,o=1;this.time-this.lastKillTime<2?o=this.killChain+1:o=1,this.killChain=o,this.lastKillTime=this.time;let c=this.addScore(100,!0);if(this.spawnScorePopup(`+${c}`,"ELIMINATION","",$(-48,48)-10,$(-8,10),0),n){let x=this.addScore(50,!0);this.spawnScorePopup(`+${x}`,"HEADSHOT BONUS","head",$(-36,36)+18,$(2,16),.07)}let h=["","","DOUBLE KILL","TRIPLE KILL","MULTI KILL","RAMPAGE","UNSTOPPABLE"];if(o>=2){let x=this.addScore(50*(Math.min(o,6)-1),!0);this.spawnScorePopup(`+${x}`,h[Math.min(o,6)]+" BONUS","bonus",$(-30,30),30,.14),this.showKillBanner(h[Math.min(o,6)],`+${x} MULTI-KILL BONUS`,"")}let u=e.weaponName||"MK-7",d=iu[r]||iu[e.weaponId]||"\u25B8",f=r==="airstrike"||r==="gunship"?"AIR SUPPORT":r==="barrel"?"DEMOLITION":"YOU";this.addFeed(`<span class="kf-you">${f}</span><span class="kf-icon">${d}</span><span class="kf-gun">${u}</span><span class="kf-victim">${t.cls.label}</span>${n?'<span class="kf-hs">\u25CE HEADSHOT</span>':""}`,""),this.bumpStreak(r),this.cache.score=null,this.cache.streak=null}bumpStreak(t){this.streak++,this.streak>this.stats.bestStreak&&(this.stats.bestStreak=this.streak);for(let e of["uav","airstrike","gunship"]){let i=vo[e];this.streak>=i.at&&!this.streakAwarded[e]&&(this.streakAwarded[e]=!0,this.rewards[e]=!0,this.onStreakUnlocked(e))}this.cache.streak=null}onStreakUnlocked(t){let e=vo[t];this.showStreakToast("KILLSTREAK READY",e.name,`PRESS [${e.key}] TO DEPLOY`,t==="uav"?"teal":""),this.addFeed(`<span class="kf-icon">\u2605</span><span class="kf-gun">STREAK ${this.streak}</span><span class="kf-victim">${e.name} READY</span>`,"streak"),this.audio.playSting("unlock"),this.spawnScorePopup(`${e.name}`,"STREAK REWARD UNLOCKED","streak",0,-44,0)}activateStreak(t){this.state!=="playing"||!this.player.alive||(t==="uav"?this.callUAV():t==="airstrike"?this.callAirstrike():t==="gunship"&&this.callGunship())}callUAV(){!this.rewards.uav||this.time<this.uavUntil||(this.rewards.uav=!1,this.uavUntil=this.time+16,this.uavNextPing=this.time,this.audio.playSting("uav"),this.announce("TACTICAL UAV","OVERWATCH ONLINE","HOSTILE POSITIONS REVEALED FOR 16 SECONDS","teal",2.6),this.addFeed('<span class="kf-icon">\u25C9</span><span class="kf-victim">TACTICAL UAV ONLINE</span>',"info"),this.cache.streak=null)}callAirstrike(){if(!this.rewards.airstrike||this.time<this.airstrikeActiveUntil)return;let t=this.player,e=this.camera.getWorldDirection(new I),i,n;if(e.y<-.05){let u=(1-this.camera.position.y)/e.y;i=this.camera.position.x+e.x*u,n=this.camera.position.z+e.z*u}else i=t.pos.x+e.x*19,n=t.pos.z+e.z*19;i=ut(i,-29,29),n=ut(n,-29,29);let r=i-t.pos.x,a=n-t.pos.z,o=Math.hypot(r,a);if(o<11.5){let u=o>.1?r/o:-Math.sin(t.yaw),d=o>.1?a/o:-Math.cos(t.yaw);i=ut(t.pos.x+u*16,-29,29),n=ut(t.pos.z+d*16,-29,29)}let l=Math.cos(t.yaw),c=-Math.sin(t.yaw);this.rewards.airstrike=!1;let h=this.time+2.1;for(let u=0;u<6;u++){let d=(u-2.5)*4.7,f=ut(i+l*d,-31.5,31.5),x=ut(n+c*d,-31.5,31.5),_=h+u*.21;this.timedExplosions.push({time:_,x:f,y:1.35,z:x,traced:!1,traceFrom:new I(f-l*3+1.5,34,x-c*3-1.5),traceColor:16765562,traceWidth:.14,opts:{radius:6.4,damage:190,carve:2.8,source:"airstrike",label:"STRAFING RUN",selfMult:.42,shake:.95,audioScale:1.15}})}this.airstrikeActiveUntil=h+6*.21+.6,this.audio.playSting("airstrike"),this.audio.playJetFlyby(2.4),this.announce("STRAFING RUN","INBOUND","CLEAR THE TARGET AREA \u2014 SIX BOMBS ON THE WAY","",2.6),this.addFeed('<span class="kf-you">AIR SUPPORT</span><span class="kf-icon">\u2708</span><span class="kf-gun">STRAFING RUN</span><span class="kf-victim">INBOUND</span>',"info"),this.launchJet(new I(i,0,n),new I(l,0,c),h-.15),this.cache.streak=null}callGunship(){!this.rewards.gunship||this.time<this.gunshipUntil||(this.rewards.gunship=!1,this.gunshipUntil=this.time+22,this.gunshipNextShot=this.time+1.1,this.gunshipLockUntil=this.gunshipUntil+2,this.gunshipPlaneActive=!0,this.orbitA=1.1,this.audio.stopGunship(),this.audio.startGunship(),this.audio.playSting("gunship"),this.announce("VANGUARD GUNSHIP","ON STATION","CLOSE AIR SUPPORT FOR 22 SECONDS","teal",3),this.addFeed('<span class="kf-you">AIR SUPPORT</span><span class="kf-icon">\u2708</span><span class="kf-gun">VANGUARD GUNSHIP</span><span class="kf-victim">ON STATION</span>',"info"),this.cache.streak=null)}updateStreaks(t){this.uavUntil>0&&this.time>=this.uavUntil&&(this.uavUntil=0),this.uavUntil>0&&this.time>=this.uavNextPing&&(this.uavNextPing=this.time+4,this.audio.playUavPing()),this.gunshipUntil>0&&this.time>=this.gunshipUntil&&(this.gunshipUntil=0,this.gunshipLockUntil=this.time+3,this.audio.stopGunship(),this.announce("AIR SUPPORT","GUNSHIP LEAVING STATION","RETURNING TO BASE","",2.2),this.cache.streak=null)}ensureJet(){if(this.jetModel)return;let t=new Kt,e=new oe({color:4871516}),i=new oe({color:6582650}),n=new Re({color:16756810,toneMapped:!1}),r=(a,o,l,c,h,u,d)=>{let f=new $t(new fe(a,o,l),d);return f.position.set(c,h,u),t.add(f),f};r(1.2,.7,4.6,0,0,0,i),r(.8,.5,1.4,0,-.05,-2.8,e),r(1,.35,1.2,0,.35,-.5,e),r(6.4,.16,1.3,0,.05,.2,i),r(2.2,.12,.8,0,.1,1.9,e),r(.5,.12,.9,-2.5,-.03,.5,e),r(.5,.12,.9,2.5,-.03,.5,e),r(.6,.55,.9,0,.25,2.05,e),r(.75,.5,.3,0,.25,.9,e),r(.6,.4,.4,-.9,-.25,1.2,n),r(.6,.4,.4,.9,-.25,1.2,n),r(.35,.2,.9,0,-.38,.2,e),t.visible=!1,t.scale.setScalar(1.25),this.scene.add(t),this.jetModel=t}launchJet(t,e,i){this.ensureJet();let n=new I(t.x-e.x*48,23,t.z-e.z*48),r=new I(t.x+e.x*48,20,t.z+e.z*48);this.airstrikeJet={group:this.jetModel,from:n,to:r,start:i,dur:2.1,active:!0},this.jetModel.visible=!0}updateAirstrikeVisuals(t){let e=this.airstrikeJet;if(!e)return;let i=(this.time-e.start)/e.dur;if(i<0){e.group.visible=!1;return}if(i>=1){e.group.visible=!1,this.airstrikeJet=null;return}e.group.visible=!0;let n=ie(e.from.x,e.to.x,i),r=ie(e.from.z,e.to.z,i),a=ie(e.from.y,e.to.y,i)+Math.sin(i*Math.PI)*2.5;e.group.position.set(n,a,r);let o=e.to.x-e.from.x,l=e.to.z-e.from.z;e.group.rotation.set(.08,Math.atan2(-o,-l),Math.sin(i*Math.PI)*.35-.15)}ensureGunshipPlane(){if(this.gunshipModel)return;let t=new Kt,e=new oe({color:3949899}),i=new oe({color:2501938}),n=new oe({color:5990254}),r=new Re({color:16757840,toneMapped:!1}),a=new Re({color:5826271,toneMapped:!1}),o=(l,c,h,u,d,f,x)=>{let _=new $t(new fe(l,c,h),x);return _.position.set(u,d,f),t.add(_),_};o(1.5,1.2,6.2,0,0,0,e),o(1.3,.9,1.6,0,-.1,-3.5,n),o(.8,.6,.9,0,.55,-1.6,i),o(9.4,.26,1.7,0,.35,-.4,e),o(1.1,.7,2.8,-4.6,.25,-.5,i),o(1.1,.7,2.8,4.6,.25,-.5,i),o(3.6,.2,1.1,0,.45,2.4,e),o(1.1,1.3,1.2,0,1,2.55,i),o(.7,.45,.3,0,-.62,-1.6,a);for(let l of[-4.7,4.7])for(let c of[-1.2,.2])o(.55,.38,.55,l,.05,c,r);o(1.2,.4,1.5,-2.2,-.35,.2,i),o(1.2,.4,1.5,2.2,-.35,.2,i),o(.2,.2,.2,-5.2,.45,-.5,new Re({color:16730942,toneMapped:!1})),o(.2,.2,.2,5.2,.45,-.5,new Re({color:6487948,toneMapped:!1})),t.visible=!1,t.scale.setScalar(1.05),this.scene.add(t),this.gunshipModel=t}getGunshipPos(){let t=this.orbitA,e=30;return new I(Math.cos(t)*e,23+Math.sin(t*2)*1.2,Math.sin(t)*e)}updateGunshipVisuals(t){let e=this.gunshipUntil>0&&this.time<this.gunshipUntil;this.ensureGunshipPlane();let i=this.gunshipModel;if(!e){this.gunshipPlaneActive&&(this.gunshipPlaneActive=!1,i.visible=!1);return}this.orbitA+=t*.34,this.gunshipPlaneActive=!0,i.visible=!0;let n=this.getGunshipPos();i.position.copy(n);let r=-Math.sin(this.orbitA),a=Math.cos(this.orbitA);i.rotation.set(-.13,Math.atan2(-r,-a),-.22),this.time>=this.gunshipNextShot&&(this.gunshipNextShot=this.time+.5,this.fireGunshipRound(n))}fireGunshipRound(t){let e=this.player,i=[];for(let u of this.enemies){if(!u.alive)continue;let d=u.pos.x,f=u.pos.y+1.1*u.hitScale(),x=u.pos.z;if(!this.world.losClear(t.x,t.y-1,t.z,d,f+1.2,x,.2))continue;let _=Math.hypot(u.pos.x-e.pos.x,u.pos.z-e.pos.z);i.push({e:u,w:(u.state==="engage"||u.state==="cover"?3:1)+Math.max(0,20-_)*.12+(u.canSee?1.2:0)+$(0,1.6)})}if(!i.length)return;i.sort((u,d)=>d.w-u.w);let n=i[0].e,r=.24,a=ut(n.pos.x+n.vel.x*r,-34,34),o=ut(n.pos.z+n.vel.z*r,-34,34),l=Math.max(1.3,n.pos.y+.2),c=t.clone();c.y-=.4;let h=new I(a,l+.3,o);this.effects.spawnTracer(c,h,16765562,.11,.14),this.effects.flashLight(c,300,16760944,.08,30),this.audio.playGunshipShot(t.distanceTo(h)),this.timedExplosions.push({time:this.time+.26,x:a,y:l,z:o,opts:{radius:3.4,damage:140,carve:1.35,source:"gunship",label:"VANGUARD GUNSHIP",selfMult:.12,shake:.38,audioScale:.8}})}buildWaveQueue(t){let e=Dm[t-1],i=[];for(let a of["assault","scout","marksman","bruiser"])for(let o=0;o<(e[a]||0);o++)i.push(a);if(this.diff.countMod<0){let a=i.lastIndexOf("assault");a>=0&&i.splice(a,1)}else this.diff.countMod>0&&i.push("assault");for(let a=i.length-1;a>0;a--){let o=Math.floor(Math.random()*(a+1));[i[a],i[o]]=[i[o],i[a]]}let n=i.filter(a=>a==="bruiser"||a==="marksman"),r=i.filter(a=>a!=="bruiser"&&a!=="marksman");if(r.length>2){let a=r.splice(0,2),o=[...r,...n];for(let l=o.length-1;l>0;l--){let c=Math.floor(Math.random()*(l+1));[o[l],o[c]]=[o[c],o[l]]}return[...a,...o]}return i}beginWave(t){this.wave=t,this.waveState="active",this.waveQueue=this.buildWaveQueue(t),this.aliveCap=[4,4,5,5,6,6,7,7][t-1],this.spawnTimer=.35,this.announce(`SECTOR 07 // WAVE 0${t}`,Lm[t-1],"ELIMINATE ALL HOSTILES",t===hn?"danger":"",2.6),this.audio.playSting("wave"),this.cache.wave=null}onWaveCleared(){let t=this.wave;this.wavesCleared=t;let e=this.addScore(250+(t-1)*25,!0);this.spawnScorePopup(`+${e}`,`WAVE 0${t} CLEARED`,"big",0,-30,0),this.showKillBanner("SECTOR CLEAR",`+${e} WAVE BONUS`,"teal"),this.audio.playSting("waveClear"),this.player.grenades=Math.min(3,this.player.grenades+1),this.$["grenade-count"].textContent=String(this.player.grenades);for(let i of this.arsenal)i.reserve=Math.min(i.def.reserve,i.reserve+i.def.mag);t>=hn?(this.waveState="ending",this.endAt=this.time+2.4,this.endVictory=!0,this.announce("ALL WAVES REPELLED","AREA SECURE","EXTRACTION INBOUND","teal",2.8),this.addFeed('<span class="kf-icon">\u2605</span><span class="kf-gun">SECTOR 07</span><span class="kf-victim">ALL WAVES CLEARED</span>',"streak")):(this.waveState="intermission",this.nextWave=t+1,this.intermissionT=4.8,this.waveQueue=[],this.announce(`WAVE 0${t} CLEARED`,"REGROUP",`WAVE 0${t+1} INBOUND`,"teal",2.4)),this.cache.wave=null}updateWaves(t){let e=this.player;if(this.waveState==="intermission"){this.intermissionT-=t,this.intermissionT<=0&&this.beginWave(this.nextWave);return}if(this.waveState==="ending"){this.time>=this.endAt&&this.endMatch(this.endVictory);return}if(this.waveState!=="active")return;let i=this.aliveHostileCount();if(this.waveQueue.length>0){if(this.spawnTimer-=t,i<this.aliveCap&&this.spawnTimer<=0){let n=this.waveQueue.shift(),r=this.chooseSpawnPoint(),a=this.spawnEnemy(n,r);a.alerted=!0,a.hearNoise({x:e.pos.x,y:e.pos.y,z:e.pos.z},999),this.spawnTimer=$(.75,1.55)*(this.wave>=6?.82:1),this.cache.wave=null}}else i===0&&e.alive&&this.onWaveCleared()}addScore(t,e=!1){let i=Math.max(1,Math.round(t*(this.diff?.scoreMult||1)));return this.score+=i,this.cache.score=null,i}computeRank(t){let e="E1";for(let[i,n]of Nm)t>=i&&(e=n);return e}endMatch(t){if(this.state==="result")return;this.state="result",this.audio.stopGunship(),this.jetModel&&(this.jetModel.visible=!1),this.gunshipModel&&(this.gunshipModel.visible=!1),this.gunshipPlaneActive=!1,this.audio.playSting(t?"victory":"defeat"),document.pointerLockElement&&document.exitPointerLock(),this.weaponRoot.visible=!1,this.clearInput(),this.scopeOn=!1,this.$["fx-scope"].classList.remove("active"),this.$.crosshair.classList.remove("scoped"),this.$["screen-death"].classList.remove("show"),this.$["fx-damage"].style.opacity=0,this.$["fx-hitflash"].style.opacity=0,this.app.dataset.state="result",this.stats.score=this.score,this.stats.time=this.time,this.stats.waves=t?hn:Math.max(0,this.wavesCleared);let e=this.stats.shots>0?Math.round(this.stats.hits/this.stats.shots*100):0,i=this.best,n=!i||this.score>i.score;n&&(this.best={score:this.score,wave:t?hn:Math.max(1,this.wave||1),difficulty:this.diff.id,kills:this.stats.kills,victory:t,time:this.time,date:Date.now()},this.saveBest(this.best)),this.$["screen-result"].classList.toggle("defeat",!t),this.$["result-eyebrow"].textContent=`AFTER-ACTION REPORT // SECTOR 07 // ${this.diff.label}`,this.$["result-title"].textContent=t?"MISSION ACCOMPLISHED":"OPERATOR LOST",this.$["result-sub"].textContent=t?"Dustline Outpost is secure. All eight waves repelled \u2014 extraction is inbound.":`Overrun on wave ${String(Math.max(1,this.wave)).padStart(2,"0")}. The outpost has fallen \u2014 regroup and redeploy.`,this.$["record-badge"].classList.toggle("off",!n),this.$["record-badge"].textContent=`\u25C6 NEW FIELD RECORD \u2014 ${String(this.score).padStart(6,"0")} PTS \u25C6`,this.$["res-score"].textContent=this.score.toLocaleString("en-US"),this.$["res-kills"].textContent=this.stats.kills,this.$["res-headshots"].textContent=this.stats.headshots,this.$["res-accuracy"].textContent=e+"%",this.$["res-time"].textContent=co(this.time),this.$["res-streak"].textContent=this.stats.bestStreak,this.$["res-waves"].textContent=`${t?hn:Math.max(0,this.wavesCleared)} / 0${hn}`,this.$["res-diff"].textContent=this.diff.label,this.$["res-deaths"].textContent=this.stats.deaths,this.showOnlyScreen("screen-result")}announce(t,e,i,n="",r=2.4){this.$["announce-kicker"].textContent=t,this.$["announce-title"].textContent=e,this.$["announce-sub"].textContent=i,this.$.announce.className="show"+(n?" "+n:""),this.announceUntil=this.time+r;let a=this.$.announce;a.style.animation="none",a.offsetWidth,a.style.animation=""}showStreakToast(t,e,i,n=""){this.$["toast-kicker"].textContent=t,this.$["toast-text"].textContent=e,this.$["toast-key"].textContent=i,this.$["streak-toast"].className="show"+(n?" "+n:""),this.toastUntil=this.time+3.4}showKillBanner(t,e,i){this.$["kill-banner-top"].textContent=t,this.$["kill-banner-main"].textContent=e,this.$["kill-banner-sub"].textContent=i||"";let n=this.$["kill-banner"];n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),this.killBannerUntil=this.time+.9}showHitmarker(t,e){let i=this.$.crosshair;this.hitUntil=this.time+.16,i.classList.add("hit"),i.classList.toggle("head",!!t),i.classList.toggle("kill",!!e)}spawnScorePopup(t,e,i="",n=0,r=0,a=0){let o=document.createElement("div");o.className="score-pop"+(i?" "+i:""),o.innerHTML=`${t}${e?`<small>${e}</small>`:""}`,o.style.setProperty("--dx",`${n}px`),o.style.top=`${r}px`,a&&(o.style.animationDelay=`${a}s`),this.$["score-popups"].appendChild(o),setTimeout(()=>o.remove(),1400+a*1e3)}addFeed(t,e=""){let i=this.$.killfeed,n=document.createElement("div");for(n.className="kf-entry "+e,n.innerHTML=t,i.appendChild(n);i.children.length>5;)i.removeChild(i.firstElementChild);setTimeout(()=>{n.classList.add("out"),setTimeout(()=>n.remove(),340)},5600)}addHitDirection(t){let e=this.player,i=t.x-e.pos.x,n=t.z-e.pos.z,r=-Math.sin(e.yaw),a=-Math.cos(e.yaw),o=Math.cos(e.yaw),l=-Math.sin(e.yaw),c=Math.atan2(i*o+n*l,i*r+n*a),h=document.createElement("div");h.className="hit-dir",h.style.transform=`rotate(${c}rad)`,this.$["hit-dirs"].appendChild(h),setTimeout(()=>h.remove(),1180)}buildWeaponSlots(){let t=this.$["weapon-slots"];t.innerHTML="",be.forEach((e,i)=>{let n=document.createElement("div");n.className="wslot",n.dataset.index=i,n.innerHTML=`<span><b>${e.slot}</b>${e.short}</span>`,t.appendChild(n)})}audioPan(t){let e=this.player;if(!e)return 0;let i=t.x-e.pos.x,n=t.z-e.pos.z,r=Math.hypot(i,n)||1;return ut((i*Math.cos(e.yaw)-n*Math.sin(e.yaw))/Math.max(r,3),-1,1)*.8}updateHUD(t){let e=this.player;if(!e||!this.$)return;let i=this.gun,n=this.currentDef(),r=this.currentEntry(),a=this.cache,o=(lt,mt,Dt,Nt="textContent")=>{a[lt]!==mt&&(a[lt]=mt,Dt[Nt]=mt)},l=Math.max(0,Math.round(e.health));o("hp",l,this.$["health-num"]);let c=ut(e.health/e.maxHealth,0,1);this.$["health-fill"].style.width!==`${(c*100).toFixed(1)}%`&&(this.$["health-fill"].style.width=`${(c*100).toFixed(1)}%`);let h=l>64?"NOMINAL":l>34?"WOUNDED":"CRITICAL",u=l>64?"":l>34?"hurt":"critical";o("hstate",h,this.$["health-state"]),a.hcls!==u&&(a.hcls=u,this.$["health-state"].className=u,this.vitalsBar.className="vitals-bar "+u);let d=c<.65?Math.pow((.65-c)/.65,1.15):0,f=d>0?.78+.22*Math.sin(this.time*7.5):1,x=ut(d*.92*f+this.hitFlash*.5,0,1);this.$["fx-damage"].style.opacity=x.toFixed(3),this.$["fx-hitflash"].style.opacity=ut(this.hitFlash*.75,0,1).toFixed(3),e.spawnProtection>0&&e.alive&&(this.$["fx-hitflash"].style.opacity=Math.max(0,.12+.08*Math.sin(this.time*12)).toFixed(3));let _=this.score.toLocaleString("en-US");o("score",_,this.$["score-val"]);let m=this.computeRank(this.score);o("rank",m,this.$["rank-code"]),o("streak",String(this.streak),this.$["streak-val"]);let p="STREAK MAX";for(let lt of["uav","airstrike","gunship"]){let mt=vo[lt];if(!this.streakAwarded[lt]){p=`${mt.name.split(" ").pop()} IN ${Math.max(0,mt.at-this.streak)}`;break}}o("snext",p,this.$["streak-next"]);let b=this.pipEls.map((lt,mt)=>{let Dt=vo[["uav","airstrike","gunship"][mt]],Nt=this.streak>=Dt.at,J=this.rewards[["uav","airstrike","gunship"][mt]];return Nt?J?"h":"o":"x"}).join("");a.pips!==b&&(a.pips=b,this.pipEls.forEach((lt,mt)=>{lt.className={h:"hot",o:"on",x:""}[b[mt]]}));let T={uav:this.time<this.uavUntil,airstrike:this.time<this.airstrikeActiveUntil,gunship:this.time<this.gunshipUntil};for(let lt of this.streakButtons){let mt=lt.dataset.streak,Dt=T[mt]?"active":this.rewards[mt]&&e.alive?"ready":"locked";a["slot_"+mt]!==Dt&&(a["slot_"+mt]=Dt,lt.classList.toggle("ready",Dt==="ready"),lt.classList.toggle("active",Dt==="active"),lt.classList.toggle("locked",Dt==="locked"),lt.querySelector(".ss-state").textContent=Dt==="active"?mt==="airstrike"?"INBOUND":"ACTIVE":Dt==="ready"?"READY":"LOCKED")}let S=this.time<this.uavUntil?"UAV":"PASSIVE";a.radarMode!==S&&(a.radarMode=S,this.$["radar-mode"].textContent="UAV ONLINE",this.$["radar-mode"].classList.toggle("uav",S==="UAV"),S!=="UAV"&&(this.$["radar-mode"].textContent="PASSIVE"));let R=this.waveState==="active"?this.aliveHostileCount()+this.waveQueue.length:0,A="ELIMINATE INSURGENTS";this.waveState==="intermission"?A=`REGROUP \u2014 WAVE 0${this.nextWave} IN ${Math.max(0,Math.ceil(this.intermissionT))}S`:this.waveState==="ending"?A="EXTRACTION INBOUND":this.endAt&&!e.alive&&(A="SIGNAL LOST"),o("obj",A,this.$["obj-text"]);let D=ut(this.waveState==="intermission"?this.nextWave:Math.max(1,this.wave),1,hn);o("wave",String(D).padStart(2,"0"),this.$["hud-wave"]),o("hostiles",String(R).padStart(2,"0"),this.$["hud-hostiles"]),a.hostilesWarn!==(R<=2&&this.waveState==="active")&&(a.hostilesWarn=R<=2&&this.waveState==="active",this.$["hud-hostiles"].classList.toggle("warn",a.hostilesWarn)),o("timer",co(this.time),this.$["hud-timer"]);let U=n.id;a.wid!==U&&(a.wid=U,this.$["weapon-name"].textContent=n.name,this.$["weapon-class"].textContent=n.cls,this.$["weapon-mode"].textContent=n.mode,this.$["weapon-slots"].querySelectorAll(".wslot").forEach((lt,mt)=>lt.classList.toggle("active",mt===this.weaponIndex)));let g=this.arsenal.map(lt=>lt.mag+lt.reserve>0?"1":"0").join("")+this.weaponIndex;a.ammoSig!==g&&(a.ammoSig=g,this.$["weapon-slots"].querySelectorAll(".wslot").forEach((lt,mt)=>{lt.classList.toggle("empty",this.arsenal[mt].mag+this.arsenal[mt].reserve===0),lt.classList.toggle("active",mt===this.weaponIndex)})),o("mag",String(r.mag),this.$["ammo-mag"]),o("reserve",String(r.reserve),this.$["ammo-reserve"]);let y=r.mag<=Math.max(1,Math.ceil(n.mag*.25)),N=r.mag===0?"ammo-nums empty":y?"ammo-nums low":"ammo-nums";a.ammoCls!==N&&(a.ammoCls=N,this.ammoNums.className=N);let L=i.reloading;if(a.reloadOn!==L&&(a.reloadOn=L,this.$["reload-wrap"].classList.toggle("on",L)),L){let lt=ut(1-i.reloadT/i.reloadDur,0,1);this.$["reload-fill"].style.width=`${(lt*100).toFixed(1)}%`;let mt=`${i.reloadEmpty?"EMPTY RELOAD":"RELOADING"} // ${Math.max(0,i.reloadT).toFixed(1)}S`;o("rtext",mt,this.$["reload-text"])}let B="HIP FIRE",G="";i.reloading?(B="RELOADING",G="reload"):i.switching?B="SWITCHING":Ne(i.adsT)>.5?(B=`${n.zoom.toFixed(2)}\xD7 ADS`,G="ads"):e.sprinting&&(B="SPRINT"),o("adstxt",B,this.$["ads-readout"]),a.adsCls!==G&&(a.adsCls=G,this.$["ads-readout"].className=G);let V=`${e.crouching?"CROUCHED":"STANDING"} \xB7 ${e.sprinting?"SPRINT":Ne(i.adsT)>.5?"ADS":"HIP"}`;o("stance",V,this.$["stance-readout"]);let Z="REGEN READY",k="";if(e.health<e.maxHealth){let lt=this.time-e.lastDamageTime;lt<ql?(Z=`REGEN IN ${(ql-lt).toFixed(1)}S`,k="waiting"):(Z="REGENERATING",k="healing")}o("regen",Z,this.$["regen-readout"]),a.regenCls!==k&&(a.regenCls=k,this.$["regen-readout"].className=k);let it=Ne(i.adsT),ot=this.effectiveSpread(n),xt=ut(3.5+ot*4.2*(1-it*.45)+e.sprintT*7+i.lowerT*12,3.5,68);if((a.gap===void 0||Math.abs(a.gap-xt)>.35)&&(a.gap=xt,this.$.crosshair.style.setProperty("--gap",xt.toFixed(1)+"px")),a.chAds!==it>.45&&(a.chAds=it>.45,this.$.crosshair.classList.toggle("ads",a.chAds)),this.hitUntil&&this.time>this.hitUntil&&(this.hitUntil=0,this.$.crosshair.classList.remove("hit","head","kill")),!a.enemyCheckAt||this.time>=a.enemyCheckAt){a.enemyCheckAt=this.time+.09;let lt=this.camera.position,mt=this.camera.getWorldDirection(this._v2),Dt=!1;for(let Nt of this.enemies)if(Nt.alive&&_o(Nt,lt.x,lt.y,lt.z,mt.x,mt.y,mt.z,70)){let J=this.world.raycast(lt.x,lt.y,lt.z,mt.x,mt.y,mt.z,70),tt=_o(Nt,lt.x,lt.y,lt.z,mt.x,mt.y,mt.z,70);if(!J||tt.dist<J.t){Dt=!0;break}}a.onEnemy!==Dt&&(a.onEnemy=Dt,this.$.crosshair.classList.toggle("enemy",Dt))}this.drawRadar(),this.drawCompass(),this.updateEnemyMarkers()}drawRadar(){if(this.lastRadarAt&&this.time-this.lastRadarAt<.035)return;this.lastRadarAt=this.time;let t=this.radarCtx,e=360,i=e/2,n=180,r=26,a=166/r,o=this.player;t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(i,i,n,0,se),t.clip(),t.fillStyle="#071013",t.fillRect(0,0,e,e),t.save(),t.translate(i,i),t.rotate(o.yaw);let l=73*a;this.radarBase&&(t.globalAlpha=.88,t.imageSmoothingEnabled=!1,t.drawImage(this.radarBase,(-36.5-o.pos.x)*a,(-36.5-o.pos.z)*a,l,l),t.globalAlpha=1),t.strokeStyle="rgba(88, 230, 223, 0.16)",t.lineWidth=1.5;for(let u of[8,16,24])t.beginPath(),t.arc(0,0,u*a,0,se),t.stroke();t.beginPath(),t.moveTo(-e,0),t.lineTo(e,0),t.moveTo(0,-e),t.lineTo(0,e),t.strokeStyle="rgba(88, 230, 223, 0.07)",t.stroke();let c=this.time<this.uavUntil;for(let u of this.enemies){if(!u.alive)continue;let d=(u.pos.x-o.pos.x)*a,f=(u.pos.z-o.pos.z)*a,x=Math.hypot(d,f),_=x<n/a-3,m=this.time-(u.lastFireTime??-99)<2.4,p=x<15*a&&(u.canSee||u.state==="engage")&&this.world.losClear(o.pos.x,o.camY,o.pos.z,u.pos.x,u.pos.y+1.6*u.size,u.pos.z,.1);if(!c&&!m&&!p||!_&&!c)continue;let b=d,T=f;if(!_){let D=(n/a-5)*a/(x||1);b*=D,T*=D}let S=_?1:.65,R=u.type==="marksman"?"#ff6a4a":"#ff4a3e";t.globalAlpha=S,t.fillStyle=R,t.strokeStyle="rgba(0,0,0,0.6)",t.lineWidth=2;let A=u.type==="bruiser"?9:7;if(t.save(),t.translate(b,T),m&&!c){let D=1+.25*Math.sin(this.time*18+u.pos.x);t.scale(D,D)}t.beginPath(),t.moveTo(0,-A),t.lineTo(A,0),t.lineTo(0,A),t.lineTo(-A,0),t.closePath(),t.fill(),t.stroke(),u.type==="marksman"&&(t.fillStyle="#fff",t.fillRect(-1.5,-1.5,3,3)),t.restore()}t.fillStyle="#ffb04a";for(let u of this.grenades)t.beginPath(),t.arc((u.pos.x-o.pos.x)*a,(u.pos.z-o.pos.z)*a,3.5,0,se),t.fill();t.restore();let h=t.createRadialGradient(i,i,10,i,i,92);if(h.addColorStop(0,"rgba(88, 230, 223, 0.26)"),h.addColorStop(1,"rgba(88, 230, 223, 0)"),t.fillStyle=h,t.beginPath(),t.moveTo(i,i),t.arc(i,i,92,-Math.PI/2-.52,-Math.PI/2+.52),t.closePath(),t.fill(),t.save(),t.translate(i,i),t.fillStyle="#58e6df",t.strokeStyle="rgba(5,10,12,0.85)",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,-12),t.lineTo(8,9),t.lineTo(0,4.5),t.lineTo(-8,9),t.closePath(),t.fill(),t.stroke(),t.restore(),c){let u=this.time*2.4%se;t.strokeStyle="rgba(88, 230, 223, 0.5)",t.lineWidth=2.5,t.beginPath(),t.arc(i,i,130,u-.4,u+.15),t.stroke()}t.fillStyle="rgba(4, 10, 12, 0.22)";for(let u=0;u<e;u+=4)t.fillRect(0,u,e,1);t.restore(),this.$["radar-coords"].textContent=`GRID ${Math.round(o.pos.x+40).toString().padStart(2,"0")}\xB7${Math.round(o.pos.z+40).toString().padStart(2,"0")}`}drawCompass(){let t=this.compassCtx,e=640,i=56,n=e/2,r=this.player;t.clearRect(0,0,e,i);let a=(-r.yaw*180/Math.PI%360+360)%360,o=5.2,l={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};t.textAlign="center",t.textBaseline="middle";for(let c=0;c<360;c+=5){let h=c-a;h>180&&(h-=360),h<-180&&(h+=360);let u=n+h*o;if(u<6||u>e-6)continue;let d=ut(1-Math.abs(u-n)/(e/2),.15,1),f=c%45===0,x=c%15===0;t.globalAlpha=d,f?(t.fillStyle=c===0?"#ff9a3a":"#f2ecdf",t.font='700 23px "Barlow Condensed", "Arial Narrow", sans-serif',t.fillText(l[c],u,21),t.fillStyle=c===0?"rgba(255,154,58,0.8)":"rgba(242,236,223,0.5)",t.fillRect(u-1,38,2,9)):x?(t.fillStyle="rgba(242,236,223,0.82)",t.font='600 15px "IBM Plex Mono", monospace',t.fillText(String(c),u,21),t.fillStyle="rgba(242,236,223,0.35)",t.fillRect(u-.75,40,1.5,6)):(t.fillStyle="rgba(242,236,223,0.35)",t.fillRect(u-.5,43,1,5))}t.globalAlpha=1,t.fillStyle="#ff8a2a",t.fillRect(n-1.5,2,3,12),this.$["heading-deg"].textContent=String(Math.round(a)%360).padStart(3,"0")}updateEnemyMarkers(){let t=this.$["enemy-markers"],e=this.time<this.uavUntil&&this.player.alive;if(!this.markerEls){this.markerEls=[];for(let l=0;l<16;l++){let c=document.createElement("div");c.className="enemy-marker hidden",c.innerHTML='<i class="em-diamond"></i><span class="em-dist"></span><span>HOSTILE</span>',t.appendChild(c),this.markerEls.push(c)}}if(!e){if(this.markersShown){this.markersShown=!1;for(let l of this.markerEls)l.classList.add("hidden")}return}this.markersShown=!0;let i=window.innerWidth,n=window.innerHeight,r=this.camera,a=this.player,o=0;for(let l of this.enemies){if(!l.alive||o>=this.markerEls.length)continue;let c=this._v3.set(l.pos.x,l.pos.y+2.2*l.size,l.pos.z).project(r);if(c.z<-1||c.z>1)continue;let h=(c.x*.5+.6)*i,u=(-c.y*.5+.55)*n;if(h<135||h>i-135||u<124||u>n-200)continue;let d=this.markerEls[o++];d.classList.remove("hidden"),d.style.left=`${h.toFixed(0)}px`,d.style.top=`${u.toFixed(0)}px`;let f=Math.round(Math.hypot(l.pos.x-a.pos.x,l.pos.y-a.pos.y,l.pos.z-a.pos.z)),x=d.querySelector(".em-dist"),_=`${l.cls.label} \xB7 ${f}M`;x.textContent!==_&&(x.textContent=_)}for(let l=o;l<this.markerEls.length;l++)this.markerEls[l].classList.add("hidden")}};function nu(){let s=new Mo;window.__VOXEL_STRIKE__=s}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",nu):nu();})();
