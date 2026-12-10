(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ml="174",Sd=0,wc=1,wd=2,qh=1,Yh=2,gi=3,Oi=0,Pn=1,Ze=2,_i=0,Ls=1,ss=2,Tc=3,Ec=4,Td=5,ji=100,Ed=101,Ad=102,Cd=103,Pd=104,Rd=200,Ld=201,Id=202,Dd=203,Lr=204,Ir=205,Ud=206,Bd=207,Nd=208,Od=209,kd=210,Fd=211,zd=212,Hd=213,Gd=214,Dr=0,Ur=1,Br=2,Os=3,Nr=4,Or=5,kr=6,Fr=7,Kh=0,Vd=1,Wd=2,Ni=0,$h=1,Zh=2,Jh=3,bl=4,jh=5,Qh=6,tu=7,eu=300,ks=301,Fs=302,zr=303,Hr=304,Ta=306,xo=1e3,ts=1001,Gr=1002,ii=1003,Xd=1004,ko=1005,ci=1006,$a=1007,es=1008,Si=1009,nu=1010,iu=1011,_o=1012,Sl=1013,os=1014,vi=1015,yi=1016,wl=1017,Tl=1018,zs=1020,su=35902,ou=1021,au=1022,ni=1023,ru=1024,lu=1025,Is=1026,Hs=1027,cu=1028,El=1029,hu=1030,Al=1031,Cl=1033,fa=33776,pa=33777,ma=33778,ga=33779,Vr=35840,Wr=35841,Xr=35842,qr=35843,Yr=36196,Kr=37492,$r=37496,Zr=37808,Jr=37809,jr=37810,Qr=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,ol=37817,al=37818,rl=37819,ll=37820,cl=37821,va=36492,hl=36494,ul=36495,uu=36283,dl=36284,fl=36285,pl=36286,qd=3200,Yd=3201,du=0,Kd=1,Bi="",$e="srgb",Gs="srgb-linear",ya="linear",Ne="srgb",ps=7680,Ac=519,$d=512,Zd=513,Jd=514,fu=515,jd=516,Qd=517,tf=518,ef=519,Cc=35044,Pc="300 es",xi=2e3,Ma=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rc=1234567;const fo=Math.PI/180,yo=180/Math.PI;function Ks(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Pl(i,t){return(i%t+t)%t}function nf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sf(i,t,e){return i!==t?(e-i)/(t-i):0}function po(i,t,e){return(1-e)*i+e*t}function of(i,t,e,n){return po(i,t,1-Math.exp(-e*n))}function af(i,t=1){return t-Math.abs(Pl(i,t*2)-t)}function rf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hf(i,t){return i+Math.random()*(t-i)}function uf(i){return i*(.5-Math.random())}function df(i){i!==void 0&&(Rc=i);let t=Rc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ff(i){return i*fo}function pf(i){return i*yo}function mf(i){return(i&i-1)===0&&i!==0}function gf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xf(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),h=o((t+n)/2),c=a((t+n)/2),u=o((t-n)/2),d=a((t-n)/2),f=o((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(r*c,l*u,l*d,r*h);break;case"YZY":i.set(l*d,r*c,l*u,r*h);break;case"ZXZ":i.set(l*u,l*d,r*c,r*h);break;case"XZX":i.set(r*c,l*g,l*f,r*h);break;case"YXY":i.set(l*f,r*c,l*g,r*h);break;case"ZYZ":i.set(l*g,l*f,r*c,r*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _t={DEG2RAD:fo,RAD2DEG:yo,generateUUID:Ks,clamp:ve,euclideanModulo:Pl,mapLinear:nf,inverseLerp:sf,lerp:po,damp:of,pingpong:af,smoothstep:rf,smootherstep:lf,randInt:cf,randFloat:hf,randFloatSpread:uf,seededRandom:df,degToRad:ff,radToDeg:pf,isPowerOfTwo:mf,ceilPowerOfTwo:gf,floorPowerOfTwo:vf,setQuaternionFromProperEuler:xf,normalize:Tn,denormalize:Ps};class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,s,o,a,r,l,h){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h)}set(t,e,n,s,o,a,r,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=r,c[3]=e,c[4]=o,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],w=s[4],y=s[7],D=s[2],R=s[5],I=s[8];return o[0]=a*v+r*_+l*D,o[3]=a*m+r*w+l*R,o[6]=a*p+r*y+l*I,o[1]=h*v+c*_+u*D,o[4]=h*m+c*w+u*R,o[7]=h*p+c*y+u*I,o[2]=d*v+f*_+g*D,o[5]=d*m+f*w+g*R,o[8]=d*p+f*y+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*r*h-n*o*c+n*r*l+s*o*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],u=c*a-r*h,d=r*l-c*o,f=h*o-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*h-c*n)*v,t[2]=(r*n-s*a)*v,t[3]=d*v,t[4]=(c*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),h=Math.sin(o);return this.set(n*l,n*h,-n*(l*a+h*r)+a+t,-s*h,s*l,-s*(-h*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Za=new fe;function pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){const i=Mo("canvas");return i.style.display="block",i}const Lc={};function $i(i){i in Lc||(Lc[i]=!0,console.warn(i))}function yf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Mf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ic=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){const i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ne&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ya:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const Le=Sf();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class wf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=Mo("canvas")),ms.width=t.width,ms.height=t.height;const n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ms}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Mi(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tf=0;class Rl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Ja(s[a].image)):o.push(Ja(s[a]))}else o=Ja(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ef=0;class bn extends Ys{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,n=ts,s=ts,o=ci,a=es,r=ni,l=Si,h=bn.DEFAULT_ANISOTROPY,c=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ks(),this.name="",this.source=new Rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=eu;bn.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,n=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(h+1)/2,y=(f+1)/2,D=(p+1)/2,R=(c+d)/4,I=(u+v)/4,O=(g+m)/4;return w>y&&w>D?w<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(w),s=R/n,o=I/n):y>D?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=R/s,o=O/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=I/o,s=O/o),this.set(n,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-c)/_,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Af extends Ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends Af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cf extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3];const d=o[a+0],f=o[a+1],g=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(r===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||h!==f||c!==g){let m=1-r;const p=l*d+h*f+c*g+u*v,_=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const D=Math.sqrt(w),R=Math.atan2(D,p*_);m=Math.sin(m*R)/D,r=Math.sin(r*R)/D}const y=r*_;if(l=l*m+d*y,h=h*m+f*y,c=c*m+g*y,u=u*m+v*y,m===1-r){const D=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=D,h*=D,c*=D,u*=D}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=o[a],d=o[a+1],f=o[a+2],g=o[a+3];return t[e]=r*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-r*f,t[e+2]=h*g+c*f+r*d-l*u,t[e+3]=c*g-r*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,h=r(n/2),c=r(s/2),u=r(o/2),d=l(n/2),f=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-h)*f,this._z=(a-s)*f}else if(n>r&&n>u){const f=2*Math.sqrt(1+n-r-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(o+h)/f}else if(r>u){const f=2*Math.sqrt(1+r-n-u);this._w=(o-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-n-r);this._w=(a-s)/f,this._x=(o+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*r+s*h-o*l,this._y=s*c+a*l+o*r-n*h,this._z=o*c+a*h+n*l-s*r,this._w=a*c-n*r-s*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,r),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,n=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,h=2*(a*s-r*n),c=2*(r*e-o*s),u=2*(o*n-a*e);return this.x=e+l*h+a*u-r*c,this.y=n+l*c+r*h-o*u,this.z=s+l*u+o*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new S,Uc=new Ao;class Co{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(o,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ao),zo.subVectors(this.max,ao),gs.subVectors(t.a,ao),vs.subVectors(t.b,ao),xs.subVectors(t.c,ao),Pi.subVectors(vs,gs),Ri.subVectors(xs,vs),Vi.subVectors(gs,xs);let e=[0,-Pi.z,Pi.y,0,-Ri.z,Ri.y,0,-Vi.z,Vi.y,Pi.z,0,-Pi.x,Ri.z,0,-Ri.x,Vi.z,0,-Vi.x,-Pi.y,Pi.x,0,-Ri.y,Ri.x,0,-Vi.y,Vi.x,0];return!Qa(e,gs,vs,xs,zo)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,gs,vs,xs,zo))?!1:(Ho.crossVectors(Pi,Ri),e=[Ho.x,Ho.y,Ho.z],Qa(e,gs,vs,xs,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ui=[new S,new S,new S,new S,new S,new S,new S,new S],$n=new S,Fo=new Co,gs=new S,vs=new S,xs=new S,Pi=new S,Ri=new S,Vi=new S,ao=new S,zo=new S,Ho=new S,Wi=new S;function Qa(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Wi.fromArray(i,o);const r=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),h=e.dot(Wi),c=n.dot(Wi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>r)return!1}return!0}const Pf=new Co,ro=new S,tr=new S;class Ea{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);const e=ro.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(tr)),this.expandByPoint(ro.copy(t.center).sub(tr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new S,er=new S,Go=new S,Li=new S,nr=new S,Vo=new S,ir=new S;class gu{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){er.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(er);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Go),r=Li.dot(this.direction),l=-Li.dot(Go),h=Li.lengthSq(),c=Math.abs(1-a*a);let u,d,f,g;if(c>0)if(u=a*l-r,d=a*r-l,g=o*c,u>=0)if(d>=-g)if(d<=g){const v=1/c;u*=v,d*=v,f=u*(u+a*d+2*r)+d*(a*u+d+2*l)+h}else d=o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*o+r)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+h):(u=Math.max(0,-(a*o+r)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(er).addScaledVector(Go,d),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),s=di.dot(di)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(o=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),u>=0?(r=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,o){nr.subVectors(e,t),Vo.subVectors(n,t),ir.crossVectors(nr,Vo);let a=this.direction.dot(ir),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Li.subVectors(this.origin,t);const l=r*this.direction.dot(Vo.crossVectors(Li,Vo));if(l<0)return null;const h=r*this.direction.dot(nr.cross(Li));if(h<0||l+h>a)return null;const c=-r*Li.dot(ir);return c<0?null:this.at(c/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(t,e,n,s,o,a,r,l,h,c,u,d,f,g,v,m){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h,c,u,d,f,g,v,m)}set(t,e,n,s,o,a,r,l,h,c,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),o=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=a*c,f=a*u,g=r*c,v=r*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-v*h,e[9]=-r*l,e[2]=v-d*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d+v*r,e[4]=g*r-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-r,e[2]=f*r-g,e[6]=v+d*r,e[10]=a*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d-v*r,e[4]=-a*u,e[8]=g+f*r,e[1]=f+g*r,e[5]=a*c,e[9]=v-d*r,e[2]=-a*h,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const d=a*c,f=a*u,g=r*c,v=r*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-g,e[2]=-h,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*h,g=r*l,v=r*h;e[0]=l*c,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*c,e[9]=-r*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*h,g=r*l,v=r*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=r*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Lf)}lookAt(t,e,n){const s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ii.crossVectors(n,Bn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ii.crossVectors(n,Bn)),Ii.normalize(),Wo.crossVectors(Bn,Ii),s[0]=Ii.x,s[4]=Wo.x,s[8]=Bn.x,s[1]=Ii.y,s[5]=Wo.y,s[9]=Bn.y,s[2]=Ii.z,s[6]=Wo.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],w=n[7],y=n[11],D=n[15],R=s[0],I=s[4],O=s[8],A=s[12],M=s[1],B=s[5],k=s[9],G=s[13],H=s[2],K=s[6],q=s[10],it=s[14],tt=s[3],gt=s[7],Ct=s[11],It=s[15];return o[0]=a*R+r*M+l*H+h*tt,o[4]=a*I+r*B+l*K+h*gt,o[8]=a*O+r*k+l*q+h*Ct,o[12]=a*A+r*G+l*it+h*It,o[1]=c*R+u*M+d*H+f*tt,o[5]=c*I+u*B+d*K+f*gt,o[9]=c*O+u*k+d*q+f*Ct,o[13]=c*A+u*G+d*it+f*It,o[2]=g*R+v*M+m*H+p*tt,o[6]=g*I+v*B+m*K+p*gt,o[10]=g*O+v*k+m*q+p*Ct,o[14]=g*A+v*G+m*it+p*It,o[3]=_*R+w*M+y*H+D*tt,o[7]=_*I+w*B+y*K+D*gt,o[11]=_*O+w*k+y*q+D*Ct,o[15]=_*A+w*G+y*it+D*It,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*h*u-o*r*d+n*h*d+s*r*f-n*l*f)+v*(+e*l*f-e*h*d+o*a*d-s*a*f+s*h*c-o*l*c)+m*(+e*h*u-e*r*f-o*a*u+n*a*f+o*r*c-n*h*c)+p*(-s*r*c-e*l*u+e*r*d+s*a*u-n*a*d+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*h-v*d*h+v*l*f-r*m*f-u*l*p+r*d*p,w=g*d*h-c*m*h-g*l*f+a*m*f+c*l*p-a*d*p,y=c*v*h-g*u*h+g*r*f-a*v*f-c*r*p+a*u*p,D=g*u*l-c*v*l-g*r*d+a*v*d+c*r*m-a*u*m,R=e*_+n*w+s*y+o*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return t[0]=_*I,t[1]=(v*d*o-u*m*o-v*s*f+n*m*f+u*s*p-n*d*p)*I,t[2]=(r*m*o-v*l*o+v*s*h-n*m*h-r*s*p+n*l*p)*I,t[3]=(u*l*o-r*d*o-u*s*h+n*d*h+r*s*f-n*l*f)*I,t[4]=w*I,t[5]=(c*m*o-g*d*o+g*s*f-e*m*f-c*s*p+e*d*p)*I,t[6]=(g*l*o-a*m*o-g*s*h+e*m*h+a*s*p-e*l*p)*I,t[7]=(a*d*o-c*l*o+c*s*h-e*d*h-a*s*f+e*l*f)*I,t[8]=y*I,t[9]=(g*u*o-c*v*o-g*n*f+e*v*f+c*n*p-e*u*p)*I,t[10]=(a*v*o-g*r*o+g*n*h-e*v*h-a*n*p+e*r*p)*I,t[11]=(c*r*o-a*u*o-c*n*h+e*u*h+a*n*f-e*r*f)*I,t[12]=D*I,t[13]=(c*v*s-g*u*s+g*n*d-e*v*d-c*n*m+e*u*m)*I,t[14]=(g*r*s-a*v*s-g*n*l+e*v*l+a*n*m-e*r*m)*I,t[15]=(a*u*s-c*r*s+c*n*l-e*u*l-a*n*d+e*r*d)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,h=o*a,c=o*r;return this.set(h*a+n,h*r-s*l,h*l+s*r,0,h*r+s*l,c*r+n,c*l-s*a,0,h*l-s*r,c*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,h=o+o,c=a+a,u=r+r,d=o*h,f=o*c,g=o*u,v=a*c,m=a*u,p=r*u,_=l*h,w=l*c,y=l*u,D=n.x,R=n.y,I=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+y)*D,s[2]=(g-w)*D,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+p))*R,s[6]=(m+_)*R,s[7]=0,s[8]=(g+w)*I,s[9]=(m-_)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=_s.set(s[0],s[1],s[2]).length();const a=_s.set(s[4],s[5],s[6]).length(),r=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);const h=1/o,c=1/a,u=1/r;return Zn.elements[0]*=h,Zn.elements[1]*=h,Zn.elements[2]*=h,Zn.elements[4]*=c,Zn.elements[5]*=c,Zn.elements[6]*=c,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=xi){const l=this.elements,h=2*o/(e-t),c=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(r===xi)f=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Ma)f=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=xi){const l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-o),d=(e+t)*h,f=(n+s)*c;let g,v;if(r===xi)g=(a+o)*u,v=-2*u;else if(r===Ma)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _s=new S,Zn=new Ye,Rf=new S(0,0,0),Lf=new S(1,1,1),Ii=new S,Wo=new S,Bn=new S,Bc=new Ye,Nc=new Ao;class Vn{constructor(t=0,e=0,n=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class vu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let If=0;const Oc=new S,ys=new Ao,fi=new Ye,Xo=new S,lo=new S,Df=new S,Uf=new Ao,kc=new S(1,0,0),Fc=new S(0,1,0),zc=new S(0,0,1),Hc={type:"added"},Bf={type:"removed"},Ms={type:"childadded",child:null},sr={type:"childremoved",child:null};class dn extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new S,e=new Vn,n=new Ao,s=new S(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new fe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(Fc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(Fc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(lo,Xo,this.up):fi.lookAt(Xo,lo,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(fi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),sr.child=t,this.dispatchEvent(sr),sr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,h=this.material.length;l<h;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(r){const l=[];for(const h in r){const c=r[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}dn.DEFAULT_UP=new S(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new S,pi=new S,or=new S,mi=new S,bs=new S,Ss=new S,Gc=new S,ar=new S,rr=new S,lr=new S,cr=new ke,hr=new ke,ur=new ke;class ei{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Jn.subVectors(s,e),pi.subVectors(n,e),or.subVectors(t,e);const a=Jn.dot(Jn),r=Jn.dot(pi),l=Jn.dot(or),h=pi.dot(pi),c=pi.dot(or),u=a*h-r*r;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(h*l-r*c)*d,g=(a*c-r*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(r,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return cr.setScalar(0),hr.setScalar(0),ur.setScalar(0),cr.fromBufferAttribute(t,e),hr.fromBufferAttribute(t,n),ur.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cr,o.x),a.addScaledVector(hr,o.y),a.addScaledVector(ur,o.z),a}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),pi.subVectors(t,e),Jn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Jn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;bs.subVectors(s,n),Ss.subVectors(o,n),ar.subVectors(t,n);const l=bs.dot(ar),h=Ss.dot(ar);if(l<=0&&h<=0)return e.copy(n);rr.subVectors(t,s);const c=bs.dot(rr),u=Ss.dot(rr);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(bs,a);lr.subVectors(t,o);const f=bs.dot(lr),g=Ss.dot(lr);if(g>=0&&f<=g)return e.copy(o);const v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return r=h/(h-g),e.copy(n).addScaledVector(Ss,r);const m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return Gc.subVectors(o,s),r=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(Gc,r);const p=1/(m+v+d);return a=v*p,r=d*p,e.copy(n).addScaledVector(bs,a).addScaledVector(Ss,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},qo={h:0,s:0,l:0};function dr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=Pl(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=dr(a,o,t+1/3),this.g=dr(a,o,t),this.b=dr(a,o,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Le.fromWorkingColorSpace(xn.copy(this),t),Math.round(ve(xn.r*255,0,255))*65536+Math.round(ve(xn.g*255,0,255))*256+Math.round(ve(xn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,s=xn.g,o=xn.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,h;const c=(r+a)/2;if(r===a)l=0,h=0;else{const u=a-r;switch(h=c<=.5?u/(a+r):u/(2-a-r),a){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=$e){Le.fromWorkingColorSpace(xn.copy(this),t);const e=xn.r,n=xn.g,s=xn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(qo);const n=po(Di.h,qo.h,e),s=po(Di.s,qo.s,e),o=po(Di.l,qo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ce;ce.NAMES=xu;let Nf=0;class $s extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Ls,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lr,this.blendDst=Ir,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ir&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ye extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const en=new S,Yo=new Rt;let Of=0;class Rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array),o=Tn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cc&&(t.usage=this.usage),t}}class _u extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yu extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ue extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kf=0;const Hn=new Ye,fr=new dn,ws=new S,Nn=new Co,co=new Co,hn=new S;class ln extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?yu:_u)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new fe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return fr.lookAt(t),fr.updateMatrix(),this.applyMatrix4(fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];co.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(Nn.min,co.min),Nn.expandByPoint(hn),hn.addVectors(Nn.max,co.max),Nn.expandByPoint(hn)):(Nn.expandByPoint(co.min),Nn.expandByPoint(co.max))}Nn.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)hn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let h=0,c=r.count;h<c;h++)hn.fromBufferAttribute(r,h),l&&(ws.fromBufferAttribute(t,h),hn.add(ws)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let O=0;O<n.count;O++)r[O]=new S,l[O]=new S;const h=new S,c=new S,u=new S,d=new Rt,f=new Rt,g=new Rt,v=new S,m=new S;function p(O,A,M){h.fromBufferAttribute(n,O),c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,O),f.fromBufferAttribute(o,A),g.fromBufferAttribute(o,M),c.sub(h),u.sub(h),f.sub(d),g.sub(d);const B=1/(f.x*g.y-g.x*f.y);isFinite(B)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(B),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(B),r[O].add(v),r[A].add(v),r[M].add(v),l[O].add(m),l[A].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let O=0,A=_.length;O<A;++O){const M=_[O],B=M.start,k=M.count;for(let G=B,H=B+k;G<H;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const w=new S,y=new S,D=new S,R=new S;function I(O){D.fromBufferAttribute(s,O),R.copy(D);const A=r[O];w.copy(A),w.sub(D.multiplyScalar(D.dot(A))).normalize(),y.crossVectors(R,A);const B=y.dot(l[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,B)}for(let O=0,A=_.length;O<A;++O){const M=_[O],B=M.start,k=M.count;for(let G=B,H=B+k;G<H;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new S,o=new S,a=new S,r=new S,l=new S,h=new S,c=new S,u=new S;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,o),u.subVectors(s,o),c.cross(u),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),r.add(c),l.add(c),h.add(c),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,o),u.subVectors(s,o),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(r,l){const h=r.array,c=r.itemSize,u=r.normalized,d=new h.constructor(l.length*c);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new Rn(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],h=t(l,n);e.setAttribute(r,h)}const o=this.morphAttributes;for(const r in o){const l=[],h=o[r];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const h=a[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const o=t.morphAttributes;for(const h in o){const c=[],u=o[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vc=new Ye,Xi=new gu,Ko=new Ea,Wc=new S,$o=new S,Zo=new S,Jo=new S,pr=new S,jo=new S,Xc=new S,Qo=new S;class C extends dn{constructor(t=new ln,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){jo.set(0,0,0);for(let l=0,h=o.length;l<h;l++){const c=r[l],u=o[l];c!==0&&(pr.fromBufferAttribute(u,t),a?jo.addScaledVector(pr,c):jo.addScaledVector(pr.sub(e),c))}e.add(jo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(o),Xi.copy(t.ray).recast(t.near),!(Ko.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ko,Wc)===null||Xi.origin.distanceToSquared(Wc)>(t.far-t.near)**2))&&(Vc.copy(o).invert(),Xi.copy(t.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,h=o.attributes.uv,c=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,D=w;y<D;y+=3){const R=r.getX(y),I=r.getX(y+1),O=r.getX(y+2);s=ta(this,p,t,n,h,c,u,R,I,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=r.getX(m),w=r.getX(m+1),y=r.getX(m+2);s=ta(this,a,t,n,h,c,u,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,D=w;y<D;y+=3){const R=y,I=y+1,O=y+2;s=ta(this,p,t,n,h,c,u,R,I,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,w=m+1,y=m+2;s=ta(this,a,t,n,h,c,u,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ff(i,t,e,n,s,o,a,r){let l;if(t.side===Pn?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===Oi,r),l===null)return null;Qo.copy(r),Qo.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Qo);return h<e.near||h>e.far?null:{distance:h,point:Qo.clone(),object:i}}function ta(i,t,e,n,s,o,a,r,l,h){i.getVertexPosition(r,$o),i.getVertexPosition(l,Zo),i.getVertexPosition(h,Jo);const c=Ff(i,t,e,n,$o,Zo,Jo,Xc);if(c){const u=new S;ei.getBarycoord(Xc,$o,Zo,Jo,u),s&&(c.uv=ei.getInterpolatedAttribute(s,r,l,h,u,new Rt)),o&&(c.uv1=ei.getInterpolatedAttribute(o,r,l,h,u,new Rt)),a&&(c.normal=ei.getInterpolatedAttribute(a,r,l,h,u,new S),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:r,b:l,c:h,normal:new S,materialIndex:0};ei.getNormal($o,Zo,Jo,d.normal),c.face=d,c.barycoord=u}return c}class Et extends ln{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,o,0),g("z","y","x",1,-1,n,e,-t,a,o,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(u,2));function g(v,m,p,_,w,y,D,R,I,O,A){const M=y/I,B=D/O,k=y/2,G=D/2,H=R/2,K=I+1,q=O+1;let it=0,tt=0;const gt=new S;for(let Ct=0;Ct<q;Ct++){const It=Ct*B-G;for(let Lt=0;Lt<K;Lt++){const pe=Lt*M-k;gt[v]=pe*_,gt[m]=It*w,gt[p]=H,h.push(gt.x,gt.y,gt.z),gt[v]=0,gt[m]=0,gt[p]=R>0?1:-1,c.push(gt.x,gt.y,gt.z),u.push(Lt/I),u.push(1-Ct/O),it+=1}}for(let Ct=0;Ct<O;Ct++)for(let It=0;It<I;It++){const Lt=d+It+K*Ct,pe=d+It+K*(Ct+1),st=d+(It+1)+K*(Ct+1),yt=d+(It+1)+K*Ct;l.push(Lt,pe,yt),l.push(pe,st,yt),tt+=6}r.addGroup(f,tt,A),f+=tt,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function En(i){const t={};for(let e=0;e<i.length;e++){const n=Vs(i[e]);for(const s in n)t[s]=n[s]}return t}function zf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const bo={clone:Vs,merge:En};var Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class bu extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new S,qc=new Rt,Yc=new Rt;class On extends bu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,qc,Yc),e.subVectors(Yc,qc)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,Es=1;class Vf extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(Ts,Es,t,e);s.layers=this.layers,this.add(s);const o=new On(Ts,Es,t,e);o.layers=this.layers,this.add(o);const a=new On(Ts,Es,t,e);a.layers=this.layers,this.add(a);const r=new On(Ts,Es,t,e);r.layers=this.layers,this.add(r);const l=new On(Ts,Es,t,e);l.layers=this.layers,this.add(l);const h=new On(Ts,Es,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const h of e)this.remove(h);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Su extends bn{constructor(t,e,n,s,o,a,r,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,n,s,o,a,r,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wf extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Su(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),o=new An({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:_i});o.uniforms.tEquirect.value=e;const a=new C(s,o),r=e.minFilter;return e.minFilter===es&&(e.minFilter=ci),new Vf(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class Nt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xf={type:"move"};class mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ll{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(t),this.density=e}clone(){return new Ll(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wu extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const gr=new S,qf=new S,Yf=new fe;class Zi{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=gr.subVectors(n,e).cross(qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(gr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yf.getNormalMatrix(t),s=this.coplanarPoint(gr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new Ea,ea=new S;class Il{constructor(t=new Zi,e=new Zi,n=new Zi,s=new Zi,o=new Zi,a=new Zi){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],w=s[14],y=s[15];if(n[0].setComponents(l-o,d-h,m-f,y-p).normalize(),n[1].setComponents(l+o,d+h,m+f,y+p).normalize(),n[2].setComponents(l+a,d+c,m+g,y+_).normalize(),n[3].setComponents(l-a,d-c,m-g,y-_).normalize(),n[4].setComponents(l-r,d-u,m-v,y-w).normalize(),e===xi)n[5].setComponents(l+r,d+u,m+v,y+w).normalize();else if(e===Ma)n[5].setComponents(r,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Aa extends $s{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kc=new Ye,ml=new gu,na=new Ea,ia=new S;class Dl extends dn{constructor(t=new ln,e=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=o,t.ray.intersectsSphere(na)===!1)return;Kc.copy(s).invert(),ml.copy(t.ray).applyMatrix4(Kc);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=h.getX(g);ia.fromBufferAttribute(u,m),$c(ia,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)ia.fromBufferAttribute(u,g),$c(ia,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function $c(i,t,e,n,s,o,a){const r=ml.distanceSqToPoint(i);if(r<e){const l=new S;ml.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class zi extends bn{constructor(t,e,n,s,o,a,r,l,h){super(t,e,n,s,o,a,r,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tu extends bn{constructor(t,e,n,s,o,a,r,l,h,c=Is){if(c!==Is&&c!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Is&&(n=os),n===void 0&&c===Hs&&(n=zs),super(null,s,o,a,r,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,h;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),h=n[s]-a,h<0)r=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const c=n[s],d=n[s+1]-c,f=(a-c)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new Rt:new S);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new S,s=[],o=[],a=[],r=new S,l=new Ye;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new S)}o[0]=new S,a[0]=new S;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ve(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(r,g))}a[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ve(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ul extends hi{constructor(t=0,e=0,n=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new Rt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),h=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kf extends Ul{constructor(t,e,n,s,o,a){super(t,e,n,n,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Bl(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,h){s(a,r,h*(r-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,h,c,u){let d=(a-o)/h-(r-o)/(h+c)+(r-a)/c,f=(r-a)/c-(l-a)/(c+u)+(l-r)/u;d*=c,f*=c,s(a,r,d,f)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const sa=new S,vr=new Bl,xr=new Bl,_r=new Bl;class $f extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new S){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let h,c;this.closed||r>0?h=s[(r-1)%o]:(sa.subVectors(s[0],s[1]).add(s[0]),h=sa);const u=s[r%o],d=s[(r+1)%o];if(this.closed||r+2<o?c=s[(r+2)%o]:(sa.subVectors(s[o-1],s[o-2]).add(s[o-1]),c=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),vr.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,v,m),xr.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,v,m),_r.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(vr.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),xr.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),_r.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(vr.calc(l),xr.calc(l),_r.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new S().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zc(i,t,e,n,s){const o=(n-t)*.5,a=(s-e)*.5,r=i*i,l=i*r;return(2*e-2*n+o+a)*l+(-3*e+3*n-2*o-a)*r+o*i+e}function Zf(i,t){const e=1-i;return e*e*t}function Jf(i,t){return 2*(1-i)*i*t}function jf(i,t){return i*i*t}function mo(i,t,e,n){return Zf(i,t)+Jf(i,e)+jf(i,n)}function Qf(i,t){const e=1-i;return e*e*e*t}function tp(i,t){const e=1-i;return 3*e*e*i*t}function ep(i,t){return 3*(1-i)*i*i*t}function np(i,t){return i*i*i*t}function go(i,t,e,n,s){return Qf(i,t)+tp(i,e)+ep(i,n)+np(i,s)}class Eu extends hi{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(go(t,s.x,o.x,a.x,r.x),go(t,s.y,o.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ip extends hi{constructor(t=new S,e=new S,n=new S,s=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new S){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(go(t,s.x,o.x,a.x,r.x),go(t,s.y,o.y,a.y,r.y),go(t,s.z,o.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Au extends hi{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sp extends hi{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends hi{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(mo(t,s.x,o.x,a.x),mo(t,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class op extends hi{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(mo(t,s.x,o.x,a.x),mo(t,s.y,o.y,a.y),mo(t,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pu extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){const n=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Zc(r,l.x,h.x,c.x,u.x),Zc(r,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}}var Jc=Object.freeze({__proto__:null,ArcCurve:Kf,CatmullRomCurve3:$f,CubicBezierCurve:Eu,CubicBezierCurve3:ip,EllipseCurve:Ul,LineCurve:Au,LineCurve3:sp,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:op,SplineCurve:Pu});class ap extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const a=s[o]-n,r=this.curves[o],l=r.getLength(),h=l===0?0:1-a/l;return r.getPointAt(h,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Jc[s.type]().fromJSON(s))}return this}}class rp extends ap{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Au(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Cu(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,a){const r=new Eu(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,s,o,a),this}absarc(t,e,n,s,o,a){return this.absellipse(t,e,n,n,s,o,a),this}ellipse(t,e,n,s,o,a,r,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,o,a,r,l),this}absellipse(t,e,n,s,o,a,r,l){const h=new Ul(t,e,n,s,o,a,r,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nl extends ln{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);const o=[],a=[],r=[],l=[],h=[],c=1/e,u=new S,d=new Rt,f=new S,g=new S,v=new S;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const w=n+_*c*s,y=Math.sin(w),D=Math.cos(w);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*D,a.push(u.x,u.y,u.z),d.x=_/e,d.y=R/(t.length-1),r.push(d.x,d.y);const I=l[3*R+0]*y,O=l[3*R+1],A=l[3*R+0]*D;h.push(I,O,A)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){const y=w+_*t.length,D=y,R=y+t.length,I=y+t.length+1,O=y+1;o.push(D,R,O),o.push(I,O,R)}this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(r,2)),this.setAttribute("normal",new Ue(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.points,t.segments,t.phiStart,t.phiLength)}}class Mn extends Nl{constructor(t=1,e=1,n=4,s=8){const o=new rp;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Mn(t.radius,t.length,t.capSegments,t.radialSegments)}}class as extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],h=new S,c=new Rt;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),r.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(r,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new as(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tt extends ln{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const h=this;s=Math.floor(s),o=Math.floor(o);const c=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(f,2));function _(){const y=new S,D=new S;let R=0;const I=(e-t)/n;for(let O=0;O<=o;O++){const A=[],M=O/o,B=M*(e-t)+t;for(let k=0;k<=s;k++){const G=k/s,H=G*l+r,K=Math.sin(H),q=Math.cos(H);D.x=B*K,D.y=-M*n+m,D.z=B*q,u.push(D.x,D.y,D.z),y.set(K,I,q).normalize(),d.push(y.x,y.y,y.z),f.push(G,1-M),A.push(g++)}v.push(A)}for(let O=0;O<s;O++)for(let A=0;A<o;A++){const M=v[A][O],B=v[A+1][O],k=v[A+1][O+1],G=v[A][O+1];(t>0||A!==0)&&(c.push(M,B,G),R+=3),(e>0||A!==o-1)&&(c.push(B,k,G),R+=3)}h.addGroup(p,R,0),p+=R}function w(y){const D=g,R=new Rt,I=new S;let O=0;const A=y===!0?t:e,M=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const B=g;for(let k=0;k<=s;k++){const H=k/s*l+r,K=Math.cos(H),q=Math.sin(H);I.x=A*q,I.y=m*M,I.z=A*K,u.push(I.x,I.y,I.z),d.push(0,M,0),R.x=K*.5+.5,R.y=q*.5*M+.5,f.push(R.x,R.y),g++}for(let k=0;k<s;k++){const G=D+k,H=B+k;y===!0?c.push(H,H+1,G):c.push(H+1,H,G),O+=3}h.addGroup(p,O,y===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Po extends Tt{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Po(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ro extends ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),h(n),c(),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(o.slice(),3)),this.setAttribute("uv",new Ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const w=new S,y=new S,D=new S;for(let R=0;R<e.length;R+=3)f(e[R+0],w),f(e[R+1],y),f(e[R+2],D),l(w,y,D,_)}function l(_,w,y,D){const R=D+1,I=[];for(let O=0;O<=R;O++){I[O]=[];const A=_.clone().lerp(y,O/R),M=w.clone().lerp(y,O/R),B=R-O;for(let k=0;k<=B;k++)k===0&&O===R?I[O][k]=A:I[O][k]=A.clone().lerp(M,k/B)}for(let O=0;O<R;O++)for(let A=0;A<2*(R-O)-1;A++){const M=Math.floor(A/2);A%2===0?(d(I[O][M+1]),d(I[O+1][M]),d(I[O][M])):(d(I[O][M+1]),d(I[O+1][M+1]),d(I[O+1][M]))}}function h(_){const w=new S;for(let y=0;y<o.length;y+=3)w.x=o[y+0],w.y=o[y+1],w.z=o[y+2],w.normalize().multiplyScalar(_),o[y+0]=w.x,o[y+1]=w.y,o[y+2]=w.z}function c(){const _=new S;for(let w=0;w<o.length;w+=3){_.x=o[w+0],_.y=o[w+1],_.z=o[w+2];const y=m(_)/2/Math.PI+.5,D=p(_)/Math.PI+.5;a.push(y,1-D)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const w=a[_+0],y=a[_+2],D=a[_+4],R=Math.max(w,y,D),I=Math.min(w,y,D);R>.9&&I<.1&&(w<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),D<.2&&(a[_+4]+=1))}}function d(_){o.push(_.x,_.y,_.z)}function f(_,w){const y=_*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){const _=new S,w=new S,y=new S,D=new S,R=new Rt,I=new Rt,O=new Rt;for(let A=0,M=0;A<o.length;A+=9,M+=6){_.set(o[A+0],o[A+1],o[A+2]),w.set(o[A+3],o[A+4],o[A+5]),y.set(o[A+6],o[A+7],o[A+8]),R.set(a[M+0],a[M+1]),I.set(a[M+2],a[M+3]),O.set(a[M+4],a[M+5]),D.copy(_).add(w).add(y).divideScalar(3);const B=m(D);v(R,M+0,_,B),v(I,M+2,w,B),v(O,M+4,y,B)}}function v(_,w,y,D){D<0&&_.x===1&&(a[w]=_.x-1),y.x===0&&y.z===0&&(a[w]=D/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.vertices,t.indices,t.radius,t.details)}}class ns extends Ro{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ns(t.radius,t.detail)}}class Ol extends Ro{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ol(t.radius,t.detail)}}class rs extends Ro{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rs(t.radius,t.detail)}}class _e extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),h=r+1,c=l+1,u=t/r,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const _=p*d-a;for(let w=0;w<h;w++){const y=w*u-o;g.push(y,-_,0),v.push(0,0,1),m.push(w/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<r;_++){const w=_+h*p,y=_+h*(p+1),D=_+1+h*(p+1),R=_+1+h*p;f.push(w,y,R),f.push(y,D,R)}this.setIndex(f),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.width,t.height,t.widthSegments,t.heightSegments)}}class wi extends ln{constructor(t=.5,e=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],h=[],c=[];let u=t;const d=(e-t)/s,f=new S,g=new Rt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=o+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,w=_,y=_+n+1,D=_+n+2,R=_+1;r.push(w,y,R),r.push(y,D,R)}}this.setIndex(r),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ge extends ln{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let h=0;const c=[],u=new S,d=new S,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],w=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){const R=D/e;u.x=-t*Math.cos(s+R*o)*Math.sin(a+w*r),u.y=t*Math.cos(a+w*r),u.z=t*Math.sin(s+R*o)*Math.sin(a+w*r),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+y,1-w),_.push(h++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const w=c[p][_+1],y=c[p][_],D=c[p+1][_],R=c[p+1][_+1];(p!==0||a>0)&&f.push(w,y,R),(p!==n-1||l<Math.PI)&&f.push(y,D,R)}this.setIndex(f),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bi extends ln{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],h=[],c=new S,u=new S,d=new S;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),r.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lp extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rt extends $s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ls extends rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class cp extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hp extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class up{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){r++,o===!1&&s.onStart!==void 0&&s.onStart(c,a,r),o=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){const f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}}const dp=new up;class kl{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}kl.DEFAULT_MATERIAL_NAME="__DEFAULT";class fp extends kl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=jc.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=Mo("img");function l(){c(),jc.add(t,this),e&&e(this),o.manager.itemEnd(t)}function h(u){c(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){r.removeEventListener("load",l,!1),r.removeEventListener("error",h,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class Ru extends kl{constructor(t){super(t)}load(t,e,n,s){const o=new bn,a=new fp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Fl extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zl extends Fl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yr=new Ye,Qc=new S,th=new S;class Lu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qc),th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(th),e.updateMatrixWorld(),yr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const eh=new Ye,ho=new S,Mr=new S;class pp extends Lu{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ho.setFromMatrixPosition(t.matrixWorld),n.position.copy(ho),Mr.copy(n.position),Mr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mr),n.updateMatrixWorld(),s.makeTranslation(-ho.x,-ho.y,-ho.z),eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh)}}class Qe extends Fl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hl extends bu{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,r-=c*this.view.offsetY,l=r-c*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mp extends Lu{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gl extends Fl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new mp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gp extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Iu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=nh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nh(){return performance.now()}function ih(i,t,e,n){const s=vp(n);switch(e){case ou:return i*t;case ru:return i*t;case lu:return i*t*2;case cu:return i*t/s.components*s.byteLength;case El:return i*t/s.components*s.byteLength;case hu:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case au:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case Cl:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wr:case qr:return Math.max(i,16)*Math.max(t,8)/4;case Vr:case Xr:return Math.max(i,8)*Math.max(t,8)/2;case Yr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case va:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uu:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vp(i){switch(i){case Si:case nu:return{byteLength:1,components:1};case _o:case iu:case yi:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case os:case Sl:case vi:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function xp(i){const t=new WeakMap;function e(r,l){const h=r.array,c=r.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),r.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,h){const c=l.array,u=l.updateRanges;if(i.bindBuffer(h,r),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const c=t.get(r);(!c||c.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const h=t.get(r);if(h===void 0)t.set(r,e(r,l));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,r,l),h.version=r.version}}return{get:s,remove:o,update:a}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,v0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Em=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:Mp,alphamap_pars_fragment:bp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Tp,aomap_pars_fragment:Ep,batching_pars_vertex:Ap,batching_vertex:Cp,begin_vertex:Pp,beginnormal_vertex:Rp,bsdfs:Lp,iridescence_fragment:Ip,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Op,color_fragment:kp,color_pars_fragment:Fp,color_pars_vertex:zp,color_vertex:Hp,common:Gp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Kp,colorspace_fragment:$p,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:t0,envmap_physical_pars_fragment:u0,envmap_vertex:e0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:o0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:r0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:v0,lights_fragment_begin:x0,lights_fragment_maps:_0,lights_fragment_end:y0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:E0,map_particle_fragment:A0,map_particle_pars_fragment:C0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:R0,morphinstance_vertex:L0,morphcolor_vertex:I0,morphnormal_vertex:D0,morphtarget_pars_vertex:U0,morphtarget_vertex:B0,normal_fragment_begin:N0,normal_fragment_maps:O0,normal_pars_fragment:k0,normal_pars_vertex:F0,normal_vertex:z0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:K0,project_vertex:$0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:rm,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:vm,background_vert:xm,background_frag:_m,backgroundCube_vert:ym,backgroundCube_frag:Mm,cube_vert:bm,cube_frag:Sm,depth_vert:wm,depth_frag:Tm,distanceRGBA_vert:Em,distanceRGBA_frag:Am,equirect_vert:Cm,equirect_frag:Pm,linedashed_vert:Rm,linedashed_frag:Lm,meshbasic_vert:Im,meshbasic_frag:Dm,meshlambert_vert:Um,meshlambert_frag:Bm,meshmatcap_vert:Nm,meshmatcap_frag:Om,meshnormal_vert:km,meshnormal_frag:Fm,meshphong_vert:zm,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Km,shadow_frag:$m,sprite_vert:Zm,sprite_frag:Jm},Ut={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},li={basic:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:En([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:En([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:En([Ut.points,Ut.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:En([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:En([Ut.common,Ut.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:En([Ut.sprite,Ut.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:En([Ut.common,Ut.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:En([Ut.lights,Ut.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};li.physical={uniforms:En([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const oa={r:0,b:0,g:0},Yi=new Vn,jm=new Ye;function Qm(i,t,e,n,s,o,a){const r=new ce(0);let l=o===!0?0:1,h,c,u=null,d=0,f=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function v(w){let y=!1;const D=g(w);D===null?p(r,l):D&&D.isColor&&(p(D,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){const D=g(y);D&&(D.isCubeTexture||D.mapping===Ta)?(c===void 0&&(c=new C(new Et(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Vs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Yi.copy(y.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),c.material.uniforms.envMap.value=D,c.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(Yi)),c.material.toneMapped=Le.getTransfer(D.colorSpace)!==Ne,(u!==D||d!==D.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=D,d=D.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):D&&D.isTexture&&(h===void 0&&(h=new C(new _e(2,2),new An({name:"BackgroundMaterial",uniforms:Vs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Le.getTransfer(D.colorSpace)!==Ne,D.matrixAutoUpdate===!0&&D.updateMatrix(),h.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||d!==D.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=D,d=D.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function p(w,y){w.getRGB(oa,Mu(i)),n.buffers.color.setClear(oa.r,oa.g,oa.b,y,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,y=1){r.set(w),l=y,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(r,l)},render:v,addToRenderList:m,dispose:_}}function tg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,a=!1;function r(M,B,k,G,H){let K=!1;const q=u(G,k,B);o!==q&&(o=q,h(o.object)),K=f(M,G,k,H),K&&g(M,G,k,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(M,B,k,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,B,k){const G=k.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let K=H[B.id];K===void 0&&(K={},H[B.id]=K);let q=K[G];return q===void 0&&(q=d(l()),K[G]=q),q}function d(M){const B=[],k=[],G=[];for(let H=0;H<e;H++)B[H]=0,k[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:G,object:M,attributes:{},index:null}}function f(M,B,k,G){const H=o.attributes,K=B.attributes;let q=0;const it=k.getAttributes();for(const tt in it)if(it[tt].location>=0){const Ct=H[tt];let It=K[tt];if(It===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(It=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(It=M.instanceColor)),Ct===void 0||Ct.attribute!==It||It&&Ct.data!==It.data)return!0;q++}return o.attributesNum!==q||o.index!==G}function g(M,B,k,G){const H={},K=B.attributes;let q=0;const it=k.getAttributes();for(const tt in it)if(it[tt].location>=0){let Ct=K[tt];Ct===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(Ct=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(Ct=M.instanceColor));const It={};It.attribute=Ct,Ct&&Ct.data&&(It.data=Ct.data),H[tt]=It,q++}o.attributes=H,o.attributesNum=q,o.index=G}function v(){const M=o.newAttributes;for(let B=0,k=M.length;B<k;B++)M[B]=0}function m(M){p(M,0)}function p(M,B){const k=o.newAttributes,G=o.enabledAttributes,H=o.attributeDivisors;k[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),H[M]!==B&&(i.vertexAttribDivisor(M,B),H[M]=B)}function _(){const M=o.newAttributes,B=o.enabledAttributes;for(let k=0,G=B.length;k<G;k++)B[k]!==M[k]&&(i.disableVertexAttribArray(k),B[k]=0)}function w(M,B,k,G,H,K,q){q===!0?i.vertexAttribIPointer(M,B,k,H,K):i.vertexAttribPointer(M,B,k,G,H,K)}function y(M,B,k,G){v();const H=G.attributes,K=k.getAttributes(),q=B.defaultAttributeValues;for(const it in K){const tt=K[it];if(tt.location>=0){let gt=H[it];if(gt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),gt!==void 0){const Ct=gt.normalized,It=gt.itemSize,Lt=t.get(gt);if(Lt===void 0)continue;const pe=Lt.buffer,st=Lt.type,yt=Lt.bytesPerElement,Ft=st===i.INT||st===i.UNSIGNED_INT||gt.gpuType===Sl;if(gt.isInterleavedBufferAttribute){const bt=gt.data,Vt=bt.stride,de=gt.offset;if(bt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<tt.locationSize;Jt++)p(tt.location+Jt,bt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Jt=0;Jt<tt.locationSize;Jt++)m(tt.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Jt=0;Jt<tt.locationSize;Jt++)w(tt.location+Jt,It/tt.locationSize,st,Ct,Vt*yt,(de+It/tt.locationSize*Jt)*yt,Ft)}else{if(gt.isInstancedBufferAttribute){for(let bt=0;bt<tt.locationSize;bt++)p(tt.location+bt,gt.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let bt=0;bt<tt.locationSize;bt++)m(tt.location+bt);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let bt=0;bt<tt.locationSize;bt++)w(tt.location+bt,It/tt.locationSize,st,Ct,It*yt,It/tt.locationSize*bt*yt,Ft)}}else if(q!==void 0){const Ct=q[it];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(tt.location,Ct);break;case 3:i.vertexAttrib3fv(tt.location,Ct);break;case 4:i.vertexAttrib4fv(tt.location,Ct);break;default:i.vertexAttrib1fv(tt.location,Ct)}}}}_()}function D(){O();for(const M in n){const B=n[M];for(const k in B){const G=B[k];for(const H in G)c(G[H].object),delete G[H];delete B[k]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const B=n[M.id];for(const k in B){const G=B[k];for(const H in G)c(G[H].object),delete G[H];delete B[k]}delete n[M.id]}function I(M){for(const B in n){const k=n[B];if(k[M.id]===void 0)continue;const G=k[M.id];for(const H in G)c(G[H].object),delete G[H];delete k[M.id]}}function O(){A(),a=!0,o!==s&&(o=s,h(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:O,resetDefaultState:A,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function eg(i,t,e){let n;function s(h){n=h}function o(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function r(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function ng(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==ni&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(I){const O=I===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Si&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==vi&&!O)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:D,maxSamples:R}}function ig(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new Zi,r=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?c(null):h();else{const _=o?0:n,w=_*4;let y=p.clippingState||null;l.value=y,y=c(g,d,w,f);for(let D=0;D!==w;++D)y[D]=e[D];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=f;w!==v;++w,y+=4)a.copy(u[w]).applyMatrix4(_,r),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function sg(i){let t=new WeakMap;function e(a,r){return r===zr?a.mapping=ks:r===Hr&&(a.mapping=Fs),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===zr||r===Hr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Wf(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Rs=4,sh=[.125,.215,.35,.446,.526,.582],Qi=20,br=new Hl,oh=new ce;let Sr=null,wr=0,Tr=0,Er=!1;const Ji=(1+Math.sqrt(5))/2,As=1/Ji,ah=[new S(-Ji,As,0),new S(Ji,As,0),new S(-As,0,Ji),new S(As,0,Ji),new S(0,Ji,-As),new S(0,Ji,As),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],og=new S;class gl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=og}=o;Sr=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sr,wr,Tr),this._renderer.xr.enabled=Er,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sr=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Er=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:yi,format:ni,colorSpace:Gs,depthBuffer:!1},s=rh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ag(o)),this._blurMaterial=rg(o,t,e)}return s}_compileMaterial(t){const e=new C(this._lodPlanes[0],t);this._renderer.compile(e,br)}_sceneToCubeUV(t,e,n,s,o){const l=new On(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(oh),u.toneMapping=Ni,u.autoClear=!1;const g=new ye({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),v=new C(new Et,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(oh),m=!0);for(let _=0;_<6;_++){const w=_%3;w===0?(l.up.set(0,h[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[_],o.y,o.z)):w===1?(l.up.set(0,0,h[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[_],o.z)):(l.up.set(0,h[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[_]));const y=this._cubeSize;aa(s,w*y,_>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ks||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new C(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=ah[(s-o-1)%ah.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new C(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),v=o/g,m=isFinite(o)?1+Math.floor(c*v):Qi;m>Qi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const p=[];let _=0;for(let I=0;I<Qi;++I){const O=I/v,A=Math.exp(-O*O/2);p.push(A),I===0?_+=A:I<m&&(_+=2*A)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const y=this._sizeLods[s],D=3*y*(s>w-Rs?s-w+Rs:0),R=4*(this._cubeSize-y);aa(e,D,R,3*y,2*y),l.setRenderTarget(e),l.render(u,br)}}function ag(i){const t=[],e=[],n=[];let s=i;const o=i-Rs+1+sh.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-Rs?l=sh[a-i+Rs-1]:a===0&&(l=0),n.push(l);const h=1/(r-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),w=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let R=0;R<f;R++){const I=R%3*2/3-1,O=R>2?0:-1,A=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];_.set(A,v*g*R),w.set(d,m*g*R);const M=[R,R,R,R,R,R];y.set(M,p*g*R)}const D=new ln;D.setAttribute("position",new Rn(_,v)),D.setAttribute("uv",new Rn(w,m)),D.setAttribute("faceIndex",new Rn(y,p)),t.push(D),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rh(i,t,e){const n=new si(i,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rg(i,t,e){const n=new Float32Array(Qi),s=new S(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function lh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ch(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function lg(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,h=l===zr||l===Hr,c=l===ks||l===Fs;if(h||c){let u=t.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new gl(i)),u=h?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const f=r.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new gl(i)),u=h?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function s(r){let l=0;const h=6;for(let c=0;c<h;c++)r[c]!==void 0&&l++;return l===h}function o(r){const l=r.target;l.removeEventListener("dispose",o);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function cg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hg(i,t,e,n){const s={},o=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function h(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let w=0,y=_.length;w<y;w+=3){const D=_[w+0],R=_[w+1],I=_[w+2];d.push(D,R,R,I,I,D)}}else if(g!==void 0){const _=g.array;v=g.version;for(let w=0,y=_.length/3-1;w<y;w+=3){const D=w+0,R=w+1,I=w+2;d.push(D,R,R,I,I,D)}}else return;const m=new(pu(d)?yu:_u)(d,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function c(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:c}}function ug(i,t,e){let n;function s(d){n=d}let o,a;function r(d){o=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*a),e.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*a,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function dg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fg(i,t,e){const n=new WeakMap,s=new ke;function o(a,r,l){const h=a.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(r);if(d===void 0||d.count!==u){let M=function(){O.dispose(),n.delete(r),r.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],w=r.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let D=r.attributes.position.count*y,R=1;D>t.maxTextureSize&&(R=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const I=new Float32Array(D*R*4*u),O=new mu(I,D,R,u);O.type=vi,O.needsUpdate=!0;const A=y*4;for(let B=0;B<u;B++){const k=p[B],G=_[B],H=w[B],K=D*R*4*B;for(let q=0;q<k.count;q++){const it=q*A;g===!0&&(s.fromBufferAttribute(k,q),I[K+it+0]=s.x,I[K+it+1]=s.y,I[K+it+2]=s.z,I[K+it+3]=0),v===!0&&(s.fromBufferAttribute(G,q),I[K+it+4]=s.x,I[K+it+5]=s.y,I[K+it+6]=s.z,I[K+it+7]=0),m===!0&&(s.fromBufferAttribute(H,q),I[K+it+8]=s.x,I[K+it+9]=s.y,I[K+it+10]=s.z,I[K+it+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:O,size:new Rt(D,R)},n.set(r,d),r.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function pg(i,t,e,n){let s=new WeakMap;function o(l){const h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function r(l){const h=l.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Uu=new bn,hh=new Tu(1,1),Bu=new mu,Nu=new Cf,Ou=new Su,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Zs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=uh[s];if(o===void 0&&(o=new Float32Array(s),uh[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(an(e,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),rn(e,n)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(an(e,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),rn(e,n)}}function Mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(an(e,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),rn(e,n)}}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=fu,o=hh):o=Uu,e.setTexture2D(t||o,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nu,s)}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ou,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bu,s)}function Ug(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return xg;case 35674:return _g;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Dg}}function Bg(i,t){i.uniform1fv(this.addr,t)}function Ng(i,t){const e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function Og(i,t){const e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function kg(i,t){const e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function Fg(i,t){const e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zg(i,t){const e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hg(i,t){const e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gg(i,t){i.uniform1iv(this.addr,t)}function Vg(i,t){i.uniform2iv(this.addr,t)}function Wg(i,t){i.uniform3iv(this.addr,t)}function Xg(i,t){i.uniform4iv(this.addr,t)}function qg(i,t){i.uniform1uiv(this.addr,t)}function Yg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function $g(i,t){i.uniform4uiv(this.addr,t)}function Zg(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Uu,o[a])}function Jg(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nu,o[a])}function jg(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ou,o[a])}function Qg(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bu,o[a])}function t1(i){switch(i){case 5126:return Bg;case 35664:return Ng;case 35665:return Og;case 35666:return kg;case 35674:return Fg;case 35675:return zg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Kg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class e1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}}class n1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}}class i1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const Ar=/(\w+)(\])?(\[|\.)?/g;function gh(i,t){i.seq.push(t),i.map[t.id]=t}function s1(i,t,e){const n=i.name,s=n.length;for(Ar.lastIndex=0;;){const o=Ar.exec(n),a=Ar.lastIndex;let r=o[1];const l=o[2]==="]",h=o[3];if(l&&(r=r|0),h===void 0||h==="["&&a+2===s){gh(e,h===void 0?new e1(r,i,t):new n1(r,i,t));break}else{let u=e.map[r];u===void 0&&(u=new i1(r),gh(e,u)),e=u}}}class xa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);s1(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const o1=37297;let a1=0;function r1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const xh=new fe;function l1(i){Le._getMatrix(xh,Le.workingColorSpace,i);const t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _h(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+r1(i.getShaderSource(t),a)}else return s}function c1(i,t){const e=l1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h1(i,t){let e;switch(t){case $h:e="Linear";break;case Zh:e="Reinhard";break;case Jh:e="Cineon";break;case bl:e="ACESFilmic";break;case Qh:e="AgX";break;case tu:e="Neutral";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new S;function u1(){Le.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function f1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function p1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function uo(i){return i!==""}function yh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(i){return i.replace(m1,v1)}const g1=new Map;function v1(i,t){let e=me[t];if(e===void 0){const n=g1.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vl(e)}const x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(x1,_1)}function _1(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Sh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function y1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function M1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Fs:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fs:t="ENVMAP_MODE_REFRACTION";break}return t}function S1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case Vd:t="ENVMAP_BLENDING_MIX";break;case Wd:t="ENVMAP_BLENDING_ADD";break}return t}function w1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T1(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=y1(e),h=M1(e),c=b1(e),u=S1(e),d=w1(e),f=d1(e),g=f1(o),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(m=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?me.tonemapping_pars_fragment:"",e.toneMapping!==Ni?h1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,c1("linearToOutputTexel",e.outputColorSpace),u1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=vl(a),a=yh(a,e),a=Mh(a,e),r=vl(r),r=yh(r,e),r=Mh(r,e),a=bh(a),r=bh(r),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=_+m+a,y=_+p+r,D=vh(s,s.VERTEX_SHADER,w),R=vh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,D),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(B){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),G=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(R).trim();let K=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,R);else{const it=_h(s,D,"vertex"),tt=_h(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+k+`
`+it+`
`+tt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||H==="")&&(q=!1);q&&(B.diagnostics={runnable:K,programLog:k,vertexShader:{log:G,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(R),O=new xa(s,v),A=p1(s,v)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,o1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=R,this}let E1=0;class A1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new C1(t),e.set(t,n)),n}}class C1{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}}function P1(i,t,e,n,s,o,a){const r=new vu,l=new A1,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return h.add(A),A===0?"uv":`uv${A}`}function m(A,M,B,k,G){const H=k.fog,K=G.geometry,q=A.isMeshStandardMaterial?k.environment:null,it=(A.isMeshStandardMaterial?e:t).get(A.envMap||q),tt=it&&it.mapping===Ta?it.image.height:null,gt=g[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));const Ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=Ct!==void 0?Ct.length:0;let Lt=0;K.morphAttributes.position!==void 0&&(Lt=1),K.morphAttributes.normal!==void 0&&(Lt=2),K.morphAttributes.color!==void 0&&(Lt=3);let pe,st,yt,Ft;if(gt){const Ae=li[gt];pe=Ae.vertexShader,st=Ae.fragmentShader}else pe=A.vertexShader,st=A.fragmentShader,l.update(A),yt=l.getVertexShaderID(A),Ft=l.getFragmentShaderID(A);const bt=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),de=G.isInstancedMesh===!0,Jt=G.isBatchedMesh===!0,Pe=!!A.map,Se=!!A.matcap,ae=!!it,F=!!A.aoMap,We=!!A.lightMap,se=!!A.bumpMap,Yt=!!A.normalMap,Wt=!!A.displacementMap,jt=!!A.emissiveMap,Xt=!!A.metalnessMap,P=!!A.roughnessMap,b=A.anisotropy>0,$=A.clearcoat>0,ct=A.dispersion>0,ft=A.iridescence>0,at=A.sheen>0,Kt=A.transmission>0,At=b&&!!A.anisotropyMap,L=$&&!!A.clearcoatMap,ot=$&&!!A.clearcoatNormalMap,Y=$&&!!A.clearcoatRoughnessMap,U=ft&&!!A.iridescenceMap,X=ft&&!!A.iridescenceThicknessMap,nt=at&&!!A.sheenColorMap,ht=at&&!!A.sheenRoughnessMap,Pt=!!A.specularMap,Mt=!!A.specularColorMap,zt=!!A.specularIntensityMap,z=Kt&&!!A.transmissionMap,lt=Kt&&!!A.thicknessMap,J=!!A.gradientMap,ut=!!A.alphaMap,Ot=A.alphaTest>0,Bt=!!A.alphaHash,he=!!A.extensions;let Oe=Ni;A.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const Je={shaderID:gt,shaderType:A.type,shaderName:A.name,vertexShader:pe,fragmentShader:st,defines:A.defines,customVertexShaderID:yt,customFragmentShaderID:Ft,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Jt,batchingColor:Jt&&G._colorsTexture!==null,instancing:de,instancingColor:de&&G.instanceColor!==null,instancingMorph:de&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Gs,alphaToCoverage:!!A.alphaToCoverage,map:Pe,matcap:Se,envMap:ae,envMapMode:ae&&it.mapping,envMapCubeUVHeight:tt,aoMap:F,lightMap:We,bumpMap:se,normalMap:Yt,displacementMap:d&&Wt,emissiveMap:jt,normalMapObjectSpace:Yt&&A.normalMapType===Kd,normalMapTangentSpace:Yt&&A.normalMapType===du,metalnessMap:Xt,roughnessMap:P,anisotropy:b,anisotropyMap:At,clearcoat:$,clearcoatMap:L,clearcoatNormalMap:ot,clearcoatRoughnessMap:Y,dispersion:ct,iridescence:ft,iridescenceMap:U,iridescenceThicknessMap:X,sheen:at,sheenColorMap:nt,sheenRoughnessMap:ht,specularMap:Pt,specularColorMap:Mt,specularIntensityMap:zt,transmission:Kt,transmissionMap:z,thicknessMap:lt,gradientMap:J,opaque:A.transparent===!1&&A.blending===Ls&&A.alphaToCoverage===!1,alphaMap:ut,alphaTest:Ot,alphaHash:Bt,combine:A.combine,mapUv:Pe&&v(A.map.channel),aoMapUv:F&&v(A.aoMap.channel),lightMapUv:We&&v(A.lightMap.channel),bumpMapUv:se&&v(A.bumpMap.channel),normalMapUv:Yt&&v(A.normalMap.channel),displacementMapUv:Wt&&v(A.displacementMap.channel),emissiveMapUv:jt&&v(A.emissiveMap.channel),metalnessMapUv:Xt&&v(A.metalnessMap.channel),roughnessMapUv:P&&v(A.roughnessMap.channel),anisotropyMapUv:At&&v(A.anisotropyMap.channel),clearcoatMapUv:L&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:X&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:ht&&v(A.sheenRoughnessMap.channel),specularMapUv:Pt&&v(A.specularMap.channel),specularColorMapUv:Mt&&v(A.specularColorMap.channel),specularIntensityMapUv:zt&&v(A.specularIntensityMap.channel),transmissionMapUv:z&&v(A.transmissionMap.channel),thicknessMapUv:lt&&v(A.thicknessMap.channel),alphaMapUv:ut&&v(A.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Yt||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!K.attributes.uv&&(Pe||ut),fog:!!H,useFog:A.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Vt,skinning:G.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Pe&&A.map.isVideoTexture===!0&&Le.getTransfer(A.map.colorSpace)===Ne,decodeVideoTextureEmissive:jt&&A.emissiveMap.isVideoTexture===!0&&Le.getTransfer(A.emissiveMap.colorSpace)===Ne,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ze,flipSided:A.side===Pn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:he&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&A.extensions.multiDraw===!0||Jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Je.vertexUv1s=h.has(1),Je.vertexUv2s=h.has(2),Je.vertexUv3s=h.has(3),h.clear(),Je}function p(A){const M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(const B in A.defines)M.push(B),M.push(A.defines[B]);return A.isRawShaderMaterial===!1&&(_(M,A),w(M,A),M.push(i.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function _(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function w(A,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),A.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),A.push(r.mask)}function y(A){const M=g[A.type];let B;if(M){const k=li[M];B=bo.clone(k.uniforms)}else B=A.uniforms;return B}function D(A,M){let B;for(let k=0,G=c.length;k<G;k++){const H=c[k];if(H.cacheKey===M){B=H,++B.usedTimes;break}}return B===void 0&&(B=new T1(i,M,A,o),c.push(B)),B}function R(A){if(--A.usedTimes===0){const M=c.indexOf(A);c[M]=c[c.length-1],c.pop(),A.destroy()}}function I(A){l.remove(A)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:D,releaseProgram:R,releaseShaderCache:I,programs:c,dispose:O}}function R1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function L1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Th(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function r(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||L1),n.length>1&&n.sort(d||wh),s.length>1&&s.sort(d||wh)}function c(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:c,sort:h}}function I1(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new Th,i.set(n,[a])):s>=o.length?(a=new Th,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new ce};break;case"SpotLight":e={position:new S,direction:new S,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new S,halfWidth:new S,halfHeight:new S};break}return i[t.id]=e,e}}}function U1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let B1=0;function N1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O1(i){const t=new D1,e=U1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new S);const s=new S,o=new Ye,a=new Ye;function r(h){let c=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,w=0,y=0,D=0,R=0,I=0;h.sort(N1);for(let A=0,M=h.length;A<M;A++){const B=h[A],k=B.color,G=B.intensity,H=B.distance,K=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)c+=k.r*G,u+=k.g*G,d+=k.b*G;else if(B.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(B.sh.coefficients[q],G);I++}else if(B.isDirectionalLight){const q=t.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const it=B.shadow,tt=e.get(B);tt.shadowIntensity=it.intensity,tt.shadowBias=it.bias,tt.shadowNormalBias=it.normalBias,tt.shadowRadius=it.radius,tt.shadowMapSize=it.mapSize,n.directionalShadow[f]=tt,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=B.shadow.matrix,_++}n.directional[f]=q,f++}else if(B.isSpotLight){const q=t.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(k).multiplyScalar(G),q.distance=H,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,n.spot[v]=q;const it=B.shadow;if(B.map&&(n.spotLightMap[D]=B.map,D++,it.updateMatrices(B),B.castShadow&&R++),n.spotLightMatrix[v]=it.matrix,B.castShadow){const tt=e.get(B);tt.shadowIntensity=it.intensity,tt.shadowBias=it.bias,tt.shadowNormalBias=it.normalBias,tt.shadowRadius=it.radius,tt.shadowMapSize=it.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=K,y++}v++}else if(B.isRectAreaLight){const q=t.get(B);q.color.copy(k).multiplyScalar(G),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),n.rectArea[m]=q,m++}else if(B.isPointLight){const q=t.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){const it=B.shadow,tt=e.get(B);tt.shadowIntensity=it.intensity,tt.shadowBias=it.bias,tt.shadowNormalBias=it.normalBias,tt.shadowRadius=it.radius,tt.shadowMapSize=it.mapSize,tt.shadowCameraNear=it.camera.near,tt.shadowCameraFar=it.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=B.shadow.matrix,w++}n.point[g]=q,g++}else if(B.isHemisphereLight){const q=t.get(B);q.skyColor.copy(B.color).multiplyScalar(G),q.groundColor.copy(B.groundColor).multiplyScalar(G),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const O=n.hash;(O.directionalLength!==f||O.pointLength!==g||O.spotLength!==v||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==_||O.numPointShadows!==w||O.numSpotShadows!==y||O.numSpotMaps!==D||O.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,O.directionalLength=f,O.pointLength=g,O.spotLength=v,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=_,O.numPointShadows=w,O.numSpotShadows=y,O.numSpotMaps=D,O.numLightProbes=I,n.version=B1++)}function l(h,c){let u=0,d=0,f=0,g=0,v=0;const m=c.matrixWorldInverse;for(let p=0,_=h.length;p<_;p++){const w=h[p];if(w.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(w.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),a.identity(),o.copy(w.matrixWorld),o.premultiply(m),a.extractRotation(o),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:n}}function Eh(i){const t=new O1(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function o(c){e.push(c)}function a(c){n.push(c)}function r(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function k1(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Eh(i),t.set(s,[r])):o>=a.length?(r=new Eh(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`;function H1(i,t,e){let n=new Il;const s=new Rt,o=new Rt,a=new ke,r=new cp({depthPacking:Yd}),l=new hp,h={},c=e.maxTextureSize,u={[Oi]:Pn,[Pn]:Oi,[Ze]:Ze},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:F1,fragmentShader:z1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new C(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let p=this.type;this.render=function(R,I,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const A=i.getRenderTarget(),M=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),k=i.state;k.setBlending(_i),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=p!==gi&&this.type===gi,H=p===gi&&this.type!==gi;for(let K=0,q=R.length;K<q;K++){const it=R[K],tt=it.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);const gt=tt.getFrameExtents();if(s.multiply(gt),o.copy(tt.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/gt.x),s.x=o.x*gt.x,tt.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/gt.y),s.y=o.y*gt.y,tt.mapSize.y=o.y)),tt.map===null||G===!0||H===!0){const It=this.type!==gi?{minFilter:ii,magFilter:ii}:{};tt.map!==null&&tt.map.dispose(),tt.map=new si(s.x,s.y,It),tt.map.texture.name=it.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();const Ct=tt.getViewportCount();for(let It=0;It<Ct;It++){const Lt=tt.getViewport(It);a.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),k.viewport(a),tt.updateMatrices(it,It),n=tt.getFrustum(),y(I,O,tt.camera,it,this.type)}tt.isPointLightShadow!==!0&&this.type===gi&&_(tt,O),tt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,M,B)};function _(R,I){const O=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,O,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,O,f,v,null)}function w(R,I,O,A){let M=null;const B=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)M=B;else if(M=O.isPointLight===!0?l:r,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const k=M.uuid,G=I.uuid;let H=h[k];H===void 0&&(H={},h[k]=H);let K=H[G];K===void 0&&(K=M.clone(),H[G]=K,I.addEventListener("dispose",D)),M=K}if(M.visible=I.visible,M.wireframe=I.wireframe,A===gi?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,O.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=O}return M}function y(R,I,O,A,M){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===gi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);const G=t.update(R),H=R.material;if(Array.isArray(H)){const K=G.groups;for(let q=0,it=K.length;q<it;q++){const tt=K[q],gt=H[tt.materialIndex];if(gt&&gt.visible){const Ct=w(R,gt,A,M);R.onBeforeShadow(i,R,I,O,G,Ct,tt),i.renderBufferDirect(O,null,G,Ct,R,tt),R.onAfterShadow(i,R,I,O,G,Ct,tt)}}}else if(H.visible){const K=w(R,H,A,M);R.onBeforeShadow(i,R,I,O,G,K,null),i.renderBufferDirect(O,null,G,K,R,null),R.onAfterShadow(i,R,I,O,G,K,null)}}const k=R.children;for(let G=0,H=k.length;G<H;G++)y(k[G],I,O,A,M)}function D(R){R.target.removeEventListener("dispose",D);for(const O in h){const A=h[O],M=R.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}const G1={[Dr]:Ur,[Br]:kr,[Nr]:Fr,[Os]:Or,[Ur]:Dr,[kr]:Br,[Fr]:Nr,[Or]:Os};function V1(i,t){function e(){let z=!1;const lt=new ke;let J=null;const ut=new ke(0,0,0,0);return{setMask:function(Ot){J!==Ot&&!z&&(i.colorMask(Ot,Ot,Ot,Ot),J=Ot)},setLocked:function(Ot){z=Ot},setClear:function(Ot,Bt,he,Oe,Je){Je===!0&&(Ot*=Oe,Bt*=Oe,he*=Oe),lt.set(Ot,Bt,he,Oe),ut.equals(lt)===!1&&(i.clearColor(Ot,Bt,he,Oe),ut.copy(lt))},reset:function(){z=!1,J=null,ut.set(-1,0,0,0)}}}function n(){let z=!1,lt=!1,J=null,ut=null,Ot=null;return{setReversed:function(Bt){if(lt!==Bt){const he=t.get("EXT_clip_control");lt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT);const Oe=Ot;Ot=null,this.setClear(Oe)}lt=Bt},getReversed:function(){return lt},setTest:function(Bt){Bt?bt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(Bt){J!==Bt&&!z&&(i.depthMask(Bt),J=Bt)},setFunc:function(Bt){if(lt&&(Bt=G1[Bt]),ut!==Bt){switch(Bt){case Dr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Nr:i.depthFunc(i.EQUAL);break;case Or:i.depthFunc(i.GEQUAL);break;case kr:i.depthFunc(i.GREATER);break;case Fr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Bt}},setLocked:function(Bt){z=Bt},setClear:function(Bt){Ot!==Bt&&(lt&&(Bt=1-Bt),i.clearDepth(Bt),Ot=Bt)},reset:function(){z=!1,J=null,ut=null,Ot=null,lt=!1}}}function s(){let z=!1,lt=null,J=null,ut=null,Ot=null,Bt=null,he=null,Oe=null,Je=null;return{setTest:function(Ae){z||(Ae?bt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Ae){lt!==Ae&&!z&&(i.stencilMask(Ae),lt=Ae)},setFunc:function(Ae,fn,Ln){(J!==Ae||ut!==fn||Ot!==Ln)&&(i.stencilFunc(Ae,fn,Ln),J=Ae,ut=fn,Ot=Ln)},setOp:function(Ae,fn,Ln){(Bt!==Ae||he!==fn||Oe!==Ln)&&(i.stencilOp(Ae,fn,Ln),Bt=Ae,he=fn,Oe=Ln)},setLocked:function(Ae){z=Ae},setClear:function(Ae){Je!==Ae&&(i.clearStencil(Ae),Je=Ae)},reset:function(){z=!1,lt=null,J=null,ut=null,Ot=null,Bt=null,he=null,Oe=null,Je=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,w=null,y=null,D=null,R=null,I=new ce(0,0,0),O=0,A=!1,M=null,B=null,k=null,G=null,H=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,it=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=it>=1):tt.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=it>=2);let gt=null,Ct={};const It=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),pe=new ke().fromArray(It),st=new ke().fromArray(Lt);function yt(z,lt,J,ut){const Ot=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(z,Bt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<J;he++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(lt+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Bt}const Ft={};Ft[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Os),se(!1),Yt(wc),bt(i.CULL_FACE),F(_i);function bt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function Vt(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function de(z,lt){return u[z]!==lt?(i.bindFramebuffer(z,lt),u[z]=lt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Jt(z,lt){let J=f,ut=!1;if(z){J=d.get(lt),J===void 0&&(J=[],d.set(lt,J));const Ot=z.textures;if(J.length!==Ot.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,he=Ot.length;Bt<he;Bt++)J[Bt]=i.COLOR_ATTACHMENT0+Bt;J.length=Ot.length,ut=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ut=!0);ut&&i.drawBuffers(J)}function Pe(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const Se={[ji]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};Se[Cd]=i.MIN,Se[Pd]=i.MAX;const ae={[Rd]:i.ZERO,[Ld]:i.ONE,[Id]:i.SRC_COLOR,[Lr]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[Ir]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(z,lt,J,ut,Ot,Bt,he,Oe,Je,Ae){if(z===_i){v===!0&&(Vt(i.BLEND),v=!1);return}if(v===!1&&(bt(i.BLEND),v=!0),z!==Td){if(z!==m||Ae!==A){if((p!==ji||y!==ji)&&(i.blendEquation(i.FUNC_ADD),p=ji,y=ji),Ae)switch(z){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,w=null,D=null,R=null,I.set(0,0,0),O=0,m=z,A=Ae}return}Ot=Ot||lt,Bt=Bt||J,he=he||ut,(lt!==p||Ot!==y)&&(i.blendEquationSeparate(Se[lt],Se[Ot]),p=lt,y=Ot),(J!==_||ut!==w||Bt!==D||he!==R)&&(i.blendFuncSeparate(ae[J],ae[ut],ae[Bt],ae[he]),_=J,w=ut,D=Bt,R=he),(Oe.equals(I)===!1||Je!==O)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Je),I.copy(Oe),O=Je),m=z,A=!1}function We(z,lt){z.side===Ze?Vt(i.CULL_FACE):bt(i.CULL_FACE);let J=z.side===Pn;lt&&(J=!J),se(J),z.blending===Ls&&z.transparent===!1?F(_i):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),o.setMask(z.colorWrite);const ut=z.stencilWrite;r.setTest(ut),ut&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),jt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function Yt(z){z!==Sd?(bt(i.CULL_FACE),z!==B&&(z===wc?i.cullFace(i.BACK):z===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),B=z}function Wt(z){z!==k&&(q&&i.lineWidth(z),k=z)}function jt(z,lt,J){z?(bt(i.POLYGON_OFFSET_FILL),(G!==lt||H!==J)&&(i.polygonOffset(lt,J),G=lt,H=J)):Vt(i.POLYGON_OFFSET_FILL)}function Xt(z){z?bt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+K-1),gt!==z&&(i.activeTexture(z),gt=z)}function b(z,lt,J){J===void 0&&(gt===null?J=i.TEXTURE0+K-1:J=gt);let ut=Ct[J];ut===void 0&&(ut={type:void 0,texture:void 0},Ct[J]=ut),(ut.type!==z||ut.texture!==lt)&&(gt!==J&&(i.activeTexture(J),gt=J),i.bindTexture(z,lt||Ft[z]),ut.type=z,ut.texture=lt)}function $(){const z=Ct[gt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function L(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(z){pe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),pe.copy(z))}function ht(z){st.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),st.copy(z))}function Pt(z,lt){let J=h.get(lt);J===void 0&&(J=new WeakMap,h.set(lt,J));let ut=J.get(z);ut===void 0&&(ut=i.getUniformBlockIndex(lt,z.name),J.set(z,ut))}function Mt(z,lt){const ut=h.get(lt).get(z);l.get(lt)!==ut&&(i.uniformBlockBinding(lt,ut,z.__bindingPointIndex),l.set(lt,ut))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},gt=null,Ct={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,w=null,y=null,D=null,R=null,I=new ce(0,0,0),O=0,A=!1,M=null,B=null,k=null,G=null,H=null,pe.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:bt,disable:Vt,bindFramebuffer:de,drawBuffers:Jt,useProgram:Pe,setBlending:F,setMaterial:We,setFlipSided:se,setCullFace:Yt,setLineWidth:Wt,setPolygonOffset:jt,setScissorTest:Xt,activeTexture:P,bindTexture:b,unbindTexture:$,compressedTexImage2D:ct,compressedTexImage3D:ft,texImage2D:U,texImage3D:X,updateUBOMapping:Pt,uniformBlockBinding:Mt,texStorage2D:ot,texStorage3D:Y,texSubImage2D:at,texSubImage3D:Kt,compressedTexSubImage2D:At,compressedTexSubImage3D:L,scissor:nt,viewport:ht,reset:zt}}function W1(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Rt,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):Mo("canvas")}function v(P,b,$){let ct=1;const ft=Xt(P);if((ft.width>$||ft.height>$)&&(ct=$/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const at=Math.floor(ct*ft.width),Kt=Math.floor(ct*ft.height);u===void 0&&(u=g(at,Kt));const At=b?g(at,Kt):u;return At.width=at,At.height=Kt,At.getContext("2d").drawImage(P,0,0,at,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+at+"x"+Kt+")."),At}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,b,$,ct,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=b;if(b===i.RED&&($===i.FLOAT&&(at=i.R32F),$===i.HALF_FLOAT&&(at=i.R16F),$===i.UNSIGNED_BYTE&&(at=i.R8)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.R8UI),$===i.UNSIGNED_SHORT&&(at=i.R16UI),$===i.UNSIGNED_INT&&(at=i.R32UI),$===i.BYTE&&(at=i.R8I),$===i.SHORT&&(at=i.R16I),$===i.INT&&(at=i.R32I)),b===i.RG&&($===i.FLOAT&&(at=i.RG32F),$===i.HALF_FLOAT&&(at=i.RG16F),$===i.UNSIGNED_BYTE&&(at=i.RG8)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RG8UI),$===i.UNSIGNED_SHORT&&(at=i.RG16UI),$===i.UNSIGNED_INT&&(at=i.RG32UI),$===i.BYTE&&(at=i.RG8I),$===i.SHORT&&(at=i.RG16I),$===i.INT&&(at=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGB8UI),$===i.UNSIGNED_SHORT&&(at=i.RGB16UI),$===i.UNSIGNED_INT&&(at=i.RGB32UI),$===i.BYTE&&(at=i.RGB8I),$===i.SHORT&&(at=i.RGB16I),$===i.INT&&(at=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),$===i.UNSIGNED_INT&&(at=i.RGBA32UI),$===i.BYTE&&(at=i.RGBA8I),$===i.SHORT&&(at=i.RGBA16I),$===i.INT&&(at=i.RGBA32I)),b===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),b===i.RGBA){const Kt=ft?ya:Le.getTransfer(ct);$===i.FLOAT&&(at=i.RGBA32F),$===i.HALF_FLOAT&&(at=i.RGBA16F),$===i.UNSIGNED_BYTE&&(at=Kt===Ne?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(P,b){let $;return P?b===null||b===os||b===zs?$=i.DEPTH24_STENCIL8:b===vi?$=i.DEPTH32F_STENCIL8:b===_o&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===zs?$=i.DEPTH_COMPONENT24:b===vi?$=i.DEPTH_COMPONENT32F:b===_o&&($=i.DEPTH_COMPONENT16),$}function D(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ii&&P.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){const b=P.target;b.removeEventListener("dispose",R),O(b),b.isVideoTexture&&c.delete(b)}function I(P){const b=P.target;b.removeEventListener("dispose",I),M(b)}function O(P){const b=n.get(P);if(b.__webglInit===void 0)return;const $=P.source,ct=d.get($);if(ct){const ft=ct[b.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(P),Object.keys(ct).length===0&&d.delete($)}n.remove(P)}function A(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const $=P.source,ct=d.get($);delete ct[b.__cacheKey],a.memory.textures--}function M(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(b.__webglFramebuffer[ct]))for(let ft=0;ft<b.__webglFramebuffer[ct].length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[ct][ft]);else i.deleteFramebuffer(b.__webglFramebuffer[ct]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ct])}else{if(Array.isArray(b.__webglFramebuffer))for(let ct=0;ct<b.__webglFramebuffer.length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[ct]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ct=0;ct<b.__webglColorRenderbuffer.length;ct++)b.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ct]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const $=P.textures;for(let ct=0,ft=$.length;ct<ft;ct++){const at=n.get($[ct]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove($[ct])}n.remove(P)}let B=0;function k(){B=0}function G(){const P=B;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function K(P,b){const $=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){const ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st($,P,b);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function q(P,b){const $=n.get(P);if(P.version>0&&$.__version!==P.version){st($,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function it(P,b){const $=n.get(P);if(P.version>0&&$.__version!==P.version){st($,P,b);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function tt(P,b){const $=n.get(P);if(P.version>0&&$.__version!==P.version){yt($,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}const gt={[xo]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},Ct={[ii]:i.NEAREST,[Xd]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[ci]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},It={[$d]:i.NEVER,[ef]:i.ALWAYS,[Zd]:i.LESS,[fu]:i.LEQUAL,[Jd]:i.EQUAL,[tf]:i.GEQUAL,[jd]:i.GREATER,[Qd]:i.NOTEQUAL};function Lt(P,b){if(b.type===vi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ci||b.magFilter===$a||b.magFilter===ko||b.magFilter===es||b.minFilter===ci||b.minFilter===$a||b.minFilter===ko||b.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,gt[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,gt[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,gt[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ct[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ct[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,It[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ii||b.minFilter!==ko&&b.minFilter!==es||b.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function pe(P,b){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",R));const ct=b.source;let ft=d.get(ct);ft===void 0&&(ft={},d.set(ct,ft));const at=H(b);if(at!==P.__cacheKey){ft[at]===void 0&&(ft[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ft[at].usedTimes++;const Kt=ft[P.__cacheKey];Kt!==void 0&&(ft[P.__cacheKey].usedTimes--,Kt.usedTimes===0&&A(b)),P.__cacheKey=at,P.__webglTexture=ft[at].texture}return $}function st(P,b,$){let ct=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=i.TEXTURE_3D);const ft=pe(P,b),at=b.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+$);const Kt=n.get(at);if(at.version!==Kt.__version||ft===!0){e.activeTexture(i.TEXTURE0+$);const At=Le.getPrimaries(Le.workingColorSpace),L=b.colorSpace===Bi?null:Le.getPrimaries(b.colorSpace),ot=b.colorSpace===Bi||At===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Y=v(b.image,!1,s.maxTextureSize);Y=jt(b,Y);const U=o.convert(b.format,b.colorSpace),X=o.convert(b.type);let nt=w(b.internalFormat,U,X,b.colorSpace,b.isVideoTexture);Lt(ct,b);let ht;const Pt=b.mipmaps,Mt=b.isVideoTexture!==!0,zt=Kt.__version===void 0||ft===!0,z=at.dataReady,lt=D(b,Y);if(b.isDepthTexture)nt=y(b.format===Hs,b.type),zt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,nt,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,nt,Y.width,Y.height,0,U,X,null));else if(b.isDataTexture)if(Pt.length>0){Mt&&zt&&e.texStorage2D(i.TEXTURE_2D,lt,nt,Pt[0].width,Pt[0].height);for(let J=0,ut=Pt.length;J<ut;J++)ht=Pt[J],Mt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,U,X,ht.data):e.texImage2D(i.TEXTURE_2D,J,nt,ht.width,ht.height,0,U,X,ht.data);b.generateMipmaps=!1}else Mt?(zt&&e.texStorage2D(i.TEXTURE_2D,lt,nt,Y.width,Y.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,U,X,Y.data)):e.texImage2D(i.TEXTURE_2D,0,nt,Y.width,Y.height,0,U,X,Y.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Mt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,nt,Pt[0].width,Pt[0].height,Y.depth);for(let J=0,ut=Pt.length;J<ut;J++)if(ht=Pt[J],b.format!==ni)if(U!==null)if(Mt){if(z)if(b.layerUpdates.size>0){const Ot=ih(ht.width,ht.height,b.format,b.type);for(const Bt of b.layerUpdates){const he=ht.data.subarray(Bt*Ot/ht.data.BYTES_PER_ELEMENT,(Bt+1)*Ot/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Bt,ht.width,ht.height,1,U,he)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,Y.depth,U,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,nt,ht.width,ht.height,Y.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,Y.depth,U,X,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,nt,ht.width,ht.height,Y.depth,0,U,X,ht.data)}else{Mt&&zt&&e.texStorage2D(i.TEXTURE_2D,lt,nt,Pt[0].width,Pt[0].height);for(let J=0,ut=Pt.length;J<ut;J++)ht=Pt[J],b.format!==ni?U!==null?Mt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,U,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,J,nt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,U,X,ht.data):e.texImage2D(i.TEXTURE_2D,J,nt,ht.width,ht.height,0,U,X,ht.data)}else if(b.isDataArrayTexture)if(Mt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,nt,Y.width,Y.height,Y.depth),z)if(b.layerUpdates.size>0){const J=ih(Y.width,Y.height,b.format,b.type);for(const ut of b.layerUpdates){const Ot=Y.data.subarray(ut*J/Y.data.BYTES_PER_ELEMENT,(ut+1)*J/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Y.width,Y.height,1,U,X,Ot)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,U,X,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,Y.width,Y.height,Y.depth,0,U,X,Y.data);else if(b.isData3DTexture)Mt?(zt&&e.texStorage3D(i.TEXTURE_3D,lt,nt,Y.width,Y.height,Y.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,U,X,Y.data)):e.texImage3D(i.TEXTURE_3D,0,nt,Y.width,Y.height,Y.depth,0,U,X,Y.data);else if(b.isFramebufferTexture){if(zt)if(Mt)e.texStorage2D(i.TEXTURE_2D,lt,nt,Y.width,Y.height);else{let J=Y.width,ut=Y.height;for(let Ot=0;Ot<lt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,nt,J,ut,0,U,X,null),J>>=1,ut>>=1}}else if(Pt.length>0){if(Mt&&zt){const J=Xt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,lt,nt,J.width,J.height)}for(let J=0,ut=Pt.length;J<ut;J++)ht=Pt[J],Mt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,U,X,ht):e.texImage2D(i.TEXTURE_2D,J,nt,U,X,ht);b.generateMipmaps=!1}else if(Mt){if(zt){const J=Xt(Y);e.texStorage2D(i.TEXTURE_2D,lt,nt,J.width,J.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,U,X,Y)}else e.texImage2D(i.TEXTURE_2D,0,nt,U,X,Y);m(b)&&p(ct),Kt.__version=at.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function yt(P,b,$){if(b.image.length!==6)return;const ct=pe(P,b),ft=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const at=n.get(ft);if(ft.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);const Kt=Le.getPrimaries(Le.workingColorSpace),At=b.colorSpace===Bi?null:Le.getPrimaries(b.colorSpace),L=b.colorSpace===Bi||Kt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);const ot=b.isCompressedTexture||b.image[0].isCompressedTexture,Y=b.image[0]&&b.image[0].isDataTexture,U=[];for(let ut=0;ut<6;ut++)!ot&&!Y?U[ut]=v(b.image[ut],!0,s.maxCubemapSize):U[ut]=Y?b.image[ut].image:b.image[ut],U[ut]=jt(b,U[ut]);const X=U[0],nt=o.convert(b.format,b.colorSpace),ht=o.convert(b.type),Pt=w(b.internalFormat,nt,ht,b.colorSpace),Mt=b.isVideoTexture!==!0,zt=at.__version===void 0||ct===!0,z=ft.dataReady;let lt=D(b,X);Lt(i.TEXTURE_CUBE_MAP,b);let J;if(ot){Mt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Pt,X.width,X.height);for(let ut=0;ut<6;ut++){J=U[ut].mipmaps;for(let Ot=0;Ot<J.length;Ot++){const Bt=J[Ot];b.format!==ni?nt!==null?Mt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,Bt.width,Bt.height,nt,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,Pt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,0,0,Bt.width,Bt.height,nt,ht,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot,Pt,Bt.width,Bt.height,0,nt,ht,Bt.data)}}}else{if(J=b.mipmaps,Mt&&zt){J.length>0&&lt++;const ut=Xt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Pt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Y){Mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,U[ut].width,U[ut].height,nt,ht,U[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Pt,U[ut].width,U[ut].height,0,nt,ht,U[ut].data);for(let Ot=0;Ot<J.length;Ot++){const he=J[Ot].image[ut].image;Mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,he.width,he.height,nt,ht,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,Pt,he.width,he.height,0,nt,ht,he.data)}}else{Mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,nt,ht,U[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Pt,nt,ht,U[ut]);for(let Ot=0;Ot<J.length;Ot++){const Bt=J[Ot];Mt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,0,0,nt,ht,Bt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot+1,Pt,nt,ht,Bt.image[ut])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),at.__version=ft.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ft(P,b,$,ct,ft,at){const Kt=o.convert($.format,$.colorSpace),At=o.convert($.type),L=w($.internalFormat,Kt,At,$.colorSpace),ot=n.get(b),Y=n.get($);if(Y.__renderTarget=b,!ot.__hasExternalTextures){const U=Math.max(1,b.width>>at),X=Math.max(1,b.height>>at);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,at,L,U,X,b.depth,0,Kt,At,null):e.texImage2D(ft,at,L,U,X,0,Kt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Yt(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ft,Y.__webglTexture,0,se(b)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ft,Y.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(P,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const ct=b.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,at=y(b.stencilBuffer,ft),Kt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=se(b);Yt(b)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,at,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,P)}else{const ct=b.textures;for(let ft=0;ft<ct.length;ft++){const at=ct[ft],Kt=o.convert(at.format,at.colorSpace),At=o.convert(at.type),L=w(at.internalFormat,Kt,At,at.colorSpace),ot=se(b);$&&Yt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,L,b.width,b.height):Yt(b)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,L,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,L,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(b.depthTexture);ct.__renderTarget=b,(!ct.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);const ft=ct.__webglTexture,at=se(b);if(b.depthTexture.format===Is)Yt(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(b.depthTexture.format===Hs)Yt(b)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function de(P){const b=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const ct=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){const ft=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),b.__depthDisposeCallback=ft}b.__boundDepthTexture=ct}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Vt(b.__webglFramebuffer,P)}else if($){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=i.createRenderbuffer(),bt(b.__webglDepthbuffer[ct],P,!1);else{const ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),bt(b.__webglDepthbuffer,P,!1);else{const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(P,b,$){const ct=n.get(P);b!==void 0&&Ft(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&de(P)}function Pe(P){const b=P.texture,$=n.get(P),ct=n.get(b);P.addEventListener("dispose",I);const ft=P.textures,at=P.isWebGLCubeRenderTarget===!0,Kt=ft.length>1;if(Kt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=b.version,a.memory.textures++),at){$.__webglFramebuffer=[];for(let At=0;At<6;At++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[At]=[];for(let L=0;L<b.mipmaps.length;L++)$.__webglFramebuffer[At][L]=i.createFramebuffer()}else $.__webglFramebuffer[At]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let At=0;At<b.mipmaps.length;At++)$.__webglFramebuffer[At]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let At=0,L=ft.length;At<L;At++){const ot=n.get(ft[At]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Yt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let At=0;At<ft.length;At++){const L=ft[At];$.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[At]);const ot=o.convert(L.format,L.colorSpace),Y=o.convert(L.type),U=w(L.internalFormat,ot,Y,L.colorSpace,P.isXRRenderTarget===!0),X=se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,$.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),bt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,b);for(let At=0;At<6;At++)if(b.mipmaps&&b.mipmaps.length>0)for(let L=0;L<b.mipmaps.length;L++)Ft($.__webglFramebuffer[At][L],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,L);else Ft($.__webglFramebuffer[At],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let At=0,L=ft.length;At<L;At++){const ot=ft[At],Y=n.get(ot);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture),Lt(i.TEXTURE_2D,ot),Ft($.__webglFramebuffer,P,ot,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),m(ot)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ct.__webglTexture),Lt(At,b),b.mipmaps&&b.mipmaps.length>0)for(let L=0;L<b.mipmaps.length;L++)Ft($.__webglFramebuffer[L],P,b,i.COLOR_ATTACHMENT0,At,L);else Ft($.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,At,0);m(b)&&p(At),e.unbindTexture()}P.depthBuffer&&de(P)}function Se(P){const b=P.textures;for(let $=0,ct=b.length;$<ct;$++){const ft=b[$];if(m(ft)){const at=_(P),Kt=n.get(ft).__webglTexture;e.bindTexture(at,Kt),p(at),e.unbindTexture()}}}const ae=[],F=[];function We(P){if(P.samples>0){if(Yt(P)===!1){const b=P.textures,$=P.width,ct=P.height;let ft=i.COLOR_BUFFER_BIT;const at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(P),At=b.length>1;if(At)for(let L=0;L<b.length;L++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let L=0;L<b.length;L++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[L]);const ot=n.get(b[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,ft,i.NEAREST),l===!0&&(ae.length=0,F.length=0,ae.push(i.COLOR_ATTACHMENT0+L),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ae.push(at),F.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let L=0;L<b.length;L++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[L]);const ot=n.get(b[L]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Wt(P){const b=a.render.frame;c.get(P)!==b&&(c.set(P,b),P.update())}function jt(P,b){const $=P.colorSpace,ct=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==Gs&&$!==Bi&&(Le.getTransfer($)===Ne?(ct!==ni||ft!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),b}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=tt,this.rebindTextures=Jt,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Yt}function X1(i,t){function e(n,s=Bi){let o;const a=Le.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===au)return i.RGB;if(n===ni)return i.RGBA;if(n===ru)return i.LUMINANCE;if(n===lu)return i.LUMINANCE_ALPHA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===cu)return i.RED;if(n===El)return i.RED_INTEGER;if(n===hu)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===fa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===fa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vr||n===Wr||n===Xr||n===qr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Vr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===Kr||n===$r)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Yr||n===Kr)return a===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===$r)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zr||n===Jr||n===jr||n===Qr||n===tl||n===el||n===nl||n===il||n===sl||n===ol||n===al||n===rl||n===ll||n===cl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Zr)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jr)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jr)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qr)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===hl||n===ul)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===va)return a===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===dl||n===fl||n===pl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===va)return o.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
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

}`;class K1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new bn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new An({vertexShader:q1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new C(new _e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $1 extends Ys{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null;const v=new K1,m=e.getContextAttributes();let p=null,_=null;const w=[],y=[],D=new Rt;let R=null;const I=new On;I.viewport=new ke;const O=new On;O.viewport=new ke;const A=[I,O],M=new gp;let B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let yt=w[st];return yt===void 0&&(yt=new mr,w[st]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(st){let yt=w[st];return yt===void 0&&(yt=new mr,w[st]=yt),yt.getGripSpace()},this.getHand=function(st){let yt=w[st];return yt===void 0&&(yt=new mr,w[st]=yt),yt.getHandSpace()};function G(st){const yt=y.indexOf(st.inputSource);if(yt===-1)return;const Ft=w[yt];Ft!==void 0&&(Ft.update(st.inputSource,st.frame,h||a),Ft.dispatchEvent({type:st.type,data:st.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let st=0;st<w.length;st++){const yt=y[st];yt!==null&&(y[st]=null,w[st].disconnect(yt))}B=null,k=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,pe.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(st){h=st},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,bt=null,Vt=null;m.depth&&(Vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=m.stencil?Hs:Is,bt=m.stencil?zs:os);const de={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(de),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new si(d.textureWidth,d.textureHeight,{format:ni,type:Si,depthTexture:new Tu(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new si(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(r),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(st){for(let yt=0;yt<st.removed.length;yt++){const Ft=st.removed[yt],bt=y.indexOf(Ft);bt>=0&&(y[bt]=null,w[bt].disconnect(Ft))}for(let yt=0;yt<st.added.length;yt++){const Ft=st.added[yt];let bt=y.indexOf(Ft);if(bt===-1){for(let de=0;de<w.length;de++)if(de>=y.length){y.push(Ft),bt=de;break}else if(y[de]===null){y[de]=Ft,bt=de;break}if(bt===-1)break}const Vt=w[bt];Vt&&Vt.connect(Ft)}}const q=new S,it=new S;function tt(st,yt,Ft){q.setFromMatrixPosition(yt.matrixWorld),it.setFromMatrixPosition(Ft.matrixWorld);const bt=q.distanceTo(it),Vt=yt.projectionMatrix.elements,de=Ft.projectionMatrix.elements,Jt=Vt[14]/(Vt[10]-1),Pe=Vt[14]/(Vt[10]+1),Se=(Vt[9]+1)/Vt[5],ae=(Vt[9]-1)/Vt[5],F=(Vt[8]-1)/Vt[0],We=(de[8]+1)/de[0],se=Jt*F,Yt=Jt*We,Wt=bt/(-F+We),jt=Wt*-F;if(yt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(jt),st.translateZ(Wt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Vt[10]===-1)st.projectionMatrix.copy(yt.projectionMatrix),st.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{const Xt=Jt+Wt,P=Pe+Wt,b=se-jt,$=Yt+(bt-jt),ct=Se*Pe/P*Xt,ft=ae*Pe/P*Xt;st.projectionMatrix.makePerspective(b,$,ct,ft,Xt,P),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function gt(st,yt){yt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(yt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let yt=st.near,Ft=st.far;v.texture!==null&&(v.depthNear>0&&(yt=v.depthNear),v.depthFar>0&&(Ft=v.depthFar)),M.near=O.near=I.near=yt,M.far=O.far=I.far=Ft,(B!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),B=M.near,k=M.far),I.layers.mask=st.layers.mask|2,O.layers.mask=st.layers.mask|4,M.layers.mask=I.layers.mask|O.layers.mask;const bt=st.parent,Vt=M.cameras;gt(M,bt);for(let de=0;de<Vt.length;de++)gt(Vt[de],bt);Vt.length===2?tt(M,I,O):M.projectionMatrix.copy(I.projectionMatrix),Ct(st,M,bt)};function Ct(st,yt,Ft){Ft===null?st.matrix.copy(yt.matrixWorld):(st.matrix.copy(Ft.matrixWorld),st.matrix.invert(),st.matrix.multiply(yt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(yt.projectionMatrix),st.projectionMatrixInverse.copy(yt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=yo*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(st){l=st,d!==null&&(d.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let It=null;function Lt(st,yt){if(c=yt.getViewerPose(h||a),g=yt,c!==null){const Ft=c.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let bt=!1;Ft.length!==M.cameras.length&&(M.cameras.length=0,bt=!0);for(let Jt=0;Jt<Ft.length;Jt++){const Pe=Ft[Jt];let Se=null;if(f!==null)Se=f.getViewport(Pe);else{const F=u.getViewSubImage(d,Pe);Se=F.viewport,Jt===0&&(t.setRenderTargetTextures(_,F.colorTexture,d.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(_))}let ae=A[Jt];ae===void 0&&(ae=new On,ae.layers.enable(Jt),ae.viewport=new ke,A[Jt]=ae),ae.matrix.fromArray(Pe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Pe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Se.x,Se.y,Se.width,Se.height),Jt===0&&(M.matrix.copy(ae.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),bt===!0&&M.cameras.push(ae)}const Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Jt=u.getDepthInformation(Ft[0]);Jt&&Jt.isValid&&Jt.texture&&v.init(t,Jt,s.renderState)}}for(let Ft=0;Ft<w.length;Ft++){const bt=y[Ft],Vt=w[Ft];bt!==null&&Vt!==void 0&&Vt.update(bt,yt,h||a)}It&&It(st,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),g=null}const pe=new Du;pe.setAnimationLoop(Lt),this.setAnimationLoop=function(st){It=st},this.dispose=function(){}}}const Ki=new Vn,Z1=new Ye;function J1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),c(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,Ki.copy(y),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(Ki)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j1(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){const y=w.program;n.uniformBlockBinding(_,y)}function h(_,w){let y=s[_.id];y===void 0&&(g(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));const D=w.program;n.updateUBOMapping(_,D);const R=t.render.frame;o[_.id]!==R&&(d(_),o[_.id]=R)}function c(_){const w=u();_.__bindingPointIndex=w;const y=i.createBuffer(),D=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let _=0;_<r;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const w=s[_.id],y=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,I=y.length;R<I;R++){const O=Array.isArray(y[R])?y[R]:[y[R]];for(let A=0,M=O.length;A<M;A++){const B=O[A];if(f(B,R,A,D)===!0){const k=B.__offset,G=Array.isArray(B.value)?B.value:[B.value];let H=0;for(let K=0;K<G.length;K++){const q=G[K],it=v(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+H,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,H),H+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,w,y,D){const R=_.value,I=w+"_"+y;if(D[I]===void 0)return typeof R=="number"||typeof R=="boolean"?D[I]=R:D[I]=R.clone(),!0;{const O=D[I];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return D[I]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function g(_){const w=_.uniforms;let y=0;const D=16;for(let I=0,O=w.length;I<O;I++){const A=Array.isArray(w[I])?w[I]:[w[I]];for(let M=0,B=A.length;M<B;M++){const k=A[M],G=Array.isArray(k.value)?k.value:[k.value];for(let H=0,K=G.length;H<K;H++){const q=G[H],it=v(q),tt=y%D,gt=tt%it.boundary,Ct=tt+gt;y+=gt,Ct!==0&&D-Ct<it.storage&&(y+=D-Ct),k.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=it.storage}}}const R=y%D;return R>0&&(y+=D-R),_.__size=y,_.__cache={},this}function v(_){const w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){const w=_.target;w.removeEventListener("dispose",m);const y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},o={}}return{bind:l,update:h,dispose:p}}class Q1{constructor(t={}){const{canvas:e=_f(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Ni,this.toneMappingExposure=1;const y=this;let D=!1,R=0,I=0,O=null,A=-1,M=null;const B=new ke,k=new ke;let G=null;const H=new ce(0);let K=0,q=e.width,it=e.height,tt=1,gt=null,Ct=null;const It=new ke(0,0,q,it),Lt=new ke(0,0,q,it);let pe=!1;const st=new Il;let yt=!1,Ft=!1;this.transmissionResolutionScale=1;const bt=new Ye,Vt=new Ye,de=new S,Jt=new ke,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function ae(){return O===null?tt:1}let F=n;function We(E,V){return e.getContext(E,V)}try{const E={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ml}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),F===null){const V="webgl2";if(F=We(V,E),F===null)throw We(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,Yt,Wt,jt,Xt,P,b,$,ct,ft,at,Kt,At,L,ot,Y,U,X,nt,ht,Pt,Mt,zt,z;function lt(){se=new cg(F),se.init(),Mt=new X1(F,se),Yt=new ng(F,se,t,Mt),Wt=new V1(F,se),Yt.reverseDepthBuffer&&d&&Wt.buffers.depth.setReversed(!0),jt=new dg(F),Xt=new R1,P=new W1(F,se,Wt,Xt,Yt,Mt,jt),b=new sg(y),$=new lg(y),ct=new xp(F),zt=new tg(F,ct),ft=new hg(F,ct,jt,zt),at=new pg(F,ft,ct,jt),nt=new fg(F,Yt,P),Y=new ig(Xt),Kt=new P1(y,b,$,se,Yt,zt,Y),At=new J1(y,Xt),L=new I1,ot=new k1(se),X=new Qm(y,b,$,Wt,at,f,l),U=new H1(y,at,Yt),z=new j1(F,jt,Yt,Wt),ht=new eg(F,se,jt),Pt=new ug(F,se,jt),jt.programs=Kt.programs,y.capabilities=Yt,y.extensions=se,y.properties=Xt,y.renderLists=L,y.shadowMap=U,y.state=Wt,y.info=jt}lt();const J=new $1(y,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E!==void 0&&(tt=E,this.setSize(q,it,!1))},this.getSize=function(E){return E.set(q,it)},this.setSize=function(E,V,j=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,it=V,e.width=Math.floor(E*tt),e.height=Math.floor(V*tt),j===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(q*tt,it*tt).floor()},this.setDrawingBufferSize=function(E,V,j){q=E,it=V,tt=j,e.width=Math.floor(E*j),e.height=Math.floor(V*j),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(B)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,V,j,Q){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,V,j,Q),Wt.viewport(B.copy(It).multiplyScalar(tt).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,V,j,Q){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,V,j,Q),Wt.scissor(k.copy(Lt).multiplyScalar(tt).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){Wt.setScissorTest(pe=E)},this.setOpaqueSort=function(E){gt=E},this.setTransparentSort=function(E){Ct=E},this.getClearColor=function(E){return E.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,j=!0){let Q=0;if(E){let W=!1;if(O!==null){const pt=O.texture.format;W=pt===Cl||pt===Al||pt===El}if(W){const pt=O.texture.type,Dt=pt===Si||pt===os||pt===_o||pt===zs||pt===wl||pt===Tl,Ht=X.getClearColor(),Zt=X.getClearAlpha(),oe=Ht.r,re=Ht.g,Qt=Ht.b;Dt?(g[0]=oe,g[1]=re,g[2]=Qt,g[3]=Zt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=oe,v[1]=re,v[2]=Qt,v[3]=Zt,F.clearBufferiv(F.COLOR,0,v))}else Q|=F.COLOR_BUFFER_BIT}V&&(Q|=F.DEPTH_BUFFER_BIT),j&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),X.dispose(),L.dispose(),ot.dispose(),Xt.dispose(),b.dispose(),$.dispose(),at.dispose(),zt.dispose(),z.dispose(),Kt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Hi),J.removeEventListener("sessionend",Ei),Fn.stop()};function ut(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=jt.autoReset,V=U.enabled,j=U.autoUpdate,Q=U.needsUpdate,W=U.type;lt(),jt.autoReset=E,U.enabled=V,U.autoUpdate=j,U.needsUpdate=Q,U.type=W}function Bt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){const V=E.target;V.removeEventListener("dispose",he),Oe(V)}function Oe(E){Je(E),Xt.remove(E)}function Je(E){const V=Xt.get(E).programs;V!==void 0&&(V.forEach(function(j){Kt.releaseProgram(j)}),E.isShaderMaterial&&Kt.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,j,Q,W,pt){V===null&&(V=Pe);const Dt=W.isMesh&&W.matrixWorld.determinant()<0,Ht=In(E,V,j,Q,W);Wt.setMaterial(Q,Dt);let Zt=j.index,oe=1;if(Q.wireframe===!0){if(Zt=ft.getWireframeAttribute(j),Zt===void 0)return;oe=2}const re=j.drawRange,Qt=j.attributes.position;let we=re.start*oe,Re=(re.start+re.count)*oe;pt!==null&&(we=Math.max(we,pt.start*oe),Re=Math.min(Re,(pt.start+pt.count)*oe)),Zt!==null?(we=Math.max(we,0),Re=Math.min(Re,Zt.count)):Qt!=null&&(we=Math.max(we,0),Re=Math.min(Re,Qt.count));const Ke=Re-we;if(Ke<0||Ke===1/0)return;zt.setup(W,Q,Ht,j,Zt);let Ve,Ee=ht;if(Zt!==null&&(Ve=ct.get(Zt),Ee=Pt,Ee.setIndex(Ve)),W.isMesh)Q.wireframe===!0?(Wt.setLineWidth(Q.wireframeLinewidth*ae()),Ee.setMode(F.LINES)):Ee.setMode(F.TRIANGLES);else if(W.isLine){let ie=Q.linewidth;ie===void 0&&(ie=1),Wt.setLineWidth(ie*ae()),W.isLineSegments?Ee.setMode(F.LINES):W.isLineLoop?Ee.setMode(F.LINE_LOOP):Ee.setMode(F.LINE_STRIP)}else W.isPoints?Ee.setMode(F.POINTS):W.isSprite&&Ee.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ie=W._multiDrawStarts,nn=W._multiDrawCounts,Ie=W._multiDrawCount,Un=Zt?ct.get(Zt).bytesPerElement:1,ai=Xt.get(Q).currentProgram.getUniforms();for(let pn=0;pn<Ie;pn++)ai.setValue(F,"_gl_DrawID",pn),Ee.render(ie[pn]/Un,nn[pn])}else if(W.isInstancedMesh)Ee.renderInstances(we,Ke,W.count);else if(j.isInstancedBufferGeometry){const ie=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,nn=Math.min(j.instanceCount,ie);Ee.renderInstances(we,Ke,nn)}else Ee.render(we,Ke)};function Ae(E,V,j){E.transparent===!0&&E.side===Ze&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,De(E,V,j),E.side=Oi,E.needsUpdate=!0,De(E,V,j),E.side=Ze):De(E,V,j)}this.compile=function(E,V,j=null){j===null&&(j=E),p=ot.get(j),p.init(V),w.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),E!==j&&E.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const Q=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pt=W.material;if(pt)if(Array.isArray(pt))for(let Dt=0;Dt<pt.length;Dt++){const Ht=pt[Dt];Ae(Ht,j,W),Q.add(Ht)}else Ae(pt,j,W),Q.add(pt)}),p=w.pop(),Q},this.compileAsync=function(E,V,j=null){const Q=this.compile(E,V,j);return new Promise(W=>{function pt(){if(Q.forEach(function(Dt){Xt.get(Dt).currentProgram.isReady()&&Q.delete(Dt)}),Q.size===0){W(E);return}setTimeout(pt,10)}se.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let fn=null;function Ln(E){fn&&fn(E)}function Hi(){Fn.stop()}function Ei(){Fn.start()}const Fn=new Du;Fn.setAnimationLoop(Ln),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(E){fn=E,J.setAnimationLoop(E),E===null?Fn.stop():Fn.start()},J.addEventListener("sessionstart",Hi),J.addEventListener("sessionend",Ei),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(V),V=J.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,V,O),p=ot.get(E,w.length),p.init(V),w.push(p),Vt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),st.setFromProjectionMatrix(Vt),Ft=this.localClippingEnabled,yt=Y.init(this.clippingPlanes,Ft),m=L.get(E,_.length),m.init(),_.push(m),J.enabled===!0&&J.isPresenting===!0){const pt=y.xr.getDepthSensingMesh();pt!==null&&Ai(pt,V,-1/0,y.sortObjects)}Ai(E,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(gt,Ct),Se=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Se&&X.addToRenderList(m,E),this.info.render.frame++,yt===!0&&Y.beginShadows();const j=p.state.shadowsArray;U.render(j,E,V),yt===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,W=m.transmissive;if(p.setupLights(),V.isArrayCamera){const pt=V.cameras;if(W.length>0)for(let Dt=0,Ht=pt.length;Dt<Ht;Dt++){const Zt=pt[Dt];Gt(Q,W,E,Zt)}Se&&X.render(E);for(let Dt=0,Ht=pt.length;Dt<Ht;Dt++){const Zt=pt[Dt];$t(m,E,Zt,Zt.viewport)}}else W.length>0&&Gt(Q,W,E,V),Se&&X.render(E),$t(m,E,V);O!==null&&I===0&&(P.updateMultisampleRenderTarget(O),P.updateRenderTargetMipmap(O)),E.isScene===!0&&E.onAfterRender(y,E,V),zt.resetDefaultState(),A=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],yt===!0&&Y.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ai(E,V,j,Q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||st.intersectsSprite(E)){Q&&Jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Vt);const Dt=at.update(E),Ht=E.material;Ht.visible&&m.push(E,Dt,Ht,j,Jt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||st.intersectsObject(E))){const Dt=at.update(E),Ht=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Jt.copy(E.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Jt.copy(Dt.boundingSphere.center)),Jt.applyMatrix4(E.matrixWorld).applyMatrix4(Vt)),Array.isArray(Ht)){const Zt=Dt.groups;for(let oe=0,re=Zt.length;oe<re;oe++){const Qt=Zt[oe],we=Ht[Qt.materialIndex];we&&we.visible&&m.push(E,Dt,we,j,Jt.z,Qt)}}else Ht.visible&&m.push(E,Dt,Ht,j,Jt.z,null)}}const pt=E.children;for(let Dt=0,Ht=pt.length;Dt<Ht;Dt++)Ai(pt[Dt],V,j,Q)}function $t(E,V,j,Q){const W=E.opaque,pt=E.transmissive,Dt=E.transparent;p.setupLightsView(j),yt===!0&&Y.setGlobalState(y.clippingPlanes,j),Q&&Wt.viewport(B.copy(Q)),W.length>0&&ue(W,V,j),pt.length>0&&ue(pt,V,j),Dt.length>0&&ue(Dt,V,j),Wt.buffers.depth.setTest(!0),Wt.buffers.depth.setMask(!0),Wt.buffers.color.setMask(!0),Wt.setPolygonOffset(!1)}function Gt(E,V,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new si(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?yi:Si,minFilter:es,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const pt=p.state.transmissionRenderTarget[Q.id],Dt=Q.viewport||B;pt.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);const Ht=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(H),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Se&&X.render(j);const Zt=y.toneMapping;y.toneMapping=Ni;const oe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),yt===!0&&Y.setGlobalState(y.clippingPlanes,Q),ue(E,j,Q),P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt),se.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Qt=0,we=V.length;Qt<we;Qt++){const Re=V[Qt],Ke=Re.object,Ve=Re.geometry,Ee=Re.material,ie=Re.group;if(Ee.side===Ze&&Ke.layers.test(Q.layers)){const nn=Ee.side;Ee.side=Pn,Ee.needsUpdate=!0,xe(Ke,j,Q,Ve,Ee,ie),Ee.side=nn,Ee.needsUpdate=!0,re=!0}}re===!0&&(P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt))}y.setRenderTarget(Ht),y.setClearColor(H,K),oe!==void 0&&(Q.viewport=oe),y.toneMapping=Zt}function ue(E,V,j){const Q=V.isScene===!0?V.overrideMaterial:null;for(let W=0,pt=E.length;W<pt;W++){const Dt=E[W],Ht=Dt.object,Zt=Dt.geometry,oe=Q===null?Dt.material:Q,re=Dt.group;Ht.layers.test(j.layers)&&xe(Ht,V,j,Zt,oe,re)}}function xe(E,V,j,Q,W,pt){E.onBeforeRender(y,V,j,Q,W,pt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(y,V,j,Q,E,pt),W.transparent===!0&&W.side===Ze&&W.forceSinglePass===!1?(W.side=Pn,W.needsUpdate=!0,y.renderBufferDirect(j,V,Q,W,E,pt),W.side=Oi,W.needsUpdate=!0,y.renderBufferDirect(j,V,Q,W,E,pt),W.side=Ze):y.renderBufferDirect(j,V,Q,W,E,pt),E.onAfterRender(y,V,j,Q,W,pt)}function De(E,V,j){V.isScene!==!0&&(V=Pe);const Q=Xt.get(E),W=p.state.lights,pt=p.state.shadowsArray,Dt=W.state.version,Ht=Kt.getParameters(E,W.state,pt,V,j),Zt=Kt.getProgramCacheKey(Ht);let oe=Q.programs;Q.environment=E.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(E.isMeshStandardMaterial?$:b).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,oe===void 0&&(E.addEventListener("dispose",he),oe=new Map,Q.programs=oe);let re=oe.get(Zt);if(re!==void 0){if(Q.currentProgram===re&&Q.lightsStateVersion===Dt)return Xe(E,Ht),re}else Ht.uniforms=Kt.getUniforms(E),E.onBeforeCompile(Ht,y),re=Kt.acquireProgram(Ht,Zt),oe.set(Zt,re),Q.uniforms=Ht.uniforms;const Qt=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Qt.clippingPlanes=Y.uniform),Xe(E,Ht),Q.needsLights=Dn(E),Q.lightsStateVersion=Dt,Q.needsLights&&(Qt.ambientLightColor.value=W.state.ambient,Qt.lightProbe.value=W.state.probe,Qt.directionalLights.value=W.state.directional,Qt.directionalLightShadows.value=W.state.directionalShadow,Qt.spotLights.value=W.state.spot,Qt.spotLightShadows.value=W.state.spotShadow,Qt.rectAreaLights.value=W.state.rectArea,Qt.ltc_1.value=W.state.rectAreaLTC1,Qt.ltc_2.value=W.state.rectAreaLTC2,Qt.pointLights.value=W.state.point,Qt.pointLightShadows.value=W.state.pointShadow,Qt.hemisphereLights.value=W.state.hemi,Qt.directionalShadowMap.value=W.state.directionalShadowMap,Qt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Qt.spotShadowMap.value=W.state.spotShadowMap,Qt.spotLightMatrix.value=W.state.spotLightMatrix,Qt.spotLightMap.value=W.state.spotLightMap,Qt.pointShadowMap.value=W.state.pointShadowMap,Qt.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=re,Q.uniformsList=null,re}function Te(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=xa.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Xe(E,V){const j=Xt.get(E);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function In(E,V,j,Q,W){V.isScene!==!0&&(V=Pe),P.resetTextureUnits();const pt=V.fog,Dt=Q.isMeshStandardMaterial?V.environment:null,Ht=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Gs,Zt=(Q.isMeshStandardMaterial?$:b).get(Q.envMap||Dt),oe=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,re=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qt=!!j.morphAttributes.position,we=!!j.morphAttributes.normal,Re=!!j.morphAttributes.color;let Ke=Ni;Q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ke=y.toneMapping);const Ve=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ee=Ve!==void 0?Ve.length:0,ie=Xt.get(Q),nn=p.state.lights;if(yt===!0&&(Ft===!0||E!==M)){const cn=E===M&&Q.id===A;Y.setState(Q,E,cn)}let Ie=!1;Q.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==nn.state.version||ie.outputColorSpace!==Ht||W.isBatchedMesh&&ie.batching===!1||!W.isBatchedMesh&&ie.batching===!0||W.isBatchedMesh&&ie.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ie.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ie.instancing===!1||!W.isInstancedMesh&&ie.instancing===!0||W.isSkinnedMesh&&ie.skinning===!1||!W.isSkinnedMesh&&ie.skinning===!0||W.isInstancedMesh&&ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ie.instancingMorph===!1&&W.morphTexture!==null||ie.envMap!==Zt||Q.fog===!0&&ie.fog!==pt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Y.numPlanes||ie.numIntersection!==Y.numIntersection)||ie.vertexAlphas!==oe||ie.vertexTangents!==re||ie.morphTargets!==Qt||ie.morphNormals!==we||ie.morphColors!==Re||ie.toneMapping!==Ke||ie.morphTargetsCount!==Ee)&&(Ie=!0):(Ie=!0,ie.__version=Q.version);let Un=ie.currentProgram;Ie===!0&&(Un=De(Q,V,W));let ai=!1,pn=!1,Ci=!1;const ze=Un.getUniforms(),Sn=ie.uniforms;if(Wt.useProgram(Un.program)&&(ai=!0,pn=!0,Ci=!0),Q.id!==A&&(A=Q.id,pn=!0),ai||M!==E){Wt.buffers.depth.getReversed()?(bt.copy(E.projectionMatrix),Mf(bt),bf(bt),ze.setValue(F,"projectionMatrix",bt)):ze.setValue(F,"projectionMatrix",E.projectionMatrix),ze.setValue(F,"viewMatrix",E.matrixWorldInverse);const mn=ze.map.cameraPosition;mn!==void 0&&mn.setValue(F,de.setFromMatrixPosition(E.matrixWorld)),Yt.logarithmicDepthBuffer&&ze.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ze.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,pn=!0,Ci=!0)}if(W.isSkinnedMesh){ze.setOptional(F,W,"bindMatrix"),ze.setOptional(F,W,"bindMatrixInverse");const cn=W.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ze.setValue(F,"boneTexture",cn.boneTexture,P))}W.isBatchedMesh&&(ze.setOptional(F,W,"batchingTexture"),ze.setValue(F,"batchingTexture",W._matricesTexture,P),ze.setOptional(F,W,"batchingIdTexture"),ze.setValue(F,"batchingIdTexture",W._indirectTexture,P),ze.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&ze.setValue(F,"batchingColorTexture",W._colorsTexture,P));const wn=j.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&nt.update(W,j,Un),(pn||ie.receiveShadow!==W.receiveShadow)&&(ie.receiveShadow=W.receiveShadow,ze.setValue(F,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Sn.envMap.value=Zt,Sn.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Sn.envMapIntensity.value=V.environmentIntensity),pn&&(ze.setValue(F,"toneMappingExposure",y.toneMappingExposure),ie.needsLights&&zn(Sn,Ci),pt&&Q.fog===!0&&At.refreshFogUniforms(Sn,pt),At.refreshMaterialUniforms(Sn,Q,tt,it,p.state.transmissionRenderTarget[E.id]),xa.upload(F,Te(ie),Sn,P)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xa.upload(F,Te(ie),Sn,P),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ze.setValue(F,"center",W.center),ze.setValue(F,"modelViewMatrix",W.modelViewMatrix),ze.setValue(F,"normalMatrix",W.normalMatrix),ze.setValue(F,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const cn=Q.uniformsGroups;for(let mn=0,eo=cn.length;mn<eo;mn++){const Cn=cn[mn];z.update(Cn,Un),z.bind(Cn,Un)}}return Un}function zn(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Dn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(E,V,j){Xt.get(E.texture).__webglTexture=V,Xt.get(E.depthTexture).__webglTexture=j;const Q=Xt.get(E);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){const j=Xt.get(E);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0};const Wn=F.createFramebuffer();this.setRenderTarget=function(E,V=0,j=0){O=E,R=V,I=j;let Q=!0,W=null,pt=!1,Dt=!1;if(E){const Zt=Xt.get(E);if(Zt.__useDefaultFramebuffer!==void 0)Wt.bindFramebuffer(F.FRAMEBUFFER,null),Q=!1;else if(Zt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Zt.__hasExternalTextures)P.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Qt=E.depthTexture;if(Zt.__boundDepthTexture!==Qt){if(Qt!==null&&Xt.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const oe=E.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Dt=!0);const re=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(re[V])?W=re[V][j]:W=re[V],pt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?W=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(re)?W=re[j]:W=re,B.copy(E.viewport),k.copy(E.scissor),G=E.scissorTest}else B.copy(It).multiplyScalar(tt).floor(),k.copy(Lt).multiplyScalar(tt).floor(),G=pe;if(j!==0&&(W=Wn),Wt.bindFramebuffer(F.FRAMEBUFFER,W)&&Q&&Wt.drawBuffers(E,W),Wt.viewport(B),Wt.scissor(k),Wt.setScissorTest(G),pt){const Zt=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Zt.__webglTexture,j)}else if(Dt){const Zt=Xt.get(E.texture),oe=V;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.__webglTexture,j,oe)}else if(E!==null&&j!==0){const Zt=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zt.__webglTexture,j)}A=-1},this.readRenderTargetPixels=function(E,V,j,Q,W,pt,Dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ht=Ht[Dt]),Ht){Wt.bindFramebuffer(F.FRAMEBUFFER,Ht);try{const Zt=E.texture,oe=Zt.format,re=Zt.type;if(!Yt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Q&&j>=0&&j<=E.height-W&&F.readPixels(V,j,Q,W,Mt.convert(oe),Mt.convert(re),pt)}finally{const Zt=O!==null?Xt.get(O).__webglFramebuffer:null;Wt.bindFramebuffer(F.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(E,V,j,Q,W,pt,Dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ht=Ht[Dt]),Ht){const Zt=E.texture,oe=Zt.format,re=Zt.type;if(!Yt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=E.width-Q&&j>=0&&j<=E.height-W){Wt.bindFramebuffer(F.FRAMEBUFFER,Ht);const Qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),F.readPixels(V,j,Q,W,Mt.convert(oe),Mt.convert(re),0);const we=O!==null?Xt.get(O).__webglFramebuffer:null;Wt.bindFramebuffer(F.FRAMEBUFFER,we);const Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yf(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.deleteBuffer(Qt),F.deleteSync(Re),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,j=0){E.isTexture!==!0&&($i("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1]);const Q=Math.pow(2,-j),W=Math.floor(E.image.width*Q),pt=Math.floor(E.image.height*Q),Dt=V!==null?V.x:0,Ht=V!==null?V.y:0;P.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Dt,Ht,W,pt),Wt.unbindTexture()};const Xn=F.createFramebuffer(),Ua=F.createFramebuffer();this.copyTextureToTexture=function(E,V,j=null,Q=null,W=0,pt=null){E.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,E=arguments[1],V=arguments[2],pt=arguments[3]||0,j=null),pt===null&&(W!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=W,W=0):pt=0);let Dt,Ht,Zt,oe,re,Qt,we,Re,Ke;const Ve=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(j!==null)Dt=j.max.x-j.min.x,Ht=j.max.y-j.min.y,Zt=j.isBox3?j.max.z-j.min.z:1,oe=j.min.x,re=j.min.y,Qt=j.isBox3?j.min.z:0;else{const wn=Math.pow(2,-W);Dt=Math.floor(Ve.width*wn),Ht=Math.floor(Ve.height*wn),E.isDataArrayTexture?Zt=Ve.depth:E.isData3DTexture?Zt=Math.floor(Ve.depth*wn):Zt=1,oe=0,re=0,Qt=0}Q!==null?(we=Q.x,Re=Q.y,Ke=Q.z):(we=0,Re=0,Ke=0);const Ee=Mt.convert(V.format),ie=Mt.convert(V.type);let nn;V.isData3DTexture?(P.setTexture3D(V,0),nn=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),nn=F.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),nn=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Ie=F.getParameter(F.UNPACK_ROW_LENGTH),Un=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ai=F.getParameter(F.UNPACK_SKIP_PIXELS),pn=F.getParameter(F.UNPACK_SKIP_ROWS),Ci=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,oe),F.pixelStorei(F.UNPACK_SKIP_ROWS,re),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qt);const ze=E.isDataArrayTexture||E.isData3DTexture,Sn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const wn=Xt.get(E),cn=Xt.get(V),mn=Xt.get(wn.__renderTarget),eo=Xt.get(cn.__renderTarget);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,mn.__webglFramebuffer),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,eo.__webglFramebuffer);for(let Cn=0;Cn<Zt;Cn++)ze&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,W,Qt+Cn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(V).__webglTexture,pt,Ke+Cn)),F.blitFramebuffer(oe,re,Dt,Ht,we,Re,Dt,Ht,F.DEPTH_BUFFER_BIT,F.NEAREST);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Xt.has(E)){const wn=Xt.get(E),cn=Xt.get(V);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,Xn),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ua);for(let mn=0;mn<Zt;mn++)ze?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wn.__webglTexture,W,Qt+mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wn.__webglTexture,W),Sn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,cn.__webglTexture,pt,Ke+mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,cn.__webglTexture,pt),W!==0?F.blitFramebuffer(oe,re,Dt,Ht,we,Re,Dt,Ht,F.COLOR_BUFFER_BIT,F.NEAREST):Sn?F.copyTexSubImage3D(nn,pt,we,Re,Ke+mn,oe,re,Dt,Ht):F.copyTexSubImage2D(nn,pt,we,Re,oe,re,Dt,Ht);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Sn?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(nn,pt,we,Re,Ke,Dt,Ht,Zt,Ee,ie,Ve.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(nn,pt,we,Re,Ke,Dt,Ht,Zt,Ee,Ve.data):F.texSubImage3D(nn,pt,we,Re,Ke,Dt,Ht,Zt,Ee,ie,Ve):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,we,Re,Dt,Ht,Ee,ie,Ve.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,we,Re,Ve.width,Ve.height,Ee,Ve.data):F.texSubImage2D(F.TEXTURE_2D,pt,we,Re,Dt,Ht,Ee,ie,Ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ie),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Un),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ai),F.pixelStorei(F.UNPACK_SKIP_ROWS,pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ci),pt===0&&V.generateMipmaps&&F.generateMipmap(nn),Wt.unbindTexture()},this.copyTextureToTexture3D=function(E,V,j=null,Q=null,W=0){return E.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,E=arguments[2],V=arguments[3],W=arguments[4]||0),$i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,j,Q,W)},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Wt.unbindTexture()},this.resetState=function(){R=0,I=0,O=null,Wt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}}const ku={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Js{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tv=new Hl(-1,1,1,-1,0,1);class ev extends ln{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}}const nv=new ev;class Wl{constructor(t){this._mesh=new C(nv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class iv extends Js{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof An?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bo.clone(t.uniforms),this.material=new An({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Wl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ah extends Js{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class sv extends Js{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ov{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Rt);this._width=n.width,this._height=n.height,e=new si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iv(ku),this.copyPass.material.blending=_i,this.clock=new Iu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Ah!==void 0&&(a instanceof Ah?n=!0:a instanceof sv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class av extends Js{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const rv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ws extends Js{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new si(o,a,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new si(o,a,{type:yi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new si(o,a,{type:yi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=rv;this.highPassUniforms=bo.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new An({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Rt(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=ku;this.copyUniforms=bo.clone(c.uniforms),this.blendMaterial=new An({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:ss,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new ye,this.fsQuad=new Wl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ws.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ws.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new An({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new An({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ws.BlurDirectionX=new Rt(1,0);Ws.BlurDirectionY=new Rt(0,1);const lv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class cv extends Js{constructor(){super();const t=lv;this.uniforms=bo.clone(t.uniforms),this.material=new lp({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Wl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===Ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const _a=[{id:"player",name:"WALLA",tagline:"Kirkwood OG · Quarter-Zip & Game-Day Shades",role:"player",shirtColor:"#38414d",shirtPattern:"walla_qzip",pantsColor:"#5c564b",shoeColor:"#e2ddd2",skinTone:"#ecc2a6",eyeColor:"#36261d",hairColor:"#3a2d25",beardColor:"#5c4e44",hairStyle:"swept",hat:"none",hatColor:"#1d2128",beard:!1,stubble:!0,smile:"big",glasses:!1,build:1.04,height:1.02,maxHp:160,photoUrl:null,lines:{intro:"Alright boys, one more round before last call.",hit:["Sit down!","That's for the bar tab!","Kirkwood strong!"],takedown:["WELCOME TO ICE & FUEL!","TABS CLOSED, PAL!","WATCH THE GLASS!"]}},{id:"enemy1",name:"PEPS",tagline:`6'1" Lean · Olive Plaid Enforcer`,role:"enemy",wave:1,accent:"orange",shirtColor:"#566847",shirtPattern:"plaid",plaidDark:"#2c3824",plaidLight:"#7d9069",pantsColor:"#283242",shoeColor:"#4a3525",skinTone:"#e2b699",eyeColor:"#4b82ad",hairColor:"#5a3d28",beardColor:"#492d1b",hairStyle:"swept",hat:"none",hatColor:"#3f4e34",beard:!0,glasses:!1,build:.89,height:1.07,maxHp:105,photoUrl:null,lines:{taunt:["Play more Widespread Panic!","Whoa, who said you could touch the jukebox?! Play more Widespread Panic!","You're paying for the toasted ravs tonight!","Don't spill my Busch Light, bro!","Play more Widespread Panic!"],hurt:["Hey! Watch the beard!","Play more Widespread Panic!","Cheap shot!","Whoa, easy!"],dazed:["Room's spinnin'...","Too many pours..."]}},{id:"enemy2",name:"CHIP HARNESS",tagline:"Kirkwood Crew · Round 1 Co-Main Event",role:"enemy",wave:1,accent:"blue",shirtColor:"#243d6b",pantsColor:"#8c7a62",shoeColor:"#2b2420",skinTone:"#f0c6a8",hairColor:"#c29855",hairStyle:"swept",hat:"none",hatColor:"#1f2b44",beard:!1,glasses:!0,build:.98,height:1.04,maxHp:100,photoUrl:null,lines:{taunt:["Relax, I shot a 79 at Forest Park!","Chip Harness does NOT back down at Ice & Fuel!","Step off, that's my Sol surfboard!","Tell Korie to put it on Walla's tab!"],hurt:["Not the glasses!","Watch the shirt!","Ow! Seriously?!"],dazed:["Where's my Uber...","Need some wings..."]}},{id:"enemy3",name:"BOR",tagline:"Kirkwood Legend · Round 2 Heavy Hitter",role:"enemy",wave:2,accent:"orange",shirtColor:"#8f2929",pantsColor:"#242b38",shoeColor:"#24201d",skinTone:"#e5b896",eyeColor:"#3f5a44",hairColor:"#302218",beardColor:"#2e2016",hairStyle:"short",hat:"cap",hatColor:"#1c2a42",beard:!0,glasses:!1,build:1.12,height:1.04,maxHp:115,seatPos:[-3.3,-1.03,.15],photoUrl:null,lines:{taunt:["BOR IS IN THE BUILDING! LET'S GO!","Put that bat down and fight me like a Kirkwood man!","You spilled my draft, now we're throwing hands!"],hurt:["Is that all you got?!","Watch the cap!","Ooh, solid shot!"],dazed:["Whoa, who turned the room sideways...","Hold my pint..."]}},{id:"enemy4",name:"APEPS",tagline:"Peps Crew · Round 2 Tag-Team Partner",role:"enemy",wave:2,accent:"blue",shirtColor:"#2e586e",shirtPattern:"plaid",plaidDark:"#1b3442",plaidLight:"#5a8ba3",pantsColor:"#2d333d",shoeColor:"#d9d4c7",skinTone:"#e6bc9e",eyeColor:"#4b82ad",hairColor:"#523826",beardColor:"#442b1a",hairStyle:"swept",hat:"none",hatColor:"#223344",beard:!0,glasses:!1,build:.94,height:1.05,maxHp:110,seatPos:[3.6,-2.25,.25],photoUrl:null,lines:{taunt:["Nobody messes with Peps and walks out clean!","APEPS stepping up — grab a cold one!","Round 2 at Ice & Fuel, baby!"],hurt:["Hey! Easy!","Nice swing!","Whoa, watch it!"],dazed:["Seeing double...","Where's Korie with the water..."]}},{id:"enemy5",name:"FREY",tagline:"Badger Tank · Sunglasses · Final Boss",role:"enemy",wave:3,accent:"orange",shirtColor:"#f2f0ea",shirtPattern:"graphic",graphicText:"WISCONSIN",graphicColor:"#b31b24",sleeveless:!0,pantsColor:"#24314a",shoeColor:"#2c2926",skinTone:"#d9a480",hairColor:"#261b14",beardColor:"#2e2118",hairStyle:"wavy",hat:"none",hatColor:"#1b1d22",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.15,height:1.03,maxHp:125,seatPos:[-2.1,-1.03,-.1],photoUrl:null,lines:{taunt:["I'll poop on your floor!","I'll poop on your floor!","ON WISCONSIN! I'LL POOP ON YOUR FLOOR!","Shades stay ON during bar fights, baby!","Frey stepping up — you knocked over my wings!"],cheer:["I'll poop on your floor!","ON WISCONSIN! GET HIM!","I'LL POOP ON YOUR FLOOR!!"],hurt:["I'll poop on your floor!","Don't touch the sunglasses!","Okay, decent jab!"],dazed:["Whoa, who dimmed the lights...","I'll still poop on your floor..."]}},{id:"enemy6",name:"VIETPETE",tagline:"Bourbon & Busch Light · Round 3 Co-Boss",role:"enemy",wave:3,accent:"blue",shirtColor:"#3a1b2c",shirtPattern:"speckle",speckleDot:"#dbc2cc",speckleAccent:"#753450",pantsColor:"#252830",shoeColor:"#262422",skinTone:"#e6be9e",eyeColor:"#302218",hairColor:"#9b9a94",hairStyle:"swept",hat:"none",hatColor:"#22242a",beard:!1,stubble:!1,glasses:!1,build:.93,height:1.01,maxHp:110,seatPos:[6.2,2.3,-1.6],seatMode:"standing",photoUrl:null,lines:{taunt:["Whoa, you're interrupting a bourbon tasting!","VietPete does NOT spill his Glencairn!","Final round at Ice & Fuel — let's settle the tab!"],hurt:["Hey! Watch the button-up!","Cheap shot!","Easy on the silver hair!"],dazed:["Whoa, strong pour...","Where's my whiskey glass..."]}},{id:"buddy3",name:"EBAUMS",tagline:"Barstool Legend · Front Row for Every Fight",role:"regular",shirtColor:"#c9882b",pantsColor:"#2a2e38",shoeColor:"#202024",skinTone:"#dfb08e",hairColor:"#3a2c24",hat:"cap",hatColor:"#1c3a5e",beard:!0,glasses:!1,build:1.04,height:1.01,seatPos:[-5.8,-1.03,.35],seatMode:"seated",photoUrl:null,lines:{cheer:["OHHH! GRAB THE BAT, WALLA!","SLAM HIM ON THE BAR!","EBAUMS WORLD EXCLUSIVE RIGHT HERE!"]}},{id:"buddy4",name:"KOWIESKI",tagline:"Red Booth Regular · Black-Rimmed Glasses & Big Grin",role:"regular",shirtColor:"#323537",pantsColor:"#262b36",shoeColor:"#3d3935",skinTone:"#e8c1a4",eyeColor:"#48594c",hairColor:"#38302b",beardColor:"#473c35",hairStyle:"short",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!0,build:.94,height:1.01,seatPos:[4.15,-3.72,-.25],seatMode:"seated",photoUrl:null,lines:{cheer:["HAHAHA GET HIM, WALLA!","Watch the ranch dipping sauce!","Classic Friday night at Ice & Fuel!","Not the glasses, bro!"]}},{id:"buddy5",name:"DAG",tagline:"Jalapeño Heat · Yasss Laser Tee",role:"regular",shirtColor:"#18191d",shirtPattern:"yasss",pantsColor:"#6d7076",shoeColor:"#c9c4b8",skinTone:"#e6ba9c",eyeColor:"#5c726d",hairColor:"#3a2d24",beardColor:"#594e47",hairStyle:"swept",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!1,build:.94,height:1.03,maxHp:85,seatPos:[-.7,-1.03,-.25],seatMode:"seated",photoUrl:null,lines:{taunt:["YASSS!! DAG BROUGHT THE JALAPEÑOS!","You bumped the wrong guy at Ice & Fuel!","Spicy hands comin' right up!"],cheer:["YASSS!! BAR SLIDE HIM!","DON'T DROP MY JALAPEÑOS!","SWING THE BAT, WALLA!"],hurt:["Ye"],dazed:["Ye...","Too much heat..."]}},{id:"buddy6",name:"JAY",tagline:"Throwback TOUR Crewneck · Deadpan Legend",role:"regular",shirtColor:"#758291",shirtPattern:"tour",pantsColor:"#2d3748",shoeColor:"#d9d4c7",skinTone:"#f0cbb0",eyeColor:"#667d96",hairColor:"#6b5138",hairStyle:"wavy",hat:"none",hatColor:"#24354f",beard:!1,stubble:!1,glasses:!1,build:.88,height:.99,maxHp:85,seatPos:[.3,-1.03,-.45],seatMode:"seated",photoUrl:null,lines:{taunt:["No joke, you just bumped into Jay!","Watch the throwback TOUR crewneck!","Alright, I'm off the barstool — let's go!"],cheer:["NO JOKE, USE THE BEER TAPS!","THAT'S KIRKWOOD BABY!","SWING THE BAT, WALLA!"],hurt:["Hey! Watch the sweatshirt!","No joke, that hurt!","Easy!"],dazed:["Room's spinning...","Pass the Lay's chips..."]}},{id:"buddy7",name:"JILL",tagline:"Dining Table Crew · Dark Hair",role:"regular",gender:"female",shirtColor:"#9c3648",pantsColor:"#252b38",shoeColor:"#1f1d20",skinTone:"#ebc2a4",eyeColor:"#3b281e",hairColor:"#1d1614",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.9,height:.95,maxHp:80,seatPos:[5.85,1.2,-Math.PI/2],seatMode:"seated",photoUrl:null,lines:{taunt:["OH NO YOU DIDN'T! JILL DOESN'T PLAY!","Watch the table, boys!","You spilled my drink!"],cheer:["OH MY GOD, WATCH THE TABLE!","GET HIM!!","CLASSIC ICE & FUEL NIGHT!"],hurt:["Hey! Watch the hair!","Rude!","Excuse me?!"],dazed:["Whoa...","Need another glass of wine..."]}},{id:"buddy8",name:"MULESY",tagline:"Absolute Heavyweight Unit · Jukebox Guardian",role:"regular",shirtColor:"#8c2428",pantsColor:"#2b303a",shoeColor:"#262320",skinTone:"#e6ba98",hairColor:"#3a2b20",beardColor:"#3a2b20",hairStyle:"short",hat:"none",hatColor:"#222",beard:!1,stubble:!1,glasses:!1,belly:.72,build:1.25,height:1.2,maxHp:105,seatPos:[-5.8,1.45,.95],seatMode:"standing",photoUrl:null,lines:{taunt:["MULESY DOES NOT BUDGE!","You just bumped into a brick wall, pal!","I just put $5 in the jukebox — let's go!"],cheer:["MULESY SAYS SMASH HIM!","DON'T TOUCH MY SONG!","USE THE BAT, WALLA!"],hurt:["Barely felt it!","Hey! Watch it!","Whoa, easy!"],dazed:["Whoa... big man goin' down...","Need a double burger..."]}},{id:"buddy9",name:"BRAD",tagline:"STL Rams #28 Jersey · Big Build · Black Spiky Hair",role:"regular",shirtColor:"#003594",shirtPattern:"rams",pantsColor:"#222630",shoeColor:"#d4cfc4",skinTone:"#ebc2a4",hairColor:"#121318",beardColor:"#1c1d22",hairStyle:"spiky",hat:"none",hatColor:"#003594",beard:!1,stubble:!0,glasses:!1,belly:1.08,build:1.32,height:1.04,maxHp:95,seatPos:[-4.6,-1.03,.15],seatMode:"seated",photoUrl:null,lines:{taunt:["WATCH THE RAMS JERSEY & SPIKY HAIR!","BRAD COMING OFF THE BARSTOOL — MOVE!","GREATEST SHOW ON TURF, BABY — LET'S GO!"],cheer:["GO RAMS!! HOME RUN SWING!","WHAT A SCRAP!","ORDER MORE WINGS, KORIE!"],hurt:["Not the Marshall Faulk jersey!","Watch the spiky hair!","Oof!"],dazed:["Seeing stars...","Need another plate of ravs..."]}},{id:"buddy10",name:"LIL RO",tagline:"Jacked Short King · Backwards Cap · Massive Biceps",role:"regular",shirtColor:"#1f2c42",pantsColor:"#292c34",shoeColor:"#ece7dc",skinTone:"#e2b594",eyeColor:"#3a2c22",hairColor:"#1c1816",beardColor:"#1a1614",hairStyle:"short",hat:"cap",hatBackwards:!0,hatColor:"#1b2230",muscular:!0,beard:!1,chinstrap:!0,glasses:!1,build:1.06,height:.84,maxHp:135,damageMult:1.65,seatPos:[4.7,-2.25,-.35],seatMode:"seated",photoUrl:null,lines:{taunt:["DON'T SLEEP ON THESE BICEPS!","LIL RO BENCHES 315 — SQUARE UP!","Backwards cap's on, guns are out — let's go!"],cheer:["LIL RO IN THE HOUSE! FLEX ON 'EM!","SOL SURFBOARD TIME!","LIGHT WEIGHT BABY!!"],hurt:["Hey! Watch the chinstrap!","Barely felt it — pure muscle!","Don't mess with the backwards cap!"],dazed:["Whoa, spinning...","Need a protein shake & a Busch Light..."]}},{id:"buddy11",name:"ANDREA",tagline:"Front Table Crew · Blonde Hair",role:"regular",gender:"female",shirtColor:"#2e6b5e",pantsColor:"#232834",shoeColor:"#242022",skinTone:"#f2ccb0",eyeColor:"#4b7fa8",hairColor:"#e6c26e",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.88,height:.94,maxHp:80,seatPos:[4.7,2.05,Math.PI],seatMode:"seated",photoUrl:null,lines:{taunt:["ANDREA'S STEPPING IN — WATCH OUT!","You bumped my table, now you're paying!","Let's go, Kirkwood!"],cheer:["WHOA!!","WATCH MY DRINK!","GO WALLA!!"],hurt:["Hey! Watch the blonde!","Seriously?!","Easy!"],dazed:["Whoa, spinning...","Get Korie over here..."]}},{id:"buddy12",name:"POSS",tagline:"Trail Ultra Legend · Salomon Vest & Cap Shades",role:"regular",shirtColor:"#6c747c",shirtPattern:"salomon",pantsColor:"#2a2e36",shoeColor:"#3a424d",skinTone:"#e8b99c",eyeColor:"#6f6c42",hairColor:"#635142",beardColor:"#7a7268",hat:"cap",hatColor:"#d4d6d9",hatShades:!0,beard:!0,glasses:!1,build:1.08,height:1,maxHp:95,seatPos:[-5.6,2.75,1.85],seatMode:"standing",photoUrl:null,lines:{taunt:["I JUST RAN A 50K FOR THIS BEER — LET'S GO!","Poss has infinite cardio, bro — you're gassed!","Watch the shades on the hat!"],cheer:["POSS SAYS PACE YOURSELF!","HYDRATE WITH A COLD ONE!","BEST NIGHT AT ICE & FUEL!"],hurt:["Hey! Watch the Salomon vest!","Don't knock my sunglasses off my hat!","Barely broke a sweat!"],dazed:["Whoa... hit the wall at mile 28...","Need an electrolyte beer..."]}},{id:"buddy13",name:"CORY",tagline:"Fiery Redhead · Surfboard Corner Regular",role:"regular",shirtColor:"#2b4d3e",pantsColor:"#695d4c",shoeColor:"#d9d4c7",skinTone:"#f4cfb7",eyeColor:"#4c7d48",hairColor:"#c94b1a",beardColor:"#b84316",hairStyle:"wavy",hat:"none",hatColor:"#222",beard:!1,stubble:!0,glasses:!1,build:.98,height:1.02,maxHp:90,seatPos:[5.5,-2.55,-.8],seatMode:"standing",photoUrl:null,lines:{taunt:["CORY'S GOT THAT GINGER FIRE — LET'S GO!","You just stepped into the redhead's corner!","Grab the Sol surfboard if you dare!"],cheer:["GRAB THE SOL SURFBOARD!","CORY SAYS KNOCK HIM OUT!","LETS GOOO!"],hurt:["Hey! Watch the red hair!","Cheap shot!","Whoa!"],dazed:["Seeing orange...","Need a cold one..."]}},{id:"emily",name:"EMILY",tagline:"Bar-Top Dancer · Spawns & Hops On The Bar at 20s!",role:"regular",hiddenUntilTrigger:!0,gender:"female",shirtColor:"#9da0a4",pantsColor:"#2d3b52",shoeColor:"#e2dfd8",skinTone:"#dfa985",eyeColor:"#3d2a1c",hairColor:"#7a5434",hairStyle:"curly",smile:"big",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.88,height:.96,maxHp:85,seatPos:[1.15,-1.75,-Math.PI*.5],seatMode:"standing",photoUrl:null,lines:{taunt:["HOLD MY DRINK — EMILY'S STEPPING IN!","Don't ruin the party at Ice & Fuel!","Turn the jukebox up, boys!"],cheer:["WHOOOO!! ICE & FUEL BABY!! 💃","TURN UP THE JUKEBOX!!","PARTY ON THE BAR TOP!! 🍻"],hurt:["Hey! Watch the curls!","Excuse me?!","Rude!"],dazed:["Whoa, too many shots...","Get me back on the bar..."]}},{id:"chud",name:"CHUD",tagline:"Grumpy Old Bald Legend · Busch Light Chucker",role:"enemy",hiddenUntilTrigger:!0,accent:"orange",shirtColor:"#69533f",shirtPattern:"plaid",plaidDark:"#3d2d20",plaidLight:"#8c755e",pantsColor:"#7a705c",shoeColor:"#362c24",skinTone:"#e8bea0",eyeColor:"#4e5d6b",hairColor:"#c2c4c7",beardColor:"#b5b8bc",hairStyle:"bald",elderly:!0,hat:"none",hatColor:"#333",beard:!1,stubble:!0,glasses:!1,build:1.09,height:.97,maxHp:90,seatPos:[-6.6,2.35,1.3],photoUrl:null,lines:{taunt:["KEEP IT DOWN IN HERE, YOU PUNK KIDS! CATCH THIS BUSCH LIGHT!","Back in my day we settled this in the Kirkwood parking lot!","Chud ain't too old to whip your ass!","That was my last cold Busch Light!"],hurt:["Watch the bald spot!","Ow! My bad hip!","Respect your elders!"],dazed:["Whoa... too old for this...","Where's my barstool..."]}},{id:"bartender",name:"KORIE HARIS",tagline:"Ice & Fuel Bartender · Runs the Bar",role:"bartender",gender:"female",shirtColor:"#1f2026",pantsColor:"#1c1f26",shoeColor:"#151518",skinTone:"#e6be9e",hairColor:"#2b1810",hairStyle:"curly",hat:"none",hatColor:"#18181b",beard:!1,glasses:!1,build:.9,height:.96,seatPos:[-2.9,-3.15,0],photoUrl:null,lines:{cheer:["LAST CALL, BOYS! SETTLE IT BEFORE CLOSING!","YOU BREAK MY TAPS, YOU BUY THE KEG!","COLD ONE'S ON THE BAR IF YOU NEED A BOOST!"]}},{id:"cop1",name:"KIRKWOOD PD",tagline:"Officer Miller · Responds When Korie Gets Hit!",role:"enemy",hiddenUntilTrigger:!0,accent:"blue",shirtColor:"#18243d",shirtPattern:"police",pantsColor:"#121828",shoeColor:"#141418",skinTone:"#e6ba9a",hairColor:"#2e241d",hat:"police",hatColor:"#152036",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.06,height:1.03,maxHp:95,damageMult:1.35,seatPos:[-6.4,2.3,1.3],photoUrl:null,lines:{taunt:["KIRKWOOD PD!! FREEZE!! NOBODY TOUCHES THE BARTENDER!","PUT THE BASEBALL BAT DOWN RIGHT NOW!","YOU'RE GOING STRAIGHT TO THE KIRKWOOD LOCKUP!"],hurt:["ASSAULTING AN OFFICER?!","BACKUP NEEDED AT ICE & FUEL!","STOP RESISTING!"],dazed:["Whoa... call dispatch...","My radar gun..."]}},{id:"cop2",name:"OFFICER BARKER",tagline:"Kirkwood PD Backup · Siren Chaos Enforcer",role:"enemy",hiddenUntilTrigger:!0,accent:"orange",shirtColor:"#18243d",shirtPattern:"police",pantsColor:"#121828",shoeColor:"#141418",skinTone:"#dfa986",hairColor:"#4a3525",hat:"police",hatColor:"#152036",beard:!1,stubble:!1,sunglasses:!0,glasses:!1,build:1.1,height:1.05,maxHp:95,damageMult:1.35,seatPos:[-6.4,1.5,1.2],photoUrl:null,lines:{taunt:["EVERYBODY ON THE FLOOR! THIS BAR IS SHUT DOWN!","YOU HIT KORIE HARIS?! BIG MISTAKE PAL!","KIRKWOOD PD — HANDS BEHIND YOUR BACK!"],hurt:["CALL FOR MORE UNITS!","HEY! WATCH THE BADGE!","RESISTING ARREST!"],dazed:["Need backup at 215 N Kirkwood...","Whoa..."]}}],Xl="ice_and_fuel_roster_v27";function hv(){try{const i=localStorage.getItem(Xl);if(!i)return structuredClone(_a);const t=JSON.parse(i);return _a.map(e=>{const n=t.find(s=>s.id===e.id);return n?{...structuredClone(e),...n}:structuredClone(e)})}catch{return structuredClone(_a)}}function Ch(i){try{localStorage.setItem(Xl,JSON.stringify(i))}catch(t){console.warn("Could not persist roster (likely large image):",t)}}function uv(){return localStorage.removeItem(Xl),structuredClone(_a)}function Ce(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Fe(i,t=1,e=1,n=!0){const s=new zi(i);return s.wrapS=xo,s.wrapT=xo,s.repeat.set(t,e),n&&(s.colorSpace=$e),s.anisotropy=8,s.needsUpdate=!0,s}function dv(){const e=Ce(512,512),n=e.getContext("2d"),s=Ce(512,512),o=s.getContext("2d");n.fillStyle="#2d1c12",n.fillRect(0,0,512,512),o.fillStyle="#777",o.fillRect(0,0,512,512);const a=8,r=512/a;for(let l=0;l<a;l++){const h=l*r,c=38+l*19%20;n.fillStyle=`rgb(${c+26}, ${c+6}, ${c-8})`,n.fillRect(0,h+1,512,r-2);for(let f=0;f<18;f++){const g=h+Math.random()*r;n.strokeStyle=`rgba(18, 10, 5, ${.08+Math.random()*.14})`,n.lineWidth=1+Math.random()*1.6,n.beginPath(),n.moveTo(0,g),n.bezierCurveTo(512*.3,g+(Math.random()-.5)*6,512*.7,g+(Math.random()-.5)*6,512,g),n.stroke()}n.fillStyle="rgba(10, 5, 3, 0.75)",n.fillRect(0,h,512,2);const u=(l*173+91)%432+40;n.fillRect(u,h,2,r);const d=85+l*23%45;o.fillStyle=`rgb(${d},${d},${d})`,o.fillRect(0,h+1,512,r-2)}for(let l=0;l<44;l++){const h=Math.random()*512,c=Math.random()*512,u=10+Math.random()*28,d=l%3===0;n.fillStyle=d?"rgba(95, 55, 22, 0.14)":"rgba(20, 12, 8, 0.11)",n.beginPath(),n.arc(h,c,u,0,Math.PI*2),n.fill(),o.fillStyle=d?"rgba(24,24,24,0.52)":"rgba(165,165,165,0.22)",o.beginPath(),o.arc(h,c,u,0,Math.PI*2),o.fill()}for(let l=0;l<5;l++){const h=(l+.5)*102.4,c=o.createLinearGradient(0,h-18,0,h+18);c.addColorStop(0,"rgba(42,42,42,0)"),c.addColorStop(.5,"rgba(32,32,32,0.34)"),c.addColorStop(1,"rgba(42,42,42,0)"),o.fillStyle=c,o.fillRect(0,h-18,512,36)}return{map:Fe(e,4,4,!0),roughnessMap:Fe(s,4,4,!1)}}function fv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#8b572a",t.fillRect(0,0,512,256);const e=16,n=512/e;for(let s=0;s<e;s++){const o=s*n,a=s*13%18-9;t.fillStyle=`rgb(${142+a}, ${88+Math.round(a*.6)}, ${42+Math.round(a*.4)})`,t.fillRect(o+1,0,n-2,256);for(let r=0;r<6;r++)t.fillStyle="rgba(60, 30, 10, 0.12)",t.fillRect(o+3+Math.random()*(n-6),0,1.5,256);t.fillStyle="rgba(35, 16, 6, 0.72)",t.fillRect(o,0,2,256),t.fillStyle="rgba(220, 165, 100, 0.18)",t.fillRect(o+2,0,1.5,256)}return t.fillStyle="#6c3f1c",t.fillRect(0,0,512,16),t.fillStyle="#532f14",t.fillRect(0,236,512,20),Fe(i,5,1,!0)}function Ph(i,t){const e=Ce(256,256),n=e.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let s=0;s<450;s++)n.fillStyle=s%2===0?t:"rgba(0,0,0,0.06)",n.globalAlpha=.08+Math.random()*.08,n.beginPath(),n.arc(Math.random()*256,Math.random()*256,4+Math.random()*18,0,Math.PI*2),n.fill();return n.globalAlpha=1,Fe(e,3,2,!0)}function pv(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#15171b",t.fillRect(0,0,256,256),t.strokeStyle="#0c0d10",t.lineWidth=4;for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.stroke();for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let e=0;e<300;e++)t.fillStyle="rgba(255,255,255,0.03)",t.fillRect(Math.random()*256,Math.random()*256,2,2);return Fe(i,6,4,!0)}function mv(){const i=Ce(512,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#5a3319"),e.addColorStop(.5,"#6e3f1f"),e.addColorStop(1,"#482712"),t.fillStyle=e,t.fillRect(0,0,512,256);for(let n=0;n<65;n++){t.strokeStyle=`rgba(30, 14, 5, ${.12+Math.random()*.16})`,t.lineWidth=1+Math.random()*2;const s=Math.random()*256;t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(170,s+(Math.random()-.5)*14,340,s+(Math.random()-.5)*14,512,s),t.stroke()}for(let n=0;n<10;n++)t.strokeStyle="rgba(255, 225, 180, 0.08)",t.lineWidth=2,t.beginPath(),t.arc(40+Math.random()*430,40+Math.random()*170,14+Math.random()*6,0,Math.PI*2),t.stroke();return Fe(i,2,1,!0)}function Rh(i=!0){const t=Ce(256,256),e=t.getContext("2d");e.fillStyle=i?"#2c4c4f":"#2f3337",e.fillRect(0,0,256,256);for(let n=0;n<650;n++)e.fillStyle=n%3===0?"rgba(220,235,235,0.16)":n%3===1?"rgba(10,15,18,0.28)":"rgba(130,180,185,0.12)",e.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*2,2+Math.random()*2);return e.strokeStyle="#141517",e.lineWidth=10,e.strokeRect(5,5,246,246),Fe(t,1,1,!0)}function ba(i,t,e,n){const s=Ce(384,192),o=s.getContext("2d");return o.fillStyle="#090a0e",o.fillRect(0,0,384,192),o.strokeStyle=n,o.lineWidth=6,o.shadowColor=n,o.shadowBlur=18,o.strokeRect(16,16,352,160),o.textAlign="center",o.fillStyle="#ffffff",o.strokeStyle=e,o.shadowColor=e,o.shadowBlur=22,o.font="italic 900 52px Georgia, serif",o.fillText(i,192,102),o.lineWidth=2,o.strokeText(i,192,102),o.shadowColor=n,o.shadowBlur=14,o.fillStyle=n,o.font="bold 22px sans-serif",o.fillText(t,192,146),Fe(s,1,1,!0)}function gv(){const i=Ce(256,512),t=i.getContext("2d"),e=t.createLinearGradient(0,0,256,512);return e.addColorStop(0,"#ffe14d"),e.addColorStop(.5,"#f4bc24"),e.addColorStop(1,"#e89b14"),t.fillStyle=e,t.fillRect(0,0,256,512),t.fillStyle="#c82820",t.fillRect(114,0,28,512),t.fillStyle="#ffffff",t.fillRect(108,0,6,512),t.fillRect(142,0,6,512),t.save(),t.translate(128,190),t.fillStyle="#d92b24",t.beginPath(),t.arc(0,0,70,0,Math.PI*2),t.fill(),t.strokeStyle="#fff5c0",t.lineWidth=6,t.stroke(),t.fillStyle="#fff8d4",t.font="900 58px Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("SOL",0,4),t.restore(),Fe(i,1,1,!0)}function vv(){const i=Ce(384,256),t=i.getContext("2d");t.fillStyle="#181c1a",t.fillRect(0,0,384,256),t.fillStyle="rgba(255,255,255,0.04)";for(let e=0;e<40;e++)t.beginPath(),t.arc(Math.random()*384,Math.random()*256,15+Math.random()*30,0,Math.PI*2),t.fill();return t.strokeStyle="#6c4524",t.lineWidth=14,t.strokeRect(7,7,370,242),t.textAlign="center",t.fillStyle="#f8d36b",t.font='bold 26px "Comic Sans MS", cursive, sans-serif',t.fillText("~ ICE & FUEL SPECIALS ~",192,52),t.textAlign="left",t.fillStyle="#ebeae2",t.font='20px "Comic Sans MS", cursive, sans-serif',t.fillText("• HOT WINGS (12) ........ $12",36,98),t.fillText("• TOASTED RAVS .......... $8",36,132),t.fillText("• BUSCH LIGHT PINT ...... $3.50",36,166),t.fillText("• KIRKWOOD BURGER ....... $11",36,200),t.textAlign="center",t.fillStyle="#ff8b73",t.font="bold 17px sans-serif",t.fillText("LAST CALL 1:30 AM — SETTLE YOUR TAB!",192,232),Fe(i,1,1,!0)}function Lh(i,t,e){const o=Math.sin(e*5.2)>-.15;if(t==="hockey"){const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1936"),a.addColorStop(.28,"#173466"),a.addColorStop(.32,"#e4eff8"),a.addColorStop(1,"#b6d3ec"),i.fillStyle=a,i.fillRect(0,0,384,216);for(let u=0;u<24;u++){const d=(u*17+8)%384,f=48+u*7%16;i.fillStyle=u%3===0?"rgba(255,212,72,0.45)":u%3===1?"rgba(255,255,255,0.3)":"rgba(40,120,255,0.4)",i.fillRect(d,f,4,4)}i.fillStyle="#e5b82e",i.fillRect(0,68,384,5),i.fillStyle="#ffffff",i.fillRect(0,62,384,6),i.strokeStyle="#c82828",i.lineWidth=4,i.beginPath(),i.moveTo(192,73),i.lineTo(192,216),i.stroke(),i.strokeStyle="#1a4ea8",i.lineWidth=4,i.beginPath(),i.moveTo(106,73),i.lineTo(106,216),i.moveTo(278,73),i.lineTo(278,216),i.stroke(),i.strokeStyle="rgba(26, 78, 168, 0.55)",i.lineWidth=2.5,i.beginPath(),i.ellipse(192,142,34,20,0,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(120, 190, 245, 0.7)",i.strokeStyle="#c82828",i.lineWidth=2,i.beginPath(),i.arc(28,142,18,-Math.PI/2,Math.PI/2),i.fill(),i.stroke(),i.beginPath(),i.arc(356,142,18,Math.PI/2,Math.PI*1.5),i.fill(),i.stroke();const r=192+Math.sin(e*1.55)*126+Math.cos(e*3.1)*18,l=142+Math.cos(e*2.15)*42;i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=2,i.beginPath(),i.moveTo(r-Math.cos(e*1.55)*18,l+Math.sin(e*2.15)*10),i.lineTo(r,l),i.stroke();for(let u=0;u<8;u++){const d=u<4,f=u%4,g=e*(.9+f*.22)+u*1.35,v=64+(f*84+Math.sin(g)*46+(d?0:28))%268,m=104+f*24+Math.cos(g*1.3)*14;i.fillStyle="rgba(20, 45, 80, 0.25)",i.beginPath(),i.ellipse(v,m+5,7,3,0,0,Math.PI*2),i.fill(),i.fillStyle=d?"#003087":"#d62828",i.beginPath(),i.arc(v,m,6.2,0,Math.PI*2),i.fill(),i.strokeStyle=d?"#fcb514":"#ffffff",i.lineWidth=1.8,i.stroke()}i.fillStyle="#111111",i.beginPath(),i.arc(r,l,3.2,0,Math.PI*2),i.fill(),i.fillStyle="rgba(8, 12, 22, 0.92)",i.fillRect(12,12,232,32),i.fillStyle="#003087",i.fillRect(12,12,6,32),i.fillStyle="#fcb514",i.font="bold 15px sans-serif",i.textAlign="left";const h=59-Math.floor(e)%60,c=`04:${h<10?"0":""}${h}`;i.fillText(`STL 4 - 2 CHI  3RD ${c}`,24,33),i.fillStyle="rgba(8, 12, 22, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}else{const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1428"),a.addColorStop(.36,"#183258"),a.addColorStop(.38,"#287535"),a.addColorStop(1,"#1a4f23"),i.fillStyle=a,i.fillRect(0,0,384,216);for(const c of[76,192,308]){const u=i.createRadialGradient(c,36,2,c,36,36);u.addColorStop(0,"rgba(255, 250, 220, 0.55)"),u.addColorStop(1,"rgba(255, 250, 220, 0)"),i.fillStyle=u,i.fillRect(c-36,0,72,72)}i.fillStyle="#15441e";for(let c=0;c<384;c+=36)i.fillRect(c,82,18,134);i.fillStyle="#0d2e17",i.fillRect(0,74,384,10),i.fillStyle="#f2c94c",i.fillRect(0,73,384,2),i.fillStyle="#b48752",i.beginPath(),i.moveTo(192,104),i.lineTo(274,152),i.lineTo(192,200),i.lineTo(110,152),i.closePath(),i.fill(),i.fillStyle="#256e32",i.beginPath(),i.moveTo(192,118),i.lineTo(250,152),i.lineTo(192,186),i.lineTo(134,152),i.closePath(),i.fill(),i.fillStyle="#b48752",i.beginPath(),i.arc(192,152,9,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff";for(const[c,u]of[[192,107],[268,152],[116,152],[192,196]])i.fillRect(c-3.5,u-3.5,7,7);const r=e%3.2,l=152+(r<.6?Math.sin(r*10)*2.5:0);i.fillStyle="#d62828",i.beginPath(),i.arc(192,l,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(182,196,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#1b4799";for(const[c,u,d]of[[126,126,0],[258,126,1.5],[192,92,2.4]])i.beginPath(),i.arc(c+Math.sin(e*1.4+d)*6,u,4.8,0,Math.PI*2),i.fill();if(r>=.6&&r<1.3){const u=152+(r-.6)/.7*44;i.fillStyle="#ffffff",i.beginPath(),i.arc(192,u,3.2,0,Math.PI*2),i.fill()}else if(r>=1.3&&r<2.4){const c=(r-1.3)/1.1,u=192+c*78,d=196-c*98-Math.sin(c*Math.PI)*24;i.strokeStyle="rgba(255,255,210,0.45)",i.lineWidth=2,i.beginPath(),i.moveTo(192,196),i.lineTo(u,d),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(u,d,3.5,0,Math.PI*2),i.fill();const f=192+c*74,g=196-c*44;i.fillStyle="#ff3b3b",i.beginPath(),i.arc(f,g,5,0,Math.PI*2),i.fill()}i.fillStyle="rgba(10, 10, 18, 0.92)",i.fillRect(12,12,240,32),i.fillStyle="#c81d25",i.fillRect(12,12,6,32),i.fillStyle="#ff6b6b",i.font="bold 15px sans-serif",i.textAlign="left",i.fillText("STL 6 - 3 CHC  BOT 8",24,33);const h=r>=1.8;i.fillStyle=h?"#ffd447":"#4a5568",i.fillRect(236,24,6,6),i.fillStyle="#ffd447",i.fillRect(228,17,6,6),i.fillStyle="#4a5568",i.fillRect(220,24,6,6),i.fillStyle="rgba(10, 10, 18, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}i.fillStyle="rgba(255,255,255,0.045)";for(let a=0;a<216;a+=4)i.fillRect(0,a,384,1)}function Ih(i="hockey"){const t=Ce(384,216),e=t.getContext("2d");Lh(e,i,0);const n=new zi(t);n.colorSpace=$e,n.anisotropy=4,n.needsUpdate=!0;let s=-1;return{texture:n,update(o){o-s<.095||(s=o,Lh(e,i,o),n.needsUpdate=!0)}}}function xv(){const i=Ce(128,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255, 226, 156, 0.55)"),e.addColorStop(.28,"rgba(255, 200, 108, 0.24)"),e.addColorStop(.7,"rgba(255, 178, 72, 0.07)"),e.addColorStop(1,"rgba(255, 165, 55, 0.0)"),t.fillStyle=e,t.fillRect(0,0,128,256);for(let s=0;s<6;s++){const o=14+s*20,a=t.createLinearGradient(0,0,0,220);a.addColorStop(0,"rgba(255, 240, 195, 0.16)"),a.addColorStop(1,"rgba(255, 220, 150, 0)"),t.fillStyle=a,t.fillRect(o,0,7,220)}const n=new zi(i);return n.colorSpace=$e,n.needsUpdate=!0,n}function _v(){const i=Ce(64,64),t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,30);e.addColorStop(0,"rgba(255, 250, 232, 1)"),e.addColorStop(.35,"rgba(255, 220, 145, 0.65)"),e.addColorStop(.75,"rgba(255, 185, 85, 0.16)"),e.addColorStop(1,"rgba(255, 165, 60, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new zi(i);return n.colorSpace=$e,n.needsUpdate=!0,n}function yv(){const i=Ce(384,160),t=i.getContext("2d");t.fillStyle="#12080a",t.fillRect(0,0,384,160);const e=t.createRadialGradient(192,80,16,192,80,185);return e.addColorStop(0,"rgba(255, 72, 36, 0.34)"),e.addColorStop(1,"rgba(20, 6, 8, 0.95)"),t.fillStyle=e,t.fillRect(0,0,384,160),t.strokeStyle="#ff3b2f",t.lineWidth=6,t.shadowColor="#ff3b2f",t.shadowBlur=18,t.strokeRect(12,12,360,136),t.strokeStyle="#ffb84d",t.lineWidth=2.5,t.shadowColor="#ffb84d",t.shadowBlur=10,t.strokeRect(22,22,340,116),t.textAlign="center",t.fillStyle="#fff5e6",t.strokeStyle="#ff3b2f",t.shadowColor="#ff4422",t.shadowBlur=22,t.font='900 54px Impact, "Arial Black", sans-serif',t.fillText("LAST CALL",192,92),t.lineWidth=2,t.strokeText("LAST CALL",192,92),t.shadowColor="#ffae38",t.shadowBlur=12,t.fillStyle="#ffd166",t.font="bold 17px sans-serif",t.fillText("1:30 AM · SETTLE YOUR TAB",192,124),Fe(i,1,1,!0)}function Cr(i="cardinals"){const t=Ce(384,160),e=t.getContext("2d");e.clearRect(0,0,384,160);const n={cardinals:{main:"#b81d24",stripe:"#f7f3e8",accent:"#f2c138",title:"ST. LOUIS",sub:"BASEBALL · STL"},blues:{main:"#003580",stripe:"#fcb514",accent:"#ffffff",title:"ST. LOUIS",sub:"HOCKEY · BLUES"},kirkwood:{main:"#1e4d4f",stripe:"#f2b84b",accent:"#fff4d6",title:"KIRKWOOD",sub:"ICE & FUEL CO."}},s=n[i]||n.cardinals;e.save(),e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.fillStyle=s.main,e.fill(),e.clip(),e.fillStyle=s.stripe,e.fillRect(18,14,24,132),e.fillStyle="rgba(255,255,255,0.06)";for(let a=0;a<160;a+=4)e.fillRect(0,a,384,1);e.strokeStyle=s.stripe,e.lineWidth=7,e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.stroke(),e.textAlign="left",e.fillStyle=s.accent,e.font='900 34px Impact, "Arial Black", sans-serif',e.fillText(s.title,54,82),e.fillStyle=s.stripe,e.font="bold 16px sans-serif",e.fillText(s.sub,56,106),e.restore(),e.fillStyle=s.stripe,e.fillRect(6,26,12,8),e.fillRect(6,126,12,8);const o=new zi(t);return o.colorSpace=$e,o.anisotropy=4,o.needsUpdate=!0,o}function Mv(i="busch"){const t=Ce(256,320),e=t.getContext("2d");if(e.fillStyle="#2d1a0f",e.fillRect(0,0,256,320),e.strokeStyle="#6e4526",e.lineWidth=4,e.strokeRect(10,10,236,300),e.fillStyle="#e7ddc8",e.fillRect(18,18,220,284),i==="busch"){const n=e.createLinearGradient(0,30,0,210);n.addColorStop(0,"#101d3b"),n.addColorStop(1,"#4a2335"),e.fillStyle=n,e.fillRect(30,32,196,200),e.strokeStyle="#e8edf5",e.lineWidth=7,e.beginPath(),e.moveTo(86,174),e.quadraticCurveTo(128,36,170,174),e.stroke(),e.fillStyle="#246b34",e.fillRect(30,174,196,58),e.fillStyle="#c81d25",e.fillRect(30,232,196,54),e.fillStyle="#fff8e6",e.textAlign="center",e.font="900 22px Impact, sans-serif",e.fillText("ST. LOUIS NIGHTS",128,258),e.font="bold 12px sans-serif",e.fillStyle="#ffd166",e.fillText("WORLD CHAMPS MEMORABILIA",128,276)}else if(i==="kirkwood_train"){e.fillStyle="#b99d7a",e.fillRect(30,32,196,200),e.fillStyle="#6b4f35",e.fillRect(30,152,196,80),e.fillStyle="#473321",e.beginPath(),e.moveTo(46,152),e.lineTo(128,92),e.lineTo(210,152),e.closePath(),e.fill(),e.fillRect(66,134,124,58),e.fillStyle="#f2cb77";for(const n of[82,114,146])e.fillRect(n,150,16,22);e.fillStyle="#2c1e14",e.textAlign="center",e.font="bold 17px Georgia, serif",e.fillText("KIRKWOOD, MO",128,258),e.font="italic 13px Georgia, serif",e.fillText("215 N. Kirkwood Rd · Est. 1995",128,278)}else i==="hockey_jersey"?(e.fillStyle="#121822",e.fillRect(28,30,200,260),e.fillStyle="#003580",e.fillRect(66,62,124,178),e.fillRect(42,62,32,92),e.fillRect(182,62,32,92),e.fillStyle="#fcb514",e.fillRect(66,212,124,14),e.fillStyle="#ffffff",e.fillRect(66,226,124,8),e.fillStyle="#fcb514",e.strokeStyle="#ffffff",e.lineWidth=3,e.textAlign="center",e.font="900 68px Impact, sans-serif",e.fillText("91",128,166),e.strokeText("91",128,166),e.fillStyle="#d4af37",e.fillRect(76,254,104,22),e.fillStyle="#1a140d",e.font="bold 11px sans-serif",e.fillText("STL BLUES LEGEND",128,269)):(e.fillStyle="#261812",e.fillRect(30,32,196,254),e.strokeStyle="#e6a838",e.lineWidth=3,e.strokeRect(38,40,180,238),e.textAlign="center",e.fillStyle="#f2c14e",e.font="900 28px Impact, sans-serif",e.fillText("COLD BEER",128,92),e.fillStyle="#e85d35",e.font="900 32px Impact, sans-serif",e.fillText("HOT WINGS",128,134),e.fillStyle="#f4b63c",e.fillRect(102,158,52,62),e.fillStyle="#fff8e6",e.fillRect(98,148,60,16),e.fillStyle="#d9ccb2",e.font="bold 13px sans-serif",e.fillText("KIRKWOOD ICE & FUEL",128,258));return Fe(t,1,1,!0)}function bv(){const i=Ce(128,128),t=i.getContext("2d");return t.fillStyle="#e4d5b7",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#9e2a2e",t.lineWidth=6,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#1e4d4f",t.lineWidth=2,t.beginPath(),t.arc(64,64,42,0,Math.PI*2),t.stroke(),t.textAlign="center",t.fillStyle="#2b1e16",t.font="900 18px Impact, sans-serif",t.fillText("ICE & FUEL",64,60),t.font="bold 11px sans-serif",t.fillStyle="#7d1e22",t.fillText("KIRKWOOD",64,78),Fe(i,1,1,!0)}function Sv(){const i=Ce(128,128),t=i.getContext("2d");t.fillStyle="#faf5ea",t.fillRect(0,0,128,128),t.fillStyle="#cc2c2c";const e=16;for(let n=0;n<128;n+=e)for(let s=0;s<128;s+=e)(s+n)/e%2===0&&t.fillRect(s,n,e,e);return Fe(i,2,2,!0)}function wv(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#111",t.beginPath(),t.arc(128,128,126,0,Math.PI*2),t.fill();const e=20;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,o=(n+1)/e*Math.PI*2;t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,104,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,94,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,64,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,56,s,o),t.closePath(),t.fill()}return t.fillStyle="#1b7a38",t.beginPath(),t.arc(128,128,16,0,Math.PI*2),t.fill(),t.fillStyle="#cc2b24",t.beginPath(),t.arc(128,128,7,0,Math.PI*2),t.fill(),Fe(i,1,1,!0)}function Tv(i="#566847",t="#2e3a26",e="#7a8c67"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.fillStyle=t,s.globalAlpha=.45;for(let o=0;o<256;o+=48)s.fillRect(o,0,14,256),s.fillRect(0,o,256,14);s.fillStyle=e,s.globalAlpha=.42;for(let o=20;o<256;o+=48)s.fillRect(o,0,3,256),s.fillRect(0,o,256,3);s.globalAlpha=1,s.fillStyle="rgba(0,0,0,0.06)";for(let o=0;o<256;o+=4)s.fillRect(0,o,256,1);return Fe(n,2,2,!0)}function Ev(i="#f2f0ea",t="WISCONSIN",e="#b31b24"){const n=Ce(512,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,256),s.fillStyle="rgba(0,0,0,0.035)";for(let a=0;a<256;a+=4)s.fillRect(0,a,512,1);const o=a=>{s.save(),s.translate(a,118),s.fillStyle=e,s.font='900 38px Impact, "Arial Black", sans-serif',s.textAlign="center",s.textBaseline="middle";const r=t.split(""),l=.085,h=(r.length-1)/2;r.forEach((c,u)=>{const d=u-h,f=d*l,g=d*21,v=d*d*1.45;s.save(),s.translate(g,v),s.rotate(f),s.fillText(c,0,0),s.restore()}),s.restore()};return o(0),o(512),Fe(n,1,1,!0)}function Av(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#18191d",t.fillRect(0,0,512,256);const e=n=>{t.save(),t.beginPath(),t.rect(n-56,52,112,146),t.clip();const s=t.createRadialGradient(n,112,8,n,112,88);s.addColorStop(0,"#ffe85c"),s.addColorStop(.45,"#8ee036"),s.addColorStop(.8,"#e86f2c"),s.addColorStop(1,"#542640"),t.fillStyle=s,t.fillRect(n-56,52,112,146);const o=["#fff480","#7dff40","#ff6e3a","#ff5cc8"];for(let a=0;a<16;a++){const r=a/16*Math.PI*2;t.strokeStyle=o[a%o.length],t.lineWidth=4,t.beginPath(),t.moveTo(n,112),t.lineTo(n+Math.cos(r)*95,112+Math.sin(r)*95),t.stroke()}t.fillStyle="#334d6e",t.beginPath(),t.arc(n,110,17,0,Math.PI*2),t.fill(),t.fillStyle="#7e9bb0",t.beginPath(),t.ellipse(n-4,152,34,28,-.2,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowColor="rgba(0,0,0,0.85)",t.shadowBlur=6,t.font="italic bold 26px Georgia, serif",t.textAlign="center",t.fillText("Yasss",n,185),t.restore()};return e(0),e(512),Fe(i,1,1,!0)}function Cv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#758291",t.fillRect(0,0,512,256);for(let n=0;n<600;n++)t.fillStyle=n%2===0?"rgba(255,255,255,0.08)":"rgba(20,28,38,0.08)",t.fillRect(n*73%512,n*41%256,3,2);const e=n=>{t.save(),t.fillStyle="#24354f",t.beginPath(),t.ellipse(n,128,74,46,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.22)",t.lineWidth=2,t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(n-28,120),t.quadraticCurveTo(n-6,134,n+34,102),t.quadraticCurveTo(n-2,122,n-22,113),t.closePath(),t.fill(),t.fillStyle="#eef3fa",t.font="900 18px sans-serif",t.textAlign="center",t.fillText("T  O  U  R",n,154),t.restore()};return e(0),e(512),Fe(i,1,1,!0)}function Pv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#003594",t.fillRect(0,0,512,256),t.fillStyle="rgba(0, 20, 65, 0.25)";for(let n=0;n<256;n+=6)for(let s=n%12===0?0:3;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#ffd100",t.fillRect(0,0,512,16),t.fillStyle="#ffffff",t.fillRect(0,16,512,5),t.fillStyle="#ffd100",t.fillRect(114,22,26,234),t.fillRect(372,22,26,234),t.fillStyle="#ffffff",t.fillRect(110,22,4,234),t.fillRect(140,22,4,234),t.fillRect(368,22,4,234),t.fillRect(398,22,4,234);const e=(n,s=!0)=>{t.save(),t.textAlign="center",s&&(t.fillStyle="#ffd100",t.font="900 22px Impact, sans-serif",t.fillText("RAMS",n,62)),t.font='900 94px Impact, "Arial Black", sans-serif',t.lineWidth=7,t.strokeStyle="#ffd100",t.strokeText("28",n,168),t.fillStyle="#ffffff",t.fillText("28",n,168),t.restore()};return e(0,!0),e(512,!0),e(256,!1),Fe(i,1,1,!0)}function Rv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#6c747c",t.fillRect(0,0,512,256),t.fillStyle="rgba(255, 255, 255, 0.06)";for(let n=0;n<256;n+=4)for(let s=n%8===0?0:2;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#484f57",t.fillRect(0,0,512,16),t.fillStyle="#25282c",t.fillRect(0,16,4,92),t.fillRect(508,16,4,92);const e=(n,s)=>{t.fillStyle="#1d2025",t.fillRect(n,0,54,244),t.fillStyle="#2b2f36",t.fillRect(n+6,86,42,92),t.strokeStyle="#9aa4b0",t.lineWidth=2,t.strokeRect(n+8,92,38,78),s&&(t.fillStyle="#eef2f6",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("SALOMON",n+27,64))};return e(24,!1),e(434,!0),t.fillStyle="#252930",t.fillRect(0,96,26,6),t.fillRect(486,96,26,6),t.fillRect(0,146,26,6),t.fillRect(486,146,26,6),t.fillStyle="#1d2025",t.fillRect(192,16,128,220),t.fillStyle="#2d323a",t.fillRect(204,34,104,174),t.strokeStyle="#9aa4b0",t.lineWidth=2.5,t.beginPath(),t.moveTo(212,54),t.lineTo(300,104),t.lineTo(212,154),t.lineTo(300,194),t.stroke(),Fe(i,1,1,!0)}function Lv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#38414d",t.fillRect(0,0,512,256),t.fillStyle="rgba(255, 255, 255, 0.05)";for(let n=0;n<256;n+=4)for(let s=n%8===0?0:2;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#252c36",t.fillRect(0,0,512,18);const e=n=>{t.save(),t.beginPath(),t.moveTo(n-46,0),t.lineTo(n+46,0),t.lineTo(n,88),t.closePath(),t.save(),t.clip(),t.fillStyle="#f8f5ef",t.fillRect(n-50,0,100,92),t.fillStyle="#e88b2e";for(let a=-52;a<=52;a+=11)t.fillRect(n+a,0,4.5,92);t.restore(),t.strokeStyle="#1f252e",t.lineWidth=5,t.beginPath(),t.moveTo(n-46,0),t.lineTo(n,88),t.lineTo(n+46,0),t.stroke(),t.fillStyle="#1f252e",t.fillRect(n-3,84,6,48),t.fillStyle="#111317",t.beginPath(),t.roundRect(n-16,74,24,34,6),t.fill(),t.beginPath(),t.roundRect(n-14,114,22,32,6),t.fill(),t.fillStyle="#2b323d",t.beginPath(),t.roundRect(n-12,79,16,24,4),t.fill(),t.beginPath(),t.roundRect(n-10,119,14,22,4),t.fill(),t.fillStyle="#111317",t.fillRect(n-8,106,8,10),t.fillRect(n+4,72,6,76);const s=n+62,o=104;t.fillStyle="#1e2736",t.strokeStyle="#eef2f6",t.lineWidth=3,t.beginPath(),t.moveTo(s-16,o-18),t.lineTo(s+16,o-18),t.lineTo(s+14,o+6),t.lineTo(s,o+20),t.lineTo(s-14,o+6),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("1897",s,o+3),t.restore()};return e(0),e(512),Fe(i,1,1,!0)}function Iv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#18243d",t.fillRect(0,0,512,256),t.fillStyle="#10182b",t.fillRect(0,0,512,22),t.fillRect(0,232,512,24);const e=n=>{t.save(),t.fillStyle="#0c0e14",t.beginPath(),t.moveTo(n-12,16),t.lineTo(n+12,16),t.lineTo(n+16,178),t.lineTo(n,204),t.lineTo(n-16,178),t.closePath(),t.fill(),t.fillStyle="#d4dbe4",t.fillRect(n-14,118,28,5),t.strokeStyle="#2c3d63",t.lineWidth=3,t.strokeRect(n-84,88,52,54),t.strokeRect(n+32,88,52,54);const s=n+58,o=66;t.fillStyle="#ffd24c",t.strokeStyle="#9c6e14",t.lineWidth=2.5,t.beginPath(),t.moveTo(s-16,o-14),t.lineTo(s+16,o-14),t.lineTo(s+14,o+6),t.lineTo(s,o+18),t.lineTo(s-14,o+6),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#ffd24c",t.fillRect(n-76,72,36,10),t.restore()};return e(0),e(512),t.textAlign="center",t.fillStyle="#ffd24c",t.font="900 22px Impact, sans-serif",t.fillText("KIRKWOOD",256,98),t.font="900 32px Impact, sans-serif",t.fillText("POLICE",256,134),Fe(i,1,1,!0)}function Dv(){const i=Ce(512,512),t=i.getContext("2d");t.fillStyle="#7a2520",t.fillRect(0,0,512,512);const e=32;for(let n=0;n<16;n++){const s=n*e,o=n%3===0?10:n%3===1?-8:3;t.fillStyle=`rgb(${128+o}, ${40+Math.round(o*.4)}, ${34+Math.round(o*.3)})`,t.fillRect(0,s+1,512,e-2),t.strokeStyle="rgba(42, 10, 8, 0.24)",t.lineWidth=1.5;for(let r=0;r<4;r++)t.beginPath(),t.moveTo(0,s+6+r*7),t.lineTo(512,s+6+r*7+(r%2===0?2:-2)),t.stroke();t.fillStyle="#2e0d0a",t.fillRect(0,s,512,2);const a=n*137%440+36;t.fillStyle="#3a1410",t.fillRect(a,s,2,e)}return Fe(i,4,3,!0)}function Fu(i="red"){const t=Ce(512,512),e=t.getContext("2d");e.fillStyle="#8b8175",e.fillRect(0,0,512,512);const n=64,s=28,o=i==="red"?["#8e3226","#7b2920","#9c3c2e","#6f261e","#863529"]:["#7d3d2b","#6d3324","#8b4733","#5f2d21","#783b2a"];for(let a=0;a<19;a++){const r=a%2*(n/2);for(let l=-1;l<9;l++){const h=l*n+r,c=a*s;e.fillStyle=o[(a*5+l*3+20)%o.length],e.fillRect(h+3,c+3,n-5,s-5),e.fillStyle="rgba(255, 220, 195, 0.08)",e.fillRect(h+3,c+3,n-5,4),e.fillStyle="rgba(18, 8, 6, 0.16)",e.fillRect(h+3,c+s-6,n-5,4)}}return Fe(t,3,2,!0)}function Uv(){const i=Ce(512,512),t=i.getContext("2d");t.fillStyle="#8c8a84",t.fillRect(0,0,512,512);for(let e=0;e<1400;e++){const n=(e*73+e%13*29)%512,s=(e*113+e%17*19)%512;t.fillStyle=e%2===0?"rgba(255,255,255,0.06)":"rgba(30,28,25,0.08)",t.fillRect(n,s,3,3)}t.strokeStyle="rgba(42, 40, 36, 0.55)",t.lineWidth=4;for(let e=0;e<=512;e+=128)t.beginPath(),t.moveTo(e,0),t.lineTo(e,512),t.stroke(),t.beginPath(),t.moveTo(0,e),t.lineTo(512,e),t.stroke();return Fe(i,5,2,!0)}function Bv(){const i=Ce(256,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#c8e4f5"),e.addColorStop(.35,"#8ac6eb"),e.addColorStop(.65,"#3b88c9"),e.addColorStop(1,"#1c4d8c"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#eaf6ff",t.beginPath(),t.moveTo(0,145),t.lineTo(48,86),t.lineTo(95,128),t.lineTo(148,72),t.lineTo(205,124),t.lineTo(256,92),t.lineTo(256,150),t.lineTo(0,150),t.closePath(),t.fill(),t.fillStyle="#0e2b59",t.fillRect(0,118,256,68),t.textAlign="center",t.fillStyle="#ffffff",t.font="900 38px Impact, sans-serif",t.fillText("BUSCH",128,154),t.fillStyle="#a8dcff",t.font="bold 18px sans-serif",t.fillText("L I G H T",128,178),Fe(i,1,1,!0)}function Nv(i="#3a1b2c",t="#d6b8c4",e="#70344e"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256);for(let o=0;o<420;o++){const a=(o*53+o%7*19)%256,r=(o*97+o%11*13)%256;s.fillStyle=o%3===0?t:e,s.globalAlpha=o%3===0?.65:.45,s.beginPath(),s.arc(a,r,o%4===0?2.1:1.3,0,Math.PI*2),s.fill()}return s.globalAlpha=1,Fe(n,2,2,!0)}function Ov(i,t){const e=Ce(256,256),n=e.getContext("2d"),s=new zi(e);if(s.colorSpace=$e,(()=>{const a=i.gender==="female",r=i.role==="enemy";n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256),n.fillStyle=a?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.14)",n.beginPath(),n.arc(82,144,22,0,Math.PI*2),n.arc(174,144,22,0,Math.PI*2),n.fill(),i.elderly&&(n.strokeStyle="rgba(110, 68, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(86,56),n.quadraticCurveTo(128,50,170,56),n.moveTo(92,70),n.quadraticCurveTo(128,65,164,70),n.moveTo(92,152),n.quadraticCurveTo(84,178,94,196),n.moveTo(164,152),n.quadraticCurveTo(172,178,162,196),n.stroke()),n.strokeStyle=i.hairColor||"#2a1f1a",n.lineWidth=a?5:8,n.lineCap="round",n.beginPath(),a?(n.moveTo(64,96),n.quadraticCurveTo(86,86,110,95),n.moveTo(192,96),n.quadraticCurveTo(170,86,146,95)):(n.moveTo(64,r?92:96),n.lineTo(108,r?102:94),n.moveTo(192,r?92:96),n.lineTo(148,r?102:94)),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(88,118,15,a?11:10,0,0,Math.PI*2),n.ellipse(168,118,15,a?11:10,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(a?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(88,118,7.6,0,Math.PI*2),n.arc(168,118,7.6,0,Math.PI*2),n.fill(),n.fillStyle="#111318",n.beginPath(),n.arc(88,118,3.8,0,Math.PI*2),n.arc(168,118,3.8,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(91,115,2.3,0,Math.PI*2),n.arc(171,115,2.3,0,Math.PI*2),n.fill(),a&&(n.strokeStyle="#1c120d",n.lineWidth=3.5,n.beginPath(),n.arc(88,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke(),n.beginPath(),n.arc(168,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke()),n.strokeStyle="rgba(90, 50, 30, 0.35)",n.lineWidth=3.5,n.beginPath(),n.moveTo(128,118),n.lineTo(123,146),n.lineTo(134,148),n.stroke(),i.beard&&!a?(n.fillStyle=i.beardColor||i.hairColor||"#2a1f1a",n.globalAlpha=.85,n.beginPath(),n.moveTo(56,154),n.quadraticCurveTo(64,232,128,236),n.quadraticCurveTo(192,232,200,154),n.quadraticCurveTo(165,168,128,164),n.quadraticCurveTo(91,168,56,154),n.fill(),n.globalAlpha=1):i.chinstrap&&!a?(n.strokeStyle=i.beardColor||i.hairColor||"#1e1916",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(58,142),n.quadraticCurveTo(68,220,128,224),n.quadraticCurveTo(188,220,198,142),n.stroke()):i.stubble&&!a&&(n.fillStyle=i.beardColor||i.hairColor||"#33251c",n.globalAlpha=.28,n.beginPath(),n.moveTo(64,156),n.quadraticCurveTo(72,224,128,228),n.quadraticCurveTo(184,224,192,156),n.quadraticCurveTo(158,170,128,166),n.quadraticCurveTo(98,170,64,156),n.fill(),n.globalAlpha=1),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=4,n.beginPath(),n.moveTo(98,174),n.lineTo(158,174),n.quadraticCurveTo(154,198,128,200),n.quadraticCurveTo(102,198,98,174),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=a?"#b3434a":i.beard?"#e0b09a":"#5e2c24",n.lineWidth=a?7:6,n.beginPath(),r?(n.moveTo(100,184),n.quadraticCurveTo(128,174,156,186)):a?(n.moveTo(104,178),n.quadraticCurveTo(128,194,152,178)):(n.moveTo(102,180),n.quadraticCurveTo(128,192,154,178)),n.stroke()),i.glasses&&(n.strokeStyle="#18181b",n.lineWidth=5,n.strokeRect(64,102,48,32),n.strokeRect(144,102,48,32),n.beginPath(),n.moveTo(112,116),n.lineTo(144,116),n.stroke()),s.needsUpdate=!0})(),i.photoUrl){const a=new Image;a.crossOrigin="anonymous",a.onload=()=>{n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256);const r=Math.min(a.width,a.height),l=r*.84,h=r*.9,c=(a.width-l)*.5,u=(a.height-h)*.56,d=Ce(256,256),f=d.getContext("2d");f.drawImage(a,c,u,l,h,8,6,240,244),f.globalCompositeOperation="destination-in";const g=f.createRadialGradient(128,126,70,128,128,120);g.addColorStop(0,"rgba(0,0,0,1)"),g.addColorStop(.74,"rgba(0,0,0,1)"),g.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=g,f.fillRect(0,0,256,256),n.drawImage(d,0,0),s.needsUpdate=!0},a.src=i.photoUrl}return s}function kv(i){const t=new Nt;i.add(t);const e=15,n=8.8,s=4.2,o=dv(),a=fv(),r=Ph("#7d1e22","#9e2a2e"),l=Ph("#24474e","#315c66"),h=pv(),c=mv(),u=Rh(!0),d=Rh(!1),f=new rt({color:3875347,roughness:.62,metalness:.08}),g=new rt({color:8868391,roughness:.55,metalness:.05}),v=new rt({color:14212838,roughness:.16,metalness:.92}),m=new rt({color:14066756,roughness:.28,metalness:.85}),p=new rt({color:6952219,roughness:.36,metalness:.05}),_=new rt({color:1711136,roughness:.45,metalness:.65}),w=new C(new _e(e,n),new rt({map:o.map,roughnessMap:o.roughnessMap,bumpMap:o.roughnessMap,bumpScale:.028,roughness:.56,metalness:.16}));w.rotation.x=-Math.PI/2,w.receiveShadow=!0,t.add(w);const y=new rt({color:3875858,roughness:.06,metalness:.28,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),D=new as(1,20);[{x:-3.2,z:-.35,sx:1.35,sz:.75,rot:.2},{x:-.8,z:.65,sx:1.15,sz:.68,rot:-.4},{x:2.4,z:-.6,sx:1.45,sz:.85,rot:.55},{x:4.1,z:2.35,sx:.95,sz:.62,rot:-.25}].forEach(N=>{const et=new C(D,y);et.rotation.x=-Math.PI/2,et.rotation.z=N.rot,et.scale.set(N.sx,N.sz,1),et.position.set(N.x,.005,N.z),et.receiveShadow=!0,t.add(et)});const R=new C(new _e(e,n),new rt({map:h,roughness:.9,metalness:.05}));R.rotation.x=Math.PI/2,R.position.y=s,t.add(R);const I=new rt({map:l,roughness:.82}),O=new rt({map:r,roughness:.82}),A=new rt({map:a,roughness:.65}),M=new C(new _e(8.7,s),I);M.position.set(-3.15,s/2,-n/2),M.receiveShadow=!0,t.add(M);const B=new C(new _e(6.3,s-1.15),O);B.position.set(4.35,1.15+(s-1.15)/2,-n/2),B.receiveShadow=!0,t.add(B);const k=new C(new _e(6.3,1.15),A);k.position.set(4.35,1.15/2,-n/2+.01),k.receiveShadow=!0,t.add(k);const G=new C(new Et(.24,s,.28),g);G.position.set(1.2,s/2,-n/2+.14),G.castShadow=!0,t.add(G);const H=new C(new _e(n,s-1.15),O);H.rotation.y=-Math.PI/2,H.position.set(e/2,1.15+(s-1.15)/2,0),H.receiveShadow=!0,t.add(H);const K=new C(new _e(n,1.15),A);K.rotation.y=-Math.PI/2,K.position.set(e/2-.01,1.15/2,0),K.receiveShadow=!0,t.add(K);const q=new C(new _e(n,s),I);q.rotation.y=Math.PI/2,q.position.set(-e/2,s/2,0),q.receiveShadow=!0,t.add(q);const it=new C(new Et(.14,2.1,2.4),f);it.position.set(-e/2+.06,1.9,2.4),t.add(it);const tt=new C(new _e(2.15,1.85),new rt({color:1451066,emissive:2374494,emissiveIntensity:.7,roughness:.15}));tt.rotation.y=Math.PI/2,tt.position.set(-e/2+.14,1.9,2.4),t.add(tt);const gt=new Nt;t.add(gt);const Ct=7.4,It=-2.9,Lt=-1.95,pe=new C(new Et(Ct,1.06,.72),f);pe.position.set(It,.53,Lt),pe.castShadow=!0,pe.receiveShadow=!0,gt.add(pe);for(let N=0;N<6;N++){const et=It-Ct/2+.65+N*1.22,xt=new C(new Et(1.02,.76,.04),g);xt.position.set(et,.52,Lt+.37),gt.add(xt)}const st=new C(new Et(Ct+.24,.09,.96),new ls({map:c,bumpMap:c,bumpScale:.012,roughness:.18,metalness:.06,clearcoat:.92,clearcoatRoughness:.14}));st.position.set(It,1.1,Lt+.06),st.castShadow=!0,st.receiveShadow=!0,gt.add(st);const yt=new C(new Et(Ct+.1,.028,.03),new ye({color:16757575}));yt.position.set(It,1.035,Lt+.41),gt.add(yt);const Ft=new Qe(2672895,3.4,7.8,1.5);Ft.position.set(-2.9,2.55,-2.95),gt.add(Ft);const bt=new C(new Tt(.025,.025,Ct,12),m);bt.rotation.z=Math.PI/2,bt.position.set(It,.18,Lt+.48),gt.add(bt),[-4.3,-1.55].forEach(N=>{const et=new Nt;et.position.set(N,1.15,Lt-.18);const xt=new C(new Tt(.06,.08,.44,14),v);xt.position.y=.22,et.add(xt);const mt=new C(new Et(.54,.1,.1),v);mt.position.y=.44,et.add(mt);const St=[13908012,15908396,2516408,2853454];for(let wt=0;wt<4;wt++){const kt=-.2+wt*.135,Z=new C(new Tt(.015,.015,.09,8),v);Z.rotation.x=Math.PI/2.6,Z.position.set(kt,.42,.08),et.add(Z);const qt=new C(new Tt(.018,.012,.18,8),new rt({color:St[wt],roughness:.3}));qt.rotation.x=-.25,qt.position.set(kt,.56,.06),et.add(qt)}gt.add(et)});const de=new C(new Et(7.6,.96,.68),g);de.position.set(-3,.48,-4.02),de.receiveShadow=!0,gt.add(de);const Jt=new C(new Et(7.6,2,.22),f);Jt.position.set(-3,1.96,-4.26),gt.add(Jt);const Pe=[14256683,3902538,13186347,5022681,15454584,9190300,15262936],Se=new Tt(.032,.038,.24,8),ae=Pe.map(N=>new rt({color:N,emissive:N,emissiveIntensity:.16,roughness:.14,metalness:.12})),F=new Et(7.2,.04,.24);for(let N=0;N<3;N++){const et=1.18+N*.34,xt=new C(F,g);xt.position.set(-3,et,-4.12),gt.add(xt);for(let mt=0;mt<22;mt++){const St=-6.2+mt*.3+N%2*.08;if(N===2&&St>-4.6&&St<-1.4)continue;const wt=ae[(mt*3+N*5)%ae.length],kt=new C(Se,wt);kt.position.set(St,et+.14,-4.1),gt.add(kt)}}const se=new Ru().load("./ice-and-fuel-logo.jpg");se.colorSpace=$e,se.anisotropy=8;const Yt=new C(new Et(2.95,1.9,.08),new rt({color:461069,roughness:.25,metalness:.3}));Yt.position.set(-2.95,2.52,-4.16),gt.add(Yt);const Wt=new C(new _e(2.8,1.85),new rt({map:se,emissiveMap:se,emissive:new ce(13629183),emissiveIntensity:1.45,roughness:.15}));Wt.position.set(-2.95,2.52,-4.11),gt.add(Wt);const jt=new Qe(4638975,2.6,6.2,1.6);jt.position.set(-2.95,2.5,-3.55),gt.add(jt);const Xt=new C(new _e(1.75,1.25),new rt({map:se,emissiveMap:se,emissive:new ce(13629183),emissiveIntensity:1.5,roughness:.15}));Xt.rotation.y=Math.PI/2,Xt.position.set(-e/2+.17,1.95,2.4),t.add(Xt);const P=new C(new Et(7.8,.24,.24),f);P.position.set(-2.9,3.25,Lt+.15),gt.add(P);const b=[],$=[16728128,4368639,4581482,16765503,16736968],ct=new ge(.036,7,7);for(let N=0;N<28;N++){const et=N/27,xt=-6.6+et*7.4,mt=Math.sin(et*6*Math.PI)*.09,St=$[N%$.length],wt=new C(ct,new rt({color:St,emissive:St,emissiveIntensity:2.2}));wt.position.set(xt,3.12-Math.abs(mt),Lt+.28),gt.add(wt),b.push({mesh:wt,phase:N*.65})}const ft=xv(),at=_v(),Kt=new Tt(.012,.012,1.35,6),At=new ge(.24,16,12,0,Math.PI*2,0,Math.PI*.62),L=new Tt(.21,1.18,2.25,18,1,!0),ot=[];[-5.7,-3.9,-2.1,-.3].forEach(N=>{const et=new C(Kt,_);et.position.set(N,s-.68,Lt+.08),t.add(et);const xt=new C(At,new rt({color:16766062,emissive:16758840,emissiveIntensity:1.55,roughness:.28,side:Ze}));xt.position.set(N,2.75,Lt+.08),t.add(xt);const mt=new ye({map:ft,color:16764784,transparent:!0,opacity:.24,blending:ss,depthWrite:!1,side:Ze}),St=new C(L,mt);St.position.set(N,1.58,Lt+.08),t.add(St);const wt=new Qe(16758861,4.4,7.5,1.7);wt.position.set(N,2.55,Lt+.15),t.add(wt),ot.push({light:wt,baseIntensity:4.4,dome:xt,hazeMat:mt})});const U=120,X=new Float32Array(U*3),nt=new Float32Array(U*3),ht=new Float32Array(U*3),Pt=new ce;for(let N=0;N<U;N++){const et=(Math.random()-.5)*13.6,xt=.45+Math.random()*3.1,mt=-3.6+Math.random()*7.2;X[N*3]=et,X[N*3+1]=xt,X[N*3+2]=mt,ht[N*3]=Math.random()*Math.PI*2,ht[N*3+1]=.055+Math.random()*.09,ht[N*3+2]=et,et>-4.6&&et<-1.2&&mt<-2.2&&Math.random()<.45?Pt.setHex(10281727):Pt.setHSL(.095+Math.random()*.035,.88,.68+Math.random()*.18),nt[N*3]=Pt.r,nt[N*3+1]=Pt.g,nt[N*3+2]=Pt.b}const Mt=new ln;Mt.setAttribute("position",new Rn(X,3)),Mt.setAttribute("color",new Rn(nt,3));const zt=new Aa({size:.095,map:at,vertexColors:!0,transparent:!0,opacity:.55,blending:ss,depthWrite:!1,sizeAttenuation:!0}),z=new Dl(Mt,zt);t.add(z);const lt=[];[-5.8,-4.6,-3.3,-2.1,-.7,.3].forEach((N,et)=>{const xt=new Nt;xt.position.set(N,0,Lt+.92);const mt=new C(new Tt(.05,.24,.68,12),_);mt.position.y=.34,xt.add(mt);const St=new C(new bi(.18,.015,8,16),v);St.rotation.x=Math.PI/2,St.position.y=.24,xt.add(St);const wt=new C(new Tt(.22,.21,.09,14),p);wt.position.y=.72,wt.castShadow=!0,xt.add(wt),t.add(xt),lt.push({mesh:xt,originPos:xt.position.clone(),originRot:xt.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.32,mass:1.6,kind:"furniture",floorY:0})});const ut=new rt({color:16037436,emissive:7029504,emissiveIntensity:.22,roughness:.12,metalness:.1}),Ot=new rt({color:16775398,roughness:.85}),Bt=new Tt(.052,.038,.18,10),he=new Tt(.054,.052,.035,10),Oe=new Tt(.036,.036,.17,10),Je=new Tt(.014,.034,.11,8),Ae=new Tt(.0375,.0375,.072,10),fn=new Tt(.016,.016,.014,8),Ln=new rt({color:9391384,emissive:4530693,emissiveIntensity:.35,roughness:.14,metalness:.18}),Hi=new rt({color:2521658,emissive:998170,emissiveIntensity:.35,roughness:.14,metalness:.18}),Ei=new rt({color:16183003,roughness:.72}),Fn=new rt({color:14264376,roughness:.28,metalness:.78});function Ai(N,et,xt,mt=!1){const St=new Nt;St.position.set(N,et,xt);const wt=mt?Hi:Ln,kt=new C(Oe,wt);kt.position.y=.085,kt.castShadow=!0,St.add(kt);const Z=new C(Je,wt);Z.position.y=.215,St.add(Z);const qt=new C(Ae,Ei);qt.position.y=.09,St.add(qt);const le=new C(fn,Fn);return le.position.y=.275,St.add(le),t.add(St),lt.push({mesh:St,originPos:St.position.clone(),originRot:St.rotation.clone(),vel:new S,angVel:new S,knocked:!1,shattered:!1,radius:.16,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:mt?3717206:13204264,floorY:.08}),St}[[-4.85,1.15,Lt+.34,!1],[-3.15,1.15,Lt+.36,!0],[-1.75,1.15,Lt+.32,!1],[-.25,1.15,Lt+.34,!0],[4.42,.79,-2.92,!1],[3.88,.79,-3.12,!0],[4.35,.79,1.32,!1],[5.05,.79,1.05,!0]].forEach(([N,et,xt,mt])=>Ai(N,et,xt,mt));const $t=bv(),Gt=new Tt(.068,.068,.008,12),ue=new rt({map:$t,roughness:.85}),xe=Sv(),De=new rt({color:12066338,roughness:.48}),Te=new rt({map:xe,roughness:.82}),Xe=new rt({color:11877396,emissive:3017474,emissiveIntensity:.22,roughness:.22,metalness:.08}),In=new rt({color:16184298,roughness:.3}),zn=new rt({color:16776693,roughness:.45}),Dn=new Tt(.155,.125,.065,12),Wn=new Mn(.024,.055,4,6),Xn=new Tt(.032,.025,.034,8),Ua=new as(.028,8);function E(N,et,xt){const mt=new C(Gt,ue);return mt.position.set(N,et,xt),mt.rotation.y=Math.random()*Math.PI*2,t.add(mt),lt.push({mesh:mt,originPos:mt.position.clone(),originRot:mt.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.09,mass:.18,kind:"small",isGlass:!1,floorY:.01}),mt}function V(N,et,xt,mt=0){const St=new Nt;St.position.set(N,et,xt),St.rotation.y=mt;const wt=new C(Dn,De);wt.scale.set(1.25,1,.82),wt.position.y=.032,wt.castShadow=!0,St.add(wt);const kt=new C(Dn,Te);kt.scale.set(1.16,.82,.74),kt.position.y=.046,St.add(kt),[[-.07,.072,-.02,.4,.8,1.2],[.01,.08,-.03,-.5,.2,1.4],[.07,.072,.01,.3,-.6,1.15],[-.04,.078,.04,-.2,1.1,1.35],[.03,.086,.035,.6,-.9,1.05],[-.01,.098,0,.15,.45,1.48]].forEach(([Be,je,gn,Sc,Md,bd])=>{const Ka=new C(Wn,Xe);Ka.position.set(Be,je,gn),Ka.rotation.set(Sc,Md,bd),St.add(Ka)});const qt=new C(Xn,In);qt.position.set(.115,.068,-.035),St.add(qt);const le=new C(Ua,zn);return le.rotation.x=-Math.PI/2,le.position.set(.115,.086,-.035),St.add(le),t.add(St),lt.push({mesh:St,originPos:St.position.clone(),originRot:St.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.2,mass:.45,kind:"small",isGlass:!1,floorY:.05}),St}function j(N,et,xt,mt=!1){const St=new Nt;St.position.set(N,et,xt);const wt=new C(Bt,mt?new rt({color:16765517,emissive:16755224,emissiveIntensity:1.4,roughness:.12}):ut);wt.position.y=.09,St.add(wt);const kt=new C(he,Ot);return kt.position.y=.19,St.add(kt),t.add(St),St}[-5.95,-5.2,-4.45,-3.6,-2.5,-1.75,-.9,-.15,.45].forEach((N,et)=>{const xt=j(N,1.15,Lt+.22,!1);lt.push({mesh:xt,originPos:xt.position.clone(),originRot:xt.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.16,mass:.4,kind:"small",isGlass:!0,onBarTop:!0,floorY:.08}),et%2===0&&E(N+.16,1.15,Lt+.34)});const Q=j(-2.9,1.15,Lt+.34,!0),W=new Qe(16758835,2.2,2.5);W.position.set(0,.35,0),Q.add(W);const pt=new Nt;pt.position.set(1.22,0,-1.62),pt.rotation.set(.24,.3,-.18);const Dt=new rt({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38,metalness:.05}),Ht=new rt({color:1776415,roughness:.85}),Zt=new rt({color:13116452,roughness:.4}),oe=new C(new Tt(.044,.022,.72,12),Dt);oe.position.y=.68,oe.castShadow=!0,pt.add(oe);const re=new C(new ge(.044,12,8),Dt);re.position.y=1.04,pt.add(re);const Qt=new C(new Tt(.031,.029,.06,12),Zt);Qt.position.y=.56,pt.add(Qt);const we=new C(new Tt(.022,.019,.32,10),Ht);we.position.y=.17,pt.add(we);const Re=new C(new Tt(.03,.028,.03,10),Ht);Re.position.y=.015,pt.add(Re);const Ke=new Qe(16764756,1.8,2.4);Ke.position.set(0,.65,.18),pt.add(Ke),t.add(pt);const Ve=Ih("hockey"),Ee=Ih("baseball"),ie=[Ve,Ee];function nn(N){for(const et of ie)et.update(N)}const Ie=new ye({color:3997550}),Un=new ge(.014,6,6);function ai(N,et,xt,mt,St,wt=1){const kt=new Nt;kt.position.set(N,et,xt),kt.rotation.y=mt;const Z=new C(new Et(1.5*wt,.88*wt,.08),_);kt.add(Z);const qt=new C(new _e(1.4*wt,.78*wt),new rt({map:St,emissiveMap:St,emissive:16777215,emissiveIntensity:.78,roughness:.16}));qt.position.z=.045,kt.add(qt);const le=new C(Un,Ie);return le.position.set(.64*wt,-.41*wt,.046),kt.add(le),t.add(kt),kt}ai(-5.5,3.05,-4.25,.12,Ve.texture,1),ai(-.4,3.05,-4.25,-.1,Ee.texture,1),ai(4.4,2.55,-4.3,-.06,Ve.texture,1.15);function pn(N,et,xt,mt,St,wt,kt,Z,qt){const le=ba(St,wt,kt,Z),Be=new C(new Et(1.35,.68,.06),new rt({map:le,emissiveMap:le,emissive:16777215,emissiveIntensity:1.35,roughness:.2}));Be.position.set(N,et,xt),Be.rotation.y=mt,t.add(Be);const je=new Qe(qt,1.9,4.6,1.6);return je.position.set(N,et,xt),je.translateZ(.35),t.add(je),{sign:Be,glow:je}}pn(-6.6,2.8,-4.3,0,"Yuengling","TRADITIONAL LAGER","#ff5436","#ffd24c",16736819),pn(2.3,2.75,-4.32,0,"Leinenkugel's","CHIPPEWA FALLS","#ff64c4","#4cd6ff",16735928),pn(7.42,2.65,-1.6,-Math.PI/2,"SOL","CERVEZA · KIRKWOOD","#ffe047","#ff5436",16762419);const Ci=yv(),ze=new rt({map:Ci,emissiveMap:Ci,emissive:new ce(16750694),emissiveIntensity:1.65,roughness:.18}),Sn=new C(new Et(1.38,.58,.07),ze);Sn.position.set(6.32,3.05,-4.32),t.add(Sn);const wn=new ye({map:at,color:16731179,transparent:!0,opacity:.42,blending:ss,depthWrite:!1}),cn=new C(new _e(2.35,1.35),wn);cn.position.set(6.32,3.05,-4.37),t.add(cn);const mn=new _e(1.18,.48),eo={cardinals:Cr("cardinals"),blues:Cr("blues"),kirkwood:Cr("kirkwood")};function Cn(N,et,xt,mt,St,wt){const kt=new C(mn,new rt({map:eo[wt],transparent:!0,alphaTest:.15,roughness:.85}));return kt.position.set(N,et,xt),kt.rotation.y=mt,kt.rotation.z=St,t.add(kt),kt}Cn(2.3,3.55,-4.37,0,-.05,"cardinals"),Cn(4.4,3.48,-4.37,0,.04,"blues"),Cn(7.46,3.22,.85,-Math.PI/2,-.06,"cardinals"),Cn(7.46,3.08,2.55,-Math.PI/2,.05,"blues"),Cn(-7.46,3.35,.55,Math.PI/2,.04,"kirkwood"),Cn(-7.46,3.45,2.4,Math.PI/2,-.05,"cardinals");const nd=new Et(.76,.94,.045),id=new _e(.72,.9);function no(N,et,xt,mt,St,wt=1){const kt=new Nt;kt.position.set(N,et,xt),kt.rotation.y=mt,kt.scale.setScalar(wt);const Z=new C(nd,f);kt.add(Z);const qt=Mv(St),le=new C(id,new rt({map:qt,roughness:.42,metalness:.05}));return le.position.z=.025,kt.add(le),t.add(kt),kt}no(2.3,1.78,-4.35,0,"busch",.92),no(7.45,2.24,-3.12,-Math.PI/2,"hockey_jersey",1.05),no(7.45,1.88,-.42,-Math.PI/2,"wing_night",.9),no(-7.45,2.48,.55,Math.PI/2,"kirkwood_train",.95),no(-7.45,2.42,-1.15,Math.PI/2,"busch",.88);const sd=vv(),Ba=new C(new Et(1.65,1.08,.06),new rt({map:sd,roughness:.85}));Ba.position.set(7.44,2.15,.85),Ba.rotation.y=-Math.PI/2,t.add(Ba);const od=wv(),Na=new C(new Et(.86,.86,.06),f);Na.position.set(7.44,1.95,2.55),Na.rotation.y=-Math.PI/2,t.add(Na);const Oa=new C(new Tt(.32,.32,.04,24),new rt({map:od,roughness:.7}));Oa.rotation.z=Math.PI/2,Oa.position.set(7.39,1.95,2.55),t.add(Oa);const qn=new Nt;qn.position.set(6.65,0,-3.55),qn.rotation.y=-.58,qn.rotation.x=-.09;const ad=gv(),rc=new Mn(.28,1.55,8,16);rc.scale(1,1,.16);const ka=new C(rc,new rt({color:16038948,roughness:.28,metalness:.08}));ka.position.y=1.08,ka.castShadow=!0,qn.add(ka);const lc=new C(new _e(.5,1.72),new rt({map:ad,roughness:.24,metalness:.06}));lc.position.set(0,1.08,.048),qn.add(lc),t.add(qn),lt.push({mesh:qn,originPos:qn.position.clone(),originRot:qn.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.35,mass:1.4,kind:"furniture",floorY:.06});const cc=[{minX:-6.55,maxX:.82,minZ:-2.42,maxZ:-1.42},{minX:-6.9,maxX:.82,minZ:-4.4,maxZ:-3.65},{minX:3.3,maxX:5,minZ:-4.4,maxZ:-3.55}];function hc(N,et,xt=!0){const mt=new Nt;mt.position.set(N,0,et);const St=new C(new Tt(.06,.08,.74,10),_);St.position.y=.37,mt.add(St);const wt=new C(new Et(.62,.05,.62),_);wt.position.y=.025,mt.add(wt);const kt=new C(new Et(1.38,.06,.96),new rt({map:xt?u:d,roughness:.34,metalness:.06}));kt.position.y=.76,kt.castShadow=!0,kt.receiveShadow=!0,mt.add(kt);const Z=new C(new Tt(.032,.036,.19,8),new rt({color:13378082,roughness:.35}));Z.position.set(N-.18,.89,et-.18),t.add(Z);const qt=new C(new Tt(.032,.036,.19,8),new rt({color:15120418,roughness:.35}));qt.position.set(N-.07,.89,et-.22),t.add(qt);const le=new C(new Et(.11,.15,.09),v);le.position.set(N+.12,.86,et-.2),t.add(le);const Be=j(N+.34,.795,et+.14,!1);return E(N+.34,.793,et+.14),E(N-.36,.793,et+.22),V(N-.22,.79,et+.12,xt?.22:-.35),[{mesh:Z,isGlass:!1},{mesh:qt,isGlass:!1},{mesh:le,isGlass:!1},{mesh:Be,isGlass:!0}].forEach(({mesh:je,isGlass:gn})=>{lt.push({mesh:je,originPos:je.position.clone(),originRot:je.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.15,mass:.3,kind:"small",isGlass:gn,floorY:.08})}),t.add(mt),lt.push({mesh:mt,originPos:mt.position.clone(),originRot:mt.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.72,mass:4.2,kind:"table",floorY:0}),mt}function Io(N,et,xt){const mt=new Nt;mt.position.set(N,0,et),mt.rotation.y=xt;const St=new C(new Et(.52,.09,.5),p);St.position.y=.46,St.castShadow=!0,mt.add(St);const wt=new C(new Et(.52,.46,.09),p);wt.position.set(0,.72,-.22),wt.castShadow=!0,mt.add(wt);for(const kt of[-.21,.21])for(const Z of[-.2,.2]){const qt=new C(new Tt(.018,.018,.45,6),_);qt.position.set(kt,.225,Z),mt.add(qt)}return t.add(mt),lt.push({mesh:mt,originPos:mt.position.clone(),originRot:mt.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.34,mass:1.5,kind:"furniture",floorY:0}),mt}const uc=new C(new Et(1.7,.52,.64),p);uc.position.set(4.15,.26,-3.9),t.add(uc);const dc=new C(new Et(1.7,.62,.14),p);dc.position.set(4.15,.78,-4.18),t.add(dc),hc(4.15,-3.05,!0),Io(3.6,-2.25,Math.PI),Io(4.7,-2.25,Math.PI);const Fa=hc(4.7,1.2,!1);Io(4.7,2.05,Math.PI),Io(5.85,1.2,-Math.PI/2);const sn=new Nt;sn.position.set(-6.88,0,.55),sn.rotation.y=Math.PI/2;const za=new C(new Et(.98,1.56,.6),new ls({color:3874066,roughness:.38,metalness:.12,clearcoat:.55}));za.position.y=.78,za.castShadow=!0,sn.add(za),[-.46,.46].forEach(N=>{const et=new C(new Tt(.032,.032,1.48,10),v);et.position.set(N,.76,.3),sn.add(et)});for(let N=0;N<5;N++){const et=new C(new Et(.66,.022,.025),m);et.position.set(0,.22+N*.082,.31),sn.add(et)}const Do=new rt({color:16754219,emissive:16743196,emissiveIntensity:2.2}),fc=new C(new bi(.44,.055,10,22,Math.PI),Do);fc.position.set(0,1.32,.3),sn.add(fc);const Ha=new rt({color:5431551,emissive:2013439,emissiveIntensity:1.8}),pc=new C(new bi(.35,.026,8,18,Math.PI),Ha);pc.position.set(0,1.32,.31),sn.add(pc);const rd=new rt({color:2522296,emissive:1468600,emissiveIntensity:1.15,roughness:.16,metalness:.25}),Uo=new C(new _e(.7,.64),rd);Uo.position.set(0,1.04,.31),sn.add(Uo);const Bo=[],ld=[16730972,16754219,16769126,5173921,5427711,13073919];for(let N=0;N<6;N++){const et=new C(new Et(.068,.24,.02),new ye({color:ld[N]}));et.position.set(-.225+N*.09,.86,.325),sn.add(et),Bo.push(et)}const Gi=new Nt;Gi.position.set(0,1.24,.325);const mc=new C(new Tt(.15,.15,.012,18),new rt({color:1315864,roughness:.25,metalness:.55}));mc.rotation.x=Math.PI/2,Gi.add(mc);const gc=new C(new Tt(.055,.055,.016,14),new ye({color:16762939}));gc.rotation.x=Math.PI/2,Gi.add(gc),sn.add(Gi);const us=new Nt,vc=new C(new _e(.72,.66),new ye({color:592141}));vc.position.set(0,1.04,.315),us.add(vc);for(let N=0;N<6;N++){const et=new C(new Po(.065,.22,3),new rt({color:9167615,roughness:.1,metalness:.5,transparent:!0,opacity:.72}));et.position.set(-.26+N*.105,N%2===0?1.32:.76,.328),et.rotation.z=N%2===0?Math.PI+(N-2.5)*.15:(N-2.5)*.15,us.add(et)}us.visible=!1,sn.add(us);const ds=new Qe(16747566,2.8,5.2,1.5);ds.position.set(0,1.2,.62),sn.add(ds),t.add(sn),cc.push({minX:-7.5,maxX:-6.4,minZ:-.05,maxZ:1.15});const No=[],cd=[16730972,16762939,5173921,5427711];for(let N=0;N<4;N++){const et=new Nt,xt=new C(new Tt(.14,.14,.012,16),new rt({color:1381658,roughness:.22,metalness:.55}));et.add(xt);const mt=new C(new Tt(.05,.05,.016,12),new ye({color:cd[N]}));et.add(mt),et.visible=!1,t.add(et),No.push({mesh:et,vel:new S,angVel:new S,active:!1})}let io=!1,Ga=0,Va=null;function hd(){const N=!io;return io=!0,sn.position.set(-6.96,0,.55),sn.rotation.set(-.08,Math.PI/2-.12,-.14),Uo.visible=!1,Gi.visible=!1,Bo.forEach(et=>{et.visible=!1}),us.visible=!0,Do.emissiveIntensity=.25,Ha.emissiveIntensity=.05,No.forEach((et,xt)=>{et.active=!0,et.mesh.visible=!0,et.mesh.position.set(-6.3,1.15+xt*.08,.4+(xt-1.5)*.18),et.mesh.rotation.set(Math.random()*2,Math.random()*2,Math.random()*2),et.vel.set(3.8+Math.random()*4.5,2.4+Math.random()*2.8,(Math.random()-.5)*4.6),et.angVel.set((Math.random()-.5)*14,10+Math.random()*10,(Math.random()-.5)*12)}),N}const Wa=new ye({color:16764749,transparent:!0,opacity:.72,side:Ze,depthWrite:!1}),Yn=new C(new wi(.46,.64,28),Wa);Yn.rotation.x=-Math.PI/2,Yn.position.set(0,.025,0),Yn.visible=!1,t.add(Yn);function ud(N,et=16764749){if(!N){Yn.visible=!1;return}Yn.visible=!0,Yn.position.set(N.x,.025,N.z),Wa.color.setHex(et)}const Xa=new ye({color:16726843,transparent:!0,opacity:.72,side:Ze,depthWrite:!1}),Kn=new C(new wi(.58,.78,32),Xa);Kn.rotation.x=-Math.PI/2,Kn.position.set(0,.022,0),Kn.visible=!1,t.add(Kn);function dd(N,et=!1){if(!N){Kn.visible=!1;return}Kn.visible=!0,Kn.position.set(N.x,.022,N.z),Xa.color.setHex(et?16766287:16726843)}const xc=[];[[3.8,-1.6],[4.4,1.7]].forEach(([N,et])=>{const xt=new Nt;xt.position.set(N,s-.35,et);const mt=new C(new Tt(.03,.03,.35,8),m);mt.position.y=.17,xt.add(mt);const St=new C(new Tt(.14,.12,.1,12),m);xt.add(St);const wt=new Nt;for(let qt=0;qt<4;qt++){const le=new C(new Et(.95,.02,.16),f);le.position.x=.52;const Be=new Nt;Be.rotation.y=qt*Math.PI/2,Be.add(le),wt.add(Be)}xt.add(wt);const kt=new C(new ge(.11,10,10),new rt({color:16770216,emissive:16762467,emissiveIntensity:1.8}));kt.position.y=-.1,xt.add(kt);const Z=new Qe(16760422,4.8,9.5,1.5);Z.position.y=-.25,xt.add(Z),t.add(xt),xc.push({blades:wt,light:Z,baseIntensity:4.8})});const _c=new zl(16766888,2497052,.85);t.add(_c);const ri=new Gl(16766110,1.35);ri.position.set(-1.5,6.2,4.8),ri.castShadow=!0,ri.shadow.mapSize.set(2048,2048),ri.shadow.camera.left=-8.5,ri.shadow.camera.right=8.5,ri.shadow.camera.top=6.5,ri.shadow.camera.bottom=-6.5,ri.shadow.bias=-8e-4,t.add(ri);const yc=new Qe(11024639,1.6,5.5,1.6);yc.position.set(6.4,3.1,-3.5),t.add(yc);const so=new Qe(16719405,0,14,1.2);so.position.set(-4.5,3.2,1.8),t.add(so);const oo=new Qe(2001151,0,14,1.2);oo.position.set(3.5,3.2,1.8),t.add(oo);let Oo=!1;function Mc(N){Oo=!!N,Oo||(so.intensity=0,oo.intensity=0)}const bc=[{id:"bar_counter",label:"BAR SLIDE",pos:new S(-2.9,1.25,-1.25),triggerRadius:2.3,damage:42,tabBonus:15,verb:"slammed down the oak bar!"},{id:"draft_taps",label:"BEER TAPS",pos:new S(-4.3,1.4,-1.25),triggerRadius:2.1,damage:46,tabBonus:20,verb:"doused in Busch Light foam!"},{id:"surfboard",label:"SOL SURFBOARD",pos:new S(6.1,1.25,-2.9),triggerRadius:2.5,damage:50,tabBonus:25,verb:"smacked with the Sol surfboard!",prop:qn},{id:"dining_table",label:"TABLE SLAM",pos:new S(4.55,1,1.15),triggerRadius:2.35,damage:45,tabBonus:20,verb:"power-slammed through the booth table!",prop:Fa},{id:"jukebox",label:"JUKEBOX SMASH",pos:new S(-6.1,1.2,.55),triggerRadius:2.25,damage:44,tabBonus:20,verb:"headbutted into the jukebox!",prop:sn}];function fd(N,et,xt=1){nn(et),xc.forEach((Z,qt)=>{Z.blades.rotation.y+=N*(qt===0?1.8:-1.5),Z.light.intensity=Z.baseIntensity*xt});let mt=xt;if(Oo){const Z=Math.sin(et*43)*Math.sin(et*29)>-.15?1:.14;mt=xt*Z;const qt=Math.sin(et*14)>0;so.intensity=qt?14.5:.8,oo.intensity=qt?.8:14.5,so.position.x=Math.cos(et*4.5)*4.8,oo.position.x=-Math.cos(et*4.5)*4.8}ot.forEach((Z,qt)=>{const le=.96+Math.sin(et*2.5+qt*1.3)*.04,Be=Oo&&Math.sin(et*(31+qt*7))<-.3?.08:1;Z.light.intensity=Z.baseIntensity*mt*le*Be,Z.dome.material.emissiveIntensity=1.55*mt*Be,Z.hazeMat&&(Z.hazeMat.opacity=.24*mt*le*Be)}),b.forEach(Z=>{const qt=1.3+Math.sin(et*4.2+Z.phase)*.9;Z.mesh.material.emissiveIntensity=qt*xt});const St=.92+Math.sin(et*6.5)*.05+(Math.sin(et*29)>.96?-.14:0);ze.emissiveIntensity=1.65*Math.max(.35,xt)*St,wn.opacity=.42*Math.max(.3,xt)*St;const wt=Mt.attributes.position.array;for(let Z=0;Z<U;Z++){const qt=Z*3,le=ht[qt],Be=ht[qt+1],je=ht[qt+2];let gn=wt[qt+1]+Be*N;gn>3.65&&(gn=.45),wt[qt+1]=gn,wt[qt]=je+Math.sin(et*.65+le)*.22}if(Mt.attributes.position.needsUpdate=!0,zt.opacity=.52*Math.max(.15,xt),ri.intensity=1.42*xt,_c.intensity=.9*Math.max(.18,xt),Ft.intensity=3.4*Math.max(.35,xt),!io)Gi.rotation.z-=N*3.8,Bo.forEach((Z,qt)=>{const le=.35+Math.abs(Math.sin(et*(6.2+qt*1.15)+qt*.9))*.95;Z.scale.y=le}),ds.intensity=(2.6+Math.sin(et*5.2)*.45)*xt,ds.color.setHex(16747566);else{const Z=Math.sin(et*37)*Math.sin(et*19.3)>.55;ds.intensity=Z?3.8:.18,ds.color.setHex(Z?7136767:16734754),Do.emissiveIntensity=Z?2.4:.12,Ga-=N,Ga<=0&&(Ga=.85+Math.random()*1.3,Va&&Va(new S(-6.45,1.1+Math.random()*.35,.55+(Math.random()-.5)*.4)))}for(const Z of No)Z.active&&(Z.vel.y-=13.5*N,Z.mesh.position.addScaledVector(Z.vel,N),Z.mesh.rotation.x+=Z.angVel.x*N,Z.mesh.rotation.y+=Z.angVel.y*N,Z.mesh.rotation.z+=Z.angVel.z*N,Z.mesh.position.y<.015&&(Z.mesh.position.y=.015,Z.vel.y*=-.3,Z.vel.x*=Math.pow(.06,N),Z.vel.z*=Math.pow(.06,N),Z.angVel.multiplyScalar(Math.pow(.05,N)),Z.mesh.rotation.x=_t.lerp(Z.mesh.rotation.x,0,Math.min(1,N*10)),Z.mesh.rotation.z=_t.lerp(Z.mesh.rotation.z,0,Math.min(1,N*10)),Z.vel.lengthSq()<.015&&(Z.active=!1)));if(Yn.visible){const Z=1+Math.sin(et*6.5)*.14;Yn.scale.set(Z,Z,1),Yn.rotation.z+=N*1.6,Wa.opacity=.55+Math.sin(et*6.5)*.22}if(Kn.visible){const Z=1+Math.sin(et*8)*.12;Kn.scale.set(Z,Z,1),Kn.rotation.z-=N*2.2,Xa.opacity=.52+Math.sin(et*8)*.24}Q.visible&&(Q.position.y=1.15+Math.sin(et*3.8)*.04,Q.rotation.y+=N*1.4),pt.visible&&(Ke.intensity=1.4+Math.sin(et*4.5)*.65);for(const Z of lt)if(Z.knocked)if(Z.kind==="table"){Z.mesh.position.x+=Z.vel.x*N,Z.mesh.position.z+=Z.vel.z*N,Z.mesh.rotation.y+=Z.angVel.y*N,Z.mesh.rotation.x=_t.lerp(Z.mesh.rotation.x,0,Math.min(1,N*8)),Z.mesh.rotation.z=_t.lerp(Z.mesh.rotation.z,0,Math.min(1,N*8));const qt=Math.pow(.025,N);Z.vel.multiplyScalar(qt),Z.angVel.multiplyScalar(qt),Z.mesh.position.x=_t.clamp(Z.mesh.position.x,-6.4,6.6),Z.mesh.position.z=_t.clamp(Z.mesh.position.z,-3.15,3.5),Z.mesh.position.x<1.35&&Z.mesh.position.z<-.7&&(Z.mesh.position.z=-.7,Z.vel.z=Math.abs(Z.vel.z)*.4),Z.vel.lengthSq()<.002&&Math.abs(Z.angVel.y)<.01&&(Z.vel.set(0,0,0),Z.angVel.set(0,0,0),Z.knocked=!1)}else{Z.vel.y-=13.5*N,Z.mesh.position.addScaledVector(Z.vel,N),Z.mesh.rotation.x+=Z.angVel.x*N,Z.mesh.rotation.y+=Z.angVel.y*N,Z.mesh.rotation.z+=Z.angVel.z*N;const qt=Z.floorY??.08;if(Z.mesh.position.y<qt){if(Z.mesh.position.y=qt,Z.isGlass&&!Z.shattered&&Math.abs(Z.vel.y)>2.1){Ya(Z);continue}Z.vel.y*=-.25;const le=Math.pow(.06,N);Z.vel.x*=le,Z.vel.z*=le,Z.angVel.multiplyScalar(Math.pow(.05,N))}Z.mesh.position.x=_t.clamp(Z.mesh.position.x,-7.1,7.1),Z.mesh.position.z=_t.clamp(Z.mesh.position.z,-3.9,3.9),Z.kind==="furniture"&&Z.mesh.position.x<1&&Z.mesh.position.z<-1.15&&(Z.mesh.position.z=-1.15,Z.vel.z=Math.abs(Z.vel.z)*.35)}const kt=bc.find(Z=>Z.id==="dining_table");kt&&kt.pos.set(Fa.position.x,1,Fa.position.z)}let qa=null;function Ya(N){!N||N.shattered||(N.shattered=!0,N.knocked=!1,N.mesh.visible=!1,qa&&qa(N.mesh.position.clone().add(new S(0,.12,0)),N.glassTint||16041038))}function pd(N,et=2.05){let xt=null,mt=et;for(const St of lt){if(!St.isBottle||St.shattered||!St.mesh.visible)continue;const wt=Math.hypot(St.mesh.position.x-N.x,St.mesh.position.z-N.z);wt<mt&&(mt=wt,xt=St)}return xt}function md(N){return!N||N.shattered?!1:(N.shattered=!0,N.knocked=!1,N.mesh.visible=!1,!0)}function fs(N,et,xt,mt,St=!0){if(N.shattered)return;N.knocked=!0;const wt=1/Math.max(.4,N.mass||1);if(N.kind==="table"){const kt=Math.min(7.5,mt*wt*2.2);N.vel.x+=et*kt,N.vel.z+=xt*kt,N.angVel.y+=(Math.random()-.5)*kt*.85,N.mesh.rotation.x+=xt*.08,N.mesh.rotation.z-=et*.08;for(const Z of lt)Z.kind==="small"&&!Z.knocked&&Math.hypot(Z.mesh.position.x-N.mesh.position.x,Z.mesh.position.z-N.mesh.position.z)<.95&&fs(Z,et+(Math.random()-.5)*.5,xt+(Math.random()-.5)*.5,mt*.75,!0)}else if(N.kind==="furniture"){const kt=Math.min(8.5,mt*wt*1.45);N.vel.x+=et*kt,N.vel.z+=xt*kt,St?(N.vel.y=Math.max(N.vel.y,1.6+Math.random()*1.6),N.angVel.set((Math.random()-.5)*6.5,(Math.random()-.5)*5,(Math.random()-.5)*6.5)):N.angVel.y+=(Math.random()-.5)*3.5}else{const kt=Math.min(9.5,mt*1.2+1.8);N.vel.set(et*kt,2.2+Math.random()*2.5,xt*kt),N.angVel.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10)}}function gd(N,et,xt=4.5){let mt=!1,St=!1;for(const wt of lt){const kt=Math.hypot(wt.mesh.position.x-N.x,wt.mesh.position.z-N.z);if(kt<et+(wt.radius||0)){const Z=wt.mesh.position.x-N.x,qt=wt.mesh.position.z-N.z,le=Math.hypot(Z,qt)||1,Be=(1-Math.min(1,kt/(et+.5)))*xt+1.4;fs(wt,Z/le,qt/le,Be,!0),wt.isGlass?mt=!0:St=!0}}return mt||St}function vd(N,et,xt,mt,St=5.5,wt=!1){let kt=!1,Z=!1,qt=!1;for(const le of lt){if(le.shattered||!le.mesh.visible)continue;const Be=le.mesh.position.x-N.x,je=le.mesh.position.z-N.z,gn=Math.hypot(Be,je);if(gn<=mt+(le.radius||.2)&&((Be*et+je*xt)/Math.max(.001,gn)>.1||gn<.85)){if(le.isGlass){Ya(le),kt=!0,Z=!0;continue}fs(le,et,xt,wt?St*1.45:St,!0),kt=!0,qt=!0}}return{hitSomething:kt,hitGlass:Z,hitWood:qt}}function xd(N,et,xt,mt=!1){const St=Math.hypot(et.x,et.z);if(!(St<.45))for(const wt of lt){if(wt.kind==="small")continue;const kt=wt.mesh.position.x-N.x,Z=wt.mesh.position.z-N.z,qt=Math.hypot(kt,Z),le=xt+wt.radius;if(qt>.001&&qt<le){const Be=kt/qt,je=Z/qt,gn=le-qt;wt.kind==="table"?(wt.knocked=!0,wt.mesh.position.x+=Be*gn*.42,wt.mesh.position.z+=je*gn*.42,wt.vel.x+=Be*(mt?St*.85:St*.35),wt.vel.z+=je*(mt?St*.85:St*.35),wt.angVel.y+=(Math.random()-.5)*(mt?1.8:.4),N.x-=Be*gn*.58,N.z-=je*gn*.58,mt&&fs(wt,Be,je,4,!0)):fs(wt,Be,je,mt?St*.95:St*.38,mt||St>5)}}}function _d(N,et=-1){let xt=!1;for(const mt of lt)mt.shattered||!mt.mesh.visible||mt.mesh.position.y>.9&&mt.mesh.position.z<-1.15&&Math.abs(mt.mesh.position.x-N)<.65&&(mt.isGlass?(Ya(mt),xt=!0):(fs(mt,et*.7,.75,6.2,!0),xt=!0));return xt}function yd(){for(const N of lt)N.knocked=!1,N.shattered=!1,N.mesh.visible=!0,N.mesh.position.copy(N.originPos),N.originRot?N.mesh.rotation.copy(N.originRot):N.mesh.rotation.set(0,0,0),N.vel.set(0,0,0),N.angVel.set(0,0,0);Q.visible=!0,pt.visible=!0,io=!1,sn.position.set(-6.88,0,.55),sn.rotation.set(0,Math.PI/2,0),Uo.visible=!0,Gi.visible=!0,Bo.forEach(N=>{N.visible=!0}),us.visible=!1,Do.emissiveIntensity=2.2,Ha.emissiveIntensity=1.8,No.forEach(N=>{N.active=!1,N.mesh.visible=!1}),Yn.visible=!1,Kn.visible=!1,Mc(!1)}return{root:t,bounds:{minX:-6.95,maxX:6.95,minZ:-3.55,maxZ:3.75},colliders:cc,hotspots:bc,pickupPint:Q,pickupBat:pt,surfboardGroup:qn,jukebox:sn,update:fd,knockPropsNear:gd,hitPropsInArc:vd,pushPropsWithMover:xd,sweepBarTopAtX:_d,smashJukebox:hd,isJukeboxSmashed:()=>io,setHotspotBeacon:ud,setBossAura:dd,setPoliceChaos:Mc,findNearestBottle:pd,takeBottle:md,setOnGlassShatter:N=>{qa=N},setOnJukeboxSpark:N=>{Va=N},resetProps:yd}}function Fv(i){const t=new Nt;t.visible=!1,i.add(t);const e=9.4,n=6.2,s=4.2,o=Dv(),a=Fu("red"),r=new rt({color:1711138,roughness:.42,metalness:.65}),l=new rt({color:7020315,roughness:.72,metalness:.05}),h=new rt({color:3087122,roughness:.58,metalness:.1}),c=new rt({color:14264389,roughness:.25,metalness:.85}),u=new C(new _e(e,n),new ls({map:o,bumpMap:o,bumpScale:.025,roughness:.55,metalness:.08,clearcoat:.22}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,t.add(u);const d=new C(new _e(34,24),new rt({color:1053208,roughness:.95}));d.rotation.x=-Math.PI/2,d.position.y=-.35,t.add(d);const f=new C(new Et(e+.1,.36,.1),l);f.position.set(0,-.18,n/2),t.add(f);const g=new rt({map:a,bumpMap:a,bumpScale:.03,roughness:.84,metalness:.04}),v=new C(new Et(e+3.2,s+.8,.36),g);v.position.set(0,(s+.8)/2-.2,-n/2-.18),v.receiveShadow=!0,t.add(v);const m=new Nt;m.position.set(-1.35,0,-n/2+.02);const p=new C(new Et(1.22,2.28,.12),r);p.position.y=1.14,m.add(p);const _=new C(new Et(1.06,2.16,.08),h);_.position.set(0,1.08,.03),m.add(_);const w=new C(new _e(.66,.72),new ye({color:16762987}));w.position.set(0,1.56,.075),m.add(w);const y=new Qe(16757575,2.6,5.2,1.5);y.position.set(0,1.6,.55),m.add(y);const D=new C(new Et(.18,.04,.06),c);D.position.set(.36,1.02,.09),m.add(D);const R=new C(new ge(.11,10,8),new ye({color:16770208}));R.position.set(0,2.46,.18),m.add(R),t.add(m);const I=ba("HELIOS CANTINA","#ff8c38","#ffe066","ICE & FUEL BACK DECK · KIRKWOOD"),O=new C(new _e(3.2,1.05),new ye({map:I}));O.position.set(1.65,2.55,-n/2+.04),t.add(O);const A=new Qe(16747576,3.4,7.2,1.5);A.position.set(1.65,2.45,-n/2+.7),t.add(A);function M(L,ot,Y,U=0){const X=new Nt;X.position.set(L,0,ot),X.rotation.y=U;const nt=new C(new Et(Y,.08,.1),l);nt.position.y=1.02,nt.castShadow=!0,X.add(nt);const ht=new C(new Et(Y,.06,.08),l);ht.position.y=.16,X.add(ht);const Pt=Math.max(2,Math.round(Y/1.4)+1);for(let zt=0;zt<Pt;zt++){const z=-Y/2+zt/(Pt-1)*Y,lt=new C(new Et(.1,1.06,.1),l);lt.position.set(z,.53,0),lt.castShadow=!0,X.add(lt)}const Mt=Math.floor(Y/.28);for(let zt=1;zt<Mt;zt++){const z=-Y/2+zt/Mt*Y,lt=new C(new Tt(.014,.014,.86,6),r);lt.position.set(z,.58,0),X.add(lt)}t.add(X)}M(-e/2+.05,0,n,Math.PI/2),M(e/2-.05,0,n,Math.PI/2);const B=[];[[-e/2+.1,-n/2+.15],[e/2-.1,-n/2+.15],[-e/2+.1,n/2-.15],[e/2-.1,n/2-.15]].forEach(([L,ot])=>{const Y=new C(new Tt(.04,.045,3.4,8),r);Y.position.set(L,1.7,ot),t.add(Y)});const G=new ge(.045,8,6);[[new S(-4.5,3.3,-2.8),new S(4.5,3.3,-2.8)],[new S(-4.5,3.3,0),new S(4.5,3.3,0)],[new S(-4.5,3.3,2.7),new S(4.5,3.3,2.7)],[new S(-4.5,3.3,-2.8),new S(4.5,3.3,2.7)]].forEach(([L,ot],Y)=>{for(let X=1;X<9;X++){const nt=X/9,ht=new S().lerpVectors(L,ot,nt);ht.y-=Math.sin(nt*Math.PI)*.34;const Pt=new rt({color:16770204,emissive:16758853,emissiveIntensity:1.85}),Mt=new C(G,Pt);Mt.position.copy(ht),t.add(Mt),B.push({mesh:Mt,phase:Y*1.4+X*.55})}});const K=new ln,q=new Float32Array(270);for(let L=0;L<90;L++)q[L*3]=(Math.random()-.5)*32,q[L*3+1]=6.5+Math.random()*8,q[L*3+2]=-14+Math.random()*14;K.setAttribute("position",new Rn(q,3));const it=new Dl(K,new Aa({color:16775398,size:.08,transparent:!0,opacity:.78}));t.add(it);const tt=[];let gt=null;function Ct(L){L.shattered||(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,L.vel.set(0,0,0),gt&&gt(L.mesh.position.clone().add(new S(0,.14,0)),L.glassTint||13929e3))}function It(L,ot,Y,U,X=!0){L.knocked=!0;const nt=1/Math.max(.5,L.mass||1);L.vel.x+=ot*U*nt,L.vel.z+=Y*U*nt,L.kind==="table"?(L.angVel.y+=(Math.random()-.5)*U*.7,L.mesh.rotation.x=_t.clamp(-Y*.06,-.1,.1),L.mesh.rotation.z=_t.clamp(ot*.06,-.1,.1)):(X&&(L.vel.y=Math.max(L.vel.y,(1.8+Math.random()*2.2)*Math.min(1.5,nt))),L.angVel.set((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8))}const Lt=new ls({color:1579552,roughness:.34,metalness:.62,clearcoat:.45});function pe(L,ot,Y,U=!1){const X=new Nt,nt=U?2784571:10048284,ht=new rt({color:nt,emissive:U?732690:3676932,emissiveIntensity:.25,roughness:.14,metalness:.15}),Pt=new C(new Tt(.036,.036,.16,10),ht);Pt.position.y=.08,X.add(Pt);const Mt=new C(new Tt(.014,.024,.1,8),ht);Mt.position.y=.2,X.add(Mt);const zt=new C(new Tt(.0375,.0375,.065,10),new rt({color:16051416,roughness:.7}));zt.position.y=.085,X.add(zt),X.position.set(L,ot,Y),t.add(X),tt.push({mesh:X,originPos:X.position.clone(),originRot:X.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.14,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:nt,floorY:.06})}function st(L,ot){const Y=new Nt;Y.position.set(L,0,ot);const U=new C(new Tt(.56,.54,.05,18),Lt);U.position.y=.76,U.castShadow=!0,U.receiveShadow=!0,Y.add(U);const X=new C(new Tt(.04,.045,.74,10),Lt);X.position.y=.37,Y.add(X);for(let nt=0;nt<4;nt++){const ht=nt*Math.PI/2+Math.PI/4,Pt=new C(new Et(.42,.04,.045),Lt);Pt.position.set(Math.cos(ht)*.18,.02,Math.sin(ht)*.18),Pt.rotation.y=-ht,Y.add(Pt)}return t.add(Y),tt.push({mesh:Y,originPos:Y.position.clone(),originRot:Y.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.62,mass:2.6,kind:"table",floorY:0}),pe(L-.16,.79,ot+.08,!1),pe(L+.18,.79,ot-.1,!0),Y}function yt(L,ot,Y=0){const U=new Nt;U.position.set(L,0,ot),U.rotation.y=Y;const X=new C(new Tt(.24,.22,.04,12),Lt);X.position.y=.46,X.castShadow=!0,U.add(X);const nt=new C(new Et(.42,.38,.04),Lt);nt.position.set(0,.68,-.2),nt.castShadow=!0,U.add(nt);for(const ht of[-.16,.16])for(const Pt of[-.16,.16]){const Mt=new C(new Tt(.014,.014,.46,6),Lt);Mt.position.set(ht,.23,Pt),U.add(Mt)}return t.add(U),tt.push({mesh:U,originPos:U.position.clone(),originRot:U.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.32,mass:1.2,kind:"furniture",floorY:0}),U}st(-2.75,-.85),yt(-3.55,-.85,Math.PI/2),yt(-2.75,-1.68,0);const Ft=st(2.65,-.75);yt(3.48,-.75,-Math.PI/2),yt(2.65,-1.58,0),st(2.35,1.55),yt(3.15,1.55,-Math.PI/2);const bt=new Nt;bt.position.set(-.35,0,-2.75),bt.rotation.set(.24,.25,-.15);const Vt=new rt({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38}),de=new rt({color:1776415,roughness:.85}),Jt=new C(new Tt(.044,.022,.72,12),Vt);Jt.position.y=.68,bt.add(Jt);const Pe=new C(new Tt(.022,.019,.32,10),de);Pe.position.y=.17,bt.add(Pe);const Se=new Qe(16764756,1.8,2.5);Se.position.set(0,.65,.2),bt.add(Se),t.add(bt);const ae=new zl(16765606,2494482,.85);t.add(ae);const F=new Gl(16764820,1.25);F.position.set(2.5,6.2,4.4),F.castShadow=!0,t.add(F);const We=new Qe(16758100,5.2,11.5,1.4);We.position.set(0,3.1,.2),t.add(We);const se=new ye({color:16764749,transparent:!0,opacity:.72,side:Ze,depthWrite:!1}),Yt=new C(new wi(.46,.64,28),se);Yt.rotation.x=-Math.PI/2,Yt.position.set(0,.025,0),Yt.visible=!1,t.add(Yt);const Wt=new ye({color:16726843,transparent:!0,opacity:.72,side:Ze,depthWrite:!1}),jt=new C(new wi(.58,.78,32),Wt);jt.rotation.x=-Math.PI/2,jt.position.set(0,.022,0),jt.visible=!1,t.add(jt);const Xt=[],P=[{id:"patio_door",label:"BACK DOOR SLAM",pos:new S(-1.35,1.15,-2.55),triggerRadius:2.2,damage:45,tabBonus:20,verb:"slammed into the Ice & Fuel back door!"},{id:"dining_table",label:"PATIO TABLE SLAM",pos:new S(2.65,.9,-.75),triggerRadius:2.2,damage:45,tabBonus:20,verb:"smashed through the black patio table!",prop:Ft},{id:"deck_railing",label:"DECK RAILING CRASH",pos:new S(-4.15,1.05,.4),triggerRadius:2.15,damage:46,tabBonus:25,verb:"slammed over the Helios Cantina railing!"}];function b(L,ot,Y=1){if(B.forEach(U=>{U.mesh.material.emissiveIntensity=(1.5+Math.sin(ot*3.5+U.phase)*.45)*Y}),We.intensity=5.2*Y,F.intensity=1.25*Y,bt.visible&&(Se.intensity=1.4+Math.sin(ot*4.5)*.6),P[1].pos.set(Ft.position.x,.9,Ft.position.z),Yt.visible){const U=1+Math.sin(ot*6.5)*.14;Yt.scale.set(U,U,1),Yt.rotation.z+=L*1.6}if(jt.visible){const U=1+Math.sin(ot*8)*.12;jt.scale.set(U,U,1)}for(const U of tt)if(U.knocked)if(U.kind==="table"){U.mesh.position.x+=U.vel.x*L,U.mesh.position.z+=U.vel.z*L,U.mesh.rotation.y+=U.angVel.y*L,U.mesh.rotation.x=_t.lerp(U.mesh.rotation.x,0,Math.min(1,L*8)),U.mesh.rotation.z=_t.lerp(U.mesh.rotation.z,0,Math.min(1,L*8));const X=Math.pow(.025,L);U.vel.multiplyScalar(X),U.angVel.multiplyScalar(X),U.mesh.position.x=_t.clamp(U.mesh.position.x,-4,4),U.mesh.position.z=_t.clamp(U.mesh.position.z,-2.35,2.35),U.vel.lengthSq()<.002&&(U.vel.set(0,0,0),U.knocked=!1)}else{U.vel.y-=13.5*L,U.mesh.position.addScaledVector(U.vel,L),U.mesh.rotation.x+=U.angVel.x*L,U.mesh.rotation.y+=U.angVel.y*L,U.mesh.rotation.z+=U.angVel.z*L;const X=U.floorY??.06;if(U.mesh.position.y<X){if(U.mesh.position.y=X,U.isGlass&&!U.shattered&&Math.abs(U.vel.y)>2.1){Ct(U);continue}U.vel.y*=-.25;const nt=Math.pow(.06,L);U.vel.x*=nt,U.vel.z*=nt,U.angVel.multiplyScalar(nt),U.vel.lengthSq()<.01&&(U.knocked=!1)}U.mesh.position.x=_t.clamp(U.mesh.position.x,-4.4,4.4),U.mesh.position.z=_t.clamp(U.mesh.position.z,-2.75,2.75)}}function $(L,ot=2,Y=4.2){let U=!1;for(const X of tt){if(X.shattered||!X.mesh.visible)continue;if(Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z)<ot+(X.radius||.2)){const ht=X.mesh.position.x-L.x,Pt=X.mesh.position.z-L.z,Mt=Math.hypot(ht,Pt)||1;It(X,ht/Mt,Pt/Mt,Y,!0),U=!0}}return U}function ct(L,ot,Y,U,X=5.5,nt=!1){let ht=!1,Pt=!1,Mt=!1;for(const zt of tt){if(zt.shattered||!zt.mesh.visible)continue;const z=zt.mesh.position.x-L.x,lt=zt.mesh.position.z-L.z,J=Math.hypot(z,lt);if(J<=U+(zt.radius||.2)&&((z*ot+lt*Y)/Math.max(.001,J)>.1||J<.85)){if(zt.isGlass){Ct(zt),ht=!0,Pt=!0;continue}It(zt,ot,Y,nt?X*1.45:X,!0),ht=!0,Mt=!0}}return{hitSomething:ht,hitGlass:Pt,hitWood:Mt}}function ft(L,ot,Y,U=!1){const X=Math.hypot(ot.x,ot.z);if(!(X<.45))for(const nt of tt){if(nt.kind==="small")continue;const ht=nt.mesh.position.x-L.x,Pt=nt.mesh.position.z-L.z,Mt=Math.hypot(ht,Pt),zt=Y+nt.radius;if(Mt>.001&&Mt<zt){const z=ht/Mt,lt=Pt/Mt,J=zt-Mt;nt.kind==="table"?(nt.knocked=!0,nt.mesh.position.x+=z*J*.42,nt.mesh.position.z+=lt*J*.42,nt.vel.x+=z*(U?X*.85:X*.35),nt.vel.z+=lt*(U?X*.85:X*.35),L.x-=z*J*.58,L.z-=lt*J*.58):It(nt,z,lt,U?X*.9:X*.38,U||X>4.5)}}}function at(L,ot=2){let Y=null,U=ot;for(const X of tt){if(!X.isBottle||X.shattered||!X.mesh.visible)continue;const nt=Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z);nt<U&&(U=nt,Y=X)}return Y}function Kt(L){return!L||L.shattered||!L.mesh.visible?!1:(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,!0)}function At(){for(const L of tt)L.knocked=!1,L.shattered=!1,L.mesh.visible=!0,L.mesh.position.copy(L.originPos),L.mesh.rotation.copy(L.originRot||new Vn),L.vel.set(0,0,0),L.angVel.set(0,0,0);bt.visible=!0,Yt.visible=!1,jt.visible=!1}return{root:t,bounds:{minX:-4.25,maxX:4.25,minZ:-2.6,maxZ:2.65},colliders:Xt,hotspots:P,pickupPint:{visible:!1,position:new S(0,-10,0)},pickupBat:bt,update:b,knockPropsNear:$,hitPropsInArc:ct,pushPropsWithMover:ft,sweepBarTopAtX:()=>!1,smashJukebox:()=>!1,isJukeboxSmashed:()=>!1,setHotspotBeacon:(L,ot=16764749)=>{if(!L){Yt.visible=!1;return}Yt.visible=!0,Yt.position.set(L.x,.025,L.z),se.color.setHex(ot)},setBossAura:(L,ot=!1)=>{if(!L){jt.visible=!1;return}jt.visible=!0,jt.position.set(L.x,.022,L.z),Wt.color.setHex(ot?16766287:16726843)},setPoliceChaos:()=>{},findNearestBottle:at,takeBottle:Kt,setOnGlassShatter:L=>{gt=L},resetProps:At}}function zv(i){const t=new Nt;t.visible=!1,i.add(t);const e=14.4,n=-3.45,s=5.4,o=Fu("brown"),a=Uv(),r=new rt({map:o,bumpMap:o,bumpScale:.032,roughness:.85}),l=new rt({color:1711652,roughness:.45,metalness:.55}),h=new rt({color:1720886,roughness:.78}),c=new rt({color:15591125,roughness:.8}),u=new rt({color:14264389,roughness:.28,metalness:.85}),d=new C(new _e(e+4,5.1),new rt({map:a,bumpMap:a,bumpScale:.018,roughness:.74,metalness:.06}));d.rotation.x=-Math.PI/2,d.position.set(0,0,-.95),d.receiveShadow=!0,t.add(d);const f=new C(new Et(e+4,.14,.24),new rt({color:10197136,roughness:.82}));f.position.set(0,-.04,1.65),f.receiveShadow=!0,t.add(f);const g=new C(new _e(e+10,8.5),new rt({color:2237482,roughness:.82,metalness:.08}));g.rotation.x=-Math.PI/2,g.position.set(0,-.08,5.95),g.receiveShadow=!0,t.add(g);for(let L=-7.5;L<=7.5;L+=2.6){const ot=new C(new _e(1.3,.12),new ye({color:15120444}));ot.rotation.x=-Math.PI/2,ot.position.set(L,-.07,4.15),t.add(ot)}const v=new C(new Et(e+4,s,.5),r);v.position.set(0,s/2,n-.25),v.receiveShadow=!0,t.add(v);const m=new C(new Et(e+4.2,.28,.72),l);m.position.set(0,s-.14,n-.12),t.add(m);const p=new ls({color:1713712,emissive:3876370,emissiveIntensity:.45,roughness:.08,metalness:.25,clearcoat:1,transparent:!0,opacity:.78}),_=(L,ot)=>{const Y=new Nt;Y.position.set(L,0,n+.02);const U=new C(new _e(ot-.14,2.25),new ye({color:4533272}));U.position.set(0,1.82,-.03),Y.add(U);const X=new C(new _e(ot-.1,2.3),p);X.position.set(0,1.82,.02),Y.add(X);const nt=new C(new Et(ot+.12,.1,.14),l);nt.position.set(0,2.98,.02),Y.add(nt);const ht=new C(new Et(ot+.12,.1,.14),l);ht.position.set(0,.66,.02),Y.add(ht),[-ot/2,0,ot/2].forEach(Pt=>{const Mt=new C(new Et(.08,2.4,.12),l);Mt.position.set(Pt,1.82,.03),Y.add(Mt)}),t.add(Y)};_(-3.65,4.1),_(3.65,4.1);const w=new Ru().load("./ice-and-fuel-logo.jpg");w.colorSpace=$e;const y=new C(new _e(2.6,1.85),new ye({map:w}));y.position.set(-3.65,1.92,n+.06),t.add(y);const D=new Qe(2672895,3.6,7.5,1.4);D.position.set(-3.65,2,n+.8),t.add(D);const R=ba("ICE COLD BEER","#ff5238","#ffe066","OPEN LATE · 215 N KIRKWOOD"),I=new C(new _e(2.3,.82),new ye({map:R}));I.position.set(3.65,2,n+.06),t.add(I);const O=new Qe(16742456,2.8,6.5,1.5);O.position.set(3.65,2,n+.75),t.add(O);const A=new Nt;A.position.set(0,0,n+.04);const M=new C(new Et(2.1,2.95,.16),l);M.position.y=1.48,A.add(M);const B=new C(new _e(1.75,2.15),new ye({color:16762992}));B.position.set(0,1.32,.09),A.add(B);const k=new C(new Et(.08,2.2,.06),l);k.position.set(0,1.32,.1),A.add(k),[-.14,.14].forEach(L=>{const ot=new C(new Tt(.018,.018,.34,8),u);ot.position.set(L,1.08,.14),A.add(ot)});const G=ba("KIRKWOOD ICE & FUEL","#ffffff","#ffd54f","215 N. KIRKWOOD RD"),H=new C(new _e(5.2,.92),new ye({map:G}));H.position.set(0,4.18,.08),A.add(H),t.add(A);const K=new Nt;K.position.set(0,3.22,n+.65);const q=new C(new Et(11.6,.12,1.45),h);q.rotation.x=.28,q.castShadow=!0,K.add(q);const it=new C(new Et(11.6,.26,.06),h);it.position.set(0,-.22,.68),K.add(it);for(let L=-5.2;L<=5.2;L+=1.3){const ot=new C(new Et(.18,.27,.07),c);ot.position.set(L,-.22,.685),K.add(ot)}t.add(K);const tt=[];[-5.2,5.2].forEach(L=>{const ot=new Nt;ot.position.set(L,0,1.35);const Y=new C(new Tt(.14,.2,.55,10),l);Y.position.y=.28,ot.add(Y);const U=new C(new Tt(.055,.08,3.4,10),l);U.position.y=2,U.castShadow=!0,ot.add(U);const X=new C(new ge(.22,12,10),new rt({color:16771240,emissive:16761940,emissiveIntensity:2}));X.position.y=3.78,ot.add(X);const nt=new Qe(16763243,6.2,13,1.4);nt.position.y=3.65,ot.add(nt),t.add(ot),tt.push({light:nt,globe:X})});const gt=new ln,Ct=new Float32Array(330);for(let L=0;L<110;L++)Ct[L*3]=(Math.random()-.5)*40,Ct[L*3+1]=6.5+Math.random()*10,Ct[L*3+2]=-18+Math.random()*14;gt.setAttribute("position",new Rn(Ct,3)),t.add(new Dl(gt,new Aa({color:16775398,size:.09,transparent:!0,opacity:.8})));const It=[];let Lt=null;function pe(L){L.shattered||(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,Lt&&Lt(L.mesh.position.clone().add(new S(0,.14,0)),L.glassTint||13929e3))}function st(L,ot,Y,U,X=!0){L.knocked=!0;const nt=1/Math.max(.5,L.mass||1);L.vel.x+=ot*U*nt,L.vel.z+=Y*U*nt,L.kind==="table"?L.angVel.y+=(Math.random()-.5)*U*.7:(X&&(L.vel.y=Math.max(L.vel.y,(1.8+Math.random()*2.2)*Math.min(1.5,nt))),L.angVel.set((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8))}function yt(L,ot,Y,U=!1){const X=new Nt,nt=U?2784571:10048284,ht=new rt({color:nt,roughness:.14,metalness:.15}),Pt=new C(new Tt(.036,.036,.16,10),ht);Pt.position.y=.08,X.add(Pt);const Mt=new C(new Tt(.014,.024,.1,8),ht);Mt.position.y=.2,X.add(Mt),X.position.set(L,ot,Y),t.add(X),It.push({mesh:X,originPos:X.position.clone(),originRot:X.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.14,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:nt,floorY:.06})}function Ft(L,ot){const Y=new Nt;Y.position.set(L,0,ot);const U=new C(new Tt(.54,.52,.05,16),l);U.position.y=.76,U.castShadow=!0,Y.add(U);const X=new C(new Tt(.04,.045,.74,10),l);return X.position.y=.37,Y.add(X),t.add(Y),It.push({mesh:Y,originPos:Y.position.clone(),originRot:Y.rotation.clone(),vel:new S,angVel:new S,knocked:!1,radius:.6,mass:2.5,kind:"table",floorY:0}),yt(L-.14,.79,ot+.06,!1),yt(L+.15,.79,ot-.06,!0),Y}Ft(-3.4,-1.55);const bt=Ft(3.4,-1.55),Vt=new Nt;Vt.position.set(1.45,0,n+.35),Vt.rotation.set(.24,.25,-.15);const de=new rt({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38}),Jt=new rt({color:1776415,roughness:.85}),Pe=new C(new Tt(.044,.022,.72,12),de);Pe.position.y=.68,Vt.add(Pe);const Se=new C(new Tt(.022,.019,.32,10),Jt);Se.position.y=.17,Vt.add(Se);const ae=new Qe(16764756,1.8,2.5);ae.position.set(0,.65,.2),Vt.add(ae),t.add(Vt);const F=new zl(12113151,2497816,.78);t.add(F);const We=new Gl(16769202,1.15);We.position.set(-2.5,6.8,5.2),We.castShadow=!0,t.add(We);const se=new ye({color:16764749,transparent:!0,opacity:.72,side:Ze,depthWrite:!1}),Yt=new C(new wi(.46,.64,28),se);Yt.rotation.x=-Math.PI/2,Yt.position.set(0,.025,0),Yt.visible=!1,t.add(Yt);const Wt=new ye({color:16726843,transparent:!0,opacity:.78,side:Ze,depthWrite:!1}),jt=new C(new wi(.62,.82,32),Wt);jt.rotation.x=-Math.PI/2,jt.position.set(0,.022,0),jt.visible=!1,t.add(jt);const Xt=[{minX:-5.45,maxX:-4.95,minZ:1.1,maxZ:1.6},{minX:4.95,maxX:5.45,minZ:1.1,maxZ:1.6}],P=[{id:"storefront_window",label:"STOREFRONT GLASS SLAM",pos:new S(-3.65,1.35,-2.85),triggerRadius:2.35,damage:48,tabBonus:25,verb:"slammed against the Ice & Fuel front window!"},{id:"streetlamp",label:"STREETLAMP SMASH",pos:new S(5.2,1.35,1.35),triggerRadius:2.25,damage:46,tabBonus:20,verb:"wrapped around the Kirkwood streetlamp!"},{id:"dining_table",label:"SIDEWALK TABLE SLAM",pos:new S(3.4,.9,-1.55),triggerRadius:2.25,damage:45,tabBonus:20,verb:"slammed through the sidewalk patio table!",prop:bt}];function b(L,ot,Y=1){if(tt.forEach((U,X)=>{const nt=.96+Math.sin(ot*2.2+X)*.04;U.light.intensity=6.2*Y*nt}),D.intensity=3.6*Y,Vt.visible&&(ae.intensity=1.4+Math.sin(ot*4.5)*.6),P[2].pos.set(bt.position.x,.9,bt.position.z),Yt.visible){const U=1+Math.sin(ot*6.5)*.14;Yt.scale.set(U,U,1),Yt.rotation.z+=L*1.6}if(jt.visible){const U=1+Math.sin(ot*8)*.12;jt.scale.set(U,U,1),jt.rotation.z-=L*2.2}for(const U of It)if(U.knocked)if(U.kind==="table"){U.mesh.position.x+=U.vel.x*L,U.mesh.position.z+=U.vel.z*L,U.mesh.rotation.y+=U.angVel.y*L;const X=Math.pow(.025,L);U.vel.multiplyScalar(X),U.angVel.multiplyScalar(X),U.mesh.position.x=_t.clamp(U.mesh.position.x,-5.8,5.8),U.mesh.position.z=_t.clamp(U.mesh.position.z,-2.5,2.2),U.vel.lengthSq()<.002&&(U.vel.set(0,0,0),U.knocked=!1)}else{U.vel.y-=13.5*L,U.mesh.position.addScaledVector(U.vel,L),U.mesh.rotation.x+=U.angVel.x*L,U.mesh.rotation.y+=U.angVel.y*L;const X=U.floorY??.06;if(U.mesh.position.y<X){if(U.mesh.position.y=X,U.isGlass&&!U.shattered&&Math.abs(U.vel.y)>2.1){pe(U);continue}U.vel.y*=-.25;const nt=Math.pow(.06,L);U.vel.x*=nt,U.vel.z*=nt,U.vel.lengthSq()<.01&&(U.knocked=!1)}}}function $(L,ot=2,Y=4.2){let U=!1;for(const X of It){if(X.shattered||!X.mesh.visible)continue;if(Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z)<ot+(X.radius||.2)){const ht=X.mesh.position.x-L.x,Pt=X.mesh.position.z-L.z,Mt=Math.hypot(ht,Pt)||1;st(X,ht/Mt,Pt/Mt,Y,!0),U=!0}}return U}function ct(L,ot,Y,U,X=5.5,nt=!1){let ht=!1,Pt=!1,Mt=!1;for(const zt of It){if(zt.shattered||!zt.mesh.visible)continue;const z=zt.mesh.position.x-L.x,lt=zt.mesh.position.z-L.z,J=Math.hypot(z,lt);if(J<=U+(zt.radius||.2)&&((z*ot+lt*Y)/Math.max(.001,J)>.1||J<.85)){if(zt.isGlass){pe(zt),ht=!0,Pt=!0;continue}st(zt,ot,Y,nt?X*1.45:X,!0),ht=!0,Mt=!0}}return{hitSomething:ht,hitGlass:Pt,hitWood:Mt}}function ft(L,ot,Y,U=!1){const X=Math.hypot(ot.x,ot.z);if(!(X<.45))for(const nt of It){if(nt.kind==="small")continue;const ht=nt.mesh.position.x-L.x,Pt=nt.mesh.position.z-L.z,Mt=Math.hypot(ht,Pt),zt=Y+nt.radius;if(Mt>.001&&Mt<zt){const z=ht/Mt,lt=Pt/Mt,J=zt-Mt;nt.kind==="table"&&(nt.knocked=!0,nt.mesh.position.x+=z*J*.42,nt.mesh.position.z+=lt*J*.42,nt.vel.x+=z*(U?X*.85:X*.35),nt.vel.z+=lt*(U?X*.85:X*.35),L.x-=z*J*.58,L.z-=lt*J*.58)}}}function at(L,ot=2){let Y=null,U=ot;for(const X of It){if(!X.isBottle||X.shattered||!X.mesh.visible)continue;const nt=Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z);nt<U&&(U=nt,Y=X)}return Y}function Kt(L){return!L||L.shattered||!L.mesh.visible?!1:(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,!0)}function At(){for(const L of It)L.knocked=!1,L.shattered=!1,L.mesh.visible=!0,L.mesh.position.copy(L.originPos),L.mesh.rotation.copy(L.originRot||new Vn),L.vel.set(0,0,0),L.angVel.set(0,0,0);Vt.visible=!0,Yt.visible=!1,jt.visible=!1}return{root:t,bounds:{minX:-6.1,maxX:6.1,minZ:-2.85,maxZ:2.85},colliders:Xt,hotspots:P,pickupPint:{visible:!1,position:new S(0,-10,0)},pickupBat:Vt,update:b,knockPropsNear:$,hitPropsInArc:ct,pushPropsWithMover:ft,sweepBarTopAtX:()=>!1,smashJukebox:()=>!1,isJukeboxSmashed:()=>!1,setHotspotBeacon:(L,ot=16764749)=>{if(!L){Yt.visible=!1;return}Yt.visible=!0,Yt.position.set(L.x,.025,L.z),se.color.setHex(ot)},setBossAura:(L,ot=!1)=>{if(!L){jt.visible=!1;return}jt.visible=!0,jt.position.set(L.x,.022,L.z),Wt.color.setHex(ot?16766287:16726843)},setPoliceChaos:()=>{},findNearestBottle:at,takeBottle:Kt,setOnGlassShatter:L=>{Lt=L},resetProps:At}}function Pr(i,t=!1){const e=i.attributes.position,n=new S;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s),n.x*=.9,n.y*=1.14,n.z*=1.02;const o=n.x,a=n.y,r=n.z;if(a<.02){const l=Math.min(1,(-a+.02)/.19),h=1-l*l*.28;n.x*=h;const c=Math.exp(-Math.pow((a+.075)/.04,2))*Math.exp(-Math.pow((Math.abs(o)-.1)/.04,2));if(n.x+=Math.sign(o)*c*.012,r>.02){const u=Math.exp(-Math.pow((a+.145)/.045,2))*Math.exp(-Math.pow(o/.065,2));n.z+=u*.028,n.y-=u*.012}}if(a>.02&&a<.13){const l=Math.exp(-Math.pow((Math.abs(o)-.13)/.035,2))*Math.exp(-Math.pow((a-.06)/.05,2));n.x-=Math.sign(o)*l*.012}if(r>.03){const l=Math.exp(-Math.pow((a-.052)/.022,2))*Math.exp(-Math.pow(o/.11,2));n.z+=l*.014;const h=Math.exp(-Math.pow((o+.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2)),c=Math.exp(-Math.pow((o-.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2));n.z-=(h+c)*.015;const u=Math.exp(-Math.pow((o+.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2)),d=Math.exp(-Math.pow((o-.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2));n.z+=(u+d)*.015,n.x+=(d-u)*.01;const f=Math.exp(-Math.pow(o/.024,2))*Math.exp(-Math.pow((a+.008)/.038,2)),g=Math.exp(-Math.pow(o/.026,2))*Math.exp(-Math.pow((a+.042)/.022,2));n.z+=f*.024+g*.034;const v=Math.exp(-Math.pow(o/.044,2))*Math.exp(-Math.pow((a+.092)/.018,2));n.z+=v*.014}if(r<-.02&&a>-.02){const l=Math.exp(-Math.pow((a-.03)/.1,2));n.z-=l*.016}t&&n.multiplyScalar(1.012),e.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i}let la=null;function Hv(){if(la)return la;const i=new Tt(.215,.168,.5,14);i.scale(1.06,1,.64);const t=new Tt(.178,.184,.065,14);t.scale(1.07,1,.66);const e=Pr(new ge(.165,34,26),!1),n=Pr(new ge(.165,30,22,Math.PI*.17,Math.PI*.66,Math.PI*.21,Math.PI*.66),!0),s=Pr(new ge(.17,22,16,Math.PI*.08,Math.PI*.84,Math.PI*.58,Math.PI*.42),!1);return s.scale(1.03,1.04,1.06),la={shadow:new as(.42,18),pelvis:new Tt(.165,.17,.16,12),belt:new Tt(.17,.17,.05,12),beltBuckle:new Et(.068,.052,.025),chest:i,hem:t,shoulderCap:new ge(.086,10,10),shoulderGlint:new ge(.112,10,8),collar:new bi(.082,.021,8,16),lapel:new Et(.056,.065,.018),placket:new Et(.028,.17,.014),zipperPull:new Et(.014,.024,.014),pocket:new Et(.068,.072,.012),neck:new Tt(.06,.072,.12,12),skull:e,face:n,ear:new ge(.035,10,10),beardShell:s,star:new rs(.038,0),sweatDrop:new Po(.016,.044,6),upperArm:new Mn(.058,.22,6,10),sleeveCuff:new Tt(.064,.062,.038,10),elbowJoint:new ge(.053,8,8),foreArm:new Mn(.048,.2,6,10),fist:new ge(.056,10,10),thumb:new Mn(.018,.032,4,6),windupAura:new ge(.115,10,8),thigh:new Mn(.076,.3,6,10),kneeJoint:new ge(.068,8,8),shin:new Mn(.062,.28,6,10),ankleCuff:new Tt(.068,.066,.042,10),shoeSole:new Et(.122,.03,.248),shoeUpper:new Et(.112,.064,.21),shoeToe:new ge(.056,8,8),shoeHeel:new Et(.116,.036,.055)},la}class Gv{constructor(t,e){this.profile={...t},this.scene=e,this.maxHp=t.maxHp||100,this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this.cheerTimer=0,this.position=new S,this.velocity=new S,this.facingAngle=0,this.targetFacing=0,this.walkPhase=Math.random()*Math.PI*2,this.idlePhase=Math.random()*Math.PI*2,this.radius=.42,this.root=new Nt,this.hips=new Nt,this.hips.position.y=.92,this.root.add(this.hips),this.materials={},this._buildRig(),this.applyProfile(this.profile),e.add(this.root)}_buildRig(){const t=Hv(),e=new rt({color:15120534,roughness:.62}),n=new rt({color:2972219,roughness:.78}),s=new rt({color:2113321,roughness:.8}),o=new rt({color:3883080,roughness:.82}),a=new rt({color:14275783,roughness:.68}),r=new rt({color:15592160,roughness:.84}),l=new rt({color:13216092,roughness:.3,metalness:.78}),h=new rt({color:13686494,roughness:.24,metalness:.85}),c=new rt({color:2760474,roughness:.78}),u=new rt({color:3875862,roughness:.88}),d=new rt({color:1909032,roughness:.75}),f=new rt({roughness:.56,metalness:.02}),g=new ye({color:16734754,transparent:!0,opacity:0,blending:ss,depthWrite:!1});this.materials={skinMat:e,shirtMat:n,trimMat:s,pantsMat:o,shoeMat:a,soleMat:r,hairMat:c,beardMat:u,hatMat:d,faceMat:f,windupMat:g};const v=new C(t.shadow,new ye({color:0,transparent:!0,opacity:.42,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=.012,this.root.add(v),this.shadowDisc=v;const m=new C(t.pelvis,o);m.scale.set(1.12,1,.7),m.castShadow=!0,this.hips.add(m);const p=new C(t.belt,new rt({color:1971986,roughness:.5}));p.scale.set(1.14,1,.72),p.position.y=.06,this.hips.add(p);const _=new C(t.beltBuckle,l);_.position.set(0,.06,.125),this.hips.add(_),this.torso=new Nt,this.torso.position.y=.08,this.hips.add(this.torso),this.chestMesh=new C(t.chest,n),this.chestMesh.position.y=.27,this.chestMesh.castShadow=!0,this.chestMesh.receiveShadow=!0,this.torso.add(this.chestMesh),this.bellyMesh=new C(new ge(.245,16,14),n),this.bellyMesh.scale.set(1.06,.92,.98),this.bellyMesh.position.set(0,.16,.085),this.bellyMesh.castShadow=!0,this.bellyMesh.visible=!1,this.torso.add(this.bellyMesh),this.shirtHem=new C(t.hem,s),this.shirtHem.position.y=.045,this.torso.add(this.shirtHem),this.shoulderCaps=[],this.shoulderGlints=[];for(const $t of[-1,1]){const Gt=new C(t.shoulderCap,n);Gt.position.set($t*.22,.46,0),Gt.castShadow=!0,this.torso.add(Gt),this.shoulderCaps.push(Gt);const ue=new C(t.shoulderGlint,g);ue.position.set($t*.22,.46,.02),ue.visible=!1,this.torso.add(ue),this.shoulderGlints.push(ue)}const w=new C(t.collar,s);w.rotation.x=Math.PI/2+.15,w.position.set(0,.51,.01),this.torso.add(w),this.shirtDetailsGroup=new Nt;for(const $t of[-1,1]){const Gt=new C(t.lapel,s);Gt.position.set($t*.056,.478,.118),Gt.rotation.set(.22,$t*-.25,$t*-.38),this.shirtDetailsGroup.add(Gt)}const y=new C(t.placket,s);y.position.set(0,.405,.136),this.shirtDetailsGroup.add(y);const D=new C(t.zipperPull,h);D.position.set(0,.445,.144),this.shirtDetailsGroup.add(D);const R=new C(t.pocket,s);R.position.set(.088,.365,.132),R.rotation.y=.26,this.shirtDetailsGroup.add(R),this.torso.add(this.shirtDetailsGroup);const I=new C(t.neck,e);I.position.y=.56,this.torso.add(I),this.headGroup=new Nt,this.headGroup.position.y=.71,this.torso.add(this.headGroup);const O=new C(t.skull,e);O.castShadow=!0,this.headGroup.add(O);const A=new C(t.face,f);this.headGroup.add(A),this.faceMesh=A;for(const $t of[-1,1]){const Gt=new C(t.ear,e);Gt.scale.set(.45,1.2,.72),Gt.position.set($t*.148,-.005,-.008),this.headGroup.add(Gt)}this.beardGroup=new Nt,this.headGroup.add(this.beardGroup);const M=new C(t.beardShell,u);M.position.set(0,-.012,.006),M.castShadow=!0,this.beardGroup.add(M);const B=new C(new ge(.085,14,12),u);B.scale.set(1.18,.92,.96),B.position.set(0,-.145,.085),this.beardGroup.add(B);for(const $t of[-1,1]){const Gt=new C(new ge(.068,12,10),u);Gt.scale.set(.75,1.15,1.05),Gt.position.set($t*.088,-.095,.072),this.beardGroup.add(Gt);const ue=new C(new Mn(.024,.08,6,8),u);ue.position.set($t*.132,-.01,.04),ue.rotation.z=$t*.14,this.beardGroup.add(ue)}const k=new C(new Mn(.02,.062,6,10),u);k.rotation.z=Math.PI/2,k.position.set(0,-.074,.155),this.beardGroup.add(k),this.chinstrapGroup=new Nt,[[-.128,-.015,.045],[-.118,-.068,.072],[-.088,-.118,.102],[-.044,-.148,.122],[0,-.158,.132],[.044,-.148,.122],[.088,-.118,.102],[.118,-.068,.072],[.128,-.015,.045]].forEach(([$t,Gt,ue])=>{const xe=new C(new ge(.024,8,8),u);xe.position.set($t,Gt,ue),xe.scale.set(.9,1,.9),this.chinstrapGroup.add(xe)}),this.chinstrapGroup.visible=!1,this.headGroup.add(this.chinstrapGroup),this.hairShortGroup=new Nt;const H=new C(new ge(.172,20,14,0,Math.PI*2,0,Math.PI*.55),c);H.scale.set(.93,1.12,1.06),H.position.set(0,.02,-.015),H.rotation.x=-.22,this.hairShortGroup.add(H),this.headGroup.add(this.hairShortGroup),this.hairSweptGroup=new Nt;const K=new C(new ge(.168,22,16,0,Math.PI*2,0,Math.PI*.56),c);K.scale.set(.93,1.13,1.06),K.position.set(0,.022,-.022),K.rotation.x=-.34,K.castShadow=!0,this.hairSweptGroup.add(K),[{pos:[-.05,.165,.055],scale:[1.3,.72,1.45],rot:[.22,-.22,.18],r:.062},{pos:[.015,.172,.045],scale:[1.45,.68,1.5],rot:[.18,-.18,-.08],r:.064},{pos:[.075,.155,.032],scale:[1.15,.65,1.35],rot:[.12,-.25,-.32],r:.056},{pos:[0,.168,-.045],scale:[1.55,.68,1.35],rot:[-.2,0,0],r:.068},{pos:[-.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,.12],r:.052},{pos:[.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,-.12],r:.052}].forEach($t=>{const Gt=new C(new ge($t.r,14,12),c);Gt.position.set(...$t.pos),Gt.scale.set(...$t.scale),Gt.rotation.set(...$t.rot),Gt.castShadow=!0,this.hairSweptGroup.add(Gt)}),this.headGroup.add(this.hairSweptGroup),this.hairWavyGroup=new Nt;const it=new C(new ge(.172,18,14,0,Math.PI*2,0,Math.PI*.54),c);it.scale.set(.95,1.12,1.06),it.position.set(0,.025,-.015),it.rotation.x=-.26,this.hairWavyGroup.add(it),[[-.08,.165,.075,.052],[-.02,.18,.082,.056],[.045,.176,.076,.054],[.095,.155,.055,.048],[-.06,.175,-.01,.058],[.04,.178,-.015,.058],[-.125,.105,.01,.046],[.125,.105,.01,.046]].forEach(([$t,Gt,ue,xe],De)=>{const Te=new C(new ns(xe,1),c);Te.position.set($t,Gt,ue),Te.rotation.set(De*.6,De*.9,De*.4),Te.castShadow=!0,this.hairWavyGroup.add(Te)}),this.headGroup.add(this.hairWavyGroup),this.sunglassesGroup=new Nt;const gt=new rt({color:1118742,roughness:.25,metalness:.25}),Ct=new rt({color:592656,roughness:.08,metalness:.85});for(const $t of[-1,1]){const Gt=new C(new Et(.082,.052,.018),gt);Gt.position.set($t*.055,.022,.168),this.sunglassesGroup.add(Gt);const ue=new C(new Et(.068,.038,.021),Ct);ue.position.set($t*.055,.02,.17),this.sunglassesGroup.add(ue);const xe=new C(new Et(.012,.016,.16),gt);xe.position.set($t*.115,.024,.095),xe.rotation.y=$t*-.18,this.sunglassesGroup.add(xe)}const It=new C(new Et(.045,.014,.016),gt);It.position.set(0,.03,.172),this.sunglassesGroup.add(It),this.sunglassesGroup.visible=!1,this.headGroup.add(this.sunglassesGroup),this.glassesGroup=new Nt;const Lt=new rt({color:1316121,roughness:.28,metalness:.2}),pe=new rt({color:14677247,transparent:!0,opacity:.24,roughness:.08,metalness:.4});for(const $t of[-1,1]){const Gt=new C(new Et(.078,.011,.014),Lt);Gt.position.set($t*.054,.046,.17),this.glassesGroup.add(Gt);const ue=new C(new Et(.074,.01,.014),Lt);ue.position.set($t*.054,-.002,.17),this.glassesGroup.add(ue);const xe=new C(new Et(.01,.056,.014),Lt);xe.position.set($t*.091,.022,.17),this.glassesGroup.add(xe);const De=new C(new Et(.01,.052,.014),Lt);De.position.set($t*.018,.022,.17),this.glassesGroup.add(De);const Te=new C(new _e(.068,.044),pe);Te.position.set($t*.054,.022,.171),this.glassesGroup.add(Te);const Xe=new C(new Et(.01,.012,.155),Lt);Xe.position.set($t*.112,.026,.098),Xe.rotation.y=$t*-.18,this.glassesGroup.add(Xe)}const st=new C(new Et(.036,.011,.014),Lt);st.position.set(0,.034,.172),this.glassesGroup.add(st),this.glassesGroup.visible=!1,this.headGroup.add(this.glassesGroup),this.hairCurlyGroup=new Nt;const yt=new C(new ge(.176,20,14,0,Math.PI*2,0,Math.PI*.56),c);yt.scale.set(.98,1.14,1.08),yt.position.set(0,.03,-.015),yt.rotation.x=-.24,this.hairCurlyGroup.add(yt),[[-.08,.175,.06,.062],[0,.195,.05,.066],[.085,.17,.06,.062],[-.13,.13,.04,.06],[.13,.13,.04,.06],[-.165,.06,.02,.064],[-.175,-.02,.01,.066],[-.17,-.105,.01,.068],[-.165,-.185,.02,.064],[-.145,-.255,.03,.056],[.165,.06,.02,.064],[.175,-.02,.01,.066],[.17,-.105,.01,.068],[.165,-.185,.02,.064],[.145,-.255,.03,.056],[-.11,.09,-.12,.072],[0,.11,-.14,.078],[.11,.09,-.12,.072],[-.12,-.03,-.13,.076],[0,-.02,-.15,.082],[.12,-.03,-.13,.076],[-.11,-.14,-.12,.076],[0,-.15,-.135,.08],[.11,-.14,-.12,.076],[-.08,-.24,-.1,.068],[.08,-.24,-.1,.068]].forEach(([$t,Gt,ue,xe],De)=>{const Te=new C(new ns(xe,1),c);Te.position.set($t,Gt,ue),Te.rotation.set(De*.7,De*1.1,De*.5),Te.castShadow=!0,this.hairCurlyGroup.add(Te)}),this.headGroup.add(this.hairCurlyGroup),this.hairBaldGroup=new Nt,[[-.145,.015,.01,.044],[-.148,.02,-.055,.046],[-.11,.015,-.125,.048],[-.04,.01,-.158,.05],[.04,.01,-.158,.05],[.11,.015,-.125,.048],[.148,.02,-.055,.046],[.145,.015,.01,.044]].forEach(([$t,Gt,ue,xe],De)=>{const Te=new C(new ns(xe,1),c);Te.position.set($t,Gt,ue),Te.scale.set(.85,.72,.95),Te.rotation.set(De*.5,De*.7,0),this.hairBaldGroup.add(Te)}),this.headGroup.add(this.hairBaldGroup),this.hairSpikyGroup=new Nt;const Vt=new C(new ge(.17,18,12,0,Math.PI*2,0,Math.PI*.52),c);Vt.scale.set(.95,1.1,1.05),Vt.position.set(0,.025,-.015),Vt.rotation.x=-.22,this.hairSpikyGroup.add(Vt);const de=new Po(.036,.115,6);[[-.08,.2,.08,.35,0,.32],[-.025,.225,.09,.4,0,.1],[.035,.225,.09,.4,0,-.12],[.085,.195,.075,.32,0,-.36],[-.095,.195,.01,.08,0,.42],[-.03,.23,.015,.08,0,.12],[.035,.23,.015,.08,0,-.14],[.095,.195,.01,.08,0,-.42],[-.06,.19,-.065,-.35,0,.28],[0,.21,-.075,-.4,0,0],[.06,.19,-.065,-.35,0,-.28]].forEach(([$t,Gt,ue,xe,De,Te])=>{const Xe=new C(de,c);Xe.position.set($t,Gt,ue),Xe.rotation.set(xe,De,Te),Xe.castShadow=!0,this.hairSpikyGroup.add(Xe)}),this.headGroup.add(this.hairSpikyGroup),this.beanieGroup=new Nt;const Pe=new C(new ge(.176,18,14,0,Math.PI*2,0,Math.PI*.56),d);Pe.scale.set(.95,1.16,1.04),Pe.position.y=.035,this.beanieGroup.add(Pe);const Se=new C(new bi(.162,.032,8,18),d);Se.rotation.x=Math.PI/2,Se.position.y=.068,this.beanieGroup.add(Se),this.headGroup.add(this.beanieGroup),this.capGroup=new Nt;const ae=new C(new ge(.176,18,14,0,Math.PI*2,0,Math.PI*.5),d);ae.scale.set(.96,1.08,1.05),ae.position.y=.042,this.capGroup.add(ae);const F=new C(new Et(.24,.022,.16),d);F.position.set(0,.064,.165),F.rotation.x=.08,this.capGroup.add(F),this.hatShadesGroup=new Nt;const We=new rt({color:2501168,roughness:.42,metalness:.18}),se=new rt({color:1448994,roughness:.14,metalness:.45}),Yt=new C(new Et(.088,.056,.018),We);Yt.position.set(-.058,.118,.168),Yt.rotation.x=-.34,this.hatShadesGroup.add(Yt);const Wt=new C(new Et(.088,.056,.018),We);Wt.position.set(.058,.118,.168),Wt.rotation.x=-.34,this.hatShadesGroup.add(Wt);const jt=new C(new Et(.072,.042,.02),se);jt.position.set(-.058,.118,.171),jt.rotation.x=-.34,this.hatShadesGroup.add(jt);const Xt=new C(new Et(.072,.042,.02),se);Xt.position.set(.058,.118,.171),Xt.rotation.x=-.34,this.hatShadesGroup.add(Xt);const P=new C(new Et(.036,.014,.018),We);P.position.set(0,.128,.172),P.rotation.x=-.34,this.hatShadesGroup.add(P);const b=new ns(.042,1);[[-.155,.028,.01],[.155,.028,.01],[-.145,.018,-.06],[.145,.018,-.06]].forEach(([$t,Gt,ue])=>{const xe=new C(b,c);xe.position.set($t,Gt,ue),xe.scale.set(.75,.9,1),this.hatShadesGroup.add(xe)}),this.hatShadesGroup.visible=!1,this.capGroup.add(this.hatShadesGroup),this.headGroup.add(this.capGroup),this.policeHatGroup=new Nt;const $=new rt({color:1384502,roughness:.65}),ct=new rt({color:921622,roughness:.14,metalness:.4}),ft=new rt({color:16765516,roughness:.22,metalness:.85}),at=new C(new Tt(.185,.162,.085,18),$);at.position.set(0,.16,-.005),this.policeHatGroup.add(at);const Kt=new C(new Tt(.164,.164,.036,18),ct);Kt.position.set(0,.108,0),this.policeHatGroup.add(Kt);const At=new C(new Et(.24,.018,.14),ct);At.position.set(0,.095,.155),At.rotation.x=.14,this.policeHatGroup.add(At);const L=new C(new rs(.032,0),ft);L.scale.set(.85,1.15,.35),L.position.set(0,.158,.175),this.policeHatGroup.add(L),this.policeHatGroup.visible=!1,this.headGroup.add(this.policeHatGroup),this.dazeGroup=new Nt,this.dazeGroup.position.y=.33,this.dazeGroup.visible=!1,this.dazeStars=[];const ot=new ye({color:16767309}),Y=new ye({color:16775372});for(let $t=0;$t<5;$t++){const Gt=$t/5*Math.PI*2,ue=new C(t.star,$t%2===0?ot:Y);ue.position.set(Math.cos(Gt)*.25,0,Math.sin(Gt)*.25),this.dazeGroup.add(ue),this.dazeStars.push({mesh:ue,angle:Gt})}this.foamMustache=new C(new Mn(.011,.052,4,8),new rt({color:16775660,roughness:.85})),this.foamMustache.rotation.z=Math.PI/2,this.foamMustache.position.set(0,-.056,.168),this.foamMustache.visible=!1,this.headGroup.add(this.foamMustache),this.headGroup.add(this.dazeGroup),this.sweatGroup=new Nt,this.sweatGroup.visible=!1,this.sweatDrops=[];const U=new ye({color:11463423,transparent:!0,opacity:.85});for(let $t=0;$t<3;$t++){const Gt=new C(t.sweatDrop,U);this.sweatGroup.add(Gt),this.sweatDrops.push({mesh:Gt,side:$t===1?-1:1,phase:$t*2.1})}this.headGroup.add(this.sweatGroup);const X=$t=>{const Gt=new Nt;Gt.position.set($t*.245,.46,0),this.torso.add(Gt);const ue=new C(t.upperArm,n);ue.position.y=-.14,ue.castShadow=!0,Gt.add(ue);const xe=new C(t.sleeveCuff,s);xe.position.y=-.22,Gt.add(xe);const De=new C(new ge(.088,12,10),e);De.scale.set(1.06,1.32,1.16),De.position.set($t*.022,-.155,.036),De.castShadow=!0,De.visible=!1,Gt.add(De);const Te=new C(new ge(.086,12,10),n);Te.scale.set(1.12,1.04,1.08),Te.position.set($t*.028,-.02,0),Te.castShadow=!0,Te.visible=!1,Gt.add(Te);const Xe=new Nt;Xe.position.y=-.275,Gt.add(Xe);const In=new C(t.elbowJoint,e);Xe.add(In);const zn=new C(t.foreArm,e);zn.position.y=-.13,zn.castShadow=!0,Xe.add(zn);const Dn=new C(t.fist,e);Dn.scale.set(1.04,.96,1.12),Dn.position.y=-.258,Xe.add(Dn);const Wn=new C(t.thumb,e);Wn.position.set(-$t*.044,-.246,.032),Wn.rotation.set(.4,0,$t*.55),Xe.add(Wn);const Xn=new C(t.windupAura,g);return Xn.position.y=-.258,Xn.visible=!1,Xe.add(Xn),{shoulder:Gt,elbow:Xe,fist:Dn,upper:ue,fore:zn,cuff:xe,bicep:De,deltoid:Te,windupAura:Xn}};this.leftArm=X(-1),this.rightArm=X(1),this.heldPint=new Nt;const nt=new ls({color:16777215,roughness:.06,metalness:.08,clearcoat:1,clearcoatRoughness:.05,transparent:!0,opacity:.34,depthWrite:!1,side:Ze}),ht=new ls({color:15135480,roughness:.08,metalness:.1,clearcoat:1,transparent:!0,opacity:.55}),Pt=new C(new Tt(.056,.041,.21,16,1,!0),nt);Pt.position.y=.065,this.heldPint.add(Pt);const Mt=new C(new Tt(.042,.039,.026,16),ht);Mt.position.y=-.027,this.heldPint.add(Mt);const zt=new C(new bi(.055,.004,8,20),ht);zt.rotation.x=Math.PI/2,zt.position.y=.17,this.heldPint.add(zt);const z=new C(new Tt(.049,.036,.162,14),new rt({color:16102190,emissive:7356928,emissiveIntensity:.32,roughness:.14,metalness:.05}));z.position.y=.064,this.heldPint.add(z),this.heldPintBeer=z;const lt=new C(new Tt(.052,.049,.034,14),new rt({color:16775400,roughness:.85}));lt.position.y=.152,this.heldPint.add(lt),this.heldPintFoam=lt;const J=new C(new Tt(.011,.018,.085,8),new rt({color:16236094,emissive:8013824,emissiveIntensity:.35,roughness:.12,transparent:!0,opacity:.88}));J.position.set(0,.195,-.025),J.rotation.x=-.45,J.visible=!1,this.heldPint.add(J),this.heldPintStream=J,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.x=Math.PI/2,this.heldPint.visible=!1,this.rightArm.elbow.add(this.heldPint),this.chugTimer=0,this.heldBat=new Nt;const ut=new rt({color:14461292,roughness:.35}),Ot=new rt({color:1710622,roughness:.85}),Bt=new rt({color:13116452,roughness:.4}),he=new C(new Tt(.02,.018,.28,10),Ot);he.position.y=.08,this.heldBat.add(he);const Oe=new C(new Tt(.044,.021,.72,12),ut);Oe.position.y=.56,Oe.castShadow=!0,this.heldBat.add(Oe);const Je=new C(new ge(.044,10,8),ut);Je.position.y=.92,this.heldBat.add(Je);const Ae=new C(new Tt(.03,.028,.06,10),Bt);Ae.position.y=.44,this.heldBat.add(Ae),this.heldBat.position.set(0,-.26,.04),this.heldBat.rotation.set(Math.PI*.48,0,-.12),this.heldBat.visible=!1,this.rightArm.elbow.add(this.heldBat),this.hasBat=!1,this.heldBottle=new Nt;const fn=new rt({color:9391384,emissive:3874052,emissiveIntensity:.35,roughness:.14,metalness:.15}),Ln=new rt({color:16051416,roughness:.7}),Hi=new C(new Tt(.015,.022,.11,8),fn);Hi.position.y=.05,this.heldBottle.add(Hi);const Ei=new C(new Tt(.036,.036,.17,10),fn);Ei.position.y=.18,Ei.castShadow=!0,this.heldBottle.add(Ei);const Fn=new C(new Tt(.0375,.0375,.075,10),Ln);Fn.position.y=.18,this.heldBottle.add(Fn),this.heldBottle.position.set(0,-.26,.05),this.heldBottle.rotation.set(Math.PI*.48,0,-.08),this.heldBottle.visible=!1,this.rightArm.elbow.add(this.heldBottle),this.heldBottleGlassMat=fn,this.hasBottle=!1,this.bottleTint=13204264;const Ai=$t=>{const Gt=new Nt;Gt.position.set($t*.11,-.06,0),this.hips.add(Gt);const ue=new C(t.thigh,o);ue.position.y=-.2,ue.castShadow=!0,Gt.add(ue);const xe=new Nt;xe.position.y=-.395,Gt.add(xe);const De=new C(t.kneeJoint,o);xe.add(De);const Te=new C(t.shin,o);Te.position.y=-.185,Te.castShadow=!0,xe.add(Te);const Xe=new C(t.ankleCuff,o);Xe.position.y=-.33,xe.add(Xe);const In=new Nt;In.position.set(0,-.39,.042);const zn=new C(t.shoeSole,r);zn.position.set(0,-.029,.004),zn.castShadow=!0,In.add(zn);const Dn=new C(t.shoeUpper,a);Dn.position.set(0,.012,-.008),Dn.castShadow=!0,In.add(Dn);const Wn=new C(t.shoeToe,a);Wn.scale.set(.98,.56,1.08),Wn.position.set(0,.004,.088),In.add(Wn);const Xn=new C(t.shoeHeel,r);return Xn.position.set(0,.036,-.084),In.add(Xn),xe.add(In),{hip:Gt,knee:xe,shoe:In}};this.leftLeg=Ai(-1),this.rightLeg=Ai(1)}applyProfile(t){this.profile={...this.profile,...t};const e=this.profile;this.materials.skinMat.color.set(e.skinTone||"#e6b896"),this.materials.pantsMat.color.set(e.pantsColor||"#484d57"),this.materials.shoeMat.color.set(e.shoeColor||"#d9d4c7"),this.materials.hairMat.color.set(e.hairColor||"#2a1f1a"),this.materials.beardMat.color.set(e.beardColor||e.hairColor||"#3b2416"),this.materials.hatMat.color.set(e.hatColor||"#1d2128"),this.materials.trimMat.color.set(e.shirtColor||"#2d5a3b").multiplyScalar(.76),this.materials.shirtMat.map&&(this.materials.shirtMat.map.dispose(),this.materials.shirtMat.map=null),e.shirtPattern==="plaid"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Tv(e.shirtColor||"#566847",e.plaidDark||"#2c3824",e.plaidLight||"#7d9069")):e.shirtPattern==="graphic"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Ev(e.shirtColor||"#f2f0ea",e.graphicText||"WISCONSIN",e.graphicColor||"#b31b24")):e.shirtPattern==="yasss"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Av()):e.shirtPattern==="tour"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Cv()):e.shirtPattern==="rams"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Pv()):e.shirtPattern==="salomon"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Rv()):e.shirtPattern==="walla_qzip"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Lv()):e.shirtPattern==="police"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Iv()):e.shirtPattern==="speckle"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Nv(e.shirtColor||"#3a1b2c",e.speckleDot||"#d6b8c4",e.speckleAccent||"#70344e")):this.materials.shirtMat.color.set(e.shirtColor||"#2d5a3b"),this.materials.shirtMat.needsUpdate=!0;const s=!!(e.sleeveless||e.muscular)?this.materials.skinMat:this.materials.shirtMat;this.leftArm.upper.material=s,this.rightArm.upper.material=s,this.leftArm.cuff.visible=!e.sleeveless,this.rightArm.cuff.visible=!e.sleeveless,this.shoulderCaps.forEach(d=>{d.material=e.sleeveless?this.materials.skinMat:this.materials.shirtMat});const o=!!e.muscular;[this.leftArm,this.rightArm].forEach((d,f)=>{const g=f===0?-1:1;d.bicep.visible=o,d.deltoid.visible=o,d.deltoid.material=e.sleeveless?this.materials.skinMat:this.materials.shirtMat,d.shoulder.position.x=g*(o?.285:.245),d.upper.scale.set(o?1.48:1,1,o?1.48:1),d.fore.scale.set(o?1.32:1,1,o?1.32:1),d.fist.scale.set(o?1.24:1.04,o?1.15:.96,o?1.3:1.12),d.cuff.position.y=o?-.075:-.22,d.cuff.scale.set(o?1.42:1,1,o?1.42:1)});const a=!e.sleeveless&&e.shirtPattern!=="graphic"&&e.gender!=="female";if(this.shirtDetailsGroup.visible=a,e.gender==="female"?(this.chestMesh.scale.set(.86,1,.94),this.shirtHem.scale.set(.86,1,.94)):o?(this.chestMesh.scale.set(1.16,1.05,1.16),this.shirtHem.scale.set(.98,1,1.02)):(this.chestMesh.scale.set(1,1,1),this.shirtHem.scale.set(1,1,1)),e.belly){const d=typeof e.belly=="number"?e.belly:1;this.bellyMesh.visible=!0,this.bellyMesh.scale.set(1.06*d,.92*d,.98*d),this.bellyMesh.position.set(0,.16,.075+d*.02)}else this.bellyMesh.visible=!1;this.beardGroup.visible=!!(e.beard&&e.gender!=="female"),this.chinstrapGroup.visible=!!(e.chinstrap&&!e.beard&&e.gender!=="female"),this.sunglassesGroup.visible=!!e.sunglasses,this.glassesGroup.visible=!!(e.glasses&&!e.sunglasses);const r=e.hat==="beanie"||e.hat==="cap"||e.hat==="police";this.beanieGroup.visible=e.hat==="beanie",this.capGroup.visible=e.hat==="cap",this.policeHatGroup&&(this.policeHatGroup.visible=e.hat==="police"),this.capGroup.rotation.y=e.hatBackwards?Math.PI:0,this.hatShadesGroup&&(this.hatShadesGroup.visible=e.hat==="cap"&&!!e.hatShades);const l=e.hairStyle||"short";this.hairCurlyGroup.visible=!r&&l==="curly",this.hairSweptGroup.visible=!r&&l==="swept",this.hairWavyGroup.visible=!r&&l==="wavy",this.hairBaldGroup.visible=!r&&l==="bald",this.hairSpikyGroup.visible=!r&&l==="spiky",this.hairShortGroup.visible=!r&&l!=="curly"&&l!=="swept"&&l!=="wavy"&&l!=="bald"&&l!=="spiky";const h=e.height||1,c=e.build||1;this.root.scale.set(c,h,c);const u=(h+c)*.5;this.headGroup.scale.set(u/c,u/h,u/c),this.materials.faceMat.map&&this.materials.faceMat.map.dispose(),this.materials.faceMat.map=Ov(e),this.materials.faceMat.needsUpdate=!0}setWindupGlow(t,e="both"){this.manualWindupGlow=!!t,this.manualWindupSide=e,t||this._applyWindupVisuals(!1,"both",0)}_applyWindupVisuals(t,e,n){const s=t&&(e==="left"||e==="both"),o=t&&(e==="right"||e==="both");if(this.leftArm.windupAura.visible=s,this.rightArm.windupAura.visible=o,this.shoulderGlints[0].visible=s,this.shoulderGlints[1].visible=o,t){const a=1+n*.42;this.leftArm.windupAura.scale.setScalar(a),this.rightArm.windupAura.scale.setScalar(a),this.shoulderGlints[0].scale.setScalar(.95+n*.25),this.shoulderGlints[1].scale.setScalar(.95+n*.25),this.materials.windupMat.color.setHex(n>.55?16756267:16726815),this.materials.windupMat.opacity=.48+n*.38}else this.materials.windupMat.opacity=0}getHeadWorldPosition(t=new S){return this.headGroup.getWorldPosition(t),t.y+=.35,t}getRightHandWorldPosition(t=new S){return this.rightArm.fist.getWorldPosition(t),t}resetForMatch(t,e,n=0){this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.cheerTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this._applyWindupVisuals(!1,"both",0),this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0,this.velocity.set(0,0,0),this.position.set(t,0,e),this.facingAngle=n,this.targetFacing=n,this.root.position.copy(this.position),this.root.rotation.set(0,n,0),this.hips.position.y=.92,this.hips.rotation.set(0,0,0),this.torso.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.dazeGroup.visible=!1,this.dazeGroup.rotation.set(0,0,0),this.sweatGroup.visible=!1,this.chugTimer=0,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI/2,0,0),this.heldPintBeer.visible=!0,this.heldPintBeer.scale.y=1,this.heldPintBeer.position.y=.064,this.heldPintFoam.visible=!0,this.heldPintFoam.scale.set(1,1,1),this.heldPintFoam.position.y=.152,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}triggerHitFlash(){this.hitFlashTimer=.14,this.materials.shirtMat.emissive.setHex(8925986),this.materials.shirtMat.emissiveIntensity=.85}updateAnimation(t,e){if(this.hitFlashTimer>0&&(this.hitFlashTimer-=t,this.hitFlashTimer<=0&&(this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0)),this.invulnTimer>0&&(this.invulnTimer-=t),this.comboResetTimer>0&&(this.comboResetTimer-=t,this.comboResetTimer<=0&&(this.comboStep=0)),this.state!=="knockdown"&&this.state!=="ko"&&this.state!=="seated"&&this.state!=="bar_dance"){let k=this.targetFacing-this.facingAngle;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;this.facingAngle+=k*Math.min(1,t*14)}this.root.position.copy(this.position),this.root.rotation.y=this.facingAngle;const n=this.state==="ko",s=this.isDazed&&!n;if(this.dazeGroup.visible=s||n,this.dazeGroup.visible){const k=n?2.4:5.4;this.dazeGroup.rotation.y+=t*k,this.dazeGroup.rotation.z=Math.sin(e*(n?2.1:4.2))*.16,this.dazeGroup.position.y=n?.26:.33;for(let G=0;G<this.dazeStars.length;G++){const H=this.dazeStars[G],K=.8+Math.sin(e*9.5+G*1.4)*.32;H.mesh.scale.setScalar(n?K*.88:K),H.mesh.position.y=Math.sin(e*6+H.angle*2)*.032,H.mesh.rotation.y+=t*4.5}}const o=this.isDazed||this.state==="hit"||this.state==="knockdown";if(this.sweatGroup.visible=o,o)for(let k=0;k<this.sweatDrops.length;k++){const G=this.sweatDrops[k],H=(e*2.6+G.phase)%1,K=G.side*(.145+H*.16),q=.08+Math.sin(H*Math.PI)*.13-H*.08,it=.07+Math.sin(G.phase)*.04;G.mesh.position.set(K,q,it),G.mesh.rotation.z=-G.side*(.45+H*1.3);const tt=Math.sin(H*Math.PI);G.mesh.scale.setScalar(Math.max(.01,tt))}const a=this.profile.role!=="player"&&this.state==="punch"&&!this.attackHasHit&&this.stateTimer>.21;if(this.manualWindupGlow||a){const k=this.manualWindupGlow?this.manualWindupSide:this.comboStep===1?"left":"right",G=.5+.5*Math.sin(e*34);this._applyWindupVisuals(!0,k,G)}else this.materials.windupMat.opacity>0&&this._applyWindupVisuals(!1,"both",0);const l=Math.hypot(this.velocity.x,this.velocity.z),h=Math.min(1,t*14);let c=.92,u=0,d=0,f=.05,g=0,v=0,m=0,p=0,_=-.65,w=.2,y=-1.25,D=-.75,R=-.2,I=-1.35,O=0,A=.08,M=0,B=.08;if(this.state==="bar_dance"){const k=e*8.4,G=Math.abs(Math.sin(k)),H=Math.sin(k*.5),K=e%5.5,q=K>4.4?(K-4.4)/1.1*Math.PI*2:0;this.facingAngle=H*.35+q,this.root.rotation.y=this.facingAngle,c=.89+G*.085,d=H*.14,f=-.05+Math.sin(k)*.08,g=H*.32,v=-.06+Math.sin(k)*.12,m=-H*.24,p=H*.16,_=-2.45+Math.sin(k)*.35,w=.42+H*.28,y=-.45-Math.cos(k)*.35,D=-2.45-Math.sin(k)*.35,R=-.42+H*.28,I=-.45+Math.cos(k)*.35,O=-.18+Math.max(0,Math.sin(k))*.36,A=.26+Math.max(0,-Math.sin(k))*.32,M=-.18+Math.max(0,-Math.sin(k))*.36,B=.26+Math.max(0,Math.sin(k))*.32}else if(this.state==="chug"){this.chugTimer+=t;const k=this.chugTimer,G=H=>{const K=Math.max(0,Math.min(1,H));return K*K*(3-2*K)};if(k<.65){const H=G(k/.45);c=.92,f=-.04*H,g=-.08*H,v=-.06*H,m=.06*H,D=-1.32*H-.65*(1-H),R=-.08,I=-.78*H-1.1*(1-H),_=-.35,w=.24,y=-.85,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI*.56,0,0),this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}else if(k<1.05){const H=G((k-.65)/.4);c=.92,f=_t.lerp(-.04,-.1,H),g=_t.lerp(-.08,-.12,H),v=_t.lerp(-.06,-.24,H),m=_t.lerp(.06,.1,H),D=_t.lerp(-1.32,-1.06,H),R=_t.lerp(-.08,-.44,H),I=_t.lerp(-.78,-1.78,H),_=_t.lerp(-.35,-1.15,H),w=_t.lerp(.24,.38,H),y=_t.lerp(-.85,-.75,H),this.heldPint.position.set(_t.lerp(0,-.045,H),-.255,_t.lerp(.06,.085,H)),this.heldPint.rotation.set(_t.lerp(Math.PI*.56,Math.PI*.72,H),0,_t.lerp(0,-.18,H)),this.heldPintStream&&(this.heldPintStream.visible=!1)}else if(k<2.9){const H=G((k-1.05)/1.85),K=Math.sin((k-1.05)*16.5),q=Math.pow(Math.max(0,K),2);c=.92-H*.015+q*.012,f=-.12-H*.16+q*.025,g=-.1,v=-.28-H*.52+q*.085,m=.08,D=-1.08-H*.44+q*.04,R=-.44-H*.05,I=-1.76+H*.24,_=-1.45-Math.sin((k-1.05)*9.5)*.28,w=.42,y=-.65,this.heldPint.position.set(-.048,-.255,.09),this.heldPint.rotation.set(Math.PI*(.74+H*.44),0,-.2);const it=Math.max(.02,1-H*.98);this.heldPintBeer.visible=it>.04,this.heldPintBeer.scale.y=it,this.heldPintBeer.position.y=-.014+it*.081,this.heldPintFoam.position.y=-.008+it*.16,this.heldPintFoam.scale.set(.84+it*.16,Math.max(.35,it),.84+it*.16),this.heldPintStream&&(this.heldPintStream.visible=it>.08,this.heldPintStream.scale.set(.85+q*.3,1,.85+q*.3)),this.foamMustache&&(this.foamMustache.visible=H>.45)}else if(k<3.45){const H=G((k-2.9)/.55),K=Math.sin(H*Math.PI);c=.92,f=_t.lerp(-.26,-.04,H),g=K*.16,v=_t.lerp(-.75,-.08,H),m=-K*.22,D=_t.lerp(-1.5,-.65,H),R=_t.lerp(-.48,-.2,H),I=_t.lerp(-1.52,-1.05,H),_=_t.lerp(-1.45,-1.18,K),w=_t.lerp(.42,.52,K),y=_t.lerp(-.65,-1.68,K),this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(_t.lerp(Math.PI*1.1,Math.PI*.5,H),0,0),this.heldPintBeer.visible=!1,this.heldPintFoam.scale.set(.82,.28,.82),this.heldPintFoam.position.y=-.008,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=H<.6)}else{const H=Math.sin((k-3.45)*7.5);c=.94+Math.abs(H)*.028,f=-.08,g=0,v=-.14,m=0,D=-2.48+H*.16,R=-.38,I=-.25,_=-2.42-H*.18,w=.44,y=-.28,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI*.5,0,0),this.heldPintBeer.visible=!1,this.heldPintFoam.scale.set(.82,.28,.82),this.heldPintFoam.position.y=-.008,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}}else if(this.state==="seated"){const k=Math.sin(e*2.1+this.idlePhase),G=Math.sin(e*.62+this.idlePhase*1.7),H=Math.max(0,Math.sin(e*.45+this.idlePhase*2.3)-.72)*2.4;c=.62+k*.008,f=-.04+k*.035,g=G*.08,m=G*.34,v=-.04+Math.sin(e*1.15+this.idlePhase)*.05-H*.14,p=Math.sin(e*.9+this.idlePhase)*.05,O=-1.35,A=1.35,M=-1.35,B=1.35,_=-.55+k*.04,y=-.7;const K=this.cheerTimer>0?Math.sin(e*14)*.35+.9:0;this.cheerTimer>0&&(this.cheerTimer-=t,f-=.08,v=-.12),D=-.8-K-H*.48,R=-.2+H*.28,I=-.9-H*.42}else if(this.state==="bartender"){const k=Math.sin(e*1.1),G=Math.sin(e*3.2);c=.92+Math.sin(e*2.4)*.01,g=k*.18,m=Math.sin(e*.75+.6)*.28,v=.04+Math.sin(e*1.9)*.04,_=-.45-G*.08,y=-.85,D=-.52+G*.15,R=-.18+Math.cos(e*3.2)*.1,I=-.92}else if(this.state==="bar_slide"){const k=Math.sin(e*22);c=.2,u=Math.PI/2-.08,f=-.14,v=-.35,_=-2.2+k*.25,w=.45,y=-.3,D=-2.2-k*.25,R=-.45,I=-.3,O=.15+k*.22,A=.25,M=.15-k*.22,B=.25}else if(this.state==="ko"||this.state==="knockdown")c=.22,u=-Math.PI/2+.08,f=.06,m=.25,_=-.35,w=.75,y=-.25,D=-.25,R=-.85,I=-.3,O=.12,M=-.08;else if(this.state==="hit")c=.89,f=-.38,g=.28,v=-.28,m=-.22,_=-.4,w=.6,D=-.35,R=-.55,y=-.5,I=-.5;else if(this.state==="grabbed")c=.96,f=.25,v=.15,_=-.9,w=.55,D=-.9,R=-.55,O=.3,M=-.2;else if(this.state==="grab")c=.88,f=.14,_=-1.45,w=.15,y=-.4,D=-1.45,R=-.15,I=-.4;else if(this.state==="punch"){const k=this.profile.role==="player",G=k?.34:.44,H=1-Math.max(0,this.stateTimer/G),K=!k&&H<.42;let q;if(k)q=Math.sin(Math.min(1,H*1.45)*Math.PI);else if(K)q=-Math.sin(H/.42*Math.PI)*.32;else{const it=(H-.42)/.58;q=Math.sin(Math.min(1,it*1.55)*Math.PI)}if(c=.88,f=.2*q,this.hasBat){const it=this.comboStep%2===1?1:-1;g=-1.15*q*it,D=-1.45*q-.55*(1-q),R=-.95*q*it,I=-.25*q-.9*(1-q),_=-1.15*q-.5*(1-q),w=.35*it}else this.comboStep===1?(g=.48*q,_=K?-.35:-1.55*q-.5*(1-q),w=K?.52:.2,y=K?-1.65:-.12*q-1.2*(1-q),D=-.8,I=-1.5):this.comboStep===2?(g=-.58*q,D=K?-.32:-1.62*q-.5*(1-q),R=K?-.56:-.2,I=K?-1.7:-.1*q-1.2*(1-q),_=-.7,y=-1.45):(g=-.95*q,D=K?-.25:-1.5*q-.4*(1-q),R=K?-.75:-.7*q,I=K?-1.7:-.35*q-1.1*(1-q),_=-.5,w=.55);O=-.25*q,M=.25*q}else if(this.state==="shove"){const k=1-Math.max(0,this.stateTimer/.34),G=Math.sin(Math.min(1,k*1.4)*Math.PI);f=.28*G,_=-1.55*G-.55*(1-G),D=-1.55*G-.55*(1-G),y=-.15*G-1.1*(1-G),I=-.15*G-1.1*(1-G)}else if(this.state==="dodge")c=.78,f=.35,_=-.5,D=-.5,O=-.4,A=.65,M=.35,B=.55;else if(this.state==="takedown_atk"){const k=Math.sin(e*16);c=.86,f=.22,g=k*.65,_=-1.45,D=-1.55,y=-.35,I=-.35}else if(this.state==="takedown_vic")c=.84,d=Math.sin(e*22)*.45,f=-.45,_=-.2,w=1.1,D=-.2,R=-1.1;else if(this.isDazed)c=.87,d=Math.sin(e*4.5)*.14,f=.22+Math.cos(e*3.8)*.08,p=Math.sin(e*5.2)*.22,m=Math.cos(e*3.1)*.18,_=-.3,w=.35,y=-.55,D=-.3,R=-.35,I=-.55;else if(l>.22){this.walkPhase+=t*(4.5+l*2.1);const k=Math.sin(this.walkPhase),G=Math.cos(this.walkPhase);c=.9+Math.abs(G)*.045,f=.12,g=-k*.16,O=k*.62,M=-k*.62,A=Math.max(.08,-G*.65+.15),B=Math.max(.08,G*.65+.15),_=-.65-k*.35,D=-.65+k*.35,y=-1.1,I=-1.1}else{const k=Math.sin(e*3.1+this.idlePhase),G=this.profile.role==="regular"&&!this.provoked;c=.91+k*.016,f=(G?.03:.08)+k*.022,g=G?Math.sin(e*.7+this.idlePhase)*.12:this.profile.role==="player"?-.14:.14,m=G?Math.sin(e*.85+this.idlePhase*1.4)*.32:Math.sin(e*1.2+this.idlePhase)*.08,v=k*.03,_=G?-.38+k*.05:-.82+k*.05,D=this.hasBat?-1.35+k*.06:G?-.44-k*.05:-.92-k*.05,R=this.hasBat?-.32:-.2,y=G?-.75:-1.35,I=this.hasBat?-.75:G?-.85:-1.42,O=-.12,M=.14,A=.16,B=.16}this.hips.position.y=_t.lerp(this.hips.position.y,c,h),this.hips.rotation.x=_t.lerp(this.hips.rotation.x,u,h),this.hips.rotation.z=_t.lerp(this.hips.rotation.z,d,h),this.torso.rotation.x=_t.lerp(this.torso.rotation.x,f,h),this.torso.rotation.y=_t.lerp(this.torso.rotation.y,g,h),this.headGroup.rotation.x=_t.lerp(this.headGroup.rotation.x,v,h),this.headGroup.rotation.y=_t.lerp(this.headGroup.rotation.y,m,h),this.headGroup.rotation.z=_t.lerp(this.headGroup.rotation.z,p,h),this.leftArm.shoulder.rotation.x=_t.lerp(this.leftArm.shoulder.rotation.x,_,h),this.leftArm.shoulder.rotation.z=_t.lerp(this.leftArm.shoulder.rotation.z,w,h),this.leftArm.elbow.rotation.x=_t.lerp(this.leftArm.elbow.rotation.x,y,h),this.rightArm.shoulder.rotation.x=_t.lerp(this.rightArm.shoulder.rotation.x,D,h),this.rightArm.shoulder.rotation.z=_t.lerp(this.rightArm.shoulder.rotation.z,R,h),this.rightArm.elbow.rotation.x=_t.lerp(this.rightArm.elbow.rotation.x,I,h),this.leftLeg.hip.rotation.x=_t.lerp(this.leftLeg.hip.rotation.x,O,h),this.leftLeg.knee.rotation.x=_t.lerp(this.leftLeg.knee.rotation.x,A,h),this.rightLeg.hip.rotation.x=_t.lerp(this.rightLeg.hip.rotation.x,M,h),this.rightLeg.knee.rotation.x=_t.lerp(this.rightLeg.knee.rotation.x,B,h)}}function Vv(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=["#ff4fa3","#ffd23f","#38e8b0","#48a8ff","#a855ff","#ff7b3b"];for(let s=180;s>0;s-=14){t.save(),t.translate(128,128),t.rotate(s*.06),t.fillStyle=e[Math.floor(s/14)%e.length],t.beginPath();for(let o=0;o<Math.PI*2;o+=.35){const a=s+Math.sin(o*5+s*.1)*9,r=Math.cos(o)*a,l=Math.sin(o)*a;o===0?t.moveTo(r,l):t.lineTo(r,l)}t.closePath(),t.fill(),t.restore()}const n=new zi(i);return n.colorSpace=$e,n}function Wv(){const i=document.createElement("canvas");i.width=128,i.height=64;const t=i.getContext("2d");t.fillStyle="#7ec96e",t.fillRect(0,0,128,64),t.strokeStyle="#2d6326",t.lineWidth=6,t.strokeRect(4,4,120,56),t.fillStyle="#24521f",t.beginPath(),t.arc(64,32,16,0,Math.PI*2),t.fill(),t.fillStyle="#e8ffe0",t.font="bold 22px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText("$",64,33),t.font="bold 12px sans-serif",t.fillText("20",18,16),t.fillText("20",110,50);const e=new zi(i);return e.colorSpace=$e,e}class Xv{constructor(t){this.scene=t,this.active=!1,this.flightTimer=0,this.flightDuration=6.8,this.dropCooldown=0,this.sparkleCooldown=0,this.direction=1,this.drops=[],this.sparkles=[],this.billGeo=new _e(.32,.16),this.billMat=new rt({map:Wv(),emissive:4040754,emissiveIntensity:.45,roughness:.45,side:Ze}),this.wingMeatGeo=new ge(.11,10,8),this.wingMeatGeo.scale(1.45,.78,.88),this.wingBoneGeo=new Tt(.022,.026,.14,6),this.wingMeatMat=new rt({color:12076566,emissive:6036741,emissiveIntensity:.35,roughness:.25}),this.wingBoneMat=new rt({color:16050904,roughness:.7}),this.sparkleGeo=new rs(.045,0),this.root=new Nt,this.root.visible=!1,this._buildFairyModel(),t.add(this.root)}_buildFairyModel(){const t=Vv(),e=new rt({color:15449504,roughness:.58}),n=new rt({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.28,roughness:.65}),s=new rt({color:9198123,roughness:.75}),o=new rt({color:16732856,emissive:16723610,emissiveIntensity:.8}),a=new rt({color:10940671,emissive:14706431,emissiveIntensity:1.15,transparent:!0,opacity:.78,roughness:.15,side:Ze});this.body=new Nt,this.root.add(this.body);const r=new C(new Tt(.11,.16,.34,12),n);r.position.y=.02,this.body.add(r),this.leftLeg=new C(new Mn(.036,.14,5,8),e),this.leftLeg.position.set(-.055,-.2,-.02),this.body.add(this.leftLeg),this.rightLeg=new C(new Mn(.036,.14,5,8),e),this.rightLeg.position.set(.055,-.2,.02),this.body.add(this.rightLeg);const l=new C(new ge(.125,16,14),e);l.position.y=.3,this.body.add(l),[[0,.36,-.04,.115],[-.1,.28,-.03,.075],[.1,.28,-.03,.075],[-.11,.18,-.05,.068],[.11,.18,-.05,.068],[0,.22,-.1,.09]].forEach(([_,w,y,D])=>{const R=new C(new ns(D,1),s);R.position.set(_,w,y),this.body.add(R)});const c=new C(new bi(.122,.018,8,18),o);c.rotation.x=Math.PI/2-.12,c.position.set(0,.35,.005),this.body.add(c);const u=new C(new ge(.028,8,8),new ye({color:16770125}));u.position.set(.09,.36,.09),this.body.add(u);const d=new rt({color:16744661,emissive:12071935,emissiveIntensity:.65,roughness:.1,metalness:.6});for(const _ of[-1,1]){const w=new C(new Tt(.034,.034,.012,12),d);w.rotation.x=Math.PI/2,w.position.set(_*.045,.3,.12),this.body.add(w)}const f=new C(new Mn(.032,.14,5,8),e);f.position.set(-.14,.1,.04),f.rotation.z=.65,this.body.add(f),this.wandArm=new Nt,this.wandArm.position.set(.13,.14,.04);const g=new C(new Mn(.032,.14,5,8),e);g.position.set(.06,.04,.04),g.rotation.z=-.85,this.wandArm.add(g);const v=new C(new Tt(.01,.01,.34,8),new rt({color:16765516,emissive:16754176,emissiveIntensity:.8}));v.position.set(.18,.18,.1),v.rotation.z=-.45,this.wandArm.add(v);const m=new C(new rs(.068,0),new ye({color:16774010}));m.position.set(.25,.32,.12),this.wandArm.add(m),this.wandStar=m,this.body.add(this.wandArm);const p=_=>{const w=new Nt;w.position.set(_*.07,.12,-.09);const y=new C(new as(.24,12),a);y.scale.set(1.2,.72,1),y.position.set(_*.22,.1,0),y.rotation.z=_*.35,w.add(y);const D=new C(new as(.16,12),a);return D.scale.set(1.05,.75,1),D.position.set(_*.15,-.1,0),D.rotation.z=_*-.25,w.add(D),this.body.add(w),w};this.leftWing=p(-1),this.rightWing=p(1),this.glowLight=new Qe(16744680,3.2,5.2,1.6),this.glowLight.position.set(0,.2,.25),this.root.add(this.glowLight)}launch(t=!0){this.active=!0,this.flightTimer=0,this.dropCooldown=.25,this.sparkleCooldown=0,this.direction=t?1:-1,this.root.visible=!0,this.root.position.set(t?-7.6:7.6,2.35,-.3)}getHeadWorldPosition(t=new S){return t.copy(this.root.position),t.y+=.62,t}_spawnDrop(t){const e=this.root.position.clone();if(e.y-=.1,t){const n=new Nt,s=new C(this.wingMeatGeo,this.wingMeatMat);n.add(s);const o=new C(this.wingBoneGeo,this.wingBoneMat);o.rotation.z=Math.PI/2,o.position.x=-.14,n.add(o),n.position.copy(e),this.scene.add(n),this.drops.push({type:"wing",mesh:n,vel:new S((Math.random()-.5)*2.2,.6+Math.random()*.8,(Math.random()-.5)*2.4),phase:Math.random()*Math.PI*2,life:16,landed:!1})}else{const n=new C(this.billGeo,this.billMat);n.position.copy(e),n.rotation.set(Math.PI/2,Math.random()*Math.PI,0),this.scene.add(n),this.drops.push({type:"money",mesh:n,vel:new S((Math.random()-.5)*2,-.3,(Math.random()-.5)*2.2),phase:Math.random()*Math.PI*2,life:16,landed:!1})}}_spawnSparkle(){const t=[16737996,16769095,6746367,8322966,13204223],e=t[Math.floor(Math.random()*t.length)],n=new C(this.sparkleGeo,new ye({color:e}));n.position.copy(this.root.position).add(new S((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),this.scene.add(n),this.sparkles.push({mesh:n,vel:new S((Math.random()-.5)*1.1,.4+Math.random()*.7,(Math.random()-.5)*1.1),life:.75+Math.random()*.35})}update(t,e,n,s){if(this.active){this.flightTimer+=t;const o=this.flightTimer/this.flightDuration;if(o>=1)this.active=!1,this.root.visible=!1;else{const a=_t.lerp(-7.6*this.direction,7.6*this.direction,o),r=2.35+Math.sin(o*Math.PI*4)*.48+Math.cos(o*Math.PI*2)*.16,l=.25+Math.sin(o*Math.PI*3)*1.85,h=this.root.position.x,c=this.root.position.z;this.root.position.set(a,r,l),this.root.rotation.y=Math.atan2(a-h,l-c),this.body.rotation.x=.28,this.body.rotation.z=Math.sin(e*5.5)*.16;const u=Math.sin(e*34)*.85;this.leftWing.rotation.y=.35+u,this.rightWing.rotation.y=-.35-u,this.wandArm.rotation.x=Math.sin(e*10)*.45,this.wandStar.rotation.y+=t*7,this.leftLeg.rotation.x=Math.sin(e*14)*.45,this.rightLeg.rotation.x=-Math.sin(e*14)*.45,this.glowLight.color.setHSL(e*.45%1,.9,.65),this.dropCooldown-=t,this.dropCooldown<=0&&o>.08&&o<.92&&(this.dropCooldown=.28,this._spawnDrop(Math.random()<.48)),this.sparkleCooldown-=t,this.sparkleCooldown<=0&&(this.sparkleCooldown=.045,this._spawnSparkle())}}for(let o=this.sparkles.length-1;o>=0;o--){const a=this.sparkles[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),a.mesh.material.dispose(),this.sparkles.splice(o,1);continue}a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*6,a.mesh.rotation.y+=t*8,a.mesh.scale.setScalar(Math.max(.05,a.life*1.4))}for(let o=this.drops.length-1;o>=0;o--){const a=this.drops[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),this.drops.splice(o,1);continue}if(a.landed)a.mesh.rotation.y+=t*1.8,a.mesh.position.y=(a.type==="money"?.06:.12)+Math.sin(e*4+a.phase)*.03;else{a.type==="money"?(a.vel.y=-.85,a.mesh.position.x+=(a.vel.x*.35+Math.sin(e*5.2+a.phase)*.65)*t,a.mesh.position.y+=a.vel.y*t,a.mesh.position.z+=(a.vel.z*.35+Math.cos(e*4.4+a.phase)*.45)*t,a.mesh.rotation.x=Math.PI/2+Math.sin(e*6+a.phase)*.55,a.mesh.rotation.z=Math.cos(e*5+a.phase)*.45):(a.vel.y-=9.5*t,a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*5,a.mesh.rotation.y+=t*6),a.mesh.position.x=_t.clamp(a.mesh.position.x,-6.3,6.3),a.mesh.position.z=_t.clamp(a.mesh.position.z,-1,3.4);const r=a.type==="money"?.04:.1;a.mesh.position.y<=r&&(a.mesh.position.y=r,a.landed=!0,a.type==="money"&&a.mesh.rotation.set(-Math.PI/2,a.mesh.rotation.y,0))}if(n&&a.mesh.position.y<1.2&&Math.hypot(n.x-a.mesh.position.x,n.z-a.mesh.position.z)<1.05){const l=a.mesh.position.clone().add(new S(0,.5,0));this.scene.remove(a.mesh),this.drops.splice(o,1),s&&s(a.type,l)}}}reset(){this.active=!1,this.root.visible=!1,this.flightTimer=0;for(const t of this.drops)this.scene.remove(t.mesh);this.drops=[];for(const t of this.sparkles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.sparkles=[]}}class qv{constructor(){this.ctx=null,this.masterGain=null,this.sfxGain=null,this.musicGain=null,this.compressor=null,this._cachedNoise=null,this._driveCurve=null,this._iosUnlocked=!1,this._visibilityBound=!1,this._punchToggle=0,this.muted=!1,this.musicTimer=null,this.beatStep=0,this.isMusicPlaying=!1}ensure(){if(!(typeof window>"u")){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-9,this.compressor.knee.value=16,this.compressor.ratio.value=6,this.compressor.attack.value=.003,this.compressor.release.value=.14,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:1,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.96,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.72,this.sfxGain.connect(this.compressor),this.musicGain.connect(this.compressor),this.compressor.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this._cachedNoise=this._createNoiseBuffer(1.5),this._driveCurve=this._makeDistortionCurve(28),this.ctx.addEventListener?.("statechange",()=>{this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}),!this._visibilityBound&&typeof document<"u"&&(this._visibilityBound=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&this.ctx&&!this.muted&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}))}this.ctx&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}}unlock(){if(this.ensure(),!this.ctx)return!1;try{if((this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{}),!this._iosUnlocked||this.ctx.state!=="running"){const t=this.ctx.createBuffer(1,1,22050),e=this.ctx.createBufferSource();e.buffer=t,e.connect(this.ctx.destination),typeof e.start=="function"?e.start(0):typeof e.noteOn=="function"&&e.noteOn(0),e.onended=()=>{e.disconnect(),this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}}return!0}catch{return!1}}toggleMute(){if(this.muted=!this.muted,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.012)}return this.muted}_createNoiseBuffer(t=1.5){const e=this.ctx.sampleRate,n=Math.max(1,Math.floor(e*t)),s=this.ctx.createBuffer(1,n,e),o=s.getChannelData(0);for(let a=0;a<n;a++)o[a]=Math.random()*2-1;return s}_makeDistortionCurve(t=24){const n=new Float32Array(256),s=Math.PI/180;for(let o=0;o<256;o++){const a=o*2/256-1;n[o]=(3+t)*a*20*s/(Math.PI+t*Math.abs(a))}return n}_noiseBuffer(t=.25){return this._cachedNoise&&t<=this._cachedNoise.duration?this._cachedNoise:this._createNoiseBuffer(t)}_spawnNoise(t,e){const n=this._noiseBuffer(t),s=this.ctx.createBufferSource();s.buffer=n;const o=Math.max(0,n.duration-t-.02),a=o>0?Math.random()*o:0;return s.start(e,a,t),s}_sfxOut(){return this.sfxGain||this.ctx.destination}_musicOut(){return this.musicGain||this.ctx.destination}playWhoosh(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=t?.19:.14,s=.92+Math.random()*.16,o=this._spawnNoise(n,e),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime((t?760:980)*s,e),a.frequency.exponentialRampToValueAtTime((t?210:280)*s,e+n*.88),a.Q.value=t?1.3:1.7;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,e),r.gain.linearRampToValueAtTime(t?.24:.17,e+.03),r.gain.exponentialRampToValueAtTime(.001,e+n),o.connect(a).connect(r).connect(this._sfxOut())}playDodgeWhoosh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.18,t),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(420,t),s.frequency.exponentialRampToValueAtTime(1650,t+.055),s.frequency.exponentialRampToValueAtTime(340,t+.17),s.Q.value=1.9;const o=this.ctx.createGain();o.gain.setValueAtTime(.01,t),o.gain.linearRampToValueAtTime(.24,t+.04),o.gain.exponentialRampToValueAtTime(.001,t+.175),n.connect(s).connect(o).connect(e);const a=this._spawnNoise(.06,t+.015),r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2400,t+.015);const l=this.ctx.createGain();l.gain.setValueAtTime(.08,t+.015),l.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(l).connect(e)}playPunch(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut(),s=.95+Math.random()*.1;let o=1;if(t===!0||t===3||t==="haymaker"||t==="heavy"?o=3:t===2||t==="cross"?o=2:t===1||t==="jab"?o=1:(this._punchToggle=(this._punchToggle+1)%2,o=this._punchToggle===0?1:2),o===3){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(160*s,e),u.frequency.exponentialRampToValueAtTime(28,e+.28);const d=this.ctx.createGain();d.gain.setValueAtTime(.76,e),d.gain.exponentialRampToValueAtTime(.001,e+.31),u.connect(d).connect(n),u.start(e),u.stop(e+.33);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(240*s,e),f.frequency.exponentialRampToValueAtTime(48,e+.18);const g=this.ctx.createWaveShaper();g.curve=this._driveCurve;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(720,e);const m=this.ctx.createGain();m.gain.setValueAtTime(.45,e),m.gain.exponentialRampToValueAtTime(.001,e+.2),f.connect(g).connect(v).connect(m).connect(n),f.start(e),f.stop(e+.22);const p=this._spawnNoise(.16,e),_=this.ctx.createBiquadFilter();_.type="lowpass",_.frequency.setValueAtTime(3200,e),_.frequency.exponentialRampToValueAtTime(280,e+.15);const w=this.ctx.createGain();w.gain.setValueAtTime(.52,e),w.gain.exponentialRampToValueAtTime(.001,e+.155),p.connect(_).connect(w).connect(n);return}if(o===2){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(178*s,e),u.frequency.exponentialRampToValueAtTime(40,e+.16);const d=this.ctx.createGain();d.gain.setValueAtTime(.52,e),d.gain.exponentialRampToValueAtTime(.001,e+.175),u.connect(d).connect(n),u.start(e),u.stop(e+.19);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(310*s,e),f.frequency.exponentialRampToValueAtTime(84,e+.085);const g=this.ctx.createGain();g.gain.setValueAtTime(.28,e),g.gain.exponentialRampToValueAtTime(.001,e+.095),f.connect(g).connect(n),f.start(e),f.stop(e+.1);const v=this._spawnNoise(.12,e),m=this.ctx.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(2400,e),m.frequency.exponentialRampToValueAtTime(360,e+.11);const p=this.ctx.createGain();p.gain.setValueAtTime(.34,e),p.gain.exponentialRampToValueAtTime(.001,e+.115),v.connect(m).connect(p).connect(n);return}const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(208*s,e),a.frequency.exponentialRampToValueAtTime(54,e+.11);const r=this.ctx.createGain();r.gain.setValueAtTime(.42,e),r.gain.exponentialRampToValueAtTime(.001,e+.125),a.connect(r).connect(n),a.start(e),a.stop(e+.13);const l=this._spawnNoise(.085,e),h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1950*s,e),h.frequency.exponentialRampToValueAtTime(520,e+.08),h.Q.value=1.1;const c=this.ctx.createGain();c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+.08),l.connect(h).connect(c).connect(n)}playComboMilestone(t=3){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut();let s=329.63;t>=12?s=493.88:t>=8?s=440:t>=5&&(s=392);const o=t>=8?[s,s*1.25,s*1.5,s*2]:[s,s*1.5,s*2];o.forEach((a,r)=>{const l=e+r*.032,h=this.ctx.createOscillator();h.type=r===0?"sawtooth":"triangle",h.frequency.setValueAtTime(a,l);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2800,l),c.frequency.exponentialRampToValueAtTime(900,l+.28);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,l),u.gain.linearRampToValueAtTime(r===o.length-1?.14:.11,l+.015),u.gain.exponentialRampToValueAtTime(.001,l+.34),h.connect(c).connect(u).connect(n),h.start(l),h.stop(l+.36)})}playFairyChime(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[523.25,659.25,783.99,987.77,1046.5,1318.5,1567.98,2093].forEach((s,o)=>{const a=t+o*.055,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(s,a);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.15,a+.015),l.gain.exponentialRampToValueAtTime(.001,a+.42),r.connect(l).connect(e),r.start(a),r.stop(a+.45)})}playCashPickup(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[1174.66,1567.98].forEach((n,s)=>{const o=t+s*.06,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.16,o),r.gain.exponentialRampToValueAtTime(.001,o+.22),a.connect(r).connect(e),a.start(o),a.stop(o+.24)})}playTableScrape(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.9+Math.random()*.2,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(118*n,t),s.frequency.linearRampToValueAtTime(86*n,t+.12),s.frequency.linearRampToValueAtTime(132*n,t+.24);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(340,t),o.Q.value=3.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,t),a.gain.linearRampToValueAtTime(.22,t+.04),a.gain.exponentialRampToValueAtTime(.001,t+.26),s.connect(o).connect(a).connect(e),s.start(t),s.stop(t+.28);const r=this._spawnNoise(.26,t),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(680*n,t),l.frequency.linearRampToValueAtTime(1020*n,t+.14),l.frequency.linearRampToValueAtTime(480*n,t+.25),l.Q.value=2;const h=this.ctx.createGain();h.gain.setValueAtTime(.01,t),h.gain.linearRampToValueAtTime(.18,t+.035),h.gain.exponentialRampToValueAtTime(.001,t+.25),r.connect(l).connect(h).connect(e)}playButtonTap(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(760,t),n.frequency.exponentialRampToValueAtTime(380,t+.038);const s=this.ctx.createGain();s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.042),n.connect(s).connect(e),n.start(t),n.stop(t+.048)}playWoodSlam(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(148,t),n.frequency.exponentialRampToValueAtTime(34,t+.27);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(460,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.62,t),o.gain.exponentialRampToValueAtTime(.001,t+.29),n.connect(s).connect(o).connect(e),n.start(t),n.stop(t+.31);const a=this._spawnNoise(.19,t),r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1200,t),r.Q.value=.9;const l=this.ctx.createGain();l.gain.setValueAtTime(.38,t),l.gain.exponentialRampToValueAtTime(.001,t+.185),a.connect(r).connect(l).connect(e)}playBatCrack(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.96+Math.random()*.08,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(560*n,t),s.frequency.exponentialRampToValueAtTime(140,t+.095);const o=this.ctx.createGain();o.gain.setValueAtTime(.7,t),o.gain.exponentialRampToValueAtTime(.001,t+.145),s.connect(o).connect(e),s.start(t),s.stop(t+.16);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(1320*n,t),a.frequency.exponentialRampToValueAtTime(640,t+.065);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(e),a.start(t),a.stop(t+.085);const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(135,t),l.frequency.exponentialRampToValueAtTime(36,t+.18);const h=this.ctx.createGain();h.gain.setValueAtTime(.45,t),h.gain.exponentialRampToValueAtTime(.001,t+.19),l.connect(h).connect(e),l.start(t),l.stop(t+.2);const c=this._spawnNoise(.09,t),u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(2100,t),u.Q.value=1.9;const d=this.ctx.createGain();d.gain.setValueAtTime(.58,t),d.gain.exponentialRampToValueAtTime(.001,t+.085),c.connect(u).connect(d).connect(e)}playGlassCrash(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[2450,3180,4280,5620,3890].forEach((r,l)=>{const h=t+l*.015,c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(r+Math.random()*220,h);const u=this.ctx.createGain();u.gain.setValueAtTime(.085,h),u.gain.exponentialRampToValueAtTime(.001,t+.22+l*.03),c.connect(u).connect(e),c.start(h),c.stop(t+.32)});const s=this._spawnNoise(.16,t),o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(3800,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.15,t),a.gain.exponentialRampToValueAtTime(.001,t+.155),s.connect(o).connect(a).connect(e)}playBeerSpray(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.46,t),s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(2200,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.25,t),o.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(s).connect(o).connect(e)}playRecordScratch(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(640,t),n.frequency.exponentialRampToValueAtTime(110,t+.16),n.frequency.exponentialRampToValueAtTime(790,t+.24),n.frequency.exponentialRampToValueAtTime(88,t+.38);const s=this.ctx.createGain();s.gain.setValueAtTime(.23,t),s.gain.exponentialRampToValueAtTime(.001,t+.4),n.connect(s).connect(e),n.start(t),n.stop(t+.42);const o=this._spawnNoise(.35,t),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1800,t),a.Q.value=2.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(a).connect(r).connect(e)}playPintDrink(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[330,440,587,660].forEach((n,s)=>{const o=t+s*.07,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.17,o),r.gain.exponentialRampToValueAtTime(.001,o+.18),a.connect(r).connect(e),a.start(o),a.stop(o+.2)})}playChugCelebration(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();for(let r=0;r<5;r++){const l=t+.55+r*.34,h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(160,l),h.frequency.exponentialRampToValueAtTime(340,l+.12),h.frequency.exponentialRampToValueAtTime(140,l+.22);const c=this.ctx.createGain();c.gain.setValueAtTime(.01,l),c.gain.linearRampToValueAtTime(.29,l+.06),c.gain.exponentialRampToValueAtTime(.001,l+.24),h.connect(c).connect(e),h.start(l),h.stop(l+.26)}const n=t+2.45,s=this._spawnNoise(.55,n),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1100,n),o.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,n),a.gain.linearRampToValueAtTime(.22,n+.08),a.gain.exponentialRampToValueAtTime(.001,n+.54),s.connect(o).connect(a).connect(e),[220,277.18,329.63,440].forEach(r=>{const l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createGain();h.gain.setValueAtTime(.12,n),h.gain.exponentialRampToValueAtTime(.001,n+1.15),l.connect(h).connect(e),l.start(n),l.stop(n+1.2)})}playCrowdOoh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[215,272,328,392].forEach((n,s)=>{const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(n*(1.14+s*.015),t),o.frequency.exponentialRampToValueAtTime(n*.86,t+.44);const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=640+s*70,a.Q.value=2.4;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,t),r.gain.linearRampToValueAtTime(.075,t+.06),r.gain.exponentialRampToValueAtTime(.001,t+.47),o.connect(a).connect(r).connect(e),o.start(t),o.stop(t+.5)})}playKO(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(26,t+.65);const s=this.ctx.createGain();s.gain.setValueAtTime(.75,t),s.gain.exponentialRampToValueAtTime(.001,t+.72),n.connect(s).connect(e),n.start(t),n.stop(t+.75),[880,1318.5,2112].forEach((l,h)=>{const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,t+.03);const u=this.ctx.createGain();u.gain.setValueAtTime(h===0?.16:.07,t+.03),u.gain.exponentialRampToValueAtTime(.001,t+.82),c.connect(u).connect(e),c.start(t+.03),c.stop(t+.85)});const o=this._spawnNoise(.28,t),a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1600,t),a.frequency.exponentialRampToValueAtTime(140,t+.27);const r=this.ctx.createGain();r.gain.setValueAtTime(.32,t),r.gain.exponentialRampToValueAtTime(.001,t+.27),o.connect(a).connect(r).connect(e)}_playGuitarStab(t,e,n=.26,s=.075){const o=this._musicOut(),a=this.ctx.createWaveShaper();a.curve=this._driveCurve;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1150,e),r.Q.value=.85;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(s,e+.012),l.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(r).connect(l).connect(o),t.forEach(h=>{const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(h,e),c.connect(a),c.start(e),c.stop(e+n+.02)})}startJukebox(){if(this.isMusicPlaying)return;this.isMusicPlaying=!0;const t=[82.41,82.41,98,103.83,123.47,110,98,82.41,82.41,82.41,123.47,138.59,146.83,138.59,123.47,98,110,110,130.81,138.59,164.81,146.83,130.81,110,123.47,123.47,146.83,123.47,110,98,92.5,82.41],e={0:{freqs:[164.81,246.94,329.63],dur:.28,gain:.072},6:{freqs:[196,293.66],dur:.16,gain:.055},8:{freqs:[164.81,246.94,329.63],dur:.24,gain:.068},13:{freqs:[293.66,392],dur:.15,gain:.05},16:{freqs:[220,329.63,440],dur:.3,gain:.072},22:{freqs:[196,293.66],dur:.16,gain:.055},24:{freqs:[246.94,369.99],dur:.24,gain:.07},28:{freqs:[220,329.63],dur:.2,gain:.065},30:{freqs:[196,246.94],dur:.15,gain:.055}};this.musicTimer=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime,s=this.beatStep%32,o=s%8;this.beatStep++;const a=this._musicOut(),r=t[s],l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(r,n);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(o===0?520:380,n),c.frequency.exponentialRampToValueAtTime(160,n+.19);const u=this.ctx.createGain();if(u.gain.setValueAtTime(o===0?.11:.085,n),u.gain.exponentialRampToValueAtTime(.001,n+.21),l.connect(u),h.connect(c).connect(u),u.connect(a),l.start(n),h.start(n),l.stop(n+.22),h.stop(n+.22),o===0||o===4||s%16===11){const w=this.ctx.createOscillator();w.type="sine",w.frequency.setValueAtTime(125,n),w.frequency.exponentialRampToValueAtTime(36,n+.1);const y=this.ctx.createGain();y.gain.setValueAtTime(o===0?.18:.14,n),y.gain.exponentialRampToValueAtTime(.001,n+.12),w.connect(y).connect(a),w.start(n),w.stop(n+.13)}if(o===2||o===6){const w=this._spawnNoise(.11,n),y=this.ctx.createBiquadFilter();y.type="bandpass",y.frequency.setValueAtTime(1650,n),y.Q.value=.9;const D=this.ctx.createGain();D.gain.setValueAtTime(.085,n),D.gain.exponentialRampToValueAtTime(.001,n+.105),w.connect(y).connect(D).connect(a);const R=this.ctx.createOscillator();R.type="triangle",R.frequency.setValueAtTime(195,n),R.frequency.exponentialRampToValueAtTime(95,n+.06);const I=this.ctx.createGain();I.gain.setValueAtTime(.075,n),I.gain.exponentialRampToValueAtTime(.001,n+.065),R.connect(I).connect(a),R.start(n),R.stop(n+.07)}const d=s===15||s===31,f=d?.17:.045,g=this._spawnNoise(f,n),v=this.ctx.createBiquadFilter();v.type="highpass",v.frequency.setValueAtTime(d?5800:7200,n);const m=this.ctx.createGain(),p=d?.045:o%2===0?.036:.022;m.gain.setValueAtTime(p,n),m.gain.exponentialRampToValueAtTime(.001,n+f),g.connect(v).connect(m).connect(a);const _=e[s];_&&(o===0||Math.random()<.78)&&this._playGuitarStab(_.freqs,n,_.dur,_.gain)},215)}stopJukebox(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null),this.isMusicPlaying=!1}playElectricZap(){if(this.ensure(),!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.sfxGain,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(1450,t),n.frequency.exponentialRampToValueAtTime(180,t+.08),n.frequency.setValueAtTime(980,t+.09),n.frequency.exponentialRampToValueAtTime(110,t+.22);const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1800,t),s.Q.value=1.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(s).connect(o).connect(e),n.start(t),n.stop(t+.25);const a=this._spawnNoise(.18,t),r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2800,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.22,t),l.gain.exponentialRampToValueAtTime(.001,t+.18),a.connect(r).connect(l).connect(e)}playJukeboxSmash(){if(this.playRecordScratch(),this.playGlassCrash(),this.playElectricZap(),this.ctx&&this.musicGain&&!this.muted){const t=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(t),this.musicGain.gain.setValueAtTime(.06,t),this.musicGain.gain.setValueAtTime(.06,t+1.45),this.musicGain.gain.linearRampToValueAtTime(.72,t+2.4)}}playPoliceSiren(){if(this.ensure(),!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.sfxGain;for(let n=0;n<3;n++){const s=t+n*.62,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(660,s),o.frequency.linearRampToValueAtTime(1180,s+.31),o.frequency.linearRampToValueAtTime(640,s+.6);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(2200,s);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,s),r.gain.linearRampToValueAtTime(.16,s+.05),r.gain.setValueAtTime(.15,s+.52),r.gain.exponentialRampToValueAtTime(.001,s+.61),o.connect(a).connect(r).connect(e),o.start(s),o.stop(s+.62)}}}const Yv=180,Kv=3,$v=12,Zv=36,Dh=[15254670,13210197,11037748,15980972],ca=[14207670,12759450,15261648],Uh=[16777215,14743039,12118271],Bh=[16769126,16760366,16777215,16751398];class Jv{constructor(t){this.scene=t,this.particles=[],this.flashes=[],this.sparkGeo=new Et(.048,.048,.14),this.foamGeo=new ge(.055,6,5),this.ringGeo=new wi(.1,.24,20),this.splinterGeo=new Et(.036,.016,.19),this.dustGeo=new Ol(.085,0),this.starGeo=new rs(.09,0),this.sweatGeo=new Et(.026,.026,.095),this._geosByType={spark:this.sparkGeo,foam:this.foamGeo,splinter:this.splinterGeo,star:this.starGeo,sweat:this.sweatGeo},this._matCache=new Map,this._meshPools={spark:[],foam:[],splinter:[],star:[],sweat:[]},this._lightPool=[];for(let e=0;e<Kv;e++){const n=new Qe(16777215,0,4.2);n.position.set(0,-20,0),this.scene.add(n),this._lightPool.push({light:n,life:0,maxLife:.18,peakIntensity:0})}this._ringPool=[];for(let e=0;e<$v;e++){const n=new ye({color:16764764,transparent:!0,opacity:0,side:Ze,depthWrite:!1}),s=new C(this.ringGeo,n);s.visible=!1,this.scene.add(s),this._ringPool.push({mesh:s,mat:n,life:0,maxLife:.2,delay:0,startScale:.8,endScale:5,startOpacity:.92})}this._dustPool=[];for(let e=0;e<Zv;e++){const n=new ye({color:ca[e%ca.length],transparent:!0,opacity:0,depthWrite:!1}),s=new C(this.dustGeo,n);s.visible=!1,this.scene.add(s),this._dustPool.push({mesh:s,mat:n,vel:new S,life:0,maxLife:.45,startScale:.65,endScale:2.6,startOpacity:.52,rotSpeed:0})}this._tmpPos=new S,this._tmpDir=new S,this._tmpLook=new S}_getMat(t){let e=this._matCache.get(t);return e||(e=new ye({color:t}),this._matCache.set(t,e)),e}_acquireMesh(t,e){const n=this._meshPools[t],s=this._getMat(e);if(n.length>0){const a=n.pop();return a.material=s,a.visible=!0,a.scale.set(1,1,1),a.rotation.set(0,0,0),a}const o=new C(this._geosByType[t],s);return this.scene.add(o),o}_releaseParticle(t){const e=this.particles[t];e.mesh.visible=!1,this._meshPools[e.type].push(e.mesh);const n=this.particles.length-1;t!==n&&(this.particles[t]=this.particles[n]),this.particles.pop()}_pushParticle(t){this.particles.length>=Yv&&this._releaseParticle(0),this.particles.push(t)}_spawnLight(t,e,n=6.5,s=3.8,o=.18){let a=this._lightPool[0];for(let r=0;r<this._lightPool.length;r++){if(this._lightPool[r].life<=0){a=this._lightPool[r];break}this._lightPool[r].life<a.life&&(a=this._lightPool[r])}a.light.position.set(t.x,t.y,t.z),a.light.color.setHex(e),a.light.distance=s,a.light.intensity=n,a.peakIntensity=n,a.life=o,a.maxLife=o}_spawnRing(t,e,n=.18,s=5.2,o=.85,a=.92,r=0){let l=this._ringPool[0];for(let h=0;h<this._ringPool.length;h++){if(this._ringPool[h].life<=0){l=this._ringPool[h];break}this._ringPool[h].life<l.life&&(l=this._ringPool[h])}l.mesh.position.set(t.x,t.y,t.z),l.mesh.scale.setScalar(o),l.mat.color.setHex(e),l.mat.opacity=r>0?0:a,l.mesh.visible=r<=0,l.life=n,l.maxLife=n,l.delay=r,l.startScale=o,l.endScale=s,l.startOpacity=a}spawnHitBurst(t,e=16764764,n=14,s=4.6){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,e,6.5,3.8,.18),this._spawnRing(this._tmpPos,e,.18,5.2,.85,.92,0);for(let o=0;o<n;o++){const a=o%3===0?16777215:e,r=this._acquireMesh("spark",a);r.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.8+.15,Math.random()-.5).normalize();const l=s*(.5+Math.random()*.85),h=this._tmpDir.x*l,c=this._tmpDir.y*l,u=this._tmpDir.z*l;this._tmpLook.set(this._tmpPos.x+h,this._tmpPos.y+c,this._tmpPos.z+u),r.lookAt(this._tmpLook);const d=.32+Math.random()*.22;this._pushParticle({type:"spark",mesh:r,vx:h,vy:c,vz:u,rx:0,ry:0,rz:0,life:d,maxLife:d,gravity:11,drag:1.5,bounce:0,alignVel:!0,baseScale:1})}}}spawnBeerSpray(t,e=24){if(t){this._tmpPos.set(t.x,t.y,t.z);for(let n=0;n<e;n++){const s=n%2===0?16775388:16041038,o=this._acquireMesh("foam",s);o.position.copy(this._tmpPos);const a=(Math.random()-.5)*4.2,r=1.8+Math.random()*3.4,l=(Math.random()-.2)*4.2,h=.55+Math.random()*.35;this._pushParticle({type:"foam",mesh:o,vx:a,vy:r,vz:l,rx:0,ry:0,rz:0,life:h,maxLife:h,gravity:9.5,drag:.6,bounce:.25,alignVel:!1,baseScale:.8+Math.random()*.55})}}}spawnGlassShards(t,e=13204264,n=20){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16771235,4.2,3,.14),this._spawnRing(this._tmpPos,16774351,.14,3.6,.75,.85,0);const s=[e,16774614,14218751,e];for(let o=0;o<n;o++){const a=s[o%s.length],r=this._acquireMesh("splinter",a);r.position.set(this._tmpPos.x+(Math.random()-.5)*.16,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.16),r.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const l=Math.random()*Math.PI*2,h=2.2+Math.random()*4.8,c=.65+Math.random()*.4;this._pushParticle({type:"splinter",mesh:r,vx:Math.cos(l)*h,vy:1.8+Math.random()*3.5,vz:Math.sin(l)*h,rx:(Math.random()-.5)*22,ry:(Math.random()-.5)*22,rz:(Math.random()-.5)*22,life:c,maxLife:c,gravity:13.5,drag:.45,bounce:.42,alignVel:!1,baseScale:.55+Math.random()*.55})}}spawnWoodSplinters(t,e=14){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765565,4.5,3.2,.14);for(let n=0;n<e;n++){const s=Dh[n%Dh.length],o=this._acquireMesh("splinter",s);o.position.set(this._tmpPos.x+(Math.random()-.5)*.18,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.18),o.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const a=Math.random()*Math.PI*2,r=2.4+Math.random()*4.2,l=Math.cos(a)*r,h=2+Math.random()*3.8,c=Math.sin(a)*r,u=.52+Math.random()*.36;this._pushParticle({type:"splinter",mesh:o,vx:l,vy:h,vz:c,rx:(Math.random()-.5)*18,ry:(Math.random()-.5)*18,rz:(Math.random()-.5)*18,life:u,maxLife:u,gravity:13.5,drag:.8,bounce:.38,alignVel:!1,baseScale:.75+Math.random()*.7})}}}spawnDustPuff(t,e=10){if(!t)return;const n=Math.max(.08,t.y);for(let s=0;s<e;s++){let o=this._dustPool[0];for(let h=0;h<this._dustPool.length;h++){if(this._dustPool[h].life<=0){o=this._dustPool[h];break}this._dustPool[h].life<o.life&&(o=this._dustPool[h])}const a=Math.random()*Math.PI*2,r=.08+Math.random()*.25,l=.9+Math.random()*1.9;o.mesh.position.set(t.x+Math.cos(a)*r,n+Math.random()*.12,t.z+Math.sin(a)*r),o.mesh.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),o.vel.set(Math.cos(a)*l,.45+Math.random()*.85,Math.sin(a)*l),o.mat.color.setHex(ca[s%ca.length]),o.startScale=.55+Math.random()*.45,o.endScale=o.startScale*(2.4+Math.random()*1.1),o.startOpacity=.46+Math.random()*.14,o.mat.opacity=o.startOpacity,o.mesh.scale.setScalar(o.startScale),o.mesh.visible=!0,o.maxLife=.36+Math.random()*.24,o.life=o.maxLife,o.rotSpeed=(Math.random()-.5)*3.5}}spawnKoBurst(t){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765517,10.5,5.8,.36),this._spawnRing(this._tmpPos,16777215,.22,6.2,.9,.98,0),this._spawnRing(this._tmpPos,16762939,.36,9.2,.7,.92,.055);const e=14;for(let n=0;n<e;n++){const s=Bh[n%Bh.length],o=this._acquireMesh("star",s);o.position.copy(this._tmpPos);const a=n/e*Math.PI*2+(Math.random()-.5)*.28,r=.25+Math.random()*.7,l=4.2+Math.random()*3.4,h=Math.cos(a)*l,c=r*l,u=Math.sin(a)*l,d=.62+Math.random()*.28;this._pushParticle({type:"star",mesh:o,vx:h,vy:c,vz:u,rx:(Math.random()-.5)*12,ry:(Math.random()-.5)*14,rz:(Math.random()-.5)*12,life:d,maxLife:d,gravity:7.5,drag:1.3,bounce:0,alignVel:!1,baseScale:.95+Math.random()*.55})}for(let n=0;n<20;n++){const s=n%3===0?16777215:16766034,o=this._acquireMesh("spark",s);o.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).normalize();const a=5.5+Math.random()*4.5,r=this._tmpDir.x*a,l=this._tmpDir.y*a,h=this._tmpDir.z*a;this._tmpLook.set(this._tmpPos.x+r,this._tmpPos.y+l,this._tmpPos.z+h),o.lookAt(this._tmpLook);const c=.42+Math.random()*.24;this._pushParticle({type:"spark",mesh:o,vx:r,vy:l,vz:h,rx:0,ry:0,rz:0,life:c,maxLife:c,gravity:10.5,drag:1.6,bounce:0,alignVel:!0,baseScale:1.25})}this._tmpLook.set(this._tmpPos.x,.1,this._tmpPos.z),this.spawnDustPuff(this._tmpLook,8)}spawnSweatSplash(t,e=null,n=10){if(!t)return;this._tmpPos.set(t.x,t.y,t.z);let s=0,o=0;if(e){const a=Math.hypot(e.x||0,e.z||0)||1;s=(e.x||0)/a,o=(e.z||0)/a}else{const a=Math.random()*Math.PI*2;s=Math.cos(a),o=Math.sin(a)}for(let a=0;a<n;a++){const r=Uh[a%Uh.length],l=this._acquireMesh("sweat",r);l.position.copy(this._tmpPos);const h=.65,c=2.8+Math.random()*3.2,u=(s+(Math.random()-.5)*h)*c,d=1.6+Math.random()*2.5,f=(o+(Math.random()-.5)*h)*c;this._tmpLook.set(this._tmpPos.x+u,this._tmpPos.y+d,this._tmpPos.z+f),l.lookAt(this._tmpLook);const g=.28+Math.random()*.2;this._pushParticle({type:"sweat",mesh:l,vx:u,vy:d,vz:f,rx:0,ry:0,rz:0,life:g,maxLife:g,gravity:13.5,drag:1.2,bounce:0,alignVel:!0,baseScale:.85+Math.random()*.45})}}update(t,e){for(let n=this.particles.length-1;n>=0;n--){const s=this.particles[n];if(s.life-=t,s.life<=0){this._releaseParticle(n);continue}const o=Math.max(0,1-s.drag*t);s.vx*=o,s.vz*=o,s.vy-=s.gravity*t;const a=s.mesh.position;a.x+=s.vx*t,a.y+=s.vy*t,a.z+=s.vz*t,s.bounce>0&&a.y<.025&&(a.y=.025,s.vy=Math.abs(s.vy)*s.bounce,s.vx*=.68,s.vz*=.68,s.rx*=.5,s.ry*=.5,s.rz*=.5),s.alignVel?(this._tmpLook.set(a.x+s.vx,a.y+s.vy,a.z+s.vz),s.mesh.lookAt(this._tmpLook)):(s.rx!==0||s.ry!==0||s.rz!==0)&&(s.mesh.rotation.x+=s.rx*t,s.mesh.rotation.y+=s.ry*t,s.mesh.rotation.z+=s.rz*t);const r=s.life/s.maxLife,l=Math.max(.05,Math.min(1,r*1.45))*s.baseScale;s.mesh.scale.setScalar(l)}for(let n=0;n<this._lightPool.length;n++){const s=this._lightPool[n];if(!(s.life<=0))if(s.life-=t,s.life<=0)s.life=0,s.light.intensity=0;else{const o=s.life/s.maxLife;s.light.intensity=s.peakIntensity*o*o}}for(let n=0;n<this._ringPool.length;n++){const s=this._ringPool[n];if(s.life<=0)continue;if(s.delay>0){s.delay-=t,s.delay<=0&&(s.mesh.visible=!0,s.mat.opacity=s.startOpacity);continue}if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=1-s.life/s.maxLife,a=1-(1-o)*(1-o);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*a),s.mat.opacity=s.startOpacity*(1-o),e&&s.mesh.lookAt(e.position)}for(let n=0;n<this._dustPool.length;n++){const s=this._dustPool[n];if(s.life<=0)continue;if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=Math.max(0,1-3.2*t);s.vel.x*=o,s.vel.z*=o,s.vel.y=s.vel.y*Math.max(0,1-2*t)+.25*t,s.mesh.position.addScaledVector(s.vel,t),s.mesh.rotation.y+=s.rotSpeed*t;const a=1-s.life/s.maxLife,r=1-(1-a)*(1-a);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*r),s.mat.opacity=s.startOpacity*(1-a)*(1-a)}}spawnElectricSparks(t,e=18){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,5431551,9.5,5.2,.24),this._spawnRing(this._tmpPos,5431551,.24,6.2,.7,.92,0);const n=[7136767,16777215,16764749,3716863];for(let s=0;s<e;s++){const o=this._acquireMesh("spark",n[s%n.length]);o.position.copy(this._tmpPos),this._tmpDir.set(Math.random()*.9+.15,Math.random()*.95+.1,(Math.random()-.5)*1.4).normalize();const a=3.2+Math.random()*5.4,r=this._tmpDir.x*a,l=this._tmpDir.y*a,h=this._tmpDir.z*a,c=.26+Math.random()*.28;this._pushParticle({type:"spark",mesh:o,vx:r,vy:l,vz:h,rx:0,ry:0,rz:0,life:c,maxLife:c,gravity:13.5,drag:1.4,bounce:.45,alignVel:!0,baseScale:1.25})}this.spawnDustPuff(this._tmpPos,Math.min(8,Math.ceil(e*.45)))}}const Nh={light:14,heavy:[24,18,42],bat:[32,16,56],ko:[45,25,35,25,92],dodge:10,chug:[20,60,20,60,20,60,50],shove:[18,12,22],milestone:[16,20,28],tap:8};function be(i="light"){if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;const t=Nh[i]??Nh.light;try{return!!navigator.vibrate(t)}catch{return!1}}const jv=[3,5,8,12];function Qv(i){return!Number.isFinite(i)||i<3?!1:jv.includes(i)?!0:i>12&&(i-12)%4===0}function zu(i){return!Number.isFinite(i)||i<3?null:i>=12?{label:"ICE & FUEL LEGEND!",color:"#ff5e3a"}:i>=8?{label:"BAR CLEARING!",color:"#ffae33"}:i>=5?{label:"KIRKWOOD HEAT",color:"#52d1ff"}:{label:"WARMING UP",color:"#ffd966"}}const Oh=new WeakMap;function ki(i,t=""){if(!Array.isArray(i)||i.length===0)return t;if(i.length===1)return i[0]??t;const e=Oh.get(i);let n=Math.floor(Math.random()*i.length);return n===e&&(n=(n+1+Math.floor(Math.random()*(i.length-1)))%i.length),Oh.set(i,n),i[n]??t}const t2="",kh="ice_and_fuel_high_scores_v2",Hu="ice_and_fuel_last_initials_v1",e2=45e3,n2=18e3;function Xs(i,t="WAL"){return String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||String(t||"WAL").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||"WAL"}function i2(i="WAL"){try{const t=localStorage.getItem(Hu);if(t)return Xs(t,i)}catch{}return Xs(i,"WAL")}function s2(i){try{localStorage.setItem(Hu,Xs(i))}catch{}}function o2(i){return(i||"").trim().replace(/\/+$/,"")}function a2(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}class r2{constructor(){this.dbUrl=o2(t2),this.isGlobal=!!this.dbUrl,this.sessionId=a2(),this.onlineCount=1,this.scores=this._loadLocalScores(),this.listeners=new Set,this._timer=null,this._currentFighter="WALLA"}subscribe(t){return this.listeners.add(t),t(this.getSnapshot()),()=>this.listeners.delete(t)}getSnapshot(){return{isGlobal:this.isGlobal,onlineCount:this.onlineCount,scores:this.scores}}_emit(){const t=this.getSnapshot();this.listeners.forEach(e=>e(t))}_loadLocalScores(){try{const t=localStorage.getItem(kh);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch{return[]}}_saveLocalScores(t){try{localStorage.setItem(kh,JSON.stringify(t.slice(0,12)))}catch{}}_sortScores(t){return[...t].sort((e,n)=>(n.score??n.barTab??0)-(e.score??e.barTab??0)||(n.maxCombo||0)-(e.maxCombo||0)).slice(0,10)}startPresence(t="WALLA"){if(this._currentFighter=t,!this.isGlobal){this.onlineCount=1,this._emit();return}const e=async()=>{try{await fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({ts:Date.now(),fighter:this._currentFighter})});const n=await fetch(`${this.dbUrl}/presence.json`);if(n.ok){const s=await n.json(),o=Date.now();let a=0;if(s&&typeof s=="object")for(const r of Object.values(s))r&&typeof r.ts=="number"&&o-r.ts<e2&&(a+=1);this.onlineCount=Math.max(1,a)}}catch{}await this.refreshScores()};e(),this._timer&&clearInterval(this._timer),this._timer=setInterval(e,n2),window.addEventListener("beforeunload",()=>{try{fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"DELETE",keepalive:!0})}catch{}})}setFighter(t){this._currentFighter=t||"WALLA"}async refreshScores(){if(!this.isGlobal)return this.scores=this._sortScores(this._loadLocalScores()),this._emit(),this.scores;try{const t=await fetch(`${this.dbUrl}/scores.json`);if(t.ok){const e=await t.json(),n=e&&typeof e=="object"?Object.values(e):[];this.scores=this._sortScores(n)}}catch{}return this._emit(),this.scores}async submitScore({initials:t,fighter:e,score:n,barTab:s,maxCombo:o,takedownCount:a,level:r=1,won:l}){const h=Xs(t,e||"WAL");s2(h);const c=Math.max(0,Math.round(Number(n??s)||0)),u={initials:h,fighter:String(e||"WALLA").slice(0,18),score:c,barTab:Math.max(0,Math.round(Number(s)||0)),maxCombo:Number(o)||0,takedownCount:Number(a)||0,level:Number(r)||1,won:!!l,ts:Date.now()},d=this._sortScores([...this._loadLocalScores(),u]);if(this._saveLocalScores(d),this.isGlobal)try{return await fetch(`${this.dbUrl}/scores.json`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),await this.refreshScores(),u}catch{}return this.scores=d,this._emit(),u}}function So(i,t,e,n=null){if(!i)return;if(!t||t.length===0){i.innerHTML='<div class="lb-empty">No arcade high scores yet — enter your initials after a brawl to claim #1!</div>';return}i.innerHTML=t.slice(0,8).map((o,a)=>{const r=a===0?"🥇":a===1?"🥈":a===2?"🥉":`#${a+1}`,l=Xs(o.initials||o.fighter||"PLY"),h=o.score??o.barTab??0,c=o.won&&(o.level||1)>=3?"👑 BOSS KO":`LVL ${o.level||1}`,u=n&&o.ts===n;return`
        <div class="lb-row ${a===0?"top1":""} ${u?"just-saved":""}">
          <span class="lb-rank">${r}</span>
          <span class="lb-initials">${l}</span>
          <span class="lb-fighter">${o.fighter} <span class="lb-meta">· ${c} · ${o.maxCombo}x</span></span>
          <span class="lb-tab">${h} PTS</span>
        </div>
      `}).join("");const s=i.parentElement?.querySelector(".lb-mode-badge");s&&(s.textContent=e?"LIVE GLOBAL":"LOCAL BOARD")}class l2{constructor(){this.hudEl=document.getElementById("hud"),this.worldUi=document.getElementById("world-ui"),this.playerNameEl=document.getElementById("player-name"),this.playerTabEl=document.getElementById("player-tab"),this.hpSegmentsEl=document.getElementById("player-hp-segments"),this.tokensEl=document.getElementById("player-tokens"),this.batBadge=document.getElementById("bat-badge"),this.batSwingsEl=document.getElementById("bat-swings"),this.comboBadge=document.getElementById("combo-badge"),this.comboCount=document.getElementById("combo-count"),this.comboRankEl=document.getElementById("combo-rank"),this.timerEl=document.getElementById("match-timer"),this.brawlCountEl=document.getElementById("brawl-count"),this.topCenterEl=document.querySelector(".hud-top-center"),this.toastEl=document.getElementById("toast-banner"),this.levelBannerEl=document.getElementById("level-banner"),this.levelBannerEyebrow=document.getElementById("level-banner-eyebrow"),this.levelBannerTitle=document.getElementById("level-banner-title"),this.levelBannerSub=document.getElementById("level-banner-sub"),this._levelBannerTimer=null,this.enemyBars=[{root:document.getElementById("enemy-bar-0"),name:document.getElementById("enemy-name-0"),status:document.getElementById("enemy-status-0"),fill:document.getElementById("enemy-hp-0")},{root:document.getElementById("enemy-bar-1"),name:document.getElementById("enemy-name-1"),status:document.getElementById("enemy-status-1"),fill:document.getElementById("enemy-hp-1")}],this.keyF=document.getElementById("hud-key-f"),this.btnPunch=document.getElementById("hud-btn-punch"),this.btnShove=document.getElementById("hud-btn-shove"),this.dialogueBanner=document.getElementById("dialogue-banner"),this.dialogueSpeaker=document.getElementById("dialogue-speaker"),this.dialogueText=document.getElementById("dialogue-text"),this.dialogueTimer=0,this.actionHint=document.getElementById("action-hint"),this.actionHintKey=document.getElementById("action-hint-key"),this.actionHintText=document.getElementById("action-hint-text"),this.hitFlashEl=document.getElementById("hit-flash"),this.blackoutEl=document.getElementById("blackout-overlay"),this.hpSegs=[];for(let e=0;e<10;e++){const n=document.createElement("div");n.className="hp-seg filled",this.hpSegmentsEl.appendChild(n),this.hpSegs.push(n)}this.tokenEls=[];for(let e=0;e<3;e++){const n=document.createElement("div");n.className="token-coin",this.tokensEl.appendChild(n),this.tokenEls.push(n)}this.promptEl=document.createElement("div"),this.promptEl.className="world-prompt hidden",this.promptEl.innerHTML='<div class="world-reticle"></div><div class="world-tag"><span class="k">F</span><span class="lbl">BAR SLIDE</span></div>',this.worldUi.appendChild(this.promptEl),this._projVec=new S,this._headVec=new S,this.nameplates=new Map,this.onPromptClick=null,this._lastCombo=0,this._toastHideTimer=null,this._toastRemoveTimer=null;const t=e=>{e.stopPropagation(),e.cancelable&&e.preventDefault(),this.onPromptClick&&this.onPromptClick()};this.promptEl.addEventListener("mousedown",t),this.promptEl.addEventListener("touchstart",t,{passive:!1})}setVisible(t){if(this.hudEl.classList.toggle("hidden",!t),!t){this.promptEl.classList.add("hidden");for(const e of this.nameplates.values())e.el.classList.add("hidden")}}showToast(t,e=2600){!this.toastEl||!t||(this._toastHideTimer&&clearTimeout(this._toastHideTimer),this._toastRemoveTimer&&clearTimeout(this._toastRemoveTimer),this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastEl.offsetWidth,this.toastEl.classList.add("show"),this._toastHideTimer=setTimeout(()=>{this.toastEl.classList.remove("show"),this._toastRemoveTimer=setTimeout(()=>{this.toastEl.classList.add("hidden")},220)},e))}showLevelBanner(t,e,n,s=2800,o="boss"){this.levelBannerEl&&(this._levelBannerTimer&&clearTimeout(this._levelBannerTimer),this.levelBannerEyebrow&&(this.levelBannerEyebrow.textContent=t),this.levelBannerTitle&&(this.levelBannerTitle.textContent=e),this.levelBannerSub&&(this.levelBannerSub.textContent=n),this.levelBannerEl.classList.toggle("level-1",o==="level1"),this.levelBannerEl.classList.toggle("level-2",o==="level2"),this.levelBannerEl.classList.add("hidden"),this.levelBannerEl.offsetWidth,this.levelBannerEl.classList.remove("hidden"),this._levelBannerTimer=setTimeout(()=>{this.levelBannerEl.classList.add("hidden")},s))}updateNameplates(t,e,n,s){if(!s){for(const l of this.nameplates.values())l.el.classList.add("hidden");return}const o=window.innerWidth<=760,a=t.find(l=>l.profile.role==="player");let r=null;if(o&&a){const l=[];for(const h of t){if(h===a||e.includes(h)||h.state==="ko")continue;const c=a.position.distanceTo(h.position);c<3.2&&l.push({id:h.profile.id,d:c})}l.sort((h,c)=>h.d-c.d),r=new Set(l.slice(0,2).map(h=>h.id))}for(const l of t){let h=this.nameplates.get(l.profile.id);if(!h){const v=document.createElement("div");v.className="world-nameplate",v.innerHTML='<div class="nameplate-pill"></div><div class="nameplate-hp hidden"><div class="nameplate-hp-fill"></div></div>',this.worldUi.appendChild(v),h={el:v,pill:v.querySelector(".nameplate-pill"),hpWrap:v.querySelector(".nameplate-hp"),hpFill:v.querySelector(".nameplate-hp-fill")},this.nameplates.set(l.profile.id,h)}const c=e.includes(l);if(!l.root.visible){h.el.classList.add("hidden");continue}if(o&&!(l===a||l.state==="bar_dance"||c&&l.state!=="ko"||r&&r.has(l.profile.id))){h.el.classList.add("hidden");continue}l.getHeadWorldPosition(this._headVec),this._headVec.y+=.1;const u=this._project(this._headVec,n);if(!(u.visible&&u.x>-60&&u.x<window.innerWidth+60&&u.y>-40&&u.y<window.innerHeight+40)){h.el.classList.add("hidden");continue}h.el.classList.remove("hidden"),h.el.style.left=`${u.x}px`,h.el.style.top=`${u.y}px`;const f=l.profile.role==="player"?"role-player":l.profile.role==="bartender"?"role-bartender":c?`role-enemy ${l.profile.accent==="blue"?"accent-blue":""}`:"role-regular";h.el.className=`world-nameplate ${f} ${l.state==="ko"?"ko":""}`,h.pill.textContent=l.state==="ko"?`${l.profile.name} · KO`:l.state==="bar_dance"?`💃 ${l.profile.name}`:l.profile.name;const g=l.profile.role!=="player"&&l.profile.role!=="bartender"&&l.state!=="ko"&&(c||l.hp<l.maxHp);h.hpWrap.classList.toggle("hidden",!g),g&&(h.hpFill.style.width=`${Math.max(0,l.hp/l.maxHp*100)}%`)}}updateFairyNameplate(t,e,n){let s=this.nameplates.get("skylar_starboi");if(!s){const r=document.createElement("div");r.className="world-nameplate role-fairy hidden",r.innerHTML='<div class="nameplate-pill">✨ SKYLAR THE STARBOI ✨</div>',this.worldUi.appendChild(r),s={el:r},this.nameplates.set("skylar_starboi",s)}if(!n||!t||!t.active){s.el.classList.add("hidden");return}t.getHeadWorldPosition(this._headVec);const o=this._project(this._headVec,e);if(!(o.visible&&o.x>-100&&o.x<window.innerWidth+100&&o.y>-40&&o.y<window.innerHeight+40)){s.el.classList.add("hidden");return}s.el.classList.remove("hidden"),s.el.style.left=`${o.x}px`,s.el.style.top=`${o.y}px`}setBlackout(t){this.blackoutEl.style.opacity=String(t)}flashHit(t=!1){this.hitFlashEl.style.background=t?"radial-gradient(circle at center, rgba(255, 70, 50, 0.2), rgba(220, 30, 25, 0.55))":"radial-gradient(circle at center, rgba(255, 220, 120, 0.16), rgba(245, 165, 40, 0.22))",this.hitFlashEl.style.opacity="1",setTimeout(()=>{this.hitFlashEl.style.opacity="0"},95)}pulseButton(t){const e=t==="punch"?this.btnPunch:this.btnShove;e&&(e.classList.add("active"),setTimeout(()=>e.classList.remove("active"),130))}showDialogue(t,e,n=3.2){this.dialogueSpeaker.textContent=t,this.dialogueText.textContent=`"${e}"`,this.dialogueBanner.classList.remove("hidden"),this.dialogueTimer=n}setHint(t,e){if(!e){this.actionHint.classList.add("hidden");return}this.actionHintKey.textContent=t,this.actionHintText.textContent=e,this.actionHint.classList.remove("hidden")}spawnFloatingNumber(t,e,n,s=""){const o=this._project(t,n);if(!o.visible)return;const a=document.createElement("div");a.className=`world-damage ${s}`,a.textContent=e,a.style.left=`${o.x}px`,a.style.top=`${o.y}px`,this.worldUi.appendChild(a),setTimeout(()=>a.remove(),760)}updateWorldPrompt(t,e,n,s){if(!t){this.promptEl.classList.add("hidden"),this.keyF&&this.keyF.classList.remove("ready");return}const o=this._project(t,s);if(!o.visible){this.promptEl.classList.add("hidden");return}this.promptEl.classList.remove("hidden"),this.promptEl.style.left=`${o.x}px`,this.promptEl.style.top=`${o.y}px`,this.promptEl.querySelector(".k").textContent=e,this.promptEl.querySelector(".lbl").textContent=n,this.keyF&&this.keyF.classList.add("ready")}_project(t,e){return this._projVec.copy(t).project(e),{visible:this._projVec.z<1,x:(this._projVec.x*.5+.5)*window.innerWidth,y:(-this._projVec.y*.5+.5)*window.innerHeight}}update(t,e){this.dialogueTimer>0&&(this.dialogueTimer-=t,this.dialogueTimer<=0&&this.dialogueBanner.classList.add("hidden")),this.playerNameEl.textContent=e.player.profile.name,this.playerTabEl.textContent=`${e.score??e.barTab??0} PTS`;const n=Math.max(0,e.player.hp/e.player.maxHp),s=Math.ceil(n*10),o=n<=.3;if(this.hpSegs.forEach((f,g)=>{f.classList.toggle("filled",g<s),f.classList.toggle("low",o&&g<s)}),this.tokenEls.forEach((f,g)=>{f.classList.toggle("spent",g>=e.tokens)}),this.batBadge){const f=typeof e.batSwingsLeft=="number"?e.batSwingsLeft:0;f>0?(this.batBadge.classList.remove("hidden"),this.batBadge.classList.toggle("low",f<=3),this.batSwingsEl?this.batSwingsEl.textContent=String(f):this.batBadge.textContent=`🏏 BAT · ${f}`):(this.batBadge.classList.add("hidden"),this.batBadge.classList.remove("low"))}const a=e.combo||0;if(a>=2){if(this.comboBadge.classList.remove("hidden"),this.comboCount.textContent=String(a),a>this._lastCombo&&(this.comboBadge.classList.remove("pop"),this.comboBadge.offsetWidth,this.comboBadge.classList.add("pop")),this.comboRankEl){const f=e.comboRank,g=typeof f=="string"?f:f?.label||"",v=typeof f=="object"&&f?.color?f.color:"";g?(this.comboRankEl.textContent=g,this.comboRankEl.style.color=v||"",this.comboRankEl.classList.remove("hidden")):this.comboRankEl.classList.add("hidden")}}else this.comboBadge.classList.add("hidden"),this.comboRankEl&&this.comboRankEl.classList.add("hidden");this._lastCombo=a;const r=Math.max(0,Math.ceil(e.timer)),l=Math.floor(r/60),h=r%60;this.timerEl.textContent=`${l}:${h<10?"0":""}${h}`;const c=e.level||1,u=c>=3;if(this.topCenterEl&&this.topCenterEl.classList.toggle("boss-mode",u),this.brawlCountEl){const f=e.enemies||[],g=typeof e.activeCount=="number"?e.activeCount:f.filter(v=>v&&v.state!=="ko").length;if(u)this.brawlCountEl.classList.remove("hidden","cleared"),this.brawlCountEl.classList.add("intense"),this.brawlCountEl.textContent=g>0?"LVL 3 · BOSS":"BOSS DEFEATED";else if(g>0){this.brawlCountEl.classList.remove("hidden","cleared"),this.brawlCountEl.classList.toggle("intense",g>=3||!!e.policeChaos);const v=c===2?"HELIOS":"LVL 1";this.brawlCountEl.textContent=e.policeChaos?`🚨 POLICE RAID · ${g}`:`${v} · ${g} FIGHTING`}else f.length>0?(this.brawlCountEl.classList.remove("hidden","intense"),this.brawlCountEl.classList.add("cleared"),this.brawlCountEl.textContent=`LVL ${c} CLEARED`):this.brawlCountEl.classList.add("hidden")}const d=e.enemies||[];this.enemyBars.forEach((f,g)=>{if(!f||!f.root)return;const v=d[g];if(!v||u&&g>0){f.root.classList.add("hidden");return}f.root.classList.remove("hidden"),f.name.textContent=u?`👑 BOSS · ${v.profile.name}`:v.profile.name;const m=Math.max(0,v.hp/v.maxHp*100);f.fill.style.width=`${m}%`,f.root.classList.toggle("ko",v.state==="ko"),f.status.textContent=v.state==="ko"?"KO":v.bossCharging?"CHARGE!":v.isDazed?"DAZED!":""})}}function Cs(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ha(i,t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");if(i.photoUrl){const d=new Image;d.crossOrigin="anonymous",d.onload=()=>{const f=Math.min(d.width,d.height),g=(d.width-f)*.5,v=(d.height-f)*.35;n.drawImage(d,g,v,f,f,0,0,128,128),t.src=e.toDataURL("image/png")},d.src=i.photoUrl;return}const s=i.gender==="female",o=i.skinTone||"#e5b894",a=i.hairColor||"#2a1f1a",r=i.beardColor||a,l=i.shirtColor||"#38465e",h=i.hatColor||"#1f232c",c=n.createRadialGradient(64,48,8,64,64,84);if(c.addColorStop(0,"#2c2530"),c.addColorStop(1,"#12141c"),n.fillStyle=c,n.fillRect(0,0,128,128),i.hairStyle==="curly"&&i.hat==="none"){n.fillStyle=a;const d=[[30,56,17],[98,56,17],[27,74,15],[101,74,15],[34,90,14],[94,90,14]];for(const[f,g,v]of d)n.beginPath(),n.arc(f,g,v,0,Math.PI*2),n.fill()}if(n.save(),n.beginPath(),n.ellipse(64,124,46,26,0,Math.PI,Math.PI*2),n.closePath(),n.fillStyle=l,n.fill(),n.clip(),i.shirtPattern==="plaid"){n.strokeStyle=i.plaidDark||"rgba(0,0,0,0.32)",n.lineWidth=4;for(let d=20;d<=112;d+=14)n.beginPath(),n.moveTo(d,96),n.lineTo(d,128),n.stroke();n.strokeStyle=i.plaidLight||"rgba(255,255,255,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(16,114),n.lineTo(116,114),n.stroke()}else if(i.shirtPattern==="speckle"){n.fillStyle=i.speckleDot||"#dbc2cc";for(let d=0;d<24;d++){const f=24+d*19%82,g=102+d*11%24;n.beginPath(),n.arc(f,g,1.4,0,Math.PI*2),n.fill()}}else i.shirtPattern==="graphic"&&i.graphicColor&&(n.fillStyle=i.graphicColor,n.fillRect(42,113,44,7));n.restore(),n.fillStyle=o,n.fillRect(54,88,20,18),n.fillStyle="rgba(0,0,0,0.14)",n.beginPath(),n.ellipse(64,93,12,5,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(34,62,6,9,0,0,Math.PI*2),n.ellipse(94,62,6,9,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(64,60,29,34,0,0,Math.PI*2),n.fill(),n.fillStyle=s?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.12)",n.beginPath(),n.arc(47,68,7,0,Math.PI*2),n.arc(81,68,7,0,Math.PI*2),n.fill(),i.beard&&!s?(n.fillStyle=r,n.globalAlpha=.88,n.beginPath(),n.moveTo(37,68),n.quadraticCurveTo(40,96,64,96),n.quadraticCurveTo(88,96,91,68),n.quadraticCurveTo(78,75,64,73),n.quadraticCurveTo(50,75,37,68),n.fill(),n.globalAlpha=1):i.stubble&&!s&&(n.fillStyle=r,n.globalAlpha=.28,n.beginPath(),n.moveTo(39,70),n.quadraticCurveTo(42,94,64,94),n.quadraticCurveTo(86,94,89,70),n.quadraticCurveTo(76,76,64,74),n.quadraticCurveTo(52,76,39,70),n.fill(),n.globalAlpha=1),n.strokeStyle=a,n.lineWidth=s?2.4:3.4,n.lineCap="round",n.beginPath(),n.moveTo(43,49),n.quadraticCurveTo(51,46,58,49),n.moveTo(70,49),n.quadraticCurveTo(77,46,85,49),n.stroke();const u=d=>{n.fillStyle="#ffffff",n.beginPath(),n.ellipse(d,58,6.2,s?4.8:4.2,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(s?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(d,58,3.3,0,Math.PI*2),n.fill(),n.fillStyle="#101218",n.beginPath(),n.arc(d,58,1.6,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(d+1.2,56.8,1,0,Math.PI*2),n.fill(),s&&(n.strokeStyle="#1b110d",n.lineWidth=1.6,n.beginPath(),n.arc(d,59,6.2,Math.PI*1.12,Math.PI*1.88),n.stroke())};if(u(51),u(77),n.strokeStyle="rgba(95, 52, 32, 0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(64,58),n.lineTo(62,68),n.lineTo(66,69),n.stroke(),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=1.6,n.beginPath(),n.moveTo(53,76),n.lineTo(75,76),n.quadraticCurveTo(73,86,64,86),n.quadraticCurveTo(55,86,53,76),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=s?"#b8464d":i.beard?"#e0b09a":"#613026",n.lineWidth=s?2.8:2.4,n.beginPath(),n.moveTo(54,78),n.quadraticCurveTo(64,83,74,78),n.stroke()),i.sunglasses?(n.fillStyle="#11131a",n.strokeStyle="#07080b",n.lineWidth=2,n.beginPath(),n.roundRect(38,51,23,14,4),n.roundRect(67,51,23,14,4),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,56),n.lineTo(67,56),n.moveTo(35,55),n.lineTo(38,55),n.moveTo(90,55),n.lineTo(93,55),n.stroke(),n.strokeStyle="rgba(130, 215, 255, 0.45)",n.lineWidth=2,n.beginPath(),n.moveTo(43,62),n.lineTo(50,54),n.moveTo(72,62),n.lineTo(79,54),n.stroke()):i.glasses&&(n.strokeStyle="#16161b",n.lineWidth=2.4,n.fillStyle="rgba(205, 238, 255, 0.14)",n.beginPath(),n.roundRect(40,51,21,14,3),n.roundRect(67,51,21,14,3),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,57),n.lineTo(67,57),n.stroke()),i.hat==="beanie")n.fillStyle=h,n.beginPath(),n.ellipse(64,35,31,20,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(33,32,62,11),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(33,39,62,4);else if(i.hat==="cap")n.fillStyle=h,n.beginPath(),n.ellipse(64,36,30,18,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(34,34,60,7),n.fillStyle="rgba(0,0,0,0.32)",n.beginPath(),n.ellipse(64,41,34,5.5,0,0,Math.PI*2),n.fill();else if(n.fillStyle=a,i.hairStyle==="curly"){const d=[[42,34,13],[55,27,14],[69,27,14],[84,34,13],[35,44,11],[93,44,11]];for(const[f,g,v]of d)n.beginPath(),n.arc(f,g,v,0,Math.PI*2),n.fill()}else i.hairStyle==="swept"||i.hairStyle==="wavy"?(n.beginPath(),n.moveTo(34,50),n.quadraticCurveTo(34,21,66,22),n.quadraticCurveTo(95,23,94,50),n.quadraticCurveTo(82,35,62,38),n.quadraticCurveTo(46,36,34,50),n.closePath(),n.fill(),n.strokeStyle="rgba(255,255,255,0.16)",n.lineWidth=2,n.beginPath(),n.moveTo(46,30),n.quadraticCurveTo(64,25,82,31),n.stroke()):(n.beginPath(),n.ellipse(64,36,29,15,0,Math.PI,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(35,46),n.quadraticCurveTo(50,32,64,34),n.quadraticCurveTo(78,32,93,46),n.lineTo(93,35),n.lineTo(35,35),n.closePath(),n.fill());t.src=e.toDataURL("image/png")}class c2{constructor(t,e,n=null){this.roster=t,this.onUpdate=e,this.onSelectPlayable=n,this.selectedPlayableId=t.find(s=>s.role==="player")?.id||"player",this.modal=document.getElementById("roster-modal"),this.grid=document.getElementById("roster-grid"),this.btnClose=document.getElementById("btn-close-roster"),this.btnApply=document.getElementById("btn-apply-roster"),this.btnReset=document.getElementById("btn-reset-roster"),this.btnClose.addEventListener("click",()=>this.close()),this.btnApply.addEventListener("click",()=>this.close()),this.btnReset.addEventListener("click",()=>{const s=uv();this.roster.splice(0,this.roster.length,...s),this.selectedPlayableId=this.roster.find(o=>o.role==="player")?.id||"player",this.onSelectPlayable&&this.onSelectPlayable(this.selectedPlayableId),this.render(),this.onUpdate(this.roster)})}setSelectedPlayable(t){t&&(this.selectedPlayableId=t,this.isOpen()&&this.render())}getSelectedPlayable(){return this.selectedPlayableId}open(){this.render(),this.modal.classList.remove("hidden")}close(){Ch(this.roster),this.onUpdate(this.roster),this.modal.classList.add("hidden")}isOpen(){return!this.modal.classList.contains("hidden")}render(){this.grid.innerHTML="",this.roster.forEach(t=>{const e=t.role==="bartender",n=!e&&t.id===this.selectedPlayableId,s=document.createElement("div");s.className=`buddy-card${n?" is-playable":""}`,s.dataset.buddyId=t.id;const o=n||t.role==="player"?"role-player":t.role==="enemy"?"role-enemy":e?"role-bartender":"role-regular",a=n?"You (Playing)":t.role==="player"?"Kirkwood OG":t.role==="enemy"?"Rival Buddy":e?"Bartender":"Bar Regular",r=e?"":`
          <div class="buddy-card-actions">
            <button type="button" class="btn-play-as${n?" active":""}" data-play-as="${Cs(t.id)}">
              ${n?"⭐ Playing As":"🎮 Play As"}
            </button>
          </div>
        `;s.innerHTML=`
        <div class="buddy-card-top">
          <img class="buddy-avatar" alt="${Cs(t.name)}" />
          <div style="flex:1; min-width:0;">
            <span class="buddy-role-pill ${o}">${a}</span>
            <div class="buddy-field">
              <input type="text" maxlength="20" value="${Cs(t.name)}" class="input-name" />
            </div>
          </div>
        </div>
        ${t.tagline?`<div class="buddy-tagline" title="${Cs(t.tagline)}">${Cs(t.tagline)}</div>`:""}
        <div class="buddy-colors">
          <label>Shirt <input type="color" value="${Cs(t.shirtColor)}" class="input-shirt" /></label>
          <label>Hat
            <select class="input-hat" style="background:#1d1f28;color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:4px;padding:2px 5px;font-size:11px;">
              <option value="none" ${t.hat==="none"?"selected":""}>None</option>
              <option value="cap" ${t.hat==="cap"?"selected":""}>Cap</option>
              <option value="beanie" ${t.hat==="beanie"?"selected":""}>Beanie</option>
            </select>
          </label>
        </div>
        ${r}
        <label class="photo-upload-label">
          📷 ${t.photoUrl?"Change Face Photo":"Upload Buddy Photo"}
          <input type="file" accept="image/*" class="input-photo" />
        </label>
      `;const l=s.querySelector(".buddy-avatar");ha(t,l);const h=s.querySelector(".btn-play-as");h&&h.addEventListener("click",()=>{this.selectedPlayableId=t.id,this.onSelectPlayable&&this.onSelectPlayable(t.id),this.render()}),s.querySelector(".input-name").addEventListener("input",c=>{t.name=c.target.value.toUpperCase()||"BUDDY",this.onUpdate(this.roster)}),s.querySelector(".input-shirt").addEventListener("input",c=>{t.shirtColor=c.target.value,ha(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-hat").addEventListener("change",c=>{t.hat=c.target.value,ha(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-photo").addEventListener("change",c=>{const u=c.target.files?.[0];if(!u)return;const d=new FileReader;d.onload=()=>{const f=new Image;f.onload=()=>{const g=document.createElement("canvas");g.width=256,g.height=256;const v=g.getContext("2d"),m=Math.min(f.width,f.height);v.drawImage(f,(f.width-m)/2,(f.height-m)*.35,m,m,0,0,256,256),t.photoUrl=g.toDataURL("image/jpeg",.85),ha(t,l),Ch(this.roster),this.onUpdate(this.roster),s.querySelector(".photo-upload-label").childNodes[0].textContent="📷 Change Face Photo"},f.src=d.result},d.readAsDataURL(u)}),this.grid.appendChild(s)})}}function Pa(){if(typeof window>"u")return!1;const i=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t="ontouchstart"in window||(navigator.maxTouchPoints||0)>0,e=window.innerWidth<=900;return!!(i||t||e)}function h2(i){const t=String(i||"").toUpperCase();return t.includes("PINT")||t.includes("DRINK")||t.includes("BEER")||t.includes("COLD")?"🍺":t.includes("BAT")?"🏏":t.includes("SURF")?"🏄":t.includes("BAR")||t.includes("SLIDE")?"🍻":t.includes("POOL")||t.includes("TABLE")?"🎱":t.includes("JUKE")?"🎵":t.includes("THROW")||t.includes("SLAM")||t.includes("TAKEDOWN")?"💥":"⚡"}function ua(i=12){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i)}catch{}}class u2{constructor({onPunch:t=null,onShove:e=null,onDodge:n=null,onInteract:s=null,onCameraDrag:o=null,onFirstTouch:a=null}={}){this.callbacks={onPunch:t,onShove:e,onDodge:n,onInteract:s,onCameraDrag:o,onFirstTouch:a},this.visible=!1,this.forceShow=!1,this.firstTouchFired=!1,this.stickPointerId=null,this.stickCenterX=0,this.stickCenterY=0,this.stickMaxRadius=52,this.stickDeadzone=.14,this.moveVec={x:0,z:0},this.camPointerId=null,this.camLastX=0,this.hasBat=!1,this.dazedNearby=!1,this.isGrabbing=!1,this.contextLabel=null,this._listeners=[],this._mediaQuery=null,this._mountDOM(),this._bindEvents(),this._updateDeviceClass(),this._syncVisibility()}getMoveVector(){return this.visible?{x:this.moveVec.x,z:this.moveVec.z}:{x:0,z:0}}isTouchActive(){return this.forceShow||Pa()}setForceShow(t){this.forceShow=!!t,this._updateDeviceClass(),this._syncVisibility()}setVisible(t){this.visible=!!t,this.visible||this._resetAllInputs(),this._syncVisibility()}setHasBat(t){const e=!!t;e!==this.hasBat&&(this.hasBat=e,this.btnPunch.classList.toggle("tc-has-bat",e),this.punchIconEl.textContent=e?"🏏":"🥊",this.punchLabelEl.textContent=e?"BAT":"PUNCH")}setDazedNearby(t){const e=!!t;e!==this.dazedNearby&&(this.dazedNearby=e,this._refreshShoveButton())}setGrabbing(t){const e=!!t;e!==this.isGrabbing&&(this.isGrabbing=e,this._refreshShoveButton())}setContextAction(t){const e=t?String(t).trim():null;e!==this.contextLabel&&(this.contextLabel=e,e?(this.interactIconEl.textContent=h2(e),this.interactLabelEl.textContent=e,this.btnInteract.classList.add("tc-context-active"),this.btnInteract.classList.remove("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","false")):(this.btnInteract.classList.remove("tc-context-active"),this.btnInteract.classList.add("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","true")))}destroy(){this._resetAllInputs();for(const{target:t,type:e,handler:n,options:s}of this._listeners)t.removeEventListener(e,n,s);this._listeners=[],this.root&&this.root.parentNode&&this.root.parentNode.removeChild(this.root)}_mountDOM(){const t=document.getElementById("touch-controls");t&&t.remove();const e=document.createElement("div");e.id="touch-controls",e.className="touch-controls hidden",e.setAttribute("aria-label","Touch Controls");const n=document.createElement("div");n.className="tc-cam-zone",n.setAttribute("aria-hidden","true"),e.appendChild(n);const s=document.createElement("div");s.className="tc-move-zone";const o=document.createElement("div");o.className="tc-stick-base";const a=document.createElement("div");a.className="tc-stick-ring",o.appendChild(a);const r=document.createElement("div");r.className="tc-stick-puck",o.appendChild(r);const l=document.createElement("span");l.className="tc-stick-hint",l.textContent="MOVE",o.appendChild(l),s.appendChild(o),e.appendChild(s);const h=document.createElement("div");h.className="tc-action-pad";const c=document.createElement("button");c.type="button",c.className="tc-btn tc-btn-interact tc-context-hidden",c.setAttribute("aria-hidden","true"),c.innerHTML=`
      <span class="tc-key-pill">F</span>
      <span class="tc-btn-icon">⚡</span>
      <span class="tc-btn-label">ACTION</span>
    `,h.appendChild(c);const u=document.createElement("div");u.className="tc-arcade-cluster";const d=document.createElement("button");d.type="button",d.className="tc-btn tc-btn-shove",d.setAttribute("aria-label","Shove or Grab"),d.innerHTML=`
      <span class="tc-btn-icon">✋</span>
      <span class="tc-btn-label">SHOVE</span>
    `;const f=document.createElement("button");f.type="button",f.className="tc-btn tc-btn-dodge",f.setAttribute("aria-label","Dodge"),f.innerHTML=`
      <span class="tc-btn-icon">💨</span>
      <span class="tc-btn-label">DODGE</span>
    `;const g=document.createElement("button");g.type="button",g.className="tc-btn tc-btn-punch",g.setAttribute("aria-label","Punch"),g.innerHTML=`
      <span class="tc-btn-icon">🥊</span>
      <span class="tc-btn-label">PUNCH</span>
    `,u.appendChild(d),u.appendChild(f),u.appendChild(g),h.appendChild(u),e.appendChild(h),(document.getElementById("app")||document.body).appendChild(e),this.root=e,this.camZone=n,this.moveZone=s,this.stickBase=o,this.stickPuck=r,this.btnInteract=c,this.interactIconEl=c.querySelector(".tc-btn-icon"),this.interactLabelEl=c.querySelector(".tc-btn-label"),this.btnShove=d,this.shoveIconEl=d.querySelector(".tc-btn-icon"),this.shoveLabelEl=d.querySelector(".tc-btn-label"),this.btnDodge=f,this.btnPunch=g,this.punchIconEl=g.querySelector(".tc-btn-icon"),this.punchLabelEl=g.querySelector(".tc-btn-label")}_on(t,e,n,s){t.addEventListener(e,n,s),this._listeners.push({target:t,type:e,handler:n,options:s})}_bindEvents(){this._on(this.root,"touchmove",s=>{s.preventDefault()},{passive:!1}),this._on(this.root,"contextmenu",s=>s.preventDefault());const t=s=>{this.visible&&s.preventDefault()};this._on(document,"gesturestart",t,{passive:!1}),this._on(document,"gesturechange",t,{passive:!1});let e=0;this._on(this.root,"touchend",s=>{const o=Date.now();o-e<300&&s.preventDefault(),e=o},{passive:!1}),this._on(this.moveZone,"pointerdown",s=>this._onStickDown(s)),this._on(this.moveZone,"pointermove",s=>this._onStickMove(s)),this._on(this.moveZone,"pointerup",s=>this._onStickUp(s)),this._on(this.moveZone,"pointercancel",s=>this._onStickUp(s)),this._on(this.moveZone,"lostpointercapture",s=>this._onStickUp(s)),this._on(this.camZone,"pointerdown",s=>this._onCamDown(s)),this._on(this.camZone,"pointermove",s=>this._onCamMove(s)),this._on(this.camZone,"pointerup",s=>this._onCamUp(s)),this._on(this.camZone,"pointercancel",s=>this._onCamUp(s)),this._on(this.camZone,"lostpointercapture",s=>this._onCamUp(s)),this._bindActionButton(this.btnPunch,()=>{ua(this.hasBat?18:12),this.callbacks.onPunch?.()}),this._bindActionButton(this.btnShove,()=>{ua(this.isGrabbing?20:15),this.callbacks.onShove?.()}),this._bindActionButton(this.btnDodge,()=>{ua(10),this.callbacks.onDodge?.()}),this._bindActionButton(this.btnInteract,()=>{this.contextLabel&&(ua([14,24,18]),this.callbacks.onInteract?.())});const n=()=>{this._updateDeviceClass(),this._syncVisibility(),this.stickPointerId!==null&&this._resetStick()};this._on(window,"resize",n),this._on(window,"orientationchange",n),this._on(window,"blur",()=>this._resetAllInputs()),typeof window.matchMedia=="function"&&(this._mediaQuery=window.matchMedia("(pointer: coarse)"),typeof this._mediaQuery.addEventListener=="function"&&this._on(this._mediaQuery,"change",n))}_bindActionButton(t,e){let n=null;this._on(t,"pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this._notifyFirstTouch(),n=o.pointerId;try{t.setPointerCapture(o.pointerId)}catch{}t.classList.add("pressed"),e()});const s=o=>{n!==null&&o.pointerId!==n||(n=null,t.classList.remove("pressed"))};this._on(t,"pointerup",s),this._on(t,"pointercancel",s),this._on(t,"lostpointercapture",s)}_notifyFirstTouch(){this.firstTouchFired||(this.firstTouchFired=!0,this.callbacks.onFirstTouch?.())}_onStickDown(t){if(this.stickPointerId!==null)return;t.preventDefault(),this._notifyFirstTouch(),this.stickPointerId=t.pointerId;try{this.moveZone.setPointerCapture(t.pointerId)}catch{}const e=this.moveZone.getBoundingClientRect(),n=Math.max(46,Math.min(62,(this.stickBase.offsetWidth||116)*.5));this.stickMaxRadius=Math.round(n*.88);const s=n+8,o=Math.max(s,Math.min(e.width-s,t.clientX-e.left)),a=Math.max(s,Math.min(e.height-s,t.clientY-e.top));this.stickCenterX=e.left+o,this.stickCenterY=e.top+a,this.stickBase.style.left=`${o}px`,this.stickBase.style.top=`${a}px`,this.stickBase.classList.add("floating","active"),this._updateStickPosition(t.clientX,t.clientY)}_onStickMove(t){t.pointerId===this.stickPointerId&&(t.preventDefault(),this._updateStickPosition(t.clientX,t.clientY))}_onStickUp(t){this.stickPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.stickPointerId||this._resetStick())}_updateStickPosition(t,e){const n=t-this.stickCenterX,s=e-this.stickCenterY,o=Math.hypot(n,s),a=this.stickMaxRadius,r=Math.min(o,a),l=o>.001?Math.atan2(s,n):0,h=Math.cos(l)*r,c=Math.sin(l)*r;this.stickPuck.style.transform=`translate3d(${h.toFixed(1)}px, ${c.toFixed(1)}px, 0)`;const u=r/a;if(u<=this.stickDeadzone)this.moveVec.x=0,this.moveVec.z=0;else{const d=(u-this.stickDeadzone)/(1-this.stickDeadzone);this.moveVec.x=Math.cos(l)*d,this.moveVec.z=Math.sin(l)*d}}_resetStick(){this.stickPointerId=null,this.moveVec.x=0,this.moveVec.z=0,this.stickPuck.style.transform="translate3d(0px, 0px, 0px)",this.stickBase.classList.remove("active","floating"),this.stickBase.style.left="",this.stickBase.style.top=""}_onCamDown(t){if(this.camPointerId===null){t.preventDefault(),this._notifyFirstTouch(),this.camPointerId=t.pointerId,this.camLastX=t.clientX;try{this.camZone.setPointerCapture(t.pointerId)}catch{}}}_onCamMove(t){if(t.pointerId!==this.camPointerId)return;t.preventDefault();const e=t.clientX-this.camLastX;this.camLastX=t.clientX,Math.abs(e)>.25&&this.callbacks.onCameraDrag?.(e)}_onCamUp(t){this.camPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.camPointerId||(this.camPointerId=null))}_refreshShoveButton(){this.btnShove.classList.remove("tc-pulse-grab","tc-pulse-throw"),this.isGrabbing?(this.btnShove.classList.add("tc-pulse-throw"),this.shoveIconEl.textContent="💥",this.shoveLabelEl.textContent="THROW!"):this.dazedNearby?(this.btnShove.classList.add("tc-pulse-grab"),this.shoveIconEl.textContent="🤼",this.shoveLabelEl.textContent="GRAB!"):(this.shoveIconEl.textContent="✋",this.shoveLabelEl.textContent="SHOVE")}_resetAllInputs(){this._resetStick(),this.camPointerId=null,this.btnPunch.classList.remove("pressed"),this.btnShove.classList.remove("pressed"),this.btnDodge.classList.remove("pressed"),this.btnInteract.classList.remove("pressed")}_updateDeviceClass(){if(typeof document>"u")return;const t=this.isTouchActive();document.documentElement.classList.toggle("is-touch-device",t)}_syncVisibility(){const t=this.visible&&this.isTouchActive();this.root.classList.toggle("hidden",!t)}}let Rr=null;function d2(){if(typeof navigator>"u")return!1;const i=navigator.userAgent||"",t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return/Android|iPhone|iPad|iPod|Mobile/i.test(i)||t}function da(i,t=2800){if(typeof document>"u")return;let e=document.getElementById("toast-banner"),n=!1;e||(e=document.getElementById("mobile-share-toast"),e||(e=document.createElement("div"),e.id="mobile-share-toast",e.className="mobile-share-toast",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),document.body.appendChild(e)),n=!0),e.textContent=i,e.classList.remove("hidden"),e.offsetWidth,e.classList.add("show","visible"),Rr&&clearTimeout(Rr),Rr=setTimeout(()=>{e.classList.remove("show","visible"),n||e.classList.add("hidden")},t)}async function Fh(i){try{if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-9999px",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,i.length);const e=document.execCommand("copy");return document.body.removeChild(t),!!e}catch{return!1}}function f2({playerName:i="WALLA",won:t=void 0,score:e=0,barTab:n=0,maxCombo:s=0,takedownCount:o=0,level:a=1,url:r}={}){const l=r||(typeof window<"u"?window.location.href:""),h=String(i||"WALLA").trim().toUpperCase(),c=Math.max(0,Math.round(Number(e||n)||0)),u=Math.max(0,Math.round(Number(s)||0)),d=Math.max(0,Math.round(Number(o)||0)),f=d===1?"1 takedown":`${d} takedowns`;return t==null?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🥊 ${h} is calling out the crew — survive Level 1 & beat Boss Mulesy in Level 2!`,`Play on your phone: ${l}`].join(`
`):t?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`👑 ${h} beat BOSS MULESY & cleared Level 2 — ${c} PTS · ${u}x combo · ${f}!`,`Think you can beat my high score? Play on your phone: ${l}`].join(`
`):["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🤕 ${h} fell on Level ${a} with ${c} PTS · ${u}x combo · ${f}!`,`Think you can beat Boss Mulesy? Play on your phone: ${l}`].join(`
`)}async function Gu({playerName:i="WALLA",won:t=void 0,barTab:e=0,maxCombo:n=0,takedownCount:s=0,url:o,directWhatsApp:a=!1}={}){const r=o||(typeof window<"u"?window.location.href:""),l=f2({playerName:i,won:t,barTab:e,maxCombo:n,takedownCount:s,url:r});if(!a&&d2()&&typeof navigator<"u"&&typeof navigator.share=="function")try{return await navigator.share({title:"Last Call at Ice & Fuel — Kirkwood 3D Brawler",text:l}),da("📲 Shared! Challenge sent to the crew."),{ok:!0,method:"native",text:l}}catch(u){if(u&&u.name==="AbortError")return{ok:!1,method:"cancelled",text:l}}const h=`https://wa.me/?text=${encodeURIComponent(l)}`;try{if(window.open(h,"_blank","noopener,noreferrer"))return Fh(l),da("📲 Opening WhatsApp — score also copied!"),{ok:!0,method:"whatsapp",text:l}}catch{}if(await Fh(l))return da("📋 Challenge copied! Paste it straight into WhatsApp."),{ok:!0,method:"clipboard",text:l};try{return window.location.href=h,{ok:!0,method:"whatsapp-redirect",text:l}}catch{return da("Could not open share — copy the URL to invite friends!"),{ok:!1,method:"none",text:l}}}const ql=Pa()||window.innerWidth<=900,Ra=document.getElementById("game-canvas"),Ti=new Q1({canvas:Ra,antialias:!ql,powerPreference:"high-performance"});Ti.setPixelRatio(Math.min(window.devicePixelRatio||1,ql?1.5:2));Ti.setSize(window.innerWidth,window.innerHeight);Ti.shadowMap.enabled=!0;Ti.shadowMap.type=Yh;Ti.toneMapping=bl;Ti.toneMappingExposure=1.24;const un=new wu;un.background=new ce(723470);un.fog=new Ll(1248785,.028);(()=>{const i=new gl(Ti),t=new wu;t.background=new ce(1840146);const e=(s,o,a,r,l,h,c=0,u=0)=>{const d=new C(new _e(l,h),new ye({color:s,side:Ze}));d.position.set(o,a,r),d.rotation.set(u,c,0),t.add(d)};e(16763243,-2,6,-2,10,2.5,0,Math.PI/2),e(16758866,3,6,1,7,2.2,0,Math.PI/2),e(2807039,-2,2.5,-7,6.5,2.4,0,0),e(11020332,7,2.5,0,8,4,-Math.PI/2,0),e(16747566,-7,2,1,4,3,Math.PI/2,0);const n=i.fromScene(t,.04);un.environment=n.texture,un.environmentIntensity=.72,i.dispose()})();function Vu(){const i=window.innerWidth/Math.max(1,window.innerHeight);return i<.78?60:i<1.1?54:48}const ne=new On(Vu(),window.innerWidth/window.innerHeight,.1,60);ne.position.set(.2,2.75,5.9);const Lo=new ov(Ti);Lo.addPass(new av(un,ne));const p2=new Ws(new Rt(window.innerWidth,window.innerHeight),ql?.28:.34,.55,.78);Lo.addPass(p2);Lo.addPass(new cv);const oi=kv(un),Sa=Fv(un),wa=zv(un);let te=oi;const js=document.getElementById("police-overlay");function Yl(i,t=!1){oi.root.visible=i===oi,Sa.root.visible=i===Sa,wa.root.visible=i===wa,oi.setPoliceChaos(!1),te=i,te.resetProps(),t?(un.background.setHex(593178),un.fog.color.setHex(725024),un.fog.density=.02):(un.background.setHex(723470),un.fog.color.setHex(1248785),un.fog.density=.028)}const is=new Xv(un),vt=new qv,ee=new Jv(un),dt=new l2,cs=new r2,Wu=hv(),Kl=document.getElementById("leaderboard-modal"),zh=document.getElementById("live-online-count"),Hh=document.getElementById("lb-modal-online"),Xu=document.getElementById("modal-lb-rows"),$l=document.getElementById("end-lb-rows");let Us=null;cs.subscribe(({isGlobal:i,onlineCount:t,scores:e})=>{zh&&(zh.textContent=String(t)),Hh&&(Hh.textContent=`🟢 ${t} PLAYING NOW`),So(Xu,e,i,Us),So($l,e,i,Us)});cs.startPresence("WALLA");document.getElementById("btn-open-leaderboard")?.addEventListener("click",()=>{vt.playButtonTap(),cs.refreshScores(),Kl?.classList.remove("hidden")});document.getElementById("btn-close-leaderboard")?.addEventListener("click",()=>{Kl?.classList.add("hidden")});document.getElementById("btn-done-leaderboard")?.addEventListener("click",()=>{Kl?.classList.add("hidden")});const Zl=(i,t)=>{vt.playGlassCrash(),ee.spawnGlassShards(i,t,18),ee.spawnBeerSpray(i,10)};oi.setOnGlassShatter(Zl);Sa.setOnGlassShatter(Zl);wa.setOnGlassShatter(Zl);oi.setOnJukeboxSpark(i=>{ee.spawnElectricSparks(i,10),Math.random()<.45&&vt.playElectricZap()});const Jl=()=>vt.unlock();window.addEventListener("pointerdown",Jl,{passive:!0});window.addEventListener("touchstart",Jl,{passive:!0});window.addEventListener("keydown",Jl,{passive:!0});const tn={};for(const i of Wu)tn[i.id]=new Gv(i,un);const Ge=tn.bartender,qe=tn.chud,He=tn.emily,Bs=tn.buddy8,jl=tn.cop1,Ql=tn.cop2,qs=Object.values(tn),Gh=Bv(),on=new Nt,m2=new C(new Tt(.055,.055,.19,14),new rt({map:Gh,emissiveMap:Gh,emissive:9098495,emissiveIntensity:.45,roughness:.25,metalness:.6}));on.add(m2);const qu=new C(new Tt(.052,.054,.012,14),new rt({color:14476524,roughness:.2,metalness:.9}));qu.position.y=.098;on.add(qu);on.visible=!1;un.add(on);const ti={active:!1,vel:new S,life:0};function g2(i){on.position.copy(i),on.visible=!0;const t=T.position.clone().add(new S(0,1.25,0)),e=t.x-i.x,n=t.z-i.z,s=Math.max(1.5,Math.hypot(e,n)),o=Math.min(.85,Math.max(.42,s/9.5));ti.vel.set(e/o,(t.y-i.y+.5*9.8*o*o)/o,n/o),ti.active=!0,ti.life=2}let Yu="player",T=tn.player,_n=[tn.enemy1,tn.enemy2],Fi=[],Me=[..._n];const v2=4,Vh=[[-3.3,-1.03,.15],[3.6,-2.25,.25],[-2.1,-1.03,-.1],[5.2,.2,-1.2]];function La(i){(!tn[i]||i==="bartender")&&(i="player"),Yu=i,T=tn[i],_n=["enemy1","enemy2"].map(e=>e===i?"player":e).map(e=>tn[e]),Fi=qs.filter(e=>e!==T&&!_n.includes(e)&&e!==Ge&&!(e.profile.hiddenUntilTrigger&&e!==T)),T.profile.role="player",_n[0].profile.role="enemy",_n[0].profile.accent="orange",_n[1].profile.role="enemy",_n[1].profile.accent="blue",Fi.forEach((e,n)=>{e.profile.role="regular",e.profile.accent=n%2===0?"orange":"blue"}),Ge.profile.role="bartender",Me=[..._n],document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(e=>{const n=e.dataset.fighterId===i;e.classList.toggle("selected",n),e.setAttribute("aria-pressed",n?"true":"false")})}function Ia(){Fi.forEach((n,s)=>{const[o,a,r]=n.profile.seatPos||Vh[s%Vh.length];n.maxHp=n.profile.maxHp||75,n.resetForMatch(o,a,r),n.state=n.profile.seatMode==="standing"?"idle":"seated",n.heldPint.visible=n.state==="seated",n.provoked=!1});const[i,t,e]=Ge.profile.seatPos||[-2.9,-3.15,0];Ge.maxHp=999,Ge.resetForMatch(i,t,e),Ge.state="bartender",qe&&qe!==T&&(qe.maxHp=qe.profile.maxHp||90,qe.resetForMatch(-6.6,2.35,1.3),qe.root.visible=!1),He&&He!==T&&(He.maxHp=He.profile.maxHp||85,He.resetForMatch(1.15,-1.75,-Math.PI*.5),He.root.visible=!1),[jl,Ql].forEach((n,s)=>{n&&n!==T&&(n.maxHp=n.profile.maxHp||95,n.resetForMatch(-6.6,2.2-s*.85,1.3),n.root.visible=!1)}),Ge.root.visible=!0,Fi.forEach(n=>{n.root.visible=!0}),T&&(T.root.visible=!0),_n.forEach(n=>{n.root.visible=!0}),ti.active=!1,on.visible=!1}const kn=new c2(Wu,i=>{for(const t of i)tn[t.id]&&tn[t.id].applyProfile(t);document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(t=>{const e=i.find(n=>n.id===t.dataset.fighterId);e&&(t.textContent=e.name)})},i=>{vt.playButtonTap(),La(i),dt.showToast(`Playing as ${T.profile.name}!`),x.phase==="fighting"||x.phase==="intro"?Da():Ia()});La("player");kn.setSelectedPlayable("player");Ia();document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(i=>{i.addEventListener("click",()=>{vt.unlock(),vt.playButtonTap(),be("tap");const t=i.dataset.fighterId;La(t),kn.setSelectedPlayable(t),cs.setFighter(T.profile.name),Ia(),dt.showToast(`Selected ${T.profile.name}!`)})});const x={phase:"title",level:1,levelTransitioning:!1,bossChar:null,timer:240,introTimer:0,blackoutTimer:0,celebrationTimer:0,celebrationWon:!1,winnerChar:null,lightLevel:1,score:0,barTab:20,bonuses:[],scoreSaved:!1,lastSavedTs:null,tokens:3,combo:0,comboDecay:0,maxCombo:0,takedownCount:0,hitstop:0,slowMoTimer:0,cameraShake:0,camYawOffset:0,grabbedEnemy:null,activeTakedown:null,activeBarSlide:null,pintConsumed:!1,batSwingsLeft:0,batRespawnTimer:0,fightElapsed:0,nextSkylarTime:15,skylarPasses:0,emilyOnBar:!1,emilyHopTimer:0,emilyHopStart:new S,chudEntered:!1,policeChaos:!1,policeSirenTimer:0};function yn(i,t,e=null,n="⭐"){x.score+=t,x.barTab+=Math.round(t*.4),x.bonuses.push({icon:n,label:i,pts:t}),vt.playCashPickup(),be("milestone"),dt.showToast(`${n} ${i}! +${t} PTS`,2600),e&&dt.spawnFloatingNumber(e.clone().add(new S(0,.35,0)),`+${t} ${i}!`,ne,"heal")}const jn=new u2({onPunch:()=>{!kn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&nc()},onShove:()=>{!kn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&ic()},onDodge:()=>{!kn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&Qu()},onInteract:()=>{!kn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&ac()},onCameraDrag:i=>{(x.phase==="intro"||x.phase==="fighting")&&(x.camYawOffset=_t.clamp(x.camYawOffset-i*.0045,-.55,.55))},onFirstTouch:()=>vt.unlock()}),Qn={};let tc=!1,xl=0;window.addEventListener("keydown",i=>{const t=i.code;Qn[t]=!0,!kn.isOpen()&&(x.phase!=="intro"&&x.phase!=="fighting"||(t==="KeyJ"&&nc(),t==="KeyK"&&ic(),(t==="KeyF"||t==="KeyE")&&ac(),(t==="Space"||t==="ShiftLeft")&&(i.preventDefault(),Qu())))});window.addEventListener("keyup",i=>{Qn[i.code]=!1});Ra.addEventListener("mousedown",i=>{kn.isOpen()||x.phase!=="intro"&&x.phase!=="fighting"||(i.button===0?nc():i.button===2?ic():i.button===1&&(tc=!0,xl=i.clientX))});Ra.addEventListener("mousemove",i=>{if(tc){const t=i.clientX-xl;xl=i.clientX,x.camYawOffset=_t.clamp(x.camYawOffset-t*.005,-.55,.55)}});window.addEventListener("mouseup",()=>{tc=!1});Ra.addEventListener("contextmenu",i=>i.preventDefault());dt.onPromptClick=()=>{(x.phase==="intro"||x.phase==="fighting")&&ac()};const x2=document.getElementById("title-screen"),Ku=document.getElementById("end-screen");document.getElementById("btn-play")?.addEventListener("click",()=>{vt.unlock(),vt.playButtonTap(),be("tap"),Da()});document.getElementById("btn-rematch")?.addEventListener("click",()=>{vt.unlock(),vt.playButtonTap(),be("tap"),Da()});document.getElementById("btn-restart-ingame")?.addEventListener("click",()=>{vt.playButtonTap(),Da()});document.getElementById("btn-open-roster")?.addEventListener("click",()=>{vt.playButtonTap(),kn.open()});document.getElementById("btn-roster-ingame")?.addEventListener("click",()=>{vt.playButtonTap(),kn.open()});document.getElementById("btn-end-roster")?.addEventListener("click",()=>{vt.playButtonTap(),kn.open()});document.getElementById("btn-share-title")?.addEventListener("click",async()=>{vt.unlock(),vt.playButtonTap(),be("tap"),await Gu({playerName:T.profile.name,directWhatsApp:!Pa()})});document.getElementById("btn-share-whatsapp")?.addEventListener("click",async()=>{vt.unlock(),vt.playButtonTap(),be("tap"),await Gu({playerName:T.profile.name,won:x.celebrationWon,barTab:x.barTab,maxCombo:x.maxCombo,takedownCount:x.takedownCount,directWhatsApp:!Pa()})});const Gn=document.getElementById("initials-input"),wo=document.getElementById("btn-save-score"),vo=document.getElementById("initials-saved-msg");async function $u(){if(x.scoreSaved)return;const i=Xs(Gn?.value,T.profile.name.slice(0,3));Gn&&(Gn.value=i),x.scoreSaved=!0,wo&&(wo.disabled=!0),Gn&&(Gn.disabled=!0);const t=await cs.submitScore({initials:i,fighter:T.profile.name,score:x.score,barTab:x.barTab,maxCombo:x.maxCombo,takedownCount:x.takedownCount,level:x.level,won:x.celebrationWon});Us=t.ts,x.lastSavedTs=t.ts;const e=cs.getSnapshot();So($l,e.scores,e.isGlobal,Us),So(Xu,e.scores,e.isGlobal,Us),vt.playCashPickup(),be("milestone"),vo&&(vo.textContent=`✅ SAVED AS "${i}" — ${x.score} PTS!`,vo.classList.remove("hidden"))}Gn?.addEventListener("input",()=>{Gn.value=Gn.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)});Gn?.addEventListener("keydown",i=>{i.stopPropagation(),i.key==="Enter"&&(i.preventDefault(),$u())});wo?.addEventListener("click",()=>{vt.unlock(),vt.playButtonTap(),$u()});const Wh=document.getElementById("btn-mute");Wh?.addEventListener("click",()=>{const i=vt.toggleMute();Wh.textContent=i?"🔇":"🔊"});function Da(){vt.unlock(),vt.startJukebox(),Yl(oi,!1),js?.classList.add("hidden"),x2.classList.add("hidden"),Ku.classList.add("hidden"),dt.setVisible(!0),La(Yu),is.reset(),Me=[..._n],Ia(),T.maxHp=Math.max(160,T.profile.maxHp||160),T.resetForMatch(-1.4,1.35,-Math.PI*.85),T.hasBat=!1,T.heldBat.visible=!1,T.hasBottle=!1,T.heldBottle.visible=!1,T.heldPint.visible=!1,_n[0].maxHp=_n[0].profile.maxHp||105,_n[0].resetForMatch(-4.1,.75,Math.PI*.45),_n[1].maxHp=_n[1].profile.maxHp||100,_n[1].resetForMatch(2.5,.25,-Math.PI*.55),x.phase="intro",x.level=1,x.levelTransitioning=!1,x.bossChar=null,x.timer=240,x.introTimer=10,x.blackoutTimer=0,x.celebrationTimer=0,x.winnerChar=null,x.lightLevel=1,x.score=0,x.barTab=20,x.bonuses=[],x.scoreSaved=!1,x.lastSavedTs=null,Us=null,x.tokens=3,x.combo=0,x.maxCombo=0,x.takedownCount=0,x.hitstop=0,x.slowMoTimer=0,x.cameraShake=0,x.camYawOffset=0,x.grabbedEnemy=null,x.activeTakedown=null,x.activeBarSlide=null,x.pintConsumed=!1,x.batSwingsLeft=0,x.batRespawnTimer=0,x.fightElapsed=0,x.nextSkylarTime=15,x.skylarPasses=0,x.emilyOnBar=!1,x.emilyHopTimer=0,x.chudEntered=!1,x.policeChaos=!1,x.policeSirenTimer=0,qs.forEach(i=>{i.isBoss=!1,i.bossCharging=!1,i.bossChargeWindup=0,i.bossChargeTimer=0,i.bossSpecialTimer=0}),te.setBossAura(null),dt.setBlackout(0),dt.showLevelBanner("KIRKWOOD ICE & FUEL CO.","LEVEL 1","CLEAR THE BAR · GRAB A COLD ONE & THE BAT!",2800,"level1"),dt.showDialogue(Ge.profile.name,"Cold one's on the bar if you need a boost before last call!",4.2)}function Zu(){x.phase==="intro"&&(x.phase="blackout",x.blackoutTimer=1.15,vt.playRecordScratch(),dt.showDialogue(Ge.profile.name,"LAST CALL, KIRKWOOD! SETTLE YOUR TAB!",3.2))}function _2(){if(x.level!==1)return;x.phase==="intro"&&(x.phase="fighting",x.lightLevel=1,dt.setBlackout(0));const i=!x.policeChaos;x.policeChaos=!0,x.policeSirenTimer=2.6,oi.setPoliceChaos(!0),js?.classList.remove("hidden"),vt.playPoliceSiren(),vt.playRecordScratch(),vt.playCrowdOoh(),be("ko"),x.cameraShake=.45,oi.knockPropsNear(new S(-2.5,0,0),8.5,3.2),i&&([jl,Ql].forEach((t,e)=>{!t||t===T||(t.root.visible=!0,t.maxHp=t.profile.maxHp||95,t.resetForMatch(-6.2,2.25-e*.9,1.3),t.profile.role="enemy",t.profile.accent=e===0?"blue":"orange",t.aiCooldown=.75+e*.35,Me.includes(t)||Me.push(t),ee.spawnHitBurst(t.position.clone().add(new S(0,1.2,0)),e===0?2658559:16721976,16,4.8))}),Fi.forEach(t=>{t.root.visible&&t.state==="seated"&&(t.cheerTimer=4)}),dt.showLevelBanner("🚨 KIRKWOOD PD RESPONDING 🚨","POLICE RAID!!","YOU HIT KORIE HARIS — COMPLETE BAR CHAOS!!",2600,"boss"),dt.showDialogue("KIRKWOOD PD","FREEZE!! NOBODY TOUCHES KORIE HARIS! EVERYBODY DOWN!!",4))}function y2(){if(x.phase!=="fighting"||x.level>=2)return;x.level=2,x.levelTransitioning=!1,x.activeTakedown=null,x.activeBarSlide=null,x.grabbedEnemy=null,x.policeChaos=!1,js?.classList.add("hidden"),is.reset(),x.timer=Math.max(x.timer,150),Yl(Sa,!0),qs.forEach(a=>{a.root.visible=!1,a.velocity.set(0,0,0),a.isBoss=!1});const i=50;T.root.visible=!0,T.hp=Math.min(T.maxHp,T.hp+i),T.position.set(-.9,0,-1.65),T.facingAngle=.2,T.targetFacing=.2,T.state="idle",T.hasBat=!1,T.heldBat.visible=!1,T.hasBottle=!1,T.heldBottle.visible=!1,dt.spawnFloatingNumber(T.getHeadWorldPosition(),`+${i} PATIO HEAL!`,ne,"heal");const t=["enemy5","enemy6","buddy9","buddy10","buddy5","buddy6","buddy12","enemy3","enemy4","buddy3"].map(a=>tn[a]).filter(a=>a&&a!==T&&a!==Bs).slice(0,7),e=t.slice(0,2),n=t.slice(2,7),s=[[-1.4,.9,-.4],[1.35,.75,-2.5]];e.forEach((a,r)=>{const[l,h,c]=s[r];a.root.visible=!0,a.maxHp=a.profile.maxHp||105,a.resetForMatch(l,h,c),a.profile.role="enemy",a.profile.accent=r===0?"orange":"blue",a.aiCooldown=1.2+r*.4});const o=[[-3.55,-.85,Math.PI/2,"seated"],[-2.75,-1.68,0,"seated"],[3.48,-.75,-Math.PI/2,"seated"],[2.65,-1.58,0,"seated"],[3.15,1.55,-Math.PI/2,"seated"]];n.forEach((a,r)=>{const[l,h,c,u]=o[r];a.root.visible=!0,a.maxHp=a.profile.maxHp||85,a.resetForMatch(l,h,c),a.profile.role="regular",a.state=u,a.heldPint.visible=!0,a.provoked=!1}),Me=[...e],Fi=[...n],vt.playRecordScratch(),vt.playCrowdOoh(),be("milestone"),x.cameraShake=.24,dt.showLevelBanner("LEVEL 2 · BACK PATIO DECK","HELIOS CANTINA","RED DECK SHOWDOWN · 8 CREW OUTSIDE · +50 HP HEAL!",2900,"level2"),dt.showDialogue(e[0].profile.name,"WELCOME TO HELIOS CANTINA! NOBODY LEAVES THE BACK DECK!",3.6)}function M2(){if(x.phase!=="fighting"||x.level>=3)return;x.level=3,x.levelTransitioning=!1,x.activeTakedown=null,x.activeBarSlide=null,x.grabbedEnemy=null,x.policeChaos=!1,js?.classList.add("hidden"),is.reset(),x.timer=Math.max(x.timer,150),Yl(wa,!0),qs.forEach(s=>{s.root.visible=!1,s.velocity.set(0,0,0),s.isBoss=!1});const i=Bs&&Bs!==T?Bs:tn.enemy5!==T?tn.enemy5:tn.enemy1;x.bossChar=i;const t=60;T.root.visible=!0,T.hp=Math.min(T.maxHp,T.hp+t),T.position.set(1.6,0,.75),T.facingAngle=-Math.PI/2,T.targetFacing=-Math.PI/2,T.state="idle",T.hasBat=!1,T.heldBat.visible=!1,T.hasBottle=!1,T.heldBottle.visible=!1,dt.spawnFloatingNumber(T.getHeadWorldPosition(),`+${t} FINAL BOSS HEAL!`,ne,"heal"),i.root.visible=!0,i.maxHp=260,i.resetForMatch(-1.75,.25,Math.PI/2),i.profile.role="enemy",i.profile.accent="orange",i.isBoss=!0,i.bossSpecialTimer=4.6,i.bossCharging=!1,i.bossChargeWindup=0,i.bossChargeTimer=0,i.bossChargeDir=new S(1,0,0),i.aiCooldown=1.5,i.heldPint.visible=!1,i.provoked=!0;const e=["enemy1","enemy2","buddy3"].map(s=>tn[s]).filter(s=>s&&s!==T&&s!==i),n=[[-.9,-2.55,.1],[0,-2.6,0],[.9,-2.55,-.1]];e.forEach((s,o)=>{const[a,r,l]=n[o];s.root.visible=!0,s.resetForMatch(a,r,l),s.profile.role="regular",s.state="idle",s.heldPint.visible=!0,s.provoked=!1}),Me=[i],Fi=[...e],vt.playRecordScratch(),vt.playCrowdOoh(),be("ko"),x.cameraShake=.32,ee.spawnHitBurst(i.position.clone().add(new S(0,1.1,0)),16729156,24,5.8),dt.showLevelBanner("LEVEL 3 · FINAL BOSS",`LEVEL 3: ${i.profile.name}`,"OUT FRONT ON 215 N. KIRKWOOD RD · +60 HP HEAL!",3e3,"boss"),dt.showDialogue(i.profile.name,`LEVEL 3!! TAKE IT OUT FRONT ON KIRKWOOD RD — ${i.profile.name} IS THE FINAL BOSS!!`,4.2)}function To(i){if(x.phase==="celebration"||x.phase==="victory"||x.phase==="defeat")return;const t=i?T:Me.find(l=>l.state!=="ko")||Me[0];x.phase="celebration",x.celebrationWon=i,x.celebrationTimer=0,x.winnerChar=t,x.activeTakedown=null,x.activeBarSlide=null,x.grabbedEnemy=null,x.policeChaos=!1,oi.setPoliceChaos(!1),js?.classList.add("hidden"),te.setBossAura(null),t.state="chug",t.chugTimer=0,t.velocity.set(0,0,0),t.isDazed=!1,t.hasBat=!1,t.heldBat.visible=!1,t.hasBottle=!1,t.heldBottle.visible=!1,t.heldPint.visible=!0,t.heldPint.position.set(0,-.26,.06),t.heldPint.rotation.set(Math.PI/2,0,0),t.heldPintBeer.visible=!0,t.heldPintBeer.scale.y=1,t.heldPintBeer.position.y=.064,t.heldPintFoam.visible=!0,t.heldPintFoam.scale.set(1,1,1),t.heldPintFoam.position.y=.152,t.heldPintStream&&(t.heldPintStream.visible=!1),t.foamMustache&&(t.foamMustache.visible=!1),t.targetFacing=0,t.facingAngle=0,dt.setVisible(!1),jn.setVisible(!1),vt.playChugCelebration(),be("chug"),Qs();const e=document.getElementById("end-eyebrow"),n=document.getElementById("end-title"),s=document.getElementById("end-subtitle"),o=document.getElementById("end-stats"),a=document.getElementById("end-bonuses");if(i?(e.textContent="ALL 3 LEVELS CLEARED · BOSS MULESY DEFEATED",n.textContent=`${t.profile.name} TAKES THE CROWN!`,s.textContent=`${t.profile.name} conquered Ice & Fuel, cleared Helios Cantina, and KO'd Boss ${x.bossChar?.profile.name||"MULESY"} out on N. Kirkwood Rd!`):(e.textContent=`LEVEL ${x.level} · LAST CALL`,n.textContent=`${t.profile.name} WINS THE BAR!`,s.textContent=T.hp<=0?`${t.profile.name} chugs the victory pint over ${T.profile.name}. Enter your initials and run it back!`:`${Ge.profile.name} called last call before you finished Level ${x.level}. Enter your initials and run it back!`),o.innerHTML=`
    <div class="stat-tile"><div class="val">${x.score}</div><div class="lbl">Final Score</div></div>
    <div class="stat-tile"><div class="val">LVL ${x.level}</div><div class="lbl">${i?"Boss Cleared":"Reached"}</div></div>
    <div class="stat-tile"><div class="val">${x.maxCombo}x</div><div class="lbl">Best Combo</div></div>
  `,a)if(x.bonuses.length>0){const l=new Map;for(const h of x.bonuses){const c=`${h.icon} ${h.label}`,u=l.get(c)||{icon:h.icon,label:h.label,pts:0,count:0};u.pts+=h.pts,u.count+=1,l.set(c,u)}a.innerHTML=[...l.values()].map(h=>`<span class="bonus-pill">${h.icon} ${h.label}${h.count>1?` ×${h.count}`:""} +${h.pts}</span>`).join(""),a.classList.remove("hidden")}else a.innerHTML="",a.classList.add("hidden");x.scoreSaved=!1,Gn&&(Gn.disabled=!1,Gn.value=i2(T.profile.name.slice(0,3))),wo&&(wo.disabled=!1),vo&&vo.classList.add("hidden");const r=cs.getSnapshot();So($l,r.scores,r.isGlobal,null)}function hs(){return Fi.filter(i=>!Me.includes(i))}function Ju(){return Me.filter(i=>i.state!=="ko").length}function _l(i,t="bump"){if(!i||!i.root.visible||i===Ge||i===T||i.state==="ko"||i.state==="bar_dance"||Me.includes(i)||x.level>=3)return!1;if(x.level<3&&i===Bs&&Bs!==T)return(!i._bossTeaseCd||i._bossTeaseCd<=0)&&(i._bossTeaseCd=4,dt.showDialogue(i.profile.name,"EASY PAL — SAVE IT FOR LEVEL 3 OUT FRONT! I'M THE BOSS!",2.5)),!1;if(Ju()>=v2)return!1;if(i.state==="seated"){i.heldPint.visible=!1,vt.playGlassCrash(),te.knockPropsNear(i.position,1.3,3.2);const s=i.position.z<-2.4?.95:.75;i.position.z+=s}i.provoked=!0,i.state==="seated"&&(i.state="idle"),i.aiCooldown=.9+Math.random()*.5,Me.push(i),vt.playCrowdOoh(),dt.spawnFloatingNumber(i.getHeadWorldPosition(),"JOINED BRAWL!",ne,"heavy");const e=i.profile.lines?.taunt||[`HEY! YOU BUMPED MY DRINK, ${T.profile.name}!`,`WATCH IT! NOW YOU'RE DEALING WITH ${i.profile.name}!`,"YOU SPILLED MY BEER — LET'S GO!"],n=t==="bump"?`Hey! Watch it — ${ki(e,"Let's go!")}`:ki(e,"Let's go!");return dt.showDialogue(i.profile.name,n,2.8),!0}function yl(){return!te.pickupBat.visible||T.hasBat||x.activeTakedown?!1:Math.hypot(T.position.x-te.pickupBat.position.x,T.position.z-te.pickupBat.position.z)<2.2}function ec(i=99,t=!1,e=!1){let n=null,s=i;const o=e?[...Me,...hs(),Ge]:Me;for(const a of o){if(!a||!a.root.visible||a.state==="ko"||t&&a.state==="knockdown")continue;const r=T.position.distanceTo(a.position);r<s&&(s=r,n=a)}return n}function ju(){if(x.phase!=="fighting"||x.activeTakedown||x.activeBarSlide)return null;const i=[...Me,...hs().filter(t=>t.provoked&&t.state!=="seated")];for(const t of te.hotspots)if(!((t.id==="bar_counter"?Math.hypot(Math.max(0,Math.max(-6.3-T.position.x,T.position.x-.5)),T.position.z- -1.1):Math.hypot(T.position.x-t.pos.x,T.position.z-t.pos.z))>t.triggerRadius))for(const n of i){if(n.state==="ko"||n.state==="knockdown"||n.state==="bar_slide")continue;const s=t.id==="bar_counter"?Math.hypot(Math.max(0,Math.max(-6.3-n.position.x,n.position.x-.5)),n.position.z- -1.1):Math.hypot(n.position.x-t.pos.x,n.position.z-t.pos.z),o=T.position.distanceTo(n.position);if(s<t.triggerRadius+1.2&&o<2.75)return{hotspot:t,target:n}}return null}function Ns(i=1){if(x.combo+=i,x.maxCombo=Math.max(x.maxCombo,x.combo),x.comboDecay=3,x.score+=i*6,Qv(x.combo)){vt.playComboMilestone(x.combo),be("milestone");const t=zu(x.combo);t&&dt.spawnFloatingNumber(T.getHeadWorldPosition(),t.label,ne,"heavy"),x.combo===5?yn("5x COMBO STREAK",50,T.getHeadWorldPosition(),"🔥"):x.combo===10?yn("10x UNSTOPPABLE",100,T.getHeadWorldPosition(),"🔥"):x.combo===15&&yn("15x KIRKWOOD LEGEND",150,T.getHeadWorldPosition(),"🔥")}}function nc(){if(x.activeTakedown||T.state==="hit"||T.state==="knockdown"||T.state==="ko")return;if(x.grabbedEnemy){oc();return}if(T.state==="punch"&&T.stateTimer>.12)return;dt.pulseButton("punch"),T.comboStep=T.comboStep%3+1,vt.playWhoosh(T.hasBat||T.comboStep===3),T.comboResetTimer=.95,T.state="punch",T.stateTimer=T.comboStep===3?.36:.27,T.attackHasHit=!1;const i=ec(2.75,!0,!0);if(i){const t=i.position.x-T.position.x,e=i.position.z-T.position.z;T.targetFacing=Math.atan2(t,e);const n=Math.hypot(t,e);n>.95&&i!==Ge&&(T.velocity.x+=t/n*3.8,T.velocity.z+=e/n*3.8)}}function ic(){if(x.activeTakedown||T.state==="hit"||T.state==="knockdown"||T.state==="ko")return;if(dt.pulseButton("shove"),x.grabbedEnemy){oc();return}const i=ec(2.35,!0,!0);if(i&&i!==Ge&&i.state!=="bar_dance"&&i.state!=="bar_slide"&&(i.isDazed||i.state==="hit"||i.hp<=i.maxHp*.55)){x.grabbedEnemy=i,T.state="grab",T.stateTimer=2.4,i.state="grabbed",i.velocity.set(0,0,0),vt.playWhoosh(!0),be("shove"),dt.showDialogue(T.profile.name,`Get over here, ${i.profile.name}! Throw 'em at the bar or jukebox!`,2);return}T.state==="shove"&&T.stateTimer>.1||(vt.playWhoosh(!1),T.state="shove",T.stateTimer=.34,T.attackHasHit=!1,i&&(T.targetFacing=Math.atan2(i.position.x-T.position.x,i.position.z-T.position.z)))}function sc(i,t=0){if(!i||i===Ge||i.state==="ko")return;x.grabbedEnemy===i&&(x.grabbedEnemy=null);const e=_t.clamp(i.position.x,-5.4,.35);let n=t;Math.abs(n)<.25?n=e>-2.8?-1:1:(n=Math.sign(n),n<0&&e<-4.6&&(n=1),n>0&&e>-1&&(n=-1));const s=n<0?-6.35:.72,o=n<0?-6.75:1.55,a=n<0?-.55:-1.25;i.state="bar_slide",i.isDazed=!1,i.daze=0,i.velocity.set(0,0,0),i.facingAngle=n<0?-Math.PI/2:Math.PI/2,i.targetFacing=i.facingAngle,T.state="shove",T.stateTimer=.42,x.activeBarSlide={target:i,startPos:i.position.clone(),startX:e,endX:s,landingX:o,landingZ:a,dirX:n,timer:0,hopDur:.22,slideDur:.78,fallDur:.34,impactDone:!1},vt.playWoodSlam(),vt.playWhoosh(!0),vt.playCrowdOoh(),be("heavy"),x.cameraShake=.22,x.hitstop=.05,dt.showDialogue(T.profile.name,`SLIDE DOWN THE OAK BAR, ${i.profile.name}!!`,2.4),dt.spawnFloatingNumber(i.getHeadWorldPosition(),"BAR SLIDE!!",ne,"heavy")}function b2(i){if(!i||i.jukeboxSmashCooldown>0)return;i.jukeboxSmashCooldown=1.8;const t=te.smashJukebox(),e=new S(-6.35,1.15,.55),n=t?45:30;i.hp=Math.max(0,i.hp-n),i.isDazed=!1,i.daze=0,i.state="knockdown",i.stateTimer=1.6,i.velocity.set(5.2,0,(Math.random()-.5)*2.4),i.triggerHitFlash(),x.hitstop=.1,x.slowMoTimer=.26,x.cameraShake=.42,x.barTab+=t?30:15,x.takedownCount+=1,Ns(2),vt.playJukeboxSmash(),vt.playCrowdOoh(),be("ko"),dt.flashHit(!1),ee.spawnElectricSparks(e,26),ee.spawnGlassShards(e,5431551,26),ee.spawnHitBurst(e,16754219,22,6.2),ee.spawnDustPuff(new S(-6.2,.2,.55),14),te.knockPropsNear(e,2.6,5.2),dt.spawnFloatingNumber(i.getHeadWorldPosition(),t?`JUKEBOX SMASHED!! -${n}`:`ELECTRIC ZAP! -${n}`,ne,"heavy"),t?(yn("JUKEBOX SMASHER",75,e,"🎵"),dt.showDialogue(Ge.profile.name,"MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!",3.6)):(x.score+=30,dt.showDialogue(i.profile.name,"BZZZT!! WATCH THE LIVE WIRES!!",2.2)),Qs(),i.hp<=0&&to(i)}function oc(){const i=x.grabbedEnemy;if(!i)return;x.grabbedEnemy=null;const t=Math.sin(T.facingAngle),e=Math.cos(T.facingAngle);if(x.level===1&&T.position.x>-6.5&&T.position.x<1.15&&T.position.z<.2&&e<.35){sc(i,t);return}i.state="knockdown",i.stateTimer=1.55,i.isDazed=!1,i.daze=0,i.thrownByPlayer=!0;const s=T.profile.damageMult||1,o=Math.round(32*s);i.velocity.set(t*(12.8*Math.min(1.25,s)),0,e*(12.8*Math.min(1.25,s))),i.hp=Math.max(0,i.hp-o),i.triggerHitFlash(),T.state="shove",T.stateTimer=.32,vt.playWoodSlam(),vt.playCrowdOoh(),be("heavy"),x.cameraShake=.24,x.hitstop=.055,x.barTab+=10,x.score+=20,dt.spawnFloatingNumber(i.getHeadWorldPosition(),`THROWN! -${o}`,ne,"heavy"),ee.spawnHitBurst(i.position.clone().add(new S(0,1.1,0)),16756285,16,5.2),ee.spawnDustPuff(i.position.clone().add(new S(0,.15,0)),10),Qs(),i.hp<=0&&to(i)}function Qu(){if(x.activeTakedown||x.grabbedEnemy||T.state==="knockdown"||T.state==="ko"||T.state==="dodge")return;vt.playDodgeWhoosh(),be("dodge"),ee.spawnDustPuff(T.position.clone().add(new S(0,.12,0)),8),T.state="dodge",T.stateTimer=.26,T.invulnTimer=.36;const i=td();i.lengthSq()>.01?(T.velocity.x=i.x*9.5,T.velocity.z=i.z*9.5,T.targetFacing=Math.atan2(i.x,i.z)):(T.velocity.x=Math.sin(T.facingAngle)*8.5,T.velocity.z=Math.cos(T.facingAngle)*8.5)}function ac(){if(x.phase==="intro"&&!x.pintConsumed&&Math.hypot(T.position.x-te.pickupPint.position.x,T.position.z-(te.pickupPint.position.z+.8))<2.3){x.pintConsumed=!0,te.pickupPint.visible=!1,T.maxHp=190,T.hp=190,vt.playPintDrink(),be("tap"),dt.spawnFloatingNumber(T.getHeadWorldPosition(),"+30 COLD ONE!",ne,"heal"),dt.showDialogue(T.profile.name,"Ahhh, ice cold! Ready for last call.",2.2);return}if(yl()){te.pickupBat.visible=!1,T.hasBat=!0,T.heldBat.visible=!0,T.hasBottle=!1,T.heldBottle.visible=!1,x.batSwingsLeft=10,vt.playWoodSlam(),be("bat"),dt.spawnFloatingNumber(T.getHeadWorldPosition(),"BAT EQUIPPED! (10 SWINGS)",ne,"heal"),dt.showDialogue(T.profile.name,"Batter up, Kirkwood!",2.2);return}const i=ju();if(i){const{hotspot:t,target:e}=i;if(x.grabbedEnemy===e&&(x.grabbedEnemy=null),t.id==="bar_counter"){sc(e,Math.sin(T.facingAngle));return}x.activeTakedown={hotspot:t,target:e,timer:0,duration:1.18,impactDone:!1},T.state="takedown_atk",e.state="takedown_vic",T.velocity.set(0,0,0),e.velocity.set(0,0,0);const n=Math.atan2(t.pos.x-T.position.x,t.pos.z-T.position.z);T.targetFacing=n,T.facingAngle=n,e.facingAngle=n+Math.PI;const s=ki(T.profile.lines?.takedown,"WELCOME TO ICE & FUEL!");dt.showDialogue(T.profile.name,s,2.4),vt.playWhoosh(!0);return}if(!T.hasBat&&!T.hasBottle&&!x.activeTakedown){const t=te.findNearestBottle(T.position,2.15);t&&te.takeBottle(t)&&(T.hasBottle=!0,T.bottleTint=t.glassTint||13204264,T.heldBottleGlassMat.color.setHex(T.bottleTint),T.heldBottle.visible=!0,vt.playButtonTap(),be("tap"),dt.spawnFloatingNumber(T.getHeadWorldPosition(),"BOTTLE GRABBED!",ne,"heal"),dt.showDialogue(T.profile.name,"Somebody's about to wear this longneck!",2))}}function Qs(){const i=hs().filter(t=>t.state==="seated");if(i.forEach(t=>{t.cheerTimer=1.6}),i.length>0&&Math.random()<.65){const t=i[Math.floor(Math.random()*i.length)],e=t.profile.lines?.cheer||t.profile.lines?.taunt||["GET HIM!"];dt.showDialogue(t.profile.name,ki(e,"GET HIM!"),2.3)}}function to(i){i.hp=0,i.state="ko",i.isDazed=!1,vt.playKO(),be("ko"),ee.spawnKoBurst(i.position.clone().add(new S(0,1.15,0))),x.hitstop=.13,x.slowMoTimer=.24,x.cameraShake=.38;const t=i.position.clone().sub(T.position).setY(0);t.lengthSq()>.001&&(t.normalize(),i.velocity.set(t.x*7.2,0,t.z*7.2)),Me.includes(i)&&(x.barTab+=25),x.score+=50;const e=i.getHeadWorldPosition();i.isBoss?yn(`${i.profile.name} BOSS SLAYER`,250,e,"👑"):i.profile.id==="buddy9"?yn("BRAD KO BONUS",100,e,"🏈"):i.profile.id==="chud"?yn("CHUD SLAYER",100,e,"👴"):i.profile.id==="cop1"||i.profile.id==="cop2"?yn("ESCAPED KIRKWOOD PD",100,e,"🚨"):i.profile.id==="buddy10"&&yn("LIL RO UPSET",75,e,"💪"),T.hp>0&&T.hp<T.maxHp&&(T.hp=Math.min(T.maxHp,T.hp+20),dt.spawnFloatingNumber(T.getHeadWorldPosition(),"+20 KO RUSH!",ne,"heal")),dt.spawnFloatingNumber(e,"KNOCKOUT!",ne,"heavy"),Qs(),Me.every(n=>n.state==="ko")&&(x.level===1&&!x.levelTransitioning?(x.levelTransitioning=!0,yn("LEVEL 1 CLEARED",75,T.getHeadWorldPosition(),"🍻"),setTimeout(()=>{x.phase==="fighting"&&y2()},1200)):x.level===2&&!x.levelTransitioning?(x.levelTransitioning=!0,yn("HELIOS CANTINA CLEARED",125,T.getHeadWorldPosition(),"🌮"),setTimeout(()=>{x.phase==="fighting"&&M2()},1200)):x.level>=3&&setTimeout(()=>{x.phase==="fighting"&&To(!0)},1250))}function td(){let i=0,t=0;(Qn.KeyW||Qn.ArrowUp)&&(t-=1),(Qn.KeyS||Qn.ArrowDown)&&(t+=1),(Qn.KeyA||Qn.ArrowLeft)&&(i-=1),(Qn.KeyD||Qn.ArrowRight)&&(i+=1);const e=jn.getMoveVector();i+=e.x,t+=e.z;const n=new S(i,0,t),s=n.length();return s>.001&&(s>1&&n.divideScalar(s),n.applyAxisAngle(new S(0,1,0),x.camYawOffset)),n}function Eo(i){const t=te.bounds;i.position.x=_t.clamp(i.position.x,t.minX,t.maxX),i.position.z=_t.clamp(i.position.z,t.minZ,t.maxZ);const e=i.radius;for(const n of te.colliders){const s=_t.clamp(i.position.x,n.minX,n.maxX),o=_t.clamp(i.position.z,n.minZ,n.maxZ),a=i.position.x-s,r=i.position.z-o,l=a*a+r*r;if(l<e*e){const h=Math.sqrt(l);if(h>1e-4){const c=e-h;i.position.x+=a/h*c,i.position.z+=r/h*c}else i.position.z=n.maxZ+e}}}function S2(i){for(let t=0;t<i.length;t++)for(let e=t+1;e<i.length;e++){const n=i[t],s=i[e];if(n.state==="ko"||s.state==="ko"||n.state==="grabbed"||s.state==="grabbed")continue;const o=s.position.x-n.position.x,a=s.position.z-n.position.z,r=Math.hypot(o,a),l=n.radius+s.radius;if(r>.001&&r<l){const h=(l-r)*.5,c=o/r,u=a/r;n.position.x-=c*h,n.position.z-=u*h,s.position.x+=c*h,s.position.z+=u*h,n.state==="knockdown"&&n.velocity.length()>4.5&&Me.includes(s)&&s.state!=="knockdown"&&(s.state="knockdown",s.stateTimer=1.2,s.hp=Math.max(0,s.hp-15),s.velocity.set(c*5.5,0,u*5.5),s.triggerHitFlash(),vt.playPunch(3),be("heavy"),ee.spawnDustPuff(s.position.clone().add(new S(0,.15,0)),8),dt.spawnFloatingNumber(s.getHeadWorldPosition(),"STRIKE! -15",ne,"heavy"),s.hp<=0&&to(s))}}}const Xh=new Iu;function w2(i){const t=x.activeTakedown;if(!t)return;t.timer+=i;const e=Math.min(1,t.timer/t.duration),{hotspot:n,target:s}=t,o=n.pos.clone();if(o.y=0,n.id==="surfboard"){const a=te.surfboardGroup;e<.55?(a.position.lerp(T.position.clone().add(new S(.4,.35,.2)),i*10),a.rotation.z=_t.lerp(a.rotation.z,1.3,i*10),a.rotation.y+=i*12):(a.position.lerp(new S(6.65,0,-3.55),i*6),a.rotation.set(-.09,-.58,0))}else n.id==="bar_counter"?e<.65&&(s.position.x=_t.lerp(s.position.x,n.pos.x+(e-.3)*2.2,i*8),s.position.z=_t.lerp(s.position.z,-1.2,i*10)):(s.position.x=_t.lerp(s.position.x,o.x,i*7),s.position.z=_t.lerp(s.position.z,o.z+.35,i*7));if(!t.impactDone&&e>=.52){if(t.impactDone=!0,x.hitstop=.09,x.cameraShake=.34,x.barTab+=n.tabBonus,x.score+=40,x.takedownCount+=1,Ns(2),s.hp=Math.max(0,s.hp-n.damage),s.isDazed=!1,s.daze=0,s.triggerHitFlash(),dt.flashHit(!1),be("heavy"),vt.playWoodSlam(),vt.playCrowdOoh(),n.id==="draft_taps")vt.playBeerSpray(),ee.spawnBeerSpray(n.pos.clone().add(new S(0,.1,.2)),30);else if(n.id==="bar_counter")vt.playGlassCrash(),ee.spawnWoodSplinters(n.pos,14);else if(n.id==="dining_table")vt.playTableScrape(),ee.spawnWoodSplinters(n.pos,18),ee.spawnDustPuff(n.pos.clone().setY(.15),12);else if(n.id==="jukebox"){const r=te.smashJukebox();vt.playJukeboxSmash(),ee.spawnElectricSparks(n.pos,24),ee.spawnGlassShards(n.pos,5431551,22),x.slowMoTimer=.24,r&&yn("JUKEBOX SMASHER",75,n.pos,"🎵"),dt.showDialogue(Ge.profile.name,"MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!",3.4)}else n.id==="surfboard"&&(vt.playBatCrack(),ee.spawnWoodSplinters(n.pos,16));te.knockPropsNear(n.pos,2.8,5.5)&&vt.playGlassCrash(),ee.spawnHitBurst(n.pos,16762946,22,6.2),dt.spawnFloatingNumber(s.getHeadWorldPosition(),`${n.label}! -${n.damage}`,ne,"heavy"),Qs()}if(e>=1){if(T.state="idle",s.hp<=0)to(s);else{s.state="knockdown",s.stateTimer=1.45;const a=s.position.clone().sub(T.position);a.y=0,a.lengthSq()<.01&&a.set(0,0,1),a.normalize(),s.velocity.set(a.x*6.5,0,a.z*6.5),ee.spawnDustPuff(s.position.clone().add(new S(0,.12,0)),10)}x.activeTakedown=null}}function T2(i){const t=x.activeBarSlide;if(!t)return;t.timer+=i;const{target:e}=t,n=1.16,s=-1.84;if(t.timer<t.hopDur){const o=t.timer/t.hopDur,a=o*o*(3-2*o);e.position.x=_t.lerp(t.startPos.x,t.startX,a),e.position.z=_t.lerp(t.startPos.z,s,a),e.position.y=_t.lerp(0,n,a)+Math.sin(o*Math.PI)*.45}else if(t.timer<t.hopDur+t.slideDur){const o=(t.timer-t.hopDur)/t.slideDur,a=1-Math.pow(1-o,1.35);e.position.x=_t.lerp(t.startX,t.endX,a),e.position.y=n,e.position.z=s,te.sweepBarTopAtX(e.position.x,t.dirX)&&(x.cameraShake=Math.max(x.cameraShake,.16),ee.spawnWoodSplinters(e.position.clone().add(new S(0,.15,.15)),5)),Math.random()<i*18&&ee.spawnDustPuff(e.position.clone().add(new S(0,.08,.15)),1)}else if(t.timer<t.hopDur+t.slideDur+t.fallDur){const o=(t.timer-t.hopDur-t.slideDur)/t.fallDur;e.position.x=_t.lerp(t.endX,t.landingX,o),e.position.z=_t.lerp(s,t.landingZ,o),e.position.y=_t.lerp(n,0,o*o)+Math.sin(o*Math.PI)*.25}else{e.position.set(t.landingX,0,t.landingZ),Eo(e);const o=48;e.hp=Math.max(0,e.hp-o),e.triggerHitFlash(),x.hitstop=.08,x.slowMoTimer=.2,x.cameraShake=.34,x.barTab+=25,x.takedownCount+=1,Ns(2),yn("OAK BAR SLIDER",60,e.getHeadWorldPosition(),"🍻"),vt.playWoodSlam(),vt.playGlassCrash(),vt.playCrowdOoh(),be("heavy"),dt.flashHit(!1),ee.spawnHitBurst(e.position.clone().add(new S(0,.4,0)),16762946,22,5.8),ee.spawnDustPuff(e.position.clone().add(new S(0,.15,0)),14),te.knockPropsNear(e.position,2.4,5.5),dt.spawnFloatingNumber(e.getHeadWorldPosition(),`BAR SLIDE!! -${o}`,ne,"heavy"),Qs(),x.activeBarSlide=null,e.hp<=0?to(e):(e.state="knockdown",e.stateTimer=1.5,e.velocity.set(t.dirX*3.5,0,2.4))}}function E2(i){if(!x.activeTakedown){if(x.grabbedEnemy){const t=x.grabbedEnemy,e=Math.sin(T.facingAngle),n=Math.cos(T.facingAngle);t.position.set(T.position.x+e*.72,0,T.position.z+n*.72),t.facingAngle=T.facingAngle+Math.PI,T.stateTimer-=i,T.stateTimer<=0&&oc()}if(T.state==="punch"||T.state==="shove"||T.state==="dodge"||T.state==="hit"||T.state==="knockdown"){if(T.stateTimer-=i,(T.state==="punch"||T.state==="shove")&&!T.attackHasHit&&T.stateTimer<.2){const t=Math.sin(T.facingAngle),e=Math.cos(T.facingAngle),n=[...Me,...hs(),Ge],s=T.state==="punch"&&T.hasBat,o=T.state==="punch"&&T.hasBottle;let a=0;for(const c of n){if(!c||!c.root.visible||c.state==="ko"||c.state==="knockdown"||c.state==="grabbed"||c.state==="bar_dance"||c.state==="bar_slide")continue;const u=c.position.x-T.position.x,d=c.position.z-T.position.z,f=Math.hypot(u,d),g=c===Ge?2.55:s?2.25:o?1.95:T.state==="shove"?1.65:1.6;if(f<=g&&((u*t+d*e)/Math.max(.001,f)>(s?.05:.2)||f<1)){if(T.attackHasHit=!0,a+=1,c===Ge&&Ge.root.visible){c.state="hit",c.stateTimer=.55,c.triggerHitFlash(),vt.playGlassCrash(),vt.playBeerSpray(),be("ko"),x.barTab=Math.max(0,x.barTab-10),ee.spawnBeerSpray(c.getHeadWorldPosition(),26),te.knockPropsNear(new S(c.position.x,1.15,-1.8),2.4,4.5),dt.spawnFloatingNumber(c.getHeadWorldPosition(),"🚨 POLICE CALLED!!",ne,"heavy"),dt.showDialogue(c.profile.name,"THAT'S IT!! CALLING KIRKWOOD PD!! EVERYBODY RUN!!",3.2);const p=T.position.z<-2.2?3.5:5.5;T.velocity.z+=p,_2();break}if(x.phase==="intro"&&c!==Ge&&Zu(),!Me.includes(c)&&c!==Ge&&!_l(c,"hit")&&c.state==="seated"){c.heldPint.visible=!1,c.provoked=!0,vt.playGlassCrash(),te.knockPropsNear(c.position,1.6,4.2);const _=c.position.z<-2.5?new S(0,0,1):new S(t,0,Math.max(.5,e)).normalize();c.position.addScaledVector(_,.55)}const m=new S(t,.25,e).normalize();if(T.state==="shove"){const p=Math.round(14*(T.profile.damageMult||1));c.hp=Math.max(0,c.hp-p),c.daze=Math.min(100,c.daze+55),c.state=Me.includes(c)?"hit":"knockdown",c.stateTimer=Me.includes(c)?.45:1.15,c.velocity.set(t*8.2,0,e*8.2),c.triggerHitFlash(),vt.playPunch(2),be("shove"),x.cameraShake=.14,ee.spawnHitBurst(c.position.clone().add(new S(0,1.2,0)),8115954,12,4.4),ee.spawnDustPuff(c.position.clone().add(new S(0,.12,0)),7),dt.spawnFloatingNumber(c.getHeadWorldPosition(),`SHOVE -${p}`,ne),te.knockPropsNear(c.position,1.35,3.8),c.profile.id==="buddy5"&&dt.showDialogue(c.profile.name,"Ye",1.8)}else if(o){c.hp=Math.max(0,c.hp-46),c.daze=100,c.state="hit",c.stateTimer=.65,c.velocity.set(t*6.8,0,e*6.8),c.triggerHitFlash(),T.hasBottle=!1,T.heldBottle.visible=!1,vt.playGlassCrash(),vt.playPunch(3),vt.playCrowdOoh(),be("heavy"),x.hitstop=.085,x.cameraShake=.28,dt.flashHit(!1),Ns(2),x.barTab+=12;const _=c.getHeadWorldPosition();yn("LONGNECK SMASH",40,_,"🍾"),ee.spawnGlassShards(_,T.bottleTint||13204264,24),ee.spawnBeerSpray(_,18),ee.spawnHitBurst(_,16770180,16,5.2),dt.spawnFloatingNumber(_,"BOTTLE SMASH! -46",ne,"heavy"),dt.showDialogue(c.profile.name,"WHOA!! YOU JUST SMASHED A BOTTLE ON MY HEAD!",2.5)}else if(s){const p=T.comboStep===3,_=p?52:34;c.hp=Math.max(0,c.hp-_),c.daze=Math.min(100,c.daze+(p?85:58)),c.state=p?"knockdown":"hit",c.stateTimer=p?1.25:.45,c.velocity.set(t*(p?10.5:6.4),0,e*(p?10.5:6.4)),c.triggerHitFlash(),vt.playBatCrack(),be("bat"),x.hitstop=p?.085:.045,x.cameraShake=p?.28:.16,dt.flashHit(!1),Ns(1),p&&(x.barTab+=10);const w=c.position.clone().add(new S(0,1.25,0));ee.spawnHitBurst(w,16766287,p?22:14,6.2),ee.spawnWoodSplinters(w,p?16:9),ee.spawnSweatSplash(c.getHeadWorldPosition(),m,10),te.knockPropsNear(c.position,1.8,4.8),dt.spawnFloatingNumber(c.getHeadWorldPosition(),p?`HOME RUN! -${_}`:`CRACK! -${_}`,ne,"heavy"),c.profile.id==="buddy5"&&dt.showDialogue(c.profile.name,"Ye",1.8)}else{const p=T.comboStep===3,_=Math.round((p?26:14)*(T.profile.damageMult||1));c.hp=Math.max(0,c.hp-_),c.daze=Math.min(100,c.daze+(p?48:30)),c.state=p&&!Me.includes(c)?"knockdown":"hit",c.stateTimer=p?Me.includes(c)?.5:1.2:.34,c.velocity.set(t*(p?6.5:3.2),0,e*(p?6.5:3.2)),c.triggerHitFlash(),vt.playPunch(T.comboStep),be(p?"heavy":"light"),x.hitstop=p?.06:.025,x.cameraShake=p?.18:.08,dt.flashHit(!1),Ns(1),p&&Me.includes(c)&&(x.barTab+=5);const w=T.getRightHandWorldPosition();ee.spawnHitBurst(w,p?16756275:16770180,p?16:9,p?5.2:3.6),ee.spawnSweatSplash(c.getHeadWorldPosition(),m,p?12:6),dt.spawnFloatingNumber(c.getHeadWorldPosition(),`-${_}`,ne,p?"heavy":""),c.profile.id==="buddy5"?dt.showDialogue(c.profile.name,"Ye",1.8):Math.random()<.28&&c.profile.lines?.hurt&&dt.showDialogue(c.profile.name,ki(c.profile.lines.hurt,"Ow!"),1.8)}if(c.hp>0&&c.daze>=100&&!c.isDazed){c.isDazed=!0,c.dazeTimer=5.5;const p=c.profile.lines?.dazed||["Whoa, easy...","My head's spinnin'..."];dt.showDialogue(c.profile.name,ki(p,"Dizzy..."),2.2)}if(c.hp<=0&&to(c),!s||a>=3)break}}s&&a>0&&(x.batSwingsLeft-=1,x.batSwingsLeft<=0&&(T.hasBat=!1,T.heldBat.visible=!1,x.batRespawnTimer=10,vt.playWoodSlam(),ee.spawnWoodSplinters(T.getRightHandWorldPosition(),20),dt.spawnFloatingNumber(T.getHeadWorldPosition(),"BAT BROKE!",ne,"heavy"),dt.showDialogue(T.profile.name,"Broke the Louisville Slugger! Back to fists!",2.2)));const r=s?2.15:T.state==="shove"?1.55:1.45,l=s?8.2:T.state==="shove"?7:5.2,h=te.hitPropsInArc(T.position,t,e,r,l,s||T.comboStep===3);h.hitSomething&&a===0&&(T.attackHasHit=!0,h.hitGlass?vt.playGlassCrash():s?(vt.playBatCrack(),ee.spawnWoodSplinters(T.position.clone().add(new S(t*1.1,.9,e*1.1)),10)):vt.playTableScrape(),be("light"),x.cameraShake=Math.max(x.cameraShake,s?.14:.08))}T.stateTimer<=0&&T.state!=="ko"&&(T.state="idle")}else{const t=td(),e=x.grabbedEnemy?2.8:4.65;t.lengthSq()>.005?(T.velocity.x=_t.lerp(T.velocity.x,t.x*e,i*12),T.velocity.z=_t.lerp(T.velocity.z,t.z*e,i*12),T.targetFacing=Math.atan2(t.x,t.z)):(T.velocity.x*=Math.pow(.001,i),T.velocity.z*=Math.pow(.001,i))}T.state!=="idle"&&T.state!=="grab"&&(T.velocity.x*=Math.pow(.015,i),T.velocity.z*=Math.pow(.015,i)),T.position.addScaledVector(T.velocity,i),te.pushPropsWithMover(T.position,T.velocity,T.radius,T.state==="dodge"),Eo(T)}}function A2(i){if(x.phase!=="fighting"||x.activeTakedown)return;let t=null,e=99;for(const n of Me)if(n.state!=="ko"&&n.state!=="knockdown"&&n.state!=="grabbed"&&!n.isDazed){const s=n.position.distanceTo(T.position);s<e&&(e=s,t=n)}Me.forEach((n,s)=>{if(n.jukeboxSmashCooldown>0&&(n.jukeboxSmashCooldown-=i),n.state==="ko"||n.state==="grabbed"||n.state==="bar_slide")return;if(n.isBoss&&!n.isDazed&&n.state!=="hit"&&n.state!=="knockdown"){if(n.bossChargeWindup>0){n.bossChargeWindup-=i,n.velocity.multiplyScalar(Math.pow(.01,i));const a=T.position.clone().sub(n.position).setY(0);a.lengthSq()>.01&&(a.normalize(),n.bossChargeDir.copy(a),n.targetFacing=Math.atan2(a.x,a.z)),n.setWindupGlow(!0,"both"),n.bossChargeWindup<=0&&(n.bossCharging=!0,n.bossChargeTimer=.65,n.bossChargeHit=!1,n.state="shove",n.stateTimer=.65,vt.playWhoosh(!0),ee.spawnDustPuff(n.position.clone().add(new S(0,.15,0)),10));return}if(n.bossCharging){n.bossChargeTimer-=i,n.velocity.set(n.bossChargeDir.x*9.2,0,n.bossChargeDir.z*9.2),n.position.addScaledVector(n.velocity,i),te.pushPropsWithMover(n.position,n.velocity,n.radius+.15,!0),Eo(n);const a=n.position.distanceTo(T.position);if(!n.bossChargeHit&&a<1.25&&T.invulnTimer<=0&&!x.activeTakedown){n.bossChargeHit=!0;const r=14;T.hp=Math.max(0,T.hp-r),T.state="hit",T.stateTimer=.35,T.triggerHitFlash(),x.combo=0,x.cameraShake=.32,dt.flashHit(!0),vt.playPunch(3),be("ko"),T.velocity.set(n.bossChargeDir.x*8.5,0,n.bossChargeDir.z*8.5),ee.spawnHitBurst(T.position.clone().add(new S(0,1.15,0)),16731469,16,5.2),dt.spawnFloatingNumber(T.getHeadWorldPosition(),`BULL RUSH! -${r}`,ne,"heavy"),T.hp<=0&&(T.state="ko",vt.playKO(),setTimeout(()=>{x.phase==="fighting"&&To(!1)},1300))}n.bossChargeTimer<=0&&(n.bossCharging=!1,n.setWindupGlow(!1,"both"),n.bossSpecialTimer=6.2+Math.random()*2,n.bossChargeHit?n.state="idle":(n.state="hit",n.stateTimer=.85,n.daze=Math.min(100,n.daze+45),dt.spawnFloatingNumber(n.getHeadWorldPosition(),"DODGED! PUNISH!",ne,"heal")));return}if(n.bossSpecialTimer>0)n.bossSpecialTimer-=i;else if(n.state==="idle"&&n.position.distanceTo(T.position)>2){n.bossChargeWindup=.72,n.bossSpecialTimer=7,vt.playRecordScratch(),dt.showDialogue(n.profile.name,`${n.profile.name} EXPRESS COMING THROUGH!! DODGE!`,2.2),dt.spawnFloatingNumber(n.getHeadWorldPosition(),"⚠️ BULL RUSH!",ne,"heavy");return}}if(n.isDazed?(n.dazeTimer-=i,n.dazeTimer<=0&&(n.isDazed=!1,n.daze=0)):n.daze=Math.max(0,n.daze-i*5),n.aiCooldown>0&&(n.aiCooldown-=i),n.state==="hit"||n.state==="knockdown"||n.state==="punch"){if(n.stateTimer-=i,n.state==="punch"&&!n.attackHasHit&&n.stateTimer<.21&&n.position.distanceTo(T.position)<1.42&&T.invulnTimer<=0&&!x.activeTakedown){n.attackHasHit=!0;const r=(n.profile.damageMult||1)*(n.isBoss?1.65:1),l=Math.round(5*r);T.hp=Math.max(0,T.hp-l),T.state="hit",T.stateTimer=.26,T.triggerHitFlash(),x.combo=0,x.cameraShake=.16*Math.min(1.5,r),dt.flashHit(!0),vt.playPunch(r>1.2?3:1),be("heavy");const h=T.position.clone().sub(n.position).setY(0).normalize();T.velocity.addScaledVector(h,4.5*r),ee.spawnHitBurst(T.position.clone().add(new S(0,1.25,0)),16734786,10,4),ee.spawnSweatSplash(T.getHeadWorldPosition(),h,8),dt.spawnFloatingNumber(T.getHeadWorldPosition(),`-${l}`,ne,"heavy"),x.grabbedEnemy&&(x.grabbedEnemy.state="idle",x.grabbedEnemy=null),T.hp<=0&&(T.state="ko",vt.playKO(),be("ko"),ee.spawnKoBurst(T.position.clone().add(new S(0,1,0))),setTimeout(()=>{x.phase==="fighting"&&To(!1)},1300))}n.stateTimer<=0&&(n.state="idle")}else if(n.isDazed)n.velocity.multiplyScalar(Math.pow(.01,i));else{const a=T.position.clone().sub(n.position);a.y=0;const r=a.length();n.targetFacing=Math.atan2(a.x,a.z);const l=n===t,h=l?1.15:2.6,c=l?2.75:2.15;if(r>h+.15)a.normalize(),n.velocity.x=_t.lerp(n.velocity.x,a.x*c,i*6),n.velocity.z=_t.lerp(n.velocity.z,a.z*c,i*6);else if(l){if(n.velocity.multiplyScalar(Math.pow(.01,i)),(!n.aiCooldown||n.aiCooldown<=0)&&(n.state="punch",n.comboStep=Math.random()<.5?1:2,n.stateTimer=.5,n.attackHasHit=!1,n.aiCooldown=1.75+Math.random()*.85,vt.playWhoosh(!1),Math.random()<.25)){const u=n.profile.lines?.taunt||n.profile.lines?.cheer||["Let's go!"];dt.showDialogue(n.profile.name,ki(u,"Let's go!"),2.2)}}else{const u=new S(-a.z,0,a.x).normalize().multiplyScalar(s%2===0?1.5:-1.5);n.velocity.x=_t.lerp(n.velocity.x,u.x,i*5),n.velocity.z=_t.lerp(n.velocity.z,u.z,i*5)}}(n.state==="hit"||n.state==="knockdown")&&(n.velocity.x*=Math.pow(.03,i),n.velocity.z*=Math.pow(.03,i)),n.position.addScaledVector(n.velocity,i);const o=Math.hypot(n.velocity.x,n.velocity.z);if(te.pushPropsWithMover(n.position,n.velocity,n.radius,n.state==="knockdown"),x.level===1&&(n.state==="knockdown"||n.thrownByPlayer)&&o>3.6&&n.position.x<-5.82&&n.position.z>-.25&&n.position.z<1.38)n.thrownByPlayer=!1,b2(n);else if(x.level===1&&n.thrownByPlayer&&o>4.2&&!x.activeBarSlide&&n.position.x>-6.3&&n.position.x<.8&&n.position.z<-.95){n.thrownByPlayer=!1,sc(n,n.velocity.x);return}n.state!=="knockdown"&&(n.thrownByPlayer=!1),Eo(n)})}function C2(i){Ge.state==="hit"&&(Ge.stateTimer-=i,Ge.stateTimer<=0&&(Ge.state="bartender"));const t=hs();for(const e of t)e._bossTeaseCd>0&&(e._bossTeaseCd-=i);if(x.phase==="fighting"){const e=Math.hypot(T.velocity.x,T.velocity.z);for(const n of t){if(n.state==="ko"||n.state==="grabbed"||n.state==="bar_dance")continue;if(Math.hypot(T.position.x-n.position.x,T.position.z-n.position.z)<.96&&e>.65){_l(n,"bump");continue}for(const o of Me)if(o.state==="knockdown"&&o.velocity.length()>3.2&&Math.hypot(o.position.x-n.position.x,o.position.z-n.position.z)<.95){_l(n,"bump");break}}}for(const e of hs())if(!(e.state==="seated"||e.state==="ko"||e.state==="grabbed"||e.state==="bar_dance")){if(e.isDazed&&(e.dazeTimer-=i,e.dazeTimer<=0&&(e.isDazed=!1,e.daze=0)),e.state==="hit"||e.state==="knockdown")e.stateTimer-=i,e.velocity.x*=Math.pow(.03,i),e.velocity.z*=Math.pow(.03,i),e.stateTimer<=0&&(e.state="idle");else{e.velocity.multiplyScalar(Math.pow(.01,i));const n=T.position.x-e.position.x,s=T.position.z-e.position.z;e.targetFacing=Math.atan2(n,s)}e.position.addScaledVector(e.velocity,i),te.pushPropsWithMover(e.position,e.velocity,e.radius,e.state==="knockdown"),Eo(e)}}function P2(i,t){const e=window.innerWidth/Math.max(1,window.innerHeight),n=e<.85?1.45:0;if(x.phase==="title"){const a=Math.sin(t*.22)*2.2;ne.position.set(a,2.35,4.9+n),ne.lookAt(a*.35,1.35,-1.8);return}if((x.phase==="celebration"||x.phase==="victory"||x.phase==="defeat")&&x.winnerChar){const a=x.winnerChar,r=a.getHeadWorldPosition(),l=-.36+Math.sin(x.celebrationTimer*.62)*.48,h=(x.phase==="celebration"?1.48:1.95)+(e<.85?.35:0),c=new S(a.position.x+Math.sin(l)*h,r.y-.12,a.position.z+Math.cos(l)*h);ne.position.lerp(c,Math.min(1,i*4.5)),ne.lookAt(a.position.x,r.y-.18,a.position.z+.06);return}Qn.KeyQ&&(x.camYawOffset=_t.clamp(x.camYawOffset+i*1.1,-.55,.55));let s=new S,o=new S;if(x.activeBarSlide){const a=x.activeBarSlide.target.position;s.set(_t.clamp(a.x*.72,-5.4,4.2),2.25+n*.15,Math.min(4.6,2.95+n*.65)),o.set(a.x,1.32,a.z)}else if(x.activeTakedown){const a=x.activeTakedown.hotspot.pos;s.set(a.x*.65,2.05,Math.min(3.6,a.z+3.25+n*.5)),o.set(a.x,1.25,a.z)}else{const a=T.position.clone(),r=ec(5.5);r&&x.phase==="fighting"&&a.lerp(r.position,.26);const l=new S(0,2.55+n*.25,5.15+n).applyAxisAngle(new S(0,1,0),x.camYawOffset);s.copy(a).add(l);const h=x.level===2?3.2:5.8,c=x.level===2?5.2+n:6.6+n;s.x=_t.clamp(s.x,-h,h),s.z=_t.clamp(s.z,2,c),o.set(a.x,1.22,a.z-.65)}ne.position.lerp(s,Math.min(1,i*6.5)),x.cameraShake>0&&(ne.position.x+=(Math.random()-.5)*x.cameraShake,ne.position.y+=(Math.random()-.5)*x.cameraShake,x.cameraShake=Math.max(0,x.cameraShake-i*1.4)),ne.lookAt(o)}function R2(){let i=null;if(x.phase==="intro"&&!x.pintConsumed){if(yl()){const a=te.pickupBat.position.clone().add(new S(0,.95,0));dt.updateWorldPrompt(a,"F","PICK UP BAT",ne),dt.setHint("F","Grab the wooden baseball bat leaning against the bar!"),jn.setContextAction("PICK UP BAT");return}const s=te.pickupPint.position.clone().add(new S(0,.35,0));dt.updateWorldPrompt(s,"F","DRINK COLD ONE (+30 HP)",ne),dt.setHint("F","Grab your cold pint or the baseball bat by the bar!");const o=Math.hypot(T.position.x-te.pickupPint.position.x,T.position.z-(te.pickupPint.position.z+.8));jn.setContextAction(o<2.6?"DRINK PINT":null);return}if(x.phase!=="fighting"){dt.updateWorldPrompt(null),dt.setHint(null,null),jn.setContextAction(null),te.setHotspotBeacon(null);return}if(yl()){const s=te.pickupBat.position.clone().add(new S(0,.95,0));dt.updateWorldPrompt(s,"F","PICK UP BAT",ne),dt.setHint("Press F","Pick up the Louisville Slugger baseball bat!"),jn.setContextAction("PICK UP BAT"),te.setHotspotBeacon(te.pickupBat.position,16766287);return}const t=ju(),e=!T.hasBat&&!T.hasBottle?te.findNearestBottle(T.position,2):null;if(t){const s=t.hotspot.id==="bar_counter"?new S(_t.clamp(T.position.x,-5.8,.2),1.55,-1.3):t.hotspot.pos.clone().add(new S(0,.3,0));dt.updateWorldPrompt(s,"F",t.hotspot.label,ne),te.setHotspotBeacon(new S(s.x,0,s.z),16764749),i=t.hotspot.label}else if(x.level===1&&x.grabbedEnemy){const s=Math.hypot(T.position.x- -6.1,T.position.z-.55),o=Math.hypot(Math.max(0,Math.max(-6.2-T.position.x,T.position.x-.5)),T.position.z- -1.1);if(s<o&&s<5){const a=new S(-6.1,1.5,.55);dt.updateWorldPrompt(a,"K","THROW INTO JUKEBOX!",ne),te.setHotspotBeacon(new S(-6.1,0,.55),5431551)}else if(o<4.5){const a=new S(_t.clamp(T.position.x,-5.6,.2),1.55,-1.25);dt.updateWorldPrompt(a,"K","THROW FOR BAR SLIDE!",ne),te.setHotspotBeacon(new S(a.x,0,-1.1),16757575)}else dt.updateWorldPrompt(null),te.setHotspotBeacon(null)}else if(e)dt.updateWorldPrompt(e.mesh.position.clone().add(new S(0,.42,0)),"F","GRAB BOTTLE",ne),te.setHotspotBeacon(null),i="GRAB BOTTLE";else if(te.pickupBat.visible&&!T.hasBat){const s=te.pickupBat.position.clone().add(new S(0,1.05,0));dt.updateWorldPrompt(s,"F","BASEBALL BAT",ne),te.setHotspotBeacon(null)}else dt.updateWorldPrompt(null),te.setHotspotBeacon(null);jn.setContextAction(i);const n=Me.find(s=>s.state!=="ko"&&s.state!=="bar_slide"&&(s.isDazed||s.state==="hit"||s.hp<=s.maxHp*.55));jn.setHasBat(T.hasBat),jn.setGrabbing(!!x.grabbedEnemy),jn.setDazedNearby(!!(n&&T.position.distanceTo(n.position)<2.4)),x.grabbedEnemy?dt.setHint("Right-click / K",`Throw ${x.grabbedEnemy.profile.name} at the BAR (Bar Slide) or JUKEBOX (Smash)!`):t?dt.setHint("Press F",`Execute ${t.hotspot.label} takedown on ${t.target.profile.name}!`):T.hasBottle?dt.setHint("Left-click","Longneck Bottle equipped — smash it over a buddy’s head for instant DAZE!"):e?dt.setHint("Press F","Grab a beer bottle off the bar/table to smash!"):T.hasBat?dt.setHint("Left-click",`Baseball Bat equipped (${x.batSwingsLeft} swings left) — cleave multiple buddies!`):n?dt.setHint("Right-click / K",`Grab ${n.profile.name} and hurl him down the bar or into the jukebox!`):dt.setHint(null,null)}function ed(){requestAnimationFrame(ed);const i=Math.min(.05,Xh.getDelta()),t=Xh.elapsedTime;let e=i;if(x.hitstop>0?(x.hitstop-=i,e=i*.08):x.slowMoTimer>0&&(x.slowMoTimer-=i,e=i*.34),x.comboDecay>0&&(x.comboDecay-=i,x.comboDecay<=0&&(x.combo=0)),x.phase==="intro")x.introTimer-=e,x.introTimer<=0&&Zu();else if(x.phase==="blackout")x.blackoutTimer-=i,x.blackoutTimer>.45?(x.lightLevel=Math.random()<.35?.25:.05,dt.setBlackout(.75)):x.blackoutTimer>0?(x.lightLevel=1.15,dt.setBlackout(0)):(x.lightLevel=1,dt.setBlackout(0),x.phase="fighting",dt.showDialogue(Me[0].profile.name,ki(Me[0].profile.lines?.taunt,"Let's go!"),3));else if(x.phase==="fighting"){if(x.timer-=e,x.fightElapsed+=e,x.policeChaos&&x.level===1&&(x.cameraShake=Math.max(x.cameraShake,.085),x.policeSirenTimer-=i,x.policeSirenTimer<=0&&(x.policeSirenTimer=2.8,vt.playPoliceSiren()),[jl,Ql].some(o=>o&&o.root.visible&&o.state!=="ko")||(x.policeChaos=!1,oi.setPoliceChaos(!1),js?.classList.add("hidden"))),x.level===1&&x.fightElapsed>=x.nextSkylarTime&&!is.active&&(x.skylarPasses+=1,x.nextSkylarTime=x.fightElapsed+42,is.launch(x.skylarPasses%2===1),vt.playFairyChime(),be("milestone"),dt.showDialogue("SKYLAR THE STARBOI","Peace, love, dollar bills & hot chicken wings, Kirkwood!! ✨💸🍗",4.2)),x.level===1&&x.fightElapsed>=20&&!x.emilyOnBar&&He&&He!==T){x.emilyOnBar=!0,x.emilyHopTimer=.001,He.root.visible=!0,He.resetForMatch(1.15,-1.75,-Math.PI*.5),x.emilyHopStart.set(1.15,0,-1.75);const s=Me.indexOf(He);s!==-1&&Me.splice(s,1),x.grabbedEnemy===He&&(x.grabbedEnemy=null),He.provoked=!1,He.isDazed=!1,He.daze=0,He.velocity.set(0,0,0),He.heldPint.visible=!1,He.state="bar_dance",vt.playCrowdOoh(),vt.playFairyChime(),be("milestone");const o=new S(-3,1.45,-1.72);ee.spawnHitBurst(o,16766287,18,4.6),dt.spawnFloatingNumber(o,"EMILY'S ON THE BAR! 💃",ne,"heal"),dt.showDialogue("EMILY","TURN UP THE JUKEBOX — EMILY'S ON THE BAR!! 💃🍻",4)}if(x.emilyOnBar&&He&&He.state==="bar_dance")if(x.emilyHopTimer>0&&x.emilyHopTimer<1.25)if(x.emilyHopTimer+=e,x.emilyHopTimer<.42){const l=Math.min(1,x.emilyHopTimer/.42),h=l*l*(3-2*l);He.position.x=_t.lerp(x.emilyHopStart.x,.45,h),He.position.z=_t.lerp(x.emilyHopStart.z,-1.72,h),He.position.y=_t.lerp(x.emilyHopStart.y,1.145,h)+Math.sin(l*Math.PI)*.65}else{const l=Math.min(1,(x.emilyHopTimer-.42)/.83),h=l*l*(3-2*l);He.position.x=_t.lerp(.45,-3,h),He.position.y=1.145,He.position.z=-1.72}else He.position.set(-3,1.145,-1.72),Math.random()<e*2.4&&ee.spawnHitBurst(new S(-3+(Math.random()-.5)*.6,1.145+1.35,-1.72),16770180,2,1.6);if(x.level===1&&x.fightElapsed>=30&&!x.chudEntered&&qe&&qe!==T){x.chudEntered=!0,qe.root.visible=!0,qe.maxHp=qe.profile.maxHp||90,qe.resetForMatch(-6.2,2.35,1.2);const s=T.position.x-qe.position.x,o=T.position.z-qe.position.z;qe.facingAngle=Math.atan2(s,o),qe.targetFacing=qe.facingAngle,qe.state="shove",qe.stateTimer=.45,qe.aiCooldown=.9,qe.profile.role="enemy",Me.includes(qe)||Me.push(qe),vt.playRecordScratch(),vt.playWhoosh(!0),vt.playCrowdOoh(),be("heavy"),dt.spawnFloatingNumber(qe.getHeadWorldPosition(),"CHUD ENTERED!",ne,"heavy"),dt.showDialogue("CHUD","KEEP IT DOWN IN HERE! CATCH THIS BUSCH LIGHT!",3.8),g2(qe.position.clone().add(new S(0,1.4,0)))}ti.active&&(ti.life-=e,ti.vel.y-=9.8*e,on.position.addScaledVector(ti.vel,e),on.rotation.x+=e*16,on.rotation.z+=e*11,Math.hypot(on.position.x-T.position.x,on.position.z-T.position.z)<.72&&on.position.y>.3&&on.position.y<1.95?(ti.active=!1,on.visible=!1,T.invulnTimer<=0&&!x.activeTakedown?(T.hp=Math.max(0,T.hp-12),T.state="hit",T.stateTimer=.35,T.triggerHitFlash(),x.combo=0,x.cameraShake=.24,dt.flashHit(!0),vt.playBeerSpray(),vt.playPunch(2),be("heavy"),ee.spawnBeerSpray(T.getHeadWorldPosition(),26),dt.spawnFloatingNumber(T.getHeadWorldPosition(),"BUSCH LIGHT! -12",ne,"heavy"),T.hp<=0&&(T.state="ko",vt.playKO(),setTimeout(()=>{x.phase==="fighting"&&To(!1)},1200))):(vt.playBeerSpray(),ee.spawnBeerSpray(on.position.clone(),16),dt.spawnFloatingNumber(T.getHeadWorldPosition(),"DODGED BUSCH LIGHT!",ne,"heal"))):(on.position.y<=.1||ti.life<=0)&&(ti.active=!1,on.visible=!1,vt.playBeerSpray(),ee.spawnBeerSpray(on.position.clone().setY(.18),18))),x.batRespawnTimer>0&&(x.batRespawnTimer-=e,x.batRespawnTimer<=0&&(te.pickupBat.visible=!0)),x.timer<=0&&To(!1)}else if(x.phase==="celebration"){if(x.celebrationTimer+=i,x.celebrationTimer>1.05&&x.celebrationTimer<2.85&&Math.random()<i*9&&x.winnerChar){const s=x.winnerChar.getHeadWorldPosition().add(new S(.02,-.22,.16));ee.spawnBeerSpray(s,2)}x.celebrationTimer>=4&&(x.phase=x.celebrationWon?"victory":"defeat",Ku.classList.remove("hidden"))}else(x.phase==="victory"||x.phase==="defeat")&&(x.celebrationTimer+=i);kn.isOpen()||(x.phase==="intro"||x.phase==="fighting")&&(w2(e),T2(e),E2(e),A2(e),C2(e),S2([T,...Me.filter(s=>s.state!=="bar_slide"),...hs().filter(s=>s.state!=="seated"&&s.state!=="bar_dance"&&s.state!=="bar_slide")])),te.setBossAura(x.level>=3&&x.bossChar&&x.bossChar.state!=="ko"?x.bossChar.position:null,!!(x.bossChar&&(x.bossChar.bossCharging||x.bossChar.bossChargeWindup>0))),te.update(e,t,x.lightLevel),is.update(e,t,x.phase==="fighting"?T.position:null,(s,o)=>{s==="money"?(x.barTab+=15,yn("STARBOI CASH",25,o,"✨"),ee.spawnHitBurst(o,7272346,8,2.8)):(T.hp=Math.min(T.maxHp,T.hp+15),vt.playPintDrink(),yn("STARBOI WING",25,o,"🍗"),ee.spawnHitBurst(o,16754744,8,2.8))});for(const s of qs)s.updateAnimation(e,t);ee.update(e,ne),P2(i,t),R2();const n=x.phase==="intro"||x.phase==="blackout"||x.phase==="fighting";if(jn.setVisible(n&&!kn.isOpen()),dt.updateNameplates(qs,Me,ne,n),dt.updateFairyNameplate(is,ne,n),n){const s=[...Me].sort((o,a)=>(o.state==="ko"?1:0)-(a.state==="ko"?1:0)).slice(0,2);dt.update(i,{player:T,enemies:s,level:x.level,policeChaos:x.policeChaos,score:x.score,barTab:x.barTab,tokens:x.tokens,combo:x.combo,comboRank:zu(x.combo),batSwingsLeft:T.hasBat?x.batSwingsLeft:0,activeCount:Ju(),timer:x.timer})}Lo.render()}window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;ne.fov=Vu(),ne.aspect=i/t,ne.updateProjectionMatrix(),Ti.setSize(i,t),Lo.setSize(i,t)});ed();
