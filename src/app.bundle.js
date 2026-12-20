var Ao="160",Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Ch=1,wl=2,On=3,ii=0,zt=1,oi=2;var Tl=2;var yi=100;var Ro=204,Co=205;var Lh=0,Bu=1,zu=2,ti=0,Hu=1,ku=2,Gu=3,Al=4,Vu=5,Wu=6;var Ph=300,cr=301,hr=302,Lo=303,Po=304,Ta=306,Vr=1e3,Fn=1001,Io=1002,Nt=1003,Ql=1004;var Wa=1005;var dn=1006,Xu=1007;var Ys=1008;var bi=1009;var Rl=1012,Ih=1013,Qn=1014,ei=1015,Wr=1016,Dh=1017,Uh=1018,wi=1020;var Sn=1023;var Ti=1026,ur=1027;var Nh=1029;var Oh=1031,Fh=1033,Xa=33776,ja=33777,Ya=33778,qa=33779,ec=35840,tc=35841,nc=35842,ic=35843,Bh=36196,rc=37492,sc=37496,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,pc=37815,fc=37816,mc=37817,gc=37818,vc=37819,_c=37820,xc=37821,Za=36492,yc=36494,Mc=36495;var Ec=36284,Sc=36285,bc=36286;var qs=2300,Zs=2301,Ja=2302,wc=2400,Tc=2401,Ac=2402;var zh=3e3,Ai=3001;var bn="",mt="srgb",Bn="srgb-linear",Cl="display-p3",Aa="display-p3-linear",Js="linear",st="srgb",Ks="rec709",$s="p3";var ki=7680;var Rc=35044;var Cc="300 es",Do=1035,dr=2e3,Qs=2001,wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=1234567,ar=Math.PI/180,Xr=180/Math.PI;function Di(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Lt[255&r]+Lt[r>>8&255]+Lt[r>>16&255]+Lt[r>>24&255]+"-"+Lt[255&e]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[63&t|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[255&n]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function _t(r,e,t){return Math.max(e,Math.min(t,r))}function Uo(r,e){return(r%e+e)%e}function Fr(r,e,t){return(1-t)*r+t*e}function No(r){return(r&r-1)==0&&r!==0}function ea(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function rr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Dt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Ui={DEG2RAD:ar,RAD2DEG:Xr,generateUUID:Di,clamp:_t,euclideanModulo:Uo,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Fr,damp:function(r,e,t,n){return Fr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Uo(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Lc=r);let e=Lc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*ar},radToDeg:function(r){return r*Xr},isPowerOfTwo:No,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:ea,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Dt,denormalize:rr},oe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=i[0],f=i[3],x=i[6],g=i[1],v=i[4],b=i[7],R=i[2],M=i[5],A=i[8];return s[0]=a*_+o*g+l*R,s[3]=a*f+o*v+l*M,s[6]=a*x+o*b+l*A,s[1]=c*_+h*g+u*R,s[4]=c*f+h*v+u*M,s[7]=c*x+h*b+u*A,s[2]=d*_+p*g+m*R,s[5]=d*f+p*v+m*M,s[8]=d*x+p*b+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new Ve;function Hh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ta(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ju(){let r=ta("canvas");return r.style.display="block",r}var Pc={};function Br(r){r in Pc||(Pc[r]=!0,console.warn(r))}var Ic=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dc=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),gs={[Bn]:{transfer:Js,primaries:Ks,toReference:r=>r,fromReference:r=>r},[mt]:{transfer:st,primaries:Ks,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Aa]:{transfer:Js,primaries:$s,toReference:r=>r.applyMatrix3(Dc),fromReference:r=>r.applyMatrix3(Ic)},[Cl]:{transfer:st,primaries:$s,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Dc),fromReference:r=>r.applyMatrix3(Ic).convertLinearToSRGB()}},Yu=new Set([Bn,Aa]),it={enabled:!0,_workingColorSpace:Bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Yu.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=gs[e].toReference;return(0,gs[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return gs[r].primaries},getTransfer:function(r){return r===bn?Js:gs[r].transfer}};function or(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function $a(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Gi,na=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=ta("canvas")),Gi.width=e.width,Gi.height=e.height;let n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*or(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*or(t[n]/255)):t[n]=or(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qu=0,ia=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Di(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Qa(i[a].image)):s.push(Qa(i[a]))}else s=Qa(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Qa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?na.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zu=0,$t=class r extends wn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Di(),this.name="",this.source=new ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ai?mt:bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vr:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Vr:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mt?Ai:zh}set encoding(e){Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ai?mt:bn}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=Ph,$t.DEFAULT_ANISOTROPY=1;var xt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],_=l[2],f=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,R=(x+1)/2,M=(h+d)/4,A=(u+_)/4,F=(m+f)/4;return v>b&&v>R?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=M/n,s=A/n):b>R?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=M/i,s=F/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=A/s,i=F/s),this.set(n,i,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(u-_)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends wn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ai?mt:bn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ia(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(u!==_||l!==d||c!==p||h!==m){let f=1-o,x=l*d+c*p+h*m+u*_,g=x>=0?1:-1,v=1-x*x;if(v>Number.EPSILON){let R=Math.sqrt(v),M=Math.atan2(R,x*g);f=Math.sin(f*M)/R,o=Math.sin(o*M)/R}let b=o*g;if(l=l*f+d*b,c=c*f+p*b,h=h*f+m*b,u=u*f+_*b,f===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eo=new E,Uc=new Vt,mn=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(s,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(e.matrixWorld),this.union(vs)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),_s.subVectors(this.max,Lr),Vi.subVectors(e.a,Lr),Wi.subVectors(e.b,Lr),Xi.subVectors(e.c,Lr),qn.subVectors(Wi,Vi),Zn.subVectors(Xi,Wi),mi.subVectors(Vi,Xi);let t=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-mi.z,mi.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,mi.z,0,-mi.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-mi.y,mi.x,0];return!!to(t,Vi,Wi,Xi,_s)&&(t=[1,0,0,0,1,0,0,0,1],!!to(t,Vi,Wi,Xi,_s)&&(xs.crossVectors(qn,Zn),t=[xs.x,xs.y,xs.z],to(t,Vi,Wi,Xi,_s)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(cn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pn=[new E,new E,new E,new E,new E,new E,new E,new E],cn=new E,vs=new mn,Vi=new E,Wi=new E,Xi=new E,qn=new E,Zn=new E,mi=new E,Lr=new E,_s=new E,xs=new E,gi=new E;function to(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){gi.fromArray(r,s);let o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ju=new mn,Pr=new E,no=new E,gn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ju.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(no)),this.expandByPoint(Pr.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new E,io=new E,ys=new E,Jn=new E,ro=new E,Ms=new E,so=new E,Hn=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){io.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(io);let s=.5*e.distanceTo(t),a=-this.direction.dot(ys),o=Jn.dot(this.direction),l=-Jn.dot(ys),c=Jn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(io).addScaledVector(ys,d),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){ro.subVectors(t,e),Ms.subVectors(n,e),so.crossVectors(ro,Ms);let a,o=this.direction.dot(so);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Jn.subVectors(this.origin,e);let l=a*this.direction.dot(Ms.crossVectors(Jn,Ms));if(l<0)return null;let c=a*this.direction.dot(ro.cross(Jn));if(c<0||l+c>o)return null;let h=-a*Jn.dot(so);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,m,_,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,m,_,f)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,m,_,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=m,x[11]=_,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ji.setFromMatrixColumn(e,0).length(),s=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,_=c*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ku,e,$u)}lookAt(e,t,n){let i=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Kn.crossVectors(n,Ht),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Kn.crossVectors(n,Ht)),Kn.normalize(),Es.crossVectors(Ht,Kn),i[0]=Kn.x,i[4]=Es.x,i[8]=Ht.x,i[1]=Kn.y,i[5]=Es.y,i[9]=Ht.y,i[2]=Kn.z,i[6]=Es.z,i[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],f=n[10],x=n[14],g=n[3],v=n[7],b=n[11],R=n[15],M=i[0],A=i[4],F=i[8],P=i[12],O=i[1],W=i[5],C=i[9],X=i[13],k=i[2],ne=i[6],ue=i[10],G=i[14],U=i[3],V=i[7],D=i[11],K=i[15];return s[0]=a*M+o*O+l*k+c*U,s[4]=a*A+o*W+l*ne+c*V,s[8]=a*F+o*C+l*ue+c*D,s[12]=a*P+o*X+l*G+c*K,s[1]=h*M+u*O+d*k+p*U,s[5]=h*A+u*W+d*ne+p*V,s[9]=h*F+u*C+d*ue+p*D,s[13]=h*P+u*X+d*G+p*K,s[2]=m*M+_*O+f*k+x*U,s[6]=m*A+_*W+f*ne+x*V,s[10]=m*F+_*C+f*ue+x*D,s[14]=m*P+_*X+f*G+x*K,s[3]=g*M+v*O+b*k+R*U,s[7]=g*A+v*W+b*ne+R*V,s[11]=g*F+v*C+b*ue+R*D,s[15]=g*P+v*X+b*G+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],f=e[14],x=e[15],g=u*f*c-_*d*c+_*l*p-o*f*p-u*l*x+o*d*x,v=m*d*c-h*f*c-m*l*p+a*f*p+h*l*x-a*d*x,b=h*_*c-m*u*c+m*o*p-a*_*p-h*o*x+a*u*x,R=m*u*l-h*_*l-m*o*d+a*_*d+h*o*f-a*u*f,M=t*g+n*v+i*b+s*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=g*A,e[1]=(_*d*s-u*f*s-_*i*p+n*f*p+u*i*x-n*d*x)*A,e[2]=(o*f*s-_*l*s+_*i*c-n*f*c-o*i*x+n*l*x)*A,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*A,e[4]=v*A,e[5]=(h*f*s-m*d*s+m*i*p-t*f*p-h*i*x+t*d*x)*A,e[6]=(m*l*s-a*f*s-m*i*c+t*f*c+a*i*x-t*l*x)*A,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*A,e[8]=b*A,e[9]=(m*u*s-h*_*s-m*n*p+t*_*p+h*n*x-t*u*x)*A,e[10]=(a*_*s-m*o*s+m*n*c-t*_*c-a*n*x+t*o*x)*A,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=R*A,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*f+t*u*f)*A,e[14]=(m*o*i-a*_*i-m*n*l+t*_*l+a*n*f-t*o*f)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,m=s*u,_=a*h,f=a*u,x=o*u,g=l*c,v=l*h,b=l*u,R=n.x,M=n.y,A=n.z;return i[0]=(1-(_+x))*R,i[1]=(p+b)*R,i[2]=(m-v)*R,i[3]=0,i[4]=(p-b)*M,i[5]=(1-(d+x))*M,i[6]=(f+g)*M,i[7]=0,i[8]=(m+v)*A,i[9]=(f-g)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ji.set(i[0],i[1],i[2]).length(),a=ji.set(i[4],i[5],i[6]).length(),o=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],hn.copy(this);let l=1/s,c=1/a,h=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=c,hn.elements[5]*=c,hn.elements[6]*=c,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,m;if(o===dr)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==Qs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,p=(n+i)*h,m,_;if(o===dr)m=(a+s)*u,_=-2*u;else{if(o!==Qs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*u,_=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ji=new E,hn=new ke,Ku=new E(0,0,0),$u=new E(1,1,1),Kn=new E,Es=new E,Ht=new E,Nc=new ke,Oc=new Vt,sa=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sa.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Qu=0,Fc=new E,Yi=new Vt,Dn=new ke,Ss=new E,Ir=new E,ed=new E,td=new Vt,Bc=new E(1,0,0),zc=new E(0,1,0),Hc=new E(0,0,1),nd={type:"added"},id={type:"removed"},bt=class r extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new sa,n=new Vt,i=new E(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ve}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return Fc.copy(e).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ss.copy(e):Ss.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ir,Ss,this.up):Dn.lookAt(Ss,Ir,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(nd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(id)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};bt.DEFAULT_UP=new E(0,1,0),bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new E,Un=new E,ao=new E,Nn=new E,qi=new E,Zi=new E,kc=new E,oo=new E,lo=new E,co=new E,bs=!1,Si=class r{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){un.subVectors(i,t),Un.subVectors(n,t),ao.subVectors(e,t);let a=un.dot(un),o=un.dot(Un),l=un.dot(ao),c=Un.dot(Un),h=Un.dot(ao),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Nn)!==null&&Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getUV(e,t,n,i,s,a,o,l){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Un.subVectors(e,t),un.cross(Un).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),.5*un.cross(Un).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;qi.subVectors(i,n),Zi.subVectors(s,n),oo.subVectors(e,n);let l=qi.dot(oo),c=Zi.dot(oo);if(l<=0&&c<=0)return t.copy(n);lo.subVectors(e,i);let h=qi.dot(lo),u=Zi.dot(lo);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qi,a);co.subVectors(e,s);let p=qi.dot(co),m=Zi.dot(co);if(m>=0&&p<=m)return t.copy(s);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Zi,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return kc.subVectors(s,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(kc,o);let x=1/(f+_+d);return a=_*x,o=d*x,t.copy(n).addScaledVector(qi,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ws={h:0,s:0,l:0};function ho(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=Uo(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ho(a,s,e+1/3),this.g=ho(a,s,e),this.b=ho(a,s,e-1/3)}return it.toWorkingColorSpace(this,i),this}setStyle(e,t=mt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return it.fromWorkingColorSpace(Pt.copy(this),e),65536*Math.round(_t(255*Pt.r,0,255))+256*Math.round(_t(255*Pt.g,0,255))+Math.round(_t(255*Pt.b,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,i=Pt.g,s=Pt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=mt){it.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,i=Pt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(ws);let n=Fr($n.h,ws.h,t),i=Fr($n.s,ws.s,t),s=Fr($n.l,ws.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Fe;Fe.NAMES=kh;var rd=0,ri=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=1,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$f=sd();function sd(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var vt=new E,Ts=new oe,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ts.fromBufferAttribute(this,t),Ts.applyMatrix3(e),this.setXY(t,Ts.x,Ts.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var aa=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var ad=0,Kt=new ke,uo=new bt,Ji=new E,kt=new mn,Dr=new mn,At=new E,et=class r extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?oa:aa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ne(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new E,1/0);if(e){let n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(kt.min,Dr.min),kt.expandByPoint(At),At.addVectors(kt.max,Dr.max),kt.expandByPoint(At)):(kt.expandByPoint(Dr.min),kt.expandByPoint(Dr.max))}kt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),At.add(Ji)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let O=0;O<o;O++)c[O]=new E,h[O]=new E;let u=new E,d=new E,p=new E,m=new oe,_=new oe,f=new oe,x=new E,g=new E;function v(O,W,C){u.fromArray(i,3*O),d.fromArray(i,3*W),p.fromArray(i,3*C),m.fromArray(a,2*O),_.fromArray(a,2*W),f.fromArray(a,2*C),d.sub(u),p.sub(u),_.sub(m),f.sub(m);let X=1/(_.x*f.y-f.x*_.y);isFinite(X)&&(x.copy(d).multiplyScalar(f.y).addScaledVector(p,-_.y).multiplyScalar(X),g.copy(p).multiplyScalar(_.x).addScaledVector(d,-f.x).multiplyScalar(X),c[O].add(x),c[W].add(x),c[C].add(x),h[O].add(g),h[W].add(g),h[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let O=0,W=b.length;O<W;++O){let C=b[O],X=C.start;for(let k=X,ne=X+C.count;k<ne;k+=3)v(n[k+0],n[k+1],n[k+2])}let R=new E,M=new E,A=new E,F=new E;function P(O){A.fromArray(s,3*O),F.copy(A);let W=c[O];R.copy(W),R.sub(A.multiplyScalar(A.dot(W))).normalize(),M.crossVectors(F,W);let C=M.dot(h[O])<0?-1:1;l[4*O]=R.x,l[4*O+1]=R.y,l[4*O+2]=R.z,l[4*O+3]=C}for(let O=0,W=b.length;O<W;++O){let C=b[O],X=C.start;for(let k=X,ne=X+C.count;k<ne;k+=3)P(n[k+0]),P(n[k+1]),P(n[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new E,s=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let _=0,f=l.length;_<f;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let x=0;x<h;x++)d[m++]=c[p++]}return new Gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=new ke,vi=new Hn,As=new gn,Vc=new E,Ki=new E,$i=new E,Qi=new E,po=new E,Rs=new E,Cs=new oe,Ls=new oe,Ps=new oe,Wc=new E,Xc=new E,jc=new E,Is=new E,Ds=new E,de=class extends bt{constructor(e=new et,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Rs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(po.fromBufferAttribute(u,e),a?Rs.addScaledVector(po,h):Rs.addScaledVector(po.sub(t),h))}t.add(Rs)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(s),vi.copy(e.ray).recast(e.near),As.containsPoint(vi.origin)===!1&&(vi.intersectSphere(As,Vc)===null||vi.origin.distanceToSquared(Vc)>(e.far-e.near)**2))return;Gc.copy(s).invert(),vi.copy(e.ray).applyMatrix4(Gc),n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,vi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],x=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)i=Us(this,x,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)i=Us(this,a,e,n,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],x=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)i=Us(this,x,e,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);m<_;m+=3)i=Us(this,a,e,n,c,h,u,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function Us(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ki),r.getVertexPosition(l,$i),r.getVertexPosition(c,Qi);let h=function(u,d,p,m,_,f,x,g){let v;if(v=d.side===zt?m.intersectTriangle(x,f,_,!0,g):m.intersectTriangle(_,f,x,d.side===ii,g),v===null)return null;Ds.copy(g),Ds.applyMatrix4(u.matrixWorld);let b=p.ray.origin.distanceTo(Ds);return b<p.near||b>p.far?null:{distance:b,point:Ds.clone(),object:u}}(r,e,t,n,Ki,$i,Qi,Is);if(h){i&&(Cs.fromBufferAttribute(i,o),Ls.fromBufferAttribute(i,l),Ps.fromBufferAttribute(i,c),h.uv=Si.getInterpolation(Is,Ki,$i,Qi,Cs,Ls,Ps,new oe)),s&&(Cs.fromBufferAttribute(s,o),Ls.fromBufferAttribute(s,l),Ps.fromBufferAttribute(s,c),h.uv1=Si.getInterpolation(Is,Ki,$i,Qi,Cs,Ls,Ps,new oe),h.uv2=h.uv1),a&&(Wc.fromBufferAttribute(a,o),Xc.fromBufferAttribute(a,l),jc.fromBufferAttribute(a,c),h.normal=Si.getInterpolation(Is,Ki,$i,Qi,Wc,Xc,jc,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new E,materialIndex:0};Si.getNormal(Ki,$i,Qi,u.normal),h.face=u}return h}var yt=class r extends et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(_,f,x,g,v,b,R,M,A,F,P){let O=b/A,W=R/F,C=b/2,X=R/2,k=M/2,ne=A+1,ue=F+1,G=0,U=0,V=new E;for(let D=0;D<ue;D++){let K=D*W-X;for(let pe=0;pe<ne;pe++){let w=pe*O-C;V[_]=w*g,V[f]=K*v,V[x]=k,c.push(V.x,V.y,V.z),V[_]=0,V[f]=0,V[x]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(pe/A),u.push(1-D/F),G+=1}}for(let D=0;D<F;D++)for(let K=0;K<A;K++){let pe=d+K+ne*D,w=d+K+ne*(D+1),T=d+(K+1)+ne*(D+1),z=d+(K+1)+ne*D;l.push(pe,w,z),l.push(w,T,z),U+=6}o.addGroup(p,U,P),p+=U,d+=G}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ut(r){let e={};for(let t=0;t<r.length;t++){let n=pr(r[t]);for(let i in n)e[i]=n[i]}return e}function Gh(r){return r.getRenderTarget()===null?r.outputColorSpace:it.workingColorSpace}var od={clone:pr,merge:Ut},kn=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=dr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ot=class extends Yr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Xr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ar*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Xr*Math.atan(Math.tan(.5*ar*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ar*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,Bo=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(er,1,e,t);i.layers=this.layers,this.add(i);let s=new Ot(er,1,e,t);s.layers=this.layers,this.add(s);let a=new Ot(er,1,e,t);a.layers=this.layers,this.add(a);let o=new Ot(er,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(er,1,e,t);l.layers=this.layers,this.add(l);let c=new Ot(er,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===dr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Qs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},la=class extends $t{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:cr,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zo=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ai?mt:bn),this.texture=new la(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yt(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:0});s.uniforms.tEquirect.value=t;let a=new de(i,s),o=t.minFilter;return t.minFilter===Ys&&(t.minFilter=dn),new Bo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},fo=new E,ld=new E,cd=new Ve,pn=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=fo.subVectors(n,t).cross(ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cd.getNormalMatrix(e),i=this.coplanarPoint(fo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new gn,Ns=new E,fr=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,s=new pn,a=new pn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],m=i[9],_=i[10],f=i[11],x=i[12],g=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-s,d-c,f-p,b-x).normalize(),n[1].setComponents(l+s,d+c,f+p,b+x).normalize(),n[2].setComponents(l+a,d+h,f+m,b+g).normalize(),n[3].setComponents(l-a,d-h,f-m,b-g).normalize(),n[4].setComponents(l-o,d-u,f-_,b-v).normalize(),t===dr)n[5].setComponents(l+o,d+u,f+_,b+v).normalize();else{if(t!==Qs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,_,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ns.x=i.normal.x>0?e.max.x:e.min.x,Ns.y=i.normal.y>0?e.max.y:e.min.y,Ns.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function hd(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,o),u.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let p=0,m=d.length;p<m;p++){let _=d[p];t?r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count):r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h.subarray(_.start,_.start+_.count))}l.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var gt=class r extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],_=[],f=[];for(let x=0;x<h;x++){let g=x*d-a;for(let v=0;v<c;v++){let b=v*u-s;m.push(b,-g,0),_.push(0,0,1),f.push(v/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let g=0;g<o;g++){let v=g+c*x,b=g+c*(x+1),R=g+1+c*(x+1),M=g+1+c*x;p.push(v,b,M),p.push(b,R,M)}this.setIndex(p),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},_e={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},En={basic:{uniforms:Ut([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ut([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ut([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ut([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ut([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ut([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ut([_e.points,_e.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ut([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ut([_e.common,_e.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ut([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ut([_e.sprite,_e.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ut([_e.common,_e.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ut([_e.lights,_e.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};En.physical={uniforms:Ut([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Os={r:0,b:0,g:0};function ud(r,e,t,n,i,s,a){let o=new Fe(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function m(_,f){_.getRGB(Os,Gh(r)),n.buffers.color.setClear(Os.r,Os.g,Os.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(_,f=1){o.set(_),h=f,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,m(o,h)},render:function(_,f){let x=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g===null?m(o,h):g&&g.isColor&&(m(g,1),x=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Ta)?(c===void 0&&(c=new de(new yt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:pr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=it.getTransfer(g.colorSpace)!==st,u===g&&d===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new de(new gt(2,2),new kn({name:"BackgroundMaterial",uniforms:pr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=it.getTransfer(g.colorSpace)!==st,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}}}function dd(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function u(R){return n.isWebGL2?r.bindVertexArray(R):s.bindVertexArrayOES(R)}function d(R){return n.isWebGL2?r.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function p(R){let M=[],A=[],F=[];for(let P=0;P<i;P++)M[P]=0,A[P]=0,F[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:A,attributeDivisors:F,object:R,attributes:{},index:null}}function m(){let R=c.newAttributes;for(let M=0,A=R.length;M<A;M++)R[M]=0}function _(R){f(R,0)}function f(R,M){let A=c.newAttributes,F=c.enabledAttributes,P=c.attributeDivisors;A[R]=1,F[R]===0&&(r.enableVertexAttribArray(R),F[R]=1),P[R]!==M&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,M),P[R]=M)}function x(){let R=c.newAttributes,M=c.enabledAttributes;for(let A=0,F=M.length;A<F;A++)M[A]!==R[A]&&(r.disableVertexAttribArray(A),M[A]=0)}function g(R,M,A,F,P,O,W){W===!0?r.vertexAttribIPointer(R,M,A,P,O):r.vertexAttribPointer(R,M,A,F,P,O)}function v(){b(),h=!0,c!==l&&(c=l,u(c.object))}function b(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(R,M,A,F,P){let O=!1;if(a){let W=function(C,X,k){let ne=k.wireframe===!0,ue=o[C.id];ue===void 0&&(ue={},o[C.id]=ue);let G=ue[X.id];G===void 0&&(G={},ue[X.id]=G);let U=G[ne];return U===void 0&&(U=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),G[ne]=U),U}(F,A,M);c!==W&&(c=W,u(c.object)),O=function(C,X,k,ne){let ue=c.attributes,G=X.attributes,U=0,V=k.getAttributes();for(let D in V)if(V[D].location>=0){let K=ue[D],pe=G[D];if(pe===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor)),K===void 0||K.attribute!==pe||pe&&K.data!==pe.data)return!0;U++}return c.attributesNum!==U||c.index!==ne}(R,F,A,P),O&&function(C,X,k,ne){let ue={},G=X.attributes,U=0,V=k.getAttributes();for(let D in V)if(V[D].location>=0){let K=G[D];K===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let pe={};pe.attribute=K,K&&K.data&&(pe.data=K.data),ue[D]=pe,U++}c.attributes=ue,c.attributesNum=U,c.index=ne}(R,F,A,P)}else{let W=M.wireframe===!0;c.geometry===F.id&&c.program===A.id&&c.wireframe===W||(c.geometry=F.id,c.program=A.id,c.wireframe=W,O=!0)}P!==null&&t.update(P,r.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,function(W,C,X,k){if(n.isWebGL2===!1&&(W.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let ne=k.attributes,ue=X.getAttributes(),G=C.defaultAttributeValues;for(let U in ue){let V=ue[U];if(V.location>=0){let D=ne[U];if(D===void 0&&(U==="instanceMatrix"&&W.instanceMatrix&&(D=W.instanceMatrix),U==="instanceColor"&&W.instanceColor&&(D=W.instanceColor)),D!==void 0){let K=D.normalized,pe=D.itemSize,w=t.get(D);if(w===void 0)continue;let T=w.buffer,z=w.type,Z=w.bytesPerElement,I=n.isWebGL2===!0&&(z===r.INT||z===r.UNSIGNED_INT||D.gpuType===Ih);if(D.isInterleavedBufferAttribute){let Q=D.data,B=Q.stride,H=D.offset;if(Q.isInstancedInterleavedBuffer){for(let j=0;j<V.locationSize;j++)f(V.location+j,Q.meshPerAttribute);W.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<V.locationSize;j++)_(V.location+j);r.bindBuffer(r.ARRAY_BUFFER,T);for(let j=0;j<V.locationSize;j++)g(V.location+j,pe/V.locationSize,z,K,B*Z,(H+pe/V.locationSize*j)*Z,I)}else{if(D.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)f(V.location+Q,D.meshPerAttribute);W.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Q=0;Q<V.locationSize;Q++)_(V.location+Q);r.bindBuffer(r.ARRAY_BUFFER,T);for(let Q=0;Q<V.locationSize;Q++)g(V.location+Q,pe/V.locationSize,z,K,pe*Z,pe/V.locationSize*Q*Z,I)}}else if(G!==void 0){let K=G[U];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(V.location,K);break;case 3:r.vertexAttrib3fv(V.location,K);break;case 4:r.vertexAttrib4fv(V.location,K);break;default:r.vertexAttrib1fv(V.location,K)}}}}x()}(R,M,A,F),P!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))},reset:v,resetDefaultState:b,dispose:function(){v();for(let R in o){let M=o[R];for(let A in M){let F=M[A];for(let P in F)d(F[P].object),delete F[P];delete M[A]}delete o[R]}},releaseStatesOfGeometry:function(R){if(o[R.id]===void 0)return;let M=o[R.id];for(let A in M){let F=M[A];for(let P in F)d(F[P].object),delete F[P];delete M[A]}delete o[R.id]},releaseStatesOfProgram:function(R){for(let M in o){let A=o[M];if(A[R.id]===void 0)continue;let F=A[R.id];for(let P in F)d(F[P].object),delete F[P];delete A[R.id]}},initAttributes:m,enableAttribute:_,disableUnusedAttributes:x}}function pd(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,s,1)}}}function fd(r,e,t){let n;function i(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=u>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:g&&v,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function md(r){let e=this,t=null,n=0,i=!1,s=!1,a=new pn,o=new Ve,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=l.value,p!==!0||_===null){let f=d+4*m,x=u.matrixWorldInverse;o.getNormalMatrix(x),(_===null||_.length<f)&&(_=new Float32Array(f));for(let g=0,v=d;g!==m;++g,v+=4)a.copy(h[g]).applyMatrix4(x,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let x=s?0:n,g=4*x,v=f.clippingState||null;l.value=v,v=c(p,u,g,d);for(let b=0;b!==g;++b)v[b]=t[b];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}}}function gd(r){let e=new WeakMap;function t(i,s){return s===Lo?i.mapping=cr:s===Po&&(i.mapping=hr),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Lo||s===Po){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new zo(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var ca=class extends Yr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=[.125,.215,.35,.446,.526,.582],Ur=20,mo=new ca,qc=new Fe,go=null,vo=0,_o=0,xi=(1+Math.sqrt(5))/2,tr=1/xi,Zc=[new E(1,1,1),new E(-1,1,1),new E(1,1,-1),new E(-1,1,-1),new E(0,xi,tr),new E(0,xi,-tr),new E(tr,0,xi),new E(-tr,0,xi),new E(xi,tr,0),new E(-xi,tr,0)],ha=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(go,vo,_o),e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),go=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Wr,format:Sn,colorSpace:Bn,depthBuffer:!1},i=Jc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Yc.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=Yc[d-a+4-1]:d===0&&(m=0),c.push(m);let _=1/(p-2),f=-_,x=1+_,g=[f,f,x,f,x,x,f,f,x,x,f,x],v=6,b=6,R=3,M=2,A=1,F=new Float32Array(R*b*v),P=new Float32Array(M*b*v),O=new Float32Array(A*b*v);for(let C=0;C<v;C++){let X=C%3*2/3-1,k=C>2?0:-1,ne=[X,k,0,X+2/3,k,0,X+2/3,k+1,0,X,k,0,X+2/3,k+1,0,X,k+1,0];F.set(ne,R*b*C),P.set(g,M*b*C);let ue=[C,C,C,C,C,C];O.set(ue,A*b*C)}let W=new et;W.setAttribute("position",new Gt(F,R)),W.setAttribute("uv",new Gt(P,M)),W.setAttribute("faceIndex",new Gt(O,A)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(s)),this._blurMaterial=function(a,o,l){let c=new Float32Array(Ur),h=new E(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return i}_compileMaterial(e){let t=new de(this._lodPlanes[0],e);this._renderer.compile(t,mo)}_sceneToCubeUV(e,t,n,i){let s=new Ot(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(qc),l.toneMapping=ti,l.autoClear=!1;let u=new Ft({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),d=new de(new yt,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(qc),p=!0);for(let _=0;_<6;_++){let f=_%3;f===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):f===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let x=this._cubeSize;Fs(i,f*x,_>2?x:0,x,x),l.setRenderTarget(i),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===cr||e.mapping===hr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Fs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,mo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Zc[(i-1)%Zc.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new de(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,_=isFinite(s)?1+Math.floor(3*m):Ur;_>Ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],x=0;for(let b=0;b<Ur;++b){let R=b/m,M=Math.exp(-R*R/2);f.push(M),b===0?x+=M:b<_&&(x+=2*M)}for(let b=0;b<f.length;b++)f[b]=f[b]/x;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let v=this._sizeLods[i];Fs(t,3*v*(i>g-4?i-g+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,mo)}};function Jc(r,e,t){let n=new zn(r,e,t);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Kc(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $c(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ll(){return`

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
	`}function vd(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Lo||s===Po,o=s===cr||s===hr;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new ha(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u}(l)){t===null&&(t=new ha(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function _d(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xd(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let f=0,x=_.length;f<x;f+=3){let g=_[f+0],v=_[f+1],b=_[f+2];c.push(g,v,v,b,b,g)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let f=0,x=_.length/3-1;f<x;f+=3){let g=f+0,v=f+1,b=f+2;c.push(g,v,v,b,b,g)}}}let p=new(Hh(c)?oa:aa)(c,1);p.version=d;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,m=d.length;p<m;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function yd(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(i)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,s,1)}}}function Md(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Ed(r,e){return r[0]-e[0]}function Sd(r,e){return Math.abs(e[1])-Math.abs(r[1])}function bd(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new xt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,m=s.get(c);if(m===void 0||m.count!==p){let X=function(){W.dispose(),s.delete(c),c.removeEventListener("dispose",X)};m!==void 0&&m.texture.dispose();let x=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],R=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],A=0;x===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let F=c.attributes.position.count*A,P=1;F>e.maxTextureSize&&(P=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);let O=new Float32Array(F*P*4*p),W=new ra(O,F,P,p);W.type=ei,W.needsUpdate=!0;let C=4*A;for(let k=0;k<p;k++){let ne=b[k],ue=R[k],G=M[k],U=F*P*4*k;for(let V=0;V<ne.count;V++){let D=V*C;x===!0&&(a.fromBufferAttribute(ne,V),O[U+D+0]=a.x,O[U+D+1]=a.y,O[U+D+2]=a.z,O[U+D+3]=0),g===!0&&(a.fromBufferAttribute(ue,V),O[U+D+4]=a.x,O[U+D+5]=a.y,O[U+D+6]=a.z,O[U+D+7]=0),v===!0&&(a.fromBufferAttribute(G,V),O[U+D+8]=a.x,O[U+D+9]=a.y,O[U+D+10]=a.z,O[U+D+11]=G.itemSize===4?a.w:1)}}m={count:p,texture:W,size:new oe(F,P)},s.set(c,m),c.addEventListener("dispose",X)}let _=0;for(let x=0;x<u.length;x++)_+=u[x];let f=c.morphTargetsRelative?1:1-_;h.getUniforms().setValue(r,"morphTargetBaseInfluence",f),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}else{let d=u===void 0?0:u.length,p=n[c.id];if(p===void 0||p.length!==d){p=[];for(let g=0;g<d;g++)p[g]=[g,0];n[c.id]=p}for(let g=0;g<d;g++){let v=p[g];v[0]=g,v[1]=u[g]}p.sort(Sd);for(let g=0;g<8;g++)g<d&&p[g][1]?(o[g][0]=p[g][0],o[g][1]=p[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(Ed);let m=c.morphAttributes.position,_=c.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let v=o[g],b=v[0],R=v[1];b!==Number.MAX_SAFE_INTEGER&&R?(m&&c.getAttribute("morphTarget"+g)!==m[b]&&c.setAttribute("morphTarget"+g,m[b]),_&&c.getAttribute("morphNormal"+g)!==_[b]&&c.setAttribute("morphNormal"+g,_[b]),i[g]=R,f+=R):(m&&c.hasAttribute("morphTarget"+g)===!0&&c.deleteAttribute("morphTarget"+g),_&&c.hasAttribute("morphNormal"+g)===!0&&c.deleteAttribute("morphNormal"+g),i[g]=0)}let x=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",x),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function wd(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var ua=class extends $t{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:Ti)!==Ti&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ti&&(n=Qn),n===void 0&&h===ur&&(n=wi),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Nt,this.minFilter=l!==void 0?l:Nt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wh=new $t,Xh=new ua(1,1);Xh.compareFunction=515;var jh=new ra,Yh=new Fo,qh=new la,Qc=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function yr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Qc[i];if(s===void 0&&(s=new Float32Array(i),Qc[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function wt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Tt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ra(r,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Td(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ad(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2fv(this.addr,e),Tt(t,e)}}function Rd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;r.uniform3fv(this.addr,e),Tt(t,e)}}function Cd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4fv(this.addr,e),Tt(t,e)}}function Ld(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;ih.set(n),r.uniformMatrix2fv(this.addr,!1,ih),Tt(t,n)}}function Pd(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;nh.set(n),r.uniformMatrix3fv(this.addr,!1,nh),Tt(t,n)}}function Id(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;th.set(n),r.uniformMatrix4fv(this.addr,!1,th),Tt(t,n)}}function Dd(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ud(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2iv(this.addr,e),Tt(t,e)}}function Nd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;r.uniform3iv(this.addr,e),Tt(t,e)}}function Od(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4iv(this.addr,e),Tt(t,e)}}function Fd(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Bd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2uiv(this.addr,e),Tt(t,e)}}function zd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;r.uniform3uiv(this.addr,e),Tt(t,e)}}function Hd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4uiv(this.addr,e),Tt(t,e)}}function kd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Xh:Wh;t.setTexture2D(e||s,i)}function Gd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Yh,i)}function Vd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qh,i)}function Wd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jh,i)}function Xd(r,e){r.uniform1fv(this.addr,e)}function jd(r,e){let t=yr(e,this.size,2);r.uniform2fv(this.addr,t)}function Yd(r,e){let t=yr(e,this.size,3);r.uniform3fv(this.addr,t)}function qd(r,e){let t=yr(e,this.size,4);r.uniform4fv(this.addr,t)}function Zd(r,e){let t=yr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Jd(r,e){let t=yr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Kd(r,e){let t=yr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function $d(r,e){r.uniform1iv(this.addr,e)}function Qd(r,e){r.uniform2iv(this.addr,e)}function ep(r,e){r.uniform3iv(this.addr,e)}function tp(r,e){r.uniform4iv(this.addr,e)}function np(r,e){r.uniform1uiv(this.addr,e)}function ip(r,e){r.uniform2uiv(this.addr,e)}function rp(r,e){r.uniform3uiv(this.addr,e)}function sp(r,e){r.uniform4uiv(this.addr,e)}function ap(r,e,t){let n=this.cache,i=e.length,s=Ra(t,i);wt(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Wh,s[a])}function op(r,e,t){let n=this.cache,i=e.length,s=Ra(t,i);wt(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Yh,s[a])}function lp(r,e,t){let n=this.cache,i=e.length,s=Ra(t,i);wt(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||qh,s[a])}function cp(r,e,t){let n=this.cache,i=e.length,s=Ra(t,i);wt(n,s)||(r.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||jh,s[a])}var Ho=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return Td;case 35664:return Ad;case 35665:return Rd;case 35666:return Cd;case 35674:return Ld;case 35675:return Pd;case 35676:return Id;case 5124:case 35670:return Dd;case 35667:case 35671:return Ud;case 35668:case 35672:return Nd;case 35669:case 35673:return Od;case 5125:return Fd;case 36294:return Bd;case 36295:return zd;case 36296:return Hd;case 35678:case 36198:case 36298:case 36306:case 35682:return kd;case 35679:case 36299:case 36307:return Gd;case 35680:case 36300:case 36308:case 36293:return Vd;case 36289:case 36303:case 36311:case 36292:return Wd}}(t.type)}},ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return Xd;case 35664:return jd;case 35665:return Yd;case 35666:return qd;case 35674:return Zd;case 35675:return Jd;case 35676:return Kd;case 5124:case 35670:return $d;case 35667:case 35671:return Qd;case 35668:case 35672:return ep;case 35669:case 35673:return tp;case 5125:return np;case 36294:return ip;case 36295:return rp;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}(t.type)}},Go=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},xo=/(\w+)(\])?(\[|\.)?/g;function rh(r,e){r.seq.push(e),r.map[e.id]=e}function hp(r,e,t){let n=r.name,i=n.length;for(xo.lastIndex=0;;){let s=xo.exec(n),a=xo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){rh(t,c===void 0?new Ho(o,r,e):new ko(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Go(o),rh(t,h)),t=h}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);hp(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function sh(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var up=37297,dp=0;function ah(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)}(r.getShaderSource(e),a)}return i}function pp(r,e){let t=function(n){let i=it.getPrimaries(it.workingColorSpace),s=it.getPrimaries(n),a;switch(i===s?a="":i===$s&&s===Ks?a="LinearDisplayP3ToLinearSRGB":i===Ks&&s===$s&&(a="LinearSRGBToLinearDisplayP3"),n){case Bn:case Aa:return[a,"LinearTransferOETF"];case mt:case Cl:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}}(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function fp(r,e){let t;switch(e){case Hu:t="Linear";break;case ku:t="Reinhard";break;case Gu:t="OptimizedCineon";break;case Al:t="ACESFilmic";break;case Wu:t="AgX";break;case Vu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function nr(r){return r!==""}function oh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(r){return r.replace(mp,vp)}var gp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function vp(r,e){let t=ze[e];if(t===void 0){let n=gp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Vo(t)}var _p=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(r){return r.replace(_p,xp)}function xp(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hh(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yp(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=function(C){let X="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===Ch?X="SHADOWMAP_TYPE_PCF":C.shadowMapType===wl?X="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===On&&(X="SHADOWMAP_TYPE_VSM"),X}(t),c=function(C){let X="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case cr:case hr:X="ENVMAP_TYPE_CUBE";break;case Ta:X="ENVMAP_TYPE_CUBE_UV"}return X}(t),h=function(C){let X="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===hr&&(X="ENVMAP_MODE_REFRACTION"),X}(t),u=function(C){let X="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Lh:X="ENVMAP_BLENDING_MULTIPLY";break;case Bu:X="ENVMAP_BLENDING_MIX";break;case zu:X="ENVMAP_BLENDING_ADD"}return X}(t),d=function(C){let X=C.envMapCubeUVHeight;if(X===null)return null;let k=Math.log2(X)-2,ne=1/X;return{texelWidth:1/(3*Math.max(Math.pow(2,k),112)),texelHeight:ne,maxMip:k}}(t),p=t.isWebGL2?"":function(C){return[C.extensionDerivatives||C.envMapCubeUVHeight||C.bumpMap||C.normalMapTangentSpace||C.clearcoatNormalMap||C.flatShading||C.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(C.extensionFragDepth||C.logarithmicDepthBuffer)&&C.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",C.extensionDrawBuffers&&C.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(C.extensionShaderTextureLOD||C.envMap||C.transmission)&&C.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(nr).join(`
`)}(t),m=function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(nr).join(`
`)}(t),_=function(C){let X=[];for(let k in C){let ne=C[k];ne!==!1&&X.push("#define "+k+" "+ne)}return X.join(`
`)}(s),f=i.createProgram(),x,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(nr).join(`
`),x.length>0&&(x+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(nr).join(`
`),g.length>0&&(g+=`
`)):(x=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),g=[p,hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?ze.tonemapping_pars_fragment:"",t.toneMapping!==ti?fp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,pp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=Vo(a),a=oh(a,t),a=lh(a,t),o=Vo(o),o=oh(o,t),o=lh(o,t),a=ch(a),o=ch(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+x+a,R=v+g+o,M=sh(i,i.VERTEX_SHADER,b),A=sh(i,i.FRAGMENT_SHADER,R);function F(C){if(r.debug.checkShaderErrors){let X=i.getProgramInfoLog(f).trim(),k=i.getShaderInfoLog(M).trim(),ne=i.getShaderInfoLog(A).trim(),ue=!0,G=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,M,A);else{let U=ah(i,M,"vertex"),V=ah(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+U+`
`+V)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):k!==""&&ne!==""||(G=!1);G&&(C.diagnostics={runnable:ue,programLog:X,vertexShader:{log:k,prefix:x},fragmentShader:{log:ne,prefix:g}})}i.deleteShader(M),i.deleteShader(A),P=new lr(i,f),O=function(X,k){let ne={},ue=X.getProgramParameter(k,X.ACTIVE_ATTRIBUTES);for(let G=0;G<ue;G++){let U=X.getActiveAttrib(k,G),V=U.name,D=1;U.type===X.FLOAT_MAT2&&(D=2),U.type===X.FLOAT_MAT3&&(D=3),U.type===X.FLOAT_MAT4&&(D=4),ne[V]={type:U.type,location:X.getAttribLocation(k,V),locationSize:D}}return ne}(i,f)}let P,O;i.attachShader(f,M),i.attachShader(f,A),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return P===void 0&&F(this),P},this.getAttributes=function(){return O===void 0&&F(this),O};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=i.getProgramParameter(f,up)),W},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dp++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=A,this}var Mp=0,Wo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xo(e),t.set(e,n)),n}},Xo=class{constructor(e){this.id=Mp++,this.code=e,this.usedTimes=0}};function Ep(r,e,t,n,i,s,a){let o=new jr,l=new Wo,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,x,g,v,b){let R=v.fog,M=b.geometry,A=f.isMeshStandardMaterial?v.environment:null,F=(f.isMeshStandardMaterial?t:e).get(f.envMap||A),P=F&&F.mapping===Ta?F.image.height:null,O=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let W=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,C=W!==void 0?W.length:0,X,k,ne,ue,G=0;if(M.morphAttributes.position!==void 0&&(G=1),M.morphAttributes.normal!==void 0&&(G=2),M.morphAttributes.color!==void 0&&(G=3),O){let Ae=En[O];X=Ae.vertexShader,k=Ae.fragmentShader}else X=f.vertexShader,k=f.fragmentShader,l.update(f),ne=l.getVertexShaderID(f),ue=l.getFragmentShaderID(f);let U=r.getRenderTarget(),V=b.isInstancedMesh===!0,D=b.isBatchedMesh===!0,K=!!f.map,pe=!!f.matcap,w=!!F,T=!!f.aoMap,z=!!f.lightMap,Z=!!f.bumpMap,I=!!f.normalMap,Q=!!f.displacementMap,B=!!f.emissiveMap,H=!!f.metalnessMap,j=!!f.roughnessMap,re=f.anisotropy>0,ee=f.clearcoat>0,S=f.iridescence>0,se=f.sheen>0,Y=f.transmission>0,q=re&&!!f.anisotropyMap,le=ee&&!!f.clearcoatMap,ve=ee&&!!f.clearcoatNormalMap,xe=ee&&!!f.clearcoatRoughnessMap,ge=S&&!!f.iridescenceMap,Ce=S&&!!f.iridescenceThicknessMap,Se=se&&!!f.sheenColorMap,we=se&&!!f.sheenRoughnessMap,Ie=!!f.specularMap,ot=!!f.specularColorMap,Te=!!f.specularIntensityMap,Oe=Y&&!!f.transmissionMap,Be=Y&&!!f.thicknessMap,ui=!!f.gradientMap,J=!!f.alphaMap,fe=f.alphaTest>0,ye=!!f.alphaHash,Re=!!f.extensions,We=!!M.attributes.uv1,y=!!M.attributes.uv2,ce=!!M.attributes.uv3,be=ti;return f.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(be=r.toneMapping)),{isWebGL2:h,shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:X,fragmentShader:k,defines:f.defines,customVertexShaderID:ne,customFragmentShaderID:ue,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:D,instancing:V,instancingColor:V&&b.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:U===null?r.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Bn,map:K,matcap:pe,envMap:w,envMapMode:w&&F.mapping,envMapCubeUVHeight:P,aoMap:T,lightMap:z,bumpMap:Z,normalMap:I,displacementMap:d&&Q,emissiveMap:B,normalMapObjectSpace:I&&f.normalMapType===1,normalMapTangentSpace:I&&f.normalMapType===0,metalnessMap:H,roughnessMap:j,anisotropy:re,anisotropyMap:q,clearcoat:ee,clearcoatMap:le,clearcoatNormalMap:ve,clearcoatRoughnessMap:xe,iridescence:S,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:se,sheenColorMap:Se,sheenRoughnessMap:we,specularMap:Ie,specularColorMap:ot,specularIntensityMap:Te,transmission:Y,transmissionMap:Oe,thicknessMap:Be,gradientMap:ui,opaque:f.transparent===!1&&f.blending===1,alphaMap:J,alphaTest:fe,alphaHash:ye,combine:f.combine,mapUv:K&&_(f.map.channel),aoMapUv:T&&_(f.aoMap.channel),lightMapUv:z&&_(f.lightMap.channel),bumpMapUv:Z&&_(f.bumpMap.channel),normalMapUv:I&&_(f.normalMap.channel),displacementMapUv:Q&&_(f.displacementMap.channel),emissiveMapUv:B&&_(f.emissiveMap.channel),metalnessMapUv:H&&_(f.metalnessMap.channel),roughnessMapUv:j&&_(f.roughnessMap.channel),anisotropyMapUv:q&&_(f.anisotropyMap.channel),clearcoatMapUv:le&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:ve&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(f.sheenRoughnessMap.channel),specularMapUv:Ie&&_(f.specularMap.channel),specularColorMapUv:ot&&_(f.specularColorMap.channel),specularIntensityMapUv:Te&&_(f.specularIntensityMap.channel),transmissionMapUv:Oe&&_(f.transmissionMap.channel),thicknessMapUv:Be&&_(f.thicknessMap.channel),alphaMapUv:J&&_(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(I||re),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:We,vertexUv2s:y,vertexUv3s:ce,pointsUvs:b.isPoints===!0&&!!M.attributes.uv&&(K||J),fog:!!R,useFog:f.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:b.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:G,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:be,useLegacyLights:r._useLegacyLights,decodeVideoTexture:K&&f.map.isVideoTexture===!0&&it.getTransfer(f.map.colorSpace)===st,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===zt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Re&&f.extensions.derivatives===!0,extensionFragDepth:Re&&f.extensions.fragDepth===!0,extensionDrawBuffers:Re&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Re&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Re&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)x.push(g),x.push(f.defines[g]);return f.isRawShaderMaterial===!1&&(function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}(x,f),function(g,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),g.push(o.mask)}(x,f),x.push(r.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=m[f.type],g;if(x){let v=En[x];g=od.clone(v.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,x){let g;for(let v=0,b=c.length;v<b;v++){let R=c[v];if(R.cacheKey===x){g=R,++g.usedTimes;break}}return g===void 0&&(g=new yp(r,x,f,s),c.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function Sp(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function bp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function uh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dh(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||bp),n.length>1&&n.sort(o||uh),i.length>1&&i.sort(o||uh)}}}function wp(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new dh,r.set(e,[i])):t>=n.length?(i=new dh,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Tp(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Fe};break;case"SpotLight":t={position:new E,direction:new E,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new E,halfWidth:new E,halfHeight:new E}}return r[e.id]=t,t}}}var Ap=0;function Rp(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Cp(r,e){let t=new Tp,n=function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new E);let s=new E,a=new ke,o=new ke;return{setup:function(l,c){let h=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,m=0,_=0,f=0,x=0,g=0,v=0,b=0,R=0,M=0,A=0;l.sort(Rp);let F=c===!0?Math.PI:1;for(let O=0,W=l.length;O<W;O++){let C=l[O],X=C.color,k=C.intensity,ne=C.distance,ue=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=X.r*k*F,u+=X.g*k*F,d+=X.b*k*F;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],k);A++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity*F),C.castShadow){let U=C.shadow,V=n.get(C);V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=ue,i.directionalShadowMatrix[p]=C.shadow.matrix,g++}i.directional[p]=G,p++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(X).multiplyScalar(k*F),G.distance=ne,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[_]=G;let U=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,U.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[_]=U.matrix,C.castShadow){let V=n.get(C);V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=ue,b++}_++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(X).multiplyScalar(k),G.halfWidth.set(.5*C.width,0,0),G.halfHeight.set(0,.5*C.height,0),i.rectArea[f]=G,f++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity*F),G.distance=C.distance,G.decay=C.decay,C.castShadow){let U=C.shadow,V=n.get(C);V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=ue,i.pointShadowMatrix[m]=C.shadow.matrix,v++}i.point[m]=G,m++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(k*F),G.groundColor.copy(C.groundColor).multiplyScalar(k*F),i.hemi[x]=G,x++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;P.directionalLength===p&&P.pointLength===m&&P.spotLength===_&&P.rectAreaLength===f&&P.hemiLength===x&&P.numDirectionalShadows===g&&P.numPointShadows===v&&P.numSpotShadows===b&&P.numSpotMaps===R&&P.numLightProbes===A||(i.directional.length=p,i.spot.length=_,i.rectArea.length=f,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+R-M,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,P.directionalLength=p,P.pointLength=m,P.spotLength=_,P.rectAreaLength=f,P.hemiLength=x,P.numDirectionalShadows=g,P.numPointShadows=v,P.numSpotShadows=b,P.numSpotMaps=R,P.numLightProbes=A,i.version=Ap++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,m=0,_=c.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){let g=l[f];if(g.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),h++}else if(g.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),d++}else if(g.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(_),o.identity(),a.copy(g.matrixWorld),a.premultiply(_),o.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(g.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(_),u++}else if(g.isHemisphereLight){let v=i.hemi[m];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(_),m++}}},state:i}}function ph(r,e){let t=new Cp(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function Lp(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new ph(r,e),t.set(n,[a])):i>=s.length?(a=new ph(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var jo=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pp(r,e,t){let n=new fr,i=new oe,s=new oe,a=new xt,o=new jo({depthPacking:3201}),l=new Yo,c={},h=t.maxTextureSize,u={[ii]:zt,[zt]:ii,2:2},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new et;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let x=this.type;function g(M,A){let F=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new zn(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(A,null,F,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(A,null,F,p,_,null)}function v(M,A,F,P){let O=null,W=F.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(W!==void 0)O=W;else if(O=F.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let C=O.uuid,X=A.uuid,k=c[C];k===void 0&&(k={},c[C]=k);let ne=k[X];ne===void 0&&(ne=O.clone(),k[X]=ne,A.addEventListener("dispose",R)),O=ne}return O.visible=A.visible,O.wireframe=A.wireframe,O.side=P===On?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],O.alphaMap=A.alphaMap,O.alphaTest=A.alphaTest,O.map=A.map,O.clipShadows=A.clipShadows,O.clippingPlanes=A.clippingPlanes,O.clipIntersection=A.clipIntersection,O.displacementMap=A.displacementMap,O.displacementScale=A.displacementScale,O.displacementBias=A.displacementBias,O.wireframeLinewidth=A.wireframeLinewidth,O.linewidth=A.linewidth,F.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=F),O}function b(M,A,F,P,O){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===On)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld);let C=e.update(M),X=M.material;if(Array.isArray(X)){let k=C.groups;for(let ne=0,ue=k.length;ne<ue;ne++){let G=k[ne],U=X[G.materialIndex];if(U&&U.visible){let V=v(M,U,P,O);M.onBeforeShadow(r,M,A,F,C,V,G),r.renderBufferDirect(F,null,C,V,M,G),M.onAfterShadow(r,M,A,F,C,V,G)}}}else if(X.visible){let k=v(M,X,P,O);M.onBeforeShadow(r,M,A,F,C,k,null),r.renderBufferDirect(F,null,C,k,M,null),M.onAfterShadow(r,M,A,F,C,k,null)}}let W=M.children;for(let C=0,X=W.length;C<X;C++)b(W[C],A,F,P,O)}function R(M){M.target.removeEventListener("dispose",R);for(let A in c){let F=c[A],P=M.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}this.render=function(M,A,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let P=r.getRenderTarget(),O=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),C=r.state;C.setBlending(0),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let X=x!==On&&this.type===On,k=x===On&&this.type!==On;for(let ne=0,ue=M.length;ne<ue;ne++){let G=M[ne],U=G.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let V=U.getFrameExtents();if(i.multiply(V),s.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/V.x),i.x=s.x*V.x,U.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/V.y),i.y=s.y*V.y,U.mapSize.y=s.y)),U.map===null||X===!0||k===!0){let K=this.type!==On?{minFilter:Nt,magFilter:Nt}:{};U.map!==null&&U.map.dispose(),U.map=new zn(i.x,i.y,K),U.map.texture.name=G.name+".shadowMap",U.camera.updateProjectionMatrix()}r.setRenderTarget(U.map),r.clear();let D=U.getViewportCount();for(let K=0;K<D;K++){let pe=U.getViewport(K);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),C.viewport(a),U.updateMatrices(G,K),n=U.getFrustum(),b(A,F,U.camera,G,this.type)}U.isPointLightShadow!==!0&&this.type===On&&g(U,F),U.needsUpdate=!1}x=this.type,f.needsUpdate=!1,r.setRenderTarget(P,O,W)}}function Ip(r,e,t){let n=t.isWebGL2,i=new function(){let S=!1,se=new xt,Y=null,q=new xt(0,0,0,0);return{setMask:function(le){Y===le||S||(r.colorMask(le,le,le,le),Y=le)},setLocked:function(le){S=le},setClear:function(le,ve,xe,ge,Ce){Ce===!0&&(le*=ge,ve*=ge,xe*=ge),se.set(le,ve,xe,ge),q.equals(se)===!1&&(r.clearColor(le,ve,xe,ge),q.copy(se))},reset:function(){S=!1,Y=null,q.set(-1,0,0,0)}}},s=new function(){let S=!1,se=null,Y=null,q=null;return{setTest:function(le){le?Z(r.DEPTH_TEST):I(r.DEPTH_TEST)},setMask:function(le){se===le||S||(r.depthMask(le),se=le)},setFunc:function(le){if(Y!==le){switch(le){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Y=le}},setLocked:function(le){S=le},setClear:function(le){q!==le&&(r.clearDepth(le),q=le)},reset:function(){S=!1,se=null,Y=null,q=null}}},a=new function(){let S=!1,se=null,Y=null,q=null,le=null,ve=null,xe=null,ge=null,Ce=null;return{setTest:function(Se){S||(Se?Z(r.STENCIL_TEST):I(r.STENCIL_TEST))},setMask:function(Se){se===Se||S||(r.stencilMask(Se),se=Se)},setFunc:function(Se,we,Ie){Y===Se&&q===we&&le===Ie||(r.stencilFunc(Se,we,Ie),Y=Se,q=we,le=Ie)},setOp:function(Se,we,Ie){ve===Se&&xe===we&&ge===Ie||(r.stencilOp(Se,we,Ie),ve=Se,xe=we,ge=Ie)},setLocked:function(Se){S=Se},setClear:function(Se){Ce!==Se&&(r.clearStencil(Se),Ce=Se)},reset:function(){S=!1,se=null,Y=null,q=null,le=null,ve=null,xe=null,ge=null,Ce=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,m=!1,_=null,f=null,x=null,g=null,v=null,b=null,R=null,M=new Fe(0,0,0),A=0,F=!1,P=null,O=null,W=null,C=null,X=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,ue=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(G)[1]),ne=ue>=1):G.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),ne=ue>=2);let U=null,V={},D=r.getParameter(r.SCISSOR_BOX),K=r.getParameter(r.VIEWPORT),pe=new xt().fromArray(D),w=new xt().fromArray(K);function T(S,se,Y,q){let le=new Uint8Array(4),ve=r.createTexture();r.bindTexture(S,ve),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let xe=0;xe<Y;xe++)!n||S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY?r.texImage2D(se+xe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,le):r.texImage3D(se,0,r.RGBA,1,1,q,0,r.RGBA,r.UNSIGNED_BYTE,le);return ve}let z={};function Z(S){c[S]!==!0&&(r.enable(S),c[S]=!0)}function I(S){c[S]!==!1&&(r.disable(S),c[S]=!1)}z[r.TEXTURE_2D]=T(r.TEXTURE_2D,r.TEXTURE_2D,1),z[r.TEXTURE_CUBE_MAP]=T(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(z[r.TEXTURE_2D_ARRAY]=T(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),z[r.TEXTURE_3D]=T(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Z(r.DEPTH_TEST),s.setFunc(3),j(!1),re(1),Z(r.CULL_FACE),H(0);let Q={[yi]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)Q[103]=r.MIN,Q[104]=r.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(Q[103]=S.MIN_EXT,Q[104]=S.MAX_EXT)}let B={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ro]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Co]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function H(S,se,Y,q,le,ve,xe,ge,Ce,Se){if(S!==0){if(m===!1&&(Z(r.BLEND),m=!0),S===5)le=le||se,ve=ve||Y,xe=xe||q,se===f&&le===v||(r.blendEquationSeparate(Q[se],Q[le]),f=se,v=le),Y===x&&q===g&&ve===b&&xe===R||(r.blendFuncSeparate(B[Y],B[q],B[ve],B[xe]),x=Y,g=q,b=ve,R=xe),ge.equals(M)!==!1&&Ce===A||(r.blendColor(ge.r,ge.g,ge.b,Ce),M.copy(ge),A=Ce),_=S,F=!1;else if(S!==_||Se!==F){if(f===yi&&v===yi||(r.blendEquation(r.FUNC_ADD),f=yi,v=yi),Se)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}x=null,g=null,b=null,R=null,M.set(0,0,0),A=0,_=S,F=Se}}else m===!0&&(I(r.BLEND),m=!1)}function j(S){P!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),P=S)}function re(S){S!==0?(Z(r.CULL_FACE),S!==O&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):I(r.CULL_FACE),O=S}function ee(S,se,Y){S?(Z(r.POLYGON_OFFSET_FILL),C===se&&X===Y||(r.polygonOffset(se,Y),C=se,X=Y)):I(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:Z,disable:I,bindFramebuffer:function(S,se){return h[S]!==se&&(r.bindFramebuffer(S,se),h[S]=se,n&&(S===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=se),S===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=se)),!0)},drawBuffers:function(S,se){let Y=d,q=!1;if(S)if(Y=u.get(se),Y===void 0&&(Y=[],u.set(se,Y)),S.isWebGLMultipleRenderTargets){let le=S.texture;if(Y.length!==le.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,xe=le.length;ve<xe;ve++)Y[ve]=r.COLOR_ATTACHMENT0+ve;Y.length=le.length,q=!0}}else Y[0]!==r.COLOR_ATTACHMENT0&&(Y[0]=r.COLOR_ATTACHMENT0,q=!0);else Y[0]!==r.BACK&&(Y[0]=r.BACK,q=!0);q&&(t.isWebGL2?r.drawBuffers(Y):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))},useProgram:function(S){return p!==S&&(r.useProgram(S),p=S,!0)},setBlending:H,setMaterial:function(S,se){S.side===2?I(r.CULL_FACE):Z(r.CULL_FACE);let Y=S.side===zt;se&&(Y=!Y),j(Y),S.blending===1&&S.transparent===!1?H(0):H(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),s.setFunc(S.depthFunc),s.setTest(S.depthTest),s.setMask(S.depthWrite),i.setMask(S.colorWrite);let q=S.stencilWrite;a.setTest(q),q&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),ee(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):I(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:j,setCullFace:re,setLineWidth:function(S){S!==W&&(ne&&r.lineWidth(S),W=S)},setPolygonOffset:ee,setScissorTest:function(S){S?Z(r.SCISSOR_TEST):I(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+k-1),U!==S&&(r.activeTexture(S),U=S)},bindTexture:function(S,se,Y){Y===void 0&&(Y=U===null?r.TEXTURE0+k-1:U);let q=V[Y];q===void 0&&(q={type:void 0,texture:void 0},V[Y]=q),q.type===S&&q.texture===se||(U!==Y&&(r.activeTexture(Y),U=Y),r.bindTexture(S,se||z[S]),q.type=S,q.texture=se)},unbindTexture:function(){let S=V[U];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,se){let Y=l.get(se);Y===void 0&&(Y=new WeakMap,l.set(se,Y));let q=Y.get(S);q===void 0&&(q=r.getUniformBlockIndex(se,S.name),Y.set(S,q))},uniformBlockBinding:function(S,se){let Y=l.get(se).get(S);o.get(se)!==Y&&(r.uniformBlockBinding(se,Y,S.__bindingPointIndex),o.set(se,Y))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){pe.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),pe.copy(S))},viewport:function(S){w.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),w.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},U=null,V={},h={},u=new WeakMap,d=[],p=null,m=!1,_=null,f=null,x=null,g=null,v=null,b=null,R=null,M=new Fe(0,0,0),A=0,F=!1,P=null,O=null,W=null,C=null,X=null,pe.set(0,0,r.canvas.width,r.canvas.height),w.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function Dp(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,T){return p?new OffscreenCanvas(w,T):ta("canvas")}function _(w,T,z,Z){let I=1;if((w.width>Z||w.height>Z)&&(I=Z/Math.max(w.width,w.height)),I<1||T===!0){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let Q=T?ea:Math.floor,B=Q(I*w.width),H=Q(I*w.height);u===void 0&&(u=m(B,H));let j=z?m(B,H):u;return j.width=B,j.height=H,j.getContext("2d").drawImage(w,0,0,B,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+B+"x"+H+")."),j}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w}return w}function f(w){return No(w.width)&&No(w.height)}function x(w,T){return w.generateMipmaps&&T&&w.minFilter!==Nt&&w.minFilter!==dn}function g(w){r.generateMipmap(w)}function v(w,T,z,Z,I=!1){if(o===!1)return T;if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=T;if(T===r.RED&&(z===r.FLOAT&&(Q=r.R32F),z===r.HALF_FLOAT&&(Q=r.R16F),z===r.UNSIGNED_BYTE&&(Q=r.R8)),T===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(Q=r.R8UI),z===r.UNSIGNED_SHORT&&(Q=r.R16UI),z===r.UNSIGNED_INT&&(Q=r.R32UI),z===r.BYTE&&(Q=r.R8I),z===r.SHORT&&(Q=r.R16I),z===r.INT&&(Q=r.R32I)),T===r.RG&&(z===r.FLOAT&&(Q=r.RG32F),z===r.HALF_FLOAT&&(Q=r.RG16F),z===r.UNSIGNED_BYTE&&(Q=r.RG8)),T===r.RGBA){let B=I?Js:it.getTransfer(Z);z===r.FLOAT&&(Q=r.RGBA32F),z===r.HALF_FLOAT&&(Q=r.RGBA16F),z===r.UNSIGNED_BYTE&&(Q=B===st?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return Q!==r.R16F&&Q!==r.R32F&&Q!==r.RG16F&&Q!==r.RG32F&&Q!==r.RGBA16F&&Q!==r.RGBA32F||e.get("EXT_color_buffer_float"),Q}function b(w,T,z){return x(w,z)===!0||w.isFramebufferTexture&&w.minFilter!==Nt&&w.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function R(w){return w===Nt||w===Ql||w===Wa?r.NEAREST:r.LINEAR}function M(w){let T=w.target;T.removeEventListener("dispose",M),function(z){let Z=n.get(z);if(Z.__webglInit===void 0)return;let I=z.source,Q=d.get(I);if(Q){let B=Q[Z.__cacheKey];B.usedTimes--,B.usedTimes===0&&F(z),Object.keys(Q).length===0&&d.delete(I)}n.remove(z)}(T),T.isVideoTexture&&h.delete(T)}function A(w){let T=w.target;T.removeEventListener("dispose",A),function(z){let Z=z.texture,I=n.get(z),Q=n.get(Z);if(Q.__webglTexture!==void 0&&(r.deleteTexture(Q.__webglTexture),a.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(I.__webglFramebuffer[B]))for(let H=0;H<I.__webglFramebuffer[B].length;H++)r.deleteFramebuffer(I.__webglFramebuffer[B][H]);else r.deleteFramebuffer(I.__webglFramebuffer[B]);I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer[B])}else{if(Array.isArray(I.__webglFramebuffer))for(let B=0;B<I.__webglFramebuffer.length;B++)r.deleteFramebuffer(I.__webglFramebuffer[B]);else r.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&r.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let B=0;B<I.__webglColorRenderbuffer.length;B++)I.__webglColorRenderbuffer[B]&&r.deleteRenderbuffer(I.__webglColorRenderbuffer[B]);I.__webglDepthRenderbuffer&&r.deleteRenderbuffer(I.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let B=0,H=Z.length;B<H;B++){let j=n.get(Z[B]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(Z[B])}n.remove(Z),n.remove(z)}(T)}function F(w){let T=n.get(w);r.deleteTexture(T.__webglTexture);let z=w.source;delete d.get(z)[T.__cacheKey],a.memory.textures--}let P=0;function O(w,T){let z=n.get(w);if(w.isVideoTexture&&function(Z){let I=a.render.frame;h.get(Z)!==I&&(h.set(Z,I),Z.update())}(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Z.complete!==!1)return void ue(z,w,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+T)}let W={[Vr]:r.REPEAT,[Fn]:r.CLAMP_TO_EDGE,[Io]:r.MIRRORED_REPEAT},C={[Nt]:r.NEAREST,[Ql]:r.NEAREST_MIPMAP_NEAREST,[Wa]:r.NEAREST_MIPMAP_LINEAR,[dn]:r.LINEAR,[Xu]:r.LINEAR_MIPMAP_NEAREST,[Ys]:r.LINEAR_MIPMAP_LINEAR},X={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function k(w,T,z){if(z?(r.texParameteri(w,r.TEXTURE_WRAP_S,W[T.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,W[T.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,W[T.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,C[T.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,C[T.minFilter])):(r.texParameteri(w,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(w,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),T.wrapS===Fn&&T.wrapT===Fn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(w,r.TEXTURE_MAG_FILTER,R(T.magFilter)),r.texParameteri(w,r.TEXTURE_MIN_FILTER,R(T.minFilter)),T.minFilter!==Nt&&T.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,X[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Z=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===Nt||T.minFilter!==Wa&&T.minFilter!==Ys||T.type===ei&&e.has("OES_texture_float_linear")===!1||o===!1&&T.type===Wr&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(r.texParameterf(w,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function ne(w,T){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",M));let Z=T.source,I=d.get(Z);I===void 0&&(I={},d.set(Z,I));let Q=function(B){let H=[];return H.push(B.wrapS),H.push(B.wrapT),H.push(B.wrapR||0),H.push(B.magFilter),H.push(B.minFilter),H.push(B.anisotropy),H.push(B.internalFormat),H.push(B.format),H.push(B.type),H.push(B.generateMipmaps),H.push(B.premultiplyAlpha),H.push(B.flipY),H.push(B.unpackAlignment),H.push(B.colorSpace),H.join()}(T);if(Q!==w.__cacheKey){I[Q]===void 0&&(I[Q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),I[Q].usedTimes++;let B=I[w.__cacheKey];B!==void 0&&(I[w.__cacheKey].usedTimes--,B.usedTimes===0&&F(T)),w.__cacheKey=Q,w.__webglTexture=I[Q].texture}return z}function ue(w,T,z){let Z=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=r.TEXTURE_3D);let I=ne(w,T),Q=T.source;t.bindTexture(Z,w.__webglTexture,r.TEXTURE0+z);let B=n.get(Q);if(Q.version!==B.__version||I===!0){t.activeTexture(r.TEXTURE0+z);let H=it.getPrimaries(it.workingColorSpace),j=T.colorSpace===bn?null:it.getPrimaries(T.colorSpace),re=T.colorSpace===bn||H===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ee=function(we){return!o&&(we.wrapS!==Fn||we.wrapT!==Fn||we.minFilter!==Nt&&we.minFilter!==dn)}(T)&&f(T.image)===!1,S=_(T.image,ee,!1,i.maxTextureSize);S=pe(T,S);let se=f(S)||o,Y=s.convert(T.format,T.colorSpace),q,le=s.convert(T.type),ve=v(T.internalFormat,Y,le,T.colorSpace,T.isVideoTexture);k(Z,T,se);let xe=T.mipmaps,ge=o&&T.isVideoTexture!==!0&&ve!==Bh,Ce=B.__version===void 0||I===!0,Se=b(T,S,se);if(T.isDepthTexture)ve=r.DEPTH_COMPONENT,o?ve=T.type===ei?r.DEPTH_COMPONENT32F:T.type===Qn?r.DEPTH_COMPONENT24:T.type===wi?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:T.type===ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Ti&&ve===r.DEPTH_COMPONENT&&T.type!==Rl&&T.type!==Qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Qn,le=s.convert(T.type)),T.format===ur&&ve===r.DEPTH_COMPONENT&&(ve=r.DEPTH_STENCIL,T.type!==wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=wi,le=s.convert(T.type))),Ce&&(ge?t.texStorage2D(r.TEXTURE_2D,1,ve,S.width,S.height):t.texImage2D(r.TEXTURE_2D,0,ve,S.width,S.height,0,Y,le,null));else if(T.isDataTexture)if(xe.length>0&&se){ge&&Ce&&t.texStorage2D(r.TEXTURE_2D,Se,ve,xe[0].width,xe[0].height);for(let we=0,Ie=xe.length;we<Ie;we++)q=xe[we],ge?t.texSubImage2D(r.TEXTURE_2D,we,0,0,q.width,q.height,Y,le,q.data):t.texImage2D(r.TEXTURE_2D,we,ve,q.width,q.height,0,Y,le,q.data);T.generateMipmaps=!1}else ge?(Ce&&t.texStorage2D(r.TEXTURE_2D,Se,ve,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,Y,le,S.data)):t.texImage2D(r.TEXTURE_2D,0,ve,S.width,S.height,0,Y,le,S.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,ve,xe[0].width,xe[0].height,S.depth);for(let we=0,Ie=xe.length;we<Ie;we++)q=xe[we],T.format!==Sn?Y!==null?ge?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,q.width,q.height,S.depth,Y,q.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,ve,q.width,q.height,S.depth,0,q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,q.width,q.height,S.depth,Y,le,q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,ve,q.width,q.height,S.depth,0,Y,le,q.data)}else{ge&&Ce&&t.texStorage2D(r.TEXTURE_2D,Se,ve,xe[0].width,xe[0].height);for(let we=0,Ie=xe.length;we<Ie;we++)q=xe[we],T.format!==Sn?Y!==null?ge?t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,q.width,q.height,Y,q.data):t.compressedTexImage2D(r.TEXTURE_2D,we,ve,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?t.texSubImage2D(r.TEXTURE_2D,we,0,0,q.width,q.height,Y,le,q.data):t.texImage2D(r.TEXTURE_2D,we,ve,q.width,q.height,0,Y,le,q.data)}else if(T.isDataArrayTexture)ge?(Ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,ve,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,Y,le,S.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ve,S.width,S.height,S.depth,0,Y,le,S.data);else if(T.isData3DTexture)ge?(Ce&&t.texStorage3D(r.TEXTURE_3D,Se,ve,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,Y,le,S.data)):t.texImage3D(r.TEXTURE_3D,0,ve,S.width,S.height,S.depth,0,Y,le,S.data);else if(T.isFramebufferTexture){if(Ce)if(ge)t.texStorage2D(r.TEXTURE_2D,Se,ve,S.width,S.height);else{let we=S.width,Ie=S.height;for(let ot=0;ot<Se;ot++)t.texImage2D(r.TEXTURE_2D,ot,ve,we,Ie,0,Y,le,null),we>>=1,Ie>>=1}}else if(xe.length>0&&se){ge&&Ce&&t.texStorage2D(r.TEXTURE_2D,Se,ve,xe[0].width,xe[0].height);for(let we=0,Ie=xe.length;we<Ie;we++)q=xe[we],ge?t.texSubImage2D(r.TEXTURE_2D,we,0,0,Y,le,q):t.texImage2D(r.TEXTURE_2D,we,ve,Y,le,q);T.generateMipmaps=!1}else ge?(Ce&&t.texStorage2D(r.TEXTURE_2D,Se,ve,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Y,le,S)):t.texImage2D(r.TEXTURE_2D,0,ve,Y,le,S);x(T,se)&&g(Z),B.__version=Q.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function G(w,T,z,Z,I,Q){let B=s.convert(z.format,z.colorSpace),H=s.convert(z.type),j=v(z.internalFormat,B,H,z.colorSpace);if(!n.get(T).__hasExternalTextures){let re=Math.max(1,T.width>>Q),ee=Math.max(1,T.height>>Q);I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?t.texImage3D(I,Q,j,re,ee,T.depth,0,B,H,null):t.texImage2D(I,Q,j,re,ee,0,B,H,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),K(T)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,I,n.get(z).__webglTexture,0,D(T)):(I===r.TEXTURE_2D||I>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,I,n.get(z).__webglTexture,Q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function U(w,T,z){if(r.bindRenderbuffer(r.RENDERBUFFER,w),T.depthBuffer&&!T.stencilBuffer){let Z=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(z||K(T)){let I=T.depthTexture;I&&I.isDepthTexture&&(I.type===ei?Z=r.DEPTH_COMPONENT32F:I.type===Qn&&(Z=r.DEPTH_COMPONENT24));let Q=D(T);K(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,Z,T.width,T.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,Z,T.width,T.height)}else r.renderbufferStorage(r.RENDERBUFFER,Z,T.width,T.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,w)}else if(T.depthBuffer&&T.stencilBuffer){let Z=D(T);z&&K(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,r.DEPTH24_STENCIL8,T.width,T.height):K(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Z,r.DEPTH24_STENCIL8,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,w)}else{let Z=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let I=0;I<Z.length;I++){let Q=Z[I],B=s.convert(Q.format,Q.colorSpace),H=s.convert(Q.type),j=v(Q.internalFormat,B,H,Q.colorSpace),re=D(T);z&&K(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,j,T.width,T.height):K(T)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,j,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,j,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function V(w){let T=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(Z,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,Z),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(I.depthTexture).__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),O(I.depthTexture,0);let Q=n.get(I.depthTexture).__webglTexture,B=D(I);if(I.depthTexture.format===Ti)K(I)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else{if(I.depthTexture.format!==ur)throw new Error("Unknown depthTexture format");K(I)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0)}})(T.__webglFramebuffer,w)}else if(z){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]=r.createRenderbuffer(),U(T.__webglDepthbuffer[Z],w,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=r.createRenderbuffer(),U(T.__webglDepthbuffer,w,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function D(w){return Math.min(i.maxSamples,w.samples)}function K(w){let T=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(w,T){let z=w.colorSpace,Z=w.format,I=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Do||z!==Bn&&z!==bn&&(it.getTransfer(z)===st?o===!1?e.has("EXT_sRGB")===!0&&Z===Sn?(w.format=Do,w.minFilter=dn,w.generateMipmaps=!1):T=na.sRGBToLinear(T):Z===Sn&&I===bi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}this.allocateTextureUnit=function(){let w=P;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w},this.resetTextureUnits=function(){P=0},this.setTexture2D=O,this.setTexture2DArray=function(w,T){let z=n.get(w);w.version>0&&z.__version!==w.version?ue(z,w,T):t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+T)},this.setTexture3D=function(w,T){let z=n.get(w);w.version>0&&z.__version!==w.version?ue(z,w,T):t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+T)},this.setTextureCube=function(w,T){let z=n.get(w);w.version>0&&z.__version!==w.version?function(Z,I,Q){if(I.image.length!==6)return;let B=ne(Z,I),H=I.source;t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+Q);let j=n.get(H);if(H.version!==j.__version||B===!0){t.activeTexture(r.TEXTURE0+Q);let re=it.getPrimaries(it.workingColorSpace),ee=I.colorSpace===bn?null:it.getPrimaries(I.colorSpace),S=I.colorSpace===bn||re===ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let se=I.isCompressedTexture||I.image[0].isCompressedTexture,Y=I.image[0]&&I.image[0].isDataTexture,q=[];for(let Te=0;Te<6;Te++)q[Te]=se||Y?Y?I.image[Te].image:I.image[Te]:_(I.image[Te],!1,!0,i.maxCubemapSize),q[Te]=pe(I,q[Te]);let le=q[0],ve=f(le)||o,xe=s.convert(I.format,I.colorSpace),ge=s.convert(I.type),Ce=v(I.internalFormat,xe,ge,I.colorSpace),Se=o&&I.isVideoTexture!==!0,we=j.__version===void 0||B===!0,Ie,ot=b(I,le,ve);if(k(r.TEXTURE_CUBE_MAP,I,ve),se){Se&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Ce,le.width,le.height);for(let Te=0;Te<6;Te++){Ie=q[Te].mipmaps;for(let Oe=0;Oe<Ie.length;Oe++){let Be=Ie[Oe];I.format!==Sn?xe!==null?Se?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,0,0,Be.width,Be.height,xe,Be.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,Ce,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,0,0,Be.width,Be.height,xe,ge,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,Ce,Be.width,Be.height,0,xe,ge,Be.data)}}}else{Ie=I.mipmaps,Se&&we&&(Ie.length>0&&ot++,t.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Ce,q[0].width,q[0].height));for(let Te=0;Te<6;Te++)if(Y){Se?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,q[Te].width,q[Te].height,xe,ge,q[Te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ce,q[Te].width,q[Te].height,0,xe,ge,q[Te].data);for(let Oe=0;Oe<Ie.length;Oe++){let Be=Ie[Oe].image[Te].image;Se?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,0,0,Be.width,Be.height,xe,ge,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,Ce,Be.width,Be.height,0,xe,ge,Be.data)}}else{Se?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,xe,ge,q[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ce,xe,ge,q[Te]);for(let Oe=0;Oe<Ie.length;Oe++){let Be=Ie[Oe];Se?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,0,0,xe,ge,Be.image[Te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,Ce,xe,ge,Be.image[Te])}}}x(I,ve)&&g(r.TEXTURE_CUBE_MAP),j.__version=H.version,I.onUpdate&&I.onUpdate(I)}Z.__version=I.version}(z,w,T):t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+T)},this.rebindTextures=function(w,T,z){let Z=n.get(w);T!==void 0&&G(Z.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&V(w)},this.setupRenderTarget=function(w){let T=w.texture,z=n.get(w),Z=n.get(T);w.addEventListener("dispose",A),w.isWebGLMultipleRenderTargets!==!0&&(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=T.version,a.memory.textures++);let I=w.isWebGLCubeRenderTarget===!0,Q=w.isWebGLMultipleRenderTargets===!0,B=f(w)||o;if(I){z.__webglFramebuffer=[];for(let H=0;H<6;H++)if(o&&T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[H]=[];for(let j=0;j<T.mipmaps.length;j++)z.__webglFramebuffer[H][j]=r.createFramebuffer()}else z.__webglFramebuffer[H]=r.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let H=0;H<T.mipmaps.length;H++)z.__webglFramebuffer[H]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(Q)if(i.drawBuffers){let H=w.texture;for(let j=0,re=H.length;j<re;j++){let ee=n.get(H[j]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&K(w)===!1){let H=Q?T:[T];z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<H.length;j++){let re=H[j];z.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let ee=s.convert(re.format,re.colorSpace),S=s.convert(re.type),se=v(re.internalFormat,ee,S,re.colorSpace,w.isXRRenderTarget===!0),Y=D(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,se,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,z.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),U(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(I){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),k(r.TEXTURE_CUBE_MAP,T,B);for(let H=0;H<6;H++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)G(z.__webglFramebuffer[H][j],w,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+H,j);else G(z.__webglFramebuffer[H],w,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);x(T,B)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let H=w.texture;for(let j=0,re=H.length;j<re;j++){let ee=H[j],S=n.get(ee);t.bindTexture(r.TEXTURE_2D,S.__webglTexture),k(r.TEXTURE_2D,ee,B),G(z.__webglFramebuffer,w,ee,r.COLOR_ATTACHMENT0+j,r.TEXTURE_2D,0),x(ee,B)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let H=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?H=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(H,Z.__webglTexture),k(H,T,B),o&&T.mipmaps&&T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)G(z.__webglFramebuffer[j],w,T,r.COLOR_ATTACHMENT0,H,j);else G(z.__webglFramebuffer,w,T,r.COLOR_ATTACHMENT0,H,0);x(T,B)&&g(H),t.unbindTexture()}w.depthBuffer&&V(w)},this.updateRenderTargetMipmap=function(w){let T=f(w)||o,z=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let Z=0,I=z.length;Z<I;Z++){let Q=z[Z];if(x(Q,T)){let B=w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,H=n.get(Q).__webglTexture;t.bindTexture(B,H),g(B),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(o&&w.samples>0&&K(w)===!1){let T=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],z=w.width,Z=w.height,I=r.COLOR_BUFFER_BIT,Q=[],B=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,H=n.get(w),j=w.isWebGLMultipleRenderTargets===!0;if(j)for(let re=0;re<T.length;re++)t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let re=0;re<T.length;re++){Q.push(r.COLOR_ATTACHMENT0+re),w.depthBuffer&&Q.push(B);let ee=H.__ignoreDepthValues!==void 0&&H.__ignoreDepthValues;if(ee===!1&&(w.depthBuffer&&(I|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&(I|=r.STENCIL_BUFFER_BIT)),j&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,H.__webglColorRenderbuffer[re]),ee===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[B]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[B])),j){let S=n.get(T[re]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,S,0)}r.blitFramebuffer(0,0,z,Z,0,0,z,Z,I,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let re=0;re<T.length;re++){t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,H.__webglColorRenderbuffer[re]);let ee=n.get(T[re]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=G,this.useMultisampledRTT=K}function Up(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=it.getTransfer(s);if(i===bi)return r.UNSIGNED_BYTE;if(i===Dh)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Rl)return r.UNSIGNED_SHORT;if(i===Ih)return r.INT;if(i===Qn)return r.UNSIGNED_INT;if(i===ei)return r.FLOAT;if(i===Wr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===Sn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===Ti)return r.DEPTH_COMPONENT;if(i===ur)return r.DEPTH_STENCIL;if(i===Do)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Nh)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Oh)return r.RG_INTEGER;if(i===Fh)return r.RGBA_INTEGER;if(i===Xa||i===ja||i===Ya||i===qa)if(o===st){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===Xa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===Xa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===ec||i===tc||i===nc||i===ic){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Bh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===rc||i===sc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===rc)return o===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===pc||i===fc||i===mc||i===gc||i===vc||i===_c||i===xc){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===ac)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return o===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Za||i===yc||i===Mc){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===Za)return o===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Ec||i===Sc||i===bc){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===Za)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===wi?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var qo=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qe=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),x=this._getHandJoint(c,_);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zo=class extends wn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,_=t.getContextAttributes(),f=null,x=null,g=[],v=[],b=new oe,R=null,M=new Ot;M.layers.enable(1),M.viewport=new xt;let A=new Ot;A.layers.enable(2),A.viewport=new xt;let F=[M,A],P=new qo;P.layers.enable(1),P.layers.enable(2);let O=null,W=null;function C(D){let K=v.indexOf(D.inputSource);if(K===-1)return;let pe=g[K];pe!==void 0&&(pe.update(D.inputSource,D.frame,c||a),pe.dispatchEvent({type:D.type,data:D.inputSource}))}function X(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",k);for(let D=0;D<g.length;D++){let K=v[D];K!==null&&(v[D]=null,g[D].disconnect(K))}O=null,W=null,e.setRenderTarget(f),p=null,d=null,u=null,i=null,x=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function k(D){for(let K=0;K<D.removed.length;K++){let pe=D.removed[K],w=v.indexOf(pe);w>=0&&(v[w]=null,g[w].disconnect(pe))}for(let K=0;K<D.added.length;K++){let pe=D.added[K],w=v.indexOf(pe);if(w===-1){for(let z=0;z<g.length;z++){if(z>=v.length){v.push(pe),w=z;break}if(v[z]===null){v[z]=pe,w=z;break}}if(w===-1)break}let T=g[w];T&&T.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let K=g[D];return K===void 0&&(K=new zr,g[D]=K),K.getTargetRaySpace()},this.getControllerGrip=function(D){let K=g[D];return K===void 0&&(K=new zr,g[D]=K),K.getGripSpace()},this.getHand=function(D){let K=g[D];return K===void 0&&(K=new zr,g[D]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(D){s=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",X),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:i.renderState.layers!==void 0||_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new zn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,pe=null,w=null;_.depth&&(w=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?ur:Ti,pe=_.stencil?wi:Qn);let T={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(T),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new zn(d.textureWidth,d.textureHeight,{format:Sn,type:bi,depthTexture:new ua(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let ne=new E,ue=new E;function G(D,K){K===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(K.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;P.near=A.near=M.near=D.near,P.far=A.far=M.far=D.far,O===P.near&&W===P.far||(i.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,W=P.far);let K=D.parent,pe=P.cameras;G(P,K);for(let w=0;w<pe.length;w++)G(pe[w],K);pe.length===2?function(w,T,z){ne.setFromMatrixPosition(T.matrixWorld),ue.setFromMatrixPosition(z.matrixWorld);let Z=ne.distanceTo(ue),I=T.projectionMatrix.elements,Q=z.projectionMatrix.elements,B=I[14]/(I[10]-1),H=I[14]/(I[10]+1),j=(I[9]+1)/I[5],re=(I[9]-1)/I[5],ee=(I[8]-1)/I[0],S=(Q[8]+1)/Q[0],se=B*ee,Y=B*S,q=Z/(-ee+S),le=q*-ee;T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(le),w.translateZ(q),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();let ve=B+q,xe=H+q,ge=se-le,Ce=Y+(Z-le),Se=j*H/xe*ve,we=re*H/xe*ve;w.projectionMatrix.makePerspective(ge,Ce,Se,we,ve,xe),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}(P,M,A):P.projectionMatrix.copy(M.projectionMatrix),function(w,T,z){z===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(z.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Xr*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}(D,P,K)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)};let U=null,V=new Vh;V.setAnimationLoop(function(D,K){if(h=K.getViewerPose(c||a),m=K,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let w=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,w=!0);for(let T=0;T<pe.length;T++){let z=pe[T],Z=null;if(p!==null)Z=p.getViewport(z);else{let Q=u.getViewSubImage(d,z);Z=Q.viewport,T===0&&(e.setRenderTargetTextures(x,Q.colorTexture,d.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(x))}let I=F[T];I===void 0&&(I=new Ot,I.layers.enable(T),I.viewport=new xt,F[T]=I),I.matrix.fromArray(z.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(z.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(Z.x,Z.y,Z.width,Z.height),T===0&&(P.matrix.copy(I.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),w===!0&&P.cameras.push(I)}}for(let pe=0;pe<g.length;pe++){let w=v[pe],T=g[pe];w!==null&&T!==void 0&&T.update(w,K,c||a)}U&&U(D,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}),this.setAnimationLoop=function(D){U=D},this.dispose=function(){}}};function Op(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===zt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===zt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Gh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(i,s)):s.isMeshPhongMaterial?(n(i,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(i,s)):s.isMeshStandardMaterial?(n(i,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(i,s),s.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===zt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(i,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(i,s)):s.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s,a,o):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Fp(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,m){let _=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let x=m[f];if(typeof _=="number"||typeof _=="boolean"){if(x!==_)return m[f]=_,!0}else if(x.equals(_)===!1)return x.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&(function(f){let x=f.uniforms,g=0,v=16;for(let R=0,M=x.length;R<M;R++){let A=Array.isArray(x[R])?x[R]:[x[R]];for(let F=0,P=A.length;F<P;F++){let O=A[F],W=Array.isArray(O.value)?O.value:[O.value];for(let C=0,X=W.length;C<X;C++){let k=c(W[C]),ne=g%v;ne!==0&&v-ne<k.boundary&&(g+=v-ne),O.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=g,g+=k.storage}}}let b=g%v;b>0&&(g+=v-b),f.__size=g,f.__cache={}}(u),p=function(f){let x=function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();f.__bindingPointIndex=x;let g=r.createBuffer(),v=f.__size,b=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,v,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,g),g}(u),i[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let _=e.render.frame;s[u.id]!==_&&(function(f){let x=i[f.id],g=f.uniforms,v=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let b=0,R=g.length;b<R;b++){let M=Array.isArray(g[b])?g[b]:[g[b]];for(let A=0,F=M.length;A<F;A++){let P=M[A];if(l(P,b,A,v)===!0){let O=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],C=0;for(let X=0;X<W.length;X++){let k=W[X],ne=c(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,O+C,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,C),C+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var qr=class{constructor(e={}){let{canvas:t=ju(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),_=null,f=null,x=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this._useLegacyLights=!1,this.toneMapping=ti,this.toneMappingExposure=1;let v=this,b=!1,R=0,M=0,A=null,F=-1,P=null,O=new xt,W=new xt,C=null,X=new Fe(0),k=0,ne=t.width,ue=t.height,G=1,U=null,V=null,D=new xt(0,0,ne,ue),K=new xt(0,0,ne,ue),pe=!1,w=new fr,T=!1,z=!1,Z=null,I=new ke,Q=new oe,B=new E,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function j(){return A===null?G:1}let re,ee,S,se,Y,q,le,ve,xe,ge,Ce,Se,we,Ie,ot,Te,Oe,Be,ui,J,fe,ye,Re,We,y=n;function ce(L,$){for(let ie=0;ie<L.length;ie++){let he=L[ie],ae=t.getContext(he,$);if(ae!==null)return ae}return null}try{let L={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ao}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",lt,!1),y===null){let $=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&$.shift(),y=ce($,L),y===null)throw ce($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),y.getShaderPrecisionFormat===void 0&&(y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}function be(){re=new _d(y),ee=new fd(y,re,e),re.init(ee),ye=new Up(y,re,ee),S=new Ip(y,re,ee),se=new Md(y),Y=new Sp,q=new Dp(y,re,S,Y,ee,ye,se),le=new gd(v),ve=new vd(v),xe=new hd(y,ee),Re=new dd(y,re,xe,ee),ge=new xd(y,xe,se,Re),Ce=new wd(y,ge,xe,se),ui=new bd(y,ee,q),Te=new md(Y),Se=new Ep(v,le,ve,re,ee,Re,Te),we=new Op(v,Y),Ie=new wp,ot=new Lp(re,ee),Be=new ud(v,le,ve,S,Ce,d,l),Oe=new Pp(v,Ce,ee),We=new Fp(y,se,ee,S),J=new pd(y,re,se,ee),fe=new yd(y,re,se,ee),se.programs=Se.programs,v.capabilities=ee,v.extensions=re,v.properties=Y,v.renderLists=Ie,v.shadowMap=Oe,v.state=S,v.info=se}be();let Ae=new Zo(v,y);function nt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=se.autoReset,$=Oe.enabled,ie=Oe.autoUpdate,he=Oe.needsUpdate,ae=Oe.type;be(),se.autoReset=L,Oe.enabled=$,Oe.autoUpdate=ie,Oe.needsUpdate=he,Oe.type=ae}function lt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Bi(L){let $=L.target;$.removeEventListener("dispose",Bi),function(ie){(function(he){let ae=Y.get(he).programs;ae!==void 0&&(ae.forEach(function(Ee){Se.releaseProgram(Ee)}),he.isShaderMaterial&&Se.releaseShaderCache(he))})(ie),Y.remove(ie)}($)}function zi(L,$,ie){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=zt,L.needsUpdate=!0,fs(L,$,ie),L.side=ii,L.needsUpdate=!0,fs(L,$,ie),L.side=2):fs(L,$,ie)}this.xr=Ae,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let L=re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(ne,ue,!1))},this.getSize=function(L){return L.set(ne,ue)},this.setSize=function(L,$,ie=!0){Ae.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ne=L,ue=$,t.width=Math.floor(L*G),t.height=Math.floor($*G),ie===!0&&(t.style.width=L+"px",t.style.height=$+"px"),this.setViewport(0,0,L,$))},this.getDrawingBufferSize=function(L){return L.set(ne*G,ue*G).floor()},this.setDrawingBufferSize=function(L,$,ie){ne=L,ue=$,G=ie,t.width=Math.floor(L*ie),t.height=Math.floor($*ie),this.setViewport(0,0,L,$)},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(D)},this.setViewport=function(L,$,ie,he){L.isVector4?D.set(L.x,L.y,L.z,L.w):D.set(L,$,ie,he),S.viewport(O.copy(D).multiplyScalar(G).floor())},this.getScissor=function(L){return L.copy(K)},this.setScissor=function(L,$,ie,he){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,$,ie,he),S.scissor(W.copy(K).multiplyScalar(G).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(L){S.setScissorTest(pe=L)},this.setOpaqueSort=function(L){U=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(L=!0,$=!0,ie=!0){let he=0;if(L){let ae=!1;if(A!==null){let Ee=A.texture.format;ae=Ee===Fh||Ee===Oh||Ee===Nh}if(ae){let Ee=A.texture.type,Pe=Ee===bi||Ee===Qn||Ee===Rl||Ee===wi||Ee===Dh||Ee===Uh,Ue=Be.getClearColor(),Ge=Be.getClearAlpha(),Xe=Ue.r,je=Ue.g,Ye=Ue.b;Pe?(p[0]=Xe,p[1]=je,p[2]=Ye,p[3]=Ge,y.clearBufferuiv(y.COLOR,0,p)):(m[0]=Xe,m[1]=je,m[2]=Ye,m[3]=Ge,y.clearBufferiv(y.COLOR,0,m))}else he|=y.COLOR_BUFFER_BIT}$&&(he|=y.DEPTH_BUFFER_BIT),ie&&(he|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",lt,!1),Ie.dispose(),ot.dispose(),Y.dispose(),le.dispose(),ve.dispose(),Ce.dispose(),Re.dispose(),We.dispose(),Se.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Yt),Ae.removeEventListener("sessionend",qt),Z&&(Z.dispose(),Z=null),sn.stop()},this.renderBufferDirect=function(L,$,ie,he,ae,Ee){$===null&&($=H);let Pe=ae.isMesh&&ae.matrixWorld.determinant()<0,Ue=function(St,Zt,Bt,qe,Ze){Zt.isScene!==!0&&(Zt=H),q.resetTextureUnits();let Rr=Zt.fog,Ha=qe.isMeshStandardMaterial?Zt.environment:null,Cu=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bn,ms=(qe.isMeshStandardMaterial?ve:le).get(qe.envMap||Ha),Lu=qe.vertexColors===!0&&!!Bt.attributes.color&&Bt.attributes.color.itemSize===4,Pu=!!Bt.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),Iu=!!Bt.morphAttributes.position,Du=!!Bt.morphAttributes.normal,Uu=!!Bt.morphAttributes.color,Zl=ti;qe.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(Zl=v.toneMapping));let Jl=Bt.morphAttributes.position||Bt.morphAttributes.normal||Bt.morphAttributes.color,Nu=Jl!==void 0?Jl.length:0,$e=Y.get(qe),Ou=f.state.lights;if(T===!0&&(z===!0||St!==P)){let Jt=St===P&&qe.id===F;Te.setState(qe,St,Jt)}let on=!1;qe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Ou.state.version||$e.outputColorSpace!==Cu||Ze.isBatchedMesh&&$e.batching===!1?on=!0:Ze.isBatchedMesh||$e.batching!==!0?Ze.isInstancedMesh&&$e.instancing===!1?on=!0:Ze.isInstancedMesh||$e.instancing!==!0?Ze.isSkinnedMesh&&$e.skinning===!1?on=!0:Ze.isSkinnedMesh||$e.skinning!==!0?Ze.isInstancedMesh&&$e.instancingColor===!0&&Ze.instanceColor===null||Ze.isInstancedMesh&&$e.instancingColor===!1&&Ze.instanceColor!==null||$e.envMap!==ms||qe.fog===!0&&$e.fog!==Rr?on=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Te.numPlanes&&$e.numIntersection===Te.numIntersection?($e.vertexAlphas!==Lu||$e.vertexTangents!==Pu||$e.morphTargets!==Iu||$e.morphNormals!==Du||$e.morphColors!==Uu||$e.toneMapping!==Zl||ee.isWebGL2===!0&&$e.morphTargetsCount!==Nu)&&(on=!0):on=!0:on=!0:on=!0:on=!0:(on=!0,$e.__version=qe.version);let pi=$e.currentProgram;on===!0&&(pi=fs(qe,Zt,Ze));let Kl=!1,Cr=!1,ka=!1,Ct=pi.getUniforms(),fi=$e.uniforms;if(S.useProgram(pi.program)&&(Kl=!0,Cr=!0,ka=!0),qe.id!==F&&(F=qe.id,Cr=!0),Kl||P!==St){Ct.setValue(y,"projectionMatrix",St.projectionMatrix),Ct.setValue(y,"viewMatrix",St.matrixWorldInverse);let Jt=Ct.map.cameraPosition;Jt!==void 0&&Jt.setValue(y,B.setFromMatrixPosition(St.matrixWorld)),ee.logarithmicDepthBuffer&&Ct.setValue(y,"logDepthBufFC",2/(Math.log(St.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Ct.setValue(y,"isOrthographic",St.isOrthographicCamera===!0),P!==St&&(P=St,Cr=!0,ka=!0)}if(Ze.isSkinnedMesh){Ct.setOptional(y,Ze,"bindMatrix"),Ct.setOptional(y,Ze,"bindMatrixInverse");let Jt=Ze.skeleton;Jt&&(ee.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),Ct.setValue(y,"boneTexture",Jt.boneTexture,q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ze.isBatchedMesh&&(Ct.setOptional(y,Ze,"batchingTexture"),Ct.setValue(y,"batchingTexture",Ze._matricesTexture,q));let Ga=Bt.morphAttributes;(Ga.position!==void 0||Ga.normal!==void 0||Ga.color!==void 0&&ee.isWebGL2===!0)&&ui.update(Ze,Bt,pi),(Cr||$e.receiveShadow!==Ze.receiveShadow)&&($e.receiveShadow=Ze.receiveShadow,Ct.setValue(y,"receiveShadow",Ze.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(fi.envMap.value=ms,fi.flipEnvMap.value=ms.isCubeTexture&&ms.isRenderTargetTexture===!1?-1:1),Cr&&(Ct.setValue(y,"toneMappingExposure",v.toneMappingExposure),$e.needsLights&&(ln=ka,(Mn=fi).ambientLightColor.needsUpdate=ln,Mn.lightProbe.needsUpdate=ln,Mn.directionalLights.needsUpdate=ln,Mn.directionalLightShadows.needsUpdate=ln,Mn.pointLights.needsUpdate=ln,Mn.pointLightShadows.needsUpdate=ln,Mn.spotLights.needsUpdate=ln,Mn.spotLightShadows.needsUpdate=ln,Mn.rectAreaLights.needsUpdate=ln,Mn.hemisphereLights.needsUpdate=ln),Rr&&qe.fog===!0&&we.refreshFogUniforms(fi,Rr),we.refreshMaterialUniforms(fi,qe,G,ue,Z),lr.upload(y,Yl($e),fi,q));var Mn,ln;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(lr.upload(y,Yl($e),fi,q),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Ct.setValue(y,"center",Ze.center),Ct.setValue(y,"modelViewMatrix",Ze.modelViewMatrix),Ct.setValue(y,"normalMatrix",Ze.normalMatrix),Ct.setValue(y,"modelMatrix",Ze.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let Jt=qe.uniformsGroups;for(let Va=0,Fu=Jt.length;Va<Fu;Va++)if(ee.isWebGL2){let $l=Jt[Va];We.update($l,pi),We.bind($l,pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pi}(L,$,ie,he,ae);S.setMaterial(he,Pe);let Ge=ie.index,Xe=1;if(he.wireframe===!0){if(Ge=ge.getWireframeAttribute(ie),Ge===void 0)return;Xe=2}let je=ie.drawRange,Ye=ie.attributes.position,ut=je.start*Xe,an=(je.start+je.count)*Xe;Ee!==null&&(ut=Math.max(ut,Ee.start*Xe),an=Math.min(an,(Ee.start+Ee.count)*Xe)),Ge!==null?(ut=Math.max(ut,0),an=Math.min(an,Ge.count)):Ye!=null&&(ut=Math.max(ut,0),an=Math.min(an,Ye.count));let Ln=an-ut;if(Ln<0||Ln===1/0)return;let di;Re.setup(ae,he,Ue,ie,Ge);let dt=J;if(Ge!==null&&(di=xe.get(Ge),dt=fe,dt.setIndex(di)),ae.isMesh)he.wireframe===!0?(S.setLineWidth(he.wireframeLinewidth*j()),dt.setMode(y.LINES)):dt.setMode(y.TRIANGLES);else if(ae.isLine){let St=he.linewidth;St===void 0&&(St=1),S.setLineWidth(St*j()),ae.isLineSegments?dt.setMode(y.LINES):ae.isLineLoop?dt.setMode(y.LINE_LOOP):dt.setMode(y.LINE_STRIP)}else ae.isPoints?dt.setMode(y.POINTS):ae.isSprite&&dt.setMode(y.TRIANGLES);if(ae.isBatchedMesh)dt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)dt.renderInstances(ut,Ln,ae.count);else if(ie.isInstancedBufferGeometry){let St=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Zt=Math.min(ie.instanceCount,St);dt.renderInstances(ut,Ln,Zt)}else dt.render(ut,Ln)},this.compile=function(L,$,ie=null){ie===null&&(ie=L),f=ot.get(ie),f.init(),g.push(f),ie.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),L!==ie&&L.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),f.setupLights(v._useLegacyLights);let he=new Set;return L.traverse(function(ae){let Ee=ae.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){let Ue=Ee[Pe];zi(Ue,ie,ae),he.add(Ue)}else zi(Ee,ie,ae),he.add(Ee)}),g.pop(),f=null,he},this.compileAsync=function(L,$,ie=null){let he=this.compile(L,$,ie);return new Promise(ae=>{function Ee(){he.forEach(function(Pe){Y.get(Pe).currentProgram.isReady()&&he.delete(Pe)}),he.size!==0?setTimeout(Ee,10):ae(L)}re.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Hi=null;function Yt(){sn.stop()}function qt(){sn.start()}let sn=new Vh;function jn(L,$,ie,he){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)ie=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||w.intersectsSprite(L)){he&&B.setFromMatrixPosition(L.matrixWorld).applyMatrix4(I);let Ee=Ce.update(L),Pe=L.material;Pe.visible&&_.push(L,Ee,Pe,ie,B.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||w.intersectsObject(L))){let Ee=Ce.update(L),Pe=L.material;if(he&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),B.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),B.copy(Ee.boundingSphere.center)),B.applyMatrix4(L.matrixWorld).applyMatrix4(I)),Array.isArray(Pe)){let Ue=Ee.groups;for(let Ge=0,Xe=Ue.length;Ge<Xe;Ge++){let je=Ue[Ge],Ye=Pe[je.materialIndex];Ye&&Ye.visible&&_.push(L,Ee,Ye,ie,B.z,je)}}else Pe.visible&&_.push(L,Ee,Pe,ie,B.z,null)}}let ae=L.children;for(let Ee=0,Pe=ae.length;Ee<Pe;Ee++)jn(ae[Ee],$,ie,he)}function Yn(L,$,ie,he){let ae=L.opaque,Ee=L.transmissive,Pe=L.transparent;f.setupLightsView(ie),T===!0&&Te.setGlobalState(v.clippingPlanes,ie),Ee.length>0&&function(Ue,Ge,Xe,je){if((Xe.isScene===!0?Xe.overrideMaterial:null)!==null)return;let ut=ee.isWebGL2;Z===null&&(Z=new zn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?Wr:bi,minFilter:Ys,samples:ut?4:0})),v.getDrawingBufferSize(Q),ut?Z.setSize(Q.x,Q.y):Z.setSize(ea(Q.x),ea(Q.y));let an=v.getRenderTarget();v.setRenderTarget(Z),v.getClearColor(X),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear();let Ln=v.toneMapping;v.toneMapping=ti,Cn(Ue,Xe,je),q.updateMultisampleRenderTarget(Z),q.updateRenderTargetMipmap(Z);let di=!1;for(let dt=0,St=Ge.length;dt<St;dt++){let Zt=Ge[dt],Bt=Zt.object,qe=Zt.geometry,Ze=Zt.material,Rr=Zt.group;if(Ze.side===2&&Bt.layers.test(je.layers)){let Ha=Ze.side;Ze.side=zt,Ze.needsUpdate=!0,jl(Bt,Xe,je,qe,Ze,Rr),Ze.side=Ha,Ze.needsUpdate=!0,di=!0}}di===!0&&(q.updateMultisampleRenderTarget(Z),q.updateRenderTargetMipmap(Z)),v.setRenderTarget(an),v.setClearColor(X,k),v.toneMapping=Ln}(ae,Ee,$,ie),he&&S.viewport(O.copy(he)),ae.length>0&&Cn(ae,$,ie),Ee.length>0&&Cn(Ee,$,ie),Pe.length>0&&Cn(Pe,$,ie),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Cn(L,$,ie){let he=$.isScene===!0?$.overrideMaterial:null;for(let ae=0,Ee=L.length;ae<Ee;ae++){let Pe=L[ae],Ue=Pe.object,Ge=Pe.geometry,Xe=he===null?Pe.material:he,je=Pe.group;Ue.layers.test(ie.layers)&&jl(Ue,$,ie,Ge,Xe,je)}}function jl(L,$,ie,he,ae,Ee){L.onBeforeRender(v,$,ie,he,ae,Ee),L.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ae.onBeforeRender(v,$,ie,he,L,Ee),ae.transparent===!0&&ae.side===2&&ae.forceSinglePass===!1?(ae.side=zt,ae.needsUpdate=!0,v.renderBufferDirect(ie,$,he,ae,L,Ee),ae.side=ii,ae.needsUpdate=!0,v.renderBufferDirect(ie,$,he,ae,L,Ee),ae.side=2):v.renderBufferDirect(ie,$,he,ae,L,Ee),L.onAfterRender(v,$,ie,he,ae,Ee)}function fs(L,$,ie){$.isScene!==!0&&($=H);let he=Y.get(L),ae=f.state.lights,Ee=f.state.shadowsArray,Pe=ae.state.version,Ue=Se.getParameters(L,ae.state,Ee,$,ie),Ge=Se.getProgramCacheKey(Ue),Xe=he.programs;he.environment=L.isMeshStandardMaterial?$.environment:null,he.fog=$.fog,he.envMap=(L.isMeshStandardMaterial?ve:le).get(L.envMap||he.environment),Xe===void 0&&(L.addEventListener("dispose",Bi),Xe=new Map,he.programs=Xe);let je=Xe.get(Ge);if(je!==void 0){if(he.currentProgram===je&&he.lightsStateVersion===Pe)return ql(L,Ue),je}else Ue.uniforms=Se.getUniforms(L),L.onBuild(ie,Ue,v),L.onBeforeCompile(Ue,v),je=Se.acquireProgram(Ue,Ge),Xe.set(Ge,je),he.uniforms=Ue.uniforms;let Ye=he.uniforms;return(L.isShaderMaterial||L.isRawShaderMaterial)&&L.clipping!==!0||(Ye.clippingPlanes=Te.uniform),ql(L,Ue),he.needsLights=function(ut){return ut.isMeshLambertMaterial||ut.isMeshToonMaterial||ut.isMeshPhongMaterial||ut.isMeshStandardMaterial||ut.isShadowMaterial||ut.isShaderMaterial&&ut.lights===!0}(L),he.lightsStateVersion=Pe,he.needsLights&&(Ye.ambientLightColor.value=ae.state.ambient,Ye.lightProbe.value=ae.state.probe,Ye.directionalLights.value=ae.state.directional,Ye.directionalLightShadows.value=ae.state.directionalShadow,Ye.spotLights.value=ae.state.spot,Ye.spotLightShadows.value=ae.state.spotShadow,Ye.rectAreaLights.value=ae.state.rectArea,Ye.ltc_1.value=ae.state.rectAreaLTC1,Ye.ltc_2.value=ae.state.rectAreaLTC2,Ye.pointLights.value=ae.state.point,Ye.pointLightShadows.value=ae.state.pointShadow,Ye.hemisphereLights.value=ae.state.hemi,Ye.directionalShadowMap.value=ae.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ye.spotShadowMap.value=ae.state.spotShadowMap,Ye.spotLightMatrix.value=ae.state.spotLightMatrix,Ye.spotLightMap.value=ae.state.spotLightMap,Ye.pointShadowMap.value=ae.state.pointShadowMap,Ye.pointShadowMatrix.value=ae.state.pointShadowMatrix),he.currentProgram=je,he.uniformsList=null,je}function Yl(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=lr.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function ql(L,$){let ie=Y.get(L);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}sn.setAnimationLoop(function(L){Hi&&Hi(L)}),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(L){Hi=L,Ae.setAnimationLoop(L),L===null?sn.stop():sn.start()},Ae.addEventListener("sessionstart",Yt),Ae.addEventListener("sessionend",qt),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera($),$=Ae.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,$,A),f=ot.get(L,g.length),f.init(),g.push(f),I.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),w.setFromProjectionMatrix(I),z=this.localClippingEnabled,T=Te.init(this.clippingPlanes,z),_=Ie.get(L,x.length),_.init(),x.push(_),jn(L,$,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(U,V),this.info.render.frame++,T===!0&&Te.beginShadows();let ie=f.state.shadowsArray;if(Oe.render(ie,L,$),T===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),Be.render(_,L),f.setupLights(v._useLegacyLights),$.isArrayCamera){let he=$.cameras;for(let ae=0,Ee=he.length;ae<Ee;ae++){let Pe=he[ae];Yn(_,L,Pe,Pe.viewport)}}else Yn(_,L,$);A!==null&&(q.updateMultisampleRenderTarget(A),q.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(v,L,$),Re.resetDefaultState(),F=-1,P=null,g.pop(),f=g.length>0?g[g.length-1]:null,x.pop(),_=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,$,ie){Y.get(L.texture).__webglTexture=$,Y.get(L.depthTexture).__webglTexture=ie;let he=Y.get(L);he.__hasExternalTextures=!0,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=ie===void 0,he.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,$){let ie=Y.get(L);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,ie=0){A=L,R=$,M=ie;let he=!0,ae=null,Ee=!1,Pe=!1;if(L){let Ue=Y.get(L);Ue.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(y.FRAMEBUFFER,null),he=!1):Ue.__webglFramebuffer===void 0?q.setupRenderTarget(L):Ue.__hasExternalTextures&&q.rebindTextures(L,Y.get(L.texture).__webglTexture,Y.get(L.depthTexture).__webglTexture);let Ge=L.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Pe=!0);let Xe=Y.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(ae=Array.isArray(Xe[$])?Xe[$][ie]:Xe[$],Ee=!0):ae=ee.isWebGL2&&L.samples>0&&q.useMultisampledRTT(L)===!1?Y.get(L).__webglMultisampledFramebuffer:Array.isArray(Xe)?Xe[ie]:Xe,O.copy(L.viewport),W.copy(L.scissor),C=L.scissorTest}else O.copy(D).multiplyScalar(G).floor(),W.copy(K).multiplyScalar(G).floor(),C=pe;if(S.bindFramebuffer(y.FRAMEBUFFER,ae)&&ee.drawBuffers&&he&&S.drawBuffers(L,ae),S.viewport(O),S.scissor(W),S.setScissorTest(C),Ee){let Ue=Y.get(L.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ue.__webglTexture,ie)}else if(Pe){let Ue=Y.get(L.texture),Ge=$||0;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,Ue.__webglTexture,ie||0,Ge)}F=-1},this.readRenderTargetPixels=function(L,$,ie,he,ae,Ee,Pe){if(!L||!L.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Y.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){S.bindFramebuffer(y.FRAMEBUFFER,Ue);try{let Ge=L.texture,Xe=Ge.format,je=Ge.type;if(Xe!==Sn&&ye.convert(Xe)!==y.getParameter(y.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ye=je===Wr&&(re.has("EXT_color_buffer_half_float")||ee.isWebGL2&&re.has("EXT_color_buffer_float"));if(!(je===bi||ye.convert(je)===y.getParameter(y.IMPLEMENTATION_COLOR_READ_TYPE)||je===ei&&(ee.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float"))||Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=L.width-he&&ie>=0&&ie<=L.height-ae&&y.readPixels($,ie,he,ae,ye.convert(Xe),ye.convert(je),Ee)}finally{let Ge=A!==null?Y.get(A).__webglFramebuffer:null;S.bindFramebuffer(y.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(L,$,ie=0){let he=Math.pow(2,-ie),ae=Math.floor($.image.width*he),Ee=Math.floor($.image.height*he);q.setTexture2D($,0),y.copyTexSubImage2D(y.TEXTURE_2D,ie,0,0,L.x,L.y,ae,Ee),S.unbindTexture()},this.copyTextureToTexture=function(L,$,ie,he=0){let ae=$.image.width,Ee=$.image.height,Pe=ye.convert(ie.format),Ue=ye.convert(ie.type);q.setTexture2D(ie,0),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,ie.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,ie.unpackAlignment),$.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,he,L.x,L.y,ae,Ee,Pe,Ue,$.image.data):$.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,he,L.x,L.y,$.mipmaps[0].width,$.mipmaps[0].height,Pe,$.mipmaps[0].data):y.texSubImage2D(y.TEXTURE_2D,he,L.x,L.y,Pe,Ue,$.image),he===0&&ie.generateMipmaps&&y.generateMipmap(y.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(L,$,ie,he,ae=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ee=L.max.x-L.min.x+1,Pe=L.max.y-L.min.y+1,Ue=L.max.z-L.min.z+1,Ge=ye.convert(he.format),Xe=ye.convert(he.type),je;if(he.isData3DTexture)q.setTexture3D(he,0),je=y.TEXTURE_3D;else{if(!he.isDataArrayTexture&&!he.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");q.setTexture2DArray(he,0),je=y.TEXTURE_2D_ARRAY}y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,he.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,he.unpackAlignment);let Ye=y.getParameter(y.UNPACK_ROW_LENGTH),ut=y.getParameter(y.UNPACK_IMAGE_HEIGHT),an=y.getParameter(y.UNPACK_SKIP_PIXELS),Ln=y.getParameter(y.UNPACK_SKIP_ROWS),di=y.getParameter(y.UNPACK_SKIP_IMAGES),dt=ie.isCompressedTexture?ie.mipmaps[ae]:ie.image;y.pixelStorei(y.UNPACK_ROW_LENGTH,dt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,dt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,L.min.x),y.pixelStorei(y.UNPACK_SKIP_ROWS,L.min.y),y.pixelStorei(y.UNPACK_SKIP_IMAGES,L.min.z),ie.isDataTexture||ie.isData3DTexture?y.texSubImage3D(je,ae,$.x,$.y,$.z,Ee,Pe,Ue,Ge,Xe,dt.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),y.compressedTexSubImage3D(je,ae,$.x,$.y,$.z,Ee,Pe,Ue,Ge,dt.data)):y.texSubImage3D(je,ae,$.x,$.y,$.z,Ee,Pe,Ue,Ge,Xe,dt),y.pixelStorei(y.UNPACK_ROW_LENGTH,Ye),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ut),y.pixelStorei(y.UNPACK_SKIP_PIXELS,an),y.pixelStorei(y.UNPACK_SKIP_ROWS,Ln),y.pixelStorei(y.UNPACK_SKIP_IMAGES,di),ae===0&&he.generateMipmaps&&y.generateMipmap(je),S.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?q.setTextureCube(L,0):L.isData3DTexture?q.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?q.setTexture2DArray(L,0):q.setTexture2D(L,0),S.unbindTexture()},this.resetState=function(){R=0,M=0,A=null,S.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Cl?"display-p3":"srgb",t.unpackColorSpace=it.workingColorSpace===Aa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mt?Ai:zh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ai?mt:Bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Jo=class extends qr{};Jo.prototype.isWebGL1Renderer=!0;var da=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pa=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Qf=new E;var em=new E,tm=new E,nm=new E,im=new oe,rm=new oe,sm=new ke,am=new E,om=new E,lm=new E,cm=new oe,hm=new oe,um=new oe;var dm=new E,pm=new E;var fm=new E,mm=new xt,gm=new xt,vm=new E,_m=new ke,xm=new E,ym=new gn,Mm=new ke,Em=new Hn;var Sm=new ke,bm=new ke;var fa=class extends Gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new ke,fh=new ke,Bs=[],mh=new mn,Bp=new ke,Nr=new de,Or=new gn,mr=class extends de{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),mh.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Or.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ir),fh.multiplyMatrices(n,ir),Nr.matrixWorld=fh,Nr.raycast(e,Bs);for(let a=0,o=Bs.length;a<o;a++){let l=Bs[a];l.instanceId=s,l.object=this,t.push(l)}Bs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ko=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var wm=new ke,Tm=new ke,Am=new ke,Rm=new ke,Cm=new fr,Lm=new mn,Pm=new gn,Im=new E,Dm=new Ko,Um=new de;var Qt=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gh=new E,vh=new E,_h=new ke,yo=new Hn,zs=new gn,$o=class extends bt{constructor(e=new et,t=new Qt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)gh.fromBufferAttribute(t,i-1),vh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gh.distanceTo(vh);e.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(i),zs.radius+=s,e.ray.intersectsSphere(zs)===!1)return;_h.copy(i).invert(),yo.copy(e.ray).applyMatrix4(_h);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new E,h=new E,u=new E,d=new E,p=this.isLineSegments?2:1,m=n.index,_=n.attributes.position;if(m!==null)for(let f=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count)-1;f<x;f+=p){let g=m.getX(f),v=m.getX(f+1);if(c.fromBufferAttribute(_,g),h.fromBufferAttribute(_,v),yo.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let b=e.ray.origin.distanceTo(d);b<e.near||b>e.far||t.push({distance:b,point:u.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,a.start),x=Math.min(_.count,a.start+a.count)-1;f<x;f+=p){if(c.fromBufferAttribute(_,f),h.fromBufferAttribute(_,f+1),yo.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(d);g<e.near||g>e.far||t.push({distance:g,point:u.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}},Nm=new E,Om=new E;var Wt=class extends $o{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Fm=new ke,Bm=new Hn,zm=new gn,Hm=new E;var ma=class extends $t{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new oe:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new E,i=[],s=[],a=[],o=new E,l=new ke;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new E)}s[0]=new E,a[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_t(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(_t(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends en{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new oe,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends Zr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pl(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Hs=new E,Mo=new Pl,Eo=new Pl,So=new Pl,el=class extends en{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Hs.subVectors(i[0],i[1]).add(i[0]),o=Hs);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Hs.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Hs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),Mo.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,_,f),Eo.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,_,f),So.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,_,f)}else this.curveType==="catmullrom"&&(Mo.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Eo.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),So.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Mo.calc(h),Eo.calc(h),So.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xh(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Hr(r,e,t,n){return function(i,s){let a=1-i;return a*a*s}(r,e)+function(i,s){return 2*(1-i)*i*s}(r,t)+function(i,s){return i*i*s}(r,n)}function kr(r,e,t,n,i){return function(s,a){let o=1-s;return o*o*o*a}(r,e)+function(s,a){let o=1-s;return 3*o*o*s*a}(r,t)+function(s,a){return 3*(1-s)*s*s*a}(r,n)+function(s,a){return s*s*s*a}(r,i)}var ga=class extends en{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,i.x,s.x,a.x,o.x),kr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends en{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,i.x,s.x,a.x,o.x),kr(e,i.y,s.y,a.y,o.y),kr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends en{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends en{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends en{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Hr(e,i.x,s.x,a.x),Hr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends en{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Hr(e,i.x,s.x,a.x),Hr(e,i.y,s.y,a.y),Hr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(xh(o,l.x,c.x,h.x,u.x),xh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:el,CubicBezierCurve:ga,CubicBezierCurve3:tl,EllipseCurve:Zr,LineCurve:va,LineCurve3:nl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:xa,SplineCurve:ya}),il=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ma[i.type]().fromJSON(i))}return this}},Ri=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new _a(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new ga(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Zr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ea=class r extends et{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=_t(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new E,d=new oe,p=new E,m=new E,_=new E,f=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let g=0;g<=t;g++){let v=n+g*h*i,b=Math.sin(v),R=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*b,u.y=e[M].y,u.z=e[M].x*R,a.push(u.x,u.y,u.z),d.x=g/t,d.y=M/(e.length-1),o.push(d.x,d.y);let A=l[3*M+0]*b,F=l[3*M+1],P=l[3*M+0]*R;c.push(A,F,P)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let b=v+g*e.length,R=b,M=b+e.length,A=b+e.length+1,F=b+1;s.push(R,M,F),s.push(A,F,M)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Jr=class r extends Ea{constructor(e=1,t=1,n=4,i=8){let s=new Ri;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Gn=class r extends et{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new E,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},at=class r extends et{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,_=[],f=n/2,x=0;function g(v){let b=m,R=new oe,M=new E,A=0,F=v===!0?e:t,P=v===!0?1:-1;for(let W=1;W<=i;W++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),m++;let O=m;for(let W=0;W<=i;W++){let C=W/i*l+o,X=Math.cos(C),k=Math.sin(C);M.x=F*k,M.y=f*P,M.z=F*X,u.push(M.x,M.y,M.z),d.push(0,P,0),R.x=.5*X+.5,R.y=.5*k*P+.5,p.push(R.x,R.y),m++}for(let W=0;W<i;W++){let C=b+W,X=O+W;v===!0?h.push(X,X+1,C):h.push(X+1,X,C),A+=3}c.addGroup(x,A,v===!0?1:2),x+=A}(function(){let v=new E,b=new E,R=0,M=(t-e)/n;for(let A=0;A<=s;A++){let F=[],P=A/s,O=P*(t-e)+e;for(let W=0;W<=i;W++){let C=W/i,X=C*l+o,k=Math.sin(X),ne=Math.cos(X);b.x=O*k,b.y=-P*n+f,b.z=O*ne,u.push(b.x,b.y,b.z),v.set(k,M,ne).normalize(),d.push(v.x,v.y,v.z),p.push(C,1-P),F.push(m++)}_.push(F)}for(let A=0;A<i;A++)for(let F=0;F<s;F++){let P=_[F][A],O=_[F+1][A],W=_[F+1][A+1],C=_[F][A+1];h.push(P,O,C),h.push(O,W,C),R+=6}c.addGroup(x,R,0),x+=R})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class r extends at{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ci=class r extends et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,p,m,_){let f=_+1,x=[];for(let g=0;g<=f;g++){x[g]=[];let v=d.clone().lerp(m,g/f),b=p.clone().lerp(m,g/f),R=f-g;for(let M=0;M<=R;M++)x[g][M]=M===0&&g===f?v:v.clone().lerp(b,M/R)}for(let g=0;g<f;g++)for(let v=0;v<2*(f-g)-1;v++){let b=Math.floor(v/2);v%2==0?(l(x[g][b+1]),l(x[g+1][b]),l(x[g][b])):(l(x[g][b+1]),l(x[g+1][b+1]),l(x[g+1][b]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,_){_<0&&d.x===1&&(a[p]=d.x-1),m.x===0&&m.z===0&&(a[p]=_/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new E,m=new E,_=new E;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],_),o(p,m,_,d)})(i),function(d){let p=new E;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(d),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z}(n),function(){let d=new E;for(let m=0;m<s.length;m+=3){d.x=s[m+0],d.y=s[m+1],d.z=s[m+2];let _=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(_,1-f)}var p;(function(){let m=new E,_=new E,f=new E,x=new E,g=new oe,v=new oe,b=new oe;for(let R=0,M=0;R<s.length;R+=9,M+=6){m.set(s[R+0],s[R+1],s[R+2]),_.set(s[R+3],s[R+4],s[R+5]),f.set(s[R+6],s[R+7],s[R+8]),g.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),b.set(a[M+4],a[M+5]),x.copy(m).add(_).add(f).divideScalar(3);let A=u(x);h(g,M+0,m,A),h(v,M+2,_,A),h(b,M+4,f,A)}})(),function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],x=a[m+4],g=Math.max(_,f,x),v=Math.min(_,f,x);g>.9&&v<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),x<.2&&(a[m+4]+=1))}}()}(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},gr=class r extends Ci{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ks=new E,Gs=new E,bo=new E,Vs=new Si,sl=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ar*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:f,c:x}=Vs;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),Vs.getNormal(bo),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let v=(g+1)%3,b=u[g],R=u[v],M=Vs[h[g]],A=Vs[h[v]],F=`${b}_${R}`,P=`${R}_${b}`;P in d&&d[P]?(bo.dot(d[P].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(A.x,A.y,A.z)),d[P]=null):F in d||(d[F]={index0:c[g],index1:c[v],normal:bo.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:f}=d[m];ks.fromBufferAttribute(o,_),Gs.fromBufferAttribute(o,f),p.push(ks.x,ks.y,ks.z),p.push(Gs.x,Gs.y,Gs.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},si=class extends Ri{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ri().fromJSON(i))}return this}},zp=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=yh(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=function(m,_,f,x){let g=[],v,b,R,M,A;for(v=0,b=_.length;v<b;v++)R=_[v]*x,M=v<b-1?_[v+1]*x:m.length,A=yh(m,R,M,x,!1),A===A.next&&(A.steiner=!0),g.push(Yp(A));for(g.sort(Wp),v=0;v<g.length;v++)f=Xp(g[v],f);return f}(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<i;m+=t)u=r[m],d=r[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Kr(s,a,t,o,l,p,0),a};function yh(r,e,t,n,i){let s,a;if(i===function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u}(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Mh(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Mh(s,r[s],r[s+1],a);return a&&Ca(a,a.next)&&(Qr(a),a=a.next),a}function Li(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Ca(n,n.next)&&pt(n.prev,n,n.next)!==0)n=n.next;else{if(Qr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Kr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&function(h,u,d,p){let m=h;do m.z===0&&(m.z=al(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,function(_){let f,x,g,v,b,R,M,A,F=1;do{for(x=_,_=null,b=null,R=0;x;){for(R++,g=x,M=0,f=0;f<F&&(M++,g=g.nextZ,g);f++);for(A=F;M>0||A>0&&g;)M!==0&&(A===0||!g||x.z<=g.z)?(v=x,x=x.nextZ,M--):(v=g,g=g.nextZ,A--),b?b.nextZ=v:_=v,v.prevZ=b,b=v;x=g}b.nextZ=null,F*=2}while(R>1)}(m)}(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?kp(r,n,i,s):Hp(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Qr(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Kr(r=Gp(Li(r),e,t),e,t,n,i,s,2):a===2&&Vp(r,e,t,n,i,s):Kr(Li(r),e,t,n,i,s,1);break}}function Hp(r){let e=r.prev,t=r,n=r.next;if(pt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&sr(i,o,s,l,a,c,m.x,m.y)&&pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kp(r,e,t,n){let i=r.prev,s=r,a=r.next;if(pt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,x=al(p,m,e,t,n),g=al(_,f,e,t,n),v=r.prevZ,b=r.nextZ;for(;v&&v.z>=x&&b&&b.z<=g;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&sr(o,h,l,u,c,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=_&&b.y>=m&&b.y<=f&&b!==i&&b!==a&&sr(o,h,l,u,c,d,b.x,b.y)&&pt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=x;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&sr(o,h,l,u,c,d,v.x,v.y)&&pt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=g;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=f&&b!==i&&b!==a&&sr(o,h,l,u,c,d,b.x,b.y)&&pt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gp(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Ca(i,s)&&Zh(i,n,n.next,s)&&$r(i,s)&&$r(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Qr(n),Qr(n.next),n=r=s),n=n.next}while(n!==r);return Li(n)}function Vp(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qp(a,o)){let l=Jh(a,o);return a=Li(a,a.next),l=Li(l,l.next),Kr(a,e,t,n,i,s,0),void Kr(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Wp(r,e){return r.x-e.x}function Xp(r,e){let t=function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,m,_=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&sr(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),$r(o,i)&&(m<_||m===_&&(o.x>a.x||o.x===a.x&&jp(a,o)))&&(a=o,_=m)),o=o.next;while(o!==u);return a}(r,e);if(!t)return e;let n=Jh(t,r);return Li(n,n.next),Li(t,t.next)}function jp(r,e){return pt(r.prev,r,e.prev)<0&&pt(e.next,r,r.next)<0}function al(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Yp(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function sr(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function qp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Zh(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(r,e)&&($r(r,e)&&$r(e,r)&&function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s}(r,e)&&(pt(r.prev,r,e.prev)||pt(r,e.prev,e))||Ca(r,e)&&pt(r.prev,r,r.next)>0&&pt(e.prev,e,e.next)>0)}function pt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ca(r,e){return r.x===e.x&&r.y===e.y}function Zh(r,e,t,n){let i=Xs(pt(r,e,t)),s=Xs(pt(r,e,n)),a=Xs(pt(t,n,r)),o=Xs(pt(t,n,e));return i!==s&&a!==o||!(i!==0||!Ws(r,t,e))||!(s!==0||!Ws(r,n,e))||!(a!==0||!Ws(t,r,n))||!(o!==0||!Ws(t,e,n))}function Ws(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Xs(r){return r>0?1:r<0?-1:0}function $r(r,e){return pt(r.prev,r,r.next)<0?pt(r,e,r.next)>=0&&pt(r,r.prev,e)>=0:pt(r,e,r.prev)<0||pt(r,r.next,e)<0}function Jh(r,e){let t=new ol(r.i,r.x,r.y),n=new ol(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Mh(r,e,t,n){let i=new ol(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ol(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ni=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Eh(e),Sh(n,e);let a=e.length;t.forEach(Eh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Sh(n,t[l]);let o=zp(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Eh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Sh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var vn=class r extends et{constructor(e=new si([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Zp,v,b,R,M,A,F=!1;x&&(v=x.getSpacedPoints(h),F=!0,d=!1,b=x.computeFrenetFrames(h,!1),R=new E,M=new E,A=new E),d||(f=0,p=0,m=0,_=0);let P=o.extractPoints(c),O=P.shape,W=P.holes;if(!ni.isClockWise(O)){O=O.reverse();for(let B=0,H=W.length;B<H;B++){let j=W[B];ni.isClockWise(j)&&(W[B]=j.reverse())}}let C=ni.triangulateShape(O,W),X=O;for(let B=0,H=W.length;B<H;B++){let j=W[B];O=O.concat(j)}function k(B,H,j){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(H,j)}let ne=O.length,ue=C.length;function G(B,H,j){let re,ee,S,se=B.x-H.x,Y=B.y-H.y,q=j.x-B.x,le=j.y-B.y,ve=se*se+Y*Y,xe=se*le-Y*q;if(Math.abs(xe)>Number.EPSILON){let ge=Math.sqrt(ve),Ce=Math.sqrt(q*q+le*le),Se=H.x-Y/ge,we=H.y+se/ge,Ie=((j.x-le/Ce-Se)*le-(j.y+q/Ce-we)*q)/(se*le-Y*q);re=Se+se*Ie-B.x,ee=we+Y*Ie-B.y;let ot=re*re+ee*ee;if(ot<=2)return new oe(re,ee);S=Math.sqrt(ot/2)}else{let ge=!1;se>Number.EPSILON?q>Number.EPSILON&&(ge=!0):se<-Number.EPSILON?q<-Number.EPSILON&&(ge=!0):Math.sign(Y)===Math.sign(le)&&(ge=!0),ge?(re=-Y,ee=se,S=Math.sqrt(ve)):(re=se,ee=Y,S=Math.sqrt(ve/2))}return new oe(re/S,ee/S)}let U=[];for(let B=0,H=X.length,j=H-1,re=B+1;B<H;B++,j++,re++)j===H&&(j=0),re===H&&(re=0),U[B]=G(X[B],X[j],X[re]);let V=[],D,K=U.concat();for(let B=0,H=W.length;B<H;B++){let j=W[B];D=[];for(let re=0,ee=j.length,S=ee-1,se=re+1;re<ee;re++,S++,se++)S===ee&&(S=0),se===ee&&(se=0),D[re]=G(j[re],j[S],j[se]);V.push(D),K=K.concat(D)}for(let B=0;B<f;B++){let H=B/f,j=p*Math.cos(H*Math.PI/2),re=m*Math.sin(H*Math.PI/2)+_;for(let ee=0,S=X.length;ee<S;ee++){let se=k(X[ee],U[ee],re);T(se.x,se.y,-j)}for(let ee=0,S=W.length;ee<S;ee++){let se=W[ee];D=V[ee];for(let Y=0,q=se.length;Y<q;Y++){let le=k(se[Y],D[Y],re);T(le.x,le.y,-j)}}}let pe=m+_;for(let B=0;B<ne;B++){let H=d?k(O[B],K[B],pe):O[B];F?(M.copy(b.normals[0]).multiplyScalar(H.x),R.copy(b.binormals[0]).multiplyScalar(H.y),A.copy(v[0]).add(M).add(R),T(A.x,A.y,A.z)):T(H.x,H.y,0)}for(let B=1;B<=h;B++)for(let H=0;H<ne;H++){let j=d?k(O[H],K[H],pe):O[H];F?(M.copy(b.normals[B]).multiplyScalar(j.x),R.copy(b.binormals[B]).multiplyScalar(j.y),A.copy(v[B]).add(M).add(R),T(A.x,A.y,A.z)):T(j.x,j.y,u/h*B)}for(let B=f-1;B>=0;B--){let H=B/f,j=p*Math.cos(H*Math.PI/2),re=m*Math.sin(H*Math.PI/2)+_;for(let ee=0,S=X.length;ee<S;ee++){let se=k(X[ee],U[ee],re);T(se.x,se.y,u+j)}for(let ee=0,S=W.length;ee<S;ee++){let se=W[ee];D=V[ee];for(let Y=0,q=se.length;Y<q;Y++){let le=k(se[Y],D[Y],re);F?T(le.x,le.y+v[h-1].y,v[h-1].x+j):T(le.x,le.y,u+j)}}}function w(B,H){let j=B.length;for(;--j>=0;){let re=j,ee=j-1;ee<0&&(ee=B.length-1);for(let S=0,se=h+2*f;S<se;S++){let Y=ne*S,q=ne*(S+1);Z(H+re+Y,H+ee+Y,H+ee+q,H+re+q)}}}function T(B,H,j){l.push(B),l.push(H),l.push(j)}function z(B,H,j){I(B),I(H),I(j);let re=i.length/3,ee=g.generateTopUV(n,i,re-3,re-2,re-1);Q(ee[0]),Q(ee[1]),Q(ee[2])}function Z(B,H,j,re){I(B),I(H),I(re),I(H),I(j),I(re);let ee=i.length/3,S=g.generateSideWallUV(n,i,ee-6,ee-3,ee-2,ee-1);Q(S[0]),Q(S[1]),Q(S[3]),Q(S[1]),Q(S[2]),Q(S[3])}function I(B){i.push(l[3*B+0]),i.push(l[3*B+1]),i.push(l[3*B+2])}function Q(B){s.push(B.x),s.push(B.y)}(function(){let B=i.length/3;if(d){let H=0,j=ne*H;for(let re=0;re<ue;re++){let ee=C[re];z(ee[2]+j,ee[1]+j,ee[0]+j)}H=h+2*f,j=ne*H;for(let re=0;re<ue;re++){let ee=C[re];z(ee[0]+j,ee[1]+j,ee[2]+j)}}else{for(let H=0;H<ue;H++){let j=C[H];z(j[2],j[1],j[0])}for(let H=0;H<ue;H++){let j=C[H];z(j[0]+ne*h,j[1]+ne*h,j[2]+ne*h)}}n.addGroup(B,i.length/3-B,0)})(),function(){let B=i.length/3,H=0;w(X,H),H+=X.length;for(let j=0,re=W.length;j<re;j++){let ee=W[j];w(ee,H),H+=ee.length}n.addGroup(B,i.length/3-B,1)}()}this.setAttribute("position",new Ne(i,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ma[i.type]().fromJSON(i)),new r(n,e.options)}},Zp={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new oe(s,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],_=e[3*s],f=e[3*s+1],x=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-u),new oe(d,1-m),new oe(_,1-x)]:[new oe(o,1-l),new oe(h,1-u),new oe(p,1-m),new oe(f,1-x)]}},vr=class r extends Ci{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ll=class r extends Ci{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ai=class r extends et{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new E,m=new oe;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){let x=s+f/n*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){let f=_*(n+1);for(let x=0;x<n;x++){let g=x+f,v=g,b=g+n+1,R=g+n+2,M=g+1;o.push(v,b,M),o.push(b,R,M)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},es=class r extends et{constructor(e=new si([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;ni.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=m.length;f<x;f++){let g=m[f];ni.isClockWise(g)===!0&&(m[f]=g.reverse())}let _=ni.triangulateShape(p,m);for(let f=0,x=m.length;f<x;f++){let g=m[f];p=p.concat(g)}for(let f=0,x=p.length;f<x;f++){let g=p[f];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,x=_.length;f<x;f++){let g=_[f],v=g[0]+u,b=g[1]+u,R=g[2]+u;n.push(v,b,R),l+=3}}this.setIndex(n),this.setAttribute("position",new Ne(i,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},ts=class r extends et{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new E,d=new E,p=[],m=[],_=[],f=[];for(let x=0;x<=n;x++){let g=[],v=x/n,b=0;x===0&&a===0?b=.5/t:x===n&&l===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let M=R/t;u.x=-e*Math.cos(i+M*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+M*s)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(M+b,1-v),g.push(c++)}h.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let v=h[x][g+1],b=h[x][g],R=h[x+1][g],M=h[x+1][g+1];(x!==0||a>0)&&p.push(v,b,M),(x!==n-1||l<Math.PI)&&p.push(b,R,M)}this.setIndex(p),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},cl=class r extends Ci{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},_r=class r extends et{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new E,u=new E,d=new E;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,x=(i+1)*(p-1)+m,g=(i+1)*p+m;a.push(_,f,g),a.push(f,x,g)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},hl=class r extends et{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new E,d=new E,p=new E,m=new E,_=new E,f=new E,x=new E;for(let v=0;v<=n;++v){let b=v/n*s*Math.PI*2;g(b,s,a,e,p),g(b+.01,s,a,e,m),f.subVectors(m,p),x.addVectors(m,p),_.crossVectors(f,x),x.crossVectors(_,f),_.normalize(),x.normalize();for(let R=0;R<=i;++R){let M=R/i*Math.PI*2,A=-t*Math.cos(M),F=t*Math.sin(M);u.x=p.x+(A*x.x+F*_.x),u.y=p.y+(A*x.y+F*_.y),u.z=p.z+(A*x.z+F*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/n),h.push(R/i)}}for(let v=1;v<=n;v++)for(let b=1;b<=i;b++){let R=(i+1)*(v-1)+(b-1),M=(i+1)*v+(b-1),A=(i+1)*v+b,F=(i+1)*(v-1)+b;o.push(R,M,F),o.push(M,A,F)}function g(v,b,R,M,A){let F=Math.cos(v),P=Math.sin(v),O=R/b*v,W=Math.cos(O);A.x=M*(2+W)*.5*F,A.y=M*(2+W)*P*.5,A.z=M*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ul=class r extends et{constructor(e=new xa(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,l=new E,c=new oe,h=new E,u=[],d=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let x=a.normals[f],g=a.binormals[f];for(let v=0;v<=i;v++){let b=v/i*Math.PI*2,R=Math.sin(b),M=-Math.cos(b);l.x=M*x.x+R*g.x,l.y=M*x.y+R*g.y,l.z=M*x.z+R*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),function(){for(let f=0;f<=t;f++)for(let x=0;x<=i;x++)c.x=f/t,c.y=x/i,p.push(c.x,c.y)}(),function(){for(let f=1;f<=t;f++)for(let x=1;x<=i;x++){let g=(i+1)*(f-1)+(x-1),v=(i+1)*f+(x-1),b=(i+1)*f+x,R=(i+1)*(f-1)+x;m.push(g,v,R),m.push(v,b,R)}}()})(),this.setIndex(m),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},dl=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new E,s=new E;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),x=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,x),bh(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),bh(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bh(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var km=Object.freeze({__proto__:null,BoxGeometry:yt,CapsuleGeometry:Jr,CircleGeometry:Gn,ConeGeometry:rl,CylinderGeometry:at,DodecahedronGeometry:gr,EdgesGeometry:sl,ExtrudeGeometry:vn,IcosahedronGeometry:vr,LatheGeometry:Ea,OctahedronGeometry:ll,PlaneGeometry:gt,PolyhedronGeometry:Ci,RingGeometry:ai,ShapeGeometry:es,SphereGeometry:ts,TetrahedronGeometry:cl,TorusGeometry:_r,TorusKnotGeometry:hl,TubeGeometry:ul,WireframeGeometry:dl});var Tn=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ns=class extends Tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function js(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Jp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var xr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends xr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:s=e,o=2*t-n;break;case Ac:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:a=e,l=2*n-t;break;case Ac:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,f=_*m,x=-d*f+2*d*_-d*m,g=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-p)*f+(1.5+p)*_+.5*m,b=p*f-p*_;for(let R=0;R!==o;++R)s[R]=x*a[h+R]+g*a[c+R]+v*a[l+R]+b*a[u+R];return s}},fl=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ml=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Zs:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Jp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ja,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};fn.prototype.TimeBufferType=Float32Array,fn.prototype.ValueBufferType=Float32Array,fn.prototype.DefaultInterpolation=Zs;var Mi=class extends fn{};Mi.prototype.ValueTypeName="bool",Mi.prototype.ValueBufferType=Array,Mi.prototype.DefaultInterpolation=qs,Mi.prototype.InterpolantFactoryMethodLinear=void 0,Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends fn{};gl.prototype.ValueTypeName="color";var vl=class extends fn{};vl.prototype.ValueTypeName="number";var _l=class extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Gr=class extends fn{InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion",Gr.prototype.DefaultInterpolation=Zs,Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends fn{};Ei.prototype.ValueTypeName="string",Ei.prototype.ValueBufferType=Array,Ei.prototype.DefaultInterpolation=qs,Ei.prototype.InterpolantFactoryMethodLinear=void 0,Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends fn{};xl.prototype.ValueTypeName="vector";var yl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Kp=new yl,Ml=class{constructor(e){this.manager=e!==void 0?e:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Sa=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wo=new ke,wh=new E,Th=new E,El=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(wh),Th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Th),t.updateMatrixWorld(),wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gm=new ke,Vm=new E,Wm=new E;var Sl=class extends El{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ba=class extends is{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Xm=new ke,jm=new ke,Ym=new ke;var wa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ah(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ah();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ah(){return(typeof performance>"u"?Date:performance).now()}var qm=new E,Zm=new Vt,Jm=new E,Km=new E;var $m=new E,Qm=new Vt,e0=new E,t0=new E;var Il="\\[\\]\\.:\\/",$p=new RegExp("["+Il+"]","g"),To="[^"+Il+"]",Qp="[^"+Il.replace("\\.","")+"]",ef=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",To)+/(WCOD+)?/.source.replace("WCOD",Qp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",To)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",To)+"$"),tf=["material","materials","bones","map"],ct=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($p,"")}static parseTrackName(e){let t=ef.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);tf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(r,e,t){let n=t||ct.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n0=new Float32Array(1);var ss=class{constructor(e,t,n=0,i=1/0){this.ray=new Hn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return bl(e,this,n,t),n.sort(Rh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)bl(e[i],this,n,t);return n.sort(Rh),n}};function Rh(r,e){return r.distance-e.distance}function bl(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)bl(i[s],e,t,!0)}}var as=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(_t(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var i0=new oe;var r0=new E,s0=new E;var a0=new E;var o0=new E,l0=new ke,c0=new ke;var h0=new E,u0=new Fe,d0=new Fe;var p0=new E,f0=new E,m0=new E;var g0=new E,v0=new Yr;var _0=new mn;var x0=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);var Kh={type:"change"},Dl={type:"start"},$h={type:"end"},La=new Hn,Qh=new pn,rf=Math.cos(70*Ui.DEG2RAD),Pa=class extends wn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(y){y.addEventListener("keydown",Oe),this._domElementKeyEvents=y},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Oe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Kh),n.update(),s=i.NONE},this.update=function(){let y=new E,ce=new Vt().setFromUnitVectors(e.up,new E(0,1,0)),be=ce.clone().invert(),Ae=new E,nt=new Vt,Et=new E,lt=2*Math.PI;return function(zi=null){let Hi=n.object.position;y.copy(Hi).sub(n.target),y.applyQuaternion(ce),o.setFromVector3(y),n.autoRotate&&s===i.NONE&&C(O(zi)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Yt=n.minAzimuthAngle,qt=n.maxAzimuthAngle;isFinite(Yt)&&isFinite(qt)&&(Yt<-Math.PI?Yt+=lt:Yt>Math.PI&&(Yt-=lt),qt<-Math.PI?qt+=lt:qt>Math.PI&&(qt-=lt),Yt<=qt?o.theta=Math.max(Yt,Math.min(qt,o.theta)):o.theta=o.theta>(Yt+qt)/2?Math.max(Yt,o.theta):Math.min(qt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?o.radius=D(o.radius):o.radius=D(o.radius*c),y.setFromSpherical(o),y.applyQuaternion(be),Hi.copy(n.target).add(y),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let sn=!1;if(n.zoomToCursor&&M){let jn=null;if(n.object.isPerspectiveCamera){let Yn=y.length();jn=D(Yn*c);let Cn=Yn-jn;n.object.position.addScaledVector(b,Cn),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Yn=new E(R.x,R.y,0);Yn.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),sn=!0;let Cn=new E(R.x,R.y,0);Cn.unproject(n.object),n.object.position.sub(Cn).add(Yn),n.object.updateMatrixWorld(),jn=y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;jn!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(jn).add(n.object.position):(La.origin.copy(n.object.position),La.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(La.direction))<rf?e.lookAt(n.target):(Qh.setFromNormalAndCoplanarPoint(n.object.up,n.target),La.intersectPlane(Qh,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),sn=!0);return c=1,M=!1,sn||Ae.distanceToSquared(n.object.position)>a||8*(1-nt.dot(n.object.quaternion))>a||Et.distanceToSquared(n.target)>0?(n.dispatchEvent(Kh),Ae.copy(n.object.position),nt.copy(n.object.quaternion),Et.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",J),n.domElement.removeEventListener("pointerdown",ve),n.domElement.removeEventListener("pointercancel",ge),n.domElement.removeEventListener("wheel",we),n.domElement.removeEventListener("pointermove",xe),n.domElement.removeEventListener("pointerup",ge),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Oe),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=i.NONE,a=1e-6,o=new as,l=new as,c=1,h=new E,u=new oe,d=new oe,p=new oe,m=new oe,_=new oe,f=new oe,x=new oe,g=new oe,v=new oe,b=new E,R=new oe,M=!1,A=[],F={},P=!1;function O(y){return y!==null?2*Math.PI/60*n.autoRotateSpeed*y:2*Math.PI/60/60*n.autoRotateSpeed}function W(y){let ce=Math.abs(y*.01);return Math.pow(.95,n.zoomSpeed*ce)}function C(y){l.theta-=y}function X(y){l.phi-=y}let k=function(){let y=new E;return function(be,Ae){y.setFromMatrixColumn(Ae,0),y.multiplyScalar(-be),h.add(y)}}(),ne=function(){let y=new E;return function(be,Ae){n.screenSpacePanning===!0?y.setFromMatrixColumn(Ae,1):(y.setFromMatrixColumn(Ae,0),y.crossVectors(n.object.up,y)),y.multiplyScalar(be),h.add(y)}}(),ue=function(){let y=new E;return function(be,Ae){let nt=n.domElement;if(n.object.isPerspectiveCamera){let Et=n.object.position;y.copy(Et).sub(n.target);let lt=y.length();lt*=Math.tan(n.object.fov/2*Math.PI/180),k(2*be*lt/nt.clientHeight,n.object.matrix),ne(2*Ae*lt/nt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(k(be*(n.object.right-n.object.left)/n.object.zoom/nt.clientWidth,n.object.matrix),ne(Ae*(n.object.top-n.object.bottom)/n.object.zoom/nt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function G(y){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function U(y){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(y,ce){if(!n.zoomToCursor)return;M=!0;let be=n.domElement.getBoundingClientRect(),Ae=y-be.left,nt=ce-be.top,Et=be.width,lt=be.height;R.x=Ae/Et*2-1,R.y=-(nt/lt)*2+1,b.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function D(y){return Math.max(n.minDistance,Math.min(n.maxDistance,y))}function K(y){u.set(y.clientX,y.clientY)}function pe(y){V(y.clientX,y.clientX),x.set(y.clientX,y.clientY)}function w(y){m.set(y.clientX,y.clientY)}function T(y){d.set(y.clientX,y.clientY),p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let ce=n.domElement;C(2*Math.PI*p.x/ce.clientHeight),X(2*Math.PI*p.y/ce.clientHeight),u.copy(d),n.update()}function z(y){g.set(y.clientX,y.clientY),v.subVectors(g,x),v.y>0?G(W(v.y)):v.y<0&&U(W(v.y)),x.copy(g),n.update()}function Z(y){_.set(y.clientX,y.clientY),f.subVectors(_,m).multiplyScalar(n.panSpeed),ue(f.x,f.y),m.copy(_),n.update()}function I(y){V(y.clientX,y.clientY),y.deltaY<0?U(W(y.deltaY)):y.deltaY>0&&G(W(y.deltaY)),n.update()}function Q(y){let ce=!1;switch(y.code){case n.keys.UP:y.ctrlKey||y.metaKey||y.shiftKey?X(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(0,n.keyPanSpeed),ce=!0;break;case n.keys.BOTTOM:y.ctrlKey||y.metaKey||y.shiftKey?X(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(0,-n.keyPanSpeed),ce=!0;break;case n.keys.LEFT:y.ctrlKey||y.metaKey||y.shiftKey?C(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(n.keyPanSpeed,0),ce=!0;break;case n.keys.RIGHT:y.ctrlKey||y.metaKey||y.shiftKey?C(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ue(-n.keyPanSpeed,0),ce=!0;break}ce&&(y.preventDefault(),n.update())}function B(y){if(A.length===1)u.set(y.pageX,y.pageY);else{let ce=We(y),be=.5*(y.pageX+ce.x),Ae=.5*(y.pageY+ce.y);u.set(be,Ae)}}function H(y){if(A.length===1)m.set(y.pageX,y.pageY);else{let ce=We(y),be=.5*(y.pageX+ce.x),Ae=.5*(y.pageY+ce.y);m.set(be,Ae)}}function j(y){let ce=We(y),be=y.pageX-ce.x,Ae=y.pageY-ce.y,nt=Math.sqrt(be*be+Ae*Ae);x.set(0,nt)}function re(y){n.enableZoom&&j(y),n.enablePan&&H(y)}function ee(y){n.enableZoom&&j(y),n.enableRotate&&B(y)}function S(y){if(A.length==1)d.set(y.pageX,y.pageY);else{let be=We(y),Ae=.5*(y.pageX+be.x),nt=.5*(y.pageY+be.y);d.set(Ae,nt)}p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let ce=n.domElement;C(2*Math.PI*p.x/ce.clientHeight),X(2*Math.PI*p.y/ce.clientHeight),u.copy(d)}function se(y){if(A.length===1)_.set(y.pageX,y.pageY);else{let ce=We(y),be=.5*(y.pageX+ce.x),Ae=.5*(y.pageY+ce.y);_.set(be,Ae)}f.subVectors(_,m).multiplyScalar(n.panSpeed),ue(f.x,f.y),m.copy(_)}function Y(y){let ce=We(y),be=y.pageX-ce.x,Ae=y.pageY-ce.y,nt=Math.sqrt(be*be+Ae*Ae);g.set(0,nt),v.set(0,Math.pow(g.y/x.y,n.zoomSpeed)),G(v.y),x.copy(g);let Et=(y.pageX+ce.x)*.5,lt=(y.pageY+ce.y)*.5;V(Et,lt)}function q(y){n.enableZoom&&Y(y),n.enablePan&&se(y)}function le(y){n.enableZoom&&Y(y),n.enableRotate&&S(y)}function ve(y){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(y.pointerId),n.domElement.addEventListener("pointermove",xe),n.domElement.addEventListener("pointerup",ge)),fe(y),y.pointerType==="touch"?Be(y):Ce(y))}function xe(y){n.enabled!==!1&&(y.pointerType==="touch"?ui(y):Se(y))}function ge(y){ye(y),A.length===0&&(n.domElement.releasePointerCapture(y.pointerId),n.domElement.removeEventListener("pointermove",xe),n.domElement.removeEventListener("pointerup",ge)),n.dispatchEvent($h),s=i.NONE}function Ce(y){let ce;switch(y.button){case 0:ce=n.mouseButtons.LEFT;break;case 1:ce=n.mouseButtons.MIDDLE;break;case 2:ce=n.mouseButtons.RIGHT;break;default:ce=-1}switch(ce){case Pi.DOLLY:if(n.enableZoom===!1)return;pe(y),s=i.DOLLY;break;case Pi.ROTATE:if(y.ctrlKey||y.metaKey||y.shiftKey){if(n.enablePan===!1)return;w(y),s=i.PAN}else{if(n.enableRotate===!1)return;K(y),s=i.ROTATE}break;case Pi.PAN:if(y.ctrlKey||y.metaKey||y.shiftKey){if(n.enableRotate===!1)return;K(y),s=i.ROTATE}else{if(n.enablePan===!1)return;w(y),s=i.PAN}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(Dl)}function Se(y){switch(s){case i.ROTATE:if(n.enableRotate===!1)return;T(y);break;case i.DOLLY:if(n.enableZoom===!1)return;z(y);break;case i.PAN:if(n.enablePan===!1)return;Z(y);break}}function we(y){n.enabled===!1||n.enableZoom===!1||s!==i.NONE||(y.preventDefault(),n.dispatchEvent(Dl),I(Ie(y)),n.dispatchEvent($h))}function Ie(y){let ce=y.deltaMode,be={clientX:y.clientX,clientY:y.clientY,deltaY:y.deltaY};switch(ce){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return y.ctrlKey&&!P&&(be.deltaY*=10),be}function ot(y){y.key==="Control"&&(P=!0,document.addEventListener("keyup",Te,{passive:!0,capture:!0}))}function Te(y){y.key==="Control"&&(P=!1,document.removeEventListener("keyup",Te,{passive:!0,capture:!0}))}function Oe(y){n.enabled===!1||n.enablePan===!1||Q(y)}function Be(y){switch(Re(y),A.length){case 1:switch(n.touches.ONE){case Ii.ROTATE:if(n.enableRotate===!1)return;B(y),s=i.TOUCH_ROTATE;break;case Ii.PAN:if(n.enablePan===!1)return;H(y),s=i.TOUCH_PAN;break;default:s=i.NONE}break;case 2:switch(n.touches.TWO){case Ii.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;re(y),s=i.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ee(y),s=i.TOUCH_DOLLY_ROTATE;break;default:s=i.NONE}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(Dl)}function ui(y){switch(Re(y),s){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;S(y),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;se(y),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;q(y),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;le(y),n.update();break;default:s=i.NONE}}function J(y){n.enabled!==!1&&y.preventDefault()}function fe(y){A.push(y.pointerId)}function ye(y){delete F[y.pointerId];for(let ce=0;ce<A.length;ce++)if(A[ce]==y.pointerId){A.splice(ce,1);return}}function Re(y){let ce=F[y.pointerId];ce===void 0&&(ce=new oe,F[y.pointerId]=ce),ce.set(y.pageX,y.pageY)}function We(y){let ce=y.pointerId===A[0]?A[1]:A[0];return F[ce]}n.domElement.addEventListener("contextmenu",J),n.domElement.addEventListener("pointerdown",ve),n.domElement.addEventListener("pointercancel",ge),n.domElement.addEventListener("wheel",we,{passive:!1}),document.addEventListener("keydown",ot,{passive:!0,capture:!0}),this.update()}};var Je=(r,e=document)=>e.querySelector(r),Fa=(r,e=document)=>[...e.querySelectorAll(r)],ou=(r,e=0,t=1)=>Math.min(t,Math.max(e,r));var lu=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;var Ba=window.matchMedia("(prefers-reduced-motion: reduce)").matches,li=()=>window.innerWidth<=960,He=.9,sf=3.7,cs=4.8,rt=He+cs,Ua=[[-71.5,-75],[28.5,-75],[31.5,-66.5],[70.5,-11.5],[71.5,49.5],[69.2,64],[58,74],[-62,74],[-69,72.5],[-71.5,63]],br=Je("#stage"),Wn=Je("#scene"),ps=Je("#labels"),yn=new qr({canvas:Wn,antialias:!0,alpha:!0,powerPreference:"high-performance"});yn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));yn.shadowMap.enabled=!0;yn.shadowMap.type=wl;yn.outputColorSpace=mt;yn.toneMapping=Al;yn.toneMappingExposure=1.03;yn.setClearColor(0,0);var It=new pa;It.fog=new da(15789026,420,1050);var ht=new Ot(33,1,.5,5e3);ht.position.set(118,124,156);var Ke=new Pa(ht,Wn);Ke.target.set(0,6,-2);Ke.enableDamping=!0;Ke.dampingFactor=.065;Ke.rotateSpeed=.55;Ke.zoomSpeed=.75;Ke.panSpeed=.8;Ke.minDistance=24;Ke.maxDistance=2600;Ke.minPolarAngle=.025;Ke.maxPolarAngle=Math.PI*.55;Ke.autoRotateSpeed=.42;Ke.update();var af=new Sa(16775404,10129533,1.55);It.add(af);var jt=new rs(16773596,2.55);jt.position.set(-92,150,102);jt.castShadow=!0;jt.shadow.mapSize.set(2048,2048);jt.shadow.camera.left=-132;jt.shadow.camera.right=132;jt.shadow.camera.top=132;jt.shadow.camera.bottom=-132;jt.shadow.camera.near=20;jt.shadow.camera.far=430;jt.shadow.bias=-35e-5;jt.shadow.normalBias=.035;It.add(jt);var Vl=new bt;Vl.position.set(0,0,-4);It.add(Vl);jt.target=Vl;var cu=new rs(13624063,.58);cu.position.set(120,80,-90);It.add(cu);var of=new ba(16774372,.28);It.add(of);var me=(r,e={})=>new Tn({color:r,roughness:.82,metalness:.01,...e}),N={white:me(16184300,{roughness:.7}),slab:me(16315887,{roughness:.66}),whiteWarm:me(15394008,{roughness:.85}),roof:me(15130837,{roughness:.92}),roofDeck:me(14538441,{roughness:.95}),roofDeckDark:me(13223354,{roughness:.95}),terracotta:me(13003335,{roughness:.78}),terracottaDark:me(10768692,{roughness:.82}),wood:me(13011536,{roughness:.75}),woodDark:me(9264691,{roughness:.8}),woodSoffit:me(13668949,{roughness:.72,emissive:5910028,emissiveIntensity:.36,side:oi}),woodSoffitDark:me(10708786,{roughness:.78,emissive:3808262,emissiveIntensity:.34}),burgundy:me(8072743,{roughness:.65}),greenRoof:me(9152882,{roughness:.96}),grass:me(8365669,{roughness:.97}),lawn:me(9351543,{roughness:.97}),field:me(6266202,{roughness:.98}),fieldLight:me(6924386,{roughness:.98}),fieldDark:me(5608271,{roughness:.98}),track:me(3899099,{roughness:.95}),court:me(8828390,{roughness:.95}),courtDark:me(6263502,{roughness:.95}),asphalt:me(7369839,{roughness:.96}),asphaltLight:me(8159354,{roughness:.96}),sidewalk:me(13946305,{roughness:.98}),paving:me(15262422,{roughness:.98}),pavingLight:me(15723232,{roughness:.98}),pavingWarm:me(14801097,{roughness:.98}),earth:me(13943981,{roughness:1}),concrete:me(13222839,{roughness:.94}),metal:me(4081482,{roughness:.55,metalness:.35}),metalLight:me(12107196,{roughness:.45,metalness:.28}),trunk:me(7492670,{roughness:.95}),skin:me(15253149,{roughness:.85}),lineWhite:new Ft({color:16777215,transparent:!0,opacity:.88}),lineSoft:new Ft({color:16777215,transparent:!0,opacity:.52}),yellowLine:new Ft({color:15909451})},lf=new ns({color:10998244,roughness:.08,metalness:.12,transparent:!0,opacity:.38,depthWrite:!1,side:oi,clearcoat:.6,clearcoatRoughness:.15}),nn=new ns({color:12312559,roughness:.08,metalness:.1,transparent:!0,opacity:.46,depthWrite:!1,side:oi,clearcoat:.55,clearcoatRoughness:.12});function Fi(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e;let i=n.getContext("2d");t(i,r,e);let s=new ma(n);return s.colorSpace=mt,s.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy()),s}function cf(){return Fi(1024,256,r=>{for(let e=0;e<4;e++){let t=e*256,n=e===2;if(r.fillStyle="#EFEBE2",r.fillRect(t,0,256,256),n){let i=r.createLinearGradient(t+12,0,t+244,0);i.addColorStop(0,"#C96E4C"),i.addColorStop(.55,"#CB7351"),i.addColorStop(1,"#A85235"),r.fillStyle=i,r.fillRect(t+12,16,232,228),r.fillStyle="#F7F4EE",r.fillRect(t,0,256,30),r.fillStyle="#E8DFD4",r.fillRect(t,236,256,20),r.fillStyle="rgba(70,30,16,.18)",r.fillRect(t,30,256,4);let s=r.createLinearGradient(t+48,50,t+208,198);s.addColorStop(0,"#2D404C"),s.addColorStop(.48,"#506D7C"),s.addColorStop(1,"#233642"),r.fillStyle=s,r.fillRect(t+50,54,156,146),r.fillStyle="rgba(172,208,222,.23)",r.beginPath(),r.moveTo(t+56,200),r.lineTo(t+122,54),r.lineTo(t+154,54),r.lineTo(t+88,200),r.closePath(),r.fill(),r.fillStyle="rgba(255,255,255,.09)",r.fillRect(t+50,122,156,4),r.strokeStyle="#7C3B26",r.lineWidth=8,r.strokeRect(t+46,50,164,154),r.fillStyle="#AD5B3D",r.fillRect(t+124,54,6,146),r.fillRect(t+50,122,156,5),r.fillStyle="rgba(82,31,18,.28)";for(let a=0;a<9;a++)r.fillRect(t+14,54+a*19,24,4),r.fillRect(t+218,54+a*19,24,4)}else{r.fillStyle="#F7F4ED",r.fillRect(t,0,256,46),r.fillStyle="rgba(24,28,24,.13)",r.fillRect(t,46,256,5);let i=r.createLinearGradient(t,46,t,204);i.addColorStop(0,"#293E4B"),i.addColorStop(.42,"#4F6C7C"),i.addColorStop(.56,"#39515F"),i.addColorStop(1,"#223541"),r.fillStyle=i,r.fillRect(t+9,51,238,153),r.fillStyle="rgba(181,216,229,.21)",r.beginPath(),r.moveTo(t+22,204),r.lineTo(t+96,51),r.lineTo(t+132,51),r.lineTo(t+58,204),r.closePath(),r.fill(),r.fillStyle="rgba(255,255,255,.08)",r.beginPath(),r.moveTo(t+168,204),r.lineTo(t+218,51),r.lineTo(t+232,51),r.lineTo(t+182,204),r.closePath(),r.fill(),r.fillStyle="rgba(250,250,245,.12)",r.fillRect(t+9,114,238,3),r.fillStyle="#DCD7CB";for(let s=0;s<5;s++)r.fillRect(t+9+s*59,51,4,153);r.fillStyle="rgba(20,32,40,.48)";for(let s=0;s<4;s++)r.fillRect(t+56+s*59,51,2,153);r.fillStyle="rgba(23,36,44,.58)",r.fillRect(t+9,92,238,3),r.fillStyle="#E8E1D5",r.fillRect(t,204,256,52),r.fillStyle="rgba(20,20,14,.16)",r.fillRect(t,204,256,5),r.fillStyle="rgba(255,255,255,.25)",r.fillRect(t,222,256,2),(e===1||e===3)&&(r.fillStyle="#C66A47",r.fillRect(t+84,219,88,15),r.fillStyle="rgba(85,31,17,.22)",r.fillRect(t+84,231,88,3))}r.fillStyle="rgba(24,26,22,.11)",r.fillRect(t,0,2,256)}})}function hf(){return Fi(512,256,r=>{r.fillStyle="#E5E0D7",r.fillRect(0,0,512,256);for(let e=0;e<4;e++){let t=e*128;r.fillStyle="#F0ECE5",r.fillRect(t,0,128,38),r.fillStyle="#E2DDD4",r.fillRect(t,204,128,52);let n=r.createLinearGradient(t,40,t,204);n.addColorStop(0,"#A7B1B3"),n.addColorStop(.5,"#BEC6C5"),n.addColorStop(1,"#9BA6A8"),r.fillStyle=n,r.fillRect(t+18,44,92,152),r.fillStyle="#D9D4CA",r.fillRect(t+61,44,5,152),r.fillStyle="rgba(80,86,84,.18)",r.fillRect(t,38,128,4),r.fillRect(t,198,128,5),r.fillStyle="rgba(70,65,55,.08)",r.fillRect(t,0,2,256)}})}var uf={teach:cf(),context:hf()};function Ni(r,e,t="teach"){let n=uf[t].clone();n.needsUpdate=!0,n.wrapS=n.wrapT=Vr,n.colorSpace=mt,n.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let i=t==="context"?13.5:15;return n.repeat.set(Math.max(.3,r/i),e),new Tn({map:n,roughness:t==="context"?.9:.76,metalness:.01,color:16777215})}var df=Fi(320,1024,(r,e,t)=>{r.fillStyle="#7B2D26",r.fillRect(0,0,e,t),r.strokeStyle="#D7B78A",r.lineWidth=7,r.strokeRect(12,12,e-24,t-24),r.strokeStyle="rgba(240,220,190,.35)",r.lineWidth=2,r.strokeRect(26,26,e-52,t-52),r.fillStyle="#F2E4CC",r.textAlign="center",r.textBaseline="middle";let n=(i,s,a,o,l)=>{r.font=`600 ${a}px "Noto Serif SC","Songti SC",serif`,[...i].forEach((c,h)=>r.fillText(c,s,o+h*l))};n("\u6210\u90FD\u5E08\u8303\u9644\u5C5E\u5C0F\u5B66\u767D\u9E6D\u6E7E\u6821\u533A",226,40,96,44),n("\u56DB\u5DDD\u7701\u6210\u90FD\u5E02\u4E03\u4E2D\u80B2\u624D\u5B66\u6821\u767D\u9E6D\u6E7E\u6821\u533A\uFF08\u5C0F\u5B66\u90E8\uFF09",92,28,72,39)}),pf=Fi(512,128,(r,e,t)=>{r.fillStyle="#2B5EA8",r.fillRect(0,0,e,t),r.strokeStyle="rgba(255,255,255,.85)",r.lineWidth=6,r.strokeRect(8,8,e-16,t-16),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.font='600 62px "Noto Sans SC",sans-serif',r.fillText("\u6CF0\u5409\u8DEF 216",e/2,t/2+3)}),ff=Fi(1280,360,(r,e,t)=>{r.clearRect(0,0,e,t),r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(22,48,64,.62)",r.shadowBlur=18,r.shadowOffsetY=5,r.fillStyle="rgba(255,255,255,.98)",r.font='600 168px "Helvetica Neue","Arial",sans-serif',r.fillText("L I B R A R Y",e/2,148),r.fillText("L I B R A R Y",e/2,148),r.shadowBlur=10,r.font='600 46px "Noto Serif SC","Songti SC",serif',r.fillStyle="rgba(255,255,255,.96)",r.fillText("\u56FE \u4E66 \u9986  \xB7  \u5B66 \u4E60 \u4E2D \u5FC3",e/2,286),r.fillText("\u56FE \u4E66 \u9986  \xB7  \u5B66 \u4E60 \u4E2D \u5FC3",e/2,286)}),mf=new Ft({map:pf,toneMapped:!1}),gf=new Tn({map:df,roughness:.62}),vf=new Ft({map:ff,transparent:!0,depthWrite:!1,toneMapped:!1});function wr(r){let e=new si;return r.forEach(([t,n],i)=>i===0?e.moveTo(t,-n):e.lineTo(t,-n)),e.closePath(),e}function hu(r){let e=new Ri;return r.forEach(([t,n],i)=>i===0?e.moveTo(t,-n):e.lineTo(t,-n)),e.closePath(),e}function _f(r,e,t){t=Math.min(t,r/2,e/2);let n=new si,i=-r/2,s=-e/2;return n.moveTo(i+t,s),n.lineTo(i+r-t,s),n.quadraticCurveTo(i+r,s,i+r,s+t),n.lineTo(i+r,s+e-t),n.quadraticCurveTo(i+r,s+e,i+r-t,s+e),n.lineTo(i+t,s+e),n.quadraticCurveTo(i,s+e,i,s+e-t),n.lineTo(i,s+t),n.quadraticCurveTo(i,s,i+t,s),n}function Xn(r,e,t,n){let i=new vn(_f(r,e,t),{depth:n,bevelEnabled:!1,curveSegments:5});return i.rotateX(-Math.PI/2),i.translate(0,-n/2,0),i}function An(r,e,t,n,i=22){let s=t/2,a=(n-t)/2,o=[];for(let l=0;l<=i;l++){let c=l/i*Math.PI;o.push([r+Math.cos(c)*s,e+a+Math.sin(c)*s])}for(let l=0;l<=i;l++){let c=Math.PI+l/i*Math.PI;o.push([r+Math.cos(c)*s,e-a+Math.sin(c)*s])}return o}function Le(r,e,t,n,i,s,a=!0){let o=Math.abs(t-r),l=Math.abs(n-e),c=new de(new gt(o,l),i);return c.rotation.x=-Math.PI/2,c.position.set((r+t)/2,s,(e+n)/2),c.receiveShadow=a,c}function te(r,e,t,n,i,s,a,o,l=!0,c=!0){let h=new de(new yt(e,t,n),i);return h.position.set(s,a,o),h.castShadow=l,h.receiveShadow=c,r.add(h),h}function hs(r,e,t,n,i,s,a,o,l,c=0,h=40,u=!0,d=!0){let p=[];for(let f=0;f<=h;f++){let x=s+(a-s)*f/h;p.push([e+Math.cos(x)*i,t+Math.sin(x)*i])}for(let f=h;f>=0;f--){let x=s+(a-s)*f/h;p.push([e+Math.cos(x)*n,t+Math.sin(x)*n])}let m=new vn(wr(p),{depth:o,bevelEnabled:!1,curveSegments:1});m.rotateX(-Math.PI/2);let _=new de(m,l);return _.position.y=c,_.castShadow=u,_.receiveShadow=d,r.add(_),_}function Xt(r,e,t,n,i,s=!0){let a=new E().subVectors(t,e),o=a.length(),l=new de(new at(n,n,o,7),i);return l.position.copy(e).add(t).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new E(0,1,0),a.normalize()),l.castShadow=s,l.receiveShadow=!0,r.add(l),l}var Mt=new Qe;It.add(Mt);var hi=[];function os(r,e){r.traverse(t=>{t.isMesh&&(t.userData.infoKey=e,hi.push(t))})}function xf(){let r=new de(new Gn(560,84),me(15262423,{roughness:1}));r.rotation.x=-Math.PI/2,r.position.y=-.22,r.receiveShadow=!0,Mt.add(r);let e=new Ft({color:14209477,transparent:!0,opacity:.34});for(let t of[138,175,220,285,350,430,505]){let n=new de(new ai(t,t+.9,96),e);n.rotation.x=-Math.PI/2,n.position.y=-.18,Mt.add(n)}}function Ul(r,e,t,n,i={}){let s=n-t,a=(t+n)/2,o=new Qe,l=Le(t,r-e/2,n,r+e/2,i.light?N.asphaltLight:N.asphalt,.025);o.add(l);let c=2.4,h=.14;te(o,s,h,c,N.sidewalk,a,h/2,r-e/2-c/2,!1,!0),te(o,s,h,c,N.sidewalk,a,h/2,r+e/2+c/2,!1,!0);for(let p of[-.22,.22]){let m=new de(new gt(s,.11),N.yellowLine);m.rotation.x=-Math.PI/2,m.position.set(a,.045,r+p),o.add(m)}let u=i.lanes||(e>=18?5:3),d=e/u;for(let p=1;p<u;p++){if(p===u/2)continue;let m=r-e/2+p*d;for(let _=t+3;_<n-3;_+=9){let f=new de(new gt(3.8,.11),N.lineSoft);f.rotation.x=-Math.PI/2,f.position.set(_+1.9,.047,m),o.add(f)}}Mt.add(o)}function Ia(r,e,t,n,i={}){let s=n-t,a=(t+n)/2,o=new Qe;o.add(Le(r-e/2,t,r+e/2,n,i.light?N.asphaltLight:N.asphalt,.025));let l=2.4,c=.14;te(o,l,c,s,N.sidewalk,r-e/2-l/2,c/2,a,!1,!0),te(o,l,c,s,N.sidewalk,r+e/2+l/2,c/2,a,!1,!0);for(let d of[-.22,.22]){let p=new de(new gt(.11,s),N.yellowLine);p.rotation.x=-Math.PI/2,p.position.set(r+d,.045,a),o.add(p)}let h=i.lanes||(e>=20?5:3),u=e/h;for(let d=1;d<h;d++){if(d===h/2)continue;let p=r-e/2+d*u;for(let m=t+3;m<n-3;m+=9){let _=new de(new gt(.11,3.8),N.lineSoft);_.rotation.x=-Math.PI/2,_.position.set(p,.047,m+1.9),o.add(_)}}Mt.add(o)}function Mr(r,e,t,n=8){let i=new Qe;if(t)for(let s=0;s<n;s++){let a=new de(new gt(3.3,.6),N.lineWhite);a.rotation.x=-Math.PI/2,a.position.set(r,.055,e+(s-(n-1)/2)*1.05),i.add(a)}else for(let s=0;s<n;s++){let a=new de(new gt(.6,4.2),N.lineWhite);a.rotation.x=-Math.PI/2,a.position.set(r+(s-(n-1)/2)*1.05,.055,e),i.add(a)}Mt.add(i)}function tt({x:r,z:e,w:t,d:n,floors:i,color:s=14933717,roofColor:a=13486012,rot:o=0}){let l=new Qe,c=i*3.05,h=t,d=Ni(n,i,"context"),p=Ni(h,i,"context"),m=me(a,{roughness:.95}),_=[d,d,m,m,p,p],f=new de(new yt(t,c,n),_);return f.position.y=c/2,f.castShadow=!1,f.receiveShadow=!0,l.add(f),te(l,t+1.6,.35,n+1.6,N.whiteWarm,0,c+.1,0,!1,!0),te(l,t*.22,1.5,n*.35,N.roofDeckDark,-t*.18,c+.85,0,!1,!0),te(l,t*.14,1.1,n*.25,N.roofDeckDark,t*.24,c+.65,0,!1,!0),l.position.set(r,.05,e),l.rotation.y=o,Mt.add(l),l}function yf(){let i=me(11453088,{roughness:1});Mt.add(Le(-314,-158,-190,-42,i,.022,!1)),Mt.add(Le(-305,-148,-200,-54,me(10795414,{roughness:1}),.027,!1)),Mt.add(Le(-232,-92,-188,-87.2,me(14209216,{roughness:1}),.034,!1)),Mt.add(Le(-290,-112,-214,-107.5,me(13617079,{roughness:1}),.034,!1));let s=20261219,a=()=>(s=s*1664525+1013904223>>>0,s/4294967296),o=[];for(let v=-309;v<=-194;v+=6.8)for(let b=-153;b<=-46;b+=7){let R=v+(a()-.5)*3.5,M=b+(a()-.5)*3.5;Math.min(R- -314,-190-R,M- -158,-42-M)<9&&a()<.4||o.push({x:R,z:M,s:.95+a()*.5,rot:a()*6.28,c:Math.floor(a()*5)})}let l=o.length,c=new at(.16,.27,2.6,6),h=new vr(1.95,1),u=new gr(1.35,0),d=new Tn({color:16777215,roughness:.96,flatShading:!0}),p=new mr(c,N.trunk,l),m=new mr(h,d,l),_=new mr(u,d,l);p.castShadow=!1,m.castShadow=!1,_.castShadow=!1,p.receiveShadow=!0,m.receiveShadow=!0,_.receiveShadow=!0;let f=new bt,x=new Fe,g=[5209938,6064986,4683598,6854500,5538903];o.forEach((v,b)=>{let R=v.s;f.position.set(v.x,1.3*R,v.z),f.rotation.set(0,v.rot,0),f.scale.set(R,R,R),f.updateMatrix(),p.setMatrixAt(b,f.matrix),f.position.set(v.x,4.1*R,v.z),f.rotation.set(.18,v.rot,.12),f.scale.set(1.18*R,.95*R,1.12*R),f.updateMatrix(),m.setMatrixAt(b,f.matrix),m.setColorAt(b,x.setHex(g[v.c])),f.position.set(v.x+1.05*R,3.7*R,v.z-.35*R),f.rotation.set(.4,v.rot+1.2,.2),f.scale.setScalar(.95*R),f.updateMatrix(),_.setMatrixAt(b,f.matrix),_.setColorAt(b,x.setHex(g[(v.c+2)%g.length]))}),p.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),_.instanceColor&&(_.instanceColor.needsUpdate=!0),Mt.add(p,m,_)}function Mf(){xf(),Ia(-80.6,12,-180,130,{lanes:3}),Ul(85,20,-235,478,{lanes:5}),Ia(-170,24,-200,150,{lanes:5,light:!0}),Ul(-83.8,11,-235,76.4,{lanes:3}),Ul(-211,20,76.4,478,{lanes:5}),Ia(83.4,14,-228,138,{lanes:3}),Ia(449,40,-262,162,{lanes:7,light:!0}),Mr(-7.5,85,!1,8),Mr(182,85,!1,8),Mr(-80.6,86,!0,6),Mr(-170,86,!0,8),Mr(-80.6,-82,!0,5),Mr(83.4,-60,!0,5),Mt.add(Le(-155.2,-68,-87.2,68,me(14341579,{roughness:1}),.02)),tt({x:-98.2,z:-44,w:14,d:38,floors:10}),tt({x:-98.2,z:-4,w:14,d:36,floors:10}),tt({x:-98.2,z:34,w:14,d:40,floors:9}),tt({x:-122,z:-44,w:18,d:38,floors:9}),tt({x:-122,z:-4,w:18,d:36,floors:9}),tt({x:-122,z:34,w:18,d:40,floors:8}),tt({x:-146,z:-30,w:14,d:50,floors:10}),tt({x:-146,z:32,w:14,d:44,floors:9}),Mt.add(Le(-138,-149,-6,-93.5,me(14538701,{roughness:1}),.02)),tt({x:-121,z:-104.5,w:28,d:11,floors:10}),tt({x:-88,z:-104.5,w:26,d:11,floors:10}),tt({x:-56,z:-104.5,w:28,d:11,floors:9}),tt({x:-26,z:-104.5,w:22,d:11,floors:9}),tt({x:-112,z:-128,w:36,d:11,floors:10}),tt({x:-72,z:-128,w:30,d:11,floors:10}),tt({x:-34,z:-128,w:32,d:11,floors:9}),tt({x:492,z:-186,w:38,d:18,floors:10}),tt({x:496,z:-144,w:34,d:16,floors:8}),tt({x:490,z:-92,w:36,d:18,floors:11}),tt({x:498,z:-46,w:32,d:16,floors:9}),tt({x:492,z:6,w:38,d:18,floors:10}),tt({x:498,z:52,w:34,d:18,floors:8}),tt({x:172,z:-242,w:62,d:18,floors:10}),tt({x:248,z:-244,w:54,d:18,floors:12}),tt({x:324,z:-242,w:58,d:18,floors:9}),tt({x:392,z:-240,w:48,d:16,floors:8}),Mt.add(Le(-74,105,62,168,me(14472907,{roughness:1}),.02)),tt({x:-44,z:122,w:42,d:13,floors:10}),tt({x:4,z:122,w:34,d:13,floors:10}),tt({x:-41,z:146,w:42,d:13,floors:11}),tt({x:6,z:146,w:34,d:13,floors:10}),yf(),tt({x:130,z:132,w:38,d:16,floors:9}),tt({x:150,z:154,w:30,d:13,floors:8})}var Da=[7311453,8167011,6260568,8692840,6983007],ds={trunk:new at(.18,.3,2.8,7),crownA:new vr(1.85,1),crownB:new gr(1.35,0)};function Tr(r=1,e=0,t=!1){let n=new Qe,i=new de(ds.trunk,N.trunk);i.position.y=1.4,i.castShadow=!t,i.receiveShadow=!0,n.add(i);let s=Da[(Math.round(e)%Da.length+Da.length)%Da.length],a=me(s,{roughness:.95,flatShading:!0}),o=r;return(t?[[0,3.9,0,1],[.7,3.4,.25,.72]]:[[0,4,0,1],[1.05,3.45,.25,.72],[-.85,3.55,-.3,.68],[.15,4.85,-.2,.6]]).forEach(([c,h,u,d],p)=>{let m=p===0?ds.crownA:ds.crownB,_=new de(m,a);_.position.set(c,h,u),_.scale.setScalar(d),_.rotation.set(p*.7,p*1.3,p*.4),_.castShadow=!t,_.receiveShadow=!0,n.add(_)}),n.scale.setScalar(r),n}function tn(r,e,t=1,n=0,i=.05,s=!1){let a=Tr(t,n,s);return a.position.set(r,i,e),Mt.add(a),a}var Na=[14900042,15774783,3832020,5151607,15723231,14121365,7824327,15764549];function uu(r,e=1){let t=new Qe,n=me(r,{roughness:.82}),i=new de(new Jr(.23,.58,4,8),n);i.position.y=.84,i.castShadow=!0,t.add(i);let s=new de(new ts(.19,10,8),N.skin);s.position.y=1.48,s.castShadow=!0,t.add(s);let a=new de(new at(.15,.16,.45,7),me(4082261,{roughness:.9}));return a.position.y=.22,a.castShadow=!0,t.add(a),t.scale.setScalar(e),t}var du=[];function Ef(){let o=Math.PI*30.5,l=59*2+o*2,c=u=>{if(u=(u%l+l)%l,u<59)return[32+30.5,0-29.5+u];if(u-=59,u<o){let p=u/30.5;return[32+Math.cos(p)*30.5,0+29.5+Math.sin(p)*30.5]}if(u-=o,u<59)return[32-30.5,0+29.5-u];u-=59;let d=Math.PI+u/30.5;return[32+Math.cos(d)*30.5,0-29.5+Math.sin(d)*30.5]};[[3,3.3,.86],[50,2.8,.95],[108,3.6,.82],[152,3,.9],[214,3.4,.88],[270,2.7,.94],[318,3.1,.84]].forEach(([u,d,p],m)=>{let _=uu(Na[m%Na.length],p),[f,x]=c(u);_.position.set(f,rt+.18,x);let g=new Qe;g.add(_),Mt.add(g),du.push({holder:g,s:u,speed:d,total:l,scale:p,pointAt:c})})}function Sf(){[[28,-20,.04,.92],[36,-8,.82,1],[24,2,.9,.86],[41,-24,2,.88],[24,35,.4,.95],[30,31.5,2.1,.9],[40,39,.9,.9],[37,33,3,.86],[29,-38,.1,.9],[35,-37.5,2.6,.9],[-36,32,.5,.95],[-41,40,1.8,.9],[-29,36,.2,.88],[-38,48,2.7,.9],[-40,-44,1.1,.9],[-28,-39,.3,.9],[-45,-36,2.2,.86],[-4,69,.4,.9],[3,68.5,2.4,.86],[-13,67,1.2,.92],[-45,-1,.3,.9],[-30,4,2.4,.88],[-11,-48,1,.86],[-5,-46,2.6,.86]].forEach(([e,t,n,i],s)=>{let a=uu(Na[(s+2)%Na.length],i),o=e>5&&e<62&&t>-55&&t<55;a.position.set(e,o?rt+.18:He+.1,t),a.rotation.y=n,Mt.add(a)})}function eu(r){let e=new Qe,t=me(r,{roughness:.45,metalness:.2});te(e,4.1,.72,1.82,t,0,.72,0,!0,!0),te(e,4.25,.18,1.9,me(3028280,{roughness:.5}),0,.42,0,!0,!0);let n=te(e,2.15,.64,1.62,me(3360596,{roughness:.2,metalness:.25}),-.15,1.36,0,!0,!0);te(e,2,.14,1.68,t,-.15,1.72,0,!0,!0);let i=me(2369578,{roughness:.9});for(let s of[-1.3,1.3])for(let a of[-.9,.9]){let o=new de(new at(.33,.33,.22,12),i);o.rotation.x=Math.PI/2,o.position.set(s,.38,a),e.add(o)}return e}var pu=[];function bf(){let r=[15855593,3099236,12863291,10068900,15128248,4215899];[[-75.8,44,Math.PI/2,0],[-75.8,33,Math.PI/2,1],[-75.8,22,Math.PI/2,2],[-84.5,-44,Math.PI/2,3],[-84.5,4,Math.PI/2,4],[24,92,0,1],[35,92,0,5],[-28,92,0,4],[-161.5,16,Math.PI/2,0],[-161.5,-14,Math.PI/2,3]].forEach(([n,i,s,a])=>{let o=eu(r[a]);o.position.set(n,.03,i),o.rotation.y=s,Mt.add(o)}),[{axis:"x",lane:80.8,from:-230,to:200,speed:11.5,color:15855593},{axis:"x",lane:89.2,from:200,to:-230,speed:9.4,color:3822182},{axis:"z",lane:-166,from:-190,to:140,speed:12.5,color:12863291},{axis:"z",lane:-174,from:140,to:-190,speed:10.8,color:14209732}].forEach((n,i)=>{let s=eu(n.color);s.rotation.y=n.axis==="x"?n.to>n.from?0:Math.PI:n.to>n.from?-Math.PI/2:Math.PI/2,Mt.add(s);let a=Math.abs(n.to-n.from);pu.push({car:s,...n,span:a,t:a*(.12+i*.23)})})}function wf(){[-66,-52,-38,-24,-10,4,18,32,46,60].forEach((n,i)=>{tn(-88.9,n,.9+i%3*.06,i,.14,!0),(n<-8||n>2)&&tn(-73.2,n,.82+i%2*.08,i+2,.14,!0)}),[-68,-54,-40,-26,-12,12,26,40,54].forEach((n,i)=>tn(n,76,.88+i%3*.05,i+1,.14,!0)),[-60,-42,-24,12,30,48,66].forEach((n,i)=>tn(n,94.4,.9,i+3,.14,!0));for(let n=108;n<=420;n+=18)n>150&&n<212||tn(n,72,.84+n/18%3*.04,Math.abs(n/9),.14,!0);for(let n=104;n<=430;n+=20)tn(n,94.4,.88,Math.abs(n/10)+2,.14,!0);for(let n=-120;n<=120;n+=22)tn(-156.4,n,1+n/22%2*.08,Math.abs(n/22),.14,!0),tn(-185.4,n+10,1,Math.abs(n/22)+2,.14,!0);for(let n=-60;n<=70;n+=15)tn(n,-92,.92,Math.abs(n/15),.14,!0);for(let n=-186;n<=68;n+=18)tn(92.5,n,.8,Math.abs(n/12),.14,!0);for(let n=-238;n<=72;n+=22)tn(431,n,.88,Math.abs(n/14),.14,!0);for(let n=108;n<=426;n+=20)tn(n,-199.8,.86,Math.abs(n/12),.14,!0)}var Me=new Qe;It.add(Me);var ft=new Qe;ft.position.y=He;function Tf(){let r=wr(Ua),e=new vn(r,{depth:He,bevelEnabled:!0,bevelThickness:.12,bevelSize:.18,bevelSegments:2});e.rotateX(-Math.PI/2);let t=me(15196629,{roughness:.98}),n=me(13879996,{roughness:.96}),i=new de(e,[t,n]);i.position.y=0,i.receiveShadow=!0,i.castShadow=!0,Me.add(i);let s=Ua.map(([m,_])=>new E(m,He+.05,_)),a=new Wt(new et().setFromPoints(s),new Qt({color:16777215,transparent:!0,opacity:.85}));Me.add(a);let o=new Wt(new et().setFromPoints(Ua.map(([m,_])=>new E(m,.08,_))),new Qt({color:16777215,transparent:!0,opacity:.35}));Me.add(o),Me.add(Le(-54.5,-55,-24,-31,N.pavingWarm,He+.025)),Me.add(Le(-54.5,26,-25,55,N.pavingWarm,He+.025)),Me.add(Le(-54.5,-14,-12,10,N.pavingLight,He+.03)),Me.add(Le(-18,55,12,74.4,N.pavingLight,He+.03)),Me.add(Le(-6,62,8,74.4,N.pavingWarm,He+.035)),Me.add(Le(-26,-71.5,-.5,-53,N.paving,He+.025));let l=N.lawn;Me.add(Le(68,-67.5,71.3,68,l,He+.03)),Me.add(Le(-71.3,-74.6,-27,-72,l,He+.03)),Me.add(Le(.5,-74.6,60,-71.5,l,He+.03));let c=me(15854818,{roughness:.96});Me.add(Le(-54.5,-2,-11,2,c,He+.04));let h=me(7317469,{roughness:.95}),u=me(14791004,{roughness:.95}),d=me(13201493,{roughness:.95});[[-41,35,4.2,u],[-30,40,3.2,h],[-39,46,2.4,d],[-35,30,1.8,d],[-42,-43,4,h],[-30,-38,2.6,u]].forEach(([m,_,f,x])=>{let g=new de(new Gn(f,32),x);g.rotation.x=-Math.PI/2,g.position.set(m,He+.055,_),g.receiveShadow=!0,Me.add(g)}),Me.add(Le(-49,1,-40,8.5,me(10272729,{roughness:.95}),He+.05));let p=me(16118248,{roughness:.95});for(let m=0;m<3;m++)Me.add(Le(-48.2+m*2.7,1.3,-47.4+m*2.7,8.2,p,He+.06))}function Af(){let l=new de(Xn(70.9,136.2,11,cs),N.whiteWarm);l.position.set(32.05,He+cs/2,0),l.castShadow=!0,l.receiveShadow=!0,Me.add(l);let c=new de(Xn(70.9+.24,136.2+.24,11,.16),N.pavingLight);c.position.set(32.05,rt-.06,0),c.receiveShadow=!0,Me.add(c);let h=3.25,u=He+2.75,d=(W,C,X,k)=>{let ne=new de(new gt(W,h),Ni(W,1,"teach"));ne.position.set(C,u,X),ne.rotation.y=k,ne.receiveShadow=!0,Me.add(ne)};d(70.9-18,32.05,68.1+.035,0),d(136.2-18,67.5+.035,0,Math.PI/2),d(70.9-16,32.05,-68.1-.035,Math.PI),d(136.2-24,-3.4-.035,0,-Math.PI/2);let p=He+cs*.52;te(Me,70.9+.7,.26,.5,N.white,32.05,p,68.1+.08,!1,!0),te(Me,70.9+.7,.26,.5,N.white,32.05,p,-68.1-.08,!1,!0),te(Me,.5,.26,136.2+.7,N.white,67.5+.08,p,0,!1,!0),te(Me,.5,.26,136.2+.7,N.white,-3.4-.08,p,0,!1,!0);let m=rt+.3,_=[[-47.75,-38.25],[-8.2,6.2],[35.75,45.25]],f=[],x=-68.1;for(let[W,C]of _)f.push([x,W]),x=C;f.push([x,68.1]),te(Me,70.9+.45,.6,.42,N.whiteWarm,32.05,m,68.1+.03,!0,!0),te(Me,70.9+.45,.6,.42,N.whiteWarm,32.05,m,-68.1-.03,!0,!0),te(Me,.42,.6,136.2+.45,N.whiteWarm,67.5+.03,m,0,!0,!0);for(let[W,C]of f)C-W<.5||te(Me,.42,.6,C-W,N.whiteWarm,-3.4-.03,m,(W+C)/2,!0,!0);let g=rt+.6+.95,v=(W,C,X,k)=>{Xt(Me,new E(W,g,C),new E(X,g,k),.045,N.metal,!1),Xt(Me,new E(W,g-.46,C),new E(X,g-.46,k),.032,N.metal,!1);let ne=Math.hypot(X-W,k-C),ue=Math.max(2,Math.round(ne/4.4));for(let G=0;G<=ue;G++){let U=G/ue,V=W+(X-W)*U,D=C+(k-C)*U;Xt(Me,new E(V,rt+.6,D),new E(V,g,D),.038,N.metal,!1)}};v(-3.4+3,68.1+.05,67.5-3,68.1+.05),v(-3.4+3,-68.1-.05,67.5-3,-68.1-.05),v(67.5+.05,-68.1+3,67.5+.05,68.1-3);for(let[W,C]of f)C-W<1.2||v(-3.4-.05,W+.25,-3.4-.05,C-.25);let b=me(9333384,{roughness:.95}),R=me(10977949,{roughness:.95});for(let[W,C,X,k]of[[67.5-1.3,-28,1.1,30],[67.5-1.3,32,1.1,30],[18,-68.1+1.3,22,1.1],[50,-68.1+1.3,18,1.1]])te(Me,X,.56,k,b,W,rt+.3,C,!0,!0),te(Me,X-.16,.08,k-.16,R,W,rt+.61,C,!1,!0);let M=10,A=cs/M,F=.72,P=me(14208700,{roughness:.9}),O=(W,C)=>{for(let k=0;k<M;k++){let ne=rt-(k+1)*A,ue=-3.4-k*F,G=ue-F,U=ne-He;U>.04&&(te(Me,F+.02,U,C,P,(G+ue)/2,He+U/2,W,!0,!0),te(Me,.06,.05,C,N.white,ue-.03,ne-.025,W,!1,!0))}let X=-3.4-M*F;for(let k of[W-C/2-.14,W+C/2+.14]){Xt(Me,new E(X,He+.95,k),new E(-3.4,rt+.95,k),.05,N.metal,!0);for(let ne of[0,.25,.5,.75,1]){let ue=X+(-3.4-X)*ne,G=He+(rt-He)*ne;Xt(Me,new E(ue,G,k),new E(ue,G+.95,k),.04,N.metal,!0)}}Me.add(Le(X-2.4,W-C/2,X,W+C/2,N.pavingWarm,He+.035)),te(Me,.34,.12,C+.5,N.white,-3.4-.15,rt-.02,W,!1,!0)};O(-43,9.5),O(-1,13.5),O(40.5,9.5)}function Rf(){let t={w:68,l:134},n={w:54,l:106},i=wr(An(32,0,t.w,t.l));i.holes.push(hu(An(32,0,n.w,n.l)));let s=new vn(i,{depth:.12,bevelEnabled:!1,curveSegments:6});s.rotateX(-Math.PI/2);let a=new de(s,N.track);a.position.y=rt+.02,a.receiveShadow=!0,Me.add(a);let o=An(32,0,n.w-.2,n.l-.2),l=new vn(wr(o),{depth:.08,bevelEnabled:!1});l.rotateX(-Math.PI/2);let c=new de(l,N.field);c.position.y=rt+.07,c.receiveShadow=!0,Me.add(c);let h=new Qt({color:16777215,transparent:!0,opacity:.62});for(let G of[56.6,59.2,61.8,64.4]){let U=n.l+(G-n.w)*(t.l-n.l)/(t.w-n.w),V=An(32,0,G,U).map(([D,K])=>new E(D,rt+.155,K));Me.add(new Wt(new et().setFromPoints(V),h))}for(let[G,U]of[[t.w,t.l],[n.w,n.l]]){let V=An(32,0,G,U).map(([D,K])=>new E(D,rt+.16,K));Me.add(new Wt(new et().setFromPoints(V),h))}Me.add(Le(32+27.7,12,32+33.2,12.45,N.lineWhite,rt+.168));let u=13,d=51,p=-25.5,m=25.5,_=0;for(let G=p;G<m;G+=3){let U=Math.min(m,G+3);Me.add(Le(u,G,d,U,_%2===0?N.fieldLight:N.fieldDark,rt+.158)),_++}let f=rt+.17,x=.14;Me.add(Le(u,p,d,p+x,N.lineWhite,f)),Me.add(Le(u,m-x,d,m,N.lineWhite,f)),Me.add(Le(u,p,u+x,m,N.lineWhite,f)),Me.add(Le(d-x,p,d,m,N.lineWhite,f));let g=(p+m)/2;Me.add(Le(u,g-x/2,d,g+x/2,N.lineWhite,f));let v=[];for(let G=0;G<48;G++){let U=G/48*Math.PI*2;v.push(new E((u+d)/2+Math.cos(U)*5,f+.005,g+Math.sin(U)*5))}Me.add(new Wt(new et().setFromPoints(v),new Qt({color:16777215,transparent:!0,opacity:.9})));for(let G of[!0,!1]){let U=G?p:m,V=G?1:-1,D=25,K=39,pe=7.2,w=Math.min(U,U+V*pe),T=Math.max(U,U+V*pe);Me.add(Le(D,w,K,w+x,N.lineWhite,f)),Me.add(Le(D,T-x,K,T,N.lineWhite,f)),Me.add(Le(D,w,D+x,T,N.lineWhite,f)),Me.add(Le(K-x,w,K,T,N.lineWhite,f));for(let Z of[29.4,34.6]){let I=new de(new at(.09,.09,2,8),N.white);I.position.set(Z,f+1,G?p+.3:m-.3),I.castShadow=!0,Me.add(I)}let z=new de(new at(.09,.09,5.2,8),N.white);z.rotation.z=Math.PI/2,z.position.set(32,f+2,G?p+.3:m-.3),z.castShadow=!0,Me.add(z)}let b=me(12174546,{roughness:.94}),R=me(7312852,{roughness:.94});Me.add(Le(15.2,28.2,48.8,46.6,b,rt+.158)),Me.add(Le(18,30.4,46,44.4,R,rt+.164));let M=rt+.176,A=32,F=37.4;for(let[G,U,V,D]of[[18,30.4,46,30.54],[18,44.26,46,44.4],[18,30.4,18.14,44.4],[45.86,30.4,46,44.4]])Me.add(Le(G,U,V,D,N.lineWhite,M));Me.add(Le(31.93,30.4,32.07,44.4,N.lineWhite,M));for(let[G,U,V]of[[32,37.4,1.9],[23.3,37.4,1.8],[40.7,37.4,1.8]]){let D=[];for(let K=0;K<32;K++){let pe=K/32*Math.PI*2;D.push(new E(G+Math.cos(pe)*V,M+.005,U+Math.sin(pe)*V))}Me.add(new Wt(new et().setFromPoints(D),new Qt({color:16777215,transparent:!0,opacity:.88})))}for(let G of[-1,1]){let U=A+G*14.3;te(Me,.09,1.15,1.9,N.white,U,M+2.55,F,!0,!0);let V=new de(new _r(.36,.045,8,18),me(15164471,{roughness:.5}));V.rotation.x=Math.PI/2,V.position.set(U-G*.42,M+2.25,F),Me.add(V);let D=new de(new at(.09,.11,2.7,8),N.metal);D.position.set(U+G*.75,M+1.35,F),D.castShadow=!0,Me.add(D),te(Me,.85,.12,.12,N.metal,U+G*.4,M+2.6,F,!0,!0)}let P=new Qe;Me.add(P);let O=rt+.165,W=new de(new Gn(5.4,36),me(14273977,{roughness:.95}));W.rotation.x=-Math.PI/2,W.position.set(32,O+.012,-42),W.receiveShadow=!0,P.add(W);let C=Ui.degToRad,X=me(16052455,{roughness:.9}),k=me(15262164,{roughness:.9}),ne=me(13805431,{roughness:.84});for(let G=0;G<3;G++){let U=5.3+G*.72,V=U+.72,D=.34*(G+1);hs(P,32,-42.6,U,V,C(198),C(342),D,G%2?k:X,O-.02,36),hs(P,32,-42.6,U+.12,U+.52,C(202),C(338),.05,ne,O-.02+D,32,!1,!0)}hs(P,32,-42.6,7.9,9.15,C(192),C(348),.34,N.white,O+2.35,44),hs(P,32,-42.6,8.25,9.05,C(198),C(342),.05,N.whiteWarm,O+2.69,40,!1,!0);for(let G of[206,237,270,303,334]){let U=C(G),V=8.35;Xt(P,new E(32+Math.cos(U)*V,O,-42.6+Math.sin(U)*V),new E(32+Math.cos(U)*V,O+2.35,-42.6+Math.sin(U)*V),.07,N.white)}for(let G of[210,250,290,330]){let U=C(G),V=8.9;Xt(P,new E(32+Math.cos(U)*V,O+.95,-42.6+Math.sin(U)*V),new E(32+Math.cos(U)*V,O+1.85,-42.6+Math.sin(U)*V),.035,N.metal,!1)}let ue=Tr(.62,3,!1);ue.position.set(32,O+.02,-40.6),P.add(ue);for(let G of[19.4,44.6]){te(P,10.6,.42,6.2,N.whiteWarm,G,rt+.26,-33.2,!0,!0),te(P,9.7,.2,5.3,nn,G,rt+.51,-33.2,!1,!0);for(let U=-1;U<=1;U++)te(P,.14,.16,5.4,N.white,G+U*2.4,rt+.6,-33.2,!1,!0);te(P,9.8,.14,.14,N.white,G,rt+.6,-33.2,!1,!0)}P.traverse(G=>{G.isMesh&&(G.userData.infoKey="field")})}function Cf(){[[-66.5,-21.5,1],[-62,-8.5,.9],[-59.5,4.5,.92],[-66.5,2,.86],[-48.5,-5.5,.95],[-27,-7.5,.92],[-25,4.5,.88],[-44.5,-45.5,.88],[-27.5,-48.5,.92],[-35.5,-33,.82],[-46,33.5,.95],[-31,28.5,.85],[-28.5,44.5,.92],[-44.5,48.5,.86],[-16,65.5,.9],[9.5,68.5,.95],[-17,72,.85],[70.4,-42,.86],[70.5,-12,.82],[70.4,22,.86],[70.4,48,.84],[-58,-73.6,.86],[-40,-73.6,.82],[-10,-73.8,.85],[14,-73.5,.8],[34,-73.6,.82],[54,-73.4,.85],[-73.2,28,.9],[-73.1,46,.88],[-73.2,64,.84],[-48,73.3,.82],[-33,73.3,.84],[52,72.6,.82]].forEach(([e,t,n],i)=>{let s=Tr(n,i,!1);s.position.set(e,He+.03,t),Me.add(s)})}var De=null;function Lf(){De=new Qe,De.position.y=He,It.add(De);let r=94,e=402.4,t=-197,n=73.3,i=e-r,s=n-t,a=(r+e)/2,o=(t+n)/2,l=new de(Xn(i,s,12,.9),me(15130837,{roughness:.98}));l.position.set(a,-.45,o),l.receiveShadow=!0,l.castShadow=!0,De.add(l),De.add(Le(r+1.2,t+1.2,e-1.2,n-1.2,N.paving,.02)),De.add(Le(r+2,-196.2,e-2,-192,N.lawn,.03)),De.add(Le(156,46,206,72,N.pavingWarm,.035)),De.add(Le(96.5,-196,108.5,72,N.sidewalk,.03)),De.add(Le(154,-124,202,-2,N.lawn,.045)),De.add(Le(174,-124,180,-2,N.pavingLight,.055));let c=new de(new Gn(11.5,40),N.pavingLight);c.rotation.x=-Math.PI/2,c.position.set(178,.06,-60),c.receiveShadow=!0,De.add(c);let h=new de(new ai(8.8,9.5,40),me(13213816,{roughness:.9}));h.rotation.x=-Math.PI/2,h.position.set(178,.072,-60),De.add(h);for(let J of[-80,-36,8])De.add(Le(204,J-4.5,300,J+4.5,N.paving,.035)),De.add(Le(204,J-1.8,300,J+1.8,N.lawn,.042));let u={x:354,z:-27},d={w:88,l:176},p={w:68,l:136},m=wr(An(u.x,u.z,d.w,d.l));m.holes.push(hu(An(u.x,u.z,p.w,p.l)));let _=new vn(m,{depth:.13,bevelEnabled:!1,curveSegments:8});_.rotateX(-Math.PI/2);let f=new de(_,N.track);f.position.y=.05,f.receiveShadow=!0,De.add(f);let x=new vn(wr(An(u.x,u.z,p.w-.2,p.l-.2)),{depth:.09,bevelEnabled:!1,curveSegments:8});x.rotateX(-Math.PI/2);let g=new de(x,N.field);g.position.y=.09,g.receiveShadow=!0,De.add(g);let v=new Qt({color:16777215,transparent:!0,opacity:.64});for(let J of[70.8,73.6,76.4,79.2,82,84.8]){let fe=p.l+(J-p.w)*(d.l-p.l)/(d.w-p.w),ye=An(u.x,u.z,J,fe).map(([Re,We])=>new E(Re,.19,We));De.add(new Wt(new et().setFromPoints(ye),v))}for(let[J,fe]of[[d.w,d.l],[p.w,p.l]]){let ye=An(u.x,u.z,J,fe).map(([Re,We])=>new E(Re,.192,We));De.add(new Wt(new et().setFromPoints(ye),v))}De.add(Le(u.x-42.6,-8,u.x-37.2,-7.55,N.lineWhite,.195,!1));let b=323,R=385,M=-78,A=22,F=0;for(let J=M;J<A;J+=3.2){let fe=Math.min(A,J+3.2);De.add(Le(b,J,R,fe,F%2?N.fieldDark:N.fieldLight,.18)),F++}let P=.193,O=.16;for(let[J,fe,ye,Re]of[[b,M,R,M+O],[b,A-O,R,A],[b,M,b+O,A],[R-O,M,R,A],[b,(M+A)/2-O/2,R,(M+A)/2+O/2]])De.add(Le(J,fe,ye,Re,N.lineWhite,P));let W=(M+A)/2,C=[];for(let J=0;J<56;J++){let fe=J/56*Math.PI*2;C.push(new E(u.x+Math.cos(fe)*6.6,P+.005,W+Math.sin(fe)*6.6))}De.add(new Wt(new et().setFromPoints(C),new Qt({color:16777215,transparent:!0,opacity:.9})));for(let J of[!0,!1]){let fe=J?M:A,ye=J?1:-1,Re=338,We=370,y=10.5,ce=Math.min(fe,fe+ye*y),be=Math.max(fe,fe+ye*y);for(let[Et,lt,Bi,zi]of[[Re,ce,We,ce+O],[Re,be-O,We,be],[Re,ce,Re+O,be],[We-O,ce,We,be]])De.add(Le(Et,lt,Bi,zi,N.lineWhite,P));let Ae=J?M+.35:A-.35;for(let Et of[350.2,357.8]){let lt=new de(new at(.1,.1,2.3,8),N.white);lt.position.set(Et,P+1.15,Ae),lt.castShadow=!0,De.add(lt)}let nt=new de(new at(.1,.1,7.8,8),N.white);nt.rotation.z=Math.PI/2,nt.position.set(u.x,P+2.3,Ae),nt.castShadow=!0,De.add(nt);for(let Et=0;Et<6;Et++){let lt=350.4+Et*1.44,Bi=Xt(De,new E(lt,P,Ae+ye*1.5),new E(lt,P+2.2,Ae),.025,N.metalLight,!1)}}let X=me(15986404,{roughness:.9}),k=me(15130578,{roughness:.9}),ne=me(13805431,{roughness:.84});for(let J=0;J<4;J++){let fe=309-J*1.45,ye=fe-1.45,Re=(J+1)*.44;te(De,1.45,Re,42,J%2?k:X,(ye+fe)/2,Re/2+.04,-38,!0,!0),te(De,.52,.06,40.6,ne,fe-.38,Re+.07,-38,!0,!0)}let ue=J=>{let fe=_n(Object.assign({key:"middleTeach",overhang:1.05,roofOverhang:1.65,floorH:3.42},J));return De.add(fe),os(fe,J.key||"middleTeach"),fe},G=[-102,-58,-14,30],U=[{x1:204,x2:232,floors:7},{x1:232,x2:258,floors:5},{x1:258,x2:280,floors:4},{x1:280,x2:300,floors:3,floorH:3.7}];G.forEach((J,fe)=>{let ye=J-12,Re=J+12;U.forEach((ce,be)=>{ue({x1:ce.x1,z1:ye,x2:ce.x2,z2:Re,floors:ce.floors,floorH:ce.floorH||3.42,roofGarden:!0,addRoofTrees:be>=2,style:"teach",overhang:1,roofOverhang:1.55})});let We=7*3.42+.55,y=new Qe;y.position.set(216.5,We,J);for(let ce of[-1,1]){let be=new de(new yt(29.5,.38,14.4),N.white);be.position.set(0,.62,ce*3.55),be.rotation.x=-ce*.16,be.castShadow=!0,be.receiveShadow=!0,y.add(be);for(let Ae of[-11,11])Xt(y,new E(Ae,0,ce*1.5),new E(Ae,.55,ce*3.4),.1,N.white,!1)}if(te(y,29,.45,.5,N.white,0,.45,0,!0,!0),y.traverse(ce=>{ce.isMesh&&(ce.userData.infoKey="middleTeach",hi.push(ce))}),De.add(y),fe%2===0&&fe<3){let ce=J+22,be=new de(new yt(10.5,5.2,16),nn);be.position.set(236,4,ce),be.renderOrder=11,De.add(be),te(De,11.2,.4,16.8,N.white,236,6.75,ce,!0,!0),te(De,11.2,.36,16.8,N.white,236,1.35,ce,!0,!0);for(let Ae of[231,241])for(let nt of[ce-8,ce+8])te(De,.42,6.3,.42,N.white,Ae,4.1,nt,!0,!0)}});for(let J of G)for(let fe=0;fe<3;fe++)te(De,20,1.55,.36,N.terracotta,250,fe*3.42+2.35,J+12+.2,!0,!0),te(De,13,1.55,.36,N.terracottaDark,271,fe*3.42+2.35,J+12+.2,!0,!0);ue({key:"middleDorm",x1:218,z1:-190,x2:310,z2:-134,floors:10,floorH:3.3,roofGarden:!0,addRoofTrees:!0,overhang:1,roofOverhang:1.8}),ue({key:"middleDorm",x1:204,z1:-188,x2:220,z2:-142,floors:6,floorH:3.3,roofGarden:!0,addRoofTrees:!1,overhang:1,roofOverhang:1.6});for(let J=0;J<=9;J++){let fe=223+J*9.2;te(De,.55,29.5,.42,N.white,fe,16.5,-133.5,!0,!0)}for(let J=1;J<=9;J++)te(De,86,.5,.4,N.white,264,J*3.3+.2,-133.5,!0,!0);for(let J=0;J<5;J++)te(De,2,27.5,.5,N.terracotta,230+J*16.6,16.2,-133.42,!0,!0);for(let J of[236,256,276,296])te(De,4.4,.95,10.5,me(5992837,{roughness:.35,metalness:.3}),J,34.9,-162,!0,!0);let V=new Qe;De.add(V);let D={x:128,z:-74};[18.2,17.5,16.7,15.9].forEach((J,fe)=>{let ye=new de(new at(J-.35,J,3.45,40),fe%2?me(15327701,{roughness:.88}):N.whiteWarm);ye.position.set(D.x,.3+fe*3.45+1.72,D.z),ye.castShadow=!0,ye.receiveShadow=!0,V.add(ye);let Re=new de(new at(J-.12,J-.12,1.8,40,1,!0),nn);Re.position.set(D.x,.3+fe*3.45+2,D.z),Re.renderOrder=10,V.add(Re);let We=new de(new at(J+.85,J+.85,.32,40),N.slab);We.position.set(D.x,.3+(fe+1)*3.45,D.z),We.castShadow=!0,We.receiveShadow=!0,V.add(We);let y=22;for(let ce=0;ce<y;ce++){let be=ce/y*Math.PI*2+fe*.11;te(V,.42,3.45,.5,N.terracotta,D.x+Math.cos(be)*(J+.05),.3+fe*3.45+1.72,D.z+Math.sin(be)*(J+.05),!0,!0).rotation.y=-be+Math.PI/2}});let pe=new de(new at(15.2,15.5,.28,40),N.slab);pe.position.set(D.x,14.2,D.z),pe.castShadow=!0,pe.receiveShadow=!0,V.add(pe);let w=new de(new at(14.2,14.2,.18,40),N.greenRoof);w.position.set(D.x,14.42,D.z),w.receiveShadow=!0,V.add(w);let T=new de(new Gn(8.2,36),nn);T.rotation.x=-Math.PI/2+.28,T.rotation.z=.2,T.scale.set(1,.72,1),T.position.set(D.x+2.2,14.95,D.z+1.2),T.renderOrder=12,V.add(T);let z=new de(new _r(8.2,.28,10,40),N.white);z.rotation.x=Math.PI/2-.28,z.rotation.z=.2,z.scale.set(1,.72,1),z.position.copy(T.position),V.add(z);for(let J=-2;J<=2;J++)te(V,.22,.22,16.1,N.white,D.x+2.2,14.99+J*.02,D.z+1.2+J*2.1,!1,!1).rotation.y=.2;os(V,"middleDrum");let Z=new Qe;De.add(Z);let I=ue({key:"middleGym",x1:108,z1:6,x2:164,z2:62,floors:2,floorH:6.6,roofGarden:!1,overhang:1,roofOverhang:1.5,roofDeckMat:N.roofDeck}),Q=104,B=168,H=136,j=14,re=18.6,ee=3.2,S=64.8,se=(B-Q)/2,Y=Math.hypot(se,re-j),q=Math.atan2(re-j,se);for(let J of[-1,1]){let fe=new de(new yt(Y,.42,S-ee),N.slab);fe.position.set(H+J*se/2,(j+re)/2+.45,(ee+S)/2),fe.rotation.z=-J*q,fe.castShadow=!0,fe.receiveShadow=!0,Z.add(fe)}let le=te(Z,2.2,.55,S-ee+.4,N.white,H,re+.65,(ee+S)/2,!0,!0);for(let J=0;J<=12;J++){let fe=ee+1.2+J*((S-ee-2.4)/12);for(let ye of[-1,1]){let Re=new de(new yt(Y+.5,.46,.42),N.white);Re.position.set(H+ye*se/2,(j+re)/2+.78,fe),Re.rotation.z=-ye*q,Re.castShadow=!0,Z.add(Re)}}for(let J of[ee-.15,S+.15]){let fe=new si;fe.moveTo(-se,0),fe.lineTo(se,0),fe.lineTo(0,re-j),fe.closePath();let ye=new de(new es(fe),nn);ye.position.set(H,j+.2,J),ye.renderOrder=10,Z.add(ye)}let ve=me(11818806,{roughness:.78}),xe=104.6;for(let J of[14,50])te(Z,1.75,17.2,1.75,ve,xe,8.6,J,!0,!0);te(Z,1.95,2,39.7,ve,xe,17.1,32,!0,!0),te(Z,1.75,14.3,1.3,ve,xe,8.4,32,!0,!0);for(let J=0;J<9;J++)te(Z,.45,.5,34,me(10241835,{roughness:.8}),xe+.1,14+J*.42,32,!0,!0);for(let J=0;J<12;J++)te(Z,.32,12.6,.32,N.terracottaDark,xe+.35,8.1,16.5+J*2.8,!0,!0);for(let J=0;J<3;J++)te(Z,2.4,.3,38,N.whiteWarm,xe-2.2-J*2.3,.85-J*.28,32,!0,!0);os(Z,"middleGym");let ge=new Qe;De.add(ge),te(ge,24,.55,13.2,N.white,182,.5,60.5,!0,!0),te(ge,22.4,.22,11.8,nn,182,.86,60.5,!1,!0);for(let J=-4;J<=4;J++)te(ge,.18,.2,12.2,N.white,182+J*2.75,.94,60.5,!1,!0);for(let J=-2;J<=2;J++)te(ge,22.8,.2,.18,N.white,182,.94,60.5+J*2.85,!1,!0);hs(ge,181,75.5,19.5,24,Ui.degToRad(232),Ui.degToRad(308),.48,N.white,7.35,40);for(let J of[238,252,270,288,302]){let fe=Ui.degToRad(J),ye=21.7;Xt(ge,new E(181+Math.cos(fe)*ye,.2,75.5+Math.sin(fe)*ye),new E(181+Math.cos(fe)*ye,7.35,75.5+Math.sin(fe)*ye),.24,N.white)}let Ce=new de(new yt(23.5,5.8,6.2),nn);Ce.position.set(182,3.2,52),Ce.renderOrder=11,ge.add(Ce),te(ge,24.6,.42,7,N.white,182,6.25,52,!0,!0);for(let J=-5;J<=5;J++)te(ge,.18,5.9,.22,N.white,182+J*2.25,3.2,55.15,!1,!1);te(ge,1,1,22,N.white,158,.5,60,!0,!0),te(ge,1,1,22,N.white,206,.5,60,!0,!0);for(let J=0;J<5;J++)te(ge,32-J*1.6,.19,1,N.sidewalk,182,.78-J*.19,68+J*1,!1,!0);let Se=Fi(1024,160,(J,fe,ye)=>{J.fillStyle="#F5F2EB",J.fillRect(0,0,fe,ye),J.fillStyle="#4C5B52",J.textAlign="center",J.textBaseline="middle",J.font='700 62px "Noto Serif SC","Songti SC",serif',J.fillText("\u6210\u90FD\u5E02\u4E03\u4E2D\u80B2\u624D\u5B66\u6821\u767D\u9E6D\u6E7E\u6821\u533A\uFF08\u4E2D\u5B66\u90E8\uFF09",fe/2,ye/2+4),J.fillStyle="#B45736",J.fillRect(fe*.31,ye-22,fe*.38,6)}),we=new de(new gt(15.2,2.1),new Tn({map:Se,roughness:.72}));we.position.set(182,2.15,72.25),ge.add(we),te(ge,16,2.55,.6,N.whiteWarm,182,1.25,72.1,!0,!0),os(ge,"middleGate");let Ie=new Qe;De.add(Ie);let ot=[[146,6.4,-68],[163,6.8,-55],[180,7.1,-64],[197,7.4,-52],[207,7.7,-44]];for(let J=0;J<ot.length-1;J++){let fe=ot[J],ye=ot[J+1],Re=ye[0]-fe[0],We=ye[2]-fe[2],y=Math.hypot(Re,We)+1.2,ce=new de(new yt(y,.36,3.6),N.white);ce.position.set((fe[0]+ye[0])/2,(fe[1]+ye[1])/2,(fe[2]+ye[2])/2),ce.rotation.y=-Math.atan2(We,Re),ce.castShadow=!0,ce.receiveShadow=!0,Ie.add(ce),new de(new yt(y,.9,.12),nn).position.set((fe[0]+ye[0])/2,(fe[1]+ye[1])/2+.55,(fe[2]+ye[2])/2);for(let Ae of[-1,1]){let nt=new de(new yt(y,.85,.1),nn);nt.position.set((fe[0]+ye[0])/2-Math.sin(ce.rotation.y)*Ae*1.72,(fe[1]+ye[1])/2+.55,(fe[2]+ye[2])/2-Math.cos(ce.rotation.y)*Ae*1.72),nt.rotation.y=ce.rotation.y,nt.renderOrder=11,Ie.add(nt)}}for(let[J,fe]of[[162,-57],[180,-60],[197,-51]])te(Ie,.7,6.7,.7,N.white,J,3.35,fe,!0,!0);os(Ie,"middleBridge");let Te=me(14852925,{roughness:.72}),Oe=me(14209734,{roughness:.8}),Be=(J,fe,ye,Re,We)=>{let y=new Qe;y.position.set(J,0,fe),De.add(y),te(y,1,ye,1,Te,0,ye/2,0,!0,!0);for(let be=6;be<ye;be+=6)te(y,1.25,.35,1.25,Oe,0,be,0,!1,!0);te(y,Re,.62,.72,Te,Re/2-2.2,ye+.7,0,!0,!0),te(y,7.6,.74,.86,Te,-5,ye+.7,0,!0,!0),te(y,2.8,1.7,2,me(13617338,{roughness:.85}),-6.4,ye-.35,0,!0,!0),te(y,1.75,1.75,1.75,me(16052712,{roughness:.8}),1.5,ye-.35,0,!0,!0),Xt(y,new E(0,ye+3.8,0),new E(Re*.72,ye+1,0),.085,Oe,!1),Xt(y,new E(0,ye+3.8,0),new E(-7.5,ye+1,0),.08,Oe,!1);let ce=Re*.62;return Xt(y,new E(ce,ye+.45,0),new E(ce,ye-8.5,0),.055,Oe,!1),te(y,1.1,.95,.95,Te,ce,ye-8.8,0,!0,!0),y.rotation.y=We,y};Be(330,50,43,32,Math.PI*.96),Be(262,-120,46,33,Math.PI*1.04),[[99.5,-170,.9],[99,-132,.95],[99.2,-104,.86],[99,-44,.9],[99.2,-14,.86],[99.5,4,.82],[160,-110,1],[190,-112,1.05],[162,-88,.95],[194,-86,1],[162,-40,.95],[196,-34,1],[164,-12,.92],[194,-10,.96],[168,-62,1.05],[188,-64,1.02],[212,-80,.9],[288,-80,.95],[212,-36,.88],[288,-36,.92],[212,8,.86],[288,8,.9],[206,-128,.92],[312,-128,.95],[330,-150,1],[330,-180,.95],[250,-195,.95],[290,-195,.9],[150,56,.9],[150,66,.86],[212,58,.88],[214,68,.86],[398,-128,.9],[380,-122,.85],[394,66,.85]].forEach(([J,fe,ye],Re)=>{let We=Tr(ye,Re+3,!1);We.position.set(J,.05,fe),De.add(We)})}function _n(r){let{x1:e,z1:t,x2:n,z2:i,floors:s,floorH:a=sf,style:o="teach",key:l,roofGarden:c=!1,overhang:h=1.3,roofOverhang:u=2.5,ribbedSouthX:d=null,ribbedSouthZ:p=null,gateWing:m=!1,roofDeckMat:_=null,addRoofTrees:f=c}=r,x=Math.abs(n-e),g=Math.abs(i-t),v=(e+n)/2,b=(t+i)/2,R=s*a,M=new Qe;M.position.set(v,0,b);let A=R-.2,F=[Ni(g,s,o),Ni(g,s,o),N.roof,N.roof,Ni(x,s,o),Ni(x,s,o)],P=new de(new yt(x-.5,A,g-.5),F);P.position.y=.22+A/2,P.castShadow=!0,P.receiveShadow=!0,P.userData.infoKey=l,M.add(P);let O=new de(Xn(x+.9,g+.9,1,.5),N.whiteWarm);O.position.y=.25,O.castShadow=!0,O.receiveShadow=!0,M.add(O);let W=Xn(x+h*2,g+h*2,Math.min(1.35,Math.min(x,g)*.13),.46);for(let U=1;U<s;U++){let V=new de(W,N.slab);V.position.y=U*a,V.castShadow=!0,V.receiveShadow=!0,M.add(V)}for(let U of[-1,1])for(let V of[-1,1]){let D=te(M,.58,R+.1,.58,N.white,U*(x/2-.32),(R+.1)/2+.15,V*(g/2-.32),!0,!0)}let C=Xn(x+u*2,g+u*2,Math.min(2.1,Math.min(x,g)*.17),.64),X=new de(C,N.slab);X.position.y=R+.2,X.castShadow=!0,X.receiveShadow=!0,M.add(X);let k=x-1.5,ne=g-1.5,ue=c?N.greenRoof:_||N.roofDeck,G=te(M,k,.16,ne,ue,0,R+.6,0,!1,!0);if(c){te(M,1.8,.04,ne-2.4,N.pavingLight,-k*.18,R+.7,0,!1,!0),te(M,k-2.8,.04,1.6,N.pavingLight,0,R+.7,ne*.18,!1,!0),f&&[[k*.25,-ne*.22,.46],[-k*.25,ne*.24,.42],[k*.26,ne*.18,.38]].forEach(([V,D,K],pe)=>{let w=Tr(K,pe+2,!1);w.position.set(V,R+.68,D),M.add(w)});for(let[U,V]of[[k*.26,-ne*.22],[-k*.26,ne*.24]])te(M,2.6,.32,2.6,N.whiteWarm,U,R+.82,V,!0,!0);te(M,2.8,.25,1.8,nn,k*.08,R+.8,-ne*.36,!1,!0)}else te(M,2.9,.42,1.8,nn,x*.14,R+.88,-g*.2,!1,!0),te(M,3.4,.9,2.2,N.roofDeckDark,-x*.2,R+1.12,g*.16,!0,!0),te(M,1.3,.55,1.3,N.concrete,x*.15,R+.94,g*.22,!0,!0);if(d){let[U,V]=d,D=U-v,K=V-v,pe=K-D,w=(D+K)/2,T=g/2+u-.22;for(let z=0;z<s;z++)for(let Z of[.56,.8,1.04])te(M,pe,.065,.26,N.white,w,z*a+Z,g/2+.28,!1,!0);for(let z=0;z<s;z++)for(let Z of[.56,.8,1.04])te(M,.26,.065,10.5,N.white,x/2+.28,z*a+Z,g/2-5.6,!1,!0);for(let z of[U+1.8,V-2.4])te(M,2,s*a-1.8,.26,N.terracotta,z-v,(s*a-1.8)/2+1.2,g/2+.12,!0,!0)}return M.traverse(U=>{U.isMesh&&(U.userData.infoKey=l)}),M}function Pf(){ft.add(_n({x1:-26.5,z1:-71.5,x2:-.5,z2:-53,floors:1,floorH:4.72,key:"library",roofGarden:!1,roofOverhang:1.9,overhang:1,roofDeckMat:N.roofDeck}));let t=new Qe;t.position.set(-13.5,0,-62);let n=new de(Xn(26.2,19.2,2.4,.5),N.slab);n.position.y=4.82,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let i=12.4,s=22.2,a=15,o=5.08,l=new at(.38,.42,4.72,18);for(let f of[-9.6,-5,0,5,9.6]){let x=new de(l,N.white);x.position.set(f,2.36,a/2-.9),x.castShadow=!0,x.receiveShadow=!0,t.add(x)}for(let[f,x]of[[-9.4,-5.4],[5.4,9.4]]){let g=new E(f,.35,a/2-.75),v=new E((f+x)/2+(x-f)*.1,4.65,a/2-.75),b=v.clone().sub(g),R=b.length(),M=new de(new at(.14,.14,R,10),N.white);M.position.copy(g.clone().add(v).multiplyScalar(.5)),M.quaternion.setFromUnitVectors(new E(0,1,0),b.normalize()),M.castShadow=!0,t.add(M)}let c=new de(new yt(s,i,a),lf);c.position.set(0,o+i/2,0),c.renderOrder=12,t.add(c),[5.15,9.2,13.2,17.15].forEach(f=>te(t,s-.8,.22,a-.8,N.white,0,f,0,!1,!0)),te(t,4.6,11.7,5.6,N.wood,-7.4,11.4,1.4,!0,!0),te(t,.26,11.7,5.6,N.woodDark,-4.98,11.4,1.4,!0,!0);let u=[4091312,13133894,7179354,14922570,6000298],d=0;for(let f of[5.45,9.5,13.5])for(let x of[-5.4,-2.2,2.6,5.2])te(t,.32,2.3,1.6+d%2*.4,me(u[d%u.length],{roughness:.8}),-3.2+d%2*1,f+1.2,x,!1,!0),d++;for(let f=0;f<7;f++)te(t,2.3,.3,.72,N.white,1.4,5.6+f*.42,-5.8+f*.8,!1,!0);te(t,2.3,.28,5.2,N.white,1.4,9.2,-2.3,!0,!0);let p=N.white;for(let f=-5;f<=5;f++){let x=f*2.16;for(let g of[a/2+.12,-a/2-.12])te(t,.15,i+.1,.18,p,x,o+i/2,g,!1,!1)}for(let f=-3;f<=3;f++){let x=f*2.1;for(let g of[s/2+.12,-s/2-.12])te(t,.18,i+.1,.15,p,g,o+i/2,x,!1,!1)}for(let f of[5.2,8.6,12,15.4,17.4]){for(let x of[a/2+.14,-a/2-.14])te(t,s+.4,.15,.2,p,0,f,x,!1,!1);for(let x of[s/2+.14,-s/2-.14])te(t,.2,.15,a+.4,p,x,f,0,!1,!1)}for(let f of[-1,1])for(let x of[-1,1])te(t,.4,i+.4,.4,N.white,f*s/2,o+i/2,x*a/2,!0,!0);for(let f=-6.6;f<=6.9;f+=1.7)te(t,.42,i+.3,.55,N.terracotta,s/2+.52,o+i/2,f,!0,!0);for(let f=7;f<=11;f+=1)te(t,.4,i+.3,.55,N.terracotta,f,o+i/2,a/2+.5,!0,!0);te(t,.52,.36,a+.2,N.terracottaDark,s/2+.52,o+i+.15,0,!0,!0);let m=new de(Xn(26,18.8,2.3,.62),N.slab);m.position.set(0,17.78,0),m.castShadow=!0,m.receiveShadow=!0,t.add(m),te(t,19.2,.16,14.2,N.greenRoof,0,18.16,0,!1,!0),te(t,1.5,.04,12.6,N.pavingLight,-1.2,18.26,0,!1,!0),te(t,15.6,.04,1.4,N.pavingLight,0,18.26,3.2,!1,!0),[[-7,-4.2,.5],[5.2,-4.4,.46],[5.6,4,.46]].forEach(([f,x,g],v)=>{let b=Tr(g,v+1,!1);b.position.set(f,18.23,x),t.add(b)}),te(t,4.4,.42,2,N.whiteWarm,4.6,18.44,4.8,!0,!0);let _=new de(new gt(9.8,2.7),vf);_.position.set(-1.6,13.85,a/2+.23),_.renderOrder=15,t.add(_);for(let f=0;f<7;f++){let x=4.55-f*.62;te(t,7.2,x,.78,N.white,-4.6,x/2,a/2+2+f*.8,!0,!0)}for(let f of[-1,1])te(t,.32,.95,6.2,N.white,-4.6+f*3.7,1.85,a/2+4.6,!0,!0);t.traverse(f=>{f.isMesh&&(f.userData.infoKey="library",hi.push(f))}),ft.add(t)}function If(){let r=new Qe,e=new de(Xn(16.8,8.6,2.5,.86),N.slab);e.position.set(-1,7.45,62.4),e.castShadow=!0,e.receiveShadow=!0,r.add(e);let t=new de(new gt(15.8,7.9),N.woodSoffit);t.rotation.x=Math.PI/2,t.position.set(-1,7.015,62.4),r.add(t);for(let l=58.9;l<=65.9;l+=.46)te(r,15.7,.075,.075,N.woodSoffitDark,-1,6.97,l,!1,!1);te(r,16.2,.16,.2,N.white,-1,7.4,66.66,!1,!0),te(r,.2,.16,7.8,N.white,-9.28,7.4,62.4,!1,!0);let n=new de(new at(2.05,2.05,7.05,40),N.white);n.position.set(-6,3.525,63.35),n.castShadow=!0,n.receiveShadow=!0,r.add(n);let i=new de(new at(2.16,2.16,.22,40),N.slab);i.position.set(-6,7,63.35),r.add(i);for(let l=-1.1;l<=1.1;l+=.55)te(r,.035,6.2,.04,me(13617339,{roughness:.9}),-6+l,3.4,65.38,!1,!1);let s=new de(new gt(1.28,4.1),gf);s.position.set(-6,4.02,65.48),r.add(s);let a=new de(new gt(2,.5),mf);a.position.set(3.8,7.45,66.78),r.add(a);let o=N.metal;for(let l=.8;l<=6.2;l+=.38)te(r,.075,1.65,.075,o,l,1.02,66.55,!0,!0);te(r,5.8,.1,.1,o,3.5,1.84,66.55,!0,!0),te(r,5.8,.1,.1,o,3.5,.2,66.55,!0,!0),te(r,.38,1.95,.4,o,6.42,1,66.55,!0,!0),te(r,.38,1.95,.4,o,.6,1,66.55,!0,!0),te(r,3.2,.62,1.1,N.whiteWarm,-15,.31,68,!0,!0),te(r,3,.55,.9,N.greenRoof,-15,.66,68,!1,!0),te(r,3.6,.62,1.1,N.whiteWarm,9.5,.31,69,!0,!0),te(r,3.4,.55,.9,N.greenRoof,9.5,.66,69,!1,!0),r.traverse(l=>{l.isMesh&&(l.userData.infoKey="gate",hi.push(l))}),ft.add(r)}function Df(r=1,e=0){let t=new Qe,n=new de(new at(.16,.28,2.7,7),N.trunk);n.position.y=1.35,n.castShadow=!0,t.add(n);let i=[me(15185348,{roughness:.95,flatShading:!0}),me(14525367,{roughness:.95,flatShading:!0})];return[[0,3.9,0,1.05],[.9,3.45,.2,.78],[-.8,3.5,-.25,.72],[.1,4.7,-.15,.62]].forEach(([a,o,l,c],h)=>{let u=new de(h===0?ds.crownA:ds.crownB,i[h%2]);u.position.set(a,o,l),u.scale.setScalar(c),u.rotation.set(h*.7,h*1.3,h*.4),u.castShadow=!0,u.receiveShadow=!0,t.add(u)}),t.scale.setScalar(r),t}function Uf(){It.add(ft),ft.add(_n({x1:-70.5,z1:-72,x2:-54.5,z2:-14,floors:5,key:"north",roofGarden:!0,overhang:1.35,roofOverhang:2.5})),ft.add(_n({x1:-54.5,z1:-72,x2:-16,z2:-55,floors:4,key:"north",roofGarden:!0,overhang:1.3,roofOverhang:2.5})),ft.add(_n({x1:-54.5,z1:-31,x2:-16,z2:-14,floors:4,key:"north",roofGarden:!0,overhang:1.3,roofOverhang:2.5})),ft.add(_n({x1:-24,z1:-55,x2:-16,z2:-31,floors:4,key:"north",roofGarden:!0,overhang:1.25,roofOverhang:2.2}));for(let n of[-40,-28])te(ft,3.4,12.2,.5,N.terracotta,n,6.6,-72+.3,!0,!0);Pf(),ft.add(_n({x1:-70.5,z1:-14,x2:-56,z2:10,floors:2,floorH:4.05,key:"link",roofGarden:!0,overhang:1.2,roofOverhang:2.1,addRoofTrees:!1}));let r=new Qe;te(r,5.2,.34,25,N.white,-36,4.55,-2,!0,!0),te(r,5.2,.3,25,N.white,-36,7.75,-2,!0,!0);let e=new de(new yt(4.8,2.7,24.2),nn);e.position.set(-36,6.15,-2),e.renderOrder=11,r.add(e);for(let n of[-13.8,9.8])for(let i of[-38.2,-33.8])te(r,.16,2.8,.16,N.white,i,6.15,n,!1,!1);for(let n=-10;n<=8;n+=3)te(r,5,.12,.12,N.white,-36,7.92,n,!1,!1);r.traverse(n=>{n.isMesh&&(n.userData.infoKey="link",hi.push(n))}),ft.add(r),ft.add(_n({x1:-70.5,z1:10,x2:-54.5,z2:72,floors:5,key:"south",roofGarden:!0,overhang:1.35,roofOverhang:2.5})),ft.add(_n({x1:-54.5,z1:10,x2:-16,z2:26,floors:4,key:"south",roofGarden:!0,overhang:1.3,roofOverhang:2.5})),ft.add(_n({x1:-54.5,z1:55,x2:-18,z2:72,floors:5,key:"south",roofGarden:!0,overhang:1.35,roofOverhang:2.6,ribbedSouthX:[-54,-20]})),ft.add(_n({x1:-25,z1:26,x2:-17,z2:55,floors:4,key:"south",roofGarden:!0,overhang:1.25,roofOverhang:2.2})),If(),[[-41.5,-43.5,.95],[-29.5,-47,.88],[-34.5,-36,.8],[-42.5,35,.98],[-30.5,31,.88],[-34,45.5,.95],[-45.5,46,.82],[-49,-6.5,.86],[-25,-8,.92],[-24,5,.86]].forEach(([n,i,s],a)=>{let o=Df(s,a);o.position.set(n,.06,i),ft.add(o)})}function Nf(){for(let t=0;t<3;t++)te(Me,11.2,.3,.9,N.sidewalk,1,He-.15-t*.28,74.25+t*.85,!1,!0);for(let t=0;t<3;t++)te(Me,.85,.3,10,N.sidewalk,-71.7-t*.82,He-.15-t*.28,-16,!1,!0);te(Me,10,1.25,.45,N.whiteWarm,-19.5,He+.625,73,!0,!0),te(Me,10,1.25,.45,N.whiteWarm,21,He+.625,73,!0,!0),te(Me,8.6,1.7,.55,N.white,15,He+.85,72,!0,!0),te(Me,7.6,.34,.6,N.terracotta,15,He+1.52,72.02,!0,!0);let r=Fi(1024,160,(t,n,i)=>{t.fillStyle="#F5F2EB",t.fillRect(0,0,n,i),t.fillStyle="#24342D",t.textAlign="center",t.textBaseline="middle",t.font='700 74px "Noto Serif SC","Songti SC",serif',t.fillText("\u6210\u90FD\u5E08\u8303\u9644\u5C5E\u5C0F\u5B66\u767D\u9E6D\u6E7E\u6821\u533A",n/2,i/2+4)}),e=new de(new gt(7.4,1.15),new Tn({map:r,roughness:.7}));e.position.set(15,He+.86,72.31),Me.add(e)}var fu=[{key:"north",label:"\u5317\u9662\u6559\u5B66\u697C\uFF08\u65E5\u5B57\u5F62\uFF09",pos:[-42,20.6,-41]},{key:"library",label:"\u56FE\u4E66\u9986 \xB7 \u73BB\u7483\u76D2\u5B50",pos:[-13.5,19.8,-62]},{key:"south",label:"\u5357\u9662\u6559\u5B66\u697C\uFF08\u65E5\u5B57\u5F62\uFF09",pos:[-40,20.6,40]},{key:"gate",label:"\u6821\u95E8 \xB7 \u6CF0\u5409\u8DEF 216 \u53F7",pos:[-4,8.7,67],extra:"gate-label"},{key:"field",label:"\u4E8C\u5C42\u64CD\u573A \xB7 \u84DD\u8272\u8DD1\u9053",pos:[32,9.6,6]},{key:"field",label:"\u5317 D \u533A \xB7 \u767D\u8272\u5F27\u5F62\u4E0B\u6C89\u5C0F\u9662",pos:[32,8.9,-43.5],minor:!0},{key:"field",label:"\u5357 D \u533A \xB7 \u7BEE\u7403\u573A",pos:[32,7.6,37.5],minor:!0},{key:"roof",label:"\u5C4B\u9876\u82B1\u56ED",pos:[-42,14.8,-63.5],minor:!0},{key:"link",label:"\u4E2D\u592E\u8FDE\u6865\u4E0E\u5EAD\u9662",pos:[-36,9,-2],minor:!0},{key:"middle",label:"\u4E2D\u5B66\u90E8 \xB7 \u5728\u5EFA\uFF08\u65B9\u6848\u9884\u89C8\uFF09",pos:[318,30,-82],campus:"middle",noOcclude:!0,extra:"mid-label"},{key:"middleTeach",label:"4 \u6761\u4E1C\u897F\u5411\u9000\u53F0\u6559\u5B66\u697C",pos:[222,27,-58],campus:"middle",noOcclude:!0,minor:!0},{key:"middleField",label:"400m \u5927\u64CD\u573A \xB7 \u8DB3\u7403\u573A",pos:[354,10,-27],campus:"middle",noOcclude:!0,minor:!0},{key:"middleDorm",label:"\u5B66\u751F\u5BBF\u820D / \u7EFC\u5408\u697C \xB7 \u7EA6 10F",pos:[264,42,-160],campus:"middle",noOcclude:!0,minor:!0},{key:"middleGym",label:"\u4F53\u80B2\u9986 / \u6E38\u6CF3\u9986",pos:[124,21.5,34],campus:"middle",noOcclude:!0,minor:!0},{key:"middleDrum",label:"\u5706\u5385 \xB7 \u79D1\u5B66\u827A\u672F\u9986\uFF08\u63A8\u6D4B\uFF09",pos:[128,20,-74],campus:"middle",noOcclude:!0,minor:!0},{key:"middleGate",label:"\u5357\u5165\u53E3 \xB7 \u91C7\u5149\u9876\u4E0E\u5F27\u5F62\u96E8\u68DA",pos:[182,10.2,56],campus:"middle",noOcclude:!0,minor:!0},{key:"middleBridge",label:"\u767D\u8272\u66F2\u7EBF\u8FDE\u6865",pos:[180,10.4,-58],campus:"middle",noOcclude:!0,minor:!0},{map:!0,cls:"road-label",label:"\u56FD\u6052\u8857",pos:[-80.6,1.2,-12]},{map:!0,cls:"road-label",label:"\u6CF0\u5409\u8DEF",pos:[25,1.2,86.2]},{map:!0,cls:"road-label",label:"\u56FD\u7EF4\u8857",pos:[-170,1.2,31]},{map:!0,cls:"road-label",label:"\u4E24\u6821\u4E4B\u95F4\u89C4\u5212\u8DEF",pos:[83.4,1.2,-46]},{map:!0,cls:"road-label",label:"\u9526\u9633\u5927\u9053\uFF08\u4E1C\u4FA7 54m\uFF09",pos:[449,1.2,-96]},{map:!0,cls:"road-label",label:"\u5317\u4FA7 20m \u89C4\u5212\u8DEF",pos:[248,1.2,-211]},{map:!0,cls:"context-label",label:"\u897F\u6D3E\u4EA4\u5B50\uFF08\u5317\u9762\u9694\u8DEF\uFF09",pos:[-72,35,-116]},{map:!0,cls:"context-label",label:"\u4EA4\u5B50\u5CEF\u8403\uFF08\u897F\u4FA7\u7D27\u90BB\uFF09",pos:[-104,35,16]},{map:!0,cls:"context-label grove-label",label:"\u751F\u7814\u6240 \xB7 \u4E00\u7247\u7EFF\u6797\uFF08\u897F\u5317\uFF09",pos:[-252,17,-100]}],zl={overview:{kicker:"\u6821\u56ED\u6982\u89C8 \xB7 OVERVIEW",title:'\u5C0F\u5B66\u90E8\u5DF2\u6295\u7528\uFF0C<br>\u4E1C\u4FA7\u4E2D\u5B66\u90E8\u505A <span class="thin">\u65B9\u6848\u9884\u89C8</span>',desc:"\u8FD9\u91CC\u662F\u6210\u90FD\u5E02\u4E03\u4E2D\u80B2\u624D\u5B66\u6821\u767D\u9E6D\u6E7E\u6821\u533A\uFF08K15\uFF09\uFF1A\u897F\u4FA7<b>\u5C0F\u5B66\u90E8</b>\uFF08\u6210\u90FD\u5E08\u8303\u9644\u5C5E\u5C0F\u5B66\u767D\u9E6D\u6E7E\u6821\u533A\uFF092026 \u5E74 9 \u6708\u5DF2\u6295\u7528\uFF0C<b>\u84DD\u8272\u64CD\u573A\u6574\u4F53\u62AC\u5347\u5728\u4E8C\u5C42\u5E73\u53F0</b>\u4E0A\uFF1B\u4E1C\u4FA7<b>\u4E2D\u5B66\u90E8</b>\u8FD8\u5728\u65BD\u5DE5\uFF0C\u6309\u7528\u5730\u6761\u4EF6\u56FE\u3001\u5B98\u65B9\u6548\u679C\u56FE\u3001K15 \u9E1F\u77B0\u56FE\u548C 2026 \u536B\u661F\u5F71\u50CF\u505A\u6210 3D \u65B9\u6848\u9884\u89C8\u3002\u672C\u8F6E\u53C8\u8865\u4E86\u8BBE\u8BA1\u65B9\u57FA\u51C6\u65B9\u4E2D\u65B9\u6848\u3001\u65BD\u5DE5\u822A\u62CD\u4E0E 2026 \u4E13\u9879\u503A\u7B49\u516C\u5F00\u8D44\u6599\uFF0C\u628A\u4E2D\u5B66\u5730\u5757\u6DF1\u5EA6\u30014 \u6761\u4E1C\u897F\u5411\u9000\u53F0\u6559\u5B66\u697C\u3001400m \u8DD1\u9053\u3001\u5317\u4FA7\u9AD8\u5C42\u548C\u5C0F\u5B66\u4E24\u680B\u65E5\u5B57\u5F62\u6559\u5B66\u697C\u4E00\u8D77\u91CD\u65B0\u6821\u51C6\u3002",stats:[["2F","\u5C0F\u5B66\u64CD\u573A \xB7 \u4E8C\u5C42\u5E73\u53F0"],["30.3<small> \u4EA9</small>","\u5C0F\u5B66\u90E8\u51C0\u7528\u5730"],["308 \xD7 274<small> m</small>","\u4E2D\u5B66\u90E8\u5730\u5757\uFF08\u7528\u5730\u6761\u4EF6\u56FE\uFF09"],["\u5728\u5EFA","\u4E2D\u5B66\u90E8 \xB7 \u65B9\u6848\u9884\u89C8"]],chips:["\u5C0F\u5B66\u90E8\u5DF2\u6295\u7528","\u4E2D\u5B66\u90E8\u5728\u5EFA","\u64CD\u573A\u5728\u4E8C\u5C42","\u65B9\u6848\u9884\u89C8 \u2260 \u7AE3\u5DE5\u56FE"],note:"\u65B9\u4F4D\uFF08\u4E0A\u5317\u4E0B\u5357\uFF09\uFF1A\u897F\u4FA7\u7D27\u90BB\u4EA4\u5B50\u5CEF\u8403\uFF0C\u5317\u9762\u9694\u8DEF\u897F\u6D3E\u4EA4\u5B50\uFF0C\u897F\u5317\u8FDC\u5904\u7EFF\u6797\u4E3A\u751F\u7814\u6240\u3002\u70B9\u201C07 \u4E2D\u5B66\u90E8\u201D\u8FDB\u5165\u4E1C\u4FA7\u4E2D\u5B66\u90E8\u9884\u89C8\uFF1B\u70B9\u5BFC\u822A\u201C\u5EFA\u6A21\u6750\u6599\u201D\u53EF\u9010\u5F20\u7FFB\u770B\u4E24\u8F6E\u6536\u96C6\u7684\u5B98\u65B9\u6548\u679C\u56FE\u3001\u7528\u5730\u6761\u4EF6\u56FE\u3001\u822A\u62CD\u4E0E\u536B\u661F\u4F9D\u636E\u3002",noteType:"blue"},north:{kicker:"\u5317\u9662 \xB7 \u6559\u5B66\u7EC4\u56E2",title:"\u5317\u9662\uFF0C<br>\u56DB\u8FB9\u5C01\u53E3\u7684 <em>\u65E5\u5B57\u6559\u5B66\u697C</em>",desc:"\u5317\u9662\u4E0D\u662F\u5F00\u53E3\u671D\u64CD\u573A\u7684 C \u5B57\u697C\uFF0C\u800C\u662F\u897F\u4FA7 5 \u5C42\u4E3B\u697C + \u5317\u3001\u5357\u3001\u4E1C\u4E09\u9762 4 \u5C42\u7FFC\u697C\u56F4\u6210\u7684 <b>\u65E5\u5B57\u5F62\uFF08\u5B8C\u6574\u56DE\u5B57\u5185\u9662\uFF09</b>\uFF1A<b>\u9760\u8FD1\u64CD\u573A\u7684\u4E1C\u4FA7\u540C\u6837\u5C01\u53E3</b>\uFF0C\u5185\u9662\u7EA6 30\xD724m\uFF0C\u79CD\u7740\u6548\u679C\u56FE\u91CC\u6807\u5FD7\u6027\u7684\u7C89\u82B1\u6811\u3002\u767D\u8272\u6C34\u5E73\u6311\u677F\u3001\u9676\u571F\u8272\u7A97\u5957\u548C\u5C4B\u9876\u82B1\u56ED\u6CBF\u7ACB\u9762\u5C55\u5F00\uFF1B\u4E1C\u7FFC\u5916\u4FA7\u7559\u51FA\u5BBD\u9636\u68AF\uFF0C\u76F4\u4E0A\u4E8C\u5C42\u64CD\u573A\u3002",stats:[["5F","\u897F\u4FA7\u6CBF\u56FD\u6052\u8857\u4E3B\u697C"],["4F","\u5317\u3001\u5357\u3001\u4E1C\u4E09\u7FFC"],["\u65E5\u5B57\u5F62","\u56DB\u8FB9\u5C01\u53E3 \xB7 \u4E1C\u4FA7\u4E34\u64CD\u573A"],["9.5m \u5BBD","\u4E1C\u7FFC\u524D\u9636\u68AF\u4E0A\u64CD\u573A"]],chips:["\u767D + \u9676\u571F\u8272","\u65E5\u5B57\u5F62\u56F4\u5408","\u4E1C\u4FA7\u5C01\u53E3","\u9636\u68AF\u76F4\u4E0A\u64CD\u573A"],note:"\u6309 2026 \u5EFA\u6210\u822A\u62CD\u3001\u536B\u661F\u56FE\u4E0E\u73B0\u573A\u89C2\u5BDF\u6821\u51C6\uFF1A\u4E24\u680B\u697C\u5206\u5217\u64CD\u573A\u897F\u5317\u3001\u897F\u5357\uFF0C\u4E34\u64CD\u573A\u4E00\u4FA7\u90FD\u662F\u5C01\u53E3\u7684\uFF0C\u6574\u4F53\u50CF\u201C\u65E5\u201D\u5B57\u5F62\uFF1B\u64CD\u573A\u897F\u4FA7\u5728\u4E2D\u592E\u5EAD\u9662\u548C\u4E24\u680B\u697C\u4E1C\u7FFC\u524D\u5171\u7559\u4E86\u4E09\u5EA7\u9636\u68AF\u3002",noteType:"blue"},library:{kicker:"\u56FE\u4E66\u9986 / \u62A5\u544A\u5385 \xB7 LIBRARY",title:"\u60AC\u5728\u64CD\u573A\u5317\u4FA7\u7684<br><em>\u73BB\u7483\u76D2\u5B50</em>",desc:"\u6548\u679C\u56FE\u4E0A\u76F4\u63A5\u6807\u7740 <b>LIBRARY</b>\u3002\u5B83\u843D\u5728\u6821\u56ED\u5317\u4FA7\u504F\u897F\u3001\u8DD1\u9053\u5317\u5F2F\u5916\u4FA7\uFF1A\u9996\u5C42\u67B6\u7A7A\u7531\u767D\u8272\u5706\u67F1\u548C V \u5F62\u659C\u6491\u6258\u8D77\uFF0C\u4E0A\u90E8\u662F\u901A\u900F\u73BB\u7483\u5E55\u5899\uFF0C\u4E1C\u7AEF\u7528\u4E00\u6392\u9676\u7EA2\u8272\u7AD6\u5411\u683C\u6805\u6536\u8FB9\uFF0C\u5C4B\u9876\u4ECD\u662F\u82B1\u56ED\u3002",stats:[["3F","\u73BB\u7483\u4F53\u91CF\uFF08\u7EA6 12.4m \u9AD8\uFF09"],["22 \xD7 15<small> m</small>","\u73BB\u7483\u76D2\u5B50\u5E73\u9762\uFF08\u6A21\u578B\uFF09"],["\u9996\u5C42","\u67B6\u7A7A\u67F1 + V \u5F62\u659C\u6491"],["\u9676\u7EA2\u683C\u6805","\u4E1C\u7ACB\u9762\u4E0E\u4E1C\u5357\u89D2"]],chips:["\u6548\u679C\u56FE\u6807\u6CE8 LIBRARY","\u5317\u4FA7\u504F\u897F\u843D\u4F4D","\u767D\u8272\u5706\u67F1\u67B6\u7A7A"],note:"\u6A21\u578B\u91CC\u7684\u4E66\u67B6\u3001\u6298\u8DD1\u697C\u68AF\u4E3A\u793A\u610F\u9648\u8BBE\uFF1B\u73BB\u7483\u76D2\u5B50\u3001\u67B6\u7A7A\u67F1\u3001\u683C\u6805\u4E0E\u671D\u5411\u6309\u5B98\u65B9\u6548\u679C\u56FE\u548C\u536B\u661F\u5F71\u50CF\u5BF9\u4F4D\u3002",noteType:"clay"},south:{kicker:"\u5357\u9662 \xB7 \u6559\u5B66\u7EC4\u56E2",title:"\u5357\u9662\uFF0C<br>\u6CBF\u6CF0\u5409\u8DEF\u5C55\u5F00\u7684 <em>\u65E5\u5B57\u6559\u5B66\u697C</em>",desc:"\u5357\u9662\u4E0E\u5317\u9662\u540C\u6784\uFF1A\u897F\u4FA7 5 \u5C42\u4E3B\u697C\u3001\u5317\u4FA7 4 \u5C42\u7FFC\u697C\u3001\u4E1C\u4FA7\u4E34\u64CD\u573A 4 \u5C42\u7FFC\u697C\u3001\u5357\u4FA7\u6CBF\u6CF0\u5409\u8DEF 5 \u5C42\u4E3B\u697C\u56F4\u6210\u4E00\u4E2A<b>\u56DB\u8FB9\u5C01\u53E3\u7684\u65E5\u5B57\u5F62\u5185\u9662</b>\u3002\u5357\u4FA7\u6CBF\u8857\u7ACB\u9762\u7528\u767D\u8272\u6A2A\u5411\u7EBF\u6761\u548C\u9676\u571F\u8272\u7A97\u5957\u6536\u8FB9\uFF0C\u5185\u9662\u91CC\u662F\u5F69\u8272\u6D3B\u52A8\u5706\u5708\u548C\u7C89\u82B1\u6811\uFF1B\u4E1C\u7FFC\u524D\u7559\u51FA\u5BBD\u9636\u68AF\u901A\u5F80\u4E8C\u5C42\u64CD\u573A\uFF0C\u6821\u95E8\u7D27\u8D34\u5728\u5357\u9662\u4E1C\u5357\u89D2\u3002",stats:[["5F","\u897F\u4FA7 + \u6CBF\u6CF0\u5409\u8DEF\u4E3B\u697C"],["4F","\u5317\u4FA7 + \u4E1C\u4FA7\u7FFC\u697C"],["\u65E5\u5B57\u5F62","\u56DB\u8FB9\u5C01\u53E3 \xB7 \u4E1C\u4FA7\u4E34\u64CD\u573A"],["9.5m \u5BBD","\u4E1C\u7FFC\u524D\u9636\u68AF\u4E0A\u64CD\u573A"]],chips:["\u65E5\u5B57\u5F62\u56F4\u5408","\u4E1C\u4FA7\u5C01\u53E3","\u6CBF\u6CF0\u5409\u8DEF\u767D\u7EBF\u6761\u7ACB\u9762","\u9636\u68AF\u76F4\u4E0A\u64CD\u573A"],note:"\u65E7\u7248\u66FE\u628A\u8FD9\u91CC\u505A\u6210\u4E1C\u4FA7\u5F00\u53E3\u7684 C \u5B57\u697C\uFF1B\u6309\u73B0\u573A\u89C2\u5BDF\u548C 2026 \u5EFA\u6210\u822A\u62CD\u7EA0\u6B63\u2014\u2014\u4E34\u64CD\u573A\u4E00\u4FA7\u662F\u5C01\u53E3\u7684\uFF0C\u4E1C\u7FFC\u524D\u7559\u9636\u68AF\u4E0A\u4E8C\u5C42\u64CD\u573A\u3002",noteType:"blue"},gate:{kicker:"\u4E3B\u5165\u53E3 \xB7 \u6CF0\u5409\u8DEF 216 \u53F7",title:"\u767D\u8272\u5706\u89D2\u67F1\uFF0C<br>\u6258\u7740\u4E00\u7247<em>\u6728\u8272\u96E8\u68DA</em>",desc:"\u771F\u6B63\u7684\u4E3B\u5165\u53E3\u5728\u6CF0\u5409\u8DEF\u4E00\u4FA7\uFF0C\u4F4D\u4E8E\u5357\u9662\u4E1C\u5357\u89D2\u3001\u4E8C\u5C42\u5E73\u53F0\u897F\u5357\u89D2\u4E4B\u95F4\u3002\u767D\u8272\u5706\u89D2\u67F1\u548C\u9676\u6728\u8272\u683C\u6805\u96E8\u68DA\u662F\u5B9E\u62CD\u91CC\u6700\u6709\u8FA8\u8BC6\u5EA6\u7684\u4E00\u89D2\uFF1B\u67F1\u4E0A\u6302\u7740\u4E24\u5757\u7AD6\u724C\u2014\u2014\u6210\u90FD\u5E08\u8303\u9644\u5C5E\u5C0F\u5B66\u767D\u9E6D\u6E7E\u6821\u533A\u3001\u56DB\u5DDD\u7701\u6210\u90FD\u5E02\u4E03\u4E2D\u80B2\u624D\u5B66\u6821\u767D\u9E6D\u6E7E\u6821\u533A\uFF08\u5C0F\u5B66\u90E8\uFF09\u3002",stats:[["\u6CF0\u5409\u8DEF 216","\u91C7\u8D2D\u516C\u544A\u95E8\u724C"],["\u5706\u89D2\u767D\u67F1","\u67F1\u9762\u6302\u4E24\u5757\u7AD6\u724C"],["\u6728\u8272\u683C\u6805","\u96E8\u68DA\u540A\u9876"],["\u4F38\u7F29\u95E8","\u534A\u5F00\u72B6\u6001"]],chips:["\u5B9E\u62CD\u6821\u95E8\u5BF9\u4F4D","\u5E73\u53F0\u4E0B\u65B9\u5165\u53E3"],note:"\u53E6\u6709\u7269\u4E1A/\u53A8\u623F\u91C7\u8D2D\u516C\u544A\u5199\u201C\u56FD\u6052\u8857 125 \u53F7\u201D\uFF0C\u4E24\u4E2A\u5730\u5740\u53E3\u5F84\u5E76\u5B58\uFF1B\u6A21\u578B\u6309\u73B0\u573A\u5B9E\u62CD\u7684\u6CF0\u5409\u8DEF\u4E00\u4FA7\u6821\u95E8\u8FD8\u539F\u3002",noteType:"clay"},field:{kicker:"\u4E8C\u5C42\u64CD\u573A \xB7 SPORTS FIELD",title:"\u62AC\u5230\u4E8C\u5C42\u7684\u64CD\u573A\uFF0C<br>\u84DD\u8272\u8DD1\u9053 + <em>\u4E0B\u6C89\u5C0F\u9662\u4E0E\u7BEE\u7403\u573A</em>",desc:"\u5C0F\u5B66\u90E8\u64CD\u573A\u6574\u4F53\u62AC\u5347\u7EA6 <b>4.8 \u7C73</b>\uFF0C\u5750\u5728\u9996\u5C42\u529F\u80FD\u7528\u623F\u4E4B\u4E0A\uFF08\u7EA2\u661F\u65B0\u95FB 2026-08 \u63D0\u5230\u8FD0\u52A8\u573A\u4E0B\u65B9\u85CF\u7740\u6E38\u6CF3\u9986\u3001\u62A5\u544A\u5385\u3001\u5BA4\u5185\u7BEE\u7403\u9986\u548C\u98DF\u5802\uFF09\u3002\u5E73\u53F0\u5916\u5708\u662F\u5357\u5317\u5411\u84DD\u8272\u73AF\u5F62\u8DD1\u9053\uFF1B<b>\u5317 D \u533A</b>\u662F\u767D\u8272\u5F27\u5F62\u96E8\u68DA\u7F69\u7740\u7684\u4E09\u7EA7\u4E0B\u6C89\u5C0F\u9662\uFF0C\u914D\u4E24\u7247\u6DE1\u84DD\u8272\u73BB\u7483\u91C7\u5149\u9876\uFF1B<b>\u5357 D \u533A</b>\u662F\u4E00\u6574\u7247\u84DD\u7070\u8272\u7BEE\u7403\u573A\uFF1B\u5185\u573A\u4E2D\u90E8\u662F\u6761\u7EB9\u8DB3\u7403\u573A\uFF1B\u897F\u4FA7\u7531\u4E09\u5EA7\u5BBD\u9636\u68AF\u4E0A\u53F0\uFF1A\u4E2D\u592E\u5EAD\u9662\u4E3B\u53F0\u9636\uFF0C\u4EE5\u53CA\u5317\u9662\u3001\u5357\u9662\u65E5\u5B57\u697C\u4E1C\u7FFC\u524D\u7684\u4E24\u5EA7\u9636\u68AF\u2014\u2014<b>\u64CD\u573A\u4E0E\u6559\u5B66\u697C\u5C31\u662F\u9760\u8FD9\u4E9B\u697C\u68AF\u8FDE\u63A5</b>\u3002",stats:[["+4.8<small> m</small>","\u64CD\u573A\u62AC\u5347\uFF08\u4E8C\u5C42\u5E73\u53F0\uFF09"],["134 \xD7 68<small> m</small>","\u8DD1\u9053\u5916\u8F6E\u5ED3\uFF08\u6A21\u578B\uFF09"],["3 \u7EA7\u5F27\u5F62","\u5317 D \u533A\u4E0B\u6C89\u5C0F\u9662"],["1 \u7247\u6807\u51C6","\u5357 D \u533A\u7BEE\u7403\u573A"]],chips:["\u64CD\u573A\u5728\u4E8C\u5C42","\u9996\u5C42\u529F\u80FD\u7528\u623F","\u5317\u7AEF\u4E0B\u6C89\u5C0F\u9662 + \u91C7\u5149\u9876","\u5357\u7AEF\u6574\u7247\u7BEE\u7403\u573A"],note:"\u672C\u8F6E\u6309 2025-12 \u5B98\u65B9\u5C0F\u5B66\u6548\u679C\u56FE + \u536B\u661F\u5F71\u50CF\u7EA0\u6B63\u4E86\u65E7\u7248\u8BEF\u8BFB\uFF1A\u5220\u6389\u4E86\u865A\u6784\u7684\u201C\u897F\u4FA7\u9000\u53F0\u770B\u53F0\u300113 \u7EA7\u5165\u53E3\u5927\u53F0\u9636\u3001\u5317\u7AEF\u4E94\u7EA7\u9636\u68AF\u770B\u53F0\u3001\u4E24\u7247\u7BEE\u7403\u573A\u201D\uFF0C\u6539\u4E3A\u771F\u5B9E\u7684\u767D\u6708\u7259\u5F62\u4E0B\u6C89\u5C0F\u9662\u3001\u4E24\u7247\u91C7\u5149\u9876\u548C\u4E00\u6574\u7247\u7BEE\u7403\u573A\u3002",noteType:"blue"},roof:{kicker:"\u5C4B\u9876\u82B1\u56ED \xB7 ROOF GARDEN",title:"\u628A\u5C4B\u9876\uFF0C<br>\u8FD8\u7ED9<em>\u8349\u5730\u548C\u6811</em>",desc:"\u5317\u9662\u3001\u5357\u9662\u548C\u56FE\u4E66\u9986\u7684\u5C4B\u9876\u90FD\u4E0D\u662F\u7A7A\u7740\u7684\uFF1A\u767D\u8272\u6311\u6A90\u56F4\u51FA\u7684\u5C4B\u9762\u4E0A\u94FA\u4E86\u7EFF\u5316\u3001\u6B65\u9053\u548C\u5C0F\u6811\uFF0C\u5C42\u5C42\u9000\u53F0\u8BA9\u4F4E\u5C42\u7684\u5C4B\u9876\u53D8\u6210\u53EF\u8FDB\u5165\u7684\u9732\u53F0\uFF0C\u4E5F\u8BA9\u64CD\u573A\u65B9\u5411\u7684\u89C6\u7EBF\u66F4\u901A\u900F\u3002",stats:[["5F","\u4E3B\u697C\u5C4B\u9876"],["4F","\u7FFC\u697C\u5C4B\u9876"],["3F","\u56FE\u4E66\u9986\u73BB\u7483\u76D2\u5C4B\u9876"],["\u591A\u5904","\u5C4B\u9876\u82B1\u56ED"]],chips:["\u53EF\u8FDB\u5165\u9732\u53F0","\u4E0E\u64CD\u573A\u89C6\u7EBF\u8FDE\u901A"],note:"\u5C4B\u9876\u82B1\u56ED\u7684\u79CD\u690D\u4E0E\u94FA\u88C5\u6309\u6548\u679C\u56FE\u7684\u201C\u7EFF\u8272\u9000\u53F0\u201D\u610F\u5411\u793A\u610F\uFF0C\u5177\u4F53\u690D\u7269\u914D\u7F6E\u4EE5\u6821\u65B9\u5B9E\u9645\u4E3A\u51C6\u3002",noteType:"blue"},link:{kicker:"\u4E2D\u592E\u8FDE\u63A5\u4F53 / \u8FDE\u6865 \xB7 LINK",title:"\u4E24\u680B\u65E5\u5B57\u697C\u4E4B\u95F4\uFF0C<br>\u4E00\u5EA7\u5C0F\u8FDE\u63A5\u4F53\u548C<em>\u4E8C\u5C42\u73BB\u7483\u8FDE\u6865</em>",desc:"\u5357\u5317\u4E24\u680B\u65E5\u5B57\u697C\u4E4B\u95F4\u7559\u51FA\u4E00\u5EA7\u4E2D\u592E\u5EAD\u9662\uFF1A\u897F\u7AEF\u7528 2 \u5C42\u8FDE\u63A5\u4F53\u628A\u4E24\u697C\u4E32\u8D77\u6765\uFF0C\u4E2D\u95F4\u4E00\u6761 24m \u957F\u7684\u4E8C\u5C42\u73BB\u7483\u8FDE\u6865\u8DE8\u8FC7\u5EAD\u9662\uFF0C\u4E1C\u7AEF\u63A5\u4E0A\u64CD\u573A\u7684\u4E2D\u592E\u5BBD\u53F0\u9636\uFF1B\u4E24\u680B\u697C\u5404\u81EA\u7684\u4E1C\u7FFC\u524D\u4E5F\u5404\u6709\u4E00\u5EA7\u9636\u68AF\u76F4\u4E0A\u64CD\u573A\u3002\u5EAD\u9662\u91CC\u6709\u7C89\u82B1\u6811\u3001\u5F69\u8272\u6D3B\u52A8\u573A\u5730\u548C\u4E00\u5757\u6DE1\u84DD\u8272\u5C0F\u6D3B\u52A8\u573A\u3002",stats:[["2F","\u897F\u4FA7\u8FDE\u63A5\u4F53"],["\u7EA6 24<small> m</small>","\u8DE8\u9662\u73BB\u7483\u8FDE\u6865"],["\u5BBD\u53F0\u9636","\u5EAD\u9662 \u2192 \u4E8C\u5C42\u64CD\u573A"],["\u4E2D\u592E\u5EAD\u9662","\u7C89\u82B1\u6811 + \u6D3B\u52A8\u573A\u5730"]],chips:["\u8FDE\u63A5\u5357\u5317\u65E5\u5B57\u697C","\u73BB\u7483\u8FDE\u6865","\u4E0A\u64CD\u573A\u7684\u5BBD\u53F0\u9636"],note:"\u8FDE\u6865\u4E0E\u8FDE\u63A5\u4F53\u4E3A\u7A7A\u95F4\u5173\u7CFB\u793A\u610F\uFF0C\u5177\u4F53\u623F\u95F4\u529F\u80FD\u672A\u5728\u516C\u5F00\u8D44\u6599\u4E2D\u9010\u9879\u62AB\u9732\u3002",noteType:"blue"},middle:{kicker:"\u4E2D\u5B66\u90E8 \xB7 \u5728\u5EFA\u65B9\u6848\u9884\u89C8",title:"\u4E1C\u4FA7\u4E2D\u5B66\u90E8\uFF0C<br>96 \u73ED\u5B8C\u5168\u4E2D\u5B66\u7684 <em>\u65B9\u6848\u9884\u89C8</em>",desc:"\u4E2D\u5B66\u90E8\u5728\u5C0F\u5B66\u90E8\u6B63\u4E1C\u3001\u9694 20m \u89C4\u5212\u8DEF\uFF0C\u7528\u5730\u6761\u4EF6\u56FE\u7ED9\u51FA <b>308.43m \xD7 274.32m</b>\uFF08\u7EA6 122 \u4EA9\uFF09\uFF0C2026 \u4E13\u9879\u503A\u62AB\u9732\u603B\u5EFA\u7B51\u9762\u79EF <b>170,338\u33A1</b>\uFF0C\u76EE\u524D\u4ECD\u5728\u65BD\u5DE5\u3002\u672C\u8F6E\u6309\u5B98\u65B9\u4E2D\u5B66\u6548\u679C\u56FE\u3001K15 \u9E1F\u77B0\u56FE\u3001\u57FA\u51C6\u65B9\u4E2D\u65B9\u6848\u548C\u536B\u661F\u56FE\u91CD\u505A\uFF1A<b>4 \u6761\u4E1C\u897F\u5411\u9636\u68AF\u9000\u53F0\u6559\u5B66\u697C</b>\u6CBF\u5357\u5317\u6392\u6210\u4E00\u5217\uFF0C\u4ECE\u897F\u4FA7 7 \u5C42\u9010\u7EA7\u9000\u5230\u4E1C\u4FA7 3 \u5C42\uFF1B\u5317\u7AEF\u662F\u7EA6 10 \u5C42\u7684\u5B66\u751F\u5BBF\u820D / \u7EFC\u5408\u697C\uFF1B\u4E2D\u90E8\u662F\u5706\u5F62\u79D1\u5B66\u827A\u672F\u9986\uFF08\u63A8\u6D4B\uFF09\u4E0E\u66F2\u7EBF\u8FDE\u6865\uFF1B\u897F\u5357\u89D2\u662F\u5E26\u767D\u8272\u808B\u6761\u5761\u5C4B\u9876\u548C\u9508\u7EA2\u5927\u6846\u7684\u4F53\u80B2\u9986\uFF1B\u5357\u4FA7\u662F\u73BB\u7483\u91C7\u5149\u9876 + \u767D\u8272\u5F27\u5F62\u96E8\u68DA\u7684\u4E3B\u5165\u53E3\uFF1B\u4E1C\u4FA7\u662F 400m \u8DD1\u9053\u548C\u5B8C\u6574\u8DB3\u7403\u573A\u3002",stats:[["308 \xD7 274<small> m</small>","\u5730\u5757\uFF08\u7528\u5730\u6761\u4EF6\u56FE\uFF09"],["17.03<small> \u4E07\u33A1</small>","\u603B\u5EFA\u7B51\u9762\u79EF\uFF082026 \u4E13\u9879\u503A\uFF09"],["96<small> \u73ED</small>","\u5B8C\u5168\u4E2D\u5B66\uFF082024 \u7528\u5730\u6761\u4EF6\uFF09"],["\u9884\u8BA1 2027","\u6295\u7528\uFF08\u4EE5\u5B98\u65B9\u4E3A\u51C6\uFF09"]],chips:["4 \u6761\u4E1C\u897F\u5411\u9000\u53F0\u6559\u5B66\u697C","400m \u8DD1\u9053 + \u8DB3\u7403\u573A","\u7EA6 10F \u5BBF\u820D / \u7EFC\u5408\u697C","\u5728\u5EFA \xB7 \u65B9\u6848\u9884\u89C8"],note:"\u65E7\u7248\u628A\u4E2D\u5B66\u5730\u5757\u538B\u6210 340\xD7150m\uFF0C\u53EA\u6709\u771F\u5B9E\u6DF1\u5EA6\u7684\u4E00\u534A\uFF1B\u672C\u8F6E\u5DF2\u6309 308\xD7274m \u91CD\u505A\u3002\u73ED\u7EA7\u6570\u5B58\u5728\u53E3\u5F84\u5DEE\u5F02\uFF1A2024 \u7528\u5730\u6761\u4EF6\u4E3A\u521D\u9AD8\u4E2D 96 \u73ED / 4500 \u4EBA\uFF0C2026 \u4E13\u9879\u503A\u5199 138 \u4E2A\u6559\u5B66\u73ED / 6900 \u5B66\u4F4D\uFF1B\u65F6\u95F4\u4E0A\u4E3B\u4F53\u7ED3\u6784 2026 \u5E74\u5DF2\u5C01\u9876\u3001\u88C5\u4FEE\u4E2D\uFF0C\u8BA1\u5212 2027 \u5E74\u6295\u7528\uFF08\u4EE5\u5B98\u65B9\u4E3A\u51C6\uFF09\u3002\u5706\u5385\u3001\u4F53\u80B2\u9986\u7B49\u5177\u4F53\u529F\u80FD\u4E3A\u6309\u6548\u679C\u56FE\u4E0E\u5B98\u5FAE\u8BBE\u65BD\u6E05\u5355\u63A8\u6D4B\uFF0C\u70B9\u5BFC\u822A\u201C\u5EFA\u6A21\u6750\u6599\u201D\u53EF\u770B\u4F9D\u636E\u3002",noteType:"clay"},middleTeach:{kicker:"\u4E2D\u5B66\u90E8 \xB7 \u9636\u68AF\u9000\u53F0\u6559\u5B66\u697C",title:"4 \u6761\u4E1C\u897F\u5411\u201C\u957F\u6761\u201D\uFF0C<br>\u4ECE 7 \u5C42\u964D\u5230 <em>3 \u5C42</em>",desc:"\u6559\u5B66\u7EC4\u56E2\u4E0D\u662F\u5357\u5317\u4E24\u6392\u697C\uFF0C\u800C\u662F <b>4 \u6761\u5E73\u884C\u7684\u4E1C\u897F\u5411\u957F\u6761</b>\uFF0C\u81EA\u5317\u5411\u5357\u6392\u6210\u4E00\u5217\uFF0C\u6BCF\u6761\u7EA6 96m \u957F\u300124m \u8FDB\u6DF1\u3002\u6BCF\u6761\u90FD\u4ECE\u897F\u7AEF 7 \u5C42\u5411\u4E1C\u9010\u7EA7\u9000\u5230 5 \u5C42\u30014 \u5C42\u30013 \u5C42\uFF0C\u9762\u5411\u64CD\u573A\u7684\u4E00\u4FA7\u6700\u4F4E\uFF1B\u767D\u8272\u6C34\u5E73\u6311\u677F\u3001\u9676\u571F\u8272\u7A97\u5E26\u548C\u5C4B\u9876\u82B1\u56ED\u5C42\u5C42\u53E0\u53E0\uFF0C\u897F\u7AEF\u9AD8\u5904\u7ACB\u7740\u767D\u8272\u8774\u8776\u5F62\u6298\u677F\u96E8\u68DA\u3002\u76F8\u90BB\u957F\u6761\u4E4B\u95F4\u7559\u7EA6 20m \u5EAD\u9662\uFF0C\u4E24\u4E24\u4E00\u7EC4\u7531 2 \u5C42\u73BB\u7483\u4E2D\u5EAD\u4E32\u8054\u3002",stats:[["4 \u6761","\u4E1C\u897F\u5411\u5E73\u884C\u957F\u6761"],["96 \xD7 24<small> m</small>","\u5355\u6761\u5E73\u9762\uFF08\u6A21\u578B\uFF09"],["7F \u2192 3F","\u81EA\u897F\u5411\u4E1C\u9010\u7EA7\u9000\u53F0"],["\u7EA6 20<small> m</small>","\u6761\u5E26\u4E4B\u95F4\u5EAD\u9662"]],chips:["\u9636\u68AF\u9000\u53F0","\u8774\u8776\u6298\u677F\u96E8\u68DA","\u5C4B\u9876\u82B1\u56ED","\u73BB\u7483\u4E2D\u5EAD"],note:"\u6309 2026 K15 \u4FEF\u89C6\u6548\u679C\u56FE\u3001\u5B98\u65B9\u4E2D\u5B66\u6548\u679C\u56FE\u4E0E\u5C01\u9876\u822A\u62CD\u53CD\u63A8\uFF1B\u5177\u4F53\u5404\u680B\u5C42\u6570\u4E0E\u5185\u90E8\u529F\u80FD\u672A\u9010\u680B\u516C\u5E03\uFF0C\u6A21\u578B\u4E3A\u4F53\u91CF\u793A\u610F\u3002",noteType:"clay"},middleDorm:{kicker:"\u4E2D\u5B66\u90E8 \xB7 \u5B66\u751F\u5BBF\u820D / \u7EFC\u5408\u697C",title:"\u5317\u7AEF\u9AD8\u5C42\uFF0C<br>\u7EA6 10 \u5C42\u7684<em>\u65B9\u683C\u7ACB\u9762</em>",desc:"\u5730\u5757\u5317\u7AEF\u662F\u4E00\u680B\u7EA6 92 \xD7 56m\u300110 \u5C42\u7684\u9AD8\u5C42\u4F53\u91CF\uFF0C\u767D\u8272\u65B9\u683C\u7ACB\u9762\u914D\u9676\u571F\u8272\u7AD6\u5E26\uFF0C\u5C4B\u9876\u6709\u7EFF\u5316\u4E0E\u592A\u9633\u80FD\u677F\u3002\u4E94\u51B6\u62AB\u9732\u4E2D\u5B66\u5EFA\u8BBE\u5185\u5BB9\u5305\u542B<b>\u5B66\u751F\u5BBF\u820D\u3001\u7EFC\u5408\u697C</b>\uFF0C2026 \u4E13\u9879\u503A\u5217\u5B66\u751F\u5BBF\u820D 54,046\u33A1\u3001\u7EFC\u5408\u697C 19,652\u33A1\uFF0C\u4E0E\u8FD9\u680B\u9AD8\u5C42\u7684\u89C4\u6A21\u543B\u5408\uFF1B\u897F\u4FA7\u63A5\u4E00\u680B 6 \u5C42\u9644\u697C\u3002",stats:[["\u7EA6 10F","\u5317\u7AEF\u9AD8\u5C42"],["92 \xD7 56<small> m</small>","\u4E3B\u697C\u5E73\u9762\uFF08\u6A21\u578B\uFF09"],["\u5B66\u751F\u5BBF\u820D","\u4E13\u9879\u503A 54,046\u33A1"],["\u7EFC\u5408\u697C","\u4E13\u9879\u503A 19,652\u33A1"]],chips:["\u767D\u8272\u65B9\u683C\u7ACB\u9762","\u9676\u571F\u8272\u7AD6\u5E26","\u5C4B\u9876\u7EFF\u5316"],note:"\u5177\u4F53\u54EA\u90E8\u5206\u662F\u5BBF\u820D\u3001\u54EA\u90E8\u5206\u662F\u7EFC\u5408\u697C\u672A\u5728\u6548\u679C\u56FE\u4E2D\u6807\u6CE8\uFF0C\u6A21\u578B\u6309\u4F53\u91CF\u4E0E\u516C\u5F00\u5EFA\u8BBE\u5185\u5BB9\u5408\u5E76\u793A\u610F\u4E3A\u201C\u5B66\u751F\u5BBF\u820D / \u7EFC\u5408\u697C\u201D\u3002",noteType:"clay"},middleField:{kicker:"\u4E2D\u5B66\u90E8 \xB7 400m \u5927\u64CD\u573A",title:"\u4E1C\u4FA7 400m \u8DD1\u9053\uFF0C<br>\u5305\u4F4F\u4E00\u6574\u5757<em>\u8DB3\u7403\u573A</em>",desc:"\u4E2D\u5B66\u90E8\u64CD\u573A\u5728\u5730\u5757\u4E1C\u4FA7\u3001\u7D27\u9760\u9526\u9633\u5927\u9053\uFF0C\u662F\u5357\u5317\u5411\u7684 400m \u6807\u51C6\u8DD1\u9053\uFF08\u6A21\u578B\u5916\u8F6E\u5ED3 176 \xD7 88m\uFF09\u3002\u5185\u573A\u662F\u4E00\u6574\u5757\u5E26\u4FEE\u526A\u6761\u7EB9\u7684 11 \u4EBA\u5236\u8DB3\u7403\u573A\uFF08\u7EA6 100 \xD7 62m\uFF09\uFF0C\u4E24\u7AEF D \u533A\u4E0D\u518D\u653E\u6A59\u7EA2\u5C0F\u7BEE\u7403\u573A\uFF1B\u8DD1\u9053\u897F\u4FA7\u76F4\u9053\u5916\u6709\u56DB\u7EA7\u4F4E\u77EE\u770B\u53F0\u8854\u63A5\u6559\u5B66\u7EC4\u56E2\u3002",stats:[["176 \xD7 88<small> m</small>","\u8DD1\u9053\u5916\u8F6E\u5ED3\uFF08\u6A21\u578B\uFF09"],["136 \xD7 68<small> m</small>","\u8DD1\u9053\u5185\u573A"],["\u7EA6 100 \xD7 62<small> m</small>","\u8DB3\u7403\u573A\uFF08\u793A\u610F\uFF09"],["4 \u7EA7","\u897F\u4FA7\u770B\u53F0"]],chips:["\u5357\u5317\u5411 400m \u8DD1\u9053","\u5B8C\u6574\u8DB3\u7403\u573A","\u65E0 D \u533A\u5C0F\u573A"],note:"\u6309 2026 \u4FEF\u89C6\u6548\u679C\u56FE\u4E0E\u536B\u661F\u5F71\u50CF\u6821\u51C6\uFF1A\u65E7\u7248\u628A\u5185\u573A\u5207\u6210\u8DB3\u7403\u573A + \u4E24\u7247\u6A59\u7EA2\u5C0F\u573A\u662F\u8BEF\u8BFB\uFF0C\u5DF2\u5220\u9664\u3002",noteType:"blue"},middleGym:{kicker:"\u4E2D\u5B66\u90E8 \xB7 \u4F53\u80B2\u9986 / \u6E38\u6CF3\u9986\uFF08\u63A8\u6D4B\uFF09",title:"\u897F\u5357\u89D2\u4F53\u80B2\u9986\uFF1A<br>\u767D\u8272\u808B\u6761\u5761\u5C4B\u9876 + <em>\u9508\u7EA2\u5927\u6846</em>",desc:"\u5730\u5757\u897F\u5357\u89D2\u662F\u4E00\u680B\u7EA6 56 \xD7 56m \u7684\u5927\u8DE8\u5EFA\u7B51\uFF1A\u767D\u8272\u53CC\u5761\u5C4B\u9876\u4E0A\u6392\u7740\u5357\u5317\u5411\u808B\u6761\uFF0C\u897F\u4FA7\u7ACB\u9762\u5957\u7740\u4E00\u5EA7 17m \u9AD8\u7684\u9508\u7EA2\u8272\u5927\u6846\u95E8\u5ECA\uFF0C\u4E2D\u95F4\u662F\u7AD6\u5411\u767E\u53F6\u3002\u4E94\u51B6\u62AB\u9732\u4E2D\u5B66\u542B<b>\u98CE\u96E8\u64CD\u573A\u3001\u6E38\u6CF3\u6C60</b>\uFF0C\u5B98\u5FAE\u63D0\u5230<b>\u6052\u6E29\u6E38\u6CF3\u6C60</b>\uFF1B\u7ED3\u5408\u57FA\u51C6\u65B9\u4E2D\u8857\u666F\u6548\u679C\u56FE\uFF0C\u8FD9\u91CC\u662F\u6700\u5408\u7406\u7684\u4F53\u80B2\u9986 / \u6E38\u6CF3\u9986\u4F4D\u7F6E\u3002",stats:[["\u7EA6 56 \xD7 56<small> m</small>","\u5927\u8DE8\u4F53\u91CF\uFF08\u6A21\u578B\uFF09"],["\u7EA6 18.6<small> m</small>","\u5C4B\u810A\u9AD8\u5EA6"],["17<small> m</small>","\u9508\u7EA2\u5927\u6846\u95E8\u5ECA"],["\u98CE\u96E8\u64CD\u573A","\u542B\u6E38\u6CF3\u6C60\uFF08\u516C\u5F00\u5EFA\u8BBE\u5185\u5BB9\uFF09"]],chips:["\u767D\u8272\u808B\u6761\u5761\u5C4B\u9876","\u9508\u7EA2\u5927\u6846\u5165\u53E3","\u4F53\u80B2\u9986 / \u6E38\u6CF3\u9986\uFF08\u63A8\u6D4B\uFF09"],note:"\u6548\u679C\u56FE\u6CA1\u6709\u9010\u680B\u6807\u6CE8\u529F\u80FD\uFF0C\u6A21\u578B\u628A\u4E94\u51B6/\u5B98\u5FAE\u62AB\u9732\u7684\u4F53\u80B2\u9986\u3001\u6E38\u6CF3\u6C60\u3001\u98CE\u96E8\u64CD\u573A\u5408\u5E76\u4E3A\u8FD9\u4E00\u5904\u793A\u610F\uFF1B\u4E5F\u6709\u53EF\u80FD\u662F\u591A\u529F\u80FD\u5385 / \u98DF\u5802\uFF0C\u4EE5\u6821\u65B9\u6700\u7EC8\u516C\u5E03\u4E3A\u51C6\u3002",noteType:"clay"},middleDrum:{kicker:"\u4E2D\u5B66\u90E8 \xB7 \u4E2D\u592E\u5706\u5385\uFF08\u529F\u80FD\u63A8\u6D4B\uFF09",title:"\u516C\u56ED\u65C1\u7684\u5706\u5385\uFF0C<br>\u7EFF\u5316\u5C4B\u9762 + <em>\u659C\u5207\u73BB\u7483\u91C7\u5149\u9876</em>",desc:"\u4E2D\u592E\u516C\u56ED\u897F\u4FA7\u6709\u4E00\u680B\u76F4\u5F84\u7EA6 36m\u30014 \u5C42\u7684\u5706\u5F62\u201C\u9F13\u697C\u201D\uFF1A\u6BCF\u5C42\u6709\u767D\u8272\u6311\u6A90\u73AF\u4E0E\u9676\u571F\u8272\u7AD6\u5411\u683C\u6805\uFF0C\u5C4B\u9876\u662F\u7EFF\u5316\u5706\u76D8\uFF0C\u4E0A\u9762\u659C\u5207\u4E00\u5757\u692D\u5706\u73BB\u7483\u91C7\u5149\u9876\uFF1B\u767D\u8272\u66F2\u7EBF\u8FDE\u6865\u628A\u5706\u5385\u3001\u6559\u5B66\u7EC4\u56E2 2 \u5C42\u548C\u5357\u5165\u53E3\u4E32\u8D77\u6765\u3002\u4E03\u4E2D\u80B2\u624D\u5B98\u5FAE\u5217\u51FA\u7684\u4E2D\u5B66\u8BBE\u65BD\u542B\u6F14\u827A\u4E2D\u5FC3\u3001\u5B66\u672F\u62A5\u544A\u5385\u3001\u79D1\u5B66\u827A\u672F\u9986\u3001STEAM \u521B\u65B0\u4E2D\u5FC3\uFF0C\u5706\u5385\u5F88\u53EF\u80FD\u662F\u5176\u4E2D\u4E4B\u4E00\u3002",stats:[["4F","\u5706\u5385\u5C42\u6570"],["\u7EA6 36<small> m</small>","\u76F4\u5F84"],["\u7EFF\u5316\u5C4B\u9762","+ \u659C\u5207\u91C7\u5149\u9876"],["\u529F\u80FD","\u63A8\u6D4B\u4E3A\u79D1\u5B66\u827A\u672F\u9986 / \u62A5\u544A\u5385\u7C7B"]],chips:["\u5706\u5F62\u9F13\u697C","\u87BA\u65CB\u7EFF\u5316\u5C4B\u9762","\u66F2\u7EBF\u8FDE\u6865"],note:"\u8BE5\u5EFA\u7B51\u7684\u5B98\u65B9\u540D\u79F0\u6CA1\u6709\u5728\u516C\u5F00\u8D44\u6599\u4E2D\u9010\u680B\u5BF9\u5E94\uFF1B\u6A21\u578B\u6309 2026 \u4FEF\u89C6\u6548\u679C\u56FE\u7684\u5706\u5F62\u8F6E\u5ED3\u3001\u5C42\u6570\u4E0E\u91C7\u5149\u9876\u7279\u5F81\u8FD8\u539F\uFF0C\u529F\u80FD\u4EC5\u4F5C\u63A8\u6D4B\u3002",noteType:"clay"},middleGate:{kicker:"\u4E2D\u5B66\u90E8 \xB7 \u5357\u5165\u53E3",title:"\u5357\u5165\u53E3\uFF1A<br>\u84DD\u8272\u73BB\u7483\u91C7\u5149\u9876 + \u767D\u8272<em>\u5F27\u5F62\u96E8\u68DA</em>",desc:"\u4E2D\u5B66\u90E8\u4E3B\u5165\u53E3\u671D\u5357\u9762\u5411\u6CF0\u5409\u8DEF\uFF1A\u4E00\u7247\u7EA6 24 \xD7 13m \u7684\u84DD\u8272\u73BB\u7483\u91C7\u5149\u9876\u5D4C\u5728\u4E0B\u6C89\u5E7F\u573A\u91CC\uFF0C\u5317\u4FA7\u662F\u767D\u8272\u5F27\u5F62\u96E8\u68DA\u548C\u73BB\u7483\u95E8\u5385\uFF0C\u5357\u4FA7\u7528\u4E94\u7EA7\u5BBD\u53F0\u9636\u4E0B\u5230\u4EBA\u884C\u9053\uFF1B\u897F\u4FA7\u7D27\u6328\u4F53\u80B2\u9986\u7684\u9508\u7EA2\u8272\u5927\u6846\uFF0C\u4E1C\u4FA7\u8FDE\u6559\u5B66\u7EC4\u56E2\uFF0C\u5F62\u6210\u5B98\u65B9\u6548\u679C\u56FE\u91CC\u90A3\u6761\u5B8C\u6574\u7684\u5165\u53E3\u8F74\u7EBF\u3002",stats:[["24 \xD7 13<small> m</small>","\u73BB\u7483\u91C7\u5149\u9876\uFF08\u6A21\u578B\uFF09"],["\u5F27\u5F62","\u767D\u8272\u96E8\u68DA"],["5 \u7EA7","\u5165\u53E3\u5BBD\u53F0\u9636"],["\u671D\u5357","\u9762\u5411\u6CF0\u5409\u8DEF"]],chips:["\u73BB\u7483\u91C7\u5149\u9876","\u767D\u8272\u5F27\u5F62\u96E8\u68DA","\u4E0B\u6C89\u5E7F\u573A","\u6CF0\u5409\u8DEF\u4E3B\u5165\u53E3"],note:"\u6309\u5B98\u65B9\u5165\u53E3\u6548\u679C\u56FE `middle_launch_plaza`\u3001K15 \u9E1F\u77B0\u56FE\u4E0E\u536B\u661F\u5F71\u50CF\u5BF9\u4F4D\uFF1B\u5E7F\u573A\u4E0B\u6C89\u6DF1\u5EA6\u4E0E\u5177\u4F53\u6807\u9AD8\u4E3A\u793A\u610F\u3002",noteType:"clay"},middleBridge:{kicker:"\u4E2D\u5B66\u90E8 \xB7 \u66F2\u7EBF\u8FDE\u6865",title:"\u8D8A\u8FC7\u4E2D\u592E\u516C\u56ED\u7684<br><em>\u767D\u8272\u66F2\u7EBF\u8FDE\u6865</em>",desc:"\u51E0\u6BB5\u767D\u8272\u66F2\u7EBF\u6B65\u9053\u4ECE\u5706\u5385\u51FA\u53D1\uFF0C\u7A7F\u8FC7\u4E2D\u592E\u516C\u56ED\uFF0C\u63A5\u5230\u6559\u5B66\u7EC4\u56E2\u4E8C\u5C42\u9732\u53F0\u4E0E\u5357\u5165\u53E3\uFF0C\u628A\u539F\u672C\u88AB\u9662\u843D\u5207\u5F00\u7684\u51E0\u4E2A\u7EC4\u56E2\u7F1D\u5728\u4E00\u8D77\u3002\u6865\u9762\u548C\u680F\u677F\u90FD\u7528\u767D\u8272\uFF0C\u5728\u7EFF\u8272\u8349\u576A\u4E0A\u5F88\u9192\u76EE\u3002",stats:[["2F","\u6807\u9AD8\uFF08\u793A\u610F\uFF09"],["\u66F2\u7EBF","\u5E73\u9762\u7EBF\u5F62"],["3 \u5904","\u767D\u8272\u652F\u67F1"],["\u4E32\u8054","\u5706\u5385 / \u6559\u5B66\u697C / \u5357\u5165\u53E3"]],chips:["\u66F2\u7EBF\u9020\u578B","\u4E32\u8054\u5404\u7EC4\u56E2","\u65B9\u6848\u793A\u610F"],note:"\u8FDE\u6865\u5728\u6548\u679C\u56FE\u4E2D\u53EF\u89C1\uFF0C\u4F46\u5177\u4F53\u843D\u4F4D\u548C\u7ED3\u6784\u505A\u6CD5\u672A\u516C\u5F00\uFF0C\u6A21\u578B\u6309\u89C6\u89C9\u5173\u7CFB\u793A\u610F\u3002",noteType:"clay"}},tu={overview:{pos:[215,555,840],target:[215,0,-58]},field:{pos:[88,42,100],target:[28,10,-2]},gate:{pos:[10,3,88],target:[-3,7,61]},library:{pos:[22,26,-6],target:[-12,13,-58]},plan:{pos:[0,236,32],target:[0,0,-2]},middle:{pos:[70,340,580],target:[188,4,-58]},around:{pos:[-44,500,126],target:[-44,0,-28]}},Of={pos:[170,2550,560],target:[170,0,430]},Ff={pos:[215,1550,420],target:[215,0,185]},Bf={pos:[88,42,118],target:[28,10,16]},zf={pos:[22,26,6],target:[-12,13,-46]},Hf={pos:[10,3,96],target:[-3,7,69]},kf={pos:[0,255,92],target:[0,0,62]},Gf={pos:[-121,1120,320],target:[-121,0,-28]};function mu(r){return li()&&r==="overview"?Of:li()&&r==="middle"?Ff:li()&&r==="field"?Bf:li()&&r==="library"?zf:li()&&r==="gate"?Hf:li()&&r==="plan"?kf:li()&&r==="around"?Gf:tu[r]||tu.overview}var za=[];function Vf(){fu.forEach((r,e)=>{let t=document.createElement(r.map?"div":"button");r.map||(t.type="button",t.setAttribute("aria-label",r.label)),t.className="hotspot "+(r.map?"map-label "+(r.cls||""):"info-label")+(r.extra?" "+r.extra:""),t.dataset.idx=String(e),t.innerHTML=`<span class="pin"></span><span class="txt">${r.label}</span>`,r.map||t.addEventListener("click",()=>{r.campus==="middle"&&r.key==="middle"?Eu("middle"):Ar(r.key)}),ps.appendChild(t),za.push({el:t,data:r,anchor:new E(r.pos[0],r.pos[1],r.pos[2])})})}var ls=new E,Nl=new E,Ol=new ss,Er=!0,nu=0,ci="both";function Wf(){if(!Er)return;nu++;let r=br.clientWidth,e=br.clientHeight,t=ht.position.distanceTo(Ke.target),n=Rt.active&&Rt.progress<.98;for(let i of za){if(n){i.el.classList.remove("visible");continue}let s=Je("#top").classList.contains("focused");if(ci==="middle"&&(i.data.map||(i.data.campus||"primary")!=="middle")){i.el.classList.remove("visible");continue}if(r<=960&&ci==="both"&&!s){i.el.classList.remove("visible");continue}if(r<=960&&ci==="middle"){if(i.data.key==="middle"&&!i.data.minor){i.el.classList.remove("visible");continue}if(["middleDrum","middleBridge"].includes(i.data.key)){i.el.classList.remove("visible");continue}}if(i.data.map&&t<110){i.el.classList.remove("visible");continue}if(i.data.minor){if(ci==="middle"){if(t<55||t>1600){i.el.classList.remove("visible");continue}}else if(t>178||t<55){i.el.classList.remove("visible");continue}}if(!i.data.map&&t<125){let p=t<80?95:150;if(i.anchor.distanceTo(ht.position)>p){i.el.classList.remove("visible");continue}}if(ls.copy(i.anchor).project(ht),ls.z>1||ls.z<-1){i.el.classList.remove("visible");continue}let a=(ls.x*.5+.5)*r,o=(-ls.y*.5+.5)*e,l=Je("#top").classList,c=r>960,h=c&&l.contains("view-middle"),u=c&&h?390:42,d=c?h?42:380:42;if(a<u||a>r-d||o<24||o>e-24){i.el.classList.remove("visible");continue}if(i.data.cls==="context-label"&&!l.contains("focused")&&a<350&&o<392){i.el.classList.remove("visible");continue}if(ci==="both"&&!l.contains("focused")&&r>960&&a<505&&o<660){i.el.classList.remove("visible");continue}if(!i.data.map&&!i.data.noOcclude){if(nu%3===0){Nl.copy(i.anchor).sub(ht.position);let p=Nl.length();Ol.set(ht.position,Nl.normalize()),Ol.far=Math.max(.1,p-3.5);let m=Ol.intersectObjects(hi,!1);i.occluded=!!(m.length&&m[0].object.userData.infoKey&&m[0].object.userData.infoKey!==i.data.key)}if(i.occluded){i.el.classList.remove("visible");continue}}i.el.style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -50%)`,i.el.classList.add("visible")}}var Xf=Je("#panel"),gu=Je("#panelScroll"),vu=Je("#panelBack"),_u="overview";function xu(r,e=!1){Je("#panelKicker").textContent=r.kicker,Je("#panelTitle").innerHTML=r.title,Je("#panelDesc").innerHTML=r.desc,Je("#panelStats").innerHTML=r.stats.map(([n,i])=>`<div class="stat"><b>${n}</b><span>${i}</span></div>`).join(""),Je("#panelChips").innerHTML=(r.chips||[]).map(n=>`<span class="chip">${n}</span>`).join("");let t=Je("#panelNote");t.textContent=r.note||"",t.className="panel-note"+(r.noteType==="clay"?" clay":""),t.style.display=r.note?"":"none",vu.hidden=e,Xf.dataset.selected=e?"false":"true",gu.scrollTop=0}function Ar(r,e={}){(!r||!zl[r])&&(r="overview"),_u=r,xu(zl[r],r==="overview"),za.forEach(({el:i,data:s})=>{s.map||i.classList.toggle("active",s.key===r)});let t=e.keepView||ci==="middle"&&r.startsWith("middle");r!=="overview"&&!t?Fa(".view-btn").forEach(i=>i.setAttribute("aria-pressed","false")):r==="overview"&&(Je('.view-btn[aria-pressed="true"]')||Je('.view-btn[data-view="overview"]').setAttribute("aria-pressed","true"));let n=Je("#openMaterials");n&&(n.hidden=!r.startsWith("middle")),Mu(),gu.scrollTop=0}vu.addEventListener("click",()=>Ar("overview"));var xn=Je("#materialsModal"),iu=()=>{xn&&(xn.hidden=!1,xn.offsetWidth,xn.classList.add("open"))},Fl=()=>{xn&&(xn.classList.remove("open"),setTimeout(()=>{xn.hidden=!0},220))};xn&&(Je("#openMaterials").addEventListener("click",iu),Je("#materialsClose").addEventListener("click",Fl),xn.addEventListener("click",r=>{r.target===xn&&Fl()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&!xn.hidden&&Fl()}),document.querySelectorAll("[data-open-materials]").forEach(r=>r.addEventListener("click",e=>{e.preventDefault(),iu()})));var yu=new Ft({color:16777215,transparent:!0,opacity:.95,side:oi,depthWrite:!1}),jf=new Ft({color:3108822,transparent:!0,opacity:.85,side:oi,depthWrite:!1}),Vn=new de(new ai(2,2.38,48),yu),Oi=new de(new ai(2.65,2.79,48),jf);Vn.rotation.x=-Math.PI/2;Oi.rotation.x=-Math.PI/2;Vn.visible=Oi.visible=!1;It.add(Vn,Oi);function Mu(){let r=fu.find(e=>e.key===_u&&!e.map);if(!r){Vn.visible=Oi.visible=!1;return}Vn.position.set(r.pos[0],r.pos[1]+.4,r.pos[2]),Oi.position.copy(Vn.position),Vn.visible=Oi.visible=!0}var rn=null;function Wl(r,e={}){let t=mu(r),n=new E(...t.pos),i=new E(...t.target);if(li()&&r!=="overview"&&r!=="middle"&&r!=="field"&&r!=="library"&&r!=="gate"&&r!=="plan"){let s=new E().subVectors(n,i).multiplyScalar(1.16);n.copy(i).add(s)}if(Ba){ht.position.copy(n),Ke.target.copy(i),Ke.update();return}rn={start:performance.now(),dur:e.dur||1250,fromPos:ht.position.clone(),fromTarget:Ke.target.clone(),toPos:n,toTarget:i},Ke.autoRotate=!1,Je("#toggleRotate").setAttribute("aria-pressed","false")}function Yf(r){if(!rn)return;let e=ou((r-rn.start)/rn.dur),t=lu(e);ht.position.lerpVectors(rn.fromPos,rn.toPos,t),Ke.target.lerpVectors(rn.fromTarget,rn.toTarget,t),e>=1&&(rn=null)}function Eu(r){let e=Je(`.view-btn[data-view="${r}"]`);if(!e)return;Fa(".view-btn").forEach(i=>i.setAttribute("aria-pressed","false")),e.setAttribute("aria-pressed","true"),ci=r==="middle"?"middle":"both";let t=Je("#top");t.classList.toggle("focused",r!=="overview"),t.classList.toggle("view-around",r==="around"),t.classList.toggle("view-middle",r==="middle"),Ar({overview:"overview",plan:"overview",around:"overview",field:"field",gate:"gate",library:"library",middle:"middle"}[r]||"overview",{keepView:!0}),Wl(r)}Fa(".view-btn").forEach(r=>r.addEventListener("click",()=>Eu(r.dataset.view)));Ke.addEventListener("start",()=>{rn=null,Ke.autoRotate&&(Ke.autoRotate=!1,Je("#toggleRotate").setAttribute("aria-pressed","false")),br.classList.add("dragging")});Ke.addEventListener("end",()=>br.classList.remove("dragging"));Wn.addEventListener("wheel",()=>{rn=null},{passive:!0});Je("#toggleLabels").addEventListener("click",r=>{Er=!Er,r.currentTarget.setAttribute("aria-pressed",String(Er)),ps.style.opacity=Er?"1":"0",Er||za.forEach(e=>e.el.classList.remove("visible"))});Je("#toggleRotate").addEventListener("click",r=>{Ke.autoRotate=!Ke.autoRotate,r.currentTarget.setAttribute("aria-pressed",String(Ke.autoRotate)),rn=null});var Oa=new ss,Sr=new oe,us=null;Wn.addEventListener("pointerdown",r=>{us={x:r.clientX,y:r.clientY}});Wn.addEventListener("pointerup",r=>{if(!us)return;let e=Math.hypot(r.clientX-us.x,r.clientY-us.y);if(us=null,e>6)return;let t=Wn.getBoundingClientRect();Sr.x=(r.clientX-t.left)/t.width*2-1,Sr.y=-((r.clientY-t.top)/t.height)*2+1,Oa.setFromCamera(Sr,ht);let n=Oa.intersectObjects(hi,!1);if(n.length){let i=n[0].object,s=null;for(;i&&!s;)s=i.userData.infoKey||null,i=i.parent;s&&Ar(s)}});var Bl=0;Wn.addEventListener("pointermove",r=>{r.buttons||Bl||(Bl=requestAnimationFrame(()=>{Bl=0;let e=Wn.getBoundingClientRect();Sr.x=(r.clientX-e.left)/e.width*2-1,Sr.y=-((r.clientY-e.top)/e.height)*2+1,Oa.setFromCamera(Sr,ht);let t=Oa.intersectObjects(hi,!1);Wn.style.cursor=t.length?"pointer":""}))});var Rn=new Qe,Su=new Ft({color:8311039,transparent:!0,opacity:.12,depthWrite:!1,side:oi,blending:Tl}),bu=new de(new gt(150,156),Su);bu.rotation.x=-Math.PI/2;Rn.add(bu);var wu=new Qt({color:5945343,transparent:!0,opacity:.85}),qf=new Wt(new et().setFromPoints(Ua.map(([r,e])=>new E(r,.08,e))),wu);Rn.add(qf);var Tu=new Ft({color:9361407,transparent:!0,opacity:.1,depthWrite:!1,side:oi,blending:Tl});for(let[r,e]of[[-71,-74],[28,-74],[70,-10],[70,50],[58,73],[-62,73],[-71,62]]){let t=new de(new gt(.9,28),Tu);t.position.set(r,.1,e),Rn.add(t)}Rn.visible=!1;Rn.position.y=He;It.add(Rn);var Rt={active:!1,start:0,dur:2500,progress:Ba?1:0,started:!1},Hl=Je("#projectionHud"),kl=Je("#projectionBar"),Gl=Je("#projectionPct");function Xl(r=380,e=2500){if(Ba){ft.scale.y=1,Rt.active=!1,Rt.progress=1,ps.classList.remove("projecting"),Hl.classList.remove("show");return}Rt.active=!0,Rt.started=!0,Rt.start=performance.now()+r,Rt.dur=e,Rt.progress=0,ft.scale.y=.001,Rn.visible=!0,Rn.position.y=He,ps.classList.add("projecting"),Hl.classList.add("show"),kl.style.width="0%",Gl.textContent="0%"}function Zf(r){if(!Rt.active)return;let e=ou((r-Rt.start)/Rt.dur);if(e<=0){kl.style.width="0%",Gl.textContent="0%";return}let t=lu(e);Rt.progress=t,ft.scale.y=Math.max(.001,t),Rn.position.y=He+t*23.5,Su.opacity=.09+.08*Math.sin(e*Math.PI),wu.opacity=.3+.65*Math.sin(e*Math.PI),Tu.opacity=.04+.1*Math.sin(e*Math.PI),kl.style.width=Math.round(e*100)+"%",Gl.textContent=Math.round(e*100)+"%",e>=1&&(Rt.active=!1,Rt.progress=1,ft.scale.y=1,Rn.visible=!1,ps.classList.remove("projecting"),Hl.classList.remove("show"))}Je("#replayProjection").addEventListener("click",()=>{Ar("overview"),Fa(".view-btn").forEach(r=>r.setAttribute("aria-pressed",r.dataset.view==="overview"?"true":"false")),Je("#top").classList.remove("focused"),Je("#top").classList.remove("view-around"),Je("#top").classList.remove("view-middle"),ci="both",Wl("overview",{dur:900}),Xl(160,2400)});Mf();Tf();Af();Rf();Lf();Uf();Cf();Nf();wf();Sf();Ef();bf();Vf();xu(zl.overview,!0);Mu();var ru=new wa,su=!1;function Au(){let r=br.clientWidth,e=br.clientHeight;if(!r||!e)return;yn.setSize(r,e,!1),ht.aspect=r/e;let t=r<=960?1.18:1;ht.fov=r<=560?38:r<=960?35:33,ht.updateProjectionMatrix()}window.addEventListener("resize",Au);Au();function Jf(){let r=mu("overview"),e=new E(...r.target),t=new E(...r.pos);ht.position.copy(t),Ke.target.copy(e),Ke.update()}Jf();var au=Je("#compassDial");function Kf(){if(!au)return;let r=Ke.target.x-ht.position.x,e=Ke.target.z-ht.position.z,t=Math.atan2(-r,-e)*180/Math.PI;au.style.transform=`rotate(${t.toFixed(1)}deg)`}Ba?ft.scale.y=1:Xl(480,2600);function Ru(r){requestAnimationFrame(Ru);let e=Math.min(ru.getDelta(),.05),t=ru.elapsedTime;Zf(r),!su&&Rt.started&&!Rt.active&&(su=!0),Yf(r),Ke.update(),Kf();let n=ht.position.distanceTo(Ke.target);It.fog.near=Math.max(420,n*1.15),It.fog.far=Math.max(1050,n*2.7),ht.position.y<1.6&&(ht.position.y=1.6,ht.lookAt(Ke.target));for(let i of du){i.s=(i.s+i.speed*e)%i.total;let[s,a]=i.pointAt(i.s);i.holder.position.set(s,He+.17+Math.abs(Math.sin((i.s+i.speed*2)*1.2))*.05,a)}for(let i of pu){i.t=(i.t+i.speed*e)%i.span;let s=i.to>i.from,a=i.from+(s?i.t:-i.t);i.axis==="x"?i.car.position.set(a,.03,i.lane):i.car.position.set(i.lane,.03,a)}if(Vn.visible){let i=1+Math.sin(t*3.2)*.12;Vn.scale.setScalar(i),Oi.scale.setScalar(1+Math.sin(t*3.2+1.3)*.1),yu.opacity=.7+Math.sin(t*3.2)*.22}Wf(),yn.render(It,ht)}requestAnimationFrame(Ru);window.__campus={scene:It,camera:ht,controls:Ke,buildingsRoot:ft,selectInfo:Ar,flyTo:Wl,startProjection:Xl};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
