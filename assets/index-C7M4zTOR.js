(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fr="174",vu=0,Il=1,xu=2,nh=1,ih=2,Jn=3,gi=0,gn=1,mn=2,ti=0,ss=1,Ui=2,Dl=3,Ul=4,yu=5,Ri=100,Mu=101,Su=102,bu=103,Tu=104,wu=200,Eu=201,Au=202,Cu=203,Ya=204,$a=205,Ru=206,Pu=207,Lu=208,Iu=209,Du=210,Uu=211,Nu=212,Ou=213,Fu=214,Ka=0,Za=1,Ja=2,rs=3,ja=4,Qa=5,tr=6,er=7,sh=0,Bu=1,ku=2,mi=0,oh=1,ah=2,rh=3,Br=4,lh=5,ch=6,hh=7,uh=300,ls=301,cs=302,nr=303,ir=304,Ho=306,Fs=1e3,Li=1001,sr=1002,On=1003,zu=1004,to=1005,Gn=1006,ua=1007,Ii=1008,si=1009,dh=1010,fh=1011,Bs=1012,kr=1013,Ni=1014,jn=1015,ei=1016,zr=1017,Gr=1018,hs=1020,ph=35902,mh=1021,gh=1022,Nn=1023,_h=1024,vh=1025,os=1026,us=1027,xh=1028,Hr=1029,yh=1030,Vr=1031,Wr=1033,Po=33776,Lo=33777,Io=33778,Do=33779,or=35840,ar=35841,rr=35842,lr=35843,cr=36196,hr=37492,ur=37496,dr=37808,fr=37809,pr=37810,mr=37811,gr=37812,_r=37813,vr=37814,xr=37815,yr=37816,Mr=37817,Sr=37818,br=37819,Tr=37820,wr=37821,Uo=36492,Er=36494,Ar=36495,Mh=36283,Cr=36284,Rr=36285,Pr=36286,Gu=3200,Hu=3201,Sh=0,Vu=1,pi="",Ve="srgb",ds="srgb-linear",Bo="linear",Ee="srgb",Gi=7680,Nl=519,Wu=512,Xu=513,qu=514,bh=515,Yu=516,$u=517,Ku=518,Zu=519,Ol=35044,Fl="300 es",Qn=2e3,ko=2001;class gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const Ds=Math.PI/180,ks=180/Math.PI;function _s(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Xr(i,t){return(i%t+t)%t}function Ju(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ju(i,t,e){return i!==t?(e-i)/(t-i):0}function Us(i,t,e){return(1-e)*i+e*t}function Qu(i,t,e,n){return Us(i,t,1-Math.exp(-e*n))}function td(i,t=1){return t-Math.abs(Xr(i,t*2)-t)}function ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function id(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sd(i,t){return i+Math.random()*(t-i)}function od(i){return i*(.5-Math.random())}function ad(i){i!==void 0&&(Bl=i);let t=Bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rd(i){return i*Ds}function ld(i){return i*ks}function cd(i){return(i&i-1)===0&&i!==0}function hd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dd(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),h=o((t+n)/2),c=a((t+n)/2),u=o((t-n)/2),d=a((t-n)/2),f=o((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(r*c,l*u,l*d,r*h);break;case"YZY":i.set(l*d,r*c,l*u,r*h);break;case"ZXZ":i.set(l*u,l*d,r*c,r*h);break;case"XZX":i.set(r*c,l*g,l*f,r*h);break;case"YXY":i.set(l*f,r*c,l*g,r*h);break;case"ZYZ":i.set(l*g,l*f,r*c,r*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jt={DEG2RAD:Ds,RAD2DEG:ks,generateUUID:_s,clamp:ue,euclideanModulo:Xr,mapLinear:Ju,inverseLerp:ju,lerp:Us,damp:Qu,pingpong:td,smoothstep:ed,smootherstep:nd,randInt:id,randFloat:sd,randFloatSpread:od,seededRandom:ad,degToRad:rd,radToDeg:ld,isPowerOfTwo:cd,ceilPowerOfTwo:hd,floorPowerOfTwo:ud,setQuaternionFromProperEuler:dd,normalize:hn,denormalize:ns};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,n,s,o,a,r,l,h){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h)}set(t,e,n,s,o,a,r,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=r,c[3]=e,c[4]=o,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],b=s[4],v=s[7],P=s[2],A=s[5],R=s[8];return o[0]=a*_+r*x+l*P,o[3]=a*m+r*b+l*A,o[6]=a*p+r*v+l*R,o[1]=h*_+c*x+u*P,o[4]=h*m+c*b+u*A,o[7]=h*p+c*v+u*R,o[2]=d*_+f*x+g*P,o[5]=d*m+f*b+g*A,o[8]=d*p+f*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*r*h-n*o*c+n*r*l+s*o*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],u=c*a-r*h,d=r*l-c*o,f=h*o-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*h-c*n)*_,t[2]=(r*n-s*a)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*o-r*e)*_,t[6]=f*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),h=Math.sin(o);return this.set(n*l,n*h,-n*(l*a+h*r)+a+t,-s*h,s*l,-s*(-h*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const da=new ae;function Th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){const i=zs("canvas");return i.style.display="block",i}const kl={};function Ei(i){i in kl||(kl[i]=!0,console.warn(i))}function pd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function md(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const zl=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){const i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ee&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:Bo,toXYZ:zl,fromXYZ:Gl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:zl,fromXYZ:Gl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const Me=_d();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class vd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=zs("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=ni(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xd=0;class qr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(fa(s[a].image)):o.push(fa(s[a]))}else o=fa(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yd=0;class rn extends gs{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Li,s=Li,o=Gn,a=Ii,r=Nn,l=si,h=rn.DEFAULT_ANISOTROPY,c=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=_s(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case sr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case sr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=uh;rn.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(h+1)/2,v=(f+1)/2,P=(p+1)/2,A=(c+d)/4,R=(u+_)/4,U=(g+m)/4;return b>v&&b>P?b<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(b),s=A/n,o=R/n):v>P?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=A/s,o=U/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=R/o,s=U/o),this.set(n,s,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-c)/x,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Md extends gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends Md{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wh extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sd extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3];const d=o[a+0],f=o[a+1],g=o[a+2],_=o[a+3];if(r===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(r===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||h!==f||c!==g){let m=1-r;const p=l*d+h*f+c*g+u*_,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),A=Math.atan2(P,p*x);m=Math.sin(m*A)/P,r=Math.sin(r*A)/P}const v=r*x;if(l=l*m+d*v,h=h*m+f*v,c=c*m+g*v,u=u*m+_*v,m===1-r){const P=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=P,h*=P,c*=P,u*=P}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=o[a],d=o[a+1],f=o[a+2],g=o[a+3];return t[e]=r*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-r*f,t[e+2]=h*g+c*f+r*d-l*u,t[e+3]=c*g-r*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,h=r(n/2),c=r(s/2),u=r(o/2),d=l(n/2),f=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-h)*f,this._z=(a-s)*f}else if(n>r&&n>u){const f=2*Math.sqrt(1+n-r-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(o+h)/f}else if(r>u){const f=2*Math.sqrt(1+r-n-u);this._w=(o-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-n-r);this._w=(a-s)/f,this._x=(o+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*r+s*h-o*l,this._y=s*c+a*l+o*r-n*h,this._z=o*c+a*h+n*l-s*r,this._w=a*c-n*r-s*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,r),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,h=2*(a*s-r*n),c=2*(r*e-o*s),u=2*(o*n-a*e);return this.x=e+l*h+a*u-r*c,this.y=n+l*c+r*h-o*u,this.z=s+l*u+o*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pa=new w,Hl=new Hs;class Vs{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(o,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),no.subVectors(this.max,Es),Vi.subVectors(t.a,Es),Wi.subVectors(t.b,Es),Xi.subVectors(t.c,Es),li.subVectors(Wi,Vi),ci.subVectors(Xi,Wi),yi.subVectors(Vi,Xi);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-yi.z,yi.y,li.z,0,-li.x,ci.z,0,-ci.x,yi.z,0,-yi.x,-li.y,li.x,0,-ci.y,ci.x,0,-yi.y,yi.x,0];return!ma(e,Vi,Wi,Xi,no)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,Vi,Wi,Xi,no))?!1:(io.crossVectors(li,ci),e=[io.x,io.y,io.z],ma(e,Vi,Wi,Xi,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qn=[new w,new w,new w,new w,new w,new w,new w,new w],Cn=new w,eo=new Vs,Vi=new w,Wi=new w,Xi=new w,li=new w,ci=new w,yi=new w,Es=new w,no=new w,io=new w,Mi=new w;function ma(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Mi.fromArray(i,o);const r=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),h=e.dot(Mi),c=n.dot(Mi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>r)return!1}return!0}const bd=new Vs,As=new w,ga=new w;class Vo{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(ga)),this.expandByPoint(As.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new w,_a=new w,so=new w,hi=new w,va=new w,oo=new w,xa=new w;class Eh{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(_a);const o=t.distanceTo(e)*.5,a=-this.direction.dot(so),r=hi.dot(this.direction),l=-hi.dot(so),h=hi.lengthSq(),c=Math.abs(1-a*a);let u,d,f,g;if(c>0)if(u=a*l-r,d=a*r-l,g=o*c,u>=0)if(d>=-g)if(d<=g){const _=1/c;u*=_,d*=_,f=u*(u+a*d+2*r)+d*(a*u+d+2*l)+h}else d=o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*o+r)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+h):(u=Math.max(0,-(a*o+r)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_a).addScaledVector(so,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(o=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),u>=0?(r=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,o){va.subVectors(e,t),oo.subVectors(n,t),xa.crossVectors(va,oo);let a=this.direction.dot(xa),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;hi.subVectors(this.origin,t);const l=r*this.direction.dot(oo.crossVectors(hi,oo));if(l<0)return null;const h=r*this.direction.dot(va.cross(hi));if(h<0||l+h>a)return null;const c=-r*hi.dot(xa);return c<0?null:this.at(c/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(t,e,n,s,o,a,r,l,h,c,u,d,f,g,_,m){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h,c,u,d,f,g,_,m)}set(t,e,n,s,o,a,r,l,h,c,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),o=1/qi.setFromMatrixColumn(t,1).length(),a=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=a*c,f=a*u,g=r*c,_=r*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-_*h,e[9]=-r*l,e[2]=_-d*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,g=h*c,_=h*u;e[0]=d+_*r,e[4]=g*r-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-r,e[2]=f*r-g,e[6]=_+d*r,e[10]=a*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,g=h*c,_=h*u;e[0]=d-_*r,e[4]=-a*u,e[8]=g+f*r,e[1]=f+g*r,e[5]=a*c,e[9]=_-d*r,e[2]=-a*h,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const d=a*c,f=a*u,g=r*c,_=r*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+_,e[1]=l*u,e[5]=_*h+d,e[9]=f*h-g,e[2]=-h,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*h,g=r*l,_=r*h;e[0]=l*c,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*c,e[9]=-r*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*h,g=r*l,_=r*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+_,e[5]=a*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=r*c,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,wd)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),ui.crossVectors(n,vn),ui.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),ui.crossVectors(n,vn)),ui.normalize(),ao.crossVectors(vn,ui),s[0]=ui.x,s[4]=ao.x,s[8]=vn.x,s[1]=ui.y,s[5]=ao.y,s[9]=vn.y,s[2]=ui.z,s[6]=ao.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],b=n[7],v=n[11],P=n[15],A=s[0],R=s[4],U=s[8],T=s[12],M=s[1],I=s[5],F=s[9],O=s[13],q=s[2],K=s[6],W=s[10],et=s[14],J=s[3],lt=s[7],wt=s[11],It=s[15];return o[0]=a*A+r*M+l*q+h*J,o[4]=a*R+r*I+l*K+h*lt,o[8]=a*U+r*F+l*W+h*wt,o[12]=a*T+r*O+l*et+h*It,o[1]=c*A+u*M+d*q+f*J,o[5]=c*R+u*I+d*K+f*lt,o[9]=c*U+u*F+d*W+f*wt,o[13]=c*T+u*O+d*et+f*It,o[2]=g*A+_*M+m*q+p*J,o[6]=g*R+_*I+m*K+p*lt,o[10]=g*U+_*F+m*W+p*wt,o[14]=g*T+_*O+m*et+p*It,o[3]=x*A+b*M+v*q+P*J,o[7]=x*R+b*I+v*K+P*lt,o[11]=x*U+b*F+v*W+P*wt,o[15]=x*T+b*O+v*et+P*It,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*h*u-o*r*d+n*h*d+s*r*f-n*l*f)+_*(+e*l*f-e*h*d+o*a*d-s*a*f+s*h*c-o*l*c)+m*(+e*h*u-e*r*f-o*a*u+n*a*f+o*r*c-n*h*c)+p*(-s*r*c-e*l*u+e*r*d+s*a*u-n*a*d+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*h-_*d*h+_*l*f-r*m*f-u*l*p+r*d*p,b=g*d*h-c*m*h-g*l*f+a*m*f+c*l*p-a*d*p,v=c*_*h-g*u*h+g*r*f-a*_*f-c*r*p+a*u*p,P=g*u*l-c*_*l-g*r*d+a*_*d+c*r*m-a*u*m,A=e*x+n*b+s*v+o*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=x*R,t[1]=(_*d*o-u*m*o-_*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(r*m*o-_*l*o+_*s*h-n*m*h-r*s*p+n*l*p)*R,t[3]=(u*l*o-r*d*o-u*s*h+n*d*h+r*s*f-n*l*f)*R,t[4]=b*R,t[5]=(c*m*o-g*d*o+g*s*f-e*m*f-c*s*p+e*d*p)*R,t[6]=(g*l*o-a*m*o-g*s*h+e*m*h+a*s*p-e*l*p)*R,t[7]=(a*d*o-c*l*o+c*s*h-e*d*h-a*s*f+e*l*f)*R,t[8]=v*R,t[9]=(g*u*o-c*_*o-g*n*f+e*_*f+c*n*p-e*u*p)*R,t[10]=(a*_*o-g*r*o+g*n*h-e*_*h-a*n*p+e*r*p)*R,t[11]=(c*r*o-a*u*o-c*n*h+e*u*h+a*n*f-e*r*f)*R,t[12]=P*R,t[13]=(c*_*s-g*u*s+g*n*d-e*_*d-c*n*m+e*u*m)*R,t[14]=(g*r*s-a*_*s-g*n*l+e*_*l+a*n*m-e*r*m)*R,t[15]=(a*u*s-c*r*s+c*n*l-e*u*l-a*n*d+e*r*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,h=o*a,c=o*r;return this.set(h*a+n,h*r-s*l,h*l+s*r,0,h*r+s*l,c*r+n,c*l-s*a,0,h*l-s*r,c*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,h=o+o,c=a+a,u=r+r,d=o*h,f=o*c,g=o*u,_=a*c,m=a*u,p=r*u,x=l*h,b=l*c,v=l*u,P=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*P,s[1]=(f+v)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(g+b)*R,s[9]=(m-x)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=qi.set(s[0],s[1],s[2]).length();const a=qi.set(s[4],s[5],s[6]).length(),r=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);const h=1/o,c=1/a,u=1/r;return Rn.elements[0]*=h,Rn.elements[1]*=h,Rn.elements[2]*=h,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,e.setFromRotationMatrix(Rn),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=Qn){const l=this.elements,h=2*o/(e-t),c=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(r===Qn)f=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===ko)f=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=Qn){const l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-o),d=(e+t)*h,f=(n+s)*c;let g,_;if(r===Qn)g=(a+o)*u,_=-2*u;else if(r===ko)g=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new w,Rn=new Ne,Td=new w(0,0,0),wd=new w(1,1,1),ui=new w,ao=new w,vn=new w,Vl=new Ne,Wl=new Hs;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ed=0;const Xl=new w,Yi=new Hs,$n=new Ne,ro=new w,Cs=new w,Ad=new w,Cd=new Hs,ql=new w(1,0,0),Yl=new w(0,1,0),$l=new w(0,0,1),Kl={type:"added"},Rd={type:"removed"},$i={type:"childadded",child:null},ya={type:"childremoved",child:null};class je extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new w,e=new Hn,n=new Hs,s=new w(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ae}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Cs,ro,this.up):$n.lookAt(ro,Cs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix($n),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,h=this.material.length;l<h;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(r){const l=[];for(const h in r){const c=r[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new w(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new w,Kn=new w,Ma=new w,Zn=new w,Ki=new w,Zi=new w,Zl=new w,Sa=new w,ba=new w,Ta=new w,wa=new Pe,Ea=new Pe,Aa=new Pe;class Un{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Pn.subVectors(s,e),Kn.subVectors(n,e),Ma.subVectors(t,e);const a=Pn.dot(Pn),r=Pn.dot(Kn),l=Pn.dot(Ma),h=Kn.dot(Kn),c=Kn.dot(Ma),u=a*h-r*r;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(h*l-r*c)*d,g=(a*c-r*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(r,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return wa.setScalar(0),Ea.setScalar(0),Aa.setScalar(0),wa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wa,o.x),a.addScaledVector(Ea,o.y),a.addScaledVector(Aa,o.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),Kn.subVectors(t,e),Pn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Pn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Ki.subVectors(s,n),Zi.subVectors(o,n),Sa.subVectors(t,n);const l=Ki.dot(Sa),h=Zi.dot(Sa);if(l<=0&&h<=0)return e.copy(n);ba.subVectors(t,s);const c=Ki.dot(ba),u=Zi.dot(ba);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Ki,a);Ta.subVectors(t,o);const f=Ki.dot(Ta),g=Zi.dot(Ta);if(g>=0&&f<=g)return e.copy(o);const _=f*h-l*g;if(_<=0&&h>=0&&g<=0)return r=h/(h-g),e.copy(n).addScaledVector(Zi,r);const m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return Zl.subVectors(o,s),r=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(Zl,r);const p=1/(m+_+d);return a=_*p,r=d*p,e.copy(n).addScaledVector(Ki,a).addScaledVector(Zi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Xr(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Ca(a,o,t+1/3),this.g=Ca(a,o,t),this.b=Ca(a,o,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Me.fromWorkingColorSpace(on.copy(this),t),Math.round(ue(on.r*255,0,255))*65536+Math.round(ue(on.g*255,0,255))*256+Math.round(ue(on.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,o=on.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,h;const c=(r+a)/2;if(r===a)l=0,h=0;else{const u=a-r;switch(h=c<=.5?u/(a+r):u/(2-a-r),a){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ve){Me.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(lo);const n=Us(di.h,lo.h,e),s=Us(di.s,lo.s,e),o=Us(di.l,lo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new ne;ne.NAMES=Ch;let Pd=0;class vs extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=ss,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=$a,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const We=new w,co=new yt;let Ld=0;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),o=hn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}}class Rh extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ph extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Te extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Id=0;const Tn=new Ne,Ra=new je,Ji=new w,xn=new Vs,Rs=new Vs,Je=new w;class en extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?Ph:Rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ae().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Rs.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(xn.min,Rs.min),xn.expandByPoint(Je),Je.addVectors(xn.max,Rs.max),xn.expandByPoint(Je)):(xn.expandByPoint(Rs.min),xn.expandByPoint(Rs.max))}xn.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)Je.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let h=0,c=r.count;h<c;h++)Je.fromBufferAttribute(r,h),l&&(Ji.fromBufferAttribute(t,h),Je.add(Ji)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let U=0;U<n.count;U++)r[U]=new w,l[U]=new w;const h=new w,c=new w,u=new w,d=new yt,f=new yt,g=new yt,_=new w,m=new w;function p(U,T,M){h.fromBufferAttribute(n,U),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,U),f.fromBufferAttribute(o,T),g.fromBufferAttribute(o,M),c.sub(h),u.sub(h),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(I),r[U].add(_),r[T].add(_),r[M].add(_),l[U].add(m),l[T].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let U=0,T=x.length;U<T;++U){const M=x[U],I=M.start,F=M.count;for(let O=I,q=I+F;O<q;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const b=new w,v=new w,P=new w,A=new w;function R(U){P.fromBufferAttribute(s,U),A.copy(P);const T=r[U];b.copy(T),b.sub(P.multiplyScalar(P.dot(T))).normalize(),v.crossVectors(A,T);const I=v.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,I)}for(let U=0,T=x.length;U<T;++U){const M=x[U],I=M.start,F=M.count;for(let O=I,q=I+F;O<q;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new w,o=new w,a=new w,r=new w,l=new w,h=new w,c=new w,u=new w;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),c.subVectors(a,o),u.subVectors(s,o),c.cross(u),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),r.add(c),l.add(c),h.add(c),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,o),u.subVectors(s,o),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(r,l){const h=r.array,c=r.itemSize,u=r.normalized,d=new h.constructor(l.length*c);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){r.isInterleavedBufferAttribute?f=l[_]*r.data.stride+r.offset:f=l[_]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new wn(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],h=t(l,n);e.setAttribute(r,h)}const o=this.morphAttributes;for(const r in o){const l=[],h=o[r];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const h=a[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const o=t.morphAttributes;for(const h in o){const c=[],u=o[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new Ne,Si=new Eh,ho=new Vo,jl=new w,uo=new w,fo=new w,po=new w,Pa=new w,mo=new w,Ql=new w,go=new w;class N extends je{constructor(t=new en,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){mo.set(0,0,0);for(let l=0,h=o.length;l<h;l++){const c=r[l],u=o[l];c!==0&&(Pa.fromBufferAttribute(u,t),a?mo.addScaledVector(Pa,c):mo.addScaledVector(Pa.sub(e),c))}e.add(mo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(o),Si.copy(t.ray).recast(t.near),!(ho.containsPoint(Si.origin)===!1&&(Si.intersectSphere(ho,jl)===null||Si.origin.distanceToSquared(jl)>(t.far-t.near)**2))&&(Jl.copy(o).invert(),Si.copy(t.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,h=o.attributes.uv,c=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,P=b;v<P;v+=3){const A=r.getX(v),R=r.getX(v+1),U=r.getX(v+2);s=_o(this,p,t,n,h,c,u,A,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(r.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=r.getX(m),b=r.getX(m+1),v=r.getX(m+2);s=_o(this,a,t,n,h,c,u,x,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,P=b;v<P;v+=3){const A=v,R=v+1,U=v+2;s=_o(this,p,t,n,h,c,u,A,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,b=m+1,v=m+2;s=_o(this,a,t,n,h,c,u,x,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Dd(i,t,e,n,s,o,a,r){let l;if(t.side===gn?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===gi,r),l===null)return null;go.copy(r),go.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(go);return h<e.near||h>e.far?null:{distance:h,point:go.clone(),object:i}}function _o(i,t,e,n,s,o,a,r,l,h){i.getVertexPosition(r,uo),i.getVertexPosition(l,fo),i.getVertexPosition(h,po);const c=Dd(i,t,e,n,uo,fo,po,Ql);if(c){const u=new w;Un.getBarycoord(Ql,uo,fo,po,u),s&&(c.uv=Un.getInterpolatedAttribute(s,r,l,h,u,new yt)),o&&(c.uv1=Un.getInterpolatedAttribute(o,r,l,h,u,new yt)),a&&(c.normal=Un.getInterpolatedAttribute(a,r,l,h,u,new w),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:r,b:l,c:h,normal:new w,materialIndex:0};Un.getNormal(uo,fo,po,d.normal),c.face=d,c.barycoord=u}return c}class Ft extends en{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,o,0),g("z","y","x",1,-1,n,e,-t,a,o,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(u,2));function g(_,m,p,x,b,v,P,A,R,U,T){const M=v/R,I=P/U,F=v/2,O=P/2,q=A/2,K=R+1,W=U+1;let et=0,J=0;const lt=new w;for(let wt=0;wt<W;wt++){const It=wt*I-O;for(let Pt=0;Pt<K;Pt++){const _e=Pt*M-F;lt[_]=_e*x,lt[m]=It*b,lt[p]=q,h.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=A>0?1:-1,c.push(lt.x,lt.y,lt.z),u.push(Pt/R),u.push(1-wt/U),et+=1}}for(let wt=0;wt<U;wt++)for(let It=0;It<R;It++){const Pt=d+It+K*wt,_e=d+It+K*(wt+1),Q=d+(It+1)+K*(wt+1),dt=d+(It+1)+K*wt;l.push(Pt,_e,dt),l.push(_e,Q,dt),J+=6}r.addGroup(f,J,T),f+=J,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){const t={};for(let e=0;e<i.length;e++){const n=fs(i[e]);for(const s in n)t[s]=n[s]}return t}function Ud(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Gs={clone:fs,merge:un};var Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ih extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new w,tc=new yt,ec=new yt;class yn extends Ih{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,tc,ec),e.subVectors(ec,tc)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Qi=1;class Fd extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ji,Qi,t,e);s.layers=this.layers,this.add(s);const o=new yn(ji,Qi,t,e);o.layers=this.layers,this.add(o);const a=new yn(ji,Qi,t,e);a.layers=this.layers,this.add(a);const r=new yn(ji,Qi,t,e);r.layers=this.layers,this.add(r);const l=new yn(ji,Qi,t,e);l.layers=this.layers,this.add(l);const h=new yn(ji,Qi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const h of e)this.remove(h);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Dh extends rn{constructor(t,e,n,s,o,a,r,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,s,o,a,r,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bd extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),o=new fn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ti});o.uniforms.tEquirect.value=e;const a=new N(s,o),r=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Gn),new Fd(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class Gt extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kd={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(h,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Yr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(t),this.density=e}clone(){return new Yr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zd extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ia=new w,Gd=new w,Hd=new ae;class Ai{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ia.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(Ia).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new Vo,vo=new w;class $r{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,o=new Ai,a=new Ai){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],b=s[14],v=s[15];if(n[0].setComponents(l-o,d-h,m-f,v-p).normalize(),n[1].setComponents(l+o,d+h,m+f,v+p).normalize(),n[2].setComponents(l+a,d+c,m+g,v+x).normalize(),n[3].setComponents(l-a,d-c,m-g,v-x).normalize(),n[4].setComponents(l-r,d-u,m-_,v-b).normalize(),e===Qn)n[5].setComponents(l+r,d+u,m+_,v+b).normalize();else if(e===ko)n[5].setComponents(r,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uh extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nc=new Ne,Lr=new Eh,xo=new Vo,yo=new w;class Vd extends je{constructor(t=new en,e=new Uh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=o,t.ray.intersectsSphere(xo)===!1)return;nc.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(nc);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=h.getX(g);yo.fromBufferAttribute(u,m),ic(yo,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)yo.fromBufferAttribute(u,g),ic(yo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function ic(i,t,e,n,s,o,a){const r=Lr.distanceSqToPoint(i);if(r<e){const l=new w;Lr.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class _i extends rn{constructor(t,e,n,s,o,a,r,l,h){super(t,e,n,s,o,a,r,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nh extends rn{constructor(t,e,n,s,o,a,r,l,h,c=os){if(c!==os&&c!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===os&&(n=Ni),n===void 0&&c===us&&(n=hs),super(null,s,o,a,r,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,h;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),h=n[s]-a,h<0)r=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const c=n[s],d=n[s+1]-c,f=(a-c)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new yt:new w);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new w,s=[],o=[],a=[],r=new w,l=new Ne;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new w)}o[0]=new w,a[0]=new w;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ue(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(r,g))}a[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ue(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kr extends Vn{constructor(t=0,e=0,n=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new yt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),h=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wd extends Kr{constructor(t,e,n,s,o,a){super(t,e,n,n,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Zr(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,h){s(a,r,h*(r-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,h,c,u){let d=(a-o)/h-(r-o)/(h+c)+(r-a)/c,f=(r-a)/c-(l-a)/(c+u)+(l-r)/u;d*=c,f*=c,s(a,r,d,f)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const Mo=new w,Da=new Zr,Ua=new Zr,Na=new Zr;class Xd extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let h,c;this.closed||r>0?h=s[(r-1)%o]:(Mo.subVectors(s[0],s[1]).add(s[0]),h=Mo);const u=s[r%o],d=s[(r+1)%o];if(this.closed||r+2<o?c=s[(r+2)%o]:(Mo.subVectors(s[o-1],s[o-2]).add(s[o-1]),c=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Da.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,_,m),Ua.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,_,m),Na.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Ua.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Na.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Da.calc(l),Ua.calc(l),Na.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sc(i,t,e,n,s){const o=(n-t)*.5,a=(s-e)*.5,r=i*i,l=i*r;return(2*e-2*n+o+a)*l+(-3*e+3*n-2*o-a)*r+o*i+e}function qd(i,t){const e=1-i;return e*e*t}function Yd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function Ns(i,t,e,n){return qd(i,t)+Yd(i,e)+$d(i,n)}function Kd(i,t){const e=1-i;return e*e*e*t}function Zd(i,t){const e=1-i;return 3*e*e*i*t}function Jd(i,t){return 3*(1-i)*i*i*t}function jd(i,t){return i*i*i*t}function Os(i,t,e,n,s){return Kd(i,t)+Zd(i,e)+Jd(i,n)+jd(i,s)}class Oh extends Vn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Os(t,s.x,o.x,a.x,r.x),Os(t,s.y,o.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qd extends Vn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Os(t,s.x,o.x,a.x,r.x),Os(t,s.y,o.y,a.y,r.y),Os(t,s.z,o.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fh extends Vn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends Vn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends Vn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(Ns(t,s.x,o.x,a.x),Ns(t,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ef extends Vn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(Ns(t,s.x,o.x,a.x),Ns(t,s.y,o.y,a.y),Ns(t,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(sc(r,l.x,h.x,c.x,u.x),sc(r,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var oc=Object.freeze({__proto__:null,ArcCurve:Wd,CatmullRomCurve3:Xd,CubicBezierCurve:Oh,CubicBezierCurve3:Qd,EllipseCurve:Kr,LineCurve:Fh,LineCurve3:tf,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:ef,SplineCurve:kh});class nf extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const a=s[o]-n,r=this.curves[o],l=r.getLength(),h=l===0?0:1-a/l;return r.getPointAt(h,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this}}class sf extends nf{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Fh(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Bh(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,a){const r=new Oh(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,s,o,a),this}absarc(t,e,n,s,o,a){return this.absellipse(t,e,n,n,s,o,a),this}ellipse(t,e,n,s,o,a,r,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,o,a,r,l),this}absellipse(t,e,n,s,o,a,r,l){const h=new Kr(t,e,n,s,o,a,r,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Jr extends en{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);const o=[],a=[],r=[],l=[],h=[],c=1/e,u=new w,d=new yt,f=new w,g=new w,_=new w;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const b=n+x*c*s,v=Math.sin(b),P=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*P,a.push(u.x,u.y,u.z),d.x=x/e,d.y=A/(t.length-1),r.push(d.x,d.y);const R=l[3*A+0]*v,U=l[3*A+1],T=l[3*A+0]*P;h.push(R,U,T)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){const v=b+x*t.length,P=v,A=v+t.length,R=v+t.length+1,U=v+1;o.push(P,A,U),o.push(R,U,A)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(r,2)),this.setAttribute("normal",new Te(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.points,t.segments,t.phiStart,t.phiLength)}}class dn extends Jr{constructor(t=1,e=1,n=4,s=8){const o=new sf;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new dn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Oi extends en{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],h=new w,c=new yt;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),r.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wt extends en{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const h=this;s=Math.floor(s),o=Math.floor(o);const c=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function x(){const v=new w,P=new w;let A=0;const R=(e-t)/n;for(let U=0;U<=o;U++){const T=[],M=U/o,I=M*(e-t)+t;for(let F=0;F<=s;F++){const O=F/s,q=O*l+r,K=Math.sin(q),W=Math.cos(q);P.x=I*K,P.y=-M*n+m,P.z=I*W,u.push(P.x,P.y,P.z),v.set(K,R,W).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-M),T.push(g++)}_.push(T)}for(let U=0;U<s;U++)for(let T=0;T<o;T++){const M=_[T][U],I=_[T+1][U],F=_[T+1][U+1],O=_[T][U+1];(t>0||T!==0)&&(c.push(M,I,O),A+=3),(e>0||T!==o-1)&&(c.push(I,F,O),A+=3)}h.addGroup(p,A,0),p+=A}function b(v){const P=g,A=new yt,R=new w;let U=0;const T=v===!0?t:e,M=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const I=g;for(let F=0;F<=s;F++){const q=F/s*l+r,K=Math.cos(q),W=Math.sin(q);R.x=T*W,R.y=m*M,R.z=T*K,u.push(R.x,R.y,R.z),d.push(0,M,0),A.x=K*.5+.5,A.y=W*.5*M+.5,f.push(A.x,A.y),g++}for(let F=0;F<s;F++){const O=P+F,q=I+F;v===!0?c.push(q,q+1,O):c.push(q+1,q,O),U+=3}h.addGroup(p,U,v===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wo extends Wt{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Wo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ws extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),h(n),c(),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(o.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(x){const b=new w,v=new w,P=new w;for(let A=0;A<e.length;A+=3)f(e[A+0],b),f(e[A+1],v),f(e[A+2],P),l(b,v,P,x)}function l(x,b,v,P){const A=P+1,R=[];for(let U=0;U<=A;U++){R[U]=[];const T=x.clone().lerp(v,U/A),M=b.clone().lerp(v,U/A),I=A-U;for(let F=0;F<=I;F++)F===0&&U===A?R[U][F]=T:R[U][F]=T.clone().lerp(M,F/I)}for(let U=0;U<A;U++)for(let T=0;T<2*(A-U)-1;T++){const M=Math.floor(T/2);T%2===0?(d(R[U][M+1]),d(R[U+1][M]),d(R[U][M])):(d(R[U][M+1]),d(R[U+1][M+1]),d(R[U+1][M]))}}function h(x){const b=new w;for(let v=0;v<o.length;v+=3)b.x=o[v+0],b.y=o[v+1],b.z=o[v+2],b.normalize().multiplyScalar(x),o[v+0]=b.x,o[v+1]=b.y,o[v+2]=b.z}function c(){const x=new w;for(let b=0;b<o.length;b+=3){x.x=o[b+0],x.y=o[b+1],x.z=o[b+2];const v=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(v,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const b=a[x+0],v=a[x+2],P=a[x+4],A=Math.max(b,v,P),R=Math.min(b,v,P);A>.9&&R<.1&&(b<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function d(x){o.push(x.x,x.y,x.z)}function f(x,b){const v=x*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){const x=new w,b=new w,v=new w,P=new w,A=new yt,R=new yt,U=new yt;for(let T=0,M=0;T<o.length;T+=9,M+=6){x.set(o[T+0],o[T+1],o[T+2]),b.set(o[T+3],o[T+4],o[T+5]),v.set(o[T+6],o[T+7],o[T+8]),A.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),P.copy(x).add(b).add(v).divideScalar(3);const I=m(P);_(A,M+0,x,I),_(R,M+2,b,I),_(U,M+4,v,I)}}function _(x,b,v,P){P<0&&x.x===1&&(a[b]=x.x-1),v.x===0&&v.z===0&&(a[b]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.vertices,t.indices,t.radius,t.details)}}class Di extends Ws{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Di(t.radius,t.detail)}}class jr extends Ws{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jr(t.radius,t.detail)}}class ps extends Ws{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ps(t.radius,t.detail)}}class ke extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),h=r+1,c=l+1,u=t/r,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<c;p++){const x=p*d-a;for(let b=0;b<h;b++){const v=b*u-o;g.push(v,-x,0),_.push(0,0,1),m.push(b/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<r;x++){const b=x+h*p,v=x+h*(p+1),P=x+1+h*(p+1),A=x+1+h*p;f.push(b,v,A),f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qr extends en{constructor(t=.5,e=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],h=[],c=[];let u=t;const d=(e-t)/s,f=new w,g=new yt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=o+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,b=x,v=x+n+1,P=x+n+2,A=x+1;r.push(b,v,A),r.push(v,P,A)}}this.setIndex(r),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class me extends en{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let h=0;const c=[],u=new w,d=new w,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(s+A*o)*Math.sin(a+b*r),u.y=t*Math.cos(a+b*r),u.z=t*Math.sin(s+A*o)*Math.sin(a+b*r),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-b),x.push(h++)}c.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const b=c[p][x+1],v=c[p][x],P=c[p+1][x],A=c[p+1][x+1];(p!==0||a>0)&&f.push(b,v,A),(p!==n-1||l<Math.PI)&&f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fi extends en{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],h=[],c=new w,u=new w,d=new w;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),r.push(u.x,u.y,u.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(_,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class of extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class af extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rf extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ac={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class lf{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){r++,o===!1&&s.onStart!==void 0&&s.onStart(c,a,r),o=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){const f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}}const cf=new lf;class tl{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}tl.DEFAULT_MATERIAL_NAME="__DEFAULT";class hf extends tl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=ac.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=zs("img");function l(){c(),ac.add(t,this),e&&e(this),o.manager.itemEnd(t)}function h(u){c(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){r.removeEventListener("load",l,!1),r.removeEventListener("error",h,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class uf extends tl{constructor(t){super(t)}load(t,e,n,s){const o=new rn,a=new hf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class el extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class df extends el{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oa=new Ne,rc=new w,lc=new w;class zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(rc),lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lc),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const cc=new Ne,Ps=new w,Fa=new w;class ff extends zh{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ps),Fa.copy(n.position),Fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fa),n.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc)}}class kn extends el{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class nl extends Ih{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,r-=c*this.view.offsetY,l=r-c*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class pf extends zh{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mf extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new pf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gf extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Gh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=hc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function hc(){return performance.now()}function uc(i,t,e,n){const s=_f(n);switch(e){case mh:return i*t;case _h:return i*t;case vh:return i*t*2;case xh:return i*t/s.components*s.byteLength;case Hr:return i*t/s.components*s.byteLength;case yh:return i*t*2/s.components*s.byteLength;case Vr:return i*t*2/s.components*s.byteLength;case gh:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Wr:return i*t*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ar:case lr:return Math.max(i,16)*Math.max(t,8)/4;case or:case rr:return Math.max(i,8)*Math.max(t,8)/2;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _r:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case br:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Er:case Ar:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mh:case Cr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Pr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _f(i){switch(i){case si:case dh:return{byteLength:1,components:1};case Bs:case fh:case ei:return{byteLength:2,components:1};case zr:case Gr:return{byteLength:2,components:4};case Ni:case kr:case jn:return{byteLength:4,components:1};case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hh(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function vf(i){const t=new WeakMap;function e(r,l){const h=r.array,c=r.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),r.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,h){const c=l.array,u=l.updateRanges;if(i.bindBuffer(h,r),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const c=t.get(r);(!c||c.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const h=t.get(r);if(h===void 0)t.set(r,e(r,l));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,r,l),h.version=r.version}}return{get:s,remove:o,update:a}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,_p=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:xf,alphahash_pars_fragment:yf,alphamap_fragment:Mf,alphamap_pars_fragment:Sf,alphatest_fragment:bf,alphatest_pars_fragment:Tf,aomap_fragment:wf,aomap_pars_fragment:Ef,batching_pars_vertex:Af,batching_vertex:Cf,begin_vertex:Rf,beginnormal_vertex:Pf,bsdfs:Lf,iridescence_fragment:If,bumpmap_pars_fragment:Df,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Ff,color_fragment:Bf,color_pars_fragment:kf,color_pars_vertex:zf,color_vertex:Gf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Xf,displacementmap_vertex:qf,emissivemap_fragment:Yf,emissivemap_pars_fragment:$f,colorspace_fragment:Kf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Qf,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:op,gradientmap_pars_fragment:ap,lightmap_pars_fragment:rp,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:_p,lights_fragment_begin:vp,lights_fragment_maps:xp,lights_fragment_end:yp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Tp,map_fragment:wp,map_pars_fragment:Ep,map_particle_fragment:Ap,map_particle_pars_fragment:Cp,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Ip,morphnormal_vertex:Dp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Op,normal_fragment_maps:Fp,normal_pars_fragment:Bp,normal_pars_vertex:kp,normal_vertex:zp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:o0,skinning_vertex:a0,skinnormal_vertex:r0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:_0,background_vert:v0,background_frag:x0,backgroundCube_vert:y0,backgroundCube_frag:M0,cube_vert:S0,cube_frag:b0,depth_vert:T0,depth_frag:w0,distanceRGBA_vert:E0,distanceRGBA_frag:A0,equirect_vert:C0,equirect_frag:R0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:I0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:N0,meshmatcap_vert:O0,meshmatcap_frag:F0,meshnormal_vert:B0,meshnormal_frag:k0,meshphong_vert:z0,meshphong_frag:G0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:$0,shadow_frag:K0,sprite_vert:Z0,sprite_frag:J0},Mt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},zn={basic:{uniforms:un([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:un([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:un([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:un([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:un([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:un([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:un([Mt.points,Mt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:un([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:un([Mt.common,Mt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:un([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:un([Mt.sprite,Mt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:un([Mt.common,Mt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:un([Mt.lights,Mt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};zn.physical={uniforms:un([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const So={r:0,b:0,g:0},Ti=new Hn,j0=new Ne;function Q0(i,t,e,n,s,o,a){const r=new ne(0);let l=o===!0?0:1,h,c,u=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1;const P=g(b);P===null?p(r,l):P&&P.isColor&&(p(P,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){const P=g(v);P&&(P.isCubeTexture||P.mapping===Ho)?(c===void 0&&(c=new N(new Ft(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:fs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ti.copy(v.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),c.material.uniforms.envMap.value=P,c.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(Ti)),c.material.toneMapped=Me.getTransfer(P.colorSpace)!==Ee,(u!==P||d!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):P&&P.isTexture&&(h===void 0&&(h=new N(new ke(2,2),new fn({name:"BackgroundMaterial",uniforms:fs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=Me.getTransfer(P.colorSpace)!==Ee,P.matrixAutoUpdate===!0&&P.updateMatrix(),h.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function p(b,v){b.getRGB(So,Lh(i)),n.buffers.color.setClear(So.r,So.g,So.b,v,a)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,v=1){r.set(b),l=v,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(r,l)},render:_,addToRenderList:m,dispose:x}}function tm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,a=!1;function r(M,I,F,O,q){let K=!1;const W=u(O,F,I);o!==W&&(o=W,h(o.object)),K=f(M,O,F,q),K&&g(M,O,F,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(M,I,F,O),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,I,F){const O=F.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let K=q[I.id];K===void 0&&(K={},q[I.id]=K);let W=K[O];return W===void 0&&(W=d(l()),K[O]=W),W}function d(M){const I=[],F=[],O=[];for(let q=0;q<e;q++)I[q]=0,F[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,I,F,O){const q=o.attributes,K=I.attributes;let W=0;const et=F.getAttributes();for(const J in et)if(et[J].location>=0){const wt=q[J];let It=K[J];if(It===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(It=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(It=M.instanceColor)),wt===void 0||wt.attribute!==It||It&&wt.data!==It.data)return!0;W++}return o.attributesNum!==W||o.index!==O}function g(M,I,F,O){const q={},K=I.attributes;let W=0;const et=F.getAttributes();for(const J in et)if(et[J].location>=0){let wt=K[J];wt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor));const It={};It.attribute=wt,wt&&wt.data&&(It.data=wt.data),q[J]=It,W++}o.attributes=q,o.attributesNum=W,o.index=O}function _(){const M=o.newAttributes;for(let I=0,F=M.length;I<F;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){const F=o.newAttributes,O=o.enabledAttributes,q=o.attributeDivisors;F[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),q[M]!==I&&(i.vertexAttribDivisor(M,I),q[M]=I)}function x(){const M=o.newAttributes,I=o.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==M[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function b(M,I,F,O,q,K,W){W===!0?i.vertexAttribIPointer(M,I,F,q,K):i.vertexAttribPointer(M,I,F,O,q,K)}function v(M,I,F,O){_();const q=O.attributes,K=F.getAttributes(),W=I.defaultAttributeValues;for(const et in K){const J=K[et];if(J.location>=0){let lt=q[et];if(lt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const wt=lt.normalized,It=lt.itemSize,Pt=t.get(lt);if(Pt===void 0)continue;const _e=Pt.buffer,Q=Pt.type,dt=Pt.bytesPerElement,Dt=Q===i.INT||Q===i.UNSIGNED_INT||lt.gpuType===kr;if(lt.isInterleavedBufferAttribute){const xt=lt.data,kt=xt.stride,pe=lt.offset;if(xt.isInstancedInterleavedBuffer){for(let qt=0;qt<J.locationSize;qt++)p(J.location+qt,xt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let qt=0;qt<J.locationSize;qt++)m(J.location+qt);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let qt=0;qt<J.locationSize;qt++)b(J.location+qt,It/J.locationSize,Q,wt,kt*dt,(pe+It/J.locationSize*qt)*dt,Dt)}else{if(lt.isInstancedBufferAttribute){for(let xt=0;xt<J.locationSize;xt++)p(J.location+xt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let xt=0;xt<J.locationSize;xt++)m(J.location+xt);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let xt=0;xt<J.locationSize;xt++)b(J.location+xt,It/J.locationSize,Q,wt,It*dt,It/J.locationSize*xt*dt,Dt)}}else if(W!==void 0){const wt=W[et];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(J.location,wt);break;case 3:i.vertexAttrib3fv(J.location,wt);break;case 4:i.vertexAttrib4fv(J.location,wt);break;default:i.vertexAttrib1fv(J.location,wt)}}}}x()}function P(){U();for(const M in n){const I=n[M];for(const F in I){const O=I[F];for(const q in O)c(O[q].object),delete O[q];delete I[F]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const F in I){const O=I[F];for(const q in O)c(O[q].object),delete O[q];delete I[F]}delete n[M.id]}function R(M){for(const I in n){const F=n[I];if(F[M.id]===void 0)continue;const O=F[M.id];for(const q in O)c(O[q].object),delete O[q];delete F[M.id]}}function U(){T(),a=!0,o!==s&&(o=s,h(o.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:U,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function em(i,t,e){let n;function s(h){n=h}function o(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function r(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function nm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Nn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const U=R===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==si&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==jn&&!U)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function im(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new Ai,r=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?c(null):h();else{const x=o?0:n,b=x*4;let v=p.clippingState||null;l.value=v,v=c(g,d,b,f);for(let P=0;P!==b;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;r.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)a.copy(u[b]).applyMatrix4(x,r),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function sm(i){let t=new WeakMap;function e(a,r){return r===nr?a.mapping=ls:r===ir&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===nr||r===ir)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Bd(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const is=4,dc=[.125,.215,.35,.446,.526,.582],Pi=20,Ba=new nl,fc=new ne;let ka=null,za=0,Ga=0,Ha=!1;const Ci=(1+Math.sqrt(5))/2,ts=1/Ci,pc=[new w(-Ci,ts,0),new w(Ci,ts,0),new w(-ts,0,Ci),new w(ts,0,Ci),new w(0,Ci,-ts),new w(0,Ci,ts),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],om=new w;class mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=om}=o;ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ka,za,Ga),this._renderer.xr.enabled=Ha,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:ei,format:Nn,colorSpace:ds,depthBuffer:!1},s=gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(o)),this._blurMaterial=rm(o,t,e)}return s}_compileMaterial(t){const e=new N(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,s,o){const l=new yn(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(fc),u.toneMapping=mi,u.autoClear=!1;const g=new tn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),_=new N(new Ft,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(fc),m=!0);for(let x=0;x<6;x++){const b=x%3;b===0?(l.up.set(0,h[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[x],o.y,o.z)):b===1?(l.up.set(0,0,h[x]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[x],o.z)):(l.up.set(0,h[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[x]));const v=this._cubeSize;bo(s,b*v,x>2?v:0,v,v),u.setRenderTarget(s),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new N(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;bo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=pc[(s-o-1)%pc.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new N(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),_=o/g,m=isFinite(o)?1+Math.floor(c*_):Pi;m>Pi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);const p=[];let x=0;for(let R=0;R<Pi;++R){const U=R/_,T=Math.exp(-U*U/2);p.push(T),R===0?x+=T:R<m&&(x+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const v=this._sizeLods[s],P=3*v*(s>b-is?s-b+is:0),A=4*(this._cubeSize-v);bo(e,P,A,3*v,2*v),l.setRenderTarget(e),l.render(u,Ba)}}function am(i){const t=[],e=[],n=[];let s=i;const o=i-is+1+dc.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-is?l=dc[a-i+is-1]:a===0&&(l=0),n.push(l);const h=1/(r-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,U=A>2?0:-1,T=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];x.set(T,_*g*A),b.set(d,m*g*A);const M=[A,A,A,A,A,A];v.set(M,p*g*A)}const P=new en;P.setAttribute("position",new wn(x,_)),P.setAttribute("uv",new wn(b,m)),P.setAttribute("faceIndex",new wn(v,p)),t.push(P),s>is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gc(i,t,e){const n=new Fn(i,t,e);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rm(i,t,e){const n=new Float32Array(Pi),s=new w(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function _c(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function vc(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function lm(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,h=l===nr||l===ir,c=l===ls||l===cs;if(h||c){let u=t.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new mc(i)),u=h?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const f=r.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new mc(i)),u=h?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function s(r){let l=0;const h=6;for(let c=0;c<h;c++)r[c]!==void 0&&l++;return l===h}function o(r){const l=r.target;l.removeEventListener("dispose",o);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function cm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ei("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hm(i,t,e,n){const s={},o=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function h(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let b=0,v=x.length;b<v;b+=3){const P=x[b+0],A=x[b+1],R=x[b+2];d.push(P,A,A,R,R,P)}}else if(g!==void 0){const x=g.array;_=g.version;for(let b=0,v=x.length/3-1;b<v;b+=3){const P=b+0,A=b+1,R=b+2;d.push(P,A,A,R,R,P)}}else return;const m=new(Th(d)?Ph:Rh)(d,1);m.version=_;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function c(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:c}}function um(i,t,e){let n;function s(d){n=d}let o,a;function r(d){o=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*a),e.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*a,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function dm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fm(i,t,e){const n=new WeakMap,s=new Pe;function o(a,r,l){const h=a.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(r);if(d===void 0||d.count!==u){let M=function(){U.dispose(),n.delete(r),r.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],x=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let P=r.attributes.position.count*v,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*A*4*u),U=new wh(R,P,A,u);U.type=jn,U.needsUpdate=!0;const T=v*4;for(let I=0;I<u;I++){const F=p[I],O=x[I],q=b[I],K=P*A*4*I;for(let W=0;W<F.count;W++){const et=W*T;g===!0&&(s.fromBufferAttribute(F,W),R[K+et+0]=s.x,R[K+et+1]=s.y,R[K+et+2]=s.z,R[K+et+3]=0),_===!0&&(s.fromBufferAttribute(O,W),R[K+et+4]=s.x,R[K+et+5]=s.y,R[K+et+6]=s.z,R[K+et+7]=0),m===!0&&(s.fromBufferAttribute(q,W),R[K+et+8]=s.x,R[K+et+9]=s.y,R[K+et+10]=s.z,R[K+et+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:U,size:new yt(P,A)},n.set(r,d),r.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const _=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function pm(i,t,e,n){let s=new WeakMap;function o(l){const h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function r(l){const h=l.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Vh=new rn,xc=new Nh(1,1),Wh=new wh,Xh=new Sd,qh=new Dh,yc=[],Mc=[],Sc=new Float32Array(16),bc=new Float32Array(9),Tc=new Float32Array(4);function xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=yc[s];if(o===void 0&&(o=new Float32Array(s),yc[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=Mc[t];e===void 0&&(e=new Int32Array(t),Mc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Tc.set(n),i.uniformMatrix2fv(this.addr,!1,Tc),Ze(e,n)}}function ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;bc.set(n),i.uniformMatrix3fv(this.addr,!1,bc),Ze(e,n)}}function Mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Sc.set(n),i.uniformMatrix4fv(this.addr,!1,Sc),Ze(e,n)}}function Sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(xc.compareFunction=bh,o=xc):o=Vh,e.setTexture2D(t||o,s)}function Lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xh,s)}function Im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qh,s)}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wh,s)}function Um(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return vm;case 35674:return xm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return wm;case 5125:return Em;case 36294:return Am;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Dm}}function Nm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){const e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){const e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){const e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function km(i,t){const e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zm(i,t){const e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gm(i,t){const e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hm(i,t){i.uniform1iv(this.addr,t)}function Vm(i,t){i.uniform2iv(this.addr,t)}function Wm(i,t){i.uniform3iv(this.addr,t)}function Xm(i,t){i.uniform4iv(this.addr,t)}function qm(i,t){i.uniform1uiv(this.addr,t)}function Ym(i,t){i.uniform2uiv(this.addr,t)}function $m(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function Zm(i,t,e){const n=this.cache,s=t.length,o=Xo(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vh,o[a])}function Jm(i,t,e){const n=this.cache,s=t.length,o=Xo(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xh,o[a])}function jm(i,t,e){const n=this.cache,s=t.length,o=Xo(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qh,o[a])}function Qm(i,t,e){const n=this.cache,s=t.length,o=Xo(e,s);Ke(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wh,o[a])}function tg(i){switch(i){case 5126:return Nm;case 35664:return Om;case 35665:return Fm;case 35666:return Bm;case 35674:return km;case 35675:return zm;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return $m;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}class eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Um(e.type)}}class ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tg(e.type)}}class ig{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function wc(i,t){i.seq.push(t),i.map[t.id]=t}function sg(i,t,e){const n=i.name,s=n.length;for(Va.lastIndex=0;;){const o=Va.exec(n),a=Va.lastIndex;let r=o[1];const l=o[2]==="]",h=o[3];if(l&&(r=r|0),h===void 0||h==="["&&a+2===s){wc(e,h===void 0?new eg(r,i,t):new ng(r,i,t));break}else{let u=e.map[r];u===void 0&&(u=new ig(r),wc(e,u)),e=u}}}class No{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);sg(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ec(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const og=37297;let ag=0;function rg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Ac=new ae;function lg(i){Me._getMatrix(Ac,Me.workingColorSpace,i);const t=`mat3( ${Ac.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Bo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+rg(i.getShaderSource(t),a)}else return s}function cg(i,t){const e=lg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hg(i,t){let e;switch(t){case oh:e="Linear";break;case ah:e="Reinhard";break;case rh:e="Cineon";break;case Br:e="ACESFilmic";break;case ch:e="AgX";break;case hh:e="Neutral";break;case lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const To=new w;function ug(){Me.getLuminanceCoefficients(To);const i=To.x.toFixed(4),t=To.y.toFixed(4),e=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function fg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function Ls(i){return i!==""}function Rc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ir(i){return i.replace(mg,_g)}const gg=new Map;function _g(i,t){let e=le[t];if(e===void 0){const n=gg.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ir(e)}const vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(i){return i.replace(vg,xg)}function xg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case ku:t="ENVMAP_BLENDING_ADD";break}return t}function Tg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wg(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=yg(e),h=Mg(e),c=Sg(e),u=bg(e),d=Tg(e),f=dg(e),g=fg(o),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?le.tonemapping_pars_fragment:"",e.toneMapping!==mi?hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),a=Ir(a),a=Rc(a,e),a=Pc(a,e),r=Ir(r),r=Rc(r,e),r=Pc(r,e),a=Lc(a),r=Lc(r),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+m+a,v=x+p+r,P=Ec(s,s.VERTEX_SHADER,b),A=Ec(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(P).trim(),q=s.getShaderInfoLog(A).trim();let K=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,A);else{const et=Cc(s,P,"vertex"),J=Cc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+et+`
`+J)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||q==="")&&(W=!1);W&&(I.diagnostics={runnable:K,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(P),s.deleteShader(A),U=new No(s,_),T=pg(s,_)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,og)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ag++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let Eg=0;class Ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Cg(t),e.set(t,n)),n}}class Cg{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}}function Rg(i,t,e,n,s,o,a){const r=new Ah,l=new Ag,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return h.add(T),T===0?"uv":`uv${T}`}function m(T,M,I,F,O){const q=F.fog,K=O.geometry,W=T.isMeshStandardMaterial?F.environment:null,et=(T.isMeshStandardMaterial?e:t).get(T.envMap||W),J=et&&et.mapping===Ho?et.image.height:null,lt=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=wt!==void 0?wt.length:0;let Pt=0;K.morphAttributes.position!==void 0&&(Pt=1),K.morphAttributes.normal!==void 0&&(Pt=2),K.morphAttributes.color!==void 0&&(Pt=3);let _e,Q,dt,Dt;if(lt){const Kt=zn[lt];_e=Kt.vertexShader,Q=Kt.fragmentShader}else _e=T.vertexShader,Q=T.fragmentShader,l.update(T),dt=l.getVertexShaderID(T),Dt=l.getFragmentShaderID(T);const xt=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),pe=O.isInstancedMesh===!0,qt=O.isBatchedMesh===!0,Re=!!T.map,we=!!T.matcap,ce=!!et,D=!!T.aoMap,Xe=!!T.lightMap,re=!!T.bumpMap,ie=!!T.normalMap,Ut=!!T.displacementMap,Se=!!T.emissiveMap,Nt=!!T.metalnessMap,E=!!T.roughnessMap,y=T.anisotropy>0,X=T.clearcoat>0,it=T.dispersion>0,st=T.iridescence>0,tt=T.sheen>0,Lt=T.transmission>0,gt=y&&!!T.anisotropyMap,Ct=X&&!!T.clearcoatMap,se=X&&!!T.clearcoatNormalMap,at=X&&!!T.clearcoatRoughnessMap,Et=st&&!!T.iridescenceMap,Ot=st&&!!T.iridescenceThicknessMap,Ht=tt&&!!T.sheenColorMap,Tt=tt&&!!T.sheenRoughnessMap,oe=!!T.specularMap,Qt=!!T.specularColorMap,jt=!!T.specularIntensityMap,B=Lt&&!!T.transmissionMap,vt=Lt&&!!T.thicknessMap,j=!!T.gradientMap,G=!!T.alphaMap,Z=T.alphaTest>0,nt=!!T.alphaHash,_t=!!T.extensions;let Xt=mi;T.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const te={shaderID:lt,shaderType:T.type,shaderName:T.name,vertexShader:_e,fragmentShader:Q,defines:T.defines,customVertexShaderID:dt,customFragmentShaderID:Dt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:qt,batchingColor:qt&&O._colorsTexture!==null,instancing:pe,instancingColor:pe&&O.instanceColor!==null,instancingMorph:pe&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:ds,alphaToCoverage:!!T.alphaToCoverage,map:Re,matcap:we,envMap:ce,envMapMode:ce&&et.mapping,envMapCubeUVHeight:J,aoMap:D,lightMap:Xe,bumpMap:re,normalMap:ie,displacementMap:d&&Ut,emissiveMap:Se,normalMapObjectSpace:ie&&T.normalMapType===Vu,normalMapTangentSpace:ie&&T.normalMapType===Sh,metalnessMap:Nt,roughnessMap:E,anisotropy:y,anisotropyMap:gt,clearcoat:X,clearcoatMap:Ct,clearcoatNormalMap:se,clearcoatRoughnessMap:at,dispersion:it,iridescence:st,iridescenceMap:Et,iridescenceThicknessMap:Ot,sheen:tt,sheenColorMap:Ht,sheenRoughnessMap:Tt,specularMap:oe,specularColorMap:Qt,specularIntensityMap:jt,transmission:Lt,transmissionMap:B,thicknessMap:vt,gradientMap:j,opaque:T.transparent===!1&&T.blending===ss&&T.alphaToCoverage===!1,alphaMap:G,alphaTest:Z,alphaHash:nt,combine:T.combine,mapUv:Re&&_(T.map.channel),aoMapUv:D&&_(T.aoMap.channel),lightMapUv:Xe&&_(T.lightMap.channel),bumpMapUv:re&&_(T.bumpMap.channel),normalMapUv:ie&&_(T.normalMap.channel),displacementMapUv:Ut&&_(T.displacementMap.channel),emissiveMapUv:Se&&_(T.emissiveMap.channel),metalnessMapUv:Nt&&_(T.metalnessMap.channel),roughnessMapUv:E&&_(T.roughnessMap.channel),anisotropyMapUv:gt&&_(T.anisotropyMap.channel),clearcoatMapUv:Ct&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(T.sheenRoughnessMap.channel),specularMapUv:oe&&_(T.specularMap.channel),specularColorMapUv:Qt&&_(T.specularColorMap.channel),specularIntensityMapUv:jt&&_(T.specularIntensityMap.channel),transmissionMapUv:B&&_(T.transmissionMap.channel),thicknessMapUv:vt&&_(T.thicknessMap.channel),alphaMapUv:G&&_(T.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ie||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(Re||G),fog:!!q,useFog:T.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Re&&T.map.isVideoTexture===!0&&Me.getTransfer(T.map.colorSpace)===Ee,decodeVideoTextureEmissive:Se&&T.emissiveMap.isVideoTexture===!0&&Me.getTransfer(T.emissiveMap.colorSpace)===Ee,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===mn,flipSided:T.side===gn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:_t&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&T.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return te.vertexUv1s=h.has(1),te.vertexUv2s=h.has(2),te.vertexUv3s=h.has(3),h.clear(),te}function p(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)M.push(I),M.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(x(M,T),b(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function x(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function b(T,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),T.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),T.push(r.mask)}function v(T){const M=g[T.type];let I;if(M){const F=zn[M];I=Gs.clone(F.uniforms)}else I=T.uniforms;return I}function P(T,M){let I;for(let F=0,O=c.length;F<O;F++){const q=c[F];if(q.cacheKey===M){I=q,++I.usedTimes;break}}return I===void 0&&(I=new wg(i,M,T,o),c.push(I)),I}function A(T){if(--T.usedTimes===0){const M=c.indexOf(T);c[M]=c[c.length-1],c.pop(),T.destroy()}}function R(T){l.remove(T)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:U}}function Pg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Lg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function r(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||Lg),n.length>1&&n.sort(d||Dc),s.length>1&&s.sort(d||Dc)}function c(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:c,sort:h}}function Ig(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new Uc,i.set(n,[a])):s>=o.length?(a=new Uc,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new ne};break;case"SpotLight":e={position:new w,direction:new w,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function Ug(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ng=0;function Og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fg(i){const t=new Dg,e=Ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new w);const s=new w,o=new Ne,a=new Ne;function r(h){let c=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,b=0,v=0,P=0,A=0,R=0;h.sort(Og);for(let T=0,M=h.length;T<M;T++){const I=h[T],F=I.color,O=I.intensity,q=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=F.r*O,u+=F.g*O,d+=F.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],O);R++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const et=I.shadow,J=e.get(I);J.shadowIntensity=et.intensity,J.shadowBias=et.bias,J.shadowNormalBias=et.normalBias,J.shadowRadius=et.radius,J.shadowMapSize=et.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=W,f++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(F).multiplyScalar(O),W.distance=q,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;const et=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,et.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=et.matrix,I.castShadow){const J=e.get(I);J.shadowIntensity=et.intensity,J.shadowBias=et.bias,J.shadowNormalBias=et.normalBias,J.shadowRadius=et.radius,J.shadowMapSize=et.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=K,v++}_++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(F).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const et=I.shadow,J=e.get(I);J.shadowIntensity=et.intensity,J.shadowBias=et.bias,J.shadowNormalBias=et.normalBias,J.shadowRadius=et.radius,J.shadowMapSize=et.mapSize,J.shadowCameraNear=et.camera.near,J.shadowCameraFar=et.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=W,g++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==x||U.numPointShadows!==b||U.numSpotShadows!==v||U.numSpotMaps!==P||U.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,U.directionalLength=f,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=x,U.numPointShadows=b,U.numSpotShadows=v,U.numSpotMaps=P,U.numLightProbes=R,n.version=Ng++)}function l(h,c){let u=0,d=0,f=0,g=0,_=0;const m=c.matrixWorldInverse;for(let p=0,x=h.length;p<x;p++){const b=h[p];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:r,setupView:l,state:n}}function Nc(i){const t=new Fg(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function o(c){e.push(c)}function a(c){n.push(c)}function r(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function Bg(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Nc(i),t.set(s,[r])):o>=a.length?(r=new Nc(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`;function Gg(i,t,e){let n=new $r;const s=new yt,o=new yt,a=new Pe,r=new af({depthPacking:Hu}),l=new rf,h={},c=e.maxTextureSize,u={[gi]:gn,[gn]:gi,[mn]:mn},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:kg,fragmentShader:zg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new N(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let p=this.type;this.render=function(A,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const T=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ti),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=p!==Jn&&this.type===Jn,q=p===Jn&&this.type!==Jn;for(let K=0,W=A.length;K<W;K++){const et=A[K],J=et.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const lt=J.getFrameExtents();if(s.multiply(lt),o.copy(J.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/lt.x),s.x=o.x*lt.x,J.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/lt.y),s.y=o.y*lt.y,J.mapSize.y=o.y)),J.map===null||O===!0||q===!0){const It=this.type!==Jn?{minFilter:On,magFilter:On}:{};J.map!==null&&J.map.dispose(),J.map=new Fn(s.x,s.y,It),J.map.texture.name=et.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();const wt=J.getViewportCount();for(let It=0;It<wt;It++){const Pt=J.getViewport(It);a.set(o.x*Pt.x,o.y*Pt.y,o.x*Pt.z,o.y*Pt.w),F.viewport(a),J.updateMatrices(et,It),n=J.getFrustum(),v(R,U,J.camera,et,this.type)}J.isPointLightShadow!==!0&&this.type===Jn&&x(J,U),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,M,I)};function x(A,R){const U=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,U,f,_,null)}function b(A,R,U,T){let M=null;const I=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=U.isPointLight===!0?l:r,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const F=M.uuid,O=R.uuid;let q=h[F];q===void 0&&(q={},h[F]=q);let K=q[O];K===void 0&&(K=M.clone(),q[O]=K,R.addEventListener("dispose",P)),M=K}if(M.visible=R.visible,M.wireframe=R.wireframe,T===Jn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=i.properties.get(M);F.light=U}return M}function v(A,R,U,T,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const O=t.update(A),q=A.material;if(Array.isArray(q)){const K=O.groups;for(let W=0,et=K.length;W<et;W++){const J=K[W],lt=q[J.materialIndex];if(lt&&lt.visible){const wt=b(A,lt,T,M);A.onBeforeShadow(i,A,R,U,O,wt,J),i.renderBufferDirect(U,null,O,wt,A,J),A.onAfterShadow(i,A,R,U,O,wt,J)}}}else if(q.visible){const K=b(A,q,T,M);A.onBeforeShadow(i,A,R,U,O,K,null),i.renderBufferDirect(U,null,O,K,A,null),A.onAfterShadow(i,A,R,U,O,K,null)}}const F=A.children;for(let O=0,q=F.length;O<q;O++)v(F[O],R,U,T,M)}function P(A){A.target.removeEventListener("dispose",P);for(const U in h){const T=h[U],M=A.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const Hg={[Ka]:Za,[Ja]:tr,[ja]:er,[rs]:Qa,[Za]:Ka,[tr]:Ja,[er]:ja,[Qa]:rs};function Vg(i,t){function e(){let B=!1;const vt=new Pe;let j=null;const G=new Pe(0,0,0,0);return{setMask:function(Z){j!==Z&&!B&&(i.colorMask(Z,Z,Z,Z),j=Z)},setLocked:function(Z){B=Z},setClear:function(Z,nt,_t,Xt,te){te===!0&&(Z*=Xt,nt*=Xt,_t*=Xt),vt.set(Z,nt,_t,Xt),G.equals(vt)===!1&&(i.clearColor(Z,nt,_t,Xt),G.copy(vt))},reset:function(){B=!1,j=null,G.set(-1,0,0,0)}}}function n(){let B=!1,vt=!1,j=null,G=null,Z=null;return{setReversed:function(nt){if(vt!==nt){const _t=t.get("EXT_clip_control");vt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT);const Xt=Z;Z=null,this.setClear(Xt)}vt=nt},getReversed:function(){return vt},setTest:function(nt){nt?xt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(nt){j!==nt&&!B&&(i.depthMask(nt),j=nt)},setFunc:function(nt){if(vt&&(nt=Hg[nt]),G!==nt){switch(nt){case Ka:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case tr:i.depthFunc(i.GREATER);break;case er:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}G=nt}},setLocked:function(nt){B=nt},setClear:function(nt){Z!==nt&&(vt&&(nt=1-nt),i.clearDepth(nt),Z=nt)},reset:function(){B=!1,j=null,G=null,Z=null,vt=!1}}}function s(){let B=!1,vt=null,j=null,G=null,Z=null,nt=null,_t=null,Xt=null,te=null;return{setTest:function(Kt){B||(Kt?xt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Kt){vt!==Kt&&!B&&(i.stencilMask(Kt),vt=Kt)},setFunc:function(Kt,Ie,qe){(j!==Kt||G!==Ie||Z!==qe)&&(i.stencilFunc(Kt,Ie,qe),j=Kt,G=Ie,Z=qe)},setOp:function(Kt,Ie,qe){(nt!==Kt||_t!==Ie||Xt!==qe)&&(i.stencilOp(Kt,Ie,qe),nt=Kt,_t=Ie,Xt=qe)},setLocked:function(Kt){B=Kt},setClear:function(Kt){te!==Kt&&(i.clearStencil(Kt),te=Kt)},reset:function(){B=!1,vt=null,j=null,G=null,Z=null,nt=null,_t=null,Xt=null,te=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,b=null,v=null,P=null,A=null,R=new ne(0,0,0),U=0,T=!1,M=null,I=null,F=null,O=null,q=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,et=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=et>=1):J.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=et>=2);let lt=null,wt={};const It=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),_e=new Pe().fromArray(It),Q=new Pe().fromArray(Pt);function dt(B,vt,j,G){const Z=new Uint8Array(4),nt=i.createTexture();i.bindTexture(B,nt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<j;_t++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,G,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(vt+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return nt}const Dt={};Dt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),xt(i.DEPTH_TEST),a.setFunc(rs),re(!1),ie(Il),xt(i.CULL_FACE),D(ti);function xt(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function kt(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function pe(B,vt){return u[B]!==vt?(i.bindFramebuffer(B,vt),u[B]=vt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function qt(B,vt){let j=f,G=!1;if(B){j=d.get(vt),j===void 0&&(j=[],d.set(vt,j));const Z=B.textures;if(j.length!==Z.length||j[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,_t=Z.length;nt<_t;nt++)j[nt]=i.COLOR_ATTACHMENT0+nt;j.length=Z.length,G=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,G=!0);G&&i.drawBuffers(j)}function Re(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const we={[Ri]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};we[bu]=i.MIN,we[Tu]=i.MAX;const ce={[wu]:i.ZERO,[Eu]:i.ONE,[Au]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(B,vt,j,G,Z,nt,_t,Xt,te,Kt){if(B===ti){_===!0&&(kt(i.BLEND),_=!1);return}if(_===!1&&(xt(i.BLEND),_=!0),B!==yu){if(B!==m||Kt!==T){if((p!==Ri||v!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,v=Ri),Kt)switch(B){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,b=null,P=null,A=null,R.set(0,0,0),U=0,m=B,T=Kt}return}Z=Z||vt,nt=nt||j,_t=_t||G,(vt!==p||Z!==v)&&(i.blendEquationSeparate(we[vt],we[Z]),p=vt,v=Z),(j!==x||G!==b||nt!==P||_t!==A)&&(i.blendFuncSeparate(ce[j],ce[G],ce[nt],ce[_t]),x=j,b=G,P=nt,A=_t),(Xt.equals(R)===!1||te!==U)&&(i.blendColor(Xt.r,Xt.g,Xt.b,te),R.copy(Xt),U=te),m=B,T=!1}function Xe(B,vt){B.side===mn?kt(i.CULL_FACE):xt(i.CULL_FACE);let j=B.side===gn;vt&&(j=!j),re(j),B.blending===ss&&B.transparent===!1?D(ti):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),o.setMask(B.colorWrite);const G=B.stencilWrite;r.setTest(G),G&&(r.setMask(B.stencilWriteMask),r.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),r.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Se(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function ie(B){B!==vu?(xt(i.CULL_FACE),B!==I&&(B===Il?i.cullFace(i.BACK):B===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),I=B}function Ut(B){B!==F&&(W&&i.lineWidth(B),F=B)}function Se(B,vt,j){B?(xt(i.POLYGON_OFFSET_FILL),(O!==vt||q!==j)&&(i.polygonOffset(vt,j),O=vt,q=j)):kt(i.POLYGON_OFFSET_FILL)}function Nt(B){B?xt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function E(B){B===void 0&&(B=i.TEXTURE0+K-1),lt!==B&&(i.activeTexture(B),lt=B)}function y(B,vt,j){j===void 0&&(lt===null?j=i.TEXTURE0+K-1:j=lt);let G=wt[j];G===void 0&&(G={type:void 0,texture:void 0},wt[j]=G),(G.type!==B||G.texture!==vt)&&(lt!==j&&(i.activeTexture(j),lt=j),i.bindTexture(B,vt||Dt[B]),G.type=B,G.texture=vt)}function X(){const B=wt[lt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ht(B){_e.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),_e.copy(B))}function Tt(B){Q.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function oe(B,vt){let j=h.get(vt);j===void 0&&(j=new WeakMap,h.set(vt,j));let G=j.get(B);G===void 0&&(G=i.getUniformBlockIndex(vt,B.name),j.set(B,G))}function Qt(B,vt){const G=h.get(vt).get(B);l.get(vt)!==G&&(i.uniformBlockBinding(vt,G,B.__bindingPointIndex),l.set(vt,G))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},lt=null,wt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,b=null,v=null,P=null,A=null,R=new ne(0,0,0),U=0,T=!1,M=null,I=null,F=null,O=null,q=null,_e.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:xt,disable:kt,bindFramebuffer:pe,drawBuffers:qt,useProgram:Re,setBlending:D,setMaterial:Xe,setFlipSided:re,setCullFace:ie,setLineWidth:Ut,setPolygonOffset:Se,setScissorTest:Nt,activeTexture:E,bindTexture:y,unbindTexture:X,compressedTexImage2D:it,compressedTexImage3D:st,texImage2D:Et,texImage3D:Ot,updateUBOMapping:oe,uniformBlockBinding:Qt,texStorage2D:se,texStorage3D:at,texSubImage2D:tt,texSubImage3D:Lt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ct,scissor:Ht,viewport:Tt,reset:jt}}function Wg(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new yt,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):zs("canvas")}function _(E,y,X){let it=1;const st=Nt(E);if((st.width>X||st.height>X)&&(it=X/Math.max(st.width,st.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const tt=Math.floor(it*st.width),Lt=Math.floor(it*st.height);u===void 0&&(u=g(tt,Lt));const gt=y?g(tt,Lt):u;return gt.width=tt,gt.height=Lt,gt.getContext("2d").drawImage(E,0,0,tt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+Lt+")."),gt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,y,X,it,st=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let tt=y;if(y===i.RED&&(X===i.FLOAT&&(tt=i.R32F),X===i.HALF_FLOAT&&(tt=i.R16F),X===i.UNSIGNED_BYTE&&(tt=i.R8)),y===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.R8UI),X===i.UNSIGNED_SHORT&&(tt=i.R16UI),X===i.UNSIGNED_INT&&(tt=i.R32UI),X===i.BYTE&&(tt=i.R8I),X===i.SHORT&&(tt=i.R16I),X===i.INT&&(tt=i.R32I)),y===i.RG&&(X===i.FLOAT&&(tt=i.RG32F),X===i.HALF_FLOAT&&(tt=i.RG16F),X===i.UNSIGNED_BYTE&&(tt=i.RG8)),y===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RG8UI),X===i.UNSIGNED_SHORT&&(tt=i.RG16UI),X===i.UNSIGNED_INT&&(tt=i.RG32UI),X===i.BYTE&&(tt=i.RG8I),X===i.SHORT&&(tt=i.RG16I),X===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),X===i.UNSIGNED_INT&&(tt=i.RGB32UI),X===i.BYTE&&(tt=i.RGB8I),X===i.SHORT&&(tt=i.RGB16I),X===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),X===i.UNSIGNED_INT&&(tt=i.RGBA32UI),X===i.BYTE&&(tt=i.RGBA8I),X===i.SHORT&&(tt=i.RGBA16I),X===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),y===i.RGBA){const Lt=st?Bo:Me.getTransfer(it);X===i.FLOAT&&(tt=i.RGBA32F),X===i.HALF_FLOAT&&(tt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(tt=Lt===Ee?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(E,y){let X;return E?y===null||y===Ni||y===hs?X=i.DEPTH24_STENCIL8:y===jn?X=i.DEPTH32F_STENCIL8:y===Bs&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ni||y===hs?X=i.DEPTH_COMPONENT24:y===jn?X=i.DEPTH_COMPONENT32F:y===Bs&&(X=i.DEPTH_COMPONENT16),X}function P(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==On&&E.minFilter!==Gn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){const y=E.target;y.removeEventListener("dispose",A),U(y),y.isVideoTexture&&c.delete(y)}function R(E){const y=E.target;y.removeEventListener("dispose",R),M(y)}function U(E){const y=n.get(E);if(y.__webglInit===void 0)return;const X=E.source,it=d.get(X);if(it){const st=it[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&T(E),Object.keys(it).length===0&&d.delete(X)}n.remove(E)}function T(E){const y=n.get(E);i.deleteTexture(y.__webglTexture);const X=E.source,it=d.get(X);delete it[y.__cacheKey],a.memory.textures--}function M(E){const y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let st=0;st<y.__webglFramebuffer[it].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[it][st]);else i.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)i.deleteFramebuffer(y.__webglFramebuffer[it]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const X=E.textures;for(let it=0,st=X.length;it<st;it++){const tt=n.get(X[it]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(X[it])}n.remove(E)}let I=0;function F(){I=0}function O(){const E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function q(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function K(E,y){const X=n.get(E);if(E.isVideoTexture&&Ut(E),E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){const it=E.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,E,y);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+y)}function W(E,y){const X=n.get(E);if(E.version>0&&X.__version!==E.version){Q(X,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+y)}function et(E,y){const X=n.get(E);if(E.version>0&&X.__version!==E.version){Q(X,E,y);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+y)}function J(E,y){const X=n.get(E);if(E.version>0&&X.__version!==E.version){dt(X,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+y)}const lt={[Fs]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},wt={[On]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},It={[Wu]:i.NEVER,[Zu]:i.ALWAYS,[Xu]:i.LESS,[bh]:i.LEQUAL,[qu]:i.EQUAL,[Ku]:i.GEQUAL,[Yu]:i.GREATER,[$u]:i.NOTEQUAL};function Pt(E,y){if(y.type===jn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Gn||y.magFilter===ua||y.magFilter===to||y.magFilter===Ii||y.minFilter===Gn||y.minFilter===ua||y.minFilter===to||y.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,lt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,lt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,lt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,wt[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,wt[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===On||y.minFilter!==to&&y.minFilter!==Ii||y.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function _e(E,y){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));const it=y.source;let st=d.get(it);st===void 0&&(st={},d.set(it,st));const tt=q(y);if(tt!==E.__cacheKey){st[tt]===void 0&&(st[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[tt].usedTimes++;const Lt=st[E.__cacheKey];Lt!==void 0&&(st[E.__cacheKey].usedTimes--,Lt.usedTimes===0&&T(y)),E.__cacheKey=tt,E.__webglTexture=st[tt].texture}return X}function Q(E,y,X){let it=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=i.TEXTURE_3D);const st=_e(E,y),tt=y.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+X);const Lt=n.get(tt);if(tt.version!==Lt.__version||st===!0){e.activeTexture(i.TEXTURE0+X);const gt=Me.getPrimaries(Me.workingColorSpace),Ct=y.colorSpace===pi?null:Me.getPrimaries(y.colorSpace),se=y.colorSpace===pi||gt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let at=_(y.image,!1,s.maxTextureSize);at=Se(y,at);const Et=o.convert(y.format,y.colorSpace),Ot=o.convert(y.type);let Ht=b(y.internalFormat,Et,Ot,y.colorSpace,y.isVideoTexture);Pt(it,y);let Tt;const oe=y.mipmaps,Qt=y.isVideoTexture!==!0,jt=Lt.__version===void 0||st===!0,B=tt.dataReady,vt=P(y,at);if(y.isDepthTexture)Ht=v(y.format===us,y.type),jt&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Et,Ot,null));else if(y.isDataTexture)if(oe.length>0){Qt&&jt&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,oe[0].width,oe[0].height);for(let j=0,G=oe.length;j<G;j++)Tt=oe[j],Qt?B&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Tt.width,Tt.height,Et,Ot,Tt.data):e.texImage2D(i.TEXTURE_2D,j,Ht,Tt.width,Tt.height,0,Et,Ot,Tt.data);y.generateMipmaps=!1}else Qt?(jt&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,at.width,at.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Et,Ot,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Et,Ot,at.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Qt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,oe[0].width,oe[0].height,at.depth);for(let j=0,G=oe.length;j<G;j++)if(Tt=oe[j],y.format!==Nn)if(Et!==null)if(Qt){if(B)if(y.layerUpdates.size>0){const Z=uc(Tt.width,Tt.height,y.format,y.type);for(const nt of y.layerUpdates){const _t=Tt.data.subarray(nt*Z/Tt.data.BYTES_PER_ELEMENT,(nt+1)*Z/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,nt,Tt.width,Tt.height,1,Et,_t)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Tt.width,Tt.height,at.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ht,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Tt.width,Tt.height,at.depth,Et,Ot,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Ht,Tt.width,Tt.height,at.depth,0,Et,Ot,Tt.data)}else{Qt&&jt&&e.texStorage2D(i.TEXTURE_2D,vt,Ht,oe[0].width,oe[0].height);for(let j=0,G=oe.length;j<G;j++)Tt=oe[j],y.format!==Nn?Et!==null?Qt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Ht,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?B&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Tt.width,Tt.height,Et,Ot,Tt.data):e.texImage2D(i.TEXTURE_2D,j,Ht,Tt.width,Tt.height,0,Et,Ot,Tt.data)}else if(y.isDataArrayTexture)if(Qt){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Ht,at.width,at.height,at.depth),B)if(y.layerUpdates.size>0){const j=uc(at.width,at.height,y.format,y.type);for(const G of y.layerUpdates){const Z=at.data.subarray(G*j/at.data.BYTES_PER_ELEMENT,(G+1)*j/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,G,at.width,at.height,1,Et,Ot,Z)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ot,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,Et,Ot,at.data);else if(y.isData3DTexture)Qt?(jt&&e.texStorage3D(i.TEXTURE_3D,vt,Ht,at.width,at.height,at.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ot,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,Et,Ot,at.data);else if(y.isFramebufferTexture){if(jt)if(Qt)e.texStorage2D(i.TEXTURE_2D,vt,Ht,at.width,at.height);else{let j=at.width,G=at.height;for(let Z=0;Z<vt;Z++)e.texImage2D(i.TEXTURE_2D,Z,Ht,j,G,0,Et,Ot,null),j>>=1,G>>=1}}else if(oe.length>0){if(Qt&&jt){const j=Nt(oe[0]);e.texStorage2D(i.TEXTURE_2D,vt,Ht,j.width,j.height)}for(let j=0,G=oe.length;j<G;j++)Tt=oe[j],Qt?B&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Et,Ot,Tt):e.texImage2D(i.TEXTURE_2D,j,Ht,Et,Ot,Tt);y.generateMipmaps=!1}else if(Qt){if(jt){const j=Nt(at);e.texStorage2D(i.TEXTURE_2D,vt,Ht,j.width,j.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ot,at)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Et,Ot,at);m(y)&&p(it),Lt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function dt(E,y,X){if(y.image.length!==6)return;const it=_e(E,y),st=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+X);const tt=n.get(st);if(st.version!==tt.__version||it===!0){e.activeTexture(i.TEXTURE0+X);const Lt=Me.getPrimaries(Me.workingColorSpace),gt=y.colorSpace===pi?null:Me.getPrimaries(y.colorSpace),Ct=y.colorSpace===pi||Lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const se=y.isCompressedTexture||y.image[0].isCompressedTexture,at=y.image[0]&&y.image[0].isDataTexture,Et=[];for(let G=0;G<6;G++)!se&&!at?Et[G]=_(y.image[G],!0,s.maxCubemapSize):Et[G]=at?y.image[G].image:y.image[G],Et[G]=Se(y,Et[G]);const Ot=Et[0],Ht=o.convert(y.format,y.colorSpace),Tt=o.convert(y.type),oe=b(y.internalFormat,Ht,Tt,y.colorSpace),Qt=y.isVideoTexture!==!0,jt=tt.__version===void 0||it===!0,B=st.dataReady;let vt=P(y,Ot);Pt(i.TEXTURE_CUBE_MAP,y);let j;if(se){Qt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,oe,Ot.width,Ot.height);for(let G=0;G<6;G++){j=Et[G].mipmaps;for(let Z=0;Z<j.length;Z++){const nt=j[Z];y.format!==Nn?Ht!==null?Qt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z,0,0,nt.width,nt.height,Ht,nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z,oe,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z,0,0,nt.width,nt.height,Ht,Tt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z,oe,nt.width,nt.height,0,Ht,Tt,nt.data)}}}else{if(j=y.mipmaps,Qt&&jt){j.length>0&&vt++;const G=Nt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,oe,G.width,G.height)}for(let G=0;G<6;G++)if(at){Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Et[G].width,Et[G].height,Ht,Tt,Et[G].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,oe,Et[G].width,Et[G].height,0,Ht,Tt,Et[G].data);for(let Z=0;Z<j.length;Z++){const _t=j[Z].image[G].image;Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z+1,0,0,_t.width,_t.height,Ht,Tt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z+1,oe,_t.width,_t.height,0,Ht,Tt,_t.data)}}else{Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Ht,Tt,Et[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,oe,Ht,Tt,Et[G]);for(let Z=0;Z<j.length;Z++){const nt=j[Z];Qt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z+1,0,0,Ht,Tt,nt.image[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z+1,oe,Ht,Tt,nt.image[G])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),tt.__version=st.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Dt(E,y,X,it,st,tt){const Lt=o.convert(X.format,X.colorSpace),gt=o.convert(X.type),Ct=b(X.internalFormat,Lt,gt,X.colorSpace),se=n.get(y),at=n.get(X);if(at.__renderTarget=y,!se.__hasExternalTextures){const Et=Math.max(1,y.width>>tt),Ot=Math.max(1,y.height>>tt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,Ct,Et,Ot,y.depth,0,Lt,gt,null):e.texImage2D(st,tt,Ct,Et,Ot,0,Lt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ie(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,st,at.__webglTexture,0,re(y)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,st,at.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(E,y,X){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){const it=y.depthTexture,st=it&&it.isDepthTexture?it.type:null,tt=v(y.stencilBuffer,st),Lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=re(y);ie(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,tt,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,E)}else{const it=y.textures;for(let st=0;st<it.length;st++){const tt=it[st],Lt=o.convert(tt.format,tt.colorSpace),gt=o.convert(tt.type),Ct=b(tt.internalFormat,Lt,gt,tt.colorSpace),se=re(y);X&&ie(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Ct,y.width,y.height):ie(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(y.depthTexture);it.__renderTarget=y,(!it.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const st=it.__webglTexture,tt=re(y);if(y.depthTexture.format===os)ie(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(y.depthTexture.format===us)ie(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function pe(E){const y=n.get(E),X=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const it=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){const st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",st)};it.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=it}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");kt(y.__webglFramebuffer,E)}else if(X){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=i.createRenderbuffer(),xt(y.__webglDepthbuffer[it],E,!1);else{const st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),xt(y.__webglDepthbuffer,E,!1);else{const it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(E,y,X){const it=n.get(E);y!==void 0&&Dt(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&pe(E)}function Re(E){const y=E.texture,X=n.get(E),it=n.get(y);E.addEventListener("dispose",R);const st=E.textures,tt=E.isWebGLCubeRenderTarget===!0,Lt=st.length>1;if(Lt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=y.version,a.memory.textures++),tt){X.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[gt]=[];for(let Ct=0;Ct<y.mipmaps.length;Ct++)X.__webglFramebuffer[gt][Ct]=i.createFramebuffer()}else X.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)X.__webglFramebuffer[gt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let gt=0,Ct=st.length;gt<Ct;gt++){const se=n.get(st[gt]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ie(E)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){const Ct=st[gt];X.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[gt]);const se=o.convert(Ct.format,Ct.colorSpace),at=o.convert(Ct.type),Et=b(Ct.internalFormat,se,at,Ct.colorSpace,E.isXRRenderTarget===!0),Ot=re(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,X.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(X.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)Dt(X.__webglFramebuffer[gt][Ct],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct);else Dt(X.__webglFramebuffer[gt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let gt=0,Ct=st.length;gt<Ct;gt++){const se=st[gt],at=n.get(se);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Pt(i.TEXTURE_2D,se),Dt(X.__webglFramebuffer,E,se,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(se)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),Pt(gt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ct=0;Ct<y.mipmaps.length;Ct++)Dt(X.__webglFramebuffer[Ct],E,y,i.COLOR_ATTACHMENT0,gt,Ct);else Dt(X.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,gt,0);m(y)&&p(gt),e.unbindTexture()}E.depthBuffer&&pe(E)}function we(E){const y=E.textures;for(let X=0,it=y.length;X<it;X++){const st=y[X];if(m(st)){const tt=x(E),Lt=n.get(st).__webglTexture;e.bindTexture(tt,Lt),p(tt),e.unbindTexture()}}}const ce=[],D=[];function Xe(E){if(E.samples>0){if(ie(E)===!1){const y=E.textures,X=E.width,it=E.height;let st=i.COLOR_BUFFER_BIT;const tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(E),gt=y.length>1;if(gt)for(let Ct=0;Ct<y.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<y.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const se=n.get(y[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,X,it,0,0,X,it,st,i.NEAREST),l===!0&&(ce.length=0,D.length=0,ce.push(i.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ce.push(tt),D.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Ct=0;Ct<y.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const se=n.get(y[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function re(E){return Math.min(s.maxSamples,E.samples)}function ie(E){const y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ut(E){const y=a.render.frame;c.get(E)!==y&&(c.set(E,y),E.update())}function Se(E,y){const X=E.colorSpace,it=E.format,st=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==ds&&X!==pi&&(Me.getTransfer(X)===Ee?(it!==Nn||st!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function Nt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=J,this.rebindTextures=qt,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ie}function Xg(i,t){function e(n,s=pi){let o;const a=Me.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===zr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.BYTE;if(n===fh)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===kr)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===Nn)return i.RGBA;if(n===_h)return i.LUMINANCE;if(n===vh)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===Hr)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===Vr)return i.RG_INTEGER;if(n===Wr)return i.RGBA_INTEGER;if(n===Po||n===Lo||n===Io||n===Do)if(a===Ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Po)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Po)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===or||n===ar||n===rr||n===lr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===or)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ar)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cr||n===hr||n===ur)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===cr||n===hr)return a===Ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ur)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dr||n===fr||n===pr||n===mr||n===gr||n===_r||n===vr||n===xr||n===yr||n===Mr||n===Sr||n===br||n===Tr||n===wr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===dr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_r)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===br)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wr)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Er||n===Ar)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Uo)return a===Ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Er)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ar)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===Cr||n===Rr||n===Pr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Uo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Cr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`;class $g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new rn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fn({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kg extends gs{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null;const _=new $g,m=e.getContextAttributes();let p=null,x=null;const b=[],v=[],P=new yt;let A=null;const R=new yn;R.viewport=new Pe;const U=new yn;U.viewport=new Pe;const T=[R,U],M=new gf;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let dt=b[Q];return dt===void 0&&(dt=new La,b[Q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Q){let dt=b[Q];return dt===void 0&&(dt=new La,b[Q]=dt),dt.getGripSpace()},this.getHand=function(Q){let dt=b[Q];return dt===void 0&&(dt=new La,b[Q]=dt),dt.getHandSpace()};function O(Q){const dt=v.indexOf(Q.inputSource);if(dt===-1)return;const Dt=b[dt];Dt!==void 0&&(Dt.update(Q.inputSource,Q.frame,h||a),Dt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<b.length;Q++){const dt=v[Q];dt!==null&&(v[Q]=null,b[Q].disconnect(dt))}I=null,F=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,_e.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",q),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,xt=null,kt=null;m.depth&&(kt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=m.stencil?us:os,xt=m.stencil?hs:Ni);const pe={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Fn(d.textureWidth,d.textureHeight,{format:Nn,type:si,depthTexture:new Nh(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Fn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(r),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Q){for(let dt=0;dt<Q.removed.length;dt++){const Dt=Q.removed[dt],xt=v.indexOf(Dt);xt>=0&&(v[xt]=null,b[xt].disconnect(Dt))}for(let dt=0;dt<Q.added.length;dt++){const Dt=Q.added[dt];let xt=v.indexOf(Dt);if(xt===-1){for(let pe=0;pe<b.length;pe++)if(pe>=v.length){v.push(Dt),xt=pe;break}else if(v[pe]===null){v[pe]=Dt,xt=pe;break}if(xt===-1)break}const kt=b[xt];kt&&kt.connect(Dt)}}const W=new w,et=new w;function J(Q,dt,Dt){W.setFromMatrixPosition(dt.matrixWorld),et.setFromMatrixPosition(Dt.matrixWorld);const xt=W.distanceTo(et),kt=dt.projectionMatrix.elements,pe=Dt.projectionMatrix.elements,qt=kt[14]/(kt[10]-1),Re=kt[14]/(kt[10]+1),we=(kt[9]+1)/kt[5],ce=(kt[9]-1)/kt[5],D=(kt[8]-1)/kt[0],Xe=(pe[8]+1)/pe[0],re=qt*D,ie=qt*Xe,Ut=xt/(-D+Xe),Se=Ut*-D;if(dt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Se),Q.translateZ(Ut),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),kt[10]===-1)Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const Nt=qt+Ut,E=Re+Ut,y=re-Se,X=ie+(xt-Se),it=we*Re/E*Nt,st=ce*Re/E*Nt;Q.projectionMatrix.makePerspective(y,X,it,st,Nt,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function lt(Q,dt){dt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(dt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let dt=Q.near,Dt=Q.far;_.texture!==null&&(_.depthNear>0&&(dt=_.depthNear),_.depthFar>0&&(Dt=_.depthFar)),M.near=U.near=R.near=dt,M.far=U.far=R.far=Dt,(I!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,F=M.far),R.layers.mask=Q.layers.mask|2,U.layers.mask=Q.layers.mask|4,M.layers.mask=R.layers.mask|U.layers.mask;const xt=Q.parent,kt=M.cameras;lt(M,xt);for(let pe=0;pe<kt.length;pe++)lt(kt[pe],xt);kt.length===2?J(M,R,U):M.projectionMatrix.copy(R.projectionMatrix),wt(Q,M,xt)};function wt(Q,dt,Dt){Dt===null?Q.matrix.copy(dt.matrixWorld):(Q.matrix.copy(Dt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(dt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ks*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let It=null;function Pt(Q,dt){if(c=dt.getViewerPose(h||a),g=dt,c!==null){const Dt=c.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let xt=!1;Dt.length!==M.cameras.length&&(M.cameras.length=0,xt=!0);for(let qt=0;qt<Dt.length;qt++){const Re=Dt[qt];let we=null;if(f!==null)we=f.getViewport(Re);else{const D=u.getViewSubImage(d,Re);we=D.viewport,qt===0&&(t.setRenderTargetTextures(x,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(x))}let ce=T[qt];ce===void 0&&(ce=new yn,ce.layers.enable(qt),ce.viewport=new Pe,T[qt]=ce),ce.matrix.fromArray(Re.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Re.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(we.x,we.y,we.width,we.height),qt===0&&(M.matrix.copy(ce.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xt===!0&&M.cameras.push(ce)}const kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const qt=u.getDepthInformation(Dt[0]);qt&&qt.isValid&&qt.texture&&_.init(t,qt,s.renderState)}}for(let Dt=0;Dt<b.length;Dt++){const xt=v[Dt],kt=b[Dt];xt!==null&&kt!==void 0&&kt.update(xt,dt,h||a)}It&&It(Q,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}const _e=new Hh;_e.setAnimationLoop(Pt),this.setAnimationLoop=function(Q){It=Q},this.dispose=function(){}}}const wi=new Hn,Zg=new Ne;function Jg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),c(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),_(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,wi.copy(v),wi.x*=-1,wi.y*=-1,wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(wi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const v=b.program;n.uniformBlockBinding(x,v)}function h(x,b){let v=s[x.id];v===void 0&&(g(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",m));const P=b.program;n.updateUBOMapping(x,P);const A=t.render.frame;o[x.id]!==A&&(d(x),o[x.id]=A)}function c(x){const b=u();x.__bindingPointIndex=b;const v=i.createBuffer(),P=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let x=0;x<r;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const b=s[x.id],v=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,R=v.length;A<R;A++){const U=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,M=U.length;T<M;T++){const I=U[T];if(f(I,A,T,P)===!0){const F=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let q=0;for(let K=0;K<O.length;K++){const W=O[K],et=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,F+q,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,q),q+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,b,v,P){const A=x.value,R=b+"_"+v;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{const U=P[R];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return P[R]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(x){const b=x.uniforms;let v=0;const P=16;for(let R=0,U=b.length;R<U;R++){const T=Array.isArray(b[R])?b[R]:[b[R]];for(let M=0,I=T.length;M<I;M++){const F=T[M],O=Array.isArray(F.value)?F.value:[F.value];for(let q=0,K=O.length;q<K;q++){const W=O[q],et=_(W),J=v%P,lt=J%et.boundary,wt=J+lt;v+=lt,wt!==0&&P-wt<et.storage&&(v+=P-wt),F.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=et.storage}}}const A=v%P;return A>0&&(v+=P-A),x.__size=v,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete o[b.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},o={}}return{bind:l,update:h,dispose:p}}class Qg{constructor(t={}){const{canvas:e=fd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=mi,this.toneMappingExposure=1;const v=this;let P=!1,A=0,R=0,U=null,T=-1,M=null;const I=new Pe,F=new Pe;let O=null;const q=new ne(0);let K=0,W=e.width,et=e.height,J=1,lt=null,wt=null;const It=new Pe(0,0,W,et),Pt=new Pe(0,0,W,et);let _e=!1;const Q=new $r;let dt=!1,Dt=!1;this.transmissionResolutionScale=1;const xt=new Ne,kt=new Ne,pe=new w,qt=new Pe,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function ce(){return U===null?J:1}let D=n;function Xe(S,k){return e.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fr}`),e.addEventListener("webglcontextlost",G,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",nt,!1),D===null){const k="webgl2";if(D=Xe(k,S),D===null)throw Xe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let re,ie,Ut,Se,Nt,E,y,X,it,st,tt,Lt,gt,Ct,se,at,Et,Ot,Ht,Tt,oe,Qt,jt,B;function vt(){re=new cm(D),re.init(),Qt=new Xg(D,re),ie=new nm(D,re,t,Qt),Ut=new Vg(D,re),ie.reverseDepthBuffer&&d&&Ut.buffers.depth.setReversed(!0),Se=new dm(D),Nt=new Pg,E=new Wg(D,re,Ut,Nt,ie,Qt,Se),y=new sm(v),X=new lm(v),it=new vf(D),jt=new tm(D,it),st=new hm(D,it,Se,jt),tt=new pm(D,st,it,Se),Ht=new fm(D,ie,E),at=new im(Nt),Lt=new Rg(v,y,X,re,ie,jt,at),gt=new Jg(v,Nt),Ct=new Ig,se=new Bg(re),Ot=new Q0(v,y,X,Ut,tt,f,l),Et=new Gg(v,tt,ie),B=new jg(D,Se,ie,Ut),Tt=new em(D,re,Se),oe=new um(D,re,Se),Se.programs=Lt.programs,v.capabilities=ie,v.extensions=re,v.properties=Nt,v.renderLists=Ct,v.shadowMap=Et,v.state=Ut,v.info=Se}vt();const j=new Kg(v,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(W,et,!1))},this.getSize=function(S){return S.set(W,et)},this.setSize=function(S,k,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,et=k,e.width=Math.floor(S*J),e.height=Math.floor(k*J),Y===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(W*J,et*J).floor()},this.setDrawingBufferSize=function(S,k,Y){W=S,et=k,J=Y,e.width=Math.floor(S*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(It)},this.setViewport=function(S,k,Y,V){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,k,Y,V),Ut.viewport(I.copy(It).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(Pt)},this.setScissor=function(S,k,Y,V){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,k,Y,V),Ut.scissor(F.copy(Pt).multiplyScalar(J).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){Ut.setScissorTest(_e=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){wt=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,Y=!0){let V=0;if(S){let z=!1;if(U!==null){const ot=U.texture.format;z=ot===Wr||ot===Vr||ot===Hr}if(z){const ot=U.texture.type,St=ot===si||ot===Ni||ot===Bs||ot===hs||ot===zr||ot===Gr,At=Ot.getClearColor(),Rt=Ot.getClearAlpha(),Yt=At.r,Zt=At.g,zt=At.b;St?(g[0]=Yt,g[1]=Zt,g[2]=zt,g[3]=Rt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Yt,_[1]=Zt,_[2]=zt,_[3]=Rt,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}k&&(V|=D.DEPTH_BUFFER_BIT),Y&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",G,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Ot.dispose(),Ct.dispose(),se.dispose(),Nt.dispose(),y.dispose(),X.dispose(),tt.dispose(),jt.dispose(),B.dispose(),Lt.dispose(),j.dispose(),j.removeEventListener("sessionstart",_n),j.removeEventListener("sessionend",oi),Sn.stop()};function G(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const S=Se.autoReset,k=Et.enabled,Y=Et.autoUpdate,V=Et.needsUpdate,z=Et.type;vt(),Se.autoReset=S,Et.enabled=k,Et.autoUpdate=Y,Et.needsUpdate=V,Et.type=z}function nt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function _t(S){const k=S.target;k.removeEventListener("dispose",_t),Xt(k)}function Xt(S){te(S),Nt.remove(S)}function te(S){const k=Nt.get(S).programs;k!==void 0&&(k.forEach(function(Y){Lt.releaseProgram(Y)}),S.isShaderMaterial&&Lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,Y,V,z,ot){k===null&&(k=Re);const St=z.isMesh&&z.matrixWorld.determinant()<0,At=js(S,k,Y,V,z);Ut.setMaterial(V,St);let Rt=Y.index,Yt=1;if(V.wireframe===!0){if(Rt=st.getWireframeAttribute(Y),Rt===void 0)return;Yt=2}const Zt=Y.drawRange,zt=Y.attributes.position;let fe=Zt.start*Yt,ve=(Zt.start+Zt.count)*Yt;ot!==null&&(fe=Math.max(fe,ot.start*Yt),ve=Math.min(ve,(ot.start+ot.count)*Yt)),Rt!==null?(fe=Math.max(fe,0),ve=Math.min(ve,Rt.count)):zt!=null&&(fe=Math.max(fe,0),ve=Math.min(ve,zt.count));const Fe=ve-fe;if(Fe<0||Fe===1/0)return;jt.setup(z,V,At,Y,Rt);let Oe,xe=Tt;if(Rt!==null&&(Oe=it.get(Rt),xe=oe,xe.setIndex(Oe)),z.isMesh)V.wireframe===!0?(Ut.setLineWidth(V.wireframeLinewidth*ce()),xe.setMode(D.LINES)):xe.setMode(D.TRIANGLES);else if(z.isLine){let Vt=V.linewidth;Vt===void 0&&(Vt=1),Ut.setLineWidth(Vt*ce()),z.isLineSegments?xe.setMode(D.LINES):z.isLineLoop?xe.setMode(D.LINE_LOOP):xe.setMode(D.LINE_STRIP)}else z.isPoints?xe.setMode(D.POINTS):z.isSprite&&xe.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ei("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))xe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Vt=z._multiDrawStarts,Ye=z._multiDrawCounts,ye=z._multiDrawCount,ln=Rt?it.get(Rt).bytesPerElement:1,Wn=Nt.get(V).currentProgram.getUniforms();for(let nn=0;nn<ye;nn++)Wn.setValue(D,"_gl_DrawID",nn),xe.render(Vt[nn]/ln,Ye[nn])}else if(z.isInstancedMesh)xe.renderInstances(fe,Fe,z.count);else if(Y.isInstancedBufferGeometry){const Vt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ye=Math.min(Y.instanceCount,Vt);xe.renderInstances(fe,Fe,Ye)}else xe.render(fe,Fe)};function Kt(S,k,Y){S.transparent===!0&&S.side===mn&&S.forceSinglePass===!1?(S.side=gn,S.needsUpdate=!0,zi(S,k,Y),S.side=gi,S.needsUpdate=!0,zi(S,k,Y),S.side=mn):zi(S,k,Y)}this.compile=function(S,k,Y=null){Y===null&&(Y=S),p=se.get(Y),p.init(k),b.push(p),Y.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==Y&&S.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const V=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ot=z.material;if(ot)if(Array.isArray(ot))for(let St=0;St<ot.length;St++){const At=ot[St];Kt(At,Y,z),V.add(At)}else Kt(ot,Y,z),V.add(ot)}),p=b.pop(),V},this.compileAsync=function(S,k,Y=null){const V=this.compile(S,k,Y);return new Promise(z=>{function ot(){if(V.forEach(function(St){Nt.get(St).currentProgram.isReady()&&V.delete(St)}),V.size===0){z(S);return}setTimeout(ot,10)}re.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ie=null;function qe(S){Ie&&Ie(S)}function _n(){Sn.stop()}function oi(){Sn.start()}const Sn=new Hh;Sn.setAnimationLoop(qe),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(S){Ie=S,j.setAnimationLoop(S),S===null?Sn.stop():Sn.start()},j.addEventListener("sessionstart",_n),j.addEventListener("sessionend",oi),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,k,U),p=se.get(S,b.length),p.init(k),b.push(p),kt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Q.setFromProjectionMatrix(kt),Dt=this.localClippingEnabled,dt=at.init(this.clippingPlanes,Dt),m=Ct.get(S,x.length),m.init(),x.push(m),j.enabled===!0&&j.isPresenting===!0){const ot=v.xr.getDepthSensingMesh();ot!==null&&Ms(ot,k,-1/0,v.sortObjects)}Ms(S,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(lt,wt),we=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,we&&Ot.addToRenderList(m,S),this.info.render.frame++,dt===!0&&at.beginShadows();const Y=p.state.shadowsArray;Et.render(Y,S,k),dt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,z=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ot=k.cameras;if(z.length>0)for(let St=0,At=ot.length;St<At;St++){const Rt=ot[St];$s(V,z,S,Rt)}we&&Ot.render(S);for(let St=0,At=ot.length;St<At;St++){const Rt=ot[St];Ys(m,S,Rt,Rt.viewport)}}else z.length>0&&$s(V,z,S,k),we&&Ot.render(S),Ys(m,S,k);U!==null&&R===0&&(E.updateMultisampleRenderTarget(U),E.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(v,S,k),jt.resetDefaultState(),T=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],dt===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ms(S,k,Y,V){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Q.intersectsSprite(S)){V&&qt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(kt);const St=tt.update(S),At=S.material;At.visible&&m.push(S,St,At,Y,qt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Q.intersectsObject(S))){const St=tt.update(S),At=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),qt.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),qt.copy(St.boundingSphere.center)),qt.applyMatrix4(S.matrixWorld).applyMatrix4(kt)),Array.isArray(At)){const Rt=St.groups;for(let Yt=0,Zt=Rt.length;Yt<Zt;Yt++){const zt=Rt[Yt],fe=At[zt.materialIndex];fe&&fe.visible&&m.push(S,St,fe,Y,qt.z,zt)}}else At.visible&&m.push(S,St,At,Y,qt.z,null)}}const ot=S.children;for(let St=0,At=ot.length;St<At;St++)Ms(ot[St],k,Y,V)}function Ys(S,k,Y,V){const z=S.opaque,ot=S.transmissive,St=S.transparent;p.setupLightsView(Y),dt===!0&&at.setGlobalState(v.clippingPlanes,Y),V&&Ut.viewport(I.copy(V)),z.length>0&&ki(z,k,Y),ot.length>0&&ki(ot,k,Y),St.length>0&&ki(St,k,Y),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function $s(S,k,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Fn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ei:si,minFilter:Ii,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const ot=p.state.transmissionRenderTarget[V.id],St=V.viewport||I;ot.setSize(St.z*v.transmissionResolutionScale,St.w*v.transmissionResolutionScale);const At=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(q),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),we&&Ot.render(Y);const Rt=v.toneMapping;v.toneMapping=mi;const Yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),dt===!0&&at.setGlobalState(v.clippingPlanes,V),ki(S,Y,V),E.updateMultisampleRenderTarget(ot),E.updateRenderTargetMipmap(ot),re.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let zt=0,fe=k.length;zt<fe;zt++){const ve=k[zt],Fe=ve.object,Oe=ve.geometry,xe=ve.material,Vt=ve.group;if(xe.side===mn&&Fe.layers.test(V.layers)){const Ye=xe.side;xe.side=gn,xe.needsUpdate=!0,Ks(Fe,Y,V,Oe,xe,Vt),xe.side=Ye,xe.needsUpdate=!0,Zt=!0}}Zt===!0&&(E.updateMultisampleRenderTarget(ot),E.updateRenderTargetMipmap(ot))}v.setRenderTarget(At),v.setClearColor(q,K),Yt!==void 0&&(V.viewport=Yt),v.toneMapping=Rt}function ki(S,k,Y){const V=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ot=S.length;z<ot;z++){const St=S[z],At=St.object,Rt=St.geometry,Yt=V===null?St.material:V,Zt=St.group;At.layers.test(Y.layers)&&Ks(At,k,Y,Rt,Yt,Zt)}}function Ks(S,k,Y,V,z,ot){S.onBeforeRender(v,k,Y,V,z,ot),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,k,Y,V,S,ot),z.transparent===!0&&z.side===mn&&z.forceSinglePass===!1?(z.side=gn,z.needsUpdate=!0,v.renderBufferDirect(Y,k,V,z,S,ot),z.side=gi,z.needsUpdate=!0,v.renderBufferDirect(Y,k,V,z,S,ot),z.side=mn):v.renderBufferDirect(Y,k,V,z,S,ot),S.onAfterRender(v,k,Y,V,z,ot)}function zi(S,k,Y){k.isScene!==!0&&(k=Re);const V=Nt.get(S),z=p.state.lights,ot=p.state.shadowsArray,St=z.state.version,At=Lt.getParameters(S,z.state,ot,k,Y),Rt=Lt.getProgramCacheKey(At);let Yt=V.programs;V.environment=S.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(S.isMeshStandardMaterial?X:y).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Yt===void 0&&(S.addEventListener("dispose",_t),Yt=new Map,V.programs=Yt);let Zt=Yt.get(Rt);if(Zt!==void 0){if(V.currentProgram===Zt&&V.lightsStateVersion===St)return Js(S,At),Zt}else At.uniforms=Lt.getUniforms(S),S.onBeforeCompile(At,v),Zt=Lt.acquireProgram(At,Rt),Yt.set(Rt,Zt),V.uniforms=At.uniforms;const zt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(zt.clippingPlanes=at.uniform),Js(S,At),V.needsLights=ta(S),V.lightsStateVersion=St,V.needsLights&&(zt.ambientLightColor.value=z.state.ambient,zt.lightProbe.value=z.state.probe,zt.directionalLights.value=z.state.directional,zt.directionalLightShadows.value=z.state.directionalShadow,zt.spotLights.value=z.state.spot,zt.spotLightShadows.value=z.state.spotShadow,zt.rectAreaLights.value=z.state.rectArea,zt.ltc_1.value=z.state.rectAreaLTC1,zt.ltc_2.value=z.state.rectAreaLTC2,zt.pointLights.value=z.state.point,zt.pointLightShadows.value=z.state.pointShadow,zt.hemisphereLights.value=z.state.hemi,zt.directionalShadowMap.value=z.state.directionalShadowMap,zt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,zt.spotShadowMap.value=z.state.spotShadowMap,zt.spotLightMatrix.value=z.state.spotLightMatrix,zt.spotLightMap.value=z.state.spotLightMap,zt.pointShadowMap.value=z.state.pointShadowMap,zt.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Zt,V.uniformsList=null,Zt}function Zs(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=No.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Js(S,k){const Y=Nt.get(S);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function js(S,k,Y,V,z){k.isScene!==!0&&(k=Re),E.resetTextureUnits();const ot=k.fog,St=V.isMeshStandardMaterial?k.environment:null,At=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ds,Rt=(V.isMeshStandardMaterial?X:y).get(V.envMap||St),Yt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Zt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!Y.morphAttributes.position,fe=!!Y.morphAttributes.normal,ve=!!Y.morphAttributes.color;let Fe=mi;V.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Fe=v.toneMapping);const Oe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xe=Oe!==void 0?Oe.length:0,Vt=Nt.get(V),Ye=p.state.lights;if(dt===!0&&(Dt===!0||S!==M)){const Qe=S===M&&V.id===T;at.setState(V,S,Qe)}let ye=!1;V.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ye.state.version||Vt.outputColorSpace!==At||z.isBatchedMesh&&Vt.batching===!1||!z.isBatchedMesh&&Vt.batching===!0||z.isBatchedMesh&&Vt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Vt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Vt.instancing===!1||!z.isInstancedMesh&&Vt.instancing===!0||z.isSkinnedMesh&&Vt.skinning===!1||!z.isSkinnedMesh&&Vt.skinning===!0||z.isInstancedMesh&&Vt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Vt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Vt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Vt.instancingMorph===!1&&z.morphTexture!==null||Vt.envMap!==Rt||V.fog===!0&&Vt.fog!==ot||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==at.numPlanes||Vt.numIntersection!==at.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==Zt||Vt.morphTargets!==zt||Vt.morphNormals!==fe||Vt.morphColors!==ve||Vt.toneMapping!==Fe||Vt.morphTargetsCount!==xe)&&(ye=!0):(ye=!0,Vt.__version=V.version);let ln=Vt.currentProgram;ye===!0&&(ln=zi(V,k,z));let Wn=!1,nn=!1,ai=!1;const Le=ln.getUniforms(),cn=Vt.uniforms;if(Ut.useProgram(ln.program)&&(Wn=!0,nn=!0,ai=!0),V.id!==T&&(T=V.id,nn=!0),Wn||M!==S){Ut.buffers.depth.getReversed()?(xt.copy(S.projectionMatrix),md(xt),gd(xt),Le.setValue(D,"projectionMatrix",xt)):Le.setValue(D,"projectionMatrix",S.projectionMatrix),Le.setValue(D,"viewMatrix",S.matrixWorldInverse);const He=Le.map.cameraPosition;He!==void 0&&He.setValue(D,pe.setFromMatrixPosition(S.matrixWorld)),ie.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Le.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,nn=!0,ai=!0)}if(z.isSkinnedMesh){Le.setOptional(D,z,"bindMatrix"),Le.setOptional(D,z,"bindMatrixInverse");const Qe=z.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Le.setValue(D,"boneTexture",Qe.boneTexture,E))}z.isBatchedMesh&&(Le.setOptional(D,z,"batchingTexture"),Le.setValue(D,"batchingTexture",z._matricesTexture,E),Le.setOptional(D,z,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",z._indirectTexture,E),Le.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",z._colorsTexture,E));const pn=Y.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Ht.update(z,Y,ln),(nn||Vt.receiveShadow!==z.receiveShadow)&&(Vt.receiveShadow=z.receiveShadow,Le.setValue(D,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(cn.envMap.value=Rt,cn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),nn&&(Le.setValue(D,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&Qo(cn,ai),ot&&V.fog===!0&&gt.refreshFogUniforms(cn,ot),gt.refreshMaterialUniforms(cn,V,J,et,p.state.transmissionRenderTarget[S.id]),No.upload(D,Zs(Vt),cn,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(No.upload(D,Zs(Vt),cn,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Le.setValue(D,"center",z.center),Le.setValue(D,"modelViewMatrix",z.modelViewMatrix),Le.setValue(D,"normalMatrix",z.normalMatrix),Le.setValue(D,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Qe=V.uniformsGroups;for(let He=0,bs=Qe.length;He<bs;He++){const Xn=Qe[He];B.update(Xn,ln),B.bind(Xn,ln)}}return ln}function Qo(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function ta(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,k,Y){Nt.get(S.texture).__webglTexture=k,Nt.get(S.depthTexture).__webglTexture=Y;const V=Nt.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=Y===void 0,V.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const Y=Nt.get(S);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const ea=D.createFramebuffer();this.setRenderTarget=function(S,k=0,Y=0){U=S,A=k,R=Y;let V=!0,z=null,ot=!1,St=!1;if(S){const Rt=Nt.get(S);if(Rt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(Rt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Rt.__hasExternalTextures)E.rebindTextures(S,Nt.get(S.texture).__webglTexture,Nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const zt=S.depthTexture;if(Rt.__boundDepthTexture!==zt){if(zt!==null&&Nt.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const Yt=S.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(St=!0);const Zt=Nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Zt[k])?z=Zt[k][Y]:z=Zt[k],ot=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?z=Nt.get(S).__webglMultisampledFramebuffer:Array.isArray(Zt)?z=Zt[Y]:z=Zt,I.copy(S.viewport),F.copy(S.scissor),O=S.scissorTest}else I.copy(It).multiplyScalar(J).floor(),F.copy(Pt).multiplyScalar(J).floor(),O=_e;if(Y!==0&&(z=ea),Ut.bindFramebuffer(D.FRAMEBUFFER,z)&&V&&Ut.drawBuffers(S,z),Ut.viewport(I),Ut.scissor(F),Ut.setScissorTest(O),ot){const Rt=Nt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,Y)}else if(St){const Rt=Nt.get(S.texture),Yt=k;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,Y,Yt)}else if(S!==null&&Y!==0){const Rt=Nt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,Y)}T=-1},this.readRenderTargetPixels=function(S,k,Y,V,z,ot,St){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){Ut.bindFramebuffer(D.FRAMEBUFFER,At);try{const Rt=S.texture,Yt=Rt.format,Zt=Rt.type;if(!ie.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-V&&Y>=0&&Y<=S.height-z&&D.readPixels(k,Y,V,z,Qt.convert(Yt),Qt.convert(Zt),ot)}finally{const Rt=U!==null?Nt.get(U).__webglFramebuffer:null;Ut.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,k,Y,V,z,ot,St){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){const Rt=S.texture,Yt=Rt.format,Zt=Rt.type;if(!ie.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-V&&Y>=0&&Y<=S.height-z){Ut.bindFramebuffer(D.FRAMEBUFFER,At);const zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(k,Y,V,z,Qt.convert(Yt),Qt.convert(Zt),0);const fe=U!==null?Nt.get(U).__webglFramebuffer:null;Ut.bindFramebuffer(D.FRAMEBUFFER,fe);const ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pd(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.deleteBuffer(zt),D.deleteSync(ve),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,Y=0){S.isTexture!==!0&&(Ei("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const V=Math.pow(2,-Y),z=Math.floor(S.image.width*V),ot=Math.floor(S.image.height*V),St=k!==null?k.x:0,At=k!==null?k.y:0;E.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,St,At,z,ot),Ut.unbindTexture()};const Ss=D.createFramebuffer(),na=D.createFramebuffer();this.copyTextureToTexture=function(S,k,Y=null,V=null,z=0,ot=null){S.isTexture!==!0&&(Ei("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],k=arguments[2],ot=arguments[3]||0,Y=null),ot===null&&(z!==0?(Ei("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=z,z=0):ot=0);let St,At,Rt,Yt,Zt,zt,fe,ve,Fe;const Oe=S.isCompressedTexture?S.mipmaps[ot]:S.image;if(Y!==null)St=Y.max.x-Y.min.x,At=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,Yt=Y.min.x,Zt=Y.min.y,zt=Y.isBox3?Y.min.z:0;else{const pn=Math.pow(2,-z);St=Math.floor(Oe.width*pn),At=Math.floor(Oe.height*pn),S.isDataArrayTexture?Rt=Oe.depth:S.isData3DTexture?Rt=Math.floor(Oe.depth*pn):Rt=1,Yt=0,Zt=0,zt=0}V!==null?(fe=V.x,ve=V.y,Fe=V.z):(fe=0,ve=0,Fe=0);const xe=Qt.convert(k.format),Vt=Qt.convert(k.type);let Ye;k.isData3DTexture?(E.setTexture3D(k,0),Ye=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),Ye=D.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),Ye=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const ye=D.getParameter(D.UNPACK_ROW_LENGTH),ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wn=D.getParameter(D.UNPACK_SKIP_PIXELS),nn=D.getParameter(D.UNPACK_SKIP_ROWS),ai=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Oe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Oe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const Le=S.isDataArrayTexture||S.isData3DTexture,cn=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const pn=Nt.get(S),Qe=Nt.get(k),He=Nt.get(pn.__renderTarget),bs=Nt.get(Qe.__renderTarget);Ut.bindFramebuffer(D.READ_FRAMEBUFFER,He.__webglFramebuffer),Ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,bs.__webglFramebuffer);for(let Xn=0;Xn<Rt;Xn++)Le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(S).__webglTexture,z,zt+Xn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(k).__webglTexture,ot,Fe+Xn)),D.blitFramebuffer(Yt,Zt,St,At,fe,ve,St,At,D.DEPTH_BUFFER_BIT,D.NEAREST);Ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Nt.has(S)){const pn=Nt.get(S),Qe=Nt.get(k);Ut.bindFramebuffer(D.READ_FRAMEBUFFER,Ss),Ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,na);for(let He=0;He<Rt;He++)Le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pn.__webglTexture,z,zt+He):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pn.__webglTexture,z),cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,ot,Fe+He):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,ot),z!==0?D.blitFramebuffer(Yt,Zt,St,At,fe,ve,St,At,D.COLOR_BUFFER_BIT,D.NEAREST):cn?D.copyTexSubImage3D(Ye,ot,fe,ve,Fe+He,Yt,Zt,St,At):D.copyTexSubImage2D(Ye,ot,fe,ve,Yt,Zt,St,At);Ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cn?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Ye,ot,fe,ve,Fe,St,At,Rt,xe,Vt,Oe.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ye,ot,fe,ve,Fe,St,At,Rt,xe,Oe.data):D.texSubImage3D(Ye,ot,fe,ve,Fe,St,At,Rt,xe,Vt,Oe):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,fe,ve,St,At,xe,Vt,Oe.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,fe,ve,Oe.width,Oe.height,xe,Oe.data):D.texSubImage2D(D.TEXTURE_2D,ot,fe,ve,St,At,xe,Vt,Oe);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wn),D.pixelStorei(D.UNPACK_SKIP_ROWS,nn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ai),ot===0&&k.generateMipmaps&&D.generateMipmap(Ye),Ut.unbindTexture()},this.copyTextureToTexture3D=function(S,k,Y=null,V=null,z=0){return S.isTexture!==!0&&(Ei("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,V=arguments[1]||null,S=arguments[2],k=arguments[3],z=arguments[4]||0),Ei('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,Y,V,z)},this.initRenderTarget=function(S){Nt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),Ut.unbindTexture()},this.resetState=function(){A=0,R=0,U=null,Ut.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}const Yh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const t_=new nl(-1,1,1,-1,0,1);class e_ extends en{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}}const n_=new e_;class sl{constructor(t){this._mesh=new N(n_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,t_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class i_ extends ys{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof fn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new fn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new sl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Oc extends ys{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class s_ extends ys{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class o_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new i_(Yh),this.copyPass.material.blending=ti,this.clock=new Gh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Oc!==void 0&&(a instanceof Oc?n=!0:a instanceof s_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class a_ extends ys{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ne}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const r_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ms extends ys{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(o,a,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Fn(o,a,{type:ei});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Fn(o,a,{type:ei});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=r_;this.highPassUniforms=Gs.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new yt(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Yh;this.copyUniforms=Gs.clone(c.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Ui,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ne,this.oldClearAlpha=1,this.basic=new tn,this.fsQuad=new sl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=ms.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ms.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new fn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new fn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ms.BlurDirectionX=new yt(1,0);ms.BlurDirectionY=new yt(0,1);const l_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class c_ extends ys{constructor(){super();const t=l_;this.uniforms=Gs.clone(t.uniforms),this.material=new of({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new sl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Oo=[{id:"player",name:"WALLA",tagline:"Kirkwood OG · Never Skips Wing Night",role:"player",shirtColor:"#2d5a3b",pantsColor:"#484d57",shoeColor:"#d9d4c7",skinTone:"#e6b896",hairColor:"#2a1f1a",hat:"beanie",hatColor:"#1d2128",beard:!0,glasses:!1,build:1,height:1,maxHp:160,photoUrl:null,lines:{intro:"Alright boys, one more round before last call.",hit:["Sit down!","That's for the bar tab!","Kirkwood strong!"],takedown:["WELCOME TO ICE & FUEL!","TABS CLOSED, PAL!","WATCH THE GLASS!"]}},{id:"enemy1",name:"PEPS",tagline:`6'1" Lean · Olive Plaid Enforcer`,role:"enemy",wave:1,accent:"orange",shirtColor:"#566847",shirtPattern:"plaid",plaidDark:"#2c3824",plaidLight:"#7d9069",pantsColor:"#283242",shoeColor:"#4a3525",skinTone:"#e2b699",eyeColor:"#4b82ad",hairColor:"#5a3d28",beardColor:"#492d1b",hairStyle:"swept",hat:"none",hatColor:"#3f4e34",beard:!0,glasses:!1,build:.89,height:1.07,maxHp:105,photoUrl:null,lines:{taunt:["Play more Widespread Panic!","Whoa, who said you could touch the jukebox?! Play more Widespread Panic!","You're paying for the toasted ravs tonight!","Don't spill my Busch Light, bro!","Play more Widespread Panic!"],hurt:["Hey! Watch the beard!","Play more Widespread Panic!","Cheap shot!","Whoa, easy!"],dazed:["Room's spinnin'...","Too many pours..."]}},{id:"enemy2",name:"CHIP HARNESS",tagline:"Kirkwood Crew · Round 1 Co-Main Event",role:"enemy",wave:1,accent:"blue",shirtColor:"#243d6b",pantsColor:"#8c7a62",shoeColor:"#2b2420",skinTone:"#f0c6a8",hairColor:"#c29855",hairStyle:"swept",hat:"none",hatColor:"#1f2b44",beard:!1,glasses:!0,build:.98,height:1.04,maxHp:100,photoUrl:null,lines:{taunt:["Relax, I shot a 79 at Forest Park!","Chip Harness does NOT back down at Ice & Fuel!","Step off, that's my Sol surfboard!","Tell Korie to put it on Walla's tab!"],hurt:["Not the glasses!","Watch the shirt!","Ow! Seriously?!"],dazed:["Where's my Uber...","Need some wings..."]}},{id:"enemy3",name:"BOR",tagline:"Kirkwood Legend · Round 2 Heavy Hitter",role:"enemy",wave:2,accent:"orange",shirtColor:"#8f2929",pantsColor:"#242b38",shoeColor:"#24201d",skinTone:"#e5b896",eyeColor:"#3f5a44",hairColor:"#302218",beardColor:"#2e2016",hairStyle:"short",hat:"cap",hatColor:"#1c2a42",beard:!0,glasses:!1,build:1.12,height:1.04,maxHp:115,seatPos:[-3.3,-1.03,.15],photoUrl:null,lines:{taunt:["BOR IS IN THE BUILDING! LET'S GO!","Put that bat down and fight me like a Kirkwood man!","You spilled my draft, now we're throwing hands!"],hurt:["Is that all you got?!","Watch the cap!","Ooh, solid shot!"],dazed:["Whoa, who turned the room sideways...","Hold my pint..."]}},{id:"enemy4",name:"APEPS",tagline:"Peps Crew · Round 2 Tag-Team Partner",role:"enemy",wave:2,accent:"blue",shirtColor:"#2e586e",shirtPattern:"plaid",plaidDark:"#1b3442",plaidLight:"#5a8ba3",pantsColor:"#2d333d",shoeColor:"#d9d4c7",skinTone:"#e6bc9e",eyeColor:"#4b82ad",hairColor:"#523826",beardColor:"#442b1a",hairStyle:"swept",hat:"none",hatColor:"#223344",beard:!0,glasses:!1,build:.94,height:1.05,maxHp:110,seatPos:[3.6,-2.25,.25],photoUrl:null,lines:{taunt:["Nobody messes with Peps and walks out clean!","APEPS stepping up — grab a cold one!","Round 2 at Ice & Fuel, baby!"],hurt:["Hey! Easy!","Nice swing!","Whoa, watch it!"],dazed:["Seeing double...","Where's Korie with the water..."]}},{id:"enemy5",name:"FREY",tagline:"Badger Tank · Sunglasses · Final Boss",role:"enemy",wave:3,accent:"orange",shirtColor:"#f2f0ea",shirtPattern:"graphic",graphicText:"WISCONSIN",graphicColor:"#b31b24",sleeveless:!0,pantsColor:"#24314a",shoeColor:"#2c2926",skinTone:"#d9a480",hairColor:"#261b14",beardColor:"#2e2118",hairStyle:"wavy",hat:"none",hatColor:"#1b1d22",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.15,height:1.03,maxHp:125,seatPos:[-2.1,-1.03,-.1],photoUrl:null,lines:{taunt:["I'll poop on your floor!","I'll poop on your floor!","ON WISCONSIN! I'LL POOP ON YOUR FLOOR!","Shades stay ON during bar fights, baby!","Frey stepping up — you knocked over my wings!"],cheer:["I'll poop on your floor!","ON WISCONSIN! GET HIM!","I'LL POOP ON YOUR FLOOR!!"],hurt:["I'll poop on your floor!","Don't touch the sunglasses!","Okay, decent jab!"],dazed:["Whoa, who dimmed the lights...","I'll still poop on your floor..."]}},{id:"enemy6",name:"VIETPETE",tagline:"Bourbon & Busch Light · Round 3 Co-Boss",role:"enemy",wave:3,accent:"blue",shirtColor:"#3a1b2c",shirtPattern:"speckle",speckleDot:"#dbc2cc",speckleAccent:"#753450",pantsColor:"#252830",shoeColor:"#262422",skinTone:"#e6be9e",eyeColor:"#302218",hairColor:"#9b9a94",hairStyle:"swept",hat:"none",hatColor:"#22242a",beard:!1,stubble:!1,glasses:!1,build:.93,height:1.01,maxHp:110,seatPos:[6.2,2.3,-1.6],seatMode:"standing",photoUrl:null,lines:{taunt:["Whoa, you're interrupting a bourbon tasting!","VietPete does NOT spill his Glencairn!","Final round at Ice & Fuel — let's settle the tab!"],hurt:["Hey! Watch the button-up!","Cheap shot!","Easy on the silver hair!"],dazed:["Whoa, strong pour...","Where's my whiskey glass..."]}},{id:"buddy3",name:"EBAUMS",tagline:"Barstool Legend · Front Row for Every Fight",role:"regular",shirtColor:"#c9882b",pantsColor:"#2a2e38",shoeColor:"#202024",skinTone:"#dfb08e",hairColor:"#3a2c24",hat:"cap",hatColor:"#1c3a5e",beard:!0,glasses:!1,build:1.04,height:1.01,seatPos:[-5.8,-1.03,.35],seatMode:"seated",photoUrl:null,lines:{cheer:["OHHH! GRAB THE BAT, WALLA!","SLAM HIM ON THE BAR!","EBAUMS WORLD EXCLUSIVE RIGHT HERE!"]}},{id:"buddy4",name:"KOWIESKI",tagline:"Red Booth Regular · Black-Rimmed Glasses & Big Grin",role:"regular",shirtColor:"#323537",pantsColor:"#262b36",shoeColor:"#3d3935",skinTone:"#e8c1a4",eyeColor:"#48594c",hairColor:"#38302b",beardColor:"#473c35",hairStyle:"short",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!0,build:.94,height:1.01,seatPos:[4.15,-3.72,-.25],seatMode:"seated",photoUrl:null,lines:{cheer:["HAHAHA GET HIM, WALLA!","Watch the ranch dipping sauce!","Classic Friday night at Ice & Fuel!","Not the glasses, bro!"]}},{id:"buddy5",name:"DAG",tagline:"Jalapeño Heat · Yasss Laser Tee",role:"regular",shirtColor:"#18191d",shirtPattern:"yasss",pantsColor:"#6d7076",shoeColor:"#c9c4b8",skinTone:"#e6ba9c",eyeColor:"#5c726d",hairColor:"#3a2d24",beardColor:"#594e47",hairStyle:"swept",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!1,build:.94,height:1.03,maxHp:85,seatPos:[-.7,-1.03,-.25],seatMode:"seated",photoUrl:null,lines:{taunt:["YASSS!! DAG BROUGHT THE JALAPEÑOS!","You bumped the wrong guy at Ice & Fuel!","Spicy hands comin' right up!"],cheer:["YASSS!! BAR SLIDE HIM!","DON'T DROP MY JALAPEÑOS!","SWING THE BAT, WALLA!"],hurt:["Ye"],dazed:["Ye...","Too much heat..."]}},{id:"buddy6",name:"JAY",tagline:"Throwback TOUR Crewneck · Deadpan Legend",role:"regular",shirtColor:"#758291",shirtPattern:"tour",pantsColor:"#2d3748",shoeColor:"#d9d4c7",skinTone:"#f0cbb0",eyeColor:"#667d96",hairColor:"#6b5138",hairStyle:"wavy",hat:"none",hatColor:"#24354f",beard:!1,stubble:!1,glasses:!1,build:.88,height:.99,maxHp:85,seatPos:[.3,-1.03,-.45],seatMode:"seated",photoUrl:null,lines:{taunt:["No joke, you just bumped into Jay!","Watch the throwback TOUR crewneck!","Alright, I'm off the barstool — let's go!"],cheer:["NO JOKE, USE THE BEER TAPS!","THAT'S KIRKWOOD BABY!","SWING THE BAT, WALLA!"],hurt:["Hey! Watch the sweatshirt!","No joke, that hurt!","Easy!"],dazed:["Room's spinning...","Pass the Lay's chips..."]}},{id:"buddy7",name:"JILL",tagline:"Dining Table Crew · Dark Hair",role:"regular",gender:"female",shirtColor:"#9c3648",pantsColor:"#252b38",shoeColor:"#1f1d20",skinTone:"#ebc2a4",eyeColor:"#3b281e",hairColor:"#1d1614",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.9,height:.95,maxHp:80,seatPos:[5.85,1.2,-Math.PI/2],seatMode:"seated",photoUrl:null,lines:{taunt:["OH NO YOU DIDN'T! JILL DOESN'T PLAY!","Watch the table, boys!","You spilled my drink!"],cheer:["OH MY GOD, WATCH THE TABLE!","GET HIM!!","CLASSIC ICE & FUEL NIGHT!"],hurt:["Hey! Watch the hair!","Rude!","Excuse me?!"],dazed:["Whoa...","Need another glass of wine..."]}},{id:"buddy8",name:"MULESY",tagline:"Absolute Heavyweight Unit · Jukebox Guardian",role:"regular",shirtColor:"#8c2428",pantsColor:"#2b303a",shoeColor:"#262320",skinTone:"#e6ba98",hairColor:"#3a2b20",beardColor:"#3a2b20",hairStyle:"short",hat:"none",hatColor:"#222",beard:!0,glasses:!1,belly:1.25,build:1.44,height:1.08,maxHp:105,seatPos:[-5.8,1.45,.95],seatMode:"standing",photoUrl:null,lines:{taunt:["MULESY DOES NOT BUDGE!","You just bumped into a brick wall, pal!","I just put $5 in the jukebox — let's go!"],cheer:["MULESY SAYS SMASH HIM!","DON'T TOUCH MY SONG!","USE THE BAT, WALLA!"],hurt:["Barely felt it!","Hey! Watch the gut!","Whoa, easy!"],dazed:["Whoa... big man goin' down...","Need a double burger..."]}},{id:"buddy9",name:"BRAD",tagline:"STL Rams #28 Jersey · Big Build · Black Spiky Hair",role:"regular",shirtColor:"#003594",shirtPattern:"rams",pantsColor:"#222630",shoeColor:"#d4cfc4",skinTone:"#ebc2a4",hairColor:"#121318",beardColor:"#1c1d22",hairStyle:"spiky",hat:"none",hatColor:"#003594",beard:!1,stubble:!0,glasses:!1,belly:1.08,build:1.32,height:1.04,maxHp:95,seatPos:[-4.6,-1.03,.15],seatMode:"seated",photoUrl:null,lines:{taunt:["WATCH THE RAMS JERSEY & SPIKY HAIR!","BRAD COMING OFF THE BARSTOOL — MOVE!","GREATEST SHOW ON TURF, BABY — LET'S GO!"],cheer:["GO RAMS!! HOME RUN SWING!","WHAT A SCRAP!","ORDER MORE WINGS, KORIE!"],hurt:["Not the Marshall Faulk jersey!","Watch the spiky hair!","Oof!"],dazed:["Seeing stars...","Need another plate of ravs..."]}},{id:"buddy10",name:"LIL RO",tagline:"Short King · Crisp Chinstrap · Big Energy",role:"regular",shirtColor:"#243044",pantsColor:"#292c34",shoeColor:"#ece7dc",skinTone:"#e2b594",eyeColor:"#3a2c22",hairColor:"#1c1816",beardColor:"#1a1614",hairStyle:"short",hat:"none",hatColor:"#1d2638",beard:!1,chinstrap:!0,glasses:!1,build:.94,height:.84,maxHp:85,seatPos:[4.7,-2.25,-.35],seatMode:"seated",photoUrl:null,lines:{taunt:["DON'T SLEEP ON LIL RO!","Size don't matter at Ice & Fuel — square up!","Watch the chinstrap, bro!"],cheer:["LIL RO IN THE HOUSE! GET 'EM!","SOL SURFBOARD TIME!","UNBELIEVABLE!"],hurt:["Hey! Watch the chinstrap!","Low blow!","Easy!"],dazed:["Whoa, spinning...","Where's my barstool..."]}},{id:"buddy11",name:"ANDREA",tagline:"Front Table Crew · Blonde Hair",role:"regular",gender:"female",shirtColor:"#2e6b5e",pantsColor:"#232834",shoeColor:"#242022",skinTone:"#f2ccb0",eyeColor:"#4b7fa8",hairColor:"#e6c26e",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.88,height:.94,maxHp:80,seatPos:[4.7,2.05,Math.PI],seatMode:"seated",photoUrl:null,lines:{taunt:["ANDREA'S STEPPING IN — WATCH OUT!","You bumped my table, now you're paying!","Let's go, Kirkwood!"],cheer:["WHOA!!","WATCH MY DRINK!","GO WALLA!!"],hurt:["Hey! Watch the blonde!","Seriously?!","Easy!"],dazed:["Whoa, spinning...","Get Korie over here..."]}},{id:"buddy12",name:"POSS",tagline:"Trail Ultra Legend · Salomon Vest & Cap Shades",role:"regular",shirtColor:"#6c747c",shirtPattern:"salomon",pantsColor:"#2a2e36",shoeColor:"#3a424d",skinTone:"#e8b99c",eyeColor:"#6f6c42",hairColor:"#635142",beardColor:"#7a7268",hat:"cap",hatColor:"#d4d6d9",hatShades:!0,beard:!0,glasses:!1,build:1.08,height:1,maxHp:95,seatPos:[-5.6,2.75,1.85],seatMode:"standing",photoUrl:null,lines:{taunt:["I JUST RAN A 50K FOR THIS BEER — LET'S GO!","Poss has infinite cardio, bro — you're gassed!","Watch the shades on the hat!"],cheer:["POSS SAYS PACE YOURSELF!","HYDRATE WITH A COLD ONE!","BEST NIGHT AT ICE & FUEL!"],hurt:["Hey! Watch the Salomon vest!","Don't knock my sunglasses off my hat!","Barely broke a sweat!"],dazed:["Whoa... hit the wall at mile 28...","Need an electrolyte beer..."]}},{id:"buddy13",name:"CORY",tagline:"Fiery Redhead · Surfboard Corner Regular",role:"regular",shirtColor:"#2b4d3e",pantsColor:"#695d4c",shoeColor:"#d9d4c7",skinTone:"#f4cfb7",eyeColor:"#4c7d48",hairColor:"#c94b1a",beardColor:"#b84316",hairStyle:"wavy",hat:"none",hatColor:"#222",beard:!1,stubble:!0,glasses:!1,build:.98,height:1.02,maxHp:90,seatPos:[5.5,-2.55,-.8],seatMode:"standing",photoUrl:null,lines:{taunt:["CORY'S GOT THAT GINGER FIRE — LET'S GO!","You just stepped into the redhead's corner!","Grab the Sol surfboard if you dare!"],cheer:["GRAB THE SOL SURFBOARD!","CORY SAYS KNOCK HIM OUT!","LETS GOOO!"],hurt:["Hey! Watch the red hair!","Cheap shot!","Whoa!"],dazed:["Seeing orange...","Need a cold one..."]}},{id:"chud",name:"CHUD",tagline:"Grumpy Old Bald Legend · Busch Light Chucker",role:"enemy",hiddenUntilTrigger:!0,accent:"orange",shirtColor:"#69533f",shirtPattern:"plaid",plaidDark:"#3d2d20",plaidLight:"#8c755e",pantsColor:"#7a705c",shoeColor:"#362c24",skinTone:"#e8bea0",eyeColor:"#4e5d6b",hairColor:"#c2c4c7",beardColor:"#b5b8bc",hairStyle:"bald",elderly:!0,hat:"none",hatColor:"#333",beard:!1,stubble:!0,glasses:!1,build:1.09,height:.97,maxHp:90,seatPos:[-6.6,2.35,1.3],photoUrl:null,lines:{taunt:["KEEP IT DOWN IN HERE, YOU PUNK KIDS! CATCH THIS BUSCH LIGHT!","Back in my day we settled this in the Kirkwood parking lot!","Chud ain't too old to whip your ass!","That was my last cold Busch Light!"],hurt:["Watch the bald spot!","Ow! My bad hip!","Respect your elders!"],dazed:["Whoa... too old for this...","Where's my barstool..."]}},{id:"bartender",name:"KORIE HARIS",tagline:"Ice & Fuel Bartender · Runs the Bar",role:"bartender",gender:"female",shirtColor:"#1f2026",pantsColor:"#1c1f26",shoeColor:"#151518",skinTone:"#e6be9e",hairColor:"#2b1810",hairStyle:"curly",hat:"none",hatColor:"#18181b",beard:!1,glasses:!1,build:.9,height:.96,seatPos:[-2.9,-3.15,0],photoUrl:null,lines:{cheer:["LAST CALL, BOYS! SETTLE IT BEFORE CLOSING!","YOU BREAK MY TAPS, YOU BUY THE KEG!","COLD ONE'S ON THE BAR IF YOU NEED A BOOST!"]}}],ol="ice_and_fuel_roster_v22";function h_(){try{const i=localStorage.getItem(ol);if(!i)return structuredClone(Oo);const t=JSON.parse(i);return Oo.map(e=>{const n=t.find(s=>s.id===e.id);return n?{...structuredClone(e),...n}:structuredClone(e)})}catch{return structuredClone(Oo)}}function Fc(i){try{localStorage.setItem(ol,JSON.stringify(i))}catch(t){console.warn("Could not persist roster (likely large image):",t)}}function u_(){return localStorage.removeItem(ol),structuredClone(Oo)}function Ce(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ze(i,t=1,e=1,n=!0){const s=new _i(i);return s.wrapS=Fs,s.wrapT=Fs,s.repeat.set(t,e),n&&(s.colorSpace=Ve),s.anisotropy=8,s.needsUpdate=!0,s}function d_(){const e=Ce(512,512),n=e.getContext("2d"),s=Ce(512,512),o=s.getContext("2d");n.fillStyle="#2d1c12",n.fillRect(0,0,512,512),o.fillStyle="#777",o.fillRect(0,0,512,512);const a=8,r=512/a;for(let l=0;l<a;l++){const h=l*r,c=38+l*19%20;n.fillStyle=`rgb(${c+26}, ${c+6}, ${c-8})`,n.fillRect(0,h+1,512,r-2);for(let f=0;f<18;f++){const g=h+Math.random()*r;n.strokeStyle=`rgba(18, 10, 5, ${.08+Math.random()*.14})`,n.lineWidth=1+Math.random()*1.6,n.beginPath(),n.moveTo(0,g),n.bezierCurveTo(512*.3,g+(Math.random()-.5)*6,512*.7,g+(Math.random()-.5)*6,512,g),n.stroke()}n.fillStyle="rgba(10, 5, 3, 0.75)",n.fillRect(0,h,512,2);const u=(l*173+91)%432+40;n.fillRect(u,h,2,r);const d=85+l*23%45;o.fillStyle=`rgb(${d},${d},${d})`,o.fillRect(0,h+1,512,r-2)}for(let l=0;l<44;l++){const h=Math.random()*512,c=Math.random()*512,u=10+Math.random()*28,d=l%3===0;n.fillStyle=d?"rgba(95, 55, 22, 0.14)":"rgba(20, 12, 8, 0.11)",n.beginPath(),n.arc(h,c,u,0,Math.PI*2),n.fill(),o.fillStyle=d?"rgba(24,24,24,0.52)":"rgba(165,165,165,0.22)",o.beginPath(),o.arc(h,c,u,0,Math.PI*2),o.fill()}for(let l=0;l<5;l++){const h=(l+.5)*102.4,c=o.createLinearGradient(0,h-18,0,h+18);c.addColorStop(0,"rgba(42,42,42,0)"),c.addColorStop(.5,"rgba(32,32,32,0.34)"),c.addColorStop(1,"rgba(42,42,42,0)"),o.fillStyle=c,o.fillRect(0,h-18,512,36)}return{map:ze(e,4,4,!0),roughnessMap:ze(s,4,4,!1)}}function f_(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#8b572a",t.fillRect(0,0,512,256);const e=16,n=512/e;for(let s=0;s<e;s++){const o=s*n,a=s*13%18-9;t.fillStyle=`rgb(${142+a}, ${88+Math.round(a*.6)}, ${42+Math.round(a*.4)})`,t.fillRect(o+1,0,n-2,256);for(let r=0;r<6;r++)t.fillStyle="rgba(60, 30, 10, 0.12)",t.fillRect(o+3+Math.random()*(n-6),0,1.5,256);t.fillStyle="rgba(35, 16, 6, 0.72)",t.fillRect(o,0,2,256),t.fillStyle="rgba(220, 165, 100, 0.18)",t.fillRect(o+2,0,1.5,256)}return t.fillStyle="#6c3f1c",t.fillRect(0,0,512,16),t.fillStyle="#532f14",t.fillRect(0,236,512,20),ze(i,5,1,!0)}function Bc(i,t){const e=Ce(256,256),n=e.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let s=0;s<450;s++)n.fillStyle=s%2===0?t:"rgba(0,0,0,0.06)",n.globalAlpha=.08+Math.random()*.08,n.beginPath(),n.arc(Math.random()*256,Math.random()*256,4+Math.random()*18,0,Math.PI*2),n.fill();return n.globalAlpha=1,ze(e,3,2,!0)}function p_(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#15171b",t.fillRect(0,0,256,256),t.strokeStyle="#0c0d10",t.lineWidth=4;for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.stroke();for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let e=0;e<300;e++)t.fillStyle="rgba(255,255,255,0.03)",t.fillRect(Math.random()*256,Math.random()*256,2,2);return ze(i,6,4,!0)}function m_(){const i=Ce(512,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#5a3319"),e.addColorStop(.5,"#6e3f1f"),e.addColorStop(1,"#482712"),t.fillStyle=e,t.fillRect(0,0,512,256);for(let n=0;n<65;n++){t.strokeStyle=`rgba(30, 14, 5, ${.12+Math.random()*.16})`,t.lineWidth=1+Math.random()*2;const s=Math.random()*256;t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(170,s+(Math.random()-.5)*14,340,s+(Math.random()-.5)*14,512,s),t.stroke()}for(let n=0;n<10;n++)t.strokeStyle="rgba(255, 225, 180, 0.08)",t.lineWidth=2,t.beginPath(),t.arc(40+Math.random()*430,40+Math.random()*170,14+Math.random()*6,0,Math.PI*2),t.stroke();return ze(i,2,1,!0)}function kc(i=!0){const t=Ce(256,256),e=t.getContext("2d");e.fillStyle=i?"#2c4c4f":"#2f3337",e.fillRect(0,0,256,256);for(let n=0;n<650;n++)e.fillStyle=n%3===0?"rgba(220,235,235,0.16)":n%3===1?"rgba(10,15,18,0.28)":"rgba(130,180,185,0.12)",e.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*2,2+Math.random()*2);return e.strokeStyle="#141517",e.lineWidth=10,e.strokeRect(5,5,246,246),ze(t,1,1,!0)}function g_(i,t,e,n){const s=Ce(384,192),o=s.getContext("2d");return o.fillStyle="#090a0e",o.fillRect(0,0,384,192),o.strokeStyle=n,o.lineWidth=6,o.shadowColor=n,o.shadowBlur=18,o.strokeRect(16,16,352,160),o.textAlign="center",o.fillStyle="#ffffff",o.strokeStyle=e,o.shadowColor=e,o.shadowBlur=22,o.font="italic 900 52px Georgia, serif",o.fillText(i,192,102),o.lineWidth=2,o.strokeText(i,192,102),o.shadowColor=n,o.shadowBlur=14,o.fillStyle=n,o.font="bold 22px sans-serif",o.fillText(t,192,146),ze(s,1,1,!0)}function __(){const i=Ce(256,512),t=i.getContext("2d"),e=t.createLinearGradient(0,0,256,512);return e.addColorStop(0,"#ffe14d"),e.addColorStop(.5,"#f4bc24"),e.addColorStop(1,"#e89b14"),t.fillStyle=e,t.fillRect(0,0,256,512),t.fillStyle="#c82820",t.fillRect(114,0,28,512),t.fillStyle="#ffffff",t.fillRect(108,0,6,512),t.fillRect(142,0,6,512),t.save(),t.translate(128,190),t.fillStyle="#d92b24",t.beginPath(),t.arc(0,0,70,0,Math.PI*2),t.fill(),t.strokeStyle="#fff5c0",t.lineWidth=6,t.stroke(),t.fillStyle="#fff8d4",t.font="900 58px Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("SOL",0,4),t.restore(),ze(i,1,1,!0)}function v_(){const i=Ce(384,256),t=i.getContext("2d");t.fillStyle="#181c1a",t.fillRect(0,0,384,256),t.fillStyle="rgba(255,255,255,0.04)";for(let e=0;e<40;e++)t.beginPath(),t.arc(Math.random()*384,Math.random()*256,15+Math.random()*30,0,Math.PI*2),t.fill();return t.strokeStyle="#6c4524",t.lineWidth=14,t.strokeRect(7,7,370,242),t.textAlign="center",t.fillStyle="#f8d36b",t.font='bold 26px "Comic Sans MS", cursive, sans-serif',t.fillText("~ ICE & FUEL SPECIALS ~",192,52),t.textAlign="left",t.fillStyle="#ebeae2",t.font='20px "Comic Sans MS", cursive, sans-serif',t.fillText("• HOT WINGS (12) ........ $12",36,98),t.fillText("• TOASTED RAVS .......... $8",36,132),t.fillText("• BUSCH LIGHT PINT ...... $3.50",36,166),t.fillText("• KIRKWOOD BURGER ....... $11",36,200),t.textAlign="center",t.fillStyle="#ff8b73",t.font="bold 17px sans-serif",t.fillText("LAST CALL 1:30 AM — SETTLE YOUR TAB!",192,232),ze(i,1,1,!0)}function zc(i,t,e){const o=Math.sin(e*5.2)>-.15;if(t==="hockey"){const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1936"),a.addColorStop(.28,"#173466"),a.addColorStop(.32,"#e4eff8"),a.addColorStop(1,"#b6d3ec"),i.fillStyle=a,i.fillRect(0,0,384,216);for(let u=0;u<24;u++){const d=(u*17+8)%384,f=48+u*7%16;i.fillStyle=u%3===0?"rgba(255,212,72,0.45)":u%3===1?"rgba(255,255,255,0.3)":"rgba(40,120,255,0.4)",i.fillRect(d,f,4,4)}i.fillStyle="#e5b82e",i.fillRect(0,68,384,5),i.fillStyle="#ffffff",i.fillRect(0,62,384,6),i.strokeStyle="#c82828",i.lineWidth=4,i.beginPath(),i.moveTo(192,73),i.lineTo(192,216),i.stroke(),i.strokeStyle="#1a4ea8",i.lineWidth=4,i.beginPath(),i.moveTo(106,73),i.lineTo(106,216),i.moveTo(278,73),i.lineTo(278,216),i.stroke(),i.strokeStyle="rgba(26, 78, 168, 0.55)",i.lineWidth=2.5,i.beginPath(),i.ellipse(192,142,34,20,0,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(120, 190, 245, 0.7)",i.strokeStyle="#c82828",i.lineWidth=2,i.beginPath(),i.arc(28,142,18,-Math.PI/2,Math.PI/2),i.fill(),i.stroke(),i.beginPath(),i.arc(356,142,18,Math.PI/2,Math.PI*1.5),i.fill(),i.stroke();const r=192+Math.sin(e*1.55)*126+Math.cos(e*3.1)*18,l=142+Math.cos(e*2.15)*42;i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=2,i.beginPath(),i.moveTo(r-Math.cos(e*1.55)*18,l+Math.sin(e*2.15)*10),i.lineTo(r,l),i.stroke();for(let u=0;u<8;u++){const d=u<4,f=u%4,g=e*(.9+f*.22)+u*1.35,_=64+(f*84+Math.sin(g)*46+(d?0:28))%268,m=104+f*24+Math.cos(g*1.3)*14;i.fillStyle="rgba(20, 45, 80, 0.25)",i.beginPath(),i.ellipse(_,m+5,7,3,0,0,Math.PI*2),i.fill(),i.fillStyle=d?"#003087":"#d62828",i.beginPath(),i.arc(_,m,6.2,0,Math.PI*2),i.fill(),i.strokeStyle=d?"#fcb514":"#ffffff",i.lineWidth=1.8,i.stroke()}i.fillStyle="#111111",i.beginPath(),i.arc(r,l,3.2,0,Math.PI*2),i.fill(),i.fillStyle="rgba(8, 12, 22, 0.92)",i.fillRect(12,12,232,32),i.fillStyle="#003087",i.fillRect(12,12,6,32),i.fillStyle="#fcb514",i.font="bold 15px sans-serif",i.textAlign="left";const h=59-Math.floor(e)%60,c=`04:${h<10?"0":""}${h}`;i.fillText(`STL 4 - 2 CHI  3RD ${c}`,24,33),i.fillStyle="rgba(8, 12, 22, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}else{const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1428"),a.addColorStop(.36,"#183258"),a.addColorStop(.38,"#287535"),a.addColorStop(1,"#1a4f23"),i.fillStyle=a,i.fillRect(0,0,384,216);for(const c of[76,192,308]){const u=i.createRadialGradient(c,36,2,c,36,36);u.addColorStop(0,"rgba(255, 250, 220, 0.55)"),u.addColorStop(1,"rgba(255, 250, 220, 0)"),i.fillStyle=u,i.fillRect(c-36,0,72,72)}i.fillStyle="#15441e";for(let c=0;c<384;c+=36)i.fillRect(c,82,18,134);i.fillStyle="#0d2e17",i.fillRect(0,74,384,10),i.fillStyle="#f2c94c",i.fillRect(0,73,384,2),i.fillStyle="#b48752",i.beginPath(),i.moveTo(192,104),i.lineTo(274,152),i.lineTo(192,200),i.lineTo(110,152),i.closePath(),i.fill(),i.fillStyle="#256e32",i.beginPath(),i.moveTo(192,118),i.lineTo(250,152),i.lineTo(192,186),i.lineTo(134,152),i.closePath(),i.fill(),i.fillStyle="#b48752",i.beginPath(),i.arc(192,152,9,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff";for(const[c,u]of[[192,107],[268,152],[116,152],[192,196]])i.fillRect(c-3.5,u-3.5,7,7);const r=e%3.2,l=152+(r<.6?Math.sin(r*10)*2.5:0);i.fillStyle="#d62828",i.beginPath(),i.arc(192,l,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(182,196,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#1b4799";for(const[c,u,d]of[[126,126,0],[258,126,1.5],[192,92,2.4]])i.beginPath(),i.arc(c+Math.sin(e*1.4+d)*6,u,4.8,0,Math.PI*2),i.fill();if(r>=.6&&r<1.3){const u=152+(r-.6)/.7*44;i.fillStyle="#ffffff",i.beginPath(),i.arc(192,u,3.2,0,Math.PI*2),i.fill()}else if(r>=1.3&&r<2.4){const c=(r-1.3)/1.1,u=192+c*78,d=196-c*98-Math.sin(c*Math.PI)*24;i.strokeStyle="rgba(255,255,210,0.45)",i.lineWidth=2,i.beginPath(),i.moveTo(192,196),i.lineTo(u,d),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(u,d,3.5,0,Math.PI*2),i.fill();const f=192+c*74,g=196-c*44;i.fillStyle="#ff3b3b",i.beginPath(),i.arc(f,g,5,0,Math.PI*2),i.fill()}i.fillStyle="rgba(10, 10, 18, 0.92)",i.fillRect(12,12,240,32),i.fillStyle="#c81d25",i.fillRect(12,12,6,32),i.fillStyle="#ff6b6b",i.font="bold 15px sans-serif",i.textAlign="left",i.fillText("STL 6 - 3 CHC  BOT 8",24,33);const h=r>=1.8;i.fillStyle=h?"#ffd447":"#4a5568",i.fillRect(236,24,6,6),i.fillStyle="#ffd447",i.fillRect(228,17,6,6),i.fillStyle="#4a5568",i.fillRect(220,24,6,6),i.fillStyle="rgba(10, 10, 18, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}i.fillStyle="rgba(255,255,255,0.045)";for(let a=0;a<216;a+=4)i.fillRect(0,a,384,1)}function Gc(i="hockey"){const t=Ce(384,216),e=t.getContext("2d");zc(e,i,0);const n=new _i(t);n.colorSpace=Ve,n.anisotropy=4,n.needsUpdate=!0;let s=-1;return{texture:n,update(o){o-s<.095||(s=o,zc(e,i,o),n.needsUpdate=!0)}}}function x_(){const i=Ce(128,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255, 226, 156, 0.55)"),e.addColorStop(.28,"rgba(255, 200, 108, 0.24)"),e.addColorStop(.7,"rgba(255, 178, 72, 0.07)"),e.addColorStop(1,"rgba(255, 165, 55, 0.0)"),t.fillStyle=e,t.fillRect(0,0,128,256);for(let s=0;s<6;s++){const o=14+s*20,a=t.createLinearGradient(0,0,0,220);a.addColorStop(0,"rgba(255, 240, 195, 0.16)"),a.addColorStop(1,"rgba(255, 220, 150, 0)"),t.fillStyle=a,t.fillRect(o,0,7,220)}const n=new _i(i);return n.colorSpace=Ve,n.needsUpdate=!0,n}function y_(){const i=Ce(64,64),t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,30);e.addColorStop(0,"rgba(255, 250, 232, 1)"),e.addColorStop(.35,"rgba(255, 220, 145, 0.65)"),e.addColorStop(.75,"rgba(255, 185, 85, 0.16)"),e.addColorStop(1,"rgba(255, 165, 60, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new _i(i);return n.colorSpace=Ve,n.needsUpdate=!0,n}function M_(){const i=Ce(384,160),t=i.getContext("2d");t.fillStyle="#12080a",t.fillRect(0,0,384,160);const e=t.createRadialGradient(192,80,16,192,80,185);return e.addColorStop(0,"rgba(255, 72, 36, 0.34)"),e.addColorStop(1,"rgba(20, 6, 8, 0.95)"),t.fillStyle=e,t.fillRect(0,0,384,160),t.strokeStyle="#ff3b2f",t.lineWidth=6,t.shadowColor="#ff3b2f",t.shadowBlur=18,t.strokeRect(12,12,360,136),t.strokeStyle="#ffb84d",t.lineWidth=2.5,t.shadowColor="#ffb84d",t.shadowBlur=10,t.strokeRect(22,22,340,116),t.textAlign="center",t.fillStyle="#fff5e6",t.strokeStyle="#ff3b2f",t.shadowColor="#ff4422",t.shadowBlur=22,t.font='900 54px Impact, "Arial Black", sans-serif',t.fillText("LAST CALL",192,92),t.lineWidth=2,t.strokeText("LAST CALL",192,92),t.shadowColor="#ffae38",t.shadowBlur=12,t.fillStyle="#ffd166",t.font="bold 17px sans-serif",t.fillText("1:30 AM · SETTLE YOUR TAB",192,124),ze(i,1,1,!0)}function Wa(i="cardinals"){const t=Ce(384,160),e=t.getContext("2d");e.clearRect(0,0,384,160);const n={cardinals:{main:"#b81d24",stripe:"#f7f3e8",accent:"#f2c138",title:"ST. LOUIS",sub:"BASEBALL · STL"},blues:{main:"#003580",stripe:"#fcb514",accent:"#ffffff",title:"ST. LOUIS",sub:"HOCKEY · BLUES"},kirkwood:{main:"#1e4d4f",stripe:"#f2b84b",accent:"#fff4d6",title:"KIRKWOOD",sub:"ICE & FUEL CO."}},s=n[i]||n.cardinals;e.save(),e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.fillStyle=s.main,e.fill(),e.clip(),e.fillStyle=s.stripe,e.fillRect(18,14,24,132),e.fillStyle="rgba(255,255,255,0.06)";for(let a=0;a<160;a+=4)e.fillRect(0,a,384,1);e.strokeStyle=s.stripe,e.lineWidth=7,e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.stroke(),e.textAlign="left",e.fillStyle=s.accent,e.font='900 34px Impact, "Arial Black", sans-serif',e.fillText(s.title,54,82),e.fillStyle=s.stripe,e.font="bold 16px sans-serif",e.fillText(s.sub,56,106),e.restore(),e.fillStyle=s.stripe,e.fillRect(6,26,12,8),e.fillRect(6,126,12,8);const o=new _i(t);return o.colorSpace=Ve,o.anisotropy=4,o.needsUpdate=!0,o}function S_(i="busch"){const t=Ce(256,320),e=t.getContext("2d");if(e.fillStyle="#2d1a0f",e.fillRect(0,0,256,320),e.strokeStyle="#6e4526",e.lineWidth=4,e.strokeRect(10,10,236,300),e.fillStyle="#e7ddc8",e.fillRect(18,18,220,284),i==="busch"){const n=e.createLinearGradient(0,30,0,210);n.addColorStop(0,"#101d3b"),n.addColorStop(1,"#4a2335"),e.fillStyle=n,e.fillRect(30,32,196,200),e.strokeStyle="#e8edf5",e.lineWidth=7,e.beginPath(),e.moveTo(86,174),e.quadraticCurveTo(128,36,170,174),e.stroke(),e.fillStyle="#246b34",e.fillRect(30,174,196,58),e.fillStyle="#c81d25",e.fillRect(30,232,196,54),e.fillStyle="#fff8e6",e.textAlign="center",e.font="900 22px Impact, sans-serif",e.fillText("ST. LOUIS NIGHTS",128,258),e.font="bold 12px sans-serif",e.fillStyle="#ffd166",e.fillText("WORLD CHAMPS MEMORABILIA",128,276)}else if(i==="kirkwood_train"){e.fillStyle="#b99d7a",e.fillRect(30,32,196,200),e.fillStyle="#6b4f35",e.fillRect(30,152,196,80),e.fillStyle="#473321",e.beginPath(),e.moveTo(46,152),e.lineTo(128,92),e.lineTo(210,152),e.closePath(),e.fill(),e.fillRect(66,134,124,58),e.fillStyle="#f2cb77";for(const n of[82,114,146])e.fillRect(n,150,16,22);e.fillStyle="#2c1e14",e.textAlign="center",e.font="bold 17px Georgia, serif",e.fillText("KIRKWOOD, MO",128,258),e.font="italic 13px Georgia, serif",e.fillText("215 N. Kirkwood Rd · Est. 1995",128,278)}else i==="hockey_jersey"?(e.fillStyle="#121822",e.fillRect(28,30,200,260),e.fillStyle="#003580",e.fillRect(66,62,124,178),e.fillRect(42,62,32,92),e.fillRect(182,62,32,92),e.fillStyle="#fcb514",e.fillRect(66,212,124,14),e.fillStyle="#ffffff",e.fillRect(66,226,124,8),e.fillStyle="#fcb514",e.strokeStyle="#ffffff",e.lineWidth=3,e.textAlign="center",e.font="900 68px Impact, sans-serif",e.fillText("91",128,166),e.strokeText("91",128,166),e.fillStyle="#d4af37",e.fillRect(76,254,104,22),e.fillStyle="#1a140d",e.font="bold 11px sans-serif",e.fillText("STL BLUES LEGEND",128,269)):(e.fillStyle="#261812",e.fillRect(30,32,196,254),e.strokeStyle="#e6a838",e.lineWidth=3,e.strokeRect(38,40,180,238),e.textAlign="center",e.fillStyle="#f2c14e",e.font="900 28px Impact, sans-serif",e.fillText("COLD BEER",128,92),e.fillStyle="#e85d35",e.font="900 32px Impact, sans-serif",e.fillText("HOT WINGS",128,134),e.fillStyle="#f4b63c",e.fillRect(102,158,52,62),e.fillStyle="#fff8e6",e.fillRect(98,148,60,16),e.fillStyle="#d9ccb2",e.font="bold 13px sans-serif",e.fillText("KIRKWOOD ICE & FUEL",128,258));return ze(t,1,1,!0)}function b_(){const i=Ce(128,128),t=i.getContext("2d");return t.fillStyle="#e4d5b7",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#9e2a2e",t.lineWidth=6,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#1e4d4f",t.lineWidth=2,t.beginPath(),t.arc(64,64,42,0,Math.PI*2),t.stroke(),t.textAlign="center",t.fillStyle="#2b1e16",t.font="900 18px Impact, sans-serif",t.fillText("ICE & FUEL",64,60),t.font="bold 11px sans-serif",t.fillStyle="#7d1e22",t.fillText("KIRKWOOD",64,78),ze(i,1,1,!0)}function T_(){const i=Ce(128,128),t=i.getContext("2d");t.fillStyle="#faf5ea",t.fillRect(0,0,128,128),t.fillStyle="#cc2c2c";const e=16;for(let n=0;n<128;n+=e)for(let s=0;s<128;s+=e)(s+n)/e%2===0&&t.fillRect(s,n,e,e);return ze(i,2,2,!0)}function w_(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#111",t.beginPath(),t.arc(128,128,126,0,Math.PI*2),t.fill();const e=20;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,o=(n+1)/e*Math.PI*2;t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,104,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,94,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,64,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,56,s,o),t.closePath(),t.fill()}return t.fillStyle="#1b7a38",t.beginPath(),t.arc(128,128,16,0,Math.PI*2),t.fill(),t.fillStyle="#cc2b24",t.beginPath(),t.arc(128,128,7,0,Math.PI*2),t.fill(),ze(i,1,1,!0)}function E_(i="#566847",t="#2e3a26",e="#7a8c67"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.fillStyle=t,s.globalAlpha=.45;for(let o=0;o<256;o+=48)s.fillRect(o,0,14,256),s.fillRect(0,o,256,14);s.fillStyle=e,s.globalAlpha=.42;for(let o=20;o<256;o+=48)s.fillRect(o,0,3,256),s.fillRect(0,o,256,3);s.globalAlpha=1,s.fillStyle="rgba(0,0,0,0.06)";for(let o=0;o<256;o+=4)s.fillRect(0,o,256,1);return ze(n,2,2,!0)}function A_(i="#f2f0ea",t="WISCONSIN",e="#b31b24"){const n=Ce(512,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,256),s.fillStyle="rgba(0,0,0,0.035)";for(let a=0;a<256;a+=4)s.fillRect(0,a,512,1);const o=a=>{s.save(),s.translate(a,118),s.fillStyle=e,s.font='900 38px Impact, "Arial Black", sans-serif',s.textAlign="center",s.textBaseline="middle";const r=t.split(""),l=.085,h=(r.length-1)/2;r.forEach((c,u)=>{const d=u-h,f=d*l,g=d*21,_=d*d*1.45;s.save(),s.translate(g,_),s.rotate(f),s.fillText(c,0,0),s.restore()}),s.restore()};return o(0),o(512),ze(n,1,1,!0)}function C_(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#18191d",t.fillRect(0,0,512,256);const e=n=>{t.save(),t.beginPath(),t.rect(n-56,52,112,146),t.clip();const s=t.createRadialGradient(n,112,8,n,112,88);s.addColorStop(0,"#ffe85c"),s.addColorStop(.45,"#8ee036"),s.addColorStop(.8,"#e86f2c"),s.addColorStop(1,"#542640"),t.fillStyle=s,t.fillRect(n-56,52,112,146);const o=["#fff480","#7dff40","#ff6e3a","#ff5cc8"];for(let a=0;a<16;a++){const r=a/16*Math.PI*2;t.strokeStyle=o[a%o.length],t.lineWidth=4,t.beginPath(),t.moveTo(n,112),t.lineTo(n+Math.cos(r)*95,112+Math.sin(r)*95),t.stroke()}t.fillStyle="#334d6e",t.beginPath(),t.arc(n,110,17,0,Math.PI*2),t.fill(),t.fillStyle="#7e9bb0",t.beginPath(),t.ellipse(n-4,152,34,28,-.2,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowColor="rgba(0,0,0,0.85)",t.shadowBlur=6,t.font="italic bold 26px Georgia, serif",t.textAlign="center",t.fillText("Yasss",n,185),t.restore()};return e(0),e(512),ze(i,1,1,!0)}function R_(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#758291",t.fillRect(0,0,512,256);for(let n=0;n<600;n++)t.fillStyle=n%2===0?"rgba(255,255,255,0.08)":"rgba(20,28,38,0.08)",t.fillRect(n*73%512,n*41%256,3,2);const e=n=>{t.save(),t.fillStyle="#24354f",t.beginPath(),t.ellipse(n,128,74,46,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.22)",t.lineWidth=2,t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(n-28,120),t.quadraticCurveTo(n-6,134,n+34,102),t.quadraticCurveTo(n-2,122,n-22,113),t.closePath(),t.fill(),t.fillStyle="#eef3fa",t.font="900 18px sans-serif",t.textAlign="center",t.fillText("T  O  U  R",n,154),t.restore()};return e(0),e(512),ze(i,1,1,!0)}function P_(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#003594",t.fillRect(0,0,512,256),t.fillStyle="rgba(0, 20, 65, 0.25)";for(let n=0;n<256;n+=6)for(let s=n%12===0?0:3;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#ffd100",t.fillRect(0,0,512,16),t.fillStyle="#ffffff",t.fillRect(0,16,512,5),t.fillStyle="#ffd100",t.fillRect(114,22,26,234),t.fillRect(372,22,26,234),t.fillStyle="#ffffff",t.fillRect(110,22,4,234),t.fillRect(140,22,4,234),t.fillRect(368,22,4,234),t.fillRect(398,22,4,234);const e=(n,s=!0)=>{t.save(),t.textAlign="center",s&&(t.fillStyle="#ffd100",t.font="900 22px Impact, sans-serif",t.fillText("RAMS",n,62)),t.font='900 94px Impact, "Arial Black", sans-serif',t.lineWidth=7,t.strokeStyle="#ffd100",t.strokeText("28",n,168),t.fillStyle="#ffffff",t.fillText("28",n,168),t.restore()};return e(0,!0),e(512,!0),e(256,!1),ze(i,1,1,!0)}function L_(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#6c747c",t.fillRect(0,0,512,256),t.fillStyle="rgba(255, 255, 255, 0.06)";for(let n=0;n<256;n+=4)for(let s=n%8===0?0:2;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#484f57",t.fillRect(0,0,512,16),t.fillStyle="#25282c",t.fillRect(0,16,4,92),t.fillRect(508,16,4,92);const e=(n,s)=>{t.fillStyle="#1d2025",t.fillRect(n,0,54,244),t.fillStyle="#2b2f36",t.fillRect(n+6,86,42,92),t.strokeStyle="#9aa4b0",t.lineWidth=2,t.strokeRect(n+8,92,38,78),s&&(t.fillStyle="#eef2f6",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("SALOMON",n+27,64))};return e(24,!1),e(434,!0),t.fillStyle="#252930",t.fillRect(0,96,26,6),t.fillRect(486,96,26,6),t.fillRect(0,146,26,6),t.fillRect(486,146,26,6),t.fillStyle="#1d2025",t.fillRect(192,16,128,220),t.fillStyle="#2d323a",t.fillRect(204,34,104,174),t.strokeStyle="#9aa4b0",t.lineWidth=2.5,t.beginPath(),t.moveTo(212,54),t.lineTo(300,104),t.lineTo(212,154),t.lineTo(300,194),t.stroke(),ze(i,1,1,!0)}function I_(){const i=Ce(256,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#c8e4f5"),e.addColorStop(.35,"#8ac6eb"),e.addColorStop(.65,"#3b88c9"),e.addColorStop(1,"#1c4d8c"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#eaf6ff",t.beginPath(),t.moveTo(0,145),t.lineTo(48,86),t.lineTo(95,128),t.lineTo(148,72),t.lineTo(205,124),t.lineTo(256,92),t.lineTo(256,150),t.lineTo(0,150),t.closePath(),t.fill(),t.fillStyle="#0e2b59",t.fillRect(0,118,256,68),t.textAlign="center",t.fillStyle="#ffffff",t.font="900 38px Impact, sans-serif",t.fillText("BUSCH",128,154),t.fillStyle="#a8dcff",t.font="bold 18px sans-serif",t.fillText("L I G H T",128,178),ze(i,1,1,!0)}function D_(i="#3a1b2c",t="#d6b8c4",e="#70344e"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256);for(let o=0;o<420;o++){const a=(o*53+o%7*19)%256,r=(o*97+o%11*13)%256;s.fillStyle=o%3===0?t:e,s.globalAlpha=o%3===0?.65:.45,s.beginPath(),s.arc(a,r,o%4===0?2.1:1.3,0,Math.PI*2),s.fill()}return s.globalAlpha=1,ze(n,2,2,!0)}function U_(i,t){const e=Ce(256,256),n=e.getContext("2d"),s=new _i(e);if(s.colorSpace=Ve,(()=>{const a=i.gender==="female",r=i.role==="enemy";n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256),n.fillStyle=a?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.14)",n.beginPath(),n.arc(82,144,22,0,Math.PI*2),n.arc(174,144,22,0,Math.PI*2),n.fill(),i.elderly&&(n.strokeStyle="rgba(110, 68, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(86,56),n.quadraticCurveTo(128,50,170,56),n.moveTo(92,70),n.quadraticCurveTo(128,65,164,70),n.moveTo(92,152),n.quadraticCurveTo(84,178,94,196),n.moveTo(164,152),n.quadraticCurveTo(172,178,162,196),n.stroke()),n.strokeStyle=i.hairColor||"#2a1f1a",n.lineWidth=a?5:8,n.lineCap="round",n.beginPath(),a?(n.moveTo(64,96),n.quadraticCurveTo(86,86,110,95),n.moveTo(192,96),n.quadraticCurveTo(170,86,146,95)):(n.moveTo(64,r?92:96),n.lineTo(108,r?102:94),n.moveTo(192,r?92:96),n.lineTo(148,r?102:94)),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(88,118,15,a?11:10,0,0,Math.PI*2),n.ellipse(168,118,15,a?11:10,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(a?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(88,118,7.6,0,Math.PI*2),n.arc(168,118,7.6,0,Math.PI*2),n.fill(),n.fillStyle="#111318",n.beginPath(),n.arc(88,118,3.8,0,Math.PI*2),n.arc(168,118,3.8,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(91,115,2.3,0,Math.PI*2),n.arc(171,115,2.3,0,Math.PI*2),n.fill(),a&&(n.strokeStyle="#1c120d",n.lineWidth=3.5,n.beginPath(),n.arc(88,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke(),n.beginPath(),n.arc(168,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke()),n.strokeStyle="rgba(90, 50, 30, 0.35)",n.lineWidth=3.5,n.beginPath(),n.moveTo(128,118),n.lineTo(123,146),n.lineTo(134,148),n.stroke(),i.beard&&!a?(n.fillStyle=i.beardColor||i.hairColor||"#2a1f1a",n.globalAlpha=.85,n.beginPath(),n.moveTo(56,154),n.quadraticCurveTo(64,232,128,236),n.quadraticCurveTo(192,232,200,154),n.quadraticCurveTo(165,168,128,164),n.quadraticCurveTo(91,168,56,154),n.fill(),n.globalAlpha=1):i.chinstrap&&!a?(n.strokeStyle=i.beardColor||i.hairColor||"#1e1916",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(58,142),n.quadraticCurveTo(68,220,128,224),n.quadraticCurveTo(188,220,198,142),n.stroke()):i.stubble&&!a&&(n.fillStyle=i.beardColor||i.hairColor||"#33251c",n.globalAlpha=.28,n.beginPath(),n.moveTo(64,156),n.quadraticCurveTo(72,224,128,228),n.quadraticCurveTo(184,224,192,156),n.quadraticCurveTo(158,170,128,166),n.quadraticCurveTo(98,170,64,156),n.fill(),n.globalAlpha=1),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=4,n.beginPath(),n.moveTo(98,174),n.lineTo(158,174),n.quadraticCurveTo(154,198,128,200),n.quadraticCurveTo(102,198,98,174),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=a?"#b3434a":i.beard?"#e0b09a":"#5e2c24",n.lineWidth=a?7:6,n.beginPath(),r?(n.moveTo(100,184),n.quadraticCurveTo(128,174,156,186)):a?(n.moveTo(104,178),n.quadraticCurveTo(128,194,152,178)):(n.moveTo(102,180),n.quadraticCurveTo(128,192,154,178)),n.stroke()),i.glasses&&(n.strokeStyle="#18181b",n.lineWidth=5,n.strokeRect(64,102,48,32),n.strokeRect(144,102,48,32),n.beginPath(),n.moveTo(112,116),n.lineTo(144,116),n.stroke()),s.needsUpdate=!0})(),i.photoUrl){const a=new Image;a.crossOrigin="anonymous",a.onload=()=>{n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256);const r=Math.min(a.width,a.height),l=r*.84,h=r*.9,c=(a.width-l)*.5,u=(a.height-h)*.56,d=Ce(256,256),f=d.getContext("2d");f.drawImage(a,c,u,l,h,8,6,240,244),f.globalCompositeOperation="destination-in";const g=f.createRadialGradient(128,126,70,128,128,120);g.addColorStop(0,"rgba(0,0,0,1)"),g.addColorStop(.74,"rgba(0,0,0,1)"),g.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=g,f.fillRect(0,0,256,256),n.drawImage(d,0,0),s.needsUpdate=!0},a.src=i.photoUrl}return s}function N_(i){const t=new Gt;i.add(t);const e=15,n=8.8,s=4.2,o=d_(),a=f_(),r=Bc("#7d1e22","#9e2a2e"),l=Bc("#24474e","#315c66"),h=p_(),c=m_(),u=kc(!0),d=kc(!1),f=new ut({color:3875347,roughness:.62,metalness:.08}),g=new ut({color:8868391,roughness:.55,metalness:.05}),_=new ut({color:14212838,roughness:.16,metalness:.92}),m=new ut({color:14066756,roughness:.28,metalness:.85}),p=new ut({color:6952219,roughness:.36,metalness:.05}),x=new ut({color:1711136,roughness:.45,metalness:.65}),b=new N(new ke(e,n),new ut({map:o.map,roughnessMap:o.roughnessMap,roughness:.62,metalness:.12}));b.rotation.x=-Math.PI/2,b.receiveShadow=!0,t.add(b);const v=new ut({color:3875858,roughness:.06,metalness:.28,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),P=new Oi(1,20);[{x:-3.2,z:-.35,sx:1.35,sz:.75,rot:.2},{x:-.8,z:.65,sx:1.15,sz:.68,rot:-.4},{x:2.4,z:-.6,sx:1.45,sz:.85,rot:.55},{x:4.1,z:2.35,sx:.95,sz:.62,rot:-.25}].forEach(H=>{const rt=new N(P,v);rt.rotation.x=-Math.PI/2,rt.rotation.z=H.rot,rt.scale.set(H.sx,H.sz,1),rt.position.set(H.x,.005,H.z),rt.receiveShadow=!0,t.add(rt)});const A=new N(new ke(e,n),new ut({map:h,roughness:.9,metalness:.05}));A.rotation.x=Math.PI/2,A.position.y=s,t.add(A);const R=new ut({map:l,roughness:.82}),U=new ut({map:r,roughness:.82}),T=new ut({map:a,roughness:.65}),M=new N(new ke(8.7,s),R);M.position.set(-3.15,s/2,-n/2),M.receiveShadow=!0,t.add(M);const I=new N(new ke(6.3,s-1.15),U);I.position.set(4.35,1.15+(s-1.15)/2,-n/2),I.receiveShadow=!0,t.add(I);const F=new N(new ke(6.3,1.15),T);F.position.set(4.35,1.15/2,-n/2+.01),F.receiveShadow=!0,t.add(F);const O=new N(new Ft(.24,s,.28),g);O.position.set(1.2,s/2,-n/2+.14),O.castShadow=!0,t.add(O);const q=new N(new ke(n,s-1.15),U);q.rotation.y=-Math.PI/2,q.position.set(e/2,1.15+(s-1.15)/2,0),q.receiveShadow=!0,t.add(q);const K=new N(new ke(n,1.15),T);K.rotation.y=-Math.PI/2,K.position.set(e/2-.01,1.15/2,0),K.receiveShadow=!0,t.add(K);const W=new N(new ke(n,s),R);W.rotation.y=Math.PI/2,W.position.set(-e/2,s/2,0),W.receiveShadow=!0,t.add(W);const et=new N(new Ft(.14,2.1,2.4),f);et.position.set(-e/2+.06,1.9,2.4),t.add(et);const J=new N(new ke(2.15,1.85),new ut({color:1451066,emissive:2374494,emissiveIntensity:.7,roughness:.15}));J.rotation.y=Math.PI/2,J.position.set(-e/2+.14,1.9,2.4),t.add(J);const lt=new Gt;t.add(lt);const wt=7.4,It=-2.9,Pt=-1.95,_e=new N(new Ft(wt,1.06,.72),f);_e.position.set(It,.53,Pt),_e.castShadow=!0,_e.receiveShadow=!0,lt.add(_e);for(let H=0;H<6;H++){const rt=It-wt/2+.65+H*1.22,ft=new N(new Ft(1.02,.76,.04),g);ft.position.set(rt,.52,Pt+.37),lt.add(ft)}const Q=new N(new Ft(wt+.24,.09,.96),new ut({map:c,roughness:.22,metalness:.1}));Q.position.set(It,1.1,Pt+.06),Q.castShadow=!0,Q.receiveShadow=!0,lt.add(Q);const dt=new N(new Wt(.025,.025,wt,12),m);dt.rotation.z=Math.PI/2,dt.position.set(It,.18,Pt+.48),lt.add(dt),[-4.3,-1.55].forEach(H=>{const rt=new Gt;rt.position.set(H,1.15,Pt-.18);const ft=new N(new Wt(.06,.08,.44,14),_);ft.position.y=.22,rt.add(ft);const ht=new N(new Ft(.54,.1,.1),_);ht.position.y=.44,rt.add(ht);const ct=[13908012,15908396,2516408,2853454];for(let pt=0;pt<4;pt++){const $=-.2+pt*.135,Bt=new N(new Wt(.015,.015,.09,8),_);Bt.rotation.x=Math.PI/2.6,Bt.position.set($,.42,.08),rt.add(Bt);const $t=new N(new Wt(.018,.012,.18,8),new ut({color:ct[pt],roughness:.3}));$t.rotation.x=-.25,$t.position.set($,.56,.06),rt.add($t)}lt.add(rt)});const xt=new N(new Ft(7.6,.96,.68),g);xt.position.set(-3,.48,-4.02),xt.receiveShadow=!0,lt.add(xt);const kt=new N(new Ft(7.6,2,.22),f);kt.position.set(-3,1.96,-4.26),lt.add(kt);const pe=[14256683,3902538,13186347,5022681,15454584,9190300,15262936],qt=new Wt(.032,.038,.24,8),Re=pe.map(H=>new ut({color:H,emissive:H,emissiveIntensity:.16,roughness:.14,metalness:.12})),we=new Ft(7.2,.04,.24);for(let H=0;H<3;H++){const rt=1.18+H*.34,ft=new N(we,g);ft.position.set(-3,rt,-4.12),lt.add(ft);for(let ht=0;ht<22;ht++){const ct=-6.2+ht*.3+H%2*.08;if(H===2&&ct>-4.6&&ct<-1.4)continue;const pt=Re[(ht*3+H*5)%Re.length],$=new N(qt,pt);$.position.set(ct,rt+.14,-4.1),lt.add($)}}const D=new uf().load("./ice-and-fuel-logo.jpg");D.colorSpace=Ve,D.anisotropy=8;const Xe=new N(new Ft(2.95,1.9,.08),new ut({color:461069,roughness:.25,metalness:.3}));Xe.position.set(-2.95,2.52,-4.16),lt.add(Xe);const re=new N(new ke(2.8,1.85),new ut({map:D,emissiveMap:D,emissive:new ne(13629183),emissiveIntensity:1.45,roughness:.15}));re.position.set(-2.95,2.52,-4.11),lt.add(re);const ie=new kn(4638975,2.6,6.2,1.6);ie.position.set(-2.95,2.5,-3.55),lt.add(ie);const Ut=new N(new ke(1.75,1.25),new ut({map:D,emissiveMap:D,emissive:new ne(13629183),emissiveIntensity:1.5,roughness:.15}));Ut.rotation.y=Math.PI/2,Ut.position.set(-e/2+.17,1.95,2.4),t.add(Ut);const Se=new N(new Ft(7.8,.24,.24),f);Se.position.set(-2.9,3.25,Pt+.15),lt.add(Se);const Nt=[],E=[16728128,4368639,4581482,16765503,16736968],y=new me(.036,7,7);for(let H=0;H<28;H++){const rt=H/27,ft=-6.6+rt*7.4,ht=Math.sin(rt*6*Math.PI)*.09,ct=E[H%E.length],pt=new N(y,new ut({color:ct,emissive:ct,emissiveIntensity:2.2}));pt.position.set(ft,3.12-Math.abs(ht),Pt+.28),lt.add(pt),Nt.push({mesh:pt,phase:H*.65})}const X=x_(),it=y_(),st=new Wt(.012,.012,1.35,6),tt=new me(.24,16,12,0,Math.PI*2,0,Math.PI*.62),Lt=new Wt(.21,1.18,2.25,18,1,!0),gt=[];[-5.7,-3.9,-2.1,-.3].forEach(H=>{const rt=new N(st,x);rt.position.set(H,s-.68,Pt+.08),t.add(rt);const ft=new N(tt,new ut({color:16766062,emissive:16758840,emissiveIntensity:1.55,roughness:.28,side:mn}));ft.position.set(H,2.75,Pt+.08),t.add(ft);const ht=new tn({map:X,color:16764784,transparent:!0,opacity:.24,blending:Ui,depthWrite:!1,side:mn}),ct=new N(Lt,ht);ct.position.set(H,1.58,Pt+.08),t.add(ct);const pt=new kn(16758861,4.4,7.5,1.7);pt.position.set(H,2.55,Pt+.15),t.add(pt),gt.push({light:pt,baseIntensity:4.4,dome:ft,hazeMat:ht})});const se=120,at=new Float32Array(se*3),Et=new Float32Array(se*3),Ot=new Float32Array(se*3),Ht=new ne;for(let H=0;H<se;H++){const rt=(Math.random()-.5)*13.6,ft=.45+Math.random()*3.1,ht=-3.6+Math.random()*7.2;at[H*3]=rt,at[H*3+1]=ft,at[H*3+2]=ht,Ot[H*3]=Math.random()*Math.PI*2,Ot[H*3+1]=.055+Math.random()*.09,Ot[H*3+2]=rt,rt>-4.6&&rt<-1.2&&ht<-2.2&&Math.random()<.45?Ht.setHex(10281727):Ht.setHSL(.095+Math.random()*.035,.88,.68+Math.random()*.18),Et[H*3]=Ht.r,Et[H*3+1]=Ht.g,Et[H*3+2]=Ht.b}const Tt=new en;Tt.setAttribute("position",new wn(at,3)),Tt.setAttribute("color",new wn(Et,3));const oe=new Uh({size:.095,map:it,vertexColors:!0,transparent:!0,opacity:.55,blending:Ui,depthWrite:!1,sizeAttenuation:!0}),Qt=new Vd(Tt,oe);t.add(Qt);const jt=[];[-5.8,-4.6,-3.3,-2.1,-.7,.3].forEach((H,rt)=>{const ft=new Gt;ft.position.set(H,0,Pt+.92);const ht=new N(new Wt(.05,.24,.68,12),x);ht.position.y=.34,ft.add(ht);const ct=new N(new Fi(.18,.015,8,16),_);ct.rotation.x=Math.PI/2,ct.position.y=.24,ft.add(ct);const pt=new N(new Wt(.22,.21,.09,14),p);pt.position.y=.72,pt.castShadow=!0,ft.add(pt),t.add(ft),jt.push({mesh:ft,originPos:ft.position.clone(),originRot:ft.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.32,mass:1.6,kind:"furniture",floorY:0})});const vt=new ut({color:16037436,emissive:7029504,emissiveIntensity:.22,roughness:.12,metalness:.1}),j=new ut({color:16775398,roughness:.85}),G=new Wt(.052,.038,.18,10),Z=new Wt(.054,.052,.035,10),nt=new Wt(.036,.036,.17,10),_t=new Wt(.014,.034,.11,8),Xt=new Wt(.0375,.0375,.072,10),te=new Wt(.016,.016,.014,8),Kt=new ut({color:9391384,emissive:4530693,emissiveIntensity:.35,roughness:.14,metalness:.18}),Ie=new ut({color:2521658,emissive:998170,emissiveIntensity:.35,roughness:.14,metalness:.18}),qe=new ut({color:16183003,roughness:.72}),_n=new ut({color:14264376,roughness:.28,metalness:.78});function oi(H,rt,ft,ht=!1){const ct=new Gt;ct.position.set(H,rt,ft);const pt=ht?Ie:Kt,$=new N(nt,pt);$.position.y=.085,$.castShadow=!0,ct.add($);const Bt=new N(_t,pt);Bt.position.y=.215,ct.add(Bt);const $t=new N(Xt,qe);$t.position.y=.09,ct.add($t);const he=new N(te,_n);return he.position.y=.275,ct.add(he),t.add(ct),jt.push({mesh:ct,originPos:ct.position.clone(),originRot:ct.rotation.clone(),vel:new w,angVel:new w,knocked:!1,shattered:!1,radius:.16,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:ht?3717206:13204264,floorY:.08}),ct}[[-4.85,1.15,Pt+.34,!1],[-3.15,1.15,Pt+.36,!0],[-1.75,1.15,Pt+.32,!1],[-.25,1.15,Pt+.34,!0],[4.42,.79,-2.92,!1],[3.88,.79,-3.12,!0],[4.35,.79,1.32,!1],[5.05,.79,1.05,!0]].forEach(([H,rt,ft,ht])=>oi(H,rt,ft,ht));const Sn=b_(),Ms=new Wt(.068,.068,.008,12),Ys=new ut({map:Sn,roughness:.85}),$s=T_(),ki=new ut({color:12066338,roughness:.48}),Ks=new ut({map:$s,roughness:.82}),zi=new ut({color:11877396,emissive:3017474,emissiveIntensity:.22,roughness:.22,metalness:.08}),Zs=new ut({color:16184298,roughness:.3}),Js=new ut({color:16776693,roughness:.45}),js=new Wt(.155,.125,.065,12),Qo=new dn(.024,.055,4,6),ta=new Wt(.032,.025,.034,8),ea=new Oi(.028,8);function Ss(H,rt,ft){const ht=new N(Ms,Ys);return ht.position.set(H,rt,ft),ht.rotation.y=Math.random()*Math.PI*2,t.add(ht),jt.push({mesh:ht,originPos:ht.position.clone(),originRot:ht.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.09,mass:.18,kind:"small",isGlass:!1,floorY:.01}),ht}function na(H,rt,ft,ht=0){const ct=new Gt;ct.position.set(H,rt,ft),ct.rotation.y=ht;const pt=new N(js,ki);pt.scale.set(1.25,1,.82),pt.position.y=.032,pt.castShadow=!0,ct.add(pt);const $=new N(js,Ks);$.scale.set(1.16,.82,.74),$.position.y=.046,ct.add($),[[-.07,.072,-.02,.4,.8,1.2],[.01,.08,-.03,-.5,.2,1.4],[.07,.072,.01,.3,-.6,1.15],[-.04,.078,.04,-.2,1.1,1.35],[.03,.086,.035,.6,-.9,1.05],[-.01,.098,0,.15,.45,1.48]].forEach(([De,Be,bn,Ll,gu,_u])=>{const ha=new N(Qo,zi);ha.position.set(De,Be,bn),ha.rotation.set(Ll,gu,_u),ct.add(ha)});const $t=new N(ta,Zs);$t.position.set(.115,.068,-.035),ct.add($t);const he=new N(ea,Js);return he.rotation.x=-Math.PI/2,he.position.set(.115,.086,-.035),ct.add(he),t.add(ct),jt.push({mesh:ct,originPos:ct.position.clone(),originRot:ct.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.2,mass:.45,kind:"small",isGlass:!1,floorY:.05}),ct}function S(H,rt,ft,ht=!1){const ct=new Gt;ct.position.set(H,rt,ft);const pt=new N(G,ht?new ut({color:16765517,emissive:16755224,emissiveIntensity:1.4,roughness:.12}):vt);pt.position.y=.09,ct.add(pt);const $=new N(Z,j);return $.position.y=.19,ct.add($),t.add(ct),ct}[-5.2,-3.6,-2.5,-.9,.1].forEach((H,rt)=>{const ft=S(H,1.15,Pt+.22,!1);jt.push({mesh:ft,originPos:ft.position.clone(),originRot:ft.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.16,mass:.4,kind:"small",isGlass:!0,floorY:.08}),rt%2===0&&Ss(H+.16,1.15,Pt+.34)});const k=S(-2.9,1.15,Pt+.34,!0),Y=new kn(16758835,2.2,2.5);Y.position.set(0,.35,0),k.add(Y);const V=new Gt;V.position.set(1.22,0,-1.62),V.rotation.set(.24,.3,-.18);const z=new ut({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38,metalness:.05}),ot=new ut({color:1776415,roughness:.85}),St=new ut({color:13116452,roughness:.4}),At=new N(new Wt(.044,.022,.72,12),z);At.position.y=.68,At.castShadow=!0,V.add(At);const Rt=new N(new me(.044,12,8),z);Rt.position.y=1.04,V.add(Rt);const Yt=new N(new Wt(.031,.029,.06,12),St);Yt.position.y=.56,V.add(Yt);const Zt=new N(new Wt(.022,.019,.32,10),ot);Zt.position.y=.17,V.add(Zt);const zt=new N(new Wt(.03,.028,.03,10),ot);zt.position.y=.015,V.add(zt);const fe=new kn(16764756,1.8,2.4);fe.position.set(0,.65,.18),V.add(fe),t.add(V);const ve=Gc("hockey"),Fe=Gc("baseball"),Oe=[ve,Fe];function xe(H){for(const rt of Oe)rt.update(H)}const Vt=new tn({color:3997550}),Ye=new me(.014,6,6);function ye(H,rt,ft,ht,ct,pt=1){const $=new Gt;$.position.set(H,rt,ft),$.rotation.y=ht;const Bt=new N(new Ft(1.5*pt,.88*pt,.08),x);$.add(Bt);const $t=new N(new ke(1.4*pt,.78*pt),new ut({map:ct,emissiveMap:ct,emissive:16777215,emissiveIntensity:.78,roughness:.16}));$t.position.z=.045,$.add($t);const he=new N(Ye,Vt);return he.position.set(.64*pt,-.41*pt,.046),$.add(he),t.add($),$}ye(-5.5,3.05,-4.25,.12,ve.texture,1),ye(-.4,3.05,-4.25,-.1,Fe.texture,1),ye(4.4,2.55,-4.3,-.06,ve.texture,1.15);function ln(H,rt,ft,ht,ct,pt,$,Bt,$t){const he=g_(ct,pt,$,Bt),De=new N(new Ft(1.35,.68,.06),new ut({map:he,emissiveMap:he,emissive:16777215,emissiveIntensity:1.35,roughness:.2}));De.position.set(H,rt,ft),De.rotation.y=ht,t.add(De);const Be=new kn($t,1.9,4.6,1.6);return Be.position.set(H,rt,ft),Be.translateZ(.35),t.add(Be),{sign:De,glow:Be}}ln(-6.6,2.8,-4.3,0,"Yuengling","TRADITIONAL LAGER","#ff5436","#ffd24c",16736819),ln(2.3,2.75,-4.32,0,"Leinenkugel's","CHIPPEWA FALLS","#ff64c4","#4cd6ff",16735928),ln(7.42,2.65,-1.6,-Math.PI/2,"SOL","CERVEZA · KIRKWOOD","#ffe047","#ff5436",16762419);const Wn=M_(),nn=new ut({map:Wn,emissiveMap:Wn,emissive:new ne(16750694),emissiveIntensity:1.65,roughness:.18}),ai=new N(new Ft(1.38,.58,.07),nn);ai.position.set(6.32,3.05,-4.32),t.add(ai);const Le=new tn({map:it,color:16731179,transparent:!0,opacity:.42,blending:Ui,depthWrite:!1}),cn=new N(new ke(2.35,1.35),Le);cn.position.set(6.32,3.05,-4.37),t.add(cn);const pn=new ke(1.18,.48),Qe={cardinals:Wa("cardinals"),blues:Wa("blues"),kirkwood:Wa("kirkwood")};function He(H,rt,ft,ht,ct,pt){const $=new N(pn,new ut({map:Qe[pt],transparent:!0,alphaTest:.15,roughness:.85}));return $.position.set(H,rt,ft),$.rotation.y=ht,$.rotation.z=ct,t.add($),$}He(2.3,3.55,-4.37,0,-.05,"cardinals"),He(4.4,3.48,-4.37,0,.04,"blues"),He(7.46,3.22,.85,-Math.PI/2,-.06,"cardinals"),He(7.46,3.08,2.55,-Math.PI/2,.05,"blues"),He(-7.46,3.35,.55,Math.PI/2,.04,"kirkwood"),He(-7.46,3.45,2.4,Math.PI/2,-.05,"cardinals");const bs=new Ft(.76,.94,.045),Xn=new ke(.72,.9);function Ts(H,rt,ft,ht,ct,pt=1){const $=new Gt;$.position.set(H,rt,ft),$.rotation.y=ht,$.scale.setScalar(pt);const Bt=new N(bs,f);$.add(Bt);const $t=S_(ct),he=new N(Xn,new ut({map:$t,roughness:.42,metalness:.05}));return he.position.z=.025,$.add(he),t.add($),$}Ts(2.3,1.78,-4.35,0,"busch",.92),Ts(7.45,2.24,-3.12,-Math.PI/2,"hockey_jersey",1.05),Ts(7.45,1.88,-.42,-Math.PI/2,"wing_night",.9),Ts(-7.45,2.48,.55,Math.PI/2,"kirkwood_train",.95),Ts(-7.45,2.42,-1.15,Math.PI/2,"busch",.88);const au=v_(),ia=new N(new Ft(1.65,1.08,.06),new ut({map:au,roughness:.85}));ia.position.set(7.44,2.15,.85),ia.rotation.y=-Math.PI/2,t.add(ia);const ru=w_(),sa=new N(new Ft(.86,.86,.06),f);sa.position.set(7.44,1.95,2.55),sa.rotation.y=-Math.PI/2,t.add(sa);const oa=new N(new Wt(.32,.32,.04,24),new ut({map:ru,roughness:.7}));oa.rotation.z=Math.PI/2,oa.position.set(7.39,1.95,2.55),t.add(oa);const An=new Gt;An.position.set(6.65,0,-3.55),An.rotation.y=-.58,An.rotation.x=-.09;const lu=__(),_l=new dn(.28,1.55,8,16);_l.scale(1,1,.16);const aa=new N(_l,new ut({color:16038948,roughness:.28,metalness:.08}));aa.position.y=1.08,aa.castShadow=!0,An.add(aa);const vl=new N(new ke(.5,1.72),new ut({map:lu,roughness:.24,metalness:.06}));vl.position.set(0,1.08,.048),An.add(vl),t.add(An),jt.push({mesh:An,originPos:An.position.clone(),originRot:An.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.35,mass:1.4,kind:"furniture",floorY:.06});const xl=[{minX:-6.7,maxX:.9,minZ:-4.4,maxZ:-1.35},{minX:3.3,maxX:5,minZ:-4.4,maxZ:-3.55}];function yl(H,rt,ft=!0){const ht=new Gt;ht.position.set(H,0,rt);const ct=new N(new Wt(.06,.08,.74,10),x);ct.position.y=.37,ht.add(ct);const pt=new N(new Ft(.62,.05,.62),x);pt.position.y=.025,ht.add(pt);const $=new N(new Ft(1.38,.06,.96),new ut({map:ft?u:d,roughness:.34,metalness:.06}));$.position.y=.76,$.castShadow=!0,$.receiveShadow=!0,ht.add($);const Bt=new N(new Wt(.032,.036,.19,8),new ut({color:13378082,roughness:.35}));Bt.position.set(H-.18,.89,rt-.18),t.add(Bt);const $t=new N(new Wt(.032,.036,.19,8),new ut({color:15120418,roughness:.35}));$t.position.set(H-.07,.89,rt-.22),t.add($t);const he=new N(new Ft(.11,.15,.09),_);he.position.set(H+.12,.86,rt-.2),t.add(he);const De=S(H+.34,.795,rt+.14,!1);return Ss(H+.34,.793,rt+.14),Ss(H-.36,.793,rt+.22),na(H-.22,.79,rt+.12,ft?.22:-.35),[{mesh:Bt,isGlass:!1},{mesh:$t,isGlass:!1},{mesh:he,isGlass:!1},{mesh:De,isGlass:!0}].forEach(({mesh:Be,isGlass:bn})=>{jt.push({mesh:Be,originPos:Be.position.clone(),originRot:Be.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.15,mass:.3,kind:"small",isGlass:bn,floorY:.08})}),t.add(ht),jt.push({mesh:ht,originPos:ht.position.clone(),originRot:ht.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.72,mass:4.2,kind:"table",floorY:0}),ht}function Qs(H,rt,ft){const ht=new Gt;ht.position.set(H,0,rt),ht.rotation.y=ft;const ct=new N(new Ft(.52,.09,.5),p);ct.position.y=.46,ct.castShadow=!0,ht.add(ct);const pt=new N(new Ft(.52,.46,.09),p);pt.position.set(0,.72,-.22),pt.castShadow=!0,ht.add(pt);for(const $ of[-.21,.21])for(const Bt of[-.2,.2]){const $t=new N(new Wt(.018,.018,.45,6),x);$t.position.set($,.225,Bt),ht.add($t)}return t.add(ht),jt.push({mesh:ht,originPos:ht.position.clone(),originRot:ht.rotation.clone(),vel:new w,angVel:new w,knocked:!1,radius:.34,mass:1.5,kind:"furniture",floorY:0}),ht}const Ml=new N(new Ft(1.7,.52,.64),p);Ml.position.set(4.15,.26,-3.9),t.add(Ml);const Sl=new N(new Ft(1.7,.62,.14),p);Sl.position.set(4.15,.78,-4.18),t.add(Sl),yl(4.15,-3.05,!0),Qs(3.6,-2.25,Math.PI),Qs(4.7,-2.25,Math.PI);const ra=yl(4.7,1.2,!1);Qs(4.7,2.05,Math.PI),Qs(5.85,1.2,-Math.PI/2);const ri=new Gt;ri.position.set(-6.88,0,.55),ri.rotation.y=Math.PI/2;const la=new N(new Ft(.95,1.55,.58),f);la.position.y=.78,la.castShadow=!0,ri.add(la);const bl=new N(new Fi(.42,.055,10,20,Math.PI),new ut({color:16754219,emissive:16743196,emissiveIntensity:2}));bl.position.set(0,1.32,.29),ri.add(bl);const Tl=new N(new ke(.68,.62),new ut({color:4114687,emissive:2001125,emissiveIntensity:1.2}));Tl.position.set(0,1.04,.3),ri.add(Tl);const wl=new kn(16747566,2.4,4.5,1.6);wl.position.set(0,1.2,.55),ri.add(wl),t.add(ri),xl.push({minX:-7.5,maxX:-6.4,minZ:-.05,maxZ:1.15});const El=[];[[3.8,-1.6],[4.4,1.7]].forEach(([H,rt])=>{const ft=new Gt;ft.position.set(H,s-.35,rt);const ht=new N(new Wt(.03,.03,.35,8),m);ht.position.y=.17,ft.add(ht);const ct=new N(new Wt(.14,.12,.1,12),m);ft.add(ct);const pt=new Gt;for(let $t=0;$t<4;$t++){const he=new N(new Ft(.95,.02,.16),f);he.position.x=.52;const De=new Gt;De.rotation.y=$t*Math.PI/2,De.add(he),pt.add(De)}ft.add(pt);const $=new N(new me(.11,10,10),new ut({color:16770216,emissive:16762467,emissiveIntensity:1.8}));$.position.y=-.1,ft.add($);const Bt=new kn(16760422,4.8,9.5,1.5);Bt.position.y=-.25,ft.add(Bt),t.add(ft),El.push({blades:pt,light:Bt,baseIntensity:4.8})});const Al=new df(16766888,2497052,.85);t.add(Al);const Bn=new mf(16766110,1.35);Bn.position.set(-1.5,6.2,4.8),Bn.castShadow=!0,Bn.shadow.mapSize.set(2048,2048),Bn.shadow.camera.left=-8.5,Bn.shadow.camera.right=8.5,Bn.shadow.camera.top=6.5,Bn.shadow.camera.bottom=-6.5,Bn.shadow.bias=-8e-4,t.add(Bn);const Cl=new kn(11024639,1.6,5.5,1.6);Cl.position.set(6.4,3.1,-3.5),t.add(Cl);const Rl=[{id:"bar_counter",label:"BAR SLIDE",pos:new w(-2.9,1.25,-1.25),triggerRadius:2.3,damage:42,tabBonus:15,verb:"slammed down the oak bar!"},{id:"draft_taps",label:"BEER TAPS",pos:new w(-4.3,1.4,-1.25),triggerRadius:2.1,damage:46,tabBonus:20,verb:"doused in Busch Light foam!"},{id:"surfboard",label:"SOL SURFBOARD",pos:new w(6.1,1.25,-2.9),triggerRadius:2.5,damage:50,tabBonus:25,verb:"smacked with the Sol surfboard!",prop:An},{id:"dining_table",label:"TABLE SLAM",pos:new w(4.55,1,1.15),triggerRadius:2.35,damage:45,tabBonus:20,verb:"power-slammed through the booth table!",prop:ra},{id:"jukebox",label:"JUKEBOX SMASH",pos:new w(-6.1,1.2,.55),triggerRadius:2.25,damage:44,tabBonus:20,verb:"headbutted into the jukebox!",prop:ri}];function cu(H,rt,ft=1){xe(rt),El.forEach(($,Bt)=>{$.blades.rotation.y+=H*(Bt===0?1.8:-1.5),$.light.intensity=$.baseIntensity*ft}),gt.forEach(($,Bt)=>{const $t=.96+Math.sin(rt*2.5+Bt*1.3)*.04;$.light.intensity=$.baseIntensity*ft*$t,$.dome.material.emissiveIntensity=1.55*ft,$.hazeMat&&($.hazeMat.opacity=.24*ft*$t)}),Nt.forEach($=>{const Bt=1.3+Math.sin(rt*4.2+$.phase)*.9;$.mesh.material.emissiveIntensity=Bt*ft});const ht=.92+Math.sin(rt*6.5)*.05+(Math.sin(rt*29)>.96?-.14:0);nn.emissiveIntensity=1.65*Math.max(.35,ft)*ht,Le.opacity=.42*Math.max(.3,ft)*ht;const ct=Tt.attributes.position.array;for(let $=0;$<se;$++){const Bt=$*3,$t=Ot[Bt],he=Ot[Bt+1],De=Ot[Bt+2];let Be=ct[Bt+1]+he*H;Be>3.65&&(Be=.45),ct[Bt+1]=Be,ct[Bt]=De+Math.sin(rt*.65+$t)*.22}Tt.attributes.position.needsUpdate=!0,oe.opacity=.52*Math.max(.15,ft),Bn.intensity=1.35*ft,Al.intensity=.85*Math.max(.18,ft),k.visible&&(k.position.y=1.15+Math.sin(rt*3.8)*.04,k.rotation.y+=H*1.4),V.visible&&(fe.intensity=1.4+Math.sin(rt*4.5)*.65);for(const $ of jt)if($.knocked)if($.kind==="table"){$.mesh.position.x+=$.vel.x*H,$.mesh.position.z+=$.vel.z*H,$.mesh.rotation.y+=$.angVel.y*H,$.mesh.rotation.x=Jt.lerp($.mesh.rotation.x,0,Math.min(1,H*8)),$.mesh.rotation.z=Jt.lerp($.mesh.rotation.z,0,Math.min(1,H*8));const Bt=Math.pow(.025,H);$.vel.multiplyScalar(Bt),$.angVel.multiplyScalar(Bt),$.mesh.position.x=Jt.clamp($.mesh.position.x,-6.4,6.6),$.mesh.position.z=Jt.clamp($.mesh.position.z,-3.15,3.5),$.mesh.position.x<1.35&&$.mesh.position.z<-.7&&($.mesh.position.z=-.7,$.vel.z=Math.abs($.vel.z)*.4),$.vel.lengthSq()<.002&&Math.abs($.angVel.y)<.01&&($.vel.set(0,0,0),$.angVel.set(0,0,0),$.knocked=!1)}else{$.vel.y-=13.5*H,$.mesh.position.addScaledVector($.vel,H),$.mesh.rotation.x+=$.angVel.x*H,$.mesh.rotation.y+=$.angVel.y*H,$.mesh.rotation.z+=$.angVel.z*H;const Bt=$.floorY??.08;if($.mesh.position.y<Bt){if($.mesh.position.y=Bt,$.isGlass&&!$.shattered&&Math.abs($.vel.y)>2.1){Pl($);continue}$.vel.y*=-.25;const $t=Math.pow(.06,H);$.vel.x*=$t,$.vel.z*=$t,$.angVel.multiplyScalar(Math.pow(.05,H))}$.mesh.position.x=Jt.clamp($.mesh.position.x,-7.1,7.1),$.mesh.position.z=Jt.clamp($.mesh.position.z,-3.9,3.9),$.kind==="furniture"&&$.mesh.position.x<1&&$.mesh.position.z<-1.15&&($.mesh.position.z=-1.15,$.vel.z=Math.abs($.vel.z)*.35)}const pt=Rl.find($=>$.id==="dining_table");pt&&pt.pos.set(ra.position.x,1,ra.position.z)}let ca=null;function Pl(H){!H||H.shattered||(H.shattered=!0,H.knocked=!1,H.mesh.visible=!1,ca&&ca(H.mesh.position.clone().add(new w(0,.12,0)),H.glassTint||16041038))}function hu(H,rt=2.05){let ft=null,ht=rt;for(const ct of jt){if(!ct.isBottle||ct.shattered||!ct.mesh.visible)continue;const pt=Math.hypot(ct.mesh.position.x-H.x,ct.mesh.position.z-H.z);pt<ht&&(ht=pt,ft=ct)}return ft}function uu(H){return!H||H.shattered?!1:(H.shattered=!0,H.knocked=!1,H.mesh.visible=!1,!0)}function ws(H,rt,ft,ht,ct=!0){if(H.shattered)return;H.knocked=!0;const pt=1/Math.max(.4,H.mass||1);if(H.kind==="table"){const $=Math.min(7.5,ht*pt*2.2);H.vel.x+=rt*$,H.vel.z+=ft*$,H.angVel.y+=(Math.random()-.5)*$*.85,H.mesh.rotation.x+=ft*.08,H.mesh.rotation.z-=rt*.08;for(const Bt of jt)Bt.kind==="small"&&!Bt.knocked&&Math.hypot(Bt.mesh.position.x-H.mesh.position.x,Bt.mesh.position.z-H.mesh.position.z)<.95&&ws(Bt,rt+(Math.random()-.5)*.5,ft+(Math.random()-.5)*.5,ht*.75,!0)}else if(H.kind==="furniture"){const $=Math.min(8.5,ht*pt*1.45);H.vel.x+=rt*$,H.vel.z+=ft*$,ct?(H.vel.y=Math.max(H.vel.y,1.6+Math.random()*1.6),H.angVel.set((Math.random()-.5)*6.5,(Math.random()-.5)*5,(Math.random()-.5)*6.5)):H.angVel.y+=(Math.random()-.5)*3.5}else{const $=Math.min(9.5,ht*1.2+1.8);H.vel.set(rt*$,2.2+Math.random()*2.5,ft*$),H.angVel.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10)}}function du(H,rt,ft=4.5){let ht=!1,ct=!1;for(const pt of jt){const $=Math.hypot(pt.mesh.position.x-H.x,pt.mesh.position.z-H.z);if($<rt+(pt.radius||0)){const Bt=pt.mesh.position.x-H.x,$t=pt.mesh.position.z-H.z,he=Math.hypot(Bt,$t)||1,De=(1-Math.min(1,$/(rt+.5)))*ft+1.4;ws(pt,Bt/he,$t/he,De,!0),pt.isGlass?ht=!0:ct=!0}}return ht||ct}function fu(H,rt,ft,ht,ct=5.5,pt=!1){let $=!1,Bt=!1,$t=!1;for(const he of jt){if(he.shattered||!he.mesh.visible)continue;const De=he.mesh.position.x-H.x,Be=he.mesh.position.z-H.z,bn=Math.hypot(De,Be);if(bn<=ht+(he.radius||.2)&&((De*rt+Be*ft)/Math.max(.001,bn)>.1||bn<.85)){if(he.isGlass){Pl(he),$=!0,Bt=!0;continue}ws(he,rt,ft,pt?ct*1.45:ct,!0),$=!0,$t=!0}}return{hitSomething:$,hitGlass:Bt,hitWood:$t}}function pu(H,rt,ft,ht=!1){const ct=Math.hypot(rt.x,rt.z);if(!(ct<.45))for(const pt of jt){if(pt.kind==="small")continue;const $=pt.mesh.position.x-H.x,Bt=pt.mesh.position.z-H.z,$t=Math.hypot($,Bt),he=ft+pt.radius;if($t>.001&&$t<he){const De=$/$t,Be=Bt/$t,bn=he-$t;pt.kind==="table"?(pt.knocked=!0,pt.mesh.position.x+=De*bn*.42,pt.mesh.position.z+=Be*bn*.42,pt.vel.x+=De*(ht?ct*.85:ct*.35),pt.vel.z+=Be*(ht?ct*.85:ct*.35),pt.angVel.y+=(Math.random()-.5)*(ht?1.8:.4),H.x-=De*bn*.58,H.z-=Be*bn*.58,ht&&ws(pt,De,Be,4,!0)):ws(pt,De,Be,ht?ct*.95:ct*.38,ht||ct>5)}}}function mu(){for(const H of jt)H.knocked=!1,H.shattered=!1,H.mesh.visible=!0,H.mesh.position.copy(H.originPos),H.originRot?H.mesh.rotation.copy(H.originRot):H.mesh.rotation.set(0,0,0),H.vel.set(0,0,0),H.angVel.set(0,0,0);k.visible=!0,V.visible=!0}return{root:t,bounds:{minX:-6.95,maxX:6.95,minZ:-3.7,maxZ:3.75},colliders:xl,hotspots:Rl,pickupPint:k,pickupBat:V,surfboardGroup:An,update:cu,knockPropsNear:du,hitPropsInArc:fu,pushPropsWithMover:pu,findNearestBottle:hu,takeBottle:uu,setOnGlassShatter:H=>{ca=H},resetProps:mu}}function Xa(i,t=!1){const e=i.attributes.position,n=new w;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s),n.x*=.9,n.y*=1.14,n.z*=1.02;const o=n.x,a=n.y,r=n.z;if(a<.02){const l=Math.min(1,(-a+.02)/.19),h=1-l*l*.28;n.x*=h;const c=Math.exp(-Math.pow((a+.075)/.04,2))*Math.exp(-Math.pow((Math.abs(o)-.1)/.04,2));if(n.x+=Math.sign(o)*c*.012,r>.02){const u=Math.exp(-Math.pow((a+.145)/.045,2))*Math.exp(-Math.pow(o/.065,2));n.z+=u*.028,n.y-=u*.012}}if(a>.02&&a<.13){const l=Math.exp(-Math.pow((Math.abs(o)-.13)/.035,2))*Math.exp(-Math.pow((a-.06)/.05,2));n.x-=Math.sign(o)*l*.012}if(r>.03){const l=Math.exp(-Math.pow((a-.052)/.022,2))*Math.exp(-Math.pow(o/.11,2));n.z+=l*.014;const h=Math.exp(-Math.pow((o+.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2)),c=Math.exp(-Math.pow((o-.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2));n.z-=(h+c)*.015;const u=Math.exp(-Math.pow((o+.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2)),d=Math.exp(-Math.pow((o-.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2));n.z+=(u+d)*.015,n.x+=(d-u)*.01;const f=Math.exp(-Math.pow(o/.024,2))*Math.exp(-Math.pow((a+.008)/.038,2)),g=Math.exp(-Math.pow(o/.026,2))*Math.exp(-Math.pow((a+.042)/.022,2));n.z+=f*.024+g*.034;const _=Math.exp(-Math.pow(o/.044,2))*Math.exp(-Math.pow((a+.092)/.018,2));n.z+=_*.014}if(r<-.02&&a>-.02){const l=Math.exp(-Math.pow((a-.03)/.1,2));n.z-=l*.016}t&&n.multiplyScalar(1.012),e.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i}let wo=null;function O_(){if(wo)return wo;const i=new Wt(.215,.168,.5,14);i.scale(1.06,1,.64);const t=new Wt(.178,.184,.065,14);t.scale(1.07,1,.66);const e=Xa(new me(.165,34,26),!1),n=Xa(new me(.165,30,22,Math.PI*.17,Math.PI*.66,Math.PI*.21,Math.PI*.66),!0),s=Xa(new me(.17,22,16,Math.PI*.08,Math.PI*.84,Math.PI*.58,Math.PI*.42),!1);return s.scale(1.03,1.04,1.06),wo={shadow:new Oi(.42,18),pelvis:new Wt(.165,.17,.16,12),belt:new Wt(.17,.17,.05,12),beltBuckle:new Ft(.068,.052,.025),chest:i,hem:t,shoulderCap:new me(.086,10,10),shoulderGlint:new me(.112,10,8),collar:new Fi(.082,.021,8,16),lapel:new Ft(.056,.065,.018),placket:new Ft(.028,.17,.014),zipperPull:new Ft(.014,.024,.014),pocket:new Ft(.068,.072,.012),neck:new Wt(.06,.072,.12,12),skull:e,face:n,ear:new me(.035,10,10),beardShell:s,star:new ps(.038,0),sweatDrop:new Wo(.016,.044,6),upperArm:new dn(.058,.22,6,10),sleeveCuff:new Wt(.064,.062,.038,10),elbowJoint:new me(.053,8,8),foreArm:new dn(.048,.2,6,10),fist:new me(.056,10,10),thumb:new dn(.018,.032,4,6),windupAura:new me(.115,10,8),thigh:new dn(.076,.3,6,10),kneeJoint:new me(.068,8,8),shin:new dn(.062,.28,6,10),ankleCuff:new Wt(.068,.066,.042,10),shoeSole:new Ft(.122,.03,.248),shoeUpper:new Ft(.112,.064,.21),shoeToe:new me(.056,8,8),shoeHeel:new Ft(.116,.036,.055)},wo}class F_{constructor(t,e){this.profile={...t},this.scene=e,this.maxHp=t.maxHp||100,this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this.cheerTimer=0,this.position=new w,this.velocity=new w,this.facingAngle=0,this.targetFacing=0,this.walkPhase=Math.random()*Math.PI*2,this.idlePhase=Math.random()*Math.PI*2,this.radius=.42,this.root=new Gt,this.hips=new Gt,this.hips.position.y=.92,this.root.add(this.hips),this.materials={},this._buildRig(),this.applyProfile(this.profile),e.add(this.root)}_buildRig(){const t=O_(),e=new ut({color:15120534,roughness:.62}),n=new ut({color:2972219,roughness:.78}),s=new ut({color:2113321,roughness:.8}),o=new ut({color:3883080,roughness:.82}),a=new ut({color:14275783,roughness:.68}),r=new ut({color:15592160,roughness:.84}),l=new ut({color:13216092,roughness:.3,metalness:.78}),h=new ut({color:13686494,roughness:.24,metalness:.85}),c=new ut({color:2760474,roughness:.78}),u=new ut({color:3875862,roughness:.88}),d=new ut({color:1909032,roughness:.75}),f=new ut({roughness:.56,metalness:.02}),g=new tn({color:16734754,transparent:!0,opacity:0,blending:Ui,depthWrite:!1});this.materials={skinMat:e,shirtMat:n,trimMat:s,pantsMat:o,shoeMat:a,soleMat:r,hairMat:c,beardMat:u,hatMat:d,faceMat:f,windupMat:g};const _=new N(t.shadow,new tn({color:0,transparent:!0,opacity:.42,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.012,this.root.add(_),this.shadowDisc=_;const m=new N(t.pelvis,o);m.scale.set(1.12,1,.7),m.castShadow=!0,this.hips.add(m);const p=new N(t.belt,new ut({color:1971986,roughness:.5}));p.scale.set(1.14,1,.72),p.position.y=.06,this.hips.add(p);const x=new N(t.beltBuckle,l);x.position.set(0,.06,.125),this.hips.add(x),this.torso=new Gt,this.torso.position.y=.08,this.hips.add(this.torso),this.chestMesh=new N(t.chest,n),this.chestMesh.position.y=.27,this.chestMesh.castShadow=!0,this.chestMesh.receiveShadow=!0,this.torso.add(this.chestMesh),this.bellyMesh=new N(new me(.245,16,14),n),this.bellyMesh.scale.set(1.06,.92,.98),this.bellyMesh.position.set(0,.16,.085),this.bellyMesh.castShadow=!0,this.bellyMesh.visible=!1,this.torso.add(this.bellyMesh),this.shirtHem=new N(t.hem,s),this.shirtHem.position.y=.045,this.torso.add(this.shirtHem),this.shoulderCaps=[],this.shoulderGlints=[];for(const G of[-1,1]){const Z=new N(t.shoulderCap,n);Z.position.set(G*.22,.46,0),Z.castShadow=!0,this.torso.add(Z),this.shoulderCaps.push(Z);const nt=new N(t.shoulderGlint,g);nt.position.set(G*.22,.46,.02),nt.visible=!1,this.torso.add(nt),this.shoulderGlints.push(nt)}const b=new N(t.collar,s);b.rotation.x=Math.PI/2+.15,b.position.set(0,.51,.01),this.torso.add(b),this.shirtDetailsGroup=new Gt;for(const G of[-1,1]){const Z=new N(t.lapel,s);Z.position.set(G*.056,.478,.118),Z.rotation.set(.22,G*-.25,G*-.38),this.shirtDetailsGroup.add(Z)}const v=new N(t.placket,s);v.position.set(0,.405,.136),this.shirtDetailsGroup.add(v);const P=new N(t.zipperPull,h);P.position.set(0,.445,.144),this.shirtDetailsGroup.add(P);const A=new N(t.pocket,s);A.position.set(.088,.365,.132),A.rotation.y=.26,this.shirtDetailsGroup.add(A),this.torso.add(this.shirtDetailsGroup);const R=new N(t.neck,e);R.position.y=.56,this.torso.add(R),this.headGroup=new Gt,this.headGroup.position.y=.71,this.torso.add(this.headGroup);const U=new N(t.skull,e);U.castShadow=!0,this.headGroup.add(U);const T=new N(t.face,f);this.headGroup.add(T),this.faceMesh=T;for(const G of[-1,1]){const Z=new N(t.ear,e);Z.scale.set(.45,1.2,.72),Z.position.set(G*.148,-.005,-.008),this.headGroup.add(Z)}this.beardGroup=new Gt,this.headGroup.add(this.beardGroup);const M=new N(t.beardShell,u);M.position.set(0,-.012,.006),M.castShadow=!0,this.beardGroup.add(M);const I=new N(new me(.085,14,12),u);I.scale.set(1.18,.92,.96),I.position.set(0,-.145,.085),this.beardGroup.add(I);for(const G of[-1,1]){const Z=new N(new me(.068,12,10),u);Z.scale.set(.75,1.15,1.05),Z.position.set(G*.088,-.095,.072),this.beardGroup.add(Z);const nt=new N(new dn(.024,.08,6,8),u);nt.position.set(G*.132,-.01,.04),nt.rotation.z=G*.14,this.beardGroup.add(nt)}const F=new N(new dn(.02,.062,6,10),u);F.rotation.z=Math.PI/2,F.position.set(0,-.074,.155),this.beardGroup.add(F),this.chinstrapGroup=new Gt,[[-.128,-.015,.045],[-.118,-.068,.072],[-.088,-.118,.102],[-.044,-.148,.122],[0,-.158,.132],[.044,-.148,.122],[.088,-.118,.102],[.118,-.068,.072],[.128,-.015,.045]].forEach(([G,Z,nt])=>{const _t=new N(new me(.024,8,8),u);_t.position.set(G,Z,nt),_t.scale.set(.9,1,.9),this.chinstrapGroup.add(_t)}),this.chinstrapGroup.visible=!1,this.headGroup.add(this.chinstrapGroup),this.hairShortGroup=new Gt;const q=new N(new me(.172,20,14,0,Math.PI*2,0,Math.PI*.55),c);q.scale.set(.93,1.12,1.06),q.position.set(0,.02,-.015),q.rotation.x=-.22,this.hairShortGroup.add(q),this.headGroup.add(this.hairShortGroup),this.hairSweptGroup=new Gt;const K=new N(new me(.168,22,16,0,Math.PI*2,0,Math.PI*.56),c);K.scale.set(.93,1.13,1.06),K.position.set(0,.022,-.022),K.rotation.x=-.34,K.castShadow=!0,this.hairSweptGroup.add(K),[{pos:[-.05,.165,.055],scale:[1.3,.72,1.45],rot:[.22,-.22,.18],r:.062},{pos:[.015,.172,.045],scale:[1.45,.68,1.5],rot:[.18,-.18,-.08],r:.064},{pos:[.075,.155,.032],scale:[1.15,.65,1.35],rot:[.12,-.25,-.32],r:.056},{pos:[0,.168,-.045],scale:[1.55,.68,1.35],rot:[-.2,0,0],r:.068},{pos:[-.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,.12],r:.052},{pos:[.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,-.12],r:.052}].forEach(G=>{const Z=new N(new me(G.r,14,12),c);Z.position.set(...G.pos),Z.scale.set(...G.scale),Z.rotation.set(...G.rot),Z.castShadow=!0,this.hairSweptGroup.add(Z)}),this.headGroup.add(this.hairSweptGroup),this.hairWavyGroup=new Gt;const et=new N(new me(.172,18,14,0,Math.PI*2,0,Math.PI*.54),c);et.scale.set(.95,1.12,1.06),et.position.set(0,.025,-.015),et.rotation.x=-.26,this.hairWavyGroup.add(et),[[-.08,.165,.075,.052],[-.02,.18,.082,.056],[.045,.176,.076,.054],[.095,.155,.055,.048],[-.06,.175,-.01,.058],[.04,.178,-.015,.058],[-.125,.105,.01,.046],[.125,.105,.01,.046]].forEach(([G,Z,nt,_t],Xt)=>{const te=new N(new Di(_t,1),c);te.position.set(G,Z,nt),te.rotation.set(Xt*.6,Xt*.9,Xt*.4),te.castShadow=!0,this.hairWavyGroup.add(te)}),this.headGroup.add(this.hairWavyGroup),this.sunglassesGroup=new Gt;const lt=new ut({color:1118742,roughness:.25,metalness:.25}),wt=new ut({color:592656,roughness:.08,metalness:.85});for(const G of[-1,1]){const Z=new N(new Ft(.082,.052,.018),lt);Z.position.set(G*.055,.022,.168),this.sunglassesGroup.add(Z);const nt=new N(new Ft(.068,.038,.021),wt);nt.position.set(G*.055,.02,.17),this.sunglassesGroup.add(nt);const _t=new N(new Ft(.012,.016,.16),lt);_t.position.set(G*.115,.024,.095),_t.rotation.y=G*-.18,this.sunglassesGroup.add(_t)}const It=new N(new Ft(.045,.014,.016),lt);It.position.set(0,.03,.172),this.sunglassesGroup.add(It),this.sunglassesGroup.visible=!1,this.headGroup.add(this.sunglassesGroup),this.glassesGroup=new Gt;const Pt=new ut({color:1316121,roughness:.28,metalness:.2}),_e=new ut({color:14677247,transparent:!0,opacity:.24,roughness:.08,metalness:.4});for(const G of[-1,1]){const Z=new N(new Ft(.078,.011,.014),Pt);Z.position.set(G*.054,.046,.17),this.glassesGroup.add(Z);const nt=new N(new Ft(.074,.01,.014),Pt);nt.position.set(G*.054,-.002,.17),this.glassesGroup.add(nt);const _t=new N(new Ft(.01,.056,.014),Pt);_t.position.set(G*.091,.022,.17),this.glassesGroup.add(_t);const Xt=new N(new Ft(.01,.052,.014),Pt);Xt.position.set(G*.018,.022,.17),this.glassesGroup.add(Xt);const te=new N(new ke(.068,.044),_e);te.position.set(G*.054,.022,.171),this.glassesGroup.add(te);const Kt=new N(new Ft(.01,.012,.155),Pt);Kt.position.set(G*.112,.026,.098),Kt.rotation.y=G*-.18,this.glassesGroup.add(Kt)}const Q=new N(new Ft(.036,.011,.014),Pt);Q.position.set(0,.034,.172),this.glassesGroup.add(Q),this.glassesGroup.visible=!1,this.headGroup.add(this.glassesGroup),this.hairCurlyGroup=new Gt;const dt=new N(new me(.176,20,14,0,Math.PI*2,0,Math.PI*.56),c);dt.scale.set(.98,1.14,1.08),dt.position.set(0,.03,-.015),dt.rotation.x=-.24,this.hairCurlyGroup.add(dt),[[-.08,.175,.06,.062],[0,.195,.05,.066],[.085,.17,.06,.062],[-.13,.13,.04,.06],[.13,.13,.04,.06],[-.165,.06,.02,.064],[-.175,-.02,.01,.066],[-.17,-.105,.01,.068],[-.165,-.185,.02,.064],[-.145,-.255,.03,.056],[.165,.06,.02,.064],[.175,-.02,.01,.066],[.17,-.105,.01,.068],[.165,-.185,.02,.064],[.145,-.255,.03,.056],[-.11,.09,-.12,.072],[0,.11,-.14,.078],[.11,.09,-.12,.072],[-.12,-.03,-.13,.076],[0,-.02,-.15,.082],[.12,-.03,-.13,.076],[-.11,-.14,-.12,.076],[0,-.15,-.135,.08],[.11,-.14,-.12,.076],[-.08,-.24,-.1,.068],[.08,-.24,-.1,.068]].forEach(([G,Z,nt,_t],Xt)=>{const te=new N(new Di(_t,1),c);te.position.set(G,Z,nt),te.rotation.set(Xt*.7,Xt*1.1,Xt*.5),te.castShadow=!0,this.hairCurlyGroup.add(te)}),this.headGroup.add(this.hairCurlyGroup),this.hairBaldGroup=new Gt,[[-.145,.015,.01,.044],[-.148,.02,-.055,.046],[-.11,.015,-.125,.048],[-.04,.01,-.158,.05],[.04,.01,-.158,.05],[.11,.015,-.125,.048],[.148,.02,-.055,.046],[.145,.015,.01,.044]].forEach(([G,Z,nt,_t],Xt)=>{const te=new N(new Di(_t,1),c);te.position.set(G,Z,nt),te.scale.set(.85,.72,.95),te.rotation.set(Xt*.5,Xt*.7,0),this.hairBaldGroup.add(te)}),this.headGroup.add(this.hairBaldGroup),this.hairSpikyGroup=new Gt;const kt=new N(new me(.17,18,12,0,Math.PI*2,0,Math.PI*.52),c);kt.scale.set(.95,1.1,1.05),kt.position.set(0,.025,-.015),kt.rotation.x=-.22,this.hairSpikyGroup.add(kt);const pe=new Wo(.036,.115,6);[[-.08,.2,.08,.35,0,.32],[-.025,.225,.09,.4,0,.1],[.035,.225,.09,.4,0,-.12],[.085,.195,.075,.32,0,-.36],[-.095,.195,.01,.08,0,.42],[-.03,.23,.015,.08,0,.12],[.035,.23,.015,.08,0,-.14],[.095,.195,.01,.08,0,-.42],[-.06,.19,-.065,-.35,0,.28],[0,.21,-.075,-.4,0,0],[.06,.19,-.065,-.35,0,-.28]].forEach(([G,Z,nt,_t,Xt,te])=>{const Kt=new N(pe,c);Kt.position.set(G,Z,nt),Kt.rotation.set(_t,Xt,te),Kt.castShadow=!0,this.hairSpikyGroup.add(Kt)}),this.headGroup.add(this.hairSpikyGroup),this.beanieGroup=new Gt;const Re=new N(new me(.176,18,14,0,Math.PI*2,0,Math.PI*.56),d);Re.scale.set(.95,1.16,1.04),Re.position.y=.035,this.beanieGroup.add(Re);const we=new N(new Fi(.162,.032,8,18),d);we.rotation.x=Math.PI/2,we.position.y=.068,this.beanieGroup.add(we),this.headGroup.add(this.beanieGroup),this.capGroup=new Gt;const ce=new N(new me(.176,18,14,0,Math.PI*2,0,Math.PI*.5),d);ce.scale.set(.96,1.08,1.05),ce.position.y=.042,this.capGroup.add(ce);const D=new N(new Ft(.24,.022,.16),d);D.position.set(0,.064,.165),D.rotation.x=.08,this.capGroup.add(D),this.hatShadesGroup=new Gt;const Xe=new ut({color:2501168,roughness:.42,metalness:.18}),re=new ut({color:1448994,roughness:.14,metalness:.45}),ie=new N(new Ft(.088,.056,.018),Xe);ie.position.set(-.058,.118,.168),ie.rotation.x=-.34,this.hatShadesGroup.add(ie);const Ut=new N(new Ft(.088,.056,.018),Xe);Ut.position.set(.058,.118,.168),Ut.rotation.x=-.34,this.hatShadesGroup.add(Ut);const Se=new N(new Ft(.072,.042,.02),re);Se.position.set(-.058,.118,.171),Se.rotation.x=-.34,this.hatShadesGroup.add(Se);const Nt=new N(new Ft(.072,.042,.02),re);Nt.position.set(.058,.118,.171),Nt.rotation.x=-.34,this.hatShadesGroup.add(Nt);const E=new N(new Ft(.036,.014,.018),Xe);E.position.set(0,.128,.172),E.rotation.x=-.34,this.hatShadesGroup.add(E);const y=new Di(.042,1);[[-.155,.028,.01],[.155,.028,.01],[-.145,.018,-.06],[.145,.018,-.06]].forEach(([G,Z,nt])=>{const _t=new N(y,c);_t.position.set(G,Z,nt),_t.scale.set(.75,.9,1),this.hatShadesGroup.add(_t)}),this.hatShadesGroup.visible=!1,this.capGroup.add(this.hatShadesGroup),this.headGroup.add(this.capGroup),this.dazeGroup=new Gt,this.dazeGroup.position.y=.33,this.dazeGroup.visible=!1,this.dazeStars=[];const X=new tn({color:16767309}),it=new tn({color:16775372});for(let G=0;G<5;G++){const Z=G/5*Math.PI*2,nt=new N(t.star,G%2===0?X:it);nt.position.set(Math.cos(Z)*.25,0,Math.sin(Z)*.25),this.dazeGroup.add(nt),this.dazeStars.push({mesh:nt,angle:Z})}this.headGroup.add(this.dazeGroup),this.sweatGroup=new Gt,this.sweatGroup.visible=!1,this.sweatDrops=[];const st=new tn({color:11463423,transparent:!0,opacity:.85});for(let G=0;G<3;G++){const Z=new N(t.sweatDrop,st);this.sweatGroup.add(Z),this.sweatDrops.push({mesh:Z,side:G===1?-1:1,phase:G*2.1})}this.headGroup.add(this.sweatGroup);const tt=G=>{const Z=new Gt;Z.position.set(G*.245,.46,0),this.torso.add(Z);const nt=new N(t.upperArm,n);nt.position.y=-.14,nt.castShadow=!0,Z.add(nt);const _t=new N(t.sleeveCuff,s);_t.position.y=-.22,Z.add(_t);const Xt=new Gt;Xt.position.y=-.275,Z.add(Xt);const te=new N(t.elbowJoint,e);Xt.add(te);const Kt=new N(t.foreArm,e);Kt.position.y=-.13,Kt.castShadow=!0,Xt.add(Kt);const Ie=new N(t.fist,e);Ie.scale.set(1.04,.96,1.12),Ie.position.y=-.258,Xt.add(Ie);const qe=new N(t.thumb,e);qe.position.set(-G*.044,-.246,.032),qe.rotation.set(.4,0,G*.55),Xt.add(qe);const _n=new N(t.windupAura,g);return _n.position.y=-.258,_n.visible=!1,Xt.add(_n),{shoulder:Z,elbow:Xt,fist:Ie,upper:nt,cuff:_t,windupAura:_n}};this.leftArm=tt(-1),this.rightArm=tt(1),this.heldPint=new Gt;const Lt=new N(new Wt(.048,.036,.17,10),new ut({color:16037436,emissive:6043904,emissiveIntensity:.25,roughness:.15}));Lt.position.y=.05,this.heldPint.add(Lt),this.heldPintBeer=Lt;const gt=new N(new Wt(.05,.048,.036,10),new ut({color:16775398,roughness:.8}));gt.position.y=.145,this.heldPint.add(gt),this.heldPintFoam=gt,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.x=Math.PI/2,this.heldPint.visible=!1,this.rightArm.elbow.add(this.heldPint),this.chugTimer=0,this.heldBat=new Gt;const Ct=new ut({color:14461292,roughness:.35}),se=new ut({color:1710622,roughness:.85}),at=new ut({color:13116452,roughness:.4}),Et=new N(new Wt(.02,.018,.28,10),se);Et.position.y=.08,this.heldBat.add(Et);const Ot=new N(new Wt(.044,.021,.72,12),Ct);Ot.position.y=.56,Ot.castShadow=!0,this.heldBat.add(Ot);const Ht=new N(new me(.044,10,8),Ct);Ht.position.y=.92,this.heldBat.add(Ht);const Tt=new N(new Wt(.03,.028,.06,10),at);Tt.position.y=.44,this.heldBat.add(Tt),this.heldBat.position.set(0,-.26,.04),this.heldBat.rotation.set(Math.PI*.48,0,-.12),this.heldBat.visible=!1,this.rightArm.elbow.add(this.heldBat),this.hasBat=!1,this.heldBottle=new Gt;const oe=new ut({color:9391384,emissive:3874052,emissiveIntensity:.35,roughness:.14,metalness:.15}),Qt=new ut({color:16051416,roughness:.7}),jt=new N(new Wt(.015,.022,.11,8),oe);jt.position.y=.05,this.heldBottle.add(jt);const B=new N(new Wt(.036,.036,.17,10),oe);B.position.y=.18,B.castShadow=!0,this.heldBottle.add(B);const vt=new N(new Wt(.0375,.0375,.075,10),Qt);vt.position.y=.18,this.heldBottle.add(vt),this.heldBottle.position.set(0,-.26,.05),this.heldBottle.rotation.set(Math.PI*.48,0,-.08),this.heldBottle.visible=!1,this.rightArm.elbow.add(this.heldBottle),this.heldBottleGlassMat=oe,this.hasBottle=!1,this.bottleTint=13204264;const j=G=>{const Z=new Gt;Z.position.set(G*.11,-.06,0),this.hips.add(Z);const nt=new N(t.thigh,o);nt.position.y=-.2,nt.castShadow=!0,Z.add(nt);const _t=new Gt;_t.position.y=-.395,Z.add(_t);const Xt=new N(t.kneeJoint,o);_t.add(Xt);const te=new N(t.shin,o);te.position.y=-.185,te.castShadow=!0,_t.add(te);const Kt=new N(t.ankleCuff,o);Kt.position.y=-.33,_t.add(Kt);const Ie=new Gt;Ie.position.set(0,-.39,.042);const qe=new N(t.shoeSole,r);qe.position.set(0,-.029,.004),qe.castShadow=!0,Ie.add(qe);const _n=new N(t.shoeUpper,a);_n.position.set(0,.012,-.008),_n.castShadow=!0,Ie.add(_n);const oi=new N(t.shoeToe,a);oi.scale.set(.98,.56,1.08),oi.position.set(0,.004,.088),Ie.add(oi);const Sn=new N(t.shoeHeel,r);return Sn.position.set(0,.036,-.084),Ie.add(Sn),_t.add(Ie),{hip:Z,knee:_t,shoe:Ie}};this.leftLeg=j(-1),this.rightLeg=j(1)}applyProfile(t){this.profile={...this.profile,...t};const e=this.profile;this.materials.skinMat.color.set(e.skinTone||"#e6b896"),this.materials.pantsMat.color.set(e.pantsColor||"#484d57"),this.materials.shoeMat.color.set(e.shoeColor||"#d9d4c7"),this.materials.hairMat.color.set(e.hairColor||"#2a1f1a"),this.materials.beardMat.color.set(e.beardColor||e.hairColor||"#3b2416"),this.materials.hatMat.color.set(e.hatColor||"#1d2128"),this.materials.trimMat.color.set(e.shirtColor||"#2d5a3b").multiplyScalar(.76),this.materials.shirtMat.map&&(this.materials.shirtMat.map.dispose(),this.materials.shirtMat.map=null),e.shirtPattern==="plaid"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=E_(e.shirtColor||"#566847",e.plaidDark||"#2c3824",e.plaidLight||"#7d9069")):e.shirtPattern==="graphic"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=A_(e.shirtColor||"#f2f0ea",e.graphicText||"WISCONSIN",e.graphicColor||"#b31b24")):e.shirtPattern==="yasss"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=C_()):e.shirtPattern==="tour"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=R_()):e.shirtPattern==="rams"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=P_()):e.shirtPattern==="salomon"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=L_()):e.shirtPattern==="speckle"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=D_(e.shirtColor||"#3a1b2c",e.speckleDot||"#d6b8c4",e.speckleAccent||"#70344e")):this.materials.shirtMat.color.set(e.shirtColor||"#2d5a3b"),this.materials.shirtMat.needsUpdate=!0;const n=e.sleeveless?this.materials.skinMat:this.materials.shirtMat;this.leftArm.upper.material=n,this.rightArm.upper.material=n,this.leftArm.cuff.visible=!e.sleeveless,this.rightArm.cuff.visible=!e.sleeveless,this.shoulderCaps.forEach(c=>{c.material=n});const s=!e.sleeveless&&e.shirtPattern!=="graphic"&&e.gender!=="female";if(this.shirtDetailsGroup.visible=s,e.gender==="female"?(this.chestMesh.scale.set(.86,1,.94),this.shirtHem.scale.set(.86,1,.94)):(this.chestMesh.scale.set(1,1,1),this.shirtHem.scale.set(1,1,1)),e.belly){const c=typeof e.belly=="number"?e.belly:1;this.bellyMesh.visible=!0,this.bellyMesh.scale.set(1.06*c,.92*c,.98*c),this.bellyMesh.position.set(0,.16,.075+c*.02)}else this.bellyMesh.visible=!1;this.beardGroup.visible=!!(e.beard&&e.gender!=="female"),this.chinstrapGroup.visible=!!(e.chinstrap&&!e.beard&&e.gender!=="female"),this.sunglassesGroup.visible=!!e.sunglasses,this.glassesGroup.visible=!!(e.glasses&&!e.sunglasses);const o=e.hat==="beanie"||e.hat==="cap";this.beanieGroup.visible=e.hat==="beanie",this.capGroup.visible=e.hat==="cap",this.hatShadesGroup&&(this.hatShadesGroup.visible=e.hat==="cap"&&!!e.hatShades);const a=e.hairStyle||"short";this.hairCurlyGroup.visible=!o&&a==="curly",this.hairSweptGroup.visible=!o&&a==="swept",this.hairWavyGroup.visible=!o&&a==="wavy",this.hairBaldGroup.visible=!o&&a==="bald",this.hairSpikyGroup.visible=!o&&a==="spiky",this.hairShortGroup.visible=!o&&a!=="curly"&&a!=="swept"&&a!=="wavy"&&a!=="bald"&&a!=="spiky";const r=e.height||1,l=e.build||1;this.root.scale.set(l,r,l);const h=(r+l)*.5;this.headGroup.scale.set(h/l,h/r,h/l),this.materials.faceMat.map&&this.materials.faceMat.map.dispose(),this.materials.faceMat.map=U_(e),this.materials.faceMat.needsUpdate=!0}setWindupGlow(t,e="both"){this.manualWindupGlow=!!t,this.manualWindupSide=e,t||this._applyWindupVisuals(!1,"both",0)}_applyWindupVisuals(t,e,n){const s=t&&(e==="left"||e==="both"),o=t&&(e==="right"||e==="both");if(this.leftArm.windupAura.visible=s,this.rightArm.windupAura.visible=o,this.shoulderGlints[0].visible=s,this.shoulderGlints[1].visible=o,t){const a=1+n*.42;this.leftArm.windupAura.scale.setScalar(a),this.rightArm.windupAura.scale.setScalar(a),this.shoulderGlints[0].scale.setScalar(.95+n*.25),this.shoulderGlints[1].scale.setScalar(.95+n*.25),this.materials.windupMat.color.setHex(n>.55?16756267:16726815),this.materials.windupMat.opacity=.48+n*.38}else this.materials.windupMat.opacity=0}getHeadWorldPosition(t=new w){return this.headGroup.getWorldPosition(t),t.y+=.35,t}getRightHandWorldPosition(t=new w){return this.rightArm.fist.getWorldPosition(t),t}resetForMatch(t,e,n=0){this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.cheerTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this._applyWindupVisuals(!1,"both",0),this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0,this.velocity.set(0,0,0),this.position.set(t,0,e),this.facingAngle=n,this.targetFacing=n,this.root.position.copy(this.position),this.root.rotation.set(0,n,0),this.hips.position.y=.92,this.hips.rotation.set(0,0,0),this.torso.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.dazeGroup.visible=!1,this.dazeGroup.rotation.set(0,0,0),this.sweatGroup.visible=!1,this.chugTimer=0,this.heldPint.rotation.set(Math.PI/2,0,0),this.heldPintBeer.scale.y=1,this.heldPintBeer.position.y=.05,this.heldPintFoam.position.y=.145}triggerHitFlash(){this.hitFlashTimer=.14,this.materials.shirtMat.emissive.setHex(8925986),this.materials.shirtMat.emissiveIntensity=.85}updateAnimation(t,e){if(this.hitFlashTimer>0&&(this.hitFlashTimer-=t,this.hitFlashTimer<=0&&(this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0)),this.invulnTimer>0&&(this.invulnTimer-=t),this.comboResetTimer>0&&(this.comboResetTimer-=t,this.comboResetTimer<=0&&(this.comboStep=0)),this.state!=="knockdown"&&this.state!=="ko"&&this.state!=="seated"){let F=this.targetFacing-this.facingAngle;for(;F>Math.PI;)F-=Math.PI*2;for(;F<-Math.PI;)F+=Math.PI*2;this.facingAngle+=F*Math.min(1,t*14)}this.root.position.copy(this.position),this.root.rotation.y=this.facingAngle;const n=this.state==="ko",s=this.isDazed&&!n;if(this.dazeGroup.visible=s||n,this.dazeGroup.visible){const F=n?2.4:5.4;this.dazeGroup.rotation.y+=t*F,this.dazeGroup.rotation.z=Math.sin(e*(n?2.1:4.2))*.16,this.dazeGroup.position.y=n?.26:.33;for(let O=0;O<this.dazeStars.length;O++){const q=this.dazeStars[O],K=.8+Math.sin(e*9.5+O*1.4)*.32;q.mesh.scale.setScalar(n?K*.88:K),q.mesh.position.y=Math.sin(e*6+q.angle*2)*.032,q.mesh.rotation.y+=t*4.5}}const o=this.isDazed||this.state==="hit"||this.state==="knockdown";if(this.sweatGroup.visible=o,o)for(let F=0;F<this.sweatDrops.length;F++){const O=this.sweatDrops[F],q=(e*2.6+O.phase)%1,K=O.side*(.145+q*.16),W=.08+Math.sin(q*Math.PI)*.13-q*.08,et=.07+Math.sin(O.phase)*.04;O.mesh.position.set(K,W,et),O.mesh.rotation.z=-O.side*(.45+q*1.3);const J=Math.sin(q*Math.PI);O.mesh.scale.setScalar(Math.max(.01,J))}const a=this.profile.role!=="player"&&this.state==="punch"&&!this.attackHasHit&&this.stateTimer>.21;if(this.manualWindupGlow||a){const F=this.manualWindupGlow?this.manualWindupSide:this.comboStep===1?"left":"right",O=.5+.5*Math.sin(e*34);this._applyWindupVisuals(!0,F,O)}else this.materials.windupMat.opacity>0&&this._applyWindupVisuals(!1,"both",0);const l=Math.hypot(this.velocity.x,this.velocity.z),h=Math.min(1,t*14);let c=.92,u=0,d=0,f=.05,g=0,_=0,m=0,p=0,x=-.65,b=.2,v=-1.25,P=-.75,A=-.2,R=-1.35,U=0,T=.08,M=0,I=.08;if(this.state==="chug"){this.chugTimer+=t;const F=this.chugTimer;if(F<.55)c=.92,f=-.06,_=-.1,P=-2.35,A=-.25,R=-.35,x=-.4,b=.45,v=-.9,this.heldPint.rotation.set(Math.PI*.45,0,0);else if(F<2.65){const O=(F-.55)/2.1,q=Math.sin((F-.55)*18.5);c=.92+q*.012,f=-.22+q*.035,_=-.58+q*.06,P=-1.85,A=.36,R=-1.45,x=-1.95+q*.12,b=.48,v=-.45,this.heldPint.rotation.set(Math.PI*(.72+O*.35),0,.25);const K=Math.max(.08,1-O*.92);this.heldPintBeer.scale.y=K,this.heldPintBeer.position.y=-.03+K*.08,this.heldPintFoam.position.y=-.03+K*.175}else{const O=Math.sin((F-2.65)*8);c=.94+Math.abs(O)*.03,f=-.08,_=-.15,P=-2.55+O*.22,A=-.48,R=-.25,x=-2.55-O*.22,b=.48,v=-.25,this.heldPint.rotation.set(Math.PI*.5,0,0)}}else if(this.state==="seated"){const F=Math.sin(e*2.1+this.idlePhase),O=Math.sin(e*.62+this.idlePhase*1.7),q=Math.max(0,Math.sin(e*.45+this.idlePhase*2.3)-.72)*2.4;c=.62+F*.008,f=-.04+F*.035,g=O*.08,m=O*.34,_=-.04+Math.sin(e*1.15+this.idlePhase)*.05-q*.14,p=Math.sin(e*.9+this.idlePhase)*.05,U=-1.35,T=1.35,M=-1.35,I=1.35,x=-.55+F*.04,v=-.7;const K=this.cheerTimer>0?Math.sin(e*14)*.35+.9:0;this.cheerTimer>0&&(this.cheerTimer-=t,f-=.08,_=-.12),P=-.8-K-q*.48,A=-.2+q*.28,R=-.9-q*.42}else if(this.state==="bartender"){const F=Math.sin(e*1.1),O=Math.sin(e*3.2);c=.92+Math.sin(e*2.4)*.01,g=F*.18,m=Math.sin(e*.75+.6)*.28,_=.04+Math.sin(e*1.9)*.04,x=-.45-O*.08,v=-.85,P=-.52+O*.15,A=-.18+Math.cos(e*3.2)*.1,R=-.92}else if(this.state==="ko"||this.state==="knockdown")c=.22,u=-Math.PI/2+.08,f=.06,m=.25,x=-.35,b=.75,v=-.25,P=-.25,A=-.85,R=-.3,U=.12,M=-.08;else if(this.state==="hit")c=.89,f=-.38,g=.28,_=-.28,m=-.22,x=-.4,b=.6,P=-.35,A=-.55,v=-.5,R=-.5;else if(this.state==="grabbed")c=.96,f=.25,_=.15,x=-.9,b=.55,P=-.9,A=-.55,U=.3,M=-.2;else if(this.state==="grab")c=.88,f=.14,x=-1.45,b=.15,v=-.4,P=-1.45,A=-.15,R=-.4;else if(this.state==="punch"){const F=this.profile.role==="player",O=F?.34:.44,q=1-Math.max(0,this.stateTimer/O),K=!F&&q<.42;let W;if(F)W=Math.sin(Math.min(1,q*1.45)*Math.PI);else if(K)W=-Math.sin(q/.42*Math.PI)*.32;else{const et=(q-.42)/.58;W=Math.sin(Math.min(1,et*1.55)*Math.PI)}if(c=.88,f=.2*W,this.hasBat){const et=this.comboStep%2===1?1:-1;g=-1.15*W*et,P=-1.45*W-.55*(1-W),A=-.95*W*et,R=-.25*W-.9*(1-W),x=-1.15*W-.5*(1-W),b=.35*et}else this.comboStep===1?(g=.48*W,x=K?-.35:-1.55*W-.5*(1-W),b=K?.52:.2,v=K?-1.65:-.12*W-1.2*(1-W),P=-.8,R=-1.5):this.comboStep===2?(g=-.58*W,P=K?-.32:-1.62*W-.5*(1-W),A=K?-.56:-.2,R=K?-1.7:-.1*W-1.2*(1-W),x=-.7,v=-1.45):(g=-.95*W,P=K?-.25:-1.5*W-.4*(1-W),A=K?-.75:-.7*W,R=K?-1.7:-.35*W-1.1*(1-W),x=-.5,b=.55);U=-.25*W,M=.25*W}else if(this.state==="shove"){const F=1-Math.max(0,this.stateTimer/.34),O=Math.sin(Math.min(1,F*1.4)*Math.PI);f=.28*O,x=-1.55*O-.55*(1-O),P=-1.55*O-.55*(1-O),v=-.15*O-1.1*(1-O),R=-.15*O-1.1*(1-O)}else if(this.state==="dodge")c=.78,f=.35,x=-.5,P=-.5,U=-.4,T=.65,M=.35,I=.55;else if(this.state==="takedown_atk"){const F=Math.sin(e*16);c=.86,f=.22,g=F*.65,x=-1.45,P=-1.55,v=-.35,R=-.35}else if(this.state==="takedown_vic")c=.84,d=Math.sin(e*22)*.45,f=-.45,x=-.2,b=1.1,P=-.2,A=-1.1;else if(this.isDazed)c=.87,d=Math.sin(e*4.5)*.14,f=.22+Math.cos(e*3.8)*.08,p=Math.sin(e*5.2)*.22,m=Math.cos(e*3.1)*.18,x=-.3,b=.35,v=-.55,P=-.3,A=-.35,R=-.55;else if(l>.22){this.walkPhase+=t*(4.5+l*2.1);const F=Math.sin(this.walkPhase),O=Math.cos(this.walkPhase);c=.9+Math.abs(O)*.045,f=.12,g=-F*.16,U=F*.62,M=-F*.62,T=Math.max(.08,-O*.65+.15),I=Math.max(.08,O*.65+.15),x=-.65-F*.35,P=-.65+F*.35,v=-1.1,R=-1.1}else{const F=Math.sin(e*3.1+this.idlePhase),O=this.profile.role==="regular"&&!this.provoked;c=.91+F*.016,f=(O?.03:.08)+F*.022,g=O?Math.sin(e*.7+this.idlePhase)*.12:this.profile.role==="player"?-.14:.14,m=O?Math.sin(e*.85+this.idlePhase*1.4)*.32:Math.sin(e*1.2+this.idlePhase)*.08,_=F*.03,x=O?-.38+F*.05:-.82+F*.05,P=this.hasBat?-1.35+F*.06:O?-.44-F*.05:-.92-F*.05,A=this.hasBat?-.32:-.2,v=O?-.75:-1.35,R=this.hasBat?-.75:O?-.85:-1.42,U=-.12,M=.14,T=.16,I=.16}this.hips.position.y=Jt.lerp(this.hips.position.y,c,h),this.hips.rotation.x=Jt.lerp(this.hips.rotation.x,u,h),this.hips.rotation.z=Jt.lerp(this.hips.rotation.z,d,h),this.torso.rotation.x=Jt.lerp(this.torso.rotation.x,f,h),this.torso.rotation.y=Jt.lerp(this.torso.rotation.y,g,h),this.headGroup.rotation.x=Jt.lerp(this.headGroup.rotation.x,_,h),this.headGroup.rotation.y=Jt.lerp(this.headGroup.rotation.y,m,h),this.headGroup.rotation.z=Jt.lerp(this.headGroup.rotation.z,p,h),this.leftArm.shoulder.rotation.x=Jt.lerp(this.leftArm.shoulder.rotation.x,x,h),this.leftArm.shoulder.rotation.z=Jt.lerp(this.leftArm.shoulder.rotation.z,b,h),this.leftArm.elbow.rotation.x=Jt.lerp(this.leftArm.elbow.rotation.x,v,h),this.rightArm.shoulder.rotation.x=Jt.lerp(this.rightArm.shoulder.rotation.x,P,h),this.rightArm.shoulder.rotation.z=Jt.lerp(this.rightArm.shoulder.rotation.z,A,h),this.rightArm.elbow.rotation.x=Jt.lerp(this.rightArm.elbow.rotation.x,R,h),this.leftLeg.hip.rotation.x=Jt.lerp(this.leftLeg.hip.rotation.x,U,h),this.leftLeg.knee.rotation.x=Jt.lerp(this.leftLeg.knee.rotation.x,T,h),this.rightLeg.hip.rotation.x=Jt.lerp(this.rightLeg.hip.rotation.x,M,h),this.rightLeg.knee.rotation.x=Jt.lerp(this.rightLeg.knee.rotation.x,I,h)}}function B_(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=["#ff4fa3","#ffd23f","#38e8b0","#48a8ff","#a855ff","#ff7b3b"];for(let s=180;s>0;s-=14){t.save(),t.translate(128,128),t.rotate(s*.06),t.fillStyle=e[Math.floor(s/14)%e.length],t.beginPath();for(let o=0;o<Math.PI*2;o+=.35){const a=s+Math.sin(o*5+s*.1)*9,r=Math.cos(o)*a,l=Math.sin(o)*a;o===0?t.moveTo(r,l):t.lineTo(r,l)}t.closePath(),t.fill(),t.restore()}const n=new _i(i);return n.colorSpace=Ve,n}function k_(){const i=document.createElement("canvas");i.width=128,i.height=64;const t=i.getContext("2d");t.fillStyle="#7ec96e",t.fillRect(0,0,128,64),t.strokeStyle="#2d6326",t.lineWidth=6,t.strokeRect(4,4,120,56),t.fillStyle="#24521f",t.beginPath(),t.arc(64,32,16,0,Math.PI*2),t.fill(),t.fillStyle="#e8ffe0",t.font="bold 22px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText("$",64,33),t.font="bold 12px sans-serif",t.fillText("20",18,16),t.fillText("20",110,50);const e=new _i(i);return e.colorSpace=Ve,e}class z_{constructor(t){this.scene=t,this.active=!1,this.flightTimer=0,this.flightDuration=6.8,this.dropCooldown=0,this.sparkleCooldown=0,this.direction=1,this.drops=[],this.sparkles=[],this.billGeo=new ke(.32,.16),this.billMat=new ut({map:k_(),emissive:4040754,emissiveIntensity:.45,roughness:.45,side:mn}),this.wingMeatGeo=new me(.11,10,8),this.wingMeatGeo.scale(1.45,.78,.88),this.wingBoneGeo=new Wt(.022,.026,.14,6),this.wingMeatMat=new ut({color:12076566,emissive:6036741,emissiveIntensity:.35,roughness:.25}),this.wingBoneMat=new ut({color:16050904,roughness:.7}),this.sparkleGeo=new ps(.045,0),this.root=new Gt,this.root.visible=!1,this._buildFairyModel(),t.add(this.root)}_buildFairyModel(){const t=B_(),e=new ut({color:15449504,roughness:.58}),n=new ut({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.28,roughness:.65}),s=new ut({color:9198123,roughness:.75}),o=new ut({color:16732856,emissive:16723610,emissiveIntensity:.8}),a=new ut({color:10940671,emissive:14706431,emissiveIntensity:1.15,transparent:!0,opacity:.78,roughness:.15,side:mn});this.body=new Gt,this.root.add(this.body);const r=new N(new Wt(.11,.16,.34,12),n);r.position.y=.02,this.body.add(r),this.leftLeg=new N(new dn(.036,.14,5,8),e),this.leftLeg.position.set(-.055,-.2,-.02),this.body.add(this.leftLeg),this.rightLeg=new N(new dn(.036,.14,5,8),e),this.rightLeg.position.set(.055,-.2,.02),this.body.add(this.rightLeg);const l=new N(new me(.125,16,14),e);l.position.y=.3,this.body.add(l),[[0,.36,-.04,.115],[-.1,.28,-.03,.075],[.1,.28,-.03,.075],[-.11,.18,-.05,.068],[.11,.18,-.05,.068],[0,.22,-.1,.09]].forEach(([x,b,v,P])=>{const A=new N(new Di(P,1),s);A.position.set(x,b,v),this.body.add(A)});const c=new N(new Fi(.122,.018,8,18),o);c.rotation.x=Math.PI/2-.12,c.position.set(0,.35,.005),this.body.add(c);const u=new N(new me(.028,8,8),new tn({color:16770125}));u.position.set(.09,.36,.09),this.body.add(u);const d=new ut({color:16744661,emissive:12071935,emissiveIntensity:.65,roughness:.1,metalness:.6});for(const x of[-1,1]){const b=new N(new Wt(.034,.034,.012,12),d);b.rotation.x=Math.PI/2,b.position.set(x*.045,.3,.12),this.body.add(b)}const f=new N(new dn(.032,.14,5,8),e);f.position.set(-.14,.1,.04),f.rotation.z=.65,this.body.add(f),this.wandArm=new Gt,this.wandArm.position.set(.13,.14,.04);const g=new N(new dn(.032,.14,5,8),e);g.position.set(.06,.04,.04),g.rotation.z=-.85,this.wandArm.add(g);const _=new N(new Wt(.01,.01,.34,8),new ut({color:16765516,emissive:16754176,emissiveIntensity:.8}));_.position.set(.18,.18,.1),_.rotation.z=-.45,this.wandArm.add(_);const m=new N(new ps(.068,0),new tn({color:16774010}));m.position.set(.25,.32,.12),this.wandArm.add(m),this.wandStar=m,this.body.add(this.wandArm);const p=x=>{const b=new Gt;b.position.set(x*.07,.12,-.09);const v=new N(new Oi(.24,12),a);v.scale.set(1.2,.72,1),v.position.set(x*.22,.1,0),v.rotation.z=x*.35,b.add(v);const P=new N(new Oi(.16,12),a);return P.scale.set(1.05,.75,1),P.position.set(x*.15,-.1,0),P.rotation.z=x*-.25,b.add(P),this.body.add(b),b};this.leftWing=p(-1),this.rightWing=p(1),this.glowLight=new kn(16744680,3.2,5.2,1.6),this.glowLight.position.set(0,.2,.25),this.root.add(this.glowLight)}launch(t=!0){this.active=!0,this.flightTimer=0,this.dropCooldown=.25,this.sparkleCooldown=0,this.direction=t?1:-1,this.root.visible=!0,this.root.position.set(t?-7.6:7.6,2.35,-.3)}getHeadWorldPosition(t=new w){return t.copy(this.root.position),t.y+=.62,t}_spawnDrop(t){const e=this.root.position.clone();if(e.y-=.1,t){const n=new Gt,s=new N(this.wingMeatGeo,this.wingMeatMat);n.add(s);const o=new N(this.wingBoneGeo,this.wingBoneMat);o.rotation.z=Math.PI/2,o.position.x=-.14,n.add(o),n.position.copy(e),this.scene.add(n),this.drops.push({type:"wing",mesh:n,vel:new w((Math.random()-.5)*2.2,.6+Math.random()*.8,(Math.random()-.5)*2.4),phase:Math.random()*Math.PI*2,life:16,landed:!1})}else{const n=new N(this.billGeo,this.billMat);n.position.copy(e),n.rotation.set(Math.PI/2,Math.random()*Math.PI,0),this.scene.add(n),this.drops.push({type:"money",mesh:n,vel:new w((Math.random()-.5)*2,-.3,(Math.random()-.5)*2.2),phase:Math.random()*Math.PI*2,life:16,landed:!1})}}_spawnSparkle(){const t=[16737996,16769095,6746367,8322966,13204223],e=t[Math.floor(Math.random()*t.length)],n=new N(this.sparkleGeo,new tn({color:e}));n.position.copy(this.root.position).add(new w((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),this.scene.add(n),this.sparkles.push({mesh:n,vel:new w((Math.random()-.5)*1.1,.4+Math.random()*.7,(Math.random()-.5)*1.1),life:.75+Math.random()*.35})}update(t,e,n,s){if(this.active){this.flightTimer+=t;const o=this.flightTimer/this.flightDuration;if(o>=1)this.active=!1,this.root.visible=!1;else{const a=Jt.lerp(-7.6*this.direction,7.6*this.direction,o),r=2.35+Math.sin(o*Math.PI*4)*.48+Math.cos(o*Math.PI*2)*.16,l=.25+Math.sin(o*Math.PI*3)*1.85,h=this.root.position.x,c=this.root.position.z;this.root.position.set(a,r,l),this.root.rotation.y=Math.atan2(a-h,l-c),this.body.rotation.x=.28,this.body.rotation.z=Math.sin(e*5.5)*.16;const u=Math.sin(e*34)*.85;this.leftWing.rotation.y=.35+u,this.rightWing.rotation.y=-.35-u,this.wandArm.rotation.x=Math.sin(e*10)*.45,this.wandStar.rotation.y+=t*7,this.leftLeg.rotation.x=Math.sin(e*14)*.45,this.rightLeg.rotation.x=-Math.sin(e*14)*.45,this.glowLight.color.setHSL(e*.45%1,.9,.65),this.dropCooldown-=t,this.dropCooldown<=0&&o>.08&&o<.92&&(this.dropCooldown=.28,this._spawnDrop(Math.random()<.48)),this.sparkleCooldown-=t,this.sparkleCooldown<=0&&(this.sparkleCooldown=.045,this._spawnSparkle())}}for(let o=this.sparkles.length-1;o>=0;o--){const a=this.sparkles[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),a.mesh.material.dispose(),this.sparkles.splice(o,1);continue}a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*6,a.mesh.rotation.y+=t*8,a.mesh.scale.setScalar(Math.max(.05,a.life*1.4))}for(let o=this.drops.length-1;o>=0;o--){const a=this.drops[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),this.drops.splice(o,1);continue}if(a.landed)a.mesh.rotation.y+=t*1.8,a.mesh.position.y=(a.type==="money"?.06:.12)+Math.sin(e*4+a.phase)*.03;else{a.type==="money"?(a.vel.y=-.85,a.mesh.position.x+=(a.vel.x*.35+Math.sin(e*5.2+a.phase)*.65)*t,a.mesh.position.y+=a.vel.y*t,a.mesh.position.z+=(a.vel.z*.35+Math.cos(e*4.4+a.phase)*.45)*t,a.mesh.rotation.x=Math.PI/2+Math.sin(e*6+a.phase)*.55,a.mesh.rotation.z=Math.cos(e*5+a.phase)*.45):(a.vel.y-=9.5*t,a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*5,a.mesh.rotation.y+=t*6),a.mesh.position.x=Jt.clamp(a.mesh.position.x,-6.3,6.3),a.mesh.position.z=Jt.clamp(a.mesh.position.z,-1,3.4);const r=a.type==="money"?.04:.1;a.mesh.position.y<=r&&(a.mesh.position.y=r,a.landed=!0,a.type==="money"&&a.mesh.rotation.set(-Math.PI/2,a.mesh.rotation.y,0))}if(n&&a.mesh.position.y<1.2&&Math.hypot(n.x-a.mesh.position.x,n.z-a.mesh.position.z)<1.05){const l=a.mesh.position.clone().add(new w(0,.5,0));this.scene.remove(a.mesh),this.drops.splice(o,1),s&&s(a.type,l)}}}reset(){this.active=!1,this.root.visible=!1,this.flightTimer=0;for(const t of this.drops)this.scene.remove(t.mesh);this.drops=[];for(const t of this.sparkles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.sparkles=[]}}class G_{constructor(){this.ctx=null,this.masterGain=null,this.sfxGain=null,this.musicGain=null,this.compressor=null,this._cachedNoise=null,this._driveCurve=null,this._iosUnlocked=!1,this._visibilityBound=!1,this._punchToggle=0,this.muted=!1,this.musicTimer=null,this.beatStep=0,this.isMusicPlaying=!1}ensure(){if(!(typeof window>"u")){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-9,this.compressor.knee.value=16,this.compressor.ratio.value=6,this.compressor.attack.value=.003,this.compressor.release.value=.14,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:1,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.96,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.72,this.sfxGain.connect(this.compressor),this.musicGain.connect(this.compressor),this.compressor.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this._cachedNoise=this._createNoiseBuffer(1.5),this._driveCurve=this._makeDistortionCurve(28),this.ctx.addEventListener?.("statechange",()=>{this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}),!this._visibilityBound&&typeof document<"u"&&(this._visibilityBound=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&this.ctx&&!this.muted&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}))}this.ctx&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}}unlock(){if(this.ensure(),!this.ctx)return!1;try{if((this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{}),!this._iosUnlocked||this.ctx.state!=="running"){const t=this.ctx.createBuffer(1,1,22050),e=this.ctx.createBufferSource();e.buffer=t,e.connect(this.ctx.destination),typeof e.start=="function"?e.start(0):typeof e.noteOn=="function"&&e.noteOn(0),e.onended=()=>{e.disconnect(),this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}}return!0}catch{return!1}}toggleMute(){if(this.muted=!this.muted,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.012)}return this.muted}_createNoiseBuffer(t=1.5){const e=this.ctx.sampleRate,n=Math.max(1,Math.floor(e*t)),s=this.ctx.createBuffer(1,n,e),o=s.getChannelData(0);for(let a=0;a<n;a++)o[a]=Math.random()*2-1;return s}_makeDistortionCurve(t=24){const n=new Float32Array(256),s=Math.PI/180;for(let o=0;o<256;o++){const a=o*2/256-1;n[o]=(3+t)*a*20*s/(Math.PI+t*Math.abs(a))}return n}_noiseBuffer(t=.25){return this._cachedNoise&&t<=this._cachedNoise.duration?this._cachedNoise:this._createNoiseBuffer(t)}_spawnNoise(t,e){const n=this._noiseBuffer(t),s=this.ctx.createBufferSource();s.buffer=n;const o=Math.max(0,n.duration-t-.02),a=o>0?Math.random()*o:0;return s.start(e,a,t),s}_sfxOut(){return this.sfxGain||this.ctx.destination}_musicOut(){return this.musicGain||this.ctx.destination}playWhoosh(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=t?.19:.14,s=.92+Math.random()*.16,o=this._spawnNoise(n,e),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime((t?760:980)*s,e),a.frequency.exponentialRampToValueAtTime((t?210:280)*s,e+n*.88),a.Q.value=t?1.3:1.7;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,e),r.gain.linearRampToValueAtTime(t?.24:.17,e+.03),r.gain.exponentialRampToValueAtTime(.001,e+n),o.connect(a).connect(r).connect(this._sfxOut())}playDodgeWhoosh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.18,t),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(420,t),s.frequency.exponentialRampToValueAtTime(1650,t+.055),s.frequency.exponentialRampToValueAtTime(340,t+.17),s.Q.value=1.9;const o=this.ctx.createGain();o.gain.setValueAtTime(.01,t),o.gain.linearRampToValueAtTime(.24,t+.04),o.gain.exponentialRampToValueAtTime(.001,t+.175),n.connect(s).connect(o).connect(e);const a=this._spawnNoise(.06,t+.015),r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2400,t+.015);const l=this.ctx.createGain();l.gain.setValueAtTime(.08,t+.015),l.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(l).connect(e)}playPunch(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut(),s=.95+Math.random()*.1;let o=1;if(t===!0||t===3||t==="haymaker"||t==="heavy"?o=3:t===2||t==="cross"?o=2:t===1||t==="jab"?o=1:(this._punchToggle=(this._punchToggle+1)%2,o=this._punchToggle===0?1:2),o===3){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(160*s,e),u.frequency.exponentialRampToValueAtTime(28,e+.28);const d=this.ctx.createGain();d.gain.setValueAtTime(.76,e),d.gain.exponentialRampToValueAtTime(.001,e+.31),u.connect(d).connect(n),u.start(e),u.stop(e+.33);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(240*s,e),f.frequency.exponentialRampToValueAtTime(48,e+.18);const g=this.ctx.createWaveShaper();g.curve=this._driveCurve;const _=this.ctx.createBiquadFilter();_.type="lowpass",_.frequency.setValueAtTime(720,e);const m=this.ctx.createGain();m.gain.setValueAtTime(.45,e),m.gain.exponentialRampToValueAtTime(.001,e+.2),f.connect(g).connect(_).connect(m).connect(n),f.start(e),f.stop(e+.22);const p=this._spawnNoise(.16,e),x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(3200,e),x.frequency.exponentialRampToValueAtTime(280,e+.15);const b=this.ctx.createGain();b.gain.setValueAtTime(.52,e),b.gain.exponentialRampToValueAtTime(.001,e+.155),p.connect(x).connect(b).connect(n);return}if(o===2){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(178*s,e),u.frequency.exponentialRampToValueAtTime(40,e+.16);const d=this.ctx.createGain();d.gain.setValueAtTime(.52,e),d.gain.exponentialRampToValueAtTime(.001,e+.175),u.connect(d).connect(n),u.start(e),u.stop(e+.19);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(310*s,e),f.frequency.exponentialRampToValueAtTime(84,e+.085);const g=this.ctx.createGain();g.gain.setValueAtTime(.28,e),g.gain.exponentialRampToValueAtTime(.001,e+.095),f.connect(g).connect(n),f.start(e),f.stop(e+.1);const _=this._spawnNoise(.12,e),m=this.ctx.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(2400,e),m.frequency.exponentialRampToValueAtTime(360,e+.11);const p=this.ctx.createGain();p.gain.setValueAtTime(.34,e),p.gain.exponentialRampToValueAtTime(.001,e+.115),_.connect(m).connect(p).connect(n);return}const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(208*s,e),a.frequency.exponentialRampToValueAtTime(54,e+.11);const r=this.ctx.createGain();r.gain.setValueAtTime(.42,e),r.gain.exponentialRampToValueAtTime(.001,e+.125),a.connect(r).connect(n),a.start(e),a.stop(e+.13);const l=this._spawnNoise(.085,e),h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1950*s,e),h.frequency.exponentialRampToValueAtTime(520,e+.08),h.Q.value=1.1;const c=this.ctx.createGain();c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+.08),l.connect(h).connect(c).connect(n)}playComboMilestone(t=3){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut();let s=329.63;t>=12?s=493.88:t>=8?s=440:t>=5&&(s=392);const o=t>=8?[s,s*1.25,s*1.5,s*2]:[s,s*1.5,s*2];o.forEach((a,r)=>{const l=e+r*.032,h=this.ctx.createOscillator();h.type=r===0?"sawtooth":"triangle",h.frequency.setValueAtTime(a,l);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2800,l),c.frequency.exponentialRampToValueAtTime(900,l+.28);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,l),u.gain.linearRampToValueAtTime(r===o.length-1?.14:.11,l+.015),u.gain.exponentialRampToValueAtTime(.001,l+.34),h.connect(c).connect(u).connect(n),h.start(l),h.stop(l+.36)})}playFairyChime(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[523.25,659.25,783.99,987.77,1046.5,1318.5,1567.98,2093].forEach((s,o)=>{const a=t+o*.055,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(s,a);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.15,a+.015),l.gain.exponentialRampToValueAtTime(.001,a+.42),r.connect(l).connect(e),r.start(a),r.stop(a+.45)})}playCashPickup(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[1174.66,1567.98].forEach((n,s)=>{const o=t+s*.06,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.16,o),r.gain.exponentialRampToValueAtTime(.001,o+.22),a.connect(r).connect(e),a.start(o),a.stop(o+.24)})}playTableScrape(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.9+Math.random()*.2,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(118*n,t),s.frequency.linearRampToValueAtTime(86*n,t+.12),s.frequency.linearRampToValueAtTime(132*n,t+.24);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(340,t),o.Q.value=3.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,t),a.gain.linearRampToValueAtTime(.22,t+.04),a.gain.exponentialRampToValueAtTime(.001,t+.26),s.connect(o).connect(a).connect(e),s.start(t),s.stop(t+.28);const r=this._spawnNoise(.26,t),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(680*n,t),l.frequency.linearRampToValueAtTime(1020*n,t+.14),l.frequency.linearRampToValueAtTime(480*n,t+.25),l.Q.value=2;const h=this.ctx.createGain();h.gain.setValueAtTime(.01,t),h.gain.linearRampToValueAtTime(.18,t+.035),h.gain.exponentialRampToValueAtTime(.001,t+.25),r.connect(l).connect(h).connect(e)}playButtonTap(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(760,t),n.frequency.exponentialRampToValueAtTime(380,t+.038);const s=this.ctx.createGain();s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.042),n.connect(s).connect(e),n.start(t),n.stop(t+.048)}playWoodSlam(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(148,t),n.frequency.exponentialRampToValueAtTime(34,t+.27);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(460,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.62,t),o.gain.exponentialRampToValueAtTime(.001,t+.29),n.connect(s).connect(o).connect(e),n.start(t),n.stop(t+.31);const a=this._spawnNoise(.19,t),r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1200,t),r.Q.value=.9;const l=this.ctx.createGain();l.gain.setValueAtTime(.38,t),l.gain.exponentialRampToValueAtTime(.001,t+.185),a.connect(r).connect(l).connect(e)}playBatCrack(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.96+Math.random()*.08,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(560*n,t),s.frequency.exponentialRampToValueAtTime(140,t+.095);const o=this.ctx.createGain();o.gain.setValueAtTime(.7,t),o.gain.exponentialRampToValueAtTime(.001,t+.145),s.connect(o).connect(e),s.start(t),s.stop(t+.16);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(1320*n,t),a.frequency.exponentialRampToValueAtTime(640,t+.065);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(e),a.start(t),a.stop(t+.085);const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(135,t),l.frequency.exponentialRampToValueAtTime(36,t+.18);const h=this.ctx.createGain();h.gain.setValueAtTime(.45,t),h.gain.exponentialRampToValueAtTime(.001,t+.19),l.connect(h).connect(e),l.start(t),l.stop(t+.2);const c=this._spawnNoise(.09,t),u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(2100,t),u.Q.value=1.9;const d=this.ctx.createGain();d.gain.setValueAtTime(.58,t),d.gain.exponentialRampToValueAtTime(.001,t+.085),c.connect(u).connect(d).connect(e)}playGlassCrash(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[2450,3180,4280,5620,3890].forEach((r,l)=>{const h=t+l*.015,c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(r+Math.random()*220,h);const u=this.ctx.createGain();u.gain.setValueAtTime(.085,h),u.gain.exponentialRampToValueAtTime(.001,t+.22+l*.03),c.connect(u).connect(e),c.start(h),c.stop(t+.32)});const s=this._spawnNoise(.16,t),o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(3800,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.15,t),a.gain.exponentialRampToValueAtTime(.001,t+.155),s.connect(o).connect(a).connect(e)}playBeerSpray(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.46,t),s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(2200,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.25,t),o.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(s).connect(o).connect(e)}playRecordScratch(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(640,t),n.frequency.exponentialRampToValueAtTime(110,t+.16),n.frequency.exponentialRampToValueAtTime(790,t+.24),n.frequency.exponentialRampToValueAtTime(88,t+.38);const s=this.ctx.createGain();s.gain.setValueAtTime(.23,t),s.gain.exponentialRampToValueAtTime(.001,t+.4),n.connect(s).connect(e),n.start(t),n.stop(t+.42);const o=this._spawnNoise(.35,t),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1800,t),a.Q.value=2.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(a).connect(r).connect(e)}playPintDrink(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[330,440,587,660].forEach((n,s)=>{const o=t+s*.07,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.17,o),r.gain.exponentialRampToValueAtTime(.001,o+.18),a.connect(r).connect(e),a.start(o),a.stop(o+.2)})}playChugCelebration(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();for(let r=0;r<5;r++){const l=t+.55+r*.34,h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(160,l),h.frequency.exponentialRampToValueAtTime(340,l+.12),h.frequency.exponentialRampToValueAtTime(140,l+.22);const c=this.ctx.createGain();c.gain.setValueAtTime(.01,l),c.gain.linearRampToValueAtTime(.29,l+.06),c.gain.exponentialRampToValueAtTime(.001,l+.24),h.connect(c).connect(e),h.start(l),h.stop(l+.26)}const n=t+2.45,s=this._spawnNoise(.55,n),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1100,n),o.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,n),a.gain.linearRampToValueAtTime(.22,n+.08),a.gain.exponentialRampToValueAtTime(.001,n+.54),s.connect(o).connect(a).connect(e),[220,277.18,329.63,440].forEach(r=>{const l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createGain();h.gain.setValueAtTime(.12,n),h.gain.exponentialRampToValueAtTime(.001,n+1.15),l.connect(h).connect(e),l.start(n),l.stop(n+1.2)})}playCrowdOoh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[215,272,328,392].forEach((n,s)=>{const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(n*(1.14+s*.015),t),o.frequency.exponentialRampToValueAtTime(n*.86,t+.44);const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=640+s*70,a.Q.value=2.4;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,t),r.gain.linearRampToValueAtTime(.075,t+.06),r.gain.exponentialRampToValueAtTime(.001,t+.47),o.connect(a).connect(r).connect(e),o.start(t),o.stop(t+.5)})}playKO(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(26,t+.65);const s=this.ctx.createGain();s.gain.setValueAtTime(.75,t),s.gain.exponentialRampToValueAtTime(.001,t+.72),n.connect(s).connect(e),n.start(t),n.stop(t+.75),[880,1318.5,2112].forEach((l,h)=>{const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,t+.03);const u=this.ctx.createGain();u.gain.setValueAtTime(h===0?.16:.07,t+.03),u.gain.exponentialRampToValueAtTime(.001,t+.82),c.connect(u).connect(e),c.start(t+.03),c.stop(t+.85)});const o=this._spawnNoise(.28,t),a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1600,t),a.frequency.exponentialRampToValueAtTime(140,t+.27);const r=this.ctx.createGain();r.gain.setValueAtTime(.32,t),r.gain.exponentialRampToValueAtTime(.001,t+.27),o.connect(a).connect(r).connect(e)}_playGuitarStab(t,e,n=.26,s=.075){const o=this._musicOut(),a=this.ctx.createWaveShaper();a.curve=this._driveCurve;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1150,e),r.Q.value=.85;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(s,e+.012),l.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(r).connect(l).connect(o),t.forEach(h=>{const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(h,e),c.connect(a),c.start(e),c.stop(e+n+.02)})}startJukebox(){if(this.isMusicPlaying)return;this.isMusicPlaying=!0;const t=[82.41,82.41,98,103.83,123.47,110,98,82.41,82.41,82.41,123.47,138.59,146.83,138.59,123.47,98,110,110,130.81,138.59,164.81,146.83,130.81,110,123.47,123.47,146.83,123.47,110,98,92.5,82.41],e={0:{freqs:[164.81,246.94,329.63],dur:.28,gain:.072},6:{freqs:[196,293.66],dur:.16,gain:.055},8:{freqs:[164.81,246.94,329.63],dur:.24,gain:.068},13:{freqs:[293.66,392],dur:.15,gain:.05},16:{freqs:[220,329.63,440],dur:.3,gain:.072},22:{freqs:[196,293.66],dur:.16,gain:.055},24:{freqs:[246.94,369.99],dur:.24,gain:.07},28:{freqs:[220,329.63],dur:.2,gain:.065},30:{freqs:[196,246.94],dur:.15,gain:.055}};this.musicTimer=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime,s=this.beatStep%32,o=s%8;this.beatStep++;const a=this._musicOut(),r=t[s],l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(r,n);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(o===0?520:380,n),c.frequency.exponentialRampToValueAtTime(160,n+.19);const u=this.ctx.createGain();if(u.gain.setValueAtTime(o===0?.11:.085,n),u.gain.exponentialRampToValueAtTime(.001,n+.21),l.connect(u),h.connect(c).connect(u),u.connect(a),l.start(n),h.start(n),l.stop(n+.22),h.stop(n+.22),o===0||o===4||s%16===11){const b=this.ctx.createOscillator();b.type="sine",b.frequency.setValueAtTime(125,n),b.frequency.exponentialRampToValueAtTime(36,n+.1);const v=this.ctx.createGain();v.gain.setValueAtTime(o===0?.18:.14,n),v.gain.exponentialRampToValueAtTime(.001,n+.12),b.connect(v).connect(a),b.start(n),b.stop(n+.13)}if(o===2||o===6){const b=this._spawnNoise(.11,n),v=this.ctx.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(1650,n),v.Q.value=.9;const P=this.ctx.createGain();P.gain.setValueAtTime(.085,n),P.gain.exponentialRampToValueAtTime(.001,n+.105),b.connect(v).connect(P).connect(a);const A=this.ctx.createOscillator();A.type="triangle",A.frequency.setValueAtTime(195,n),A.frequency.exponentialRampToValueAtTime(95,n+.06);const R=this.ctx.createGain();R.gain.setValueAtTime(.075,n),R.gain.exponentialRampToValueAtTime(.001,n+.065),A.connect(R).connect(a),A.start(n),A.stop(n+.07)}const d=s===15||s===31,f=d?.17:.045,g=this._spawnNoise(f,n),_=this.ctx.createBiquadFilter();_.type="highpass",_.frequency.setValueAtTime(d?5800:7200,n);const m=this.ctx.createGain(),p=d?.045:o%2===0?.036:.022;m.gain.setValueAtTime(p,n),m.gain.exponentialRampToValueAtTime(.001,n+f),g.connect(_).connect(m).connect(a);const x=e[s];x&&(o===0||Math.random()<.78)&&this._playGuitarStab(x.freqs,n,x.dur,x.gain)},215)}stopJukebox(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null),this.isMusicPlaying=!1}}const H_=180,V_=3,W_=12,X_=36,Hc=[15254670,13210197,11037748,15980972],Eo=[14207670,12759450,15261648],Vc=[16777215,14743039,12118271],Wc=[16769126,16760366,16777215,16751398];class q_{constructor(t){this.scene=t,this.particles=[],this.flashes=[],this.sparkGeo=new Ft(.048,.048,.14),this.foamGeo=new me(.055,6,5),this.ringGeo=new Qr(.1,.24,20),this.splinterGeo=new Ft(.036,.016,.19),this.dustGeo=new jr(.085,0),this.starGeo=new ps(.09,0),this.sweatGeo=new Ft(.026,.026,.095),this._geosByType={spark:this.sparkGeo,foam:this.foamGeo,splinter:this.splinterGeo,star:this.starGeo,sweat:this.sweatGeo},this._matCache=new Map,this._meshPools={spark:[],foam:[],splinter:[],star:[],sweat:[]},this._lightPool=[];for(let e=0;e<V_;e++){const n=new kn(16777215,0,4.2);n.position.set(0,-20,0),this.scene.add(n),this._lightPool.push({light:n,life:0,maxLife:.18,peakIntensity:0})}this._ringPool=[];for(let e=0;e<W_;e++){const n=new tn({color:16764764,transparent:!0,opacity:0,side:mn,depthWrite:!1}),s=new N(this.ringGeo,n);s.visible=!1,this.scene.add(s),this._ringPool.push({mesh:s,mat:n,life:0,maxLife:.2,delay:0,startScale:.8,endScale:5,startOpacity:.92})}this._dustPool=[];for(let e=0;e<X_;e++){const n=new tn({color:Eo[e%Eo.length],transparent:!0,opacity:0,depthWrite:!1}),s=new N(this.dustGeo,n);s.visible=!1,this.scene.add(s),this._dustPool.push({mesh:s,mat:n,vel:new w,life:0,maxLife:.45,startScale:.65,endScale:2.6,startOpacity:.52,rotSpeed:0})}this._tmpPos=new w,this._tmpDir=new w,this._tmpLook=new w}_getMat(t){let e=this._matCache.get(t);return e||(e=new tn({color:t}),this._matCache.set(t,e)),e}_acquireMesh(t,e){const n=this._meshPools[t],s=this._getMat(e);if(n.length>0){const a=n.pop();return a.material=s,a.visible=!0,a.scale.set(1,1,1),a.rotation.set(0,0,0),a}const o=new N(this._geosByType[t],s);return this.scene.add(o),o}_releaseParticle(t){const e=this.particles[t];e.mesh.visible=!1,this._meshPools[e.type].push(e.mesh);const n=this.particles.length-1;t!==n&&(this.particles[t]=this.particles[n]),this.particles.pop()}_pushParticle(t){this.particles.length>=H_&&this._releaseParticle(0),this.particles.push(t)}_spawnLight(t,e,n=6.5,s=3.8,o=.18){let a=this._lightPool[0];for(let r=0;r<this._lightPool.length;r++){if(this._lightPool[r].life<=0){a=this._lightPool[r];break}this._lightPool[r].life<a.life&&(a=this._lightPool[r])}a.light.position.set(t.x,t.y,t.z),a.light.color.setHex(e),a.light.distance=s,a.light.intensity=n,a.peakIntensity=n,a.life=o,a.maxLife=o}_spawnRing(t,e,n=.18,s=5.2,o=.85,a=.92,r=0){let l=this._ringPool[0];for(let h=0;h<this._ringPool.length;h++){if(this._ringPool[h].life<=0){l=this._ringPool[h];break}this._ringPool[h].life<l.life&&(l=this._ringPool[h])}l.mesh.position.set(t.x,t.y,t.z),l.mesh.scale.setScalar(o),l.mat.color.setHex(e),l.mat.opacity=r>0?0:a,l.mesh.visible=r<=0,l.life=n,l.maxLife=n,l.delay=r,l.startScale=o,l.endScale=s,l.startOpacity=a}spawnHitBurst(t,e=16764764,n=14,s=4.6){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,e,6.5,3.8,.18),this._spawnRing(this._tmpPos,e,.18,5.2,.85,.92,0);for(let o=0;o<n;o++){const a=o%3===0?16777215:e,r=this._acquireMesh("spark",a);r.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.8+.15,Math.random()-.5).normalize();const l=s*(.5+Math.random()*.85),h=this._tmpDir.x*l,c=this._tmpDir.y*l,u=this._tmpDir.z*l;this._tmpLook.set(this._tmpPos.x+h,this._tmpPos.y+c,this._tmpPos.z+u),r.lookAt(this._tmpLook);const d=.32+Math.random()*.22;this._pushParticle({type:"spark",mesh:r,vx:h,vy:c,vz:u,rx:0,ry:0,rz:0,life:d,maxLife:d,gravity:11,drag:1.5,bounce:0,alignVel:!0,baseScale:1})}}}spawnBeerSpray(t,e=24){if(t){this._tmpPos.set(t.x,t.y,t.z);for(let n=0;n<e;n++){const s=n%2===0?16775388:16041038,o=this._acquireMesh("foam",s);o.position.copy(this._tmpPos);const a=(Math.random()-.5)*4.2,r=1.8+Math.random()*3.4,l=(Math.random()-.2)*4.2,h=.55+Math.random()*.35;this._pushParticle({type:"foam",mesh:o,vx:a,vy:r,vz:l,rx:0,ry:0,rz:0,life:h,maxLife:h,gravity:9.5,drag:.6,bounce:.25,alignVel:!1,baseScale:.8+Math.random()*.55})}}}spawnGlassShards(t,e=13204264,n=20){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16771235,4.2,3,.14),this._spawnRing(this._tmpPos,16774351,.14,3.6,.75,.85,0);const s=[e,16774614,14218751,e];for(let o=0;o<n;o++){const a=s[o%s.length],r=this._acquireMesh("splinter",a);r.position.set(this._tmpPos.x+(Math.random()-.5)*.16,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.16),r.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const l=Math.random()*Math.PI*2,h=2.2+Math.random()*4.8,c=.65+Math.random()*.4;this._pushParticle({type:"splinter",mesh:r,vx:Math.cos(l)*h,vy:1.8+Math.random()*3.5,vz:Math.sin(l)*h,rx:(Math.random()-.5)*22,ry:(Math.random()-.5)*22,rz:(Math.random()-.5)*22,life:c,maxLife:c,gravity:13.5,drag:.45,bounce:.42,alignVel:!1,baseScale:.55+Math.random()*.55})}}spawnWoodSplinters(t,e=14){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765565,4.5,3.2,.14);for(let n=0;n<e;n++){const s=Hc[n%Hc.length],o=this._acquireMesh("splinter",s);o.position.set(this._tmpPos.x+(Math.random()-.5)*.18,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.18),o.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const a=Math.random()*Math.PI*2,r=2.4+Math.random()*4.2,l=Math.cos(a)*r,h=2+Math.random()*3.8,c=Math.sin(a)*r,u=.52+Math.random()*.36;this._pushParticle({type:"splinter",mesh:o,vx:l,vy:h,vz:c,rx:(Math.random()-.5)*18,ry:(Math.random()-.5)*18,rz:(Math.random()-.5)*18,life:u,maxLife:u,gravity:13.5,drag:.8,bounce:.38,alignVel:!1,baseScale:.75+Math.random()*.7})}}}spawnDustPuff(t,e=10){if(!t)return;const n=Math.max(.08,t.y);for(let s=0;s<e;s++){let o=this._dustPool[0];for(let h=0;h<this._dustPool.length;h++){if(this._dustPool[h].life<=0){o=this._dustPool[h];break}this._dustPool[h].life<o.life&&(o=this._dustPool[h])}const a=Math.random()*Math.PI*2,r=.08+Math.random()*.25,l=.9+Math.random()*1.9;o.mesh.position.set(t.x+Math.cos(a)*r,n+Math.random()*.12,t.z+Math.sin(a)*r),o.mesh.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),o.vel.set(Math.cos(a)*l,.45+Math.random()*.85,Math.sin(a)*l),o.mat.color.setHex(Eo[s%Eo.length]),o.startScale=.55+Math.random()*.45,o.endScale=o.startScale*(2.4+Math.random()*1.1),o.startOpacity=.46+Math.random()*.14,o.mat.opacity=o.startOpacity,o.mesh.scale.setScalar(o.startScale),o.mesh.visible=!0,o.maxLife=.36+Math.random()*.24,o.life=o.maxLife,o.rotSpeed=(Math.random()-.5)*3.5}}spawnKoBurst(t){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765517,10.5,5.8,.36),this._spawnRing(this._tmpPos,16777215,.22,6.2,.9,.98,0),this._spawnRing(this._tmpPos,16762939,.36,9.2,.7,.92,.055);const e=14;for(let n=0;n<e;n++){const s=Wc[n%Wc.length],o=this._acquireMesh("star",s);o.position.copy(this._tmpPos);const a=n/e*Math.PI*2+(Math.random()-.5)*.28,r=.25+Math.random()*.7,l=4.2+Math.random()*3.4,h=Math.cos(a)*l,c=r*l,u=Math.sin(a)*l,d=.62+Math.random()*.28;this._pushParticle({type:"star",mesh:o,vx:h,vy:c,vz:u,rx:(Math.random()-.5)*12,ry:(Math.random()-.5)*14,rz:(Math.random()-.5)*12,life:d,maxLife:d,gravity:7.5,drag:1.3,bounce:0,alignVel:!1,baseScale:.95+Math.random()*.55})}for(let n=0;n<20;n++){const s=n%3===0?16777215:16766034,o=this._acquireMesh("spark",s);o.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).normalize();const a=5.5+Math.random()*4.5,r=this._tmpDir.x*a,l=this._tmpDir.y*a,h=this._tmpDir.z*a;this._tmpLook.set(this._tmpPos.x+r,this._tmpPos.y+l,this._tmpPos.z+h),o.lookAt(this._tmpLook);const c=.42+Math.random()*.24;this._pushParticle({type:"spark",mesh:o,vx:r,vy:l,vz:h,rx:0,ry:0,rz:0,life:c,maxLife:c,gravity:10.5,drag:1.6,bounce:0,alignVel:!0,baseScale:1.25})}this._tmpLook.set(this._tmpPos.x,.1,this._tmpPos.z),this.spawnDustPuff(this._tmpLook,8)}spawnSweatSplash(t,e=null,n=10){if(!t)return;this._tmpPos.set(t.x,t.y,t.z);let s=0,o=0;if(e){const a=Math.hypot(e.x||0,e.z||0)||1;s=(e.x||0)/a,o=(e.z||0)/a}else{const a=Math.random()*Math.PI*2;s=Math.cos(a),o=Math.sin(a)}for(let a=0;a<n;a++){const r=Vc[a%Vc.length],l=this._acquireMesh("sweat",r);l.position.copy(this._tmpPos);const h=.65,c=2.8+Math.random()*3.2,u=(s+(Math.random()-.5)*h)*c,d=1.6+Math.random()*2.5,f=(o+(Math.random()-.5)*h)*c;this._tmpLook.set(this._tmpPos.x+u,this._tmpPos.y+d,this._tmpPos.z+f),l.lookAt(this._tmpLook);const g=.28+Math.random()*.2;this._pushParticle({type:"sweat",mesh:l,vx:u,vy:d,vz:f,rx:0,ry:0,rz:0,life:g,maxLife:g,gravity:13.5,drag:1.2,bounce:0,alignVel:!0,baseScale:.85+Math.random()*.45})}}update(t,e){for(let n=this.particles.length-1;n>=0;n--){const s=this.particles[n];if(s.life-=t,s.life<=0){this._releaseParticle(n);continue}const o=Math.max(0,1-s.drag*t);s.vx*=o,s.vz*=o,s.vy-=s.gravity*t;const a=s.mesh.position;a.x+=s.vx*t,a.y+=s.vy*t,a.z+=s.vz*t,s.bounce>0&&a.y<.025&&(a.y=.025,s.vy=Math.abs(s.vy)*s.bounce,s.vx*=.68,s.vz*=.68,s.rx*=.5,s.ry*=.5,s.rz*=.5),s.alignVel?(this._tmpLook.set(a.x+s.vx,a.y+s.vy,a.z+s.vz),s.mesh.lookAt(this._tmpLook)):(s.rx!==0||s.ry!==0||s.rz!==0)&&(s.mesh.rotation.x+=s.rx*t,s.mesh.rotation.y+=s.ry*t,s.mesh.rotation.z+=s.rz*t);const r=s.life/s.maxLife,l=Math.max(.05,Math.min(1,r*1.45))*s.baseScale;s.mesh.scale.setScalar(l)}for(let n=0;n<this._lightPool.length;n++){const s=this._lightPool[n];if(!(s.life<=0))if(s.life-=t,s.life<=0)s.life=0,s.light.intensity=0;else{const o=s.life/s.maxLife;s.light.intensity=s.peakIntensity*o*o}}for(let n=0;n<this._ringPool.length;n++){const s=this._ringPool[n];if(s.life<=0)continue;if(s.delay>0){s.delay-=t,s.delay<=0&&(s.mesh.visible=!0,s.mat.opacity=s.startOpacity);continue}if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=1-s.life/s.maxLife,a=1-(1-o)*(1-o);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*a),s.mat.opacity=s.startOpacity*(1-o),e&&s.mesh.lookAt(e.position)}for(let n=0;n<this._dustPool.length;n++){const s=this._dustPool[n];if(s.life<=0)continue;if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=Math.max(0,1-3.2*t);s.vel.x*=o,s.vel.z*=o,s.vel.y=s.vel.y*Math.max(0,1-2*t)+.25*t,s.mesh.position.addScaledVector(s.vel,t),s.mesh.rotation.y+=s.rotSpeed*t;const a=1-s.life/s.maxLife,r=1-(1-a)*(1-a);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*r),s.mat.opacity=s.startOpacity*(1-a)*(1-a)}}}const Xc={light:14,heavy:[24,18,42],bat:[32,16,56],ko:[45,25,35,25,92],dodge:10,chug:[20,60,20,60,20,60,50],shove:[18,12,22],milestone:[16,20,28],tap:8};function Ae(i="light"){if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;const t=Xc[i]??Xc.light;try{return!!navigator.vibrate(t)}catch{return!1}}const Y_=[3,5,8,12];function $_(i){return!Number.isFinite(i)||i<3?!1:Y_.includes(i)?!0:i>12&&(i-12)%4===0}function $h(i){return!Number.isFinite(i)||i<3?null:i>=12?{label:"ICE & FUEL LEGEND!",color:"#ff5e3a"}:i>=8?{label:"BAR CLEARING!",color:"#ffae33"}:i>=5?{label:"KIRKWOOD HEAT",color:"#52d1ff"}:{label:"WARMING UP",color:"#ffd966"}}const qc=new WeakMap;function ii(i,t=""){if(!Array.isArray(i)||i.length===0)return t;if(i.length===1)return i[0]??t;const e=qc.get(i);let n=Math.floor(Math.random()*i.length);return n===e&&(n=(n+1+Math.floor(Math.random()*(i.length-1)))%i.length),qc.set(i,n),i[n]??t}const K_="",Yc="ice_and_fuel_high_scores_v1",Z_=45e3,J_=18e3;function j_(i){return(i||"").trim().replace(/\/+$/,"")}function Q_(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}class tv{constructor(){this.dbUrl=j_(K_),this.isGlobal=!!this.dbUrl,this.sessionId=Q_(),this.onlineCount=1,this.scores=this._loadLocalScores(),this.listeners=new Set,this._timer=null,this._currentFighter="WALLA"}subscribe(t){return this.listeners.add(t),t(this.getSnapshot()),()=>this.listeners.delete(t)}getSnapshot(){return{isGlobal:this.isGlobal,onlineCount:this.onlineCount,scores:this.scores}}_emit(){const t=this.getSnapshot();this.listeners.forEach(e=>e(t))}_loadLocalScores(){try{const t=localStorage.getItem(Yc);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch{return[]}}_saveLocalScores(t){try{localStorage.setItem(Yc,JSON.stringify(t.slice(0,12)))}catch{}}_sortScores(t){return[...t].sort((e,n)=>(n.barTab||0)-(e.barTab||0)||(n.maxCombo||0)-(e.maxCombo||0)).slice(0,10)}startPresence(t="WALLA"){if(this._currentFighter=t,!this.isGlobal){this.onlineCount=1,this._emit();return}const e=async()=>{try{await fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({ts:Date.now(),fighter:this._currentFighter})});const n=await fetch(`${this.dbUrl}/presence.json`);if(n.ok){const s=await n.json(),o=Date.now();let a=0;if(s&&typeof s=="object")for(const r of Object.values(s))r&&typeof r.ts=="number"&&o-r.ts<Z_&&(a+=1);this.onlineCount=Math.max(1,a)}}catch{}await this.refreshScores()};e(),this._timer&&clearInterval(this._timer),this._timer=setInterval(e,J_),window.addEventListener("beforeunload",()=>{try{fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"DELETE",keepalive:!0})}catch{}})}setFighter(t){this._currentFighter=t||"WALLA"}async refreshScores(){if(!this.isGlobal)return this.scores=this._sortScores(this._loadLocalScores()),this._emit(),this.scores;try{const t=await fetch(`${this.dbUrl}/scores.json`);if(t.ok){const e=await t.json(),n=e&&typeof e=="object"?Object.values(e):[];this.scores=this._sortScores(n)}}catch{}return this._emit(),this.scores}async submitScore({fighter:t,barTab:e,maxCombo:n,takedownCount:s,won:o}){const a={fighter:String(t||"WALLA").slice(0,18),barTab:Number(e)||0,maxCombo:Number(n)||0,takedownCount:Number(s)||0,won:!!o,ts:Date.now()},r=this._sortScores([...this._loadLocalScores(),a]);if(this._saveLocalScores(r),this.isGlobal)try{return await fetch(`${this.dbUrl}/scores.json`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),await this.refreshScores(),a}catch{}return this.scores=r,this._emit(),a}}function $c(i,t,e){if(!i)return;if(!t||t.length===0){i.innerHTML='<div class="lb-empty">No bar tabs posted yet — clear Ice &amp; Fuel to claim #1!</div>';return}i.innerHTML=t.slice(0,8).map((s,o)=>{const a=o===0?"🥇":o===1?"🥈":o===2?"🥉":`#${o+1}`;return`
        <div class="lb-row ${o===0?"top1":""}">
          <span class="lb-rank">${a}</span>
          <span class="lb-fighter">${s.fighter}</span>
          <span class="lb-meta">${s.maxCombo}x · ${s.takedownCount} TD</span>
          <span class="lb-tab">$${s.barTab}</span>
        </div>
      `}).join("");const n=i.parentElement?.querySelector(".lb-mode-badge");n&&(n.textContent=e?"LIVE GLOBAL":"LOCAL BOARD")}class ev{constructor(){this.hudEl=document.getElementById("hud"),this.worldUi=document.getElementById("world-ui"),this.playerNameEl=document.getElementById("player-name"),this.playerTabEl=document.getElementById("player-tab"),this.hpSegmentsEl=document.getElementById("player-hp-segments"),this.tokensEl=document.getElementById("player-tokens"),this.batBadge=document.getElementById("bat-badge"),this.batSwingsEl=document.getElementById("bat-swings"),this.comboBadge=document.getElementById("combo-badge"),this.comboCount=document.getElementById("combo-count"),this.comboRankEl=document.getElementById("combo-rank"),this.timerEl=document.getElementById("match-timer"),this.brawlCountEl=document.getElementById("brawl-count"),this.toastEl=document.getElementById("toast-banner"),this.enemyBars=[{root:document.getElementById("enemy-bar-0"),name:document.getElementById("enemy-name-0"),status:document.getElementById("enemy-status-0"),fill:document.getElementById("enemy-hp-0")},{root:document.getElementById("enemy-bar-1"),name:document.getElementById("enemy-name-1"),status:document.getElementById("enemy-status-1"),fill:document.getElementById("enemy-hp-1")}],this.keyF=document.getElementById("hud-key-f"),this.btnPunch=document.getElementById("hud-btn-punch"),this.btnShove=document.getElementById("hud-btn-shove"),this.dialogueBanner=document.getElementById("dialogue-banner"),this.dialogueSpeaker=document.getElementById("dialogue-speaker"),this.dialogueText=document.getElementById("dialogue-text"),this.dialogueTimer=0,this.actionHint=document.getElementById("action-hint"),this.actionHintKey=document.getElementById("action-hint-key"),this.actionHintText=document.getElementById("action-hint-text"),this.hitFlashEl=document.getElementById("hit-flash"),this.blackoutEl=document.getElementById("blackout-overlay"),this.hpSegs=[];for(let e=0;e<10;e++){const n=document.createElement("div");n.className="hp-seg filled",this.hpSegmentsEl.appendChild(n),this.hpSegs.push(n)}this.tokenEls=[];for(let e=0;e<3;e++){const n=document.createElement("div");n.className="token-coin",this.tokensEl.appendChild(n),this.tokenEls.push(n)}this.promptEl=document.createElement("div"),this.promptEl.className="world-prompt hidden",this.promptEl.innerHTML='<div class="world-reticle"></div><div class="world-tag"><span class="k">F</span><span class="lbl">BAR SLIDE</span></div>',this.worldUi.appendChild(this.promptEl),this._projVec=new w,this._headVec=new w,this.nameplates=new Map,this.onPromptClick=null,this._lastCombo=0,this._toastHideTimer=null,this._toastRemoveTimer=null;const t=e=>{e.stopPropagation(),e.cancelable&&e.preventDefault(),this.onPromptClick&&this.onPromptClick()};this.promptEl.addEventListener("mousedown",t),this.promptEl.addEventListener("touchstart",t,{passive:!1})}setVisible(t){if(this.hudEl.classList.toggle("hidden",!t),!t){this.promptEl.classList.add("hidden");for(const e of this.nameplates.values())e.el.classList.add("hidden")}}showToast(t,e=2600){!this.toastEl||!t||(this._toastHideTimer&&clearTimeout(this._toastHideTimer),this._toastRemoveTimer&&clearTimeout(this._toastRemoveTimer),this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastEl.offsetWidth,this.toastEl.classList.add("show"),this._toastHideTimer=setTimeout(()=>{this.toastEl.classList.remove("show"),this._toastRemoveTimer=setTimeout(()=>{this.toastEl.classList.add("hidden")},220)},e))}updateNameplates(t,e,n,s){if(!s){for(const l of this.nameplates.values())l.el.classList.add("hidden");return}const o=window.innerWidth<=760,a=t.find(l=>l.profile.role==="player");let r=null;if(o&&a){const l=[];for(const h of t){if(h===a||e.includes(h)||h.state==="ko")continue;const c=a.position.distanceTo(h.position);c<3.2&&l.push({id:h.profile.id,d:c})}l.sort((h,c)=>h.d-c.d),r=new Set(l.slice(0,2).map(h=>h.id))}for(const l of t){let h=this.nameplates.get(l.profile.id);if(!h){const _=document.createElement("div");_.className="world-nameplate",_.innerHTML='<div class="nameplate-pill"></div><div class="nameplate-hp hidden"><div class="nameplate-hp-fill"></div></div>',this.worldUi.appendChild(_),h={el:_,pill:_.querySelector(".nameplate-pill"),hpWrap:_.querySelector(".nameplate-hp"),hpFill:_.querySelector(".nameplate-hp-fill")},this.nameplates.set(l.profile.id,h)}const c=e.includes(l);if(!l.root.visible){h.el.classList.add("hidden");continue}if(o&&!(l===a||c&&l.state!=="ko"||r&&r.has(l.profile.id))){h.el.classList.add("hidden");continue}l.getHeadWorldPosition(this._headVec),this._headVec.y+=.1;const u=this._project(this._headVec,n);if(!(u.visible&&u.x>-60&&u.x<window.innerWidth+60&&u.y>-40&&u.y<window.innerHeight+40)){h.el.classList.add("hidden");continue}h.el.classList.remove("hidden"),h.el.style.left=`${u.x}px`,h.el.style.top=`${u.y}px`;const f=l.profile.role==="player"?"role-player":l.profile.role==="bartender"?"role-bartender":c?`role-enemy ${l.profile.accent==="blue"?"accent-blue":""}`:"role-regular";h.el.className=`world-nameplate ${f} ${l.state==="ko"?"ko":""}`,h.pill.textContent=l.state==="ko"?`${l.profile.name} · KO`:l.profile.name;const g=l.profile.role!=="player"&&l.profile.role!=="bartender"&&l.state!=="ko"&&(c||l.hp<l.maxHp);h.hpWrap.classList.toggle("hidden",!g),g&&(h.hpFill.style.width=`${Math.max(0,l.hp/l.maxHp*100)}%`)}}updateFairyNameplate(t,e,n){let s=this.nameplates.get("skylar_starboi");if(!s){const r=document.createElement("div");r.className="world-nameplate role-fairy hidden",r.innerHTML='<div class="nameplate-pill">✨ SKYLAR THE STARBOI ✨</div>',this.worldUi.appendChild(r),s={el:r},this.nameplates.set("skylar_starboi",s)}if(!n||!t||!t.active){s.el.classList.add("hidden");return}t.getHeadWorldPosition(this._headVec);const o=this._project(this._headVec,e);if(!(o.visible&&o.x>-100&&o.x<window.innerWidth+100&&o.y>-40&&o.y<window.innerHeight+40)){s.el.classList.add("hidden");return}s.el.classList.remove("hidden"),s.el.style.left=`${o.x}px`,s.el.style.top=`${o.y}px`}setBlackout(t){this.blackoutEl.style.opacity=String(t)}flashHit(t=!1){this.hitFlashEl.style.background=t?"radial-gradient(circle at center, rgba(255, 70, 50, 0.2), rgba(220, 30, 25, 0.55))":"radial-gradient(circle at center, rgba(255, 220, 120, 0.16), rgba(245, 165, 40, 0.22))",this.hitFlashEl.style.opacity="1",setTimeout(()=>{this.hitFlashEl.style.opacity="0"},95)}pulseButton(t){const e=t==="punch"?this.btnPunch:this.btnShove;e&&(e.classList.add("active"),setTimeout(()=>e.classList.remove("active"),130))}showDialogue(t,e,n=3.2){this.dialogueSpeaker.textContent=t,this.dialogueText.textContent=`"${e}"`,this.dialogueBanner.classList.remove("hidden"),this.dialogueTimer=n}setHint(t,e){if(!e){this.actionHint.classList.add("hidden");return}this.actionHintKey.textContent=t,this.actionHintText.textContent=e,this.actionHint.classList.remove("hidden")}spawnFloatingNumber(t,e,n,s=""){const o=this._project(t,n);if(!o.visible)return;const a=document.createElement("div");a.className=`world-damage ${s}`,a.textContent=e,a.style.left=`${o.x}px`,a.style.top=`${o.y}px`,this.worldUi.appendChild(a),setTimeout(()=>a.remove(),760)}updateWorldPrompt(t,e,n,s){if(!t){this.promptEl.classList.add("hidden"),this.keyF&&this.keyF.classList.remove("ready");return}const o=this._project(t,s);if(!o.visible){this.promptEl.classList.add("hidden");return}this.promptEl.classList.remove("hidden"),this.promptEl.style.left=`${o.x}px`,this.promptEl.style.top=`${o.y}px`,this.promptEl.querySelector(".k").textContent=e,this.promptEl.querySelector(".lbl").textContent=n,this.keyF&&this.keyF.classList.add("ready")}_project(t,e){return this._projVec.copy(t).project(e),{visible:this._projVec.z<1,x:(this._projVec.x*.5+.5)*window.innerWidth,y:(-this._projVec.y*.5+.5)*window.innerHeight}}update(t,e){this.dialogueTimer>0&&(this.dialogueTimer-=t,this.dialogueTimer<=0&&this.dialogueBanner.classList.add("hidden")),this.playerNameEl.textContent=e.player.profile.name,this.playerTabEl.textContent=`$${e.barTab}`;const n=Math.max(0,e.player.hp/e.player.maxHp),s=Math.ceil(n*10),o=n<=.3;if(this.hpSegs.forEach((u,d)=>{u.classList.toggle("filled",d<s),u.classList.toggle("low",o&&d<s)}),this.tokenEls.forEach((u,d)=>{u.classList.toggle("spent",d>=e.tokens)}),this.batBadge){const u=typeof e.batSwingsLeft=="number"?e.batSwingsLeft:0;u>0?(this.batBadge.classList.remove("hidden"),this.batBadge.classList.toggle("low",u<=3),this.batSwingsEl?this.batSwingsEl.textContent=String(u):this.batBadge.textContent=`🏏 BAT · ${u}`):(this.batBadge.classList.add("hidden"),this.batBadge.classList.remove("low"))}const a=e.combo||0;if(a>=2){if(this.comboBadge.classList.remove("hidden"),this.comboCount.textContent=String(a),a>this._lastCombo&&(this.comboBadge.classList.remove("pop"),this.comboBadge.offsetWidth,this.comboBadge.classList.add("pop")),this.comboRankEl){const u=e.comboRank,d=typeof u=="string"?u:u?.label||"",f=typeof u=="object"&&u?.color?u.color:"";d?(this.comboRankEl.textContent=d,this.comboRankEl.style.color=f||"",this.comboRankEl.classList.remove("hidden")):this.comboRankEl.classList.add("hidden")}}else this.comboBadge.classList.add("hidden"),this.comboRankEl&&this.comboRankEl.classList.add("hidden");this._lastCombo=a;const r=Math.max(0,Math.ceil(e.timer)),l=Math.floor(r/60),h=r%60;if(this.timerEl.textContent=`${l}:${h<10?"0":""}${h}`,this.brawlCountEl){const u=e.enemies||[],d=typeof e.activeCount=="number"?e.activeCount:u.filter(f=>f&&f.state!=="ko").length;d>0?(this.brawlCountEl.classList.remove("hidden","cleared"),this.brawlCountEl.classList.toggle("intense",d>=3),this.brawlCountEl.textContent=`${d} FIGHTING`):u.length>0?(this.brawlCountEl.classList.remove("hidden","intense"),this.brawlCountEl.classList.add("cleared"),this.brawlCountEl.textContent="BAR CLEARED"):this.brawlCountEl.classList.add("hidden")}const c=e.enemies||[];this.enemyBars.forEach((u,d)=>{if(!u||!u.root)return;const f=c[d];if(!f){u.root.classList.add("hidden");return}u.root.classList.remove("hidden"),u.name.textContent=f.profile.name;const g=Math.max(0,f.hp/f.maxHp*100);u.fill.style.width=`${g}%`,u.root.classList.toggle("ko",f.state==="ko"),u.status.textContent=f.state==="ko"?"KO":f.isDazed?"DAZED!":""})}}function es(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ao(i,t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");if(i.photoUrl){const d=new Image;d.crossOrigin="anonymous",d.onload=()=>{const f=Math.min(d.width,d.height),g=(d.width-f)*.5,_=(d.height-f)*.35;n.drawImage(d,g,_,f,f,0,0,128,128),t.src=e.toDataURL("image/png")},d.src=i.photoUrl;return}const s=i.gender==="female",o=i.skinTone||"#e5b894",a=i.hairColor||"#2a1f1a",r=i.beardColor||a,l=i.shirtColor||"#38465e",h=i.hatColor||"#1f232c",c=n.createRadialGradient(64,48,8,64,64,84);if(c.addColorStop(0,"#2c2530"),c.addColorStop(1,"#12141c"),n.fillStyle=c,n.fillRect(0,0,128,128),i.hairStyle==="curly"&&i.hat==="none"){n.fillStyle=a;const d=[[30,56,17],[98,56,17],[27,74,15],[101,74,15],[34,90,14],[94,90,14]];for(const[f,g,_]of d)n.beginPath(),n.arc(f,g,_,0,Math.PI*2),n.fill()}if(n.save(),n.beginPath(),n.ellipse(64,124,46,26,0,Math.PI,Math.PI*2),n.closePath(),n.fillStyle=l,n.fill(),n.clip(),i.shirtPattern==="plaid"){n.strokeStyle=i.plaidDark||"rgba(0,0,0,0.32)",n.lineWidth=4;for(let d=20;d<=112;d+=14)n.beginPath(),n.moveTo(d,96),n.lineTo(d,128),n.stroke();n.strokeStyle=i.plaidLight||"rgba(255,255,255,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(16,114),n.lineTo(116,114),n.stroke()}else if(i.shirtPattern==="speckle"){n.fillStyle=i.speckleDot||"#dbc2cc";for(let d=0;d<24;d++){const f=24+d*19%82,g=102+d*11%24;n.beginPath(),n.arc(f,g,1.4,0,Math.PI*2),n.fill()}}else i.shirtPattern==="graphic"&&i.graphicColor&&(n.fillStyle=i.graphicColor,n.fillRect(42,113,44,7));n.restore(),n.fillStyle=o,n.fillRect(54,88,20,18),n.fillStyle="rgba(0,0,0,0.14)",n.beginPath(),n.ellipse(64,93,12,5,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(34,62,6,9,0,0,Math.PI*2),n.ellipse(94,62,6,9,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(64,60,29,34,0,0,Math.PI*2),n.fill(),n.fillStyle=s?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.12)",n.beginPath(),n.arc(47,68,7,0,Math.PI*2),n.arc(81,68,7,0,Math.PI*2),n.fill(),i.beard&&!s?(n.fillStyle=r,n.globalAlpha=.88,n.beginPath(),n.moveTo(37,68),n.quadraticCurveTo(40,96,64,96),n.quadraticCurveTo(88,96,91,68),n.quadraticCurveTo(78,75,64,73),n.quadraticCurveTo(50,75,37,68),n.fill(),n.globalAlpha=1):i.stubble&&!s&&(n.fillStyle=r,n.globalAlpha=.28,n.beginPath(),n.moveTo(39,70),n.quadraticCurveTo(42,94,64,94),n.quadraticCurveTo(86,94,89,70),n.quadraticCurveTo(76,76,64,74),n.quadraticCurveTo(52,76,39,70),n.fill(),n.globalAlpha=1),n.strokeStyle=a,n.lineWidth=s?2.4:3.4,n.lineCap="round",n.beginPath(),n.moveTo(43,49),n.quadraticCurveTo(51,46,58,49),n.moveTo(70,49),n.quadraticCurveTo(77,46,85,49),n.stroke();const u=d=>{n.fillStyle="#ffffff",n.beginPath(),n.ellipse(d,58,6.2,s?4.8:4.2,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(s?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(d,58,3.3,0,Math.PI*2),n.fill(),n.fillStyle="#101218",n.beginPath(),n.arc(d,58,1.6,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(d+1.2,56.8,1,0,Math.PI*2),n.fill(),s&&(n.strokeStyle="#1b110d",n.lineWidth=1.6,n.beginPath(),n.arc(d,59,6.2,Math.PI*1.12,Math.PI*1.88),n.stroke())};if(u(51),u(77),n.strokeStyle="rgba(95, 52, 32, 0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(64,58),n.lineTo(62,68),n.lineTo(66,69),n.stroke(),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=1.6,n.beginPath(),n.moveTo(53,76),n.lineTo(75,76),n.quadraticCurveTo(73,86,64,86),n.quadraticCurveTo(55,86,53,76),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=s?"#b8464d":i.beard?"#e0b09a":"#613026",n.lineWidth=s?2.8:2.4,n.beginPath(),n.moveTo(54,78),n.quadraticCurveTo(64,83,74,78),n.stroke()),i.sunglasses?(n.fillStyle="#11131a",n.strokeStyle="#07080b",n.lineWidth=2,n.beginPath(),n.roundRect(38,51,23,14,4),n.roundRect(67,51,23,14,4),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,56),n.lineTo(67,56),n.moveTo(35,55),n.lineTo(38,55),n.moveTo(90,55),n.lineTo(93,55),n.stroke(),n.strokeStyle="rgba(130, 215, 255, 0.45)",n.lineWidth=2,n.beginPath(),n.moveTo(43,62),n.lineTo(50,54),n.moveTo(72,62),n.lineTo(79,54),n.stroke()):i.glasses&&(n.strokeStyle="#16161b",n.lineWidth=2.4,n.fillStyle="rgba(205, 238, 255, 0.14)",n.beginPath(),n.roundRect(40,51,21,14,3),n.roundRect(67,51,21,14,3),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,57),n.lineTo(67,57),n.stroke()),i.hat==="beanie")n.fillStyle=h,n.beginPath(),n.ellipse(64,35,31,20,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(33,32,62,11),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(33,39,62,4);else if(i.hat==="cap")n.fillStyle=h,n.beginPath(),n.ellipse(64,36,30,18,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(34,34,60,7),n.fillStyle="rgba(0,0,0,0.32)",n.beginPath(),n.ellipse(64,41,34,5.5,0,0,Math.PI*2),n.fill();else if(n.fillStyle=a,i.hairStyle==="curly"){const d=[[42,34,13],[55,27,14],[69,27,14],[84,34,13],[35,44,11],[93,44,11]];for(const[f,g,_]of d)n.beginPath(),n.arc(f,g,_,0,Math.PI*2),n.fill()}else i.hairStyle==="swept"||i.hairStyle==="wavy"?(n.beginPath(),n.moveTo(34,50),n.quadraticCurveTo(34,21,66,22),n.quadraticCurveTo(95,23,94,50),n.quadraticCurveTo(82,35,62,38),n.quadraticCurveTo(46,36,34,50),n.closePath(),n.fill(),n.strokeStyle="rgba(255,255,255,0.16)",n.lineWidth=2,n.beginPath(),n.moveTo(46,30),n.quadraticCurveTo(64,25,82,31),n.stroke()):(n.beginPath(),n.ellipse(64,36,29,15,0,Math.PI,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(35,46),n.quadraticCurveTo(50,32,64,34),n.quadraticCurveTo(78,32,93,46),n.lineTo(93,35),n.lineTo(35,35),n.closePath(),n.fill());t.src=e.toDataURL("image/png")}class nv{constructor(t,e,n=null){this.roster=t,this.onUpdate=e,this.onSelectPlayable=n,this.selectedPlayableId=t.find(s=>s.role==="player")?.id||"player",this.modal=document.getElementById("roster-modal"),this.grid=document.getElementById("roster-grid"),this.btnClose=document.getElementById("btn-close-roster"),this.btnApply=document.getElementById("btn-apply-roster"),this.btnReset=document.getElementById("btn-reset-roster"),this.btnClose.addEventListener("click",()=>this.close()),this.btnApply.addEventListener("click",()=>this.close()),this.btnReset.addEventListener("click",()=>{const s=u_();this.roster.splice(0,this.roster.length,...s),this.selectedPlayableId=this.roster.find(o=>o.role==="player")?.id||"player",this.onSelectPlayable&&this.onSelectPlayable(this.selectedPlayableId),this.render(),this.onUpdate(this.roster)})}setSelectedPlayable(t){t&&(this.selectedPlayableId=t,this.isOpen()&&this.render())}getSelectedPlayable(){return this.selectedPlayableId}open(){this.render(),this.modal.classList.remove("hidden")}close(){Fc(this.roster),this.onUpdate(this.roster),this.modal.classList.add("hidden")}isOpen(){return!this.modal.classList.contains("hidden")}render(){this.grid.innerHTML="",this.roster.forEach(t=>{const e=t.role==="bartender",n=!e&&t.id===this.selectedPlayableId,s=document.createElement("div");s.className=`buddy-card${n?" is-playable":""}`,s.dataset.buddyId=t.id;const o=n||t.role==="player"?"role-player":t.role==="enemy"?"role-enemy":e?"role-bartender":"role-regular",a=n?"You (Playing)":t.role==="player"?"Kirkwood OG":t.role==="enemy"?"Rival Buddy":e?"Bartender":"Bar Regular",r=e?"":`
          <div class="buddy-card-actions">
            <button type="button" class="btn-play-as${n?" active":""}" data-play-as="${es(t.id)}">
              ${n?"⭐ Playing As":"🎮 Play As"}
            </button>
          </div>
        `;s.innerHTML=`
        <div class="buddy-card-top">
          <img class="buddy-avatar" alt="${es(t.name)}" />
          <div style="flex:1; min-width:0;">
            <span class="buddy-role-pill ${o}">${a}</span>
            <div class="buddy-field">
              <input type="text" maxlength="20" value="${es(t.name)}" class="input-name" />
            </div>
          </div>
        </div>
        ${t.tagline?`<div class="buddy-tagline" title="${es(t.tagline)}">${es(t.tagline)}</div>`:""}
        <div class="buddy-colors">
          <label>Shirt <input type="color" value="${es(t.shirtColor)}" class="input-shirt" /></label>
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
      `;const l=s.querySelector(".buddy-avatar");Ao(t,l);const h=s.querySelector(".btn-play-as");h&&h.addEventListener("click",()=>{this.selectedPlayableId=t.id,this.onSelectPlayable&&this.onSelectPlayable(t.id),this.render()}),s.querySelector(".input-name").addEventListener("input",c=>{t.name=c.target.value.toUpperCase()||"BUDDY",this.onUpdate(this.roster)}),s.querySelector(".input-shirt").addEventListener("input",c=>{t.shirtColor=c.target.value,Ao(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-hat").addEventListener("change",c=>{t.hat=c.target.value,Ao(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-photo").addEventListener("change",c=>{const u=c.target.files?.[0];if(!u)return;const d=new FileReader;d.onload=()=>{const f=new Image;f.onload=()=>{const g=document.createElement("canvas");g.width=256,g.height=256;const _=g.getContext("2d"),m=Math.min(f.width,f.height);_.drawImage(f,(f.width-m)/2,(f.height-m)*.35,m,m,0,0,256,256),t.photoUrl=g.toDataURL("image/jpeg",.85),Ao(t,l),Fc(this.roster),this.onUpdate(this.roster),s.querySelector(".photo-upload-label").childNodes[0].textContent="📷 Change Face Photo"},f.src=d.result},d.readAsDataURL(u)}),this.grid.appendChild(s)})}}function qo(){if(typeof window>"u")return!1;const i=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t="ontouchstart"in window||(navigator.maxTouchPoints||0)>0,e=window.innerWidth<=900;return!!(i||t||e)}function iv(i){const t=String(i||"").toUpperCase();return t.includes("PINT")||t.includes("DRINK")||t.includes("BEER")||t.includes("COLD")?"🍺":t.includes("BAT")?"🏏":t.includes("SURF")?"🏄":t.includes("BAR")||t.includes("SLIDE")?"🍻":t.includes("POOL")||t.includes("TABLE")?"🎱":t.includes("JUKE")?"🎵":t.includes("THROW")||t.includes("SLAM")||t.includes("TAKEDOWN")?"💥":"⚡"}function Co(i=12){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i)}catch{}}class sv{constructor({onPunch:t=null,onShove:e=null,onDodge:n=null,onInteract:s=null,onCameraDrag:o=null,onFirstTouch:a=null}={}){this.callbacks={onPunch:t,onShove:e,onDodge:n,onInteract:s,onCameraDrag:o,onFirstTouch:a},this.visible=!1,this.forceShow=!1,this.firstTouchFired=!1,this.stickPointerId=null,this.stickCenterX=0,this.stickCenterY=0,this.stickMaxRadius=52,this.stickDeadzone=.14,this.moveVec={x:0,z:0},this.camPointerId=null,this.camLastX=0,this.hasBat=!1,this.dazedNearby=!1,this.isGrabbing=!1,this.contextLabel=null,this._listeners=[],this._mediaQuery=null,this._mountDOM(),this._bindEvents(),this._updateDeviceClass(),this._syncVisibility()}getMoveVector(){return this.visible?{x:this.moveVec.x,z:this.moveVec.z}:{x:0,z:0}}isTouchActive(){return this.forceShow||qo()}setForceShow(t){this.forceShow=!!t,this._updateDeviceClass(),this._syncVisibility()}setVisible(t){this.visible=!!t,this.visible||this._resetAllInputs(),this._syncVisibility()}setHasBat(t){const e=!!t;e!==this.hasBat&&(this.hasBat=e,this.btnPunch.classList.toggle("tc-has-bat",e),this.punchIconEl.textContent=e?"🏏":"🥊",this.punchLabelEl.textContent=e?"BAT":"PUNCH")}setDazedNearby(t){const e=!!t;e!==this.dazedNearby&&(this.dazedNearby=e,this._refreshShoveButton())}setGrabbing(t){const e=!!t;e!==this.isGrabbing&&(this.isGrabbing=e,this._refreshShoveButton())}setContextAction(t){const e=t?String(t).trim():null;e!==this.contextLabel&&(this.contextLabel=e,e?(this.interactIconEl.textContent=iv(e),this.interactLabelEl.textContent=e,this.btnInteract.classList.add("tc-context-active"),this.btnInteract.classList.remove("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","false")):(this.btnInteract.classList.remove("tc-context-active"),this.btnInteract.classList.add("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","true")))}destroy(){this._resetAllInputs();for(const{target:t,type:e,handler:n,options:s}of this._listeners)t.removeEventListener(e,n,s);this._listeners=[],this.root&&this.root.parentNode&&this.root.parentNode.removeChild(this.root)}_mountDOM(){const t=document.getElementById("touch-controls");t&&t.remove();const e=document.createElement("div");e.id="touch-controls",e.className="touch-controls hidden",e.setAttribute("aria-label","Touch Controls");const n=document.createElement("div");n.className="tc-cam-zone",n.setAttribute("aria-hidden","true"),e.appendChild(n);const s=document.createElement("div");s.className="tc-move-zone";const o=document.createElement("div");o.className="tc-stick-base";const a=document.createElement("div");a.className="tc-stick-ring",o.appendChild(a);const r=document.createElement("div");r.className="tc-stick-puck",o.appendChild(r);const l=document.createElement("span");l.className="tc-stick-hint",l.textContent="MOVE",o.appendChild(l),s.appendChild(o),e.appendChild(s);const h=document.createElement("div");h.className="tc-action-pad";const c=document.createElement("button");c.type="button",c.className="tc-btn tc-btn-interact tc-context-hidden",c.setAttribute("aria-hidden","true"),c.innerHTML=`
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
    `,u.appendChild(d),u.appendChild(f),u.appendChild(g),h.appendChild(u),e.appendChild(h),(document.getElementById("app")||document.body).appendChild(e),this.root=e,this.camZone=n,this.moveZone=s,this.stickBase=o,this.stickPuck=r,this.btnInteract=c,this.interactIconEl=c.querySelector(".tc-btn-icon"),this.interactLabelEl=c.querySelector(".tc-btn-label"),this.btnShove=d,this.shoveIconEl=d.querySelector(".tc-btn-icon"),this.shoveLabelEl=d.querySelector(".tc-btn-label"),this.btnDodge=f,this.btnPunch=g,this.punchIconEl=g.querySelector(".tc-btn-icon"),this.punchLabelEl=g.querySelector(".tc-btn-label")}_on(t,e,n,s){t.addEventListener(e,n,s),this._listeners.push({target:t,type:e,handler:n,options:s})}_bindEvents(){this._on(this.root,"touchmove",s=>{s.preventDefault()},{passive:!1}),this._on(this.root,"contextmenu",s=>s.preventDefault());const t=s=>{this.visible&&s.preventDefault()};this._on(document,"gesturestart",t,{passive:!1}),this._on(document,"gesturechange",t,{passive:!1});let e=0;this._on(this.root,"touchend",s=>{const o=Date.now();o-e<300&&s.preventDefault(),e=o},{passive:!1}),this._on(this.moveZone,"pointerdown",s=>this._onStickDown(s)),this._on(this.moveZone,"pointermove",s=>this._onStickMove(s)),this._on(this.moveZone,"pointerup",s=>this._onStickUp(s)),this._on(this.moveZone,"pointercancel",s=>this._onStickUp(s)),this._on(this.moveZone,"lostpointercapture",s=>this._onStickUp(s)),this._on(this.camZone,"pointerdown",s=>this._onCamDown(s)),this._on(this.camZone,"pointermove",s=>this._onCamMove(s)),this._on(this.camZone,"pointerup",s=>this._onCamUp(s)),this._on(this.camZone,"pointercancel",s=>this._onCamUp(s)),this._on(this.camZone,"lostpointercapture",s=>this._onCamUp(s)),this._bindActionButton(this.btnPunch,()=>{Co(this.hasBat?18:12),this.callbacks.onPunch?.()}),this._bindActionButton(this.btnShove,()=>{Co(this.isGrabbing?20:15),this.callbacks.onShove?.()}),this._bindActionButton(this.btnDodge,()=>{Co(10),this.callbacks.onDodge?.()}),this._bindActionButton(this.btnInteract,()=>{this.contextLabel&&(Co([14,24,18]),this.callbacks.onInteract?.())});const n=()=>{this._updateDeviceClass(),this._syncVisibility(),this.stickPointerId!==null&&this._resetStick()};this._on(window,"resize",n),this._on(window,"orientationchange",n),this._on(window,"blur",()=>this._resetAllInputs()),typeof window.matchMedia=="function"&&(this._mediaQuery=window.matchMedia("(pointer: coarse)"),typeof this._mediaQuery.addEventListener=="function"&&this._on(this._mediaQuery,"change",n))}_bindActionButton(t,e){let n=null;this._on(t,"pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this._notifyFirstTouch(),n=o.pointerId;try{t.setPointerCapture(o.pointerId)}catch{}t.classList.add("pressed"),e()});const s=o=>{n!==null&&o.pointerId!==n||(n=null,t.classList.remove("pressed"))};this._on(t,"pointerup",s),this._on(t,"pointercancel",s),this._on(t,"lostpointercapture",s)}_notifyFirstTouch(){this.firstTouchFired||(this.firstTouchFired=!0,this.callbacks.onFirstTouch?.())}_onStickDown(t){if(this.stickPointerId!==null)return;t.preventDefault(),this._notifyFirstTouch(),this.stickPointerId=t.pointerId;try{this.moveZone.setPointerCapture(t.pointerId)}catch{}const e=this.moveZone.getBoundingClientRect(),n=Math.max(46,Math.min(62,(this.stickBase.offsetWidth||116)*.5));this.stickMaxRadius=Math.round(n*.88);const s=n+8,o=Math.max(s,Math.min(e.width-s,t.clientX-e.left)),a=Math.max(s,Math.min(e.height-s,t.clientY-e.top));this.stickCenterX=e.left+o,this.stickCenterY=e.top+a,this.stickBase.style.left=`${o}px`,this.stickBase.style.top=`${a}px`,this.stickBase.classList.add("floating","active"),this._updateStickPosition(t.clientX,t.clientY)}_onStickMove(t){t.pointerId===this.stickPointerId&&(t.preventDefault(),this._updateStickPosition(t.clientX,t.clientY))}_onStickUp(t){this.stickPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.stickPointerId||this._resetStick())}_updateStickPosition(t,e){const n=t-this.stickCenterX,s=e-this.stickCenterY,o=Math.hypot(n,s),a=this.stickMaxRadius,r=Math.min(o,a),l=o>.001?Math.atan2(s,n):0,h=Math.cos(l)*r,c=Math.sin(l)*r;this.stickPuck.style.transform=`translate3d(${h.toFixed(1)}px, ${c.toFixed(1)}px, 0)`;const u=r/a;if(u<=this.stickDeadzone)this.moveVec.x=0,this.moveVec.z=0;else{const d=(u-this.stickDeadzone)/(1-this.stickDeadzone);this.moveVec.x=Math.cos(l)*d,this.moveVec.z=Math.sin(l)*d}}_resetStick(){this.stickPointerId=null,this.moveVec.x=0,this.moveVec.z=0,this.stickPuck.style.transform="translate3d(0px, 0px, 0px)",this.stickBase.classList.remove("active","floating"),this.stickBase.style.left="",this.stickBase.style.top=""}_onCamDown(t){if(this.camPointerId===null){t.preventDefault(),this._notifyFirstTouch(),this.camPointerId=t.pointerId,this.camLastX=t.clientX;try{this.camZone.setPointerCapture(t.pointerId)}catch{}}}_onCamMove(t){if(t.pointerId!==this.camPointerId)return;t.preventDefault();const e=t.clientX-this.camLastX;this.camLastX=t.clientX,Math.abs(e)>.25&&this.callbacks.onCameraDrag?.(e)}_onCamUp(t){this.camPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.camPointerId||(this.camPointerId=null))}_refreshShoveButton(){this.btnShove.classList.remove("tc-pulse-grab","tc-pulse-throw"),this.isGrabbing?(this.btnShove.classList.add("tc-pulse-throw"),this.shoveIconEl.textContent="💥",this.shoveLabelEl.textContent="THROW!"):this.dazedNearby?(this.btnShove.classList.add("tc-pulse-grab"),this.shoveIconEl.textContent="🤼",this.shoveLabelEl.textContent="GRAB!"):(this.shoveIconEl.textContent="✋",this.shoveLabelEl.textContent="SHOVE")}_resetAllInputs(){this._resetStick(),this.camPointerId=null,this.btnPunch.classList.remove("pressed"),this.btnShove.classList.remove("pressed"),this.btnDodge.classList.remove("pressed"),this.btnInteract.classList.remove("pressed")}_updateDeviceClass(){if(typeof document>"u")return;const t=this.isTouchActive();document.documentElement.classList.toggle("is-touch-device",t)}_syncVisibility(){const t=this.visible&&this.isTouchActive();this.root.classList.toggle("hidden",!t)}}let qa=null;function ov(){if(typeof navigator>"u")return!1;const i=navigator.userAgent||"",t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return/Android|iPhone|iPad|iPod|Mobile/i.test(i)||t}function Ro(i,t=2800){if(typeof document>"u")return;let e=document.getElementById("toast-banner"),n=!1;e||(e=document.getElementById("mobile-share-toast"),e||(e=document.createElement("div"),e.id="mobile-share-toast",e.className="mobile-share-toast",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),document.body.appendChild(e)),n=!0),e.textContent=i,e.classList.remove("hidden"),e.offsetWidth,e.classList.add("show","visible"),qa&&clearTimeout(qa),qa=setTimeout(()=>{e.classList.remove("show","visible"),n||e.classList.add("hidden")},t)}async function Kc(i){try{if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-9999px",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,i.length);const e=document.execCommand("copy");return document.body.removeChild(t),!!e}catch{return!1}}function av({playerName:i="WALLA",won:t=void 0,barTab:e=0,maxCombo:n=0,takedownCount:s=0,url:o}={}){const a=o||(typeof window<"u"?window.location.href:""),r=String(i||"WALLA").trim().toUpperCase(),l=Math.max(0,Math.round(Number(e)||0)),h=Math.max(0,Math.round(Number(n)||0)),c=Math.max(0,Math.round(Number(s)||0)),u=c===1?"1 takedown":`${c} takedowns`;return t==null?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🥊 ${r} is calling out the crew — grab a cold one & the baseball bat and settle the tab with Peps, Chip Harness & the regulars!`,`Play on your phone: ${a}`].join(`
`):t?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🥊 ${r} just cleared the bar — $${l} tab · ${h}x combo · ${u}!`,`Think you can survive Peps, Chip Harness & the crew? Play on your phone: ${a}`].join(`
`):["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🤕 ${r} got bounced at a $${l} tab · ${h}x combo · ${u} — Peps & Chip Harness still own the bar!`,`Think you can settle the tab? Play on your phone: ${a}`].join(`
`)}async function Kh({playerName:i="WALLA",won:t=void 0,barTab:e=0,maxCombo:n=0,takedownCount:s=0,url:o,directWhatsApp:a=!1}={}){const r=o||(typeof window<"u"?window.location.href:""),l=av({playerName:i,won:t,barTab:e,maxCombo:n,takedownCount:s,url:r});if(!a&&ov()&&typeof navigator<"u"&&typeof navigator.share=="function")try{return await navigator.share({title:"Last Call at Ice & Fuel — Kirkwood 3D Brawler",text:l}),Ro("📲 Shared! Challenge sent to the crew."),{ok:!0,method:"native",text:l}}catch(u){if(u&&u.name==="AbortError")return{ok:!1,method:"cancelled",text:l}}const h=`https://wa.me/?text=${encodeURIComponent(l)}`;try{if(window.open(h,"_blank","noopener,noreferrer"))return Kc(l),Ro("📲 Opening WhatsApp — score also copied!"),{ok:!0,method:"whatsapp",text:l}}catch{}if(await Kc(l))return Ro("📋 Challenge copied! Paste it straight into WhatsApp."),{ok:!0,method:"clipboard",text:l};try{return window.location.href=h,{ok:!0,method:"whatsapp-redirect",text:l}}catch{return Ro("Could not open share — copy the URL to invite friends!"),{ok:!1,method:"none",text:l}}}const al=qo()||window.innerWidth<=900,Yo=document.getElementById("game-canvas"),vi=new Qg({canvas:Yo,antialias:!al,powerPreference:"high-performance"});vi.setPixelRatio(Math.min(window.devicePixelRatio||1,al?1.5:2));vi.setSize(window.innerWidth,window.innerHeight);vi.shadowMap.enabled=!0;vi.shadowMap.type=ih;vi.toneMapping=Br;vi.toneMappingExposure=1.18;const xi=new zd;xi.background=new ne(723470);xi.fog=new Yr(1314578,.036);function Zh(){const i=window.innerWidth/Math.max(1,window.innerHeight);return i<.78?60:i<1.1?54:48}const ee=new yn(Zh(),window.innerWidth/window.innerHeight,.1,60);ee.position.set(.2,2.75,5.9);const Xs=new o_(vi);Xs.addPass(new a_(xi,ee));const rv=new ms(new yt(window.innerWidth,window.innerHeight),al?.28:.34,.55,.78);Xs.addPass(rv);Xs.addPass(new c_);const ge=N_(xi),Is=new z_(xi),bt=new G_,de=new q_(xi),mt=new ev,qs=new tv,Jh=h_(),rl=document.getElementById("leaderboard-modal"),Zc=document.getElementById("live-online-count"),Jc=document.getElementById("lb-modal-online"),lv=document.getElementById("modal-lb-rows"),cv=document.getElementById("end-lb-rows");qs.subscribe(({isGlobal:i,onlineCount:t,scores:e})=>{Zc&&(Zc.textContent=String(t)),Jc&&(Jc.textContent=`🟢 ${t} PLAYING NOW`),$c(lv,e,i),$c(cv,e,i)});qs.startPresence("WALLA");document.getElementById("btn-open-leaderboard")?.addEventListener("click",()=>{bt.playButtonTap(),qs.refreshScores(),rl?.classList.remove("hidden")});document.getElementById("btn-close-leaderboard")?.addEventListener("click",()=>{rl?.classList.add("hidden")});document.getElementById("btn-done-leaderboard")?.addEventListener("click",()=>{rl?.classList.add("hidden")});ge.setOnGlassShatter((i,t)=>{bt.playGlassCrash(),de.spawnGlassShards(i,t,18),de.spawnBeerSpray(i,10)});const ll=()=>bt.unlock();window.addEventListener("pointerdown",ll,{passive:!0});window.addEventListener("touchstart",ll,{passive:!0});window.addEventListener("keydown",ll,{passive:!0});const En={};for(const i of Jh)En[i.id]=new F_(i,xi);const Ge=En.bartender,Ue=En.chud,Dr=Object.values(En),jc=I_(),$e=new Gt,hv=new N(new Wt(.055,.055,.19,14),new ut({map:jc,emissiveMap:jc,emissive:9098495,emissiveIntensity:.45,roughness:.25,metalness:.6}));$e.add(hv);const jh=new N(new Wt(.052,.054,.012,14),new ut({color:14476524,roughness:.2,metalness:.9}));jh.position.y=.098;$e.add(jh);$e.visible=!1;xi.add($e);const Dn={active:!1,vel:new w,life:0};function uv(i){$e.position.copy(i),$e.visible=!0;const t=C.position.clone().add(new w(0,1.25,0)),e=t.x-i.x,n=t.z-i.z,s=Math.max(1.5,Math.hypot(e,n)),o=Math.min(.85,Math.max(.42,s/9.5));Dn.vel.set(e/o,(t.y-i.y+.5*9.8*o*o)/o,n/o),Dn.active=!0,Dn.life=2}let Qh="player",C=En.player,an=[En.enemy1,En.enemy2],zo=[],be=[...an];const dv=4,Qc=[[-3.3,-1.03,.15],[3.6,-2.25,.25],[-2.1,-1.03,-.1],[5.2,.2,-1.2]];function $o(i){(!En[i]||i==="bartender")&&(i="player"),Qh=i,C=En[i],an=["enemy1","enemy2"].map(e=>e===i?"player":e).map(e=>En[e]),zo=Dr.filter(e=>e!==C&&!an.includes(e)&&e!==Ge&&!(e.profile.hiddenUntilTrigger&&e!==C)),C.profile.role="player",an[0].profile.role="enemy",an[0].profile.accent="orange",an[1].profile.role="enemy",an[1].profile.accent="blue",zo.forEach((e,n)=>{e.profile.role="regular",e.profile.accent=n%2===0?"orange":"blue"}),Ge.profile.role="bartender",be=[...an],document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(e=>{const n=e.dataset.fighterId===i;e.classList.toggle("selected",n),e.setAttribute("aria-pressed",n?"true":"false")})}function Ko(){zo.forEach((n,s)=>{const[o,a,r]=n.profile.seatPos||Qc[s%Qc.length];n.maxHp=n.profile.maxHp||75,n.resetForMatch(o,a,r),n.state=n.profile.seatMode==="standing"?"idle":"seated",n.heldPint.visible=n.state==="seated",n.provoked=!1});const[i,t,e]=Ge.profile.seatPos||[-2.9,-3.15,0];Ge.maxHp=999,Ge.resetForMatch(i,t,e),Ge.state="bartender",Ue&&Ue!==C&&(Ue.maxHp=Ue.profile.maxHp||90,Ue.resetForMatch(-6.6,2.35,1.3),Ue.root.visible=!1),C&&(C.root.visible=!0),an.forEach(n=>{n.root.visible=!0}),Dn.active=!1,$e.visible=!1}const Mn=new nv(Jh,i=>{for(const t of i)En[t.id]&&En[t.id].applyProfile(t);document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(t=>{const e=i.find(n=>n.id===t.dataset.fighterId);e&&(t.textContent=e.name)})},i=>{bt.playButtonTap(),$o(i),mt.showToast(`Playing as ${C.profile.name}!`),L.phase==="fighting"||L.phase==="intro"?Zo():Ko()});$o("player");Mn.setSelectedPlayable("player");Ko();document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(i=>{i.addEventListener("click",()=>{bt.unlock(),bt.playButtonTap(),Ae("tap");const t=i.dataset.fighterId;$o(t),Mn.setSelectedPlayable(t),qs.setFighter(C.profile.name),Ko(),mt.showToast(`Selected ${C.profile.name}!`)})});const L={phase:"title",timer:240,introTimer:0,blackoutTimer:0,celebrationTimer:0,celebrationWon:!1,winnerChar:null,lightLevel:1,barTab:20,tokens:3,combo:0,comboDecay:0,maxCombo:0,takedownCount:0,hitstop:0,cameraShake:0,camYawOffset:0,grabbedEnemy:null,activeTakedown:null,pintConsumed:!1,batSwingsLeft:0,batRespawnTimer:0,fightElapsed:0,nextSkylarTime:15,skylarPasses:0,chudEntered:!1},Ln=new sv({onPunch:()=>{!Mn.isOpen()&&(L.phase==="intro"||L.phase==="fighting")&&dl()},onShove:()=>{!Mn.isOpen()&&(L.phase==="intro"||L.phase==="fighting")&&fl()},onDodge:()=>{!Mn.isOpen()&&(L.phase==="intro"||L.phase==="fighting")&&iu()},onInteract:()=>{!Mn.isOpen()&&(L.phase==="intro"||L.phase==="fighting")&&ml()},onCameraDrag:i=>{(L.phase==="intro"||L.phase==="fighting")&&(L.camYawOffset=Jt.clamp(L.camYawOffset-i*.0045,-.55,.55))},onFirstTouch:()=>bt.unlock()}),In={};let cl=!1,Ur=0;window.addEventListener("keydown",i=>{const t=i.code;In[t]=!0,!Mn.isOpen()&&(L.phase!=="intro"&&L.phase!=="fighting"||(t==="KeyJ"&&dl(),t==="KeyK"&&fl(),(t==="KeyF"||t==="KeyE")&&ml(),(t==="Space"||t==="ShiftLeft")&&(i.preventDefault(),iu())))});window.addEventListener("keyup",i=>{In[i.code]=!1});Yo.addEventListener("mousedown",i=>{Mn.isOpen()||L.phase!=="intro"&&L.phase!=="fighting"||(i.button===0?dl():i.button===2?fl():i.button===1&&(cl=!0,Ur=i.clientX))});Yo.addEventListener("mousemove",i=>{if(cl){const t=i.clientX-Ur;Ur=i.clientX,L.camYawOffset=Jt.clamp(L.camYawOffset-t*.005,-.55,.55)}});window.addEventListener("mouseup",()=>{cl=!1});Yo.addEventListener("contextmenu",i=>i.preventDefault());mt.onPromptClick=()=>{(L.phase==="intro"||L.phase==="fighting")&&ml()};const fv=document.getElementById("title-screen"),tu=document.getElementById("end-screen");document.getElementById("btn-play")?.addEventListener("click",()=>{bt.unlock(),bt.playButtonTap(),Ae("tap"),Zo()});document.getElementById("btn-rematch")?.addEventListener("click",()=>{bt.unlock(),bt.playButtonTap(),Ae("tap"),Zo()});document.getElementById("btn-restart-ingame")?.addEventListener("click",()=>{bt.playButtonTap(),Zo()});document.getElementById("btn-open-roster")?.addEventListener("click",()=>{bt.playButtonTap(),Mn.open()});document.getElementById("btn-roster-ingame")?.addEventListener("click",()=>{bt.playButtonTap(),Mn.open()});document.getElementById("btn-end-roster")?.addEventListener("click",()=>{bt.playButtonTap(),Mn.open()});document.getElementById("btn-share-title")?.addEventListener("click",async()=>{bt.unlock(),bt.playButtonTap(),Ae("tap"),await Kh({playerName:C.profile.name,directWhatsApp:!qo()})});document.getElementById("btn-share-whatsapp")?.addEventListener("click",async()=>{bt.unlock(),bt.playButtonTap(),Ae("tap"),await Kh({playerName:C.profile.name,won:L.celebrationWon,barTab:L.barTab,maxCombo:L.maxCombo,takedownCount:L.takedownCount,directWhatsApp:!qo()})});const th=document.getElementById("btn-mute");th?.addEventListener("click",()=>{const i=bt.toggleMute();th.textContent=i?"🔇":"🔊"});function Zo(){bt.unlock(),bt.startJukebox(),fv.classList.add("hidden"),tu.classList.add("hidden"),mt.setVisible(!0),$o(Qh),ge.resetProps(),Is.reset(),be=[...an],Ko(),C.maxHp=Math.max(160,C.profile.maxHp||160),C.resetForMatch(-1.4,1.35,-Math.PI*.85),C.hasBat=!1,C.heldBat.visible=!1,C.hasBottle=!1,C.heldBottle.visible=!1,C.heldPint.visible=!1,an[0].maxHp=an[0].profile.maxHp||105,an[0].resetForMatch(-4.1,.75,Math.PI*.45),an[1].maxHp=an[1].profile.maxHp||100,an[1].resetForMatch(2.5,.25,-Math.PI*.55),L.phase="intro",L.timer=240,L.introTimer=7,L.blackoutTimer=0,L.celebrationTimer=0,L.winnerChar=null,L.lightLevel=1,L.barTab=20,L.tokens=3,L.combo=0,L.maxCombo=0,L.takedownCount=0,L.hitstop=0,L.cameraShake=0,L.camYawOffset=0,L.grabbedEnemy=null,L.activeTakedown=null,L.pintConsumed=!1,L.batSwingsLeft=0,L.batRespawnTimer=0,L.fightElapsed=0,L.nextSkylarTime=15,L.skylarPasses=0,L.chudEntered=!1,mt.setBlackout(0),mt.showDialogue(Ge.profile.name,"Cold one's on the bar if you need a boost before last call!",4.2)}function hl(){L.phase==="intro"&&(L.phase="blackout",L.blackoutTimer=1.15,bt.playRecordScratch(),mt.showDialogue(Ge.profile.name,"LAST CALL, KIRKWOOD! SETTLE YOUR TAB!",3.2))}function Go(i){if(L.phase==="celebration"||L.phase==="victory"||L.phase==="defeat")return;const t=i?C:be.find(a=>a.state!=="ko")||be[0];L.phase="celebration",L.celebrationWon=i,L.celebrationTimer=0,L.winnerChar=t,L.activeTakedown=null,L.grabbedEnemy=null,t.state="chug",t.chugTimer=0,t.velocity.set(0,0,0),t.isDazed=!1,t.hasBat=!1,t.heldBat.visible=!1,t.hasBottle=!1,t.heldBottle.visible=!1,t.heldPint.visible=!0,t.heldPintBeer.scale.y=1,t.heldPintBeer.position.y=.05,t.heldPintFoam.position.y=.145,t.targetFacing=0,t.facingAngle=0,mt.setVisible(!1),Ln.setVisible(!1),bt.playChugCelebration(),Ae("chug"),Jo();const e=document.getElementById("end-eyebrow"),n=document.getElementById("end-title"),s=document.getElementById("end-subtitle"),o=document.getElementById("end-stats");i?(e.textContent="ICE & FUEL · TAB SETTLED",n.textContent=`${t.profile.name} TAKES THE CROWN!`,s.textContent=`${t.profile.name} cleared out Kirkwood Ice & Fuel Co. and earned a victory chug! The whole crew owes you a round of wings.`):(e.textContent="1:30 AM · LAST CALL",n.textContent=`${t.profile.name} WINS THE BAR!`,s.textContent=C.hp<=0?`${t.profile.name} chugs the victory pint over ${C.profile.name}. Shake it off and run it back!`:`${Ge.profile.name} called last call before you finished the brawl. Put it on the tab and run it back!`),o.innerHTML=`
    <div class="stat-tile"><div class="val">$${L.barTab}</div><div class="lbl">Bar Tab Won</div></div>
    <div class="stat-tile"><div class="val">${L.maxCombo}x</div><div class="lbl">Best Combo</div></div>
    <div class="stat-tile"><div class="val">${L.takedownCount}</div><div class="lbl">Bar Takedowns</div></div>
  `,qs.submitScore({fighter:C.profile.name,barTab:L.barTab,maxCombo:L.maxCombo,takedownCount:L.takedownCount,won:i})}function Bi(){return zo.filter(i=>!be.includes(i))}function eu(){return be.filter(i=>i.state!=="ko").length}function Nr(i,t="bump"){if(!i||i===Ge||i===C||i.state==="ko"||be.includes(i)||eu()>=dv)return!1;if(i.state==="seated"){i.heldPint.visible=!1,bt.playGlassCrash(),ge.knockPropsNear(i.position,1.3,3.2);const s=i.position.z<-2.4?.95:.75;i.position.z+=s}i.provoked=!0,i.state==="seated"&&(i.state="idle"),i.aiCooldown=.9+Math.random()*.5,be.push(i),bt.playCrowdOoh(),mt.spawnFloatingNumber(i.getHeadWorldPosition(),"JOINED BRAWL!",ee,"heavy");const e=i.profile.lines?.taunt||[`HEY! YOU BUMPED MY DRINK, ${C.profile.name}!`,`WATCH IT! NOW YOU'RE DEALING WITH ${i.profile.name}!`,"YOU SPILLED MY BEER — LET'S GO!"],n=t==="bump"?`Hey! Watch it — ${ii(e,"Let's go!")}`:ii(e,"Let's go!");return mt.showDialogue(i.profile.name,n,2.8),!0}function Or(){return!ge.pickupBat.visible||C.hasBat||L.activeTakedown?!1:Math.hypot(C.position.x-ge.pickupBat.position.x,C.position.z-ge.pickupBat.position.z)<2.2}function ul(i=99,t=!1,e=!1){let n=null,s=i;const o=e?[...be,...Bi(),Ge]:be;for(const a of o){if(a.state==="ko"||t&&a.state==="knockdown")continue;const r=C.position.distanceTo(a.position);r<s&&(s=r,n=a)}return n}function nu(){if(L.phase!=="fighting"||L.activeTakedown)return null;const i=[...be,...Bi().filter(t=>t.provoked&&t.state!=="seated")];for(const t of ge.hotspots)if(!(Math.hypot(C.position.x-t.pos.x,C.position.z-t.pos.z)>t.triggerRadius))for(const n of i){if(n.state==="ko"||n.state==="knockdown")continue;const s=Math.hypot(n.position.x-t.pos.x,n.position.z-t.pos.z),o=C.position.distanceTo(n.position);if(s<t.triggerRadius+1.15&&o<2.65)return{hotspot:t,target:n}}return null}function Fo(i=1){if(L.combo+=i,L.maxCombo=Math.max(L.maxCombo,L.combo),L.comboDecay=3,$_(L.combo)){bt.playComboMilestone(L.combo),Ae("milestone");const t=$h(L.combo);t&&mt.spawnFloatingNumber(C.getHeadWorldPosition(),t.label,ee,"heavy")}}function dl(){if(L.activeTakedown||C.state==="hit"||C.state==="knockdown"||C.state==="ko")return;if(L.grabbedEnemy){pl();return}if(C.state==="punch"&&C.stateTimer>.12)return;mt.pulseButton("punch"),C.comboStep=C.comboStep%3+1,bt.playWhoosh(C.hasBat||C.comboStep===3),C.comboResetTimer=.95,C.state="punch",C.stateTimer=C.comboStep===3?.36:.27,C.attackHasHit=!1;const i=ul(2.75,!0,!0);if(i){const t=i.position.x-C.position.x,e=i.position.z-C.position.z;C.targetFacing=Math.atan2(t,e);const n=Math.hypot(t,e);n>.95&&i!==Ge&&(C.velocity.x+=t/n*3.8,C.velocity.z+=e/n*3.8)}}function fl(){if(L.activeTakedown||C.state==="hit"||C.state==="knockdown"||C.state==="ko")return;if(mt.pulseButton("shove"),L.grabbedEnemy){pl();return}const i=ul(2.2,!0,!0);if(i&&i!==Ge&&i.isDazed){L.grabbedEnemy=i,C.state="grab",C.stateTimer=2,i.state="grabbed",i.velocity.set(0,0,0),bt.playWhoosh(!0),Ae("shove"),mt.showDialogue(C.profile.name,`Get over here, ${i.profile.name}!`,1.6);return}C.state==="shove"&&C.stateTimer>.1||(bt.playWhoosh(!1),C.state="shove",C.stateTimer=.34,C.attackHasHit=!1,i&&(C.targetFacing=Math.atan2(i.position.x-C.position.x,i.position.z-C.position.z)))}function pl(){const i=L.grabbedEnemy;if(!i)return;L.grabbedEnemy=null;const t=Math.sin(C.facingAngle),e=Math.cos(C.facingAngle);i.state="knockdown",i.stateTimer=1.55,i.isDazed=!1,i.daze=0,i.velocity.set(t*11.5,0,e*11.5),i.hp=Math.max(0,i.hp-32),i.triggerHitFlash(),C.state="shove",C.stateTimer=.32,bt.playWoodSlam(),bt.playCrowdOoh(),Ae("heavy"),L.cameraShake=.24,L.hitstop=.055,L.barTab+=10,mt.spawnFloatingNumber(i.getHeadWorldPosition(),"THROWN! -32",ee,"heavy"),de.spawnHitBurst(i.position.clone().add(new w(0,1.1,0)),16756285,16,5.2),de.spawnDustPuff(i.position.clone().add(new w(0,.15,0)),10),Jo(),i.hp<=0&&jo(i)}function iu(){if(L.activeTakedown||L.grabbedEnemy||C.state==="knockdown"||C.state==="ko"||C.state==="dodge")return;bt.playDodgeWhoosh(),Ae("dodge"),de.spawnDustPuff(C.position.clone().add(new w(0,.12,0)),8),C.state="dodge",C.stateTimer=.26,C.invulnTimer=.36;const i=su();i.lengthSq()>.01?(C.velocity.x=i.x*9.5,C.velocity.z=i.z*9.5,C.targetFacing=Math.atan2(i.x,i.z)):(C.velocity.x=Math.sin(C.facingAngle)*8.5,C.velocity.z=Math.cos(C.facingAngle)*8.5)}function ml(){if(L.phase==="intro"&&!L.pintConsumed&&Math.hypot(C.position.x-ge.pickupPint.position.x,C.position.z-(ge.pickupPint.position.z+.8))<2.3){L.pintConsumed=!0,ge.pickupPint.visible=!1,C.maxHp=190,C.hp=190,bt.playPintDrink(),Ae("tap"),mt.spawnFloatingNumber(C.getHeadWorldPosition(),"+30 COLD ONE!",ee,"heal"),mt.showDialogue(C.profile.name,"Ahhh, ice cold! Ready for last call.",2.2),setTimeout(()=>hl(),750);return}if(Or()){ge.pickupBat.visible=!1,C.hasBat=!0,C.heldBat.visible=!0,C.hasBottle=!1,C.heldBottle.visible=!1,L.batSwingsLeft=10,bt.playWoodSlam(),Ae("bat"),mt.spawnFloatingNumber(C.getHeadWorldPosition(),"BAT EQUIPPED! (10 SWINGS)",ee,"heal"),mt.showDialogue(C.profile.name,"Batter up, Kirkwood!",2.2);return}const i=nu();if(i){const{hotspot:t,target:e}=i;L.grabbedEnemy===e&&(L.grabbedEnemy=null),L.activeTakedown={hotspot:t,target:e,timer:0,duration:1.18,impactDone:!1},C.state="takedown_atk",e.state="takedown_vic",C.velocity.set(0,0,0),e.velocity.set(0,0,0);const n=Math.atan2(t.pos.x-C.position.x,t.pos.z-C.position.z);C.targetFacing=n,C.facingAngle=n,e.facingAngle=n+Math.PI;const s=ii(C.profile.lines?.takedown,"WELCOME TO ICE & FUEL!");mt.showDialogue(C.profile.name,s,2.4),bt.playWhoosh(!0);return}if(!C.hasBat&&!C.hasBottle&&!L.activeTakedown){const t=ge.findNearestBottle(C.position,2.15);t&&ge.takeBottle(t)&&(C.hasBottle=!0,C.bottleTint=t.glassTint||13204264,C.heldBottleGlassMat.color.setHex(C.bottleTint),C.heldBottle.visible=!0,bt.playButtonTap(),Ae("tap"),mt.spawnFloatingNumber(C.getHeadWorldPosition(),"BOTTLE GRABBED!",ee,"heal"),mt.showDialogue(C.profile.name,"Somebody's about to wear this longneck!",2))}}function Jo(){const i=Bi().filter(t=>t.state==="seated");if(i.forEach(t=>{t.cheerTimer=1.6}),i.length>0&&Math.random()<.65){const t=i[Math.floor(Math.random()*i.length)],e=t.profile.lines?.cheer||t.profile.lines?.taunt||["GET HIM!"];mt.showDialogue(t.profile.name,ii(e,"GET HIM!"),2.3)}}function jo(i){i.hp=0,i.state="ko",i.isDazed=!1,bt.playKO(),Ae("ko"),de.spawnKoBurst(i.position.clone().add(new w(0,1.15,0))),L.hitstop=.13,L.cameraShake=.38;const t=i.position.clone().sub(C.position).setY(0);t.lengthSq()>.001&&(t.normalize(),i.velocity.set(t.x*7.2,0,t.z*7.2)),be.includes(i)&&(L.barTab+=25),C.hp>0&&C.hp<C.maxHp&&(C.hp=Math.min(C.maxHp,C.hp+20),mt.spawnFloatingNumber(C.getHeadWorldPosition(),"+20 KO RUSH!",ee,"heal")),mt.spawnFloatingNumber(i.getHeadWorldPosition(),"KNOCKOUT!",ee,"heavy"),Jo(),be.every(e=>e.state==="ko")&&setTimeout(()=>{L.phase==="fighting"&&Go(!0)},1100)}function su(){let i=0,t=0;(In.KeyW||In.ArrowUp)&&(t-=1),(In.KeyS||In.ArrowDown)&&(t+=1),(In.KeyA||In.ArrowLeft)&&(i-=1),(In.KeyD||In.ArrowRight)&&(i+=1);const e=Ln.getMoveVector();i+=e.x,t+=e.z;const n=new w(i,0,t),s=n.length();return s>.001&&(s>1&&n.divideScalar(s),n.applyAxisAngle(new w(0,1,0),L.camYawOffset)),n}function gl(i){const t=ge.bounds;i.position.x=Jt.clamp(i.position.x,t.minX,t.maxX),i.position.z=Jt.clamp(i.position.z,t.minZ,t.maxZ);const e=i.radius;for(const n of ge.colliders){const s=Jt.clamp(i.position.x,n.minX,n.maxX),o=Jt.clamp(i.position.z,n.minZ,n.maxZ),a=i.position.x-s,r=i.position.z-o,l=a*a+r*r;if(l<e*e){const h=Math.sqrt(l);if(h>1e-4){const c=e-h;i.position.x+=a/h*c,i.position.z+=r/h*c}else i.position.z=n.maxZ+e}}}function pv(i){for(let t=0;t<i.length;t++)for(let e=t+1;e<i.length;e++){const n=i[t],s=i[e];if(n.state==="ko"||s.state==="ko"||n.state==="grabbed"||s.state==="grabbed")continue;const o=s.position.x-n.position.x,a=s.position.z-n.position.z,r=Math.hypot(o,a),l=n.radius+s.radius;if(r>.001&&r<l){const h=(l-r)*.5,c=o/r,u=a/r;n.position.x-=c*h,n.position.z-=u*h,s.position.x+=c*h,s.position.z+=u*h,n.state==="knockdown"&&n.velocity.length()>4.5&&be.includes(s)&&s.state!=="knockdown"&&(s.state="knockdown",s.stateTimer=1.2,s.hp=Math.max(0,s.hp-15),s.velocity.set(c*5.5,0,u*5.5),s.triggerHitFlash(),bt.playPunch(3),Ae("heavy"),de.spawnDustPuff(s.position.clone().add(new w(0,.15,0)),8),mt.spawnFloatingNumber(s.getHeadWorldPosition(),"STRIKE! -15",ee,"heavy"),s.hp<=0&&jo(s))}}}const eh=new Gh;function mv(i){const t=L.activeTakedown;if(!t)return;t.timer+=i;const e=Math.min(1,t.timer/t.duration),{hotspot:n,target:s}=t,o=n.pos.clone();if(o.y=0,n.id==="surfboard"){const a=ge.surfboardGroup;e<.55?(a.position.lerp(C.position.clone().add(new w(.4,.35,.2)),i*10),a.rotation.z=Jt.lerp(a.rotation.z,1.3,i*10),a.rotation.y+=i*12):(a.position.lerp(new w(6.65,0,-3.55),i*6),a.rotation.set(-.09,-.58,0))}else n.id==="bar_counter"?e<.65&&(s.position.x=Jt.lerp(s.position.x,n.pos.x+(e-.3)*2.2,i*8),s.position.z=Jt.lerp(s.position.z,-1.2,i*10)):(s.position.x=Jt.lerp(s.position.x,o.x,i*7),s.position.z=Jt.lerp(s.position.z,o.z+.35,i*7));if(!t.impactDone&&e>=.52&&(t.impactDone=!0,L.hitstop=.09,L.cameraShake=.34,L.barTab+=n.tabBonus,L.takedownCount+=1,Fo(2),s.hp=Math.max(0,s.hp-n.damage),s.isDazed=!1,s.daze=0,s.triggerHitFlash(),mt.flashHit(!1),Ae("heavy"),bt.playWoodSlam(),bt.playCrowdOoh(),n.id==="draft_taps"?(bt.playBeerSpray(),de.spawnBeerSpray(n.pos.clone().add(new w(0,.1,.2)),30)):n.id==="bar_counter"?(bt.playGlassCrash(),de.spawnWoodSplinters(n.pos,14)):n.id==="dining_table"?(bt.playTableScrape(),de.spawnWoodSplinters(n.pos,18),de.spawnDustPuff(n.pos.clone().setY(.15),12)):n.id==="jukebox"?(bt.playRecordScratch(),de.spawnHitBurst(n.pos,5427711,22,6)):n.id==="surfboard"&&(bt.playBatCrack(),de.spawnWoodSplinters(n.pos,16)),ge.knockPropsNear(n.pos,2.8,5.5)&&bt.playGlassCrash(),de.spawnHitBurst(n.pos,16762946,22,6.2),mt.spawnFloatingNumber(s.getHeadWorldPosition(),`${n.label}! -${n.damage}`,ee,"heavy"),Jo()),e>=1){if(C.state="idle",s.hp<=0)jo(s);else{s.state="knockdown",s.stateTimer=1.45;const a=s.position.clone().sub(C.position);a.y=0,a.lengthSq()<.01&&a.set(0,0,1),a.normalize(),s.velocity.set(a.x*6.5,0,a.z*6.5),de.spawnDustPuff(s.position.clone().add(new w(0,.12,0)),10)}L.activeTakedown=null}}function gv(i){if(!L.activeTakedown){if(L.grabbedEnemy){const t=L.grabbedEnemy,e=Math.sin(C.facingAngle),n=Math.cos(C.facingAngle);t.position.set(C.position.x+e*.72,0,C.position.z+n*.72),t.facingAngle=C.facingAngle+Math.PI,C.stateTimer-=i,C.stateTimer<=0&&pl()}if(C.state==="punch"||C.state==="shove"||C.state==="dodge"||C.state==="hit"||C.state==="knockdown"){if(C.stateTimer-=i,(C.state==="punch"||C.state==="shove")&&!C.attackHasHit&&C.stateTimer<.2){const t=Math.sin(C.facingAngle),e=Math.cos(C.facingAngle),n=[...be,...Bi(),Ge],s=C.state==="punch"&&C.hasBat,o=C.state==="punch"&&C.hasBottle;let a=0;for(const c of n){if(c.state==="ko"||c.state==="knockdown"||c.state==="grabbed")continue;const u=c.position.x-C.position.x,d=c.position.z-C.position.z,f=Math.hypot(u,d),g=c===Ge?2.55:s?2.25:o?1.95:C.state==="shove"?1.65:1.6;if(f<=g&&((u*t+d*e)/Math.max(.001,f)>(s?.05:.2)||f<1)){if(C.attackHasHit=!0,a+=1,c===Ge){c.state="hit",c.stateTimer=.45,c.triggerHitFlash(),bt.playGlassCrash(),bt.playBeerSpray(),Ae("heavy"),L.cameraShake=.2,L.barTab=Math.max(0,L.barTab-10),de.spawnBeerSpray(new w(C.position.x,1.35,-1.7),24),ge.knockPropsNear(new w(c.position.x,1.15,-1.8),1.8,4),mt.spawnFloatingNumber(c.getHeadWorldPosition(),"CUT OFF! -$10",ee,"heavy");const p=["OH NO YOU DIDN'T! YOU'RE CUT OFF!","SWING AT THE BARTENDER?! DOUBLE TAB!","GET OUTTA MY BAR, SMARTASS!"];mt.showDialogue(c.profile.name,ii(p,"YOU'RE CUT OFF!"),2.6),C.velocity.z+=5.5;break}if(L.phase==="intro"&&c!==Ge&&hl(),!be.includes(c)&&c!==Ge&&!Nr(c,"hit")&&c.state==="seated"){c.heldPint.visible=!1,c.provoked=!0,bt.playGlassCrash(),ge.knockPropsNear(c.position,1.6,4.2);const x=c.position.z<-2.5?new w(0,0,1):new w(t,0,Math.max(.5,e)).normalize();c.position.addScaledVector(x,.55)}const m=new w(t,.25,e).normalize();if(C.state==="shove")c.hp=Math.max(0,c.hp-14),c.daze=Math.min(100,c.daze+55),c.state=be.includes(c)?"hit":"knockdown",c.stateTimer=be.includes(c)?.45:1.15,c.velocity.set(t*8.2,0,e*8.2),c.triggerHitFlash(),bt.playPunch(2),Ae("shove"),L.cameraShake=.14,de.spawnHitBurst(c.position.clone().add(new w(0,1.2,0)),8115954,12,4.4),de.spawnDustPuff(c.position.clone().add(new w(0,.12,0)),7),mt.spawnFloatingNumber(c.getHeadWorldPosition(),"SHOVE -14",ee),ge.knockPropsNear(c.position,1.35,3.8),c.profile.id==="buddy5"&&mt.showDialogue(c.profile.name,"Ye",1.8);else if(o){c.hp=Math.max(0,c.hp-46),c.daze=100,c.state="hit",c.stateTimer=.65,c.velocity.set(t*6.8,0,e*6.8),c.triggerHitFlash(),C.hasBottle=!1,C.heldBottle.visible=!1,bt.playGlassCrash(),bt.playPunch(3),bt.playCrowdOoh(),Ae("heavy"),L.hitstop=.085,L.cameraShake=.28,mt.flashHit(!1),Fo(2),L.barTab+=12;const x=c.getHeadWorldPosition();de.spawnGlassShards(x,C.bottleTint||13204264,24),de.spawnBeerSpray(x,18),de.spawnHitBurst(x,16770180,16,5.2),mt.spawnFloatingNumber(x,"BOTTLE SMASH! -46",ee,"heavy"),mt.showDialogue(c.profile.name,"WHOA!! YOU JUST SMASHED A BOTTLE ON MY HEAD!",2.5)}else if(s){const p=C.comboStep===3,x=p?52:34;c.hp=Math.max(0,c.hp-x),c.daze=Math.min(100,c.daze+(p?85:58)),c.state=p?"knockdown":"hit",c.stateTimer=p?1.25:.45,c.velocity.set(t*(p?10.5:6.4),0,e*(p?10.5:6.4)),c.triggerHitFlash(),bt.playBatCrack(),Ae("bat"),L.hitstop=p?.085:.045,L.cameraShake=p?.28:.16,mt.flashHit(!1),Fo(1),p&&(L.barTab+=10);const b=c.position.clone().add(new w(0,1.25,0));de.spawnHitBurst(b,16766287,p?22:14,6.2),de.spawnWoodSplinters(b,p?16:9),de.spawnSweatSplash(c.getHeadWorldPosition(),m,10),ge.knockPropsNear(c.position,1.8,4.8),mt.spawnFloatingNumber(c.getHeadWorldPosition(),p?`HOME RUN! -${x}`:`CRACK! -${x}`,ee,"heavy"),c.profile.id==="buddy5"&&mt.showDialogue(c.profile.name,"Ye",1.8)}else{const p=C.comboStep===3,x=p?26:14;c.hp=Math.max(0,c.hp-x),c.daze=Math.min(100,c.daze+(p?48:30)),c.state=p&&!be.includes(c)?"knockdown":"hit",c.stateTimer=p?be.includes(c)?.5:1.2:.34,c.velocity.set(t*(p?6.5:3.2),0,e*(p?6.5:3.2)),c.triggerHitFlash(),bt.playPunch(C.comboStep),Ae(p?"heavy":"light"),L.hitstop=p?.06:.025,L.cameraShake=p?.18:.08,mt.flashHit(!1),Fo(1),p&&be.includes(c)&&(L.barTab+=5);const b=C.getRightHandWorldPosition();de.spawnHitBurst(b,p?16756275:16770180,p?16:9,p?5.2:3.6),de.spawnSweatSplash(c.getHeadWorldPosition(),m,p?12:6),mt.spawnFloatingNumber(c.getHeadWorldPosition(),`-${x}`,ee,p?"heavy":""),c.profile.id==="buddy5"?mt.showDialogue(c.profile.name,"Ye",1.8):Math.random()<.28&&c.profile.lines?.hurt&&mt.showDialogue(c.profile.name,ii(c.profile.lines.hurt,"Ow!"),1.8)}if(c.hp>0&&c.daze>=100&&!c.isDazed){c.isDazed=!0,c.dazeTimer=5.5;const p=c.profile.lines?.dazed||["Whoa, easy...","My head's spinnin'..."];mt.showDialogue(c.profile.name,ii(p,"Dizzy..."),2.2)}if(c.hp<=0&&jo(c),!s||a>=3)break}}s&&a>0&&(L.batSwingsLeft-=1,L.batSwingsLeft<=0&&(C.hasBat=!1,C.heldBat.visible=!1,L.batRespawnTimer=10,bt.playWoodSlam(),de.spawnWoodSplinters(C.getRightHandWorldPosition(),20),mt.spawnFloatingNumber(C.getHeadWorldPosition(),"BAT BROKE!",ee,"heavy"),mt.showDialogue(C.profile.name,"Broke the Louisville Slugger! Back to fists!",2.2)));const r=s?2.15:C.state==="shove"?1.55:1.45,l=s?8.2:C.state==="shove"?7:5.2,h=ge.hitPropsInArc(C.position,t,e,r,l,s||C.comboStep===3);h.hitSomething&&a===0&&(C.attackHasHit=!0,h.hitGlass?bt.playGlassCrash():s?(bt.playBatCrack(),de.spawnWoodSplinters(C.position.clone().add(new w(t*1.1,.9,e*1.1)),10)):bt.playTableScrape(),Ae("light"),L.cameraShake=Math.max(L.cameraShake,s?.14:.08))}C.stateTimer<=0&&C.state!=="ko"&&(C.state="idle")}else{const t=su(),e=L.grabbedEnemy?2.8:4.65;t.lengthSq()>.005?(C.velocity.x=Jt.lerp(C.velocity.x,t.x*e,i*12),C.velocity.z=Jt.lerp(C.velocity.z,t.z*e,i*12),C.targetFacing=Math.atan2(t.x,t.z)):(C.velocity.x*=Math.pow(.001,i),C.velocity.z*=Math.pow(.001,i))}C.state!=="idle"&&C.state!=="grab"&&(C.velocity.x*=Math.pow(.015,i),C.velocity.z*=Math.pow(.015,i)),C.position.addScaledVector(C.velocity,i),ge.pushPropsWithMover(C.position,C.velocity,C.radius,C.state==="dodge"),gl(C)}}function _v(i){if(L.phase!=="fighting"||L.activeTakedown)return;let t=null,e=99;for(const n of be)if(n.state!=="ko"&&n.state!=="knockdown"&&n.state!=="grabbed"&&!n.isDazed){const s=n.position.distanceTo(C.position);s<e&&(e=s,t=n)}be.forEach((n,s)=>{if(!(n.state==="ko"||n.state==="grabbed")){if(n.isDazed?(n.dazeTimer-=i,n.dazeTimer<=0&&(n.isDazed=!1,n.daze=0)):n.daze=Math.max(0,n.daze-i*5),n.aiCooldown>0&&(n.aiCooldown-=i),n.state==="hit"||n.state==="knockdown"||n.state==="punch"){if(n.stateTimer-=i,n.state==="punch"&&!n.attackHasHit&&n.stateTimer<.21&&n.position.distanceTo(C.position)<1.42&&C.invulnTimer<=0&&!L.activeTakedown){n.attackHasHit=!0;const a=5;C.hp=Math.max(0,C.hp-a),C.state="hit",C.stateTimer=.26,C.triggerHitFlash(),L.combo=0,L.cameraShake=.16,mt.flashHit(!0),bt.playPunch(1),Ae("heavy");const r=C.position.clone().sub(n.position).setY(0).normalize();C.velocity.addScaledVector(r,4.5),de.spawnHitBurst(C.position.clone().add(new w(0,1.25,0)),16734786,10,4),de.spawnSweatSplash(C.getHeadWorldPosition(),r,8),mt.spawnFloatingNumber(C.getHeadWorldPosition(),`-${a}`,ee,"heavy"),L.grabbedEnemy&&(L.grabbedEnemy.state="idle",L.grabbedEnemy=null),C.hp<=0&&(C.state="ko",bt.playKO(),Ae("ko"),de.spawnKoBurst(C.position.clone().add(new w(0,1,0))),setTimeout(()=>{L.phase==="fighting"&&Go(!1)},1300))}n.stateTimer<=0&&(n.state="idle")}else if(n.isDazed)n.velocity.multiplyScalar(Math.pow(.01,i));else{const o=C.position.clone().sub(n.position);o.y=0;const a=o.length();n.targetFacing=Math.atan2(o.x,o.z);const r=n===t,l=r?1.15:2.6,h=r?2.75:2.15;if(a>l+.15)o.normalize(),n.velocity.x=Jt.lerp(n.velocity.x,o.x*h,i*6),n.velocity.z=Jt.lerp(n.velocity.z,o.z*h,i*6);else if(r){if(n.velocity.multiplyScalar(Math.pow(.01,i)),(!n.aiCooldown||n.aiCooldown<=0)&&(n.state="punch",n.comboStep=Math.random()<.5?1:2,n.stateTimer=.5,n.attackHasHit=!1,n.aiCooldown=1.75+Math.random()*.85,bt.playWhoosh(!1),Math.random()<.25)){const c=n.profile.lines?.taunt||n.profile.lines?.cheer||["Let's go!"];mt.showDialogue(n.profile.name,ii(c,"Let's go!"),2.2)}}else{const c=new w(-o.z,0,o.x).normalize().multiplyScalar(s%2===0?1.5:-1.5);n.velocity.x=Jt.lerp(n.velocity.x,c.x,i*5),n.velocity.z=Jt.lerp(n.velocity.z,c.z,i*5)}}(n.state==="hit"||n.state==="knockdown")&&(n.velocity.x*=Math.pow(.03,i),n.velocity.z*=Math.pow(.03,i)),n.position.addScaledVector(n.velocity,i),ge.pushPropsWithMover(n.position,n.velocity,n.radius,n.state==="knockdown"),gl(n)}})}function vv(i){Ge.state==="hit"&&(Ge.stateTimer-=i,Ge.stateTimer<=0&&(Ge.state="bartender"));const t=Bi();if(L.phase==="fighting"){const e=Math.hypot(C.velocity.x,C.velocity.z);for(const n of t){if(n.state==="ko"||n.state==="grabbed")continue;if(Math.hypot(C.position.x-n.position.x,C.position.z-n.position.z)<.96&&e>.65){Nr(n,"bump");continue}for(const o of be)if(o.state==="knockdown"&&o.velocity.length()>3.2&&Math.hypot(o.position.x-n.position.x,o.position.z-n.position.z)<.95){Nr(n,"bump");break}}}for(const e of Bi())if(!(e.state==="seated"||e.state==="ko"||e.state==="grabbed")){if(e.isDazed&&(e.dazeTimer-=i,e.dazeTimer<=0&&(e.isDazed=!1,e.daze=0)),e.state==="hit"||e.state==="knockdown")e.stateTimer-=i,e.velocity.x*=Math.pow(.03,i),e.velocity.z*=Math.pow(.03,i),e.stateTimer<=0&&(e.state="idle");else{e.velocity.multiplyScalar(Math.pow(.01,i));const n=C.position.x-e.position.x,s=C.position.z-e.position.z;e.targetFacing=Math.atan2(n,s)}e.position.addScaledVector(e.velocity,i),ge.pushPropsWithMover(e.position,e.velocity,e.radius,e.state==="knockdown"),gl(e)}}function xv(i,t){const e=window.innerWidth/Math.max(1,window.innerHeight),n=e<.85?1.45:0;if(L.phase==="title"){const a=Math.sin(t*.22)*2.2;ee.position.set(a,2.35,4.9+n),ee.lookAt(a*.35,1.35,-1.8);return}if((L.phase==="celebration"||L.phase==="victory"||L.phase==="defeat")&&L.winnerChar){const a=L.winnerChar,r=a.getHeadWorldPosition(),l=Math.sin(L.celebrationTimer*.75)*.42,h=(L.phase==="celebration"?1.75:2.15)+(e<.85?.45:0),c=new w(a.position.x+Math.sin(l)*h,r.y-.18,a.position.z+Math.cos(l)*h);ee.position.lerp(c,Math.min(1,i*4.2)),ee.lookAt(a.position.x,r.y-.22,a.position.z);return}In.KeyQ&&(L.camYawOffset=Jt.clamp(L.camYawOffset+i*1.1,-.55,.55));let s=new w,o=new w;if(L.activeTakedown){const a=L.activeTakedown.hotspot.pos;s.set(a.x*.65,2.05,Math.min(3.6,a.z+3.25+n*.5)),o.set(a.x,1.25,a.z)}else{const a=C.position.clone(),r=ul(5.5);r&&L.phase==="fighting"&&a.lerp(r.position,.26);const l=new w(0,2.55+n*.25,5.15+n).applyAxisAngle(new w(0,1,0),L.camYawOffset);s.copy(a).add(l),s.x=Jt.clamp(s.x,-5.8,5.8),s.z=Jt.clamp(s.z,2.2,6.6+n),o.set(a.x,1.22,a.z-.65)}ee.position.lerp(s,Math.min(1,i*6.5)),L.cameraShake>0&&(ee.position.x+=(Math.random()-.5)*L.cameraShake,ee.position.y+=(Math.random()-.5)*L.cameraShake,L.cameraShake=Math.max(0,L.cameraShake-i*1.4)),ee.lookAt(o)}function yv(){let i=null;if(L.phase==="intro"&&!L.pintConsumed){if(Or()){const a=ge.pickupBat.position.clone().add(new w(0,.95,0));mt.updateWorldPrompt(a,"F","PICK UP BAT",ee),mt.setHint("F","Grab the wooden baseball bat leaning against the bar!"),Ln.setContextAction("PICK UP BAT");return}const s=ge.pickupPint.position.clone().add(new w(0,.35,0));mt.updateWorldPrompt(s,"F","DRINK COLD ONE (+30 HP)",ee),mt.setHint("F","Grab your cold pint or the baseball bat by the bar!");const o=Math.hypot(C.position.x-ge.pickupPint.position.x,C.position.z-(ge.pickupPint.position.z+.8));Ln.setContextAction(o<2.6?"DRINK PINT":null);return}if(L.phase!=="fighting"){mt.updateWorldPrompt(null),mt.setHint(null,null),Ln.setContextAction(null);return}if(Or()){const s=ge.pickupBat.position.clone().add(new w(0,.95,0));mt.updateWorldPrompt(s,"F","PICK UP BAT",ee),mt.setHint("Press F","Pick up the Louisville Slugger baseball bat!"),Ln.setContextAction("PICK UP BAT");return}const t=nu(),e=!C.hasBat&&!C.hasBottle?ge.findNearestBottle(C.position,2):null;if(t)mt.updateWorldPrompt(t.hotspot.pos.clone().add(new w(0,.3,0)),"F",t.hotspot.label,ee),i=t.hotspot.label;else if(e)mt.updateWorldPrompt(e.mesh.position.clone().add(new w(0,.42,0)),"F","GRAB BOTTLE",ee),i="GRAB BOTTLE";else if(ge.pickupBat.visible&&!C.hasBat){const s=ge.pickupBat.position.clone().add(new w(0,1.05,0));mt.updateWorldPrompt(s,"F","BASEBALL BAT",ee)}else mt.updateWorldPrompt(null);Ln.setContextAction(i);const n=be.find(s=>s.isDazed&&s.state!=="ko");Ln.setHasBat(C.hasBat),Ln.setGrabbing(!!L.grabbedEnemy),Ln.setDazedNearby(!!(n&&C.position.distanceTo(n.position)<2.4)),L.grabbedEnemy?mt.setHint("Right-click",`Throw ${L.grabbedEnemy.profile.name} across the bar!`):t?mt.setHint("Press F",`Execute ${t.hotspot.label} takedown on ${t.target.profile.name}!`):C.hasBottle?mt.setHint("Left-click","Longneck Bottle equipped — smash it over a buddy’s head for instant DAZE!"):e?mt.setHint("Press F","Grab a beer bottle off the bar/table to smash!"):C.hasBat?mt.setHint("Left-click",`Baseball Bat equipped (${L.batSwingsLeft} swings left) — cleave multiple buddies!`):n?mt.setHint("Right-click",`${n.profile.name} is dazed. Grab and throw him`):mt.setHint(null,null)}function ou(){requestAnimationFrame(ou);const i=Math.min(.05,eh.getDelta()),t=eh.elapsedTime;let e=i;if(L.hitstop>0&&(L.hitstop-=i,e=i*.08),L.comboDecay>0&&(L.comboDecay-=i,L.comboDecay<=0&&(L.combo=0)),L.phase==="intro")L.introTimer-=e,L.introTimer<=0&&hl();else if(L.phase==="blackout")L.blackoutTimer-=i,L.blackoutTimer>.45?(L.lightLevel=Math.random()<.35?.25:.05,mt.setBlackout(.75)):L.blackoutTimer>0?(L.lightLevel=1.15,mt.setBlackout(0)):(L.lightLevel=1,mt.setBlackout(0),L.phase="fighting",mt.showDialogue(be[0].profile.name,ii(be[0].profile.lines?.taunt,"Let's go!"),3));else if(L.phase==="fighting"){if(L.timer-=e,L.fightElapsed+=e,L.fightElapsed>=L.nextSkylarTime&&!Is.active&&(L.skylarPasses+=1,L.nextSkylarTime=L.fightElapsed+42,Is.launch(L.skylarPasses%2===1),bt.playFairyChime(),Ae("milestone"),mt.showDialogue("SKYLAR THE STARBOI","Peace, love, dollar bills & hot chicken wings, Kirkwood!! ✨💸🍗",4.2)),L.fightElapsed>=30&&!L.chudEntered&&Ue&&Ue!==C){L.chudEntered=!0,Ue.root.visible=!0,Ue.maxHp=Ue.profile.maxHp||90,Ue.resetForMatch(-6.2,2.35,1.2);const s=C.position.x-Ue.position.x,o=C.position.z-Ue.position.z;Ue.facingAngle=Math.atan2(s,o),Ue.targetFacing=Ue.facingAngle,Ue.state="shove",Ue.stateTimer=.45,Ue.aiCooldown=.9,Ue.profile.role="enemy",be.includes(Ue)||be.push(Ue),bt.playRecordScratch(),bt.playWhoosh(!0),bt.playCrowdOoh(),Ae("heavy"),mt.spawnFloatingNumber(Ue.getHeadWorldPosition(),"CHUD ENTERED!",ee,"heavy"),mt.showDialogue("CHUD","KEEP IT DOWN IN HERE! CATCH THIS BUSCH LIGHT!",3.8),uv(Ue.position.clone().add(new w(0,1.4,0)))}Dn.active&&(Dn.life-=e,Dn.vel.y-=9.8*e,$e.position.addScaledVector(Dn.vel,e),$e.rotation.x+=e*16,$e.rotation.z+=e*11,Math.hypot($e.position.x-C.position.x,$e.position.z-C.position.z)<.72&&$e.position.y>.3&&$e.position.y<1.95?(Dn.active=!1,$e.visible=!1,C.invulnTimer<=0&&!L.activeTakedown?(C.hp=Math.max(0,C.hp-12),C.state="hit",C.stateTimer=.35,C.triggerHitFlash(),L.combo=0,L.cameraShake=.24,mt.flashHit(!0),bt.playBeerSpray(),bt.playPunch(2),Ae("heavy"),de.spawnBeerSpray(C.getHeadWorldPosition(),26),mt.spawnFloatingNumber(C.getHeadWorldPosition(),"BUSCH LIGHT! -12",ee,"heavy"),C.hp<=0&&(C.state="ko",bt.playKO(),setTimeout(()=>{L.phase==="fighting"&&Go(!1)},1200))):(bt.playBeerSpray(),de.spawnBeerSpray($e.position.clone(),16),mt.spawnFloatingNumber(C.getHeadWorldPosition(),"DODGED BUSCH LIGHT!",ee,"heal"))):($e.position.y<=.1||Dn.life<=0)&&(Dn.active=!1,$e.visible=!1,bt.playBeerSpray(),de.spawnBeerSpray($e.position.clone().setY(.18),18))),L.batRespawnTimer>0&&(L.batRespawnTimer-=e,L.batRespawnTimer<=0&&(ge.pickupBat.visible=!0)),L.timer<=0&&Go(!1)}else if(L.phase==="celebration"){if(L.celebrationTimer+=i,L.celebrationTimer>.7&&L.celebrationTimer<2.5&&Math.random()<i*8&&L.winnerChar){const s=L.winnerChar.getHeadWorldPosition().add(new w(0,-.25,.22));de.spawnBeerSpray(s,3)}L.celebrationTimer>=3.4&&(L.phase=L.celebrationWon?"victory":"defeat",tu.classList.remove("hidden"))}else(L.phase==="victory"||L.phase==="defeat")&&(L.celebrationTimer+=i);Mn.isOpen()||(L.phase==="intro"||L.phase==="fighting")&&(mv(e),gv(e),_v(e),vv(e),pv([C,...be,...Bi().filter(s=>s.state!=="seated")])),ge.update(e,t,L.lightLevel),Is.update(e,t,L.phase==="fighting"?C.position:null,(s,o)=>{s==="money"?(L.barTab+=15,bt.playCashPickup(),Ae("tap"),de.spawnHitBurst(o,7272346,8,2.8),mt.spawnFloatingNumber(o,"+$15 STARBOI CASH!",ee,"heal")):(C.hp=Math.min(C.maxHp,C.hp+15),bt.playPintDrink(),Ae("tap"),de.spawnHitBurst(o,16754744,8,2.8),mt.spawnFloatingNumber(o,"+15 HOT WING!",ee,"heal"))});for(const s of Dr)s.updateAnimation(e,t);de.update(e,ee),xv(i,t),yv();const n=L.phase==="intro"||L.phase==="blackout"||L.phase==="fighting";if(Ln.setVisible(n&&!Mn.isOpen()),mt.updateNameplates(Dr,be,ee,n),mt.updateFairyNameplate(Is,ee,n),n){const s=[...be].sort((o,a)=>(o.state==="ko"?1:0)-(a.state==="ko"?1:0)).slice(0,2);mt.update(i,{player:C,enemies:s,barTab:L.barTab,tokens:L.tokens,combo:L.combo,comboRank:$h(L.combo),batSwingsLeft:C.hasBat?L.batSwingsLeft:0,activeCount:eu(),timer:L.timer})}Xs.render()}window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;ee.fov=Zh(),ee.aspect=i/t,ee.updateProjectionMatrix(),vi.setSize(i,t),Xs.setSize(i,t)});ou();
