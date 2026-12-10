(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const El="174",Du=0,Pc=1,Uu=2,jh=1,Qh=2,ui=3,Ui=0,Cn=1,qe=2,mi=0,Ns=1,rs=2,Rc=3,Lc=4,Bu=5,es=100,Nu=101,Ou=102,ku=103,Fu=104,zu=200,Hu=201,Gu=202,Vu=203,Nr=204,Or=205,Wu=206,Xu=207,qu=208,Yu=209,Ku=210,$u=211,Zu=212,Ju=213,ju=214,kr=0,Fr=1,zr=2,Hs=3,Hr=4,Gr=5,Vr=6,Wr=7,td=0,Qu=1,tf=2,Di=0,ed=1,nd=2,id=3,Al=4,sd=5,od=6,ad=7,rd=300,Gs=301,Vs=302,Xr=303,qr=304,La=306,bo=1e3,is=1001,Yr=1002,Jn=1003,ef=1004,Vo=1005,ni=1006,tr=1007,ss=1008,_i=1009,ld=1010,cd=1011,So=1012,Cl=1013,cs=1014,fi=1015,gi=1016,Pl=1017,Rl=1018,Ws=1020,hd=35902,dd=1021,ud=1022,Zn=1023,fd=1024,pd=1025,Os=1026,Xs=1027,md=1028,Ll=1029,gd=1030,Il=1031,Dl=1033,xa=33776,_a=33777,ya=33778,Ma=33779,Kr=35840,$r=35841,Zr=35842,Jr=35843,jr=36196,Qr=37492,tl=37496,el=37808,nl=37809,il=37810,sl=37811,ol=37812,al=37813,rl=37814,ll=37815,cl=37816,hl=37817,dl=37818,ul=37819,fl=37820,pl=37821,ba=36492,ml=36494,gl=36495,vd=36283,vl=36284,xl=36285,_l=36286,nf=3200,sf=3201,xd=0,of=1,Ii="",Ze="srgb",qs="srgb-linear",Ta="linear",Be="srgb",_s=7680,Ic=519,af=512,rf=513,lf=514,_d=515,cf=516,hf=517,df=518,uf=519,Dc=35044,Uc="300 es",pi=2e3,Ea=2001;class Js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bc=1234567;const go=Math.PI/180,wo=180/Math.PI;function js(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Ul(i,t){return(i%t+t)%t}function ff(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pf(i,t,e){return i!==t?(e-i)/(t-i):0}function vo(i,t,e){return(1-e)*i+e*t}function mf(i,t,e,n){return vo(i,t,1-Math.exp(-e*n))}function gf(i,t=1){return t-Math.abs(Ul(i,t*2)-t)}function vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _f(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yf(i,t){return i+Math.random()*(t-i)}function Mf(i){return i*(.5-Math.random())}function bf(i){i!==void 0&&(Bc=i);let t=Bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sf(i){return i*go}function wf(i){return i*wo}function Tf(i){return(i&i-1)===0&&i!==0}function Ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cf(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),h=o((t+n)/2),c=a((t+n)/2),d=o((t-n)/2),u=a((t-n)/2),f=o((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(r*c,l*d,l*u,r*h);break;case"YZY":i.set(l*u,r*c,l*d,r*h);break;case"ZXZ":i.set(l*d,l*u,r*c,r*h);break;case"XZX":i.set(r*c,l*g,l*f,r*h);break;case"YXY":i.set(l*f,r*c,l*g,r*h);break;case"ZYZ":i.set(l*g,l*f,r*c,r*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const yt={DEG2RAD:go,RAD2DEG:wo,generateUUID:js,clamp:_e,euclideanModulo:Ul,mapLinear:ff,inverseLerp:pf,lerp:vo,damp:mf,pingpong:gf,smoothstep:vf,smootherstep:xf,randInt:_f,randFloat:yf,randFloatSpread:Mf,seededRandom:bf,degToRad:Sf,radToDeg:wf,isPowerOfTwo:Tf,ceilPowerOfTwo:Ef,floorPowerOfTwo:Af,setQuaternionFromProperEuler:Cf,normalize:wn,denormalize:Us};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(t,e,n,s,o,a,r,l,h){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h)}set(t,e,n,s,o,a,r,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=r,c[3]=e,c[4]=o,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],E=s[4],M=s[7],D=s[2],R=s[5],I=s[8];return o[0]=a*v+r*y+l*D,o[3]=a*m+r*E+l*R,o[6]=a*p+r*M+l*I,o[1]=h*v+c*y+d*D,o[4]=h*m+c*E+d*R,o[7]=h*p+c*M+d*I,o[2]=u*v+f*y+g*D,o[5]=u*m+f*E+g*R,o[8]=u*p+f*M+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*r*h-n*o*c+n*r*l+s*o*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],d=c*a-r*h,u=r*l-c*o,f=h*o-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*h-c*n)*v,t[2]=(r*n-s*a)*v,t[3]=u*v,t[4]=(c*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),h=Math.sin(o);return this.set(n*l,n*h,-n*(l*a+h*r)+a+t,-s*h,s*l,-s*(-h*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(er.makeScale(t,e)),this}rotate(t){return this.premultiply(er.makeRotation(-t)),this}translate(t,e){return this.premultiply(er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const er=new pe;function yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){const i=To("canvas");return i.style.display="block",i}const Nc={};function ji(i){i in Nc||(Nc[i]=!0,console.warn(i))}function Rf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Lf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function If(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Oc=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){const i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Be&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Ta:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:t,whitePoint:n,transfer:Ta,toXYZ:Oc,fromXYZ:kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Oc,fromXYZ:kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}const Le=Df();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ys;class Uf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=To("canvas")),ys.width=t.width,ys.height=t.height;const n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=To("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=vi(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bf=0;class Bl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(nr(s[a].image)):o.push(nr(s[a]))}else o=nr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nf=0;class Mn extends Js{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,n=is,s=is,o=ni,a=ss,r=Zn,l=_i,h=Mn.DEFAULT_ANISOTROPY,c=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=js(),this.name="",this.source=new Bl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bo:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bo:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=rd;Mn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(h+1)/2,M=(f+1)/2,D=(p+1)/2,R=(c+u)/4,I=(d+v)/4,O=(g+m)/4;return E>M&&E>D?E<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(E),s=R/n,o=I/n):M>D?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=R/s,o=O/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=I/o,s=O/o),this.set(n,s,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Of extends Js{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Of{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Md extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kf extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Io{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3];const u=o[a+0],f=o[a+1],g=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||h!==f||c!==g){let m=1-r;const p=l*u+h*f+c*g+d*v,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const D=Math.sqrt(E),R=Math.atan2(D,p*y);m=Math.sin(m*R)/D,r=Math.sin(r*R)/D}const M=r*y;if(l=l*m+u*M,h=h*m+f*M,c=c*m+g*M,d=d*m+v*M,m===1-r){const D=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=D,h*=D,c*=D,d*=D}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=o[a],u=o[a+1],f=o[a+2],g=o[a+3];return t[e]=r*g+c*d+l*f-h*u,t[e+1]=l*g+c*u+h*d-r*f,t[e+2]=h*g+c*f+r*u-l*d,t[e+3]=c*g-r*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,h=r(n/2),c=r(s/2),d=r(o/2),u=l(n/2),f=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"YXZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"ZXY":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"ZYX":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"YZX":this._x=u*c*d+h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d-u*f*g;break;case"XZY":this._x=u*c*d-h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=n+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-h)*f,this._z=(a-s)*f}else if(n>r&&n>d){const f=2*Math.sqrt(1+n-r-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(o+h)/f}else if(r>d){const f=2*Math.sqrt(1+r-n-d);this._w=(o-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-n-r);this._w=(a-s)/f,this._x=(o+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*r+s*h-o*l,this._y=s*c+a*l+o*r-n*h,this._z=o*c+a*h+n*l-s*r,this._w=a*c-n*r-s*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,r),d=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,h=2*(a*s-r*n),c=2*(r*e-o*s),d=2*(o*n-a*e);return this.x=e+l*h+a*d-r*c,this.y=n+l*c+r*h-o*d,this.z=s+l*d+o*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ir.copy(this).projectOnVector(t),this.sub(ir)}reflect(t){return this.sub(ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new T,Fc=new Io;class Do{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(o,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),Xo.subVectors(this.max,co),Ms.subVectors(t.a,co),bs.subVectors(t.b,co),Ss.subVectors(t.c,co),Ei.subVectors(bs,Ms),Ai.subVectors(Ss,bs),qi.subVectors(Ms,Ss);let e=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return!sr(e,Ms,bs,Ss,Xo)||(e=[1,0,0,0,1,0,0,0,1],!sr(e,Ms,bs,Ss,Xo))?!1:(qo.crossVectors(Ei,Ai),e=[qo.x,qo.y,qo.z],sr(e,Ms,bs,Ss,Xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new T,new T,new T,new T,new T,new T,new T,new T],Vn=new T,Wo=new Do,Ms=new T,bs=new T,Ss=new T,Ei=new T,Ai=new T,qi=new T,co=new T,Xo=new T,qo=new T,Yi=new T;function sr(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Yi.fromArray(i,o);const r=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),h=e.dot(Yi),c=n.dot(Yi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>r)return!1}return!0}const Ff=new Do,ho=new T,or=new T;class Ia{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ff.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);const e=ho.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(or)),this.expandByPoint(ho.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new T,ar=new T,Yo=new T,Ci=new T,rr=new T,Ko=new T,lr=new T;class bd{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ar.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(ar);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),r=Ci.dot(this.direction),l=-Ci.dot(Yo),h=Ci.lengthSq(),c=Math.abs(1-a*a);let d,u,f,g;if(c>0)if(d=a*l-r,u=a*r-l,g=o*c,d>=0)if(u>=-g)if(u<=g){const v=1/c;d*=v,u*=v,f=d*(d+a*u+2*r)+u*(a*d+u+2*l)+h}else u=o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+h;else u=-o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-a*o+r)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+h):(d=Math.max(0,-(a*o+r)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+h);else u=a>0?-o:o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ar).addScaledVector(Yo,u),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(o=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(o=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,o){rr.subVectors(e,t),Ko.subVectors(n,t),lr.crossVectors(rr,Ko);let a=this.direction.dot(lr),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ci.subVectors(this.origin,t);const l=r*this.direction.dot(Ko.crossVectors(Ci,Ko));if(l<0)return null;const h=r*this.direction.dot(rr.cross(Ci));if(h<0||l+h>a)return null;const c=-r*Ci.dot(lr);return c<0?null:this.at(c/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(t,e,n,s,o,a,r,l,h,c,d,u,f,g,v,m){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h,c,d,u,f,g,v,m)}set(t,e,n,s,o,a,r,l,h,c,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),o=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=a*c,f=a*d,g=r*c,v=r*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=u-v*h,e[9]=-r*l,e[2]=v-u*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){const u=l*c,f=l*d,g=h*c,v=h*d;e[0]=u+v*r,e[4]=g*r-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-r,e[2]=f*r-g,e[6]=v+u*r,e[10]=a*l}else if(t.order==="ZXY"){const u=l*c,f=l*d,g=h*c,v=h*d;e[0]=u-v*r,e[4]=-a*d,e[8]=g+f*r,e[1]=f+g*r,e[5]=a*c,e[9]=v-u*r,e[2]=-a*h,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const u=a*c,f=a*d,g=r*c,v=r*d;e[0]=l*c,e[4]=g*h-f,e[8]=u*h+v,e[1]=l*d,e[5]=v*h+u,e[9]=f*h-g,e[2]=-h,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*h,g=r*l,v=r*h;e[0]=l*c,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*c,e[9]=-r*c,e[2]=-h*c,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,f=a*h,g=r*l,v=r*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+v,e[5]=a*c,e[9]=f*d-g,e[2]=g*d-f,e[6]=r*c,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,Hf)}lookAt(t,e,n){const s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Pi.crossVectors(n,In),Pi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Pi.crossVectors(n,In)),Pi.normalize(),$o.crossVectors(In,Pi),s[0]=Pi.x,s[4]=$o.x,s[8]=In.x,s[1]=Pi.y,s[5]=$o.y,s[9]=In.y,s[2]=Pi.z,s[6]=$o.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],E=n[7],M=n[11],D=n[15],R=s[0],I=s[4],O=s[8],A=s[12],b=s[1],N=s[5],k=s[9],G=s[13],H=s[2],K=s[6],q=s[10],st=s[14],tt=s[3],vt=s[7],Ct=s[11],Ut=s[15];return o[0]=a*R+r*b+l*H+h*tt,o[4]=a*I+r*N+l*K+h*vt,o[8]=a*O+r*k+l*q+h*Ct,o[12]=a*A+r*G+l*st+h*Ut,o[1]=c*R+d*b+u*H+f*tt,o[5]=c*I+d*N+u*K+f*vt,o[9]=c*O+d*k+u*q+f*Ct,o[13]=c*A+d*G+u*st+f*Ut,o[2]=g*R+v*b+m*H+p*tt,o[6]=g*I+v*N+m*K+p*vt,o[10]=g*O+v*k+m*q+p*Ct,o[14]=g*A+v*G+m*st+p*Ut,o[3]=y*R+E*b+M*H+D*tt,o[7]=y*I+E*N+M*K+D*vt,o[11]=y*O+E*k+M*q+D*Ct,o[15]=y*A+E*G+M*st+D*Ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*d-s*h*d-o*r*u+n*h*u+s*r*f-n*l*f)+v*(+e*l*f-e*h*u+o*a*u-s*a*f+s*h*c-o*l*c)+m*(+e*h*d-e*r*f-o*a*d+n*a*f+o*r*c-n*h*c)+p*(-s*r*c-e*l*d+e*r*u+s*a*d-n*a*u+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=d*m*h-v*u*h+v*l*f-r*m*f-d*l*p+r*u*p,E=g*u*h-c*m*h-g*l*f+a*m*f+c*l*p-a*u*p,M=c*v*h-g*d*h+g*r*f-a*v*f-c*r*p+a*d*p,D=g*d*l-c*v*l-g*r*u+a*v*u+c*r*m-a*d*m,R=e*y+n*E+s*M+o*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return t[0]=y*I,t[1]=(v*u*o-d*m*o-v*s*f+n*m*f+d*s*p-n*u*p)*I,t[2]=(r*m*o-v*l*o+v*s*h-n*m*h-r*s*p+n*l*p)*I,t[3]=(d*l*o-r*u*o-d*s*h+n*u*h+r*s*f-n*l*f)*I,t[4]=E*I,t[5]=(c*m*o-g*u*o+g*s*f-e*m*f-c*s*p+e*u*p)*I,t[6]=(g*l*o-a*m*o-g*s*h+e*m*h+a*s*p-e*l*p)*I,t[7]=(a*u*o-c*l*o+c*s*h-e*u*h-a*s*f+e*l*f)*I,t[8]=M*I,t[9]=(g*d*o-c*v*o-g*n*f+e*v*f+c*n*p-e*d*p)*I,t[10]=(a*v*o-g*r*o+g*n*h-e*v*h-a*n*p+e*r*p)*I,t[11]=(c*r*o-a*d*o-c*n*h+e*d*h+a*n*f-e*r*f)*I,t[12]=D*I,t[13]=(c*v*s-g*d*s+g*n*u-e*v*u-c*n*m+e*d*m)*I,t[14]=(g*r*s-a*v*s-g*n*l+e*v*l+a*n*m-e*r*m)*I,t[15]=(a*d*s-c*r*s+c*n*l-e*d*l-a*n*u+e*r*u)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,h=o*a,c=o*r;return this.set(h*a+n,h*r-s*l,h*l+s*r,0,h*r+s*l,c*r+n,c*l-s*a,0,h*l-s*r,c*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,h=o+o,c=a+a,d=r+r,u=o*h,f=o*c,g=o*d,v=a*c,m=a*d,p=r*d,y=l*h,E=l*c,M=l*d,D=n.x,R=n.y,I=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+M)*D,s[2]=(g-E)*D,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(u+p))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(g+E)*I,s[9]=(m-y)*I,s[10]=(1-(u+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ws.set(s[0],s[1],s[2]).length();const a=ws.set(s[4],s[5],s[6]).length(),r=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);const h=1/o,c=1/a,d=1/r;return Wn.elements[0]*=h,Wn.elements[1]*=h,Wn.elements[2]*=h,Wn.elements[4]*=c,Wn.elements[5]*=c,Wn.elements[6]*=c,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=pi){const l=this.elements,h=2*o/(e-t),c=2*o/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(r===pi)f=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Ea)f=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=pi){const l=this.elements,h=1/(e-t),c=1/(n-s),d=1/(a-o),u=(e+t)*h,f=(n+s)*c;let g,v;if(r===pi)g=(a+o)*d,v=-2*d;else if(r===Ea)g=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ws=new T,Wn=new Ye,zf=new T(0,0,0),Hf=new T(1,1,1),Pi=new T,$o=new T,In=new T,zc=new Ye,Hc=new Io;class Fn{constructor(t=0,e=0,n=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Sd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gf=0;const Gc=new T,Ts=new Io,ci=new Ye,Zo=new T,uo=new T,Vf=new T,Wf=new Io,Vc=new T(1,0,0),Wc=new T(0,1,0),Xc=new T(0,0,1),qc={type:"added"},Xf={type:"removed"},Es={type:"childadded",child:null},cr={type:"childremoved",child:null};class un extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new T,e=new Fn,n=new Io,s=new T(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new pe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(uo,Zo,this.up):ci.lookAt(Zo,uo,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ci),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xf),cr.child=t,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,h=this.material.length;l<h;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(r){const l=[];for(const h in r){const c=r[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}un.DEFAULT_UP=new T(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new T,hi=new T,hr=new T,di=new T,As=new T,Cs=new T,Yc=new T,dr=new T,ur=new T,fr=new T,pr=new Fe,mr=new Fe,gr=new Fe;class $n{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Xn.subVectors(s,e),hi.subVectors(n,e),hr.subVectors(t,e);const a=Xn.dot(Xn),r=Xn.dot(hi),l=Xn.dot(hr),h=hi.dot(hi),c=hi.dot(hr),d=a*h-r*r;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(h*l-r*c)*u,g=(a*c-r*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,di.x),l.addScaledVector(a,di.y),l.addScaledVector(r,di.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return pr.setScalar(0),mr.setScalar(0),gr.setScalar(0),pr.fromBufferAttribute(t,e),mr.fromBufferAttribute(t,n),gr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pr,o.x),a.addScaledVector(mr,o.y),a.addScaledVector(gr,o.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),hi.subVectors(t,e),Xn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Xn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return $n.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;As.subVectors(s,n),Cs.subVectors(o,n),dr.subVectors(t,n);const l=As.dot(dr),h=Cs.dot(dr);if(l<=0&&h<=0)return e.copy(n);ur.subVectors(t,s);const c=As.dot(ur),d=Cs.dot(ur);if(c>=0&&d<=c)return e.copy(s);const u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(As,a);fr.subVectors(t,o);const f=As.dot(fr),g=Cs.dot(fr);if(g>=0&&f<=g)return e.copy(o);const v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return r=h/(h-g),e.copy(n).addScaledVector(Cs,r);const m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return Yc.subVectors(o,s),r=(d-c)/(d-c+(f-g)),e.copy(s).addScaledVector(Yc,r);const p=1/(m+v+u);return a=v*p,r=u*p,e.copy(n).addScaledVector(As,a).addScaledVector(Cs,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function vr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=Ul(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=vr(a,o,t+1/3),this.g=vr(a,o,t),this.b=vr(a,o,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Le.fromWorkingColorSpace(xn.copy(this),t),Math.round(_e(xn.r*255,0,255))*65536+Math.round(_e(xn.g*255,0,255))*256+Math.round(_e(xn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,s=xn.g,o=xn.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,h;const c=(r+a)/2;if(r===a)l=0,h=0;else{const d=a-r;switch(h=c<=.5?d/(a+r):d/(2-a-r),a){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Ze){Le.fromWorkingColorSpace(xn.copy(this),t);const e=xn.r,n=xn.g,s=xn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Jo);const n=vo(Ri.h,Jo.h,e),s=vo(Ri.s,Jo.s,e),o=vo(Ri.l,Jo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ce;ce.NAMES=wd;let qf=0;class Qs extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Ns,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Or,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Or&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class be extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new T,jo=new It;let Yf=0;class Pn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array),o=wn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}}class Td extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ed extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Kf=0;const On=new Ye,xr=new un,Ps=new T,Dn=new Do,fo=new Do,hn=new T;class ln extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?Ed:Td)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new pe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return xr.lookAt(t),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Do);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Dn.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];fo.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(Dn.min,fo.min),Dn.expandByPoint(hn),hn.addVectors(Dn.max,fo.max),Dn.expandByPoint(hn)):(Dn.expandByPoint(fo.min),Dn.expandByPoint(fo.max))}Dn.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)hn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let h=0,c=r.count;h<c;h++)hn.fromBufferAttribute(r,h),l&&(Ps.fromBufferAttribute(t,h),hn.add(Ps)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let O=0;O<n.count;O++)r[O]=new T,l[O]=new T;const h=new T,c=new T,d=new T,u=new It,f=new It,g=new It,v=new T,m=new T;function p(O,A,b){h.fromBufferAttribute(n,O),c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,b),u.fromBufferAttribute(o,O),f.fromBufferAttribute(o,A),g.fromBufferAttribute(o,b),c.sub(h),d.sub(h),f.sub(u),g.sub(u);const N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(N),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(N),r[O].add(v),r[A].add(v),r[b].add(v),l[O].add(m),l[A].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let O=0,A=y.length;O<A;++O){const b=y[O],N=b.start,k=b.count;for(let G=N,H=N+k;G<H;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const E=new T,M=new T,D=new T,R=new T;function I(O){D.fromBufferAttribute(s,O),R.copy(D);const A=r[O];E.copy(A),E.sub(D.multiplyScalar(D.dot(A))).normalize(),M.crossVectors(R,A);const N=M.dot(l[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,N)}for(let O=0,A=y.length;O<A;++O){const b=y[O],N=b.start,k=b.count;for(let G=N,H=N+k;G<H;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new T,o=new T,a=new T,r=new T,l=new T,h=new T,c=new T,d=new T;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,o),d.subVectors(s,o),c.cross(d),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),r.add(c),l.add(c),h.add(c),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,o),d.subVectors(s,o),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(r,l){const h=r.array,c=r.itemSize,d=r.normalized,u=new h.constructor(l.length*c);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*c;for(let p=0;p<c;p++)u[g++]=h[f++]}return new Pn(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],h=t(l,n);e.setAttribute(r,h)}const o=this.morphAttributes;for(const r in o){const l=[],h=o[r];for(let c=0,d=h.length;c<d;c++){const u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const h=a[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){const f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const o=t.morphAttributes;for(const h in o){const c=[],d=o[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kc=new Ye,Ki=new bd,Qo=new Ia,$c=new T,ta=new T,ea=new T,na=new T,_r=new T,ia=new T,Zc=new T,sa=new T;class C extends un{constructor(t=new ln,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){ia.set(0,0,0);for(let l=0,h=o.length;l<h;l++){const c=r[l],d=o[l];c!==0&&(_r.fromBufferAttribute(d,t),a?ia.addScaledVector(_r,c):ia.addScaledVector(_r.sub(e),c))}e.add(ia)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(o),Ki.copy(t.ray).recast(t.near),!(Qo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Qo,$c)===null||Ki.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Kc.copy(o).invert(),Ki.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,h=o.attributes.uv,c=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,D=E;M<D;M+=3){const R=r.getX(M),I=r.getX(M+1),O=r.getX(M+2);s=oa(this,p,t,n,h,c,d,R,I,O),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=r.getX(m),E=r.getX(m+1),M=r.getX(m+2);s=oa(this,a,t,n,h,c,d,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,D=E;M<D;M+=3){const R=M,I=M+1,O=M+2;s=oa(this,p,t,n,h,c,d,R,I,O),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,E=m+1,M=m+2;s=oa(this,a,t,n,h,c,d,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function $f(i,t,e,n,s,o,a,r){let l;if(t.side===Cn?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===Ui,r),l===null)return null;sa.copy(r),sa.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(sa);return h<e.near||h>e.far?null:{distance:h,point:sa.clone(),object:i}}function oa(i,t,e,n,s,o,a,r,l,h){i.getVertexPosition(r,ta),i.getVertexPosition(l,ea),i.getVertexPosition(h,na);const c=$f(i,t,e,n,ta,ea,na,Zc);if(c){const d=new T;$n.getBarycoord(Zc,ta,ea,na,d),s&&(c.uv=$n.getInterpolatedAttribute(s,r,l,h,d,new It)),o&&(c.uv1=$n.getInterpolatedAttribute(o,r,l,h,d,new It)),a&&(c.normal=$n.getInterpolatedAttribute(a,r,l,h,d,new T),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a:r,b:l,c:h,normal:new T,materialIndex:0};$n.getNormal(ta,ea,na,u.normal),c.face=u,c.barycoord=d}return c}class Et extends ln{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],h=[],c=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,o,0),g("z","y","x",1,-1,n,e,-t,a,o,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(d,2));function g(v,m,p,y,E,M,D,R,I,O,A){const b=M/I,N=D/O,k=M/2,G=D/2,H=R/2,K=I+1,q=O+1;let st=0,tt=0;const vt=new T;for(let Ct=0;Ct<q;Ct++){const Ut=Ct*N-G;for(let Dt=0;Dt<K;Dt++){const me=Dt*b-k;vt[v]=me*y,vt[m]=Ut*E,vt[p]=H,h.push(vt.x,vt.y,vt.z),vt[v]=0,vt[m]=0,vt[p]=R>0?1:-1,c.push(vt.x,vt.y,vt.z),d.push(Dt/I),d.push(1-Ct/O),st+=1}}for(let Ct=0;Ct<O;Ct++)for(let Ut=0;Ut<I;Ut++){const Dt=u+Ut+K*Ct,me=u+Ut+K*(Ct+1),ot=u+(Ut+1)+K*(Ct+1),Mt=u+(Ut+1)+K*Ct;l.push(Dt,me,Mt),l.push(me,ot,Mt),tt+=6}r.addGroup(f,tt,A),f+=tt,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Tn(i){const t={};for(let e=0;e<i.length;e++){const n=Ys(i[e]);for(const s in n)t[s]=n[s]}return t}function Zf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ad(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const Eo={clone:Ys,merge:Tn};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cd extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new T,Jc=new It,jc=new It;class Un extends Cd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,jc),e.subVectors(jc,Jc)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Rs=-90,Ls=1;class Qf extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(Rs,Ls,t,e);s.layers=this.layers,this.add(s);const o=new Un(Rs,Ls,t,e);o.layers=this.layers,this.add(o);const a=new Un(Rs,Ls,t,e);a.layers=this.layers,this.add(a);const r=new Un(Rs,Ls,t,e);r.layers=this.layers,this.add(r);const l=new Un(Rs,Ls,t,e);l.layers=this.layers,this.add(l);const h=new Un(Rs,Ls,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const h of e)this.remove(h);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pd extends Mn{constructor(t,e,n,s,o,a,r,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,n,s,o,a,r,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tp extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),o=new En({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:mi});o.uniforms.tEquirect.value=e;const a=new C(s,o),r=e.minFilter;return e.minFilter===ss&&(e.minFilter=ni),new Qf(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class Rt extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ep={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Nl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(t),this.density=e}clone(){return new Nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rd extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mr=new T,np=new T,ip=new pe;class Qi{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Mr.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Mr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Mr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new Ia,aa=new T;class Ol{constructor(t=new Qi,e=new Qi,n=new Qi,s=new Qi,o=new Qi,a=new Qi){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-o,u-h,m-f,M-p).normalize(),n[1].setComponents(l+o,u+h,m+f,M+p).normalize(),n[2].setComponents(l+a,u+c,m+g,M+y).normalize(),n[3].setComponents(l-a,u-c,m-g,M-y).normalize(),n[4].setComponents(l-r,u-d,m-v,M-E).normalize(),e===pi)n[5].setComponents(l+r,u+d,m+v,M+E).normalize();else if(e===Ea)n[5].setComponents(r,d,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Da extends Qs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qc=new Ye,yl=new bd,ra=new Ia,la=new T;class kl extends un{constructor(t=new ln,e=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=o,t.ray.intersectsSphere(ra)===!1)return;Qc.copy(s).invert(),yl.copy(t.ray).applyMatrix4(Qc);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,v=f;g<v;g++){const m=h.getX(g);la.fromBufferAttribute(d,m),th(la,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,v=f;g<v;g++)la.fromBufferAttribute(d,g),th(la,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function th(i,t,e,n,s,o,a){const r=yl.distanceSqToPoint(i);if(r<e){const l=new T;yl.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ki extends Mn{constructor(t,e,n,s,o,a,r,l,h){super(t,e,n,s,o,a,r,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ld extends Mn{constructor(t,e,n,s,o,a,r,l,h,c=Os){if(c!==Os&&c!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Os&&(n=cs),n===void 0&&c===Xs&&(n=Ws),super(null,s,o,a,r,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Jn,this.minFilter=l!==void 0?l:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,h;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),h=n[s]-a,h<0)r=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const c=n[s],u=n[s+1]-c,f=(a-c)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new It:new T);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new T,s=[],o=[],a=[],r=new T,l=new Ye;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new T)}o[0]=new T,a[0]=new T;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(_e(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(r,g))}a[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(_e(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fl extends si{constructor(t=0,e=0,n=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new It){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),h=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sp extends Fl{constructor(t,e,n,s,o,a){super(t,e,n,n,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zl(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,h){s(a,r,h*(r-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,h,c,d){let u=(a-o)/h-(r-o)/(h+c)+(r-a)/c,f=(r-a)/c-(l-a)/(c+d)+(l-r)/d;u*=c,f*=c,s(a,r,u,f)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const ca=new T,br=new zl,Sr=new zl,wr=new zl;class op extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let h,c;this.closed||r>0?h=s[(r-1)%o]:(ca.subVectors(s[0],s[1]).add(s[0]),h=ca);const d=s[r%o],u=s[(r+1)%o];if(this.closed||r+2<o?c=s[(r+2)%o]:(ca.subVectors(s[o-1],s[o-2]).add(s[o-1]),c=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),br.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,g,v,m),Sr.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,g,v,m),wr.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(br.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),Sr.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),wr.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return n.set(br.calc(l),Sr.calc(l),wr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function eh(i,t,e,n,s){const o=(n-t)*.5,a=(s-e)*.5,r=i*i,l=i*r;return(2*e-2*n+o+a)*l+(-3*e+3*n-2*o-a)*r+o*i+e}function ap(i,t){const e=1-i;return e*e*t}function rp(i,t){return 2*(1-i)*i*t}function lp(i,t){return i*i*t}function xo(i,t,e,n){return ap(i,t)+rp(i,e)+lp(i,n)}function cp(i,t){const e=1-i;return e*e*e*t}function hp(i,t){const e=1-i;return 3*e*e*i*t}function dp(i,t){return 3*(1-i)*i*i*t}function up(i,t){return i*i*i*t}function _o(i,t,e,n,s){return cp(i,t)+hp(i,e)+dp(i,n)+up(i,s)}class Id extends si{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(_o(t,s.x,o.x,a.x,r.x),_o(t,s.y,o.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fp extends si{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(_o(t,s.x,o.x,a.x,r.x),_o(t,s.y,o.y,a.y,r.y),_o(t,s.z,o.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dd extends si{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pp extends si{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends si{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(xo(t,s.x,o.x,a.x),xo(t,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mp extends si{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(xo(t,s.x,o.x,a.x),xo(t,s.y,o.y,a.y),xo(t,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(eh(r,l.x,h.x,c.x,d.x),eh(r,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new It().fromArray(s))}return this}}var nh=Object.freeze({__proto__:null,ArcCurve:sp,CatmullRomCurve3:op,CubicBezierCurve:Id,CubicBezierCurve3:fp,EllipseCurve:Fl,LineCurve:Dd,LineCurve3:pp,QuadraticBezierCurve:Ud,QuadraticBezierCurve3:mp,SplineCurve:Bd});class gp extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const a=s[o]-n,r=this.curves[o],l=r.getLength(),h=l===0?0:1-a/l;return r.getPointAt(h,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new nh[s.type]().fromJSON(s))}return this}}class vp extends gp{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Dd(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Ud(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,a){const r=new Id(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,s,o,a),this}absarc(t,e,n,s,o,a){return this.absellipse(t,e,n,n,s,o,a),this}ellipse(t,e,n,s,o,a,r,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,o,a,r,l),this}absellipse(t,e,n,s,o,a,r,l){const h=new Fl(t,e,n,s,o,a,r,l);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hl extends ln{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);const o=[],a=[],r=[],l=[],h=[],c=1/e,d=new T,u=new It,f=new T,g=new T,v=new T;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const E=n+y*c*s,M=Math.sin(E),D=Math.cos(E);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*M,d.y=t[R].y,d.z=t[R].x*D,a.push(d.x,d.y,d.z),u.x=y/e,u.y=R/(t.length-1),r.push(u.x,u.y);const I=l[3*R+0]*M,O=l[3*R+1],A=l[3*R+0]*D;h.push(I,O,A)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){const M=E+y*t.length,D=M,R=M+t.length,I=M+t.length+1,O=M+1;o.push(D,R,O),o.push(I,O,R)}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(r,2)),this.setAttribute("normal",new De(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.points,t.segments,t.phiStart,t.phiLength)}}class yn extends Hl{constructor(t=1,e=1,n=4,s=8){const o=new vp;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new yn(t.radius,t.length,t.capSegments,t.radialSegments)}}class hs extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],h=new T,c=new It;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),r.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tt extends ln{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const h=this;s=Math.floor(s),o=Math.floor(o);const c=[],d=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(f,2));function y(){const M=new T,D=new T;let R=0;const I=(e-t)/n;for(let O=0;O<=o;O++){const A=[],b=O/o,N=b*(e-t)+t;for(let k=0;k<=s;k++){const G=k/s,H=G*l+r,K=Math.sin(H),q=Math.cos(H);D.x=N*K,D.y=-b*n+m,D.z=N*q,d.push(D.x,D.y,D.z),M.set(K,I,q).normalize(),u.push(M.x,M.y,M.z),f.push(G,1-b),A.push(g++)}v.push(A)}for(let O=0;O<s;O++)for(let A=0;A<o;A++){const b=v[A][O],N=v[A+1][O],k=v[A+1][O+1],G=v[A][O+1];(t>0||A!==0)&&(c.push(b,N,G),R+=3),(e>0||A!==o-1)&&(c.push(N,k,G),R+=3)}h.addGroup(p,R,0),p+=R}function E(M){const D=g,R=new It,I=new T;let O=0;const A=M===!0?t:e,b=M===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*b,0),u.push(0,b,0),f.push(.5,.5),g++;const N=g;for(let k=0;k<=s;k++){const H=k/s*l+r,K=Math.cos(H),q=Math.sin(H);I.x=A*q,I.y=m*b,I.z=A*K,d.push(I.x,I.y,I.z),u.push(0,b,0),R.x=K*.5+.5,R.y=q*.5*b+.5,f.push(R.x,R.y),g++}for(let k=0;k<s;k++){const G=D+k,H=N+k;M===!0?c.push(H,H+1,G):c.push(H+1,H,G),O+=3}h.addGroup(p,O,M===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bi extends Tt{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Bi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uo extends ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),h(n),c(),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(o.slice(),3)),this.setAttribute("uv",new De(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const E=new T,M=new T,D=new T;for(let R=0;R<e.length;R+=3)f(e[R+0],E),f(e[R+1],M),f(e[R+2],D),l(E,M,D,y)}function l(y,E,M,D){const R=D+1,I=[];for(let O=0;O<=R;O++){I[O]=[];const A=y.clone().lerp(M,O/R),b=E.clone().lerp(M,O/R),N=R-O;for(let k=0;k<=N;k++)k===0&&O===R?I[O][k]=A:I[O][k]=A.clone().lerp(b,k/N)}for(let O=0;O<R;O++)for(let A=0;A<2*(R-O)-1;A++){const b=Math.floor(A/2);A%2===0?(u(I[O][b+1]),u(I[O+1][b]),u(I[O][b])):(u(I[O][b+1]),u(I[O+1][b+1]),u(I[O+1][b]))}}function h(y){const E=new T;for(let M=0;M<o.length;M+=3)E.x=o[M+0],E.y=o[M+1],E.z=o[M+2],E.normalize().multiplyScalar(y),o[M+0]=E.x,o[M+1]=E.y,o[M+2]=E.z}function c(){const y=new T;for(let E=0;E<o.length;E+=3){y.x=o[E+0],y.y=o[E+1],y.z=o[E+2];const M=m(y)/2/Math.PI+.5,D=p(y)/Math.PI+.5;a.push(M,1-D)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const E=a[y+0],M=a[y+2],D=a[y+4],R=Math.max(E,M,D),I=Math.min(E,M,D);R>.9&&I<.1&&(E<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function f(y,E){const M=y*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){const y=new T,E=new T,M=new T,D=new T,R=new It,I=new It,O=new It;for(let A=0,b=0;A<o.length;A+=9,b+=6){y.set(o[A+0],o[A+1],o[A+2]),E.set(o[A+3],o[A+4],o[A+5]),M.set(o[A+6],o[A+7],o[A+8]),R.set(a[b+0],a[b+1]),I.set(a[b+2],a[b+3]),O.set(a[b+4],a[b+5]),D.copy(y).add(E).add(M).divideScalar(3);const N=m(D);v(R,b+0,y,N),v(I,b+2,E,N),v(O,b+4,M,N)}}function v(y,E,M,D){D<0&&y.x===1&&(a[E]=y.x-1),M.x===0&&M.z===0&&(a[E]=D/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.vertices,t.indices,t.radius,t.details)}}class os extends Uo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new os(t.radius,t.detail)}}class Gl extends Uo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gl(t.radius,t.detail)}}class ds extends Uo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ds(t.radius,t.detail)}}class ue extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),h=r+1,c=l+1,d=t/r,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const y=p*u-a;for(let E=0;E<h;E++){const M=E*d-o;g.push(M,-y,0),v.push(0,0,1),m.push(E/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<r;y++){const E=y+h*p,M=y+h*(p+1),D=y+1+h*(p+1),R=y+1+h*p;f.push(E,M,R),f.push(M,D,R)}this.setIndex(f),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.widthSegments,t.heightSegments)}}class yi extends ln{constructor(t=.5,e=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],h=[],c=[];let d=t;const u=(e-t)/s,f=new T,g=new It;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=o+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}d+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,E=y,M=y+n+1,D=y+n+2,R=y+1;r.push(E,M,R),r.push(M,D,R)}}this.setIndex(r),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ve extends ln{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let h=0;const c=[],d=new T,u=new T,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],E=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const R=D/e;d.x=-t*Math.cos(s+R*o)*Math.sin(a+E*r),d.y=t*Math.cos(a+E*r),d.z=t*Math.sin(s+R*o)*Math.sin(a+E*r),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(R+M,1-E),y.push(h++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const E=c[p][y+1],M=c[p][y],D=c[p+1][y],R=c[p+1][y+1];(p!==0||a>0)&&f.push(E,M,R),(p!==n-1||l<Math.PI)&&f.push(M,D,R)}this.setIndex(f),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xi extends ln{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],h=[],c=new T,d=new T,u=new T;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(g/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xp extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class it extends Qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xd,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class us extends it{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _p extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yp extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ih={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Mp{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){r++,o===!1&&s.onStart!==void 0&&s.onStart(c,a,r),o=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){const f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}}const bp=new Mp;class Vl{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Sp extends Vl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=ih.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=To("img");function l(){c(),ih.add(t,this),e&&e(this),o.manager.itemEnd(t)}function h(d){c(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){r.removeEventListener("load",l,!1),r.removeEventListener("error",h,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class Nd extends Vl{constructor(t){super(t)}load(t,e,n,s){const o=new Mn,a=new Sp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Wl extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xl extends Wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tr=new Ye,sh=new T,oh=new T;class Od{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),Tr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ah=new Ye,po=new T,Er=new T;class wp extends Od{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),po.setFromMatrixPosition(t.matrixWorld),n.position.copy(po),Er.copy(n.position),Er.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Er),n.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah)}}class $e extends Wl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ql extends Cd{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,r-=c*this.view.offsetY,l=r-c*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tp extends Od{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yl extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Tp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ep extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class kd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=rh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function rh(){return performance.now()}function lh(i,t,e,n){const s=Ap(n);switch(e){case dd:return i*t;case fd:return i*t;case pd:return i*t*2;case md:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case gd:return i*t*2/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case ud:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $r:case Jr:return Math.max(i,16)*Math.max(t,8)/4;case Kr:case Zr:return Math.max(i,8)*Math.max(t,8)/2;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ba:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vd:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ap(i){switch(i){case _i:case ld:return{byteLength:1,components:1};case So:case cd:case gi:return{byteLength:2,components:1};case Pl:case Rl:return{byteLength:2,components:4};case cs:case Cl:case fi:return{byteLength:4,components:1};case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fd(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Cp(i){const t=new WeakMap;function e(r,l){const h=r.array,c=r.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),r.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,h){const c=l.array,d=l.updateRanges;if(i.bindBuffer(h,r),d.length===0)i.bufferSubData(h,0,c);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const c=t.get(r);(!c||c.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const h=t.get(r);if(h===void 0)t.set(r,e(r,l));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,r,l),h.version=r.version}}return{get:s,remove:o,update:a}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,Qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,C0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,tg=`#define TOON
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
}`,eg=`#define TOON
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
}`,ng=`uniform float size;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Pp,alphahash_pars_fragment:Rp,alphamap_fragment:Lp,alphamap_pars_fragment:Ip,alphatest_fragment:Dp,alphatest_pars_fragment:Up,aomap_fragment:Bp,aomap_pars_fragment:Np,batching_pars_vertex:Op,batching_vertex:kp,begin_vertex:Fp,beginnormal_vertex:zp,bsdfs:Hp,iridescence_fragment:Gp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:qp,clipping_planes_vertex:Yp,color_fragment:Kp,color_pars_fragment:$p,color_pars_vertex:Zp,color_vertex:Jp,common:jp,cube_uv_reflection_fragment:Qp,defaultnormal_vertex:t0,displacementmap_pars_vertex:e0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:r0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:M0,envmap_vertex:d0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:v0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:y0,lights_toon_fragment:b0,lights_toon_pars_fragment:S0,lights_phong_fragment:w0,lights_phong_pars_fragment:T0,lights_physical_fragment:E0,lights_physical_pars_fragment:A0,lights_fragment_begin:C0,lights_fragment_maps:P0,lights_fragment_end:R0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:U0,map_fragment:B0,map_pars_fragment:N0,map_particle_fragment:O0,map_particle_pars_fragment:k0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:z0,morphinstance_vertex:H0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:K0,normal_pars_vertex:$0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:tm,iridescence_pars_fragment:em,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:om,dithering_fragment:am,dithering_pars_fragment:rm,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:dm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:vm,specularmap_fragment:xm,specularmap_pars_fragment:_m,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:bm,transmission_pars_fragment:Sm,uv_pars_fragment:wm,uv_pars_vertex:Tm,uv_vertex:Em,worldpos_vertex:Am,background_vert:Cm,background_frag:Pm,backgroundCube_vert:Rm,backgroundCube_frag:Lm,cube_vert:Im,cube_frag:Dm,depth_vert:Um,depth_frag:Bm,distanceRGBA_vert:Nm,distanceRGBA_frag:Om,equirect_vert:km,equirect_frag:Fm,linedashed_vert:zm,linedashed_frag:Hm,meshbasic_vert:Gm,meshbasic_frag:Vm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Km,meshnormal_frag:$m,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:jm,meshphysical_frag:Qm,meshtoon_vert:tg,meshtoon_frag:eg,points_vert:ng,points_frag:ig,shadow_vert:sg,shadow_frag:og,sprite_vert:ag,sprite_frag:rg},Nt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},ei={basic:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Tn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Tn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Tn([Nt.points,Nt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Tn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Tn([Nt.common,Nt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Tn([Nt.sprite,Nt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Tn([Nt.common,Nt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Tn([Nt.lights,Nt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ei.physical={uniforms:Tn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const ha={r:0,b:0,g:0},Zi=new Fn,lg=new Ye;function cg(i,t,e,n,s,o,a){const r=new ce(0);let l=o===!0?0:1,h,c,d=null,u=0,f=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function v(E){let M=!1;const D=g(E);D===null?p(r,l):D&&D.isColor&&(p(D,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){const D=g(M);D&&(D.isCubeTexture||D.mapping===La)?(c===void 0&&(c=new C(new Et(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Ys(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Zi.copy(M.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),c.material.uniforms.envMap.value=D,c.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Zi)),c.material.toneMapped=Le.getTransfer(D.colorSpace)!==Be,(d!==D||u!==D.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=D,u=D.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):D&&D.isTexture&&(h===void 0&&(h=new C(new ue(2,2),new En({name:"BackgroundMaterial",uniforms:Ys(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Le.getTransfer(D.colorSpace)!==Be,D.matrixAutoUpdate===!0&&D.updateMatrix(),h.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||u!==D.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=D,u=D.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function p(E,M){E.getRGB(ha,Ad(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,M,a)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,M=1){r.set(E),l=M,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(r,l)},render:v,addToRenderList:m,dispose:y}}function hg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,a=!1;function r(b,N,k,G,H){let K=!1;const q=d(G,k,N);o!==q&&(o=q,h(o.object)),K=f(b,G,k,H),K&&g(b,G,k,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(b,N,k,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function d(b,N,k){const G=k.wireframe===!0;let H=n[b.id];H===void 0&&(H={},n[b.id]=H);let K=H[N.id];K===void 0&&(K={},H[N.id]=K);let q=K[G];return q===void 0&&(q=u(l()),K[G]=q),q}function u(b){const N=[],k=[],G=[];for(let H=0;H<e;H++)N[H]=0,k[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:G,object:b,attributes:{},index:null}}function f(b,N,k,G){const H=o.attributes,K=N.attributes;let q=0;const st=k.getAttributes();for(const tt in st)if(st[tt].location>=0){const Ct=H[tt];let Ut=K[tt];if(Ut===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Ut=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Ut=b.instanceColor)),Ct===void 0||Ct.attribute!==Ut||Ut&&Ct.data!==Ut.data)return!0;q++}return o.attributesNum!==q||o.index!==G}function g(b,N,k,G){const H={},K=N.attributes;let q=0;const st=k.getAttributes();for(const tt in st)if(st[tt].location>=0){let Ct=K[tt];Ct===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor));const Ut={};Ut.attribute=Ct,Ct&&Ct.data&&(Ut.data=Ct.data),H[tt]=Ut,q++}o.attributes=H,o.attributesNum=q,o.index=G}function v(){const b=o.newAttributes;for(let N=0,k=b.length;N<k;N++)b[N]=0}function m(b){p(b,0)}function p(b,N){const k=o.newAttributes,G=o.enabledAttributes,H=o.attributeDivisors;k[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),H[b]!==N&&(i.vertexAttribDivisor(b,N),H[b]=N)}function y(){const b=o.newAttributes,N=o.enabledAttributes;for(let k=0,G=N.length;k<G;k++)N[k]!==b[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function E(b,N,k,G,H,K,q){q===!0?i.vertexAttribIPointer(b,N,k,H,K):i.vertexAttribPointer(b,N,k,G,H,K)}function M(b,N,k,G){v();const H=G.attributes,K=k.getAttributes(),q=N.defaultAttributeValues;for(const st in K){const tt=K[st];if(tt.location>=0){let vt=H[st];if(vt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),vt!==void 0){const Ct=vt.normalized,Ut=vt.itemSize,Dt=t.get(vt);if(Dt===void 0)continue;const me=Dt.buffer,ot=Dt.type,Mt=Dt.bytesPerElement,Ft=ot===i.INT||ot===i.UNSIGNED_INT||vt.gpuType===Cl;if(vt.isInterleavedBufferAttribute){const wt=vt.data,Vt=wt.stride,fe=vt.offset;if(wt.isInstancedInterleavedBuffer){for(let te=0;te<tt.locationSize;te++)p(tt.location+te,wt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let te=0;te<tt.locationSize;te++)m(tt.location+te);i.bindBuffer(i.ARRAY_BUFFER,me);for(let te=0;te<tt.locationSize;te++)E(tt.location+te,Ut/tt.locationSize,ot,Ct,Vt*Mt,(fe+Ut/tt.locationSize*te)*Mt,Ft)}else{if(vt.isInstancedBufferAttribute){for(let wt=0;wt<tt.locationSize;wt++)p(tt.location+wt,vt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let wt=0;wt<tt.locationSize;wt++)m(tt.location+wt);i.bindBuffer(i.ARRAY_BUFFER,me);for(let wt=0;wt<tt.locationSize;wt++)E(tt.location+wt,Ut/tt.locationSize,ot,Ct,Ut*Mt,Ut/tt.locationSize*wt*Mt,Ft)}}else if(q!==void 0){const Ct=q[st];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(tt.location,Ct);break;case 3:i.vertexAttrib3fv(tt.location,Ct);break;case 4:i.vertexAttrib4fv(tt.location,Ct);break;default:i.vertexAttrib1fv(tt.location,Ct)}}}}y()}function D(){O();for(const b in n){const N=n[b];for(const k in N){const G=N[k];for(const H in G)c(G[H].object),delete G[H];delete N[k]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;const N=n[b.id];for(const k in N){const G=N[k];for(const H in G)c(G[H].object),delete G[H];delete N[k]}delete n[b.id]}function I(b){for(const N in n){const k=n[N];if(k[b.id]===void 0)continue;const G=k[b.id];for(const H in G)c(G[H].object),delete G[H];delete k[b.id]}}function O(){A(),a=!0,o!==s&&(o=s,h(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:O,resetDefaultState:A,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function dg(i,t,e){let n;function s(h){n=h}function o(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function r(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];e.update(f,n,1)}function l(h,c,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=c[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function ug(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Zn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(I){const O=I===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==_i&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==fi&&!O)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:D,maxSamples:R}}function fg(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new Qi,r=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?c(null):h();else{const y=o?0:n,E=y*4;let M=p.clippingState||null;l.value=M,M=c(g,u,E,f);for(let D=0;D!==E;++D)M[D]=e[D];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=f;E!==v;++E,M+=4)a.copy(d[E]).applyMatrix4(y,r),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function pg(i){let t=new WeakMap;function e(a,r){return r===Xr?a.mapping=Gs:r===qr&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Xr||r===qr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new tp(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Bs=4,ch=[.125,.215,.35,.446,.526,.582],ns=20,Ar=new ql,hh=new ce;let Cr=null,Pr=0,Rr=0,Lr=!1;const ts=(1+Math.sqrt(5))/2,Is=1/ts,dh=[new T(-ts,Is,0),new T(ts,Is,0),new T(-Is,0,ts),new T(Is,0,ts),new T(0,ts,-Is),new T(0,ts,Is),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],mg=new T;class Ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=mg}=o;Cr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cr,Pr,Rr),this._renderer.xr.enabled=Lr,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:gi,format:Zn,colorSpace:qs,depthBuffer:!1},s=uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(o)),this._blurMaterial=vg(o,t,e)}return s}_compileMaterial(t){const e=new C(this._lodPlanes[0],t);this._renderer.compile(e,Ar)}_sceneToCubeUV(t,e,n,s,o){const l=new Un(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(hh),d.toneMapping=Di,d.autoClear=!1;const g=new be({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),v=new C(new Et,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(hh),m=!0);for(let y=0;y<6;y++){const E=y%3;E===0?(l.up.set(0,h[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[y],o.y,o.z)):E===1?(l.up.set(0,0,h[y]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[y],o.z)):(l.up.set(0,h[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[y]));const M=this._cubeSize;da(s,E*M,y>2?M:0,M,M),d.setRenderTarget(s),m&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Gs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new C(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ar)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=dh[(s-o-1)%dh.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new C(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*ns-1),v=o/g,m=isFinite(o)?1+Math.floor(c*v):ns;m>ns&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);const p=[];let y=0;for(let I=0;I<ns;++I){const O=I/v,A=Math.exp(-O*O/2);p.push(A),I===0?y+=A:I<m&&(y+=2*A)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:E}=this;u.dTheta.value=g,u.mipInt.value=E-n;const M=this._sizeLods[s],D=3*M*(s>E-Bs?s-E+Bs:0),R=4*(this._cubeSize-M);da(e,D,R,3*M,2*M),l.setRenderTarget(e),l.render(d,Ar)}}function gg(i){const t=[],e=[],n=[];let s=i;const o=i-Bs+1+ch.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-Bs?l=ch[a-i+Bs-1]:a===0&&(l=0),n.push(l);const h=1/(r-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),E=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let R=0;R<f;R++){const I=R%3*2/3-1,O=R>2?0:-1,A=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];y.set(A,v*g*R),E.set(u,m*g*R);const b=[R,R,R,R,R,R];M.set(b,p*g*R)}const D=new ln;D.setAttribute("position",new Pn(y,v)),D.setAttribute("uv",new Pn(E,m)),D.setAttribute("faceIndex",new Pn(M,p)),t.push(D),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uh(i,t,e){const n=new jn(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vg(i,t,e){const n=new Float32Array(ns),s=new T(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function fh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ph(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function xg(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,h=l===Xr||l===qr,c=l===Gs||l===Vs;if(h||c){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Ml(i)),d=h?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new Ml(i)),d=h?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function s(r){let l=0;const h=6;for(let c=0;c<h;c++)r[c]!==void 0&&l++;return l===h}function o(r){const l=r.target;l.removeEventListener("dispose",o);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function _g(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,t,e,n){const s={},o=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function h(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let E=0,M=y.length;E<M;E+=3){const D=y[E+0],R=y[E+1],I=y[E+2];u.push(D,R,R,I,I,D)}}else if(g!==void 0){const y=g.array;v=g.version;for(let E=0,M=y.length/3-1;E<M;E+=3){const D=E+0,R=E+1,I=E+2;u.push(D,R,R,I,I,D)}}else return;const m=new(yd(u)?Ed:Td)(u,1);m.version=v;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function c(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return o.get(d)}return{get:r,update:l,getWireframeAttribute:c}}function Mg(i,t,e){let n;function s(u){n=u}let o,a;function r(u){o=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,o,u*a),e.update(f,n,1)}function h(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,u*a,g),e.update(f,n,g))}function c(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)h(u[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function bg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){const n=new WeakMap,s=new Fe;function o(a,r,l){const h=a.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=c!==void 0?c.length:0;let u=n.get(r);if(u===void 0||u.count!==d){let b=function(){O.dispose(),n.delete(r),r.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],E=r.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let D=r.attributes.position.count*M,R=1;D>t.maxTextureSize&&(R=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const I=new Float32Array(D*R*4*d),O=new Md(I,D,R,d);O.type=fi,O.needsUpdate=!0;const A=M*4;for(let N=0;N<d;N++){const k=p[N],G=y[N],H=E[N],K=D*R*4*N;for(let q=0;q<k.count;q++){const st=q*A;g===!0&&(s.fromBufferAttribute(k,q),I[K+st+0]=s.x,I[K+st+1]=s.y,I[K+st+2]=s.z,I[K+st+3]=0),v===!0&&(s.fromBufferAttribute(G,q),I[K+st+4]=s.x,I[K+st+5]=s.y,I[K+st+6]=s.z,I[K+st+7]=0),m===!0&&(s.fromBufferAttribute(H,q),I[K+st+8]=s.x,I[K+st+9]=s.y,I[K+st+10]=s.z,I[K+st+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:O,size:new It(D,R)},n.set(r,u),r.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function wg(i,t,e,n){let s=new WeakMap;function o(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function r(l){const h=l.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const zd=new Mn,mh=new Ld(1,1),Hd=new Md,Gd=new kf,Vd=new Pd,gh=[],vh=[],xh=new Float32Array(16),_h=new Float32Array(9),yh=new Float32Array(4);function to(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=gh[s];if(o===void 0&&(o=new Float32Array(s),gh[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(an(e,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),rn(e,n)}}function Rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(an(e,n))return;_h.set(n),i.uniformMatrix3fv(this.addr,!1,_h),rn(e,n)}}function Lg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(an(e,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),rn(e,n)}}function Ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(mh.compareFunction=_d,o=mh):o=zd,e.setTexture2D(t||o,s)}function Hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function Gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vd,s)}function Vg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hd,s)}function Wg(i){switch(i){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Cg;case 35674:return Pg;case 35675:return Rg;case 35676:return Lg;case 5124:case 35670:return Ig;case 35667:case 35671:return Dg;case 35668:case 35672:return Ug;case 35669:case 35673:return Bg;case 5125:return Ng;case 36294:return Og;case 36295:return kg;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Xg(i,t){i.uniform1fv(this.addr,t)}function qg(i,t){const e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function Yg(i,t){const e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){const e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function $g(i,t){const e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zg(i,t){const e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jg(i,t){const e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jg(i,t){i.uniform1iv(this.addr,t)}function Qg(i,t){i.uniform2iv(this.addr,t)}function t1(i,t){i.uniform3iv(this.addr,t)}function e1(i,t){i.uniform4iv(this.addr,t)}function n1(i,t){i.uniform1uiv(this.addr,t)}function i1(i,t){i.uniform2uiv(this.addr,t)}function s1(i,t){i.uniform3uiv(this.addr,t)}function o1(i,t){i.uniform4uiv(this.addr,t)}function a1(i,t,e){const n=this.cache,s=t.length,o=Ua(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||zd,o[a])}function r1(i,t,e){const n=this.cache,s=t.length,o=Ua(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gd,o[a])}function l1(i,t,e){const n=this.cache,s=t.length,o=Ua(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Vd,o[a])}function c1(i,t,e){const n=this.cache,s=t.length,o=Ua(e,s);an(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hd,o[a])}function h1(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Kg;case 35674:return $g;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}class d1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}}class u1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h1(e.type)}}class f1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const Ir=/(\w+)(\])?(\[|\.)?/g;function Mh(i,t){i.seq.push(t),i.map[t.id]=t}function p1(i,t,e){const n=i.name,s=n.length;for(Ir.lastIndex=0;;){const o=Ir.exec(n),a=Ir.lastIndex;let r=o[1];const l=o[2]==="]",h=o[3];if(l&&(r=r|0),h===void 0||h==="["&&a+2===s){Mh(e,h===void 0?new d1(r,i,t):new u1(r,i,t));break}else{let d=e.map[r];d===void 0&&(d=new f1(r),Mh(e,d)),e=d}}}class Sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);p1(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function bh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const m1=37297;let g1=0;function v1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Sh=new pe;function x1(i){Le._getMatrix(Sh,Le.workingColorSpace,i);const t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case Ta:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+v1(i.getShaderSource(t),a)}else return s}function _1(i,t){const e=x1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y1(i,t){let e;switch(t){case ed:e="Linear";break;case nd:e="Reinhard";break;case id:e="Cineon";break;case Al:e="ACESFilmic";break;case od:e="AgX";break;case ad:e="Neutral";break;case sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new T;function M1(){Le.getLuminanceCoefficients(ua);const i=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function S1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function mo(i){return i!==""}function Th(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(T1,A1)}const E1=new Map;function A1(i,t){let e=ge[t];if(e===void 0){const n=E1.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}const C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(C1,P1)}function P1(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ch(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function L1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case Vs:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vs:t="ENVMAP_MODE_REFRACTION";break}return t}function D1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case td:t="ENVMAP_BLENDING_MULTIPLY";break;case Qu:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function U1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B1(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=R1(e),h=L1(e),c=I1(e),d=D1(e),u=U1(e),f=b1(e),g=S1(o),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?ge.tonemapping_pars_fragment:"",e.toneMapping!==Di?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,_1("linearToOutputTexel",e.outputColorSpace),M1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=bl(a),a=Th(a,e),a=Eh(a,e),r=bl(r),r=Th(r,e),r=Eh(r,e),a=Ah(a),r=Ah(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+m+a,M=y+p+r,D=bh(s,s.VERTEX_SHADER,E),R=bh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,D),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(N){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),G=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(R).trim();let K=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,R);else{const st=wh(s,D,"vertex"),tt=wh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+st+`
`+tt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||H==="")&&(q=!1);q&&(N.diagnostics={runnable:K,programLog:k,vertexShader:{log:G,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(R),O=new Sa(s,v),A=w1(s,v)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,m1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=R,this}let N1=0;class O1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new k1(t),e.set(t,n)),n}}class k1{constructor(t){this.id=N1++,this.code=t,this.usedTimes=0}}function F1(i,t,e,n,s,o,a){const r=new Sd,l=new O1,h=new Set,c=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return h.add(A),A===0?"uv":`uv${A}`}function m(A,b,N,k,G){const H=k.fog,K=G.geometry,q=A.isMeshStandardMaterial?k.environment:null,st=(A.isMeshStandardMaterial?e:t).get(A.envMap||q),tt=st&&st.mapping===La?st.image.height:null,vt=g[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));const Ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ut=Ct!==void 0?Ct.length:0;let Dt=0;K.morphAttributes.position!==void 0&&(Dt=1),K.morphAttributes.normal!==void 0&&(Dt=2),K.morphAttributes.color!==void 0&&(Dt=3);let me,ot,Mt,Ft;if(vt){const Ee=ei[vt];me=Ee.vertexShader,ot=Ee.fragmentShader}else me=A.vertexShader,ot=A.fragmentShader,l.update(A),Mt=l.getVertexShaderID(A),Ft=l.getFragmentShaderID(A);const wt=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),fe=G.isInstancedMesh===!0,te=G.isBatchedMesh===!0,Pe=!!A.map,Se=!!A.matcap,re=!!st,F=!!A.aoMap,We=!!A.lightMap,oe=!!A.bumpMap,Yt=!!A.normalMap,Wt=!!A.displacementMap,ee=!!A.emissiveMap,Xt=!!A.metalnessMap,P=!!A.roughnessMap,S=A.anisotropy>0,$=A.clearcoat>0,ht=A.dispersion>0,gt=A.iridescence>0,lt=A.sheen>0,Kt=A.transmission>0,At=S&&!!A.anisotropyMap,L=$&&!!A.clearcoatMap,rt=$&&!!A.clearcoatNormalMap,Y=$&&!!A.clearcoatRoughnessMap,U=gt&&!!A.iridescenceMap,X=gt&&!!A.iridescenceThicknessMap,nt=lt&&!!A.sheenColorMap,dt=lt&&!!A.sheenRoughnessMap,Pt=!!A.specularMap,bt=!!A.specularColorMap,Ht=!!A.specularIntensityMap,z=Kt&&!!A.transmissionMap,ct=Kt&&!!A.thicknessMap,Q=!!A.gradientMap,ut=!!A.alphaMap,kt=A.alphaTest>0,Ot=!!A.alphaHash,he=!!A.extensions;let Oe=Di;A.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const Je={shaderID:vt,shaderType:A.type,shaderName:A.name,vertexShader:me,fragmentShader:ot,defines:A.defines,customVertexShaderID:Mt,customFragmentShaderID:Ft,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:te,batchingColor:te&&G._colorsTexture!==null,instancing:fe,instancingColor:fe&&G.instanceColor!==null,instancingMorph:fe&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:qs,alphaToCoverage:!!A.alphaToCoverage,map:Pe,matcap:Se,envMap:re,envMapMode:re&&st.mapping,envMapCubeUVHeight:tt,aoMap:F,lightMap:We,bumpMap:oe,normalMap:Yt,displacementMap:u&&Wt,emissiveMap:ee,normalMapObjectSpace:Yt&&A.normalMapType===of,normalMapTangentSpace:Yt&&A.normalMapType===xd,metalnessMap:Xt,roughnessMap:P,anisotropy:S,anisotropyMap:At,clearcoat:$,clearcoatMap:L,clearcoatNormalMap:rt,clearcoatRoughnessMap:Y,dispersion:ht,iridescence:gt,iridescenceMap:U,iridescenceThicknessMap:X,sheen:lt,sheenColorMap:nt,sheenRoughnessMap:dt,specularMap:Pt,specularColorMap:bt,specularIntensityMap:Ht,transmission:Kt,transmissionMap:z,thicknessMap:ct,gradientMap:Q,opaque:A.transparent===!1&&A.blending===Ns&&A.alphaToCoverage===!1,alphaMap:ut,alphaTest:kt,alphaHash:Ot,combine:A.combine,mapUv:Pe&&v(A.map.channel),aoMapUv:F&&v(A.aoMap.channel),lightMapUv:We&&v(A.lightMap.channel),bumpMapUv:oe&&v(A.bumpMap.channel),normalMapUv:Yt&&v(A.normalMap.channel),displacementMapUv:Wt&&v(A.displacementMap.channel),emissiveMapUv:ee&&v(A.emissiveMap.channel),metalnessMapUv:Xt&&v(A.metalnessMap.channel),roughnessMapUv:P&&v(A.roughnessMap.channel),anisotropyMapUv:At&&v(A.anisotropyMap.channel),clearcoatMapUv:L&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:X&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:dt&&v(A.sheenRoughnessMap.channel),specularMapUv:Pt&&v(A.specularMap.channel),specularColorMapUv:bt&&v(A.specularColorMap.channel),specularIntensityMapUv:Ht&&v(A.specularIntensityMap.channel),transmissionMapUv:z&&v(A.transmissionMap.channel),thicknessMapUv:ct&&v(A.thicknessMap.channel),alphaMapUv:ut&&v(A.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Yt||S),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!K.attributes.uv&&(Pe||ut),fog:!!H,useFog:A.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Vt,skinning:G.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Pe&&A.map.isVideoTexture===!0&&Le.getTransfer(A.map.colorSpace)===Be,decodeVideoTextureEmissive:ee&&A.emissiveMap.isVideoTexture===!0&&Le.getTransfer(A.emissiveMap.colorSpace)===Be,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===qe,flipSided:A.side===Cn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:he&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&A.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Je.vertexUv1s=h.has(1),Je.vertexUv2s=h.has(2),Je.vertexUv3s=h.has(3),h.clear(),Je}function p(A){const b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(const N in A.defines)b.push(N),b.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(y(b,A),E(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function y(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function E(A,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),A.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reverseDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),A.push(r.mask)}function M(A){const b=g[A.type];let N;if(b){const k=ei[b];N=Eo.clone(k.uniforms)}else N=A.uniforms;return N}function D(A,b){let N;for(let k=0,G=c.length;k<G;k++){const H=c[k];if(H.cacheKey===b){N=H,++N.usedTimes;break}}return N===void 0&&(N=new B1(i,b,A,o),c.push(N)),N}function R(A){if(--A.usedTimes===0){const b=c.indexOf(A);c[b]=c[c.length-1],c.pop(),A.destroy()}}function I(A){l.remove(A)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:D,releaseProgram:R,releaseShaderCache:I,programs:c,dispose:O}}function z1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function H1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ph(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function r(d,u,f,g,v,m){const p=a(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=a(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,u){e.length>1&&e.sort(d||H1),n.length>1&&n.sort(u||Ph),s.length>1&&s.sort(u||Ph)}function c(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:c,sort:h}}function G1(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new Rh,i.set(n,[a])):s>=o.length?(a=new Rh,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function V1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new ce};break;case"SpotLight":e={position:new T,direction:new T,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function W1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let X1=0;function q1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y1(i){const t=new V1,e=W1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new T);const s=new T,o=new Ye,a=new Ye;function r(h){let c=0,d=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,E=0,M=0,D=0,R=0,I=0;h.sort(q1);for(let A=0,b=h.length;A<b;A++){const N=h[A],k=N.color,G=N.intensity,H=N.distance,K=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)c+=k.r*G,d+=k.g*G,u+=k.b*G;else if(N.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(N.sh.coefficients[q],G);I++}else if(N.isDirectionalLight){const q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const st=N.shadow,tt=e.get(N);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,n.directionalShadow[f]=tt,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=N.shadow.matrix,y++}n.directional[f]=q,f++}else if(N.isSpotLight){const q=t.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(k).multiplyScalar(G),q.distance=H,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,n.spot[v]=q;const st=N.shadow;if(N.map&&(n.spotLightMap[D]=N.map,D++,st.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[v]=st.matrix,N.castShadow){const tt=e.get(N);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=K,M++}v++}else if(N.isRectAreaLight){const q=t.get(N);q.color.copy(k).multiplyScalar(G),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=q,m++}else if(N.isPointLight){const q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){const st=N.shadow,tt=e.get(N);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,tt.shadowCameraNear=st.camera.near,tt.shadowCameraFar=st.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=N.shadow.matrix,E++}n.point[g]=q,g++}else if(N.isHemisphereLight){const q=t.get(N);q.skyColor.copy(N.color).multiplyScalar(G),q.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;const O=n.hash;(O.directionalLength!==f||O.pointLength!==g||O.spotLength!==v||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==y||O.numPointShadows!==E||O.numSpotShadows!==M||O.numSpotMaps!==D||O.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,O.directionalLength=f,O.pointLength=g,O.spotLength=v,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=y,O.numPointShadows=E,O.numSpotShadows=M,O.numSpotMaps=D,O.numLightProbes=I,n.version=X1++)}function l(h,c){let d=0,u=0,f=0,g=0,v=0;const m=c.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){const E=h[p];if(E.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(E.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),o.copy(E.matrixWorld),o.premultiply(m),a.extractRotation(o),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:n}}function Lh(i){const t=new Y1(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function o(c){e.push(c)}function a(c){n.push(c)}function r(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function K1(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Lh(i),t.set(s,[r])):o>=a.length?(r=new Lh(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function J1(i,t,e){let n=new Ol;const s=new It,o=new It,a=new Fe,r=new _p({depthPacking:sf}),l=new yp,h={},c=e.maxTextureSize,d={[Ui]:Cn,[Cn]:Ui,[qe]:qe},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:$1,fragmentShader:Z1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new C(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let p=this.type;this.render=function(R,I,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const A=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(mi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=p!==ui&&this.type===ui,H=p===ui&&this.type!==ui;for(let K=0,q=R.length;K<q;K++){const st=R[K],tt=st.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);const vt=tt.getFrameExtents();if(s.multiply(vt),o.copy(tt.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/vt.x),s.x=o.x*vt.x,tt.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/vt.y),s.y=o.y*vt.y,tt.mapSize.y=o.y)),tt.map===null||G===!0||H===!0){const Ut=this.type!==ui?{minFilter:Jn,magFilter:Jn}:{};tt.map!==null&&tt.map.dispose(),tt.map=new jn(s.x,s.y,Ut),tt.map.texture.name=st.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();const Ct=tt.getViewportCount();for(let Ut=0;Ut<Ct;Ut++){const Dt=tt.getViewport(Ut);a.set(o.x*Dt.x,o.y*Dt.y,o.x*Dt.z,o.y*Dt.w),k.viewport(a),tt.updateMatrices(st,Ut),n=tt.getFrustum(),M(I,O,tt.camera,st,this.type)}tt.isPointLightShadow!==!0&&this.type===ui&&y(tt,O),tt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,b,N)};function y(R,I){const O=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new jn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,O,u,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,O,f,v,null)}function E(R,I,O,A){let b=null;const N=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)b=N;else if(b=O.isPointLight===!0?l:r,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const k=b.uuid,G=I.uuid;let H=h[k];H===void 0&&(H={},h[k]=H);let K=H[G];K===void 0&&(K=b.clone(),H[G]=K,I.addEventListener("dispose",D)),b=K}if(b.visible=I.visible,b.wireframe=I.wireframe,A===ui?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:d[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=i.properties.get(b);k.light=O}return b}function M(R,I,O,A,b){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===ui)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);const G=t.update(R),H=R.material;if(Array.isArray(H)){const K=G.groups;for(let q=0,st=K.length;q<st;q++){const tt=K[q],vt=H[tt.materialIndex];if(vt&&vt.visible){const Ct=E(R,vt,A,b);R.onBeforeShadow(i,R,I,O,G,Ct,tt),i.renderBufferDirect(O,null,G,Ct,R,tt),R.onAfterShadow(i,R,I,O,G,Ct,tt)}}}else if(H.visible){const K=E(R,H,A,b);R.onBeforeShadow(i,R,I,O,G,K,null),i.renderBufferDirect(O,null,G,K,R,null),R.onAfterShadow(i,R,I,O,G,K,null)}}const k=R.children;for(let G=0,H=k.length;G<H;G++)M(k[G],I,O,A,b)}function D(R){R.target.removeEventListener("dispose",D);for(const O in h){const A=h[O],b=R.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}const j1={[kr]:Fr,[zr]:Vr,[Hr]:Wr,[Hs]:Gr,[Fr]:kr,[Vr]:zr,[Wr]:Hr,[Gr]:Hs};function Q1(i,t){function e(){let z=!1;const ct=new Fe;let Q=null;const ut=new Fe(0,0,0,0);return{setMask:function(kt){Q!==kt&&!z&&(i.colorMask(kt,kt,kt,kt),Q=kt)},setLocked:function(kt){z=kt},setClear:function(kt,Ot,he,Oe,Je){Je===!0&&(kt*=Oe,Ot*=Oe,he*=Oe),ct.set(kt,Ot,he,Oe),ut.equals(ct)===!1&&(i.clearColor(kt,Ot,he,Oe),ut.copy(ct))},reset:function(){z=!1,Q=null,ut.set(-1,0,0,0)}}}function n(){let z=!1,ct=!1,Q=null,ut=null,kt=null;return{setReversed:function(Ot){if(ct!==Ot){const he=t.get("EXT_clip_control");ct?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT);const Oe=kt;kt=null,this.setClear(Oe)}ct=Ot},getReversed:function(){return ct},setTest:function(Ot){Ot?wt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(Ot){Q!==Ot&&!z&&(i.depthMask(Ot),Q=Ot)},setFunc:function(Ot){if(ct&&(Ot=j1[Ot]),ut!==Ot){switch(Ot){case kr:i.depthFunc(i.NEVER);break;case Fr:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case Hr:i.depthFunc(i.EQUAL);break;case Gr:i.depthFunc(i.GEQUAL);break;case Vr:i.depthFunc(i.GREATER);break;case Wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Ot}},setLocked:function(Ot){z=Ot},setClear:function(Ot){kt!==Ot&&(ct&&(Ot=1-Ot),i.clearDepth(Ot),kt=Ot)},reset:function(){z=!1,Q=null,ut=null,kt=null,ct=!1}}}function s(){let z=!1,ct=null,Q=null,ut=null,kt=null,Ot=null,he=null,Oe=null,Je=null;return{setTest:function(Ee){z||(Ee?wt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Ee){ct!==Ee&&!z&&(i.stencilMask(Ee),ct=Ee)},setFunc:function(Ee,fn,Rn){(Q!==Ee||ut!==fn||kt!==Rn)&&(i.stencilFunc(Ee,fn,Rn),Q=Ee,ut=fn,kt=Rn)},setOp:function(Ee,fn,Rn){(Ot!==Ee||he!==fn||Oe!==Rn)&&(i.stencilOp(Ee,fn,Rn),Ot=Ee,he=fn,Oe=Rn)},setLocked:function(Ee){z=Ee},setClear:function(Ee){Je!==Ee&&(i.clearStencil(Ee),Je=Ee)},reset:function(){z=!1,ct=null,Q=null,ut=null,kt=null,Ot=null,he=null,Oe=null,Je=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,h=new WeakMap;let c={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,E=null,M=null,D=null,R=null,I=new ce(0,0,0),O=0,A=!1,b=null,N=null,k=null,G=null,H=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,st=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=st>=1):tt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=st>=2);let vt=null,Ct={};const Ut=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),me=new Fe().fromArray(Ut),ot=new Fe().fromArray(Dt);function Mt(z,ct,Q,ut){const kt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(z,Ot),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<Q;he++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(ct+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Ot}const Ft={};Ft[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),wt(i.DEPTH_TEST),a.setFunc(Hs),oe(!1),Yt(Pc),wt(i.CULL_FACE),F(mi);function wt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function Vt(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function fe(z,ct){return d[z]!==ct?(i.bindFramebuffer(z,ct),d[z]=ct,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ct),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function te(z,ct){let Q=f,ut=!1;if(z){Q=u.get(ct),Q===void 0&&(Q=[],u.set(ct,Q));const kt=z.textures;if(Q.length!==kt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,he=kt.length;Ot<he;Ot++)Q[Ot]=i.COLOR_ATTACHMENT0+Ot;Q.length=kt.length,ut=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ut=!0);ut&&i.drawBuffers(Q)}function Pe(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const Se={[es]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};Se[ku]=i.MIN,Se[Fu]=i.MAX;const re={[zu]:i.ZERO,[Hu]:i.ONE,[Gu]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Or]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Zu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[ju]:i.ONE_MINUS_CONSTANT_ALPHA};function F(z,ct,Q,ut,kt,Ot,he,Oe,Je,Ee){if(z===mi){v===!0&&(Vt(i.BLEND),v=!1);return}if(v===!1&&(wt(i.BLEND),v=!0),z!==Bu){if(z!==m||Ee!==A){if((p!==es||M!==es)&&(i.blendEquation(i.FUNC_ADD),p=es,M=es),Ee)switch(z){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,E=null,D=null,R=null,I.set(0,0,0),O=0,m=z,A=Ee}return}kt=kt||ct,Ot=Ot||Q,he=he||ut,(ct!==p||kt!==M)&&(i.blendEquationSeparate(Se[ct],Se[kt]),p=ct,M=kt),(Q!==y||ut!==E||Ot!==D||he!==R)&&(i.blendFuncSeparate(re[Q],re[ut],re[Ot],re[he]),y=Q,E=ut,D=Ot,R=he),(Oe.equals(I)===!1||Je!==O)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Je),I.copy(Oe),O=Je),m=z,A=!1}function We(z,ct){z.side===qe?Vt(i.CULL_FACE):wt(i.CULL_FACE);let Q=z.side===Cn;ct&&(Q=!Q),oe(Q),z.blending===Ns&&z.transparent===!1?F(mi):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),o.setMask(z.colorWrite);const ut=z.stencilWrite;r.setTest(ut),ut&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ee(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function Yt(z){z!==Du?(wt(i.CULL_FACE),z!==N&&(z===Pc?i.cullFace(i.BACK):z===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),N=z}function Wt(z){z!==k&&(q&&i.lineWidth(z),k=z)}function ee(z,ct,Q){z?(wt(i.POLYGON_OFFSET_FILL),(G!==ct||H!==Q)&&(i.polygonOffset(ct,Q),G=ct,H=Q)):Vt(i.POLYGON_OFFSET_FILL)}function Xt(z){z?wt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+K-1),vt!==z&&(i.activeTexture(z),vt=z)}function S(z,ct,Q){Q===void 0&&(vt===null?Q=i.TEXTURE0+K-1:Q=vt);let ut=Ct[Q];ut===void 0&&(ut={type:void 0,texture:void 0},Ct[Q]=ut),(ut.type!==z||ut.texture!==ct)&&(vt!==Q&&(i.activeTexture(Q),vt=Q),i.bindTexture(z,ct||Ft[z]),ut.type=z,ut.texture=ct)}function $(){const z=Ct[vt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function L(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(z){me.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),me.copy(z))}function dt(z){ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ot.copy(z))}function Pt(z,ct){let Q=h.get(ct);Q===void 0&&(Q=new WeakMap,h.set(ct,Q));let ut=Q.get(z);ut===void 0&&(ut=i.getUniformBlockIndex(ct,z.name),Q.set(z,ut))}function bt(z,ct){const ut=h.get(ct).get(z);l.get(ct)!==ut&&(i.uniformBlockBinding(ct,ut,z.__bindingPointIndex),l.set(ct,ut))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},vt=null,Ct={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,E=null,M=null,D=null,R=null,I=new ce(0,0,0),O=0,A=!1,b=null,N=null,k=null,G=null,H=null,me.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:wt,disable:Vt,bindFramebuffer:fe,drawBuffers:te,useProgram:Pe,setBlending:F,setMaterial:We,setFlipSided:oe,setCullFace:Yt,setLineWidth:Wt,setPolygonOffset:ee,setScissorTest:Xt,activeTexture:P,bindTexture:S,unbindTexture:$,compressedTexImage2D:ht,compressedTexImage3D:gt,texImage2D:U,texImage3D:X,updateUBOMapping:Pt,uniformBlockBinding:bt,texStorage2D:rt,texStorage3D:Y,texSubImage2D:lt,texSubImage3D:Kt,compressedTexSubImage2D:At,compressedTexSubImage3D:L,scissor:nt,viewport:dt,reset:Ht}}function tv(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new It,c=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):To("canvas")}function v(P,S,$){let ht=1;const gt=Xt(P);if((gt.width>$||gt.height>$)&&(ht=$/Math.max(gt.width,gt.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const lt=Math.floor(ht*gt.width),Kt=Math.floor(ht*gt.height);d===void 0&&(d=g(lt,Kt));const At=S?g(lt,Kt):d;return At.width=lt,At.height=Kt,At.getContext("2d").drawImage(P,0,0,lt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+lt+"x"+Kt+")."),At}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,S,$,ht,gt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=S;if(S===i.RED&&($===i.FLOAT&&(lt=i.R32F),$===i.HALF_FLOAT&&(lt=i.R16F),$===i.UNSIGNED_BYTE&&(lt=i.R8)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.R8UI),$===i.UNSIGNED_SHORT&&(lt=i.R16UI),$===i.UNSIGNED_INT&&(lt=i.R32UI),$===i.BYTE&&(lt=i.R8I),$===i.SHORT&&(lt=i.R16I),$===i.INT&&(lt=i.R32I)),S===i.RG&&($===i.FLOAT&&(lt=i.RG32F),$===i.HALF_FLOAT&&(lt=i.RG16F),$===i.UNSIGNED_BYTE&&(lt=i.RG8)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RG8UI),$===i.UNSIGNED_SHORT&&(lt=i.RG16UI),$===i.UNSIGNED_INT&&(lt=i.RG32UI),$===i.BYTE&&(lt=i.RG8I),$===i.SHORT&&(lt=i.RG16I),$===i.INT&&(lt=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),$===i.UNSIGNED_INT&&(lt=i.RGB32UI),$===i.BYTE&&(lt=i.RGB8I),$===i.SHORT&&(lt=i.RGB16I),$===i.INT&&(lt=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),$===i.UNSIGNED_INT&&(lt=i.RGBA32UI),$===i.BYTE&&(lt=i.RGBA8I),$===i.SHORT&&(lt=i.RGBA16I),$===i.INT&&(lt=i.RGBA32I)),S===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),S===i.RGBA){const Kt=gt?Ta:Le.getTransfer(ht);$===i.FLOAT&&(lt=i.RGBA32F),$===i.HALF_FLOAT&&(lt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(lt=Kt===Be?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(P,S){let $;return P?S===null||S===cs||S===Ws?$=i.DEPTH24_STENCIL8:S===fi?$=i.DEPTH32F_STENCIL8:S===So&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cs||S===Ws?$=i.DEPTH_COMPONENT24:S===fi?$=i.DEPTH_COMPONENT32F:S===So&&($=i.DEPTH_COMPONENT16),$}function D(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jn&&P.minFilter!==ni?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){const S=P.target;S.removeEventListener("dispose",R),O(S),S.isVideoTexture&&c.delete(S)}function I(P){const S=P.target;S.removeEventListener("dispose",I),b(S)}function O(P){const S=n.get(P);if(S.__webglInit===void 0)return;const $=P.source,ht=u.get($);if(ht){const gt=ht[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&A(P),Object.keys(ht).length===0&&u.delete($)}n.remove(P)}function A(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const $=P.source,ht=u.get($);delete ht[S.__cacheKey],a.memory.textures--}function b(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(S.__webglFramebuffer[ht]))for(let gt=0;gt<S.__webglFramebuffer[ht].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[ht][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[ht]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ht])}else{if(Array.isArray(S.__webglFramebuffer))for(let ht=0;ht<S.__webglFramebuffer.length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[ht]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ht=0;ht<S.__webglColorRenderbuffer.length;ht++)S.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ht]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const $=P.textures;for(let ht=0,gt=$.length;ht<gt;ht++){const lt=n.get($[ht]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove($[ht])}n.remove(P)}let N=0;function k(){N=0}function G(){const P=N;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function H(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function K(P,S){const $=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){const ht=P.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot($,P,S);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function q(P,S){const $=n.get(P);if(P.version>0&&$.__version!==P.version){ot($,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function st(P,S){const $=n.get(P);if(P.version>0&&$.__version!==P.version){ot($,P,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function tt(P,S){const $=n.get(P);if(P.version>0&&$.__version!==P.version){Mt($,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}const vt={[bo]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},Ct={[Jn]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[tr]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Ut={[af]:i.NEVER,[uf]:i.ALWAYS,[rf]:i.LESS,[_d]:i.LEQUAL,[lf]:i.EQUAL,[df]:i.GEQUAL,[cf]:i.GREATER,[hf]:i.NOTEQUAL};function Dt(P,S){if(S.type===fi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ni||S.magFilter===tr||S.magFilter===Vo||S.magFilter===ss||S.minFilter===ni||S.minFilter===tr||S.minFilter===Vo||S.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,vt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,vt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,vt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ct[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ct[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jn||S.minFilter!==Vo&&S.minFilter!==ss||S.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function me(P,S){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",R));const ht=S.source;let gt=u.get(ht);gt===void 0&&(gt={},u.set(ht,gt));const lt=H(S);if(lt!==P.__cacheKey){gt[lt]===void 0&&(gt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),gt[lt].usedTimes++;const Kt=gt[P.__cacheKey];Kt!==void 0&&(gt[P.__cacheKey].usedTimes--,Kt.usedTimes===0&&A(S)),P.__cacheKey=lt,P.__webglTexture=gt[lt].texture}return $}function ot(P,S,$){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);const gt=me(P,S),lt=S.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+$);const Kt=n.get(lt);if(lt.version!==Kt.__version||gt===!0){e.activeTexture(i.TEXTURE0+$);const At=Le.getPrimaries(Le.workingColorSpace),L=S.colorSpace===Ii?null:Le.getPrimaries(S.colorSpace),rt=S.colorSpace===Ii||At===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Y=v(S.image,!1,s.maxTextureSize);Y=ee(S,Y);const U=o.convert(S.format,S.colorSpace),X=o.convert(S.type);let nt=E(S.internalFormat,U,X,S.colorSpace,S.isVideoTexture);Dt(ht,S);let dt;const Pt=S.mipmaps,bt=S.isVideoTexture!==!0,Ht=Kt.__version===void 0||gt===!0,z=lt.dataReady,ct=D(S,Y);if(S.isDepthTexture)nt=M(S.format===Xs,S.type),Ht&&(bt?e.texStorage2D(i.TEXTURE_2D,1,nt,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,nt,Y.width,Y.height,0,U,X,null));else if(S.isDataTexture)if(Pt.length>0){bt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ct,nt,Pt[0].width,Pt[0].height);for(let Q=0,ut=Pt.length;Q<ut;Q++)dt=Pt[Q],bt?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,dt.width,dt.height,U,X,dt.data):e.texImage2D(i.TEXTURE_2D,Q,nt,dt.width,dt.height,0,U,X,dt.data);S.generateMipmaps=!1}else bt?(Ht&&e.texStorage2D(i.TEXTURE_2D,ct,nt,Y.width,Y.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,U,X,Y.data)):e.texImage2D(i.TEXTURE_2D,0,nt,Y.width,Y.height,0,U,X,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){bt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,nt,Pt[0].width,Pt[0].height,Y.depth);for(let Q=0,ut=Pt.length;Q<ut;Q++)if(dt=Pt[Q],S.format!==Zn)if(U!==null)if(bt){if(z)if(S.layerUpdates.size>0){const kt=lh(dt.width,dt.height,S.format,S.type);for(const Ot of S.layerUpdates){const he=dt.data.subarray(Ot*kt/dt.data.BYTES_PER_ELEMENT,(Ot+1)*kt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ot,dt.width,dt.height,1,U,he)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,dt.width,dt.height,Y.depth,U,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,nt,dt.width,dt.height,Y.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,dt.width,dt.height,Y.depth,U,X,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,nt,dt.width,dt.height,Y.depth,0,U,X,dt.data)}else{bt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ct,nt,Pt[0].width,Pt[0].height);for(let Q=0,ut=Pt.length;Q<ut;Q++)dt=Pt[Q],S.format!==Zn?U!==null?bt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,dt.width,dt.height,U,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,nt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,dt.width,dt.height,U,X,dt.data):e.texImage2D(i.TEXTURE_2D,Q,nt,dt.width,dt.height,0,U,X,dt.data)}else if(S.isDataArrayTexture)if(bt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,nt,Y.width,Y.height,Y.depth),z)if(S.layerUpdates.size>0){const Q=lh(Y.width,Y.height,S.format,S.type);for(const ut of S.layerUpdates){const kt=Y.data.subarray(ut*Q/Y.data.BYTES_PER_ELEMENT,(ut+1)*Q/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Y.width,Y.height,1,U,X,kt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,U,X,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,Y.width,Y.height,Y.depth,0,U,X,Y.data);else if(S.isData3DTexture)bt?(Ht&&e.texStorage3D(i.TEXTURE_3D,ct,nt,Y.width,Y.height,Y.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,U,X,Y.data)):e.texImage3D(i.TEXTURE_3D,0,nt,Y.width,Y.height,Y.depth,0,U,X,Y.data);else if(S.isFramebufferTexture){if(Ht)if(bt)e.texStorage2D(i.TEXTURE_2D,ct,nt,Y.width,Y.height);else{let Q=Y.width,ut=Y.height;for(let kt=0;kt<ct;kt++)e.texImage2D(i.TEXTURE_2D,kt,nt,Q,ut,0,U,X,null),Q>>=1,ut>>=1}}else if(Pt.length>0){if(bt&&Ht){const Q=Xt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,ct,nt,Q.width,Q.height)}for(let Q=0,ut=Pt.length;Q<ut;Q++)dt=Pt[Q],bt?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,U,X,dt):e.texImage2D(i.TEXTURE_2D,Q,nt,U,X,dt);S.generateMipmaps=!1}else if(bt){if(Ht){const Q=Xt(Y);e.texStorage2D(i.TEXTURE_2D,ct,nt,Q.width,Q.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,U,X,Y)}else e.texImage2D(i.TEXTURE_2D,0,nt,U,X,Y);m(S)&&p(ht),Kt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Mt(P,S,$){if(S.image.length!==6)return;const ht=me(P,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const lt=n.get(gt);if(gt.version!==lt.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);const Kt=Le.getPrimaries(Le.workingColorSpace),At=S.colorSpace===Ii?null:Le.getPrimaries(S.colorSpace),L=S.colorSpace===Ii||Kt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);const rt=S.isCompressedTexture||S.image[0].isCompressedTexture,Y=S.image[0]&&S.image[0].isDataTexture,U=[];for(let ut=0;ut<6;ut++)!rt&&!Y?U[ut]=v(S.image[ut],!0,s.maxCubemapSize):U[ut]=Y?S.image[ut].image:S.image[ut],U[ut]=ee(S,U[ut]);const X=U[0],nt=o.convert(S.format,S.colorSpace),dt=o.convert(S.type),Pt=E(S.internalFormat,nt,dt,S.colorSpace),bt=S.isVideoTexture!==!0,Ht=lt.__version===void 0||ht===!0,z=gt.dataReady;let ct=D(S,X);Dt(i.TEXTURE_CUBE_MAP,S);let Q;if(rt){bt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Pt,X.width,X.height);for(let ut=0;ut<6;ut++){Q=U[ut].mipmaps;for(let kt=0;kt<Q.length;kt++){const Ot=Q[kt];S.format!==Zn?nt!==null?bt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,Ot.width,Ot.height,nt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Pt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,Ot.width,Ot.height,nt,dt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Pt,Ot.width,Ot.height,0,nt,dt,Ot.data)}}}else{if(Q=S.mipmaps,bt&&Ht){Q.length>0&&ct++;const ut=Xt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Pt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Y){bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,U[ut].width,U[ut].height,nt,dt,U[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Pt,U[ut].width,U[ut].height,0,nt,dt,U[ut].data);for(let kt=0;kt<Q.length;kt++){const he=Q[kt].image[ut].image;bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,he.width,he.height,nt,dt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Pt,he.width,he.height,0,nt,dt,he.data)}}else{bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,nt,dt,U[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Pt,nt,dt,U[ut]);for(let kt=0;kt<Q.length;kt++){const Ot=Q[kt];bt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,nt,dt,Ot.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Pt,nt,dt,Ot.image[ut])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),lt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ft(P,S,$,ht,gt,lt){const Kt=o.convert($.format,$.colorSpace),At=o.convert($.type),L=E($.internalFormat,Kt,At,$.colorSpace),rt=n.get(S),Y=n.get($);if(Y.__renderTarget=S,!rt.__hasExternalTextures){const U=Math.max(1,S.width>>lt),X=Math.max(1,S.height>>lt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,lt,L,U,X,S.depth,0,Kt,At,null):e.texImage2D(gt,lt,L,U,X,0,Kt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Yt(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,gt,Y.__webglTexture,0,oe(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,gt,Y.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(P,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const ht=S.depthTexture,gt=ht&&ht.isDepthTexture?ht.type:null,lt=M(S.stencilBuffer,gt),Kt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=oe(S);Yt(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,lt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,P)}else{const ht=S.textures;for(let gt=0;gt<ht.length;gt++){const lt=ht[gt],Kt=o.convert(lt.format,lt.colorSpace),At=o.convert(lt.type),L=E(lt.internalFormat,Kt,At,lt.colorSpace),rt=oe(S);$&&Yt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,L,S.width,S.height):Yt(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,L,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,L,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=n.get(S.depthTexture);ht.__renderTarget=S,(!ht.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);const gt=ht.__webglTexture,lt=oe(S);if(S.depthTexture.format===Os)Yt(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(S.depthTexture.format===Xs)Yt(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function fe(P){const S=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const ht=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){const gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",gt)};ht.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=ht}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Vt(S.__webglFramebuffer,P)}else if($){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),wt(S.__webglDepthbuffer[ht],P,!1);else{const gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),wt(S.__webglDepthbuffer,P,!1);else{const ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(P,S,$){const ht=n.get(P);S!==void 0&&Ft(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&fe(P)}function Pe(P){const S=P.texture,$=n.get(P),ht=n.get(S);P.addEventListener("dispose",I);const gt=P.textures,lt=P.isWebGLCubeRenderTarget===!0,Kt=gt.length>1;if(Kt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,a.memory.textures++),lt){$.__webglFramebuffer=[];for(let At=0;At<6;At++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[At]=[];for(let L=0;L<S.mipmaps.length;L++)$.__webglFramebuffer[At][L]=i.createFramebuffer()}else $.__webglFramebuffer[At]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let At=0;At<S.mipmaps.length;At++)$.__webglFramebuffer[At]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let At=0,L=gt.length;At<L;At++){const rt=n.get(gt[At]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Yt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let At=0;At<gt.length;At++){const L=gt[At];$.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[At]);const rt=o.convert(L.format,L.colorSpace),Y=o.convert(L.type),U=E(L.internalFormat,rt,Y,L.colorSpace,P.isXRRenderTarget===!0),X=oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,$.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),wt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,S);for(let At=0;At<6;At++)if(S.mipmaps&&S.mipmaps.length>0)for(let L=0;L<S.mipmaps.length;L++)Ft($.__webglFramebuffer[At][L],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,L);else Ft($.__webglFramebuffer[At],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let At=0,L=gt.length;At<L;At++){const rt=gt[At],Y=n.get(rt);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture),Dt(i.TEXTURE_2D,rt),Ft($.__webglFramebuffer,P,rt,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),m(rt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ht.__webglTexture),Dt(At,S),S.mipmaps&&S.mipmaps.length>0)for(let L=0;L<S.mipmaps.length;L++)Ft($.__webglFramebuffer[L],P,S,i.COLOR_ATTACHMENT0,At,L);else Ft($.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,At,0);m(S)&&p(At),e.unbindTexture()}P.depthBuffer&&fe(P)}function Se(P){const S=P.textures;for(let $=0,ht=S.length;$<ht;$++){const gt=S[$];if(m(gt)){const lt=y(P),Kt=n.get(gt).__webglTexture;e.bindTexture(lt,Kt),p(lt),e.unbindTexture()}}}const re=[],F=[];function We(P){if(P.samples>0){if(Yt(P)===!1){const S=P.textures,$=P.width,ht=P.height;let gt=i.COLOR_BUFFER_BIT;const lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(P),At=S.length>1;if(At)for(let L=0;L<S.length;L++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let L=0;L<S.length;L++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[L]);const rt=n.get(S[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,$,ht,0,0,$,ht,gt,i.NEAREST),l===!0&&(re.length=0,F.length=0,re.push(i.COLOR_ATTACHMENT0+L),P.depthBuffer&&P.resolveDepthBuffer===!1&&(re.push(lt),F.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let L=0;L<S.length;L++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[L]);const rt=n.get(S[L]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function oe(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(P){const S=a.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function ee(P,S){const $=P.colorSpace,ht=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==qs&&$!==Ii&&(Le.getTransfer($)===Be?(ht!==Zn||gt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=tt,this.rebindTextures=te,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Yt}function ev(i,t){function e(n,s=Ii){let o;const a=Le.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.BYTE;if(n===cd)return i.SHORT;if(n===So)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===dd)return i.ALPHA;if(n===ud)return i.RGB;if(n===Zn)return i.RGBA;if(n===fd)return i.LUMINANCE;if(n===pd)return i.LUMINANCE_ALPHA;if(n===Os)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===md)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===gd)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===xa||n===_a||n===ya||n===Ma)if(a===Be)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===xa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===xa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===$r||n===Zr||n===Jr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Kr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jr||n===Qr||n===tl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===jr||n===Qr)return a===Be?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===tl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===ol||n===al||n===rl||n===ll||n===cl||n===hl||n===dl||n===ul||n===fl||n===pl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===el)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===ml||n===gl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ba)return a===Be?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vd||n===vl||n===xl||n===_l)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ba)return o.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`;class sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Mn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new C(new ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ov extends Js{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,g=null;const v=new sv,m=e.getContextAttributes();let p=null,y=null;const E=[],M=[],D=new It;let R=null;const I=new Un;I.viewport=new Fe;const O=new Un;O.viewport=new Fe;const A=[I,O],b=new Ep;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Mt=E[ot];return Mt===void 0&&(Mt=new yr,E[ot]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ot){let Mt=E[ot];return Mt===void 0&&(Mt=new yr,E[ot]=Mt),Mt.getGripSpace()},this.getHand=function(ot){let Mt=E[ot];return Mt===void 0&&(Mt=new yr,E[ot]=Mt),Mt.getHandSpace()};function G(ot){const Mt=M.indexOf(ot.inputSource);if(Mt===-1)return;const Ft=E[Mt];Ft!==void 0&&(Ft.update(ot.inputSource,ot.frame,h||a),Ft.dispatchEvent({type:ot.type,data:ot.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let ot=0;ot<E.length;ot++){const Mt=M[ot];Mt!==null&&(M[ot]=null,E[ot].disconnect(Mt))}N=null,k=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,y=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){o=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ot){h=ot},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,wt=null,Vt=null;m.depth&&(Vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=m.stencil?Xs:Os,wt=m.stencil?Ws:cs);const fe={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:o};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new jn(u.textureWidth,u.textureHeight,{format:Zn,type:_i,depthTexture:new Ld(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new jn(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(r),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(ot){for(let Mt=0;Mt<ot.removed.length;Mt++){const Ft=ot.removed[Mt],wt=M.indexOf(Ft);wt>=0&&(M[wt]=null,E[wt].disconnect(Ft))}for(let Mt=0;Mt<ot.added.length;Mt++){const Ft=ot.added[Mt];let wt=M.indexOf(Ft);if(wt===-1){for(let fe=0;fe<E.length;fe++)if(fe>=M.length){M.push(Ft),wt=fe;break}else if(M[fe]===null){M[fe]=Ft,wt=fe;break}if(wt===-1)break}const Vt=E[wt];Vt&&Vt.connect(Ft)}}const q=new T,st=new T;function tt(ot,Mt,Ft){q.setFromMatrixPosition(Mt.matrixWorld),st.setFromMatrixPosition(Ft.matrixWorld);const wt=q.distanceTo(st),Vt=Mt.projectionMatrix.elements,fe=Ft.projectionMatrix.elements,te=Vt[14]/(Vt[10]-1),Pe=Vt[14]/(Vt[10]+1),Se=(Vt[9]+1)/Vt[5],re=(Vt[9]-1)/Vt[5],F=(Vt[8]-1)/Vt[0],We=(fe[8]+1)/fe[0],oe=te*F,Yt=te*We,Wt=wt/(-F+We),ee=Wt*-F;if(Mt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(ee),ot.translateZ(Wt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),Vt[10]===-1)ot.projectionMatrix.copy(Mt.projectionMatrix),ot.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{const Xt=te+Wt,P=Pe+Wt,S=oe-ee,$=Yt+(wt-ee),ht=Se*Pe/P*Xt,gt=re*Pe/P*Xt;ot.projectionMatrix.makePerspective(S,$,ht,gt,Xt,P),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function vt(ot,Mt){Mt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Mt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Mt=ot.near,Ft=ot.far;v.texture!==null&&(v.depthNear>0&&(Mt=v.depthNear),v.depthFar>0&&(Ft=v.depthFar)),b.near=O.near=I.near=Mt,b.far=O.far=I.far=Ft,(N!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),N=b.near,k=b.far),I.layers.mask=ot.layers.mask|2,O.layers.mask=ot.layers.mask|4,b.layers.mask=I.layers.mask|O.layers.mask;const wt=ot.parent,Vt=b.cameras;vt(b,wt);for(let fe=0;fe<Vt.length;fe++)vt(Vt[fe],wt);Vt.length===2?tt(b,I,O):b.projectionMatrix.copy(I.projectionMatrix),Ct(ot,b,wt)};function Ct(ot,Mt,Ft){Ft===null?ot.matrix.copy(Mt.matrixWorld):(ot.matrix.copy(Ft.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Mt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Mt.projectionMatrix),ot.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=wo*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ot){l=ot,u!==null&&(u.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Ut=null;function Dt(ot,Mt){if(c=Mt.getViewerPose(h||a),g=Mt,c!==null){const Ft=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let wt=!1;Ft.length!==b.cameras.length&&(b.cameras.length=0,wt=!0);for(let te=0;te<Ft.length;te++){const Pe=Ft[te];let Se=null;if(f!==null)Se=f.getViewport(Pe);else{const F=d.getViewSubImage(u,Pe);Se=F.viewport,te===0&&(t.setRenderTargetTextures(y,F.colorTexture,u.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(y))}let re=A[te];re===void 0&&(re=new Un,re.layers.enable(te),re.viewport=new Fe,A[te]=re),re.matrix.fromArray(Pe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Pe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Se.x,Se.y,Se.width,Se.height),te===0&&(b.matrix.copy(re.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),wt===!0&&b.cameras.push(re)}const Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const te=d.getDepthInformation(Ft[0]);te&&te.isValid&&te.texture&&v.init(t,te,s.renderState)}}for(let Ft=0;Ft<E.length;Ft++){const wt=M[Ft],Vt=E[Ft];wt!==null&&Vt!==void 0&&Vt.update(wt,Mt,h||a)}Ut&&Ut(ot,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}const me=new Fd;me.setAnimationLoop(Dt),this.setAnimationLoop=function(ot){Ut=ot},this.dispose=function(){}}}const Ji=new Fn,av=new Ye;function rv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ad(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),c(m,p)):p.isMeshStandardMaterial?(o(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),E=y.envMap,M=y.envMapRotation;E&&(m.envMap.value=E,Ji.copy(M),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Ji)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){const M=E.program;n.uniformBlockBinding(y,M)}function h(y,E){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));const D=E.program;n.updateUBOMapping(y,D);const R=t.render.frame;o[y.id]!==R&&(u(y),o[y.id]=R)}function c(y){const E=d();y.__bindingPointIndex=E;const M=i.createBuffer(),D=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function d(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const E=s[y.id],M=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,I=M.length;R<I;R++){const O=Array.isArray(M[R])?M[R]:[M[R]];for(let A=0,b=O.length;A<b;A++){const N=O[A];if(f(N,R,A,D)===!0){const k=N.__offset,G=Array.isArray(N.value)?N.value:[N.value];let H=0;for(let K=0;K<G.length;K++){const q=G[K],st=v(q);typeof q=="number"||typeof q=="boolean"?(N.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+H,N.__data)):q.isMatrix3?(N.__data[0]=q.elements[0],N.__data[1]=q.elements[1],N.__data[2]=q.elements[2],N.__data[3]=0,N.__data[4]=q.elements[3],N.__data[5]=q.elements[4],N.__data[6]=q.elements[5],N.__data[7]=0,N.__data[8]=q.elements[6],N.__data[9]=q.elements[7],N.__data[10]=q.elements[8],N.__data[11]=0):(q.toArray(N.__data,H),H+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,E,M,D){const R=y.value,I=E+"_"+M;if(D[I]===void 0)return typeof R=="number"||typeof R=="boolean"?D[I]=R:D[I]=R.clone(),!0;{const O=D[I];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return D[I]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function g(y){const E=y.uniforms;let M=0;const D=16;for(let I=0,O=E.length;I<O;I++){const A=Array.isArray(E[I])?E[I]:[E[I]];for(let b=0,N=A.length;b<N;b++){const k=A[b],G=Array.isArray(k.value)?k.value:[k.value];for(let H=0,K=G.length;H<K;H++){const q=G[H],st=v(q),tt=M%D,vt=tt%st.boundary,Ct=tt+vt;M+=vt,Ct!==0&&D-Ct<st.storage&&(M+=D-Ct),k.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=st.storage}}}const R=M%D;return R>0&&(M+=D-R),y.__size=M,y.__cache={},this}function v(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function m(y){const E=y.target;E.removeEventListener("dispose",m);const M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete o[E.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},o={}}return{bind:l,update:h,dispose:p}}class cv{constructor(t={}){const{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=Di,this.toneMappingExposure=1;const M=this;let D=!1,R=0,I=0,O=null,A=-1,b=null;const N=new Fe,k=new Fe;let G=null;const H=new ce(0);let K=0,q=e.width,st=e.height,tt=1,vt=null,Ct=null;const Ut=new Fe(0,0,q,st),Dt=new Fe(0,0,q,st);let me=!1;const ot=new Ol;let Mt=!1,Ft=!1;this.transmissionResolutionScale=1;const wt=new Ye,Vt=new Ye,fe=new T,te=new Fe,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function re(){return O===null?tt:1}let F=n;function We(w,V){return e.getContext(w,V)}try{const w={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),F===null){const V="webgl2";if(F=We(V,w),F===null)throw We(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let oe,Yt,Wt,ee,Xt,P,S,$,ht,gt,lt,Kt,At,L,rt,Y,U,X,nt,dt,Pt,bt,Ht,z;function ct(){oe=new _g(F),oe.init(),bt=new ev(F,oe),Yt=new ug(F,oe,t,bt),Wt=new Q1(F,oe),Yt.reverseDepthBuffer&&u&&Wt.buffers.depth.setReversed(!0),ee=new bg(F),Xt=new z1,P=new tv(F,oe,Wt,Xt,Yt,bt,ee),S=new pg(M),$=new xg(M),ht=new Cp(F),Ht=new hg(F,ht),gt=new yg(F,ht,ee,Ht),lt=new wg(F,gt,ht,ee),nt=new Sg(F,Yt,P),Y=new fg(Xt),Kt=new F1(M,S,$,oe,Yt,Ht,Y),At=new rv(M,Xt),L=new G1,rt=new K1(oe),X=new cg(M,S,$,Wt,lt,f,l),U=new J1(M,lt,Yt),z=new lv(F,ee,Yt,Wt),dt=new dg(F,oe,ee),Pt=new Mg(F,oe,ee),ee.programs=Kt.programs,M.capabilities=Yt,M.extensions=oe,M.properties=Xt,M.renderLists=L,M.shadowMap=U,M.state=Wt,M.info=ee}ct();const Q=new ov(M,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(w){w!==void 0&&(tt=w,this.setSize(q,st,!1))},this.getSize=function(w){return w.set(q,st)},this.setSize=function(w,V,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,st=V,e.width=Math.floor(w*tt),e.height=Math.floor(V*tt),Z===!0&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(q*tt,st*tt).floor()},this.setDrawingBufferSize=function(w,V,Z){q=w,st=V,tt=Z,e.width=Math.floor(w*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,V,Z,J){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,V,Z,J),Wt.viewport(N.copy(Ut).multiplyScalar(tt).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,V,Z,J){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,V,Z,J),Wt.scissor(k.copy(Dt).multiplyScalar(tt).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(w){Wt.setScissorTest(me=w)},this.setOpaqueSort=function(w){vt=w},this.setTransparentSort=function(w){Ct=w},this.getClearColor=function(w){return w.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,Z=!0){let J=0;if(w){let W=!1;if(O!==null){const ft=O.texture.format;W=ft===Dl||ft===Il||ft===Ll}if(W){const ft=O.texture.type,Bt=ft===_i||ft===cs||ft===So||ft===Ws||ft===Pl||ft===Rl,Gt=X.getClearColor(),$t=X.getClearAlpha(),ae=Gt.r,le=Gt.g,ne=Gt.b;Bt?(g[0]=ae,g[1]=le,g[2]=ne,g[3]=$t,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=ae,v[1]=le,v[2]=ne,v[3]=$t,F.clearBufferiv(F.COLOR,0,v))}else J|=F.COLOR_BUFFER_BIT}V&&(J|=F.DEPTH_BUFFER_BIT),Z&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),X.dispose(),L.dispose(),rt.dispose(),Xt.dispose(),S.dispose(),$.dispose(),lt.dispose(),Ht.dispose(),z.dispose(),Kt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Fi),Q.removeEventListener("sessionend",Si),Nn.stop()};function ut(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const w=ee.autoReset,V=U.enabled,Z=U.autoUpdate,J=U.needsUpdate,W=U.type;ct(),ee.autoReset=w,U.enabled=V,U.autoUpdate=Z,U.needsUpdate=J,U.type=W}function Ot(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function he(w){const V=w.target;V.removeEventListener("dispose",he),Oe(V)}function Oe(w){Je(w),Xt.remove(w)}function Je(w){const V=Xt.get(w).programs;V!==void 0&&(V.forEach(function(Z){Kt.releaseProgram(Z)}),w.isShaderMaterial&&Kt.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Z,J,W,ft){V===null&&(V=Pe);const Bt=W.isMesh&&W.matrixWorld.determinant()<0,Gt=Zt(w,V,Z,J,W);Wt.setMaterial(J,Bt);let $t=Z.index,ae=1;if(J.wireframe===!0){if($t=gt.getWireframeAttribute(Z),$t===void 0)return;ae=2}const le=Z.drawRange,ne=Z.attributes.position;let we=le.start*ae,Re=(le.start+le.count)*ae;ft!==null&&(we=Math.max(we,ft.start*ae),Re=Math.min(Re,(ft.start+ft.count)*ae)),$t!==null?(we=Math.max(we,0),Re=Math.min(Re,$t.count)):ne!=null&&(we=Math.max(we,0),Re=Math.min(Re,ne.count));const Ke=Re-we;if(Ke<0||Ke===1/0)return;Ht.setup(W,J,Gt,Z,$t);let Ve,Te=dt;if($t!==null&&(Ve=ht.get($t),Te=Pt,Te.setIndex(Ve)),W.isMesh)J.wireframe===!0?(Wt.setLineWidth(J.wireframeLinewidth*re()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(W.isLine){let ie=J.linewidth;ie===void 0&&(ie=1),Wt.setLineWidth(ie*re()),W.isLineSegments?Te.setMode(F.LINES):W.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else W.isPoints?Te.setMode(F.POINTS):W.isSprite&&Te.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Te.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ie=W._multiDrawStarts,en=W._multiDrawCounts,Ie=W._multiDrawCount,Ln=$t?ht.get($t).bytesPerElement:1,Qn=Xt.get(J).currentProgram.getUniforms();for(let pn=0;pn<Ie;pn++)Qn.setValue(F,"_gl_DrawID",pn),Te.render(ie[pn]/Ln,en[pn])}else if(W.isInstancedMesh)Te.renderInstances(we,Ke,W.count);else if(Z.isInstancedBufferGeometry){const ie=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,en=Math.min(Z.instanceCount,ie);Te.renderInstances(we,Ke,en)}else Te.render(we,Ke)};function Ee(w,V,Z){w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=Cn,w.needsUpdate=!0,ai(w,V,Z),w.side=Ui,w.needsUpdate=!0,ai(w,V,Z),w.side=qe):ai(w,V,Z)}this.compile=function(w,V,Z=null){Z===null&&(Z=w),p=rt.get(Z),p.init(V),E.push(p),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),w!==Z&&w.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const J=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ft=W.material;if(ft)if(Array.isArray(ft))for(let Bt=0;Bt<ft.length;Bt++){const Gt=ft[Bt];Ee(Gt,Z,W),J.add(Gt)}else Ee(ft,Z,W),J.add(ft)}),p=E.pop(),J},this.compileAsync=function(w,V,Z=null){const J=this.compile(w,V,Z);return new Promise(W=>{function ft(){if(J.forEach(function(Bt){Xt.get(Bt).currentProgram.isReady()&&J.delete(Bt)}),J.size===0){W(w);return}setTimeout(ft,10)}oe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let fn=null;function Rn(w){fn&&fn(w)}function Fi(){Nn.stop()}function Si(){Nn.start()}const Nn=new Fd;Nn.setAnimationLoop(Rn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(w){fn=w,Q.setAnimationLoop(w),w===null?Nn.stop():Nn.start()},Q.addEventListener("sessionstart",Fi),Q.addEventListener("sessionend",Si),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(V),V=Q.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,V,O),p=rt.get(w,E.length),p.init(V),E.push(p),Vt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ot.setFromProjectionMatrix(Vt),Ft=this.localClippingEnabled,Mt=Y.init(this.clippingPlanes,Ft),m=L.get(w,y.length),m.init(),y.push(m),Q.enabled===!0&&Q.isPresenting===!0){const ft=M.xr.getDepthSensingMesh();ft!==null&&zi(ft,V,-1/0,M.sortObjects)}zi(w,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(vt,Ct),Se=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Se&&X.addToRenderList(m,w),this.info.render.frame++,Mt===!0&&Y.beginShadows();const Z=p.state.shadowsArray;U.render(Z,w,V),Mt===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,W=m.transmissive;if(p.setupLights(),V.isArrayCamera){const ft=V.cameras;if(W.length>0)for(let Bt=0,Gt=ft.length;Bt<Gt;Bt++){const $t=ft[Bt];Hi(J,W,w,$t)}Se&&X.render(w);for(let Bt=0,Gt=ft.length;Bt<Gt;Bt++){const $t=ft[Bt];ms(m,w,$t,$t.viewport)}}else W.length>0&&Hi(J,W,w,V),Se&&X.render(w),ms(m,w,V);O!==null&&I===0&&(P.updateMultisampleRenderTarget(O),P.updateRenderTargetMipmap(O)),w.isScene===!0&&w.onAfterRender(M,w,V),Ht.resetDefaultState(),A=-1,b=null,E.pop(),E.length>0?(p=E[E.length-1],Mt===!0&&Y.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function zi(w,V,Z,J){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ot.intersectsSprite(w)){J&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Vt);const Bt=lt.update(w),Gt=w.material;Gt.visible&&m.push(w,Bt,Gt,Z,te.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ot.intersectsObject(w))){const Bt=lt.update(w),Gt=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),te.copy(w.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),te.copy(Bt.boundingSphere.center)),te.applyMatrix4(w.matrixWorld).applyMatrix4(Vt)),Array.isArray(Gt)){const $t=Bt.groups;for(let ae=0,le=$t.length;ae<le;ae++){const ne=$t[ae],we=Gt[ne.materialIndex];we&&we.visible&&m.push(w,Bt,we,Z,te.z,ne)}}else Gt.visible&&m.push(w,Bt,Gt,Z,te.z,null)}}const ft=w.children;for(let Bt=0,Gt=ft.length;Bt<Gt;Bt++)zi(ft[Bt],V,Z,J)}function ms(w,V,Z,J){const W=w.opaque,ft=w.transmissive,Bt=w.transparent;p.setupLightsView(Z),Mt===!0&&Y.setGlobalState(M.clippingPlanes,Z),J&&Wt.viewport(N.copy(J)),W.length>0&&oi(W,V,Z),ft.length>0&&oi(ft,V,Z),Bt.length>0&&oi(Bt,V,Z),Wt.buffers.depth.setTest(!0),Wt.buffers.depth.setMask(!0),Wt.buffers.color.setMask(!0),Wt.setPolygonOffset(!1)}function Hi(w,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new jn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?gi:_i,minFilter:ss,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const ft=p.state.transmissionRenderTarget[J.id],Bt=J.viewport||N;ft.setSize(Bt.z*M.transmissionResolutionScale,Bt.w*M.transmissionResolutionScale);const Gt=M.getRenderTarget();M.setRenderTarget(ft),M.getClearColor(H),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),Se&&X.render(Z);const $t=M.toneMapping;M.toneMapping=Di;const ae=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Mt===!0&&Y.setGlobalState(M.clippingPlanes,J),oi(w,Z,J),P.updateMultisampleRenderTarget(ft),P.updateRenderTargetMipmap(ft),oe.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ne=0,we=V.length;ne<we;ne++){const Re=V[ne],Ke=Re.object,Ve=Re.geometry,Te=Re.material,ie=Re.group;if(Te.side===qe&&Ke.layers.test(J.layers)){const en=Te.side;Te.side=Cn,Te.needsUpdate=!0,Gi(Ke,Z,J,Ve,Te,ie),Te.side=en,Te.needsUpdate=!0,le=!0}}le===!0&&(P.updateMultisampleRenderTarget(ft),P.updateRenderTargetMipmap(ft))}M.setRenderTarget(Gt),M.setClearColor(H,K),ae!==void 0&&(J.viewport=ae),M.toneMapping=$t}function oi(w,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ft=w.length;W<ft;W++){const Bt=w[W],Gt=Bt.object,$t=Bt.geometry,ae=J===null?Bt.material:J,le=Bt.group;Gt.layers.test(Z.layers)&&Gi(Gt,V,Z,$t,ae,le)}}function Gi(w,V,Z,J,W,ft){w.onBeforeRender(M,V,Z,J,W,ft),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(M,V,Z,J,w,ft),W.transparent===!0&&W.side===qe&&W.forceSinglePass===!1?(W.side=Cn,W.needsUpdate=!0,M.renderBufferDirect(Z,V,J,W,w,ft),W.side=Ui,W.needsUpdate=!0,M.renderBufferDirect(Z,V,J,W,w,ft),W.side=qe):M.renderBufferDirect(Z,V,J,W,w,ft),w.onAfterRender(M,V,Z,J,W,ft)}function ai(w,V,Z){V.isScene!==!0&&(V=Pe);const J=Xt.get(w),W=p.state.lights,ft=p.state.shadowsArray,Bt=W.state.version,Gt=Kt.getParameters(w,W.state,ft,V,Z),$t=Kt.getProgramCacheKey(Gt);let ae=J.programs;J.environment=w.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(w.isMeshStandardMaterial?$:S).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",he),ae=new Map,J.programs=ae);let le=ae.get($t);if(le!==void 0){if(J.currentProgram===le&&J.lightsStateVersion===Bt)return Vi(w,Gt),le}else Gt.uniforms=Kt.getUniforms(w),w.onBeforeCompile(Gt,M),le=Kt.acquireProgram(Gt,$t),ae.set($t,le),J.uniforms=Gt.uniforms;const ne=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ne.clippingPlanes=Y.uniform),Vi(w,Gt),J.needsLights=de(w),J.lightsStateVersion=Bt,J.needsLights&&(ne.ambientLightColor.value=W.state.ambient,ne.lightProbe.value=W.state.probe,ne.directionalLights.value=W.state.directional,ne.directionalLightShadows.value=W.state.directionalShadow,ne.spotLights.value=W.state.spot,ne.spotLightShadows.value=W.state.spotShadow,ne.rectAreaLights.value=W.state.rectArea,ne.ltc_1.value=W.state.rectAreaLTC1,ne.ltc_2.value=W.state.rectAreaLTC2,ne.pointLights.value=W.state.point,ne.pointLightShadows.value=W.state.pointShadow,ne.hemisphereLights.value=W.state.hemi,ne.directionalShadowMap.value=W.state.directionalShadowMap,ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ne.spotShadowMap.value=W.state.spotShadowMap,ne.spotLightMatrix.value=W.state.spotLightMatrix,ne.spotLightMap.value=W.state.spotLightMap,ne.pointShadowMap.value=W.state.pointShadowMap,ne.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=le,J.uniformsList=null,le}function wi(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=Sa.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Vi(w,V){const Z=Xt.get(w);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Zt(w,V,Z,J,W){V.isScene!==!0&&(V=Pe),P.resetTextureUnits();const ft=V.fog,Bt=J.isMeshStandardMaterial?V.environment:null,Gt=O===null?M.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:qs,$t=(J.isMeshStandardMaterial?$:S).get(J.envMap||Bt),ae=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,le=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ne=!!Z.morphAttributes.position,we=!!Z.morphAttributes.normal,Re=!!Z.morphAttributes.color;let Ke=Di;J.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ke=M.toneMapping);const Ve=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Te=Ve!==void 0?Ve.length:0,ie=Xt.get(J),en=p.state.lights;if(Mt===!0&&(Ft===!0||w!==b)){const cn=w===b&&J.id===A;Y.setState(J,w,cn)}let Ie=!1;J.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==en.state.version||ie.outputColorSpace!==Gt||W.isBatchedMesh&&ie.batching===!1||!W.isBatchedMesh&&ie.batching===!0||W.isBatchedMesh&&ie.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ie.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ie.instancing===!1||!W.isInstancedMesh&&ie.instancing===!0||W.isSkinnedMesh&&ie.skinning===!1||!W.isSkinnedMesh&&ie.skinning===!0||W.isInstancedMesh&&ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ie.instancingMorph===!1&&W.morphTexture!==null||ie.envMap!==$t||J.fog===!0&&ie.fog!==ft||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Y.numPlanes||ie.numIntersection!==Y.numIntersection)||ie.vertexAlphas!==ae||ie.vertexTangents!==le||ie.morphTargets!==ne||ie.morphNormals!==we||ie.morphColors!==Re||ie.toneMapping!==Ke||ie.morphTargetsCount!==Te)&&(Ie=!0):(Ie=!0,ie.__version=J.version);let Ln=ie.currentProgram;Ie===!0&&(Ln=ai(J,V,W));let Qn=!1,pn=!1,Ti=!1;const He=Ln.getUniforms(),bn=ie.uniforms;if(Wt.useProgram(Ln.program)&&(Qn=!0,pn=!0,Ti=!0),J.id!==A&&(A=J.id,pn=!0),Qn||b!==w){Wt.buffers.depth.getReversed()?(wt.copy(w.projectionMatrix),Lf(wt),If(wt),He.setValue(F,"projectionMatrix",wt)):He.setValue(F,"projectionMatrix",w.projectionMatrix),He.setValue(F,"viewMatrix",w.matrixWorldInverse);const mn=He.map.cameraPosition;mn!==void 0&&mn.setValue(F,fe.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&He.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&He.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,pn=!0,Ti=!0)}if(W.isSkinnedMesh){He.setOptional(F,W,"bindMatrix"),He.setOptional(F,W,"bindMatrixInverse");const cn=W.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),He.setValue(F,"boneTexture",cn.boneTexture,P))}W.isBatchedMesh&&(He.setOptional(F,W,"batchingTexture"),He.setValue(F,"batchingTexture",W._matricesTexture,P),He.setOptional(F,W,"batchingIdTexture"),He.setValue(F,"batchingIdTexture",W._indirectTexture,P),He.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&He.setValue(F,"batchingColorTexture",W._colorsTexture,P));const Sn=Z.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&nt.update(W,Z,Ln),(pn||ie.receiveShadow!==W.receiveShadow)&&(ie.receiveShadow=W.receiveShadow,He.setValue(F,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(bn.envMap.value=$t,bn.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),pn&&(He.setValue(F,"toneMappingExposure",M.toneMappingExposure),ie.needsLights&&qt(bn,Ti),ft&&J.fog===!0&&At.refreshFogUniforms(bn,ft),At.refreshMaterialUniforms(bn,J,tt,st,p.state.transmissionRenderTarget[w.id]),Sa.upload(F,wi(ie),bn,P)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Sa.upload(F,wi(ie),bn,P),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&He.setValue(F,"center",W.center),He.setValue(F,"modelViewMatrix",W.modelViewMatrix),He.setValue(F,"normalMatrix",W.normalMatrix),He.setValue(F,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const cn=J.uniformsGroups;for(let mn=0,so=cn.length;mn<so;mn++){const An=cn[mn];z.update(An,Ln),z.bind(An,Ln)}}return Ln}function qt(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function de(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,V,Z){Xt.get(w.texture).__webglTexture=V,Xt.get(w.depthTexture).__webglTexture=Z;const J=Xt.get(w);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,V){const Z=Xt.get(w);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const Me=F.createFramebuffer();this.setRenderTarget=function(w,V=0,Z=0){O=w,R=V,I=Z;let J=!0,W=null,ft=!1,Bt=!1;if(w){const $t=Xt.get(w);if($t.__useDefaultFramebuffer!==void 0)Wt.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if($t.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if($t.__hasExternalTextures)P.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ne=w.depthTexture;if($t.__boundDepthTexture!==ne){if(ne!==null&&Xt.has(ne)&&(w.width!==ne.image.width||w.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Bt=!0);const le=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(le[V])?W=le[V][Z]:W=le[V],ft=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?W=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(le)?W=le[Z]:W=le,N.copy(w.viewport),k.copy(w.scissor),G=w.scissorTest}else N.copy(Ut).multiplyScalar(tt).floor(),k.copy(Dt).multiplyScalar(tt).floor(),G=me;if(Z!==0&&(W=Me),Wt.bindFramebuffer(F.FRAMEBUFFER,W)&&J&&Wt.drawBuffers(w,W),Wt.viewport(N),Wt.scissor(k),Wt.setScissorTest(G),ft){const $t=Xt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,$t.__webglTexture,Z)}else if(Bt){const $t=Xt.get(w.texture),ae=V;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,Z,ae)}else if(w!==null&&Z!==0){const $t=Xt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,Z)}A=-1},this.readRenderTargetPixels=function(w,V,Z,J,W,ft,Bt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Gt=Gt[Bt]),Gt){Wt.bindFramebuffer(F.FRAMEBUFFER,Gt);try{const $t=w.texture,ae=$t.format,le=$t.type;if(!Yt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-J&&Z>=0&&Z<=w.height-W&&F.readPixels(V,Z,J,W,bt.convert(ae),bt.convert(le),ft)}finally{const $t=O!==null?Xt.get(O).__webglFramebuffer:null;Wt.bindFramebuffer(F.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(w,V,Z,J,W,ft,Bt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Gt=Gt[Bt]),Gt){const $t=w.texture,ae=$t.format,le=$t.type;if(!Yt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=w.width-J&&Z>=0&&Z<=w.height-W){Wt.bindFramebuffer(F.FRAMEBUFFER,Gt);const ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(V,Z,J,W,bt.convert(ae),bt.convert(le),0);const we=O!==null?Xt.get(O).__webglFramebuffer:null;Wt.bindFramebuffer(F.FRAMEBUFFER,we);const Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rf(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.deleteBuffer(ne),F.deleteSync(Re),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,V=null,Z=0){w.isTexture!==!0&&(ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1]);const J=Math.pow(2,-Z),W=Math.floor(w.image.width*J),ft=Math.floor(w.image.height*J),Bt=V!==null?V.x:0,Gt=V!==null?V.y:0;P.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Bt,Gt,W,ft),Wt.unbindTexture()};const ke=F.createFramebuffer(),Ae=F.createFramebuffer();this.copyTextureToTexture=function(w,V,Z=null,J=null,W=0,ft=null){w.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,w=arguments[1],V=arguments[2],ft=arguments[3]||0,Z=null),ft===null&&(W!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=W,W=0):ft=0);let Bt,Gt,$t,ae,le,ne,we,Re,Ke;const Ve=w.isCompressedTexture?w.mipmaps[ft]:w.image;if(Z!==null)Bt=Z.max.x-Z.min.x,Gt=Z.max.y-Z.min.y,$t=Z.isBox3?Z.max.z-Z.min.z:1,ae=Z.min.x,le=Z.min.y,ne=Z.isBox3?Z.min.z:0;else{const Sn=Math.pow(2,-W);Bt=Math.floor(Ve.width*Sn),Gt=Math.floor(Ve.height*Sn),w.isDataArrayTexture?$t=Ve.depth:w.isData3DTexture?$t=Math.floor(Ve.depth*Sn):$t=1,ae=0,le=0,ne=0}J!==null?(we=J.x,Re=J.y,Ke=J.z):(we=0,Re=0,Ke=0);const Te=bt.convert(V.format),ie=bt.convert(V.type);let en;V.isData3DTexture?(P.setTexture3D(V,0),en=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),en=F.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),en=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Ie=F.getParameter(F.UNPACK_ROW_LENGTH),Ln=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Qn=F.getParameter(F.UNPACK_SKIP_PIXELS),pn=F.getParameter(F.UNPACK_SKIP_ROWS),Ti=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ae),F.pixelStorei(F.UNPACK_SKIP_ROWS,le),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ne);const He=w.isDataArrayTexture||w.isData3DTexture,bn=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const Sn=Xt.get(w),cn=Xt.get(V),mn=Xt.get(Sn.__renderTarget),so=Xt.get(cn.__renderTarget);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,mn.__webglFramebuffer),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,so.__webglFramebuffer);for(let An=0;An<$t;An++)He&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(w).__webglTexture,W,ne+An),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(V).__webglTexture,ft,Ke+An)),F.blitFramebuffer(ae,le,Bt,Gt,we,Re,Bt,Gt,F.DEPTH_BUFFER_BIT,F.NEAREST);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Xt.has(w)){const Sn=Xt.get(w),cn=Xt.get(V);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,ke),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ae);for(let mn=0;mn<$t;mn++)He?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,W,ne+mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,W),bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,cn.__webglTexture,ft,Ke+mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,cn.__webglTexture,ft),W!==0?F.blitFramebuffer(ae,le,Bt,Gt,we,Re,Bt,Gt,F.COLOR_BUFFER_BIT,F.NEAREST):bn?F.copyTexSubImage3D(en,ft,we,Re,Ke+mn,ae,le,Bt,Gt):F.copyTexSubImage2D(en,ft,we,Re,ae,le,Bt,Gt);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(en,ft,we,Re,Ke,Bt,Gt,$t,Te,ie,Ve.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(en,ft,we,Re,Ke,Bt,Gt,$t,Te,Ve.data):F.texSubImage3D(en,ft,we,Re,Ke,Bt,Gt,$t,Te,ie,Ve):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,we,Re,Bt,Gt,Te,ie,Ve.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,we,Re,Ve.width,Ve.height,Te,Ve.data):F.texSubImage2D(F.TEXTURE_2D,ft,we,Re,Bt,Gt,Te,ie,Ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ie),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ln),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qn),F.pixelStorei(F.UNPACK_SKIP_ROWS,pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ti),ft===0&&V.generateMipmaps&&F.generateMipmap(en),Wt.unbindTexture()},this.copyTextureToTexture3D=function(w,V,Z=null,J=null,W=0){return w.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,w=arguments[2],V=arguments[3],W=arguments[4]||0),ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,V,Z,J,W)},this.initRenderTarget=function(w){Xt.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Wt.unbindTexture()},this.resetState=function(){R=0,I=0,O=null,Wt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}}const Wd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class eo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hv=new ql(-1,1,1,-1,0,1);class dv extends ln{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}}const uv=new dv;class $l{constructor(t){this._mesh=new C(uv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,hv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fv extends eo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof En?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Eo.clone(t.uniforms),this.material=new En({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $l(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ih extends eo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class pv extends eo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fv(Wd),this.copyPass.material.blending=mi,this.clock=new kd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(a instanceof Ih?n=!0:a instanceof pv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gv extends eo{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const vv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ks extends eo{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new jn(o,a,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new jn(o,a,{type:gi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new jn(o,a,{type:gi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=vv;this.highPassUniforms=Eo.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new En({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new It(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Wd;this.copyUniforms=Eo.clone(c.uniforms),this.blendMaterial=new En({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new be,this.fsQuad=new $l(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new It(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ks.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ks.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new En({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new En({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ks.BlurDirectionX=new It(1,0);Ks.BlurDirectionY=new It(0,1);const xv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class _v extends eo{constructor(){super();const t=xv;this.uniforms=Eo.clone(t.uniforms),this.material=new xp({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $l(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===Be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ed?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===id?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===od?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const wa=[{id:"player",name:"WALLA",tagline:"Kirkwood OG · Quarter-Zip & Game-Day Shades",role:"player",shirtColor:"#38414d",shirtPattern:"walla_qzip",pantsColor:"#5c564b",shoeColor:"#e2ddd2",skinTone:"#ecc2a6",eyeColor:"#36261d",hairColor:"#3a2d25",beardColor:"#5c4e44",hairStyle:"swept",hat:"none",hatColor:"#1d2128",beard:!1,stubble:!0,smile:"big",glasses:!1,build:1.04,height:1.02,maxHp:160,photoUrl:null,lines:{intro:"Alright boys, one more round before last call.",hit:["Sit down!","That's for the bar tab!","Kirkwood strong!"],takedown:["WELCOME TO ICE & FUEL!","TABS CLOSED, PAL!","WATCH THE GLASS!"]}},{id:"enemy1",name:"PEPS",tagline:`6'1" Lean · Olive Plaid Enforcer`,role:"enemy",wave:1,accent:"orange",shirtColor:"#566847",shirtPattern:"plaid",plaidDark:"#2c3824",plaidLight:"#7d9069",pantsColor:"#283242",shoeColor:"#4a3525",skinTone:"#e2b699",eyeColor:"#4b82ad",hairColor:"#5a3d28",beardColor:"#492d1b",hairStyle:"swept",hat:"none",hatColor:"#3f4e34",beard:!0,glasses:!1,build:.89,height:1.07,maxHp:105,photoUrl:null,lines:{taunt:["Play more Widespread Panic!","Whoa, who said you could touch the jukebox?! Play more Widespread Panic!","You're paying for the toasted ravs tonight!","Don't spill my Busch Light, bro!","Play more Widespread Panic!"],hurt:["Hey! Watch the beard!","Play more Widespread Panic!","Cheap shot!","Whoa, easy!"],dazed:["Room's spinnin'...","Too many pours..."]}},{id:"enemy2",name:"CHIP HARNESS",tagline:"Kirkwood Crew · Round 1 Co-Main Event",role:"enemy",wave:1,accent:"blue",shirtColor:"#243d6b",pantsColor:"#8c7a62",shoeColor:"#2b2420",skinTone:"#f0c6a8",hairColor:"#c29855",hairStyle:"swept",hat:"none",hatColor:"#1f2b44",beard:!1,glasses:!0,build:.98,height:1.04,maxHp:100,photoUrl:null,lines:{taunt:["Relax, I shot a 79 at Forest Park!","Chip Harness does NOT back down at Ice & Fuel!","Step off, that's my Sol surfboard!","Tell Korie to put it on Walla's tab!"],hurt:["Not the glasses!","Watch the shirt!","Ow! Seriously?!"],dazed:["Where's my Uber...","Need some wings..."]}},{id:"enemy3",name:"BOR",tagline:"Kirkwood Legend · Round 2 Heavy Hitter",role:"enemy",wave:2,accent:"orange",shirtColor:"#8f2929",pantsColor:"#242b38",shoeColor:"#24201d",skinTone:"#e5b896",eyeColor:"#3f5a44",hairColor:"#302218",beardColor:"#2e2016",hairStyle:"short",hat:"cap",hatColor:"#1c2a42",beard:!0,glasses:!1,build:1.12,height:1.04,maxHp:115,seatPos:[-3.3,-1.03,.15],photoUrl:null,lines:{taunt:["BOR IS IN THE BUILDING! LET'S GO!","Put that bat down and fight me like a Kirkwood man!","You spilled my draft, now we're throwing hands!"],hurt:["Is that all you got?!","Watch the cap!","Ooh, solid shot!"],dazed:["Whoa, who turned the room sideways...","Hold my pint..."]}},{id:"enemy4",name:"APEPS",tagline:"Peps Crew · Round 2 Tag-Team Partner",role:"enemy",wave:2,accent:"blue",shirtColor:"#2e586e",shirtPattern:"plaid",plaidDark:"#1b3442",plaidLight:"#5a8ba3",pantsColor:"#2d333d",shoeColor:"#d9d4c7",skinTone:"#e6bc9e",eyeColor:"#4b82ad",hairColor:"#523826",beardColor:"#442b1a",hairStyle:"swept",hat:"none",hatColor:"#223344",beard:!0,glasses:!1,build:.94,height:1.05,maxHp:110,seatPos:[3.6,-2.25,.25],photoUrl:null,lines:{taunt:["Nobody messes with Peps and walks out clean!","APEPS stepping up — grab a cold one!","Round 2 at Ice & Fuel, baby!"],hurt:["Hey! Easy!","Nice swing!","Whoa, watch it!"],dazed:["Seeing double...","Where's Korie with the water..."]}},{id:"enemy5",name:"FREY",tagline:"Badger Tank · Sunglasses · Final Boss",role:"enemy",wave:3,accent:"orange",shirtColor:"#f2f0ea",shirtPattern:"graphic",graphicText:"WISCONSIN",graphicColor:"#b31b24",sleeveless:!0,pantsColor:"#24314a",shoeColor:"#2c2926",skinTone:"#d9a480",hairColor:"#261b14",beardColor:"#2e2118",hairStyle:"wavy",hat:"none",hatColor:"#1b1d22",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.15,height:1.03,maxHp:125,seatPos:[-2.1,-1.03,-.1],photoUrl:null,lines:{taunt:["I'll poop on your floor!","I'll poop on your floor!","ON WISCONSIN! I'LL POOP ON YOUR FLOOR!","Shades stay ON during bar fights, baby!","Frey stepping up — you knocked over my wings!"],cheer:["I'll poop on your floor!","ON WISCONSIN! GET HIM!","I'LL POOP ON YOUR FLOOR!!"],hurt:["I'll poop on your floor!","Don't touch the sunglasses!","Okay, decent jab!"],dazed:["Whoa, who dimmed the lights...","I'll still poop on your floor..."]}},{id:"enemy6",name:"VIETPETE",tagline:"Bourbon & Busch Light · Round 3 Co-Boss",role:"enemy",wave:3,accent:"blue",shirtColor:"#3a1b2c",shirtPattern:"speckle",speckleDot:"#dbc2cc",speckleAccent:"#753450",pantsColor:"#252830",shoeColor:"#262422",skinTone:"#e6be9e",eyeColor:"#302218",hairColor:"#9b9a94",hairStyle:"swept",hat:"none",hatColor:"#22242a",beard:!1,stubble:!1,glasses:!1,build:.93,height:1.01,maxHp:110,seatPos:[6.2,2.3,-1.6],seatMode:"standing",photoUrl:null,lines:{taunt:["Whoa, you're interrupting a bourbon tasting!","VietPete does NOT spill his Glencairn!","Final round at Ice & Fuel — let's settle the tab!"],hurt:["Hey! Watch the button-up!","Cheap shot!","Easy on the silver hair!"],dazed:["Whoa, strong pour...","Where's my whiskey glass..."]}},{id:"buddy3",name:"EBAUMS",tagline:"Barstool Legend · Front Row for Every Fight",role:"regular",shirtColor:"#c9882b",pantsColor:"#2a2e38",shoeColor:"#202024",skinTone:"#dfb08e",hairColor:"#3a2c24",hat:"cap",hatColor:"#1c3a5e",beard:!0,glasses:!1,build:1.04,height:1.01,seatPos:[-5.8,-1.03,.35],seatMode:"seated",photoUrl:null,lines:{cheer:["OHHH! GRAB THE BAT, WALLA!","SLAM HIM ON THE BAR!","EBAUMS WORLD EXCLUSIVE RIGHT HERE!"]}},{id:"buddy4",name:"KOWIESKI",tagline:"Red Booth Regular · Black-Rimmed Glasses & Big Grin",role:"regular",shirtColor:"#323537",pantsColor:"#262b36",shoeColor:"#3d3935",skinTone:"#e8c1a4",eyeColor:"#48594c",hairColor:"#38302b",beardColor:"#473c35",hairStyle:"short",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!0,build:.94,height:1.01,seatPos:[4.15,-3.72,-.25],seatMode:"seated",photoUrl:null,lines:{cheer:["HAHAHA GET HIM, WALLA!","Watch the ranch dipping sauce!","Classic Friday night at Ice & Fuel!","Not the glasses, bro!"]}},{id:"buddy5",name:"DAG",tagline:"Jalapeño Heat · Yasss Laser Tee",role:"regular",shirtColor:"#18191d",shirtPattern:"yasss",pantsColor:"#6d7076",shoeColor:"#c9c4b8",skinTone:"#e6ba9c",eyeColor:"#5c726d",hairColor:"#3a2d24",beardColor:"#594e47",hairStyle:"swept",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!1,build:.94,height:1.03,maxHp:85,seatPos:[-.7,-1.03,-.25],seatMode:"seated",photoUrl:null,lines:{taunt:["YASSS!! DAG BROUGHT THE JALAPEÑOS!","You bumped the wrong guy at Ice & Fuel!","Spicy hands comin' right up!"],cheer:["YASSS!! BAR SLIDE HIM!","DON'T DROP MY JALAPEÑOS!","SWING THE BAT, WALLA!"],hurt:["Ye"],dazed:["Ye...","Too much heat..."]}},{id:"buddy6",name:"JAY",tagline:"Throwback TOUR Crewneck · Deadpan Legend",role:"regular",shirtColor:"#758291",shirtPattern:"tour",pantsColor:"#2d3748",shoeColor:"#d9d4c7",skinTone:"#f0cbb0",eyeColor:"#667d96",hairColor:"#6b5138",hairStyle:"wavy",hat:"none",hatColor:"#24354f",beard:!1,stubble:!1,glasses:!1,build:.88,height:.99,maxHp:85,seatPos:[.3,-1.03,-.45],seatMode:"seated",photoUrl:null,lines:{taunt:["No joke, you just bumped into Jay!","Watch the throwback TOUR crewneck!","Alright, I'm off the barstool — let's go!"],cheer:["NO JOKE, USE THE BEER TAPS!","THAT'S KIRKWOOD BABY!","SWING THE BAT, WALLA!"],hurt:["Hey! Watch the sweatshirt!","No joke, that hurt!","Easy!"],dazed:["Room's spinning...","Pass the Lay's chips..."]}},{id:"buddy7",name:"JILL",tagline:"Dining Table Crew · Dark Hair",role:"regular",gender:"female",shirtColor:"#9c3648",pantsColor:"#252b38",shoeColor:"#1f1d20",skinTone:"#ebc2a4",eyeColor:"#3b281e",hairColor:"#1d1614",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.9,height:.95,maxHp:80,seatPos:[5.85,1.2,-Math.PI/2],seatMode:"seated",photoUrl:null,lines:{taunt:["OH NO YOU DIDN'T! JILL DOESN'T PLAY!","Watch the table, boys!","You spilled my drink!"],cheer:["OH MY GOD, WATCH THE TABLE!","GET HIM!!","CLASSIC ICE & FUEL NIGHT!"],hurt:["Hey! Watch the hair!","Rude!","Excuse me?!"],dazed:["Whoa...","Need another glass of wine..."]}},{id:"buddy8",name:"MULESY",tagline:"Absolute Heavyweight Unit · Jukebox Guardian",role:"regular",shirtColor:"#8c2428",pantsColor:"#2b303a",shoeColor:"#262320",skinTone:"#e6ba98",hairColor:"#3a2b20",beardColor:"#3a2b20",hairStyle:"short",hat:"none",hatColor:"#222",beard:!1,stubble:!1,glasses:!1,belly:.72,build:1.25,height:1.2,maxHp:105,seatPos:[-5.8,1.45,.95],seatMode:"standing",photoUrl:null,lines:{taunt:["MULESY DOES NOT BUDGE!","You just bumped into a brick wall, pal!","I just put $5 in the jukebox — let's go!"],cheer:["MULESY SAYS SMASH HIM!","DON'T TOUCH MY SONG!","USE THE BAT, WALLA!"],hurt:["Barely felt it!","Hey! Watch it!","Whoa, easy!"],dazed:["Whoa... big man goin' down...","Need a double burger..."]}},{id:"buddy9",name:"BRAD",tagline:"STL Rams #28 Jersey · Big Build · Black Spiky Hair",role:"regular",shirtColor:"#003594",shirtPattern:"rams",pantsColor:"#222630",shoeColor:"#d4cfc4",skinTone:"#ebc2a4",hairColor:"#121318",beardColor:"#1c1d22",hairStyle:"spiky",hat:"none",hatColor:"#003594",beard:!1,stubble:!0,glasses:!1,belly:1.08,build:1.32,height:1.04,maxHp:95,seatPos:[-4.6,-1.03,.15],seatMode:"seated",photoUrl:null,lines:{taunt:["WATCH THE RAMS JERSEY & SPIKY HAIR!","BRAD COMING OFF THE BARSTOOL — MOVE!","GREATEST SHOW ON TURF, BABY — LET'S GO!"],cheer:["GO RAMS!! HOME RUN SWING!","WHAT A SCRAP!","ORDER MORE WINGS, KORIE!"],hurt:["Not the Marshall Faulk jersey!","Watch the spiky hair!","Oof!"],dazed:["Seeing stars...","Need another plate of ravs..."]}},{id:"buddy10",name:"LIL RO",tagline:"Jacked Short King · Backwards Cap · Massive Biceps",role:"regular",shirtColor:"#1f2c42",pantsColor:"#292c34",shoeColor:"#ece7dc",skinTone:"#e2b594",eyeColor:"#3a2c22",hairColor:"#1c1816",beardColor:"#1a1614",hairStyle:"short",hat:"cap",hatBackwards:!0,hatColor:"#1b2230",muscular:!0,beard:!1,chinstrap:!0,glasses:!1,build:1.06,height:.84,maxHp:135,damageMult:1.65,seatPos:[4.7,-2.25,-.35],seatMode:"seated",photoUrl:null,lines:{taunt:["DON'T SLEEP ON THESE BICEPS!","LIL RO BENCHES 315 — SQUARE UP!","Backwards cap's on, guns are out — let's go!"],cheer:["LIL RO IN THE HOUSE! FLEX ON 'EM!","SOL SURFBOARD TIME!","LIGHT WEIGHT BABY!!"],hurt:["Hey! Watch the chinstrap!","Barely felt it — pure muscle!","Don't mess with the backwards cap!"],dazed:["Whoa, spinning...","Need a protein shake & a Busch Light..."]}},{id:"buddy11",name:"ANDREA",tagline:"Front Table Crew · Blonde Hair",role:"regular",gender:"female",shirtColor:"#2e6b5e",pantsColor:"#232834",shoeColor:"#242022",skinTone:"#f2ccb0",eyeColor:"#4b7fa8",hairColor:"#e6c26e",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.88,height:.94,maxHp:80,seatPos:[4.7,2.05,Math.PI],seatMode:"seated",photoUrl:null,lines:{taunt:["ANDREA'S STEPPING IN — WATCH OUT!","You bumped my table, now you're paying!","Let's go, Kirkwood!"],cheer:["WHOA!!","WATCH MY DRINK!","GO WALLA!!"],hurt:["Hey! Watch the blonde!","Seriously?!","Easy!"],dazed:["Whoa, spinning...","Get Korie over here..."]}},{id:"buddy12",name:"POSS",tagline:"Trail Ultra Legend · Salomon Vest & Cap Shades",role:"regular",shirtColor:"#6c747c",shirtPattern:"salomon",pantsColor:"#2a2e36",shoeColor:"#3a424d",skinTone:"#e8b99c",eyeColor:"#6f6c42",hairColor:"#635142",beardColor:"#7a7268",hat:"cap",hatColor:"#d4d6d9",hatShades:!0,beard:!0,glasses:!1,build:1.08,height:1,maxHp:95,seatPos:[-5.6,2.75,1.85],seatMode:"standing",photoUrl:null,lines:{taunt:["I JUST RAN A 50K FOR THIS BEER — LET'S GO!","Poss has infinite cardio, bro — you're gassed!","Watch the shades on the hat!"],cheer:["POSS SAYS PACE YOURSELF!","HYDRATE WITH A COLD ONE!","BEST NIGHT AT ICE & FUEL!"],hurt:["Hey! Watch the Salomon vest!","Don't knock my sunglasses off my hat!","Barely broke a sweat!"],dazed:["Whoa... hit the wall at mile 28...","Need an electrolyte beer..."]}},{id:"buddy13",name:"CORY",tagline:"Fiery Redhead · Surfboard Corner Regular",role:"regular",shirtColor:"#2b4d3e",pantsColor:"#695d4c",shoeColor:"#d9d4c7",skinTone:"#f4cfb7",eyeColor:"#4c7d48",hairColor:"#c94b1a",beardColor:"#b84316",hairStyle:"wavy",hat:"none",hatColor:"#222",beard:!1,stubble:!0,glasses:!1,build:.98,height:1.02,maxHp:90,seatPos:[5.5,-2.55,-.8],seatMode:"standing",photoUrl:null,lines:{taunt:["CORY'S GOT THAT GINGER FIRE — LET'S GO!","You just stepped into the redhead's corner!","Grab the Sol surfboard if you dare!"],cheer:["GRAB THE SOL SURFBOARD!","CORY SAYS KNOCK HIM OUT!","LETS GOOO!"],hurt:["Hey! Watch the red hair!","Cheap shot!","Whoa!"],dazed:["Seeing orange...","Need a cold one..."]}},{id:"emily",name:"EMILY",tagline:"Bar-Top Dancer · Spawns & Hops On The Bar at 20s!",role:"regular",hiddenUntilTrigger:!0,gender:"female",shirtColor:"#9da0a4",pantsColor:"#2d3b52",shoeColor:"#e2dfd8",skinTone:"#dfa985",eyeColor:"#3d2a1c",hairColor:"#7a5434",hairStyle:"curly",smile:"big",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.88,height:.96,maxHp:85,seatPos:[1.15,-1.75,-Math.PI*.5],seatMode:"standing",photoUrl:null,lines:{taunt:["HOLD MY DRINK — EMILY'S STEPPING IN!","Don't ruin the party at Ice & Fuel!","Turn the jukebox up, boys!"],cheer:["WHOOOO!! ICE & FUEL BABY!! 💃","TURN UP THE JUKEBOX!!","PARTY ON THE BAR TOP!! 🍻"],hurt:["Hey! Watch the curls!","Excuse me?!","Rude!"],dazed:["Whoa, too many shots...","Get me back on the bar..."]}},{id:"chud",name:"CHUD",tagline:"Grumpy Old Bald Legend · Busch Light Chucker",role:"enemy",hiddenUntilTrigger:!0,accent:"orange",shirtColor:"#69533f",shirtPattern:"plaid",plaidDark:"#3d2d20",plaidLight:"#8c755e",pantsColor:"#7a705c",shoeColor:"#362c24",skinTone:"#e8bea0",eyeColor:"#4e5d6b",hairColor:"#c2c4c7",beardColor:"#b5b8bc",hairStyle:"bald",elderly:!0,hat:"none",hatColor:"#333",beard:!1,stubble:!0,glasses:!1,build:1.09,height:.97,maxHp:90,seatPos:[-6.6,2.35,1.3],photoUrl:null,lines:{taunt:["KEEP IT DOWN IN HERE, YOU PUNK KIDS! CATCH THIS BUSCH LIGHT!","Back in my day we settled this in the Kirkwood parking lot!","Chud ain't too old to whip your ass!","That was my last cold Busch Light!"],hurt:["Watch the bald spot!","Ow! My bad hip!","Respect your elders!"],dazed:["Whoa... too old for this...","Where's my barstool..."]}},{id:"bartender",name:"KORIE HARIS",tagline:"Ice & Fuel Bartender · Runs the Bar",role:"bartender",gender:"female",shirtColor:"#1f2026",pantsColor:"#1c1f26",shoeColor:"#151518",skinTone:"#e6be9e",hairColor:"#2b1810",hairStyle:"curly",hat:"none",hatColor:"#18181b",beard:!1,glasses:!1,build:.9,height:.96,seatPos:[-2.9,-3.15,0],photoUrl:null,lines:{cheer:["LAST CALL, BOYS! SETTLE IT BEFORE CLOSING!","YOU BREAK MY TAPS, YOU BUY THE KEG!","COLD ONE'S ON THE BAR IF YOU NEED A BOOST!"]}},{id:"cop1",name:"KIRKWOOD PD",tagline:"Officer Miller · Responds When Korie Gets Hit!",role:"enemy",hiddenUntilTrigger:!0,accent:"blue",shirtColor:"#18243d",shirtPattern:"police",pantsColor:"#121828",shoeColor:"#141418",skinTone:"#e6ba9a",hairColor:"#2e241d",hat:"police",hatColor:"#152036",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.06,height:1.03,maxHp:95,damageMult:1.35,seatPos:[-6.4,2.3,1.3],photoUrl:null,lines:{taunt:["KIRKWOOD PD!! FREEZE!! NOBODY TOUCHES THE BARTENDER!","PUT THE BASEBALL BAT DOWN RIGHT NOW!","YOU'RE GOING STRAIGHT TO THE KIRKWOOD LOCKUP!"],hurt:["ASSAULTING AN OFFICER?!","BACKUP NEEDED AT ICE & FUEL!","STOP RESISTING!"],dazed:["Whoa... call dispatch...","My radar gun..."]}},{id:"cop2",name:"OFFICER BARKER",tagline:"Kirkwood PD Backup · Siren Chaos Enforcer",role:"enemy",hiddenUntilTrigger:!0,accent:"orange",shirtColor:"#18243d",shirtPattern:"police",pantsColor:"#121828",shoeColor:"#141418",skinTone:"#dfa986",hairColor:"#4a3525",hat:"police",hatColor:"#152036",beard:!1,stubble:!1,sunglasses:!0,glasses:!1,build:1.1,height:1.05,maxHp:95,damageMult:1.35,seatPos:[-6.4,1.5,1.2],photoUrl:null,lines:{taunt:["EVERYBODY ON THE FLOOR! THIS BAR IS SHUT DOWN!","YOU HIT KORIE HARIS?! BIG MISTAKE PAL!","KIRKWOOD PD — HANDS BEHIND YOUR BACK!"],hurt:["CALL FOR MORE UNITS!","HEY! WATCH THE BADGE!","RESISTING ARREST!"],dazed:["Need backup at 215 N Kirkwood...","Whoa..."]}},{id:"cop3",name:"SGT. KOWALSKI",tagline:"Kirkwood PD Sergeant · Responds on Hit #3",role:"enemy",hiddenUntilTrigger:!0,accent:"blue",shirtColor:"#18243d",shirtPattern:"police",pantsColor:"#121828",shoeColor:"#141418",skinTone:"#e8c0a2",hairColor:"#5c4b3c",hat:"police",hatColor:"#152036",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.08,height:1.04,maxHp:95,damageMult:1.35,seatPos:[-6.4,2,1.3],photoUrl:null,lines:{taunt:["SGT. KOWALSKI ON SCENE! STOP SWINGING AT KORIE!","THAT'S THREE STRIKES AT ICE & FUEL!"],hurt:["WHOA! NEED MORE BACKUP!","YOU'RE IN DEEP TROUBLE!"],dazed:["Calling dispatch...","Whoa..."]}},{id:"cop4",name:"OFFICER HAYES",tagline:"Kirkwood PD Tactical · Responds on Hit #4",role:"enemy",hiddenUntilTrigger:!0,accent:"orange",shirtColor:"#18243d",shirtPattern:"police",pantsColor:"#121828",shoeColor:"#141418",skinTone:"#d6a37e",hairColor:"#221c18",hat:"police",hatColor:"#152036",beard:!1,stubble:!1,sunglasses:!0,glasses:!1,build:1.04,height:1.02,maxHp:95,damageMult:1.35,seatPos:[-6.4,1.3,1.2],photoUrl:null,lines:{taunt:["OFFICER HAYES ENTERING THE BAR! HANDS UP!","FOURTH UNIT ON SCENE AT 215 N KIRKWOOD!"],hurt:["EASY ON THE UNIFORM!","STOP RESISTING!"],dazed:["Whoa...","Send the Chief..."]}},{id:"cop5",name:"CHIEF REYNOLDS",tagline:"Kirkwood PD Chief · 5th & Final Officer!",role:"enemy",hiddenUntilTrigger:!0,accent:"blue",shirtColor:"#18243d",shirtPattern:"police",pantsColor:"#121828",shoeColor:"#141418",skinTone:"#e6bea0",hairColor:"#9e9c96",hat:"police",hatColor:"#152036",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.15,height:1.07,maxHp:115,damageMult:1.45,seatPos:[-6.4,1.8,1.25],photoUrl:null,lines:{taunt:["THE CHIEF IS HERE! YOU JUST CALLED THE WHOLE PRECINCT!","5TH COP IN — ICE & FUEL IS LOCKED DOWN!"],hurt:["NOT THE CHIEF!!","I'M TOO OLD FOR THIS!"],dazed:["Alright... alright, take it easy...","Whoa..."]}}],Zl="ice_and_fuel_roster_v28";function yv(){try{const i=localStorage.getItem(Zl);if(!i)return structuredClone(wa);const t=JSON.parse(i);return wa.map(e=>{const n=t.find(s=>s.id===e.id);return n?{...structuredClone(e),...n}:structuredClone(e)})}catch{return structuredClone(wa)}}function Dh(i){try{localStorage.setItem(Zl,JSON.stringify(i))}catch(t){console.warn("Could not persist roster (likely large image):",t)}}function Mv(){return localStorage.removeItem(Zl),structuredClone(wa)}function Ce(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ze(i,t=1,e=1,n=!0){const s=new ki(i);return s.wrapS=bo,s.wrapT=bo,s.repeat.set(t,e),n&&(s.colorSpace=Ze),s.anisotropy=8,s.needsUpdate=!0,s}function bv(){const e=Ce(512,512),n=e.getContext("2d"),s=Ce(512,512),o=s.getContext("2d");n.fillStyle="#2d1c12",n.fillRect(0,0,512,512),o.fillStyle="#777",o.fillRect(0,0,512,512);const a=8,r=512/a;for(let l=0;l<a;l++){const h=l*r,c=38+l*19%20;n.fillStyle=`rgb(${c+26}, ${c+6}, ${c-8})`,n.fillRect(0,h+1,512,r-2);for(let f=0;f<18;f++){const g=h+Math.random()*r;n.strokeStyle=`rgba(18, 10, 5, ${.08+Math.random()*.14})`,n.lineWidth=1+Math.random()*1.6,n.beginPath(),n.moveTo(0,g),n.bezierCurveTo(512*.3,g+(Math.random()-.5)*6,512*.7,g+(Math.random()-.5)*6,512,g),n.stroke()}n.fillStyle="rgba(10, 5, 3, 0.75)",n.fillRect(0,h,512,2);const d=(l*173+91)%432+40;n.fillRect(d,h,2,r);const u=85+l*23%45;o.fillStyle=`rgb(${u},${u},${u})`,o.fillRect(0,h+1,512,r-2)}for(let l=0;l<44;l++){const h=Math.random()*512,c=Math.random()*512,d=10+Math.random()*28,u=l%3===0;n.fillStyle=u?"rgba(95, 55, 22, 0.14)":"rgba(20, 12, 8, 0.11)",n.beginPath(),n.arc(h,c,d,0,Math.PI*2),n.fill(),o.fillStyle=u?"rgba(24,24,24,0.52)":"rgba(165,165,165,0.22)",o.beginPath(),o.arc(h,c,d,0,Math.PI*2),o.fill()}for(let l=0;l<5;l++){const h=(l+.5)*102.4,c=o.createLinearGradient(0,h-18,0,h+18);c.addColorStop(0,"rgba(42,42,42,0)"),c.addColorStop(.5,"rgba(32,32,32,0.34)"),c.addColorStop(1,"rgba(42,42,42,0)"),o.fillStyle=c,o.fillRect(0,h-18,512,36)}return{map:ze(e,4,4,!0),roughnessMap:ze(s,4,4,!1)}}function Sv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#8b572a",t.fillRect(0,0,512,256);const e=16,n=512/e;for(let s=0;s<e;s++){const o=s*n,a=s*13%18-9;t.fillStyle=`rgb(${142+a}, ${88+Math.round(a*.6)}, ${42+Math.round(a*.4)})`,t.fillRect(o+1,0,n-2,256);for(let r=0;r<6;r++)t.fillStyle="rgba(60, 30, 10, 0.12)",t.fillRect(o+3+Math.random()*(n-6),0,1.5,256);t.fillStyle="rgba(35, 16, 6, 0.72)",t.fillRect(o,0,2,256),t.fillStyle="rgba(220, 165, 100, 0.18)",t.fillRect(o+2,0,1.5,256)}return t.fillStyle="#6c3f1c",t.fillRect(0,0,512,16),t.fillStyle="#532f14",t.fillRect(0,236,512,20),ze(i,5,1,!0)}function Uh(i,t){const e=Ce(256,256),n=e.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let s=0;s<450;s++)n.fillStyle=s%2===0?t:"rgba(0,0,0,0.06)",n.globalAlpha=.08+Math.random()*.08,n.beginPath(),n.arc(Math.random()*256,Math.random()*256,4+Math.random()*18,0,Math.PI*2),n.fill();return n.globalAlpha=1,ze(e,3,2,!0)}function wv(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#15171b",t.fillRect(0,0,256,256),t.strokeStyle="#0c0d10",t.lineWidth=4;for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.stroke();for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let e=0;e<300;e++)t.fillStyle="rgba(255,255,255,0.03)",t.fillRect(Math.random()*256,Math.random()*256,2,2);return ze(i,6,4,!0)}function Tv(){const i=Ce(512,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#5a3319"),e.addColorStop(.5,"#6e3f1f"),e.addColorStop(1,"#482712"),t.fillStyle=e,t.fillRect(0,0,512,256);for(let n=0;n<65;n++){t.strokeStyle=`rgba(30, 14, 5, ${.12+Math.random()*.16})`,t.lineWidth=1+Math.random()*2;const s=Math.random()*256;t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(170,s+(Math.random()-.5)*14,340,s+(Math.random()-.5)*14,512,s),t.stroke()}for(let n=0;n<10;n++)t.strokeStyle="rgba(255, 225, 180, 0.08)",t.lineWidth=2,t.beginPath(),t.arc(40+Math.random()*430,40+Math.random()*170,14+Math.random()*6,0,Math.PI*2),t.stroke();return ze(i,2,1,!0)}function Bh(i=!0){const t=Ce(256,256),e=t.getContext("2d");e.fillStyle=i?"#2c4c4f":"#2f3337",e.fillRect(0,0,256,256);for(let n=0;n<650;n++)e.fillStyle=n%3===0?"rgba(220,235,235,0.16)":n%3===1?"rgba(10,15,18,0.28)":"rgba(130,180,185,0.12)",e.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*2,2+Math.random()*2);return e.strokeStyle="#141517",e.lineWidth=10,e.strokeRect(5,5,246,246),ze(t,1,1,!0)}function Aa(i,t,e,n){const s=Ce(384,192),o=s.getContext("2d");return o.fillStyle="#090a0e",o.fillRect(0,0,384,192),o.strokeStyle=n,o.lineWidth=6,o.shadowColor=n,o.shadowBlur=18,o.strokeRect(16,16,352,160),o.textAlign="center",o.fillStyle="#ffffff",o.strokeStyle=e,o.shadowColor=e,o.shadowBlur=22,o.font="italic 900 52px Georgia, serif",o.fillText(i,192,102),o.lineWidth=2,o.strokeText(i,192,102),o.shadowColor=n,o.shadowBlur=14,o.fillStyle=n,o.font="bold 22px sans-serif",o.fillText(t,192,146),ze(s,1,1,!0)}function Ev(){const i=Ce(256,512),t=i.getContext("2d"),e=t.createLinearGradient(0,0,256,512);return e.addColorStop(0,"#ffe14d"),e.addColorStop(.5,"#f4bc24"),e.addColorStop(1,"#e89b14"),t.fillStyle=e,t.fillRect(0,0,256,512),t.fillStyle="#c82820",t.fillRect(114,0,28,512),t.fillStyle="#ffffff",t.fillRect(108,0,6,512),t.fillRect(142,0,6,512),t.save(),t.translate(128,190),t.fillStyle="#d92b24",t.beginPath(),t.arc(0,0,70,0,Math.PI*2),t.fill(),t.strokeStyle="#fff5c0",t.lineWidth=6,t.stroke(),t.fillStyle="#fff8d4",t.font="900 58px Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("SOL",0,4),t.restore(),ze(i,1,1,!0)}function Av(){const i=Ce(384,256),t=i.getContext("2d");t.fillStyle="#181c1a",t.fillRect(0,0,384,256),t.fillStyle="rgba(255,255,255,0.04)";for(let e=0;e<40;e++)t.beginPath(),t.arc(Math.random()*384,Math.random()*256,15+Math.random()*30,0,Math.PI*2),t.fill();return t.strokeStyle="#6c4524",t.lineWidth=14,t.strokeRect(7,7,370,242),t.textAlign="center",t.fillStyle="#f8d36b",t.font='bold 26px "Comic Sans MS", cursive, sans-serif',t.fillText("~ ICE & FUEL SPECIALS ~",192,52),t.textAlign="left",t.fillStyle="#ebeae2",t.font='20px "Comic Sans MS", cursive, sans-serif',t.fillText("• HOT WINGS (12) ........ $12",36,98),t.fillText("• TOASTED RAVS .......... $8",36,132),t.fillText("• BUSCH LIGHT PINT ...... $3.50",36,166),t.fillText("• KIRKWOOD BURGER ....... $11",36,200),t.textAlign="center",t.fillStyle="#ff8b73",t.font="bold 17px sans-serif",t.fillText("LAST CALL 1:30 AM — SETTLE YOUR TAB!",192,232),ze(i,1,1,!0)}function Nh(i,t,e){const o=Math.sin(e*5.2)>-.15;if(t==="hockey"){const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1936"),a.addColorStop(.28,"#173466"),a.addColorStop(.32,"#e4eff8"),a.addColorStop(1,"#b6d3ec"),i.fillStyle=a,i.fillRect(0,0,384,216);for(let d=0;d<24;d++){const u=(d*17+8)%384,f=48+d*7%16;i.fillStyle=d%3===0?"rgba(255,212,72,0.45)":d%3===1?"rgba(255,255,255,0.3)":"rgba(40,120,255,0.4)",i.fillRect(u,f,4,4)}i.fillStyle="#e5b82e",i.fillRect(0,68,384,5),i.fillStyle="#ffffff",i.fillRect(0,62,384,6),i.strokeStyle="#c82828",i.lineWidth=4,i.beginPath(),i.moveTo(192,73),i.lineTo(192,216),i.stroke(),i.strokeStyle="#1a4ea8",i.lineWidth=4,i.beginPath(),i.moveTo(106,73),i.lineTo(106,216),i.moveTo(278,73),i.lineTo(278,216),i.stroke(),i.strokeStyle="rgba(26, 78, 168, 0.55)",i.lineWidth=2.5,i.beginPath(),i.ellipse(192,142,34,20,0,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(120, 190, 245, 0.7)",i.strokeStyle="#c82828",i.lineWidth=2,i.beginPath(),i.arc(28,142,18,-Math.PI/2,Math.PI/2),i.fill(),i.stroke(),i.beginPath(),i.arc(356,142,18,Math.PI/2,Math.PI*1.5),i.fill(),i.stroke();const r=192+Math.sin(e*1.55)*126+Math.cos(e*3.1)*18,l=142+Math.cos(e*2.15)*42;i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=2,i.beginPath(),i.moveTo(r-Math.cos(e*1.55)*18,l+Math.sin(e*2.15)*10),i.lineTo(r,l),i.stroke();for(let d=0;d<8;d++){const u=d<4,f=d%4,g=e*(.9+f*.22)+d*1.35,v=64+(f*84+Math.sin(g)*46+(u?0:28))%268,m=104+f*24+Math.cos(g*1.3)*14;i.fillStyle="rgba(20, 45, 80, 0.25)",i.beginPath(),i.ellipse(v,m+5,7,3,0,0,Math.PI*2),i.fill(),i.fillStyle=u?"#003087":"#d62828",i.beginPath(),i.arc(v,m,6.2,0,Math.PI*2),i.fill(),i.strokeStyle=u?"#fcb514":"#ffffff",i.lineWidth=1.8,i.stroke()}i.fillStyle="#111111",i.beginPath(),i.arc(r,l,3.2,0,Math.PI*2),i.fill(),i.fillStyle="rgba(8, 12, 22, 0.92)",i.fillRect(12,12,232,32),i.fillStyle="#003087",i.fillRect(12,12,6,32),i.fillStyle="#fcb514",i.font="bold 15px sans-serif",i.textAlign="left";const h=59-Math.floor(e)%60,c=`04:${h<10?"0":""}${h}`;i.fillText(`STL 4 - 2 CHI  3RD ${c}`,24,33),i.fillStyle="rgba(8, 12, 22, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}else{const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1428"),a.addColorStop(.36,"#183258"),a.addColorStop(.38,"#287535"),a.addColorStop(1,"#1a4f23"),i.fillStyle=a,i.fillRect(0,0,384,216);for(const c of[76,192,308]){const d=i.createRadialGradient(c,36,2,c,36,36);d.addColorStop(0,"rgba(255, 250, 220, 0.55)"),d.addColorStop(1,"rgba(255, 250, 220, 0)"),i.fillStyle=d,i.fillRect(c-36,0,72,72)}i.fillStyle="#15441e";for(let c=0;c<384;c+=36)i.fillRect(c,82,18,134);i.fillStyle="#0d2e17",i.fillRect(0,74,384,10),i.fillStyle="#f2c94c",i.fillRect(0,73,384,2),i.fillStyle="#b48752",i.beginPath(),i.moveTo(192,104),i.lineTo(274,152),i.lineTo(192,200),i.lineTo(110,152),i.closePath(),i.fill(),i.fillStyle="#256e32",i.beginPath(),i.moveTo(192,118),i.lineTo(250,152),i.lineTo(192,186),i.lineTo(134,152),i.closePath(),i.fill(),i.fillStyle="#b48752",i.beginPath(),i.arc(192,152,9,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff";for(const[c,d]of[[192,107],[268,152],[116,152],[192,196]])i.fillRect(c-3.5,d-3.5,7,7);const r=e%3.2,l=152+(r<.6?Math.sin(r*10)*2.5:0);i.fillStyle="#d62828",i.beginPath(),i.arc(192,l,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(182,196,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#1b4799";for(const[c,d,u]of[[126,126,0],[258,126,1.5],[192,92,2.4]])i.beginPath(),i.arc(c+Math.sin(e*1.4+u)*6,d,4.8,0,Math.PI*2),i.fill();if(r>=.6&&r<1.3){const d=152+(r-.6)/.7*44;i.fillStyle="#ffffff",i.beginPath(),i.arc(192,d,3.2,0,Math.PI*2),i.fill()}else if(r>=1.3&&r<2.4){const c=(r-1.3)/1.1,d=192+c*78,u=196-c*98-Math.sin(c*Math.PI)*24;i.strokeStyle="rgba(255,255,210,0.45)",i.lineWidth=2,i.beginPath(),i.moveTo(192,196),i.lineTo(d,u),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(d,u,3.5,0,Math.PI*2),i.fill();const f=192+c*74,g=196-c*44;i.fillStyle="#ff3b3b",i.beginPath(),i.arc(f,g,5,0,Math.PI*2),i.fill()}i.fillStyle="rgba(10, 10, 18, 0.92)",i.fillRect(12,12,240,32),i.fillStyle="#c81d25",i.fillRect(12,12,6,32),i.fillStyle="#ff6b6b",i.font="bold 15px sans-serif",i.textAlign="left",i.fillText("STL 6 - 3 CHC  BOT 8",24,33);const h=r>=1.8;i.fillStyle=h?"#ffd447":"#4a5568",i.fillRect(236,24,6,6),i.fillStyle="#ffd447",i.fillRect(228,17,6,6),i.fillStyle="#4a5568",i.fillRect(220,24,6,6),i.fillStyle="rgba(10, 10, 18, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}i.fillStyle="rgba(255,255,255,0.045)";for(let a=0;a<216;a+=4)i.fillRect(0,a,384,1)}function Oh(i="hockey"){const t=Ce(384,216),e=t.getContext("2d");Nh(e,i,0);const n=new ki(t);n.colorSpace=Ze,n.anisotropy=4,n.needsUpdate=!0;let s=-1;return{texture:n,update(o){o-s<.095||(s=o,Nh(e,i,o),n.needsUpdate=!0)}}}function Cv(){const i=Ce(128,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255, 226, 156, 0.55)"),e.addColorStop(.28,"rgba(255, 200, 108, 0.24)"),e.addColorStop(.7,"rgba(255, 178, 72, 0.07)"),e.addColorStop(1,"rgba(255, 165, 55, 0.0)"),t.fillStyle=e,t.fillRect(0,0,128,256);for(let s=0;s<6;s++){const o=14+s*20,a=t.createLinearGradient(0,0,0,220);a.addColorStop(0,"rgba(255, 240, 195, 0.16)"),a.addColorStop(1,"rgba(255, 220, 150, 0)"),t.fillStyle=a,t.fillRect(o,0,7,220)}const n=new ki(i);return n.colorSpace=Ze,n.needsUpdate=!0,n}function Pv(){const i=Ce(64,64),t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,30);e.addColorStop(0,"rgba(255, 250, 232, 1)"),e.addColorStop(.35,"rgba(255, 220, 145, 0.65)"),e.addColorStop(.75,"rgba(255, 185, 85, 0.16)"),e.addColorStop(1,"rgba(255, 165, 60, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new ki(i);return n.colorSpace=Ze,n.needsUpdate=!0,n}function Rv(){const i=Ce(384,160),t=i.getContext("2d");t.fillStyle="#12080a",t.fillRect(0,0,384,160);const e=t.createRadialGradient(192,80,16,192,80,185);return e.addColorStop(0,"rgba(255, 72, 36, 0.34)"),e.addColorStop(1,"rgba(20, 6, 8, 0.95)"),t.fillStyle=e,t.fillRect(0,0,384,160),t.strokeStyle="#ff3b2f",t.lineWidth=6,t.shadowColor="#ff3b2f",t.shadowBlur=18,t.strokeRect(12,12,360,136),t.strokeStyle="#ffb84d",t.lineWidth=2.5,t.shadowColor="#ffb84d",t.shadowBlur=10,t.strokeRect(22,22,340,116),t.textAlign="center",t.fillStyle="#fff5e6",t.strokeStyle="#ff3b2f",t.shadowColor="#ff4422",t.shadowBlur=22,t.font='900 54px Impact, "Arial Black", sans-serif',t.fillText("LAST CALL",192,92),t.lineWidth=2,t.strokeText("LAST CALL",192,92),t.shadowColor="#ffae38",t.shadowBlur=12,t.fillStyle="#ffd166",t.font="bold 17px sans-serif",t.fillText("1:30 AM · SETTLE YOUR TAB",192,124),ze(i,1,1,!0)}function Dr(i="cardinals"){const t=Ce(384,160),e=t.getContext("2d");e.clearRect(0,0,384,160);const n={cardinals:{main:"#b81d24",stripe:"#f7f3e8",accent:"#f2c138",title:"ST. LOUIS",sub:"BASEBALL · STL"},blues:{main:"#003580",stripe:"#fcb514",accent:"#ffffff",title:"ST. LOUIS",sub:"HOCKEY · BLUES"},kirkwood:{main:"#1e4d4f",stripe:"#f2b84b",accent:"#fff4d6",title:"KIRKWOOD",sub:"ICE & FUEL CO."}},s=n[i]||n.cardinals;e.save(),e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.fillStyle=s.main,e.fill(),e.clip(),e.fillStyle=s.stripe,e.fillRect(18,14,24,132),e.fillStyle="rgba(255,255,255,0.06)";for(let a=0;a<160;a+=4)e.fillRect(0,a,384,1);e.strokeStyle=s.stripe,e.lineWidth=7,e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.stroke(),e.textAlign="left",e.fillStyle=s.accent,e.font='900 34px Impact, "Arial Black", sans-serif',e.fillText(s.title,54,82),e.fillStyle=s.stripe,e.font="bold 16px sans-serif",e.fillText(s.sub,56,106),e.restore(),e.fillStyle=s.stripe,e.fillRect(6,26,12,8),e.fillRect(6,126,12,8);const o=new ki(t);return o.colorSpace=Ze,o.anisotropy=4,o.needsUpdate=!0,o}function Lv(i="busch"){const t=Ce(256,320),e=t.getContext("2d");if(e.fillStyle="#2d1a0f",e.fillRect(0,0,256,320),e.strokeStyle="#6e4526",e.lineWidth=4,e.strokeRect(10,10,236,300),e.fillStyle="#e7ddc8",e.fillRect(18,18,220,284),i==="busch"){const n=e.createLinearGradient(0,30,0,210);n.addColorStop(0,"#101d3b"),n.addColorStop(1,"#4a2335"),e.fillStyle=n,e.fillRect(30,32,196,200),e.strokeStyle="#e8edf5",e.lineWidth=7,e.beginPath(),e.moveTo(86,174),e.quadraticCurveTo(128,36,170,174),e.stroke(),e.fillStyle="#246b34",e.fillRect(30,174,196,58),e.fillStyle="#c81d25",e.fillRect(30,232,196,54),e.fillStyle="#fff8e6",e.textAlign="center",e.font="900 22px Impact, sans-serif",e.fillText("ST. LOUIS NIGHTS",128,258),e.font="bold 12px sans-serif",e.fillStyle="#ffd166",e.fillText("WORLD CHAMPS MEMORABILIA",128,276)}else if(i==="kirkwood_train"){e.fillStyle="#b99d7a",e.fillRect(30,32,196,200),e.fillStyle="#6b4f35",e.fillRect(30,152,196,80),e.fillStyle="#473321",e.beginPath(),e.moveTo(46,152),e.lineTo(128,92),e.lineTo(210,152),e.closePath(),e.fill(),e.fillRect(66,134,124,58),e.fillStyle="#f2cb77";for(const n of[82,114,146])e.fillRect(n,150,16,22);e.fillStyle="#2c1e14",e.textAlign="center",e.font="bold 17px Georgia, serif",e.fillText("KIRKWOOD, MO",128,258),e.font="italic 13px Georgia, serif",e.fillText("215 N. Kirkwood Rd · Est. 1995",128,278)}else i==="hockey_jersey"?(e.fillStyle="#121822",e.fillRect(28,30,200,260),e.fillStyle="#003580",e.fillRect(66,62,124,178),e.fillRect(42,62,32,92),e.fillRect(182,62,32,92),e.fillStyle="#fcb514",e.fillRect(66,212,124,14),e.fillStyle="#ffffff",e.fillRect(66,226,124,8),e.fillStyle="#fcb514",e.strokeStyle="#ffffff",e.lineWidth=3,e.textAlign="center",e.font="900 68px Impact, sans-serif",e.fillText("91",128,166),e.strokeText("91",128,166),e.fillStyle="#d4af37",e.fillRect(76,254,104,22),e.fillStyle="#1a140d",e.font="bold 11px sans-serif",e.fillText("STL BLUES LEGEND",128,269)):(e.fillStyle="#261812",e.fillRect(30,32,196,254),e.strokeStyle="#e6a838",e.lineWidth=3,e.strokeRect(38,40,180,238),e.textAlign="center",e.fillStyle="#f2c14e",e.font="900 28px Impact, sans-serif",e.fillText("COLD BEER",128,92),e.fillStyle="#e85d35",e.font="900 32px Impact, sans-serif",e.fillText("HOT WINGS",128,134),e.fillStyle="#f4b63c",e.fillRect(102,158,52,62),e.fillStyle="#fff8e6",e.fillRect(98,148,60,16),e.fillStyle="#d9ccb2",e.font="bold 13px sans-serif",e.fillText("KIRKWOOD ICE & FUEL",128,258));return ze(t,1,1,!0)}function Iv(){const i=Ce(128,128),t=i.getContext("2d");return t.fillStyle="#e4d5b7",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#9e2a2e",t.lineWidth=6,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#1e4d4f",t.lineWidth=2,t.beginPath(),t.arc(64,64,42,0,Math.PI*2),t.stroke(),t.textAlign="center",t.fillStyle="#2b1e16",t.font="900 18px Impact, sans-serif",t.fillText("ICE & FUEL",64,60),t.font="bold 11px sans-serif",t.fillStyle="#7d1e22",t.fillText("KIRKWOOD",64,78),ze(i,1,1,!0)}function Dv(){const i=Ce(128,128),t=i.getContext("2d");t.fillStyle="#faf5ea",t.fillRect(0,0,128,128),t.fillStyle="#cc2c2c";const e=16;for(let n=0;n<128;n+=e)for(let s=0;s<128;s+=e)(s+n)/e%2===0&&t.fillRect(s,n,e,e);return ze(i,2,2,!0)}function Uv(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#111",t.beginPath(),t.arc(128,128,126,0,Math.PI*2),t.fill();const e=20;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,o=(n+1)/e*Math.PI*2;t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,104,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,94,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,64,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,56,s,o),t.closePath(),t.fill()}return t.fillStyle="#1b7a38",t.beginPath(),t.arc(128,128,16,0,Math.PI*2),t.fill(),t.fillStyle="#cc2b24",t.beginPath(),t.arc(128,128,7,0,Math.PI*2),t.fill(),ze(i,1,1,!0)}function Bv(i="#566847",t="#2e3a26",e="#7a8c67"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.fillStyle=t,s.globalAlpha=.45;for(let o=0;o<256;o+=48)s.fillRect(o,0,14,256),s.fillRect(0,o,256,14);s.fillStyle=e,s.globalAlpha=.42;for(let o=20;o<256;o+=48)s.fillRect(o,0,3,256),s.fillRect(0,o,256,3);s.globalAlpha=1,s.fillStyle="rgba(0,0,0,0.06)";for(let o=0;o<256;o+=4)s.fillRect(0,o,256,1);return ze(n,2,2,!0)}function Nv(i="#f2f0ea",t="WISCONSIN",e="#b31b24"){const n=Ce(512,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,256),s.fillStyle="rgba(0,0,0,0.035)";for(let a=0;a<256;a+=4)s.fillRect(0,a,512,1);const o=a=>{s.save(),s.translate(a,118),s.fillStyle=e,s.font='900 38px Impact, "Arial Black", sans-serif',s.textAlign="center",s.textBaseline="middle";const r=t.split(""),l=.085,h=(r.length-1)/2;r.forEach((c,d)=>{const u=d-h,f=u*l,g=u*21,v=u*u*1.45;s.save(),s.translate(g,v),s.rotate(f),s.fillText(c,0,0),s.restore()}),s.restore()};return o(0),o(512),ze(n,1,1,!0)}function Ov(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#18191d",t.fillRect(0,0,512,256);const e=n=>{t.save(),t.beginPath(),t.rect(n-56,52,112,146),t.clip();const s=t.createRadialGradient(n,112,8,n,112,88);s.addColorStop(0,"#ffe85c"),s.addColorStop(.45,"#8ee036"),s.addColorStop(.8,"#e86f2c"),s.addColorStop(1,"#542640"),t.fillStyle=s,t.fillRect(n-56,52,112,146);const o=["#fff480","#7dff40","#ff6e3a","#ff5cc8"];for(let a=0;a<16;a++){const r=a/16*Math.PI*2;t.strokeStyle=o[a%o.length],t.lineWidth=4,t.beginPath(),t.moveTo(n,112),t.lineTo(n+Math.cos(r)*95,112+Math.sin(r)*95),t.stroke()}t.fillStyle="#334d6e",t.beginPath(),t.arc(n,110,17,0,Math.PI*2),t.fill(),t.fillStyle="#7e9bb0",t.beginPath(),t.ellipse(n-4,152,34,28,-.2,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowColor="rgba(0,0,0,0.85)",t.shadowBlur=6,t.font="italic bold 26px Georgia, serif",t.textAlign="center",t.fillText("Yasss",n,185),t.restore()};return e(0),e(512),ze(i,1,1,!0)}function kv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#758291",t.fillRect(0,0,512,256);for(let n=0;n<600;n++)t.fillStyle=n%2===0?"rgba(255,255,255,0.08)":"rgba(20,28,38,0.08)",t.fillRect(n*73%512,n*41%256,3,2);const e=n=>{t.save(),t.fillStyle="#24354f",t.beginPath(),t.ellipse(n,128,74,46,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.22)",t.lineWidth=2,t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(n-28,120),t.quadraticCurveTo(n-6,134,n+34,102),t.quadraticCurveTo(n-2,122,n-22,113),t.closePath(),t.fill(),t.fillStyle="#eef3fa",t.font="900 18px sans-serif",t.textAlign="center",t.fillText("T  O  U  R",n,154),t.restore()};return e(0),e(512),ze(i,1,1,!0)}function Fv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#003594",t.fillRect(0,0,512,256),t.fillStyle="rgba(0, 20, 65, 0.25)";for(let n=0;n<256;n+=6)for(let s=n%12===0?0:3;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#ffd100",t.fillRect(0,0,512,16),t.fillStyle="#ffffff",t.fillRect(0,16,512,5),t.fillStyle="#ffd100",t.fillRect(114,22,26,234),t.fillRect(372,22,26,234),t.fillStyle="#ffffff",t.fillRect(110,22,4,234),t.fillRect(140,22,4,234),t.fillRect(368,22,4,234),t.fillRect(398,22,4,234);const e=(n,s=!0)=>{t.save(),t.textAlign="center",s&&(t.fillStyle="#ffd100",t.font="900 22px Impact, sans-serif",t.fillText("RAMS",n,62)),t.font='900 94px Impact, "Arial Black", sans-serif',t.lineWidth=7,t.strokeStyle="#ffd100",t.strokeText("28",n,168),t.fillStyle="#ffffff",t.fillText("28",n,168),t.restore()};return e(0,!0),e(512,!0),e(256,!1),ze(i,1,1,!0)}function zv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#6c747c",t.fillRect(0,0,512,256),t.fillStyle="rgba(255, 255, 255, 0.06)";for(let n=0;n<256;n+=4)for(let s=n%8===0?0:2;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#484f57",t.fillRect(0,0,512,16),t.fillStyle="#25282c",t.fillRect(0,16,4,92),t.fillRect(508,16,4,92);const e=(n,s)=>{t.fillStyle="#1d2025",t.fillRect(n,0,54,244),t.fillStyle="#2b2f36",t.fillRect(n+6,86,42,92),t.strokeStyle="#9aa4b0",t.lineWidth=2,t.strokeRect(n+8,92,38,78),s&&(t.fillStyle="#eef2f6",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("SALOMON",n+27,64))};return e(24,!1),e(434,!0),t.fillStyle="#252930",t.fillRect(0,96,26,6),t.fillRect(486,96,26,6),t.fillRect(0,146,26,6),t.fillRect(486,146,26,6),t.fillStyle="#1d2025",t.fillRect(192,16,128,220),t.fillStyle="#2d323a",t.fillRect(204,34,104,174),t.strokeStyle="#9aa4b0",t.lineWidth=2.5,t.beginPath(),t.moveTo(212,54),t.lineTo(300,104),t.lineTo(212,154),t.lineTo(300,194),t.stroke(),ze(i,1,1,!0)}function Hv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#38414d",t.fillRect(0,0,512,256),t.fillStyle="rgba(255, 255, 255, 0.05)";for(let n=0;n<256;n+=4)for(let s=n%8===0?0:2;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#252c36",t.fillRect(0,0,512,18);const e=n=>{t.save(),t.beginPath(),t.moveTo(n-46,0),t.lineTo(n+46,0),t.lineTo(n,88),t.closePath(),t.save(),t.clip(),t.fillStyle="#f8f5ef",t.fillRect(n-50,0,100,92),t.fillStyle="#e88b2e";for(let a=-52;a<=52;a+=11)t.fillRect(n+a,0,4.5,92);t.restore(),t.strokeStyle="#1f252e",t.lineWidth=5,t.beginPath(),t.moveTo(n-46,0),t.lineTo(n,88),t.lineTo(n+46,0),t.stroke(),t.fillStyle="#1f252e",t.fillRect(n-3,84,6,48),t.fillStyle="#111317",t.beginPath(),t.roundRect(n-16,74,24,34,6),t.fill(),t.beginPath(),t.roundRect(n-14,114,22,32,6),t.fill(),t.fillStyle="#2b323d",t.beginPath(),t.roundRect(n-12,79,16,24,4),t.fill(),t.beginPath(),t.roundRect(n-10,119,14,22,4),t.fill(),t.fillStyle="#111317",t.fillRect(n-8,106,8,10),t.fillRect(n+4,72,6,76);const s=n+62,o=104;t.fillStyle="#1e2736",t.strokeStyle="#eef2f6",t.lineWidth=3,t.beginPath(),t.moveTo(s-16,o-18),t.lineTo(s+16,o-18),t.lineTo(s+14,o+6),t.lineTo(s,o+20),t.lineTo(s-14,o+6),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("1897",s,o+3),t.restore()};return e(0),e(512),ze(i,1,1,!0)}function Gv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#18243d",t.fillRect(0,0,512,256),t.fillStyle="#10182b",t.fillRect(0,0,512,22),t.fillRect(0,232,512,24);const e=n=>{t.save(),t.fillStyle="#0c0e14",t.beginPath(),t.moveTo(n-12,16),t.lineTo(n+12,16),t.lineTo(n+16,178),t.lineTo(n,204),t.lineTo(n-16,178),t.closePath(),t.fill(),t.fillStyle="#d4dbe4",t.fillRect(n-14,118,28,5),t.strokeStyle="#2c3d63",t.lineWidth=3,t.strokeRect(n-84,88,52,54),t.strokeRect(n+32,88,52,54);const s=n+58,o=66;t.fillStyle="#ffd24c",t.strokeStyle="#9c6e14",t.lineWidth=2.5,t.beginPath(),t.moveTo(s-16,o-14),t.lineTo(s+16,o-14),t.lineTo(s+14,o+6),t.lineTo(s,o+18),t.lineTo(s-14,o+6),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#ffd24c",t.fillRect(n-76,72,36,10),t.restore()};return e(0),e(512),t.textAlign="center",t.fillStyle="#ffd24c",t.font="900 22px Impact, sans-serif",t.fillText("KIRKWOOD",256,98),t.font="900 32px Impact, sans-serif",t.fillText("POLICE",256,134),ze(i,1,1,!0)}function Vv(){const i=Ce(512,512),t=i.getContext("2d");t.fillStyle="#7a2520",t.fillRect(0,0,512,512);const e=32;for(let n=0;n<16;n++){const s=n*e,o=n%3===0?10:n%3===1?-8:3;t.fillStyle=`rgb(${128+o}, ${40+Math.round(o*.4)}, ${34+Math.round(o*.3)})`,t.fillRect(0,s+1,512,e-2),t.strokeStyle="rgba(42, 10, 8, 0.24)",t.lineWidth=1.5;for(let r=0;r<4;r++)t.beginPath(),t.moveTo(0,s+6+r*7),t.lineTo(512,s+6+r*7+(r%2===0?2:-2)),t.stroke();t.fillStyle="#2e0d0a",t.fillRect(0,s,512,2);const a=n*137%440+36;t.fillStyle="#3a1410",t.fillRect(a,s,2,e)}return ze(i,4,3,!0)}function Xd(i="red"){const t=Ce(512,512),e=t.getContext("2d");e.fillStyle="#8b8175",e.fillRect(0,0,512,512);const n=64,s=28,o=i==="red"?["#8e3226","#7b2920","#9c3c2e","#6f261e","#863529"]:["#7d3d2b","#6d3324","#8b4733","#5f2d21","#783b2a"];for(let a=0;a<19;a++){const r=a%2*(n/2);for(let l=-1;l<9;l++){const h=l*n+r,c=a*s;e.fillStyle=o[(a*5+l*3+20)%o.length],e.fillRect(h+3,c+3,n-5,s-5),e.fillStyle="rgba(255, 220, 195, 0.08)",e.fillRect(h+3,c+3,n-5,4),e.fillStyle="rgba(18, 8, 6, 0.16)",e.fillRect(h+3,c+s-6,n-5,4)}}return ze(t,3,2,!0)}function Wv(){const i=Ce(512,512),t=i.getContext("2d");t.fillStyle="#8c8a84",t.fillRect(0,0,512,512);for(let e=0;e<1400;e++){const n=(e*73+e%13*29)%512,s=(e*113+e%17*19)%512;t.fillStyle=e%2===0?"rgba(255,255,255,0.06)":"rgba(30,28,25,0.08)",t.fillRect(n,s,3,3)}t.strokeStyle="rgba(42, 40, 36, 0.55)",t.lineWidth=4;for(let e=0;e<=512;e+=128)t.beginPath(),t.moveTo(e,0),t.lineTo(e,512),t.stroke(),t.beginPath(),t.moveTo(0,e),t.lineTo(512,e),t.stroke();return ze(i,5,2,!0)}function Xv(){const i=Ce(256,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#c8e4f5"),e.addColorStop(.35,"#8ac6eb"),e.addColorStop(.65,"#3b88c9"),e.addColorStop(1,"#1c4d8c"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#eaf6ff",t.beginPath(),t.moveTo(0,145),t.lineTo(48,86),t.lineTo(95,128),t.lineTo(148,72),t.lineTo(205,124),t.lineTo(256,92),t.lineTo(256,150),t.lineTo(0,150),t.closePath(),t.fill(),t.fillStyle="#0e2b59",t.fillRect(0,118,256,68),t.textAlign="center",t.fillStyle="#ffffff",t.font="900 38px Impact, sans-serif",t.fillText("BUSCH",128,154),t.fillStyle="#a8dcff",t.font="bold 18px sans-serif",t.fillText("L I G H T",128,178),ze(i,1,1,!0)}function qv(i="#3a1b2c",t="#d6b8c4",e="#70344e"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256);for(let o=0;o<420;o++){const a=(o*53+o%7*19)%256,r=(o*97+o%11*13)%256;s.fillStyle=o%3===0?t:e,s.globalAlpha=o%3===0?.65:.45,s.beginPath(),s.arc(a,r,o%4===0?2.1:1.3,0,Math.PI*2),s.fill()}return s.globalAlpha=1,ze(n,2,2,!0)}function Yv(i,t){const e=Ce(256,256),n=e.getContext("2d"),s=new ki(e);if(s.colorSpace=Ze,(()=>{const a=i.gender==="female",r=i.role==="enemy";n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256),n.fillStyle=a?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.14)",n.beginPath(),n.arc(82,144,22,0,Math.PI*2),n.arc(174,144,22,0,Math.PI*2),n.fill(),i.elderly&&(n.strokeStyle="rgba(110, 68, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(86,56),n.quadraticCurveTo(128,50,170,56),n.moveTo(92,70),n.quadraticCurveTo(128,65,164,70),n.moveTo(92,152),n.quadraticCurveTo(84,178,94,196),n.moveTo(164,152),n.quadraticCurveTo(172,178,162,196),n.stroke()),n.strokeStyle=i.hairColor||"#2a1f1a",n.lineWidth=a?5:8,n.lineCap="round",n.beginPath(),a?(n.moveTo(64,96),n.quadraticCurveTo(86,86,110,95),n.moveTo(192,96),n.quadraticCurveTo(170,86,146,95)):(n.moveTo(64,r?92:96),n.lineTo(108,r?102:94),n.moveTo(192,r?92:96),n.lineTo(148,r?102:94)),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(88,118,15,a?11:10,0,0,Math.PI*2),n.ellipse(168,118,15,a?11:10,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(a?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(88,118,7.6,0,Math.PI*2),n.arc(168,118,7.6,0,Math.PI*2),n.fill(),n.fillStyle="#111318",n.beginPath(),n.arc(88,118,3.8,0,Math.PI*2),n.arc(168,118,3.8,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(91,115,2.3,0,Math.PI*2),n.arc(171,115,2.3,0,Math.PI*2),n.fill(),a&&(n.strokeStyle="#1c120d",n.lineWidth=3.5,n.beginPath(),n.arc(88,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke(),n.beginPath(),n.arc(168,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke()),n.strokeStyle="rgba(90, 50, 30, 0.35)",n.lineWidth=3.5,n.beginPath(),n.moveTo(128,118),n.lineTo(123,146),n.lineTo(134,148),n.stroke(),i.beard&&!a?(n.fillStyle=i.beardColor||i.hairColor||"#2a1f1a",n.globalAlpha=.85,n.beginPath(),n.moveTo(56,154),n.quadraticCurveTo(64,232,128,236),n.quadraticCurveTo(192,232,200,154),n.quadraticCurveTo(165,168,128,164),n.quadraticCurveTo(91,168,56,154),n.fill(),n.globalAlpha=1):i.chinstrap&&!a?(n.strokeStyle=i.beardColor||i.hairColor||"#1e1916",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(58,142),n.quadraticCurveTo(68,220,128,224),n.quadraticCurveTo(188,220,198,142),n.stroke()):i.stubble&&!a&&(n.fillStyle=i.beardColor||i.hairColor||"#33251c",n.globalAlpha=.28,n.beginPath(),n.moveTo(64,156),n.quadraticCurveTo(72,224,128,228),n.quadraticCurveTo(184,224,192,156),n.quadraticCurveTo(158,170,128,166),n.quadraticCurveTo(98,170,64,156),n.fill(),n.globalAlpha=1),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=4,n.beginPath(),n.moveTo(98,174),n.lineTo(158,174),n.quadraticCurveTo(154,198,128,200),n.quadraticCurveTo(102,198,98,174),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=a?"#b3434a":i.beard?"#e0b09a":"#5e2c24",n.lineWidth=a?7:6,n.beginPath(),r?(n.moveTo(100,184),n.quadraticCurveTo(128,174,156,186)):a?(n.moveTo(104,178),n.quadraticCurveTo(128,194,152,178)):(n.moveTo(102,180),n.quadraticCurveTo(128,192,154,178)),n.stroke()),i.glasses&&(n.strokeStyle="#18181b",n.lineWidth=5,n.strokeRect(64,102,48,32),n.strokeRect(144,102,48,32),n.beginPath(),n.moveTo(112,116),n.lineTo(144,116),n.stroke()),s.needsUpdate=!0})(),i.photoUrl){const a=new Image;a.crossOrigin="anonymous",a.onload=()=>{n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256);const r=Math.min(a.width,a.height),l=r*.84,h=r*.9,c=(a.width-l)*.5,d=(a.height-h)*.56,u=Ce(256,256),f=u.getContext("2d");f.drawImage(a,c,d,l,h,8,6,240,244),f.globalCompositeOperation="destination-in";const g=f.createRadialGradient(128,126,70,128,128,120);g.addColorStop(0,"rgba(0,0,0,1)"),g.addColorStop(.74,"rgba(0,0,0,1)"),g.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=g,f.fillRect(0,0,256,256),n.drawImage(u,0,0),s.needsUpdate=!0},a.src=i.photoUrl}return s}function Kv(i){const t=new Rt;i.add(t);const e=15,n=8.8,s=4.2,o=bv(),a=Sv(),r=Uh("#7d1e22","#9e2a2e"),l=Uh("#24474e","#315c66"),h=wv(),c=Tv(),d=Bh(!0),u=Bh(!1),f=new it({color:3875347,roughness:.62,metalness:.08}),g=new it({color:8868391,roughness:.55,metalness:.05}),v=new it({color:14212838,roughness:.16,metalness:.92}),m=new it({color:14066756,roughness:.28,metalness:.85}),p=new it({color:6952219,roughness:.36,metalness:.05}),y=new it({color:1711136,roughness:.45,metalness:.65}),E=new C(new ue(e,n),new it({map:o.map,roughnessMap:o.roughnessMap,bumpMap:o.roughnessMap,bumpScale:.028,roughness:.56,metalness:.16}));E.rotation.x=-Math.PI/2,E.receiveShadow=!0,t.add(E);const M=new it({color:3875858,roughness:.06,metalness:.28,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),D=new hs(1,20);[{x:-3.2,z:-.35,sx:1.35,sz:.75,rot:.2},{x:-.8,z:.65,sx:1.15,sz:.68,rot:-.4},{x:2.4,z:-.6,sx:1.45,sz:.85,rot:.55},{x:4.1,z:2.35,sx:.95,sz:.62,rot:-.25}].forEach(B=>{const et=new C(D,M);et.rotation.x=-Math.PI/2,et.rotation.z=B.rot,et.scale.set(B.sx,B.sz,1),et.position.set(B.x,.005,B.z),et.receiveShadow=!0,t.add(et)});const R=new C(new ue(e,n),new it({map:h,roughness:.9,metalness:.05}));R.rotation.x=Math.PI/2,R.position.y=s,t.add(R);const I=new it({map:l,roughness:.82}),O=new it({map:r,roughness:.82}),A=new it({map:a,roughness:.65}),b=new C(new ue(8.7,s),I);b.position.set(-3.15,s/2,-n/2),b.receiveShadow=!0,t.add(b);const N=new C(new ue(6.3,s-1.15),O);N.position.set(4.35,1.15+(s-1.15)/2,-n/2),N.receiveShadow=!0,t.add(N);const k=new C(new ue(6.3,1.15),A);k.position.set(4.35,1.15/2,-n/2+.01),k.receiveShadow=!0,t.add(k);const G=new C(new Et(.24,s,.28),g);G.position.set(1.2,s/2,-n/2+.14),G.castShadow=!0,t.add(G);const H=new C(new ue(n,s-1.15),O);H.rotation.y=-Math.PI/2,H.position.set(e/2,1.15+(s-1.15)/2,0),H.receiveShadow=!0,t.add(H);const K=new C(new ue(n,1.15),A);K.rotation.y=-Math.PI/2,K.position.set(e/2-.01,1.15/2,0),K.receiveShadow=!0,t.add(K);const q=new C(new ue(n,s),I);q.rotation.y=Math.PI/2,q.position.set(-e/2,s/2,0),q.receiveShadow=!0,t.add(q);const st=new C(new Et(.14,2.1,2.4),f);st.position.set(-e/2+.06,1.9,2.4),t.add(st);const tt=new C(new ue(2.15,1.85),new it({color:1451066,emissive:2374494,emissiveIntensity:.7,roughness:.15}));tt.rotation.y=Math.PI/2,tt.position.set(-e/2+.14,1.9,2.4),t.add(tt);const vt=new Rt;t.add(vt);const Ct=7.4,Ut=-2.9,Dt=-1.95,me=new C(new Et(Ct,1.06,.72),f);me.position.set(Ut,.53,Dt),me.castShadow=!0,me.receiveShadow=!0,vt.add(me);for(let B=0;B<6;B++){const et=Ut-Ct/2+.65+B*1.22,xt=new C(new Et(1.02,.76,.04),g);xt.position.set(et,.52,Dt+.37),vt.add(xt)}const ot=new C(new Et(Ct+.24,.09,.96),new us({map:c,bumpMap:c,bumpScale:.012,roughness:.18,metalness:.06,clearcoat:.92,clearcoatRoughness:.14}));ot.position.set(Ut,1.1,Dt+.06),ot.castShadow=!0,ot.receiveShadow=!0,vt.add(ot);const Mt=new C(new Et(Ct+.1,.028,.03),new be({color:16757575}));Mt.position.set(Ut,1.035,Dt+.41),vt.add(Mt);const Ft=new $e(2672895,3.4,7.8,1.5);Ft.position.set(-2.9,2.55,-2.95),vt.add(Ft);const wt=new C(new Tt(.025,.025,Ct,12),m);wt.rotation.z=Math.PI/2,wt.position.set(Ut,.18,Dt+.48),vt.add(wt),[-4.3,-1.55].forEach(B=>{const et=new Rt;et.position.set(B,1.15,Dt-.18);const xt=new C(new Tt(.06,.08,.44,14),v);xt.position.y=.22,et.add(xt);const pt=new C(new Et(.54,.1,.1),v);pt.position.y=.44,et.add(pt);const _t=[13908012,15908396,2516408,2853454];for(let St=0;St<4;St++){const Lt=-.2+St*.135,j=new C(new Tt(.015,.015,.09,8),v);j.rotation.x=Math.PI/2.6,j.position.set(Lt,.42,.08),et.add(j);const zt=new C(new Tt(.018,.012,.18,8),new it({color:_t[St],roughness:.3}));zt.rotation.x=-.25,zt.position.set(Lt,.56,.06),et.add(zt)}vt.add(et)});const fe=new C(new Et(7.6,.96,.68),g);fe.position.set(-3,.48,-4.02),fe.receiveShadow=!0,vt.add(fe);const te=new C(new Et(7.6,2,.22),f);te.position.set(-3,1.96,-4.26),vt.add(te);const Pe=[14256683,3902538,13186347,5022681,15454584,9190300,15262936],Se=new Tt(.032,.038,.24,8),re=Pe.map(B=>new it({color:B,emissive:B,emissiveIntensity:.16,roughness:.14,metalness:.12})),F=new Et(7.2,.04,.24);for(let B=0;B<3;B++){const et=1.18+B*.34,xt=new C(F,g);xt.position.set(-3,et,-4.12),vt.add(xt);for(let pt=0;pt<22;pt++){const _t=-6.2+pt*.3+B%2*.08;if(B===2&&_t>-4.6&&_t<-1.4)continue;const St=re[(pt*3+B*5)%re.length],Lt=new C(Se,St);Lt.position.set(_t,et+.14,-4.1),vt.add(Lt)}}const oe=new Nd().load("./ice-and-fuel-logo.jpg");oe.colorSpace=Ze,oe.anisotropy=8;const Yt=new C(new Et(2.95,1.9,.08),new it({color:461069,roughness:.25,metalness:.3}));Yt.position.set(-2.95,2.52,-4.16),vt.add(Yt);const Wt=new C(new ue(2.8,1.85),new it({map:oe,emissiveMap:oe,emissive:new ce(13629183),emissiveIntensity:1.45,roughness:.15}));Wt.position.set(-2.95,2.52,-4.11),vt.add(Wt);const ee=new $e(4638975,2.6,6.2,1.6);ee.position.set(-2.95,2.5,-3.55),vt.add(ee);const Xt=new C(new ue(1.75,1.25),new it({map:oe,emissiveMap:oe,emissive:new ce(13629183),emissiveIntensity:1.5,roughness:.15}));Xt.rotation.y=Math.PI/2,Xt.position.set(-e/2+.17,1.95,2.4),t.add(Xt);const P=new C(new Et(7.8,.24,.24),f);P.position.set(-2.9,3.25,Dt+.15),vt.add(P);const S=[],$=[16728128,4368639,4581482,16765503,16736968],ht=new ve(.036,7,7);for(let B=0;B<28;B++){const et=B/27,xt=-6.6+et*7.4,pt=Math.sin(et*6*Math.PI)*.09,_t=$[B%$.length],St=new C(ht,new it({color:_t,emissive:_t,emissiveIntensity:2.2}));St.position.set(xt,3.12-Math.abs(pt),Dt+.28),vt.add(St),S.push({mesh:St,phase:B*.65})}const gt=Cv(),lt=Pv(),Kt=new Tt(.012,.012,1.35,6),At=new ve(.24,16,12,0,Math.PI*2,0,Math.PI*.62),L=new Tt(.21,1.18,2.25,18,1,!0),rt=[];[-5.7,-3.9,-2.1,-.3].forEach(B=>{const et=new C(Kt,y);et.position.set(B,s-.68,Dt+.08),t.add(et);const xt=new C(At,new it({color:16766062,emissive:16758840,emissiveIntensity:1.55,roughness:.28,side:qe}));xt.position.set(B,2.75,Dt+.08),t.add(xt);const pt=new be({map:gt,color:16764784,transparent:!0,opacity:.24,blending:rs,depthWrite:!1,side:qe}),_t=new C(L,pt);_t.position.set(B,1.58,Dt+.08),t.add(_t);const St=new $e(16758861,4.4,7.5,1.7);St.position.set(B,2.55,Dt+.15),t.add(St),rt.push({light:St,baseIntensity:4.4,dome:xt,hazeMat:pt})});const U=120,X=new Float32Array(U*3),nt=new Float32Array(U*3),dt=new Float32Array(U*3),Pt=new ce;for(let B=0;B<U;B++){const et=(Math.random()-.5)*13.6,xt=.45+Math.random()*3.1,pt=-3.6+Math.random()*7.2;X[B*3]=et,X[B*3+1]=xt,X[B*3+2]=pt,dt[B*3]=Math.random()*Math.PI*2,dt[B*3+1]=.055+Math.random()*.09,dt[B*3+2]=et,et>-4.6&&et<-1.2&&pt<-2.2&&Math.random()<.45?Pt.setHex(10281727):Pt.setHSL(.095+Math.random()*.035,.88,.68+Math.random()*.18),nt[B*3]=Pt.r,nt[B*3+1]=Pt.g,nt[B*3+2]=Pt.b}const bt=new ln;bt.setAttribute("position",new Pn(X,3)),bt.setAttribute("color",new Pn(nt,3));const Ht=new Da({size:.095,map:lt,vertexColors:!0,transparent:!0,opacity:.55,blending:rs,depthWrite:!1,sizeAttenuation:!0}),z=new kl(bt,Ht);t.add(z);const ct=[];[-5.8,-4.6,-3.3,-2.1,-.7,.3].forEach((B,et)=>{const xt=new Rt;xt.position.set(B,0,Dt+.92);const pt=new C(new Tt(.05,.24,.68,12),y);pt.position.y=.34,xt.add(pt);const _t=new C(new xi(.18,.015,8,16),v);_t.rotation.x=Math.PI/2,_t.position.y=.24,xt.add(_t);const St=new C(new Tt(.22,.21,.09,14),p);St.position.y=.72,St.castShadow=!0,xt.add(St),t.add(xt),ct.push({mesh:xt,originPos:xt.position.clone(),originRot:xt.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.32,mass:1.6,kind:"furniture",floorY:0})});const ut=new it({color:16037436,emissive:7029504,emissiveIntensity:.22,roughness:.12,metalness:.1}),kt=new it({color:16775398,roughness:.85}),Ot=new Tt(.052,.038,.18,10),he=new Tt(.054,.052,.035,10),Oe=new Tt(.036,.036,.17,10),Je=new Tt(.014,.034,.11,8),Ee=new Tt(.0375,.0375,.072,10),fn=new Tt(.016,.016,.014,8),Rn=new it({color:9391384,emissive:4530693,emissiveIntensity:.35,roughness:.14,metalness:.18}),Fi=new it({color:2521658,emissive:998170,emissiveIntensity:.35,roughness:.14,metalness:.18}),Si=new it({color:16183003,roughness:.72}),Nn=new it({color:14264376,roughness:.28,metalness:.78});function zi(B,et,xt,pt=!1){const _t=new Rt;_t.position.set(B,et,xt);const St=pt?Fi:Rn,Lt=new C(Oe,St);Lt.position.y=.085,Lt.castShadow=!0,_t.add(Lt);const j=new C(Je,St);j.position.y=.215,_t.add(j);const zt=new C(Ee,Si);zt.position.y=.09,_t.add(zt);const se=new C(fn,Nn);return se.position.y=.275,_t.add(se),t.add(_t),ct.push({mesh:_t,originPos:_t.position.clone(),originRot:_t.rotation.clone(),vel:new T,angVel:new T,knocked:!1,shattered:!1,radius:.16,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:pt?3717206:13204264,floorY:.08}),_t}[[-4.85,1.15,Dt+.34,!1],[-3.15,1.15,Dt+.36,!0],[-1.75,1.15,Dt+.32,!1],[-.25,1.15,Dt+.34,!0],[4.42,.79,-2.92,!1],[3.88,.79,-3.12,!0],[4.35,.79,1.32,!1],[5.05,.79,1.05,!0]].forEach(([B,et,xt,pt])=>zi(B,et,xt,pt));const ms=Iv(),Hi=new Tt(.068,.068,.008,12),oi=new it({map:ms,roughness:.85}),Gi=Dv(),ai=new it({color:12066338,roughness:.48}),wi=new it({map:Gi,roughness:.82}),Vi=new it({color:11877396,emissive:3017474,emissiveIntensity:.22,roughness:.22,metalness:.08}),Zt=new it({color:16184298,roughness:.3}),qt=new it({color:16776693,roughness:.45}),de=new Tt(.155,.125,.065,12),Me=new yn(.024,.055,4,6),ke=new Tt(.032,.025,.034,8),Ae=new hs(.028,8);function w(B,et,xt){const pt=new C(Hi,oi);return pt.position.set(B,et,xt),pt.rotation.y=Math.random()*Math.PI*2,t.add(pt),ct.push({mesh:pt,originPos:pt.position.clone(),originRot:pt.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.09,mass:.18,kind:"small",isGlass:!1,floorY:.01}),pt}function V(B,et,xt,pt=0){const _t=new Rt;_t.position.set(B,et,xt),_t.rotation.y=pt;const St=new C(de,ai);St.scale.set(1.25,1,.82),St.position.y=.032,St.castShadow=!0,_t.add(St);const Lt=new C(de,wi);Lt.scale.set(1.16,.82,.74),Lt.position.y=.046,_t.add(Lt),[[-.07,.072,-.02,.4,.8,1.2],[.01,.08,-.03,-.5,.2,1.4],[.07,.072,.01,.3,-.6,1.15],[-.04,.078,.04,-.2,1.1,1.35],[.03,.086,.035,.6,-.9,1.05],[-.01,.098,0,.15,.45,1.48]].forEach(([Ue,je,gn,Cc,Lu,Iu])=>{const Qa=new C(Me,Vi);Qa.position.set(Ue,je,gn),Qa.rotation.set(Cc,Lu,Iu),_t.add(Qa)});const zt=new C(ke,Zt);zt.position.set(.115,.068,-.035),_t.add(zt);const se=new C(Ae,qt);return se.rotation.x=-Math.PI/2,se.position.set(.115,.086,-.035),_t.add(se),t.add(_t),ct.push({mesh:_t,originPos:_t.position.clone(),originRot:_t.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.2,mass:.45,kind:"small",isGlass:!1,floorY:.05}),_t}function Z(B,et,xt,pt=!1){const _t=new Rt;_t.position.set(B,et,xt);const St=new C(Ot,pt?new it({color:16765517,emissive:16755224,emissiveIntensity:1.4,roughness:.12}):ut);St.position.y=.09,_t.add(St);const Lt=new C(he,kt);return Lt.position.y=.19,_t.add(Lt),t.add(_t),_t}[-5.95,-5.2,-4.45,-3.6,-2.5,-1.75,-.9,-.15,.45].forEach((B,et)=>{const xt=Z(B,1.15,Dt+.22,!1);ct.push({mesh:xt,originPos:xt.position.clone(),originRot:xt.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.16,mass:.4,kind:"small",isGlass:!0,onBarTop:!0,floorY:.08}),et%2===0&&w(B+.16,1.15,Dt+.34)});const J=Z(-2.9,1.15,Dt+.34,!0),W=new $e(16758835,2.2,2.5);W.position.set(0,.35,0),J.add(W);const ft=new Rt;ft.position.set(1.22,0,-1.62),ft.rotation.set(.24,.3,-.18);const Bt=new it({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38,metalness:.05}),Gt=new it({color:1776415,roughness:.85}),$t=new it({color:13116452,roughness:.4}),ae=new C(new Tt(.044,.022,.72,12),Bt);ae.position.y=.68,ae.castShadow=!0,ft.add(ae);const le=new C(new ve(.044,12,8),Bt);le.position.y=1.04,ft.add(le);const ne=new C(new Tt(.031,.029,.06,12),$t);ne.position.y=.56,ft.add(ne);const we=new C(new Tt(.022,.019,.32,10),Gt);we.position.y=.17,ft.add(we);const Re=new C(new Tt(.03,.028,.03,10),Gt);Re.position.y=.015,ft.add(Re);const Ke=new $e(16764756,1.8,2.4);Ke.position.set(0,.65,.18),ft.add(Ke),t.add(ft);const Ve=Oh("hockey"),Te=Oh("baseball"),ie=[Ve,Te];function en(B){for(const et of ie)et.update(B)}const Ie=new be({color:3997550}),Ln=new ve(.014,6,6);function Qn(B,et,xt,pt,_t,St=1){const Lt=new Rt;Lt.position.set(B,et,xt),Lt.rotation.y=pt;const j=new C(new Et(1.5*St,.88*St,.08),y);Lt.add(j);const zt=new C(new ue(1.4*St,.78*St),new it({map:_t,emissiveMap:_t,emissive:16777215,emissiveIntensity:.78,roughness:.16}));zt.position.z=.045,Lt.add(zt);const se=new C(Ln,Ie);return se.position.set(.64*St,-.41*St,.046),Lt.add(se),t.add(Lt),Lt}Qn(-5.5,3.05,-4.25,.12,Ve.texture,1),Qn(-.4,3.05,-4.25,-.1,Te.texture,1),Qn(4.4,2.55,-4.3,-.06,Ve.texture,1.15);function pn(B,et,xt,pt,_t,St,Lt,j,zt){const se=Aa(_t,St,Lt,j),Ue=new C(new Et(1.35,.68,.06),new it({map:se,emissiveMap:se,emissive:16777215,emissiveIntensity:1.35,roughness:.2}));Ue.position.set(B,et,xt),Ue.rotation.y=pt,t.add(Ue);const je=new $e(zt,1.9,4.6,1.6);return je.position.set(B,et,xt),je.translateZ(.35),t.add(je),{sign:Ue,glow:je}}pn(-6.6,2.8,-4.3,0,"Yuengling","TRADITIONAL LAGER","#ff5436","#ffd24c",16736819),pn(2.3,2.75,-4.32,0,"Leinenkugel's","CHIPPEWA FALLS","#ff64c4","#4cd6ff",16735928),pn(7.42,2.65,-1.6,-Math.PI/2,"SOL","CERVEZA · KIRKWOOD","#ffe047","#ff5436",16762419);const Ti=Rv(),He=new it({map:Ti,emissiveMap:Ti,emissive:new ce(16750694),emissiveIntensity:1.65,roughness:.18}),bn=new C(new Et(1.38,.58,.07),He);bn.position.set(6.32,3.05,-4.32),t.add(bn);const Sn=new be({map:lt,color:16731179,transparent:!0,opacity:.42,blending:rs,depthWrite:!1}),cn=new C(new ue(2.35,1.35),Sn);cn.position.set(6.32,3.05,-4.37),t.add(cn);const mn=new ue(1.18,.48),so={cardinals:Dr("cardinals"),blues:Dr("blues"),kirkwood:Dr("kirkwood")};function An(B,et,xt,pt,_t,St){const Lt=new C(mn,new it({map:so[St],transparent:!0,alphaTest:.15,roughness:.85}));return Lt.position.set(B,et,xt),Lt.rotation.y=pt,Lt.rotation.z=_t,t.add(Lt),Lt}An(2.3,3.55,-4.37,0,-.05,"cardinals"),An(4.4,3.48,-4.37,0,.04,"blues"),An(7.46,3.22,.85,-Math.PI/2,-.06,"cardinals"),An(7.46,3.08,2.55,-Math.PI/2,.05,"blues"),An(-7.46,3.35,.55,Math.PI/2,.04,"kirkwood"),An(-7.46,3.45,2.4,Math.PI/2,-.05,"cardinals");const hu=new Et(.76,.94,.045),du=new ue(.72,.9);function oo(B,et,xt,pt,_t,St=1){const Lt=new Rt;Lt.position.set(B,et,xt),Lt.rotation.y=pt,Lt.scale.setScalar(St);const j=new C(hu,f);Lt.add(j);const zt=Lv(_t),se=new C(du,new it({map:zt,roughness:.42,metalness:.05}));return se.position.z=.025,Lt.add(se),t.add(Lt),Lt}oo(2.3,1.78,-4.35,0,"busch",.92),oo(7.45,2.24,-3.12,-Math.PI/2,"hockey_jersey",1.05),oo(7.45,1.88,-.42,-Math.PI/2,"wing_night",.9),oo(-7.45,2.48,.55,Math.PI/2,"kirkwood_train",.95),oo(-7.45,2.42,-1.15,Math.PI/2,"busch",.88);const uu=Av(),za=new C(new Et(1.65,1.08,.06),new it({map:uu,roughness:.85}));za.position.set(7.44,2.15,.85),za.rotation.y=-Math.PI/2,t.add(za);const fu=Uv(),Ha=new C(new Et(.86,.86,.06),f);Ha.position.set(7.44,1.95,2.55),Ha.rotation.y=-Math.PI/2,t.add(Ha);const No=new C(new Tt(.32,.32,.04,24),new it({map:fu,roughness:.7}));No.rotation.z=Math.PI/2,No.position.set(7.39,1.95,2.55),t.add(No);const Wi=new Rt;Wi.position.set(7.35,1.95,2.55);const pu=new it({color:15122004,roughness:.25,metalness:.85}),mu=new it({color:14476526,roughness:.2,metalness:.92}),dc=[16726855,16764736,3723519];[[0,.04,-.06],[0,-.05,.05],[0,.01,.09]].forEach(([B,et,xt],pt)=>{const _t=new Rt,St=new C(new Bi(.008,.06,6),mu);St.rotation.z=-Math.PI/2,St.position.x=.03,_t.add(St);const Lt=new C(new Tt(.012,.01,.09,8),pu);Lt.rotation.z=Math.PI/2,Lt.position.x=-.04,_t.add(Lt);const j=new it({color:dc[pt],emissive:dc[pt],emissiveIntensity:.45,side:qe}),zt=new C(new ue(.065,.052),j);zt.position.x=-.115,_t.add(zt);const se=new C(new ue(.065,.052),j);se.rotation.x=Math.PI/2,se.position.x=-.115,_t.add(se),_t.position.set(B,et,xt),_t.rotation.z=(pt-1)*.08,Wi.add(_t)});const Ga=new $e(16732754,1.9,2.8);Ga.position.set(-.35,.05,0),Wi.add(Ga),t.add(Wi);const zn=new Rt;zn.position.set(6.65,0,-3.55),zn.rotation.y=-.58,zn.rotation.x=-.09;const gu=Ev(),uc=new yn(.28,1.55,8,16);uc.scale(1,1,.16);const Va=new C(uc,new it({color:16038948,roughness:.28,metalness:.08}));Va.position.y=1.08,Va.castShadow=!0,zn.add(Va);const fc=new C(new ue(.5,1.72),new it({map:gu,roughness:.24,metalness:.06}));fc.position.set(0,1.08,.048),zn.add(fc),t.add(zn),ct.push({mesh:zn,originPos:zn.position.clone(),originRot:zn.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.35,mass:1.4,kind:"furniture",floorY:.06});const pc=[{minX:-6.55,maxX:.82,minZ:-2.42,maxZ:-1.42},{minX:-6.9,maxX:.82,minZ:-4.4,maxZ:-3.65},{minX:3.3,maxX:5,minZ:-4.4,maxZ:-3.55}];function mc(B,et,xt=!0){const pt=new Rt;pt.position.set(B,0,et);const _t=new C(new Tt(.06,.08,.74,10),y);_t.position.y=.37,pt.add(_t);const St=new C(new Et(.62,.05,.62),y);St.position.y=.025,pt.add(St);const Lt=new C(new Et(1.38,.06,.96),new it({map:xt?d:u,roughness:.34,metalness:.06}));Lt.position.y=.76,Lt.castShadow=!0,Lt.receiveShadow=!0,pt.add(Lt);const j=new C(new Tt(.032,.036,.19,8),new it({color:13378082,roughness:.35}));j.position.set(B-.18,.89,et-.18),t.add(j);const zt=new C(new Tt(.032,.036,.19,8),new it({color:15120418,roughness:.35}));zt.position.set(B-.07,.89,et-.22),t.add(zt);const se=new C(new Et(.11,.15,.09),v);se.position.set(B+.12,.86,et-.2),t.add(se);const Ue=Z(B+.34,.795,et+.14,!1);return w(B+.34,.793,et+.14),w(B-.36,.793,et+.22),V(B-.22,.79,et+.12,xt?.22:-.35),[{mesh:j,isGlass:!1},{mesh:zt,isGlass:!1},{mesh:se,isGlass:!1},{mesh:Ue,isGlass:!0}].forEach(({mesh:je,isGlass:gn})=>{ct.push({mesh:je,originPos:je.position.clone(),originRot:je.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.15,mass:.3,kind:"small",isGlass:gn,floorY:.08})}),t.add(pt),ct.push({mesh:pt,originPos:pt.position.clone(),originRot:pt.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.72,mass:4.2,kind:"table",floorY:0}),pt}function Oo(B,et,xt){const pt=new Rt;pt.position.set(B,0,et),pt.rotation.y=xt;const _t=new C(new Et(.52,.09,.5),p);_t.position.y=.46,_t.castShadow=!0,pt.add(_t);const St=new C(new Et(.52,.46,.09),p);St.position.set(0,.72,-.22),St.castShadow=!0,pt.add(St);for(const Lt of[-.21,.21])for(const j of[-.2,.2]){const zt=new C(new Tt(.018,.018,.45,6),y);zt.position.set(Lt,.225,j),pt.add(zt)}return t.add(pt),ct.push({mesh:pt,originPos:pt.position.clone(),originRot:pt.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.34,mass:1.5,kind:"furniture",floorY:0}),pt}const gc=new C(new Et(1.7,.52,.64),p);gc.position.set(4.15,.26,-3.9),t.add(gc);const vc=new C(new Et(1.7,.62,.14),p);vc.position.set(4.15,.78,-4.18),t.add(vc),mc(4.15,-3.05,!0),Oo(3.6,-2.25,Math.PI),Oo(4.7,-2.25,Math.PI);const Wa=mc(4.7,1.2,!1);Oo(4.7,2.05,Math.PI),Oo(5.85,1.2,-Math.PI/2);const nn=new Rt;nn.position.set(-6.88,0,.55),nn.rotation.y=Math.PI/2;const Xa=new C(new Et(.98,1.56,.6),new us({color:3874066,roughness:.38,metalness:.12,clearcoat:.55}));Xa.position.y=.78,Xa.castShadow=!0,nn.add(Xa),[-.46,.46].forEach(B=>{const et=new C(new Tt(.032,.032,1.48,10),v);et.position.set(B,.76,.3),nn.add(et)});for(let B=0;B<5;B++){const et=new C(new Et(.66,.022,.025),m);et.position.set(0,.22+B*.082,.31),nn.add(et)}const ko=new it({color:16754219,emissive:16743196,emissiveIntensity:2.2}),xc=new C(new xi(.44,.055,10,22,Math.PI),ko);xc.position.set(0,1.32,.3),nn.add(xc);const qa=new it({color:5431551,emissive:2013439,emissiveIntensity:1.8}),_c=new C(new xi(.35,.026,8,18,Math.PI),qa);_c.position.set(0,1.32,.31),nn.add(_c);const vu=new it({color:2522296,emissive:1468600,emissiveIntensity:1.15,roughness:.16,metalness:.25}),Fo=new C(new ue(.7,.64),vu);Fo.position.set(0,1.04,.31),nn.add(Fo);const zo=[],xu=[16730972,16754219,16769126,5173921,5427711,13073919];for(let B=0;B<6;B++){const et=new C(new Et(.068,.24,.02),new be({color:xu[B]}));et.position.set(-.225+B*.09,.86,.325),nn.add(et),zo.push(et)}const Xi=new Rt;Xi.position.set(0,1.24,.325);const yc=new C(new Tt(.15,.15,.012,18),new it({color:1315864,roughness:.25,metalness:.55}));yc.rotation.x=Math.PI/2,Xi.add(yc);const Mc=new C(new Tt(.055,.055,.016,14),new be({color:16762939}));Mc.rotation.x=Math.PI/2,Xi.add(Mc),nn.add(Xi);const gs=new Rt,bc=new C(new ue(.72,.66),new be({color:592141}));bc.position.set(0,1.04,.315),gs.add(bc);for(let B=0;B<6;B++){const et=new C(new Bi(.065,.22,3),new it({color:9167615,roughness:.1,metalness:.5,transparent:!0,opacity:.72}));et.position.set(-.26+B*.105,B%2===0?1.32:.76,.328),et.rotation.z=B%2===0?Math.PI+(B-2.5)*.15:(B-2.5)*.15,gs.add(et)}gs.visible=!1,nn.add(gs);const vs=new $e(16747566,2.8,5.2,1.5);vs.position.set(0,1.2,.62),nn.add(vs),t.add(nn),pc.push({minX:-7.5,maxX:-6.4,minZ:-.05,maxZ:1.15});const Ho=[],_u=[16730972,16762939,5173921,5427711];for(let B=0;B<4;B++){const et=new Rt,xt=new C(new Tt(.14,.14,.012,16),new it({color:1381658,roughness:.22,metalness:.55}));et.add(xt);const pt=new C(new Tt(.05,.05,.016,12),new be({color:_u[B]}));et.add(pt),et.visible=!1,t.add(et),Ho.push({mesh:et,vel:new T,angVel:new T,active:!1})}let ao=!1,Ya=0,Ka=null;function yu(){const B=!ao;return ao=!0,nn.position.set(-6.96,0,.55),nn.rotation.set(-.08,Math.PI/2-.12,-.14),Fo.visible=!1,Xi.visible=!1,zo.forEach(et=>{et.visible=!1}),gs.visible=!0,ko.emissiveIntensity=.25,qa.emissiveIntensity=.05,Ho.forEach((et,xt)=>{et.active=!0,et.mesh.visible=!0,et.mesh.position.set(-6.3,1.15+xt*.08,.4+(xt-1.5)*.18),et.mesh.rotation.set(Math.random()*2,Math.random()*2,Math.random()*2),et.vel.set(3.8+Math.random()*4.5,2.4+Math.random()*2.8,(Math.random()-.5)*4.6),et.angVel.set((Math.random()-.5)*14,10+Math.random()*10,(Math.random()-.5)*12)}),B}const $a=new be({color:16764749,transparent:!0,opacity:.72,side:qe,depthWrite:!1}),Hn=new C(new yi(.46,.64,28),$a);Hn.rotation.x=-Math.PI/2,Hn.position.set(0,.025,0),Hn.visible=!1,t.add(Hn);function Mu(B,et=16764749){if(!B){Hn.visible=!1;return}Hn.visible=!0,Hn.position.set(B.x,.025,B.z),$a.color.setHex(et)}const Za=new be({color:16726843,transparent:!0,opacity:.72,side:qe,depthWrite:!1}),Gn=new C(new yi(.58,.78,32),Za);Gn.rotation.x=-Math.PI/2,Gn.position.set(0,.022,0),Gn.visible=!1,t.add(Gn);function bu(B,et=!1){if(!B){Gn.visible=!1;return}Gn.visible=!0,Gn.position.set(B.x,.022,B.z),Za.color.setHex(et?16766287:16726843)}const Sc=[];[[3.8,-1.6],[4.4,1.7]].forEach(([B,et])=>{const xt=new Rt;xt.position.set(B,s-.35,et);const pt=new C(new Tt(.03,.03,.35,8),m);pt.position.y=.17,xt.add(pt);const _t=new C(new Tt(.14,.12,.1,12),m);xt.add(_t);const St=new Rt;for(let zt=0;zt<4;zt++){const se=new C(new Et(.95,.02,.16),f);se.position.x=.52;const Ue=new Rt;Ue.rotation.y=zt*Math.PI/2,Ue.add(se),St.add(Ue)}xt.add(St);const Lt=new C(new ve(.11,10,10),new it({color:16770216,emissive:16762467,emissiveIntensity:1.8}));Lt.position.y=-.1,xt.add(Lt);const j=new $e(16760422,4.8,9.5,1.5);j.position.y=-.25,xt.add(j),t.add(xt),Sc.push({blades:St,light:j,baseIntensity:4.8})});const wc=new Xl(16766888,2497052,.85);t.add(wc);const ti=new Yl(16766110,1.35);ti.position.set(-1.5,6.2,4.8),ti.castShadow=!0,ti.shadow.mapSize.set(2048,2048),ti.shadow.camera.left=-8.5,ti.shadow.camera.right=8.5,ti.shadow.camera.top=6.5,ti.shadow.camera.bottom=-6.5,ti.shadow.bias=-8e-4,t.add(ti);const Tc=new $e(11024639,1.6,5.5,1.6);Tc.position.set(6.4,3.1,-3.5),t.add(Tc);const ro=new $e(16719405,0,14,1.2);ro.position.set(-4.5,3.2,1.8),t.add(ro);const lo=new $e(2001151,0,14,1.2);lo.position.set(3.5,3.2,1.8),t.add(lo);let Go=!1;function Ec(B){Go=!!B,Go||(ro.intensity=0,lo.intensity=0)}const Ac=[{id:"bar_counter",label:"BAR SLIDE",pos:new T(-2.9,1.25,-1.25),triggerRadius:2.3,damage:42,tabBonus:15,verb:"slammed down the oak bar!"},{id:"draft_taps",label:"BEER TAPS",pos:new T(-4.3,1.4,-1.25),triggerRadius:2.1,damage:46,tabBonus:20,verb:"doused in Busch Light foam!"},{id:"surfboard",label:"SOL SURFBOARD",pos:new T(6.1,1.25,-2.9),triggerRadius:2.5,damage:50,tabBonus:25,verb:"smacked with the Sol surfboard!",prop:zn},{id:"dining_table",label:"TABLE SLAM",pos:new T(4.55,1,1.15),triggerRadius:2.35,damage:45,tabBonus:20,verb:"power-slammed through the booth table!",prop:Wa},{id:"jukebox",label:"JUKEBOX SMASH",pos:new T(-6.1,1.2,.55),triggerRadius:2.25,damage:44,tabBonus:20,verb:"headbutted into the jukebox!",prop:nn},{id:"dartboard",label:"DART BARRAGE",pos:new T(6.55,1.5,2.55),triggerRadius:2.65,damage:46,tabBonus:25,verb:"pinned with a 3-dart bullseye barrage!",prop:No}];function Su(B,et,xt=1){en(et),Sc.forEach((j,zt)=>{j.blades.rotation.y+=B*(zt===0?1.8:-1.5),j.light.intensity=j.baseIntensity*xt});let pt=xt;if(Go){const j=Math.sin(et*18)>-.55?.95:.62;pt=xt*j;const zt=Math.sin(et*7.5)>0;ro.intensity=zt?8.5:.6,lo.intensity=zt?.6:8.5,ro.position.x=Math.cos(et*2.6)*4.5,lo.position.x=-Math.cos(et*2.6)*4.5}rt.forEach((j,zt)=>{const se=.96+Math.sin(et*2.5+zt*1.3)*.04,Ue=Go&&Math.sin(et*(13+zt*4))<-.75?.45:1;j.light.intensity=j.baseIntensity*pt*se*Ue,j.dome.material.emissiveIntensity=1.55*pt*Ue,j.hazeMat&&(j.hazeMat.opacity=.24*pt*se*Ue)}),S.forEach(j=>{const zt=1.3+Math.sin(et*4.2+j.phase)*.9;j.mesh.material.emissiveIntensity=zt*xt});const _t=.92+Math.sin(et*6.5)*.05+(Math.sin(et*29)>.96?-.14:0);He.emissiveIntensity=1.65*Math.max(.35,xt)*_t,Sn.opacity=.42*Math.max(.3,xt)*_t;const St=bt.attributes.position.array;for(let j=0;j<U;j++){const zt=j*3,se=dt[zt],Ue=dt[zt+1],je=dt[zt+2];let gn=St[zt+1]+Ue*B;gn>3.65&&(gn=.45),St[zt+1]=gn,St[zt]=je+Math.sin(et*.65+se)*.22}if(bt.attributes.position.needsUpdate=!0,Ht.opacity=.52*Math.max(.15,xt),ti.intensity=1.42*xt,wc.intensity=.9*Math.max(.18,xt),Ft.intensity=3.4*Math.max(.35,xt),!ao)Xi.rotation.z-=B*3.8,zo.forEach((j,zt)=>{const se=.35+Math.abs(Math.sin(et*(6.2+zt*1.15)+zt*.9))*.95;j.scale.y=se}),vs.intensity=(2.6+Math.sin(et*5.2)*.45)*xt,vs.color.setHex(16747566);else{const j=Math.sin(et*37)*Math.sin(et*19.3)>.55;vs.intensity=j?3.8:.18,vs.color.setHex(j?7136767:16734754),ko.emissiveIntensity=j?2.4:.12,Ya-=B,Ya<=0&&(Ya=.85+Math.random()*1.3,Ka&&Ka(new T(-6.45,1.1+Math.random()*.35,.55+(Math.random()-.5)*.4)))}for(const j of Ho)j.active&&(j.vel.y-=13.5*B,j.mesh.position.addScaledVector(j.vel,B),j.mesh.rotation.x+=j.angVel.x*B,j.mesh.rotation.y+=j.angVel.y*B,j.mesh.rotation.z+=j.angVel.z*B,j.mesh.position.y<.015&&(j.mesh.position.y=.015,j.vel.y*=-.3,j.vel.x*=Math.pow(.06,B),j.vel.z*=Math.pow(.06,B),j.angVel.multiplyScalar(Math.pow(.05,B)),j.mesh.rotation.x=yt.lerp(j.mesh.rotation.x,0,Math.min(1,B*10)),j.mesh.rotation.z=yt.lerp(j.mesh.rotation.z,0,Math.min(1,B*10)),j.vel.lengthSq()<.015&&(j.active=!1)));if(Hn.visible){const j=1+Math.sin(et*6.5)*.14;Hn.scale.set(j,j,1),Hn.rotation.z+=B*1.6,$a.opacity=.55+Math.sin(et*6.5)*.22}if(Gn.visible){const j=1+Math.sin(et*8)*.12;Gn.scale.set(j,j,1),Gn.rotation.z-=B*2.2,Za.opacity=.52+Math.sin(et*8)*.24}J.visible&&(J.position.y=1.15+Math.sin(et*3.8)*.04,J.rotation.y+=B*1.4),ft.visible&&(Ke.intensity=1.4+Math.sin(et*4.5)*.65),Wi.visible&&(Ga.intensity=1.5+Math.sin(et*5.2)*.65);for(const j of ct)if(j.knocked)if(j.kind==="table"){j.mesh.position.x+=j.vel.x*B,j.mesh.position.z+=j.vel.z*B,j.mesh.rotation.y+=j.angVel.y*B,j.mesh.rotation.x=yt.lerp(j.mesh.rotation.x,0,Math.min(1,B*8)),j.mesh.rotation.z=yt.lerp(j.mesh.rotation.z,0,Math.min(1,B*8));const zt=Math.pow(.025,B);j.vel.multiplyScalar(zt),j.angVel.multiplyScalar(zt),j.mesh.position.x=yt.clamp(j.mesh.position.x,-6.4,6.6),j.mesh.position.z=yt.clamp(j.mesh.position.z,-3.15,3.5),j.mesh.position.x<1.35&&j.mesh.position.z<-.7&&(j.mesh.position.z=-.7,j.vel.z=Math.abs(j.vel.z)*.4),j.vel.lengthSq()<.002&&Math.abs(j.angVel.y)<.01&&(j.vel.set(0,0,0),j.angVel.set(0,0,0),j.knocked=!1)}else{j.vel.y-=13.5*B,j.mesh.position.addScaledVector(j.vel,B),j.mesh.rotation.x+=j.angVel.x*B,j.mesh.rotation.y+=j.angVel.y*B,j.mesh.rotation.z+=j.angVel.z*B;const zt=j.floorY??.08;if(j.mesh.position.y<zt){if(j.mesh.position.y=zt,j.isGlass&&!j.shattered&&Math.abs(j.vel.y)>2.1){ja(j);continue}j.vel.y*=-.25;const se=Math.pow(.06,B);j.vel.x*=se,j.vel.z*=se,j.angVel.multiplyScalar(Math.pow(.05,B))}j.mesh.position.x=yt.clamp(j.mesh.position.x,-7.1,7.1),j.mesh.position.z=yt.clamp(j.mesh.position.z,-3.9,3.9),j.kind==="furniture"&&j.mesh.position.x<1&&j.mesh.position.z<-1.15&&(j.mesh.position.z=-1.15,j.vel.z=Math.abs(j.vel.z)*.35)}const Lt=Ac.find(j=>j.id==="dining_table");Lt&&Lt.pos.set(Wa.position.x,1,Wa.position.z)}let Ja=null;function ja(B){!B||B.shattered||(B.shattered=!0,B.knocked=!1,B.mesh.visible=!1,Ja&&Ja(B.mesh.position.clone().add(new T(0,.12,0)),B.glassTint||16041038))}function wu(B,et=2.05){let xt=null,pt=et;for(const _t of ct){if(!_t.isBottle||_t.shattered||!_t.mesh.visible)continue;const St=Math.hypot(_t.mesh.position.x-B.x,_t.mesh.position.z-B.z);St<pt&&(pt=St,xt=_t)}return xt}function Tu(B){return!B||B.shattered?!1:(B.shattered=!0,B.knocked=!1,B.mesh.visible=!1,!0)}function xs(B,et,xt,pt,_t=!0){if(B.shattered)return;B.knocked=!0;const St=1/Math.max(.4,B.mass||1);if(B.kind==="table"){const Lt=Math.min(7.5,pt*St*2.2);B.vel.x+=et*Lt,B.vel.z+=xt*Lt,B.angVel.y+=(Math.random()-.5)*Lt*.85,B.mesh.rotation.x+=xt*.08,B.mesh.rotation.z-=et*.08;for(const j of ct)j.kind==="small"&&!j.knocked&&Math.hypot(j.mesh.position.x-B.mesh.position.x,j.mesh.position.z-B.mesh.position.z)<.95&&xs(j,et+(Math.random()-.5)*.5,xt+(Math.random()-.5)*.5,pt*.75,!0)}else if(B.kind==="furniture"){const Lt=Math.min(8.5,pt*St*1.45);B.vel.x+=et*Lt,B.vel.z+=xt*Lt,_t?(B.vel.y=Math.max(B.vel.y,1.6+Math.random()*1.6),B.angVel.set((Math.random()-.5)*6.5,(Math.random()-.5)*5,(Math.random()-.5)*6.5)):B.angVel.y+=(Math.random()-.5)*3.5}else{const Lt=Math.min(9.5,pt*1.2+1.8);B.vel.set(et*Lt,2.2+Math.random()*2.5,xt*Lt),B.angVel.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10)}}function Eu(B,et,xt=4.5){let pt=!1,_t=!1;for(const St of ct){const Lt=Math.hypot(St.mesh.position.x-B.x,St.mesh.position.z-B.z);if(Lt<et+(St.radius||0)){const j=St.mesh.position.x-B.x,zt=St.mesh.position.z-B.z,se=Math.hypot(j,zt)||1,Ue=(1-Math.min(1,Lt/(et+.5)))*xt+1.4;xs(St,j/se,zt/se,Ue,!0),St.isGlass?pt=!0:_t=!0}}return pt||_t}function Au(B,et,xt,pt,_t=5.5,St=!1){let Lt=!1,j=!1,zt=!1;for(const se of ct){if(se.shattered||!se.mesh.visible)continue;const Ue=se.mesh.position.x-B.x,je=se.mesh.position.z-B.z,gn=Math.hypot(Ue,je);if(gn<=pt+(se.radius||.2)&&((Ue*et+je*xt)/Math.max(.001,gn)>.1||gn<.85)){if(se.isGlass){ja(se),Lt=!0,j=!0;continue}xs(se,et,xt,St?_t*1.45:_t,!0),Lt=!0,zt=!0}}return{hitSomething:Lt,hitGlass:j,hitWood:zt}}function Cu(B,et,xt,pt=!1){const _t=Math.hypot(et.x,et.z);if(!(_t<.45))for(const St of ct){if(St.kind==="small")continue;const Lt=St.mesh.position.x-B.x,j=St.mesh.position.z-B.z,zt=Math.hypot(Lt,j),se=xt+St.radius;if(zt>.001&&zt<se){const Ue=Lt/zt,je=j/zt,gn=se-zt;St.kind==="table"?(St.knocked=!0,St.mesh.position.x+=Ue*gn*.42,St.mesh.position.z+=je*gn*.42,St.vel.x+=Ue*(pt?_t*.85:_t*.35),St.vel.z+=je*(pt?_t*.85:_t*.35),St.angVel.y+=(Math.random()-.5)*(pt?1.8:.4),B.x-=Ue*gn*.58,B.z-=je*gn*.58,pt&&xs(St,Ue,je,4,!0)):xs(St,Ue,je,pt?_t*.95:_t*.38,pt||_t>5)}}}function Pu(B,et=-1){let xt=!1;for(const pt of ct)pt.shattered||!pt.mesh.visible||pt.mesh.position.y>.9&&pt.mesh.position.z<-1.15&&Math.abs(pt.mesh.position.x-B)<.65&&(pt.isGlass?(ja(pt),xt=!0):(xs(pt,et*.7,.75,6.2,!0),xt=!0));return xt}function Ru(){for(const B of ct)B.knocked=!1,B.shattered=!1,B.mesh.visible=!0,B.mesh.position.copy(B.originPos),B.originRot?B.mesh.rotation.copy(B.originRot):B.mesh.rotation.set(0,0,0),B.vel.set(0,0,0),B.angVel.set(0,0,0);J.visible=!0,ft.visible=!0,Wi.visible=!0,ao=!1,nn.position.set(-6.88,0,.55),nn.rotation.set(0,Math.PI/2,0),Fo.visible=!0,Xi.visible=!0,zo.forEach(B=>{B.visible=!0}),gs.visible=!1,ko.emissiveIntensity=2.2,qa.emissiveIntensity=1.8,Ho.forEach(B=>{B.active=!1,B.mesh.visible=!1}),Hn.visible=!1,Gn.visible=!1,Ec(!1)}return{root:t,bounds:{minX:-6.95,maxX:6.95,minZ:-3.55,maxZ:3.75},colliders:pc,hotspots:Ac,pickupPint:J,pickupBat:ft,pickupDarts:Wi,surfboardGroup:zn,jukebox:nn,update:Su,knockPropsNear:Eu,hitPropsInArc:Au,pushPropsWithMover:Cu,sweepBarTopAtX:Pu,smashJukebox:yu,isJukeboxSmashed:()=>ao,setHotspotBeacon:Mu,setBossAura:bu,setPoliceChaos:Ec,findNearestBottle:wu,takeBottle:Tu,setOnGlassShatter:B=>{Ja=B},setOnJukeboxSpark:B=>{Ka=B},resetProps:Ru}}function $v(i){const t=new Rt;t.visible=!1,i.add(t);const e=9.4,n=6.2,s=4.2,o=Vv(),a=Xd("red"),r=new it({color:1711138,roughness:.42,metalness:.65}),l=new it({color:7020315,roughness:.72,metalness:.05}),h=new it({color:3087122,roughness:.58,metalness:.1}),c=new it({color:14264389,roughness:.25,metalness:.85}),d=new C(new ue(e,n),new us({map:o,bumpMap:o,bumpScale:.025,roughness:.55,metalness:.08,clearcoat:.22}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,t.add(d);const u=new C(new ue(34,24),new it({color:1053208,roughness:.95}));u.rotation.x=-Math.PI/2,u.position.y=-.35,t.add(u);const f=new C(new Et(e+.1,.36,.1),l);f.position.set(0,-.18,n/2),t.add(f);const g=new it({map:a,bumpMap:a,bumpScale:.03,roughness:.84,metalness:.04}),v=new C(new Et(e+3.2,s+.8,.36),g);v.position.set(0,(s+.8)/2-.2,-n/2-.18),v.receiveShadow=!0,t.add(v);const m=new Rt;m.position.set(-1.35,0,-n/2+.02);const p=new C(new Et(1.22,2.28,.12),r);p.position.y=1.14,m.add(p);const y=new C(new Et(1.06,2.16,.08),h);y.position.set(0,1.08,.03),m.add(y);const E=new C(new ue(.66,.72),new be({color:16762987}));E.position.set(0,1.56,.075),m.add(E);const M=new $e(16757575,2.6,5.2,1.5);M.position.set(0,1.6,.55),m.add(M);const D=new C(new Et(.18,.04,.06),c);D.position.set(.36,1.02,.09),m.add(D);const R=new C(new ve(.11,10,8),new be({color:16770208}));R.position.set(0,2.46,.18),m.add(R),t.add(m);const I=Aa("HELIOS CANTINA","#ff8c38","#ffe066","ICE & FUEL BACK DECK · KIRKWOOD"),O=new C(new ue(3.2,1.05),new be({map:I}));O.position.set(1.65,2.55,-n/2+.04),t.add(O);const A=new $e(16747576,3.4,7.2,1.5);A.position.set(1.65,2.45,-n/2+.7),t.add(A);function b(L,rt,Y,U=0){const X=new Rt;X.position.set(L,0,rt),X.rotation.y=U;const nt=new C(new Et(Y,.08,.1),l);nt.position.y=1.02,nt.castShadow=!0,X.add(nt);const dt=new C(new Et(Y,.06,.08),l);dt.position.y=.16,X.add(dt);const Pt=Math.max(2,Math.round(Y/1.4)+1);for(let Ht=0;Ht<Pt;Ht++){const z=-Y/2+Ht/(Pt-1)*Y,ct=new C(new Et(.1,1.06,.1),l);ct.position.set(z,.53,0),ct.castShadow=!0,X.add(ct)}const bt=Math.floor(Y/.28);for(let Ht=1;Ht<bt;Ht++){const z=-Y/2+Ht/bt*Y,ct=new C(new Tt(.014,.014,.86,6),r);ct.position.set(z,.58,0),X.add(ct)}t.add(X)}b(-e/2+.05,0,n,Math.PI/2),b(e/2-.05,0,n,Math.PI/2);const N=[];[[-e/2+.1,-n/2+.15],[e/2-.1,-n/2+.15],[-e/2+.1,n/2-.15],[e/2-.1,n/2-.15]].forEach(([L,rt])=>{const Y=new C(new Tt(.04,.045,3.4,8),r);Y.position.set(L,1.7,rt),t.add(Y)});const G=new ve(.045,8,6);[[new T(-4.5,3.3,-2.8),new T(4.5,3.3,-2.8)],[new T(-4.5,3.3,0),new T(4.5,3.3,0)],[new T(-4.5,3.3,2.7),new T(4.5,3.3,2.7)],[new T(-4.5,3.3,-2.8),new T(4.5,3.3,2.7)]].forEach(([L,rt],Y)=>{for(let X=1;X<9;X++){const nt=X/9,dt=new T().lerpVectors(L,rt,nt);dt.y-=Math.sin(nt*Math.PI)*.34;const Pt=new it({color:16770204,emissive:16758853,emissiveIntensity:1.85}),bt=new C(G,Pt);bt.position.copy(dt),t.add(bt),N.push({mesh:bt,phase:Y*1.4+X*.55})}});const K=new ln,q=new Float32Array(270);for(let L=0;L<90;L++)q[L*3]=(Math.random()-.5)*32,q[L*3+1]=6.5+Math.random()*8,q[L*3+2]=-14+Math.random()*14;K.setAttribute("position",new Pn(q,3));const st=new kl(K,new Da({color:16775398,size:.08,transparent:!0,opacity:.78}));t.add(st);const tt=[];let vt=null;function Ct(L){L.shattered||(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,L.vel.set(0,0,0),vt&&vt(L.mesh.position.clone().add(new T(0,.14,0)),L.glassTint||13929e3))}function Ut(L,rt,Y,U,X=!0){L.knocked=!0;const nt=1/Math.max(.5,L.mass||1);L.vel.x+=rt*U*nt,L.vel.z+=Y*U*nt,L.kind==="table"?(L.angVel.y+=(Math.random()-.5)*U*.7,L.mesh.rotation.x=yt.clamp(-Y*.06,-.1,.1),L.mesh.rotation.z=yt.clamp(rt*.06,-.1,.1)):(X&&(L.vel.y=Math.max(L.vel.y,(1.8+Math.random()*2.2)*Math.min(1.5,nt))),L.angVel.set((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8))}const Dt=new us({color:1579552,roughness:.34,metalness:.62,clearcoat:.45});function me(L,rt,Y,U=!1){const X=new Rt,nt=U?2784571:10048284,dt=new it({color:nt,emissive:U?732690:3676932,emissiveIntensity:.25,roughness:.14,metalness:.15}),Pt=new C(new Tt(.036,.036,.16,10),dt);Pt.position.y=.08,X.add(Pt);const bt=new C(new Tt(.014,.024,.1,8),dt);bt.position.y=.2,X.add(bt);const Ht=new C(new Tt(.0375,.0375,.065,10),new it({color:16051416,roughness:.7}));Ht.position.y=.085,X.add(Ht),X.position.set(L,rt,Y),t.add(X),tt.push({mesh:X,originPos:X.position.clone(),originRot:X.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.14,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:nt,floorY:.06})}function ot(L,rt){const Y=new Rt;Y.position.set(L,0,rt);const U=new C(new Tt(.56,.54,.05,18),Dt);U.position.y=.76,U.castShadow=!0,U.receiveShadow=!0,Y.add(U);const X=new C(new Tt(.04,.045,.74,10),Dt);X.position.y=.37,Y.add(X);for(let nt=0;nt<4;nt++){const dt=nt*Math.PI/2+Math.PI/4,Pt=new C(new Et(.42,.04,.045),Dt);Pt.position.set(Math.cos(dt)*.18,.02,Math.sin(dt)*.18),Pt.rotation.y=-dt,Y.add(Pt)}return t.add(Y),tt.push({mesh:Y,originPos:Y.position.clone(),originRot:Y.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.62,mass:2.6,kind:"table",floorY:0}),me(L-.16,.79,rt+.08,!1),me(L+.18,.79,rt-.1,!0),Y}function Mt(L,rt,Y=0){const U=new Rt;U.position.set(L,0,rt),U.rotation.y=Y;const X=new C(new Tt(.24,.22,.04,12),Dt);X.position.y=.46,X.castShadow=!0,U.add(X);const nt=new C(new Et(.42,.38,.04),Dt);nt.position.set(0,.68,-.2),nt.castShadow=!0,U.add(nt);for(const dt of[-.16,.16])for(const Pt of[-.16,.16]){const bt=new C(new Tt(.014,.014,.46,6),Dt);bt.position.set(dt,.23,Pt),U.add(bt)}return t.add(U),tt.push({mesh:U,originPos:U.position.clone(),originRot:U.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.32,mass:1.2,kind:"furniture",floorY:0}),U}ot(-2.75,-.85),Mt(-3.55,-.85,Math.PI/2),Mt(-2.75,-1.68,0);const Ft=ot(2.65,-.75);Mt(3.48,-.75,-Math.PI/2),Mt(2.65,-1.58,0),ot(2.35,1.55),Mt(3.15,1.55,-Math.PI/2);const wt=new Rt;wt.position.set(-.35,0,-2.75),wt.rotation.set(.24,.25,-.15);const Vt=new it({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38}),fe=new it({color:1776415,roughness:.85}),te=new C(new Tt(.044,.022,.72,12),Vt);te.position.y=.68,wt.add(te);const Pe=new C(new Tt(.022,.019,.32,10),fe);Pe.position.y=.17,wt.add(Pe);const Se=new $e(16764756,1.8,2.5);Se.position.set(0,.65,.2),wt.add(Se),t.add(wt);const re=new Xl(16765606,2494482,.85);t.add(re);const F=new Yl(16764820,1.25);F.position.set(2.5,6.2,4.4),F.castShadow=!0,t.add(F);const We=new $e(16758100,5.2,11.5,1.4);We.position.set(0,3.1,.2),t.add(We);const oe=new be({color:16764749,transparent:!0,opacity:.72,side:qe,depthWrite:!1}),Yt=new C(new yi(.46,.64,28),oe);Yt.rotation.x=-Math.PI/2,Yt.position.set(0,.025,0),Yt.visible=!1,t.add(Yt);const Wt=new be({color:16726843,transparent:!0,opacity:.72,side:qe,depthWrite:!1}),ee=new C(new yi(.58,.78,32),Wt);ee.rotation.x=-Math.PI/2,ee.position.set(0,.022,0),ee.visible=!1,t.add(ee);const Xt=[],P=[{id:"patio_door",label:"BACK DOOR SLAM",pos:new T(-1.35,1.15,-2.55),triggerRadius:2.2,damage:45,tabBonus:20,verb:"slammed into the Ice & Fuel back door!"},{id:"dining_table",label:"PATIO TABLE SLAM",pos:new T(2.65,.9,-.75),triggerRadius:2.2,damage:45,tabBonus:20,verb:"smashed through the black patio table!",prop:Ft},{id:"deck_railing",label:"DECK RAILING CRASH",pos:new T(-4.15,1.05,.4),triggerRadius:2.15,damage:46,tabBonus:25,verb:"slammed over the Helios Cantina railing!"}];function S(L,rt,Y=1){if(N.forEach(U=>{U.mesh.material.emissiveIntensity=(1.5+Math.sin(rt*3.5+U.phase)*.45)*Y}),We.intensity=5.2*Y,F.intensity=1.25*Y,wt.visible&&(Se.intensity=1.4+Math.sin(rt*4.5)*.6),P[1].pos.set(Ft.position.x,.9,Ft.position.z),Yt.visible){const U=1+Math.sin(rt*6.5)*.14;Yt.scale.set(U,U,1),Yt.rotation.z+=L*1.6}if(ee.visible){const U=1+Math.sin(rt*8)*.12;ee.scale.set(U,U,1)}for(const U of tt)if(U.knocked)if(U.kind==="table"){U.mesh.position.x+=U.vel.x*L,U.mesh.position.z+=U.vel.z*L,U.mesh.rotation.y+=U.angVel.y*L,U.mesh.rotation.x=yt.lerp(U.mesh.rotation.x,0,Math.min(1,L*8)),U.mesh.rotation.z=yt.lerp(U.mesh.rotation.z,0,Math.min(1,L*8));const X=Math.pow(.025,L);U.vel.multiplyScalar(X),U.angVel.multiplyScalar(X),U.mesh.position.x=yt.clamp(U.mesh.position.x,-4,4),U.mesh.position.z=yt.clamp(U.mesh.position.z,-2.35,2.35),U.vel.lengthSq()<.002&&(U.vel.set(0,0,0),U.knocked=!1)}else{U.vel.y-=13.5*L,U.mesh.position.addScaledVector(U.vel,L),U.mesh.rotation.x+=U.angVel.x*L,U.mesh.rotation.y+=U.angVel.y*L,U.mesh.rotation.z+=U.angVel.z*L;const X=U.floorY??.06;if(U.mesh.position.y<X){if(U.mesh.position.y=X,U.isGlass&&!U.shattered&&Math.abs(U.vel.y)>2.1){Ct(U);continue}U.vel.y*=-.25;const nt=Math.pow(.06,L);U.vel.x*=nt,U.vel.z*=nt,U.angVel.multiplyScalar(nt),U.vel.lengthSq()<.01&&(U.knocked=!1)}U.mesh.position.x=yt.clamp(U.mesh.position.x,-4.4,4.4),U.mesh.position.z=yt.clamp(U.mesh.position.z,-2.75,2.75)}}function $(L,rt=2,Y=4.2){let U=!1;for(const X of tt){if(X.shattered||!X.mesh.visible)continue;if(Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z)<rt+(X.radius||.2)){const dt=X.mesh.position.x-L.x,Pt=X.mesh.position.z-L.z,bt=Math.hypot(dt,Pt)||1;Ut(X,dt/bt,Pt/bt,Y,!0),U=!0}}return U}function ht(L,rt,Y,U,X=5.5,nt=!1){let dt=!1,Pt=!1,bt=!1;for(const Ht of tt){if(Ht.shattered||!Ht.mesh.visible)continue;const z=Ht.mesh.position.x-L.x,ct=Ht.mesh.position.z-L.z,Q=Math.hypot(z,ct);if(Q<=U+(Ht.radius||.2)&&((z*rt+ct*Y)/Math.max(.001,Q)>.1||Q<.85)){if(Ht.isGlass){Ct(Ht),dt=!0,Pt=!0;continue}Ut(Ht,rt,Y,nt?X*1.45:X,!0),dt=!0,bt=!0}}return{hitSomething:dt,hitGlass:Pt,hitWood:bt}}function gt(L,rt,Y,U=!1){const X=Math.hypot(rt.x,rt.z);if(!(X<.45))for(const nt of tt){if(nt.kind==="small")continue;const dt=nt.mesh.position.x-L.x,Pt=nt.mesh.position.z-L.z,bt=Math.hypot(dt,Pt),Ht=Y+nt.radius;if(bt>.001&&bt<Ht){const z=dt/bt,ct=Pt/bt,Q=Ht-bt;nt.kind==="table"?(nt.knocked=!0,nt.mesh.position.x+=z*Q*.42,nt.mesh.position.z+=ct*Q*.42,nt.vel.x+=z*(U?X*.85:X*.35),nt.vel.z+=ct*(U?X*.85:X*.35),L.x-=z*Q*.58,L.z-=ct*Q*.58):Ut(nt,z,ct,U?X*.9:X*.38,U||X>4.5)}}}function lt(L,rt=2){let Y=null,U=rt;for(const X of tt){if(!X.isBottle||X.shattered||!X.mesh.visible)continue;const nt=Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z);nt<U&&(U=nt,Y=X)}return Y}function Kt(L){return!L||L.shattered||!L.mesh.visible?!1:(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,!0)}function At(){for(const L of tt)L.knocked=!1,L.shattered=!1,L.mesh.visible=!0,L.mesh.position.copy(L.originPos),L.mesh.rotation.copy(L.originRot||new Fn),L.vel.set(0,0,0),L.angVel.set(0,0,0);wt.visible=!0,Yt.visible=!1,ee.visible=!1}return{root:t,bounds:{minX:-4.25,maxX:4.25,minZ:-2.6,maxZ:2.65},colliders:Xt,hotspots:P,pickupPint:{visible:!1,position:new T(0,-10,0)},pickupBat:wt,update:S,knockPropsNear:$,hitPropsInArc:ht,pushPropsWithMover:gt,sweepBarTopAtX:()=>!1,smashJukebox:()=>!1,isJukeboxSmashed:()=>!1,setHotspotBeacon:(L,rt=16764749)=>{if(!L){Yt.visible=!1;return}Yt.visible=!0,Yt.position.set(L.x,.025,L.z),oe.color.setHex(rt)},setBossAura:(L,rt=!1)=>{if(!L){ee.visible=!1;return}ee.visible=!0,ee.position.set(L.x,.022,L.z),Wt.color.setHex(rt?16766287:16726843)},setPoliceChaos:()=>{},findNearestBottle:lt,takeBottle:Kt,setOnGlassShatter:L=>{vt=L},resetProps:At}}function Zv(i){const t=new Rt;t.visible=!1,i.add(t);const e=14.4,n=-3.45,s=5.4,o=Xd("brown"),a=Wv(),r=new it({map:o,bumpMap:o,bumpScale:.032,roughness:.85}),l=new it({color:1711652,roughness:.45,metalness:.55}),h=new it({color:1720886,roughness:.78}),c=new it({color:15591125,roughness:.8}),d=new it({color:14264389,roughness:.28,metalness:.85}),u=new C(new ue(e+4,5.1),new it({map:a,bumpMap:a,bumpScale:.018,roughness:.74,metalness:.06}));u.rotation.x=-Math.PI/2,u.position.set(0,0,-.95),u.receiveShadow=!0,t.add(u);const f=new C(new Et(e+4,.14,.24),new it({color:10197136,roughness:.82}));f.position.set(0,-.04,1.65),f.receiveShadow=!0,t.add(f);const g=new C(new ue(e+10,8.5),new it({color:2237482,roughness:.82,metalness:.08}));g.rotation.x=-Math.PI/2,g.position.set(0,-.08,5.95),g.receiveShadow=!0,t.add(g);for(let L=-7.5;L<=7.5;L+=2.6){const rt=new C(new ue(1.3,.12),new be({color:15120444}));rt.rotation.x=-Math.PI/2,rt.position.set(L,-.07,4.15),t.add(rt)}const v=new C(new Et(e+4,s,.5),r);v.position.set(0,s/2,n-.25),v.receiveShadow=!0,t.add(v);const m=new C(new Et(e+4.2,.28,.72),l);m.position.set(0,s-.14,n-.12),t.add(m);const p=new us({color:1713712,emissive:3876370,emissiveIntensity:.45,roughness:.08,metalness:.25,clearcoat:1,transparent:!0,opacity:.78}),y=(L,rt)=>{const Y=new Rt;Y.position.set(L,0,n+.02);const U=new C(new ue(rt-.14,2.25),new be({color:4533272}));U.position.set(0,1.82,-.03),Y.add(U);const X=new C(new ue(rt-.1,2.3),p);X.position.set(0,1.82,.02),Y.add(X);const nt=new C(new Et(rt+.12,.1,.14),l);nt.position.set(0,2.98,.02),Y.add(nt);const dt=new C(new Et(rt+.12,.1,.14),l);dt.position.set(0,.66,.02),Y.add(dt),[-rt/2,0,rt/2].forEach(Pt=>{const bt=new C(new Et(.08,2.4,.12),l);bt.position.set(Pt,1.82,.03),Y.add(bt)}),t.add(Y)};y(-3.65,4.1),y(3.65,4.1);const E=new Nd().load("./ice-and-fuel-logo.jpg");E.colorSpace=Ze;const M=new C(new ue(2.6,1.85),new be({map:E}));M.position.set(-3.65,1.92,n+.06),t.add(M);const D=new $e(2672895,3.6,7.5,1.4);D.position.set(-3.65,2,n+.8),t.add(D);const R=Aa("ICE COLD BEER","#ff5238","#ffe066","OPEN LATE · 215 N KIRKWOOD"),I=new C(new ue(2.3,.82),new be({map:R}));I.position.set(3.65,2,n+.06),t.add(I);const O=new $e(16742456,2.8,6.5,1.5);O.position.set(3.65,2,n+.75),t.add(O);const A=new Rt;A.position.set(0,0,n+.04);const b=new C(new Et(2.1,2.95,.16),l);b.position.y=1.48,A.add(b);const N=new C(new ue(1.75,2.15),new be({color:16762992}));N.position.set(0,1.32,.09),A.add(N);const k=new C(new Et(.08,2.2,.06),l);k.position.set(0,1.32,.1),A.add(k),[-.14,.14].forEach(L=>{const rt=new C(new Tt(.018,.018,.34,8),d);rt.position.set(L,1.08,.14),A.add(rt)});const G=Aa("KIRKWOOD ICE & FUEL","#ffffff","#ffd54f","215 N. KIRKWOOD RD"),H=new C(new ue(5.2,.92),new be({map:G}));H.position.set(0,4.18,.08),A.add(H),t.add(A);const K=new Rt;K.position.set(0,3.22,n+.65);const q=new C(new Et(11.6,.12,1.45),h);q.rotation.x=.28,q.castShadow=!0,K.add(q);const st=new C(new Et(11.6,.26,.06),h);st.position.set(0,-.22,.68),K.add(st);for(let L=-5.2;L<=5.2;L+=1.3){const rt=new C(new Et(.18,.27,.07),c);rt.position.set(L,-.22,.685),K.add(rt)}t.add(K);const tt=[];[-5.2,5.2].forEach(L=>{const rt=new Rt;rt.position.set(L,0,1.35);const Y=new C(new Tt(.14,.2,.55,10),l);Y.position.y=.28,rt.add(Y);const U=new C(new Tt(.055,.08,3.4,10),l);U.position.y=2,U.castShadow=!0,rt.add(U);const X=new C(new ve(.22,12,10),new it({color:16771240,emissive:16761940,emissiveIntensity:2}));X.position.y=3.78,rt.add(X);const nt=new $e(16763243,6.2,13,1.4);nt.position.y=3.65,rt.add(nt),t.add(rt),tt.push({light:nt,globe:X})});const vt=new ln,Ct=new Float32Array(330);for(let L=0;L<110;L++)Ct[L*3]=(Math.random()-.5)*40,Ct[L*3+1]=6.5+Math.random()*10,Ct[L*3+2]=-18+Math.random()*14;vt.setAttribute("position",new Pn(Ct,3)),t.add(new kl(vt,new Da({color:16775398,size:.09,transparent:!0,opacity:.8})));const Ut=[];let Dt=null;function me(L){L.shattered||(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,Dt&&Dt(L.mesh.position.clone().add(new T(0,.14,0)),L.glassTint||13929e3))}function ot(L,rt,Y,U,X=!0){L.knocked=!0;const nt=1/Math.max(.5,L.mass||1);L.vel.x+=rt*U*nt,L.vel.z+=Y*U*nt,L.kind==="table"?L.angVel.y+=(Math.random()-.5)*U*.7:(X&&(L.vel.y=Math.max(L.vel.y,(1.8+Math.random()*2.2)*Math.min(1.5,nt))),L.angVel.set((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8))}function Mt(L,rt,Y,U=!1){const X=new Rt,nt=U?2784571:10048284,dt=new it({color:nt,roughness:.14,metalness:.15}),Pt=new C(new Tt(.036,.036,.16,10),dt);Pt.position.y=.08,X.add(Pt);const bt=new C(new Tt(.014,.024,.1,8),dt);bt.position.y=.2,X.add(bt),X.position.set(L,rt,Y),t.add(X),Ut.push({mesh:X,originPos:X.position.clone(),originRot:X.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.14,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:nt,floorY:.06})}function Ft(L,rt){const Y=new Rt;Y.position.set(L,0,rt);const U=new C(new Tt(.54,.52,.05,16),l);U.position.y=.76,U.castShadow=!0,Y.add(U);const X=new C(new Tt(.04,.045,.74,10),l);return X.position.y=.37,Y.add(X),t.add(Y),Ut.push({mesh:Y,originPos:Y.position.clone(),originRot:Y.rotation.clone(),vel:new T,angVel:new T,knocked:!1,radius:.6,mass:2.5,kind:"table",floorY:0}),Mt(L-.14,.79,rt+.06,!1),Mt(L+.15,.79,rt-.06,!0),Y}Ft(-3.4,-1.55);const wt=Ft(3.4,-1.55),Vt=new Rt;Vt.position.set(1.45,0,n+.35),Vt.rotation.set(.24,.25,-.15);const fe=new it({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38}),te=new it({color:1776415,roughness:.85}),Pe=new C(new Tt(.044,.022,.72,12),fe);Pe.position.y=.68,Vt.add(Pe);const Se=new C(new Tt(.022,.019,.32,10),te);Se.position.y=.17,Vt.add(Se);const re=new $e(16764756,1.8,2.5);re.position.set(0,.65,.2),Vt.add(re),t.add(Vt);const F=new Xl(12113151,2497816,.78);t.add(F);const We=new Yl(16769202,1.15);We.position.set(-2.5,6.8,5.2),We.castShadow=!0,t.add(We);const oe=new be({color:16764749,transparent:!0,opacity:.72,side:qe,depthWrite:!1}),Yt=new C(new yi(.46,.64,28),oe);Yt.rotation.x=-Math.PI/2,Yt.position.set(0,.025,0),Yt.visible=!1,t.add(Yt);const Wt=new be({color:16726843,transparent:!0,opacity:.78,side:qe,depthWrite:!1}),ee=new C(new yi(.62,.82,32),Wt);ee.rotation.x=-Math.PI/2,ee.position.set(0,.022,0),ee.visible=!1,t.add(ee);const Xt=[{minX:-5.45,maxX:-4.95,minZ:1.1,maxZ:1.6},{minX:4.95,maxX:5.45,minZ:1.1,maxZ:1.6}],P=[{id:"storefront_window",label:"STOREFRONT GLASS SLAM",pos:new T(-3.65,1.35,-2.85),triggerRadius:2.35,damage:48,tabBonus:25,verb:"slammed against the Ice & Fuel front window!"},{id:"streetlamp",label:"STREETLAMP SMASH",pos:new T(5.2,1.35,1.35),triggerRadius:2.25,damage:46,tabBonus:20,verb:"wrapped around the Kirkwood streetlamp!"},{id:"dining_table",label:"SIDEWALK TABLE SLAM",pos:new T(3.4,.9,-1.55),triggerRadius:2.25,damage:45,tabBonus:20,verb:"slammed through the sidewalk patio table!",prop:wt}];function S(L,rt,Y=1){if(tt.forEach((U,X)=>{const nt=.96+Math.sin(rt*2.2+X)*.04;U.light.intensity=6.2*Y*nt}),D.intensity=3.6*Y,Vt.visible&&(re.intensity=1.4+Math.sin(rt*4.5)*.6),P[2].pos.set(wt.position.x,.9,wt.position.z),Yt.visible){const U=1+Math.sin(rt*6.5)*.14;Yt.scale.set(U,U,1),Yt.rotation.z+=L*1.6}if(ee.visible){const U=1+Math.sin(rt*8)*.12;ee.scale.set(U,U,1),ee.rotation.z-=L*2.2}for(const U of Ut)if(U.knocked)if(U.kind==="table"){U.mesh.position.x+=U.vel.x*L,U.mesh.position.z+=U.vel.z*L,U.mesh.rotation.y+=U.angVel.y*L;const X=Math.pow(.025,L);U.vel.multiplyScalar(X),U.angVel.multiplyScalar(X),U.mesh.position.x=yt.clamp(U.mesh.position.x,-5.8,5.8),U.mesh.position.z=yt.clamp(U.mesh.position.z,-2.5,2.2),U.vel.lengthSq()<.002&&(U.vel.set(0,0,0),U.knocked=!1)}else{U.vel.y-=13.5*L,U.mesh.position.addScaledVector(U.vel,L),U.mesh.rotation.x+=U.angVel.x*L,U.mesh.rotation.y+=U.angVel.y*L;const X=U.floorY??.06;if(U.mesh.position.y<X){if(U.mesh.position.y=X,U.isGlass&&!U.shattered&&Math.abs(U.vel.y)>2.1){me(U);continue}U.vel.y*=-.25;const nt=Math.pow(.06,L);U.vel.x*=nt,U.vel.z*=nt,U.vel.lengthSq()<.01&&(U.knocked=!1)}}}function $(L,rt=2,Y=4.2){let U=!1;for(const X of Ut){if(X.shattered||!X.mesh.visible)continue;if(Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z)<rt+(X.radius||.2)){const dt=X.mesh.position.x-L.x,Pt=X.mesh.position.z-L.z,bt=Math.hypot(dt,Pt)||1;ot(X,dt/bt,Pt/bt,Y,!0),U=!0}}return U}function ht(L,rt,Y,U,X=5.5,nt=!1){let dt=!1,Pt=!1,bt=!1;for(const Ht of Ut){if(Ht.shattered||!Ht.mesh.visible)continue;const z=Ht.mesh.position.x-L.x,ct=Ht.mesh.position.z-L.z,Q=Math.hypot(z,ct);if(Q<=U+(Ht.radius||.2)&&((z*rt+ct*Y)/Math.max(.001,Q)>.1||Q<.85)){if(Ht.isGlass){me(Ht),dt=!0,Pt=!0;continue}ot(Ht,rt,Y,nt?X*1.45:X,!0),dt=!0,bt=!0}}return{hitSomething:dt,hitGlass:Pt,hitWood:bt}}function gt(L,rt,Y,U=!1){const X=Math.hypot(rt.x,rt.z);if(!(X<.45))for(const nt of Ut){if(nt.kind==="small")continue;const dt=nt.mesh.position.x-L.x,Pt=nt.mesh.position.z-L.z,bt=Math.hypot(dt,Pt),Ht=Y+nt.radius;if(bt>.001&&bt<Ht){const z=dt/bt,ct=Pt/bt,Q=Ht-bt;nt.kind==="table"&&(nt.knocked=!0,nt.mesh.position.x+=z*Q*.42,nt.mesh.position.z+=ct*Q*.42,nt.vel.x+=z*(U?X*.85:X*.35),nt.vel.z+=ct*(U?X*.85:X*.35),L.x-=z*Q*.58,L.z-=ct*Q*.58)}}}function lt(L,rt=2){let Y=null,U=rt;for(const X of Ut){if(!X.isBottle||X.shattered||!X.mesh.visible)continue;const nt=Math.hypot(X.mesh.position.x-L.x,X.mesh.position.z-L.z);nt<U&&(U=nt,Y=X)}return Y}function Kt(L){return!L||L.shattered||!L.mesh.visible?!1:(L.shattered=!0,L.knocked=!1,L.mesh.visible=!1,!0)}function At(){for(const L of Ut)L.knocked=!1,L.shattered=!1,L.mesh.visible=!0,L.mesh.position.copy(L.originPos),L.mesh.rotation.copy(L.originRot||new Fn),L.vel.set(0,0,0),L.angVel.set(0,0,0);Vt.visible=!0,Yt.visible=!1,ee.visible=!1}return{root:t,bounds:{minX:-6.1,maxX:6.1,minZ:-2.85,maxZ:2.85},colliders:Xt,hotspots:P,pickupPint:{visible:!1,position:new T(0,-10,0)},pickupBat:Vt,update:S,knockPropsNear:$,hitPropsInArc:ht,pushPropsWithMover:gt,sweepBarTopAtX:()=>!1,smashJukebox:()=>!1,isJukeboxSmashed:()=>!1,setHotspotBeacon:(L,rt=16764749)=>{if(!L){Yt.visible=!1;return}Yt.visible=!0,Yt.position.set(L.x,.025,L.z),oe.color.setHex(rt)},setBossAura:(L,rt=!1)=>{if(!L){ee.visible=!1;return}ee.visible=!0,ee.position.set(L.x,.022,L.z),Wt.color.setHex(rt?16766287:16726843)},setPoliceChaos:()=>{},findNearestBottle:lt,takeBottle:Kt,setOnGlassShatter:L=>{Dt=L},resetProps:At}}function Ur(i,t=!1){const e=i.attributes.position,n=new T;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s),n.x*=.9,n.y*=1.14,n.z*=1.02;const o=n.x,a=n.y,r=n.z;if(a<.02){const l=Math.min(1,(-a+.02)/.19),h=1-l*l*.28;n.x*=h;const c=Math.exp(-Math.pow((a+.075)/.04,2))*Math.exp(-Math.pow((Math.abs(o)-.1)/.04,2));if(n.x+=Math.sign(o)*c*.012,r>.02){const d=Math.exp(-Math.pow((a+.145)/.045,2))*Math.exp(-Math.pow(o/.065,2));n.z+=d*.028,n.y-=d*.012}}if(a>.02&&a<.13){const l=Math.exp(-Math.pow((Math.abs(o)-.13)/.035,2))*Math.exp(-Math.pow((a-.06)/.05,2));n.x-=Math.sign(o)*l*.012}if(r>.03){const l=Math.exp(-Math.pow((a-.052)/.022,2))*Math.exp(-Math.pow(o/.11,2));n.z+=l*.014;const h=Math.exp(-Math.pow((o+.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2)),c=Math.exp(-Math.pow((o-.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2));n.z-=(h+c)*.015;const d=Math.exp(-Math.pow((o+.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2)),u=Math.exp(-Math.pow((o-.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2));n.z+=(d+u)*.015,n.x+=(u-d)*.01;const f=Math.exp(-Math.pow(o/.024,2))*Math.exp(-Math.pow((a+.008)/.038,2)),g=Math.exp(-Math.pow(o/.026,2))*Math.exp(-Math.pow((a+.042)/.022,2));n.z+=f*.024+g*.034;const v=Math.exp(-Math.pow(o/.044,2))*Math.exp(-Math.pow((a+.092)/.018,2));n.z+=v*.014}if(r<-.02&&a>-.02){const l=Math.exp(-Math.pow((a-.03)/.1,2));n.z-=l*.016}t&&n.multiplyScalar(1.012),e.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i}let fa=null;function Jv(){if(fa)return fa;const i=new Tt(.215,.168,.5,14);i.scale(1.06,1,.64);const t=new Tt(.178,.184,.065,14);t.scale(1.07,1,.66);const e=Ur(new ve(.165,34,26),!1),n=Ur(new ve(.165,30,22,Math.PI*.17,Math.PI*.66,Math.PI*.21,Math.PI*.66),!0),s=Ur(new ve(.17,22,16,Math.PI*.08,Math.PI*.84,Math.PI*.58,Math.PI*.42),!1);return s.scale(1.03,1.04,1.06),fa={shadow:new hs(.42,18),pelvis:new Tt(.165,.17,.16,12),belt:new Tt(.17,.17,.05,12),beltBuckle:new Et(.068,.052,.025),chest:i,hem:t,shoulderCap:new ve(.086,10,10),shoulderGlint:new ve(.112,10,8),collar:new xi(.082,.021,8,16),lapel:new Et(.056,.065,.018),placket:new Et(.028,.17,.014),zipperPull:new Et(.014,.024,.014),pocket:new Et(.068,.072,.012),neck:new Tt(.06,.072,.12,12),skull:e,face:n,ear:new ve(.035,10,10),beardShell:s,star:new ds(.038,0),sweatDrop:new Bi(.016,.044,6),upperArm:new yn(.058,.22,6,10),sleeveCuff:new Tt(.064,.062,.038,10),elbowJoint:new ve(.053,8,8),foreArm:new yn(.048,.2,6,10),fist:new ve(.056,10,10),thumb:new yn(.018,.032,4,6),windupAura:new ve(.115,10,8),thigh:new yn(.076,.3,6,10),kneeJoint:new ve(.068,8,8),shin:new yn(.062,.28,6,10),ankleCuff:new Tt(.068,.066,.042,10),shoeSole:new Et(.122,.03,.248),shoeUpper:new Et(.112,.064,.21),shoeToe:new ve(.056,8,8),shoeHeel:new Et(.116,.036,.055)},fa}class jv{constructor(t,e){this.profile={...t},this.scene=e,this.maxHp=t.maxHp||100,this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this.cheerTimer=0,this.position=new T,this.velocity=new T,this.facingAngle=0,this.targetFacing=0,this.walkPhase=Math.random()*Math.PI*2,this.idlePhase=Math.random()*Math.PI*2,this.radius=.42,this.root=new Rt,this.hips=new Rt,this.hips.position.y=.92,this.root.add(this.hips),this.materials={},this._buildRig(),this.applyProfile(this.profile),e.add(this.root)}_buildRig(){const t=Jv(),e=new it({color:15120534,roughness:.62}),n=new it({color:2972219,roughness:.78}),s=new it({color:2113321,roughness:.8}),o=new it({color:3883080,roughness:.82}),a=new it({color:14275783,roughness:.68}),r=new it({color:15592160,roughness:.84}),l=new it({color:13216092,roughness:.3,metalness:.78}),h=new it({color:13686494,roughness:.24,metalness:.85}),c=new it({color:2760474,roughness:.78}),d=new it({color:3875862,roughness:.88}),u=new it({color:1909032,roughness:.75}),f=new it({roughness:.56,metalness:.02}),g=new be({color:16734754,transparent:!0,opacity:0,blending:rs,depthWrite:!1});this.materials={skinMat:e,shirtMat:n,trimMat:s,pantsMat:o,shoeMat:a,soleMat:r,hairMat:c,beardMat:d,hatMat:u,faceMat:f,windupMat:g};const v=new C(t.shadow,new be({color:0,transparent:!0,opacity:.42,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=.012,this.root.add(v),this.shadowDisc=v;const m=new C(t.pelvis,o);m.scale.set(1.12,1,.7),m.castShadow=!0,this.hips.add(m);const p=new C(t.belt,new it({color:1971986,roughness:.5}));p.scale.set(1.14,1,.72),p.position.y=.06,this.hips.add(p);const y=new C(t.beltBuckle,l);y.position.set(0,.06,.125),this.hips.add(y),this.torso=new Rt,this.torso.position.y=.08,this.hips.add(this.torso),this.chestMesh=new C(t.chest,n),this.chestMesh.position.y=.27,this.chestMesh.castShadow=!0,this.chestMesh.receiveShadow=!0,this.torso.add(this.chestMesh),this.bellyMesh=new C(new ve(.245,16,14),n),this.bellyMesh.scale.set(1.06,.92,.98),this.bellyMesh.position.set(0,.16,.085),this.bellyMesh.castShadow=!0,this.bellyMesh.visible=!1,this.torso.add(this.bellyMesh),this.shirtHem=new C(t.hem,s),this.shirtHem.position.y=.045,this.torso.add(this.shirtHem),this.shoulderCaps=[],this.shoulderGlints=[];for(const Zt of[-1,1]){const qt=new C(t.shoulderCap,n);qt.position.set(Zt*.22,.46,0),qt.castShadow=!0,this.torso.add(qt),this.shoulderCaps.push(qt);const de=new C(t.shoulderGlint,g);de.position.set(Zt*.22,.46,.02),de.visible=!1,this.torso.add(de),this.shoulderGlints.push(de)}const E=new C(t.collar,s);E.rotation.x=Math.PI/2+.15,E.position.set(0,.51,.01),this.torso.add(E),this.shirtDetailsGroup=new Rt;for(const Zt of[-1,1]){const qt=new C(t.lapel,s);qt.position.set(Zt*.056,.478,.118),qt.rotation.set(.22,Zt*-.25,Zt*-.38),this.shirtDetailsGroup.add(qt)}const M=new C(t.placket,s);M.position.set(0,.405,.136),this.shirtDetailsGroup.add(M);const D=new C(t.zipperPull,h);D.position.set(0,.445,.144),this.shirtDetailsGroup.add(D);const R=new C(t.pocket,s);R.position.set(.088,.365,.132),R.rotation.y=.26,this.shirtDetailsGroup.add(R),this.torso.add(this.shirtDetailsGroup);const I=new C(t.neck,e);I.position.y=.56,this.torso.add(I),this.headGroup=new Rt,this.headGroup.position.y=.71,this.torso.add(this.headGroup);const O=new C(t.skull,e);O.castShadow=!0,this.headGroup.add(O);const A=new C(t.face,f);this.headGroup.add(A),this.faceMesh=A;for(const Zt of[-1,1]){const qt=new C(t.ear,e);qt.scale.set(.45,1.2,.72),qt.position.set(Zt*.148,-.005,-.008),this.headGroup.add(qt)}this.beardGroup=new Rt,this.headGroup.add(this.beardGroup);const b=new C(t.beardShell,d);b.position.set(0,-.012,.006),b.castShadow=!0,this.beardGroup.add(b);const N=new C(new ve(.085,14,12),d);N.scale.set(1.18,.92,.96),N.position.set(0,-.145,.085),this.beardGroup.add(N);for(const Zt of[-1,1]){const qt=new C(new ve(.068,12,10),d);qt.scale.set(.75,1.15,1.05),qt.position.set(Zt*.088,-.095,.072),this.beardGroup.add(qt);const de=new C(new yn(.024,.08,6,8),d);de.position.set(Zt*.132,-.01,.04),de.rotation.z=Zt*.14,this.beardGroup.add(de)}const k=new C(new yn(.02,.062,6,10),d);k.rotation.z=Math.PI/2,k.position.set(0,-.074,.155),this.beardGroup.add(k),this.chinstrapGroup=new Rt,[[-.128,-.015,.045],[-.118,-.068,.072],[-.088,-.118,.102],[-.044,-.148,.122],[0,-.158,.132],[.044,-.148,.122],[.088,-.118,.102],[.118,-.068,.072],[.128,-.015,.045]].forEach(([Zt,qt,de])=>{const Me=new C(new ve(.024,8,8),d);Me.position.set(Zt,qt,de),Me.scale.set(.9,1,.9),this.chinstrapGroup.add(Me)}),this.chinstrapGroup.visible=!1,this.headGroup.add(this.chinstrapGroup),this.hairShortGroup=new Rt;const H=new C(new ve(.172,20,14,0,Math.PI*2,0,Math.PI*.55),c);H.scale.set(.93,1.12,1.06),H.position.set(0,.02,-.015),H.rotation.x=-.22,this.hairShortGroup.add(H),this.headGroup.add(this.hairShortGroup),this.hairSweptGroup=new Rt;const K=new C(new ve(.168,22,16,0,Math.PI*2,0,Math.PI*.56),c);K.scale.set(.93,1.13,1.06),K.position.set(0,.022,-.022),K.rotation.x=-.34,K.castShadow=!0,this.hairSweptGroup.add(K),[{pos:[-.05,.165,.055],scale:[1.3,.72,1.45],rot:[.22,-.22,.18],r:.062},{pos:[.015,.172,.045],scale:[1.45,.68,1.5],rot:[.18,-.18,-.08],r:.064},{pos:[.075,.155,.032],scale:[1.15,.65,1.35],rot:[.12,-.25,-.32],r:.056},{pos:[0,.168,-.045],scale:[1.55,.68,1.35],rot:[-.2,0,0],r:.068},{pos:[-.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,.12],r:.052},{pos:[.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,-.12],r:.052}].forEach(Zt=>{const qt=new C(new ve(Zt.r,14,12),c);qt.position.set(...Zt.pos),qt.scale.set(...Zt.scale),qt.rotation.set(...Zt.rot),qt.castShadow=!0,this.hairSweptGroup.add(qt)}),this.headGroup.add(this.hairSweptGroup),this.hairWavyGroup=new Rt;const st=new C(new ve(.172,18,14,0,Math.PI*2,0,Math.PI*.54),c);st.scale.set(.95,1.12,1.06),st.position.set(0,.025,-.015),st.rotation.x=-.26,this.hairWavyGroup.add(st),[[-.08,.165,.075,.052],[-.02,.18,.082,.056],[.045,.176,.076,.054],[.095,.155,.055,.048],[-.06,.175,-.01,.058],[.04,.178,-.015,.058],[-.125,.105,.01,.046],[.125,.105,.01,.046]].forEach(([Zt,qt,de,Me],ke)=>{const Ae=new C(new os(Me,1),c);Ae.position.set(Zt,qt,de),Ae.rotation.set(ke*.6,ke*.9,ke*.4),Ae.castShadow=!0,this.hairWavyGroup.add(Ae)}),this.headGroup.add(this.hairWavyGroup),this.sunglassesGroup=new Rt;const vt=new it({color:1118742,roughness:.25,metalness:.25}),Ct=new it({color:592656,roughness:.08,metalness:.85});for(const Zt of[-1,1]){const qt=new C(new Et(.082,.052,.018),vt);qt.position.set(Zt*.055,.022,.168),this.sunglassesGroup.add(qt);const de=new C(new Et(.068,.038,.021),Ct);de.position.set(Zt*.055,.02,.17),this.sunglassesGroup.add(de);const Me=new C(new Et(.012,.016,.16),vt);Me.position.set(Zt*.115,.024,.095),Me.rotation.y=Zt*-.18,this.sunglassesGroup.add(Me)}const Ut=new C(new Et(.045,.014,.016),vt);Ut.position.set(0,.03,.172),this.sunglassesGroup.add(Ut),this.sunglassesGroup.visible=!1,this.headGroup.add(this.sunglassesGroup),this.glassesGroup=new Rt;const Dt=new it({color:1316121,roughness:.28,metalness:.2}),me=new it({color:14677247,transparent:!0,opacity:.24,roughness:.08,metalness:.4});for(const Zt of[-1,1]){const qt=new C(new Et(.078,.011,.014),Dt);qt.position.set(Zt*.054,.046,.17),this.glassesGroup.add(qt);const de=new C(new Et(.074,.01,.014),Dt);de.position.set(Zt*.054,-.002,.17),this.glassesGroup.add(de);const Me=new C(new Et(.01,.056,.014),Dt);Me.position.set(Zt*.091,.022,.17),this.glassesGroup.add(Me);const ke=new C(new Et(.01,.052,.014),Dt);ke.position.set(Zt*.018,.022,.17),this.glassesGroup.add(ke);const Ae=new C(new ue(.068,.044),me);Ae.position.set(Zt*.054,.022,.171),this.glassesGroup.add(Ae);const w=new C(new Et(.01,.012,.155),Dt);w.position.set(Zt*.112,.026,.098),w.rotation.y=Zt*-.18,this.glassesGroup.add(w)}const ot=new C(new Et(.036,.011,.014),Dt);ot.position.set(0,.034,.172),this.glassesGroup.add(ot),this.glassesGroup.visible=!1,this.headGroup.add(this.glassesGroup),this.hairCurlyGroup=new Rt;const Mt=new C(new ve(.176,20,14,0,Math.PI*2,0,Math.PI*.56),c);Mt.scale.set(.98,1.14,1.08),Mt.position.set(0,.03,-.015),Mt.rotation.x=-.24,this.hairCurlyGroup.add(Mt),[[-.08,.175,.06,.062],[0,.195,.05,.066],[.085,.17,.06,.062],[-.13,.13,.04,.06],[.13,.13,.04,.06],[-.165,.06,.02,.064],[-.175,-.02,.01,.066],[-.17,-.105,.01,.068],[-.165,-.185,.02,.064],[-.145,-.255,.03,.056],[.165,.06,.02,.064],[.175,-.02,.01,.066],[.17,-.105,.01,.068],[.165,-.185,.02,.064],[.145,-.255,.03,.056],[-.11,.09,-.12,.072],[0,.11,-.14,.078],[.11,.09,-.12,.072],[-.12,-.03,-.13,.076],[0,-.02,-.15,.082],[.12,-.03,-.13,.076],[-.11,-.14,-.12,.076],[0,-.15,-.135,.08],[.11,-.14,-.12,.076],[-.08,-.24,-.1,.068],[.08,-.24,-.1,.068]].forEach(([Zt,qt,de,Me],ke)=>{const Ae=new C(new os(Me,1),c);Ae.position.set(Zt,qt,de),Ae.rotation.set(ke*.7,ke*1.1,ke*.5),Ae.castShadow=!0,this.hairCurlyGroup.add(Ae)}),this.headGroup.add(this.hairCurlyGroup),this.hairBaldGroup=new Rt,[[-.145,.015,.01,.044],[-.148,.02,-.055,.046],[-.11,.015,-.125,.048],[-.04,.01,-.158,.05],[.04,.01,-.158,.05],[.11,.015,-.125,.048],[.148,.02,-.055,.046],[.145,.015,.01,.044]].forEach(([Zt,qt,de,Me],ke)=>{const Ae=new C(new os(Me,1),c);Ae.position.set(Zt,qt,de),Ae.scale.set(.85,.72,.95),Ae.rotation.set(ke*.5,ke*.7,0),this.hairBaldGroup.add(Ae)}),this.headGroup.add(this.hairBaldGroup),this.hairSpikyGroup=new Rt;const Vt=new C(new ve(.17,18,12,0,Math.PI*2,0,Math.PI*.52),c);Vt.scale.set(.95,1.1,1.05),Vt.position.set(0,.025,-.015),Vt.rotation.x=-.22,this.hairSpikyGroup.add(Vt);const fe=new Bi(.036,.115,6);[[-.08,.2,.08,.35,0,.32],[-.025,.225,.09,.4,0,.1],[.035,.225,.09,.4,0,-.12],[.085,.195,.075,.32,0,-.36],[-.095,.195,.01,.08,0,.42],[-.03,.23,.015,.08,0,.12],[.035,.23,.015,.08,0,-.14],[.095,.195,.01,.08,0,-.42],[-.06,.19,-.065,-.35,0,.28],[0,.21,-.075,-.4,0,0],[.06,.19,-.065,-.35,0,-.28]].forEach(([Zt,qt,de,Me,ke,Ae])=>{const w=new C(fe,c);w.position.set(Zt,qt,de),w.rotation.set(Me,ke,Ae),w.castShadow=!0,this.hairSpikyGroup.add(w)}),this.headGroup.add(this.hairSpikyGroup),this.beanieGroup=new Rt;const Pe=new C(new ve(.176,18,14,0,Math.PI*2,0,Math.PI*.56),u);Pe.scale.set(.95,1.16,1.04),Pe.position.y=.035,this.beanieGroup.add(Pe);const Se=new C(new xi(.162,.032,8,18),u);Se.rotation.x=Math.PI/2,Se.position.y=.068,this.beanieGroup.add(Se),this.headGroup.add(this.beanieGroup),this.capGroup=new Rt;const re=new C(new ve(.176,18,14,0,Math.PI*2,0,Math.PI*.5),u);re.scale.set(.96,1.08,1.05),re.position.y=.042,this.capGroup.add(re);const F=new C(new Et(.24,.022,.16),u);F.position.set(0,.064,.165),F.rotation.x=.08,this.capGroup.add(F),this.hatShadesGroup=new Rt;const We=new it({color:2501168,roughness:.42,metalness:.18}),oe=new it({color:1448994,roughness:.14,metalness:.45}),Yt=new C(new Et(.088,.056,.018),We);Yt.position.set(-.058,.118,.168),Yt.rotation.x=-.34,this.hatShadesGroup.add(Yt);const Wt=new C(new Et(.088,.056,.018),We);Wt.position.set(.058,.118,.168),Wt.rotation.x=-.34,this.hatShadesGroup.add(Wt);const ee=new C(new Et(.072,.042,.02),oe);ee.position.set(-.058,.118,.171),ee.rotation.x=-.34,this.hatShadesGroup.add(ee);const Xt=new C(new Et(.072,.042,.02),oe);Xt.position.set(.058,.118,.171),Xt.rotation.x=-.34,this.hatShadesGroup.add(Xt);const P=new C(new Et(.036,.014,.018),We);P.position.set(0,.128,.172),P.rotation.x=-.34,this.hatShadesGroup.add(P);const S=new os(.042,1);[[-.155,.028,.01],[.155,.028,.01],[-.145,.018,-.06],[.145,.018,-.06]].forEach(([Zt,qt,de])=>{const Me=new C(S,c);Me.position.set(Zt,qt,de),Me.scale.set(.75,.9,1),this.hatShadesGroup.add(Me)}),this.hatShadesGroup.visible=!1,this.capGroup.add(this.hatShadesGroup),this.headGroup.add(this.capGroup),this.policeHatGroup=new Rt;const $=new it({color:1384502,roughness:.65}),ht=new it({color:921622,roughness:.14,metalness:.4}),gt=new it({color:16765516,roughness:.22,metalness:.85}),lt=new C(new Tt(.185,.162,.085,18),$);lt.position.set(0,.16,-.005),this.policeHatGroup.add(lt);const Kt=new C(new Tt(.164,.164,.036,18),ht);Kt.position.set(0,.108,0),this.policeHatGroup.add(Kt);const At=new C(new Et(.24,.018,.14),ht);At.position.set(0,.095,.155),At.rotation.x=.14,this.policeHatGroup.add(At);const L=new C(new ds(.032,0),gt);L.scale.set(.85,1.15,.35),L.position.set(0,.158,.175),this.policeHatGroup.add(L),this.policeHatGroup.visible=!1,this.headGroup.add(this.policeHatGroup),this.dazeGroup=new Rt,this.dazeGroup.position.y=.33,this.dazeGroup.visible=!1,this.dazeStars=[];const rt=new be({color:16767309}),Y=new be({color:16775372});for(let Zt=0;Zt<5;Zt++){const qt=Zt/5*Math.PI*2,de=new C(t.star,Zt%2===0?rt:Y);de.position.set(Math.cos(qt)*.25,0,Math.sin(qt)*.25),this.dazeGroup.add(de),this.dazeStars.push({mesh:de,angle:qt})}this.foamMustache=new C(new yn(.011,.052,4,8),new it({color:16775660,roughness:.85})),this.foamMustache.rotation.z=Math.PI/2,this.foamMustache.position.set(0,-.056,.168),this.foamMustache.visible=!1,this.headGroup.add(this.foamMustache),this.headGroup.add(this.dazeGroup),this.sweatGroup=new Rt,this.sweatGroup.visible=!1,this.sweatDrops=[];const U=new be({color:11463423,transparent:!0,opacity:.85});for(let Zt=0;Zt<3;Zt++){const qt=new C(t.sweatDrop,U);this.sweatGroup.add(qt),this.sweatDrops.push({mesh:qt,side:Zt===1?-1:1,phase:Zt*2.1})}this.headGroup.add(this.sweatGroup);const X=Zt=>{const qt=new Rt;qt.position.set(Zt*.245,.46,0),this.torso.add(qt);const de=new C(t.upperArm,n);de.position.y=-.14,de.castShadow=!0,qt.add(de);const Me=new C(t.sleeveCuff,s);Me.position.y=-.22,qt.add(Me);const ke=new C(new ve(.088,12,10),e);ke.scale.set(1.06,1.32,1.16),ke.position.set(Zt*.022,-.155,.036),ke.castShadow=!0,ke.visible=!1,qt.add(ke);const Ae=new C(new ve(.086,12,10),n);Ae.scale.set(1.12,1.04,1.08),Ae.position.set(Zt*.028,-.02,0),Ae.castShadow=!0,Ae.visible=!1,qt.add(Ae);const w=new Rt;w.position.y=-.275,qt.add(w);const V=new C(t.elbowJoint,e);w.add(V);const Z=new C(t.foreArm,e);Z.position.y=-.13,Z.castShadow=!0,w.add(Z);const J=new C(t.fist,e);J.scale.set(1.04,.96,1.12),J.position.y=-.258,w.add(J);const W=new C(t.thumb,e);W.position.set(-Zt*.044,-.246,.032),W.rotation.set(.4,0,Zt*.55),w.add(W);const ft=new C(t.windupAura,g);return ft.position.y=-.258,ft.visible=!1,w.add(ft),{shoulder:qt,elbow:w,fist:J,upper:de,fore:Z,cuff:Me,bicep:ke,deltoid:Ae,windupAura:ft}};this.leftArm=X(-1),this.rightArm=X(1),this.heldPint=new Rt;const nt=new us({color:16777215,roughness:.06,metalness:.08,clearcoat:1,clearcoatRoughness:.05,transparent:!0,opacity:.34,depthWrite:!1,side:qe}),dt=new us({color:15135480,roughness:.08,metalness:.1,clearcoat:1,transparent:!0,opacity:.55}),Pt=new C(new Tt(.056,.041,.21,16,1,!0),nt);Pt.position.y=.065,this.heldPint.add(Pt);const bt=new C(new Tt(.042,.039,.026,16),dt);bt.position.y=-.027,this.heldPint.add(bt);const Ht=new C(new xi(.055,.004,8,20),dt);Ht.rotation.x=Math.PI/2,Ht.position.y=.17,this.heldPint.add(Ht);const z=new C(new Tt(.049,.036,.162,14),new it({color:16102190,emissive:7356928,emissiveIntensity:.32,roughness:.14,metalness:.05}));z.position.y=.064,this.heldPint.add(z),this.heldPintBeer=z;const ct=new C(new Tt(.052,.049,.034,14),new it({color:16775400,roughness:.85}));ct.position.y=.152,this.heldPint.add(ct),this.heldPintFoam=ct;const Q=new C(new Tt(.011,.018,.085,8),new it({color:16236094,emissive:8013824,emissiveIntensity:.35,roughness:.12,transparent:!0,opacity:.88}));Q.position.set(0,.195,-.025),Q.rotation.x=-.45,Q.visible=!1,this.heldPint.add(Q),this.heldPintStream=Q,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.x=Math.PI/2,this.heldPint.visible=!1,this.rightArm.elbow.add(this.heldPint),this.chugTimer=0,this.heldBat=new Rt;const ut=new it({color:14461292,roughness:.35}),kt=new it({color:1710622,roughness:.85}),Ot=new it({color:13116452,roughness:.4}),he=new C(new Tt(.02,.018,.28,10),kt);he.position.y=.08,this.heldBat.add(he);const Oe=new C(new Tt(.044,.021,.72,12),ut);Oe.position.y=.56,Oe.castShadow=!0,this.heldBat.add(Oe);const Je=new C(new ve(.044,10,8),ut);Je.position.y=.92,this.heldBat.add(Je);const Ee=new C(new Tt(.03,.028,.06,10),Ot);Ee.position.y=.44,this.heldBat.add(Ee),this.heldBat.position.set(0,-.26,.04),this.heldBat.rotation.set(Math.PI*.48,0,-.12),this.heldBat.visible=!1,this.rightArm.elbow.add(this.heldBat),this.hasBat=!1,this.heldBottle=new Rt;const fn=new it({color:9391384,emissive:3874052,emissiveIntensity:.35,roughness:.14,metalness:.15}),Rn=new it({color:16051416,roughness:.7}),Fi=new C(new Tt(.015,.022,.11,8),fn);Fi.position.y=.05,this.heldBottle.add(Fi);const Si=new C(new Tt(.036,.036,.17,10),fn);Si.position.y=.18,Si.castShadow=!0,this.heldBottle.add(Si);const Nn=new C(new Tt(.0375,.0375,.075,10),Rn);Nn.position.y=.18,this.heldBottle.add(Nn),this.heldBottle.position.set(0,-.26,.05),this.heldBottle.rotation.set(Math.PI*.48,0,-.08),this.heldBottle.visible=!1,this.rightArm.elbow.add(this.heldBottle),this.heldBottleGlassMat=fn,this.hasBottle=!1,this.bottleTint=13204264,this.heldDart=new Rt;const zi=new it({color:15134197,roughness:.18,metalness:.92}),ms=new it({color:15253846,roughness:.25,metalness:.85}),Hi=new it({color:16726855,emissive:11146786,emissiveIntensity:.5,side:qe}),oi=new C(new Bi(.01,.075,6),zi);oi.position.y=.12,this.heldDart.add(oi);const Gi=new C(new Tt(.014,.011,.11,8),ms);Gi.position.y=.03,this.heldDart.add(Gi);const ai=new C(new ue(.065,.075),Hi);ai.position.y=-.055,this.heldDart.add(ai);const wi=new C(new ue(.065,.075),Hi);wi.rotation.y=Math.PI/2,wi.position.y=-.055,this.heldDart.add(wi),this.heldDart.position.set(0,-.26,.06),this.heldDart.rotation.set(Math.PI*.5,0,0),this.heldDart.visible=!1,this.rightArm.elbow.add(this.heldDart),this.dartsLeft=0;const Vi=Zt=>{const qt=new Rt;qt.position.set(Zt*.11,-.06,0),this.hips.add(qt);const de=new C(t.thigh,o);de.position.y=-.2,de.castShadow=!0,qt.add(de);const Me=new Rt;Me.position.y=-.395,qt.add(Me);const ke=new C(t.kneeJoint,o);Me.add(ke);const Ae=new C(t.shin,o);Ae.position.y=-.185,Ae.castShadow=!0,Me.add(Ae);const w=new C(t.ankleCuff,o);w.position.y=-.33,Me.add(w);const V=new Rt;V.position.set(0,-.39,.042);const Z=new C(t.shoeSole,r);Z.position.set(0,-.029,.004),Z.castShadow=!0,V.add(Z);const J=new C(t.shoeUpper,a);J.position.set(0,.012,-.008),J.castShadow=!0,V.add(J);const W=new C(t.shoeToe,a);W.scale.set(.98,.56,1.08),W.position.set(0,.004,.088),V.add(W);const ft=new C(t.shoeHeel,r);return ft.position.set(0,.036,-.084),V.add(ft),Me.add(V),{hip:qt,knee:Me,shoe:V}};this.leftLeg=Vi(-1),this.rightLeg=Vi(1)}applyProfile(t){this.profile={...this.profile,...t};const e=this.profile;this.materials.skinMat.color.set(e.skinTone||"#e6b896"),this.materials.pantsMat.color.set(e.pantsColor||"#484d57"),this.materials.shoeMat.color.set(e.shoeColor||"#d9d4c7"),this.materials.hairMat.color.set(e.hairColor||"#2a1f1a"),this.materials.beardMat.color.set(e.beardColor||e.hairColor||"#3b2416"),this.materials.hatMat.color.set(e.hatColor||"#1d2128"),this.materials.trimMat.color.set(e.shirtColor||"#2d5a3b").multiplyScalar(.76),this.materials.shirtMat.map&&(this.materials.shirtMat.map.dispose(),this.materials.shirtMat.map=null),e.shirtPattern==="plaid"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Bv(e.shirtColor||"#566847",e.plaidDark||"#2c3824",e.plaidLight||"#7d9069")):e.shirtPattern==="graphic"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Nv(e.shirtColor||"#f2f0ea",e.graphicText||"WISCONSIN",e.graphicColor||"#b31b24")):e.shirtPattern==="yasss"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Ov()):e.shirtPattern==="tour"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=kv()):e.shirtPattern==="rams"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Fv()):e.shirtPattern==="salomon"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=zv()):e.shirtPattern==="walla_qzip"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Hv()):e.shirtPattern==="police"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=Gv()):e.shirtPattern==="speckle"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=qv(e.shirtColor||"#3a1b2c",e.speckleDot||"#d6b8c4",e.speckleAccent||"#70344e")):this.materials.shirtMat.color.set(e.shirtColor||"#2d5a3b"),this.materials.shirtMat.needsUpdate=!0;const s=!!(e.sleeveless||e.muscular)?this.materials.skinMat:this.materials.shirtMat;this.leftArm.upper.material=s,this.rightArm.upper.material=s,this.leftArm.cuff.visible=!e.sleeveless,this.rightArm.cuff.visible=!e.sleeveless,this.shoulderCaps.forEach(u=>{u.material=e.sleeveless?this.materials.skinMat:this.materials.shirtMat});const o=!!e.muscular;[this.leftArm,this.rightArm].forEach((u,f)=>{const g=f===0?-1:1;u.bicep.visible=o,u.deltoid.visible=o,u.deltoid.material=e.sleeveless?this.materials.skinMat:this.materials.shirtMat,u.shoulder.position.x=g*(o?.285:.245),u.upper.scale.set(o?1.48:1,1,o?1.48:1),u.fore.scale.set(o?1.32:1,1,o?1.32:1),u.fist.scale.set(o?1.24:1.04,o?1.15:.96,o?1.3:1.12),u.cuff.position.y=o?-.075:-.22,u.cuff.scale.set(o?1.42:1,1,o?1.42:1)});const a=!e.sleeveless&&e.shirtPattern!=="graphic"&&e.gender!=="female";if(this.shirtDetailsGroup.visible=a,e.gender==="female"?(this.chestMesh.scale.set(.86,1,.94),this.shirtHem.scale.set(.86,1,.94)):o?(this.chestMesh.scale.set(1.16,1.05,1.16),this.shirtHem.scale.set(.98,1,1.02)):(this.chestMesh.scale.set(1,1,1),this.shirtHem.scale.set(1,1,1)),e.belly){const u=typeof e.belly=="number"?e.belly:1;this.bellyMesh.visible=!0,this.bellyMesh.scale.set(1.06*u,.92*u,.98*u),this.bellyMesh.position.set(0,.16,.075+u*.02)}else this.bellyMesh.visible=!1;this.beardGroup.visible=!!(e.beard&&e.gender!=="female"),this.chinstrapGroup.visible=!!(e.chinstrap&&!e.beard&&e.gender!=="female"),this.sunglassesGroup.visible=!!e.sunglasses,this.glassesGroup.visible=!!(e.glasses&&!e.sunglasses);const r=e.hat==="beanie"||e.hat==="cap"||e.hat==="police";this.beanieGroup.visible=e.hat==="beanie",this.capGroup.visible=e.hat==="cap",this.policeHatGroup&&(this.policeHatGroup.visible=e.hat==="police"),this.capGroup.rotation.y=e.hatBackwards?Math.PI:0,this.hatShadesGroup&&(this.hatShadesGroup.visible=e.hat==="cap"&&!!e.hatShades);const l=e.hairStyle||"short";this.hairCurlyGroup.visible=!r&&l==="curly",this.hairSweptGroup.visible=!r&&l==="swept",this.hairWavyGroup.visible=!r&&l==="wavy",this.hairBaldGroup.visible=!r&&l==="bald",this.hairSpikyGroup.visible=!r&&l==="spiky",this.hairShortGroup.visible=!r&&l!=="curly"&&l!=="swept"&&l!=="wavy"&&l!=="bald"&&l!=="spiky";const h=e.height||1,c=e.build||1;this.root.scale.set(c,h,c);const d=(h+c)*.5;this.headGroup.scale.set(d/c,d/h,d/c),this.materials.faceMat.map&&this.materials.faceMat.map.dispose(),this.materials.faceMat.map=Yv(e),this.materials.faceMat.needsUpdate=!0}setWindupGlow(t,e="both"){this.manualWindupGlow=!!t,this.manualWindupSide=e,t||this._applyWindupVisuals(!1,"both",0)}_applyWindupVisuals(t,e,n){const s=t&&(e==="left"||e==="both"),o=t&&(e==="right"||e==="both");if(this.leftArm.windupAura.visible=s,this.rightArm.windupAura.visible=o,this.shoulderGlints[0].visible=s,this.shoulderGlints[1].visible=o,t){const a=1+n*.42;this.leftArm.windupAura.scale.setScalar(a),this.rightArm.windupAura.scale.setScalar(a),this.shoulderGlints[0].scale.setScalar(.95+n*.25),this.shoulderGlints[1].scale.setScalar(.95+n*.25),this.materials.windupMat.color.setHex(n>.55?16756267:16726815),this.materials.windupMat.opacity=.48+n*.38}else this.materials.windupMat.opacity=0}getHeadWorldPosition(t=new T){return this.headGroup.getWorldPosition(t),t.y+=.35,t}getRightHandWorldPosition(t=new T){return this.rightArm.fist.getWorldPosition(t),t}resetForMatch(t,e,n=0){this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.cheerTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this._applyWindupVisuals(!1,"both",0),this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0,this.velocity.set(0,0,0),this.position.set(t,0,e),this.facingAngle=n,this.targetFacing=n,this.root.position.copy(this.position),this.root.rotation.set(0,n,0),this.hips.position.y=.92,this.hips.rotation.set(0,0,0),this.torso.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.dazeGroup.visible=!1,this.dazeGroup.rotation.set(0,0,0),this.sweatGroup.visible=!1,this.chugTimer=0,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI/2,0,0),this.heldPintBeer.visible=!0,this.heldPintBeer.scale.y=1,this.heldPintBeer.position.y=.064,this.heldPintFoam.visible=!0,this.heldPintFoam.scale.set(1,1,1),this.heldPintFoam.position.y=.152,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}triggerHitFlash(){this.hitFlashTimer=.14,this.materials.shirtMat.emissive.setHex(8925986),this.materials.shirtMat.emissiveIntensity=.85}updateAnimation(t,e){if(this.hitFlashTimer>0&&(this.hitFlashTimer-=t,this.hitFlashTimer<=0&&(this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0)),this.invulnTimer>0&&(this.invulnTimer-=t),this.comboResetTimer>0&&(this.comboResetTimer-=t,this.comboResetTimer<=0&&(this.comboStep=0)),this.state!=="knockdown"&&this.state!=="ko"&&this.state!=="seated"&&this.state!=="bar_dance"){let k=this.targetFacing-this.facingAngle;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;this.facingAngle+=k*Math.min(1,t*14)}this.root.position.copy(this.position),this.root.rotation.y=this.facingAngle;const n=this.state==="ko",s=this.isDazed&&!n;if(this.dazeGroup.visible=s||n,this.dazeGroup.visible){const k=n?2.4:5.4;this.dazeGroup.rotation.y+=t*k,this.dazeGroup.rotation.z=Math.sin(e*(n?2.1:4.2))*.16,this.dazeGroup.position.y=n?.26:.33;for(let G=0;G<this.dazeStars.length;G++){const H=this.dazeStars[G],K=.8+Math.sin(e*9.5+G*1.4)*.32;H.mesh.scale.setScalar(n?K*.88:K),H.mesh.position.y=Math.sin(e*6+H.angle*2)*.032,H.mesh.rotation.y+=t*4.5}}const o=this.isDazed||this.state==="hit"||this.state==="knockdown";if(this.sweatGroup.visible=o,o)for(let k=0;k<this.sweatDrops.length;k++){const G=this.sweatDrops[k],H=(e*2.6+G.phase)%1,K=G.side*(.145+H*.16),q=.08+Math.sin(H*Math.PI)*.13-H*.08,st=.07+Math.sin(G.phase)*.04;G.mesh.position.set(K,q,st),G.mesh.rotation.z=-G.side*(.45+H*1.3);const tt=Math.sin(H*Math.PI);G.mesh.scale.setScalar(Math.max(.01,tt))}const a=this.profile.role!=="player"&&this.state==="punch"&&!this.attackHasHit&&this.stateTimer>.21;if(this.manualWindupGlow||a){const k=this.manualWindupGlow?this.manualWindupSide:this.comboStep===1?"left":"right",G=.5+.5*Math.sin(e*34);this._applyWindupVisuals(!0,k,G)}else this.materials.windupMat.opacity>0&&this._applyWindupVisuals(!1,"both",0);const l=Math.hypot(this.velocity.x,this.velocity.z),h=Math.min(1,t*14);let c=.92,d=0,u=0,f=.05,g=0,v=0,m=0,p=0,y=-.65,E=.2,M=-1.25,D=-.75,R=-.2,I=-1.35,O=0,A=.08,b=0,N=.08;if(this.state==="bar_dance"){const k=e*8.4,G=Math.abs(Math.sin(k)),H=Math.sin(k*.5),K=e%5.5,q=K>4.4?(K-4.4)/1.1*Math.PI*2:0;this.facingAngle=H*.35+q,this.root.rotation.y=this.facingAngle,c=.89+G*.085,u=H*.14,f=-.05+Math.sin(k)*.08,g=H*.32,v=-.06+Math.sin(k)*.12,m=-H*.24,p=H*.16,y=-2.45+Math.sin(k)*.35,E=.42+H*.28,M=-.45-Math.cos(k)*.35,D=-2.45-Math.sin(k)*.35,R=-.42+H*.28,I=-.45+Math.cos(k)*.35,O=-.18+Math.max(0,Math.sin(k))*.36,A=.26+Math.max(0,-Math.sin(k))*.32,b=-.18+Math.max(0,-Math.sin(k))*.36,N=.26+Math.max(0,Math.sin(k))*.32}else if(this.state==="chug"){this.chugTimer+=t;const k=this.chugTimer,G=H=>{const K=Math.max(0,Math.min(1,H));return K*K*(3-2*K)};if(k<.65){const H=G(k/.45);c=.92,f=-.04*H,g=-.08*H,v=-.06*H,m=.06*H,D=-1.32*H-.65*(1-H),R=-.08,I=-.78*H-1.1*(1-H),y=-.35,E=.24,M=-.85,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI*.56,0,0),this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}else if(k<1.05){const H=G((k-.65)/.4);c=.92,f=yt.lerp(-.04,-.1,H),g=yt.lerp(-.08,-.12,H),v=yt.lerp(-.06,-.24,H),m=yt.lerp(.06,.1,H),D=yt.lerp(-1.32,-1.06,H),R=yt.lerp(-.08,-.44,H),I=yt.lerp(-.78,-1.78,H),y=yt.lerp(-.35,-1.15,H),E=yt.lerp(.24,.38,H),M=yt.lerp(-.85,-.75,H),this.heldPint.position.set(yt.lerp(0,-.045,H),-.255,yt.lerp(.06,.085,H)),this.heldPint.rotation.set(yt.lerp(Math.PI*.56,Math.PI*.72,H),0,yt.lerp(0,-.18,H)),this.heldPintStream&&(this.heldPintStream.visible=!1)}else if(k<2.9){const H=G((k-1.05)/1.85),K=Math.sin((k-1.05)*16.5),q=Math.pow(Math.max(0,K),2);c=.92-H*.015+q*.012,f=-.12-H*.16+q*.025,g=-.1,v=-.28-H*.52+q*.085,m=.08,D=-1.08-H*.44+q*.04,R=-.44-H*.05,I=-1.76+H*.24,y=-1.45-Math.sin((k-1.05)*9.5)*.28,E=.42,M=-.65,this.heldPint.position.set(-.048,-.255,.09),this.heldPint.rotation.set(Math.PI*(.74+H*.44),0,-.2);const st=Math.max(.02,1-H*.98);this.heldPintBeer.visible=st>.04,this.heldPintBeer.scale.y=st,this.heldPintBeer.position.y=-.014+st*.081,this.heldPintFoam.position.y=-.008+st*.16,this.heldPintFoam.scale.set(.84+st*.16,Math.max(.35,st),.84+st*.16),this.heldPintStream&&(this.heldPintStream.visible=st>.08,this.heldPintStream.scale.set(.85+q*.3,1,.85+q*.3)),this.foamMustache&&(this.foamMustache.visible=H>.45)}else if(k<3.45){const H=G((k-2.9)/.55),K=Math.sin(H*Math.PI);c=.92,f=yt.lerp(-.26,-.04,H),g=K*.16,v=yt.lerp(-.75,-.08,H),m=-K*.22,D=yt.lerp(-1.5,-.65,H),R=yt.lerp(-.48,-.2,H),I=yt.lerp(-1.52,-1.05,H),y=yt.lerp(-1.45,-1.18,K),E=yt.lerp(.42,.52,K),M=yt.lerp(-.65,-1.68,K),this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(yt.lerp(Math.PI*1.1,Math.PI*.5,H),0,0),this.heldPintBeer.visible=!1,this.heldPintFoam.scale.set(.82,.28,.82),this.heldPintFoam.position.y=-.008,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=H<.6)}else{const H=Math.sin((k-3.45)*7.5);c=.94+Math.abs(H)*.028,f=-.08,g=0,v=-.14,m=0,D=-2.48+H*.16,R=-.38,I=-.25,y=-2.42-H*.18,E=.44,M=-.28,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI*.5,0,0),this.heldPintBeer.visible=!1,this.heldPintFoam.scale.set(.82,.28,.82),this.heldPintFoam.position.y=-.008,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}}else if(this.state==="seated"){const k=Math.sin(e*2.1+this.idlePhase),G=Math.sin(e*.62+this.idlePhase*1.7),H=Math.max(0,Math.sin(e*.45+this.idlePhase*2.3)-.72)*2.4;c=.62+k*.008,f=-.04+k*.035,g=G*.08,m=G*.34,v=-.04+Math.sin(e*1.15+this.idlePhase)*.05-H*.14,p=Math.sin(e*.9+this.idlePhase)*.05,O=-1.35,A=1.35,b=-1.35,N=1.35,y=-.55+k*.04,M=-.7;const K=this.cheerTimer>0?Math.sin(e*14)*.35+.9:0;this.cheerTimer>0&&(this.cheerTimer-=t,f-=.08,v=-.12),D=-.8-K-H*.48,R=-.2+H*.28,I=-.9-H*.42}else if(this.state==="bartender"){const k=Math.sin(e*1.1),G=Math.sin(e*3.2);c=.92+Math.sin(e*2.4)*.01,g=k*.18,m=Math.sin(e*.75+.6)*.28,v=.04+Math.sin(e*1.9)*.04,y=-.45-G*.08,M=-.85,D=-.52+G*.15,R=-.18+Math.cos(e*3.2)*.1,I=-.92}else if(this.state==="bar_slide"){const k=Math.sin(e*22);c=.2,d=Math.PI/2-.08,f=-.14,v=-.35,y=-2.2+k*.25,E=.45,M=-.3,D=-2.2-k*.25,R=-.45,I=-.3,O=.15+k*.22,A=.25,b=.15-k*.22,N=.25}else if(this.state==="ko"||this.state==="knockdown")c=.22,d=-Math.PI/2+.08,f=.06,m=.25,y=-.35,E=.75,M=-.25,D=-.25,R=-.85,I=-.3,O=.12,b=-.08;else if(this.state==="hit")c=.89,f=-.38,g=.28,v=-.28,m=-.22,y=-.4,E=.6,D=-.35,R=-.55,M=-.5,I=-.5;else if(this.state==="grabbed")c=.96,f=.25,v=.15,y=-.9,E=.55,D=-.9,R=-.55,O=.3,b=-.2;else if(this.state==="grab")c=.88,f=.14,y=-1.45,E=.15,M=-.4,D=-1.45,R=-.15,I=-.4;else if(this.state==="punch"){const k=this.profile.role==="player",G=k?.34:.44,H=1-Math.max(0,this.stateTimer/G),K=!k&&H<.42;let q;if(k)q=Math.sin(Math.min(1,H*1.45)*Math.PI);else if(K)q=-Math.sin(H/.42*Math.PI)*.32;else{const st=(H-.42)/.58;q=Math.sin(Math.min(1,st*1.55)*Math.PI)}if(c=.88,f=.2*q,this.hasBat){const st=this.comboStep%2===1?1:-1;g=-1.15*q*st,D=-1.45*q-.55*(1-q),R=-.95*q*st,I=-.25*q-.9*(1-q),y=-1.15*q-.5*(1-q),E=.35*st}else this.comboStep===1?(g=.48*q,y=K?-.35:-1.55*q-.5*(1-q),E=K?.52:.2,M=K?-1.65:-.12*q-1.2*(1-q),D=-.8,I=-1.5):this.comboStep===2?(g=-.58*q,D=K?-.32:-1.62*q-.5*(1-q),R=K?-.56:-.2,I=K?-1.7:-.1*q-1.2*(1-q),y=-.7,M=-1.45):(g=-.95*q,D=K?-.25:-1.5*q-.4*(1-q),R=K?-.75:-.7*q,I=K?-1.7:-.35*q-1.1*(1-q),y=-.5,E=.55);O=-.25*q,b=.25*q}else if(this.state==="shove"){const k=1-Math.max(0,this.stateTimer/.34),G=Math.sin(Math.min(1,k*1.4)*Math.PI);f=.28*G,y=-1.55*G-.55*(1-G),D=-1.55*G-.55*(1-G),M=-.15*G-1.1*(1-G),I=-.15*G-1.1*(1-G)}else if(this.state==="dodge")c=.78,f=.35,y=-.5,D=-.5,O=-.4,A=.65,b=.35,N=.55;else if(this.state==="takedown_atk"){const k=Math.sin(e*16);c=.86,f=.22,g=k*.65,y=-1.45,D=-1.55,M=-.35,I=-.35}else if(this.state==="takedown_vic")c=.84,u=Math.sin(e*22)*.45,f=-.45,y=-.2,E=1.1,D=-.2,R=-1.1;else if(this.isDazed)c=.87,u=Math.sin(e*4.5)*.14,f=.22+Math.cos(e*3.8)*.08,p=Math.sin(e*5.2)*.22,m=Math.cos(e*3.1)*.18,y=-.3,E=.35,M=-.55,D=-.3,R=-.35,I=-.55;else if(l>.22){this.walkPhase+=t*(4.5+l*2.1);const k=Math.sin(this.walkPhase),G=Math.cos(this.walkPhase);c=.9+Math.abs(G)*.045,f=.12,g=-k*.16,O=k*.62,b=-k*.62,A=Math.max(.08,-G*.65+.15),N=Math.max(.08,G*.65+.15),y=-.65-k*.35,D=-.65+k*.35,M=-1.1,I=-1.1}else{const k=Math.sin(e*3.1+this.idlePhase),G=this.profile.role==="regular"&&!this.provoked;c=.91+k*.016,f=(G?.03:.08)+k*.022,g=G?Math.sin(e*.7+this.idlePhase)*.12:this.profile.role==="player"?-.14:.14,m=G?Math.sin(e*.85+this.idlePhase*1.4)*.32:Math.sin(e*1.2+this.idlePhase)*.08,v=k*.03,y=G?-.38+k*.05:-.82+k*.05,D=this.hasBat?-1.35+k*.06:G?-.44-k*.05:-.92-k*.05,R=this.hasBat?-.32:-.2,M=G?-.75:-1.35,I=this.hasBat?-.75:G?-.85:-1.42,O=-.12,b=.14,A=.16,N=.16}this.hips.position.y=yt.lerp(this.hips.position.y,c,h),this.hips.rotation.x=yt.lerp(this.hips.rotation.x,d,h),this.hips.rotation.z=yt.lerp(this.hips.rotation.z,u,h),this.torso.rotation.x=yt.lerp(this.torso.rotation.x,f,h),this.torso.rotation.y=yt.lerp(this.torso.rotation.y,g,h),this.headGroup.rotation.x=yt.lerp(this.headGroup.rotation.x,v,h),this.headGroup.rotation.y=yt.lerp(this.headGroup.rotation.y,m,h),this.headGroup.rotation.z=yt.lerp(this.headGroup.rotation.z,p,h),this.leftArm.shoulder.rotation.x=yt.lerp(this.leftArm.shoulder.rotation.x,y,h),this.leftArm.shoulder.rotation.z=yt.lerp(this.leftArm.shoulder.rotation.z,E,h),this.leftArm.elbow.rotation.x=yt.lerp(this.leftArm.elbow.rotation.x,M,h),this.rightArm.shoulder.rotation.x=yt.lerp(this.rightArm.shoulder.rotation.x,D,h),this.rightArm.shoulder.rotation.z=yt.lerp(this.rightArm.shoulder.rotation.z,R,h),this.rightArm.elbow.rotation.x=yt.lerp(this.rightArm.elbow.rotation.x,I,h),this.leftLeg.hip.rotation.x=yt.lerp(this.leftLeg.hip.rotation.x,O,h),this.leftLeg.knee.rotation.x=yt.lerp(this.leftLeg.knee.rotation.x,A,h),this.rightLeg.hip.rotation.x=yt.lerp(this.rightLeg.hip.rotation.x,b,h),this.rightLeg.knee.rotation.x=yt.lerp(this.rightLeg.knee.rotation.x,N,h)}}function Qv(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=["#ff4fa3","#ffd23f","#38e8b0","#48a8ff","#a855ff","#ff7b3b"];for(let s=180;s>0;s-=14){t.save(),t.translate(128,128),t.rotate(s*.06),t.fillStyle=e[Math.floor(s/14)%e.length],t.beginPath();for(let o=0;o<Math.PI*2;o+=.35){const a=s+Math.sin(o*5+s*.1)*9,r=Math.cos(o)*a,l=Math.sin(o)*a;o===0?t.moveTo(r,l):t.lineTo(r,l)}t.closePath(),t.fill(),t.restore()}const n=new ki(i);return n.colorSpace=Ze,n}function t2(){const i=document.createElement("canvas");i.width=128,i.height=64;const t=i.getContext("2d");t.fillStyle="#7ec96e",t.fillRect(0,0,128,64),t.strokeStyle="#2d6326",t.lineWidth=6,t.strokeRect(4,4,120,56),t.fillStyle="#24521f",t.beginPath(),t.arc(64,32,16,0,Math.PI*2),t.fill(),t.fillStyle="#e8ffe0",t.font="bold 22px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText("$",64,33),t.font="bold 12px sans-serif",t.fillText("20",18,16),t.fillText("20",110,50);const e=new ki(i);return e.colorSpace=Ze,e}class e2{constructor(t){this.scene=t,this.active=!1,this.flightTimer=0,this.flightDuration=6.8,this.dropCooldown=0,this.sparkleCooldown=0,this.direction=1,this.drops=[],this.sparkles=[],this.billGeo=new ue(.32,.16),this.billMat=new it({map:t2(),emissive:4040754,emissiveIntensity:.45,roughness:.45,side:qe}),this.wingMeatGeo=new ve(.11,10,8),this.wingMeatGeo.scale(1.45,.78,.88),this.wingBoneGeo=new Tt(.022,.026,.14,6),this.wingMeatMat=new it({color:12076566,emissive:6036741,emissiveIntensity:.35,roughness:.25}),this.wingBoneMat=new it({color:16050904,roughness:.7}),this.sparkleGeo=new ds(.045,0),this.root=new Rt,this.root.visible=!1,this._buildFairyModel(),t.add(this.root)}_buildFairyModel(){const t=Qv(),e=new it({color:15449504,roughness:.58}),n=new it({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.28,roughness:.65}),s=new it({color:9198123,roughness:.75}),o=new it({color:16732856,emissive:16723610,emissiveIntensity:.8}),a=new it({color:10940671,emissive:14706431,emissiveIntensity:1.15,transparent:!0,opacity:.78,roughness:.15,side:qe});this.body=new Rt,this.root.add(this.body);const r=new C(new Tt(.11,.16,.34,12),n);r.position.y=.02,this.body.add(r),this.leftLeg=new C(new yn(.036,.14,5,8),e),this.leftLeg.position.set(-.055,-.2,-.02),this.body.add(this.leftLeg),this.rightLeg=new C(new yn(.036,.14,5,8),e),this.rightLeg.position.set(.055,-.2,.02),this.body.add(this.rightLeg);const l=new C(new ve(.125,16,14),e);l.position.y=.3,this.body.add(l),[[0,.36,-.04,.115],[-.1,.28,-.03,.075],[.1,.28,-.03,.075],[-.11,.18,-.05,.068],[.11,.18,-.05,.068],[0,.22,-.1,.09]].forEach(([y,E,M,D])=>{const R=new C(new os(D,1),s);R.position.set(y,E,M),this.body.add(R)});const c=new C(new xi(.122,.018,8,18),o);c.rotation.x=Math.PI/2-.12,c.position.set(0,.35,.005),this.body.add(c);const d=new C(new ve(.028,8,8),new be({color:16770125}));d.position.set(.09,.36,.09),this.body.add(d);const u=new it({color:16744661,emissive:12071935,emissiveIntensity:.65,roughness:.1,metalness:.6});for(const y of[-1,1]){const E=new C(new Tt(.034,.034,.012,12),u);E.rotation.x=Math.PI/2,E.position.set(y*.045,.3,.12),this.body.add(E)}const f=new C(new yn(.032,.14,5,8),e);f.position.set(-.14,.1,.04),f.rotation.z=.65,this.body.add(f),this.wandArm=new Rt,this.wandArm.position.set(.13,.14,.04);const g=new C(new yn(.032,.14,5,8),e);g.position.set(.06,.04,.04),g.rotation.z=-.85,this.wandArm.add(g);const v=new C(new Tt(.01,.01,.34,8),new it({color:16765516,emissive:16754176,emissiveIntensity:.8}));v.position.set(.18,.18,.1),v.rotation.z=-.45,this.wandArm.add(v);const m=new C(new ds(.068,0),new be({color:16774010}));m.position.set(.25,.32,.12),this.wandArm.add(m),this.wandStar=m,this.body.add(this.wandArm);const p=y=>{const E=new Rt;E.position.set(y*.07,.12,-.09);const M=new C(new hs(.24,12),a);M.scale.set(1.2,.72,1),M.position.set(y*.22,.1,0),M.rotation.z=y*.35,E.add(M);const D=new C(new hs(.16,12),a);return D.scale.set(1.05,.75,1),D.position.set(y*.15,-.1,0),D.rotation.z=y*-.25,E.add(D),this.body.add(E),E};this.leftWing=p(-1),this.rightWing=p(1),this.glowLight=new $e(16744680,3.2,5.2,1.6),this.glowLight.position.set(0,.2,.25),this.root.add(this.glowLight)}launch(t=!0){this.active=!0,this.flightTimer=0,this.dropCooldown=.25,this.sparkleCooldown=0,this.direction=t?1:-1,this.root.visible=!0,this.root.position.set(t?-7.6:7.6,2.35,-.3)}getHeadWorldPosition(t=new T){return t.copy(this.root.position),t.y+=.62,t}_spawnDrop(t){const e=this.root.position.clone();if(e.y-=.1,t){const n=new Rt,s=new C(this.wingMeatGeo,this.wingMeatMat);n.add(s);const o=new C(this.wingBoneGeo,this.wingBoneMat);o.rotation.z=Math.PI/2,o.position.x=-.14,n.add(o),n.position.copy(e),this.scene.add(n),this.drops.push({type:"wing",mesh:n,vel:new T((Math.random()-.5)*2.2,.6+Math.random()*.8,(Math.random()-.5)*2.4),phase:Math.random()*Math.PI*2,life:16,landed:!1})}else{const n=new C(this.billGeo,this.billMat);n.position.copy(e),n.rotation.set(Math.PI/2,Math.random()*Math.PI,0),this.scene.add(n),this.drops.push({type:"money",mesh:n,vel:new T((Math.random()-.5)*2,-.3,(Math.random()-.5)*2.2),phase:Math.random()*Math.PI*2,life:16,landed:!1})}}_spawnSparkle(){const t=[16737996,16769095,6746367,8322966,13204223],e=t[Math.floor(Math.random()*t.length)],n=new C(this.sparkleGeo,new be({color:e}));n.position.copy(this.root.position).add(new T((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),this.scene.add(n),this.sparkles.push({mesh:n,vel:new T((Math.random()-.5)*1.1,.4+Math.random()*.7,(Math.random()-.5)*1.1),life:.75+Math.random()*.35})}update(t,e,n,s){if(this.active){this.flightTimer+=t;const o=this.flightTimer/this.flightDuration;if(o>=1)this.active=!1,this.root.visible=!1;else{const a=yt.lerp(-7.6*this.direction,7.6*this.direction,o),r=2.35+Math.sin(o*Math.PI*4)*.48+Math.cos(o*Math.PI*2)*.16,l=.25+Math.sin(o*Math.PI*3)*1.85,h=this.root.position.x,c=this.root.position.z;this.root.position.set(a,r,l),this.root.rotation.y=Math.atan2(a-h,l-c),this.body.rotation.x=.28,this.body.rotation.z=Math.sin(e*5.5)*.16;const d=Math.sin(e*34)*.85;this.leftWing.rotation.y=.35+d,this.rightWing.rotation.y=-.35-d,this.wandArm.rotation.x=Math.sin(e*10)*.45,this.wandStar.rotation.y+=t*7,this.leftLeg.rotation.x=Math.sin(e*14)*.45,this.rightLeg.rotation.x=-Math.sin(e*14)*.45,this.glowLight.color.setHSL(e*.45%1,.9,.65),this.dropCooldown-=t,this.dropCooldown<=0&&o>.08&&o<.92&&(this.dropCooldown=.28,this._spawnDrop(Math.random()<.48)),this.sparkleCooldown-=t,this.sparkleCooldown<=0&&(this.sparkleCooldown=.045,this._spawnSparkle())}}for(let o=this.sparkles.length-1;o>=0;o--){const a=this.sparkles[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),a.mesh.material.dispose(),this.sparkles.splice(o,1);continue}a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*6,a.mesh.rotation.y+=t*8,a.mesh.scale.setScalar(Math.max(.05,a.life*1.4))}for(let o=this.drops.length-1;o>=0;o--){const a=this.drops[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),this.drops.splice(o,1);continue}if(a.landed)a.mesh.rotation.y+=t*1.8,a.mesh.position.y=(a.type==="money"?.06:.12)+Math.sin(e*4+a.phase)*.03;else{a.type==="money"?(a.vel.y=-.85,a.mesh.position.x+=(a.vel.x*.35+Math.sin(e*5.2+a.phase)*.65)*t,a.mesh.position.y+=a.vel.y*t,a.mesh.position.z+=(a.vel.z*.35+Math.cos(e*4.4+a.phase)*.45)*t,a.mesh.rotation.x=Math.PI/2+Math.sin(e*6+a.phase)*.55,a.mesh.rotation.z=Math.cos(e*5+a.phase)*.45):(a.vel.y-=9.5*t,a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*5,a.mesh.rotation.y+=t*6),a.mesh.position.x=yt.clamp(a.mesh.position.x,-6.3,6.3),a.mesh.position.z=yt.clamp(a.mesh.position.z,-1,3.4);const r=a.type==="money"?.04:.1;a.mesh.position.y<=r&&(a.mesh.position.y=r,a.landed=!0,a.type==="money"&&a.mesh.rotation.set(-Math.PI/2,a.mesh.rotation.y,0))}if(n&&a.mesh.position.y<1.2&&Math.hypot(n.x-a.mesh.position.x,n.z-a.mesh.position.z)<1.05){const l=a.mesh.position.clone().add(new T(0,.5,0));this.scene.remove(a.mesh),this.drops.splice(o,1),s&&s(a.type,l)}}}reset(){this.active=!1,this.root.visible=!1,this.flightTimer=0;for(const t of this.drops)this.scene.remove(t.mesh);this.drops=[];for(const t of this.sparkles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.sparkles=[]}}class n2{constructor(){this.ctx=null,this.masterGain=null,this.sfxGain=null,this.musicGain=null,this.compressor=null,this._cachedNoise=null,this._driveCurve=null,this._iosUnlocked=!1,this._visibilityBound=!1,this._punchToggle=0,this.muted=!1,this.musicTimer=null,this.beatStep=0,this.isMusicPlaying=!1}ensure(){if(!(typeof window>"u")){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-9,this.compressor.knee.value=16,this.compressor.ratio.value=6,this.compressor.attack.value=.003,this.compressor.release.value=.14,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:1,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.96,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.72,this.sfxGain.connect(this.compressor),this.musicGain.connect(this.compressor),this.compressor.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this._cachedNoise=this._createNoiseBuffer(1.5),this._driveCurve=this._makeDistortionCurve(28),this.ctx.addEventListener?.("statechange",()=>{this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}),!this._visibilityBound&&typeof document<"u"&&(this._visibilityBound=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&this.ctx&&!this.muted&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}))}this.ctx&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}}unlock(){if(this.ensure(),!this.ctx)return!1;try{if((this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{}),!this._iosUnlocked||this.ctx.state!=="running"){const t=this.ctx.createBuffer(1,1,22050),e=this.ctx.createBufferSource();e.buffer=t,e.connect(this.ctx.destination),typeof e.start=="function"?e.start(0):typeof e.noteOn=="function"&&e.noteOn(0),e.onended=()=>{e.disconnect(),this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}}return!0}catch{return!1}}toggleMute(){if(this.muted=!this.muted,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.012)}return this.muted}_createNoiseBuffer(t=1.5){const e=this.ctx.sampleRate,n=Math.max(1,Math.floor(e*t)),s=this.ctx.createBuffer(1,n,e),o=s.getChannelData(0);for(let a=0;a<n;a++)o[a]=Math.random()*2-1;return s}_makeDistortionCurve(t=24){const n=new Float32Array(256),s=Math.PI/180;for(let o=0;o<256;o++){const a=o*2/256-1;n[o]=(3+t)*a*20*s/(Math.PI+t*Math.abs(a))}return n}_noiseBuffer(t=.25){return this._cachedNoise&&t<=this._cachedNoise.duration?this._cachedNoise:this._createNoiseBuffer(t)}_spawnNoise(t,e){const n=this._noiseBuffer(t),s=this.ctx.createBufferSource();s.buffer=n;const o=Math.max(0,n.duration-t-.02),a=o>0?Math.random()*o:0;return s.start(e,a,t),s}_sfxOut(){return this.sfxGain||this.ctx.destination}_musicOut(){return this.musicGain||this.ctx.destination}playWhoosh(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=t?.19:.14,s=.92+Math.random()*.16,o=this._spawnNoise(n,e),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime((t?760:980)*s,e),a.frequency.exponentialRampToValueAtTime((t?210:280)*s,e+n*.88),a.Q.value=t?1.3:1.7;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,e),r.gain.linearRampToValueAtTime(t?.24:.17,e+.03),r.gain.exponentialRampToValueAtTime(.001,e+n),o.connect(a).connect(r).connect(this._sfxOut())}playDodgeWhoosh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.18,t),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(420,t),s.frequency.exponentialRampToValueAtTime(1650,t+.055),s.frequency.exponentialRampToValueAtTime(340,t+.17),s.Q.value=1.9;const o=this.ctx.createGain();o.gain.setValueAtTime(.01,t),o.gain.linearRampToValueAtTime(.24,t+.04),o.gain.exponentialRampToValueAtTime(.001,t+.175),n.connect(s).connect(o).connect(e);const a=this._spawnNoise(.06,t+.015),r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2400,t+.015);const l=this.ctx.createGain();l.gain.setValueAtTime(.08,t+.015),l.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(l).connect(e)}playPunch(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut(),s=.95+Math.random()*.1;let o=1;if(t===!0||t===3||t==="haymaker"||t==="heavy"?o=3:t===2||t==="cross"?o=2:t===1||t==="jab"?o=1:(this._punchToggle=(this._punchToggle+1)%2,o=this._punchToggle===0?1:2),o===3){const d=this.ctx.createOscillator();d.type="sine",d.frequency.setValueAtTime(160*s,e),d.frequency.exponentialRampToValueAtTime(28,e+.28);const u=this.ctx.createGain();u.gain.setValueAtTime(.76,e),u.gain.exponentialRampToValueAtTime(.001,e+.31),d.connect(u).connect(n),d.start(e),d.stop(e+.33);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(240*s,e),f.frequency.exponentialRampToValueAtTime(48,e+.18);const g=this.ctx.createWaveShaper();g.curve=this._driveCurve;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(720,e);const m=this.ctx.createGain();m.gain.setValueAtTime(.45,e),m.gain.exponentialRampToValueAtTime(.001,e+.2),f.connect(g).connect(v).connect(m).connect(n),f.start(e),f.stop(e+.22);const p=this._spawnNoise(.16,e),y=this.ctx.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(3200,e),y.frequency.exponentialRampToValueAtTime(280,e+.15);const E=this.ctx.createGain();E.gain.setValueAtTime(.52,e),E.gain.exponentialRampToValueAtTime(.001,e+.155),p.connect(y).connect(E).connect(n);return}if(o===2){const d=this.ctx.createOscillator();d.type="sine",d.frequency.setValueAtTime(178*s,e),d.frequency.exponentialRampToValueAtTime(40,e+.16);const u=this.ctx.createGain();u.gain.setValueAtTime(.52,e),u.gain.exponentialRampToValueAtTime(.001,e+.175),d.connect(u).connect(n),d.start(e),d.stop(e+.19);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(310*s,e),f.frequency.exponentialRampToValueAtTime(84,e+.085);const g=this.ctx.createGain();g.gain.setValueAtTime(.28,e),g.gain.exponentialRampToValueAtTime(.001,e+.095),f.connect(g).connect(n),f.start(e),f.stop(e+.1);const v=this._spawnNoise(.12,e),m=this.ctx.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(2400,e),m.frequency.exponentialRampToValueAtTime(360,e+.11);const p=this.ctx.createGain();p.gain.setValueAtTime(.34,e),p.gain.exponentialRampToValueAtTime(.001,e+.115),v.connect(m).connect(p).connect(n);return}const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(208*s,e),a.frequency.exponentialRampToValueAtTime(54,e+.11);const r=this.ctx.createGain();r.gain.setValueAtTime(.42,e),r.gain.exponentialRampToValueAtTime(.001,e+.125),a.connect(r).connect(n),a.start(e),a.stop(e+.13);const l=this._spawnNoise(.085,e),h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1950*s,e),h.frequency.exponentialRampToValueAtTime(520,e+.08),h.Q.value=1.1;const c=this.ctx.createGain();c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+.08),l.connect(h).connect(c).connect(n)}playComboMilestone(t=3){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut();let s=329.63;t>=12?s=493.88:t>=8?s=440:t>=5&&(s=392);const o=t>=8?[s,s*1.25,s*1.5,s*2]:[s,s*1.5,s*2];o.forEach((a,r)=>{const l=e+r*.032,h=this.ctx.createOscillator();h.type=r===0?"sawtooth":"triangle",h.frequency.setValueAtTime(a,l);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2800,l),c.frequency.exponentialRampToValueAtTime(900,l+.28);const d=this.ctx.createGain();d.gain.setValueAtTime(.001,l),d.gain.linearRampToValueAtTime(r===o.length-1?.14:.11,l+.015),d.gain.exponentialRampToValueAtTime(.001,l+.34),h.connect(c).connect(d).connect(n),h.start(l),h.stop(l+.36)})}playFairyChime(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[523.25,659.25,783.99,987.77,1046.5,1318.5,1567.98,2093].forEach((s,o)=>{const a=t+o*.055,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(s,a);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.15,a+.015),l.gain.exponentialRampToValueAtTime(.001,a+.42),r.connect(l).connect(e),r.start(a),r.stop(a+.45)})}playCashPickup(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[1174.66,1567.98].forEach((n,s)=>{const o=t+s*.06,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.16,o),r.gain.exponentialRampToValueAtTime(.001,o+.22),a.connect(r).connect(e),a.start(o),a.stop(o+.24)})}playTableScrape(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.9+Math.random()*.2,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(118*n,t),s.frequency.linearRampToValueAtTime(86*n,t+.12),s.frequency.linearRampToValueAtTime(132*n,t+.24);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(340,t),o.Q.value=3.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,t),a.gain.linearRampToValueAtTime(.22,t+.04),a.gain.exponentialRampToValueAtTime(.001,t+.26),s.connect(o).connect(a).connect(e),s.start(t),s.stop(t+.28);const r=this._spawnNoise(.26,t),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(680*n,t),l.frequency.linearRampToValueAtTime(1020*n,t+.14),l.frequency.linearRampToValueAtTime(480*n,t+.25),l.Q.value=2;const h=this.ctx.createGain();h.gain.setValueAtTime(.01,t),h.gain.linearRampToValueAtTime(.18,t+.035),h.gain.exponentialRampToValueAtTime(.001,t+.25),r.connect(l).connect(h).connect(e)}playButtonTap(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(760,t),n.frequency.exponentialRampToValueAtTime(380,t+.038);const s=this.ctx.createGain();s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.042),n.connect(s).connect(e),n.start(t),n.stop(t+.048)}playWoodSlam(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(148,t),n.frequency.exponentialRampToValueAtTime(34,t+.27);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(460,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.62,t),o.gain.exponentialRampToValueAtTime(.001,t+.29),n.connect(s).connect(o).connect(e),n.start(t),n.stop(t+.31);const a=this._spawnNoise(.19,t),r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1200,t),r.Q.value=.9;const l=this.ctx.createGain();l.gain.setValueAtTime(.38,t),l.gain.exponentialRampToValueAtTime(.001,t+.185),a.connect(r).connect(l).connect(e)}playBatCrack(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.96+Math.random()*.08,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(560*n,t),s.frequency.exponentialRampToValueAtTime(140,t+.095);const o=this.ctx.createGain();o.gain.setValueAtTime(.7,t),o.gain.exponentialRampToValueAtTime(.001,t+.145),s.connect(o).connect(e),s.start(t),s.stop(t+.16);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(1320*n,t),a.frequency.exponentialRampToValueAtTime(640,t+.065);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(e),a.start(t),a.stop(t+.085);const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(135,t),l.frequency.exponentialRampToValueAtTime(36,t+.18);const h=this.ctx.createGain();h.gain.setValueAtTime(.45,t),h.gain.exponentialRampToValueAtTime(.001,t+.19),l.connect(h).connect(e),l.start(t),l.stop(t+.2);const c=this._spawnNoise(.09,t),d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(2100,t),d.Q.value=1.9;const u=this.ctx.createGain();u.gain.setValueAtTime(.58,t),u.gain.exponentialRampToValueAtTime(.001,t+.085),c.connect(d).connect(u).connect(e)}playGlassCrash(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[2450,3180,4280,5620,3890].forEach((r,l)=>{const h=t+l*.015,c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(r+Math.random()*220,h);const d=this.ctx.createGain();d.gain.setValueAtTime(.085,h),d.gain.exponentialRampToValueAtTime(.001,t+.22+l*.03),c.connect(d).connect(e),c.start(h),c.stop(t+.32)});const s=this._spawnNoise(.16,t),o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(3800,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.15,t),a.gain.exponentialRampToValueAtTime(.001,t+.155),s.connect(o).connect(a).connect(e)}playBeerSpray(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.46,t),s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(2200,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.25,t),o.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(s).connect(o).connect(e)}playRecordScratch(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(640,t),n.frequency.exponentialRampToValueAtTime(110,t+.16),n.frequency.exponentialRampToValueAtTime(790,t+.24),n.frequency.exponentialRampToValueAtTime(88,t+.38);const s=this.ctx.createGain();s.gain.setValueAtTime(.23,t),s.gain.exponentialRampToValueAtTime(.001,t+.4),n.connect(s).connect(e),n.start(t),n.stop(t+.42);const o=this._spawnNoise(.35,t),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1800,t),a.Q.value=2.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(a).connect(r).connect(e)}playPintDrink(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[330,440,587,660].forEach((n,s)=>{const o=t+s*.07,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.17,o),r.gain.exponentialRampToValueAtTime(.001,o+.18),a.connect(r).connect(e),a.start(o),a.stop(o+.2)})}playChugCelebration(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();for(let r=0;r<5;r++){const l=t+.55+r*.34,h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(160,l),h.frequency.exponentialRampToValueAtTime(340,l+.12),h.frequency.exponentialRampToValueAtTime(140,l+.22);const c=this.ctx.createGain();c.gain.setValueAtTime(.01,l),c.gain.linearRampToValueAtTime(.29,l+.06),c.gain.exponentialRampToValueAtTime(.001,l+.24),h.connect(c).connect(e),h.start(l),h.stop(l+.26)}const n=t+2.45,s=this._spawnNoise(.55,n),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1100,n),o.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,n),a.gain.linearRampToValueAtTime(.22,n+.08),a.gain.exponentialRampToValueAtTime(.001,n+.54),s.connect(o).connect(a).connect(e),[220,277.18,329.63,440].forEach(r=>{const l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createGain();h.gain.setValueAtTime(.12,n),h.gain.exponentialRampToValueAtTime(.001,n+1.15),l.connect(h).connect(e),l.start(n),l.stop(n+1.2)})}playCrowdOoh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[215,272,328,392].forEach((n,s)=>{const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(n*(1.14+s*.015),t),o.frequency.exponentialRampToValueAtTime(n*.86,t+.44);const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=640+s*70,a.Q.value=2.4;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,t),r.gain.linearRampToValueAtTime(.075,t+.06),r.gain.exponentialRampToValueAtTime(.001,t+.47),o.connect(a).connect(r).connect(e),o.start(t),o.stop(t+.5)})}playKO(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(26,t+.65);const s=this.ctx.createGain();s.gain.setValueAtTime(.75,t),s.gain.exponentialRampToValueAtTime(.001,t+.72),n.connect(s).connect(e),n.start(t),n.stop(t+.75),[880,1318.5,2112].forEach((l,h)=>{const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,t+.03);const d=this.ctx.createGain();d.gain.setValueAtTime(h===0?.16:.07,t+.03),d.gain.exponentialRampToValueAtTime(.001,t+.82),c.connect(d).connect(e),c.start(t+.03),c.stop(t+.85)});const o=this._spawnNoise(.28,t),a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1600,t),a.frequency.exponentialRampToValueAtTime(140,t+.27);const r=this.ctx.createGain();r.gain.setValueAtTime(.32,t),r.gain.exponentialRampToValueAtTime(.001,t+.27),o.connect(a).connect(r).connect(e)}_playGuitarStab(t,e,n=.26,s=.075){const o=this._musicOut(),a=this.ctx.createWaveShaper();a.curve=this._driveCurve;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1150,e),r.Q.value=.85;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(s,e+.012),l.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(r).connect(l).connect(o),t.forEach(h=>{const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(h,e),c.connect(a),c.start(e),c.stop(e+n+.02)})}startJukebox(){if(this.isMusicPlaying)return;this.isMusicPlaying=!0;const t=[82.41,82.41,98,103.83,123.47,110,98,82.41,82.41,82.41,123.47,138.59,146.83,138.59,123.47,98,110,110,130.81,138.59,164.81,146.83,130.81,110,123.47,123.47,146.83,123.47,110,98,92.5,82.41],e={0:{freqs:[164.81,246.94,329.63],dur:.28,gain:.072},6:{freqs:[196,293.66],dur:.16,gain:.055},8:{freqs:[164.81,246.94,329.63],dur:.24,gain:.068},13:{freqs:[293.66,392],dur:.15,gain:.05},16:{freqs:[220,329.63,440],dur:.3,gain:.072},22:{freqs:[196,293.66],dur:.16,gain:.055},24:{freqs:[246.94,369.99],dur:.24,gain:.07},28:{freqs:[220,329.63],dur:.2,gain:.065},30:{freqs:[196,246.94],dur:.15,gain:.055}};this.musicTimer=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime,s=this.beatStep%32,o=s%8;this.beatStep++;const a=this._musicOut(),r=t[s],l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(r,n);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(o===0?520:380,n),c.frequency.exponentialRampToValueAtTime(160,n+.19);const d=this.ctx.createGain();if(d.gain.setValueAtTime(o===0?.11:.085,n),d.gain.exponentialRampToValueAtTime(.001,n+.21),l.connect(d),h.connect(c).connect(d),d.connect(a),l.start(n),h.start(n),l.stop(n+.22),h.stop(n+.22),o===0||o===4||s%16===11){const E=this.ctx.createOscillator();E.type="sine",E.frequency.setValueAtTime(125,n),E.frequency.exponentialRampToValueAtTime(36,n+.1);const M=this.ctx.createGain();M.gain.setValueAtTime(o===0?.18:.14,n),M.gain.exponentialRampToValueAtTime(.001,n+.12),E.connect(M).connect(a),E.start(n),E.stop(n+.13)}if(o===2||o===6){const E=this._spawnNoise(.11,n),M=this.ctx.createBiquadFilter();M.type="bandpass",M.frequency.setValueAtTime(1650,n),M.Q.value=.9;const D=this.ctx.createGain();D.gain.setValueAtTime(.085,n),D.gain.exponentialRampToValueAtTime(.001,n+.105),E.connect(M).connect(D).connect(a);const R=this.ctx.createOscillator();R.type="triangle",R.frequency.setValueAtTime(195,n),R.frequency.exponentialRampToValueAtTime(95,n+.06);const I=this.ctx.createGain();I.gain.setValueAtTime(.075,n),I.gain.exponentialRampToValueAtTime(.001,n+.065),R.connect(I).connect(a),R.start(n),R.stop(n+.07)}const u=s===15||s===31,f=u?.17:.045,g=this._spawnNoise(f,n),v=this.ctx.createBiquadFilter();v.type="highpass",v.frequency.setValueAtTime(u?5800:7200,n);const m=this.ctx.createGain(),p=u?.045:o%2===0?.036:.022;m.gain.setValueAtTime(p,n),m.gain.exponentialRampToValueAtTime(.001,n+f),g.connect(v).connect(m).connect(a);const y=e[s];y&&(o===0||Math.random()<.78)&&this._playGuitarStab(y.freqs,n,y.dur,y.gain)},215)}stopJukebox(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null),this.isMusicPlaying=!1}playElectricZap(){if(this.ensure(),!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.sfxGain,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(1450,t),n.frequency.exponentialRampToValueAtTime(180,t+.08),n.frequency.setValueAtTime(980,t+.09),n.frequency.exponentialRampToValueAtTime(110,t+.22);const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1800,t),s.Q.value=1.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(s).connect(o).connect(e),n.start(t),n.stop(t+.25);const a=this._spawnNoise(.18,t),r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2800,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.22,t),l.gain.exponentialRampToValueAtTime(.001,t+.18),a.connect(r).connect(l).connect(e)}playJukeboxSmash(){if(this.playRecordScratch(),this.playGlassCrash(),this.playElectricZap(),this.ctx&&this.musicGain&&!this.muted){const t=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(t),this.musicGain.gain.setValueAtTime(.06,t),this.musicGain.gain.setValueAtTime(.06,t+1.45),this.musicGain.gain.linearRampToValueAtTime(.72,t+2.4)}}playPoliceSiren(){if(this.ensure(),!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.sfxGain;for(let n=0;n<3;n++){const s=t+n*.62,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(660,s),o.frequency.linearRampToValueAtTime(1180,s+.31),o.frequency.linearRampToValueAtTime(640,s+.6);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(2200,s);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,s),r.gain.linearRampToValueAtTime(.16,s+.05),r.gain.setValueAtTime(.15,s+.52),r.gain.exponentialRampToValueAtTime(.001,s+.61),o.connect(a).connect(r).connect(e),o.start(s),o.stop(s+.62)}}playDartThrow(){if(this.ensure(),!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.sfxGain,n=this._spawnNoise(.09,t),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(3400,t),s.frequency.exponentialRampToValueAtTime(1200,t+.085),s.Q.value=2.4;const o=this.ctx.createGain();o.gain.setValueAtTime(.22,t),o.gain.exponentialRampToValueAtTime(.001,t+.088),n.connect(s).connect(o).connect(e)}playDartHit(){if(this.ensure(),!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.sfxGain,n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(420,t),n.frequency.exponentialRampToValueAtTime(110,t+.07);const s=this.ctx.createGain();s.gain.setValueAtTime(.32,t),s.gain.exponentialRampToValueAtTime(.001,t+.075),n.connect(s).connect(e),n.start(t),n.stop(t+.08)}}const i2=180,s2=3,o2=12,a2=36,kh=[15254670,13210197,11037748,15980972],pa=[14207670,12759450,15261648],Fh=[16777215,14743039,12118271],zh=[16769126,16760366,16777215,16751398];class r2{constructor(t){this.scene=t,this.particles=[],this.flashes=[],this.sparkGeo=new Et(.048,.048,.14),this.foamGeo=new ve(.055,6,5),this.ringGeo=new yi(.1,.24,20),this.splinterGeo=new Et(.036,.016,.19),this.dustGeo=new Gl(.085,0),this.starGeo=new ds(.09,0),this.sweatGeo=new Et(.026,.026,.095),this._geosByType={spark:this.sparkGeo,foam:this.foamGeo,splinter:this.splinterGeo,star:this.starGeo,sweat:this.sweatGeo},this._matCache=new Map,this._meshPools={spark:[],foam:[],splinter:[],star:[],sweat:[]},this._lightPool=[];for(let e=0;e<s2;e++){const n=new $e(16777215,0,4.2);n.position.set(0,-20,0),this.scene.add(n),this._lightPool.push({light:n,life:0,maxLife:.18,peakIntensity:0})}this._ringPool=[];for(let e=0;e<o2;e++){const n=new be({color:16764764,transparent:!0,opacity:0,side:qe,depthWrite:!1}),s=new C(this.ringGeo,n);s.visible=!1,this.scene.add(s),this._ringPool.push({mesh:s,mat:n,life:0,maxLife:.2,delay:0,startScale:.8,endScale:5,startOpacity:.92})}this._dustPool=[];for(let e=0;e<a2;e++){const n=new be({color:pa[e%pa.length],transparent:!0,opacity:0,depthWrite:!1}),s=new C(this.dustGeo,n);s.visible=!1,this.scene.add(s),this._dustPool.push({mesh:s,mat:n,vel:new T,life:0,maxLife:.45,startScale:.65,endScale:2.6,startOpacity:.52,rotSpeed:0})}this._tmpPos=new T,this._tmpDir=new T,this._tmpLook=new T}_getMat(t){let e=this._matCache.get(t);return e||(e=new be({color:t}),this._matCache.set(t,e)),e}_acquireMesh(t,e){const n=this._meshPools[t],s=this._getMat(e);if(n.length>0){const a=n.pop();return a.material=s,a.visible=!0,a.scale.set(1,1,1),a.rotation.set(0,0,0),a}const o=new C(this._geosByType[t],s);return this.scene.add(o),o}_releaseParticle(t){const e=this.particles[t];e.mesh.visible=!1,this._meshPools[e.type].push(e.mesh);const n=this.particles.length-1;t!==n&&(this.particles[t]=this.particles[n]),this.particles.pop()}_pushParticle(t){this.particles.length>=i2&&this._releaseParticle(0),this.particles.push(t)}_spawnLight(t,e,n=6.5,s=3.8,o=.18){let a=this._lightPool[0];for(let r=0;r<this._lightPool.length;r++){if(this._lightPool[r].life<=0){a=this._lightPool[r];break}this._lightPool[r].life<a.life&&(a=this._lightPool[r])}a.light.position.set(t.x,t.y,t.z),a.light.color.setHex(e),a.light.distance=s,a.light.intensity=n,a.peakIntensity=n,a.life=o,a.maxLife=o}_spawnRing(t,e,n=.18,s=5.2,o=.85,a=.92,r=0){let l=this._ringPool[0];for(let h=0;h<this._ringPool.length;h++){if(this._ringPool[h].life<=0){l=this._ringPool[h];break}this._ringPool[h].life<l.life&&(l=this._ringPool[h])}l.mesh.position.set(t.x,t.y,t.z),l.mesh.scale.setScalar(o),l.mat.color.setHex(e),l.mat.opacity=r>0?0:a,l.mesh.visible=r<=0,l.life=n,l.maxLife=n,l.delay=r,l.startScale=o,l.endScale=s,l.startOpacity=a}spawnHitBurst(t,e=16764764,n=14,s=4.6){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,e,6.5,3.8,.18),this._spawnRing(this._tmpPos,e,.18,5.2,.85,.92,0);for(let o=0;o<n;o++){const a=o%3===0?16777215:e,r=this._acquireMesh("spark",a);r.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.8+.15,Math.random()-.5).normalize();const l=s*(.5+Math.random()*.85),h=this._tmpDir.x*l,c=this._tmpDir.y*l,d=this._tmpDir.z*l;this._tmpLook.set(this._tmpPos.x+h,this._tmpPos.y+c,this._tmpPos.z+d),r.lookAt(this._tmpLook);const u=.32+Math.random()*.22;this._pushParticle({type:"spark",mesh:r,vx:h,vy:c,vz:d,rx:0,ry:0,rz:0,life:u,maxLife:u,gravity:11,drag:1.5,bounce:0,alignVel:!0,baseScale:1})}}}spawnBeerSpray(t,e=24){if(t){this._tmpPos.set(t.x,t.y,t.z);for(let n=0;n<e;n++){const s=n%2===0?16775388:16041038,o=this._acquireMesh("foam",s);o.position.copy(this._tmpPos);const a=(Math.random()-.5)*4.2,r=1.8+Math.random()*3.4,l=(Math.random()-.2)*4.2,h=.55+Math.random()*.35;this._pushParticle({type:"foam",mesh:o,vx:a,vy:r,vz:l,rx:0,ry:0,rz:0,life:h,maxLife:h,gravity:9.5,drag:.6,bounce:.25,alignVel:!1,baseScale:.8+Math.random()*.55})}}}spawnGlassShards(t,e=13204264,n=20){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16771235,4.2,3,.14),this._spawnRing(this._tmpPos,16774351,.14,3.6,.75,.85,0);const s=[e,16774614,14218751,e];for(let o=0;o<n;o++){const a=s[o%s.length],r=this._acquireMesh("splinter",a);r.position.set(this._tmpPos.x+(Math.random()-.5)*.16,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.16),r.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const l=Math.random()*Math.PI*2,h=2.2+Math.random()*4.8,c=.65+Math.random()*.4;this._pushParticle({type:"splinter",mesh:r,vx:Math.cos(l)*h,vy:1.8+Math.random()*3.5,vz:Math.sin(l)*h,rx:(Math.random()-.5)*22,ry:(Math.random()-.5)*22,rz:(Math.random()-.5)*22,life:c,maxLife:c,gravity:13.5,drag:.45,bounce:.42,alignVel:!1,baseScale:.55+Math.random()*.55})}}spawnWoodSplinters(t,e=14){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765565,4.5,3.2,.14);for(let n=0;n<e;n++){const s=kh[n%kh.length],o=this._acquireMesh("splinter",s);o.position.set(this._tmpPos.x+(Math.random()-.5)*.18,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.18),o.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const a=Math.random()*Math.PI*2,r=2.4+Math.random()*4.2,l=Math.cos(a)*r,h=2+Math.random()*3.8,c=Math.sin(a)*r,d=.52+Math.random()*.36;this._pushParticle({type:"splinter",mesh:o,vx:l,vy:h,vz:c,rx:(Math.random()-.5)*18,ry:(Math.random()-.5)*18,rz:(Math.random()-.5)*18,life:d,maxLife:d,gravity:13.5,drag:.8,bounce:.38,alignVel:!1,baseScale:.75+Math.random()*.7})}}}spawnDustPuff(t,e=10){if(!t)return;const n=Math.max(.08,t.y);for(let s=0;s<e;s++){let o=this._dustPool[0];for(let h=0;h<this._dustPool.length;h++){if(this._dustPool[h].life<=0){o=this._dustPool[h];break}this._dustPool[h].life<o.life&&(o=this._dustPool[h])}const a=Math.random()*Math.PI*2,r=.08+Math.random()*.25,l=.9+Math.random()*1.9;o.mesh.position.set(t.x+Math.cos(a)*r,n+Math.random()*.12,t.z+Math.sin(a)*r),o.mesh.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),o.vel.set(Math.cos(a)*l,.45+Math.random()*.85,Math.sin(a)*l),o.mat.color.setHex(pa[s%pa.length]),o.startScale=.55+Math.random()*.45,o.endScale=o.startScale*(2.4+Math.random()*1.1),o.startOpacity=.46+Math.random()*.14,o.mat.opacity=o.startOpacity,o.mesh.scale.setScalar(o.startScale),o.mesh.visible=!0,o.maxLife=.36+Math.random()*.24,o.life=o.maxLife,o.rotSpeed=(Math.random()-.5)*3.5}}spawnKoBurst(t){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765517,10.5,5.8,.36),this._spawnRing(this._tmpPos,16777215,.22,6.2,.9,.98,0),this._spawnRing(this._tmpPos,16762939,.36,9.2,.7,.92,.055);const e=14;for(let n=0;n<e;n++){const s=zh[n%zh.length],o=this._acquireMesh("star",s);o.position.copy(this._tmpPos);const a=n/e*Math.PI*2+(Math.random()-.5)*.28,r=.25+Math.random()*.7,l=4.2+Math.random()*3.4,h=Math.cos(a)*l,c=r*l,d=Math.sin(a)*l,u=.62+Math.random()*.28;this._pushParticle({type:"star",mesh:o,vx:h,vy:c,vz:d,rx:(Math.random()-.5)*12,ry:(Math.random()-.5)*14,rz:(Math.random()-.5)*12,life:u,maxLife:u,gravity:7.5,drag:1.3,bounce:0,alignVel:!1,baseScale:.95+Math.random()*.55})}for(let n=0;n<20;n++){const s=n%3===0?16777215:16766034,o=this._acquireMesh("spark",s);o.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).normalize();const a=5.5+Math.random()*4.5,r=this._tmpDir.x*a,l=this._tmpDir.y*a,h=this._tmpDir.z*a;this._tmpLook.set(this._tmpPos.x+r,this._tmpPos.y+l,this._tmpPos.z+h),o.lookAt(this._tmpLook);const c=.42+Math.random()*.24;this._pushParticle({type:"spark",mesh:o,vx:r,vy:l,vz:h,rx:0,ry:0,rz:0,life:c,maxLife:c,gravity:10.5,drag:1.6,bounce:0,alignVel:!0,baseScale:1.25})}this._tmpLook.set(this._tmpPos.x,.1,this._tmpPos.z),this.spawnDustPuff(this._tmpLook,8)}spawnSweatSplash(t,e=null,n=10){if(!t)return;this._tmpPos.set(t.x,t.y,t.z);let s=0,o=0;if(e){const a=Math.hypot(e.x||0,e.z||0)||1;s=(e.x||0)/a,o=(e.z||0)/a}else{const a=Math.random()*Math.PI*2;s=Math.cos(a),o=Math.sin(a)}for(let a=0;a<n;a++){const r=Fh[a%Fh.length],l=this._acquireMesh("sweat",r);l.position.copy(this._tmpPos);const h=.65,c=2.8+Math.random()*3.2,d=(s+(Math.random()-.5)*h)*c,u=1.6+Math.random()*2.5,f=(o+(Math.random()-.5)*h)*c;this._tmpLook.set(this._tmpPos.x+d,this._tmpPos.y+u,this._tmpPos.z+f),l.lookAt(this._tmpLook);const g=.28+Math.random()*.2;this._pushParticle({type:"sweat",mesh:l,vx:d,vy:u,vz:f,rx:0,ry:0,rz:0,life:g,maxLife:g,gravity:13.5,drag:1.2,bounce:0,alignVel:!0,baseScale:.85+Math.random()*.45})}}update(t,e){for(let n=this.particles.length-1;n>=0;n--){const s=this.particles[n];if(s.life-=t,s.life<=0){this._releaseParticle(n);continue}const o=Math.max(0,1-s.drag*t);s.vx*=o,s.vz*=o,s.vy-=s.gravity*t;const a=s.mesh.position;a.x+=s.vx*t,a.y+=s.vy*t,a.z+=s.vz*t,s.bounce>0&&a.y<.025&&(a.y=.025,s.vy=Math.abs(s.vy)*s.bounce,s.vx*=.68,s.vz*=.68,s.rx*=.5,s.ry*=.5,s.rz*=.5),s.alignVel?(this._tmpLook.set(a.x+s.vx,a.y+s.vy,a.z+s.vz),s.mesh.lookAt(this._tmpLook)):(s.rx!==0||s.ry!==0||s.rz!==0)&&(s.mesh.rotation.x+=s.rx*t,s.mesh.rotation.y+=s.ry*t,s.mesh.rotation.z+=s.rz*t);const r=s.life/s.maxLife,l=Math.max(.05,Math.min(1,r*1.45))*s.baseScale;s.mesh.scale.setScalar(l)}for(let n=0;n<this._lightPool.length;n++){const s=this._lightPool[n];if(!(s.life<=0))if(s.life-=t,s.life<=0)s.life=0,s.light.intensity=0;else{const o=s.life/s.maxLife;s.light.intensity=s.peakIntensity*o*o}}for(let n=0;n<this._ringPool.length;n++){const s=this._ringPool[n];if(s.life<=0)continue;if(s.delay>0){s.delay-=t,s.delay<=0&&(s.mesh.visible=!0,s.mat.opacity=s.startOpacity);continue}if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=1-s.life/s.maxLife,a=1-(1-o)*(1-o);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*a),s.mat.opacity=s.startOpacity*(1-o),e&&s.mesh.lookAt(e.position)}for(let n=0;n<this._dustPool.length;n++){const s=this._dustPool[n];if(s.life<=0)continue;if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=Math.max(0,1-3.2*t);s.vel.x*=o,s.vel.z*=o,s.vel.y=s.vel.y*Math.max(0,1-2*t)+.25*t,s.mesh.position.addScaledVector(s.vel,t),s.mesh.rotation.y+=s.rotSpeed*t;const a=1-s.life/s.maxLife,r=1-(1-a)*(1-a);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*r),s.mat.opacity=s.startOpacity*(1-a)*(1-a)}}spawnElectricSparks(t,e=18){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,5431551,9.5,5.2,.24),this._spawnRing(this._tmpPos,5431551,.24,6.2,.7,.92,0);const n=[7136767,16777215,16764749,3716863];for(let s=0;s<e;s++){const o=this._acquireMesh("spark",n[s%n.length]);o.position.copy(this._tmpPos),this._tmpDir.set(Math.random()*.9+.15,Math.random()*.95+.1,(Math.random()-.5)*1.4).normalize();const a=3.2+Math.random()*5.4,r=this._tmpDir.x*a,l=this._tmpDir.y*a,h=this._tmpDir.z*a,c=.26+Math.random()*.28;this._pushParticle({type:"spark",mesh:o,vx:r,vy:l,vz:h,rx:0,ry:0,rz:0,life:c,maxLife:c,gravity:13.5,drag:1.4,bounce:.45,alignVel:!0,baseScale:1.25})}this.spawnDustPuff(this._tmpPos,Math.min(8,Math.ceil(e*.45)))}}const Hh={light:14,heavy:[24,18,42],bat:[32,16,56],ko:[45,25,35,25,92],dodge:10,chug:[20,60,20,60,20,60,50],shove:[18,12,22],milestone:[16,20,28],tap:8};function ye(i="light"){if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;const t=Hh[i]??Hh.light;try{return!!navigator.vibrate(t)}catch{return!1}}const l2=[3,5,8,12];function c2(i){return!Number.isFinite(i)||i<3?!1:l2.includes(i)?!0:i>12&&(i-12)%4===0}function qd(i){return!Number.isFinite(i)||i<3?null:i>=12?{label:"ICE & FUEL LEGEND!",color:"#ff5e3a"}:i>=8?{label:"BAR CLEARING!",color:"#ffae33"}:i>=5?{label:"KIRKWOOD HEAT",color:"#52d1ff"}:{label:"WARMING UP",color:"#ffd966"}}const Gh=new WeakMap;function Mi(i,t=""){if(!Array.isArray(i)||i.length===0)return t;if(i.length===1)return i[0]??t;const e=Gh.get(i);let n=Math.floor(Math.random()*i.length);return n===e&&(n=(n+1+Math.floor(Math.random()*(i.length-1)))%i.length),Gh.set(i,n),i[n]??t}const h2="",Vh="ice_and_fuel_high_scores_v2",Yd="ice_and_fuel_last_initials_v1",d2=45e3,u2=18e3;function $s(i,t="WAL"){return String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||String(t||"WAL").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||"WAL"}function f2(i="WAL"){try{const t=localStorage.getItem(Yd);if(t)return $s(t,i)}catch{}return $s(i,"WAL")}function p2(i){try{localStorage.setItem(Yd,$s(i))}catch{}}function m2(i){return(i||"").trim().replace(/\/+$/,"")}function g2(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}class v2{constructor(){this.dbUrl=m2(h2),this.isGlobal=!!this.dbUrl,this.sessionId=g2(),this.onlineCount=1,this.scores=this._loadLocalScores(),this.listeners=new Set,this._timer=null,this._currentFighter="WALLA"}subscribe(t){return this.listeners.add(t),t(this.getSnapshot()),()=>this.listeners.delete(t)}getSnapshot(){return{isGlobal:this.isGlobal,onlineCount:this.onlineCount,scores:this.scores}}_emit(){const t=this.getSnapshot();this.listeners.forEach(e=>e(t))}_loadLocalScores(){try{const t=localStorage.getItem(Vh);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch{return[]}}_saveLocalScores(t){try{localStorage.setItem(Vh,JSON.stringify(t.slice(0,12)))}catch{}}_sortScores(t){return[...t].sort((e,n)=>(n.score??n.barTab??0)-(e.score??e.barTab??0)||(n.maxCombo||0)-(e.maxCombo||0)).slice(0,10)}startPresence(t="WALLA"){if(this._currentFighter=t,!this.isGlobal){this.onlineCount=1,this._emit();return}const e=async()=>{try{await fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({ts:Date.now(),fighter:this._currentFighter})});const n=await fetch(`${this.dbUrl}/presence.json`);if(n.ok){const s=await n.json(),o=Date.now();let a=0;if(s&&typeof s=="object")for(const r of Object.values(s))r&&typeof r.ts=="number"&&o-r.ts<d2&&(a+=1);this.onlineCount=Math.max(1,a)}}catch{}await this.refreshScores()};e(),this._timer&&clearInterval(this._timer),this._timer=setInterval(e,u2),window.addEventListener("beforeunload",()=>{try{fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"DELETE",keepalive:!0})}catch{}})}setFighter(t){this._currentFighter=t||"WALLA"}async refreshScores(){if(!this.isGlobal)return this.scores=this._sortScores(this._loadLocalScores()),this._emit(),this.scores;try{const t=await fetch(`${this.dbUrl}/scores.json`);if(t.ok){const e=await t.json(),n=e&&typeof e=="object"?Object.values(e):[];this.scores=this._sortScores(n)}}catch{}return this._emit(),this.scores}async submitScore({initials:t,fighter:e,score:n,barTab:s,maxCombo:o,takedownCount:a,level:r=1,won:l}){const h=$s(t,e||"WAL");p2(h);const c=Math.max(0,Math.round(Number(n??s)||0)),d={initials:h,fighter:String(e||"WALLA").slice(0,18),score:c,barTab:Math.max(0,Math.round(Number(s)||0)),maxCombo:Number(o)||0,takedownCount:Number(a)||0,level:Number(r)||1,won:!!l,ts:Date.now()},u=this._sortScores([...this._loadLocalScores(),d]);if(this._saveLocalScores(u),this.isGlobal)try{return await fetch(`${this.dbUrl}/scores.json`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}),await this.refreshScores(),d}catch{}return this.scores=u,this._emit(),d}}function Ao(i,t,e,n=null){if(!i)return;if(!t||t.length===0){i.innerHTML='<div class="lb-empty">No arcade high scores yet — enter your initials after a brawl to claim #1!</div>';return}i.innerHTML=t.slice(0,8).map((o,a)=>{const r=a===0?"🥇":a===1?"🥈":a===2?"🥉":`#${a+1}`,l=$s(o.initials||o.fighter||"PLY"),h=o.score??o.barTab??0,c=o.won&&(o.level||1)>=3?"👑 BOSS KO":`LVL ${o.level||1}`,d=n&&o.ts===n;return`
        <div class="lb-row ${a===0?"top1":""} ${d?"just-saved":""}">
          <span class="lb-rank">${r}</span>
          <span class="lb-initials">${l}</span>
          <span class="lb-fighter">${o.fighter} <span class="lb-meta">· ${c} · ${o.maxCombo}x</span></span>
          <span class="lb-tab">${h} PTS</span>
        </div>
      `}).join("");const s=i.parentElement?.querySelector(".lb-mode-badge");s&&(s.textContent=e?"LIVE GLOBAL":"LOCAL BOARD")}class x2{constructor(){this.hudEl=document.getElementById("hud"),this.worldUi=document.getElementById("world-ui"),this.playerNameEl=document.getElementById("player-name"),this.playerTabEl=document.getElementById("player-tab"),this.hpSegmentsEl=document.getElementById("player-hp-segments"),this.tokensEl=document.getElementById("player-tokens"),this.batBadge=document.getElementById("bat-badge"),this.batSwingsEl=document.getElementById("bat-swings"),this.comboBadge=document.getElementById("combo-badge"),this.comboCount=document.getElementById("combo-count"),this.comboRankEl=document.getElementById("combo-rank"),this.timerEl=document.getElementById("match-timer"),this.brawlCountEl=document.getElementById("brawl-count"),this.topCenterEl=document.querySelector(".hud-top-center"),this.toastEl=document.getElementById("toast-banner"),this.levelBannerEl=document.getElementById("level-banner"),this.levelBannerEyebrow=document.getElementById("level-banner-eyebrow"),this.levelBannerTitle=document.getElementById("level-banner-title"),this.levelBannerSub=document.getElementById("level-banner-sub"),this._levelBannerTimer=null,this.enemyBars=[{root:document.getElementById("enemy-bar-0"),name:document.getElementById("enemy-name-0"),status:document.getElementById("enemy-status-0"),fill:document.getElementById("enemy-hp-0")},{root:document.getElementById("enemy-bar-1"),name:document.getElementById("enemy-name-1"),status:document.getElementById("enemy-status-1"),fill:document.getElementById("enemy-hp-1")}],this.keyF=document.getElementById("hud-key-f"),this.btnPunch=document.getElementById("hud-btn-punch"),this.btnShove=document.getElementById("hud-btn-shove"),this.dialogueBanner=document.getElementById("dialogue-banner"),this.dialogueSpeaker=document.getElementById("dialogue-speaker"),this.dialogueText=document.getElementById("dialogue-text"),this.dialogueTimer=0,this.actionHint=document.getElementById("action-hint"),this.actionHintKey=document.getElementById("action-hint-key"),this.actionHintText=document.getElementById("action-hint-text"),this.hitFlashEl=document.getElementById("hit-flash"),this.blackoutEl=document.getElementById("blackout-overlay"),this.hpSegs=[];for(let e=0;e<10;e++){const n=document.createElement("div");n.className="hp-seg filled",this.hpSegmentsEl.appendChild(n),this.hpSegs.push(n)}this.tokenEls=[];for(let e=0;e<3;e++){const n=document.createElement("div");n.className="token-coin",this.tokensEl.appendChild(n),this.tokenEls.push(n)}this.promptEl=document.createElement("div"),this.promptEl.className="world-prompt hidden",this.promptEl.innerHTML='<div class="world-reticle"></div><div class="world-tag"><span class="k">F</span><span class="lbl">BAR SLIDE</span></div>',this.worldUi.appendChild(this.promptEl),this._projVec=new T,this._headVec=new T,this.nameplates=new Map,this.onPromptClick=null,this._lastCombo=0,this._toastHideTimer=null,this._toastRemoveTimer=null;const t=e=>{e.stopPropagation(),e.cancelable&&e.preventDefault(),this.onPromptClick&&this.onPromptClick()};this.promptEl.addEventListener("mousedown",t),this.promptEl.addEventListener("touchstart",t,{passive:!1})}setVisible(t){if(this.hudEl.classList.toggle("hidden",!t),!t){this.promptEl.classList.add("hidden");for(const e of this.nameplates.values())e.el.classList.add("hidden")}}showToast(t,e=2600){!this.toastEl||!t||(this._toastHideTimer&&clearTimeout(this._toastHideTimer),this._toastRemoveTimer&&clearTimeout(this._toastRemoveTimer),this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastEl.offsetWidth,this.toastEl.classList.add("show"),this._toastHideTimer=setTimeout(()=>{this.toastEl.classList.remove("show"),this._toastRemoveTimer=setTimeout(()=>{this.toastEl.classList.add("hidden")},220)},e))}showLevelBanner(t,e,n,s=2800,o="boss"){this.levelBannerEl&&(this._levelBannerTimer&&clearTimeout(this._levelBannerTimer),this.levelBannerEyebrow&&(this.levelBannerEyebrow.textContent=t),this.levelBannerTitle&&(this.levelBannerTitle.textContent=e),this.levelBannerSub&&(this.levelBannerSub.textContent=n),this.levelBannerEl.classList.toggle("level-1",o==="level1"),this.levelBannerEl.classList.toggle("level-2",o==="level2"),this.levelBannerEl.classList.add("hidden"),this.levelBannerEl.offsetWidth,this.levelBannerEl.classList.remove("hidden"),this._levelBannerTimer=setTimeout(()=>{this.levelBannerEl.classList.add("hidden")},s))}updateNameplates(t,e,n,s){if(!s){for(const l of this.nameplates.values())l.el.classList.add("hidden");return}const o=window.innerWidth<=760,a=t.find(l=>l.profile.role==="player");let r=null;if(o&&a){const l=[];for(const h of t){if(h===a||e.includes(h)||h.state==="ko")continue;const c=a.position.distanceTo(h.position);c<3.2&&l.push({id:h.profile.id,d:c})}l.sort((h,c)=>h.d-c.d),r=new Set(l.slice(0,2).map(h=>h.id))}for(const l of t){let h=this.nameplates.get(l.profile.id);if(!h){const v=document.createElement("div");v.className="world-nameplate",v.innerHTML='<div class="nameplate-pill"></div><div class="nameplate-hp hidden"><div class="nameplate-hp-fill"></div></div>',this.worldUi.appendChild(v),h={el:v,pill:v.querySelector(".nameplate-pill"),hpWrap:v.querySelector(".nameplate-hp"),hpFill:v.querySelector(".nameplate-hp-fill")},this.nameplates.set(l.profile.id,h)}const c=e.includes(l);if(!l.root.visible){h.el.classList.add("hidden");continue}if(o&&!(l===a||l.state==="bar_dance"||c&&l.state!=="ko"||r&&r.has(l.profile.id))){h.el.classList.add("hidden");continue}l.getHeadWorldPosition(this._headVec),this._headVec.y+=.1;const d=this._project(this._headVec,n);if(!(d.visible&&d.x>-60&&d.x<window.innerWidth+60&&d.y>-40&&d.y<window.innerHeight+40)){h.el.classList.add("hidden");continue}h.el.classList.remove("hidden"),h.el.style.left=`${d.x}px`,h.el.style.top=`${d.y}px`;const f=l.profile.role==="player"?"role-player":l.profile.role==="bartender"?"role-bartender":c?`role-enemy ${l.profile.accent==="blue"?"accent-blue":""}`:"role-regular";h.el.className=`world-nameplate ${f} ${l.state==="ko"?"ko":""}`,h.pill.textContent=l.state==="ko"?`${l.profile.name} · KO`:l.state==="bar_dance"?`💃 ${l.profile.name}`:l.profile.name;const g=l.profile.role!=="player"&&l.profile.role!=="bartender"&&l.state!=="ko"&&(c||l.hp<l.maxHp);h.hpWrap.classList.toggle("hidden",!g),g&&(h.hpFill.style.width=`${Math.max(0,l.hp/l.maxHp*100)}%`)}}updateFairyNameplate(t,e,n){let s=this.nameplates.get("skylar_starboi");if(!s){const r=document.createElement("div");r.className="world-nameplate role-fairy hidden",r.innerHTML='<div class="nameplate-pill">✨ SKYLAR THE STARBOI ✨</div>',this.worldUi.appendChild(r),s={el:r},this.nameplates.set("skylar_starboi",s)}if(!n||!t||!t.active){s.el.classList.add("hidden");return}t.getHeadWorldPosition(this._headVec);const o=this._project(this._headVec,e);if(!(o.visible&&o.x>-100&&o.x<window.innerWidth+100&&o.y>-40&&o.y<window.innerHeight+40)){s.el.classList.add("hidden");return}s.el.classList.remove("hidden"),s.el.style.left=`${o.x}px`,s.el.style.top=`${o.y}px`}setBlackout(t){this.blackoutEl.style.opacity=String(t)}flashHit(t=!1){this.hitFlashEl.style.background=t?"radial-gradient(circle at center, rgba(255, 70, 50, 0.2), rgba(220, 30, 25, 0.55))":"radial-gradient(circle at center, rgba(255, 220, 120, 0.16), rgba(245, 165, 40, 0.22))",this.hitFlashEl.style.opacity="1",setTimeout(()=>{this.hitFlashEl.style.opacity="0"},95)}pulseButton(t){const e=t==="punch"?this.btnPunch:this.btnShove;e&&(e.classList.add("active"),setTimeout(()=>e.classList.remove("active"),130))}showDialogue(t,e,n=3.2){this.dialogueSpeaker.textContent=t,this.dialogueText.textContent=`"${e}"`,this.dialogueBanner.classList.remove("hidden"),this.dialogueTimer=n}setHint(t,e){if(!e){this.actionHint.classList.add("hidden");return}this.actionHintKey.textContent=t,this.actionHintText.textContent=e,this.actionHint.classList.remove("hidden")}spawnFloatingNumber(t,e,n,s=""){const o=this._project(t,n);if(!o.visible)return;const a=document.createElement("div");a.className=`world-damage ${s}`,a.textContent=e,a.style.left=`${o.x}px`,a.style.top=`${o.y}px`,this.worldUi.appendChild(a),setTimeout(()=>a.remove(),760)}updateWorldPrompt(t,e,n,s){if(!t){this.promptEl.classList.add("hidden"),this.keyF&&this.keyF.classList.remove("ready");return}const o=this._project(t,s);if(!o.visible){this.promptEl.classList.add("hidden");return}this.promptEl.classList.remove("hidden"),this.promptEl.style.left=`${o.x}px`,this.promptEl.style.top=`${o.y}px`,this.promptEl.querySelector(".k").textContent=e,this.promptEl.querySelector(".lbl").textContent=n,this.keyF&&this.keyF.classList.add("ready")}_project(t,e){return this._projVec.copy(t).project(e),{visible:this._projVec.z<1,x:(this._projVec.x*.5+.5)*window.innerWidth,y:(-this._projVec.y*.5+.5)*window.innerHeight}}update(t,e){this.dialogueTimer>0&&(this.dialogueTimer-=t,this.dialogueTimer<=0&&this.dialogueBanner.classList.add("hidden")),this.playerNameEl.textContent=e.player.profile.name,this.playerTabEl.textContent=`${e.score??e.barTab??0} PTS`;const n=Math.max(0,e.player.hp/e.player.maxHp),s=Math.ceil(n*10),o=n<=.3;if(this.hpSegs.forEach((f,g)=>{f.classList.toggle("filled",g<s),f.classList.toggle("low",o&&g<s)}),this.tokenEls.forEach((f,g)=>{f.classList.toggle("spent",g>=e.tokens)}),this.batBadge){const f=typeof e.batSwingsLeft=="number"?e.batSwingsLeft:0,g=typeof e.dartsLeft=="number"?e.dartsLeft:0;g>0?(this.batBadge.classList.remove("hidden"),this.batBadge.classList.toggle("low",g===1),this.batBadge.textContent=`🎯 DARTS · ${g}`):f>0?(this.batBadge.classList.remove("hidden"),this.batBadge.classList.toggle("low",f<=3),this.batBadge.textContent=`🏏 BAT · ${f}`):(this.batBadge.classList.add("hidden"),this.batBadge.classList.remove("low"))}const a=e.combo||0;if(a>=2){if(this.comboBadge.classList.remove("hidden"),this.comboCount.textContent=String(a),a>this._lastCombo&&(this.comboBadge.classList.remove("pop"),this.comboBadge.offsetWidth,this.comboBadge.classList.add("pop")),this.comboRankEl){const f=e.comboRank,g=typeof f=="string"?f:f?.label||"",v=typeof f=="object"&&f?.color?f.color:"";g?(this.comboRankEl.textContent=g,this.comboRankEl.style.color=v||"",this.comboRankEl.classList.remove("hidden")):this.comboRankEl.classList.add("hidden")}}else this.comboBadge.classList.add("hidden"),this.comboRankEl&&this.comboRankEl.classList.add("hidden");this._lastCombo=a;const r=Math.max(0,Math.ceil(e.timer)),l=Math.floor(r/60),h=r%60;this.timerEl.textContent=`${l}:${h<10?"0":""}${h}`;const c=e.level||1,d=c>=3;if(this.topCenterEl&&this.topCenterEl.classList.toggle("boss-mode",d),this.brawlCountEl){const f=e.enemies||[],g=typeof e.activeCount=="number"?e.activeCount:f.filter(v=>v&&v.state!=="ko").length;if(d)this.brawlCountEl.classList.remove("hidden","cleared"),this.brawlCountEl.classList.add("intense"),this.brawlCountEl.textContent=g>0?"LVL 3 · BOSS":"BOSS DEFEATED";else if(g>0){this.brawlCountEl.classList.remove("hidden","cleared"),this.brawlCountEl.classList.toggle("intense",g>=3||!!e.policeChaos);const v=c===2?"HELIOS":"LVL 1";this.brawlCountEl.textContent=e.policeChaos?`🚨 POLICE RAID · ${g}`:`${v} · ${g} FIGHTING`}else f.length>0?(this.brawlCountEl.classList.remove("hidden","intense"),this.brawlCountEl.classList.add("cleared"),this.brawlCountEl.textContent=`LVL ${c} CLEARED`):this.brawlCountEl.classList.add("hidden")}const u=e.enemies||[];this.enemyBars.forEach((f,g)=>{if(!f||!f.root)return;const v=u[g];if(!v||d&&g>0){f.root.classList.add("hidden");return}f.root.classList.remove("hidden"),f.name.textContent=d?`👑 BOSS · ${v.profile.name}`:v.profile.name;const m=Math.max(0,v.hp/v.maxHp*100);f.fill.style.width=`${m}%`,f.root.classList.toggle("ko",v.state==="ko"),f.status.textContent=v.state==="ko"?"KO":v.bossCharging?"CHARGE!":v.isDazed?"DAZED!":""})}}function Ds(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ma(i,t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");if(i.photoUrl){const u=new Image;u.crossOrigin="anonymous",u.onload=()=>{const f=Math.min(u.width,u.height),g=(u.width-f)*.5,v=(u.height-f)*.35;n.drawImage(u,g,v,f,f,0,0,128,128),t.src=e.toDataURL("image/png")},u.src=i.photoUrl;return}const s=i.gender==="female",o=i.skinTone||"#e5b894",a=i.hairColor||"#2a1f1a",r=i.beardColor||a,l=i.shirtColor||"#38465e",h=i.hatColor||"#1f232c",c=n.createRadialGradient(64,48,8,64,64,84);if(c.addColorStop(0,"#2c2530"),c.addColorStop(1,"#12141c"),n.fillStyle=c,n.fillRect(0,0,128,128),i.hairStyle==="curly"&&i.hat==="none"){n.fillStyle=a;const u=[[30,56,17],[98,56,17],[27,74,15],[101,74,15],[34,90,14],[94,90,14]];for(const[f,g,v]of u)n.beginPath(),n.arc(f,g,v,0,Math.PI*2),n.fill()}if(n.save(),n.beginPath(),n.ellipse(64,124,46,26,0,Math.PI,Math.PI*2),n.closePath(),n.fillStyle=l,n.fill(),n.clip(),i.shirtPattern==="plaid"){n.strokeStyle=i.plaidDark||"rgba(0,0,0,0.32)",n.lineWidth=4;for(let u=20;u<=112;u+=14)n.beginPath(),n.moveTo(u,96),n.lineTo(u,128),n.stroke();n.strokeStyle=i.plaidLight||"rgba(255,255,255,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(16,114),n.lineTo(116,114),n.stroke()}else if(i.shirtPattern==="speckle"){n.fillStyle=i.speckleDot||"#dbc2cc";for(let u=0;u<24;u++){const f=24+u*19%82,g=102+u*11%24;n.beginPath(),n.arc(f,g,1.4,0,Math.PI*2),n.fill()}}else i.shirtPattern==="graphic"&&i.graphicColor&&(n.fillStyle=i.graphicColor,n.fillRect(42,113,44,7));n.restore(),n.fillStyle=o,n.fillRect(54,88,20,18),n.fillStyle="rgba(0,0,0,0.14)",n.beginPath(),n.ellipse(64,93,12,5,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(34,62,6,9,0,0,Math.PI*2),n.ellipse(94,62,6,9,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(64,60,29,34,0,0,Math.PI*2),n.fill(),n.fillStyle=s?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.12)",n.beginPath(),n.arc(47,68,7,0,Math.PI*2),n.arc(81,68,7,0,Math.PI*2),n.fill(),i.beard&&!s?(n.fillStyle=r,n.globalAlpha=.88,n.beginPath(),n.moveTo(37,68),n.quadraticCurveTo(40,96,64,96),n.quadraticCurveTo(88,96,91,68),n.quadraticCurveTo(78,75,64,73),n.quadraticCurveTo(50,75,37,68),n.fill(),n.globalAlpha=1):i.stubble&&!s&&(n.fillStyle=r,n.globalAlpha=.28,n.beginPath(),n.moveTo(39,70),n.quadraticCurveTo(42,94,64,94),n.quadraticCurveTo(86,94,89,70),n.quadraticCurveTo(76,76,64,74),n.quadraticCurveTo(52,76,39,70),n.fill(),n.globalAlpha=1),n.strokeStyle=a,n.lineWidth=s?2.4:3.4,n.lineCap="round",n.beginPath(),n.moveTo(43,49),n.quadraticCurveTo(51,46,58,49),n.moveTo(70,49),n.quadraticCurveTo(77,46,85,49),n.stroke();const d=u=>{n.fillStyle="#ffffff",n.beginPath(),n.ellipse(u,58,6.2,s?4.8:4.2,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(s?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(u,58,3.3,0,Math.PI*2),n.fill(),n.fillStyle="#101218",n.beginPath(),n.arc(u,58,1.6,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(u+1.2,56.8,1,0,Math.PI*2),n.fill(),s&&(n.strokeStyle="#1b110d",n.lineWidth=1.6,n.beginPath(),n.arc(u,59,6.2,Math.PI*1.12,Math.PI*1.88),n.stroke())};if(d(51),d(77),n.strokeStyle="rgba(95, 52, 32, 0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(64,58),n.lineTo(62,68),n.lineTo(66,69),n.stroke(),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=1.6,n.beginPath(),n.moveTo(53,76),n.lineTo(75,76),n.quadraticCurveTo(73,86,64,86),n.quadraticCurveTo(55,86,53,76),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=s?"#b8464d":i.beard?"#e0b09a":"#613026",n.lineWidth=s?2.8:2.4,n.beginPath(),n.moveTo(54,78),n.quadraticCurveTo(64,83,74,78),n.stroke()),i.sunglasses?(n.fillStyle="#11131a",n.strokeStyle="#07080b",n.lineWidth=2,n.beginPath(),n.roundRect(38,51,23,14,4),n.roundRect(67,51,23,14,4),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,56),n.lineTo(67,56),n.moveTo(35,55),n.lineTo(38,55),n.moveTo(90,55),n.lineTo(93,55),n.stroke(),n.strokeStyle="rgba(130, 215, 255, 0.45)",n.lineWidth=2,n.beginPath(),n.moveTo(43,62),n.lineTo(50,54),n.moveTo(72,62),n.lineTo(79,54),n.stroke()):i.glasses&&(n.strokeStyle="#16161b",n.lineWidth=2.4,n.fillStyle="rgba(205, 238, 255, 0.14)",n.beginPath(),n.roundRect(40,51,21,14,3),n.roundRect(67,51,21,14,3),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,57),n.lineTo(67,57),n.stroke()),i.hat==="beanie")n.fillStyle=h,n.beginPath(),n.ellipse(64,35,31,20,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(33,32,62,11),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(33,39,62,4);else if(i.hat==="cap")n.fillStyle=h,n.beginPath(),n.ellipse(64,36,30,18,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(34,34,60,7),n.fillStyle="rgba(0,0,0,0.32)",n.beginPath(),n.ellipse(64,41,34,5.5,0,0,Math.PI*2),n.fill();else if(n.fillStyle=a,i.hairStyle==="curly"){const u=[[42,34,13],[55,27,14],[69,27,14],[84,34,13],[35,44,11],[93,44,11]];for(const[f,g,v]of u)n.beginPath(),n.arc(f,g,v,0,Math.PI*2),n.fill()}else i.hairStyle==="swept"||i.hairStyle==="wavy"?(n.beginPath(),n.moveTo(34,50),n.quadraticCurveTo(34,21,66,22),n.quadraticCurveTo(95,23,94,50),n.quadraticCurveTo(82,35,62,38),n.quadraticCurveTo(46,36,34,50),n.closePath(),n.fill(),n.strokeStyle="rgba(255,255,255,0.16)",n.lineWidth=2,n.beginPath(),n.moveTo(46,30),n.quadraticCurveTo(64,25,82,31),n.stroke()):(n.beginPath(),n.ellipse(64,36,29,15,0,Math.PI,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(35,46),n.quadraticCurveTo(50,32,64,34),n.quadraticCurveTo(78,32,93,46),n.lineTo(93,35),n.lineTo(35,35),n.closePath(),n.fill());t.src=e.toDataURL("image/png")}class _2{constructor(t,e,n=null){this.roster=t,this.onUpdate=e,this.onSelectPlayable=n,this.selectedPlayableId=t.find(s=>s.role==="player")?.id||"player",this.modal=document.getElementById("roster-modal"),this.grid=document.getElementById("roster-grid"),this.btnClose=document.getElementById("btn-close-roster"),this.btnApply=document.getElementById("btn-apply-roster"),this.btnReset=document.getElementById("btn-reset-roster"),this.btnClose.addEventListener("click",()=>this.close()),this.btnApply.addEventListener("click",()=>this.close()),this.btnReset.addEventListener("click",()=>{const s=Mv();this.roster.splice(0,this.roster.length,...s),this.selectedPlayableId=this.roster.find(o=>o.role==="player")?.id||"player",this.onSelectPlayable&&this.onSelectPlayable(this.selectedPlayableId),this.render(),this.onUpdate(this.roster)})}setSelectedPlayable(t){t&&(this.selectedPlayableId=t,this.isOpen()&&this.render())}getSelectedPlayable(){return this.selectedPlayableId}open(){this.render(),this.modal.classList.remove("hidden")}close(){Dh(this.roster),this.onUpdate(this.roster),this.modal.classList.add("hidden")}isOpen(){return!this.modal.classList.contains("hidden")}render(){this.grid.innerHTML="",this.roster.forEach(t=>{const e=t.role==="bartender",n=!e&&t.id===this.selectedPlayableId,s=document.createElement("div");s.className=`buddy-card${n?" is-playable":""}`,s.dataset.buddyId=t.id;const o=n||t.role==="player"?"role-player":t.role==="enemy"?"role-enemy":e?"role-bartender":"role-regular",a=n?"You (Playing)":t.role==="player"?"Kirkwood OG":t.role==="enemy"?"Rival Buddy":e?"Bartender":"Bar Regular",r=e?"":`
          <div class="buddy-card-actions">
            <button type="button" class="btn-play-as${n?" active":""}" data-play-as="${Ds(t.id)}">
              ${n?"⭐ Playing As":"🎮 Play As"}
            </button>
          </div>
        `;s.innerHTML=`
        <div class="buddy-card-top">
          <img class="buddy-avatar" alt="${Ds(t.name)}" />
          <div style="flex:1; min-width:0;">
            <span class="buddy-role-pill ${o}">${a}</span>
            <div class="buddy-field">
              <input type="text" maxlength="20" value="${Ds(t.name)}" class="input-name" />
            </div>
          </div>
        </div>
        ${t.tagline?`<div class="buddy-tagline" title="${Ds(t.tagline)}">${Ds(t.tagline)}</div>`:""}
        <div class="buddy-colors">
          <label>Shirt <input type="color" value="${Ds(t.shirtColor)}" class="input-shirt" /></label>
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
      `;const l=s.querySelector(".buddy-avatar");ma(t,l);const h=s.querySelector(".btn-play-as");h&&h.addEventListener("click",()=>{this.selectedPlayableId=t.id,this.onSelectPlayable&&this.onSelectPlayable(t.id),this.render()}),s.querySelector(".input-name").addEventListener("input",c=>{t.name=c.target.value.toUpperCase()||"BUDDY",this.onUpdate(this.roster)}),s.querySelector(".input-shirt").addEventListener("input",c=>{t.shirtColor=c.target.value,ma(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-hat").addEventListener("change",c=>{t.hat=c.target.value,ma(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-photo").addEventListener("change",c=>{const d=c.target.files?.[0];if(!d)return;const u=new FileReader;u.onload=()=>{const f=new Image;f.onload=()=>{const g=document.createElement("canvas");g.width=256,g.height=256;const v=g.getContext("2d"),m=Math.min(f.width,f.height);v.drawImage(f,(f.width-m)/2,(f.height-m)*.35,m,m,0,0,256,256),t.photoUrl=g.toDataURL("image/jpeg",.85),ma(t,l),Dh(this.roster),this.onUpdate(this.roster),s.querySelector(".photo-upload-label").childNodes[0].textContent="📷 Change Face Photo"},f.src=u.result},u.readAsDataURL(d)}),this.grid.appendChild(s)})}}function Ba(){if(typeof window>"u")return!1;const i=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t="ontouchstart"in window||(navigator.maxTouchPoints||0)>0,e=window.innerWidth<=900;return!!(i||t||e)}function y2(i){const t=String(i||"").toUpperCase();return t.includes("PINT")||t.includes("DRINK")||t.includes("BEER")||t.includes("COLD")?"🍺":t.includes("BAT")?"🏏":t.includes("SURF")?"🏄":t.includes("BAR")||t.includes("SLIDE")?"🍻":t.includes("POOL")||t.includes("TABLE")?"🎱":t.includes("JUKE")?"🎵":t.includes("THROW")||t.includes("SLAM")||t.includes("TAKEDOWN")?"💥":"⚡"}function ga(i=12){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i)}catch{}}class M2{constructor({onPunch:t=null,onShove:e=null,onDodge:n=null,onInteract:s=null,onCameraDrag:o=null,onFirstTouch:a=null}={}){this.callbacks={onPunch:t,onShove:e,onDodge:n,onInteract:s,onCameraDrag:o,onFirstTouch:a},this.visible=!1,this.forceShow=!1,this.firstTouchFired=!1,this.stickPointerId=null,this.stickCenterX=0,this.stickCenterY=0,this.stickMaxRadius=52,this.stickDeadzone=.14,this.moveVec={x:0,z:0},this.camPointerId=null,this.camLastX=0,this.hasBat=!1,this.dazedNearby=!1,this.isGrabbing=!1,this.contextLabel=null,this._listeners=[],this._mediaQuery=null,this._mountDOM(),this._bindEvents(),this._updateDeviceClass(),this._syncVisibility()}getMoveVector(){return this.visible?{x:this.moveVec.x,z:this.moveVec.z}:{x:0,z:0}}isTouchActive(){return this.forceShow||Ba()}setForceShow(t){this.forceShow=!!t,this._updateDeviceClass(),this._syncVisibility()}setVisible(t){this.visible=!!t,this.visible||this._resetAllInputs(),this._syncVisibility()}setHasBat(t){const e=!!t;e!==this.hasBat&&(this.hasBat=e,this.btnPunch.classList.toggle("tc-has-bat",e),this.punchIconEl.textContent=e?"🏏":"🥊",this.punchLabelEl.textContent=e?"BAT":"PUNCH")}setDazedNearby(t){const e=!!t;e!==this.dazedNearby&&(this.dazedNearby=e,this._refreshShoveButton())}setGrabbing(t){const e=!!t;e!==this.isGrabbing&&(this.isGrabbing=e,this._refreshShoveButton())}setContextAction(t){const e=t?String(t).trim():null;e!==this.contextLabel&&(this.contextLabel=e,e?(this.interactIconEl.textContent=y2(e),this.interactLabelEl.textContent=e,this.btnInteract.classList.add("tc-context-active"),this.btnInteract.classList.remove("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","false")):(this.btnInteract.classList.remove("tc-context-active"),this.btnInteract.classList.add("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","true")))}destroy(){this._resetAllInputs();for(const{target:t,type:e,handler:n,options:s}of this._listeners)t.removeEventListener(e,n,s);this._listeners=[],this.root&&this.root.parentNode&&this.root.parentNode.removeChild(this.root)}_mountDOM(){const t=document.getElementById("touch-controls");t&&t.remove();const e=document.createElement("div");e.id="touch-controls",e.className="touch-controls hidden",e.setAttribute("aria-label","Touch Controls");const n=document.createElement("div");n.className="tc-cam-zone",n.setAttribute("aria-hidden","true"),e.appendChild(n);const s=document.createElement("div");s.className="tc-move-zone";const o=document.createElement("div");o.className="tc-stick-base";const a=document.createElement("div");a.className="tc-stick-ring",o.appendChild(a);const r=document.createElement("div");r.className="tc-stick-puck",o.appendChild(r);const l=document.createElement("span");l.className="tc-stick-hint",l.textContent="MOVE",o.appendChild(l),s.appendChild(o),e.appendChild(s);const h=document.createElement("div");h.className="tc-action-pad";const c=document.createElement("button");c.type="button",c.className="tc-btn tc-btn-interact tc-context-hidden",c.setAttribute("aria-hidden","true"),c.innerHTML=`
      <span class="tc-key-pill">F</span>
      <span class="tc-btn-icon">⚡</span>
      <span class="tc-btn-label">ACTION</span>
    `,h.appendChild(c);const d=document.createElement("div");d.className="tc-arcade-cluster";const u=document.createElement("button");u.type="button",u.className="tc-btn tc-btn-shove",u.setAttribute("aria-label","Shove or Grab"),u.innerHTML=`
      <span class="tc-btn-icon">✋</span>
      <span class="tc-btn-label">SHOVE</span>
    `;const f=document.createElement("button");f.type="button",f.className="tc-btn tc-btn-dodge",f.setAttribute("aria-label","Dodge"),f.innerHTML=`
      <span class="tc-btn-icon">💨</span>
      <span class="tc-btn-label">DODGE</span>
    `;const g=document.createElement("button");g.type="button",g.className="tc-btn tc-btn-punch",g.setAttribute("aria-label","Punch"),g.innerHTML=`
      <span class="tc-btn-icon">🥊</span>
      <span class="tc-btn-label">PUNCH</span>
    `,d.appendChild(u),d.appendChild(f),d.appendChild(g),h.appendChild(d),e.appendChild(h),(document.getElementById("app")||document.body).appendChild(e),this.root=e,this.camZone=n,this.moveZone=s,this.stickBase=o,this.stickPuck=r,this.btnInteract=c,this.interactIconEl=c.querySelector(".tc-btn-icon"),this.interactLabelEl=c.querySelector(".tc-btn-label"),this.btnShove=u,this.shoveIconEl=u.querySelector(".tc-btn-icon"),this.shoveLabelEl=u.querySelector(".tc-btn-label"),this.btnDodge=f,this.btnPunch=g,this.punchIconEl=g.querySelector(".tc-btn-icon"),this.punchLabelEl=g.querySelector(".tc-btn-label")}_on(t,e,n,s){t.addEventListener(e,n,s),this._listeners.push({target:t,type:e,handler:n,options:s})}_bindEvents(){this._on(this.root,"touchmove",s=>{s.preventDefault()},{passive:!1}),this._on(this.root,"contextmenu",s=>s.preventDefault());const t=s=>{this.visible&&s.preventDefault()};this._on(document,"gesturestart",t,{passive:!1}),this._on(document,"gesturechange",t,{passive:!1});let e=0;this._on(this.root,"touchend",s=>{const o=Date.now();o-e<300&&s.preventDefault(),e=o},{passive:!1}),this._on(this.moveZone,"pointerdown",s=>this._onStickDown(s)),this._on(this.moveZone,"pointermove",s=>this._onStickMove(s)),this._on(this.moveZone,"pointerup",s=>this._onStickUp(s)),this._on(this.moveZone,"pointercancel",s=>this._onStickUp(s)),this._on(this.moveZone,"lostpointercapture",s=>this._onStickUp(s)),this._on(this.camZone,"pointerdown",s=>this._onCamDown(s)),this._on(this.camZone,"pointermove",s=>this._onCamMove(s)),this._on(this.camZone,"pointerup",s=>this._onCamUp(s)),this._on(this.camZone,"pointercancel",s=>this._onCamUp(s)),this._on(this.camZone,"lostpointercapture",s=>this._onCamUp(s)),this._bindActionButton(this.btnPunch,()=>{ga(this.hasBat?18:12),this.callbacks.onPunch?.()}),this._bindActionButton(this.btnShove,()=>{ga(this.isGrabbing?20:15),this.callbacks.onShove?.()}),this._bindActionButton(this.btnDodge,()=>{ga(10),this.callbacks.onDodge?.()}),this._bindActionButton(this.btnInteract,()=>{this.contextLabel&&(ga([14,24,18]),this.callbacks.onInteract?.())});const n=()=>{this._updateDeviceClass(),this._syncVisibility(),this.stickPointerId!==null&&this._resetStick()};this._on(window,"resize",n),this._on(window,"orientationchange",n),this._on(window,"blur",()=>this._resetAllInputs()),typeof window.matchMedia=="function"&&(this._mediaQuery=window.matchMedia("(pointer: coarse)"),typeof this._mediaQuery.addEventListener=="function"&&this._on(this._mediaQuery,"change",n))}_bindActionButton(t,e){let n=null;this._on(t,"pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this._notifyFirstTouch(),n=o.pointerId;try{t.setPointerCapture(o.pointerId)}catch{}t.classList.add("pressed"),e()});const s=o=>{n!==null&&o.pointerId!==n||(n=null,t.classList.remove("pressed"))};this._on(t,"pointerup",s),this._on(t,"pointercancel",s),this._on(t,"lostpointercapture",s)}_notifyFirstTouch(){this.firstTouchFired||(this.firstTouchFired=!0,this.callbacks.onFirstTouch?.())}_onStickDown(t){if(this.stickPointerId!==null)return;t.preventDefault(),this._notifyFirstTouch(),this.stickPointerId=t.pointerId;try{this.moveZone.setPointerCapture(t.pointerId)}catch{}const e=this.moveZone.getBoundingClientRect(),n=Math.max(46,Math.min(62,(this.stickBase.offsetWidth||116)*.5));this.stickMaxRadius=Math.round(n*.88);const s=n+8,o=Math.max(s,Math.min(e.width-s,t.clientX-e.left)),a=Math.max(s,Math.min(e.height-s,t.clientY-e.top));this.stickCenterX=e.left+o,this.stickCenterY=e.top+a,this.stickBase.style.left=`${o}px`,this.stickBase.style.top=`${a}px`,this.stickBase.classList.add("floating","active"),this._updateStickPosition(t.clientX,t.clientY)}_onStickMove(t){t.pointerId===this.stickPointerId&&(t.preventDefault(),this._updateStickPosition(t.clientX,t.clientY))}_onStickUp(t){this.stickPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.stickPointerId||this._resetStick())}_updateStickPosition(t,e){const n=t-this.stickCenterX,s=e-this.stickCenterY,o=Math.hypot(n,s),a=this.stickMaxRadius,r=Math.min(o,a),l=o>.001?Math.atan2(s,n):0,h=Math.cos(l)*r,c=Math.sin(l)*r;this.stickPuck.style.transform=`translate3d(${h.toFixed(1)}px, ${c.toFixed(1)}px, 0)`;const d=r/a;if(d<=this.stickDeadzone)this.moveVec.x=0,this.moveVec.z=0;else{const u=(d-this.stickDeadzone)/(1-this.stickDeadzone);this.moveVec.x=Math.cos(l)*u,this.moveVec.z=Math.sin(l)*u}}_resetStick(){this.stickPointerId=null,this.moveVec.x=0,this.moveVec.z=0,this.stickPuck.style.transform="translate3d(0px, 0px, 0px)",this.stickBase.classList.remove("active","floating"),this.stickBase.style.left="",this.stickBase.style.top=""}_onCamDown(t){if(this.camPointerId===null){t.preventDefault(),this._notifyFirstTouch(),this.camPointerId=t.pointerId,this.camLastX=t.clientX;try{this.camZone.setPointerCapture(t.pointerId)}catch{}}}_onCamMove(t){if(t.pointerId!==this.camPointerId)return;t.preventDefault();const e=t.clientX-this.camLastX;this.camLastX=t.clientX,Math.abs(e)>.25&&this.callbacks.onCameraDrag?.(e)}_onCamUp(t){this.camPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.camPointerId||(this.camPointerId=null))}_refreshShoveButton(){this.btnShove.classList.remove("tc-pulse-grab","tc-pulse-throw"),this.isGrabbing?(this.btnShove.classList.add("tc-pulse-throw"),this.shoveIconEl.textContent="💥",this.shoveLabelEl.textContent="THROW!"):this.dazedNearby?(this.btnShove.classList.add("tc-pulse-grab"),this.shoveIconEl.textContent="🤼",this.shoveLabelEl.textContent="GRAB!"):(this.shoveIconEl.textContent="✋",this.shoveLabelEl.textContent="SHOVE")}_resetAllInputs(){this._resetStick(),this.camPointerId=null,this.btnPunch.classList.remove("pressed"),this.btnShove.classList.remove("pressed"),this.btnDodge.classList.remove("pressed"),this.btnInteract.classList.remove("pressed")}_updateDeviceClass(){if(typeof document>"u")return;const t=this.isTouchActive();document.documentElement.classList.toggle("is-touch-device",t)}_syncVisibility(){const t=this.visible&&this.isTouchActive();this.root.classList.toggle("hidden",!t)}}let Br=null;function b2(){if(typeof navigator>"u")return!1;const i=navigator.userAgent||"",t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return/Android|iPhone|iPad|iPod|Mobile/i.test(i)||t}function va(i,t=2800){if(typeof document>"u")return;let e=document.getElementById("toast-banner"),n=!1;e||(e=document.getElementById("mobile-share-toast"),e||(e=document.createElement("div"),e.id="mobile-share-toast",e.className="mobile-share-toast",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),document.body.appendChild(e)),n=!0),e.textContent=i,e.classList.remove("hidden"),e.offsetWidth,e.classList.add("show","visible"),Br&&clearTimeout(Br),Br=setTimeout(()=>{e.classList.remove("show","visible"),n||e.classList.add("hidden")},t)}async function Wh(i){try{if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-9999px",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,i.length);const e=document.execCommand("copy");return document.body.removeChild(t),!!e}catch{return!1}}function S2({playerName:i="WALLA",won:t=void 0,score:e=0,barTab:n=0,maxCombo:s=0,takedownCount:o=0,level:a=1,url:r}={}){const l=r||(typeof window<"u"?window.location.href:""),h=String(i||"WALLA").trim().toUpperCase(),c=Math.max(0,Math.round(Number(e||n)||0)),d=Math.max(0,Math.round(Number(s)||0)),u=Math.max(0,Math.round(Number(o)||0)),f=u===1?"1 takedown":`${u} takedowns`;return t==null?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🥊 ${h} is calling out the crew — survive Level 1 & beat Boss Mulesy in Level 2!`,`Play on your phone: ${l}`].join(`
`):t?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`👑 ${h} beat BOSS MULESY & cleared Level 2 — ${c} PTS · ${d}x combo · ${f}!`,`Think you can beat my high score? Play on your phone: ${l}`].join(`
`):["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🤕 ${h} fell on Level ${a} with ${c} PTS · ${d}x combo · ${f}!`,`Think you can beat Boss Mulesy? Play on your phone: ${l}`].join(`
`)}async function Kd({playerName:i="WALLA",won:t=void 0,barTab:e=0,maxCombo:n=0,takedownCount:s=0,url:o,directWhatsApp:a=!1}={}){const r=o||(typeof window<"u"?window.location.href:""),l=S2({playerName:i,won:t,barTab:e,maxCombo:n,takedownCount:s,url:r});if(!a&&b2()&&typeof navigator<"u"&&typeof navigator.share=="function")try{return await navigator.share({title:"Last Call at Ice & Fuel — Kirkwood 3D Brawler",text:l}),va("📲 Shared! Challenge sent to the crew."),{ok:!0,method:"native",text:l}}catch(d){if(d&&d.name==="AbortError")return{ok:!1,method:"cancelled",text:l}}const h=`https://wa.me/?text=${encodeURIComponent(l)}`;try{if(window.open(h,"_blank","noopener,noreferrer"))return Wh(l),va("📲 Opening WhatsApp — score also copied!"),{ok:!0,method:"whatsapp",text:l}}catch{}if(await Wh(l))return va("📋 Challenge copied! Paste it straight into WhatsApp."),{ok:!0,method:"clipboard",text:l};try{return window.location.href=h,{ok:!0,method:"whatsapp-redirect",text:l}}catch{return va("Could not open share — copy the URL to invite friends!"),{ok:!1,method:"none",text:l}}}const Jl=Ba()||window.innerWidth<=900,Na=document.getElementById("game-canvas"),bi=new cv({canvas:Na,antialias:!Jl,powerPreference:"high-performance"});bi.setPixelRatio(Math.min(window.devicePixelRatio||1,Jl?1.5:2));bi.setSize(window.innerWidth,window.innerHeight);bi.shadowMap.enabled=!0;bi.shadowMap.type=Qh;bi.toneMapping=Al;bi.toneMappingExposure=1.24;const on=new Rd;on.background=new ce(723470);on.fog=new Nl(1248785,.028);(()=>{const i=new Ml(bi),t=new Rd;t.background=new ce(1840146);const e=(s,o,a,r,l,h,c=0,d=0)=>{const u=new C(new ue(l,h),new be({color:s,side:qe}));u.position.set(o,a,r),u.rotation.set(d,c,0),t.add(u)};e(16763243,-2,6,-2,10,2.5,0,Math.PI/2),e(16758866,3,6,1,7,2.2,0,Math.PI/2),e(2807039,-2,2.5,-7,6.5,2.4,0,0),e(11020332,7,2.5,0,8,4,-Math.PI/2,0),e(16747566,-7,2,1,4,3,Math.PI/2,0);const n=i.fromScene(t,.04);on.environment=n.texture,on.environmentIntensity=.72,i.dispose()})();function $d(){const i=window.innerWidth/Math.max(1,window.innerHeight);return i<.78?60:i<1.1?54:48}const jt=new Un($d(),window.innerWidth/window.innerHeight,.1,60);jt.position.set(.2,2.75,5.9);const Bo=new mv(bi);Bo.addPass(new gv(on,jt));const w2=new Ks(new It(window.innerWidth,window.innerHeight),Jl?.28:.34,.55,.78);Bo.addPass(w2);Bo.addPass(new _v);const ii=Kv(on),Ca=$v(on),Pa=Zv(on);let Jt=ii;const no=document.getElementById("police-overlay");function jl(i,t=!1){ii.root.visible=i===ii,Ca.root.visible=i===Ca,Pa.root.visible=i===Pa,ii.setPoliceChaos(!1),Jt=i,Jt.resetProps(),t?(on.background.setHex(593178),on.fog.color.setHex(725024),on.fog.density=.02):(on.background.setHex(723470),on.fog.color.setHex(1248785),on.fog.density=.028)}const as=new e2(on),mt=new n2,Qt=new r2(on),at=new x2,fs=new v2,Zd=yv(),Ql=document.getElementById("leaderboard-modal"),Xh=document.getElementById("live-online-count"),qh=document.getElementById("lb-modal-online"),Jd=document.getElementById("modal-lb-rows"),tc=document.getElementById("end-lb-rows");let Fs=null;fs.subscribe(({isGlobal:i,onlineCount:t,scores:e})=>{Xh&&(Xh.textContent=String(t)),qh&&(qh.textContent=`🟢 ${t} PLAYING NOW`),Ao(Jd,e,i,Fs),Ao(tc,e,i,Fs)});fs.startPresence("WALLA");document.getElementById("btn-open-leaderboard")?.addEventListener("click",()=>{mt.playButtonTap(),fs.refreshScores(),Ql?.classList.remove("hidden")});document.getElementById("btn-close-leaderboard")?.addEventListener("click",()=>{Ql?.classList.add("hidden")});document.getElementById("btn-done-leaderboard")?.addEventListener("click",()=>{Ql?.classList.add("hidden")});const ec=(i,t)=>{mt.playGlassCrash(),Qt.spawnGlassShards(i,t,18),Qt.spawnBeerSpray(i,10)};ii.setOnGlassShatter(ec);Ca.setOnGlassShatter(ec);Pa.setOnGlassShatter(ec);ii.setOnJukeboxSpark(i=>{Qt.spawnElectricSparks(i,10),Math.random()<.45&&mt.playElectricZap()});const nc=()=>mt.unlock();window.addEventListener("pointerdown",nc,{passive:!0});window.addEventListener("touchstart",nc,{passive:!0});window.addEventListener("keydown",nc,{passive:!0});const tn={};for(const i of Zd)tn[i.id]=new jv(i,on);const Ne=tn.bartender,Xe=tn.chud,Ge=tn.emily,zs=tn.buddy8,ic=["cop1","cop2","cop3","cop4","cop5"].map(i=>tn[i]).filter(Boolean),Zs=Object.values(tn),Yh=Xv(),sn=new Rt,T2=new C(new Tt(.055,.055,.19,14),new it({map:Yh,emissiveMap:Yh,emissive:9098495,emissiveIntensity:.45,roughness:.25,metalness:.6}));sn.add(T2);const jd=new C(new Tt(.052,.054,.012,14),new it({color:14476524,roughness:.2,metalness:.9}));jd.position.y=.098;sn.add(jd);sn.visible=!1;on.add(sn);const Kn={active:!1,vel:new T,life:0};function E2(i){sn.position.copy(i),sn.visible=!0;const t=_.position.clone().add(new T(0,1.25,0)),e=t.x-i.x,n=t.z-i.z,s=Math.max(1.5,Math.hypot(e,n)),o=Math.min(.85,Math.max(.42,s/9.5));Kn.vel.set(e/o,(t.y-i.y+.5*9.8*o*o)/o,n/o),Kn.active=!0,Kn.life=2}const Co=[],Kh=[16726855,16764736,3723519];for(let i=0;i<6;i++){const t=new Rt,e=new C(new Bi(.011,.08,6),new it({color:15134197,roughness:.18,metalness:.92}));e.rotation.x=Math.PI/2,e.position.z=.12,t.add(e);const n=new C(new Tt(.014,.011,.12,8),new it({color:15253846,roughness:.25,metalness:.85}));n.rotation.x=Math.PI/2,n.position.z=.03,t.add(n);const s=new it({color:Kh[i%3],emissive:Kh[i%3],emissiveIntensity:.65,side:qe}),o=new C(new ue(.07,.085),s);o.rotation.x=Math.PI/2,o.position.z=-.065,t.add(o);const a=new C(new ue(.07,.085),s);a.rotation.set(Math.PI/2,Math.PI/2,0),a.position.z=-.065,t.add(a),t.visible=!1,on.add(t),Co.push({mesh:t,vel:new T,active:!1,life:0,visualOnly:!1})}function Qd(i,t,e=18.5,n=!1){const s=Co.find(a=>!a.active)||Co[0];s.active=!0,s.life=1.4,s.visualOnly=n,s.mesh.visible=!0,s.mesh.position.copy(i);const o=t.clone().normalize();s.vel.copy(o).multiplyScalar(e),s.mesh.lookAt(i.clone().add(o))}function sc(){for(const i of Co)i.active=!1,i.mesh.visible=!1}let tu="player",_=tn.player,_n=[tn.enemy1,tn.enemy2],Ni=[],xe=[..._n];const A2=4,$h=[[-3.3,-1.03,.15],[3.6,-2.25,.25],[-2.1,-1.03,-.1],[5.2,.2,-1.2]];function Oa(i){(!tn[i]||i==="bartender")&&(i="player"),tu=i,_=tn[i],_n=["enemy1","enemy2"].map(e=>e===i?"player":e).map(e=>tn[e]),Ni=Zs.filter(e=>e!==_&&!_n.includes(e)&&e!==Ne&&!(e.profile.hiddenUntilTrigger&&e!==_)),_.profile.role="player",_n[0].profile.role="enemy",_n[0].profile.accent="orange",_n[1].profile.role="enemy",_n[1].profile.accent="blue",Ni.forEach((e,n)=>{e.profile.role="regular",e.profile.accent=n%2===0?"orange":"blue"}),Ne.profile.role="bartender",xe=[..._n],document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(e=>{const n=e.dataset.fighterId===i;e.classList.toggle("selected",n),e.setAttribute("aria-pressed",n?"true":"false")})}function ka(){Ni.forEach((n,s)=>{const[o,a,r]=n.profile.seatPos||$h[s%$h.length];n.maxHp=n.profile.maxHp||75,n.resetForMatch(o,a,r),n.state=n.profile.seatMode==="standing"?"idle":"seated",n.heldPint.visible=n.state==="seated",n.provoked=!1});const[i,t,e]=Ne.profile.seatPos||[-2.9,-3.15,0];Ne.maxHp=999,Ne.resetForMatch(i,t,e),Ne.state="bartender",Xe&&Xe!==_&&(Xe.maxHp=Xe.profile.maxHp||90,Xe.resetForMatch(-6.6,2.35,1.3),Xe.root.visible=!1),Ge&&Ge!==_&&(Ge.maxHp=Ge.profile.maxHp||85,Ge.resetForMatch(1.15,-1.75,-Math.PI*.5),Ge.root.visible=!1),ic.forEach((n,s)=>{n&&n!==_&&(n.maxHp=n.profile.maxHp||95,n.resetForMatch(-6.6,2.3-s%3*.65,1.3),n.root.visible=!1)}),Ne.root.visible=!0,Ni.forEach(n=>{n.root.visible=!0}),_&&(_.root.visible=!0),_n.forEach(n=>{n.root.visible=!0}),Kn.active=!1,sn.visible=!1}const Bn=new _2(Zd,i=>{for(const t of i)tn[t.id]&&tn[t.id].applyProfile(t);document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(t=>{const e=i.find(n=>n.id===t.dataset.fighterId);e&&(t.textContent=e.name)})},i=>{mt.playButtonTap(),Oa(i),at.showToast(`Playing as ${_.profile.name}!`),x.phase==="fighting"||x.phase==="intro"?Fa():ka()});Oa("player");Bn.setSelectedPlayable("player");ka();document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(i=>{i.addEventListener("click",()=>{mt.unlock(),mt.playButtonTap(),ye("tap");const t=i.dataset.fighterId;Oa(t),Bn.setSelectedPlayable(t),fs.setFighter(_.profile.name),ka(),at.showToast(`Selected ${_.profile.name}!`)})});const x={phase:"title",level:1,levelTransitioning:!1,bossChar:null,timer:240,introTimer:0,blackoutTimer:0,celebrationTimer:0,celebrationWon:!1,winnerChar:null,lightLevel:1,score:0,barTab:20,bonuses:[],scoreSaved:!1,lastSavedTs:null,tokens:3,combo:0,comboDecay:0,maxCombo:0,takedownCount:0,hitstop:0,slowMoTimer:0,cameraShake:0,camYawOffset:0,grabbedEnemy:null,activeTakedown:null,activeBarSlide:null,pintConsumed:!1,batSwingsLeft:0,batRespawnTimer:0,dartRespawnTimer:0,fightElapsed:0,nextSkylarTime:15,skylarPasses:0,emilyOnBar:!1,emilyHopTimer:0,emilyHopStart:new T,chudEntered:!1,policeChaos:!1,policeSirenTimer:0,policeShakeTimer:0,copsSpawned:0};function dn(i,t,e=null,n="⭐"){x.score+=t,x.barTab+=Math.round(t*.4),x.bonuses.push({icon:n,label:i,pts:t}),mt.playCashPickup(),ye("milestone"),at.showToast(`${n} ${i}! +${t} PTS`,2600),e&&at.spawnFloatingNumber(e.clone().add(new T(0,.35,0)),`+${t} ${i}!`,jt,"heal")}const qn=new M2({onPunch:()=>{!Bn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&ac()},onShove:()=>{!Bn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&rc()},onDodge:()=>{!Bn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&ru()},onInteract:()=>{!Bn.isOpen()&&(x.phase==="intro"||x.phase==="fighting")&&hc()},onCameraDrag:i=>{(x.phase==="intro"||x.phase==="fighting")&&(x.camYawOffset=yt.clamp(x.camYawOffset-i*.0045,-.55,.55))},onFirstTouch:()=>mt.unlock()}),Yn={};let oc=!1,Sl=0;window.addEventListener("keydown",i=>{const t=i.code;Yn[t]=!0,!Bn.isOpen()&&(x.phase!=="intro"&&x.phase!=="fighting"||(t==="KeyJ"&&ac(),t==="KeyK"&&rc(),(t==="KeyF"||t==="KeyE")&&hc(),(t==="Space"||t==="ShiftLeft")&&(i.preventDefault(),ru())))});window.addEventListener("keyup",i=>{Yn[i.code]=!1});Na.addEventListener("mousedown",i=>{Bn.isOpen()||x.phase!=="intro"&&x.phase!=="fighting"||(i.button===0?ac():i.button===2?rc():i.button===1&&(oc=!0,Sl=i.clientX))});Na.addEventListener("mousemove",i=>{if(oc){const t=i.clientX-Sl;Sl=i.clientX,x.camYawOffset=yt.clamp(x.camYawOffset-t*.005,-.55,.55)}});window.addEventListener("mouseup",()=>{oc=!1});Na.addEventListener("contextmenu",i=>i.preventDefault());at.onPromptClick=()=>{(x.phase==="intro"||x.phase==="fighting")&&hc()};const C2=document.getElementById("title-screen"),eu=document.getElementById("end-screen");document.getElementById("btn-play")?.addEventListener("click",()=>{mt.unlock(),mt.playButtonTap(),ye("tap"),Fa()});document.getElementById("btn-rematch")?.addEventListener("click",()=>{mt.unlock(),mt.playButtonTap(),ye("tap"),Fa()});document.getElementById("btn-restart-ingame")?.addEventListener("click",()=>{mt.playButtonTap(),Fa()});document.getElementById("btn-open-roster")?.addEventListener("click",()=>{mt.playButtonTap(),Bn.open()});document.getElementById("btn-roster-ingame")?.addEventListener("click",()=>{mt.playButtonTap(),Bn.open()});document.getElementById("btn-end-roster")?.addEventListener("click",()=>{mt.playButtonTap(),Bn.open()});document.getElementById("btn-share-title")?.addEventListener("click",async()=>{mt.unlock(),mt.playButtonTap(),ye("tap"),await Kd({playerName:_.profile.name,directWhatsApp:!Ba()})});document.getElementById("btn-share-whatsapp")?.addEventListener("click",async()=>{mt.unlock(),mt.playButtonTap(),ye("tap"),await Kd({playerName:_.profile.name,won:x.celebrationWon,barTab:x.barTab,maxCombo:x.maxCombo,takedownCount:x.takedownCount,directWhatsApp:!Ba()})});const kn=document.getElementById("initials-input"),Po=document.getElementById("btn-save-score"),yo=document.getElementById("initials-saved-msg");async function nu(){if(x.scoreSaved)return;const i=$s(kn?.value,_.profile.name.slice(0,3));kn&&(kn.value=i),x.scoreSaved=!0,Po&&(Po.disabled=!0),kn&&(kn.disabled=!0);const t=await fs.submitScore({initials:i,fighter:_.profile.name,score:x.score,barTab:x.barTab,maxCombo:x.maxCombo,takedownCount:x.takedownCount,level:x.level,won:x.celebrationWon});Fs=t.ts,x.lastSavedTs=t.ts;const e=fs.getSnapshot();Ao(tc,e.scores,e.isGlobal,Fs),Ao(Jd,e.scores,e.isGlobal,Fs),mt.playCashPickup(),ye("milestone"),yo&&(yo.textContent=`✅ SAVED AS "${i}" — ${x.score} PTS!`,yo.classList.remove("hidden"))}kn?.addEventListener("input",()=>{kn.value=kn.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)});kn?.addEventListener("keydown",i=>{i.stopPropagation(),i.key==="Enter"&&(i.preventDefault(),nu())});Po?.addEventListener("click",()=>{mt.unlock(),mt.playButtonTap(),nu()});const Zh=document.getElementById("btn-mute");Zh?.addEventListener("click",()=>{const i=mt.toggleMute();Zh.textContent=i?"🔇":"🔊"});function Fa(){mt.unlock(),mt.startJukebox(),jl(ii,!1),no?.classList.add("hidden"),C2.classList.add("hidden"),eu.classList.add("hidden"),at.setVisible(!0),Oa(tu),as.reset(),xe=[..._n],ka(),_.maxHp=Math.max(160,_.profile.maxHp||160),_.resetForMatch(-1.4,1.35,-Math.PI*.85),_.hasBat=!1,_.heldBat.visible=!1,_.hasBottle=!1,_.heldBottle.visible=!1,_.dartsLeft=0,_.heldDart&&(_.heldDart.visible=!1),_.heldPint.visible=!1,sc(),_n[0].maxHp=_n[0].profile.maxHp||105,_n[0].resetForMatch(-4.1,.75,Math.PI*.45),_n[1].maxHp=_n[1].profile.maxHp||100,_n[1].resetForMatch(2.5,.25,-Math.PI*.55),x.phase="intro",x.level=1,x.levelTransitioning=!1,x.bossChar=null,x.timer=240,x.introTimer=10,x.blackoutTimer=0,x.celebrationTimer=0,x.winnerChar=null,x.lightLevel=1,x.score=0,x.barTab=20,x.bonuses=[],x.scoreSaved=!1,x.lastSavedTs=null,Fs=null,x.tokens=3,x.combo=0,x.maxCombo=0,x.takedownCount=0,x.hitstop=0,x.slowMoTimer=0,x.cameraShake=0,x.camYawOffset=0,x.grabbedEnemy=null,x.activeTakedown=null,x.activeBarSlide=null,x.pintConsumed=!1,x.batSwingsLeft=0,x.batRespawnTimer=0,x.dartRespawnTimer=0,x.fightElapsed=0,x.nextSkylarTime=15,x.skylarPasses=0,x.emilyOnBar=!1,x.emilyHopTimer=0,x.chudEntered=!1,x.policeChaos=!1,x.policeSirenTimer=0,x.policeShakeTimer=0,x.copsSpawned=0,Zs.forEach(i=>{i.isBoss=!1,i.bossCharging=!1,i.bossChargeWindup=0,i.bossChargeTimer=0,i.bossSpecialTimer=0}),Jt.setBossAura(null),at.setBlackout(0),at.showLevelBanner("KIRKWOOD ICE & FUEL CO.","LEVEL 1","CLEAR THE BAR · GRAB A COLD ONE & THE BAT!",2800,"level1"),at.showDialogue(Ne.profile.name,"Cold one's on the bar if you need a boost before last call!",4.2)}function wl(){x.phase==="intro"&&(x.phase="blackout",x.blackoutTimer=1.15,mt.playRecordScratch(),at.showDialogue(Ne.profile.name,"LAST CALL, KIRKWOOD! SETTLE YOUR TAB!",3.2))}function iu(){if(x.level!==1)return;x.phase==="intro"&&(x.phase="fighting",x.lightLevel=1,at.setBlackout(0));const i=!x.policeChaos;x.policeChaos=!0,x.policeSirenTimer=2.8,x.policeShakeTimer=2.5,ii.setPoliceChaos(!0),no?.classList.remove("hidden"),mt.playPoliceSiren(),i&&mt.playRecordScratch(),mt.playCrowdOoh(),ye("heavy"),x.cameraShake=.16;const t=ic[x.copsSpawned];if(t&&t!==_){x.copsSpawned+=1;const e=2.25-(x.copsSpawned-1)%3*.65;if(t.root.visible=!0,t.maxHp=t.profile.maxHp||95,t.resetForMatch(-6.2,e,1.3),t.profile.role="enemy",t.profile.accent=x.copsSpawned%2===1?"blue":"orange",t.aiCooldown=.75,xe.includes(t)||xe.push(t),Qt.spawnHitBurst(t.position.clone().add(new T(0,1.2,0)),x.copsSpawned%2===1?2658559:16721976,14,4.5),at.spawnFloatingNumber(t.getHeadWorldPosition(),`🚨 COP #${x.copsSpawned}/5!`,jt,"heavy"),i)Ni.forEach(n=>{n.root.visible&&n.state==="seated"&&(n.cheerTimer=3)}),at.showLevelBanner("🚨 KIRKWOOD PD RESPONDING 🚨","POLICE RAID!!","YOU HIT KORIE HARIS — COP #1 BURSTING IN!",2200,"boss"),at.showDialogue(t.profile.name,"FREEZE!! NOBODY TOUCHES KORIE HARIS!!",3.4);else{const n=Mi(t.profile.lines?.taunt,`BACKUP OFFICER #${x.copsSpawned} ON SCENE!!`);at.showDialogue(t.profile.name,n,2.8)}}else at.showDialogue("CHIEF REYNOLDS","ALL 5 KIRKWOOD PD UNITS ARE ALREADY HERE — HANDS UP!!",2.6)}function P2(){if(x.phase!=="fighting"||x.level>=2)return;x.level=2,x.levelTransitioning=!1,x.activeTakedown=null,x.activeBarSlide=null,x.grabbedEnemy=null,x.policeChaos=!1,no?.classList.add("hidden"),as.reset(),x.timer=Math.max(x.timer,150),jl(Ca,!0),Zs.forEach(a=>{a.root.visible=!1,a.velocity.set(0,0,0),a.isBoss=!1});const i=50;_.root.visible=!0,_.hp=Math.min(_.maxHp,_.hp+i),_.position.set(-.9,0,-1.65),_.facingAngle=.2,_.targetFacing=.2,_.state="idle",_.hasBat=!1,_.heldBat.visible=!1,_.hasBottle=!1,_.heldBottle.visible=!1,_.dartsLeft=0,_.heldDart&&(_.heldDart.visible=!1),sc(),at.spawnFloatingNumber(_.getHeadWorldPosition(),`+${i} PATIO HEAL!`,jt,"heal");const t=["enemy5","enemy6","buddy9","buddy10","buddy5","buddy6","buddy12","enemy3","enemy4","buddy3"].map(a=>tn[a]).filter(a=>a&&a!==_&&a!==zs).slice(0,7),e=t.slice(0,2),n=t.slice(2,7),s=[[-1.4,.9,-.4],[1.35,.75,-2.5]];e.forEach((a,r)=>{const[l,h,c]=s[r];a.root.visible=!0,a.maxHp=a.profile.maxHp||105,a.resetForMatch(l,h,c),a.profile.role="enemy",a.profile.accent=r===0?"orange":"blue",a.aiCooldown=1.2+r*.4});const o=[[-3.55,-.85,Math.PI/2,"seated"],[-2.75,-1.68,0,"seated"],[3.48,-.75,-Math.PI/2,"seated"],[2.65,-1.58,0,"seated"],[3.15,1.55,-Math.PI/2,"seated"]];n.forEach((a,r)=>{const[l,h,c,d]=o[r];a.root.visible=!0,a.maxHp=a.profile.maxHp||85,a.resetForMatch(l,h,c),a.profile.role="regular",a.state=d,a.heldPint.visible=!0,a.provoked=!1}),xe=[...e],Ni=[...n],mt.playRecordScratch(),mt.playCrowdOoh(),ye("milestone"),x.cameraShake=.24,at.showLevelBanner("LEVEL 2 · BACK PATIO DECK","HELIOS CANTINA","RED DECK SHOWDOWN · 8 CREW OUTSIDE · +50 HP HEAL!",2900,"level2"),at.showDialogue(e[0].profile.name,"WELCOME TO HELIOS CANTINA! NOBODY LEAVES THE BACK DECK!",3.6)}function R2(){if(x.phase!=="fighting"||x.level>=3)return;x.level=3,x.levelTransitioning=!1,x.activeTakedown=null,x.activeBarSlide=null,x.grabbedEnemy=null,x.policeChaos=!1,no?.classList.add("hidden"),as.reset(),x.timer=Math.max(x.timer,150),jl(Pa,!0),Zs.forEach(s=>{s.root.visible=!1,s.velocity.set(0,0,0),s.isBoss=!1});const i=zs&&zs!==_?zs:tn.enemy5!==_?tn.enemy5:tn.enemy1;x.bossChar=i;const t=60;_.root.visible=!0,_.hp=Math.min(_.maxHp,_.hp+t),_.position.set(1.6,0,.75),_.facingAngle=-Math.PI/2,_.targetFacing=-Math.PI/2,_.state="idle",_.hasBat=!1,_.heldBat.visible=!1,_.hasBottle=!1,_.heldBottle.visible=!1,at.spawnFloatingNumber(_.getHeadWorldPosition(),`+${t} FINAL BOSS HEAL!`,jt,"heal"),i.root.visible=!0,i.maxHp=260,i.resetForMatch(-1.75,.25,Math.PI/2),i.profile.role="enemy",i.profile.accent="orange",i.isBoss=!0,i.bossSpecialTimer=4.6,i.bossCharging=!1,i.bossChargeWindup=0,i.bossChargeTimer=0,i.bossChargeDir=new T(1,0,0),i.aiCooldown=1.5,i.heldPint.visible=!1,i.provoked=!0;const e=["enemy1","enemy2","buddy3"].map(s=>tn[s]).filter(s=>s&&s!==_&&s!==i),n=[[-.9,-2.55,.1],[0,-2.6,0],[.9,-2.55,-.1]];e.forEach((s,o)=>{const[a,r,l]=n[o];s.root.visible=!0,s.resetForMatch(a,r,l),s.profile.role="regular",s.state="idle",s.heldPint.visible=!0,s.provoked=!1}),xe=[i],Ni=[...e],mt.playRecordScratch(),mt.playCrowdOoh(),ye("ko"),x.cameraShake=.32,Qt.spawnHitBurst(i.position.clone().add(new T(0,1.1,0)),16729156,24,5.8),at.showLevelBanner("LEVEL 3 · FINAL BOSS",`LEVEL 3: ${i.profile.name}`,"OUT FRONT ON 215 N. KIRKWOOD RD · +60 HP HEAL!",3e3,"boss"),at.showDialogue(i.profile.name,`LEVEL 3!! TAKE IT OUT FRONT ON KIRKWOOD RD — ${i.profile.name} IS THE FINAL BOSS!!`,4.2)}function Ro(i){if(x.phase==="celebration"||x.phase==="victory"||x.phase==="defeat")return;const t=i?_:xe.find(l=>l.state!=="ko")||xe[0];x.phase="celebration",x.celebrationWon=i,x.celebrationTimer=0,x.winnerChar=t,x.activeTakedown=null,x.activeBarSlide=null,x.grabbedEnemy=null,x.policeChaos=!1,ii.setPoliceChaos(!1),no?.classList.add("hidden"),Jt.setBossAura(null),t.state="chug",t.chugTimer=0,t.velocity.set(0,0,0),t.isDazed=!1,t.hasBat=!1,t.heldBat.visible=!1,t.hasBottle=!1,t.heldBottle.visible=!1,t.dartsLeft=0,t.heldDart&&(t.heldDart.visible=!1),sc(),t.heldPint.visible=!0,t.heldPint.position.set(0,-.26,.06),t.heldPint.rotation.set(Math.PI/2,0,0),t.heldPintBeer.visible=!0,t.heldPintBeer.scale.y=1,t.heldPintBeer.position.y=.064,t.heldPintFoam.visible=!0,t.heldPintFoam.scale.set(1,1,1),t.heldPintFoam.position.y=.152,t.heldPintStream&&(t.heldPintStream.visible=!1),t.foamMustache&&(t.foamMustache.visible=!1),t.targetFacing=0,t.facingAngle=0,at.setVisible(!1),qn.setVisible(!1),mt.playChugCelebration(),ye("chug"),io();const e=document.getElementById("end-eyebrow"),n=document.getElementById("end-title"),s=document.getElementById("end-subtitle"),o=document.getElementById("end-stats"),a=document.getElementById("end-bonuses");if(i?(e.textContent="ALL 3 LEVELS CLEARED · BOSS MULESY DEFEATED",n.textContent=`${t.profile.name} TAKES THE CROWN!`,s.textContent=`${t.profile.name} conquered Ice & Fuel, cleared Helios Cantina, and KO'd Boss ${x.bossChar?.profile.name||"MULESY"} out on N. Kirkwood Rd!`):(e.textContent=`LEVEL ${x.level} · LAST CALL`,n.textContent=`${t.profile.name} WINS THE BAR!`,s.textContent=_.hp<=0?`${t.profile.name} chugs the victory pint over ${_.profile.name}. Enter your initials and run it back!`:`${Ne.profile.name} called last call before you finished Level ${x.level}. Enter your initials and run it back!`),o.innerHTML=`
    <div class="stat-tile"><div class="val">${x.score}</div><div class="lbl">Final Score</div></div>
    <div class="stat-tile"><div class="val">LVL ${x.level}</div><div class="lbl">${i?"Boss Cleared":"Reached"}</div></div>
    <div class="stat-tile"><div class="val">${x.maxCombo}x</div><div class="lbl">Best Combo</div></div>
  `,a)if(x.bonuses.length>0){const l=new Map;for(const h of x.bonuses){const c=`${h.icon} ${h.label}`,d=l.get(c)||{icon:h.icon,label:h.label,pts:0,count:0};d.pts+=h.pts,d.count+=1,l.set(c,d)}a.innerHTML=[...l.values()].map(h=>`<span class="bonus-pill">${h.icon} ${h.label}${h.count>1?` ×${h.count}`:""} +${h.pts}</span>`).join(""),a.classList.remove("hidden")}else a.innerHTML="",a.classList.add("hidden");x.scoreSaved=!1,kn&&(kn.disabled=!1,kn.value=f2(_.profile.name.slice(0,3))),Po&&(Po.disabled=!1),yo&&yo.classList.add("hidden");const r=fs.getSnapshot();Ao(tc,r.scores,r.isGlobal,null)}function Oi(){return Ni.filter(i=>!xe.includes(i))}function su(){return xe.filter(i=>i.state!=="ko").length}function Ra(i,t="bump"){if(!i||!i.root.visible||i===Ne||i===_||i.state==="ko"||i.state==="bar_dance"||xe.includes(i)||x.level>=3)return!1;if(x.level<3&&i===zs&&zs!==_)return(!i._bossTeaseCd||i._bossTeaseCd<=0)&&(i._bossTeaseCd=4,at.showDialogue(i.profile.name,"EASY PAL — SAVE IT FOR LEVEL 3 OUT FRONT! I'M THE BOSS!",2.5)),!1;if(su()>=A2)return!1;if(i.state==="seated"){i.heldPint.visible=!1,mt.playGlassCrash(),Jt.knockPropsNear(i.position,1.3,3.2);const s=i.position.z<-2.4?.95:.75;i.position.z+=s}i.provoked=!0,i.state==="seated"&&(i.state="idle"),i.aiCooldown=.9+Math.random()*.5,xe.push(i),mt.playCrowdOoh(),at.spawnFloatingNumber(i.getHeadWorldPosition(),"JOINED BRAWL!",jt,"heavy");const e=i.profile.lines?.taunt||[`HEY! YOU BUMPED MY DRINK, ${_.profile.name}!`,`WATCH IT! NOW YOU'RE DEALING WITH ${i.profile.name}!`,"YOU SPILLED MY BEER — LET'S GO!"],n=t==="bump"?`Hey! Watch it — ${Mi(e,"Let's go!")}`:Mi(e,"Let's go!");return at.showDialogue(i.profile.name,n,2.8),!0}function Tl(){return!Jt.pickupBat.visible||_.hasBat||x.activeTakedown?!1:Math.hypot(_.position.x-Jt.pickupBat.position.x,_.position.z-Jt.pickupBat.position.z)<2.2}function ou(){return!Jt.pickupDarts||!Jt.pickupDarts.visible||_.dartsLeft>0||x.activeTakedown?!1:Math.hypot(_.position.x-Jt.pickupDarts.position.x,_.position.z-Jt.pickupDarts.position.z)<2.55}function Mo(i=99,t=!1,e=!1){let n=null,s=i;const o=e?[...xe,...Oi(),Ne]:xe;for(const a of o){if(!a||!a.root.visible||a.state==="ko"||t&&a.state==="knockdown")continue;const r=_.position.distanceTo(a.position);r<s&&(s=r,n=a)}return n}function au(){if(x.phase!=="fighting"||x.activeTakedown||x.activeBarSlide)return null;const i=[...xe,...Oi().filter(t=>t.provoked&&t.state!=="seated")];for(const t of Jt.hotspots)if(!((t.id==="bar_counter"?Math.hypot(Math.max(0,Math.max(-6.3-_.position.x,_.position.x-.5)),_.position.z- -1.1):Math.hypot(_.position.x-t.pos.x,_.position.z-t.pos.z))>t.triggerRadius))for(const n of i){if(n.state==="ko"||n.state==="knockdown"||n.state==="bar_slide")continue;const s=t.id==="bar_counter"?Math.hypot(Math.max(0,Math.max(-6.3-n.position.x,n.position.x-.5)),n.position.z- -1.1):Math.hypot(n.position.x-t.pos.x,n.position.z-t.pos.z),o=_.position.distanceTo(n.position);if(s<t.triggerRadius+1.2&&o<2.75)return{hotspot:t,target:n}}return null}function ls(i=1){if(x.combo+=i,x.maxCombo=Math.max(x.maxCombo,x.combo),x.comboDecay=3,x.score+=i*6,c2(x.combo)){mt.playComboMilestone(x.combo),ye("milestone");const t=qd(x.combo);t&&at.spawnFloatingNumber(_.getHeadWorldPosition(),t.label,jt,"heavy"),x.combo===5?dn("5x COMBO STREAK",50,_.getHeadWorldPosition(),"🔥"):x.combo===10?dn("10x UNSTOPPABLE",100,_.getHeadWorldPosition(),"🔥"):x.combo===15&&dn("15x KIRKWOOD LEGEND",150,_.getHeadWorldPosition(),"🔥")}}function ac(){if(x.activeTakedown||_.state==="hit"||_.state==="knockdown"||_.state==="ko")return;if(x.grabbedEnemy){cc();return}if(_.dartsLeft>0){if(_.state==="punch"&&_.stateTimer>.14)return;at.pulseButton("punch"),_.dartsLeft-=1,_.dartsLeft<=0&&(_.heldDart&&(_.heldDart.visible=!1),x.dartRespawnTimer=8),_.state="punch",_.comboStep=2,_.stateTimer=.24,_.attackHasHit=!0;const t=Mo(9.5,!0,!1)||Mo(7.5,!0,!0),e=_.position.clone().add(new T(0,1.38,0));let n;t&&t.state!=="bar_dance"?(n=t.position.clone().add(new T(0,1.22,0)).sub(e),_.targetFacing=Math.atan2(n.x,n.z),_.facingAngle=_.targetFacing):n=new T(Math.sin(_.facingAngle),-.02,Math.cos(_.facingAngle)),Qd(e.add(n.clone().normalize().multiplyScalar(.45)),n,19.5,!1),mt.playDartThrow(),ye("tap");return}if(_.state==="punch"&&_.stateTimer>.12)return;at.pulseButton("punch"),_.comboStep=_.comboStep%3+1,mt.playWhoosh(_.hasBat||_.comboStep===3),_.comboResetTimer=.95,_.state="punch",_.stateTimer=_.comboStep===3?.36:.27,_.attackHasHit=!1;const i=Mo(2.75,!0,!0);if(i){const t=i.position.x-_.position.x,e=i.position.z-_.position.z;_.targetFacing=Math.atan2(t,e);const n=Math.hypot(t,e);n>.95&&i!==Ne&&(_.velocity.x+=t/n*3.8,_.velocity.z+=e/n*3.8)}}function rc(){if(x.activeTakedown||_.state==="hit"||_.state==="knockdown"||_.state==="ko")return;if(at.pulseButton("shove"),x.grabbedEnemy){cc();return}const i=Mo(2.35,!0,!0);if(i&&i!==Ne&&i.state!=="bar_dance"&&i.state!=="bar_slide"&&(i.isDazed||i.state==="hit"||i.hp<=i.maxHp*.55)){x.grabbedEnemy=i,_.state="grab",_.stateTimer=2.4,i.state="grabbed",i.velocity.set(0,0,0),mt.playWhoosh(!0),ye("shove"),at.showDialogue(_.profile.name,`Get over here, ${i.profile.name}! Throw 'em at the bar or jukebox!`,2);return}_.state==="shove"&&_.stateTimer>.1||(mt.playWhoosh(!1),_.state="shove",_.stateTimer=.34,_.attackHasHit=!1,i&&(_.targetFacing=Math.atan2(i.position.x-_.position.x,i.position.z-_.position.z)))}function lc(i,t=0){if(!i||i===Ne||i.state==="ko")return;x.grabbedEnemy===i&&(x.grabbedEnemy=null);const e=yt.clamp(i.position.x,-5.4,.35);let n=t;Math.abs(n)<.25?n=e>-2.8?-1:1:(n=Math.sign(n),n<0&&e<-4.6&&(n=1),n>0&&e>-1&&(n=-1));const s=n<0?-6.35:.72,o=n<0?-6.75:1.55,a=n<0?-.55:-1.25;i.state="bar_slide",i.isDazed=!1,i.daze=0,i.velocity.set(0,0,0),i.facingAngle=n<0?-Math.PI/2:Math.PI/2,i.targetFacing=i.facingAngle,_.state="shove",_.stateTimer=.42,x.activeBarSlide={target:i,startPos:i.position.clone(),startX:e,endX:s,landingX:o,landingZ:a,dirX:n,timer:0,hopDur:.22,slideDur:.78,fallDur:.34,impactDone:!1},mt.playWoodSlam(),mt.playWhoosh(!0),mt.playCrowdOoh(),ye("heavy"),x.cameraShake=.22,x.hitstop=.05,at.showDialogue(_.profile.name,`SLIDE DOWN THE OAK BAR, ${i.profile.name}!!`,2.4),at.spawnFloatingNumber(i.getHeadWorldPosition(),"BAR SLIDE!!",jt,"heavy")}function L2(i){if(!i||i.jukeboxSmashCooldown>0)return;i.jukeboxSmashCooldown=1.8;const t=Jt.smashJukebox(),e=new T(-6.35,1.15,.55),n=t?45:30;i.hp=Math.max(0,i.hp-n),i.isDazed=!1,i.daze=0,i.state="knockdown",i.stateTimer=1.6,i.velocity.set(5.2,0,(Math.random()-.5)*2.4),i.triggerHitFlash(),x.hitstop=.1,x.slowMoTimer=.26,x.cameraShake=.42,x.barTab+=t?30:15,x.takedownCount+=1,ls(2),mt.playJukeboxSmash(),mt.playCrowdOoh(),ye("ko"),at.flashHit(!1),Qt.spawnElectricSparks(e,26),Qt.spawnGlassShards(e,5431551,26),Qt.spawnHitBurst(e,16754219,22,6.2),Qt.spawnDustPuff(new T(-6.2,.2,.55),14),Jt.knockPropsNear(e,2.6,5.2),at.spawnFloatingNumber(i.getHeadWorldPosition(),t?`JUKEBOX SMASHED!! -${n}`:`ELECTRIC ZAP! -${n}`,jt,"heavy"),t?(dn("JUKEBOX SMASHER",75,e,"🎵"),at.showDialogue(Ne.profile.name,"MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!",3.6)):(x.score+=30,at.showDialogue(i.profile.name,"BZZZT!! WATCH THE LIVE WIRES!!",2.2)),io(),i.hp<=0&&ps(i)}function cc(){const i=x.grabbedEnemy;if(!i)return;x.grabbedEnemy=null;const t=Math.sin(_.facingAngle),e=Math.cos(_.facingAngle);if(x.level===1&&_.position.x>-6.5&&_.position.x<1.15&&_.position.z<.2&&e<.35){lc(i,t);return}i.state="knockdown",i.stateTimer=1.55,i.isDazed=!1,i.daze=0,i.thrownByPlayer=!0;const s=_.profile.damageMult||1,o=Math.round(32*s);i.velocity.set(t*(12.8*Math.min(1.25,s)),0,e*(12.8*Math.min(1.25,s))),i.hp=Math.max(0,i.hp-o),i.triggerHitFlash(),_.state="shove",_.stateTimer=.32,mt.playWoodSlam(),mt.playCrowdOoh(),ye("heavy"),x.cameraShake=.24,x.hitstop=.055,x.barTab+=10,x.score+=20,at.spawnFloatingNumber(i.getHeadWorldPosition(),`THROWN! -${o}`,jt,"heavy"),Qt.spawnHitBurst(i.position.clone().add(new T(0,1.1,0)),16756285,16,5.2),Qt.spawnDustPuff(i.position.clone().add(new T(0,.15,0)),10),io(),i.hp<=0&&ps(i)}function ru(){if(x.activeTakedown||x.grabbedEnemy||_.state==="knockdown"||_.state==="ko"||_.state==="dodge")return;mt.playDodgeWhoosh(),ye("dodge"),Qt.spawnDustPuff(_.position.clone().add(new T(0,.12,0)),8),_.state="dodge",_.stateTimer=.26,_.invulnTimer=.36;const i=lu();i.lengthSq()>.01?(_.velocity.x=i.x*9.5,_.velocity.z=i.z*9.5,_.targetFacing=Math.atan2(i.x,i.z)):(_.velocity.x=Math.sin(_.facingAngle)*8.5,_.velocity.z=Math.cos(_.facingAngle)*8.5)}function hc(){if(x.phase==="intro"&&!x.pintConsumed&&Math.hypot(_.position.x-Jt.pickupPint.position.x,_.position.z-(Jt.pickupPint.position.z+.8))<2.3){x.pintConsumed=!0,Jt.pickupPint.visible=!1,_.maxHp=190,_.hp=190,mt.playPintDrink(),ye("tap"),at.spawnFloatingNumber(_.getHeadWorldPosition(),"+30 COLD ONE!",jt,"heal"),at.showDialogue(_.profile.name,"Ahhh, ice cold! Ready for last call.",2.2);return}if(Tl()){Jt.pickupBat.visible=!1,_.hasBat=!0,_.heldBat.visible=!0,_.hasBottle=!1,_.heldBottle.visible=!1,_.dartsLeft=0,_.heldDart&&(_.heldDart.visible=!1),x.batSwingsLeft=10,mt.playWoodSlam(),ye("bat"),at.spawnFloatingNumber(_.getHeadWorldPosition(),"BAT EQUIPPED! (10 SWINGS)",jt,"heal"),at.showDialogue(_.profile.name,"Batter up, Kirkwood!",2.2);return}const i=au();if(!i&&ou()){Jt.pickupDarts.visible=!1,_.dartsLeft=3,_.heldDart&&(_.heldDart.visible=!0),_.hasBat=!1,_.heldBat.visible=!1,_.hasBottle=!1,_.heldBottle.visible=!1,mt.playDartThrow(),ye("tap"),at.spawnFloatingNumber(_.getHeadWorldPosition(),"🎯 3 DARTS GRABBED!",jt,"heal"),at.showDialogue(_.profile.name,"Heads up, Kirkwood — throwing darts!! 🎯",2.2);return}if(i){const{hotspot:t,target:e}=i;if(x.grabbedEnemy===e&&(x.grabbedEnemy=null),t.id==="bar_counter"){lc(e,Math.sin(_.facingAngle));return}x.activeTakedown={hotspot:t,target:e,timer:0,duration:1.18,impactDone:!1},_.state="takedown_atk",e.state="takedown_vic",_.velocity.set(0,0,0),e.velocity.set(0,0,0);const n=Math.atan2(t.pos.x-_.position.x,t.pos.z-_.position.z);_.targetFacing=n,_.facingAngle=n,e.facingAngle=n+Math.PI;const s=Mi(_.profile.lines?.takedown,"WELCOME TO ICE & FUEL!");at.showDialogue(_.profile.name,s,2.4),mt.playWhoosh(!0);return}if(!_.hasBat&&!_.hasBottle&&!x.activeTakedown){const t=Jt.findNearestBottle(_.position,2.15);t&&Jt.takeBottle(t)&&(_.hasBottle=!0,_.bottleTint=t.glassTint||13204264,_.heldBottleGlassMat.color.setHex(_.bottleTint),_.heldBottle.visible=!0,mt.playButtonTap(),ye("tap"),at.spawnFloatingNumber(_.getHeadWorldPosition(),"BOTTLE GRABBED!",jt,"heal"),at.showDialogue(_.profile.name,"Somebody's about to wear this longneck!",2))}}function io(){const i=Oi().filter(t=>t.state==="seated");if(i.forEach(t=>{t.cheerTimer=1.6}),i.length>0&&Math.random()<.65){const t=i[Math.floor(Math.random()*i.length)],e=t.profile.lines?.cheer||t.profile.lines?.taunt||["GET HIM!"];at.showDialogue(t.profile.name,Mi(e,"GET HIM!"),2.3)}}function ps(i){i.hp=0,i.state="ko",i.isDazed=!1,mt.playKO(),ye("ko"),Qt.spawnKoBurst(i.position.clone().add(new T(0,1.15,0))),x.hitstop=.13,x.slowMoTimer=.24,x.cameraShake=.38;const t=i.position.clone().sub(_.position).setY(0);t.lengthSq()>.001&&(t.normalize(),i.velocity.set(t.x*7.2,0,t.z*7.2)),xe.includes(i)&&(x.barTab+=25),x.score+=50;const e=i.getHeadWorldPosition();i.isBoss?dn(`${i.profile.name} BOSS SLAYER`,250,e,"👑"):i.profile.id==="buddy9"?dn("BRAD KO BONUS",100,e,"🏈"):i.profile.id==="chud"?dn("CHUD SLAYER",100,e,"👴"):i.profile.id&&i.profile.id.startsWith("cop")?dn("ESCAPED KIRKWOOD PD",100,e,"🚨"):i.profile.id==="buddy10"&&dn("LIL RO UPSET",75,e,"💪"),_.hp>0&&_.hp<_.maxHp&&(_.hp=Math.min(_.maxHp,_.hp+20),at.spawnFloatingNumber(_.getHeadWorldPosition(),"+20 KO RUSH!",jt,"heal")),at.spawnFloatingNumber(e,"KNOCKOUT!",jt,"heavy"),io(),xe.every(n=>n.state==="ko")&&(x.level===1&&!x.levelTransitioning?(x.levelTransitioning=!0,dn("LEVEL 1 CLEARED",75,_.getHeadWorldPosition(),"🍻"),setTimeout(()=>{x.phase==="fighting"&&P2()},1200)):x.level===2&&!x.levelTransitioning?(x.levelTransitioning=!0,dn("HELIOS CANTINA CLEARED",125,_.getHeadWorldPosition(),"🌮"),setTimeout(()=>{x.phase==="fighting"&&R2()},1200)):x.level>=3&&setTimeout(()=>{x.phase==="fighting"&&Ro(!0)},1250))}function lu(){let i=0,t=0;(Yn.KeyW||Yn.ArrowUp)&&(t-=1),(Yn.KeyS||Yn.ArrowDown)&&(t+=1),(Yn.KeyA||Yn.ArrowLeft)&&(i-=1),(Yn.KeyD||Yn.ArrowRight)&&(i+=1);const e=qn.getMoveVector();i+=e.x,t+=e.z;const n=new T(i,0,t),s=n.length();return s>.001&&(s>1&&n.divideScalar(s),n.applyAxisAngle(new T(0,1,0),x.camYawOffset)),n}function Lo(i){const t=Jt.bounds;i.position.x=yt.clamp(i.position.x,t.minX,t.maxX),i.position.z=yt.clamp(i.position.z,t.minZ,t.maxZ);const e=i.radius;for(const n of Jt.colliders){const s=yt.clamp(i.position.x,n.minX,n.maxX),o=yt.clamp(i.position.z,n.minZ,n.maxZ),a=i.position.x-s,r=i.position.z-o,l=a*a+r*r;if(l<e*e){const h=Math.sqrt(l);if(h>1e-4){const c=e-h;i.position.x+=a/h*c,i.position.z+=r/h*c}else i.position.z=n.maxZ+e}}}function I2(i){for(let t=0;t<i.length;t++)for(let e=t+1;e<i.length;e++){const n=i[t],s=i[e];if(n.state==="ko"||s.state==="ko"||n.state==="grabbed"||s.state==="grabbed")continue;const o=s.position.x-n.position.x,a=s.position.z-n.position.z,r=Math.hypot(o,a),l=n.radius+s.radius;if(r>.001&&r<l){const h=(l-r)*.5,c=o/r,d=a/r;n.position.x-=c*h,n.position.z-=d*h,s.position.x+=c*h,s.position.z+=d*h,n.state==="knockdown"&&n.velocity.length()>4.5&&xe.includes(s)&&s.state!=="knockdown"&&(s.state="knockdown",s.stateTimer=1.2,s.hp=Math.max(0,s.hp-15),s.velocity.set(c*5.5,0,d*5.5),s.triggerHitFlash(),mt.playPunch(3),ye("heavy"),Qt.spawnDustPuff(s.position.clone().add(new T(0,.15,0)),8),at.spawnFloatingNumber(s.getHeadWorldPosition(),"STRIKE! -15",jt,"heavy"),s.hp<=0&&ps(s))}}}const Jh=new kd;function D2(i){const t=x.activeTakedown;if(!t)return;t.timer+=i;const e=Math.min(1,t.timer/t.duration),{hotspot:n,target:s}=t,o=n.pos.clone();if(o.y=0,n.id==="surfboard"){const a=Jt.surfboardGroup;e<.55?(a.position.lerp(_.position.clone().add(new T(.4,.35,.2)),i*10),a.rotation.z=yt.lerp(a.rotation.z,1.3,i*10),a.rotation.y+=i*12):(a.position.lerp(new T(6.65,0,-3.55),i*6),a.rotation.set(-.09,-.58,0))}else n.id==="bar_counter"?e<.65&&(s.position.x=yt.lerp(s.position.x,n.pos.x+(e-.3)*2.2,i*8),s.position.z=yt.lerp(s.position.z,-1.2,i*10)):(s.position.x=yt.lerp(s.position.x,o.x,i*7),s.position.z=yt.lerp(s.position.z,o.z+.35,i*7));if(!t.impactDone&&e>=.52){if(t.impactDone=!0,x.hitstop=.09,x.cameraShake=.34,x.barTab+=n.tabBonus,x.score+=40,x.takedownCount+=1,ls(2),s.hp=Math.max(0,s.hp-n.damage),s.isDazed=!1,s.daze=0,s.triggerHitFlash(),at.flashHit(!1),ye("heavy"),mt.playWoodSlam(),mt.playCrowdOoh(),n.id==="draft_taps")mt.playBeerSpray(),Qt.spawnBeerSpray(n.pos.clone().add(new T(0,.1,.2)),30);else if(n.id==="bar_counter")mt.playGlassCrash(),Qt.spawnWoodSplinters(n.pos,14);else if(n.id==="dining_table")mt.playTableScrape(),Qt.spawnWoodSplinters(n.pos,18),Qt.spawnDustPuff(n.pos.clone().setY(.15),12);else if(n.id==="jukebox"){const r=Jt.smashJukebox();mt.playJukeboxSmash(),Qt.spawnElectricSparks(n.pos,24),Qt.spawnGlassShards(n.pos,5431551,22),x.slowMoTimer=.24,r&&dn("JUKEBOX SMASHER",75,n.pos,"🎵"),at.showDialogue(Ne.profile.name,"MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!",3.4)}else if(n.id==="surfboard")mt.playBatCrack(),Qt.spawnWoodSplinters(n.pos,16);else if(n.id==="dartboard"){const r=_.position.clone().add(new T(0,1.38,0)),h=s.position.clone().add(new T(0,1.25,0)).clone().sub(r);for(let c=0;c<3;c++)setTimeout(()=>{Qd(r.clone().add(new T(0,(c-1)*.1,(c-1)*.12)),h,18,!0),mt.playDartThrow(),mt.playDartHit()},c*95);s.daze=100,s.isDazed=!0,s.dazeTimer=5,dn("DART BARRAGE",50,s.getHeadWorldPosition(),"🎯"),at.showDialogue(s.profile.name,"OWW!! BULLSEYE RIGHT IN THE CHEST!! 🎯",2.4)}Jt.knockPropsNear(n.pos,2.8,5.5)&&mt.playGlassCrash(),Qt.spawnHitBurst(n.pos,16762946,22,6.2),at.spawnFloatingNumber(s.getHeadWorldPosition(),`${n.label}! -${n.damage}`,jt,"heavy"),io()}if(e>=1){if(_.state="idle",s.hp<=0)ps(s);else{s.state="knockdown",s.stateTimer=1.45;const a=s.position.clone().sub(_.position);a.y=0,a.lengthSq()<.01&&a.set(0,0,1),a.normalize(),s.velocity.set(a.x*6.5,0,a.z*6.5),Qt.spawnDustPuff(s.position.clone().add(new T(0,.12,0)),10)}x.activeTakedown=null}}function U2(i){const t=x.activeBarSlide;if(!t)return;t.timer+=i;const{target:e}=t,n=1.16,s=-1.84;if(t.timer<t.hopDur){const o=t.timer/t.hopDur,a=o*o*(3-2*o);e.position.x=yt.lerp(t.startPos.x,t.startX,a),e.position.z=yt.lerp(t.startPos.z,s,a),e.position.y=yt.lerp(0,n,a)+Math.sin(o*Math.PI)*.45}else if(t.timer<t.hopDur+t.slideDur){const o=(t.timer-t.hopDur)/t.slideDur,a=1-Math.pow(1-o,1.35);e.position.x=yt.lerp(t.startX,t.endX,a),e.position.y=n,e.position.z=s,Jt.sweepBarTopAtX(e.position.x,t.dirX)&&(x.cameraShake=Math.max(x.cameraShake,.16),Qt.spawnWoodSplinters(e.position.clone().add(new T(0,.15,.15)),5)),Math.random()<i*18&&Qt.spawnDustPuff(e.position.clone().add(new T(0,.08,.15)),1)}else if(t.timer<t.hopDur+t.slideDur+t.fallDur){const o=(t.timer-t.hopDur-t.slideDur)/t.fallDur;e.position.x=yt.lerp(t.endX,t.landingX,o),e.position.z=yt.lerp(s,t.landingZ,o),e.position.y=yt.lerp(n,0,o*o)+Math.sin(o*Math.PI)*.25}else{e.position.set(t.landingX,0,t.landingZ),Lo(e);const o=48;e.hp=Math.max(0,e.hp-o),e.triggerHitFlash(),x.hitstop=.08,x.slowMoTimer=.2,x.cameraShake=.34,x.barTab+=25,x.takedownCount+=1,ls(2),dn("OAK BAR SLIDER",60,e.getHeadWorldPosition(),"🍻"),mt.playWoodSlam(),mt.playGlassCrash(),mt.playCrowdOoh(),ye("heavy"),at.flashHit(!1),Qt.spawnHitBurst(e.position.clone().add(new T(0,.4,0)),16762946,22,5.8),Qt.spawnDustPuff(e.position.clone().add(new T(0,.15,0)),14),Jt.knockPropsNear(e.position,2.4,5.5),at.spawnFloatingNumber(e.getHeadWorldPosition(),`BAR SLIDE!! -${o}`,jt,"heavy"),io(),x.activeBarSlide=null,e.hp<=0?ps(e):(e.state="knockdown",e.stateTimer=1.5,e.velocity.set(t.dirX*3.5,0,2.4))}}function B2(i){if(!x.activeTakedown){if(x.grabbedEnemy){const t=x.grabbedEnemy,e=Math.sin(_.facingAngle),n=Math.cos(_.facingAngle);t.position.set(_.position.x+e*.72,0,_.position.z+n*.72),t.facingAngle=_.facingAngle+Math.PI,_.stateTimer-=i,_.stateTimer<=0&&cc()}if(_.state==="punch"||_.state==="shove"||_.state==="dodge"||_.state==="hit"||_.state==="knockdown"){if(_.stateTimer-=i,(_.state==="punch"||_.state==="shove")&&!_.attackHasHit&&_.stateTimer<.2){const t=Math.sin(_.facingAngle),e=Math.cos(_.facingAngle),n=[...xe,...Oi(),Ne],s=_.state==="punch"&&_.hasBat,o=_.state==="punch"&&_.hasBottle;let a=0;for(const c of n){if(!c||!c.root.visible||c.state==="ko"||c.state==="knockdown"||c.state==="grabbed"||c.state==="bar_dance"||c.state==="bar_slide")continue;const d=c.position.x-_.position.x,u=c.position.z-_.position.z,f=Math.hypot(d,u),g=c===Ne?2.55:s?2.25:o?1.95:_.state==="shove"?1.65:1.6;if(f<=g&&((d*t+u*e)/Math.max(.001,f)>(s?.05:.2)||f<1)){if(_.attackHasHit=!0,a+=1,c===Ne&&Ne.root.visible){c.state="hit",c.stateTimer=.55,c.triggerHitFlash(),mt.playGlassCrash(),mt.playBeerSpray(),ye("ko"),x.barTab=Math.max(0,x.barTab-10),Qt.spawnBeerSpray(c.getHeadWorldPosition(),26),Jt.knockPropsNear(new T(c.position.x,1.15,-1.8),2.4,4.5),at.spawnFloatingNumber(c.getHeadWorldPosition(),"🚨 POLICE CALLED!!",jt,"heavy"),at.showDialogue(c.profile.name,"THAT'S IT!! CALLING KIRKWOOD PD!! EVERYBODY RUN!!",3.2);const p=_.position.z<-2.2?3.5:5.5;_.velocity.z+=p,iu();break}if(x.phase==="intro"&&c!==Ne&&wl(),!xe.includes(c)&&c!==Ne&&!Ra(c,"hit")&&c.state==="seated"){c.heldPint.visible=!1,c.provoked=!0,mt.playGlassCrash(),Jt.knockPropsNear(c.position,1.6,4.2);const y=c.position.z<-2.5?new T(0,0,1):new T(t,0,Math.max(.5,e)).normalize();c.position.addScaledVector(y,.55)}const m=new T(t,.25,e).normalize();if(_.state==="shove"){const p=Math.round(14*(_.profile.damageMult||1));c.hp=Math.max(0,c.hp-p),c.daze=Math.min(100,c.daze+55),c.state=xe.includes(c)?"hit":"knockdown",c.stateTimer=xe.includes(c)?.45:1.15,c.velocity.set(t*8.2,0,e*8.2),c.triggerHitFlash(),mt.playPunch(2),ye("shove"),x.cameraShake=.14,Qt.spawnHitBurst(c.position.clone().add(new T(0,1.2,0)),8115954,12,4.4),Qt.spawnDustPuff(c.position.clone().add(new T(0,.12,0)),7),at.spawnFloatingNumber(c.getHeadWorldPosition(),`SHOVE -${p}`,jt),Jt.knockPropsNear(c.position,1.35,3.8),c.profile.id==="buddy5"&&at.showDialogue(c.profile.name,"Ye",1.8)}else if(o){c.hp=Math.max(0,c.hp-46),c.daze=100,c.state="hit",c.stateTimer=.65,c.velocity.set(t*6.8,0,e*6.8),c.triggerHitFlash(),_.hasBottle=!1,_.heldBottle.visible=!1,mt.playGlassCrash(),mt.playPunch(3),mt.playCrowdOoh(),ye("heavy"),x.hitstop=.085,x.cameraShake=.28,at.flashHit(!1),ls(2),x.barTab+=12;const y=c.getHeadWorldPosition();dn("LONGNECK SMASH",40,y,"🍾"),Qt.spawnGlassShards(y,_.bottleTint||13204264,24),Qt.spawnBeerSpray(y,18),Qt.spawnHitBurst(y,16770180,16,5.2),at.spawnFloatingNumber(y,"BOTTLE SMASH! -46",jt,"heavy"),at.showDialogue(c.profile.name,"WHOA!! YOU JUST SMASHED A BOTTLE ON MY HEAD!",2.5)}else if(s){const p=_.comboStep===3,y=p?52:34;c.hp=Math.max(0,c.hp-y),c.daze=Math.min(100,c.daze+(p?85:58)),c.state=p?"knockdown":"hit",c.stateTimer=p?1.25:.45,c.velocity.set(t*(p?10.5:6.4),0,e*(p?10.5:6.4)),c.triggerHitFlash(),mt.playBatCrack(),ye("bat"),x.hitstop=p?.085:.045,x.cameraShake=p?.28:.16,at.flashHit(!1),ls(1),p&&(x.barTab+=10);const E=c.position.clone().add(new T(0,1.25,0));Qt.spawnHitBurst(E,16766287,p?22:14,6.2),Qt.spawnWoodSplinters(E,p?16:9),Qt.spawnSweatSplash(c.getHeadWorldPosition(),m,10),Jt.knockPropsNear(c.position,1.8,4.8),at.spawnFloatingNumber(c.getHeadWorldPosition(),p?`HOME RUN! -${y}`:`CRACK! -${y}`,jt,"heavy"),c.profile.id==="buddy5"&&at.showDialogue(c.profile.name,"Ye",1.8)}else{const p=_.comboStep===3,y=Math.round((p?26:14)*(_.profile.damageMult||1));c.hp=Math.max(0,c.hp-y),c.daze=Math.min(100,c.daze+(p?48:30)),c.state=p&&!xe.includes(c)?"knockdown":"hit",c.stateTimer=p?xe.includes(c)?.5:1.2:.34,c.velocity.set(t*(p?6.5:3.2),0,e*(p?6.5:3.2)),c.triggerHitFlash(),mt.playPunch(_.comboStep),ye(p?"heavy":"light"),x.hitstop=p?.06:.025,x.cameraShake=p?.18:.08,at.flashHit(!1),ls(1),p&&xe.includes(c)&&(x.barTab+=5);const E=_.getRightHandWorldPosition();Qt.spawnHitBurst(E,p?16756275:16770180,p?16:9,p?5.2:3.6),Qt.spawnSweatSplash(c.getHeadWorldPosition(),m,p?12:6),at.spawnFloatingNumber(c.getHeadWorldPosition(),`-${y}`,jt,p?"heavy":""),c.profile.id==="buddy5"?at.showDialogue(c.profile.name,"Ye",1.8):Math.random()<.28&&c.profile.lines?.hurt&&at.showDialogue(c.profile.name,Mi(c.profile.lines.hurt,"Ow!"),1.8)}if(c.hp>0&&c.daze>=100&&!c.isDazed){c.isDazed=!0,c.dazeTimer=5.5;const p=c.profile.lines?.dazed||["Whoa, easy...","My head's spinnin'..."];at.showDialogue(c.profile.name,Mi(p,"Dizzy..."),2.2)}if(c.hp<=0&&ps(c),!s||a>=3)break}}s&&a>0&&(x.batSwingsLeft-=1,x.batSwingsLeft<=0&&(_.hasBat=!1,_.heldBat.visible=!1,x.batRespawnTimer=10,mt.playWoodSlam(),Qt.spawnWoodSplinters(_.getRightHandWorldPosition(),20),at.spawnFloatingNumber(_.getHeadWorldPosition(),"BAT BROKE!",jt,"heavy"),at.showDialogue(_.profile.name,"Broke the Louisville Slugger! Back to fists!",2.2)));const r=s?2.15:_.state==="shove"?1.55:1.45,l=s?8.2:_.state==="shove"?7:5.2,h=Jt.hitPropsInArc(_.position,t,e,r,l,s||_.comboStep===3);h.hitSomething&&a===0&&(_.attackHasHit=!0,h.hitGlass?mt.playGlassCrash():s?(mt.playBatCrack(),Qt.spawnWoodSplinters(_.position.clone().add(new T(t*1.1,.9,e*1.1)),10)):mt.playTableScrape(),ye("light"),x.cameraShake=Math.max(x.cameraShake,s?.14:.08))}_.stateTimer<=0&&_.state!=="ko"&&(_.state="idle")}else{const t=lu(),e=x.grabbedEnemy?2.8:4.65;t.lengthSq()>.005?(_.velocity.x=yt.lerp(_.velocity.x,t.x*e,i*12),_.velocity.z=yt.lerp(_.velocity.z,t.z*e,i*12),_.targetFacing=Math.atan2(t.x,t.z)):(_.velocity.x*=Math.pow(.001,i),_.velocity.z*=Math.pow(.001,i))}_.state!=="idle"&&_.state!=="grab"&&(_.velocity.x*=Math.pow(.015,i),_.velocity.z*=Math.pow(.015,i)),_.position.addScaledVector(_.velocity,i),Jt.pushPropsWithMover(_.position,_.velocity,_.radius,_.state==="dodge"),Lo(_)}}function N2(i){if(x.phase!=="fighting"||x.activeTakedown)return;let t=null,e=99;for(const n of xe)if(n.state!=="ko"&&n.state!=="knockdown"&&n.state!=="grabbed"&&!n.isDazed){const s=n.position.distanceTo(_.position);s<e&&(e=s,t=n)}xe.forEach((n,s)=>{if(n.jukeboxSmashCooldown>0&&(n.jukeboxSmashCooldown-=i),n.state==="ko"||n.state==="grabbed"||n.state==="bar_slide")return;if(n.isBoss&&!n.isDazed&&n.state!=="hit"&&n.state!=="knockdown"){if(n.bossChargeWindup>0){n.bossChargeWindup-=i,n.velocity.multiplyScalar(Math.pow(.01,i));const a=_.position.clone().sub(n.position).setY(0);a.lengthSq()>.01&&(a.normalize(),n.bossChargeDir.copy(a),n.targetFacing=Math.atan2(a.x,a.z)),n.setWindupGlow(!0,"both"),n.bossChargeWindup<=0&&(n.bossCharging=!0,n.bossChargeTimer=.65,n.bossChargeHit=!1,n.state="shove",n.stateTimer=.65,mt.playWhoosh(!0),Qt.spawnDustPuff(n.position.clone().add(new T(0,.15,0)),10));return}if(n.bossCharging){n.bossChargeTimer-=i,n.velocity.set(n.bossChargeDir.x*9.2,0,n.bossChargeDir.z*9.2),n.position.addScaledVector(n.velocity,i),Jt.pushPropsWithMover(n.position,n.velocity,n.radius+.15,!0),Lo(n);const a=n.position.distanceTo(_.position);if(!n.bossChargeHit&&a<1.25&&_.invulnTimer<=0&&!x.activeTakedown){n.bossChargeHit=!0;const r=14;_.hp=Math.max(0,_.hp-r),_.state="hit",_.stateTimer=.35,_.triggerHitFlash(),x.combo=0,x.cameraShake=.32,at.flashHit(!0),mt.playPunch(3),ye("ko"),_.velocity.set(n.bossChargeDir.x*8.5,0,n.bossChargeDir.z*8.5),Qt.spawnHitBurst(_.position.clone().add(new T(0,1.15,0)),16731469,16,5.2),at.spawnFloatingNumber(_.getHeadWorldPosition(),`BULL RUSH! -${r}`,jt,"heavy"),_.hp<=0&&(_.state="ko",mt.playKO(),setTimeout(()=>{x.phase==="fighting"&&Ro(!1)},1300))}n.bossChargeTimer<=0&&(n.bossCharging=!1,n.setWindupGlow(!1,"both"),n.bossSpecialTimer=6.2+Math.random()*2,n.bossChargeHit?n.state="idle":(n.state="hit",n.stateTimer=.85,n.daze=Math.min(100,n.daze+45),at.spawnFloatingNumber(n.getHeadWorldPosition(),"DODGED! PUNISH!",jt,"heal")));return}if(n.bossSpecialTimer>0)n.bossSpecialTimer-=i;else if(n.state==="idle"&&n.position.distanceTo(_.position)>2){n.bossChargeWindup=.72,n.bossSpecialTimer=7,mt.playRecordScratch(),at.showDialogue(n.profile.name,`${n.profile.name} EXPRESS COMING THROUGH!! DODGE!`,2.2),at.spawnFloatingNumber(n.getHeadWorldPosition(),"⚠️ BULL RUSH!",jt,"heavy");return}}if(n.isDazed?(n.dazeTimer-=i,n.dazeTimer<=0&&(n.isDazed=!1,n.daze=0)):n.daze=Math.max(0,n.daze-i*5),n.aiCooldown>0&&(n.aiCooldown-=i),n.state==="hit"||n.state==="knockdown"||n.state==="punch"){if(n.stateTimer-=i,n.state==="punch"&&!n.attackHasHit&&n.stateTimer<.21&&n.position.distanceTo(_.position)<1.42&&_.invulnTimer<=0&&!x.activeTakedown){n.attackHasHit=!0;const r=(n.profile.damageMult||1)*(n.isBoss?1.65:1),l=Math.round(5*r);_.hp=Math.max(0,_.hp-l),_.state="hit",_.stateTimer=.26,_.triggerHitFlash(),x.combo=0,x.cameraShake=.16*Math.min(1.5,r),at.flashHit(!0),mt.playPunch(r>1.2?3:1),ye("heavy");const h=_.position.clone().sub(n.position).setY(0).normalize();_.velocity.addScaledVector(h,4.5*r),Qt.spawnHitBurst(_.position.clone().add(new T(0,1.25,0)),16734786,10,4),Qt.spawnSweatSplash(_.getHeadWorldPosition(),h,8),at.spawnFloatingNumber(_.getHeadWorldPosition(),`-${l}`,jt,"heavy"),x.grabbedEnemy&&(x.grabbedEnemy.state="idle",x.grabbedEnemy=null),_.hp<=0&&(_.state="ko",mt.playKO(),ye("ko"),Qt.spawnKoBurst(_.position.clone().add(new T(0,1,0))),setTimeout(()=>{x.phase==="fighting"&&Ro(!1)},1300))}n.stateTimer<=0&&(n.state="idle")}else if(n.isDazed)n.velocity.multiplyScalar(Math.pow(.01,i));else{const a=_.position.clone().sub(n.position);a.y=0;const r=a.length();n.targetFacing=Math.atan2(a.x,a.z);const l=n===t,h=l?1.15:2.6,c=l?2.75:2.15;if(r>h+.15)a.normalize(),n.velocity.x=yt.lerp(n.velocity.x,a.x*c,i*6),n.velocity.z=yt.lerp(n.velocity.z,a.z*c,i*6);else if(l){if(n.velocity.multiplyScalar(Math.pow(.01,i)),(!n.aiCooldown||n.aiCooldown<=0)&&(n.state="punch",n.comboStep=Math.random()<.5?1:2,n.stateTimer=.5,n.attackHasHit=!1,n.aiCooldown=1.75+Math.random()*.85,mt.playWhoosh(!1),Math.random()<.25)){const d=n.profile.lines?.taunt||n.profile.lines?.cheer||["Let's go!"];at.showDialogue(n.profile.name,Mi(d,"Let's go!"),2.2)}}else{const d=new T(-a.z,0,a.x).normalize().multiplyScalar(s%2===0?1.5:-1.5);n.velocity.x=yt.lerp(n.velocity.x,d.x,i*5),n.velocity.z=yt.lerp(n.velocity.z,d.z,i*5)}}(n.state==="hit"||n.state==="knockdown")&&(n.velocity.x*=Math.pow(.03,i),n.velocity.z*=Math.pow(.03,i)),n.position.addScaledVector(n.velocity,i);const o=Math.hypot(n.velocity.x,n.velocity.z);if(Jt.pushPropsWithMover(n.position,n.velocity,n.radius,n.state==="knockdown"),x.level===1&&(n.state==="knockdown"||n.thrownByPlayer)&&o>3.6&&n.position.x<-5.82&&n.position.z>-.25&&n.position.z<1.38)n.thrownByPlayer=!1,L2(n);else if(x.level===1&&n.thrownByPlayer&&o>4.2&&!x.activeBarSlide&&n.position.x>-6.3&&n.position.x<.8&&n.position.z<-.95){n.thrownByPlayer=!1,lc(n,n.velocity.x);return}n.state!=="knockdown"&&(n.thrownByPlayer=!1),Lo(n)})}function O2(i){Ne.state==="hit"&&(Ne.stateTimer-=i,Ne.stateTimer<=0&&(Ne.state="bartender"));const t=Oi();for(const e of t)e._bossTeaseCd>0&&(e._bossTeaseCd-=i);if(x.phase==="fighting"){const e=Math.hypot(_.velocity.x,_.velocity.z);for(const n of t){if(n.state==="ko"||n.state==="grabbed"||n.state==="bar_dance")continue;if(Math.hypot(_.position.x-n.position.x,_.position.z-n.position.z)<.96&&e>.65){Ra(n,"bump");continue}for(const o of xe)if(o.state==="knockdown"&&o.velocity.length()>3.2&&Math.hypot(o.position.x-n.position.x,o.position.z-n.position.z)<.95){Ra(n,"bump");break}}}for(const e of Oi())if(!(e.state==="seated"||e.state==="ko"||e.state==="grabbed"||e.state==="bar_dance")){if(e.isDazed&&(e.dazeTimer-=i,e.dazeTimer<=0&&(e.isDazed=!1,e.daze=0)),e.state==="hit"||e.state==="knockdown")e.stateTimer-=i,e.velocity.x*=Math.pow(.03,i),e.velocity.z*=Math.pow(.03,i),e.stateTimer<=0&&(e.state="idle");else{e.velocity.multiplyScalar(Math.pow(.01,i));const n=_.position.x-e.position.x,s=_.position.z-e.position.z;e.targetFacing=Math.atan2(n,s)}e.position.addScaledVector(e.velocity,i),Jt.pushPropsWithMover(e.position,e.velocity,e.radius,e.state==="knockdown"),Lo(e)}}function k2(i,t){const e=window.innerWidth/Math.max(1,window.innerHeight),n=e<.85?1.45:0;if(x.phase==="title"){const a=Math.sin(t*.22)*2.2;jt.position.set(a,2.35,4.9+n),jt.lookAt(a*.35,1.35,-1.8);return}if((x.phase==="celebration"||x.phase==="victory"||x.phase==="defeat")&&x.winnerChar){const a=x.winnerChar,r=a.getHeadWorldPosition(),l=-.36+Math.sin(x.celebrationTimer*.62)*.48,h=(x.phase==="celebration"?1.48:1.95)+(e<.85?.35:0),c=new T(a.position.x+Math.sin(l)*h,r.y-.12,a.position.z+Math.cos(l)*h);jt.position.lerp(c,Math.min(1,i*4.5)),jt.lookAt(a.position.x,r.y-.18,a.position.z+.06);return}Yn.KeyQ&&(x.camYawOffset=yt.clamp(x.camYawOffset+i*1.1,-.55,.55));let s=new T,o=new T;if(x.activeBarSlide){const a=x.activeBarSlide.target.position;s.set(yt.clamp(a.x*.72,-5.4,4.2),2.25+n*.15,Math.min(4.6,2.95+n*.65)),o.set(a.x,1.32,a.z)}else if(x.activeTakedown){const a=x.activeTakedown.hotspot.pos;s.set(a.x*.65,2.05,Math.min(3.6,a.z+3.25+n*.5)),o.set(a.x,1.25,a.z)}else{const a=_.position.clone(),r=Mo(5.5);r&&x.phase==="fighting"&&a.lerp(r.position,.26);const l=new T(0,2.55+n*.25,5.15+n).applyAxisAngle(new T(0,1,0),x.camYawOffset);s.copy(a).add(l);const h=x.level===2?3.2:5.8,c=x.level===2?5.2+n:6.6+n;s.x=yt.clamp(s.x,-h,h),s.z=yt.clamp(s.z,2,c),o.set(a.x,1.22,a.z-.65)}jt.position.lerp(s,Math.min(1,i*6.5)),x.cameraShake>0&&(jt.position.x+=(Math.random()-.5)*x.cameraShake,jt.position.y+=(Math.random()-.5)*x.cameraShake,x.cameraShake=Math.max(0,x.cameraShake-i*1.4)),jt.lookAt(o)}function F2(){let i=null;if(x.phase==="intro"&&!x.pintConsumed){if(Tl()){const r=Jt.pickupBat.position.clone().add(new T(0,.95,0));at.updateWorldPrompt(r,"F","PICK UP BAT",jt),at.setHint("F","Grab the wooden baseball bat leaning against the bar!"),qn.setContextAction("PICK UP BAT");return}const o=Jt.pickupPint.position.clone().add(new T(0,.35,0));at.updateWorldPrompt(o,"F","DRINK COLD ONE (+30 HP)",jt),at.setHint("F","Grab your cold pint or the baseball bat by the bar!");const a=Math.hypot(_.position.x-Jt.pickupPint.position.x,_.position.z-(Jt.pickupPint.position.z+.8));qn.setContextAction(a<2.6?"DRINK PINT":null);return}if(x.phase!=="fighting"){at.updateWorldPrompt(null),at.setHint(null,null),qn.setContextAction(null),Jt.setHotspotBeacon(null);return}if(Tl()){const o=Jt.pickupBat.position.clone().add(new T(0,.95,0));at.updateWorldPrompt(o,"F","PICK UP BAT",jt),at.setHint("Press F","Pick up the Louisville Slugger baseball bat!"),qn.setContextAction("PICK UP BAT"),Jt.setHotspotBeacon(Jt.pickupBat.position,16766287);return}const t=au(),e=!t&&ou(),n=!_.hasBat&&!_.hasBottle&&_.dartsLeft<=0?Jt.findNearestBottle(_.position,2):null;if(t){const o=t.hotspot.id==="bar_counter"?new T(yt.clamp(_.position.x,-5.8,.2),1.55,-1.3):t.hotspot.pos.clone().add(new T(0,.3,0));at.updateWorldPrompt(o,"F",t.hotspot.label,jt),Jt.setHotspotBeacon(new T(o.x,0,o.z),16764749),i=t.hotspot.label}else if(e){const o=Jt.pickupDarts.position.clone().add(new T(-.3,.15,0));at.updateWorldPrompt(o,"F","GRAB DARTS (3)",jt),Jt.setHotspotBeacon(new T(6.65,0,2.55),16732754),i="GRAB DARTS"}else if(x.level===1&&x.grabbedEnemy){const o=Math.hypot(_.position.x- -6.1,_.position.z-.55),a=Math.hypot(Math.max(0,Math.max(-6.2-_.position.x,_.position.x-.5)),_.position.z- -1.1);if(o<a&&o<5){const r=new T(-6.1,1.5,.55);at.updateWorldPrompt(r,"K","THROW INTO JUKEBOX!",jt),Jt.setHotspotBeacon(new T(-6.1,0,.55),5431551)}else if(a<4.5){const r=new T(yt.clamp(_.position.x,-5.6,.2),1.55,-1.25);at.updateWorldPrompt(r,"K","THROW FOR BAR SLIDE!",jt),Jt.setHotspotBeacon(new T(r.x,0,-1.1),16757575)}else at.updateWorldPrompt(null),Jt.setHotspotBeacon(null)}else if(n)at.updateWorldPrompt(n.mesh.position.clone().add(new T(0,.42,0)),"F","GRAB BOTTLE",jt),Jt.setHotspotBeacon(null),i="GRAB BOTTLE";else if(Jt.pickupBat.visible&&!_.hasBat){const o=Jt.pickupBat.position.clone().add(new T(0,1.05,0));at.updateWorldPrompt(o,"F","BASEBALL BAT",jt),Jt.setHotspotBeacon(null)}else at.updateWorldPrompt(null),Jt.setHotspotBeacon(null);qn.setContextAction(i);const s=xe.find(o=>o.state!=="ko"&&o.state!=="bar_slide"&&(o.isDazed||o.state==="hit"||o.hp<=o.maxHp*.55));qn.setHasBat(_.hasBat),qn.setGrabbing(!!x.grabbedEnemy),qn.setDazedNearby(!!(s&&_.position.distanceTo(s.position)<2.4)),x.grabbedEnemy?at.setHint("Right-click / K",`Throw ${x.grabbedEnemy.profile.name} at the BAR (Bar Slide) or JUKEBOX (Smash)!`):t?at.setHint("Press F",`Execute ${t.hotspot.label} takedown on ${t.target.profile.name}!`):_.dartsLeft>0?at.setHint("Left-click / J",`Pub Darts equipped (${_.dartsLeft} left) — throw darts across the room!`):e?at.setHint("Press F","Grab 3 steel-tip darts off the dartboard to throw at buddies!"):_.hasBottle?at.setHint("Left-click","Longneck Bottle equipped — smash it over a buddy’s head for instant DAZE!"):n?at.setHint("Press F","Grab a beer bottle off the bar/table to smash!"):_.hasBat?at.setHint("Left-click",`Baseball Bat equipped (${x.batSwingsLeft} swings left) — cleave multiple buddies!`):s?at.setHint("Right-click / K",`Grab ${s.profile.name} and hurl him down the bar or into the jukebox!`):at.setHint(null,null)}function cu(){requestAnimationFrame(cu);const i=Math.min(.05,Jh.getDelta()),t=Jh.elapsedTime;let e=i;if(x.hitstop>0?(x.hitstop-=i,e=i*.08):x.slowMoTimer>0&&(x.slowMoTimer-=i,e=i*.34),x.comboDecay>0&&(x.comboDecay-=i,x.comboDecay<=0&&(x.combo=0)),x.phase==="intro")x.introTimer-=e,x.introTimer<=0&&wl();else if(x.phase==="blackout")x.blackoutTimer-=i,x.blackoutTimer>.45?(x.lightLevel=Math.random()<.35?.25:.05,at.setBlackout(.75)):x.blackoutTimer>0?(x.lightLevel=1.15,at.setBlackout(0)):(x.lightLevel=1,at.setBlackout(0),x.phase="fighting",at.showDialogue(xe[0].profile.name,Mi(xe[0].profile.lines?.taunt,"Let's go!"),3));else if(x.phase==="fighting"){if(x.timer-=e,x.fightElapsed+=e,x.policeChaos&&x.level===1&&(x.policeShakeTimer>0&&(x.policeShakeTimer=Math.max(0,x.policeShakeTimer-i),x.cameraShake=Math.max(x.cameraShake,.055)),x.policeSirenTimer-=i,x.policeSirenTimer<=0&&(x.policeSirenTimer=2.9,mt.playPoliceSiren()),ic.some(o=>o&&o.root.visible&&o.state!=="ko")||(x.policeChaos=!1,x.policeShakeTimer=0,ii.setPoliceChaos(!1),no?.classList.add("hidden"))),x.level===1&&x.fightElapsed>=x.nextSkylarTime&&!as.active&&(x.skylarPasses+=1,x.nextSkylarTime=x.fightElapsed+42,as.launch(x.skylarPasses%2===1),mt.playFairyChime(),ye("milestone"),at.showDialogue("SKYLAR THE STARBOI","Peace, love, dollar bills & hot chicken wings, Kirkwood!! ✨💸🍗",4.2)),x.level===1&&x.fightElapsed>=20&&!x.emilyOnBar&&Ge&&Ge!==_){x.emilyOnBar=!0,x.emilyHopTimer=.001,Ge.root.visible=!0,Ge.resetForMatch(1.15,-1.75,-Math.PI*.5),x.emilyHopStart.set(1.15,0,-1.75);const s=xe.indexOf(Ge);s!==-1&&xe.splice(s,1),x.grabbedEnemy===Ge&&(x.grabbedEnemy=null),Ge.provoked=!1,Ge.isDazed=!1,Ge.daze=0,Ge.velocity.set(0,0,0),Ge.heldPint.visible=!1,Ge.state="bar_dance",mt.playCrowdOoh(),mt.playFairyChime(),ye("milestone");const o=new T(-3,1.45,-1.72);Qt.spawnHitBurst(o,16766287,18,4.6),at.spawnFloatingNumber(o,"EMILY'S ON THE BAR! 💃",jt,"heal"),at.showDialogue("EMILY","TURN UP THE JUKEBOX — EMILY'S ON THE BAR!! 💃🍻",4)}if(x.emilyOnBar&&Ge&&Ge.state==="bar_dance")if(x.emilyHopTimer>0&&x.emilyHopTimer<1.25)if(x.emilyHopTimer+=e,x.emilyHopTimer<.42){const l=Math.min(1,x.emilyHopTimer/.42),h=l*l*(3-2*l);Ge.position.x=yt.lerp(x.emilyHopStart.x,.45,h),Ge.position.z=yt.lerp(x.emilyHopStart.z,-1.72,h),Ge.position.y=yt.lerp(x.emilyHopStart.y,1.145,h)+Math.sin(l*Math.PI)*.65}else{const l=Math.min(1,(x.emilyHopTimer-.42)/.83),h=l*l*(3-2*l);Ge.position.x=yt.lerp(.45,-3,h),Ge.position.y=1.145,Ge.position.z=-1.72}else Ge.position.set(-3,1.145,-1.72),Math.random()<e*2.4&&Qt.spawnHitBurst(new T(-3+(Math.random()-.5)*.6,1.145+1.35,-1.72),16770180,2,1.6);if(x.level===1&&x.fightElapsed>=30&&!x.chudEntered&&Xe&&Xe!==_){x.chudEntered=!0,Xe.root.visible=!0,Xe.maxHp=Xe.profile.maxHp||90,Xe.resetForMatch(-6.2,2.35,1.2);const s=_.position.x-Xe.position.x,o=_.position.z-Xe.position.z;Xe.facingAngle=Math.atan2(s,o),Xe.targetFacing=Xe.facingAngle,Xe.state="shove",Xe.stateTimer=.45,Xe.aiCooldown=.9,Xe.profile.role="enemy",xe.includes(Xe)||xe.push(Xe),mt.playRecordScratch(),mt.playWhoosh(!0),mt.playCrowdOoh(),ye("heavy"),at.spawnFloatingNumber(Xe.getHeadWorldPosition(),"CHUD ENTERED!",jt,"heavy"),at.showDialogue("CHUD","KEEP IT DOWN IN HERE! CATCH THIS BUSCH LIGHT!",3.8),E2(Xe.position.clone().add(new T(0,1.4,0)))}Kn.active&&(Kn.life-=e,Kn.vel.y-=9.8*e,sn.position.addScaledVector(Kn.vel,e),sn.rotation.x+=e*16,sn.rotation.z+=e*11,Math.hypot(sn.position.x-_.position.x,sn.position.z-_.position.z)<.72&&sn.position.y>.3&&sn.position.y<1.95?(Kn.active=!1,sn.visible=!1,_.invulnTimer<=0&&!x.activeTakedown?(_.hp=Math.max(0,_.hp-12),_.state="hit",_.stateTimer=.35,_.triggerHitFlash(),x.combo=0,x.cameraShake=.24,at.flashHit(!0),mt.playBeerSpray(),mt.playPunch(2),ye("heavy"),Qt.spawnBeerSpray(_.getHeadWorldPosition(),26),at.spawnFloatingNumber(_.getHeadWorldPosition(),"BUSCH LIGHT! -12",jt,"heavy"),_.hp<=0&&(_.state="ko",mt.playKO(),setTimeout(()=>{x.phase==="fighting"&&Ro(!1)},1200))):(mt.playBeerSpray(),Qt.spawnBeerSpray(sn.position.clone(),16),at.spawnFloatingNumber(_.getHeadWorldPosition(),"DODGED BUSCH LIGHT!",jt,"heal"))):(sn.position.y<=.1||Kn.life<=0)&&(Kn.active=!1,sn.visible=!1,mt.playBeerSpray(),Qt.spawnBeerSpray(sn.position.clone().setY(.18),18))),x.batRespawnTimer>0&&(x.batRespawnTimer-=e,x.batRespawnTimer<=0&&(Jt.pickupBat.visible=!0)),x.dartRespawnTimer>0&&(x.dartRespawnTimer-=e,x.dartRespawnTimer<=0&&Jt.pickupDarts&&(Jt.pickupDarts.visible=!0));for(const s of Co){if(!s.active)continue;if(s.life-=e,s.vel.y-=2.2*e,s.mesh.position.addScaledVector(s.vel,e),s.mesh.rotation.z+=e*24,!s.visualOnly){const a=[...xe,...Oi(),Ne];let r=!1;for(const l of a){if(!l||!l.root.visible||l.state==="ko"||l.state==="bar_dance"||l.state==="bar_slide")continue;if(Math.hypot(s.mesh.position.x-l.position.x,s.mesh.position.z-l.position.z)<.62&&s.mesh.position.y>.35&&s.mesh.position.y<2.05){if(s.active=!1,s.mesh.visible=!1,r=!0,l===Ne){mt.playDartHit(),l.state="hit",l.stateTimer=.5,l.triggerHitFlash(),at.spawnFloatingNumber(l.getHeadWorldPosition(),"🚨 DART AT KORIE!!",jt,"heavy"),iu();break}x.phase==="intro"&&wl(),xe.includes(l)||Ra(l,"hit");const c=28;l.hp=Math.max(0,l.hp-c),l.daze=Math.min(100,l.daze+55),l.state="hit",l.stateTimer=.42,l.triggerHitFlash();const d=s.vel.clone().setY(0).normalize();l.velocity.addScaledVector(d,3.8),mt.playDartHit(),ye("heavy"),x.cameraShake=.14,ls(1),dn("BULLSEYE DART",25,l.getHeadWorldPosition(),"🎯"),Qt.spawnHitBurst(s.mesh.position.clone(),16732754,12,4.5),Qt.spawnSweatSplash(l.getHeadWorldPosition(),d,8),at.spawnFloatingNumber(l.getHeadWorldPosition(),`🎯 BULLSEYE! -${c}`,jt,"heavy"),l.profile.id==="buddy5"?at.showDialogue(l.profile.name,"Ye",1.8):at.showDialogue(l.profile.name,"OW!! WHO JUST THREW A DART AT ME?! 🎯",2.1),l.hp>0&&l.daze>=100&&!l.isDazed&&(l.isDazed=!0,l.dazeTimer=5.5),l.hp<=0&&ps(l);break}}if(r)continue}const o=Jt.bounds;(s.life<=0||s.mesh.position.y<.05||s.mesh.position.x<o.minX-.5||s.mesh.position.x>o.maxX+.5||s.mesh.position.z<o.minZ-.8||s.mesh.position.z>o.maxZ+.8)&&(s.active=!1,s.mesh.visible=!1,s.visualOnly||(mt.playDartHit(),Qt.spawnWoodSplinters(s.mesh.position.clone(),4)))}x.timer<=0&&Ro(!1)}else if(x.phase==="celebration"){if(x.celebrationTimer+=i,x.celebrationTimer>1.05&&x.celebrationTimer<2.85&&Math.random()<i*9&&x.winnerChar){const s=x.winnerChar.getHeadWorldPosition().add(new T(.02,-.22,.16));Qt.spawnBeerSpray(s,2)}x.celebrationTimer>=4&&(x.phase=x.celebrationWon?"victory":"defeat",eu.classList.remove("hidden"))}else(x.phase==="victory"||x.phase==="defeat")&&(x.celebrationTimer+=i);Bn.isOpen()||(x.phase==="intro"||x.phase==="fighting")&&(D2(e),U2(e),B2(e),N2(e),O2(e),I2([_,...xe.filter(s=>s.state!=="bar_slide"),...Oi().filter(s=>s.state!=="seated"&&s.state!=="bar_dance"&&s.state!=="bar_slide")])),Jt.setBossAura(x.level>=3&&x.bossChar&&x.bossChar.state!=="ko"?x.bossChar.position:null,!!(x.bossChar&&(x.bossChar.bossCharging||x.bossChar.bossChargeWindup>0))),Jt.update(e,t,x.lightLevel),as.update(e,t,x.phase==="fighting"?_.position:null,(s,o)=>{s==="money"?(x.barTab+=15,dn("STARBOI CASH",25,o,"✨"),Qt.spawnHitBurst(o,7272346,8,2.8)):(_.hp=Math.min(_.maxHp,_.hp+15),mt.playPintDrink(),dn("STARBOI WING",25,o,"🍗"),Qt.spawnHitBurst(o,16754744,8,2.8))});for(const s of Zs)s.updateAnimation(e,t);Qt.update(e,jt),k2(i,t),F2();const n=x.phase==="intro"||x.phase==="blackout"||x.phase==="fighting";if(qn.setVisible(n&&!Bn.isOpen()),at.updateNameplates(Zs,xe,jt,n),at.updateFairyNameplate(as,jt,n),n){const s=[...xe].sort((o,a)=>(o.state==="ko"?1:0)-(a.state==="ko"?1:0)).slice(0,2);at.update(i,{player:_,enemies:s,level:x.level,policeChaos:x.policeChaos,score:x.score,barTab:x.barTab,tokens:x.tokens,combo:x.combo,comboRank:qd(x.combo),batSwingsLeft:_.hasBat?x.batSwingsLeft:0,dartsLeft:_.dartsLeft||0,activeCount:su(),timer:x.timer})}Bo.render()}window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;jt.fov=$d(),jt.aspect=i/t,jt.updateProjectionMatrix(),bi.setSize(i,t),Bo.setSize(i,t)});cu();
