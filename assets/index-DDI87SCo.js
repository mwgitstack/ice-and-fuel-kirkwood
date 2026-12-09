(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dl="174",od=0,rc=1,ad=2,Ph=1,Rh=2,ui=3,Ri=0,An=1,on=2,pi=0,xs=1,Yi=2,lc=3,cc=4,rd=5,Hi=100,ld=101,cd=102,hd=103,ud=104,dd=200,fd=201,pd=202,md=203,Sr=204,br=205,gd=206,vd=207,_d=208,xd=209,yd=210,Md=211,Sd=212,bd=213,Td=214,Tr=0,wr=1,Er=2,Ts=3,Ar=4,Cr=5,Pr=6,Rr=7,Lh=0,wd=1,Ed=2,Pi=0,Ih=1,Dh=2,Uh=3,fl=4,Nh=5,Bh=6,Oh=7,Fh=300,ws=301,Es=302,Lr=303,Ir=304,fa=306,no=1e3,Wi=1001,Dr=1002,Jn=1003,Ad=1004,Eo=1005,ni=1006,za=1007,Xi=1008,xi=1009,kh=1010,zh=1011,io=1012,pl=1013,$i=1014,di=1015,mi=1016,ml=1017,gl=1018,As=1020,Gh=35902,Hh=1021,Vh=1022,Zn=1023,Wh=1024,Xh=1025,ys=1026,Cs=1027,qh=1028,vl=1029,Yh=1030,_l=1031,xl=1033,ea=33776,na=33777,ia=33778,sa=33779,Ur=35840,Nr=35841,Br=35842,Or=35843,Fr=36196,kr=37492,zr=37496,Gr=37808,Hr=37809,Vr=37810,Wr=37811,Xr=37812,qr=37813,Yr=37814,$r=37815,Kr=37816,Zr=37817,Jr=37818,jr=37819,Qr=37820,tl=37821,oa=36492,el=36494,nl=36495,$h=36283,il=36284,sl=36285,ol=36286,Cd=3200,Pd=3201,Kh=0,Rd=1,Ci="",Ke="srgb",Ps="srgb-linear",la="linear",Le="srgb",ns=7680,hc=519,Ld=512,Id=513,Dd=514,Zh=515,Ud=516,Nd=517,Bd=518,Od=519,uc=35044,dc="300 es",fi=2e3,ca=2001;class Us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const Zs=Math.PI/180,so=180/Math.PI;function Ns(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function yl(i,t){return(i%t+t)%t}function Fd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kd(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function zd(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function Gd(i,t=1){return t-Math.abs(yl(i,t*2)-t)}function Hd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xd(i,t){return i+Math.random()*(t-i)}function qd(i){return i*(.5-Math.random())}function Yd(i){i!==void 0&&(fc=i);let t=fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $d(i){return i*Zs}function Kd(i){return i*so}function Zd(i){return(i&i-1)===0&&i!==0}function Jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),h=o((t+n)/2),c=a((t+n)/2),u=o((t-n)/2),d=a((t-n)/2),f=o((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(r*c,l*u,l*d,r*h);break;case"YZY":i.set(l*d,r*c,l*u,r*h);break;case"ZXZ":i.set(l*u,l*d,r*c,r*h);break;case"XZX":i.set(r*c,l*g,l*f,r*h);break;case"YXY":i.set(l*f,r*c,l*g,r*h);break;case"ZYZ":i.set(l*g,l*f,r*c,r*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const gt={DEG2RAD:Zs,RAD2DEG:so,generateUUID:Ns,clamp:ue,euclideanModulo:yl,mapLinear:Fd,inverseLerp:kd,lerp:Js,damp:zd,pingpong:Gd,smoothstep:Hd,smootherstep:Vd,randInt:Wd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:$d,radToDeg:Kd,isPowerOfTwo:Zd,ceilPowerOfTwo:Jd,floorPowerOfTwo:jd,setQuaternionFromProperEuler:Qd,normalize:yn,denormalize:vs};class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class le{constructor(t,e,n,s,o,a,r,l,h){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h)}set(t,e,n,s,o,a,r,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=r,c[3]=e,c[4]=o,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],T=s[4],x=s[7],L=s[2],C=s[5],R=s[8];return o[0]=a*v+r*_+l*L,o[3]=a*m+r*T+l*C,o[6]=a*p+r*x+l*R,o[1]=h*v+c*_+u*L,o[4]=h*m+c*T+u*C,o[7]=h*p+c*x+u*R,o[2]=d*v+f*_+g*L,o[5]=d*m+f*T+g*C,o[8]=d*p+f*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*r*h-n*o*c+n*r*l+s*o*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],u=c*a-r*h,d=r*l-c*o,f=h*o-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*h-c*n)*v,t[2]=(r*n-s*a)*v,t[3]=d*v,t[4]=(c*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),h=Math.sin(o);return this.set(n*l,n*h,-n*(l*a+h*r)+a+t,-s*h,s*l,-s*(-h*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new le;function Jh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){const i=oo("canvas");return i.style.display="block",i}const pc={};function ki(i){i in pc||(pc[i]=!0,console.warn(i))}function ef(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function nf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const mc=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Le&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?la:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:la,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}const be=of();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let is;class af{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=oo("canvas")),is.width=t.width,is.height=t.height;const n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=gi(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rf=0;class Ml{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Ha(s[a].image)):o.push(Ha(s[a]))}else o=Ha(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lf=0;class gn extends Us{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=Wi,s=Wi,o=ni,a=Xi,r=Zn,l=xi,h=gn.DEFAULT_ANISOTROPY,c=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ns(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Fh;gn.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,n=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(h+1)/2,x=(f+1)/2,L=(p+1)/2,C=(c+d)/4,R=(u+v)/4,B=(g+m)/4;return T>x&&T>L?T<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(T),s=C/n,o=R/n):x>L?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=C/s,o=B/s):L<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),n=R/o,s=B/o),this.set(n,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-c)/_,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cf extends Us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ml(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jh extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hf extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3];const d=o[a+0],f=o[a+1],g=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(r===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||h!==f||c!==g){let m=1-r;const p=l*d+h*f+c*g+u*v,_=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const L=Math.sqrt(T),C=Math.atan2(L,p*_);m=Math.sin(m*C)/L,r=Math.sin(r*C)/L}const x=r*_;if(l=l*m+d*x,h=h*m+f*x,c=c*m+g*x,u=u*m+v*x,m===1-r){const L=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=L,h*=L,c*=L,u*=L}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=o[a],d=o[a+1],f=o[a+2],g=o[a+3];return t[e]=r*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-r*f,t[e+2]=h*g+c*f+r*d-l*u,t[e+3]=c*g-r*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,h=r(n/2),c=r(s/2),u=r(o/2),d=l(n/2),f=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-h)*f,this._z=(a-s)*f}else if(n>r&&n>u){const f=2*Math.sqrt(1+n-r-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(o+h)/f}else if(r>u){const f=2*Math.sqrt(1+r-n-u);this._w=(o-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+u-n-r);this._w=(a-s)/f,this._x=(o+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*r+s*h-o*l,this._y=s*c+a*l+o*r-n*h,this._z=o*c+a*h+n*l-s*r,this._w=a*c-n*r-s*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,r),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,h=2*(a*s-r*n),c=2*(r*e-o*s),u=2*(o*n-a*e);return this.x=e+l*h+a*u-r*c,this.y=n+l*c+r*h-o*u,this.z=s+l*u+o*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Va=new E,vc=new fo;class po{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(o,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Co.subVectors(this.max,Vs),ss.subVectors(t.a,Vs),os.subVectors(t.b,Vs),as.subVectors(t.c,Vs),Si.subVectors(os,ss),bi.subVectors(as,os),Di.subVectors(ss,as);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Di.z,Di.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Di.z,0,-Di.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Di.y,Di.x,0];return!Wa(e,ss,os,as,Co)||(e=[1,0,0,0,1,0,0,0,1],!Wa(e,ss,os,as,Co))?!1:(Po.crossVectors(Si,bi),e=[Po.x,Po.y,Po.z],Wa(e,ss,os,as,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ai=[new E,new E,new E,new E,new E,new E,new E,new E],Hn=new E,Ao=new po,ss=new E,os=new E,as=new E,Si=new E,bi=new E,Di=new E,Vs=new E,Co=new E,Po=new E,Ui=new E;function Wa(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Ui.fromArray(i,o);const r=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),h=e.dot(Ui),c=n.dot(Ui);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>r)return!1}return!0}const uf=new po,Ws=new E,Xa=new E;class pa{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):uf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Xa)),this.expandByPoint(Ws.copy(t.center).sub(Xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new E,qa=new E,Ro=new E,Ti=new E,Ya=new E,Lo=new E,$a=new E;class Qh{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qa.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(qa);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Ro),r=Ti.dot(this.direction),l=-Ti.dot(Ro),h=Ti.lengthSq(),c=Math.abs(1-a*a);let u,d,f,g;if(c>0)if(u=a*l-r,d=a*r-l,g=o*c,u>=0)if(d>=-g)if(d<=g){const v=1/c;u*=v,d*=v,f=u*(u+a*d+2*r)+d*(a*u+d+2*l)+h}else d=o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*o+r)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+h):(u=Math.max(0,-(a*o+r)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+r)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qa).addScaledVector(Ro,d),f}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(o=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),u>=0?(r=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,o){Ya.subVectors(e,t),Lo.subVectors(n,t),$a.crossVectors(Ya,Lo);let a=this.direction.dot($a),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ti.subVectors(this.origin,t);const l=r*this.direction.dot(Lo.crossVectors(Ti,Lo));if(l<0)return null;const h=r*this.direction.dot(Ya.cross(Ti));if(h<0||l+h>a)return null;const c=-r*Ti.dot($a);return c<0?null:this.at(c/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,e,n,s,o,a,r,l,h,c,u,d,f,g,v,m){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,h,c,u,d,f,g,v,m)}set(t,e,n,s,o,a,r,l,h,c,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),o=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=a*c,f=a*u,g=r*c,v=r*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-v*h,e[9]=-r*l,e[2]=v-d*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){const d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d+v*r,e[4]=g*r-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-r,e[2]=f*r-g,e[6]=v+d*r,e[10]=a*l}else if(t.order==="ZXY"){const d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d-v*r,e[4]=-a*u,e[8]=g+f*r,e[1]=f+g*r,e[5]=a*c,e[9]=v-d*r,e[2]=-a*h,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const d=a*c,f=a*u,g=r*c,v=r*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-g,e[2]=-h,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*h,g=r*l,v=r*h;e[0]=l*c,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*c,e[9]=-r*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*h,g=r*l,v=r*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=r*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(df,t,ff)}lookAt(t,e,n){const s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),wi.crossVectors(n,Rn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),wi.crossVectors(n,Rn)),wi.normalize(),Io.crossVectors(Rn,wi),s[0]=wi.x,s[4]=Io.x,s[8]=Rn.x,s[1]=wi.y,s[5]=Io.y,s[9]=Rn.y,s[2]=wi.z,s[6]=Io.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],T=n[7],x=n[11],L=n[15],C=s[0],R=s[4],B=s[8],w=s[12],M=s[1],U=s[5],N=s[9],k=s[13],F=s[2],q=s[6],W=s[10],j=s[14],Z=s[3],ht=s[7],Ct=s[11],Ut=s[15];return o[0]=a*C+r*M+l*F+h*Z,o[4]=a*R+r*U+l*q+h*ht,o[8]=a*B+r*N+l*W+h*Ct,o[12]=a*w+r*k+l*j+h*Ut,o[1]=c*C+u*M+d*F+f*Z,o[5]=c*R+u*U+d*q+f*ht,o[9]=c*B+u*N+d*W+f*Ct,o[13]=c*w+u*k+d*j+f*Ut,o[2]=g*C+v*M+m*F+p*Z,o[6]=g*R+v*U+m*q+p*ht,o[10]=g*B+v*N+m*W+p*Ct,o[14]=g*w+v*k+m*j+p*Ut,o[3]=_*C+T*M+x*F+L*Z,o[7]=_*R+T*U+x*q+L*ht,o[11]=_*B+T*N+x*W+L*Ct,o[15]=_*w+T*k+x*j+L*Ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*h*u-o*r*d+n*h*d+s*r*f-n*l*f)+v*(+e*l*f-e*h*d+o*a*d-s*a*f+s*h*c-o*l*c)+m*(+e*h*u-e*r*f-o*a*u+n*a*f+o*r*c-n*h*c)+p*(-s*r*c-e*l*u+e*r*d+s*a*u-n*a*d+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*h-v*d*h+v*l*f-r*m*f-u*l*p+r*d*p,T=g*d*h-c*m*h-g*l*f+a*m*f+c*l*p-a*d*p,x=c*v*h-g*u*h+g*r*f-a*v*f-c*r*p+a*u*p,L=g*u*l-c*v*l-g*r*d+a*v*d+c*r*m-a*u*m,C=e*_+n*T+s*x+o*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=_*R,t[1]=(v*d*o-u*m*o-v*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(r*m*o-v*l*o+v*s*h-n*m*h-r*s*p+n*l*p)*R,t[3]=(u*l*o-r*d*o-u*s*h+n*d*h+r*s*f-n*l*f)*R,t[4]=T*R,t[5]=(c*m*o-g*d*o+g*s*f-e*m*f-c*s*p+e*d*p)*R,t[6]=(g*l*o-a*m*o-g*s*h+e*m*h+a*s*p-e*l*p)*R,t[7]=(a*d*o-c*l*o+c*s*h-e*d*h-a*s*f+e*l*f)*R,t[8]=x*R,t[9]=(g*u*o-c*v*o-g*n*f+e*v*f+c*n*p-e*u*p)*R,t[10]=(a*v*o-g*r*o+g*n*h-e*v*h-a*n*p+e*r*p)*R,t[11]=(c*r*o-a*u*o-c*n*h+e*u*h+a*n*f-e*r*f)*R,t[12]=L*R,t[13]=(c*v*s-g*u*s+g*n*d-e*v*d-c*n*m+e*u*m)*R,t[14]=(g*r*s-a*v*s-g*n*l+e*v*l+a*n*m-e*r*m)*R,t[15]=(a*u*s-c*r*s+c*n*l-e*u*l-a*n*d+e*r*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,h=o*a,c=o*r;return this.set(h*a+n,h*r-s*l,h*l+s*r,0,h*r+s*l,c*r+n,c*l-s*a,0,h*l-s*r,c*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,h=o+o,c=a+a,u=r+r,d=o*h,f=o*c,g=o*u,v=a*c,m=a*u,p=r*u,_=l*h,T=l*c,x=l*u,L=n.x,C=n.y,R=n.z;return s[0]=(1-(v+p))*L,s[1]=(f+x)*L,s[2]=(g-T)*L,s[3]=0,s[4]=(f-x)*C,s[5]=(1-(d+p))*C,s[6]=(m+_)*C,s[7]=0,s[8]=(g+T)*R,s[9]=(m-_)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=rs.set(s[0],s[1],s[2]).length();const a=rs.set(s[4],s[5],s[6]).length(),r=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const h=1/o,c=1/a,u=1/r;return Vn.elements[0]*=h,Vn.elements[1]*=h,Vn.elements[2]*=h,Vn.elements[4]*=c,Vn.elements[5]*=c,Vn.elements[6]*=c,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=fi){const l=this.elements,h=2*o/(e-t),c=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(r===fi)f=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===ca)f=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=fi){const l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-o),d=(e+t)*h,f=(n+s)*c;let g,v;if(r===fi)g=(a+o)*u,v=-2*u;else if(r===ca)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rs=new E,Vn=new We,df=new E(0,0,0),ff=new E(1,1,1),wi=new E,Io=new E,Rn=new E,_c=new We,xc=new fo;class ii{constructor(t=0,e=0,n=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pf=0;const yc=new E,ls=new fo,li=new We,Do=new E,Xs=new E,mf=new E,gf=new fo,Mc=new E(1,0,0),Sc=new E(0,1,0),bc=new E(0,0,1),Tc={type:"added"},vf={type:"removed"},cs={type:"childadded",child:null},Ka={type:"childremoved",child:null};class an extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new E,e=new ii,n=new fo,s=new E(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new le}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Xs,Do,this.up):li.lookAt(Do,Xs,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(li),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,h=this.material.length;l<h;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(r){const l=[];for(const h in r){const c=r[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}an.DEFAULT_UP=new E(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new E,ci=new E,Za=new E,hi=new E,hs=new E,us=new E,wc=new E,Ja=new E,ja=new E,Qa=new E,tr=new Ie,er=new Ie,nr=new Ie;class Kn{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Wn.subVectors(s,e),ci.subVectors(n,e),Za.subVectors(t,e);const a=Wn.dot(Wn),r=Wn.dot(ci),l=Wn.dot(Za),h=ci.dot(ci),c=ci.dot(Za),u=a*h-r*r;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(h*l-r*c)*d,g=(a*c-r*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(r,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return tr.setScalar(0),er.setScalar(0),nr.setScalar(0),tr.fromBufferAttribute(t,e),er.fromBufferAttribute(t,n),nr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tr,o.x),a.addScaledVector(er,o.y),a.addScaledVector(nr,o.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),ci.subVectors(t,e),Wn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Wn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;hs.subVectors(s,n),us.subVectors(o,n),Ja.subVectors(t,n);const l=hs.dot(Ja),h=us.dot(Ja);if(l<=0&&h<=0)return e.copy(n);ja.subVectors(t,s);const c=hs.dot(ja),u=us.dot(ja);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(hs,a);Qa.subVectors(t,o);const f=hs.dot(Qa),g=us.dot(Qa);if(g>=0&&f<=g)return e.copy(o);const v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return r=h/(h-g),e.copy(n).addScaledVector(us,r);const m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return wc.subVectors(o,s),r=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(wc,r);const p=1/(m+v+d);return a=v*p,r=d*p,e.copy(n).addScaledVector(hs,a).addScaledVector(us,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function ir(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=yl(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=ir(a,o,t+1/3),this.g=ir(a,o,t),this.b=ir(a,o,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return be.fromWorkingColorSpace(fn.copy(this),t),Math.round(ue(fn.r*255,0,255))*65536+Math.round(ue(fn.g*255,0,255))*256+Math.round(ue(fn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(fn.copy(this),e);const n=fn.r,s=fn.g,o=fn.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,h;const c=(r+a)/2;if(r===a)l=0,h=0;else{const u=a-r;switch(h=c<=.5?u/(a+r):u/(2-a-r),a){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ke){be.fromWorkingColorSpace(fn.copy(this),t);const e=fn.r,n=fn.g,s=fn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Uo);const n=Js(Ei.h,Uo.h,e),s=Js(Ei.s,Uo.s,e),o=Js(Ei.l,Uo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new ie;ie.NAMES=eu;let _f=0;class Bs extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=xs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sr,this.blendDst=br,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sr&&(n.blendSrc=this.blendSrc),this.blendDst!==br&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class He extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new E,No=new _t;let xf=0;class Fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),o=yn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}}class nu extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class iu extends Fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends Fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yf=0;const Bn=new We,sr=new an,ds=new E,Ln=new po,qs=new po,sn=new E;class hn extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jh(t)?iu:nu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new le().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return sr.lookAt(t),sr.updateMatrix(),this.applyMatrix4(sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];qs.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(Ln.min,qs.min),Ln.expandByPoint(sn),sn.addVectors(Ln.max,qs.max),Ln.expandByPoint(sn)):(Ln.expandByPoint(qs.min),Ln.expandByPoint(qs.max))}Ln.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)sn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let h=0,c=r.count;h<c;h++)sn.fromBufferAttribute(r,h),l&&(ds.fromBufferAttribute(t,h),sn.add(ds)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let B=0;B<n.count;B++)r[B]=new E,l[B]=new E;const h=new E,c=new E,u=new E,d=new _t,f=new _t,g=new _t,v=new E,m=new E;function p(B,w,M){h.fromBufferAttribute(n,B),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,B),f.fromBufferAttribute(o,w),g.fromBufferAttribute(o,M),c.sub(h),u.sub(h),f.sub(d),g.sub(d);const U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(U),r[B].add(v),r[w].add(v),r[M].add(v),l[B].add(m),l[w].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let B=0,w=_.length;B<w;++B){const M=_[B],U=M.start,N=M.count;for(let k=U,F=U+N;k<F;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const T=new E,x=new E,L=new E,C=new E;function R(B){L.fromBufferAttribute(s,B),C.copy(L);const w=r[B];T.copy(w),T.sub(L.multiplyScalar(L.dot(w))).normalize(),x.crossVectors(C,w);const U=x.dot(l[B])<0?-1:1;a.setXYZW(B,T.x,T.y,T.z,U)}for(let B=0,w=_.length;B<w;++B){const M=_[B],U=M.start,N=M.count;for(let k=U,F=U+N;k<F;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new E,o=new E,a=new E,r=new E,l=new E,h=new E,c=new E,u=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,o),u.subVectors(s,o),c.cross(u),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),r.add(c),l.add(c),h.add(c),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,o),u.subVectors(s,o),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(r,l){const h=r.array,c=r.itemSize,u=r.normalized,d=new h.constructor(l.length*c);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new Fn(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new hn,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],h=t(l,n);e.setAttribute(r,h)}const o=this.morphAttributes;for(const r in o){const l=[],h=o[r];for(let c=0,u=h.length;c<u;c++){const d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const h=a[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const o=t.morphAttributes;for(const h in o){const c=[],u=o[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new We,Ni=new Qh,Bo=new pa,Ac=new E,Oo=new E,Fo=new E,ko=new E,or=new E,zo=new E,Cc=new E,Go=new E;class D extends an{constructor(t=new hn,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){zo.set(0,0,0);for(let l=0,h=o.length;l<h;l++){const c=r[l],u=o[l];c!==0&&(or.fromBufferAttribute(u,t),a?zo.addScaledVector(or,c):zo.addScaledVector(or.sub(e),c))}e.add(zo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(o),Ni.copy(t.ray).recast(t.near),!(Bo.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Bo,Ac)===null||Ni.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Ec.copy(o).invert(),Ni.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,h=o.attributes.uv,c=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,L=T;x<L;x+=3){const C=r.getX(x),R=r.getX(x+1),B=r.getX(x+2);s=Ho(this,p,t,n,h,c,u,C,R,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=r.getX(m),T=r.getX(m+1),x=r.getX(m+2);s=Ho(this,a,t,n,h,c,u,_,T,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,L=T;x<L;x+=3){const C=x,R=x+1,B=x+2;s=Ho(this,p,t,n,h,c,u,C,R,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,T=m+1,x=m+2;s=Ho(this,a,t,n,h,c,u,_,T,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Mf(i,t,e,n,s,o,a,r){let l;if(t.side===An?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===Ri,r),l===null)return null;Go.copy(r),Go.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Go);return h<e.near||h>e.far?null:{distance:h,point:Go.clone(),object:i}}function Ho(i,t,e,n,s,o,a,r,l,h){i.getVertexPosition(r,Oo),i.getVertexPosition(l,Fo),i.getVertexPosition(h,ko);const c=Mf(i,t,e,n,Oo,Fo,ko,Cc);if(c){const u=new E;Kn.getBarycoord(Cc,Oo,Fo,ko,u),s&&(c.uv=Kn.getInterpolatedAttribute(s,r,l,h,u,new _t)),o&&(c.uv1=Kn.getInterpolatedAttribute(o,r,l,h,u,new _t)),a&&(c.normal=Kn.getInterpolatedAttribute(a,r,l,h,u,new E),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:r,b:l,c:h,normal:new E,materialIndex:0};Kn.getNormal(Oo,Fo,ko,d.normal),c.face=d,c.barycoord=u}return c}class Ot extends hn{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,o,0),g("z","y","x",1,-1,n,e,-t,a,o,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(u,2));function g(v,m,p,_,T,x,L,C,R,B,w){const M=x/R,U=L/B,N=x/2,k=L/2,F=C/2,q=R+1,W=B+1;let j=0,Z=0;const ht=new E;for(let Ct=0;Ct<W;Ct++){const Ut=Ct*U-k;for(let Lt=0;Lt<q;Lt++){const Me=Lt*M-N;ht[v]=Me*_,ht[m]=Ut*T,ht[p]=F,h.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[p]=C>0?1:-1,c.push(ht.x,ht.y,ht.z),u.push(Lt/R),u.push(1-Ct/B),j+=1}}for(let Ct=0;Ct<B;Ct++)for(let Ut=0;Ut<R;Ut++){const Lt=d+Ut+q*Ct,Me=d+Ut+q*(Ct+1),Q=d+(Ut+1)+q*(Ct+1),mt=d+(Ut+1)+q*Ct;l.push(Lt,Me,mt),l.push(Me,Q,mt),Z+=6}r.addGroup(f,Z,w),f+=Z,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){const t={};for(let e=0;e<i.length;e++){const n=Rs(i[e]);for(const s in n)t[s]=n[s]}return t}function Sf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const ao={clone:Rs,merge:Mn};var bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ou extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new E,Pc=new _t,Rc=new _t;class In extends ou{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Pc,Rc),e.subVectors(Rc,Pc)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fs=-90,ps=1;class wf extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(fs,ps,t,e);s.layers=this.layers,this.add(s);const o=new In(fs,ps,t,e);o.layers=this.layers,this.add(o);const a=new In(fs,ps,t,e);a.layers=this.layers,this.add(a);const r=new In(fs,ps,t,e);r.layers=this.layers,this.add(r);const l=new In(fs,ps,t,e);l.layers=this.layers,this.add(l);const h=new In(fs,ps,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const h of e)this.remove(h);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class au extends gn{constructor(t,e,n,s,o,a,r,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,n,s,o,a,r,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ef extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new au(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),o=new Sn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:pi});o.uniforms.tEquirect.value=e;const a=new D(s,o),r=e.minFilter;return e.minFilter===Xi&&(e.minFilter=ni),new wf(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class Gt extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Af={type:"move"};class ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Af)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Sl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new Sl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ru extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const rr=new E,Cf=new E,Pf=new le;class zi{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=rr.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(rr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pf.getNormalMatrix(t),s=this.coplanarPoint(rr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new pa,Vo=new E;class bl{constructor(t=new zi,e=new zi,n=new zi,s=new zi,o=new zi,a=new zi){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],T=s[14],x=s[15];if(n[0].setComponents(l-o,d-h,m-f,x-p).normalize(),n[1].setComponents(l+o,d+h,m+f,x+p).normalize(),n[2].setComponents(l+a,d+c,m+g,x+_).normalize(),n[3].setComponents(l-a,d-c,m-g,x-_).normalize(),n[4].setComponents(l-r,d-u,m-v,x-T).normalize(),e===fi)n[5].setComponents(l+r,d+u,m+v,x+T).normalize();else if(e===ca)n[5].setComponents(r,u,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lu extends Bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lc=new We,al=new Qh,Wo=new pa,Xo=new E;class Rf extends an{constructor(t=new hn,e=new lu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=o,t.ray.intersectsSphere(Wo)===!1)return;Lc.copy(s).invert(),al.copy(t.ray).applyMatrix4(Lc);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=h.getX(g);Xo.fromBufferAttribute(u,m),Ic(Xo,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Xo.fromBufferAttribute(u,g),Ic(Xo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Ic(i,t,e,n,s,o,a){const r=al.distanceSqToPoint(i);if(r<e){const l=new E;al.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Li extends gn{constructor(t,e,n,s,o,a,r,l,h){super(t,e,n,s,o,a,r,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cu extends gn{constructor(t,e,n,s,o,a,r,l,h,c=ys){if(c!==ys&&c!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ys&&(n=$i),n===void 0&&c===Cs&&(n=As),super(null,s,o,a,r,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Jn,this.minFilter=l!==void 0?l:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ml(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,h;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),h=n[s]-a,h<0)r=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const c=n[s],d=n[s+1]-c,f=(a-c)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new _t:new E);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,s=[],o=[],a=[],r=new E,l=new We;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new E)}o[0]=new E,a[0]=new E;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ue(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(r,g))}a[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ue(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Tl extends oi{constructor(t=0,e=0,n=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new _t){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),h=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lf extends Tl{constructor(t,e,n,s,o,a){super(t,e,n,n,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,h){s(a,r,h*(r-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,h,c,u){let d=(a-o)/h-(r-o)/(h+c)+(r-a)/c,f=(r-a)/c-(l-a)/(c+u)+(l-r)/u;d*=c,f*=c,s(a,r,d,f)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const qo=new E,lr=new wl,cr=new wl,hr=new wl;class If extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new E){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let h,c;this.closed||r>0?h=s[(r-1)%o]:(qo.subVectors(s[0],s[1]).add(s[0]),h=qo);const u=s[r%o],d=s[(r+1)%o];if(this.closed||r+2<o?c=s[(r+2)%o]:(qo.subVectors(s[o-1],s[o-2]).add(s[o-1]),c=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),lr.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,v,m),cr.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,v,m),hr.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(lr.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),cr.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),hr.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(lr.calc(l),cr.calc(l),hr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dc(i,t,e,n,s){const o=(n-t)*.5,a=(s-e)*.5,r=i*i,l=i*r;return(2*e-2*n+o+a)*l+(-3*e+3*n-2*o-a)*r+o*i+e}function Df(i,t){const e=1-i;return e*e*t}function Uf(i,t){return 2*(1-i)*i*t}function Nf(i,t){return i*i*t}function js(i,t,e,n){return Df(i,t)+Uf(i,e)+Nf(i,n)}function Bf(i,t){const e=1-i;return e*e*e*t}function Of(i,t){const e=1-i;return 3*e*e*i*t}function Ff(i,t){return 3*(1-i)*i*i*t}function kf(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return Bf(i,t)+Of(i,e)+Ff(i,n)+kf(i,s)}class hu extends oi{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Qs(t,s.x,o.x,a.x,r.x),Qs(t,s.y,o.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zf extends oi{constructor(t=new E,e=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new E){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Qs(t,s.x,o.x,a.x,r.x),Qs(t,s.y,o.y,a.y,r.y),Qs(t,s.z,o.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uu extends oi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends oi{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends oi{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(js(t,s.x,o.x,a.x),js(t,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends oi{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(js(t,s.x,o.x,a.x),js(t,s.y,o.y,a.y),js(t,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Dc(r,l.x,h.x,c.x,u.x),Dc(r,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var Uc=Object.freeze({__proto__:null,ArcCurve:Lf,CatmullRomCurve3:If,CubicBezierCurve:hu,CubicBezierCurve3:zf,EllipseCurve:Tl,LineCurve:uu,LineCurve3:Gf,QuadraticBezierCurve:du,QuadraticBezierCurve3:Hf,SplineCurve:fu});class Vf extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const a=s[o]-n,r=this.curves[o],l=r.getLength(),h=l===0?0:1-a/l;return r.getPointAt(h,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Uc[s.type]().fromJSON(s))}return this}}class Wf extends Vf{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new uu(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new du(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,a){const r=new hu(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,s,o,a),this}absarc(t,e,n,s,o,a){return this.absellipse(t,e,n,n,s,o,a),this}ellipse(t,e,n,s,o,a,r,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,o,a,r,l),this}absellipse(t,e,n,s,o,a,r,l){const h=new Tl(t,e,n,s,o,a,r,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class El extends hn{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);const o=[],a=[],r=[],l=[],h=[],c=1/e,u=new E,d=new _t,f=new E,g=new E,v=new E;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const T=n+_*c*s,x=Math.sin(T),L=Math.cos(T);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*x,u.y=t[C].y,u.z=t[C].x*L,a.push(u.x,u.y,u.z),d.x=_/e,d.y=C/(t.length-1),r.push(d.x,d.y);const R=l[3*C+0]*x,B=l[3*C+1],w=l[3*C+0]*L;h.push(R,B,w)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){const x=T+_*t.length,L=x,C=x+t.length,R=x+t.length+1,B=x+1;o.push(L,C,B),o.push(R,B,C)}this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(r,2)),this.setAttribute("normal",new Ae(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.points,t.segments,t.phiStart,t.phiLength)}}class mn extends El{constructor(t=1,e=1,n=4,s=8){const o=new Wf;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new mn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ki extends hn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],h=new E,c=new _t;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),r.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(r,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bt extends hn{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const h=this;s=Math.floor(s),o=Math.floor(o);const c=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(f,2));function _(){const x=new E,L=new E;let C=0;const R=(e-t)/n;for(let B=0;B<=o;B++){const w=[],M=B/o,U=M*(e-t)+t;for(let N=0;N<=s;N++){const k=N/s,F=k*l+r,q=Math.sin(F),W=Math.cos(F);L.x=U*q,L.y=-M*n+m,L.z=U*W,u.push(L.x,L.y,L.z),x.set(q,R,W).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-M),w.push(g++)}v.push(w)}for(let B=0;B<s;B++)for(let w=0;w<o;w++){const M=v[w][B],U=v[w+1][B],N=v[w+1][B+1],k=v[w][B+1];(t>0||w!==0)&&(c.push(M,U,k),C+=3),(e>0||w!==o-1)&&(c.push(U,N,k),C+=3)}h.addGroup(p,C,0),p+=C}function T(x){const L=g,C=new _t,R=new E;let B=0;const w=x===!0?t:e,M=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const U=g;for(let N=0;N<=s;N++){const F=N/s*l+r,q=Math.cos(F),W=Math.sin(F);R.x=w*W,R.y=m*M,R.z=w*q,u.push(R.x,R.y,R.z),d.push(0,M,0),C.x=q*.5+.5,C.y=W*.5*M+.5,f.push(C.x,C.y),g++}for(let N=0;N<s;N++){const k=L+N,F=U+N;x===!0?c.push(F,F+1,k):c.push(F+1,F,k),B+=3}h.addGroup(p,B,x===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mo extends Bt{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new mo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class go extends hn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),h(n),c(),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(o.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const T=new E,x=new E,L=new E;for(let C=0;C<e.length;C+=3)f(e[C+0],T),f(e[C+1],x),f(e[C+2],L),l(T,x,L,_)}function l(_,T,x,L){const C=L+1,R=[];for(let B=0;B<=C;B++){R[B]=[];const w=_.clone().lerp(x,B/C),M=T.clone().lerp(x,B/C),U=C-B;for(let N=0;N<=U;N++)N===0&&B===C?R[B][N]=w:R[B][N]=w.clone().lerp(M,N/U)}for(let B=0;B<C;B++)for(let w=0;w<2*(C-B)-1;w++){const M=Math.floor(w/2);w%2===0?(d(R[B][M+1]),d(R[B+1][M]),d(R[B][M])):(d(R[B][M+1]),d(R[B+1][M+1]),d(R[B+1][M]))}}function h(_){const T=new E;for(let x=0;x<o.length;x+=3)T.x=o[x+0],T.y=o[x+1],T.z=o[x+2],T.normalize().multiplyScalar(_),o[x+0]=T.x,o[x+1]=T.y,o[x+2]=T.z}function c(){const _=new E;for(let T=0;T<o.length;T+=3){_.x=o[T+0],_.y=o[T+1],_.z=o[T+2];const x=m(_)/2/Math.PI+.5,L=p(_)/Math.PI+.5;a.push(x,1-L)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const T=a[_+0],x=a[_+2],L=a[_+4],C=Math.max(T,x,L),R=Math.min(T,x,L);C>.9&&R<.1&&(T<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),L<.2&&(a[_+4]+=1))}}function d(_){o.push(_.x,_.y,_.z)}function f(_,T){const x=_*3;T.x=t[x+0],T.y=t[x+1],T.z=t[x+2]}function g(){const _=new E,T=new E,x=new E,L=new E,C=new _t,R=new _t,B=new _t;for(let w=0,M=0;w<o.length;w+=9,M+=6){_.set(o[w+0],o[w+1],o[w+2]),T.set(o[w+3],o[w+4],o[w+5]),x.set(o[w+6],o[w+7],o[w+8]),C.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),B.set(a[M+4],a[M+5]),L.copy(_).add(T).add(x).divideScalar(3);const U=m(L);v(C,M+0,_,U),v(R,M+2,T,U),v(B,M+4,x,U)}}function v(_,T,x,L){L<0&&_.x===1&&(a[T]=_.x-1),x.x===0&&x.z===0&&(a[T]=L/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.vertices,t.indices,t.radius,t.details)}}class qi extends go{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qi(t.radius,t.detail)}}class Al extends go{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Al(t.radius,t.detail)}}class Ls extends go{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ls(t.radius,t.detail)}}class Ge extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),h=r+1,c=l+1,u=t/r,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const _=p*d-a;for(let T=0;T<h;T++){const x=T*u-o;g.push(x,-_,0),v.push(0,0,1),m.push(T/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<r;_++){const T=_+h*p,x=_+h*(p+1),L=_+1+h*(p+1),C=_+1+h*p;f.push(T,x,C),f.push(x,L,C)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class ro extends hn{constructor(t=.5,e=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],h=[],c=[];let u=t;const d=(e-t)/s,f=new E,g=new _t;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=o+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,T=_,x=_+n+1,L=_+n+2,C=_+1;r.push(T,x,C),r.push(x,L,C)}}this.setIndex(r),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ge extends hn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let h=0;const c=[],u=new E,d=new E,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],T=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const C=L/e;u.x=-t*Math.cos(s+C*o)*Math.sin(a+T*r),u.y=t*Math.cos(a+T*r),u.z=t*Math.sin(s+C*o)*Math.sin(a+T*r),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(C+x,1-T),_.push(h++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const T=c[p][_+1],x=c[p][_],L=c[p+1][_],C=c[p+1][_+1];(p!==0||a>0)&&f.push(T,x,C),(p!==n-1||l<Math.PI)&&f.push(x,L,C)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vi extends hn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],h=[],c=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),r.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xf extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends Bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ha extends lt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class qf extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yf extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Nc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class $f{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){r++,o===!1&&s.onStart!==void 0&&s.onStart(c,a,r),o=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){const f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}}const Kf=new $f;class Cl{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Zf extends Cl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=Nc.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=oo("img");function l(){c(),Nc.add(t,this),e&&e(this),o.manager.itemEnd(t)}function h(u){c(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){r.removeEventListener("load",l,!1),r.removeEventListener("error",h,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class Jf extends Cl{constructor(t){super(t)}load(t,e,n,s){const o=new gn,a=new Zf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Pl extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jf extends Pl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ur=new We,Bc=new E,Oc=new E;class pu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),ur.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ur),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ur)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fc=new We,Ys=new E,dr=new E;class Qf extends pu{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ys),dr.copy(n.position),dr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dr),n.updateMatrixWorld(),s.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Fc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc)}}class Xn extends Pl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rl extends ou{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,r-=c*this.view.offsetY,l=r-c*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tp extends pu{constructor(){super(new Rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ep extends Pl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new tp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class np extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class mu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=kc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function kc(){return performance.now()}function zc(i,t,e,n){const s=ip(n);switch(e){case Hh:return i*t;case Wh:return i*t;case Xh:return i*t*2;case qh:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Vh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:case Or:return Math.max(i,16)*Math.max(t,8)/4;case Ur:case Br:return Math.max(i,8)*Math.max(t,8)/2;case Fr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $r:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oa:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $h:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(i){switch(i){case xi:case kh:return{byteLength:1,components:1};case io:case zh:case mi:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case $i:case pl:case di:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gu(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function sp(i){const t=new WeakMap;function e(r,l){const h=r.array,c=r.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),r.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,h){const c=l.array,u=l.updateRanges;if(i.bindBuffer(h,r),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const c=t.get(r);(!c||c.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const h=t.get(r);if(h===void 0)t.set(r,e(r,l));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,r,l),h.version=r.version}}return{get:s,remove:o,update:a}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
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
}`,s0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:op,alphahash_pars_fragment:ap,alphamap_fragment:rp,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:vp,iridescence_fragment:_p,bumpmap_pars_fragment:xp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:Tp,color_pars_fragment:wp,color_pars_vertex:Ep,color_vertex:Ap,common:Cp,cube_uv_reflection_fragment:Pp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Ip,emissivemap_fragment:Dp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Bp,envmap_fragment:Op,envmap_common_pars_fragment:Fp,envmap_pars_fragment:kp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:Gp,fog_vertex:Hp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Kp,lights_pars_begin:Zp,lights_toon_fragment:jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:o0,lights_fragment_end:a0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:v0,morphcolor_vertex:_0,morphnormal_vertex:x0,morphtarget_pars_vertex:y0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:b0,normal_pars_fragment:T0,normal_pars_vertex:w0,normal_vertex:E0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:L0,opaque_fragment:I0,packing:D0,premultiplied_alpha_fragment:U0,project_vertex:N0,dithering_fragment:B0,dithering_pars_fragment:O0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:G0,shadowmap_vertex:H0,shadowmask_pars_fragment:V0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:$0,specularmap_pars_fragment:K0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:j0,transmission_pars_fragment:Q0,uv_pars_fragment:tm,uv_pars_vertex:em,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:rm,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distanceRGBA_vert:dm,distanceRGBA_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:vm,meshbasic_vert:_m,meshbasic_frag:xm,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:bm,meshnormal_vert:Tm,meshnormal_frag:wm,meshphong_vert:Em,meshphong_frag:Am,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Rm,meshtoon_frag:Lm,points_vert:Im,points_frag:Dm,shadow_vert:Um,shadow_frag:Nm,sprite_vert:Bm,sprite_frag:Om},Tt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ei={basic:{uniforms:Mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Mn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Mn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ie(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Mn([Tt.points,Tt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Mn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Mn([Tt.common,Tt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Mn([Tt.sprite,Tt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Mn([Tt.common,Tt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Mn([Tt.lights,Tt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:Mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Yo={r:0,b:0,g:0},Oi=new ii,Fm=new We;function km(i,t,e,n,s,o,a){const r=new ie(0);let l=o===!0?0:1,h,c,u=null,d=0,f=null;function g(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?e:t).get(x)),x}function v(T){let x=!1;const L=g(T);L===null?p(r,l):L&&L.isColor&&(p(L,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,x){const L=g(x);L&&(L.isCubeTexture||L.mapping===fa)?(c===void 0&&(c=new D(new Ot(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Rs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,R,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Oi.copy(x.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),c.material.uniforms.envMap.value=L,c.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Oi)),c.material.toneMapped=be.getTransfer(L.colorSpace)!==Le,(u!==L||d!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):L&&L.isTexture&&(h===void 0&&(h=new D(new Ge(2,2),new Sn({name:"BackgroundMaterial",uniforms:Rs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=be.getTransfer(L.colorSpace)!==Le,L.matrixAutoUpdate===!0&&L.updateMatrix(),h.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function p(T,x){T.getRGB(Yo,su(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,x,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return r},setClearColor:function(T,x=1){r.set(T),l=x,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(r,l)},render:v,addToRenderList:m,dispose:_}}function zm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,a=!1;function r(M,U,N,k,F){let q=!1;const W=u(k,N,U);o!==W&&(o=W,h(o.object)),q=f(M,k,N,F),q&&g(M,k,N,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(M,U,N,k),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,U,N){const k=N.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let q=F[U.id];q===void 0&&(q={},F[U.id]=q);let W=q[k];return W===void 0&&(W=d(l()),q[k]=W),W}function d(M){const U=[],N=[],k=[];for(let F=0;F<e;F++)U[F]=0,N[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,U,N,k){const F=o.attributes,q=U.attributes;let W=0;const j=N.getAttributes();for(const Z in j)if(j[Z].location>=0){const Ct=F[Z];let Ut=q[Z];if(Ut===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(Ut=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(Ut=M.instanceColor)),Ct===void 0||Ct.attribute!==Ut||Ut&&Ct.data!==Ut.data)return!0;W++}return o.attributesNum!==W||o.index!==k}function g(M,U,N,k){const F={},q=U.attributes;let W=0;const j=N.getAttributes();for(const Z in j)if(j[Z].location>=0){let Ct=q[Z];Ct===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(Ct=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(Ct=M.instanceColor));const Ut={};Ut.attribute=Ct,Ct&&Ct.data&&(Ut.data=Ct.data),F[Z]=Ut,W++}o.attributes=F,o.attributesNum=W,o.index=k}function v(){const M=o.newAttributes;for(let U=0,N=M.length;U<N;U++)M[U]=0}function m(M){p(M,0)}function p(M,U){const N=o.newAttributes,k=o.enabledAttributes,F=o.attributeDivisors;N[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),F[M]!==U&&(i.vertexAttribDivisor(M,U),F[M]=U)}function _(){const M=o.newAttributes,U=o.enabledAttributes;for(let N=0,k=U.length;N<k;N++)U[N]!==M[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function T(M,U,N,k,F,q,W){W===!0?i.vertexAttribIPointer(M,U,N,F,q):i.vertexAttribPointer(M,U,N,k,F,q)}function x(M,U,N,k){v();const F=k.attributes,q=N.getAttributes(),W=U.defaultAttributeValues;for(const j in q){const Z=q[j];if(Z.location>=0){let ht=F[j];if(ht===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){const Ct=ht.normalized,Ut=ht.itemSize,Lt=t.get(ht);if(Lt===void 0)continue;const Me=Lt.buffer,Q=Lt.type,mt=Lt.bytesPerElement,Dt=Q===i.INT||Q===i.UNSIGNED_INT||ht.gpuType===pl;if(ht.isInterleavedBufferAttribute){const xt=ht.data,qt=xt.stride,me=ht.offset;if(xt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<Z.locationSize;Jt++)p(Z.location+Jt,xt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Jt=0;Jt<Z.locationSize;Jt++)m(Z.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Jt=0;Jt<Z.locationSize;Jt++)T(Z.location+Jt,Ut/Z.locationSize,Q,Ct,qt*mt,(me+Ut/Z.locationSize*Jt)*mt,Dt)}else{if(ht.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)p(Z.location+xt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let xt=0;xt<Z.locationSize;xt++)m(Z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let xt=0;xt<Z.locationSize;xt++)T(Z.location+xt,Ut/Z.locationSize,Q,Ct,Ut*mt,Ut/Z.locationSize*xt*mt,Dt)}}else if(W!==void 0){const Ct=W[j];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(Z.location,Ct);break;case 3:i.vertexAttrib3fv(Z.location,Ct);break;case 4:i.vertexAttrib4fv(Z.location,Ct);break;default:i.vertexAttrib1fv(Z.location,Ct)}}}}_()}function L(){B();for(const M in n){const U=n[M];for(const N in U){const k=U[N];for(const F in k)c(k[F].object),delete k[F];delete U[N]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const U=n[M.id];for(const N in U){const k=U[N];for(const F in k)c(k[F].object),delete k[F];delete U[N]}delete n[M.id]}function R(M){for(const U in n){const N=n[U];if(N[M.id]===void 0)continue;const k=N[M.id];for(const F in k)c(k[F].object),delete k[F];delete N[M.id]}}function B(){w(),a=!0,o!==s&&(o=s,h(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:B,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Gm(i,t,e){let n;function s(h){n=h}function o(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function r(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Hm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const B=R===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==xi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==di&&!B)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:L,maxSamples:C}}function Vm(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new zi,r=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?c(null):h();else{const _=o?0:n,T=_*4;let x=p.clippingState||null;l.value=x,x=c(g,d,T,f);for(let L=0;L!==T;++L)x[L]=e[L];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,x=f;T!==v;++T,x+=4)a.copy(u[T]).applyMatrix4(_,r),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Wm(i){let t=new WeakMap;function e(a,r){return r===Lr?a.mapping=ws:r===Ir&&(a.mapping=Es),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Lr||r===Ir)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Ef(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const _s=4,Gc=[.125,.215,.35,.446,.526,.582],Vi=20,fr=new Rl,Hc=new ie;let pr=null,mr=0,gr=0,vr=!1;const Gi=(1+Math.sqrt(5))/2,ms=1/Gi,Vc=[new E(-Gi,ms,0),new E(Gi,ms,0),new E(-ms,0,Gi),new E(ms,0,Gi),new E(0,Gi,-ms),new E(0,Gi,ms),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Xm=new E;class rl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=Xm}=o;pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pr,mr,gr),this._renderer.xr.enabled=vr,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:mi,format:Zn,colorSpace:Ps,depthBuffer:!1},s=Wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qm(o)),this._blurMaterial=Ym(o,t,e)}return s}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,fr)}_sceneToCubeUV(t,e,n,s,o){const l=new In(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Hc),u.toneMapping=Pi,u.autoClear=!1;const g=new He({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),v=new D(new Ot,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Hc),m=!0);for(let _=0;_<6;_++){const T=_%3;T===0?(l.up.set(0,h[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[_],o.y,o.z)):T===1?(l.up.set(0,0,h[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[_],o.z)):(l.up.set(0,h[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[_]));const x=this._cubeSize;$o(s,T*x,_>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ws||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new D(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;$o(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,fr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Vc[(s-o-1)%Vc.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new D(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),v=o/g,m=isFinite(o)?1+Math.floor(c*v):Vi;m>Vi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);const p=[];let _=0;for(let R=0;R<Vi;++R){const B=R/v,w=Math.exp(-B*B/2);p.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const x=this._sizeLods[s],L=3*x*(s>T-_s?s-T+_s:0),C=4*(this._cubeSize-x);$o(e,L,C,3*x,2*x),l.setRenderTarget(e),l.render(u,fr)}}function qm(i){const t=[],e=[],n=[];let s=i;const o=i-_s+1+Gc.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-_s?l=Gc[a-i+_s-1]:a===0&&(l=0),n.push(l);const h=1/(r-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),T=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let C=0;C<f;C++){const R=C%3*2/3-1,B=C>2?0:-1,w=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];_.set(w,v*g*C),T.set(d,m*g*C);const M=[C,C,C,C,C,C];x.set(M,p*g*C)}const L=new hn;L.setAttribute("position",new Fn(_,v)),L.setAttribute("uv",new Fn(T,m)),L.setAttribute("faceIndex",new Fn(x,p)),t.push(L),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wc(i,t,e){const n=new jn(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ym(i,t,e){const n=new Float32Array(Vi),s=new E(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Xc(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function qc(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ll(){return`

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
	`}function $m(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,h=l===Lr||l===Ir,c=l===ws||l===Es;if(h||c){let u=t.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new rl(i)),u=h?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const f=r.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new rl(i)),u=h?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function s(r){let l=0;const h=6;for(let c=0;c<h;c++)r[c]!==void 0&&l++;return l===h}function o(r){const l=r.target;l.removeEventListener("dispose",o);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Km(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,t,e,n){const s={},o=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function h(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let T=0,x=_.length;T<x;T+=3){const L=_[T+0],C=_[T+1],R=_[T+2];d.push(L,C,C,R,R,L)}}else if(g!==void 0){const _=g.array;v=g.version;for(let T=0,x=_.length/3-1;T<x;T+=3){const L=T+0,C=T+1,R=T+2;d.push(L,C,C,R,R,L)}}else return;const m=new(Jh(d)?iu:nu)(d,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function c(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:c}}function Jm(i,t,e){let n;function s(d){n=d}let o,a;function r(d){o=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*a),e.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*a,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function jm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,t,e){const n=new WeakMap,s=new Ie;function o(a,r,l){const h=a.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(r);if(d===void 0||d.count!==u){let M=function(){B.dispose(),n.delete(r),r.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],T=r.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let L=r.attributes.position.count*x,C=1;L>t.maxTextureSize&&(C=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const R=new Float32Array(L*C*4*u),B=new jh(R,L,C,u);B.type=di,B.needsUpdate=!0;const w=x*4;for(let U=0;U<u;U++){const N=p[U],k=_[U],F=T[U],q=L*C*4*U;for(let W=0;W<N.count;W++){const j=W*w;g===!0&&(s.fromBufferAttribute(N,W),R[q+j+0]=s.x,R[q+j+1]=s.y,R[q+j+2]=s.z,R[q+j+3]=0),v===!0&&(s.fromBufferAttribute(k,W),R[q+j+4]=s.x,R[q+j+5]=s.y,R[q+j+6]=s.z,R[q+j+7]=0),m===!0&&(s.fromBufferAttribute(F,W),R[q+j+8]=s.x,R[q+j+9]=s.y,R[q+j+10]=s.z,R[q+j+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:B,size:new _t(L,C)},n.set(r,d),r.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function tg(i,t,e,n){let s=new WeakMap;function o(l){const h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function r(l){const h=l.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const vu=new gn,Yc=new cu(1,1),_u=new jh,xu=new hf,yu=new au,$c=[],Kc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),jc=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=$c[s];if(o===void 0&&(o=new Float32Array(s),$c[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ma(i,t){let e=Kc[t];e===void 0&&(e=new Int32Array(t),Kc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function og(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),en(e,n)}}function ag(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),en(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),en(e,n)}}function lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Yc.compareFunction=Zh,o=Yc):o=vu,e.setTexture2D(t||o,s)}function vg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function _g(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yu,s)}function xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_u,s)}function yg(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return og;case 35675:return ag;case 35676:return rg;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}function Mg(i,t){i.uniform1fv(this.addr,t)}function Sg(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function bg(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function Tg(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Eg(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ag(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cg(i,t){i.uniform1iv(this.addr,t)}function Pg(i,t){i.uniform2iv(this.addr,t)}function Rg(i,t){i.uniform3iv(this.addr,t)}function Lg(i,t){i.uniform4iv(this.addr,t)}function Ig(i,t){i.uniform1uiv(this.addr,t)}function Dg(i,t){i.uniform2uiv(this.addr,t)}function Ug(i,t){i.uniform3uiv(this.addr,t)}function Ng(i,t){i.uniform4uiv(this.addr,t)}function Bg(i,t,e){const n=this.cache,s=t.length,o=ma(e,s);tn(n,o)||(i.uniform1iv(this.addr,o),en(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||vu,o[a])}function Og(i,t,e){const n=this.cache,s=t.length,o=ma(e,s);tn(n,o)||(i.uniform1iv(this.addr,o),en(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xu,o[a])}function Fg(i,t,e){const n=this.cache,s=t.length,o=ma(e,s);tn(n,o)||(i.uniform1iv(this.addr,o),en(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yu,o[a])}function kg(i,t,e){const n=this.cache,s=t.length,o=ma(e,s);tn(n,o)||(i.uniform1iv(this.addr,o),en(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_u,o[a])}function zg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return Tg;case 35674:return wg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Rg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return kg}}class Gg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yg(e.type)}}class Hg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}}class Vg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const _r=/(\w+)(\])?(\[|\.)?/g;function Qc(i,t){i.seq.push(t),i.map[t.id]=t}function Wg(i,t,e){const n=i.name,s=n.length;for(_r.lastIndex=0;;){const o=_r.exec(n),a=_r.lastIndex;let r=o[1];const l=o[2]==="]",h=o[3];if(l&&(r=r|0),h===void 0||h==="["&&a+2===s){Qc(e,h===void 0?new Gg(r,i,t):new Hg(r,i,t));break}else{let u=e.map[r];u===void 0&&(u=new Vg(r),Qc(e,u)),e=u}}}class aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);Wg(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function th(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Xg=37297;let qg=0;function Yg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const eh=new le;function $g(i){be._getMatrix(eh,be.workingColorSpace,i);const t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Yg(i.getShaderSource(t),a)}else return s}function Kg(i,t){const e=$g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zg(i,t){let e;switch(t){case Ih:e="Linear";break;case Dh:e="Reinhard";break;case Uh:e="Cineon";break;case fl:e="ACESFilmic";break;case Bh:e="AgX";break;case Oh:e="Neutral";break;case Nh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ko=new E;function Jg(){be.getLuminanceCoefficients(Ko);const i=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function Qg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function $s(i){return i!==""}function ih(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(e1,i1)}const n1=new Map;function i1(i,t){let e=he[t];if(e===void 0){const n=n1.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}const s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(s1,o1)}function o1(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ah(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function a1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function r1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Es:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function c1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function h1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function u1(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=a1(e),h=r1(e),c=l1(e),u=c1(e),d=h1(e),f=jg(e),g=Qg(o),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),p.length>0&&(p+=`
`)):(m=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?he.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Kg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=ll(a),a=ih(a,e),a=sh(a,e),r=ll(r),r=ih(r,e),r=sh(r,e),a=oh(a),r=oh(r),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=_+m+a,x=_+p+r,L=th(s,s.VERTEX_SHADER,T),C=th(s,s.FRAGMENT_SHADER,x);s.attachShader(v,L),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(U){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(L).trim(),F=s.getShaderInfoLog(C).trim();let q=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,C);else{const j=nh(s,L,"vertex"),Z=nh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+N+`
`+j+`
`+Z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||F==="")&&(W=!1);W&&(U.diagnostics={runnable:q,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(L),s.deleteShader(C),B=new aa(s,v),w=t1(s,v)}let B;this.getUniforms=function(){return B===void 0&&R(this),B};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Xg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=C,this}let d1=0;class f1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new p1(t),e.set(t,n)),n}}class p1{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}}function m1(i,t,e,n,s,o,a){const r=new tu,l=new f1,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,M,U,N,k){const F=N.fog,q=k.geometry,W=w.isMeshStandardMaterial?N.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),Z=j&&j.mapping===fa?j.image.height:null,ht=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const Ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ut=Ct!==void 0?Ct.length:0;let Lt=0;q.morphAttributes.position!==void 0&&(Lt=1),q.morphAttributes.normal!==void 0&&(Lt=2),q.morphAttributes.color!==void 0&&(Lt=3);let Me,Q,mt,Dt;if(ht){const dt=ei[ht];Me=dt.vertexShader,Q=dt.fragmentShader}else Me=w.vertexShader,Q=w.fragmentShader,l.update(w),mt=l.getVertexShaderID(w),Dt=l.getFragmentShaderID(w);const xt=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),me=k.isInstancedMesh===!0,Jt=k.isBatchedMesh===!0,De=!!w.map,Pe=!!w.matcap,ae=!!j,O=!!w.aoMap,rn=!!w.lightMap,se=!!w.bumpMap,re=!!w.normalMap,Ft=!!w.displacementMap,Te=!!w.emissiveMap,Nt=!!w.metalnessMap,P=!!w.roughnessMap,y=w.anisotropy>0,X=w.clearcoat>0,nt=w.dispersion>0,ot=w.iridescence>0,tt=w.sheen>0,kt=w.transmission>0,yt=y&&!!w.anisotropyMap,Pt=X&&!!w.clearcoatMap,de=X&&!!w.clearcoatNormalMap,ft=X&&!!w.clearcoatRoughnessMap,wt=ot&&!!w.iridescenceMap,Vt=ot&&!!w.iridescenceThicknessMap,Wt=tt&&!!w.sheenColorMap,Et=tt&&!!w.sheenRoughnessMap,oe=!!w.specularMap,te=!!w.specularColorMap,we=!!w.specularIntensityMap,z=kt&&!!w.transmissionMap,ut=kt&&!!w.thicknessMap,J=!!w.gradientMap,et=!!w.alphaMap,At=w.alphaTest>0,St=!!w.alphaHash,ee=!!w.extensions;let Ue=Pi;w.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ue=i.toneMapping);const $e={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:Me,fragmentShader:Q,defines:w.defines,customVertexShaderID:mt,customFragmentShaderID:Dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Jt,batchingColor:Jt&&k._colorsTexture!==null,instancing:me,instancingColor:me&&k.instanceColor!==null,instancingMorph:me&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ps,alphaToCoverage:!!w.alphaToCoverage,map:De,matcap:Pe,envMap:ae,envMapMode:ae&&j.mapping,envMapCubeUVHeight:Z,aoMap:O,lightMap:rn,bumpMap:se,normalMap:re,displacementMap:d&&Ft,emissiveMap:Te,normalMapObjectSpace:re&&w.normalMapType===Rd,normalMapTangentSpace:re&&w.normalMapType===Kh,metalnessMap:Nt,roughnessMap:P,anisotropy:y,anisotropyMap:yt,clearcoat:X,clearcoatMap:Pt,clearcoatNormalMap:de,clearcoatRoughnessMap:ft,dispersion:nt,iridescence:ot,iridescenceMap:wt,iridescenceThicknessMap:Vt,sheen:tt,sheenColorMap:Wt,sheenRoughnessMap:Et,specularMap:oe,specularColorMap:te,specularIntensityMap:we,transmission:kt,transmissionMap:z,thicknessMap:ut,gradientMap:J,opaque:w.transparent===!1&&w.blending===xs&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:At,alphaHash:St,combine:w.combine,mapUv:De&&v(w.map.channel),aoMapUv:O&&v(w.aoMap.channel),lightMapUv:rn&&v(w.lightMap.channel),bumpMapUv:se&&v(w.bumpMap.channel),normalMapUv:re&&v(w.normalMap.channel),displacementMapUv:Ft&&v(w.displacementMap.channel),emissiveMapUv:Te&&v(w.emissiveMap.channel),metalnessMapUv:Nt&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:yt&&v(w.anisotropyMap.channel),clearcoatMapUv:Pt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(w.sheenRoughnessMap.channel),specularMapUv:oe&&v(w.specularMap.channel),specularColorMapUv:te&&v(w.specularColorMap.channel),specularIntensityMapUv:we&&v(w.specularIntensityMap.channel),transmissionMapUv:z&&v(w.transmissionMap.channel),thicknessMapUv:ut&&v(w.thicknessMap.channel),alphaMapUv:et&&v(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(re||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(De||et),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:qt,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:De&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===Le,decodeVideoTextureEmissive:Te&&w.emissiveMap.isVideoTexture===!0&&be.getTransfer(w.emissiveMap.colorSpace)===Le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===An,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ee&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&w.extensions.multiDraw===!0||Jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return $e.vertexUv1s=h.has(1),$e.vertexUv2s=h.has(2),$e.vertexUv3s=h.has(3),h.clear(),$e}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const U in w.defines)M.push(U),M.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(_(M,w),T(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function T(w,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),w.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),w.push(r.mask)}function x(w){const M=g[w.type];let U;if(M){const N=ei[M];U=ao.clone(N.uniforms)}else U=w.uniforms;return U}function L(w,M){let U;for(let N=0,k=c.length;N<k;N++){const F=c[N];if(F.cacheKey===M){U=F,++U.usedTimes;break}}return U===void 0&&(U=new u1(i,M,w,o),c.push(U)),U}function C(w){if(--w.usedTimes===0){const M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),w.destroy()}}function R(w){l.remove(w)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:C,releaseShaderCache:R,programs:c,dispose:B}}function g1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function r(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||v1),n.length>1&&n.sort(d||rh),s.length>1&&s.sort(d||rh)}function c(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:c,sort:h}}function _1(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new lh,i.set(n,[a])):s>=o.length?(a=new lh,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new ie};break;case"SpotLight":e={position:new E,direction:new E,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new E,halfWidth:new E,halfHeight:new E};break}return i[t.id]=e,e}}}function y1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let M1=0;function S1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){const t=new x1,e=y1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new E);const s=new E,o=new We,a=new We;function r(h){let c=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,T=0,x=0,L=0,C=0,R=0;h.sort(S1);for(let w=0,M=h.length;w<M;w++){const U=h[w],N=U.color,k=U.intensity,F=U.distance,q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)c+=N.r*k,u+=N.g*k,d+=N.b*k;else if(U.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(U.sh.coefficients[W],k);R++}else if(U.isDirectionalLight){const W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const j=U.shadow,Z=e.get(U);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=U.shadow.matrix,_++}n.directional[f]=W,f++}else if(U.isSpotLight){const W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(N).multiplyScalar(k),W.distance=F,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[v]=W;const j=U.shadow;if(U.map&&(n.spotLightMap[L]=U.map,L++,j.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[v]=j.matrix,U.castShadow){const Z=e.get(U);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=q,x++}v++}else if(U.isRectAreaLight){const W=t.get(U);W.color.copy(N).multiplyScalar(k),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=W,m++}else if(U.isPointLight){const W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){const j=U.shadow,Z=e.get(U);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=U.shadow.matrix,T++}n.point[g]=W,g++}else if(U.isHemisphereLight){const W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(k),W.groundColor.copy(U.groundColor).multiplyScalar(k),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const B=n.hash;(B.directionalLength!==f||B.pointLength!==g||B.spotLength!==v||B.rectAreaLength!==m||B.hemiLength!==p||B.numDirectionalShadows!==_||B.numPointShadows!==T||B.numSpotShadows!==x||B.numSpotMaps!==L||B.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,B.directionalLength=f,B.pointLength=g,B.spotLength=v,B.rectAreaLength=m,B.hemiLength=p,B.numDirectionalShadows=_,B.numPointShadows=T,B.numSpotShadows=x,B.numSpotMaps=L,B.numLightProbes=R,n.version=M1++)}function l(h,c){let u=0,d=0,f=0,g=0,v=0;const m=c.matrixWorldInverse;for(let p=0,_=h.length;p<_;p++){const T=h[p];if(T.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(T.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),a.identity(),o.copy(T.matrixWorld),o.premultiply(m),a.extractRotation(o),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:n}}function ch(i){const t=new b1(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function o(c){e.push(c)}function a(c){n.push(c)}function r(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function T1(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new ch(i),t.set(s,[r])):o>=a.length?(r=new ch(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`;function A1(i,t,e){let n=new bl;const s=new _t,o=new _t,a=new Ie,r=new qf({depthPacking:Pd}),l=new Yf,h={},c=e.maxTextureSize,u={[Ri]:An,[An]:Ri,[on]:on},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:w1,fragmentShader:E1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new D(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(C,R,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),N=i.state;N.setBlending(pi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==ui&&this.type===ui,F=p===ui&&this.type!==ui;for(let q=0,W=C.length;q<W;q++){const j=C[q],Z=j.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const ht=Z.getFrameExtents();if(s.multiply(ht),o.copy(Z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/ht.x),s.x=o.x*ht.x,Z.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/ht.y),s.y=o.y*ht.y,Z.mapSize.y=o.y)),Z.map===null||k===!0||F===!0){const Ut=this.type!==ui?{minFilter:Jn,magFilter:Jn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new jn(s.x,s.y,Ut),Z.map.texture.name=j.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const Ct=Z.getViewportCount();for(let Ut=0;Ut<Ct;Ut++){const Lt=Z.getViewport(Ut);a.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),N.viewport(a),Z.updateMatrices(j,Ut),n=Z.getFrustum(),x(R,B,Z.camera,j,this.type)}Z.isPointLightShadow!==!0&&this.type===ui&&_(Z,B),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,U)};function _(C,R){const B=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,B,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,B,f,v,null)}function T(C,R,B,w){let M=null;const U=B.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)M=U;else if(M=B.isPointLight===!0?l:r,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=M.uuid,k=R.uuid;let F=h[N];F===void 0&&(F={},h[N]=F);let q=F[k];q===void 0&&(q=M.clone(),F[k]=q,R.addEventListener("dispose",L)),M=q}if(M.visible=R.visible,M.wireframe=R.wireframe,w===ui?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,B.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=B}return M}function x(C,R,B,w,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===ui)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,C.matrixWorld);const k=t.update(C),F=C.material;if(Array.isArray(F)){const q=k.groups;for(let W=0,j=q.length;W<j;W++){const Z=q[W],ht=F[Z.materialIndex];if(ht&&ht.visible){const Ct=T(C,ht,w,M);C.onBeforeShadow(i,C,R,B,k,Ct,Z),i.renderBufferDirect(B,null,k,Ct,C,Z),C.onAfterShadow(i,C,R,B,k,Ct,Z)}}}else if(F.visible){const q=T(C,F,w,M);C.onBeforeShadow(i,C,R,B,k,q,null),i.renderBufferDirect(B,null,k,q,C,null),C.onAfterShadow(i,C,R,B,k,q,null)}}const N=C.children;for(let k=0,F=N.length;k<F;k++)x(N[k],R,B,w,M)}function L(C){C.target.removeEventListener("dispose",L);for(const B in h){const w=h[B],M=C.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const C1={[Tr]:wr,[Er]:Pr,[Ar]:Rr,[Ts]:Cr,[wr]:Tr,[Pr]:Er,[Rr]:Ar,[Cr]:Ts};function P1(i,t){function e(){let z=!1;const ut=new Ie;let J=null;const et=new Ie(0,0,0,0);return{setMask:function(At){J!==At&&!z&&(i.colorMask(At,At,At,At),J=At)},setLocked:function(At){z=At},setClear:function(At,St,ee,Ue,$e){$e===!0&&(At*=Ue,St*=Ue,ee*=Ue),ut.set(At,St,ee,Ue),et.equals(ut)===!1&&(i.clearColor(At,St,ee,Ue),et.copy(ut))},reset:function(){z=!1,J=null,et.set(-1,0,0,0)}}}function n(){let z=!1,ut=!1,J=null,et=null,At=null;return{setReversed:function(St){if(ut!==St){const ee=t.get("EXT_clip_control");ut?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Ue=At;At=null,this.setClear(Ue)}ut=St},getReversed:function(){return ut},setTest:function(St){St?xt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(St){J!==St&&!z&&(i.depthMask(St),J=St)},setFunc:function(St){if(ut&&(St=C1[St]),et!==St){switch(St){case Tr:i.depthFunc(i.NEVER);break;case wr:i.depthFunc(i.ALWAYS);break;case Er:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ar:i.depthFunc(i.EQUAL);break;case Cr:i.depthFunc(i.GEQUAL);break;case Pr:i.depthFunc(i.GREATER);break;case Rr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=St}},setLocked:function(St){z=St},setClear:function(St){At!==St&&(ut&&(St=1-St),i.clearDepth(St),At=St)},reset:function(){z=!1,J=null,et=null,At=null,ut=!1}}}function s(){let z=!1,ut=null,J=null,et=null,At=null,St=null,ee=null,Ue=null,$e=null;return{setTest:function(dt){z||(dt?xt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(dt){ut!==dt&&!z&&(i.stencilMask(dt),ut=dt)},setFunc:function(dt,Mt,Zt){(J!==dt||et!==Mt||At!==Zt)&&(i.stencilFunc(dt,Mt,Zt),J=dt,et=Mt,At=Zt)},setOp:function(dt,Mt,Zt){(St!==dt||ee!==Mt||Ue!==Zt)&&(i.stencilOp(dt,Mt,Zt),St=dt,ee=Mt,Ue=Zt)},setLocked:function(dt){z=dt},setClear:function(dt){$e!==dt&&(i.clearStencil(dt),$e=dt)},reset:function(){z=!1,ut=null,J=null,et=null,At=null,St=null,ee=null,Ue=null,$e=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,h=new WeakMap;let c={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,T=null,x=null,L=null,C=null,R=new ie(0,0,0),B=0,w=!1,M=null,U=null,N=null,k=null,F=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=j>=1):Z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=j>=2);let ht=null,Ct={};const Ut=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Me=new Ie().fromArray(Ut),Q=new Ie().fromArray(Lt);function mt(z,ut,J,et){const At=new Uint8Array(4),St=i.createTexture();i.bindTexture(z,St),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<J;ee++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ut+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return St}const Dt={};Dt[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Ts),se(!1),re(rc),xt(i.CULL_FACE),O(pi);function xt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function qt(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function me(z,ut){return u[z]!==ut?(i.bindFramebuffer(z,ut),u[z]=ut,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Jt(z,ut){let J=f,et=!1;if(z){J=d.get(ut),J===void 0&&(J=[],d.set(ut,J));const At=z.textures;if(J.length!==At.length||J[0]!==i.COLOR_ATTACHMENT0){for(let St=0,ee=At.length;St<ee;St++)J[St]=i.COLOR_ATTACHMENT0+St;J.length=At.length,et=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,et=!0);et&&i.drawBuffers(J)}function De(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const Pe={[Hi]:i.FUNC_ADD,[ld]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};Pe[hd]=i.MIN,Pe[ud]=i.MAX;const ae={[dd]:i.ZERO,[fd]:i.ONE,[pd]:i.SRC_COLOR,[Sr]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[_d]:i.DST_COLOR,[gd]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[br]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[Md]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[bd]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,ut,J,et,At,St,ee,Ue,$e,dt){if(z===pi){v===!0&&(qt(i.BLEND),v=!1);return}if(v===!1&&(xt(i.BLEND),v=!0),z!==rd){if(z!==m||dt!==w){if((p!==Hi||x!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,x=Hi),dt)switch(z){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,T=null,L=null,C=null,R.set(0,0,0),B=0,m=z,w=dt}return}At=At||ut,St=St||J,ee=ee||et,(ut!==p||At!==x)&&(i.blendEquationSeparate(Pe[ut],Pe[At]),p=ut,x=At),(J!==_||et!==T||St!==L||ee!==C)&&(i.blendFuncSeparate(ae[J],ae[et],ae[St],ae[ee]),_=J,T=et,L=St,C=ee),(Ue.equals(R)===!1||$e!==B)&&(i.blendColor(Ue.r,Ue.g,Ue.b,$e),R.copy(Ue),B=$e),m=z,w=!1}function rn(z,ut){z.side===on?qt(i.CULL_FACE):xt(i.CULL_FACE);let J=z.side===An;ut&&(J=!J),se(J),z.blending===xs&&z.transparent===!1?O(pi):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),o.setMask(z.colorWrite);const et=z.stencilWrite;r.setTest(et),et&&(r.setMask(z.stencilWriteMask),r.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),r.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function re(z){z!==od?(xt(i.CULL_FACE),z!==U&&(z===rc?i.cullFace(i.BACK):z===ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),U=z}function Ft(z){z!==N&&(W&&i.lineWidth(z),N=z)}function Te(z,ut,J){z?(xt(i.POLYGON_OFFSET_FILL),(k!==ut||F!==J)&&(i.polygonOffset(ut,J),k=ut,F=J)):qt(i.POLYGON_OFFSET_FILL)}function Nt(z){z?xt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+q-1),ht!==z&&(i.activeTexture(z),ht=z)}function y(z,ut,J){J===void 0&&(ht===null?J=i.TEXTURE0+q-1:J=ht);let et=Ct[J];et===void 0&&(et={type:void 0,texture:void 0},Ct[J]=et),(et.type!==z||et.texture!==ut)&&(ht!==J&&(i.activeTexture(J),ht=J),i.bindTexture(z,ut||Dt[z]),et.type=z,et.texture=ut)}function X(){const z=Ct[ht];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Wt(z){Me.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Me.copy(z))}function Et(z){Q.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Q.copy(z))}function oe(z,ut){let J=h.get(ut);J===void 0&&(J=new WeakMap,h.set(ut,J));let et=J.get(z);et===void 0&&(et=i.getUniformBlockIndex(ut,z.name),J.set(z,et))}function te(z,ut){const et=h.get(ut).get(z);l.get(ut)!==et&&(i.uniformBlockBinding(ut,et,z.__bindingPointIndex),l.set(ut,et))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ht=null,Ct={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,T=null,x=null,L=null,C=null,R=new ie(0,0,0),B=0,w=!1,M=null,U=null,N=null,k=null,F=null,Me.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:xt,disable:qt,bindFramebuffer:me,drawBuffers:Jt,useProgram:De,setBlending:O,setMaterial:rn,setFlipSided:se,setCullFace:re,setLineWidth:Ft,setPolygonOffset:Te,setScissorTest:Nt,activeTexture:P,bindTexture:y,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:wt,texImage3D:Vt,updateUBOMapping:oe,uniformBlockBinding:te,texStorage2D:de,texStorage3D:ft,texSubImage2D:tt,texSubImage3D:kt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Pt,scissor:Wt,viewport:Et,reset:we}}function R1(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _t,c=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return f?new OffscreenCanvas(P,y):oo("canvas")}function v(P,y,X){let nt=1;const ot=Nt(P);if((ot.width>X||ot.height>X)&&(nt=X/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const tt=Math.floor(nt*ot.width),kt=Math.floor(nt*ot.height);u===void 0&&(u=g(tt,kt));const yt=y?g(tt,kt):u;return yt.width=tt,yt.height=kt,yt.getContext("2d").drawImage(P,0,0,tt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+kt+")."),yt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,y,X,nt,ot=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=y;if(y===i.RED&&(X===i.FLOAT&&(tt=i.R32F),X===i.HALF_FLOAT&&(tt=i.R16F),X===i.UNSIGNED_BYTE&&(tt=i.R8)),y===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.R8UI),X===i.UNSIGNED_SHORT&&(tt=i.R16UI),X===i.UNSIGNED_INT&&(tt=i.R32UI),X===i.BYTE&&(tt=i.R8I),X===i.SHORT&&(tt=i.R16I),X===i.INT&&(tt=i.R32I)),y===i.RG&&(X===i.FLOAT&&(tt=i.RG32F),X===i.HALF_FLOAT&&(tt=i.RG16F),X===i.UNSIGNED_BYTE&&(tt=i.RG8)),y===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RG8UI),X===i.UNSIGNED_SHORT&&(tt=i.RG16UI),X===i.UNSIGNED_INT&&(tt=i.RG32UI),X===i.BYTE&&(tt=i.RG8I),X===i.SHORT&&(tt=i.RG16I),X===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),X===i.UNSIGNED_INT&&(tt=i.RGB32UI),X===i.BYTE&&(tt=i.RGB8I),X===i.SHORT&&(tt=i.RGB16I),X===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),X===i.UNSIGNED_INT&&(tt=i.RGBA32UI),X===i.BYTE&&(tt=i.RGBA8I),X===i.SHORT&&(tt=i.RGBA16I),X===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),y===i.RGBA){const kt=ot?la:be.getTransfer(nt);X===i.FLOAT&&(tt=i.RGBA32F),X===i.HALF_FLOAT&&(tt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(tt=kt===Le?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(P,y){let X;return P?y===null||y===$i||y===As?X=i.DEPTH24_STENCIL8:y===di?X=i.DEPTH32F_STENCIL8:y===io&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$i||y===As?X=i.DEPTH_COMPONENT24:y===di?X=i.DEPTH_COMPONENT32F:y===io&&(X=i.DEPTH_COMPONENT16),X}function L(P,y){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jn&&P.minFilter!==ni?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function C(P){const y=P.target;y.removeEventListener("dispose",C),B(y),y.isVideoTexture&&c.delete(y)}function R(P){const y=P.target;y.removeEventListener("dispose",R),M(y)}function B(P){const y=n.get(P);if(y.__webglInit===void 0)return;const X=P.source,nt=d.get(X);if(nt){const ot=nt[y.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(P),Object.keys(nt).length===0&&d.delete(X)}n.remove(P)}function w(P){const y=n.get(P);i.deleteTexture(y.__webglTexture);const X=P.source,nt=d.get(X);delete nt[y.__cacheKey],a.memory.textures--}function M(P){const y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(y.__webglFramebuffer[nt]))for(let ot=0;ot<y.__webglFramebuffer[nt].length;ot++)i.deleteFramebuffer(y.__webglFramebuffer[nt][ot]);else i.deleteFramebuffer(y.__webglFramebuffer[nt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[nt])}else{if(Array.isArray(y.__webglFramebuffer))for(let nt=0;nt<y.__webglFramebuffer.length;nt++)i.deleteFramebuffer(y.__webglFramebuffer[nt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let nt=0;nt<y.__webglColorRenderbuffer.length;nt++)y.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[nt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const X=P.textures;for(let nt=0,ot=X.length;nt<ot;nt++){const tt=n.get(X[nt]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(X[nt])}n.remove(P)}let U=0;function N(){U=0}function k(){const P=U;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function F(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function q(P,y){const X=n.get(P);if(P.isVideoTexture&&Ft(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,P,y);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+y)}function W(P,y){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Q(X,P,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+y)}function j(P,y){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Q(X,P,y);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+y)}function Z(P,y){const X=n.get(P);if(P.version>0&&X.__version!==P.version){mt(X,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+y)}const ht={[no]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},Ct={[Jn]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[Eo]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ut={[Ld]:i.NEVER,[Od]:i.ALWAYS,[Id]:i.LESS,[Zh]:i.LEQUAL,[Dd]:i.EQUAL,[Bd]:i.GEQUAL,[Ud]:i.GREATER,[Nd]:i.NOTEQUAL};function Lt(P,y){if(y.type===di&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ni||y.magFilter===za||y.magFilter===Eo||y.magFilter===Xi||y.minFilter===ni||y.minFilter===za||y.minFilter===Eo||y.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ht[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ht[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ht[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ct[y.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ct[y.minFilter]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jn||y.minFilter!==Eo&&y.minFilter!==Xi||y.type===di&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Me(P,y){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",C));const nt=y.source;let ot=d.get(nt);ot===void 0&&(ot={},d.set(nt,ot));const tt=F(y);if(tt!==P.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ot[tt].usedTimes++;const kt=ot[P.__cacheKey];kt!==void 0&&(ot[P.__cacheKey].usedTimes--,kt.usedTimes===0&&w(y)),P.__cacheKey=tt,P.__webglTexture=ot[tt].texture}return X}function Q(P,y,X){let nt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=i.TEXTURE_3D);const ot=Me(P,y),tt=y.source;e.bindTexture(nt,P.__webglTexture,i.TEXTURE0+X);const kt=n.get(tt);if(tt.version!==kt.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);const yt=be.getPrimaries(be.workingColorSpace),Pt=y.colorSpace===Ci?null:be.getPrimaries(y.colorSpace),de=y.colorSpace===Ci||yt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let ft=v(y.image,!1,s.maxTextureSize);ft=Te(y,ft);const wt=o.convert(y.format,y.colorSpace),Vt=o.convert(y.type);let Wt=T(y.internalFormat,wt,Vt,y.colorSpace,y.isVideoTexture);Lt(nt,y);let Et;const oe=y.mipmaps,te=y.isVideoTexture!==!0,we=kt.__version===void 0||ot===!0,z=tt.dataReady,ut=L(y,ft);if(y.isDepthTexture)Wt=x(y.format===Cs,y.type),we&&(te?e.texStorage2D(i.TEXTURE_2D,1,Wt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ft.width,ft.height,0,wt,Vt,null));else if(y.isDataTexture)if(oe.length>0){te&&we&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,oe[0].width,oe[0].height);for(let J=0,et=oe.length;J<et;J++)Et=oe[J],te?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,wt,Vt,Et.data):e.texImage2D(i.TEXTURE_2D,J,Wt,Et.width,Et.height,0,wt,Vt,Et.data);y.generateMipmaps=!1}else te?(we&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,ft.width,ft.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,wt,Vt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ft.width,ft.height,0,wt,Vt,ft.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){te&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,oe[0].width,oe[0].height,ft.depth);for(let J=0,et=oe.length;J<et;J++)if(Et=oe[J],y.format!==Zn)if(wt!==null)if(te){if(z)if(y.layerUpdates.size>0){const At=zc(Et.width,Et.height,y.format,y.type);for(const St of y.layerUpdates){const ee=Et.data.subarray(St*At/Et.data.BYTES_PER_ELEMENT,(St+1)*At/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,St,Et.width,Et.height,1,wt,ee)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ft.depth,wt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Wt,Et.width,Et.height,ft.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ft.depth,wt,Vt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Wt,Et.width,Et.height,ft.depth,0,wt,Vt,Et.data)}else{te&&we&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,oe[0].width,oe[0].height);for(let J=0,et=oe.length;J<et;J++)Et=oe[J],y.format!==Zn?wt!==null?te?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Wt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,wt,Vt,Et.data):e.texImage2D(i.TEXTURE_2D,J,Wt,Et.width,Et.height,0,wt,Vt,Et.data)}else if(y.isDataArrayTexture)if(te){if(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,ft.width,ft.height,ft.depth),z)if(y.layerUpdates.size>0){const J=zc(ft.width,ft.height,y.format,y.type);for(const et of y.layerUpdates){const At=ft.data.subarray(et*J/ft.data.BYTES_PER_ELEMENT,(et+1)*J/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,wt,Vt,At)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,wt,Vt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ft.width,ft.height,ft.depth,0,wt,Vt,ft.data);else if(y.isData3DTexture)te?(we&&e.texStorage3D(i.TEXTURE_3D,ut,Wt,ft.width,ft.height,ft.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,wt,Vt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ft.width,ft.height,ft.depth,0,wt,Vt,ft.data);else if(y.isFramebufferTexture){if(we)if(te)e.texStorage2D(i.TEXTURE_2D,ut,Wt,ft.width,ft.height);else{let J=ft.width,et=ft.height;for(let At=0;At<ut;At++)e.texImage2D(i.TEXTURE_2D,At,Wt,J,et,0,wt,Vt,null),J>>=1,et>>=1}}else if(oe.length>0){if(te&&we){const J=Nt(oe[0]);e.texStorage2D(i.TEXTURE_2D,ut,Wt,J.width,J.height)}for(let J=0,et=oe.length;J<et;J++)Et=oe[J],te?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,wt,Vt,Et):e.texImage2D(i.TEXTURE_2D,J,Wt,wt,Vt,Et);y.generateMipmaps=!1}else if(te){if(we){const J=Nt(ft);e.texStorage2D(i.TEXTURE_2D,ut,Wt,J.width,J.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Vt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Wt,wt,Vt,ft);m(y)&&p(nt),kt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function mt(P,y,X){if(y.image.length!==6)return;const nt=Me(P,y),ot=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const tt=n.get(ot);if(ot.version!==tt.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);const kt=be.getPrimaries(be.workingColorSpace),yt=y.colorSpace===Ci?null:be.getPrimaries(y.colorSpace),Pt=y.colorSpace===Ci||kt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const de=y.isCompressedTexture||y.image[0].isCompressedTexture,ft=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!de&&!ft?wt[et]=v(y.image[et],!0,s.maxCubemapSize):wt[et]=ft?y.image[et].image:y.image[et],wt[et]=Te(y,wt[et]);const Vt=wt[0],Wt=o.convert(y.format,y.colorSpace),Et=o.convert(y.type),oe=T(y.internalFormat,Wt,Et,y.colorSpace),te=y.isVideoTexture!==!0,we=tt.__version===void 0||nt===!0,z=ot.dataReady;let ut=L(y,Vt);Lt(i.TEXTURE_CUBE_MAP,y);let J;if(de){te&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,oe,Vt.width,Vt.height);for(let et=0;et<6;et++){J=wt[et].mipmaps;for(let At=0;At<J.length;At++){const St=J[At];y.format!==Zn?Wt!==null?te?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,St.width,St.height,Wt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,oe,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,St.width,St.height,Wt,Et,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,oe,St.width,St.height,0,Wt,Et,St.data)}}}else{if(J=y.mipmaps,te&&we){J.length>0&&ut++;const et=Nt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,oe,et.width,et.height)}for(let et=0;et<6;et++)if(ft){te?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Wt,Et,wt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,oe,wt[et].width,wt[et].height,0,Wt,Et,wt[et].data);for(let At=0;At<J.length;At++){const ee=J[At].image[et].image;te?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,ee.width,ee.height,Wt,Et,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,oe,ee.width,ee.height,0,Wt,Et,ee.data)}}else{te?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Wt,Et,wt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,oe,Wt,Et,wt[et]);for(let At=0;At<J.length;At++){const St=J[At];te?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,Wt,Et,St.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,oe,Wt,Et,St.image[et])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),tt.__version=ot.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Dt(P,y,X,nt,ot,tt){const kt=o.convert(X.format,X.colorSpace),yt=o.convert(X.type),Pt=T(X.internalFormat,kt,yt,X.colorSpace),de=n.get(y),ft=n.get(X);if(ft.__renderTarget=y,!de.__hasExternalTextures){const wt=Math.max(1,y.width>>tt),Vt=Math.max(1,y.height>>tt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Pt,wt,Vt,y.depth,0,kt,yt,null):e.texImage2D(ot,tt,Pt,wt,Vt,0,kt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),re(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ot,ft.__webglTexture,0,se(y)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ot,ft.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,y,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){const nt=y.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,tt=x(y.stencilBuffer,ot),kt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=se(y);re(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,tt,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,P)}else{const nt=y.textures;for(let ot=0;ot<nt.length;ot++){const tt=nt[ot],kt=o.convert(tt.format,tt.colorSpace),yt=o.convert(tt.type),Pt=T(tt.internalFormat,kt,yt,tt.colorSpace),de=se(y);X&&re(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Pt,y.width,y.height):re(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(P,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(y.depthTexture);nt.__renderTarget=y,(!nt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const ot=nt.__webglTexture,tt=se(y);if(y.depthTexture.format===ys)re(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(y.depthTexture.format===Cs)re(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function me(P){const y=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const nt=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){const ot=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),y.__depthDisposeCallback=ot}y.__boundDepthTexture=nt}if(P.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");qt(y.__webglFramebuffer,P)}else if(X){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=i.createRenderbuffer(),xt(y.__webglDepthbuffer[nt],P,!1);else{const ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),xt(y.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(P,y,X){const nt=n.get(P);y!==void 0&&Dt(nt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&me(P)}function De(P){const y=P.texture,X=n.get(P),nt=n.get(y);P.addEventListener("dispose",R);const ot=P.textures,tt=P.isWebGLCubeRenderTarget===!0,kt=ot.length>1;if(kt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=y.version,a.memory.textures++),tt){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let Pt=0;Pt<y.mipmaps.length;Pt++)X.__webglFramebuffer[yt][Pt]=i.createFramebuffer()}else X.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<y.mipmaps.length;yt++)X.__webglFramebuffer[yt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(kt)for(let yt=0,Pt=ot.length;yt<Pt;yt++){const de=n.get(ot[yt]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&re(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<ot.length;yt++){const Pt=ot[yt];X.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);const de=o.convert(Pt.format,Pt.colorSpace),ft=o.convert(Pt.type),wt=T(Pt.internalFormat,de,ft,Pt.colorSpace,P.isXRRenderTarget===!0),Vt=se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,wt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,y);for(let yt=0;yt<6;yt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)Dt(X.__webglFramebuffer[yt][Pt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt);else Dt(X.__webglFramebuffer[yt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let yt=0,Pt=ot.length;yt<Pt;yt++){const de=ot[yt],ft=n.get(de);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),Lt(i.TEXTURE_2D,de),Dt(X.__webglFramebuffer,P,de,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(de)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),Lt(yt,y),y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)Dt(X.__webglFramebuffer[Pt],P,y,i.COLOR_ATTACHMENT0,yt,Pt);else Dt(X.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,yt,0);m(y)&&p(yt),e.unbindTexture()}P.depthBuffer&&me(P)}function Pe(P){const y=P.textures;for(let X=0,nt=y.length;X<nt;X++){const ot=y[X];if(m(ot)){const tt=_(P),kt=n.get(ot).__webglTexture;e.bindTexture(tt,kt),p(tt),e.unbindTexture()}}}const ae=[],O=[];function rn(P){if(P.samples>0){if(re(P)===!1){const y=P.textures,X=P.width,nt=P.height;let ot=i.COLOR_BUFFER_BIT;const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(P),yt=y.length>1;if(yt)for(let Pt=0;Pt<y.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Pt=0;Pt<y.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const de=n.get(y[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,X,nt,0,0,X,nt,ot,i.NEAREST),l===!0&&(ae.length=0,O.length=0,ae.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ae.push(tt),O.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Pt=0;Pt<y.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Pt]);const de=n.get(y[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function re(P){const y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ft(P){const y=a.render.frame;c.get(P)!==y&&(c.set(P,y),P.update())}function Te(P,y){const X=P.colorSpace,nt=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Ps&&X!==Ci&&(be.getTransfer(X)===Le?(nt!==Zn||ot!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=Z,this.rebindTextures=Jt,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=re}function L1(i,t){function e(n,s=Ci){let o;const a=be.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.BYTE;if(n===zh)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===Zn)return i.RGBA;if(n===Wh)return i.LUMINANCE;if(n===Xh)return i.LUMINANCE_ALPHA;if(n===ys)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(a===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ea)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ea)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ur||n===Nr||n===Br||n===Or)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ur)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Br)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Or)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fr||n===kr||n===zr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Fr||n===kr)return a===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===zr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gr||n===Hr||n===Vr||n===Wr||n===Xr||n===qr||n===Yr||n===$r||n===Kr||n===Zr||n===Jr||n===jr||n===Qr||n===tl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Gr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$r)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qr)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===el||n===nl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===oa)return a===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===il||n===sl||n===ol)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===oa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===il)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`;class U1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new gn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Sn({vertexShader:I1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N1 extends Us{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null;const v=new U1,m=e.getContextAttributes();let p=null,_=null;const T=[],x=[],L=new _t;let C=null;const R=new In;R.viewport=new Ie;const B=new In;B.viewport=new Ie;const w=[R,B],M=new np;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let mt=T[Q];return mt===void 0&&(mt=new ar,T[Q]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Q){let mt=T[Q];return mt===void 0&&(mt=new ar,T[Q]=mt),mt.getGripSpace()},this.getHand=function(Q){let mt=T[Q];return mt===void 0&&(mt=new ar,T[Q]=mt),mt.getHandSpace()};function k(Q){const mt=x.indexOf(Q.inputSource);if(mt===-1)return;const Dt=T[mt];Dt!==void 0&&(Dt.update(Q.inputSource,Q.frame,h||a),Dt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let Q=0;Q<T.length;Q++){const mt=x[Q];mt!==null&&(x[Q]=null,T[Q].disconnect(mt))}U=null,N=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,xt=null,qt=null;m.depth&&(qt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=m.stencil?Cs:ys,xt=m.stencil?As:$i);const me={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(me),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new jn(d.textureWidth,d.textureHeight,{format:Zn,type:xi,depthTexture:new cu(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new jn(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(r),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Q){for(let mt=0;mt<Q.removed.length;mt++){const Dt=Q.removed[mt],xt=x.indexOf(Dt);xt>=0&&(x[xt]=null,T[xt].disconnect(Dt))}for(let mt=0;mt<Q.added.length;mt++){const Dt=Q.added[mt];let xt=x.indexOf(Dt);if(xt===-1){for(let me=0;me<T.length;me++)if(me>=x.length){x.push(Dt),xt=me;break}else if(x[me]===null){x[me]=Dt,xt=me;break}if(xt===-1)break}const qt=T[xt];qt&&qt.connect(Dt)}}const W=new E,j=new E;function Z(Q,mt,Dt){W.setFromMatrixPosition(mt.matrixWorld),j.setFromMatrixPosition(Dt.matrixWorld);const xt=W.distanceTo(j),qt=mt.projectionMatrix.elements,me=Dt.projectionMatrix.elements,Jt=qt[14]/(qt[10]-1),De=qt[14]/(qt[10]+1),Pe=(qt[9]+1)/qt[5],ae=(qt[9]-1)/qt[5],O=(qt[8]-1)/qt[0],rn=(me[8]+1)/me[0],se=Jt*O,re=Jt*rn,Ft=xt/(-O+rn),Te=Ft*-O;if(mt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Te),Q.translateZ(Ft),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),qt[10]===-1)Q.projectionMatrix.copy(mt.projectionMatrix),Q.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const Nt=Jt+Ft,P=De+Ft,y=se-Te,X=re+(xt-Te),nt=Pe*De/P*Nt,ot=ae*De/P*Nt;Q.projectionMatrix.makePerspective(y,X,nt,ot,Nt,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ht(Q,mt){mt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(mt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let mt=Q.near,Dt=Q.far;v.texture!==null&&(v.depthNear>0&&(mt=v.depthNear),v.depthFar>0&&(Dt=v.depthFar)),M.near=B.near=R.near=mt,M.far=B.far=R.far=Dt,(U!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),U=M.near,N=M.far),R.layers.mask=Q.layers.mask|2,B.layers.mask=Q.layers.mask|4,M.layers.mask=R.layers.mask|B.layers.mask;const xt=Q.parent,qt=M.cameras;ht(M,xt);for(let me=0;me<qt.length;me++)ht(qt[me],xt);qt.length===2?Z(M,R,B):M.projectionMatrix.copy(R.projectionMatrix),Ct(Q,M,xt)};function Ct(Q,mt,Dt){Dt===null?Q.matrix.copy(mt.matrixWorld):(Q.matrix.copy(Dt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(mt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(mt.projectionMatrix),Q.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=so*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Ut=null;function Lt(Q,mt){if(c=mt.getViewerPose(h||a),g=mt,c!==null){const Dt=c.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let xt=!1;Dt.length!==M.cameras.length&&(M.cameras.length=0,xt=!0);for(let Jt=0;Jt<Dt.length;Jt++){const De=Dt[Jt];let Pe=null;if(f!==null)Pe=f.getViewport(De);else{const O=u.getViewSubImage(d,De);Pe=O.viewport,Jt===0&&(t.setRenderTargetTextures(_,O.colorTexture,d.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(_))}let ae=w[Jt];ae===void 0&&(ae=new In,ae.layers.enable(Jt),ae.viewport=new Ie,w[Jt]=ae),ae.matrix.fromArray(De.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(De.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Jt===0&&(M.matrix.copy(ae.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xt===!0&&M.cameras.push(ae)}const qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Jt=u.getDepthInformation(Dt[0]);Jt&&Jt.isValid&&Jt.texture&&v.init(t,Jt,s.renderState)}}for(let Dt=0;Dt<T.length;Dt++){const xt=x[Dt],qt=T[Dt];xt!==null&&qt!==void 0&&qt.update(xt,mt,h||a)}Ut&&Ut(Q,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}const Me=new gu;Me.setAnimationLoop(Lt),this.setAnimationLoop=function(Q){Ut=Q},this.dispose=function(){}}}const Fi=new ii,B1=new We;function O1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,T,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),c(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,_,T):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===An&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===An&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),T=_.envMap,x=_.envMapRotation;T&&(m.envMap.value=T,Fi.copy(x),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(Fi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){const x=T.program;n.uniformBlockBinding(_,x)}function h(_,T){let x=s[_.id];x===void 0&&(g(_),x=c(_),s[_.id]=x,_.addEventListener("dispose",m));const L=T.program;n.updateUBOMapping(_,L);const C=t.render.frame;o[_.id]!==C&&(d(_),o[_.id]=C)}function c(_){const T=u();_.__bindingPointIndex=T;const x=i.createBuffer(),L=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,x),x}function u(){for(let _=0;_<r;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const T=s[_.id],x=_.uniforms,L=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,R=x.length;C<R;C++){const B=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,M=B.length;w<M;w++){const U=B[w];if(f(U,C,w,L)===!0){const N=U.__offset,k=Array.isArray(U.value)?U.value:[U.value];let F=0;for(let q=0;q<k.length;q++){const W=k[q],j=v(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+F,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,T,x,L){const C=_.value,R=T+"_"+x;if(L[R]===void 0)return typeof C=="number"||typeof C=="boolean"?L[R]=C:L[R]=C.clone(),!0;{const B=L[R];if(typeof C=="number"||typeof C=="boolean"){if(B!==C)return L[R]=C,!0}else if(B.equals(C)===!1)return B.copy(C),!0}return!1}function g(_){const T=_.uniforms;let x=0;const L=16;for(let R=0,B=T.length;R<B;R++){const w=Array.isArray(T[R])?T[R]:[T[R]];for(let M=0,U=w.length;M<U;M++){const N=w[M],k=Array.isArray(N.value)?N.value:[N.value];for(let F=0,q=k.length;F<q;F++){const W=k[F],j=v(W),Z=x%L,ht=Z%j.boundary,Ct=Z+ht;x+=ht,Ct!==0&&L-Ct<j.storage&&(x+=L-Ct),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=j.storage}}}const C=x%L;return C>0&&(x+=L-C),_.__size=x,_.__cache={},this}function v(_){const T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function m(_){const T=_.target;T.removeEventListener("dispose",m);const x=a.indexOf(T.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete o[T.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},o={}}return{bind:l,update:h,dispose:p}}class k1{constructor(t={}){const{canvas:e=tf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=Pi,this.toneMappingExposure=1;const x=this;let L=!1,C=0,R=0,B=null,w=-1,M=null;const U=new Ie,N=new Ie;let k=null;const F=new ie(0);let q=0,W=e.width,j=e.height,Z=1,ht=null,Ct=null;const Ut=new Ie(0,0,W,j),Lt=new Ie(0,0,W,j);let Me=!1;const Q=new bl;let mt=!1,Dt=!1;this.transmissionResolutionScale=1;const xt=new We,qt=new We,me=new E,Jt=new Ie,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function ae(){return B===null?Z:1}let O=n;function rn(b,H){return e.getContext(b,H)}try{const b={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){const H="webgl2";if(O=rn(H,b),O===null)throw rn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let se,re,Ft,Te,Nt,P,y,X,nt,ot,tt,kt,yt,Pt,de,ft,wt,Vt,Wt,Et,oe,te,we,z;function ut(){se=new Km(O),se.init(),te=new L1(O,se),re=new Hm(O,se,t,te),Ft=new P1(O,se),re.reverseDepthBuffer&&d&&Ft.buffers.depth.setReversed(!0),Te=new jm(O),Nt=new g1,P=new R1(O,se,Ft,Nt,re,te,Te),y=new Wm(x),X=new $m(x),nt=new sp(O),we=new zm(O,nt),ot=new Zm(O,nt,Te,we),tt=new tg(O,ot,nt,Te),Wt=new Qm(O,re,P),ft=new Vm(Nt),kt=new m1(x,y,X,se,re,we,ft),yt=new O1(x,Nt),Pt=new _1,de=new T1(se),Vt=new km(x,y,X,Ft,tt,f,l),wt=new A1(x,tt,re),z=new F1(O,Te,re,Ft),Et=new Gm(O,se,Te),oe=new Jm(O,se,Te),Te.programs=kt.programs,x.capabilities=re,x.extensions=se,x.properties=Nt,x.renderLists=Pt,x.shadowMap=wt,x.state=Ft,x.info=Te}ut();const J=new N1(x,O);this.xr=J,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(b){b!==void 0&&(Z=b,this.setSize(W,j,!1))},this.getSize=function(b){return b.set(W,j)},this.setSize=function(b,H,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,j=H,e.width=Math.floor(b*Z),e.height=Math.floor(H*Z),Y===!0&&(e.style.width=b+"px",e.style.height=H+"px"),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(W*Z,j*Z).floor()},this.setDrawingBufferSize=function(b,H,Y){W=b,j=H,Z=Y,e.width=Math.floor(b*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(Ut)},this.setViewport=function(b,H,Y,$){b.isVector4?Ut.set(b.x,b.y,b.z,b.w):Ut.set(b,H,Y,$),Ft.viewport(U.copy(Ut).multiplyScalar(Z).round())},this.getScissor=function(b){return b.copy(Lt)},this.setScissor=function(b,H,Y,$){b.isVector4?Lt.set(b.x,b.y,b.z,b.w):Lt.set(b,H,Y,$),Ft.scissor(N.copy(Lt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){Ft.setScissorTest(Me=b)},this.setOpaqueSort=function(b){ht=b},this.setTransparentSort=function(b){Ct=b},this.getClearColor=function(b){return b.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,Y=!0){let $=0;if(b){let V=!1;if(B!==null){const st=B.texture.format;V=st===xl||st===_l||st===vl}if(V){const st=B.texture.type,bt=st===xi||st===$i||st===io||st===As||st===ml||st===gl,Rt=Vt.getClearColor(),It=Vt.getClearAlpha(),Qt=Rt.r,ne=Rt.g,Xt=Rt.b;bt?(g[0]=Qt,g[1]=ne,g[2]=Xt,g[3]=It,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Qt,v[1]=ne,v[2]=Xt,v[3]=It,O.clearBufferiv(O.COLOR,0,v))}else $|=O.COLOR_BUFFER_BIT}H&&($|=O.DEPTH_BUFFER_BIT),Y&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Vt.dispose(),Pt.dispose(),de.dispose(),Nt.dispose(),y.dispose(),X.dispose(),tt.dispose(),we.dispose(),z.dispose(),kt.dispose(),J.dispose(),J.removeEventListener("sessionstart",fe),J.removeEventListener("sessionend",Re),ce.stop()};function et(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const b=Te.autoReset,H=wt.enabled,Y=wt.autoUpdate,$=wt.needsUpdate,V=wt.type;ut(),Te.autoReset=b,wt.enabled=H,wt.autoUpdate=Y,wt.needsUpdate=$,wt.type=V}function St(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ee(b){const H=b.target;H.removeEventListener("dispose",ee),Ue(H)}function Ue(b){$e(b),Nt.remove(b)}function $e(b){const H=Nt.get(b).programs;H!==void 0&&(H.forEach(function(Y){kt.releaseProgram(Y)}),b.isShaderMaterial&&kt.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,Y,$,V,st){H===null&&(H=De);const bt=V.isMesh&&V.matrixWorld.determinant()<0,Rt=Ma(b,H,Y,$,V);Ft.setMaterial($,bt);let It=Y.index,Qt=1;if($.wireframe===!0){if(It=ot.getWireframeAttribute(Y),It===void 0)return;Qt=2}const ne=Y.drawRange,Xt=Y.attributes.position;let ve=ne.start*Qt,Se=(ne.start+ne.count)*Qt;st!==null&&(ve=Math.max(ve,st.start*Qt),Se=Math.min(Se,(st.start+st.count)*Qt)),It!==null?(ve=Math.max(ve,0),Se=Math.min(Se,It.count)):Xt!=null&&(ve=Math.max(ve,0),Se=Math.min(Se,Xt.count));const Xe=Se-ve;if(Xe<0||Xe===1/0)return;we.setup(V,$,Rt,Y,It);let Fe,_e=Et;if(It!==null&&(Fe=nt.get(It),_e=oe,_e.setIndex(Fe)),V.isMesh)$.wireframe===!0?(Ft.setLineWidth($.wireframeLinewidth*ae()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if(V.isLine){let Yt=$.linewidth;Yt===void 0&&(Yt=1),Ft.setLineWidth(Yt*ae()),V.isLineSegments?_e.setMode(O.LINES):V.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else V.isPoints?_e.setMode(O.POINTS):V.isSprite&&_e.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))_e.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Yt=V._multiDrawStarts,Je=V._multiDrawCounts,Ee=V._multiDrawCount,Pn=It?nt.get(It).bytesPerElement:1,Qn=Nt.get($).currentProgram.getUniforms();for(let ln=0;ln<Ee;ln++)Qn.setValue(O,"_gl_DrawID",ln),_e.render(Yt[ln]/Pn,Je[ln])}else if(V.isInstancedMesh)_e.renderInstances(ve,Xe,V.count);else if(Y.isInstancedBufferGeometry){const Yt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Je=Math.min(Y.instanceCount,Yt);_e.renderInstances(ve,Xe,Je)}else _e.render(ve,Xe)};function dt(b,H,Y){b.transparent===!0&&b.side===on&&b.forceSinglePass===!1?(b.side=An,b.needsUpdate=!0,Tn(b,H,Y),b.side=Ri,b.needsUpdate=!0,Tn(b,H,Y),b.side=on):Tn(b,H,Y)}this.compile=function(b,H,Y=null){Y===null&&(Y=b),p=de.get(Y),p.init(H),T.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),b!==Y&&b.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const $=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const st=V.material;if(st)if(Array.isArray(st))for(let bt=0;bt<st.length;bt++){const Rt=st[bt];dt(Rt,Y,V),$.add(Rt)}else dt(st,Y,V),$.add(st)}),p=T.pop(),$},this.compileAsync=function(b,H,Y=null){const $=this.compile(b,H,Y);return new Promise(V=>{function st(){if($.forEach(function(bt){Nt.get(bt).currentProgram.isReady()&&$.delete(bt)}),$.size===0){V(b);return}setTimeout(st,10)}se.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Mt=null;function Zt(b){Mt&&Mt(b)}function fe(){ce.stop()}function Re(){ce.start()}const ce=new gu;ce.setAnimationLoop(Zt),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(b){Mt=b,J.setAnimationLoop(b),b===null?ce.stop():ce.start()},J.addEventListener("sessionstart",fe),J.addEventListener("sessionend",Re),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,H,B),p=de.get(b,T.length),p.init(H),T.push(p),qt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(qt),Dt=this.localClippingEnabled,mt=ft.init(this.clippingPlanes,Dt),m=Pt.get(b,_.length),m.init(),_.push(m),J.enabled===!0&&J.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&Oe(st,H,-1/0,x.sortObjects)}Oe(b,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ht,Ct),Pe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Pe&&Vt.addToRenderList(m,b),this.info.render.frame++,mt===!0&&ft.beginShadows();const Y=p.state.shadowsArray;wt.render(Y,b,H),mt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){const st=H.cameras;if(V.length>0)for(let bt=0,Rt=st.length;bt<Rt;bt++){const It=st[bt];Cn($,V,b,It)}Pe&&Vt.render(b);for(let bt=0,Rt=st.length;bt<Rt;bt++){const It=st[bt];bn(m,b,It,It.viewport)}}else V.length>0&&Cn($,V,b,H),Pe&&Vt.render(b),bn(m,b,H);B!==null&&R===0&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),b.isScene===!0&&b.onAfterRender(x,b,H),we.resetDefaultState(),w=-1,M=null,T.pop(),T.length>0?(p=T[T.length-1],mt===!0&&ft.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Oe(b,H,Y,$){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){$&&Jt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(qt);const bt=tt.update(b),Rt=b.material;Rt.visible&&m.push(b,bt,Rt,Y,Jt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Q.intersectsObject(b))){const bt=tt.update(b),Rt=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Jt.copy(b.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Jt.copy(bt.boundingSphere.center)),Jt.applyMatrix4(b.matrixWorld).applyMatrix4(qt)),Array.isArray(Rt)){const It=bt.groups;for(let Qt=0,ne=It.length;Qt<ne;Qt++){const Xt=It[Qt],ve=Rt[Xt.materialIndex];ve&&ve.visible&&m.push(b,bt,ve,Y,Jt.z,Xt)}}else Rt.visible&&m.push(b,bt,Rt,Y,Jt.z,null)}}const st=b.children;for(let bt=0,Rt=st.length;bt<Rt;bt++)Oe(st[bt],H,Y,$)}function bn(b,H,Y,$){const V=b.opaque,st=b.transmissive,bt=b.transparent;p.setupLightsView(Y),mt===!0&&ft.setGlobalState(x.clippingPlanes,Y),$&&Ft.viewport(U.copy($)),V.length>0&&vn(V,H,Y),st.length>0&&vn(st,H,Y),bt.length>0&&vn(bt,H,Y),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Cn(b,H,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new jn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?mi:xi,minFilter:Xi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const st=p.state.transmissionRenderTarget[$.id],bt=$.viewport||U;st.setSize(bt.z*x.transmissionResolutionScale,bt.w*x.transmissionResolutionScale);const Rt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(F),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Pe&&Vt.render(Y);const It=x.toneMapping;x.toneMapping=Pi;const Qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),mt===!0&&ft.setGlobalState(x.clippingPlanes,$),vn(b,Y,$),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),se.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Xt=0,ve=H.length;Xt<ve;Xt++){const Se=H[Xt],Xe=Se.object,Fe=Se.geometry,_e=Se.material,Yt=Se.group;if(_e.side===on&&Xe.layers.test($.layers)){const Je=_e.side;_e.side=An,_e.needsUpdate=!0,Un(Xe,Y,$,Fe,_e,Yt),_e.side=Je,_e.needsUpdate=!0,ne=!0}}ne===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}x.setRenderTarget(Rt),x.setClearColor(F,q),Qt!==void 0&&($.viewport=Qt),x.toneMapping=It}function vn(b,H,Y){const $=H.isScene===!0?H.overrideMaterial:null;for(let V=0,st=b.length;V<st;V++){const bt=b[V],Rt=bt.object,It=bt.geometry,Qt=$===null?bt.material:$,ne=bt.group;Rt.layers.test(Y.layers)&&Un(Rt,H,Y,It,Qt,ne)}}function Un(b,H,Y,$,V,st){b.onBeforeRender(x,H,Y,$,V,st),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(x,H,Y,$,b,st),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=An,V.needsUpdate=!0,x.renderBufferDirect(Y,H,$,V,b,st),V.side=Ri,V.needsUpdate=!0,x.renderBufferDirect(Y,H,$,V,b,st),V.side=on):x.renderBufferDirect(Y,H,$,V,b,st),b.onAfterRender(x,H,Y,$,V,st)}function Tn(b,H,Y){H.isScene!==!0&&(H=De);const $=Nt.get(b),V=p.state.lights,st=p.state.shadowsArray,bt=V.state.version,Rt=kt.getParameters(b,V.state,st,H,Y),It=kt.getProgramCacheKey(Rt);let Qt=$.programs;$.environment=b.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(b.isMeshStandardMaterial?X:y).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Qt===void 0&&(b.addEventListener("dispose",ee),Qt=new Map,$.programs=Qt);let ne=Qt.get(It);if(ne!==void 0){if($.currentProgram===ne&&$.lightsStateVersion===bt)return xo(b,Rt),ne}else Rt.uniforms=kt.getUniforms(b),b.onBeforeCompile(Rt,x),ne=kt.acquireProgram(Rt,It),Qt.set(It,ne),$.uniforms=Rt.uniforms;const Xt=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xt.clippingPlanes=ft.uniform),xo(b,Rt),$.needsLights=yo(b),$.lightsStateVersion=bt,$.needsLights&&(Xt.ambientLightColor.value=V.state.ambient,Xt.lightProbe.value=V.state.probe,Xt.directionalLights.value=V.state.directional,Xt.directionalLightShadows.value=V.state.directionalShadow,Xt.spotLights.value=V.state.spot,Xt.spotLightShadows.value=V.state.spotShadow,Xt.rectAreaLights.value=V.state.rectArea,Xt.ltc_1.value=V.state.rectAreaLTC1,Xt.ltc_2.value=V.state.rectAreaLTC2,Xt.pointLights.value=V.state.point,Xt.pointLightShadows.value=V.state.pointShadow,Xt.hemisphereLights.value=V.state.hemi,Xt.directionalShadowMap.value=V.state.directionalShadowMap,Xt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xt.spotShadowMap.value=V.state.spotShadowMap,Xt.spotLightMatrix.value=V.state.spotLightMatrix,Xt.spotLightMap.value=V.state.spotLightMap,Xt.pointShadowMap.value=V.state.pointShadowMap,Xt.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=ne,$.uniformsList=null,ne}function _o(b){if(b.uniformsList===null){const H=b.currentProgram.getUniforms();b.uniformsList=aa.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function xo(b,H){const Y=Nt.get(b);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Ma(b,H,Y,$,V){H.isScene!==!0&&(H=De),P.resetTextureUnits();const st=H.fog,bt=$.isMeshStandardMaterial?H.environment:null,Rt=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ps,It=($.isMeshStandardMaterial?X:y).get($.envMap||bt),Qt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ne=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!Y.morphAttributes.position,ve=!!Y.morphAttributes.normal,Se=!!Y.morphAttributes.color;let Xe=Pi;$.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Xe=x.toneMapping);const Fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_e=Fe!==void 0?Fe.length:0,Yt=Nt.get($),Je=p.state.lights;if(mt===!0&&(Dt===!0||b!==M)){const nn=b===M&&$.id===w;ft.setState($,b,nn)}let Ee=!1;$.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Je.state.version||Yt.outputColorSpace!==Rt||V.isBatchedMesh&&Yt.batching===!1||!V.isBatchedMesh&&Yt.batching===!0||V.isBatchedMesh&&Yt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Yt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Yt.instancing===!1||!V.isInstancedMesh&&Yt.instancing===!0||V.isSkinnedMesh&&Yt.skinning===!1||!V.isSkinnedMesh&&Yt.skinning===!0||V.isInstancedMesh&&Yt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Yt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Yt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Yt.instancingMorph===!1&&V.morphTexture!==null||Yt.envMap!==It||$.fog===!0&&Yt.fog!==st||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ft.numPlanes||Yt.numIntersection!==ft.numIntersection)||Yt.vertexAlphas!==Qt||Yt.vertexTangents!==ne||Yt.morphTargets!==Xt||Yt.morphNormals!==ve||Yt.morphColors!==Se||Yt.toneMapping!==Xe||Yt.morphTargetsCount!==_e)&&(Ee=!0):(Ee=!0,Yt.__version=$.version);let Pn=Yt.currentProgram;Ee===!0&&(Pn=Tn($,H,V));let Qn=!1,ln=!1,Mi=!1;const Ne=Pn.getUniforms(),_n=Yt.uniforms;if(Ft.useProgram(Pn.program)&&(Qn=!0,ln=!0,Mi=!0),$.id!==w&&(w=$.id,ln=!0),Qn||M!==b){Ft.buffers.depth.getReversed()?(xt.copy(b.projectionMatrix),nf(xt),sf(xt),Ne.setValue(O,"projectionMatrix",xt)):Ne.setValue(O,"projectionMatrix",b.projectionMatrix),Ne.setValue(O,"viewMatrix",b.matrixWorldInverse);const un=Ne.map.cameraPosition;un!==void 0&&un.setValue(O,me.setFromMatrixPosition(b.matrixWorld)),re.logarithmicDepthBuffer&&Ne.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ne.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,ln=!0,Mi=!0)}if(V.isSkinnedMesh){Ne.setOptional(O,V,"bindMatrix"),Ne.setOptional(O,V,"bindMatrixInverse");const nn=V.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ne.setValue(O,"boneTexture",nn.boneTexture,P))}V.isBatchedMesh&&(Ne.setOptional(O,V,"batchingTexture"),Ne.setValue(O,"batchingTexture",V._matricesTexture,P),Ne.setOptional(O,V,"batchingIdTexture"),Ne.setValue(O,"batchingIdTexture",V._indirectTexture,P),Ne.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Ne.setValue(O,"batchingColorTexture",V._colorsTexture,P));const xn=Y.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Wt.update(V,Y,Pn),(ln||Yt.receiveShadow!==V.receiveShadow)&&(Yt.receiveShadow=V.receiveShadow,Ne.setValue(O,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(_n.envMap.value=It,_n.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(_n.envMapIntensity.value=H.environmentIntensity),ln&&(Ne.setValue(O,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&Sa(_n,Mi),st&&$.fog===!0&&yt.refreshFogUniforms(_n,st),yt.refreshMaterialUniforms(_n,$,Z,j,p.state.transmissionRenderTarget[b.id]),aa.upload(O,_o(Yt),_n,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(aa.upload(O,_o(Yt),_n,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ne.setValue(O,"center",V.center),Ne.setValue(O,"modelViewMatrix",V.modelViewMatrix),Ne.setValue(O,"normalMatrix",V.normalMatrix),Ne.setValue(O,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const nn=$.uniformsGroups;for(let un=0,zs=nn.length;un<zs;un++){const wn=nn[un];z.update(wn,Pn),z.bind(wn,Pn)}}return Pn}function Sa(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function yo(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,H,Y){Nt.get(b.texture).__webglTexture=H,Nt.get(b.depthTexture).__webglTexture=Y;const $=Nt.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,H){const Y=Nt.get(b);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const ba=O.createFramebuffer();this.setRenderTarget=function(b,H=0,Y=0){B=b,C=H,R=Y;let $=!0,V=null,st=!1,bt=!1;if(b){const It=Nt.get(b);if(It.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)P.setupRenderTarget(b);else if(It.__hasExternalTextures)P.rebindTextures(b,Nt.get(b.texture).__webglTexture,Nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Xt=b.depthTexture;if(It.__boundDepthTexture!==Xt){if(Xt!==null&&Nt.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(b)}}const Qt=b.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(bt=!0);const ne=Nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ne[H])?V=ne[H][Y]:V=ne[H],st=!0):b.samples>0&&P.useMultisampledRTT(b)===!1?V=Nt.get(b).__webglMultisampledFramebuffer:Array.isArray(ne)?V=ne[Y]:V=ne,U.copy(b.viewport),N.copy(b.scissor),k=b.scissorTest}else U.copy(Ut).multiplyScalar(Z).floor(),N.copy(Lt).multiplyScalar(Z).floor(),k=Me;if(Y!==0&&(V=ba),Ft.bindFramebuffer(O.FRAMEBUFFER,V)&&$&&Ft.drawBuffers(b,V),Ft.viewport(U),Ft.scissor(N),Ft.setScissorTest(k),st){const It=Nt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,Y)}else if(bt){const It=Nt.get(b.texture),Qt=H;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.__webglTexture,Y,Qt)}else if(b!==null&&Y!==0){const It=Nt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(b,H,Y,$,V,st,bt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){Ft.bindFramebuffer(O.FRAMEBUFFER,Rt);try{const It=b.texture,Qt=It.format,ne=It.type;if(!re.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-$&&Y>=0&&Y<=b.height-V&&O.readPixels(H,Y,$,V,te.convert(Qt),te.convert(ne),st)}finally{const It=B!==null?Nt.get(B).__webglFramebuffer:null;Ft.bindFramebuffer(O.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(b,H,Y,$,V,st,bt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Rt=Rt[bt]),Rt){const It=b.texture,Qt=It.format,ne=It.type;if(!re.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=b.width-$&&Y>=0&&Y<=b.height-V){Ft.bindFramebuffer(O.FRAMEBUFFER,Rt);const Xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.bufferData(O.PIXEL_PACK_BUFFER,st.byteLength,O.STREAM_READ),O.readPixels(H,Y,$,V,te.convert(Qt),te.convert(ne),0);const ve=B!==null?Nt.get(B).__webglFramebuffer:null;Ft.bindFramebuffer(O.FRAMEBUFFER,ve);const Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ef(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,st),O.deleteBuffer(Xt),O.deleteSync(Se),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,H=null,Y=0){b.isTexture!==!0&&(ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1]);const $=Math.pow(2,-Y),V=Math.floor(b.image.width*$),st=Math.floor(b.image.height*$),bt=H!==null?H.x:0,Rt=H!==null?H.y:0;P.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,bt,Rt,V,st),Ft.unbindTexture()};const Ta=O.createFramebuffer(),wa=O.createFramebuffer();this.copyTextureToTexture=function(b,H,Y=null,$=null,V=0,st=null){b.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],H=arguments[2],st=arguments[3]||0,Y=null),st===null&&(V!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=V,V=0):st=0);let bt,Rt,It,Qt,ne,Xt,ve,Se,Xe;const Fe=b.isCompressedTexture?b.mipmaps[st]:b.image;if(Y!==null)bt=Y.max.x-Y.min.x,Rt=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,Qt=Y.min.x,ne=Y.min.y,Xt=Y.isBox3?Y.min.z:0;else{const xn=Math.pow(2,-V);bt=Math.floor(Fe.width*xn),Rt=Math.floor(Fe.height*xn),b.isDataArrayTexture?It=Fe.depth:b.isData3DTexture?It=Math.floor(Fe.depth*xn):It=1,Qt=0,ne=0,Xt=0}$!==null?(ve=$.x,Se=$.y,Xe=$.z):(ve=0,Se=0,Xe=0);const _e=te.convert(H.format),Yt=te.convert(H.type);let Je;H.isData3DTexture?(P.setTexture3D(H,0),Je=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Je=O.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Je=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);const Ee=O.getParameter(O.UNPACK_ROW_LENGTH),Pn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Qn=O.getParameter(O.UNPACK_SKIP_PIXELS),ln=O.getParameter(O.UNPACK_SKIP_ROWS),Mi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Fe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Fe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const Ne=b.isDataArrayTexture||b.isData3DTexture,_n=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){const xn=Nt.get(b),nn=Nt.get(H),un=Nt.get(xn.__renderTarget),zs=Nt.get(nn.__renderTarget);Ft.bindFramebuffer(O.READ_FRAMEBUFFER,un.__webglFramebuffer),Ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let wn=0;wn<It;wn++)Ne&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(b).__webglTexture,V,Xt+wn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(H).__webglTexture,st,Xe+wn)),O.blitFramebuffer(Qt,ne,bt,Rt,ve,Se,bt,Rt,O.DEPTH_BUFFER_BIT,O.NEAREST);Ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Nt.has(b)){const xn=Nt.get(b),nn=Nt.get(H);Ft.bindFramebuffer(O.READ_FRAMEBUFFER,Ta),Ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,wa);for(let un=0;un<It;un++)Ne?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xn.__webglTexture,V,Xt+un):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xn.__webglTexture,V),_n?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,st,Xe+un):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,st),V!==0?O.blitFramebuffer(Qt,ne,bt,Rt,ve,Se,bt,Rt,O.COLOR_BUFFER_BIT,O.NEAREST):_n?O.copyTexSubImage3D(Je,st,ve,Se,Xe+un,Qt,ne,bt,Rt):O.copyTexSubImage2D(Je,st,ve,Se,Qt,ne,bt,Rt);Ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _n?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Je,st,ve,Se,Xe,bt,Rt,It,_e,Yt,Fe.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Je,st,ve,Se,Xe,bt,Rt,It,_e,Fe.data):O.texSubImage3D(Je,st,ve,Se,Xe,bt,Rt,It,_e,Yt,Fe):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,st,ve,Se,bt,Rt,_e,Yt,Fe.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,st,ve,Se,Fe.width,Fe.height,_e,Fe.data):O.texSubImage2D(O.TEXTURE_2D,st,ve,Se,bt,Rt,_e,Yt,Fe);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ee),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Qn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ln),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Mi),st===0&&H.generateMipmaps&&O.generateMipmap(Je),Ft.unbindTexture()},this.copyTextureToTexture3D=function(b,H,Y=null,$=null,V=0){return b.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,b=arguments[2],H=arguments[3],V=arguments[4]||0),ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,H,Y,$,V)},this.initRenderTarget=function(b){Nt.get(b).__webglFramebuffer===void 0&&P.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?P.setTextureCube(b,0):b.isData3DTexture?P.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?P.setTexture2DArray(b,0):P.setTexture2D(b,0),Ft.unbindTexture()},this.resetState=function(){C=0,R=0,B=null,Ft.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}const Mu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const z1=new Rl(-1,1,1,-1,0,1);class G1 extends hn{constructor(){super(),this.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ae([0,2,0,0,2,0],2))}}const H1=new G1;class Il{constructor(t){this._mesh=new D(H1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,z1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class V1 extends Fs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Sn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ao.clone(t.uniforms),this.material=new Sn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Il(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hh extends Fs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class W1 extends Fs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class X1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new V1(Mu),this.copyPass.material.blending=pi,this.clock=new mu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}hh!==void 0&&(a instanceof hh?n=!0:a instanceof W1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class q1 extends Fs{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ie}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Y1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Is extends Fs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new jn(o,a,{type:mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new jn(o,a,{type:mi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new jn(o,a,{type:mi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=Y1;this.highPassUniforms=ao.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Sn({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new _t(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Mu;this.copyUniforms=ao.clone(c.uniforms),this.blendMaterial=new Sn({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ie,this.oldClearAlpha=1,this.basic=new He,this.fsQuad=new Il(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new _t(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Sn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Sn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Is.BlurDirectionX=new _t(1,0);Is.BlurDirectionY=new _t(0,1);const $1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class K1 extends Fs{constructor(){super();const t=$1;this.uniforms=ao.clone(t.uniforms),this.material=new Xf({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Il(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},be.getTransfer(this._outputColorSpace)===Le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ra=[{id:"player",name:"WALLA",tagline:"Kirkwood OG · Quarter-Zip & Game-Day Shades",role:"player",shirtColor:"#38414d",shirtPattern:"walla_qzip",pantsColor:"#5c564b",shoeColor:"#e2ddd2",skinTone:"#ecc2a6",eyeColor:"#36261d",hairColor:"#3a2d25",beardColor:"#5c4e44",hairStyle:"swept",hat:"none",hatColor:"#1d2128",beard:!1,stubble:!0,smile:"big",glasses:!1,build:1.04,height:1.02,maxHp:160,photoUrl:null,lines:{intro:"Alright boys, one more round before last call.",hit:["Sit down!","That's for the bar tab!","Kirkwood strong!"],takedown:["WELCOME TO ICE & FUEL!","TABS CLOSED, PAL!","WATCH THE GLASS!"]}},{id:"enemy1",name:"PEPS",tagline:`6'1" Lean · Olive Plaid Enforcer`,role:"enemy",wave:1,accent:"orange",shirtColor:"#566847",shirtPattern:"plaid",plaidDark:"#2c3824",plaidLight:"#7d9069",pantsColor:"#283242",shoeColor:"#4a3525",skinTone:"#e2b699",eyeColor:"#4b82ad",hairColor:"#5a3d28",beardColor:"#492d1b",hairStyle:"swept",hat:"none",hatColor:"#3f4e34",beard:!0,glasses:!1,build:.89,height:1.07,maxHp:105,photoUrl:null,lines:{taunt:["Play more Widespread Panic!","Whoa, who said you could touch the jukebox?! Play more Widespread Panic!","You're paying for the toasted ravs tonight!","Don't spill my Busch Light, bro!","Play more Widespread Panic!"],hurt:["Hey! Watch the beard!","Play more Widespread Panic!","Cheap shot!","Whoa, easy!"],dazed:["Room's spinnin'...","Too many pours..."]}},{id:"enemy2",name:"CHIP HARNESS",tagline:"Kirkwood Crew · Round 1 Co-Main Event",role:"enemy",wave:1,accent:"blue",shirtColor:"#243d6b",pantsColor:"#8c7a62",shoeColor:"#2b2420",skinTone:"#f0c6a8",hairColor:"#c29855",hairStyle:"swept",hat:"none",hatColor:"#1f2b44",beard:!1,glasses:!0,build:.98,height:1.04,maxHp:100,photoUrl:null,lines:{taunt:["Relax, I shot a 79 at Forest Park!","Chip Harness does NOT back down at Ice & Fuel!","Step off, that's my Sol surfboard!","Tell Korie to put it on Walla's tab!"],hurt:["Not the glasses!","Watch the shirt!","Ow! Seriously?!"],dazed:["Where's my Uber...","Need some wings..."]}},{id:"enemy3",name:"BOR",tagline:"Kirkwood Legend · Round 2 Heavy Hitter",role:"enemy",wave:2,accent:"orange",shirtColor:"#8f2929",pantsColor:"#242b38",shoeColor:"#24201d",skinTone:"#e5b896",eyeColor:"#3f5a44",hairColor:"#302218",beardColor:"#2e2016",hairStyle:"short",hat:"cap",hatColor:"#1c2a42",beard:!0,glasses:!1,build:1.12,height:1.04,maxHp:115,seatPos:[-3.3,-1.03,.15],photoUrl:null,lines:{taunt:["BOR IS IN THE BUILDING! LET'S GO!","Put that bat down and fight me like a Kirkwood man!","You spilled my draft, now we're throwing hands!"],hurt:["Is that all you got?!","Watch the cap!","Ooh, solid shot!"],dazed:["Whoa, who turned the room sideways...","Hold my pint..."]}},{id:"enemy4",name:"APEPS",tagline:"Peps Crew · Round 2 Tag-Team Partner",role:"enemy",wave:2,accent:"blue",shirtColor:"#2e586e",shirtPattern:"plaid",plaidDark:"#1b3442",plaidLight:"#5a8ba3",pantsColor:"#2d333d",shoeColor:"#d9d4c7",skinTone:"#e6bc9e",eyeColor:"#4b82ad",hairColor:"#523826",beardColor:"#442b1a",hairStyle:"swept",hat:"none",hatColor:"#223344",beard:!0,glasses:!1,build:.94,height:1.05,maxHp:110,seatPos:[3.6,-2.25,.25],photoUrl:null,lines:{taunt:["Nobody messes with Peps and walks out clean!","APEPS stepping up — grab a cold one!","Round 2 at Ice & Fuel, baby!"],hurt:["Hey! Easy!","Nice swing!","Whoa, watch it!"],dazed:["Seeing double...","Where's Korie with the water..."]}},{id:"enemy5",name:"FREY",tagline:"Badger Tank · Sunglasses · Final Boss",role:"enemy",wave:3,accent:"orange",shirtColor:"#f2f0ea",shirtPattern:"graphic",graphicText:"WISCONSIN",graphicColor:"#b31b24",sleeveless:!0,pantsColor:"#24314a",shoeColor:"#2c2926",skinTone:"#d9a480",hairColor:"#261b14",beardColor:"#2e2118",hairStyle:"wavy",hat:"none",hatColor:"#1b1d22",beard:!1,stubble:!0,sunglasses:!0,glasses:!1,build:1.15,height:1.03,maxHp:125,seatPos:[-2.1,-1.03,-.1],photoUrl:null,lines:{taunt:["I'll poop on your floor!","I'll poop on your floor!","ON WISCONSIN! I'LL POOP ON YOUR FLOOR!","Shades stay ON during bar fights, baby!","Frey stepping up — you knocked over my wings!"],cheer:["I'll poop on your floor!","ON WISCONSIN! GET HIM!","I'LL POOP ON YOUR FLOOR!!"],hurt:["I'll poop on your floor!","Don't touch the sunglasses!","Okay, decent jab!"],dazed:["Whoa, who dimmed the lights...","I'll still poop on your floor..."]}},{id:"enemy6",name:"VIETPETE",tagline:"Bourbon & Busch Light · Round 3 Co-Boss",role:"enemy",wave:3,accent:"blue",shirtColor:"#3a1b2c",shirtPattern:"speckle",speckleDot:"#dbc2cc",speckleAccent:"#753450",pantsColor:"#252830",shoeColor:"#262422",skinTone:"#e6be9e",eyeColor:"#302218",hairColor:"#9b9a94",hairStyle:"swept",hat:"none",hatColor:"#22242a",beard:!1,stubble:!1,glasses:!1,build:.93,height:1.01,maxHp:110,seatPos:[6.2,2.3,-1.6],seatMode:"standing",photoUrl:null,lines:{taunt:["Whoa, you're interrupting a bourbon tasting!","VietPete does NOT spill his Glencairn!","Final round at Ice & Fuel — let's settle the tab!"],hurt:["Hey! Watch the button-up!","Cheap shot!","Easy on the silver hair!"],dazed:["Whoa, strong pour...","Where's my whiskey glass..."]}},{id:"buddy3",name:"EBAUMS",tagline:"Barstool Legend · Front Row for Every Fight",role:"regular",shirtColor:"#c9882b",pantsColor:"#2a2e38",shoeColor:"#202024",skinTone:"#dfb08e",hairColor:"#3a2c24",hat:"cap",hatColor:"#1c3a5e",beard:!0,glasses:!1,build:1.04,height:1.01,seatPos:[-5.8,-1.03,.35],seatMode:"seated",photoUrl:null,lines:{cheer:["OHHH! GRAB THE BAT, WALLA!","SLAM HIM ON THE BAR!","EBAUMS WORLD EXCLUSIVE RIGHT HERE!"]}},{id:"buddy4",name:"KOWIESKI",tagline:"Red Booth Regular · Black-Rimmed Glasses & Big Grin",role:"regular",shirtColor:"#323537",pantsColor:"#262b36",shoeColor:"#3d3935",skinTone:"#e8c1a4",eyeColor:"#48594c",hairColor:"#38302b",beardColor:"#473c35",hairStyle:"short",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!0,build:.94,height:1.01,seatPos:[4.15,-3.72,-.25],seatMode:"seated",photoUrl:null,lines:{cheer:["HAHAHA GET HIM, WALLA!","Watch the ranch dipping sauce!","Classic Friday night at Ice & Fuel!","Not the glasses, bro!"]}},{id:"buddy5",name:"DAG",tagline:"Jalapeño Heat · Yasss Laser Tee",role:"regular",shirtColor:"#18191d",shirtPattern:"yasss",pantsColor:"#6d7076",shoeColor:"#c9c4b8",skinTone:"#e6ba9c",eyeColor:"#5c726d",hairColor:"#3a2d24",beardColor:"#594e47",hairStyle:"swept",hat:"none",hatColor:"#222",beard:!1,stubble:!0,smile:"big",glasses:!1,build:.94,height:1.03,maxHp:85,seatPos:[-.7,-1.03,-.25],seatMode:"seated",photoUrl:null,lines:{taunt:["YASSS!! DAG BROUGHT THE JALAPEÑOS!","You bumped the wrong guy at Ice & Fuel!","Spicy hands comin' right up!"],cheer:["YASSS!! BAR SLIDE HIM!","DON'T DROP MY JALAPEÑOS!","SWING THE BAT, WALLA!"],hurt:["Ye"],dazed:["Ye...","Too much heat..."]}},{id:"buddy6",name:"JAY",tagline:"Throwback TOUR Crewneck · Deadpan Legend",role:"regular",shirtColor:"#758291",shirtPattern:"tour",pantsColor:"#2d3748",shoeColor:"#d9d4c7",skinTone:"#f0cbb0",eyeColor:"#667d96",hairColor:"#6b5138",hairStyle:"wavy",hat:"none",hatColor:"#24354f",beard:!1,stubble:!1,glasses:!1,build:.88,height:.99,maxHp:85,seatPos:[.3,-1.03,-.45],seatMode:"seated",photoUrl:null,lines:{taunt:["No joke, you just bumped into Jay!","Watch the throwback TOUR crewneck!","Alright, I'm off the barstool — let's go!"],cheer:["NO JOKE, USE THE BEER TAPS!","THAT'S KIRKWOOD BABY!","SWING THE BAT, WALLA!"],hurt:["Hey! Watch the sweatshirt!","No joke, that hurt!","Easy!"],dazed:["Room's spinning...","Pass the Lay's chips..."]}},{id:"buddy7",name:"JILL",tagline:"Dining Table Crew · Dark Hair",role:"regular",gender:"female",shirtColor:"#9c3648",pantsColor:"#252b38",shoeColor:"#1f1d20",skinTone:"#ebc2a4",eyeColor:"#3b281e",hairColor:"#1d1614",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.9,height:.95,maxHp:80,seatPos:[5.85,1.2,-Math.PI/2],seatMode:"seated",photoUrl:null,lines:{taunt:["OH NO YOU DIDN'T! JILL DOESN'T PLAY!","Watch the table, boys!","You spilled my drink!"],cheer:["OH MY GOD, WATCH THE TABLE!","GET HIM!!","CLASSIC ICE & FUEL NIGHT!"],hurt:["Hey! Watch the hair!","Rude!","Excuse me?!"],dazed:["Whoa...","Need another glass of wine..."]}},{id:"buddy8",name:"MULESY",tagline:"Absolute Heavyweight Unit · Jukebox Guardian",role:"regular",shirtColor:"#8c2428",pantsColor:"#2b303a",shoeColor:"#262320",skinTone:"#e6ba98",hairColor:"#3a2b20",beardColor:"#3a2b20",hairStyle:"short",hat:"none",hatColor:"#222",beard:!1,stubble:!1,glasses:!1,belly:.72,build:1.25,height:1.2,maxHp:105,seatPos:[-5.8,1.45,.95],seatMode:"standing",photoUrl:null,lines:{taunt:["MULESY DOES NOT BUDGE!","You just bumped into a brick wall, pal!","I just put $5 in the jukebox — let's go!"],cheer:["MULESY SAYS SMASH HIM!","DON'T TOUCH MY SONG!","USE THE BAT, WALLA!"],hurt:["Barely felt it!","Hey! Watch it!","Whoa, easy!"],dazed:["Whoa... big man goin' down...","Need a double burger..."]}},{id:"buddy9",name:"BRAD",tagline:"STL Rams #28 Jersey · Big Build · Black Spiky Hair",role:"regular",shirtColor:"#003594",shirtPattern:"rams",pantsColor:"#222630",shoeColor:"#d4cfc4",skinTone:"#ebc2a4",hairColor:"#121318",beardColor:"#1c1d22",hairStyle:"spiky",hat:"none",hatColor:"#003594",beard:!1,stubble:!0,glasses:!1,belly:1.08,build:1.32,height:1.04,maxHp:95,seatPos:[-4.6,-1.03,.15],seatMode:"seated",photoUrl:null,lines:{taunt:["WATCH THE RAMS JERSEY & SPIKY HAIR!","BRAD COMING OFF THE BARSTOOL — MOVE!","GREATEST SHOW ON TURF, BABY — LET'S GO!"],cheer:["GO RAMS!! HOME RUN SWING!","WHAT A SCRAP!","ORDER MORE WINGS, KORIE!"],hurt:["Not the Marshall Faulk jersey!","Watch the spiky hair!","Oof!"],dazed:["Seeing stars...","Need another plate of ravs..."]}},{id:"buddy10",name:"LIL RO",tagline:"Jacked Short King · Backwards Cap · Massive Biceps",role:"regular",shirtColor:"#1f2c42",pantsColor:"#292c34",shoeColor:"#ece7dc",skinTone:"#e2b594",eyeColor:"#3a2c22",hairColor:"#1c1816",beardColor:"#1a1614",hairStyle:"short",hat:"cap",hatBackwards:!0,hatColor:"#1b2230",muscular:!0,beard:!1,chinstrap:!0,glasses:!1,build:1.06,height:.84,maxHp:135,damageMult:1.65,seatPos:[4.7,-2.25,-.35],seatMode:"seated",photoUrl:null,lines:{taunt:["DON'T SLEEP ON THESE BICEPS!","LIL RO BENCHES 315 — SQUARE UP!","Backwards cap's on, guns are out — let's go!"],cheer:["LIL RO IN THE HOUSE! FLEX ON 'EM!","SOL SURFBOARD TIME!","LIGHT WEIGHT BABY!!"],hurt:["Hey! Watch the chinstrap!","Barely felt it — pure muscle!","Don't mess with the backwards cap!"],dazed:["Whoa, spinning...","Need a protein shake & a Busch Light..."]}},{id:"buddy11",name:"ANDREA",tagline:"Front Table Crew · Blonde Hair",role:"regular",gender:"female",shirtColor:"#2e6b5e",pantsColor:"#232834",shoeColor:"#242022",skinTone:"#f2ccb0",eyeColor:"#4b7fa8",hairColor:"#e6c26e",hairStyle:"curly",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.88,height:.94,maxHp:80,seatPos:[4.7,2.05,Math.PI],seatMode:"seated",photoUrl:null,lines:{taunt:["ANDREA'S STEPPING IN — WATCH OUT!","You bumped my table, now you're paying!","Let's go, Kirkwood!"],cheer:["WHOA!!","WATCH MY DRINK!","GO WALLA!!"],hurt:["Hey! Watch the blonde!","Seriously?!","Easy!"],dazed:["Whoa, spinning...","Get Korie over here..."]}},{id:"buddy12",name:"POSS",tagline:"Trail Ultra Legend · Salomon Vest & Cap Shades",role:"regular",shirtColor:"#6c747c",shirtPattern:"salomon",pantsColor:"#2a2e36",shoeColor:"#3a424d",skinTone:"#e8b99c",eyeColor:"#6f6c42",hairColor:"#635142",beardColor:"#7a7268",hat:"cap",hatColor:"#d4d6d9",hatShades:!0,beard:!0,glasses:!1,build:1.08,height:1,maxHp:95,seatPos:[-5.6,2.75,1.85],seatMode:"standing",photoUrl:null,lines:{taunt:["I JUST RAN A 50K FOR THIS BEER — LET'S GO!","Poss has infinite cardio, bro — you're gassed!","Watch the shades on the hat!"],cheer:["POSS SAYS PACE YOURSELF!","HYDRATE WITH A COLD ONE!","BEST NIGHT AT ICE & FUEL!"],hurt:["Hey! Watch the Salomon vest!","Don't knock my sunglasses off my hat!","Barely broke a sweat!"],dazed:["Whoa... hit the wall at mile 28...","Need an electrolyte beer..."]}},{id:"buddy13",name:"CORY",tagline:"Fiery Redhead · Surfboard Corner Regular",role:"regular",shirtColor:"#2b4d3e",pantsColor:"#695d4c",shoeColor:"#d9d4c7",skinTone:"#f4cfb7",eyeColor:"#4c7d48",hairColor:"#c94b1a",beardColor:"#b84316",hairStyle:"wavy",hat:"none",hatColor:"#222",beard:!1,stubble:!0,glasses:!1,build:.98,height:1.02,maxHp:90,seatPos:[5.5,-2.55,-.8],seatMode:"standing",photoUrl:null,lines:{taunt:["CORY'S GOT THAT GINGER FIRE — LET'S GO!","You just stepped into the redhead's corner!","Grab the Sol surfboard if you dare!"],cheer:["GRAB THE SOL SURFBOARD!","CORY SAYS KNOCK HIM OUT!","LETS GOOO!"],hurt:["Hey! Watch the red hair!","Cheap shot!","Whoa!"],dazed:["Seeing orange...","Need a cold one..."]}},{id:"emily",name:"EMILY",tagline:"Bar-Top Dancer · Spawns & Hops On The Bar at 20s!",role:"regular",hiddenUntilTrigger:!0,gender:"female",shirtColor:"#9da0a4",pantsColor:"#2d3b52",shoeColor:"#e2dfd8",skinTone:"#dfa985",eyeColor:"#3d2a1c",hairColor:"#7a5434",hairStyle:"curly",smile:"big",hat:"none",hatColor:"#222",beard:!1,glasses:!1,build:.88,height:.96,maxHp:85,seatPos:[1.15,-1.75,-Math.PI*.5],seatMode:"standing",photoUrl:null,lines:{taunt:["HOLD MY DRINK — EMILY'S STEPPING IN!","Don't ruin the party at Ice & Fuel!","Turn the jukebox up, boys!"],cheer:["WHOOOO!! ICE & FUEL BABY!! 💃","TURN UP THE JUKEBOX!!","PARTY ON THE BAR TOP!! 🍻"],hurt:["Hey! Watch the curls!","Excuse me?!","Rude!"],dazed:["Whoa, too many shots...","Get me back on the bar..."]}},{id:"chud",name:"CHUD",tagline:"Grumpy Old Bald Legend · Busch Light Chucker",role:"enemy",hiddenUntilTrigger:!0,accent:"orange",shirtColor:"#69533f",shirtPattern:"plaid",plaidDark:"#3d2d20",plaidLight:"#8c755e",pantsColor:"#7a705c",shoeColor:"#362c24",skinTone:"#e8bea0",eyeColor:"#4e5d6b",hairColor:"#c2c4c7",beardColor:"#b5b8bc",hairStyle:"bald",elderly:!0,hat:"none",hatColor:"#333",beard:!1,stubble:!0,glasses:!1,build:1.09,height:.97,maxHp:90,seatPos:[-6.6,2.35,1.3],photoUrl:null,lines:{taunt:["KEEP IT DOWN IN HERE, YOU PUNK KIDS! CATCH THIS BUSCH LIGHT!","Back in my day we settled this in the Kirkwood parking lot!","Chud ain't too old to whip your ass!","That was my last cold Busch Light!"],hurt:["Watch the bald spot!","Ow! My bad hip!","Respect your elders!"],dazed:["Whoa... too old for this...","Where's my barstool..."]}},{id:"bartender",name:"KORIE HARIS",tagline:"Ice & Fuel Bartender · Runs the Bar",role:"bartender",gender:"female",shirtColor:"#1f2026",pantsColor:"#1c1f26",shoeColor:"#151518",skinTone:"#e6be9e",hairColor:"#2b1810",hairStyle:"curly",hat:"none",hatColor:"#18181b",beard:!1,glasses:!1,build:.9,height:.96,seatPos:[-2.9,-3.15,0],photoUrl:null,lines:{cheer:["LAST CALL, BOYS! SETTLE IT BEFORE CLOSING!","YOU BREAK MY TAPS, YOU BUY THE KEG!","COLD ONE'S ON THE BAR IF YOU NEED A BOOST!"]}}],Dl="ice_and_fuel_roster_v26";function Z1(){try{const i=localStorage.getItem(Dl);if(!i)return structuredClone(ra);const t=JSON.parse(i);return ra.map(e=>{const n=t.find(s=>s.id===e.id);return n?{...structuredClone(e),...n}:structuredClone(e)})}catch{return structuredClone(ra)}}function uh(i){try{localStorage.setItem(Dl,JSON.stringify(i))}catch(t){console.warn("Could not persist roster (likely large image):",t)}}function J1(){return localStorage.removeItem(Dl),structuredClone(ra)}function Ce(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function qe(i,t=1,e=1,n=!0){const s=new Li(i);return s.wrapS=no,s.wrapT=no,s.repeat.set(t,e),n&&(s.colorSpace=Ke),s.anisotropy=8,s.needsUpdate=!0,s}function j1(){const e=Ce(512,512),n=e.getContext("2d"),s=Ce(512,512),o=s.getContext("2d");n.fillStyle="#2d1c12",n.fillRect(0,0,512,512),o.fillStyle="#777",o.fillRect(0,0,512,512);const a=8,r=512/a;for(let l=0;l<a;l++){const h=l*r,c=38+l*19%20;n.fillStyle=`rgb(${c+26}, ${c+6}, ${c-8})`,n.fillRect(0,h+1,512,r-2);for(let f=0;f<18;f++){const g=h+Math.random()*r;n.strokeStyle=`rgba(18, 10, 5, ${.08+Math.random()*.14})`,n.lineWidth=1+Math.random()*1.6,n.beginPath(),n.moveTo(0,g),n.bezierCurveTo(512*.3,g+(Math.random()-.5)*6,512*.7,g+(Math.random()-.5)*6,512,g),n.stroke()}n.fillStyle="rgba(10, 5, 3, 0.75)",n.fillRect(0,h,512,2);const u=(l*173+91)%432+40;n.fillRect(u,h,2,r);const d=85+l*23%45;o.fillStyle=`rgb(${d},${d},${d})`,o.fillRect(0,h+1,512,r-2)}for(let l=0;l<44;l++){const h=Math.random()*512,c=Math.random()*512,u=10+Math.random()*28,d=l%3===0;n.fillStyle=d?"rgba(95, 55, 22, 0.14)":"rgba(20, 12, 8, 0.11)",n.beginPath(),n.arc(h,c,u,0,Math.PI*2),n.fill(),o.fillStyle=d?"rgba(24,24,24,0.52)":"rgba(165,165,165,0.22)",o.beginPath(),o.arc(h,c,u,0,Math.PI*2),o.fill()}for(let l=0;l<5;l++){const h=(l+.5)*102.4,c=o.createLinearGradient(0,h-18,0,h+18);c.addColorStop(0,"rgba(42,42,42,0)"),c.addColorStop(.5,"rgba(32,32,32,0.34)"),c.addColorStop(1,"rgba(42,42,42,0)"),o.fillStyle=c,o.fillRect(0,h-18,512,36)}return{map:qe(e,4,4,!0),roughnessMap:qe(s,4,4,!1)}}function Q1(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#8b572a",t.fillRect(0,0,512,256);const e=16,n=512/e;for(let s=0;s<e;s++){const o=s*n,a=s*13%18-9;t.fillStyle=`rgb(${142+a}, ${88+Math.round(a*.6)}, ${42+Math.round(a*.4)})`,t.fillRect(o+1,0,n-2,256);for(let r=0;r<6;r++)t.fillStyle="rgba(60, 30, 10, 0.12)",t.fillRect(o+3+Math.random()*(n-6),0,1.5,256);t.fillStyle="rgba(35, 16, 6, 0.72)",t.fillRect(o,0,2,256),t.fillStyle="rgba(220, 165, 100, 0.18)",t.fillRect(o+2,0,1.5,256)}return t.fillStyle="#6c3f1c",t.fillRect(0,0,512,16),t.fillStyle="#532f14",t.fillRect(0,236,512,20),qe(i,5,1,!0)}function dh(i,t){const e=Ce(256,256),n=e.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let s=0;s<450;s++)n.fillStyle=s%2===0?t:"rgba(0,0,0,0.06)",n.globalAlpha=.08+Math.random()*.08,n.beginPath(),n.arc(Math.random()*256,Math.random()*256,4+Math.random()*18,0,Math.PI*2),n.fill();return n.globalAlpha=1,qe(e,3,2,!0)}function tv(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#15171b",t.fillRect(0,0,256,256),t.strokeStyle="#0c0d10",t.lineWidth=4;for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.stroke();for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let e=0;e<300;e++)t.fillStyle="rgba(255,255,255,0.03)",t.fillRect(Math.random()*256,Math.random()*256,2,2);return qe(i,6,4,!0)}function ev(){const i=Ce(512,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#5a3319"),e.addColorStop(.5,"#6e3f1f"),e.addColorStop(1,"#482712"),t.fillStyle=e,t.fillRect(0,0,512,256);for(let n=0;n<65;n++){t.strokeStyle=`rgba(30, 14, 5, ${.12+Math.random()*.16})`,t.lineWidth=1+Math.random()*2;const s=Math.random()*256;t.beginPath(),t.moveTo(0,s),t.bezierCurveTo(170,s+(Math.random()-.5)*14,340,s+(Math.random()-.5)*14,512,s),t.stroke()}for(let n=0;n<10;n++)t.strokeStyle="rgba(255, 225, 180, 0.08)",t.lineWidth=2,t.beginPath(),t.arc(40+Math.random()*430,40+Math.random()*170,14+Math.random()*6,0,Math.PI*2),t.stroke();return qe(i,2,1,!0)}function fh(i=!0){const t=Ce(256,256),e=t.getContext("2d");e.fillStyle=i?"#2c4c4f":"#2f3337",e.fillRect(0,0,256,256);for(let n=0;n<650;n++)e.fillStyle=n%3===0?"rgba(220,235,235,0.16)":n%3===1?"rgba(10,15,18,0.28)":"rgba(130,180,185,0.12)",e.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*2,2+Math.random()*2);return e.strokeStyle="#141517",e.lineWidth=10,e.strokeRect(5,5,246,246),qe(t,1,1,!0)}function nv(i,t,e,n){const s=Ce(384,192),o=s.getContext("2d");return o.fillStyle="#090a0e",o.fillRect(0,0,384,192),o.strokeStyle=n,o.lineWidth=6,o.shadowColor=n,o.shadowBlur=18,o.strokeRect(16,16,352,160),o.textAlign="center",o.fillStyle="#ffffff",o.strokeStyle=e,o.shadowColor=e,o.shadowBlur=22,o.font="italic 900 52px Georgia, serif",o.fillText(i,192,102),o.lineWidth=2,o.strokeText(i,192,102),o.shadowColor=n,o.shadowBlur=14,o.fillStyle=n,o.font="bold 22px sans-serif",o.fillText(t,192,146),qe(s,1,1,!0)}function iv(){const i=Ce(256,512),t=i.getContext("2d"),e=t.createLinearGradient(0,0,256,512);return e.addColorStop(0,"#ffe14d"),e.addColorStop(.5,"#f4bc24"),e.addColorStop(1,"#e89b14"),t.fillStyle=e,t.fillRect(0,0,256,512),t.fillStyle="#c82820",t.fillRect(114,0,28,512),t.fillStyle="#ffffff",t.fillRect(108,0,6,512),t.fillRect(142,0,6,512),t.save(),t.translate(128,190),t.fillStyle="#d92b24",t.beginPath(),t.arc(0,0,70,0,Math.PI*2),t.fill(),t.strokeStyle="#fff5c0",t.lineWidth=6,t.stroke(),t.fillStyle="#fff8d4",t.font="900 58px Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("SOL",0,4),t.restore(),qe(i,1,1,!0)}function sv(){const i=Ce(384,256),t=i.getContext("2d");t.fillStyle="#181c1a",t.fillRect(0,0,384,256),t.fillStyle="rgba(255,255,255,0.04)";for(let e=0;e<40;e++)t.beginPath(),t.arc(Math.random()*384,Math.random()*256,15+Math.random()*30,0,Math.PI*2),t.fill();return t.strokeStyle="#6c4524",t.lineWidth=14,t.strokeRect(7,7,370,242),t.textAlign="center",t.fillStyle="#f8d36b",t.font='bold 26px "Comic Sans MS", cursive, sans-serif',t.fillText("~ ICE & FUEL SPECIALS ~",192,52),t.textAlign="left",t.fillStyle="#ebeae2",t.font='20px "Comic Sans MS", cursive, sans-serif',t.fillText("• HOT WINGS (12) ........ $12",36,98),t.fillText("• TOASTED RAVS .......... $8",36,132),t.fillText("• BUSCH LIGHT PINT ...... $3.50",36,166),t.fillText("• KIRKWOOD BURGER ....... $11",36,200),t.textAlign="center",t.fillStyle="#ff8b73",t.font="bold 17px sans-serif",t.fillText("LAST CALL 1:30 AM — SETTLE YOUR TAB!",192,232),qe(i,1,1,!0)}function ph(i,t,e){const o=Math.sin(e*5.2)>-.15;if(t==="hockey"){const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1936"),a.addColorStop(.28,"#173466"),a.addColorStop(.32,"#e4eff8"),a.addColorStop(1,"#b6d3ec"),i.fillStyle=a,i.fillRect(0,0,384,216);for(let u=0;u<24;u++){const d=(u*17+8)%384,f=48+u*7%16;i.fillStyle=u%3===0?"rgba(255,212,72,0.45)":u%3===1?"rgba(255,255,255,0.3)":"rgba(40,120,255,0.4)",i.fillRect(d,f,4,4)}i.fillStyle="#e5b82e",i.fillRect(0,68,384,5),i.fillStyle="#ffffff",i.fillRect(0,62,384,6),i.strokeStyle="#c82828",i.lineWidth=4,i.beginPath(),i.moveTo(192,73),i.lineTo(192,216),i.stroke(),i.strokeStyle="#1a4ea8",i.lineWidth=4,i.beginPath(),i.moveTo(106,73),i.lineTo(106,216),i.moveTo(278,73),i.lineTo(278,216),i.stroke(),i.strokeStyle="rgba(26, 78, 168, 0.55)",i.lineWidth=2.5,i.beginPath(),i.ellipse(192,142,34,20,0,0,Math.PI*2),i.stroke(),i.fillStyle="rgba(120, 190, 245, 0.7)",i.strokeStyle="#c82828",i.lineWidth=2,i.beginPath(),i.arc(28,142,18,-Math.PI/2,Math.PI/2),i.fill(),i.stroke(),i.beginPath(),i.arc(356,142,18,Math.PI/2,Math.PI*1.5),i.fill(),i.stroke();const r=192+Math.sin(e*1.55)*126+Math.cos(e*3.1)*18,l=142+Math.cos(e*2.15)*42;i.strokeStyle="rgba(255,255,255,0.65)",i.lineWidth=2,i.beginPath(),i.moveTo(r-Math.cos(e*1.55)*18,l+Math.sin(e*2.15)*10),i.lineTo(r,l),i.stroke();for(let u=0;u<8;u++){const d=u<4,f=u%4,g=e*(.9+f*.22)+u*1.35,v=64+(f*84+Math.sin(g)*46+(d?0:28))%268,m=104+f*24+Math.cos(g*1.3)*14;i.fillStyle="rgba(20, 45, 80, 0.25)",i.beginPath(),i.ellipse(v,m+5,7,3,0,0,Math.PI*2),i.fill(),i.fillStyle=d?"#003087":"#d62828",i.beginPath(),i.arc(v,m,6.2,0,Math.PI*2),i.fill(),i.strokeStyle=d?"#fcb514":"#ffffff",i.lineWidth=1.8,i.stroke()}i.fillStyle="#111111",i.beginPath(),i.arc(r,l,3.2,0,Math.PI*2),i.fill(),i.fillStyle="rgba(8, 12, 22, 0.92)",i.fillRect(12,12,232,32),i.fillStyle="#003087",i.fillRect(12,12,6,32),i.fillStyle="#fcb514",i.font="bold 15px sans-serif",i.textAlign="left";const h=59-Math.floor(e)%60,c=`04:${h<10?"0":""}${h}`;i.fillText(`STL 4 - 2 CHI  3RD ${c}`,24,33),i.fillStyle="rgba(8, 12, 22, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}else{const a=i.createLinearGradient(0,0,0,216);a.addColorStop(0,"#0a1428"),a.addColorStop(.36,"#183258"),a.addColorStop(.38,"#287535"),a.addColorStop(1,"#1a4f23"),i.fillStyle=a,i.fillRect(0,0,384,216);for(const c of[76,192,308]){const u=i.createRadialGradient(c,36,2,c,36,36);u.addColorStop(0,"rgba(255, 250, 220, 0.55)"),u.addColorStop(1,"rgba(255, 250, 220, 0)"),i.fillStyle=u,i.fillRect(c-36,0,72,72)}i.fillStyle="#15441e";for(let c=0;c<384;c+=36)i.fillRect(c,82,18,134);i.fillStyle="#0d2e17",i.fillRect(0,74,384,10),i.fillStyle="#f2c94c",i.fillRect(0,73,384,2),i.fillStyle="#b48752",i.beginPath(),i.moveTo(192,104),i.lineTo(274,152),i.lineTo(192,200),i.lineTo(110,152),i.closePath(),i.fill(),i.fillStyle="#256e32",i.beginPath(),i.moveTo(192,118),i.lineTo(250,152),i.lineTo(192,186),i.lineTo(134,152),i.closePath(),i.fill(),i.fillStyle="#b48752",i.beginPath(),i.arc(192,152,9,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff";for(const[c,u]of[[192,107],[268,152],[116,152],[192,196]])i.fillRect(c-3.5,u-3.5,7,7);const r=e%3.2,l=152+(r<.6?Math.sin(r*10)*2.5:0);i.fillStyle="#d62828",i.beginPath(),i.arc(192,l,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(182,196,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#1b4799";for(const[c,u,d]of[[126,126,0],[258,126,1.5],[192,92,2.4]])i.beginPath(),i.arc(c+Math.sin(e*1.4+d)*6,u,4.8,0,Math.PI*2),i.fill();if(r>=.6&&r<1.3){const u=152+(r-.6)/.7*44;i.fillStyle="#ffffff",i.beginPath(),i.arc(192,u,3.2,0,Math.PI*2),i.fill()}else if(r>=1.3&&r<2.4){const c=(r-1.3)/1.1,u=192+c*78,d=196-c*98-Math.sin(c*Math.PI)*24;i.strokeStyle="rgba(255,255,210,0.45)",i.lineWidth=2,i.beginPath(),i.moveTo(192,196),i.lineTo(u,d),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(u,d,3.5,0,Math.PI*2),i.fill();const f=192+c*74,g=196-c*44;i.fillStyle="#ff3b3b",i.beginPath(),i.arc(f,g,5,0,Math.PI*2),i.fill()}i.fillStyle="rgba(10, 10, 18, 0.92)",i.fillRect(12,12,240,32),i.fillStyle="#c81d25",i.fillRect(12,12,6,32),i.fillStyle="#ff6b6b",i.font="bold 15px sans-serif",i.textAlign="left",i.fillText("STL 6 - 3 CHC  BOT 8",24,33);const h=r>=1.8;i.fillStyle=h?"#ffd447":"#4a5568",i.fillRect(236,24,6,6),i.fillStyle="#ffd447",i.fillRect(228,17,6,6),i.fillStyle="#4a5568",i.fillRect(220,24,6,6),i.fillStyle="rgba(10, 10, 18, 0.9)",i.fillRect(316,12,56,24),i.fillStyle=o?"#ff3333":"#661818",i.beginPath(),i.arc(328,24,4.2,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText("LIVE",338,28)}i.fillStyle="rgba(255,255,255,0.045)";for(let a=0;a<216;a+=4)i.fillRect(0,a,384,1)}function mh(i="hockey"){const t=Ce(384,216),e=t.getContext("2d");ph(e,i,0);const n=new Li(t);n.colorSpace=Ke,n.anisotropy=4,n.needsUpdate=!0;let s=-1;return{texture:n,update(o){o-s<.095||(s=o,ph(e,i,o),n.needsUpdate=!0)}}}function ov(){const i=Ce(128,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255, 226, 156, 0.55)"),e.addColorStop(.28,"rgba(255, 200, 108, 0.24)"),e.addColorStop(.7,"rgba(255, 178, 72, 0.07)"),e.addColorStop(1,"rgba(255, 165, 55, 0.0)"),t.fillStyle=e,t.fillRect(0,0,128,256);for(let s=0;s<6;s++){const o=14+s*20,a=t.createLinearGradient(0,0,0,220);a.addColorStop(0,"rgba(255, 240, 195, 0.16)"),a.addColorStop(1,"rgba(255, 220, 150, 0)"),t.fillStyle=a,t.fillRect(o,0,7,220)}const n=new Li(i);return n.colorSpace=Ke,n.needsUpdate=!0,n}function av(){const i=Ce(64,64),t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,30);e.addColorStop(0,"rgba(255, 250, 232, 1)"),e.addColorStop(.35,"rgba(255, 220, 145, 0.65)"),e.addColorStop(.75,"rgba(255, 185, 85, 0.16)"),e.addColorStop(1,"rgba(255, 165, 60, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Li(i);return n.colorSpace=Ke,n.needsUpdate=!0,n}function rv(){const i=Ce(384,160),t=i.getContext("2d");t.fillStyle="#12080a",t.fillRect(0,0,384,160);const e=t.createRadialGradient(192,80,16,192,80,185);return e.addColorStop(0,"rgba(255, 72, 36, 0.34)"),e.addColorStop(1,"rgba(20, 6, 8, 0.95)"),t.fillStyle=e,t.fillRect(0,0,384,160),t.strokeStyle="#ff3b2f",t.lineWidth=6,t.shadowColor="#ff3b2f",t.shadowBlur=18,t.strokeRect(12,12,360,136),t.strokeStyle="#ffb84d",t.lineWidth=2.5,t.shadowColor="#ffb84d",t.shadowBlur=10,t.strokeRect(22,22,340,116),t.textAlign="center",t.fillStyle="#fff5e6",t.strokeStyle="#ff3b2f",t.shadowColor="#ff4422",t.shadowBlur=22,t.font='900 54px Impact, "Arial Black", sans-serif',t.fillText("LAST CALL",192,92),t.lineWidth=2,t.strokeText("LAST CALL",192,92),t.shadowColor="#ffae38",t.shadowBlur=12,t.fillStyle="#ffd166",t.font="bold 17px sans-serif",t.fillText("1:30 AM · SETTLE YOUR TAB",192,124),qe(i,1,1,!0)}function xr(i="cardinals"){const t=Ce(384,160),e=t.getContext("2d");e.clearRect(0,0,384,160);const n={cardinals:{main:"#b81d24",stripe:"#f7f3e8",accent:"#f2c138",title:"ST. LOUIS",sub:"BASEBALL · STL"},blues:{main:"#003580",stripe:"#fcb514",accent:"#ffffff",title:"ST. LOUIS",sub:"HOCKEY · BLUES"},kirkwood:{main:"#1e4d4f",stripe:"#f2b84b",accent:"#fff4d6",title:"KIRKWOOD",sub:"ICE & FUEL CO."}},s=n[i]||n.cardinals;e.save(),e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.fillStyle=s.main,e.fill(),e.clip(),e.fillStyle=s.stripe,e.fillRect(18,14,24,132),e.fillStyle="rgba(255,255,255,0.06)";for(let a=0;a<160;a+=4)e.fillRect(0,a,384,1);e.strokeStyle=s.stripe,e.lineWidth=7,e.beginPath(),e.moveTo(18,14),e.lineTo(368,80),e.lineTo(18,146),e.closePath(),e.stroke(),e.textAlign="left",e.fillStyle=s.accent,e.font='900 34px Impact, "Arial Black", sans-serif',e.fillText(s.title,54,82),e.fillStyle=s.stripe,e.font="bold 16px sans-serif",e.fillText(s.sub,56,106),e.restore(),e.fillStyle=s.stripe,e.fillRect(6,26,12,8),e.fillRect(6,126,12,8);const o=new Li(t);return o.colorSpace=Ke,o.anisotropy=4,o.needsUpdate=!0,o}function lv(i="busch"){const t=Ce(256,320),e=t.getContext("2d");if(e.fillStyle="#2d1a0f",e.fillRect(0,0,256,320),e.strokeStyle="#6e4526",e.lineWidth=4,e.strokeRect(10,10,236,300),e.fillStyle="#e7ddc8",e.fillRect(18,18,220,284),i==="busch"){const n=e.createLinearGradient(0,30,0,210);n.addColorStop(0,"#101d3b"),n.addColorStop(1,"#4a2335"),e.fillStyle=n,e.fillRect(30,32,196,200),e.strokeStyle="#e8edf5",e.lineWidth=7,e.beginPath(),e.moveTo(86,174),e.quadraticCurveTo(128,36,170,174),e.stroke(),e.fillStyle="#246b34",e.fillRect(30,174,196,58),e.fillStyle="#c81d25",e.fillRect(30,232,196,54),e.fillStyle="#fff8e6",e.textAlign="center",e.font="900 22px Impact, sans-serif",e.fillText("ST. LOUIS NIGHTS",128,258),e.font="bold 12px sans-serif",e.fillStyle="#ffd166",e.fillText("WORLD CHAMPS MEMORABILIA",128,276)}else if(i==="kirkwood_train"){e.fillStyle="#b99d7a",e.fillRect(30,32,196,200),e.fillStyle="#6b4f35",e.fillRect(30,152,196,80),e.fillStyle="#473321",e.beginPath(),e.moveTo(46,152),e.lineTo(128,92),e.lineTo(210,152),e.closePath(),e.fill(),e.fillRect(66,134,124,58),e.fillStyle="#f2cb77";for(const n of[82,114,146])e.fillRect(n,150,16,22);e.fillStyle="#2c1e14",e.textAlign="center",e.font="bold 17px Georgia, serif",e.fillText("KIRKWOOD, MO",128,258),e.font="italic 13px Georgia, serif",e.fillText("215 N. Kirkwood Rd · Est. 1995",128,278)}else i==="hockey_jersey"?(e.fillStyle="#121822",e.fillRect(28,30,200,260),e.fillStyle="#003580",e.fillRect(66,62,124,178),e.fillRect(42,62,32,92),e.fillRect(182,62,32,92),e.fillStyle="#fcb514",e.fillRect(66,212,124,14),e.fillStyle="#ffffff",e.fillRect(66,226,124,8),e.fillStyle="#fcb514",e.strokeStyle="#ffffff",e.lineWidth=3,e.textAlign="center",e.font="900 68px Impact, sans-serif",e.fillText("91",128,166),e.strokeText("91",128,166),e.fillStyle="#d4af37",e.fillRect(76,254,104,22),e.fillStyle="#1a140d",e.font="bold 11px sans-serif",e.fillText("STL BLUES LEGEND",128,269)):(e.fillStyle="#261812",e.fillRect(30,32,196,254),e.strokeStyle="#e6a838",e.lineWidth=3,e.strokeRect(38,40,180,238),e.textAlign="center",e.fillStyle="#f2c14e",e.font="900 28px Impact, sans-serif",e.fillText("COLD BEER",128,92),e.fillStyle="#e85d35",e.font="900 32px Impact, sans-serif",e.fillText("HOT WINGS",128,134),e.fillStyle="#f4b63c",e.fillRect(102,158,52,62),e.fillStyle="#fff8e6",e.fillRect(98,148,60,16),e.fillStyle="#d9ccb2",e.font="bold 13px sans-serif",e.fillText("KIRKWOOD ICE & FUEL",128,258));return qe(t,1,1,!0)}function cv(){const i=Ce(128,128),t=i.getContext("2d");return t.fillStyle="#e4d5b7",t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#9e2a2e",t.lineWidth=6,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#1e4d4f",t.lineWidth=2,t.beginPath(),t.arc(64,64,42,0,Math.PI*2),t.stroke(),t.textAlign="center",t.fillStyle="#2b1e16",t.font="900 18px Impact, sans-serif",t.fillText("ICE & FUEL",64,60),t.font="bold 11px sans-serif",t.fillStyle="#7d1e22",t.fillText("KIRKWOOD",64,78),qe(i,1,1,!0)}function hv(){const i=Ce(128,128),t=i.getContext("2d");t.fillStyle="#faf5ea",t.fillRect(0,0,128,128),t.fillStyle="#cc2c2c";const e=16;for(let n=0;n<128;n+=e)for(let s=0;s<128;s+=e)(s+n)/e%2===0&&t.fillRect(s,n,e,e);return qe(i,2,2,!0)}function uv(){const i=Ce(256,256),t=i.getContext("2d");t.fillStyle="#111",t.beginPath(),t.arc(128,128,126,0,Math.PI*2),t.fill();const e=20;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,o=(n+1)/e*Math.PI*2;t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,104,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,94,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#cc2b24":"#1b7a38",t.beginPath(),t.moveTo(128,128),t.arc(128,128,64,s,o),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#181818":"#e8dec6",t.beginPath(),t.moveTo(128,128),t.arc(128,128,56,s,o),t.closePath(),t.fill()}return t.fillStyle="#1b7a38",t.beginPath(),t.arc(128,128,16,0,Math.PI*2),t.fill(),t.fillStyle="#cc2b24",t.beginPath(),t.arc(128,128,7,0,Math.PI*2),t.fill(),qe(i,1,1,!0)}function dv(i="#566847",t="#2e3a26",e="#7a8c67"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.fillStyle=t,s.globalAlpha=.45;for(let o=0;o<256;o+=48)s.fillRect(o,0,14,256),s.fillRect(0,o,256,14);s.fillStyle=e,s.globalAlpha=.42;for(let o=20;o<256;o+=48)s.fillRect(o,0,3,256),s.fillRect(0,o,256,3);s.globalAlpha=1,s.fillStyle="rgba(0,0,0,0.06)";for(let o=0;o<256;o+=4)s.fillRect(0,o,256,1);return qe(n,2,2,!0)}function fv(i="#f2f0ea",t="WISCONSIN",e="#b31b24"){const n=Ce(512,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,256),s.fillStyle="rgba(0,0,0,0.035)";for(let a=0;a<256;a+=4)s.fillRect(0,a,512,1);const o=a=>{s.save(),s.translate(a,118),s.fillStyle=e,s.font='900 38px Impact, "Arial Black", sans-serif',s.textAlign="center",s.textBaseline="middle";const r=t.split(""),l=.085,h=(r.length-1)/2;r.forEach((c,u)=>{const d=u-h,f=d*l,g=d*21,v=d*d*1.45;s.save(),s.translate(g,v),s.rotate(f),s.fillText(c,0,0),s.restore()}),s.restore()};return o(0),o(512),qe(n,1,1,!0)}function pv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#18191d",t.fillRect(0,0,512,256);const e=n=>{t.save(),t.beginPath(),t.rect(n-56,52,112,146),t.clip();const s=t.createRadialGradient(n,112,8,n,112,88);s.addColorStop(0,"#ffe85c"),s.addColorStop(.45,"#8ee036"),s.addColorStop(.8,"#e86f2c"),s.addColorStop(1,"#542640"),t.fillStyle=s,t.fillRect(n-56,52,112,146);const o=["#fff480","#7dff40","#ff6e3a","#ff5cc8"];for(let a=0;a<16;a++){const r=a/16*Math.PI*2;t.strokeStyle=o[a%o.length],t.lineWidth=4,t.beginPath(),t.moveTo(n,112),t.lineTo(n+Math.cos(r)*95,112+Math.sin(r)*95),t.stroke()}t.fillStyle="#334d6e",t.beginPath(),t.arc(n,110,17,0,Math.PI*2),t.fill(),t.fillStyle="#7e9bb0",t.beginPath(),t.ellipse(n-4,152,34,28,-.2,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowColor="rgba(0,0,0,0.85)",t.shadowBlur=6,t.font="italic bold 26px Georgia, serif",t.textAlign="center",t.fillText("Yasss",n,185),t.restore()};return e(0),e(512),qe(i,1,1,!0)}function mv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#758291",t.fillRect(0,0,512,256);for(let n=0;n<600;n++)t.fillStyle=n%2===0?"rgba(255,255,255,0.08)":"rgba(20,28,38,0.08)",t.fillRect(n*73%512,n*41%256,3,2);const e=n=>{t.save(),t.fillStyle="#24354f",t.beginPath(),t.ellipse(n,128,74,46,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.22)",t.lineWidth=2,t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(n-28,120),t.quadraticCurveTo(n-6,134,n+34,102),t.quadraticCurveTo(n-2,122,n-22,113),t.closePath(),t.fill(),t.fillStyle="#eef3fa",t.font="900 18px sans-serif",t.textAlign="center",t.fillText("T  O  U  R",n,154),t.restore()};return e(0),e(512),qe(i,1,1,!0)}function gv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#003594",t.fillRect(0,0,512,256),t.fillStyle="rgba(0, 20, 65, 0.25)";for(let n=0;n<256;n+=6)for(let s=n%12===0?0:3;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#ffd100",t.fillRect(0,0,512,16),t.fillStyle="#ffffff",t.fillRect(0,16,512,5),t.fillStyle="#ffd100",t.fillRect(114,22,26,234),t.fillRect(372,22,26,234),t.fillStyle="#ffffff",t.fillRect(110,22,4,234),t.fillRect(140,22,4,234),t.fillRect(368,22,4,234),t.fillRect(398,22,4,234);const e=(n,s=!0)=>{t.save(),t.textAlign="center",s&&(t.fillStyle="#ffd100",t.font="900 22px Impact, sans-serif",t.fillText("RAMS",n,62)),t.font='900 94px Impact, "Arial Black", sans-serif',t.lineWidth=7,t.strokeStyle="#ffd100",t.strokeText("28",n,168),t.fillStyle="#ffffff",t.fillText("28",n,168),t.restore()};return e(0,!0),e(512,!0),e(256,!1),qe(i,1,1,!0)}function vv(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#6c747c",t.fillRect(0,0,512,256),t.fillStyle="rgba(255, 255, 255, 0.06)";for(let n=0;n<256;n+=4)for(let s=n%8===0?0:2;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#484f57",t.fillRect(0,0,512,16),t.fillStyle="#25282c",t.fillRect(0,16,4,92),t.fillRect(508,16,4,92);const e=(n,s)=>{t.fillStyle="#1d2025",t.fillRect(n,0,54,244),t.fillStyle="#2b2f36",t.fillRect(n+6,86,42,92),t.strokeStyle="#9aa4b0",t.lineWidth=2,t.strokeRect(n+8,92,38,78),s&&(t.fillStyle="#eef2f6",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("SALOMON",n+27,64))};return e(24,!1),e(434,!0),t.fillStyle="#252930",t.fillRect(0,96,26,6),t.fillRect(486,96,26,6),t.fillRect(0,146,26,6),t.fillRect(486,146,26,6),t.fillStyle="#1d2025",t.fillRect(192,16,128,220),t.fillStyle="#2d323a",t.fillRect(204,34,104,174),t.strokeStyle="#9aa4b0",t.lineWidth=2.5,t.beginPath(),t.moveTo(212,54),t.lineTo(300,104),t.lineTo(212,154),t.lineTo(300,194),t.stroke(),qe(i,1,1,!0)}function _v(){const i=Ce(512,256),t=i.getContext("2d");t.fillStyle="#38414d",t.fillRect(0,0,512,256),t.fillStyle="rgba(255, 255, 255, 0.05)";for(let n=0;n<256;n+=4)for(let s=n%8===0?0:2;s<512;s+=6)t.fillRect(s,n,2,2);t.fillStyle="#252c36",t.fillRect(0,0,512,18);const e=n=>{t.save(),t.beginPath(),t.moveTo(n-46,0),t.lineTo(n+46,0),t.lineTo(n,88),t.closePath(),t.save(),t.clip(),t.fillStyle="#f8f5ef",t.fillRect(n-50,0,100,92),t.fillStyle="#e88b2e";for(let a=-52;a<=52;a+=11)t.fillRect(n+a,0,4.5,92);t.restore(),t.strokeStyle="#1f252e",t.lineWidth=5,t.beginPath(),t.moveTo(n-46,0),t.lineTo(n,88),t.lineTo(n+46,0),t.stroke(),t.fillStyle="#1f252e",t.fillRect(n-3,84,6,48),t.fillStyle="#111317",t.beginPath(),t.roundRect(n-16,74,24,34,6),t.fill(),t.beginPath(),t.roundRect(n-14,114,22,32,6),t.fill(),t.fillStyle="#2b323d",t.beginPath(),t.roundRect(n-12,79,16,24,4),t.fill(),t.beginPath(),t.roundRect(n-10,119,14,22,4),t.fill(),t.fillStyle="#111317",t.fillRect(n-8,106,8,10),t.fillRect(n+4,72,6,76);const s=n+62,o=104;t.fillStyle="#1e2736",t.strokeStyle="#eef2f6",t.lineWidth=3,t.beginPath(),t.moveTo(s-16,o-18),t.lineTo(s+16,o-18),t.lineTo(s+14,o+6),t.lineTo(s,o+20),t.lineTo(s-14,o+6),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#ffffff",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("1897",s,o+3),t.restore()};return e(0),e(512),qe(i,1,1,!0)}function xv(){const i=Ce(256,256),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#c8e4f5"),e.addColorStop(.35,"#8ac6eb"),e.addColorStop(.65,"#3b88c9"),e.addColorStop(1,"#1c4d8c"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#eaf6ff",t.beginPath(),t.moveTo(0,145),t.lineTo(48,86),t.lineTo(95,128),t.lineTo(148,72),t.lineTo(205,124),t.lineTo(256,92),t.lineTo(256,150),t.lineTo(0,150),t.closePath(),t.fill(),t.fillStyle="#0e2b59",t.fillRect(0,118,256,68),t.textAlign="center",t.fillStyle="#ffffff",t.font="900 38px Impact, sans-serif",t.fillText("BUSCH",128,154),t.fillStyle="#a8dcff",t.font="bold 18px sans-serif",t.fillText("L I G H T",128,178),qe(i,1,1,!0)}function yv(i="#3a1b2c",t="#d6b8c4",e="#70344e"){const n=Ce(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256);for(let o=0;o<420;o++){const a=(o*53+o%7*19)%256,r=(o*97+o%11*13)%256;s.fillStyle=o%3===0?t:e,s.globalAlpha=o%3===0?.65:.45,s.beginPath(),s.arc(a,r,o%4===0?2.1:1.3,0,Math.PI*2),s.fill()}return s.globalAlpha=1,qe(n,2,2,!0)}function Mv(i,t){const e=Ce(256,256),n=e.getContext("2d"),s=new Li(e);if(s.colorSpace=Ke,(()=>{const a=i.gender==="female",r=i.role==="enemy";n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256),n.fillStyle=a?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.14)",n.beginPath(),n.arc(82,144,22,0,Math.PI*2),n.arc(174,144,22,0,Math.PI*2),n.fill(),i.elderly&&(n.strokeStyle="rgba(110, 68, 48, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(86,56),n.quadraticCurveTo(128,50,170,56),n.moveTo(92,70),n.quadraticCurveTo(128,65,164,70),n.moveTo(92,152),n.quadraticCurveTo(84,178,94,196),n.moveTo(164,152),n.quadraticCurveTo(172,178,162,196),n.stroke()),n.strokeStyle=i.hairColor||"#2a1f1a",n.lineWidth=a?5:8,n.lineCap="round",n.beginPath(),a?(n.moveTo(64,96),n.quadraticCurveTo(86,86,110,95),n.moveTo(192,96),n.quadraticCurveTo(170,86,146,95)):(n.moveTo(64,r?92:96),n.lineTo(108,r?102:94),n.moveTo(192,r?92:96),n.lineTo(148,r?102:94)),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(88,118,15,a?11:10,0,0,Math.PI*2),n.ellipse(168,118,15,a?11:10,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(a?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(88,118,7.6,0,Math.PI*2),n.arc(168,118,7.6,0,Math.PI*2),n.fill(),n.fillStyle="#111318",n.beginPath(),n.arc(88,118,3.8,0,Math.PI*2),n.arc(168,118,3.8,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(91,115,2.3,0,Math.PI*2),n.arc(171,115,2.3,0,Math.PI*2),n.fill(),a&&(n.strokeStyle="#1c120d",n.lineWidth=3.5,n.beginPath(),n.arc(88,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke(),n.beginPath(),n.arc(168,120,15,Math.PI*1.12,Math.PI*1.88),n.stroke()),n.strokeStyle="rgba(90, 50, 30, 0.35)",n.lineWidth=3.5,n.beginPath(),n.moveTo(128,118),n.lineTo(123,146),n.lineTo(134,148),n.stroke(),i.beard&&!a?(n.fillStyle=i.beardColor||i.hairColor||"#2a1f1a",n.globalAlpha=.85,n.beginPath(),n.moveTo(56,154),n.quadraticCurveTo(64,232,128,236),n.quadraticCurveTo(192,232,200,154),n.quadraticCurveTo(165,168,128,164),n.quadraticCurveTo(91,168,56,154),n.fill(),n.globalAlpha=1):i.chinstrap&&!a?(n.strokeStyle=i.beardColor||i.hairColor||"#1e1916",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(58,142),n.quadraticCurveTo(68,220,128,224),n.quadraticCurveTo(188,220,198,142),n.stroke()):i.stubble&&!a&&(n.fillStyle=i.beardColor||i.hairColor||"#33251c",n.globalAlpha=.28,n.beginPath(),n.moveTo(64,156),n.quadraticCurveTo(72,224,128,228),n.quadraticCurveTo(184,224,192,156),n.quadraticCurveTo(158,170,128,166),n.quadraticCurveTo(98,170,64,156),n.fill(),n.globalAlpha=1),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=4,n.beginPath(),n.moveTo(98,174),n.lineTo(158,174),n.quadraticCurveTo(154,198,128,200),n.quadraticCurveTo(102,198,98,174),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=a?"#b3434a":i.beard?"#e0b09a":"#5e2c24",n.lineWidth=a?7:6,n.beginPath(),r?(n.moveTo(100,184),n.quadraticCurveTo(128,174,156,186)):a?(n.moveTo(104,178),n.quadraticCurveTo(128,194,152,178)):(n.moveTo(102,180),n.quadraticCurveTo(128,192,154,178)),n.stroke()),i.glasses&&(n.strokeStyle="#18181b",n.lineWidth=5,n.strokeRect(64,102,48,32),n.strokeRect(144,102,48,32),n.beginPath(),n.moveTo(112,116),n.lineTo(144,116),n.stroke()),s.needsUpdate=!0})(),i.photoUrl){const a=new Image;a.crossOrigin="anonymous",a.onload=()=>{n.fillStyle=i.skinTone||"#e5b894",n.fillRect(0,0,256,256);const r=Math.min(a.width,a.height),l=r*.84,h=r*.9,c=(a.width-l)*.5,u=(a.height-h)*.56,d=Ce(256,256),f=d.getContext("2d");f.drawImage(a,c,u,l,h,8,6,240,244),f.globalCompositeOperation="destination-in";const g=f.createRadialGradient(128,126,70,128,128,120);g.addColorStop(0,"rgba(0,0,0,1)"),g.addColorStop(.74,"rgba(0,0,0,1)"),g.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=g,f.fillRect(0,0,256,256),n.drawImage(d,0,0),s.needsUpdate=!0},a.src=i.photoUrl}return s}function Sv(i){const t=new Gt;i.add(t);const e=15,n=8.8,s=4.2,o=j1(),a=Q1(),r=dh("#7d1e22","#9e2a2e"),l=dh("#24474e","#315c66"),h=tv(),c=ev(),u=fh(!0),d=fh(!1),f=new lt({color:3875347,roughness:.62,metalness:.08}),g=new lt({color:8868391,roughness:.55,metalness:.05}),v=new lt({color:14212838,roughness:.16,metalness:.92}),m=new lt({color:14066756,roughness:.28,metalness:.85}),p=new lt({color:6952219,roughness:.36,metalness:.05}),_=new lt({color:1711136,roughness:.45,metalness:.65}),T=new D(new Ge(e,n),new lt({map:o.map,roughnessMap:o.roughnessMap,bumpMap:o.roughnessMap,bumpScale:.028,roughness:.56,metalness:.16}));T.rotation.x=-Math.PI/2,T.receiveShadow=!0,t.add(T);const x=new lt({color:3875858,roughness:.06,metalness:.28,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),L=new Ki(1,20);[{x:-3.2,z:-.35,sx:1.35,sz:.75,rot:.2},{x:-.8,z:.65,sx:1.15,sz:.68,rot:-.4},{x:2.4,z:-.6,sx:1.45,sz:.85,rot:.55},{x:4.1,z:2.35,sx:.95,sz:.62,rot:-.25}].forEach(I=>{const K=new D(L,x);K.rotation.x=-Math.PI/2,K.rotation.z=I.rot,K.scale.set(I.sx,I.sz,1),K.position.set(I.x,.005,I.z),K.receiveShadow=!0,t.add(K)});const C=new D(new Ge(e,n),new lt({map:h,roughness:.9,metalness:.05}));C.rotation.x=Math.PI/2,C.position.y=s,t.add(C);const R=new lt({map:l,roughness:.82}),B=new lt({map:r,roughness:.82}),w=new lt({map:a,roughness:.65}),M=new D(new Ge(8.7,s),R);M.position.set(-3.15,s/2,-n/2),M.receiveShadow=!0,t.add(M);const U=new D(new Ge(6.3,s-1.15),B);U.position.set(4.35,1.15+(s-1.15)/2,-n/2),U.receiveShadow=!0,t.add(U);const N=new D(new Ge(6.3,1.15),w);N.position.set(4.35,1.15/2,-n/2+.01),N.receiveShadow=!0,t.add(N);const k=new D(new Ot(.24,s,.28),g);k.position.set(1.2,s/2,-n/2+.14),k.castShadow=!0,t.add(k);const F=new D(new Ge(n,s-1.15),B);F.rotation.y=-Math.PI/2,F.position.set(e/2,1.15+(s-1.15)/2,0),F.receiveShadow=!0,t.add(F);const q=new D(new Ge(n,1.15),w);q.rotation.y=-Math.PI/2,q.position.set(e/2-.01,1.15/2,0),q.receiveShadow=!0,t.add(q);const W=new D(new Ge(n,s),R);W.rotation.y=Math.PI/2,W.position.set(-e/2,s/2,0),W.receiveShadow=!0,t.add(W);const j=new D(new Ot(.14,2.1,2.4),f);j.position.set(-e/2+.06,1.9,2.4),t.add(j);const Z=new D(new Ge(2.15,1.85),new lt({color:1451066,emissive:2374494,emissiveIntensity:.7,roughness:.15}));Z.rotation.y=Math.PI/2,Z.position.set(-e/2+.14,1.9,2.4),t.add(Z);const ht=new Gt;t.add(ht);const Ct=7.4,Ut=-2.9,Lt=-1.95,Me=new D(new Ot(Ct,1.06,.72),f);Me.position.set(Ut,.53,Lt),Me.castShadow=!0,Me.receiveShadow=!0,ht.add(Me);for(let I=0;I<6;I++){const K=Ut-Ct/2+.65+I*1.22,rt=new D(new Ot(1.02,.76,.04),g);rt.position.set(K,.52,Lt+.37),ht.add(rt)}const Q=new D(new Ot(Ct+.24,.09,.96),new ha({map:c,bumpMap:c,bumpScale:.012,roughness:.18,metalness:.06,clearcoat:.92,clearcoatRoughness:.14}));Q.position.set(Ut,1.1,Lt+.06),Q.castShadow=!0,Q.receiveShadow=!0,ht.add(Q);const mt=new D(new Ot(Ct+.1,.028,.03),new He({color:16757575}));mt.position.set(Ut,1.035,Lt+.41),ht.add(mt);const Dt=new Xn(2672895,3.4,7.8,1.5);Dt.position.set(-2.9,2.55,-2.95),ht.add(Dt);const xt=new D(new Bt(.025,.025,Ct,12),m);xt.rotation.z=Math.PI/2,xt.position.set(Ut,.18,Lt+.48),ht.add(xt),[-4.3,-1.55].forEach(I=>{const K=new Gt;K.position.set(I,1.15,Lt-.18);const rt=new D(new Bt(.06,.08,.44,14),v);rt.position.y=.22,K.add(rt);const at=new D(new Ot(.54,.1,.1),v);at.position.y=.44,K.add(at);const pt=[13908012,15908396,2516408,2853454];for(let vt=0;vt<4;vt++){const G=-.2+vt*.135,zt=new D(new Bt(.015,.015,.09,8),v);zt.rotation.x=Math.PI/2.6,zt.position.set(G,.42,.08),K.add(zt);const jt=new D(new Bt(.018,.012,.18,8),new lt({color:pt[vt],roughness:.3}));jt.rotation.x=-.25,jt.position.set(G,.56,.06),K.add(jt)}ht.add(K)});const me=new D(new Ot(7.6,.96,.68),g);me.position.set(-3,.48,-4.02),me.receiveShadow=!0,ht.add(me);const Jt=new D(new Ot(7.6,2,.22),f);Jt.position.set(-3,1.96,-4.26),ht.add(Jt);const De=[14256683,3902538,13186347,5022681,15454584,9190300,15262936],Pe=new Bt(.032,.038,.24,8),ae=De.map(I=>new lt({color:I,emissive:I,emissiveIntensity:.16,roughness:.14,metalness:.12})),O=new Ot(7.2,.04,.24);for(let I=0;I<3;I++){const K=1.18+I*.34,rt=new D(O,g);rt.position.set(-3,K,-4.12),ht.add(rt);for(let at=0;at<22;at++){const pt=-6.2+at*.3+I%2*.08;if(I===2&&pt>-4.6&&pt<-1.4)continue;const vt=ae[(at*3+I*5)%ae.length],G=new D(Pe,vt);G.position.set(pt,K+.14,-4.1),ht.add(G)}}const se=new Jf().load("./ice-and-fuel-logo.jpg");se.colorSpace=Ke,se.anisotropy=8;const re=new D(new Ot(2.95,1.9,.08),new lt({color:461069,roughness:.25,metalness:.3}));re.position.set(-2.95,2.52,-4.16),ht.add(re);const Ft=new D(new Ge(2.8,1.85),new lt({map:se,emissiveMap:se,emissive:new ie(13629183),emissiveIntensity:1.45,roughness:.15}));Ft.position.set(-2.95,2.52,-4.11),ht.add(Ft);const Te=new Xn(4638975,2.6,6.2,1.6);Te.position.set(-2.95,2.5,-3.55),ht.add(Te);const Nt=new D(new Ge(1.75,1.25),new lt({map:se,emissiveMap:se,emissive:new ie(13629183),emissiveIntensity:1.5,roughness:.15}));Nt.rotation.y=Math.PI/2,Nt.position.set(-e/2+.17,1.95,2.4),t.add(Nt);const P=new D(new Ot(7.8,.24,.24),f);P.position.set(-2.9,3.25,Lt+.15),ht.add(P);const y=[],X=[16728128,4368639,4581482,16765503,16736968],nt=new ge(.036,7,7);for(let I=0;I<28;I++){const K=I/27,rt=-6.6+K*7.4,at=Math.sin(K*6*Math.PI)*.09,pt=X[I%X.length],vt=new D(nt,new lt({color:pt,emissive:pt,emissiveIntensity:2.2}));vt.position.set(rt,3.12-Math.abs(at),Lt+.28),ht.add(vt),y.push({mesh:vt,phase:I*.65})}const ot=ov(),tt=av(),kt=new Bt(.012,.012,1.35,6),yt=new ge(.24,16,12,0,Math.PI*2,0,Math.PI*.62),Pt=new Bt(.21,1.18,2.25,18,1,!0),de=[];[-5.7,-3.9,-2.1,-.3].forEach(I=>{const K=new D(kt,_);K.position.set(I,s-.68,Lt+.08),t.add(K);const rt=new D(yt,new lt({color:16766062,emissive:16758840,emissiveIntensity:1.55,roughness:.28,side:on}));rt.position.set(I,2.75,Lt+.08),t.add(rt);const at=new He({map:ot,color:16764784,transparent:!0,opacity:.24,blending:Yi,depthWrite:!1,side:on}),pt=new D(Pt,at);pt.position.set(I,1.58,Lt+.08),t.add(pt);const vt=new Xn(16758861,4.4,7.5,1.7);vt.position.set(I,2.55,Lt+.15),t.add(vt),de.push({light:vt,baseIntensity:4.4,dome:rt,hazeMat:at})});const wt=120,Vt=new Float32Array(wt*3),Wt=new Float32Array(wt*3),Et=new Float32Array(wt*3),oe=new ie;for(let I=0;I<wt;I++){const K=(Math.random()-.5)*13.6,rt=.45+Math.random()*3.1,at=-3.6+Math.random()*7.2;Vt[I*3]=K,Vt[I*3+1]=rt,Vt[I*3+2]=at,Et[I*3]=Math.random()*Math.PI*2,Et[I*3+1]=.055+Math.random()*.09,Et[I*3+2]=K,K>-4.6&&K<-1.2&&at<-2.2&&Math.random()<.45?oe.setHex(10281727):oe.setHSL(.095+Math.random()*.035,.88,.68+Math.random()*.18),Wt[I*3]=oe.r,Wt[I*3+1]=oe.g,Wt[I*3+2]=oe.b}const te=new hn;te.setAttribute("position",new Fn(Vt,3)),te.setAttribute("color",new Fn(Wt,3));const we=new lu({size:.095,map:tt,vertexColors:!0,transparent:!0,opacity:.55,blending:Yi,depthWrite:!1,sizeAttenuation:!0}),z=new Rf(te,we);t.add(z);const ut=[];[-5.8,-4.6,-3.3,-2.1,-.7,.3].forEach((I,K)=>{const rt=new Gt;rt.position.set(I,0,Lt+.92);const at=new D(new Bt(.05,.24,.68,12),_);at.position.y=.34,rt.add(at);const pt=new D(new vi(.18,.015,8,16),v);pt.rotation.x=Math.PI/2,pt.position.y=.24,rt.add(pt);const vt=new D(new Bt(.22,.21,.09,14),p);vt.position.y=.72,vt.castShadow=!0,rt.add(vt),t.add(rt),ut.push({mesh:rt,originPos:rt.position.clone(),originRot:rt.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.32,mass:1.6,kind:"furniture",floorY:0})});const et=new lt({color:16037436,emissive:7029504,emissiveIntensity:.22,roughness:.12,metalness:.1}),At=new lt({color:16775398,roughness:.85}),St=new Bt(.052,.038,.18,10),ee=new Bt(.054,.052,.035,10),Ue=new Bt(.036,.036,.17,10),$e=new Bt(.014,.034,.11,8),dt=new Bt(.0375,.0375,.072,10),Mt=new Bt(.016,.016,.014,8),Zt=new lt({color:9391384,emissive:4530693,emissiveIntensity:.35,roughness:.14,metalness:.18}),fe=new lt({color:2521658,emissive:998170,emissiveIntensity:.35,roughness:.14,metalness:.18}),Re=new lt({color:16183003,roughness:.72}),ce=new lt({color:14264376,roughness:.28,metalness:.78});function Oe(I,K,rt,at=!1){const pt=new Gt;pt.position.set(I,K,rt);const vt=at?fe:Zt,G=new D(Ue,vt);G.position.y=.085,G.castShadow=!0,pt.add(G);const zt=new D($e,vt);zt.position.y=.215,pt.add(zt);const jt=new D(dt,Re);jt.position.y=.09,pt.add(jt);const pe=new D(Mt,ce);return pe.position.y=.275,pt.add(pe),t.add(pt),ut.push({mesh:pt,originPos:pt.position.clone(),originRot:pt.rotation.clone(),vel:new E,angVel:new E,knocked:!1,shattered:!1,radius:.16,mass:.38,kind:"small",isGlass:!0,isBottle:!0,glassTint:at?3717206:13204264,floorY:.08}),pt}[[-4.85,1.15,Lt+.34,!1],[-3.15,1.15,Lt+.36,!0],[-1.75,1.15,Lt+.32,!1],[-.25,1.15,Lt+.34,!0],[4.42,.79,-2.92,!1],[3.88,.79,-3.12,!0],[4.35,.79,1.32,!1],[5.05,.79,1.05,!0]].forEach(([I,K,rt,at])=>Oe(I,K,rt,at));const bn=cv(),Cn=new Bt(.068,.068,.008,12),vn=new lt({map:bn,roughness:.85}),Un=hv(),Tn=new lt({color:12066338,roughness:.48}),_o=new lt({map:Un,roughness:.82}),xo=new lt({color:11877396,emissive:3017474,emissiveIntensity:.22,roughness:.22,metalness:.08}),Ma=new lt({color:16184298,roughness:.3}),Sa=new lt({color:16776693,roughness:.45}),yo=new Bt(.155,.125,.065,12),ba=new mn(.024,.055,4,6),Ta=new Bt(.032,.025,.034,8),wa=new Ki(.028,8);function b(I,K,rt){const at=new D(Cn,vn);return at.position.set(I,K,rt),at.rotation.y=Math.random()*Math.PI*2,t.add(at),ut.push({mesh:at,originPos:at.position.clone(),originRot:at.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.09,mass:.18,kind:"small",isGlass:!1,floorY:.01}),at}function H(I,K,rt,at=0){const pt=new Gt;pt.position.set(I,K,rt),pt.rotation.y=at;const vt=new D(yo,Tn);vt.scale.set(1.25,1,.82),vt.position.y=.032,vt.castShadow=!0,pt.add(vt);const G=new D(yo,_o);G.scale.set(1.16,.82,.74),G.position.y=.046,pt.add(G),[[-.07,.072,-.02,.4,.8,1.2],[.01,.08,-.03,-.5,.2,1.4],[.07,.072,.01,.3,-.6,1.15],[-.04,.078,.04,-.2,1.1,1.35],[.03,.086,.035,.6,-.9,1.05],[-.01,.098,0,.15,.45,1.48]].forEach(([ke,Ye,Nn,ac,id,sd])=>{const ka=new D(ba,xo);ka.position.set(ke,Ye,Nn),ka.rotation.set(ac,id,sd),pt.add(ka)});const jt=new D(Ta,Ma);jt.position.set(.115,.068,-.035),pt.add(jt);const pe=new D(wa,Sa);return pe.rotation.x=-Math.PI/2,pe.position.set(.115,.086,-.035),pt.add(pe),t.add(pt),ut.push({mesh:pt,originPos:pt.position.clone(),originRot:pt.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.2,mass:.45,kind:"small",isGlass:!1,floorY:.05}),pt}function Y(I,K,rt,at=!1){const pt=new Gt;pt.position.set(I,K,rt);const vt=new D(St,at?new lt({color:16765517,emissive:16755224,emissiveIntensity:1.4,roughness:.12}):et);vt.position.y=.09,pt.add(vt);const G=new D(ee,At);return G.position.y=.19,pt.add(G),t.add(pt),pt}[-5.95,-5.2,-4.45,-3.6,-2.5,-1.75,-.9,-.15,.45].forEach((I,K)=>{const rt=Y(I,1.15,Lt+.22,!1);ut.push({mesh:rt,originPos:rt.position.clone(),originRot:rt.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.16,mass:.4,kind:"small",isGlass:!0,onBarTop:!0,floorY:.08}),K%2===0&&b(I+.16,1.15,Lt+.34)});const $=Y(-2.9,1.15,Lt+.34,!0),V=new Xn(16758835,2.2,2.5);V.position.set(0,.35,0),$.add(V);const st=new Gt;st.position.set(1.22,0,-1.62),st.rotation.set(.24,.3,-.18);const bt=new lt({color:14264428,emissive:4861448,emissiveIntensity:.25,roughness:.38,metalness:.05}),Rt=new lt({color:1776415,roughness:.85}),It=new lt({color:13116452,roughness:.4}),Qt=new D(new Bt(.044,.022,.72,12),bt);Qt.position.y=.68,Qt.castShadow=!0,st.add(Qt);const ne=new D(new ge(.044,12,8),bt);ne.position.y=1.04,st.add(ne);const Xt=new D(new Bt(.031,.029,.06,12),It);Xt.position.y=.56,st.add(Xt);const ve=new D(new Bt(.022,.019,.32,10),Rt);ve.position.y=.17,st.add(ve);const Se=new D(new Bt(.03,.028,.03,10),Rt);Se.position.y=.015,st.add(Se);const Xe=new Xn(16764756,1.8,2.4);Xe.position.set(0,.65,.18),st.add(Xe),t.add(st);const Fe=mh("hockey"),_e=mh("baseball"),Yt=[Fe,_e];function Je(I){for(const K of Yt)K.update(I)}const Ee=new He({color:3997550}),Pn=new ge(.014,6,6);function Qn(I,K,rt,at,pt,vt=1){const G=new Gt;G.position.set(I,K,rt),G.rotation.y=at;const zt=new D(new Ot(1.5*vt,.88*vt,.08),_);G.add(zt);const jt=new D(new Ge(1.4*vt,.78*vt),new lt({map:pt,emissiveMap:pt,emissive:16777215,emissiveIntensity:.78,roughness:.16}));jt.position.z=.045,G.add(jt);const pe=new D(Pn,Ee);return pe.position.set(.64*vt,-.41*vt,.046),G.add(pe),t.add(G),G}Qn(-5.5,3.05,-4.25,.12,Fe.texture,1),Qn(-.4,3.05,-4.25,-.1,_e.texture,1),Qn(4.4,2.55,-4.3,-.06,Fe.texture,1.15);function ln(I,K,rt,at,pt,vt,G,zt,jt){const pe=nv(pt,vt,G,zt),ke=new D(new Ot(1.35,.68,.06),new lt({map:pe,emissiveMap:pe,emissive:16777215,emissiveIntensity:1.35,roughness:.2}));ke.position.set(I,K,rt),ke.rotation.y=at,t.add(ke);const Ye=new Xn(jt,1.9,4.6,1.6);return Ye.position.set(I,K,rt),Ye.translateZ(.35),t.add(Ye),{sign:ke,glow:Ye}}ln(-6.6,2.8,-4.3,0,"Yuengling","TRADITIONAL LAGER","#ff5436","#ffd24c",16736819),ln(2.3,2.75,-4.32,0,"Leinenkugel's","CHIPPEWA FALLS","#ff64c4","#4cd6ff",16735928),ln(7.42,2.65,-1.6,-Math.PI/2,"SOL","CERVEZA · KIRKWOOD","#ffe047","#ff5436",16762419);const Mi=rv(),Ne=new lt({map:Mi,emissiveMap:Mi,emissive:new ie(16750694),emissiveIntensity:1.65,roughness:.18}),_n=new D(new Ot(1.38,.58,.07),Ne);_n.position.set(6.32,3.05,-4.32),t.add(_n);const xn=new He({map:tt,color:16731179,transparent:!0,opacity:.42,blending:Yi,depthWrite:!1}),nn=new D(new Ge(2.35,1.35),xn);nn.position.set(6.32,3.05,-4.37),t.add(nn);const un=new Ge(1.18,.48),zs={cardinals:xr("cardinals"),blues:xr("blues"),kirkwood:xr("kirkwood")};function wn(I,K,rt,at,pt,vt){const G=new D(un,new lt({map:zs[vt],transparent:!0,alphaTest:.15,roughness:.85}));return G.position.set(I,K,rt),G.rotation.y=at,G.rotation.z=pt,t.add(G),G}wn(2.3,3.55,-4.37,0,-.05,"cardinals"),wn(4.4,3.48,-4.37,0,.04,"blues"),wn(7.46,3.22,.85,-Math.PI/2,-.06,"cardinals"),wn(7.46,3.08,2.55,-Math.PI/2,.05,"blues"),wn(-7.46,3.35,.55,Math.PI/2,.04,"kirkwood"),wn(-7.46,3.45,2.4,Math.PI/2,-.05,"cardinals");const Fu=new Ot(.76,.94,.045),ku=new Ge(.72,.9);function Gs(I,K,rt,at,pt,vt=1){const G=new Gt;G.position.set(I,K,rt),G.rotation.y=at,G.scale.setScalar(vt);const zt=new D(Fu,f);G.add(zt);const jt=lv(pt),pe=new D(ku,new lt({map:jt,roughness:.42,metalness:.05}));return pe.position.z=.025,G.add(pe),t.add(G),G}Gs(2.3,1.78,-4.35,0,"busch",.92),Gs(7.45,2.24,-3.12,-Math.PI/2,"hockey_jersey",1.05),Gs(7.45,1.88,-.42,-Math.PI/2,"wing_night",.9),Gs(-7.45,2.48,.55,Math.PI/2,"kirkwood_train",.95),Gs(-7.45,2.42,-1.15,Math.PI/2,"busch",.88);const zu=sv(),Ea=new D(new Ot(1.65,1.08,.06),new lt({map:zu,roughness:.85}));Ea.position.set(7.44,2.15,.85),Ea.rotation.y=-Math.PI/2,t.add(Ea);const Gu=uv(),Aa=new D(new Ot(.86,.86,.06),f);Aa.position.set(7.44,1.95,2.55),Aa.rotation.y=-Math.PI/2,t.add(Aa);const Ca=new D(new Bt(.32,.32,.04,24),new lt({map:Gu,roughness:.7}));Ca.rotation.z=Math.PI/2,Ca.position.set(7.39,1.95,2.55),t.add(Ca);const kn=new Gt;kn.position.set(6.65,0,-3.55),kn.rotation.y=-.58,kn.rotation.x=-.09;const Hu=iv(),Xl=new mn(.28,1.55,8,16);Xl.scale(1,1,.16);const Pa=new D(Xl,new lt({color:16038948,roughness:.28,metalness:.08}));Pa.position.y=1.08,Pa.castShadow=!0,kn.add(Pa);const ql=new D(new Ge(.5,1.72),new lt({map:Hu,roughness:.24,metalness:.06}));ql.position.set(0,1.08,.048),kn.add(ql),t.add(kn),ut.push({mesh:kn,originPos:kn.position.clone(),originRot:kn.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.35,mass:1.4,kind:"furniture",floorY:.06});const Yl=[{minX:-6.7,maxX:.9,minZ:-4.4,maxZ:-1.35},{minX:3.3,maxX:5,minZ:-4.4,maxZ:-3.55}];function $l(I,K,rt=!0){const at=new Gt;at.position.set(I,0,K);const pt=new D(new Bt(.06,.08,.74,10),_);pt.position.y=.37,at.add(pt);const vt=new D(new Ot(.62,.05,.62),_);vt.position.y=.025,at.add(vt);const G=new D(new Ot(1.38,.06,.96),new lt({map:rt?u:d,roughness:.34,metalness:.06}));G.position.y=.76,G.castShadow=!0,G.receiveShadow=!0,at.add(G);const zt=new D(new Bt(.032,.036,.19,8),new lt({color:13378082,roughness:.35}));zt.position.set(I-.18,.89,K-.18),t.add(zt);const jt=new D(new Bt(.032,.036,.19,8),new lt({color:15120418,roughness:.35}));jt.position.set(I-.07,.89,K-.22),t.add(jt);const pe=new D(new Ot(.11,.15,.09),v);pe.position.set(I+.12,.86,K-.2),t.add(pe);const ke=Y(I+.34,.795,K+.14,!1);return b(I+.34,.793,K+.14),b(I-.36,.793,K+.22),H(I-.22,.79,K+.12,rt?.22:-.35),[{mesh:zt,isGlass:!1},{mesh:jt,isGlass:!1},{mesh:pe,isGlass:!1},{mesh:ke,isGlass:!0}].forEach(({mesh:Ye,isGlass:Nn})=>{ut.push({mesh:Ye,originPos:Ye.position.clone(),originRot:Ye.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.15,mass:.3,kind:"small",isGlass:Nn,floorY:.08})}),t.add(at),ut.push({mesh:at,originPos:at.position.clone(),originRot:at.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.72,mass:4.2,kind:"table",floorY:0}),at}function Mo(I,K,rt){const at=new Gt;at.position.set(I,0,K),at.rotation.y=rt;const pt=new D(new Ot(.52,.09,.5),p);pt.position.y=.46,pt.castShadow=!0,at.add(pt);const vt=new D(new Ot(.52,.46,.09),p);vt.position.set(0,.72,-.22),vt.castShadow=!0,at.add(vt);for(const G of[-.21,.21])for(const zt of[-.2,.2]){const jt=new D(new Bt(.018,.018,.45,6),_);jt.position.set(G,.225,zt),at.add(jt)}return t.add(at),ut.push({mesh:at,originPos:at.position.clone(),originRot:at.rotation.clone(),vel:new E,angVel:new E,knocked:!1,radius:.34,mass:1.5,kind:"furniture",floorY:0}),at}const Kl=new D(new Ot(1.7,.52,.64),p);Kl.position.set(4.15,.26,-3.9),t.add(Kl);const Zl=new D(new Ot(1.7,.62,.14),p);Zl.position.set(4.15,.78,-4.18),t.add(Zl),$l(4.15,-3.05,!0),Mo(3.6,-2.25,Math.PI),Mo(4.7,-2.25,Math.PI);const Ra=$l(4.7,1.2,!1);Mo(4.7,2.05,Math.PI),Mo(5.85,1.2,-Math.PI/2);const je=new Gt;je.position.set(-6.88,0,.55),je.rotation.y=Math.PI/2;const La=new D(new Ot(.98,1.56,.6),new ha({color:3874066,roughness:.38,metalness:.12,clearcoat:.55}));La.position.y=.78,La.castShadow=!0,je.add(La),[-.46,.46].forEach(I=>{const K=new D(new Bt(.032,.032,1.48,10),v);K.position.set(I,.76,.3),je.add(K)});for(let I=0;I<5;I++){const K=new D(new Ot(.66,.022,.025),m);K.position.set(0,.22+I*.082,.31),je.add(K)}const So=new lt({color:16754219,emissive:16743196,emissiveIntensity:2.2}),Jl=new D(new vi(.44,.055,10,22,Math.PI),So);Jl.position.set(0,1.32,.3),je.add(Jl);const Ia=new lt({color:5431551,emissive:2013439,emissiveIntensity:1.8}),jl=new D(new vi(.35,.026,8,18,Math.PI),Ia);jl.position.set(0,1.32,.31),je.add(jl);const Vu=new lt({color:2522296,emissive:1468600,emissiveIntensity:1.15,roughness:.16,metalness:.25}),bo=new D(new Ge(.7,.64),Vu);bo.position.set(0,1.04,.31),je.add(bo);const To=[],Wu=[16730972,16754219,16769126,5173921,5427711,13073919];for(let I=0;I<6;I++){const K=new D(new Ot(.068,.24,.02),new He({color:Wu[I]}));K.position.set(-.225+I*.09,.86,.325),je.add(K),To.push(K)}const Ii=new Gt;Ii.position.set(0,1.24,.325);const Ql=new D(new Bt(.15,.15,.012,18),new lt({color:1315864,roughness:.25,metalness:.55}));Ql.rotation.x=Math.PI/2,Ii.add(Ql);const tc=new D(new Bt(.055,.055,.016,14),new He({color:16762939}));tc.rotation.x=Math.PI/2,Ii.add(tc),je.add(Ii);const Qi=new Gt,ec=new D(new Ge(.72,.66),new He({color:592141}));ec.position.set(0,1.04,.315),Qi.add(ec);for(let I=0;I<6;I++){const K=new D(new mo(.065,.22,3),new lt({color:9167615,roughness:.1,metalness:.5,transparent:!0,opacity:.72}));K.position.set(-.26+I*.105,I%2===0?1.32:.76,.328),K.rotation.z=I%2===0?Math.PI+(I-2.5)*.15:(I-2.5)*.15,Qi.add(K)}Qi.visible=!1,je.add(Qi);const ts=new Xn(16747566,2.8,5.2,1.5);ts.position.set(0,1.2,.62),je.add(ts),t.add(je),Yl.push({minX:-7.5,maxX:-6.4,minZ:-.05,maxZ:1.15});const wo=[],Xu=[16730972,16762939,5173921,5427711];for(let I=0;I<4;I++){const K=new Gt,rt=new D(new Bt(.14,.14,.012,16),new lt({color:1381658,roughness:.22,metalness:.55}));K.add(rt);const at=new D(new Bt(.05,.05,.016,12),new He({color:Xu[I]}));K.add(at),K.visible=!1,t.add(K),wo.push({mesh:K,vel:new E,angVel:new E,active:!1})}let Hs=!1,Da=0,Ua=null;function qu(){const I=!Hs;return Hs=!0,je.position.set(-6.96,0,.55),je.rotation.set(-.08,Math.PI/2-.12,-.14),bo.visible=!1,Ii.visible=!1,To.forEach(K=>{K.visible=!1}),Qi.visible=!0,So.emissiveIntensity=.25,Ia.emissiveIntensity=.05,wo.forEach((K,rt)=>{K.active=!0,K.mesh.visible=!0,K.mesh.position.set(-6.3,1.15+rt*.08,.4+(rt-1.5)*.18),K.mesh.rotation.set(Math.random()*2,Math.random()*2,Math.random()*2),K.vel.set(3.8+Math.random()*4.5,2.4+Math.random()*2.8,(Math.random()-.5)*4.6),K.angVel.set((Math.random()-.5)*14,10+Math.random()*10,(Math.random()-.5)*12)}),I}const Na=new He({color:16764749,transparent:!0,opacity:.72,side:on,depthWrite:!1}),zn=new D(new ro(.46,.64,28),Na);zn.rotation.x=-Math.PI/2,zn.position.set(0,.025,0),zn.visible=!1,t.add(zn);function Yu(I,K=16764749){if(!I){zn.visible=!1;return}zn.visible=!0,zn.position.set(I.x,.025,I.z),Na.color.setHex(K)}const Ba=new He({color:16726843,transparent:!0,opacity:.72,side:on,depthWrite:!1}),Gn=new D(new ro(.58,.78,32),Ba);Gn.rotation.x=-Math.PI/2,Gn.position.set(0,.022,0),Gn.visible=!1,t.add(Gn);function $u(I,K=!1){if(!I){Gn.visible=!1;return}Gn.visible=!0,Gn.position.set(I.x,.022,I.z),Ba.color.setHex(K?16766287:16726843)}const nc=[];[[3.8,-1.6],[4.4,1.7]].forEach(([I,K])=>{const rt=new Gt;rt.position.set(I,s-.35,K);const at=new D(new Bt(.03,.03,.35,8),m);at.position.y=.17,rt.add(at);const pt=new D(new Bt(.14,.12,.1,12),m);rt.add(pt);const vt=new Gt;for(let jt=0;jt<4;jt++){const pe=new D(new Ot(.95,.02,.16),f);pe.position.x=.52;const ke=new Gt;ke.rotation.y=jt*Math.PI/2,ke.add(pe),vt.add(ke)}rt.add(vt);const G=new D(new ge(.11,10,10),new lt({color:16770216,emissive:16762467,emissiveIntensity:1.8}));G.position.y=-.1,rt.add(G);const zt=new Xn(16760422,4.8,9.5,1.5);zt.position.y=-.25,rt.add(zt),t.add(rt),nc.push({blades:vt,light:zt,baseIntensity:4.8})});const ic=new jf(16766888,2497052,.85);t.add(ic);const ti=new ep(16766110,1.35);ti.position.set(-1.5,6.2,4.8),ti.castShadow=!0,ti.shadow.mapSize.set(2048,2048),ti.shadow.camera.left=-8.5,ti.shadow.camera.right=8.5,ti.shadow.camera.top=6.5,ti.shadow.camera.bottom=-6.5,ti.shadow.bias=-8e-4,t.add(ti);const sc=new Xn(11024639,1.6,5.5,1.6);sc.position.set(6.4,3.1,-3.5),t.add(sc);const oc=[{id:"bar_counter",label:"BAR SLIDE",pos:new E(-2.9,1.25,-1.25),triggerRadius:2.3,damage:42,tabBonus:15,verb:"slammed down the oak bar!"},{id:"draft_taps",label:"BEER TAPS",pos:new E(-4.3,1.4,-1.25),triggerRadius:2.1,damage:46,tabBonus:20,verb:"doused in Busch Light foam!"},{id:"surfboard",label:"SOL SURFBOARD",pos:new E(6.1,1.25,-2.9),triggerRadius:2.5,damage:50,tabBonus:25,verb:"smacked with the Sol surfboard!",prop:kn},{id:"dining_table",label:"TABLE SLAM",pos:new E(4.55,1,1.15),triggerRadius:2.35,damage:45,tabBonus:20,verb:"power-slammed through the booth table!",prop:Ra},{id:"jukebox",label:"JUKEBOX SMASH",pos:new E(-6.1,1.2,.55),triggerRadius:2.25,damage:44,tabBonus:20,verb:"headbutted into the jukebox!",prop:je}];function Ku(I,K,rt=1){Je(K),nc.forEach((G,zt)=>{G.blades.rotation.y+=I*(zt===0?1.8:-1.5),G.light.intensity=G.baseIntensity*rt}),de.forEach((G,zt)=>{const jt=.96+Math.sin(K*2.5+zt*1.3)*.04;G.light.intensity=G.baseIntensity*rt*jt,G.dome.material.emissiveIntensity=1.55*rt,G.hazeMat&&(G.hazeMat.opacity=.24*rt*jt)}),y.forEach(G=>{const zt=1.3+Math.sin(K*4.2+G.phase)*.9;G.mesh.material.emissiveIntensity=zt*rt});const at=.92+Math.sin(K*6.5)*.05+(Math.sin(K*29)>.96?-.14:0);Ne.emissiveIntensity=1.65*Math.max(.35,rt)*at,xn.opacity=.42*Math.max(.3,rt)*at;const pt=te.attributes.position.array;for(let G=0;G<wt;G++){const zt=G*3,jt=Et[zt],pe=Et[zt+1],ke=Et[zt+2];let Ye=pt[zt+1]+pe*I;Ye>3.65&&(Ye=.45),pt[zt+1]=Ye,pt[zt]=ke+Math.sin(K*.65+jt)*.22}if(te.attributes.position.needsUpdate=!0,we.opacity=.52*Math.max(.15,rt),ti.intensity=1.42*rt,ic.intensity=.9*Math.max(.18,rt),Dt.intensity=3.4*Math.max(.35,rt),!Hs)Ii.rotation.z-=I*3.8,To.forEach((G,zt)=>{const jt=.35+Math.abs(Math.sin(K*(6.2+zt*1.15)+zt*.9))*.95;G.scale.y=jt}),ts.intensity=(2.6+Math.sin(K*5.2)*.45)*rt,ts.color.setHex(16747566);else{const G=Math.sin(K*37)*Math.sin(K*19.3)>.55;ts.intensity=G?3.8:.18,ts.color.setHex(G?7136767:16734754),So.emissiveIntensity=G?2.4:.12,Da-=I,Da<=0&&(Da=.85+Math.random()*1.3,Ua&&Ua(new E(-6.45,1.1+Math.random()*.35,.55+(Math.random()-.5)*.4)))}for(const G of wo)G.active&&(G.vel.y-=13.5*I,G.mesh.position.addScaledVector(G.vel,I),G.mesh.rotation.x+=G.angVel.x*I,G.mesh.rotation.y+=G.angVel.y*I,G.mesh.rotation.z+=G.angVel.z*I,G.mesh.position.y<.015&&(G.mesh.position.y=.015,G.vel.y*=-.3,G.vel.x*=Math.pow(.06,I),G.vel.z*=Math.pow(.06,I),G.angVel.multiplyScalar(Math.pow(.05,I)),G.mesh.rotation.x=gt.lerp(G.mesh.rotation.x,0,Math.min(1,I*10)),G.mesh.rotation.z=gt.lerp(G.mesh.rotation.z,0,Math.min(1,I*10)),G.vel.lengthSq()<.015&&(G.active=!1)));if(zn.visible){const G=1+Math.sin(K*6.5)*.14;zn.scale.set(G,G,1),zn.rotation.z+=I*1.6,Na.opacity=.55+Math.sin(K*6.5)*.22}if(Gn.visible){const G=1+Math.sin(K*8)*.12;Gn.scale.set(G,G,1),Gn.rotation.z-=I*2.2,Ba.opacity=.52+Math.sin(K*8)*.24}$.visible&&($.position.y=1.15+Math.sin(K*3.8)*.04,$.rotation.y+=I*1.4),st.visible&&(Xe.intensity=1.4+Math.sin(K*4.5)*.65);for(const G of ut)if(G.knocked)if(G.kind==="table"){G.mesh.position.x+=G.vel.x*I,G.mesh.position.z+=G.vel.z*I,G.mesh.rotation.y+=G.angVel.y*I,G.mesh.rotation.x=gt.lerp(G.mesh.rotation.x,0,Math.min(1,I*8)),G.mesh.rotation.z=gt.lerp(G.mesh.rotation.z,0,Math.min(1,I*8));const zt=Math.pow(.025,I);G.vel.multiplyScalar(zt),G.angVel.multiplyScalar(zt),G.mesh.position.x=gt.clamp(G.mesh.position.x,-6.4,6.6),G.mesh.position.z=gt.clamp(G.mesh.position.z,-3.15,3.5),G.mesh.position.x<1.35&&G.mesh.position.z<-.7&&(G.mesh.position.z=-.7,G.vel.z=Math.abs(G.vel.z)*.4),G.vel.lengthSq()<.002&&Math.abs(G.angVel.y)<.01&&(G.vel.set(0,0,0),G.angVel.set(0,0,0),G.knocked=!1)}else{G.vel.y-=13.5*I,G.mesh.position.addScaledVector(G.vel,I),G.mesh.rotation.x+=G.angVel.x*I,G.mesh.rotation.y+=G.angVel.y*I,G.mesh.rotation.z+=G.angVel.z*I;const zt=G.floorY??.08;if(G.mesh.position.y<zt){if(G.mesh.position.y=zt,G.isGlass&&!G.shattered&&Math.abs(G.vel.y)>2.1){Fa(G);continue}G.vel.y*=-.25;const jt=Math.pow(.06,I);G.vel.x*=jt,G.vel.z*=jt,G.angVel.multiplyScalar(Math.pow(.05,I))}G.mesh.position.x=gt.clamp(G.mesh.position.x,-7.1,7.1),G.mesh.position.z=gt.clamp(G.mesh.position.z,-3.9,3.9),G.kind==="furniture"&&G.mesh.position.x<1&&G.mesh.position.z<-1.15&&(G.mesh.position.z=-1.15,G.vel.z=Math.abs(G.vel.z)*.35)}const vt=oc.find(G=>G.id==="dining_table");vt&&vt.pos.set(Ra.position.x,1,Ra.position.z)}let Oa=null;function Fa(I){!I||I.shattered||(I.shattered=!0,I.knocked=!1,I.mesh.visible=!1,Oa&&Oa(I.mesh.position.clone().add(new E(0,.12,0)),I.glassTint||16041038))}function Zu(I,K=2.05){let rt=null,at=K;for(const pt of ut){if(!pt.isBottle||pt.shattered||!pt.mesh.visible)continue;const vt=Math.hypot(pt.mesh.position.x-I.x,pt.mesh.position.z-I.z);vt<at&&(at=vt,rt=pt)}return rt}function Ju(I){return!I||I.shattered?!1:(I.shattered=!0,I.knocked=!1,I.mesh.visible=!1,!0)}function es(I,K,rt,at,pt=!0){if(I.shattered)return;I.knocked=!0;const vt=1/Math.max(.4,I.mass||1);if(I.kind==="table"){const G=Math.min(7.5,at*vt*2.2);I.vel.x+=K*G,I.vel.z+=rt*G,I.angVel.y+=(Math.random()-.5)*G*.85,I.mesh.rotation.x+=rt*.08,I.mesh.rotation.z-=K*.08;for(const zt of ut)zt.kind==="small"&&!zt.knocked&&Math.hypot(zt.mesh.position.x-I.mesh.position.x,zt.mesh.position.z-I.mesh.position.z)<.95&&es(zt,K+(Math.random()-.5)*.5,rt+(Math.random()-.5)*.5,at*.75,!0)}else if(I.kind==="furniture"){const G=Math.min(8.5,at*vt*1.45);I.vel.x+=K*G,I.vel.z+=rt*G,pt?(I.vel.y=Math.max(I.vel.y,1.6+Math.random()*1.6),I.angVel.set((Math.random()-.5)*6.5,(Math.random()-.5)*5,(Math.random()-.5)*6.5)):I.angVel.y+=(Math.random()-.5)*3.5}else{const G=Math.min(9.5,at*1.2+1.8);I.vel.set(K*G,2.2+Math.random()*2.5,rt*G),I.angVel.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10)}}function ju(I,K,rt=4.5){let at=!1,pt=!1;for(const vt of ut){const G=Math.hypot(vt.mesh.position.x-I.x,vt.mesh.position.z-I.z);if(G<K+(vt.radius||0)){const zt=vt.mesh.position.x-I.x,jt=vt.mesh.position.z-I.z,pe=Math.hypot(zt,jt)||1,ke=(1-Math.min(1,G/(K+.5)))*rt+1.4;es(vt,zt/pe,jt/pe,ke,!0),vt.isGlass?at=!0:pt=!0}}return at||pt}function Qu(I,K,rt,at,pt=5.5,vt=!1){let G=!1,zt=!1,jt=!1;for(const pe of ut){if(pe.shattered||!pe.mesh.visible)continue;const ke=pe.mesh.position.x-I.x,Ye=pe.mesh.position.z-I.z,Nn=Math.hypot(ke,Ye);if(Nn<=at+(pe.radius||.2)&&((ke*K+Ye*rt)/Math.max(.001,Nn)>.1||Nn<.85)){if(pe.isGlass){Fa(pe),G=!0,zt=!0;continue}es(pe,K,rt,vt?pt*1.45:pt,!0),G=!0,jt=!0}}return{hitSomething:G,hitGlass:zt,hitWood:jt}}function td(I,K,rt,at=!1){const pt=Math.hypot(K.x,K.z);if(!(pt<.45))for(const vt of ut){if(vt.kind==="small")continue;const G=vt.mesh.position.x-I.x,zt=vt.mesh.position.z-I.z,jt=Math.hypot(G,zt),pe=rt+vt.radius;if(jt>.001&&jt<pe){const ke=G/jt,Ye=zt/jt,Nn=pe-jt;vt.kind==="table"?(vt.knocked=!0,vt.mesh.position.x+=ke*Nn*.42,vt.mesh.position.z+=Ye*Nn*.42,vt.vel.x+=ke*(at?pt*.85:pt*.35),vt.vel.z+=Ye*(at?pt*.85:pt*.35),vt.angVel.y+=(Math.random()-.5)*(at?1.8:.4),I.x-=ke*Nn*.58,I.z-=Ye*Nn*.58,at&&es(vt,ke,Ye,4,!0)):es(vt,ke,Ye,at?pt*.95:pt*.38,at||pt>5)}}}function ed(I,K=-1){let rt=!1;for(const at of ut)at.shattered||!at.mesh.visible||at.mesh.position.y>.9&&at.mesh.position.z<-1.15&&Math.abs(at.mesh.position.x-I)<.65&&(at.isGlass?(Fa(at),rt=!0):(es(at,K*.7,.75,6.2,!0),rt=!0));return rt}function nd(){for(const I of ut)I.knocked=!1,I.shattered=!1,I.mesh.visible=!0,I.mesh.position.copy(I.originPos),I.originRot?I.mesh.rotation.copy(I.originRot):I.mesh.rotation.set(0,0,0),I.vel.set(0,0,0),I.angVel.set(0,0,0);$.visible=!0,st.visible=!0,Hs=!1,je.position.set(-6.88,0,.55),je.rotation.set(0,Math.PI/2,0),bo.visible=!0,Ii.visible=!0,To.forEach(I=>{I.visible=!0}),Qi.visible=!1,So.emissiveIntensity=2.2,Ia.emissiveIntensity=1.8,wo.forEach(I=>{I.active=!1,I.mesh.visible=!1}),zn.visible=!1,Gn.visible=!1}return{root:t,bounds:{minX:-6.95,maxX:6.95,minZ:-3.7,maxZ:3.75},colliders:Yl,hotspots:oc,pickupPint:$,pickupBat:st,surfboardGroup:kn,jukebox:je,update:Ku,knockPropsNear:ju,hitPropsInArc:Qu,pushPropsWithMover:td,sweepBarTopAtX:ed,smashJukebox:qu,isJukeboxSmashed:()=>Hs,setHotspotBeacon:Yu,setBossAura:$u,findNearestBottle:Zu,takeBottle:Ju,setOnGlassShatter:I=>{Oa=I},setOnJukeboxSpark:I=>{Ua=I},resetProps:nd}}function yr(i,t=!1){const e=i.attributes.position,n=new E;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s),n.x*=.9,n.y*=1.14,n.z*=1.02;const o=n.x,a=n.y,r=n.z;if(a<.02){const l=Math.min(1,(-a+.02)/.19),h=1-l*l*.28;n.x*=h;const c=Math.exp(-Math.pow((a+.075)/.04,2))*Math.exp(-Math.pow((Math.abs(o)-.1)/.04,2));if(n.x+=Math.sign(o)*c*.012,r>.02){const u=Math.exp(-Math.pow((a+.145)/.045,2))*Math.exp(-Math.pow(o/.065,2));n.z+=u*.028,n.y-=u*.012}}if(a>.02&&a<.13){const l=Math.exp(-Math.pow((Math.abs(o)-.13)/.035,2))*Math.exp(-Math.pow((a-.06)/.05,2));n.x-=Math.sign(o)*l*.012}if(r>.03){const l=Math.exp(-Math.pow((a-.052)/.022,2))*Math.exp(-Math.pow(o/.11,2));n.z+=l*.014;const h=Math.exp(-Math.pow((o+.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2)),c=Math.exp(-Math.pow((o-.054)/.032,2))*Math.exp(-Math.pow((a-.018)/.024,2));n.z-=(h+c)*.015;const u=Math.exp(-Math.pow((o+.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2)),d=Math.exp(-Math.pow((o-.088)/.04,2))*Math.exp(-Math.pow((a+.025)/.035,2));n.z+=(u+d)*.015,n.x+=(d-u)*.01;const f=Math.exp(-Math.pow(o/.024,2))*Math.exp(-Math.pow((a+.008)/.038,2)),g=Math.exp(-Math.pow(o/.026,2))*Math.exp(-Math.pow((a+.042)/.022,2));n.z+=f*.024+g*.034;const v=Math.exp(-Math.pow(o/.044,2))*Math.exp(-Math.pow((a+.092)/.018,2));n.z+=v*.014}if(r<-.02&&a>-.02){const l=Math.exp(-Math.pow((a-.03)/.1,2));n.z-=l*.016}t&&n.multiplyScalar(1.012),e.setXYZ(s,n.x,n.y,n.z)}return i.computeVertexNormals(),i}let Zo=null;function bv(){if(Zo)return Zo;const i=new Bt(.215,.168,.5,14);i.scale(1.06,1,.64);const t=new Bt(.178,.184,.065,14);t.scale(1.07,1,.66);const e=yr(new ge(.165,34,26),!1),n=yr(new ge(.165,30,22,Math.PI*.17,Math.PI*.66,Math.PI*.21,Math.PI*.66),!0),s=yr(new ge(.17,22,16,Math.PI*.08,Math.PI*.84,Math.PI*.58,Math.PI*.42),!1);return s.scale(1.03,1.04,1.06),Zo={shadow:new Ki(.42,18),pelvis:new Bt(.165,.17,.16,12),belt:new Bt(.17,.17,.05,12),beltBuckle:new Ot(.068,.052,.025),chest:i,hem:t,shoulderCap:new ge(.086,10,10),shoulderGlint:new ge(.112,10,8),collar:new vi(.082,.021,8,16),lapel:new Ot(.056,.065,.018),placket:new Ot(.028,.17,.014),zipperPull:new Ot(.014,.024,.014),pocket:new Ot(.068,.072,.012),neck:new Bt(.06,.072,.12,12),skull:e,face:n,ear:new ge(.035,10,10),beardShell:s,star:new Ls(.038,0),sweatDrop:new mo(.016,.044,6),upperArm:new mn(.058,.22,6,10),sleeveCuff:new Bt(.064,.062,.038,10),elbowJoint:new ge(.053,8,8),foreArm:new mn(.048,.2,6,10),fist:new ge(.056,10,10),thumb:new mn(.018,.032,4,6),windupAura:new ge(.115,10,8),thigh:new mn(.076,.3,6,10),kneeJoint:new ge(.068,8,8),shin:new mn(.062,.28,6,10),ankleCuff:new Bt(.068,.066,.042,10),shoeSole:new Ot(.122,.03,.248),shoeUpper:new Ot(.112,.064,.21),shoeToe:new ge(.056,8,8),shoeHeel:new Ot(.116,.036,.055)},Zo}class Tv{constructor(t,e){this.profile={...t},this.scene=e,this.maxHp=t.maxHp||100,this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this.cheerTimer=0,this.position=new E,this.velocity=new E,this.facingAngle=0,this.targetFacing=0,this.walkPhase=Math.random()*Math.PI*2,this.idlePhase=Math.random()*Math.PI*2,this.radius=.42,this.root=new Gt,this.hips=new Gt,this.hips.position.y=.92,this.root.add(this.hips),this.materials={},this._buildRig(),this.applyProfile(this.profile),e.add(this.root)}_buildRig(){const t=bv(),e=new lt({color:15120534,roughness:.62}),n=new lt({color:2972219,roughness:.78}),s=new lt({color:2113321,roughness:.8}),o=new lt({color:3883080,roughness:.82}),a=new lt({color:14275783,roughness:.68}),r=new lt({color:15592160,roughness:.84}),l=new lt({color:13216092,roughness:.3,metalness:.78}),h=new lt({color:13686494,roughness:.24,metalness:.85}),c=new lt({color:2760474,roughness:.78}),u=new lt({color:3875862,roughness:.88}),d=new lt({color:1909032,roughness:.75}),f=new lt({roughness:.56,metalness:.02}),g=new He({color:16734754,transparent:!0,opacity:0,blending:Yi,depthWrite:!1});this.materials={skinMat:e,shirtMat:n,trimMat:s,pantsMat:o,shoeMat:a,soleMat:r,hairMat:c,beardMat:u,hatMat:d,faceMat:f,windupMat:g};const v=new D(t.shadow,new He({color:0,transparent:!0,opacity:.42,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=.012,this.root.add(v),this.shadowDisc=v;const m=new D(t.pelvis,o);m.scale.set(1.12,1,.7),m.castShadow=!0,this.hips.add(m);const p=new D(t.belt,new lt({color:1971986,roughness:.5}));p.scale.set(1.14,1,.72),p.position.y=.06,this.hips.add(p);const _=new D(t.beltBuckle,l);_.position.set(0,.06,.125),this.hips.add(_),this.torso=new Gt,this.torso.position.y=.08,this.hips.add(this.torso),this.chestMesh=new D(t.chest,n),this.chestMesh.position.y=.27,this.chestMesh.castShadow=!0,this.chestMesh.receiveShadow=!0,this.torso.add(this.chestMesh),this.bellyMesh=new D(new ge(.245,16,14),n),this.bellyMesh.scale.set(1.06,.92,.98),this.bellyMesh.position.set(0,.16,.085),this.bellyMesh.castShadow=!0,this.bellyMesh.visible=!1,this.torso.add(this.bellyMesh),this.shirtHem=new D(t.hem,s),this.shirtHem.position.y=.045,this.torso.add(this.shirtHem),this.shoulderCaps=[],this.shoulderGlints=[];for(const dt of[-1,1]){const Mt=new D(t.shoulderCap,n);Mt.position.set(dt*.22,.46,0),Mt.castShadow=!0,this.torso.add(Mt),this.shoulderCaps.push(Mt);const Zt=new D(t.shoulderGlint,g);Zt.position.set(dt*.22,.46,.02),Zt.visible=!1,this.torso.add(Zt),this.shoulderGlints.push(Zt)}const T=new D(t.collar,s);T.rotation.x=Math.PI/2+.15,T.position.set(0,.51,.01),this.torso.add(T),this.shirtDetailsGroup=new Gt;for(const dt of[-1,1]){const Mt=new D(t.lapel,s);Mt.position.set(dt*.056,.478,.118),Mt.rotation.set(.22,dt*-.25,dt*-.38),this.shirtDetailsGroup.add(Mt)}const x=new D(t.placket,s);x.position.set(0,.405,.136),this.shirtDetailsGroup.add(x);const L=new D(t.zipperPull,h);L.position.set(0,.445,.144),this.shirtDetailsGroup.add(L);const C=new D(t.pocket,s);C.position.set(.088,.365,.132),C.rotation.y=.26,this.shirtDetailsGroup.add(C),this.torso.add(this.shirtDetailsGroup);const R=new D(t.neck,e);R.position.y=.56,this.torso.add(R),this.headGroup=new Gt,this.headGroup.position.y=.71,this.torso.add(this.headGroup);const B=new D(t.skull,e);B.castShadow=!0,this.headGroup.add(B);const w=new D(t.face,f);this.headGroup.add(w),this.faceMesh=w;for(const dt of[-1,1]){const Mt=new D(t.ear,e);Mt.scale.set(.45,1.2,.72),Mt.position.set(dt*.148,-.005,-.008),this.headGroup.add(Mt)}this.beardGroup=new Gt,this.headGroup.add(this.beardGroup);const M=new D(t.beardShell,u);M.position.set(0,-.012,.006),M.castShadow=!0,this.beardGroup.add(M);const U=new D(new ge(.085,14,12),u);U.scale.set(1.18,.92,.96),U.position.set(0,-.145,.085),this.beardGroup.add(U);for(const dt of[-1,1]){const Mt=new D(new ge(.068,12,10),u);Mt.scale.set(.75,1.15,1.05),Mt.position.set(dt*.088,-.095,.072),this.beardGroup.add(Mt);const Zt=new D(new mn(.024,.08,6,8),u);Zt.position.set(dt*.132,-.01,.04),Zt.rotation.z=dt*.14,this.beardGroup.add(Zt)}const N=new D(new mn(.02,.062,6,10),u);N.rotation.z=Math.PI/2,N.position.set(0,-.074,.155),this.beardGroup.add(N),this.chinstrapGroup=new Gt,[[-.128,-.015,.045],[-.118,-.068,.072],[-.088,-.118,.102],[-.044,-.148,.122],[0,-.158,.132],[.044,-.148,.122],[.088,-.118,.102],[.118,-.068,.072],[.128,-.015,.045]].forEach(([dt,Mt,Zt])=>{const fe=new D(new ge(.024,8,8),u);fe.position.set(dt,Mt,Zt),fe.scale.set(.9,1,.9),this.chinstrapGroup.add(fe)}),this.chinstrapGroup.visible=!1,this.headGroup.add(this.chinstrapGroup),this.hairShortGroup=new Gt;const F=new D(new ge(.172,20,14,0,Math.PI*2,0,Math.PI*.55),c);F.scale.set(.93,1.12,1.06),F.position.set(0,.02,-.015),F.rotation.x=-.22,this.hairShortGroup.add(F),this.headGroup.add(this.hairShortGroup),this.hairSweptGroup=new Gt;const q=new D(new ge(.168,22,16,0,Math.PI*2,0,Math.PI*.56),c);q.scale.set(.93,1.13,1.06),q.position.set(0,.022,-.022),q.rotation.x=-.34,q.castShadow=!0,this.hairSweptGroup.add(q),[{pos:[-.05,.165,.055],scale:[1.3,.72,1.45],rot:[.22,-.22,.18],r:.062},{pos:[.015,.172,.045],scale:[1.45,.68,1.5],rot:[.18,-.18,-.08],r:.064},{pos:[.075,.155,.032],scale:[1.15,.65,1.35],rot:[.12,-.25,-.32],r:.056},{pos:[0,.168,-.045],scale:[1.55,.68,1.35],rot:[-.2,0,0],r:.068},{pos:[-.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,.12],r:.052},{pos:[.132,.068,.005],scale:[.55,1.35,1.15],rot:[0,0,-.12],r:.052}].forEach(dt=>{const Mt=new D(new ge(dt.r,14,12),c);Mt.position.set(...dt.pos),Mt.scale.set(...dt.scale),Mt.rotation.set(...dt.rot),Mt.castShadow=!0,this.hairSweptGroup.add(Mt)}),this.headGroup.add(this.hairSweptGroup),this.hairWavyGroup=new Gt;const j=new D(new ge(.172,18,14,0,Math.PI*2,0,Math.PI*.54),c);j.scale.set(.95,1.12,1.06),j.position.set(0,.025,-.015),j.rotation.x=-.26,this.hairWavyGroup.add(j),[[-.08,.165,.075,.052],[-.02,.18,.082,.056],[.045,.176,.076,.054],[.095,.155,.055,.048],[-.06,.175,-.01,.058],[.04,.178,-.015,.058],[-.125,.105,.01,.046],[.125,.105,.01,.046]].forEach(([dt,Mt,Zt,fe],Re)=>{const ce=new D(new qi(fe,1),c);ce.position.set(dt,Mt,Zt),ce.rotation.set(Re*.6,Re*.9,Re*.4),ce.castShadow=!0,this.hairWavyGroup.add(ce)}),this.headGroup.add(this.hairWavyGroup),this.sunglassesGroup=new Gt;const ht=new lt({color:1118742,roughness:.25,metalness:.25}),Ct=new lt({color:592656,roughness:.08,metalness:.85});for(const dt of[-1,1]){const Mt=new D(new Ot(.082,.052,.018),ht);Mt.position.set(dt*.055,.022,.168),this.sunglassesGroup.add(Mt);const Zt=new D(new Ot(.068,.038,.021),Ct);Zt.position.set(dt*.055,.02,.17),this.sunglassesGroup.add(Zt);const fe=new D(new Ot(.012,.016,.16),ht);fe.position.set(dt*.115,.024,.095),fe.rotation.y=dt*-.18,this.sunglassesGroup.add(fe)}const Ut=new D(new Ot(.045,.014,.016),ht);Ut.position.set(0,.03,.172),this.sunglassesGroup.add(Ut),this.sunglassesGroup.visible=!1,this.headGroup.add(this.sunglassesGroup),this.glassesGroup=new Gt;const Lt=new lt({color:1316121,roughness:.28,metalness:.2}),Me=new lt({color:14677247,transparent:!0,opacity:.24,roughness:.08,metalness:.4});for(const dt of[-1,1]){const Mt=new D(new Ot(.078,.011,.014),Lt);Mt.position.set(dt*.054,.046,.17),this.glassesGroup.add(Mt);const Zt=new D(new Ot(.074,.01,.014),Lt);Zt.position.set(dt*.054,-.002,.17),this.glassesGroup.add(Zt);const fe=new D(new Ot(.01,.056,.014),Lt);fe.position.set(dt*.091,.022,.17),this.glassesGroup.add(fe);const Re=new D(new Ot(.01,.052,.014),Lt);Re.position.set(dt*.018,.022,.17),this.glassesGroup.add(Re);const ce=new D(new Ge(.068,.044),Me);ce.position.set(dt*.054,.022,.171),this.glassesGroup.add(ce);const Oe=new D(new Ot(.01,.012,.155),Lt);Oe.position.set(dt*.112,.026,.098),Oe.rotation.y=dt*-.18,this.glassesGroup.add(Oe)}const Q=new D(new Ot(.036,.011,.014),Lt);Q.position.set(0,.034,.172),this.glassesGroup.add(Q),this.glassesGroup.visible=!1,this.headGroup.add(this.glassesGroup),this.hairCurlyGroup=new Gt;const mt=new D(new ge(.176,20,14,0,Math.PI*2,0,Math.PI*.56),c);mt.scale.set(.98,1.14,1.08),mt.position.set(0,.03,-.015),mt.rotation.x=-.24,this.hairCurlyGroup.add(mt),[[-.08,.175,.06,.062],[0,.195,.05,.066],[.085,.17,.06,.062],[-.13,.13,.04,.06],[.13,.13,.04,.06],[-.165,.06,.02,.064],[-.175,-.02,.01,.066],[-.17,-.105,.01,.068],[-.165,-.185,.02,.064],[-.145,-.255,.03,.056],[.165,.06,.02,.064],[.175,-.02,.01,.066],[.17,-.105,.01,.068],[.165,-.185,.02,.064],[.145,-.255,.03,.056],[-.11,.09,-.12,.072],[0,.11,-.14,.078],[.11,.09,-.12,.072],[-.12,-.03,-.13,.076],[0,-.02,-.15,.082],[.12,-.03,-.13,.076],[-.11,-.14,-.12,.076],[0,-.15,-.135,.08],[.11,-.14,-.12,.076],[-.08,-.24,-.1,.068],[.08,-.24,-.1,.068]].forEach(([dt,Mt,Zt,fe],Re)=>{const ce=new D(new qi(fe,1),c);ce.position.set(dt,Mt,Zt),ce.rotation.set(Re*.7,Re*1.1,Re*.5),ce.castShadow=!0,this.hairCurlyGroup.add(ce)}),this.headGroup.add(this.hairCurlyGroup),this.hairBaldGroup=new Gt,[[-.145,.015,.01,.044],[-.148,.02,-.055,.046],[-.11,.015,-.125,.048],[-.04,.01,-.158,.05],[.04,.01,-.158,.05],[.11,.015,-.125,.048],[.148,.02,-.055,.046],[.145,.015,.01,.044]].forEach(([dt,Mt,Zt,fe],Re)=>{const ce=new D(new qi(fe,1),c);ce.position.set(dt,Mt,Zt),ce.scale.set(.85,.72,.95),ce.rotation.set(Re*.5,Re*.7,0),this.hairBaldGroup.add(ce)}),this.headGroup.add(this.hairBaldGroup),this.hairSpikyGroup=new Gt;const qt=new D(new ge(.17,18,12,0,Math.PI*2,0,Math.PI*.52),c);qt.scale.set(.95,1.1,1.05),qt.position.set(0,.025,-.015),qt.rotation.x=-.22,this.hairSpikyGroup.add(qt);const me=new mo(.036,.115,6);[[-.08,.2,.08,.35,0,.32],[-.025,.225,.09,.4,0,.1],[.035,.225,.09,.4,0,-.12],[.085,.195,.075,.32,0,-.36],[-.095,.195,.01,.08,0,.42],[-.03,.23,.015,.08,0,.12],[.035,.23,.015,.08,0,-.14],[.095,.195,.01,.08,0,-.42],[-.06,.19,-.065,-.35,0,.28],[0,.21,-.075,-.4,0,0],[.06,.19,-.065,-.35,0,-.28]].forEach(([dt,Mt,Zt,fe,Re,ce])=>{const Oe=new D(me,c);Oe.position.set(dt,Mt,Zt),Oe.rotation.set(fe,Re,ce),Oe.castShadow=!0,this.hairSpikyGroup.add(Oe)}),this.headGroup.add(this.hairSpikyGroup),this.beanieGroup=new Gt;const De=new D(new ge(.176,18,14,0,Math.PI*2,0,Math.PI*.56),d);De.scale.set(.95,1.16,1.04),De.position.y=.035,this.beanieGroup.add(De);const Pe=new D(new vi(.162,.032,8,18),d);Pe.rotation.x=Math.PI/2,Pe.position.y=.068,this.beanieGroup.add(Pe),this.headGroup.add(this.beanieGroup),this.capGroup=new Gt;const ae=new D(new ge(.176,18,14,0,Math.PI*2,0,Math.PI*.5),d);ae.scale.set(.96,1.08,1.05),ae.position.y=.042,this.capGroup.add(ae);const O=new D(new Ot(.24,.022,.16),d);O.position.set(0,.064,.165),O.rotation.x=.08,this.capGroup.add(O),this.hatShadesGroup=new Gt;const rn=new lt({color:2501168,roughness:.42,metalness:.18}),se=new lt({color:1448994,roughness:.14,metalness:.45}),re=new D(new Ot(.088,.056,.018),rn);re.position.set(-.058,.118,.168),re.rotation.x=-.34,this.hatShadesGroup.add(re);const Ft=new D(new Ot(.088,.056,.018),rn);Ft.position.set(.058,.118,.168),Ft.rotation.x=-.34,this.hatShadesGroup.add(Ft);const Te=new D(new Ot(.072,.042,.02),se);Te.position.set(-.058,.118,.171),Te.rotation.x=-.34,this.hatShadesGroup.add(Te);const Nt=new D(new Ot(.072,.042,.02),se);Nt.position.set(.058,.118,.171),Nt.rotation.x=-.34,this.hatShadesGroup.add(Nt);const P=new D(new Ot(.036,.014,.018),rn);P.position.set(0,.128,.172),P.rotation.x=-.34,this.hatShadesGroup.add(P);const y=new qi(.042,1);[[-.155,.028,.01],[.155,.028,.01],[-.145,.018,-.06],[.145,.018,-.06]].forEach(([dt,Mt,Zt])=>{const fe=new D(y,c);fe.position.set(dt,Mt,Zt),fe.scale.set(.75,.9,1),this.hatShadesGroup.add(fe)}),this.hatShadesGroup.visible=!1,this.capGroup.add(this.hatShadesGroup),this.headGroup.add(this.capGroup),this.dazeGroup=new Gt,this.dazeGroup.position.y=.33,this.dazeGroup.visible=!1,this.dazeStars=[];const X=new He({color:16767309}),nt=new He({color:16775372});for(let dt=0;dt<5;dt++){const Mt=dt/5*Math.PI*2,Zt=new D(t.star,dt%2===0?X:nt);Zt.position.set(Math.cos(Mt)*.25,0,Math.sin(Mt)*.25),this.dazeGroup.add(Zt),this.dazeStars.push({mesh:Zt,angle:Mt})}this.foamMustache=new D(new mn(.011,.052,4,8),new lt({color:16775660,roughness:.85})),this.foamMustache.rotation.z=Math.PI/2,this.foamMustache.position.set(0,-.056,.168),this.foamMustache.visible=!1,this.headGroup.add(this.foamMustache),this.headGroup.add(this.dazeGroup),this.sweatGroup=new Gt,this.sweatGroup.visible=!1,this.sweatDrops=[];const ot=new He({color:11463423,transparent:!0,opacity:.85});for(let dt=0;dt<3;dt++){const Mt=new D(t.sweatDrop,ot);this.sweatGroup.add(Mt),this.sweatDrops.push({mesh:Mt,side:dt===1?-1:1,phase:dt*2.1})}this.headGroup.add(this.sweatGroup);const tt=dt=>{const Mt=new Gt;Mt.position.set(dt*.245,.46,0),this.torso.add(Mt);const Zt=new D(t.upperArm,n);Zt.position.y=-.14,Zt.castShadow=!0,Mt.add(Zt);const fe=new D(t.sleeveCuff,s);fe.position.y=-.22,Mt.add(fe);const Re=new D(new ge(.088,12,10),e);Re.scale.set(1.06,1.32,1.16),Re.position.set(dt*.022,-.155,.036),Re.castShadow=!0,Re.visible=!1,Mt.add(Re);const ce=new D(new ge(.086,12,10),n);ce.scale.set(1.12,1.04,1.08),ce.position.set(dt*.028,-.02,0),ce.castShadow=!0,ce.visible=!1,Mt.add(ce);const Oe=new Gt;Oe.position.y=-.275,Mt.add(Oe);const bn=new D(t.elbowJoint,e);Oe.add(bn);const Cn=new D(t.foreArm,e);Cn.position.y=-.13,Cn.castShadow=!0,Oe.add(Cn);const vn=new D(t.fist,e);vn.scale.set(1.04,.96,1.12),vn.position.y=-.258,Oe.add(vn);const Un=new D(t.thumb,e);Un.position.set(-dt*.044,-.246,.032),Un.rotation.set(.4,0,dt*.55),Oe.add(Un);const Tn=new D(t.windupAura,g);return Tn.position.y=-.258,Tn.visible=!1,Oe.add(Tn),{shoulder:Mt,elbow:Oe,fist:vn,upper:Zt,fore:Cn,cuff:fe,bicep:Re,deltoid:ce,windupAura:Tn}};this.leftArm=tt(-1),this.rightArm=tt(1),this.heldPint=new Gt;const kt=new ha({color:16777215,roughness:.06,metalness:.08,clearcoat:1,clearcoatRoughness:.05,transparent:!0,opacity:.34,depthWrite:!1,side:on}),yt=new ha({color:15135480,roughness:.08,metalness:.1,clearcoat:1,transparent:!0,opacity:.55}),Pt=new D(new Bt(.056,.041,.21,16,1,!0),kt);Pt.position.y=.065,this.heldPint.add(Pt);const de=new D(new Bt(.042,.039,.026,16),yt);de.position.y=-.027,this.heldPint.add(de);const ft=new D(new vi(.055,.004,8,20),yt);ft.rotation.x=Math.PI/2,ft.position.y=.17,this.heldPint.add(ft);const wt=new D(new Bt(.049,.036,.162,14),new lt({color:16102190,emissive:7356928,emissiveIntensity:.32,roughness:.14,metalness:.05}));wt.position.y=.064,this.heldPint.add(wt),this.heldPintBeer=wt;const Vt=new D(new Bt(.052,.049,.034,14),new lt({color:16775400,roughness:.85}));Vt.position.y=.152,this.heldPint.add(Vt),this.heldPintFoam=Vt;const Wt=new D(new Bt(.011,.018,.085,8),new lt({color:16236094,emissive:8013824,emissiveIntensity:.35,roughness:.12,transparent:!0,opacity:.88}));Wt.position.set(0,.195,-.025),Wt.rotation.x=-.45,Wt.visible=!1,this.heldPint.add(Wt),this.heldPintStream=Wt,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.x=Math.PI/2,this.heldPint.visible=!1,this.rightArm.elbow.add(this.heldPint),this.chugTimer=0,this.heldBat=new Gt;const Et=new lt({color:14461292,roughness:.35}),oe=new lt({color:1710622,roughness:.85}),te=new lt({color:13116452,roughness:.4}),we=new D(new Bt(.02,.018,.28,10),oe);we.position.y=.08,this.heldBat.add(we);const z=new D(new Bt(.044,.021,.72,12),Et);z.position.y=.56,z.castShadow=!0,this.heldBat.add(z);const ut=new D(new ge(.044,10,8),Et);ut.position.y=.92,this.heldBat.add(ut);const J=new D(new Bt(.03,.028,.06,10),te);J.position.y=.44,this.heldBat.add(J),this.heldBat.position.set(0,-.26,.04),this.heldBat.rotation.set(Math.PI*.48,0,-.12),this.heldBat.visible=!1,this.rightArm.elbow.add(this.heldBat),this.hasBat=!1,this.heldBottle=new Gt;const et=new lt({color:9391384,emissive:3874052,emissiveIntensity:.35,roughness:.14,metalness:.15}),At=new lt({color:16051416,roughness:.7}),St=new D(new Bt(.015,.022,.11,8),et);St.position.y=.05,this.heldBottle.add(St);const ee=new D(new Bt(.036,.036,.17,10),et);ee.position.y=.18,ee.castShadow=!0,this.heldBottle.add(ee);const Ue=new D(new Bt(.0375,.0375,.075,10),At);Ue.position.y=.18,this.heldBottle.add(Ue),this.heldBottle.position.set(0,-.26,.05),this.heldBottle.rotation.set(Math.PI*.48,0,-.08),this.heldBottle.visible=!1,this.rightArm.elbow.add(this.heldBottle),this.heldBottleGlassMat=et,this.hasBottle=!1,this.bottleTint=13204264;const $e=dt=>{const Mt=new Gt;Mt.position.set(dt*.11,-.06,0),this.hips.add(Mt);const Zt=new D(t.thigh,o);Zt.position.y=-.2,Zt.castShadow=!0,Mt.add(Zt);const fe=new Gt;fe.position.y=-.395,Mt.add(fe);const Re=new D(t.kneeJoint,o);fe.add(Re);const ce=new D(t.shin,o);ce.position.y=-.185,ce.castShadow=!0,fe.add(ce);const Oe=new D(t.ankleCuff,o);Oe.position.y=-.33,fe.add(Oe);const bn=new Gt;bn.position.set(0,-.39,.042);const Cn=new D(t.shoeSole,r);Cn.position.set(0,-.029,.004),Cn.castShadow=!0,bn.add(Cn);const vn=new D(t.shoeUpper,a);vn.position.set(0,.012,-.008),vn.castShadow=!0,bn.add(vn);const Un=new D(t.shoeToe,a);Un.scale.set(.98,.56,1.08),Un.position.set(0,.004,.088),bn.add(Un);const Tn=new D(t.shoeHeel,r);return Tn.position.set(0,.036,-.084),bn.add(Tn),fe.add(bn),{hip:Mt,knee:fe,shoe:bn}};this.leftLeg=$e(-1),this.rightLeg=$e(1)}applyProfile(t){this.profile={...this.profile,...t};const e=this.profile;this.materials.skinMat.color.set(e.skinTone||"#e6b896"),this.materials.pantsMat.color.set(e.pantsColor||"#484d57"),this.materials.shoeMat.color.set(e.shoeColor||"#d9d4c7"),this.materials.hairMat.color.set(e.hairColor||"#2a1f1a"),this.materials.beardMat.color.set(e.beardColor||e.hairColor||"#3b2416"),this.materials.hatMat.color.set(e.hatColor||"#1d2128"),this.materials.trimMat.color.set(e.shirtColor||"#2d5a3b").multiplyScalar(.76),this.materials.shirtMat.map&&(this.materials.shirtMat.map.dispose(),this.materials.shirtMat.map=null),e.shirtPattern==="plaid"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=dv(e.shirtColor||"#566847",e.plaidDark||"#2c3824",e.plaidLight||"#7d9069")):e.shirtPattern==="graphic"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=fv(e.shirtColor||"#f2f0ea",e.graphicText||"WISCONSIN",e.graphicColor||"#b31b24")):e.shirtPattern==="yasss"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=pv()):e.shirtPattern==="tour"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=mv()):e.shirtPattern==="rams"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=gv()):e.shirtPattern==="salomon"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=vv()):e.shirtPattern==="walla_qzip"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=_v()):e.shirtPattern==="speckle"?(this.materials.shirtMat.color.set("#ffffff"),this.materials.shirtMat.map=yv(e.shirtColor||"#3a1b2c",e.speckleDot||"#d6b8c4",e.speckleAccent||"#70344e")):this.materials.shirtMat.color.set(e.shirtColor||"#2d5a3b"),this.materials.shirtMat.needsUpdate=!0;const s=!!(e.sleeveless||e.muscular)?this.materials.skinMat:this.materials.shirtMat;this.leftArm.upper.material=s,this.rightArm.upper.material=s,this.leftArm.cuff.visible=!e.sleeveless,this.rightArm.cuff.visible=!e.sleeveless,this.shoulderCaps.forEach(d=>{d.material=e.sleeveless?this.materials.skinMat:this.materials.shirtMat});const o=!!e.muscular;[this.leftArm,this.rightArm].forEach((d,f)=>{const g=f===0?-1:1;d.bicep.visible=o,d.deltoid.visible=o,d.deltoid.material=e.sleeveless?this.materials.skinMat:this.materials.shirtMat,d.shoulder.position.x=g*(o?.285:.245),d.upper.scale.set(o?1.48:1,1,o?1.48:1),d.fore.scale.set(o?1.32:1,1,o?1.32:1),d.fist.scale.set(o?1.24:1.04,o?1.15:.96,o?1.3:1.12),d.cuff.position.y=o?-.075:-.22,d.cuff.scale.set(o?1.42:1,1,o?1.42:1)});const a=!e.sleeveless&&e.shirtPattern!=="graphic"&&e.gender!=="female";if(this.shirtDetailsGroup.visible=a,e.gender==="female"?(this.chestMesh.scale.set(.86,1,.94),this.shirtHem.scale.set(.86,1,.94)):o?(this.chestMesh.scale.set(1.16,1.05,1.16),this.shirtHem.scale.set(.98,1,1.02)):(this.chestMesh.scale.set(1,1,1),this.shirtHem.scale.set(1,1,1)),e.belly){const d=typeof e.belly=="number"?e.belly:1;this.bellyMesh.visible=!0,this.bellyMesh.scale.set(1.06*d,.92*d,.98*d),this.bellyMesh.position.set(0,.16,.075+d*.02)}else this.bellyMesh.visible=!1;this.beardGroup.visible=!!(e.beard&&e.gender!=="female"),this.chinstrapGroup.visible=!!(e.chinstrap&&!e.beard&&e.gender!=="female"),this.sunglassesGroup.visible=!!e.sunglasses,this.glassesGroup.visible=!!(e.glasses&&!e.sunglasses);const r=e.hat==="beanie"||e.hat==="cap";this.beanieGroup.visible=e.hat==="beanie",this.capGroup.visible=e.hat==="cap",this.capGroup.rotation.y=e.hatBackwards?Math.PI:0,this.hatShadesGroup&&(this.hatShadesGroup.visible=e.hat==="cap"&&!!e.hatShades);const l=e.hairStyle||"short";this.hairCurlyGroup.visible=!r&&l==="curly",this.hairSweptGroup.visible=!r&&l==="swept",this.hairWavyGroup.visible=!r&&l==="wavy",this.hairBaldGroup.visible=!r&&l==="bald",this.hairSpikyGroup.visible=!r&&l==="spiky",this.hairShortGroup.visible=!r&&l!=="curly"&&l!=="swept"&&l!=="wavy"&&l!=="bald"&&l!=="spiky";const h=e.height||1,c=e.build||1;this.root.scale.set(c,h,c);const u=(h+c)*.5;this.headGroup.scale.set(u/c,u/h,u/c),this.materials.faceMat.map&&this.materials.faceMat.map.dispose(),this.materials.faceMat.map=Mv(e),this.materials.faceMat.needsUpdate=!0}setWindupGlow(t,e="both"){this.manualWindupGlow=!!t,this.manualWindupSide=e,t||this._applyWindupVisuals(!1,"both",0)}_applyWindupVisuals(t,e,n){const s=t&&(e==="left"||e==="both"),o=t&&(e==="right"||e==="both");if(this.leftArm.windupAura.visible=s,this.rightArm.windupAura.visible=o,this.shoulderGlints[0].visible=s,this.shoulderGlints[1].visible=o,t){const a=1+n*.42;this.leftArm.windupAura.scale.setScalar(a),this.rightArm.windupAura.scale.setScalar(a),this.shoulderGlints[0].scale.setScalar(.95+n*.25),this.shoulderGlints[1].scale.setScalar(.95+n*.25),this.materials.windupMat.color.setHex(n>.55?16756267:16726815),this.materials.windupMat.opacity=.48+n*.38}else this.materials.windupMat.opacity=0}getHeadWorldPosition(t=new E){return this.headGroup.getWorldPosition(t),t.y+=.35,t}getRightHandWorldPosition(t=new E){return this.rightArm.fist.getWorldPosition(t),t}resetForMatch(t,e,n=0){this.hp=this.maxHp,this.daze=0,this.isDazed=!1,this.dazeTimer=0,this.state="idle",this.stateTimer=0,this.comboStep=0,this.comboResetTimer=0,this.attackHasHit=!1,this.hitFlashTimer=0,this.invulnTimer=0,this.cheerTimer=0,this.manualWindupGlow=!1,this.manualWindupSide="both",this._applyWindupVisuals(!1,"both",0),this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0,this.velocity.set(0,0,0),this.position.set(t,0,e),this.facingAngle=n,this.targetFacing=n,this.root.position.copy(this.position),this.root.rotation.set(0,n,0),this.hips.position.y=.92,this.hips.rotation.set(0,0,0),this.torso.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.dazeGroup.visible=!1,this.dazeGroup.rotation.set(0,0,0),this.sweatGroup.visible=!1,this.chugTimer=0,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI/2,0,0),this.heldPintBeer.visible=!0,this.heldPintBeer.scale.y=1,this.heldPintBeer.position.y=.064,this.heldPintFoam.visible=!0,this.heldPintFoam.scale.set(1,1,1),this.heldPintFoam.position.y=.152,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}triggerHitFlash(){this.hitFlashTimer=.14,this.materials.shirtMat.emissive.setHex(8925986),this.materials.shirtMat.emissiveIntensity=.85}updateAnimation(t,e){if(this.hitFlashTimer>0&&(this.hitFlashTimer-=t,this.hitFlashTimer<=0&&(this.materials.shirtMat.emissive.setHex(0),this.materials.shirtMat.emissiveIntensity=0)),this.invulnTimer>0&&(this.invulnTimer-=t),this.comboResetTimer>0&&(this.comboResetTimer-=t,this.comboResetTimer<=0&&(this.comboStep=0)),this.state!=="knockdown"&&this.state!=="ko"&&this.state!=="seated"&&this.state!=="bar_dance"){let N=this.targetFacing-this.facingAngle;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;this.facingAngle+=N*Math.min(1,t*14)}this.root.position.copy(this.position),this.root.rotation.y=this.facingAngle;const n=this.state==="ko",s=this.isDazed&&!n;if(this.dazeGroup.visible=s||n,this.dazeGroup.visible){const N=n?2.4:5.4;this.dazeGroup.rotation.y+=t*N,this.dazeGroup.rotation.z=Math.sin(e*(n?2.1:4.2))*.16,this.dazeGroup.position.y=n?.26:.33;for(let k=0;k<this.dazeStars.length;k++){const F=this.dazeStars[k],q=.8+Math.sin(e*9.5+k*1.4)*.32;F.mesh.scale.setScalar(n?q*.88:q),F.mesh.position.y=Math.sin(e*6+F.angle*2)*.032,F.mesh.rotation.y+=t*4.5}}const o=this.isDazed||this.state==="hit"||this.state==="knockdown";if(this.sweatGroup.visible=o,o)for(let N=0;N<this.sweatDrops.length;N++){const k=this.sweatDrops[N],F=(e*2.6+k.phase)%1,q=k.side*(.145+F*.16),W=.08+Math.sin(F*Math.PI)*.13-F*.08,j=.07+Math.sin(k.phase)*.04;k.mesh.position.set(q,W,j),k.mesh.rotation.z=-k.side*(.45+F*1.3);const Z=Math.sin(F*Math.PI);k.mesh.scale.setScalar(Math.max(.01,Z))}const a=this.profile.role!=="player"&&this.state==="punch"&&!this.attackHasHit&&this.stateTimer>.21;if(this.manualWindupGlow||a){const N=this.manualWindupGlow?this.manualWindupSide:this.comboStep===1?"left":"right",k=.5+.5*Math.sin(e*34);this._applyWindupVisuals(!0,N,k)}else this.materials.windupMat.opacity>0&&this._applyWindupVisuals(!1,"both",0);const l=Math.hypot(this.velocity.x,this.velocity.z),h=Math.min(1,t*14);let c=.92,u=0,d=0,f=.05,g=0,v=0,m=0,p=0,_=-.65,T=.2,x=-1.25,L=-.75,C=-.2,R=-1.35,B=0,w=.08,M=0,U=.08;if(this.state==="bar_dance"){const N=e*8.4,k=Math.abs(Math.sin(N)),F=Math.sin(N*.5),q=e%5.5,W=q>4.4?(q-4.4)/1.1*Math.PI*2:0;this.facingAngle=F*.35+W,this.root.rotation.y=this.facingAngle,c=.89+k*.085,d=F*.14,f=-.05+Math.sin(N)*.08,g=F*.32,v=-.06+Math.sin(N)*.12,m=-F*.24,p=F*.16,_=-2.45+Math.sin(N)*.35,T=.42+F*.28,x=-.45-Math.cos(N)*.35,L=-2.45-Math.sin(N)*.35,C=-.42+F*.28,R=-.45+Math.cos(N)*.35,B=-.18+Math.max(0,Math.sin(N))*.36,w=.26+Math.max(0,-Math.sin(N))*.32,M=-.18+Math.max(0,-Math.sin(N))*.36,U=.26+Math.max(0,Math.sin(N))*.32}else if(this.state==="chug"){this.chugTimer+=t;const N=this.chugTimer,k=F=>{const q=Math.max(0,Math.min(1,F));return q*q*(3-2*q)};if(N<.65){const F=k(N/.45);c=.92,f=-.04*F,g=-.08*F,v=-.06*F,m=.06*F,L=-1.32*F-.65*(1-F),C=-.08,R=-.78*F-1.1*(1-F),_=-.35,T=.24,x=-.85,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI*.56,0,0),this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}else if(N<1.05){const F=k((N-.65)/.4);c=.92,f=gt.lerp(-.04,-.1,F),g=gt.lerp(-.08,-.12,F),v=gt.lerp(-.06,-.24,F),m=gt.lerp(.06,.1,F),L=gt.lerp(-1.32,-1.06,F),C=gt.lerp(-.08,-.44,F),R=gt.lerp(-.78,-1.78,F),_=gt.lerp(-.35,-1.15,F),T=gt.lerp(.24,.38,F),x=gt.lerp(-.85,-.75,F),this.heldPint.position.set(gt.lerp(0,-.045,F),-.255,gt.lerp(.06,.085,F)),this.heldPint.rotation.set(gt.lerp(Math.PI*.56,Math.PI*.72,F),0,gt.lerp(0,-.18,F)),this.heldPintStream&&(this.heldPintStream.visible=!1)}else if(N<2.9){const F=k((N-1.05)/1.85),q=Math.sin((N-1.05)*16.5),W=Math.pow(Math.max(0,q),2);c=.92-F*.015+W*.012,f=-.12-F*.16+W*.025,g=-.1,v=-.28-F*.52+W*.085,m=.08,L=-1.08-F*.44+W*.04,C=-.44-F*.05,R=-1.76+F*.24,_=-1.45-Math.sin((N-1.05)*9.5)*.28,T=.42,x=-.65,this.heldPint.position.set(-.048,-.255,.09),this.heldPint.rotation.set(Math.PI*(.74+F*.44),0,-.2);const j=Math.max(.02,1-F*.98);this.heldPintBeer.visible=j>.04,this.heldPintBeer.scale.y=j,this.heldPintBeer.position.y=-.014+j*.081,this.heldPintFoam.position.y=-.008+j*.16,this.heldPintFoam.scale.set(.84+j*.16,Math.max(.35,j),.84+j*.16),this.heldPintStream&&(this.heldPintStream.visible=j>.08,this.heldPintStream.scale.set(.85+W*.3,1,.85+W*.3)),this.foamMustache&&(this.foamMustache.visible=F>.45)}else if(N<3.45){const F=k((N-2.9)/.55),q=Math.sin(F*Math.PI);c=.92,f=gt.lerp(-.26,-.04,F),g=q*.16,v=gt.lerp(-.75,-.08,F),m=-q*.22,L=gt.lerp(-1.5,-.65,F),C=gt.lerp(-.48,-.2,F),R=gt.lerp(-1.52,-1.05,F),_=gt.lerp(-1.45,-1.18,q),T=gt.lerp(.42,.52,q),x=gt.lerp(-.65,-1.68,q),this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(gt.lerp(Math.PI*1.1,Math.PI*.5,F),0,0),this.heldPintBeer.visible=!1,this.heldPintFoam.scale.set(.82,.28,.82),this.heldPintFoam.position.y=-.008,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=F<.6)}else{const F=Math.sin((N-3.45)*7.5);c=.94+Math.abs(F)*.028,f=-.08,g=0,v=-.14,m=0,L=-2.48+F*.16,C=-.38,R=-.25,_=-2.42-F*.18,T=.44,x=-.28,this.heldPint.position.set(0,-.26,.06),this.heldPint.rotation.set(Math.PI*.5,0,0),this.heldPintBeer.visible=!1,this.heldPintFoam.scale.set(.82,.28,.82),this.heldPintFoam.position.y=-.008,this.heldPintStream&&(this.heldPintStream.visible=!1),this.foamMustache&&(this.foamMustache.visible=!1)}}else if(this.state==="seated"){const N=Math.sin(e*2.1+this.idlePhase),k=Math.sin(e*.62+this.idlePhase*1.7),F=Math.max(0,Math.sin(e*.45+this.idlePhase*2.3)-.72)*2.4;c=.62+N*.008,f=-.04+N*.035,g=k*.08,m=k*.34,v=-.04+Math.sin(e*1.15+this.idlePhase)*.05-F*.14,p=Math.sin(e*.9+this.idlePhase)*.05,B=-1.35,w=1.35,M=-1.35,U=1.35,_=-.55+N*.04,x=-.7;const q=this.cheerTimer>0?Math.sin(e*14)*.35+.9:0;this.cheerTimer>0&&(this.cheerTimer-=t,f-=.08,v=-.12),L=-.8-q-F*.48,C=-.2+F*.28,R=-.9-F*.42}else if(this.state==="bartender"){const N=Math.sin(e*1.1),k=Math.sin(e*3.2);c=.92+Math.sin(e*2.4)*.01,g=N*.18,m=Math.sin(e*.75+.6)*.28,v=.04+Math.sin(e*1.9)*.04,_=-.45-k*.08,x=-.85,L=-.52+k*.15,C=-.18+Math.cos(e*3.2)*.1,R=-.92}else if(this.state==="bar_slide"){const N=Math.sin(e*22);c=.2,u=Math.PI/2-.08,f=-.14,v=-.35,_=-2.2+N*.25,T=.45,x=-.3,L=-2.2-N*.25,C=-.45,R=-.3,B=.15+N*.22,w=.25,M=.15-N*.22,U=.25}else if(this.state==="ko"||this.state==="knockdown")c=.22,u=-Math.PI/2+.08,f=.06,m=.25,_=-.35,T=.75,x=-.25,L=-.25,C=-.85,R=-.3,B=.12,M=-.08;else if(this.state==="hit")c=.89,f=-.38,g=.28,v=-.28,m=-.22,_=-.4,T=.6,L=-.35,C=-.55,x=-.5,R=-.5;else if(this.state==="grabbed")c=.96,f=.25,v=.15,_=-.9,T=.55,L=-.9,C=-.55,B=.3,M=-.2;else if(this.state==="grab")c=.88,f=.14,_=-1.45,T=.15,x=-.4,L=-1.45,C=-.15,R=-.4;else if(this.state==="punch"){const N=this.profile.role==="player",k=N?.34:.44,F=1-Math.max(0,this.stateTimer/k),q=!N&&F<.42;let W;if(N)W=Math.sin(Math.min(1,F*1.45)*Math.PI);else if(q)W=-Math.sin(F/.42*Math.PI)*.32;else{const j=(F-.42)/.58;W=Math.sin(Math.min(1,j*1.55)*Math.PI)}if(c=.88,f=.2*W,this.hasBat){const j=this.comboStep%2===1?1:-1;g=-1.15*W*j,L=-1.45*W-.55*(1-W),C=-.95*W*j,R=-.25*W-.9*(1-W),_=-1.15*W-.5*(1-W),T=.35*j}else this.comboStep===1?(g=.48*W,_=q?-.35:-1.55*W-.5*(1-W),T=q?.52:.2,x=q?-1.65:-.12*W-1.2*(1-W),L=-.8,R=-1.5):this.comboStep===2?(g=-.58*W,L=q?-.32:-1.62*W-.5*(1-W),C=q?-.56:-.2,R=q?-1.7:-.1*W-1.2*(1-W),_=-.7,x=-1.45):(g=-.95*W,L=q?-.25:-1.5*W-.4*(1-W),C=q?-.75:-.7*W,R=q?-1.7:-.35*W-1.1*(1-W),_=-.5,T=.55);B=-.25*W,M=.25*W}else if(this.state==="shove"){const N=1-Math.max(0,this.stateTimer/.34),k=Math.sin(Math.min(1,N*1.4)*Math.PI);f=.28*k,_=-1.55*k-.55*(1-k),L=-1.55*k-.55*(1-k),x=-.15*k-1.1*(1-k),R=-.15*k-1.1*(1-k)}else if(this.state==="dodge")c=.78,f=.35,_=-.5,L=-.5,B=-.4,w=.65,M=.35,U=.55;else if(this.state==="takedown_atk"){const N=Math.sin(e*16);c=.86,f=.22,g=N*.65,_=-1.45,L=-1.55,x=-.35,R=-.35}else if(this.state==="takedown_vic")c=.84,d=Math.sin(e*22)*.45,f=-.45,_=-.2,T=1.1,L=-.2,C=-1.1;else if(this.isDazed)c=.87,d=Math.sin(e*4.5)*.14,f=.22+Math.cos(e*3.8)*.08,p=Math.sin(e*5.2)*.22,m=Math.cos(e*3.1)*.18,_=-.3,T=.35,x=-.55,L=-.3,C=-.35,R=-.55;else if(l>.22){this.walkPhase+=t*(4.5+l*2.1);const N=Math.sin(this.walkPhase),k=Math.cos(this.walkPhase);c=.9+Math.abs(k)*.045,f=.12,g=-N*.16,B=N*.62,M=-N*.62,w=Math.max(.08,-k*.65+.15),U=Math.max(.08,k*.65+.15),_=-.65-N*.35,L=-.65+N*.35,x=-1.1,R=-1.1}else{const N=Math.sin(e*3.1+this.idlePhase),k=this.profile.role==="regular"&&!this.provoked;c=.91+N*.016,f=(k?.03:.08)+N*.022,g=k?Math.sin(e*.7+this.idlePhase)*.12:this.profile.role==="player"?-.14:.14,m=k?Math.sin(e*.85+this.idlePhase*1.4)*.32:Math.sin(e*1.2+this.idlePhase)*.08,v=N*.03,_=k?-.38+N*.05:-.82+N*.05,L=this.hasBat?-1.35+N*.06:k?-.44-N*.05:-.92-N*.05,C=this.hasBat?-.32:-.2,x=k?-.75:-1.35,R=this.hasBat?-.75:k?-.85:-1.42,B=-.12,M=.14,w=.16,U=.16}this.hips.position.y=gt.lerp(this.hips.position.y,c,h),this.hips.rotation.x=gt.lerp(this.hips.rotation.x,u,h),this.hips.rotation.z=gt.lerp(this.hips.rotation.z,d,h),this.torso.rotation.x=gt.lerp(this.torso.rotation.x,f,h),this.torso.rotation.y=gt.lerp(this.torso.rotation.y,g,h),this.headGroup.rotation.x=gt.lerp(this.headGroup.rotation.x,v,h),this.headGroup.rotation.y=gt.lerp(this.headGroup.rotation.y,m,h),this.headGroup.rotation.z=gt.lerp(this.headGroup.rotation.z,p,h),this.leftArm.shoulder.rotation.x=gt.lerp(this.leftArm.shoulder.rotation.x,_,h),this.leftArm.shoulder.rotation.z=gt.lerp(this.leftArm.shoulder.rotation.z,T,h),this.leftArm.elbow.rotation.x=gt.lerp(this.leftArm.elbow.rotation.x,x,h),this.rightArm.shoulder.rotation.x=gt.lerp(this.rightArm.shoulder.rotation.x,L,h),this.rightArm.shoulder.rotation.z=gt.lerp(this.rightArm.shoulder.rotation.z,C,h),this.rightArm.elbow.rotation.x=gt.lerp(this.rightArm.elbow.rotation.x,R,h),this.leftLeg.hip.rotation.x=gt.lerp(this.leftLeg.hip.rotation.x,B,h),this.leftLeg.knee.rotation.x=gt.lerp(this.leftLeg.knee.rotation.x,w,h),this.rightLeg.hip.rotation.x=gt.lerp(this.rightLeg.hip.rotation.x,M,h),this.rightLeg.knee.rotation.x=gt.lerp(this.rightLeg.knee.rotation.x,U,h)}}function wv(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=["#ff4fa3","#ffd23f","#38e8b0","#48a8ff","#a855ff","#ff7b3b"];for(let s=180;s>0;s-=14){t.save(),t.translate(128,128),t.rotate(s*.06),t.fillStyle=e[Math.floor(s/14)%e.length],t.beginPath();for(let o=0;o<Math.PI*2;o+=.35){const a=s+Math.sin(o*5+s*.1)*9,r=Math.cos(o)*a,l=Math.sin(o)*a;o===0?t.moveTo(r,l):t.lineTo(r,l)}t.closePath(),t.fill(),t.restore()}const n=new Li(i);return n.colorSpace=Ke,n}function Ev(){const i=document.createElement("canvas");i.width=128,i.height=64;const t=i.getContext("2d");t.fillStyle="#7ec96e",t.fillRect(0,0,128,64),t.strokeStyle="#2d6326",t.lineWidth=6,t.strokeRect(4,4,120,56),t.fillStyle="#24521f",t.beginPath(),t.arc(64,32,16,0,Math.PI*2),t.fill(),t.fillStyle="#e8ffe0",t.font="bold 22px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText("$",64,33),t.font="bold 12px sans-serif",t.fillText("20",18,16),t.fillText("20",110,50);const e=new Li(i);return e.colorSpace=Ke,e}class Av{constructor(t){this.scene=t,this.active=!1,this.flightTimer=0,this.flightDuration=6.8,this.dropCooldown=0,this.sparkleCooldown=0,this.direction=1,this.drops=[],this.sparkles=[],this.billGeo=new Ge(.32,.16),this.billMat=new lt({map:Ev(),emissive:4040754,emissiveIntensity:.45,roughness:.45,side:on}),this.wingMeatGeo=new ge(.11,10,8),this.wingMeatGeo.scale(1.45,.78,.88),this.wingBoneGeo=new Bt(.022,.026,.14,6),this.wingMeatMat=new lt({color:12076566,emissive:6036741,emissiveIntensity:.35,roughness:.25}),this.wingBoneMat=new lt({color:16050904,roughness:.7}),this.sparkleGeo=new Ls(.045,0),this.root=new Gt,this.root.visible=!1,this._buildFairyModel(),t.add(this.root)}_buildFairyModel(){const t=wv(),e=new lt({color:15449504,roughness:.58}),n=new lt({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.28,roughness:.65}),s=new lt({color:9198123,roughness:.75}),o=new lt({color:16732856,emissive:16723610,emissiveIntensity:.8}),a=new lt({color:10940671,emissive:14706431,emissiveIntensity:1.15,transparent:!0,opacity:.78,roughness:.15,side:on});this.body=new Gt,this.root.add(this.body);const r=new D(new Bt(.11,.16,.34,12),n);r.position.y=.02,this.body.add(r),this.leftLeg=new D(new mn(.036,.14,5,8),e),this.leftLeg.position.set(-.055,-.2,-.02),this.body.add(this.leftLeg),this.rightLeg=new D(new mn(.036,.14,5,8),e),this.rightLeg.position.set(.055,-.2,.02),this.body.add(this.rightLeg);const l=new D(new ge(.125,16,14),e);l.position.y=.3,this.body.add(l),[[0,.36,-.04,.115],[-.1,.28,-.03,.075],[.1,.28,-.03,.075],[-.11,.18,-.05,.068],[.11,.18,-.05,.068],[0,.22,-.1,.09]].forEach(([_,T,x,L])=>{const C=new D(new qi(L,1),s);C.position.set(_,T,x),this.body.add(C)});const c=new D(new vi(.122,.018,8,18),o);c.rotation.x=Math.PI/2-.12,c.position.set(0,.35,.005),this.body.add(c);const u=new D(new ge(.028,8,8),new He({color:16770125}));u.position.set(.09,.36,.09),this.body.add(u);const d=new lt({color:16744661,emissive:12071935,emissiveIntensity:.65,roughness:.1,metalness:.6});for(const _ of[-1,1]){const T=new D(new Bt(.034,.034,.012,12),d);T.rotation.x=Math.PI/2,T.position.set(_*.045,.3,.12),this.body.add(T)}const f=new D(new mn(.032,.14,5,8),e);f.position.set(-.14,.1,.04),f.rotation.z=.65,this.body.add(f),this.wandArm=new Gt,this.wandArm.position.set(.13,.14,.04);const g=new D(new mn(.032,.14,5,8),e);g.position.set(.06,.04,.04),g.rotation.z=-.85,this.wandArm.add(g);const v=new D(new Bt(.01,.01,.34,8),new lt({color:16765516,emissive:16754176,emissiveIntensity:.8}));v.position.set(.18,.18,.1),v.rotation.z=-.45,this.wandArm.add(v);const m=new D(new Ls(.068,0),new He({color:16774010}));m.position.set(.25,.32,.12),this.wandArm.add(m),this.wandStar=m,this.body.add(this.wandArm);const p=_=>{const T=new Gt;T.position.set(_*.07,.12,-.09);const x=new D(new Ki(.24,12),a);x.scale.set(1.2,.72,1),x.position.set(_*.22,.1,0),x.rotation.z=_*.35,T.add(x);const L=new D(new Ki(.16,12),a);return L.scale.set(1.05,.75,1),L.position.set(_*.15,-.1,0),L.rotation.z=_*-.25,T.add(L),this.body.add(T),T};this.leftWing=p(-1),this.rightWing=p(1),this.glowLight=new Xn(16744680,3.2,5.2,1.6),this.glowLight.position.set(0,.2,.25),this.root.add(this.glowLight)}launch(t=!0){this.active=!0,this.flightTimer=0,this.dropCooldown=.25,this.sparkleCooldown=0,this.direction=t?1:-1,this.root.visible=!0,this.root.position.set(t?-7.6:7.6,2.35,-.3)}getHeadWorldPosition(t=new E){return t.copy(this.root.position),t.y+=.62,t}_spawnDrop(t){const e=this.root.position.clone();if(e.y-=.1,t){const n=new Gt,s=new D(this.wingMeatGeo,this.wingMeatMat);n.add(s);const o=new D(this.wingBoneGeo,this.wingBoneMat);o.rotation.z=Math.PI/2,o.position.x=-.14,n.add(o),n.position.copy(e),this.scene.add(n),this.drops.push({type:"wing",mesh:n,vel:new E((Math.random()-.5)*2.2,.6+Math.random()*.8,(Math.random()-.5)*2.4),phase:Math.random()*Math.PI*2,life:16,landed:!1})}else{const n=new D(this.billGeo,this.billMat);n.position.copy(e),n.rotation.set(Math.PI/2,Math.random()*Math.PI,0),this.scene.add(n),this.drops.push({type:"money",mesh:n,vel:new E((Math.random()-.5)*2,-.3,(Math.random()-.5)*2.2),phase:Math.random()*Math.PI*2,life:16,landed:!1})}}_spawnSparkle(){const t=[16737996,16769095,6746367,8322966,13204223],e=t[Math.floor(Math.random()*t.length)],n=new D(this.sparkleGeo,new He({color:e}));n.position.copy(this.root.position).add(new E((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),this.scene.add(n),this.sparkles.push({mesh:n,vel:new E((Math.random()-.5)*1.1,.4+Math.random()*.7,(Math.random()-.5)*1.1),life:.75+Math.random()*.35})}update(t,e,n,s){if(this.active){this.flightTimer+=t;const o=this.flightTimer/this.flightDuration;if(o>=1)this.active=!1,this.root.visible=!1;else{const a=gt.lerp(-7.6*this.direction,7.6*this.direction,o),r=2.35+Math.sin(o*Math.PI*4)*.48+Math.cos(o*Math.PI*2)*.16,l=.25+Math.sin(o*Math.PI*3)*1.85,h=this.root.position.x,c=this.root.position.z;this.root.position.set(a,r,l),this.root.rotation.y=Math.atan2(a-h,l-c),this.body.rotation.x=.28,this.body.rotation.z=Math.sin(e*5.5)*.16;const u=Math.sin(e*34)*.85;this.leftWing.rotation.y=.35+u,this.rightWing.rotation.y=-.35-u,this.wandArm.rotation.x=Math.sin(e*10)*.45,this.wandStar.rotation.y+=t*7,this.leftLeg.rotation.x=Math.sin(e*14)*.45,this.rightLeg.rotation.x=-Math.sin(e*14)*.45,this.glowLight.color.setHSL(e*.45%1,.9,.65),this.dropCooldown-=t,this.dropCooldown<=0&&o>.08&&o<.92&&(this.dropCooldown=.28,this._spawnDrop(Math.random()<.48)),this.sparkleCooldown-=t,this.sparkleCooldown<=0&&(this.sparkleCooldown=.045,this._spawnSparkle())}}for(let o=this.sparkles.length-1;o>=0;o--){const a=this.sparkles[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),a.mesh.material.dispose(),this.sparkles.splice(o,1);continue}a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*6,a.mesh.rotation.y+=t*8,a.mesh.scale.setScalar(Math.max(.05,a.life*1.4))}for(let o=this.drops.length-1;o>=0;o--){const a=this.drops[o];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),this.drops.splice(o,1);continue}if(a.landed)a.mesh.rotation.y+=t*1.8,a.mesh.position.y=(a.type==="money"?.06:.12)+Math.sin(e*4+a.phase)*.03;else{a.type==="money"?(a.vel.y=-.85,a.mesh.position.x+=(a.vel.x*.35+Math.sin(e*5.2+a.phase)*.65)*t,a.mesh.position.y+=a.vel.y*t,a.mesh.position.z+=(a.vel.z*.35+Math.cos(e*4.4+a.phase)*.45)*t,a.mesh.rotation.x=Math.PI/2+Math.sin(e*6+a.phase)*.55,a.mesh.rotation.z=Math.cos(e*5+a.phase)*.45):(a.vel.y-=9.5*t,a.mesh.position.addScaledVector(a.vel,t),a.mesh.rotation.x+=t*5,a.mesh.rotation.y+=t*6),a.mesh.position.x=gt.clamp(a.mesh.position.x,-6.3,6.3),a.mesh.position.z=gt.clamp(a.mesh.position.z,-1,3.4);const r=a.type==="money"?.04:.1;a.mesh.position.y<=r&&(a.mesh.position.y=r,a.landed=!0,a.type==="money"&&a.mesh.rotation.set(-Math.PI/2,a.mesh.rotation.y,0))}if(n&&a.mesh.position.y<1.2&&Math.hypot(n.x-a.mesh.position.x,n.z-a.mesh.position.z)<1.05){const l=a.mesh.position.clone().add(new E(0,.5,0));this.scene.remove(a.mesh),this.drops.splice(o,1),s&&s(a.type,l)}}}reset(){this.active=!1,this.root.visible=!1,this.flightTimer=0;for(const t of this.drops)this.scene.remove(t.mesh);this.drops=[];for(const t of this.sparkles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.sparkles=[]}}class Cv{constructor(){this.ctx=null,this.masterGain=null,this.sfxGain=null,this.musicGain=null,this.compressor=null,this._cachedNoise=null,this._driveCurve=null,this._iosUnlocked=!1,this._visibilityBound=!1,this._punchToggle=0,this.muted=!1,this.musicTimer=null,this.beatStep=0,this.isMusicPlaying=!1}ensure(){if(!(typeof window>"u")){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-9,this.compressor.knee.value=16,this.compressor.ratio.value=6,this.compressor.attack.value=.003,this.compressor.release.value=.14,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:1,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.96,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.72,this.sfxGain.connect(this.compressor),this.musicGain.connect(this.compressor),this.compressor.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this._cachedNoise=this._createNoiseBuffer(1.5),this._driveCurve=this._makeDistortionCurve(28),this.ctx.addEventListener?.("statechange",()=>{this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}),!this._visibilityBound&&typeof document<"u"&&(this._visibilityBound=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&this.ctx&&!this.muted&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}))}this.ctx&&(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}}unlock(){if(this.ensure(),!this.ctx)return!1;try{if((this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{}),!this._iosUnlocked||this.ctx.state!=="running"){const t=this.ctx.createBuffer(1,1,22050),e=this.ctx.createBufferSource();e.buffer=t,e.connect(this.ctx.destination),typeof e.start=="function"?e.start(0):typeof e.noteOn=="function"&&e.noteOn(0),e.onended=()=>{e.disconnect(),this.ctx&&this.ctx.state==="running"&&(this._iosUnlocked=!0)}}return!0}catch{return!1}}toggleMute(){if(this.muted=!this.muted,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.muted?0:1,t,.012)}return this.muted}_createNoiseBuffer(t=1.5){const e=this.ctx.sampleRate,n=Math.max(1,Math.floor(e*t)),s=this.ctx.createBuffer(1,n,e),o=s.getChannelData(0);for(let a=0;a<n;a++)o[a]=Math.random()*2-1;return s}_makeDistortionCurve(t=24){const n=new Float32Array(256),s=Math.PI/180;for(let o=0;o<256;o++){const a=o*2/256-1;n[o]=(3+t)*a*20*s/(Math.PI+t*Math.abs(a))}return n}_noiseBuffer(t=.25){return this._cachedNoise&&t<=this._cachedNoise.duration?this._cachedNoise:this._createNoiseBuffer(t)}_spawnNoise(t,e){const n=this._noiseBuffer(t),s=this.ctx.createBufferSource();s.buffer=n;const o=Math.max(0,n.duration-t-.02),a=o>0?Math.random()*o:0;return s.start(e,a,t),s}_sfxOut(){return this.sfxGain||this.ctx.destination}_musicOut(){return this.musicGain||this.ctx.destination}playWhoosh(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=t?.19:.14,s=.92+Math.random()*.16,o=this._spawnNoise(n,e),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime((t?760:980)*s,e),a.frequency.exponentialRampToValueAtTime((t?210:280)*s,e+n*.88),a.Q.value=t?1.3:1.7;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,e),r.gain.linearRampToValueAtTime(t?.24:.17,e+.03),r.gain.exponentialRampToValueAtTime(.001,e+n),o.connect(a).connect(r).connect(this._sfxOut())}playDodgeWhoosh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.18,t),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(420,t),s.frequency.exponentialRampToValueAtTime(1650,t+.055),s.frequency.exponentialRampToValueAtTime(340,t+.17),s.Q.value=1.9;const o=this.ctx.createGain();o.gain.setValueAtTime(.01,t),o.gain.linearRampToValueAtTime(.24,t+.04),o.gain.exponentialRampToValueAtTime(.001,t+.175),n.connect(s).connect(o).connect(e);const a=this._spawnNoise(.06,t+.015),r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2400,t+.015);const l=this.ctx.createGain();l.gain.setValueAtTime(.08,t+.015),l.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(l).connect(e)}playPunch(t=!1){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut(),s=.95+Math.random()*.1;let o=1;if(t===!0||t===3||t==="haymaker"||t==="heavy"?o=3:t===2||t==="cross"?o=2:t===1||t==="jab"?o=1:(this._punchToggle=(this._punchToggle+1)%2,o=this._punchToggle===0?1:2),o===3){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(160*s,e),u.frequency.exponentialRampToValueAtTime(28,e+.28);const d=this.ctx.createGain();d.gain.setValueAtTime(.76,e),d.gain.exponentialRampToValueAtTime(.001,e+.31),u.connect(d).connect(n),u.start(e),u.stop(e+.33);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(240*s,e),f.frequency.exponentialRampToValueAtTime(48,e+.18);const g=this.ctx.createWaveShaper();g.curve=this._driveCurve;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(720,e);const m=this.ctx.createGain();m.gain.setValueAtTime(.45,e),m.gain.exponentialRampToValueAtTime(.001,e+.2),f.connect(g).connect(v).connect(m).connect(n),f.start(e),f.stop(e+.22);const p=this._spawnNoise(.16,e),_=this.ctx.createBiquadFilter();_.type="lowpass",_.frequency.setValueAtTime(3200,e),_.frequency.exponentialRampToValueAtTime(280,e+.15);const T=this.ctx.createGain();T.gain.setValueAtTime(.52,e),T.gain.exponentialRampToValueAtTime(.001,e+.155),p.connect(_).connect(T).connect(n);return}if(o===2){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(178*s,e),u.frequency.exponentialRampToValueAtTime(40,e+.16);const d=this.ctx.createGain();d.gain.setValueAtTime(.52,e),d.gain.exponentialRampToValueAtTime(.001,e+.175),u.connect(d).connect(n),u.start(e),u.stop(e+.19);const f=this.ctx.createOscillator();f.type="triangle",f.frequency.setValueAtTime(310*s,e),f.frequency.exponentialRampToValueAtTime(84,e+.085);const g=this.ctx.createGain();g.gain.setValueAtTime(.28,e),g.gain.exponentialRampToValueAtTime(.001,e+.095),f.connect(g).connect(n),f.start(e),f.stop(e+.1);const v=this._spawnNoise(.12,e),m=this.ctx.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(2400,e),m.frequency.exponentialRampToValueAtTime(360,e+.11);const p=this.ctx.createGain();p.gain.setValueAtTime(.34,e),p.gain.exponentialRampToValueAtTime(.001,e+.115),v.connect(m).connect(p).connect(n);return}const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(208*s,e),a.frequency.exponentialRampToValueAtTime(54,e+.11);const r=this.ctx.createGain();r.gain.setValueAtTime(.42,e),r.gain.exponentialRampToValueAtTime(.001,e+.125),a.connect(r).connect(n),a.start(e),a.stop(e+.13);const l=this._spawnNoise(.085,e),h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1950*s,e),h.frequency.exponentialRampToValueAtTime(520,e+.08),h.Q.value=1.1;const c=this.ctx.createGain();c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+.08),l.connect(h).connect(c).connect(n)}playComboMilestone(t=3){if(this.muted||(this.ensure(),!this.ctx))return;const e=this.ctx.currentTime,n=this._sfxOut();let s=329.63;t>=12?s=493.88:t>=8?s=440:t>=5&&(s=392);const o=t>=8?[s,s*1.25,s*1.5,s*2]:[s,s*1.5,s*2];o.forEach((a,r)=>{const l=e+r*.032,h=this.ctx.createOscillator();h.type=r===0?"sawtooth":"triangle",h.frequency.setValueAtTime(a,l);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2800,l),c.frequency.exponentialRampToValueAtTime(900,l+.28);const u=this.ctx.createGain();u.gain.setValueAtTime(.001,l),u.gain.linearRampToValueAtTime(r===o.length-1?.14:.11,l+.015),u.gain.exponentialRampToValueAtTime(.001,l+.34),h.connect(c).connect(u).connect(n),h.start(l),h.stop(l+.36)})}playFairyChime(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[523.25,659.25,783.99,987.77,1046.5,1318.5,1567.98,2093].forEach((s,o)=>{const a=t+o*.055,r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(s,a);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.15,a+.015),l.gain.exponentialRampToValueAtTime(.001,a+.42),r.connect(l).connect(e),r.start(a),r.stop(a+.45)})}playCashPickup(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[1174.66,1567.98].forEach((n,s)=>{const o=t+s*.06,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.16,o),r.gain.exponentialRampToValueAtTime(.001,o+.22),a.connect(r).connect(e),a.start(o),a.stop(o+.24)})}playTableScrape(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.9+Math.random()*.2,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(118*n,t),s.frequency.linearRampToValueAtTime(86*n,t+.12),s.frequency.linearRampToValueAtTime(132*n,t+.24);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(340,t),o.Q.value=3.2;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,t),a.gain.linearRampToValueAtTime(.22,t+.04),a.gain.exponentialRampToValueAtTime(.001,t+.26),s.connect(o).connect(a).connect(e),s.start(t),s.stop(t+.28);const r=this._spawnNoise(.26,t),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(680*n,t),l.frequency.linearRampToValueAtTime(1020*n,t+.14),l.frequency.linearRampToValueAtTime(480*n,t+.25),l.Q.value=2;const h=this.ctx.createGain();h.gain.setValueAtTime(.01,t),h.gain.linearRampToValueAtTime(.18,t+.035),h.gain.exponentialRampToValueAtTime(.001,t+.25),r.connect(l).connect(h).connect(e)}playButtonTap(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(760,t),n.frequency.exponentialRampToValueAtTime(380,t+.038);const s=this.ctx.createGain();s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.042),n.connect(s).connect(e),n.start(t),n.stop(t+.048)}playWoodSlam(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(148,t),n.frequency.exponentialRampToValueAtTime(34,t+.27);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(460,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.62,t),o.gain.exponentialRampToValueAtTime(.001,t+.29),n.connect(s).connect(o).connect(e),n.start(t),n.stop(t+.31);const a=this._spawnNoise(.19,t),r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1200,t),r.Q.value=.9;const l=this.ctx.createGain();l.gain.setValueAtTime(.38,t),l.gain.exponentialRampToValueAtTime(.001,t+.185),a.connect(r).connect(l).connect(e)}playBatCrack(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=.96+Math.random()*.08,s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(560*n,t),s.frequency.exponentialRampToValueAtTime(140,t+.095);const o=this.ctx.createGain();o.gain.setValueAtTime(.7,t),o.gain.exponentialRampToValueAtTime(.001,t+.145),s.connect(o).connect(e),s.start(t),s.stop(t+.16);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(1320*n,t),a.frequency.exponentialRampToValueAtTime(640,t+.065);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(r).connect(e),a.start(t),a.stop(t+.085);const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(135,t),l.frequency.exponentialRampToValueAtTime(36,t+.18);const h=this.ctx.createGain();h.gain.setValueAtTime(.45,t),h.gain.exponentialRampToValueAtTime(.001,t+.19),l.connect(h).connect(e),l.start(t),l.stop(t+.2);const c=this._spawnNoise(.09,t),u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(2100,t),u.Q.value=1.9;const d=this.ctx.createGain();d.gain.setValueAtTime(.58,t),d.gain.exponentialRampToValueAtTime(.001,t+.085),c.connect(u).connect(d).connect(e)}playGlassCrash(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[2450,3180,4280,5620,3890].forEach((r,l)=>{const h=t+l*.015,c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(r+Math.random()*220,h);const u=this.ctx.createGain();u.gain.setValueAtTime(.085,h),u.gain.exponentialRampToValueAtTime(.001,t+.22+l*.03),c.connect(u).connect(e),c.start(h),c.stop(t+.32)});const s=this._spawnNoise(.16,t),o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(3800,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.15,t),a.gain.exponentialRampToValueAtTime(.001,t+.155),s.connect(o).connect(a).connect(e)}playBeerSpray(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this._spawnNoise(.46,t),s=this.ctx.createBiquadFilter();s.type="highpass",s.frequency.setValueAtTime(2200,t);const o=this.ctx.createGain();o.gain.setValueAtTime(.25,t),o.gain.exponentialRampToValueAtTime(.001,t+.45),n.connect(s).connect(o).connect(e)}playRecordScratch(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(640,t),n.frequency.exponentialRampToValueAtTime(110,t+.16),n.frequency.exponentialRampToValueAtTime(790,t+.24),n.frequency.exponentialRampToValueAtTime(88,t+.38);const s=this.ctx.createGain();s.gain.setValueAtTime(.23,t),s.gain.exponentialRampToValueAtTime(.001,t+.4),n.connect(s).connect(e),n.start(t),n.stop(t+.42);const o=this._spawnNoise(.35,t),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1800,t),a.Q.value=2.2;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,t),r.gain.exponentialRampToValueAtTime(.001,t+.34),o.connect(a).connect(r).connect(e)}playPintDrink(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[330,440,587,660].forEach((n,s)=>{const o=t+s*.07,a=this.ctx.createOscillator();a.type="triangle",a.frequency.setValueAtTime(n,o);const r=this.ctx.createGain();r.gain.setValueAtTime(.17,o),r.gain.exponentialRampToValueAtTime(.001,o+.18),a.connect(r).connect(e),a.start(o),a.stop(o+.2)})}playChugCelebration(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();for(let r=0;r<5;r++){const l=t+.55+r*.34,h=this.ctx.createOscillator();h.type="sine",h.frequency.setValueAtTime(160,l),h.frequency.exponentialRampToValueAtTime(340,l+.12),h.frequency.exponentialRampToValueAtTime(140,l+.22);const c=this.ctx.createGain();c.gain.setValueAtTime(.01,l),c.gain.linearRampToValueAtTime(.29,l+.06),c.gain.exponentialRampToValueAtTime(.001,l+.24),h.connect(c).connect(e),h.start(l),h.stop(l+.26)}const n=t+2.45,s=this._spawnNoise(.55,n),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1100,n),o.Q.value=1.4;const a=this.ctx.createGain();a.gain.setValueAtTime(.01,n),a.gain.linearRampToValueAtTime(.22,n+.08),a.gain.exponentialRampToValueAtTime(.001,n+.54),s.connect(o).connect(a).connect(e),[220,277.18,329.63,440].forEach(r=>{const l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createGain();h.gain.setValueAtTime(.12,n),h.gain.exponentialRampToValueAtTime(.001,n+1.15),l.connect(h).connect(e),l.start(n),l.stop(n+1.2)})}playCrowdOoh(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut();[215,272,328,392].forEach((n,s)=>{const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(n*(1.14+s*.015),t),o.frequency.exponentialRampToValueAtTime(n*.86,t+.44);const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=640+s*70,a.Q.value=2.4;const r=this.ctx.createGain();r.gain.setValueAtTime(.01,t),r.gain.linearRampToValueAtTime(.075,t+.06),r.gain.exponentialRampToValueAtTime(.001,t+.47),o.connect(a).connect(r).connect(e),o.start(t),o.stop(t+.5)})}playKO(){if(this.muted||(this.ensure(),!this.ctx))return;const t=this.ctx.currentTime,e=this._sfxOut(),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(26,t+.65);const s=this.ctx.createGain();s.gain.setValueAtTime(.75,t),s.gain.exponentialRampToValueAtTime(.001,t+.72),n.connect(s).connect(e),n.start(t),n.stop(t+.75),[880,1318.5,2112].forEach((l,h)=>{const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(l,t+.03);const u=this.ctx.createGain();u.gain.setValueAtTime(h===0?.16:.07,t+.03),u.gain.exponentialRampToValueAtTime(.001,t+.82),c.connect(u).connect(e),c.start(t+.03),c.stop(t+.85)});const o=this._spawnNoise(.28,t),a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1600,t),a.frequency.exponentialRampToValueAtTime(140,t+.27);const r=this.ctx.createGain();r.gain.setValueAtTime(.32,t),r.gain.exponentialRampToValueAtTime(.001,t+.27),o.connect(a).connect(r).connect(e)}_playGuitarStab(t,e,n=.26,s=.075){const o=this._musicOut(),a=this.ctx.createWaveShaper();a.curve=this._driveCurve;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1150,e),r.Q.value=.85;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(s,e+.012),l.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(r).connect(l).connect(o),t.forEach(h=>{const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(h,e),c.connect(a),c.start(e),c.stop(e+n+.02)})}startJukebox(){if(this.isMusicPlaying)return;this.isMusicPlaying=!0;const t=[82.41,82.41,98,103.83,123.47,110,98,82.41,82.41,82.41,123.47,138.59,146.83,138.59,123.47,98,110,110,130.81,138.59,164.81,146.83,130.81,110,123.47,123.47,146.83,123.47,110,98,92.5,82.41],e={0:{freqs:[164.81,246.94,329.63],dur:.28,gain:.072},6:{freqs:[196,293.66],dur:.16,gain:.055},8:{freqs:[164.81,246.94,329.63],dur:.24,gain:.068},13:{freqs:[293.66,392],dur:.15,gain:.05},16:{freqs:[220,329.63,440],dur:.3,gain:.072},22:{freqs:[196,293.66],dur:.16,gain:.055},24:{freqs:[246.94,369.99],dur:.24,gain:.07},28:{freqs:[220,329.63],dur:.2,gain:.065},30:{freqs:[196,246.94],dur:.15,gain:.055}};this.musicTimer=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime,s=this.beatStep%32,o=s%8;this.beatStep++;const a=this._musicOut(),r=t[s],l=this.ctx.createOscillator();l.type="triangle",l.frequency.setValueAtTime(r,n);const h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(r,n);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(o===0?520:380,n),c.frequency.exponentialRampToValueAtTime(160,n+.19);const u=this.ctx.createGain();if(u.gain.setValueAtTime(o===0?.11:.085,n),u.gain.exponentialRampToValueAtTime(.001,n+.21),l.connect(u),h.connect(c).connect(u),u.connect(a),l.start(n),h.start(n),l.stop(n+.22),h.stop(n+.22),o===0||o===4||s%16===11){const T=this.ctx.createOscillator();T.type="sine",T.frequency.setValueAtTime(125,n),T.frequency.exponentialRampToValueAtTime(36,n+.1);const x=this.ctx.createGain();x.gain.setValueAtTime(o===0?.18:.14,n),x.gain.exponentialRampToValueAtTime(.001,n+.12),T.connect(x).connect(a),T.start(n),T.stop(n+.13)}if(o===2||o===6){const T=this._spawnNoise(.11,n),x=this.ctx.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(1650,n),x.Q.value=.9;const L=this.ctx.createGain();L.gain.setValueAtTime(.085,n),L.gain.exponentialRampToValueAtTime(.001,n+.105),T.connect(x).connect(L).connect(a);const C=this.ctx.createOscillator();C.type="triangle",C.frequency.setValueAtTime(195,n),C.frequency.exponentialRampToValueAtTime(95,n+.06);const R=this.ctx.createGain();R.gain.setValueAtTime(.075,n),R.gain.exponentialRampToValueAtTime(.001,n+.065),C.connect(R).connect(a),C.start(n),C.stop(n+.07)}const d=s===15||s===31,f=d?.17:.045,g=this._spawnNoise(f,n),v=this.ctx.createBiquadFilter();v.type="highpass",v.frequency.setValueAtTime(d?5800:7200,n);const m=this.ctx.createGain(),p=d?.045:o%2===0?.036:.022;m.gain.setValueAtTime(p,n),m.gain.exponentialRampToValueAtTime(.001,n+f),g.connect(v).connect(m).connect(a);const _=e[s];_&&(o===0||Math.random()<.78)&&this._playGuitarStab(_.freqs,n,_.dur,_.gain)},215)}stopJukebox(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null),this.isMusicPlaying=!1}playElectricZap(){if(this.ensure(),!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.sfxGain,n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(1450,t),n.frequency.exponentialRampToValueAtTime(180,t+.08),n.frequency.setValueAtTime(980,t+.09),n.frequency.exponentialRampToValueAtTime(110,t+.22);const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1800,t),s.Q.value=1.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(s).connect(o).connect(e),n.start(t),n.stop(t+.25);const a=this._spawnNoise(.18,t),r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2800,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.22,t),l.gain.exponentialRampToValueAtTime(.001,t+.18),a.connect(r).connect(l).connect(e)}playJukeboxSmash(){if(this.playRecordScratch(),this.playGlassCrash(),this.playElectricZap(),this.ctx&&this.musicGain&&!this.muted){const t=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(t),this.musicGain.gain.setValueAtTime(.06,t),this.musicGain.gain.setValueAtTime(.06,t+1.45),this.musicGain.gain.linearRampToValueAtTime(.72,t+2.4)}}}const Pv=180,Rv=3,Lv=12,Iv=36,gh=[15254670,13210197,11037748,15980972],Jo=[14207670,12759450,15261648],vh=[16777215,14743039,12118271],_h=[16769126,16760366,16777215,16751398];class Dv{constructor(t){this.scene=t,this.particles=[],this.flashes=[],this.sparkGeo=new Ot(.048,.048,.14),this.foamGeo=new ge(.055,6,5),this.ringGeo=new ro(.1,.24,20),this.splinterGeo=new Ot(.036,.016,.19),this.dustGeo=new Al(.085,0),this.starGeo=new Ls(.09,0),this.sweatGeo=new Ot(.026,.026,.095),this._geosByType={spark:this.sparkGeo,foam:this.foamGeo,splinter:this.splinterGeo,star:this.starGeo,sweat:this.sweatGeo},this._matCache=new Map,this._meshPools={spark:[],foam:[],splinter:[],star:[],sweat:[]},this._lightPool=[];for(let e=0;e<Rv;e++){const n=new Xn(16777215,0,4.2);n.position.set(0,-20,0),this.scene.add(n),this._lightPool.push({light:n,life:0,maxLife:.18,peakIntensity:0})}this._ringPool=[];for(let e=0;e<Lv;e++){const n=new He({color:16764764,transparent:!0,opacity:0,side:on,depthWrite:!1}),s=new D(this.ringGeo,n);s.visible=!1,this.scene.add(s),this._ringPool.push({mesh:s,mat:n,life:0,maxLife:.2,delay:0,startScale:.8,endScale:5,startOpacity:.92})}this._dustPool=[];for(let e=0;e<Iv;e++){const n=new He({color:Jo[e%Jo.length],transparent:!0,opacity:0,depthWrite:!1}),s=new D(this.dustGeo,n);s.visible=!1,this.scene.add(s),this._dustPool.push({mesh:s,mat:n,vel:new E,life:0,maxLife:.45,startScale:.65,endScale:2.6,startOpacity:.52,rotSpeed:0})}this._tmpPos=new E,this._tmpDir=new E,this._tmpLook=new E}_getMat(t){let e=this._matCache.get(t);return e||(e=new He({color:t}),this._matCache.set(t,e)),e}_acquireMesh(t,e){const n=this._meshPools[t],s=this._getMat(e);if(n.length>0){const a=n.pop();return a.material=s,a.visible=!0,a.scale.set(1,1,1),a.rotation.set(0,0,0),a}const o=new D(this._geosByType[t],s);return this.scene.add(o),o}_releaseParticle(t){const e=this.particles[t];e.mesh.visible=!1,this._meshPools[e.type].push(e.mesh);const n=this.particles.length-1;t!==n&&(this.particles[t]=this.particles[n]),this.particles.pop()}_pushParticle(t){this.particles.length>=Pv&&this._releaseParticle(0),this.particles.push(t)}_spawnLight(t,e,n=6.5,s=3.8,o=.18){let a=this._lightPool[0];for(let r=0;r<this._lightPool.length;r++){if(this._lightPool[r].life<=0){a=this._lightPool[r];break}this._lightPool[r].life<a.life&&(a=this._lightPool[r])}a.light.position.set(t.x,t.y,t.z),a.light.color.setHex(e),a.light.distance=s,a.light.intensity=n,a.peakIntensity=n,a.life=o,a.maxLife=o}_spawnRing(t,e,n=.18,s=5.2,o=.85,a=.92,r=0){let l=this._ringPool[0];for(let h=0;h<this._ringPool.length;h++){if(this._ringPool[h].life<=0){l=this._ringPool[h];break}this._ringPool[h].life<l.life&&(l=this._ringPool[h])}l.mesh.position.set(t.x,t.y,t.z),l.mesh.scale.setScalar(o),l.mat.color.setHex(e),l.mat.opacity=r>0?0:a,l.mesh.visible=r<=0,l.life=n,l.maxLife=n,l.delay=r,l.startScale=o,l.endScale=s,l.startOpacity=a}spawnHitBurst(t,e=16764764,n=14,s=4.6){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,e,6.5,3.8,.18),this._spawnRing(this._tmpPos,e,.18,5.2,.85,.92,0);for(let o=0;o<n;o++){const a=o%3===0?16777215:e,r=this._acquireMesh("spark",a);r.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.8+.15,Math.random()-.5).normalize();const l=s*(.5+Math.random()*.85),h=this._tmpDir.x*l,c=this._tmpDir.y*l,u=this._tmpDir.z*l;this._tmpLook.set(this._tmpPos.x+h,this._tmpPos.y+c,this._tmpPos.z+u),r.lookAt(this._tmpLook);const d=.32+Math.random()*.22;this._pushParticle({type:"spark",mesh:r,vx:h,vy:c,vz:u,rx:0,ry:0,rz:0,life:d,maxLife:d,gravity:11,drag:1.5,bounce:0,alignVel:!0,baseScale:1})}}}spawnBeerSpray(t,e=24){if(t){this._tmpPos.set(t.x,t.y,t.z);for(let n=0;n<e;n++){const s=n%2===0?16775388:16041038,o=this._acquireMesh("foam",s);o.position.copy(this._tmpPos);const a=(Math.random()-.5)*4.2,r=1.8+Math.random()*3.4,l=(Math.random()-.2)*4.2,h=.55+Math.random()*.35;this._pushParticle({type:"foam",mesh:o,vx:a,vy:r,vz:l,rx:0,ry:0,rz:0,life:h,maxLife:h,gravity:9.5,drag:.6,bounce:.25,alignVel:!1,baseScale:.8+Math.random()*.55})}}}spawnGlassShards(t,e=13204264,n=20){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16771235,4.2,3,.14),this._spawnRing(this._tmpPos,16774351,.14,3.6,.75,.85,0);const s=[e,16774614,14218751,e];for(let o=0;o<n;o++){const a=s[o%s.length],r=this._acquireMesh("splinter",a);r.position.set(this._tmpPos.x+(Math.random()-.5)*.16,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.16),r.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const l=Math.random()*Math.PI*2,h=2.2+Math.random()*4.8,c=.65+Math.random()*.4;this._pushParticle({type:"splinter",mesh:r,vx:Math.cos(l)*h,vy:1.8+Math.random()*3.5,vz:Math.sin(l)*h,rx:(Math.random()-.5)*22,ry:(Math.random()-.5)*22,rz:(Math.random()-.5)*22,life:c,maxLife:c,gravity:13.5,drag:.45,bounce:.42,alignVel:!1,baseScale:.55+Math.random()*.55})}}spawnWoodSplinters(t,e=14){if(t){this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765565,4.5,3.2,.14);for(let n=0;n<e;n++){const s=gh[n%gh.length],o=this._acquireMesh("splinter",s);o.position.set(this._tmpPos.x+(Math.random()-.5)*.18,this._tmpPos.y+(Math.random()-.5)*.16,this._tmpPos.z+(Math.random()-.5)*.18),o.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);const a=Math.random()*Math.PI*2,r=2.4+Math.random()*4.2,l=Math.cos(a)*r,h=2+Math.random()*3.8,c=Math.sin(a)*r,u=.52+Math.random()*.36;this._pushParticle({type:"splinter",mesh:o,vx:l,vy:h,vz:c,rx:(Math.random()-.5)*18,ry:(Math.random()-.5)*18,rz:(Math.random()-.5)*18,life:u,maxLife:u,gravity:13.5,drag:.8,bounce:.38,alignVel:!1,baseScale:.75+Math.random()*.7})}}}spawnDustPuff(t,e=10){if(!t)return;const n=Math.max(.08,t.y);for(let s=0;s<e;s++){let o=this._dustPool[0];for(let h=0;h<this._dustPool.length;h++){if(this._dustPool[h].life<=0){o=this._dustPool[h];break}this._dustPool[h].life<o.life&&(o=this._dustPool[h])}const a=Math.random()*Math.PI*2,r=.08+Math.random()*.25,l=.9+Math.random()*1.9;o.mesh.position.set(t.x+Math.cos(a)*r,n+Math.random()*.12,t.z+Math.sin(a)*r),o.mesh.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),o.vel.set(Math.cos(a)*l,.45+Math.random()*.85,Math.sin(a)*l),o.mat.color.setHex(Jo[s%Jo.length]),o.startScale=.55+Math.random()*.45,o.endScale=o.startScale*(2.4+Math.random()*1.1),o.startOpacity=.46+Math.random()*.14,o.mat.opacity=o.startOpacity,o.mesh.scale.setScalar(o.startScale),o.mesh.visible=!0,o.maxLife=.36+Math.random()*.24,o.life=o.maxLife,o.rotSpeed=(Math.random()-.5)*3.5}}spawnKoBurst(t){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,16765517,10.5,5.8,.36),this._spawnRing(this._tmpPos,16777215,.22,6.2,.9,.98,0),this._spawnRing(this._tmpPos,16762939,.36,9.2,.7,.92,.055);const e=14;for(let n=0;n<e;n++){const s=_h[n%_h.length],o=this._acquireMesh("star",s);o.position.copy(this._tmpPos);const a=n/e*Math.PI*2+(Math.random()-.5)*.28,r=.25+Math.random()*.7,l=4.2+Math.random()*3.4,h=Math.cos(a)*l,c=r*l,u=Math.sin(a)*l,d=.62+Math.random()*.28;this._pushParticle({type:"star",mesh:o,vx:h,vy:c,vz:u,rx:(Math.random()-.5)*12,ry:(Math.random()-.5)*14,rz:(Math.random()-.5)*12,life:d,maxLife:d,gravity:7.5,drag:1.3,bounce:0,alignVel:!1,baseScale:.95+Math.random()*.55})}for(let n=0;n<20;n++){const s=n%3===0?16777215:16766034,o=this._acquireMesh("spark",s);o.position.copy(this._tmpPos),this._tmpDir.set(Math.random()-.5,Math.random()*.9+.1,Math.random()-.5).normalize();const a=5.5+Math.random()*4.5,r=this._tmpDir.x*a,l=this._tmpDir.y*a,h=this._tmpDir.z*a;this._tmpLook.set(this._tmpPos.x+r,this._tmpPos.y+l,this._tmpPos.z+h),o.lookAt(this._tmpLook);const c=.42+Math.random()*.24;this._pushParticle({type:"spark",mesh:o,vx:r,vy:l,vz:h,rx:0,ry:0,rz:0,life:c,maxLife:c,gravity:10.5,drag:1.6,bounce:0,alignVel:!0,baseScale:1.25})}this._tmpLook.set(this._tmpPos.x,.1,this._tmpPos.z),this.spawnDustPuff(this._tmpLook,8)}spawnSweatSplash(t,e=null,n=10){if(!t)return;this._tmpPos.set(t.x,t.y,t.z);let s=0,o=0;if(e){const a=Math.hypot(e.x||0,e.z||0)||1;s=(e.x||0)/a,o=(e.z||0)/a}else{const a=Math.random()*Math.PI*2;s=Math.cos(a),o=Math.sin(a)}for(let a=0;a<n;a++){const r=vh[a%vh.length],l=this._acquireMesh("sweat",r);l.position.copy(this._tmpPos);const h=.65,c=2.8+Math.random()*3.2,u=(s+(Math.random()-.5)*h)*c,d=1.6+Math.random()*2.5,f=(o+(Math.random()-.5)*h)*c;this._tmpLook.set(this._tmpPos.x+u,this._tmpPos.y+d,this._tmpPos.z+f),l.lookAt(this._tmpLook);const g=.28+Math.random()*.2;this._pushParticle({type:"sweat",mesh:l,vx:u,vy:d,vz:f,rx:0,ry:0,rz:0,life:g,maxLife:g,gravity:13.5,drag:1.2,bounce:0,alignVel:!0,baseScale:.85+Math.random()*.45})}}update(t,e){for(let n=this.particles.length-1;n>=0;n--){const s=this.particles[n];if(s.life-=t,s.life<=0){this._releaseParticle(n);continue}const o=Math.max(0,1-s.drag*t);s.vx*=o,s.vz*=o,s.vy-=s.gravity*t;const a=s.mesh.position;a.x+=s.vx*t,a.y+=s.vy*t,a.z+=s.vz*t,s.bounce>0&&a.y<.025&&(a.y=.025,s.vy=Math.abs(s.vy)*s.bounce,s.vx*=.68,s.vz*=.68,s.rx*=.5,s.ry*=.5,s.rz*=.5),s.alignVel?(this._tmpLook.set(a.x+s.vx,a.y+s.vy,a.z+s.vz),s.mesh.lookAt(this._tmpLook)):(s.rx!==0||s.ry!==0||s.rz!==0)&&(s.mesh.rotation.x+=s.rx*t,s.mesh.rotation.y+=s.ry*t,s.mesh.rotation.z+=s.rz*t);const r=s.life/s.maxLife,l=Math.max(.05,Math.min(1,r*1.45))*s.baseScale;s.mesh.scale.setScalar(l)}for(let n=0;n<this._lightPool.length;n++){const s=this._lightPool[n];if(!(s.life<=0))if(s.life-=t,s.life<=0)s.life=0,s.light.intensity=0;else{const o=s.life/s.maxLife;s.light.intensity=s.peakIntensity*o*o}}for(let n=0;n<this._ringPool.length;n++){const s=this._ringPool[n];if(s.life<=0)continue;if(s.delay>0){s.delay-=t,s.delay<=0&&(s.mesh.visible=!0,s.mat.opacity=s.startOpacity);continue}if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=1-s.life/s.maxLife,a=1-(1-o)*(1-o);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*a),s.mat.opacity=s.startOpacity*(1-o),e&&s.mesh.lookAt(e.position)}for(let n=0;n<this._dustPool.length;n++){const s=this._dustPool[n];if(s.life<=0)continue;if(s.life-=t,s.life<=0){s.life=0,s.mesh.visible=!1,s.mat.opacity=0;continue}const o=Math.max(0,1-3.2*t);s.vel.x*=o,s.vel.z*=o,s.vel.y=s.vel.y*Math.max(0,1-2*t)+.25*t,s.mesh.position.addScaledVector(s.vel,t),s.mesh.rotation.y+=s.rotSpeed*t;const a=1-s.life/s.maxLife,r=1-(1-a)*(1-a);s.mesh.scale.setScalar(s.startScale+(s.endScale-s.startScale)*r),s.mat.opacity=s.startOpacity*(1-a)*(1-a)}}spawnElectricSparks(t,e=18){if(!t)return;this._tmpPos.set(t.x,t.y,t.z),this._spawnLight(this._tmpPos,5431551,9.5,5.2,.24),this._spawnRing(this._tmpPos,5431551,.24,6.2,.7,.92,0);const n=[7136767,16777215,16764749,3716863];for(let s=0;s<e;s++){const o=this._acquireMesh("spark",n[s%n.length]);o.position.copy(this._tmpPos),this._tmpDir.set(Math.random()*.9+.15,Math.random()*.95+.1,(Math.random()-.5)*1.4).normalize();const a=3.2+Math.random()*5.4,r=this._tmpDir.x*a,l=this._tmpDir.y*a,h=this._tmpDir.z*a,c=.26+Math.random()*.28;this._pushParticle({type:"spark",mesh:o,vx:r,vy:l,vz:h,rx:0,ry:0,rz:0,life:c,maxLife:c,gravity:13.5,drag:1.4,bounce:.45,alignVel:!0,baseScale:1.25})}this.spawnDustPuff(this._tmpPos,Math.min(8,Math.ceil(e*.45)))}}const xh={light:14,heavy:[24,18,42],bat:[32,16,56],ko:[45,25,35,25,92],dodge:10,chug:[20,60,20,60,20,60,50],shove:[18,12,22],milestone:[16,20,28],tap:8};function ye(i="light"){if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;const t=xh[i]??xh.light;try{return!!navigator.vibrate(t)}catch{return!1}}const Uv=[3,5,8,12];function Nv(i){return!Number.isFinite(i)||i<3?!1:Uv.includes(i)?!0:i>12&&(i-12)%4===0}function Su(i){return!Number.isFinite(i)||i<3?null:i>=12?{label:"ICE & FUEL LEGEND!",color:"#ff5e3a"}:i>=8?{label:"BAR CLEARING!",color:"#ffae33"}:i>=5?{label:"KIRKWOOD HEAT",color:"#52d1ff"}:{label:"WARMING UP",color:"#ffd966"}}const yh=new WeakMap;function _i(i,t=""){if(!Array.isArray(i)||i.length===0)return t;if(i.length===1)return i[0]??t;const e=yh.get(i);let n=Math.floor(Math.random()*i.length);return n===e&&(n=(n+1+Math.floor(Math.random()*(i.length-1)))%i.length),yh.set(i,n),i[n]??t}const Bv="",Mh="ice_and_fuel_high_scores_v2",bu="ice_and_fuel_last_initials_v1",Ov=45e3,Fv=18e3;function Ds(i,t="WAL"){return String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||String(t||"WAL").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||"WAL"}function kv(i="WAL"){try{const t=localStorage.getItem(bu);if(t)return Ds(t,i)}catch{}return Ds(i,"WAL")}function zv(i){try{localStorage.setItem(bu,Ds(i))}catch{}}function Gv(i){return(i||"").trim().replace(/\/+$/,"")}function Hv(){return`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}class Vv{constructor(){this.dbUrl=Gv(Bv),this.isGlobal=!!this.dbUrl,this.sessionId=Hv(),this.onlineCount=1,this.scores=this._loadLocalScores(),this.listeners=new Set,this._timer=null,this._currentFighter="WALLA"}subscribe(t){return this.listeners.add(t),t(this.getSnapshot()),()=>this.listeners.delete(t)}getSnapshot(){return{isGlobal:this.isGlobal,onlineCount:this.onlineCount,scores:this.scores}}_emit(){const t=this.getSnapshot();this.listeners.forEach(e=>e(t))}_loadLocalScores(){try{const t=localStorage.getItem(Mh);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch{return[]}}_saveLocalScores(t){try{localStorage.setItem(Mh,JSON.stringify(t.slice(0,12)))}catch{}}_sortScores(t){return[...t].sort((e,n)=>(n.score??n.barTab??0)-(e.score??e.barTab??0)||(n.maxCombo||0)-(e.maxCombo||0)).slice(0,10)}startPresence(t="WALLA"){if(this._currentFighter=t,!this.isGlobal){this.onlineCount=1,this._emit();return}const e=async()=>{try{await fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({ts:Date.now(),fighter:this._currentFighter})});const n=await fetch(`${this.dbUrl}/presence.json`);if(n.ok){const s=await n.json(),o=Date.now();let a=0;if(s&&typeof s=="object")for(const r of Object.values(s))r&&typeof r.ts=="number"&&o-r.ts<Ov&&(a+=1);this.onlineCount=Math.max(1,a)}}catch{}await this.refreshScores()};e(),this._timer&&clearInterval(this._timer),this._timer=setInterval(e,Fv),window.addEventListener("beforeunload",()=>{try{fetch(`${this.dbUrl}/presence/${this.sessionId}.json`,{method:"DELETE",keepalive:!0})}catch{}})}setFighter(t){this._currentFighter=t||"WALLA"}async refreshScores(){if(!this.isGlobal)return this.scores=this._sortScores(this._loadLocalScores()),this._emit(),this.scores;try{const t=await fetch(`${this.dbUrl}/scores.json`);if(t.ok){const e=await t.json(),n=e&&typeof e=="object"?Object.values(e):[];this.scores=this._sortScores(n)}}catch{}return this._emit(),this.scores}async submitScore({initials:t,fighter:e,score:n,barTab:s,maxCombo:o,takedownCount:a,level:r=1,won:l}){const h=Ds(t,e||"WAL");zv(h);const c=Math.max(0,Math.round(Number(n??s)||0)),u={initials:h,fighter:String(e||"WALLA").slice(0,18),score:c,barTab:Math.max(0,Math.round(Number(s)||0)),maxCombo:Number(o)||0,takedownCount:Number(a)||0,level:Number(r)||1,won:!!l,ts:Date.now()},d=this._sortScores([...this._loadLocalScores(),u]);if(this._saveLocalScores(d),this.isGlobal)try{return await fetch(`${this.dbUrl}/scores.json`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)}),await this.refreshScores(),u}catch{}return this.scores=d,this._emit(),u}}function lo(i,t,e,n=null){if(!i)return;if(!t||t.length===0){i.innerHTML='<div class="lb-empty">No arcade high scores yet — enter your initials after a brawl to claim #1!</div>';return}i.innerHTML=t.slice(0,8).map((o,a)=>{const r=a===0?"🥇":a===1?"🥈":a===2?"🥉":`#${a+1}`,l=Ds(o.initials||o.fighter||"PLY"),h=o.score??o.barTab??0,c=o.won&&(o.level||1)>=2?"👑 BOSS KO":`LVL ${o.level||1}`,u=n&&o.ts===n;return`
        <div class="lb-row ${a===0?"top1":""} ${u?"just-saved":""}">
          <span class="lb-rank">${r}</span>
          <span class="lb-initials">${l}</span>
          <span class="lb-fighter">${o.fighter} <span class="lb-meta">· ${c} · ${o.maxCombo}x</span></span>
          <span class="lb-tab">${h} PTS</span>
        </div>
      `}).join("");const s=i.parentElement?.querySelector(".lb-mode-badge");s&&(s.textContent=e?"LIVE GLOBAL":"LOCAL BOARD")}class Wv{constructor(){this.hudEl=document.getElementById("hud"),this.worldUi=document.getElementById("world-ui"),this.playerNameEl=document.getElementById("player-name"),this.playerTabEl=document.getElementById("player-tab"),this.hpSegmentsEl=document.getElementById("player-hp-segments"),this.tokensEl=document.getElementById("player-tokens"),this.batBadge=document.getElementById("bat-badge"),this.batSwingsEl=document.getElementById("bat-swings"),this.comboBadge=document.getElementById("combo-badge"),this.comboCount=document.getElementById("combo-count"),this.comboRankEl=document.getElementById("combo-rank"),this.timerEl=document.getElementById("match-timer"),this.brawlCountEl=document.getElementById("brawl-count"),this.topCenterEl=document.querySelector(".hud-top-center"),this.toastEl=document.getElementById("toast-banner"),this.levelBannerEl=document.getElementById("level-banner"),this.levelBannerEyebrow=document.getElementById("level-banner-eyebrow"),this.levelBannerTitle=document.getElementById("level-banner-title"),this.levelBannerSub=document.getElementById("level-banner-sub"),this._levelBannerTimer=null,this.enemyBars=[{root:document.getElementById("enemy-bar-0"),name:document.getElementById("enemy-name-0"),status:document.getElementById("enemy-status-0"),fill:document.getElementById("enemy-hp-0")},{root:document.getElementById("enemy-bar-1"),name:document.getElementById("enemy-name-1"),status:document.getElementById("enemy-status-1"),fill:document.getElementById("enemy-hp-1")}],this.keyF=document.getElementById("hud-key-f"),this.btnPunch=document.getElementById("hud-btn-punch"),this.btnShove=document.getElementById("hud-btn-shove"),this.dialogueBanner=document.getElementById("dialogue-banner"),this.dialogueSpeaker=document.getElementById("dialogue-speaker"),this.dialogueText=document.getElementById("dialogue-text"),this.dialogueTimer=0,this.actionHint=document.getElementById("action-hint"),this.actionHintKey=document.getElementById("action-hint-key"),this.actionHintText=document.getElementById("action-hint-text"),this.hitFlashEl=document.getElementById("hit-flash"),this.blackoutEl=document.getElementById("blackout-overlay"),this.hpSegs=[];for(let e=0;e<10;e++){const n=document.createElement("div");n.className="hp-seg filled",this.hpSegmentsEl.appendChild(n),this.hpSegs.push(n)}this.tokenEls=[];for(let e=0;e<3;e++){const n=document.createElement("div");n.className="token-coin",this.tokensEl.appendChild(n),this.tokenEls.push(n)}this.promptEl=document.createElement("div"),this.promptEl.className="world-prompt hidden",this.promptEl.innerHTML='<div class="world-reticle"></div><div class="world-tag"><span class="k">F</span><span class="lbl">BAR SLIDE</span></div>',this.worldUi.appendChild(this.promptEl),this._projVec=new E,this._headVec=new E,this.nameplates=new Map,this.onPromptClick=null,this._lastCombo=0,this._toastHideTimer=null,this._toastRemoveTimer=null;const t=e=>{e.stopPropagation(),e.cancelable&&e.preventDefault(),this.onPromptClick&&this.onPromptClick()};this.promptEl.addEventListener("mousedown",t),this.promptEl.addEventListener("touchstart",t,{passive:!1})}setVisible(t){if(this.hudEl.classList.toggle("hidden",!t),!t){this.promptEl.classList.add("hidden");for(const e of this.nameplates.values())e.el.classList.add("hidden")}}showToast(t,e=2600){!this.toastEl||!t||(this._toastHideTimer&&clearTimeout(this._toastHideTimer),this._toastRemoveTimer&&clearTimeout(this._toastRemoveTimer),this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastEl.offsetWidth,this.toastEl.classList.add("show"),this._toastHideTimer=setTimeout(()=>{this.toastEl.classList.remove("show"),this._toastRemoveTimer=setTimeout(()=>{this.toastEl.classList.add("hidden")},220)},e))}showLevelBanner(t,e,n,s=2800,o="boss"){this.levelBannerEl&&(this._levelBannerTimer&&clearTimeout(this._levelBannerTimer),this.levelBannerEyebrow&&(this.levelBannerEyebrow.textContent=t),this.levelBannerTitle&&(this.levelBannerTitle.textContent=e),this.levelBannerSub&&(this.levelBannerSub.textContent=n),this.levelBannerEl.classList.toggle("level-1",o==="level1"),this.levelBannerEl.classList.add("hidden"),this.levelBannerEl.offsetWidth,this.levelBannerEl.classList.remove("hidden"),this._levelBannerTimer=setTimeout(()=>{this.levelBannerEl.classList.add("hidden")},s))}updateNameplates(t,e,n,s){if(!s){for(const l of this.nameplates.values())l.el.classList.add("hidden");return}const o=window.innerWidth<=760,a=t.find(l=>l.profile.role==="player");let r=null;if(o&&a){const l=[];for(const h of t){if(h===a||e.includes(h)||h.state==="ko")continue;const c=a.position.distanceTo(h.position);c<3.2&&l.push({id:h.profile.id,d:c})}l.sort((h,c)=>h.d-c.d),r=new Set(l.slice(0,2).map(h=>h.id))}for(const l of t){let h=this.nameplates.get(l.profile.id);if(!h){const v=document.createElement("div");v.className="world-nameplate",v.innerHTML='<div class="nameplate-pill"></div><div class="nameplate-hp hidden"><div class="nameplate-hp-fill"></div></div>',this.worldUi.appendChild(v),h={el:v,pill:v.querySelector(".nameplate-pill"),hpWrap:v.querySelector(".nameplate-hp"),hpFill:v.querySelector(".nameplate-hp-fill")},this.nameplates.set(l.profile.id,h)}const c=e.includes(l);if(!l.root.visible){h.el.classList.add("hidden");continue}if(o&&!(l===a||l.state==="bar_dance"||c&&l.state!=="ko"||r&&r.has(l.profile.id))){h.el.classList.add("hidden");continue}l.getHeadWorldPosition(this._headVec),this._headVec.y+=.1;const u=this._project(this._headVec,n);if(!(u.visible&&u.x>-60&&u.x<window.innerWidth+60&&u.y>-40&&u.y<window.innerHeight+40)){h.el.classList.add("hidden");continue}h.el.classList.remove("hidden"),h.el.style.left=`${u.x}px`,h.el.style.top=`${u.y}px`;const f=l.profile.role==="player"?"role-player":l.profile.role==="bartender"?"role-bartender":c?`role-enemy ${l.profile.accent==="blue"?"accent-blue":""}`:"role-regular";h.el.className=`world-nameplate ${f} ${l.state==="ko"?"ko":""}`,h.pill.textContent=l.state==="ko"?`${l.profile.name} · KO`:l.state==="bar_dance"?`💃 ${l.profile.name}`:l.profile.name;const g=l.profile.role!=="player"&&l.profile.role!=="bartender"&&l.state!=="ko"&&(c||l.hp<l.maxHp);h.hpWrap.classList.toggle("hidden",!g),g&&(h.hpFill.style.width=`${Math.max(0,l.hp/l.maxHp*100)}%`)}}updateFairyNameplate(t,e,n){let s=this.nameplates.get("skylar_starboi");if(!s){const r=document.createElement("div");r.className="world-nameplate role-fairy hidden",r.innerHTML='<div class="nameplate-pill">✨ SKYLAR THE STARBOI ✨</div>',this.worldUi.appendChild(r),s={el:r},this.nameplates.set("skylar_starboi",s)}if(!n||!t||!t.active){s.el.classList.add("hidden");return}t.getHeadWorldPosition(this._headVec);const o=this._project(this._headVec,e);if(!(o.visible&&o.x>-100&&o.x<window.innerWidth+100&&o.y>-40&&o.y<window.innerHeight+40)){s.el.classList.add("hidden");return}s.el.classList.remove("hidden"),s.el.style.left=`${o.x}px`,s.el.style.top=`${o.y}px`}setBlackout(t){this.blackoutEl.style.opacity=String(t)}flashHit(t=!1){this.hitFlashEl.style.background=t?"radial-gradient(circle at center, rgba(255, 70, 50, 0.2), rgba(220, 30, 25, 0.55))":"radial-gradient(circle at center, rgba(255, 220, 120, 0.16), rgba(245, 165, 40, 0.22))",this.hitFlashEl.style.opacity="1",setTimeout(()=>{this.hitFlashEl.style.opacity="0"},95)}pulseButton(t){const e=t==="punch"?this.btnPunch:this.btnShove;e&&(e.classList.add("active"),setTimeout(()=>e.classList.remove("active"),130))}showDialogue(t,e,n=3.2){this.dialogueSpeaker.textContent=t,this.dialogueText.textContent=`"${e}"`,this.dialogueBanner.classList.remove("hidden"),this.dialogueTimer=n}setHint(t,e){if(!e){this.actionHint.classList.add("hidden");return}this.actionHintKey.textContent=t,this.actionHintText.textContent=e,this.actionHint.classList.remove("hidden")}spawnFloatingNumber(t,e,n,s=""){const o=this._project(t,n);if(!o.visible)return;const a=document.createElement("div");a.className=`world-damage ${s}`,a.textContent=e,a.style.left=`${o.x}px`,a.style.top=`${o.y}px`,this.worldUi.appendChild(a),setTimeout(()=>a.remove(),760)}updateWorldPrompt(t,e,n,s){if(!t){this.promptEl.classList.add("hidden"),this.keyF&&this.keyF.classList.remove("ready");return}const o=this._project(t,s);if(!o.visible){this.promptEl.classList.add("hidden");return}this.promptEl.classList.remove("hidden"),this.promptEl.style.left=`${o.x}px`,this.promptEl.style.top=`${o.y}px`,this.promptEl.querySelector(".k").textContent=e,this.promptEl.querySelector(".lbl").textContent=n,this.keyF&&this.keyF.classList.add("ready")}_project(t,e){return this._projVec.copy(t).project(e),{visible:this._projVec.z<1,x:(this._projVec.x*.5+.5)*window.innerWidth,y:(-this._projVec.y*.5+.5)*window.innerHeight}}update(t,e){this.dialogueTimer>0&&(this.dialogueTimer-=t,this.dialogueTimer<=0&&this.dialogueBanner.classList.add("hidden")),this.playerNameEl.textContent=e.player.profile.name,this.playerTabEl.textContent=`${e.score??e.barTab??0} PTS`;const n=Math.max(0,e.player.hp/e.player.maxHp),s=Math.ceil(n*10),o=n<=.3;if(this.hpSegs.forEach((d,f)=>{d.classList.toggle("filled",f<s),d.classList.toggle("low",o&&f<s)}),this.tokenEls.forEach((d,f)=>{d.classList.toggle("spent",f>=e.tokens)}),this.batBadge){const d=typeof e.batSwingsLeft=="number"?e.batSwingsLeft:0;d>0?(this.batBadge.classList.remove("hidden"),this.batBadge.classList.toggle("low",d<=3),this.batSwingsEl?this.batSwingsEl.textContent=String(d):this.batBadge.textContent=`🏏 BAT · ${d}`):(this.batBadge.classList.add("hidden"),this.batBadge.classList.remove("low"))}const a=e.combo||0;if(a>=2){if(this.comboBadge.classList.remove("hidden"),this.comboCount.textContent=String(a),a>this._lastCombo&&(this.comboBadge.classList.remove("pop"),this.comboBadge.offsetWidth,this.comboBadge.classList.add("pop")),this.comboRankEl){const d=e.comboRank,f=typeof d=="string"?d:d?.label||"",g=typeof d=="object"&&d?.color?d.color:"";f?(this.comboRankEl.textContent=f,this.comboRankEl.style.color=g||"",this.comboRankEl.classList.remove("hidden")):this.comboRankEl.classList.add("hidden")}}else this.comboBadge.classList.add("hidden"),this.comboRankEl&&this.comboRankEl.classList.add("hidden");this._lastCombo=a;const r=Math.max(0,Math.ceil(e.timer)),l=Math.floor(r/60),h=r%60;this.timerEl.textContent=`${l}:${h<10?"0":""}${h}`;const c=(e.level||1)>=2;if(this.topCenterEl&&this.topCenterEl.classList.toggle("boss-mode",c),this.brawlCountEl){const d=e.enemies||[],f=typeof e.activeCount=="number"?e.activeCount:d.filter(g=>g&&g.state!=="ko").length;c?(this.brawlCountEl.classList.remove("hidden","cleared"),this.brawlCountEl.classList.add("intense"),this.brawlCountEl.textContent=f>0?"LVL 2 · BOSS":"BOSS DEFEATED"):f>0?(this.brawlCountEl.classList.remove("hidden","cleared"),this.brawlCountEl.classList.toggle("intense",f>=3),this.brawlCountEl.textContent=`LVL 1 · ${f} FIGHTING`):d.length>0?(this.brawlCountEl.classList.remove("hidden","intense"),this.brawlCountEl.classList.add("cleared"),this.brawlCountEl.textContent="LVL 1 CLEARED"):this.brawlCountEl.classList.add("hidden")}const u=e.enemies||[];this.enemyBars.forEach((d,f)=>{if(!d||!d.root)return;const g=u[f];if(!g||c&&f>0){d.root.classList.add("hidden");return}d.root.classList.remove("hidden"),d.name.textContent=c?`👑 BOSS · ${g.profile.name}`:g.profile.name;const v=Math.max(0,g.hp/g.maxHp*100);d.fill.style.width=`${v}%`,d.root.classList.toggle("ko",g.state==="ko"),d.status.textContent=g.state==="ko"?"KO":g.bossCharging?"CHARGE!":g.isDazed?"DAZED!":""})}}function gs(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function jo(i,t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");if(i.photoUrl){const d=new Image;d.crossOrigin="anonymous",d.onload=()=>{const f=Math.min(d.width,d.height),g=(d.width-f)*.5,v=(d.height-f)*.35;n.drawImage(d,g,v,f,f,0,0,128,128),t.src=e.toDataURL("image/png")},d.src=i.photoUrl;return}const s=i.gender==="female",o=i.skinTone||"#e5b894",a=i.hairColor||"#2a1f1a",r=i.beardColor||a,l=i.shirtColor||"#38465e",h=i.hatColor||"#1f232c",c=n.createRadialGradient(64,48,8,64,64,84);if(c.addColorStop(0,"#2c2530"),c.addColorStop(1,"#12141c"),n.fillStyle=c,n.fillRect(0,0,128,128),i.hairStyle==="curly"&&i.hat==="none"){n.fillStyle=a;const d=[[30,56,17],[98,56,17],[27,74,15],[101,74,15],[34,90,14],[94,90,14]];for(const[f,g,v]of d)n.beginPath(),n.arc(f,g,v,0,Math.PI*2),n.fill()}if(n.save(),n.beginPath(),n.ellipse(64,124,46,26,0,Math.PI,Math.PI*2),n.closePath(),n.fillStyle=l,n.fill(),n.clip(),i.shirtPattern==="plaid"){n.strokeStyle=i.plaidDark||"rgba(0,0,0,0.32)",n.lineWidth=4;for(let d=20;d<=112;d+=14)n.beginPath(),n.moveTo(d,96),n.lineTo(d,128),n.stroke();n.strokeStyle=i.plaidLight||"rgba(255,255,255,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(16,114),n.lineTo(116,114),n.stroke()}else if(i.shirtPattern==="speckle"){n.fillStyle=i.speckleDot||"#dbc2cc";for(let d=0;d<24;d++){const f=24+d*19%82,g=102+d*11%24;n.beginPath(),n.arc(f,g,1.4,0,Math.PI*2),n.fill()}}else i.shirtPattern==="graphic"&&i.graphicColor&&(n.fillStyle=i.graphicColor,n.fillRect(42,113,44,7));n.restore(),n.fillStyle=o,n.fillRect(54,88,20,18),n.fillStyle="rgba(0,0,0,0.14)",n.beginPath(),n.ellipse(64,93,12,5,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(34,62,6,9,0,0,Math.PI*2),n.ellipse(94,62,6,9,0,0,Math.PI*2),n.fill(),n.fillStyle=o,n.beginPath(),n.ellipse(64,60,29,34,0,0,Math.PI*2),n.fill(),n.fillStyle=s?"rgba(215, 95, 100, 0.22)":"rgba(180, 90, 70, 0.12)",n.beginPath(),n.arc(47,68,7,0,Math.PI*2),n.arc(81,68,7,0,Math.PI*2),n.fill(),i.beard&&!s?(n.fillStyle=r,n.globalAlpha=.88,n.beginPath(),n.moveTo(37,68),n.quadraticCurveTo(40,96,64,96),n.quadraticCurveTo(88,96,91,68),n.quadraticCurveTo(78,75,64,73),n.quadraticCurveTo(50,75,37,68),n.fill(),n.globalAlpha=1):i.stubble&&!s&&(n.fillStyle=r,n.globalAlpha=.28,n.beginPath(),n.moveTo(39,70),n.quadraticCurveTo(42,94,64,94),n.quadraticCurveTo(86,94,89,70),n.quadraticCurveTo(76,76,64,74),n.quadraticCurveTo(52,76,39,70),n.fill(),n.globalAlpha=1),n.strokeStyle=a,n.lineWidth=s?2.4:3.4,n.lineCap="round",n.beginPath(),n.moveTo(43,49),n.quadraticCurveTo(51,46,58,49),n.moveTo(70,49),n.quadraticCurveTo(77,46,85,49),n.stroke();const u=d=>{n.fillStyle="#ffffff",n.beginPath(),n.ellipse(d,58,6.2,s?4.8:4.2,0,0,Math.PI*2),n.fill(),n.fillStyle=i.eyeColor||(s?"#4a2e1b":"#2c2f38"),n.beginPath(),n.arc(d,58,3.3,0,Math.PI*2),n.fill(),n.fillStyle="#101218",n.beginPath(),n.arc(d,58,1.6,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(d+1.2,56.8,1,0,Math.PI*2),n.fill(),s&&(n.strokeStyle="#1b110d",n.lineWidth=1.6,n.beginPath(),n.arc(d,59,6.2,Math.PI*1.12,Math.PI*1.88),n.stroke())};if(u(51),u(77),n.strokeStyle="rgba(95, 52, 32, 0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(64,58),n.lineTo(62,68),n.lineTo(66,69),n.stroke(),i.smile==="big"?(n.fillStyle="#ffffff",n.strokeStyle="#5e2c24",n.lineWidth=1.6,n.beginPath(),n.moveTo(53,76),n.lineTo(75,76),n.quadraticCurveTo(73,86,64,86),n.quadraticCurveTo(55,86,53,76),n.closePath(),n.fill(),n.stroke()):(n.strokeStyle=s?"#b8464d":i.beard?"#e0b09a":"#613026",n.lineWidth=s?2.8:2.4,n.beginPath(),n.moveTo(54,78),n.quadraticCurveTo(64,83,74,78),n.stroke()),i.sunglasses?(n.fillStyle="#11131a",n.strokeStyle="#07080b",n.lineWidth=2,n.beginPath(),n.roundRect(38,51,23,14,4),n.roundRect(67,51,23,14,4),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,56),n.lineTo(67,56),n.moveTo(35,55),n.lineTo(38,55),n.moveTo(90,55),n.lineTo(93,55),n.stroke(),n.strokeStyle="rgba(130, 215, 255, 0.45)",n.lineWidth=2,n.beginPath(),n.moveTo(43,62),n.lineTo(50,54),n.moveTo(72,62),n.lineTo(79,54),n.stroke()):i.glasses&&(n.strokeStyle="#16161b",n.lineWidth=2.4,n.fillStyle="rgba(205, 238, 255, 0.14)",n.beginPath(),n.roundRect(40,51,21,14,3),n.roundRect(67,51,21,14,3),n.fill(),n.stroke(),n.beginPath(),n.moveTo(61,57),n.lineTo(67,57),n.stroke()),i.hat==="beanie")n.fillStyle=h,n.beginPath(),n.ellipse(64,35,31,20,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(33,32,62,11),n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(33,39,62,4);else if(i.hat==="cap")n.fillStyle=h,n.beginPath(),n.ellipse(64,36,30,18,0,Math.PI,Math.PI*2),n.fill(),n.fillRect(34,34,60,7),n.fillStyle="rgba(0,0,0,0.32)",n.beginPath(),n.ellipse(64,41,34,5.5,0,0,Math.PI*2),n.fill();else if(n.fillStyle=a,i.hairStyle==="curly"){const d=[[42,34,13],[55,27,14],[69,27,14],[84,34,13],[35,44,11],[93,44,11]];for(const[f,g,v]of d)n.beginPath(),n.arc(f,g,v,0,Math.PI*2),n.fill()}else i.hairStyle==="swept"||i.hairStyle==="wavy"?(n.beginPath(),n.moveTo(34,50),n.quadraticCurveTo(34,21,66,22),n.quadraticCurveTo(95,23,94,50),n.quadraticCurveTo(82,35,62,38),n.quadraticCurveTo(46,36,34,50),n.closePath(),n.fill(),n.strokeStyle="rgba(255,255,255,0.16)",n.lineWidth=2,n.beginPath(),n.moveTo(46,30),n.quadraticCurveTo(64,25,82,31),n.stroke()):(n.beginPath(),n.ellipse(64,36,29,15,0,Math.PI,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(35,46),n.quadraticCurveTo(50,32,64,34),n.quadraticCurveTo(78,32,93,46),n.lineTo(93,35),n.lineTo(35,35),n.closePath(),n.fill());t.src=e.toDataURL("image/png")}class Xv{constructor(t,e,n=null){this.roster=t,this.onUpdate=e,this.onSelectPlayable=n,this.selectedPlayableId=t.find(s=>s.role==="player")?.id||"player",this.modal=document.getElementById("roster-modal"),this.grid=document.getElementById("roster-grid"),this.btnClose=document.getElementById("btn-close-roster"),this.btnApply=document.getElementById("btn-apply-roster"),this.btnReset=document.getElementById("btn-reset-roster"),this.btnClose.addEventListener("click",()=>this.close()),this.btnApply.addEventListener("click",()=>this.close()),this.btnReset.addEventListener("click",()=>{const s=J1();this.roster.splice(0,this.roster.length,...s),this.selectedPlayableId=this.roster.find(o=>o.role==="player")?.id||"player",this.onSelectPlayable&&this.onSelectPlayable(this.selectedPlayableId),this.render(),this.onUpdate(this.roster)})}setSelectedPlayable(t){t&&(this.selectedPlayableId=t,this.isOpen()&&this.render())}getSelectedPlayable(){return this.selectedPlayableId}open(){this.render(),this.modal.classList.remove("hidden")}close(){uh(this.roster),this.onUpdate(this.roster),this.modal.classList.add("hidden")}isOpen(){return!this.modal.classList.contains("hidden")}render(){this.grid.innerHTML="",this.roster.forEach(t=>{const e=t.role==="bartender",n=!e&&t.id===this.selectedPlayableId,s=document.createElement("div");s.className=`buddy-card${n?" is-playable":""}`,s.dataset.buddyId=t.id;const o=n||t.role==="player"?"role-player":t.role==="enemy"?"role-enemy":e?"role-bartender":"role-regular",a=n?"You (Playing)":t.role==="player"?"Kirkwood OG":t.role==="enemy"?"Rival Buddy":e?"Bartender":"Bar Regular",r=e?"":`
          <div class="buddy-card-actions">
            <button type="button" class="btn-play-as${n?" active":""}" data-play-as="${gs(t.id)}">
              ${n?"⭐ Playing As":"🎮 Play As"}
            </button>
          </div>
        `;s.innerHTML=`
        <div class="buddy-card-top">
          <img class="buddy-avatar" alt="${gs(t.name)}" />
          <div style="flex:1; min-width:0;">
            <span class="buddy-role-pill ${o}">${a}</span>
            <div class="buddy-field">
              <input type="text" maxlength="20" value="${gs(t.name)}" class="input-name" />
            </div>
          </div>
        </div>
        ${t.tagline?`<div class="buddy-tagline" title="${gs(t.tagline)}">${gs(t.tagline)}</div>`:""}
        <div class="buddy-colors">
          <label>Shirt <input type="color" value="${gs(t.shirtColor)}" class="input-shirt" /></label>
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
      `;const l=s.querySelector(".buddy-avatar");jo(t,l);const h=s.querySelector(".btn-play-as");h&&h.addEventListener("click",()=>{this.selectedPlayableId=t.id,this.onSelectPlayable&&this.onSelectPlayable(t.id),this.render()}),s.querySelector(".input-name").addEventListener("input",c=>{t.name=c.target.value.toUpperCase()||"BUDDY",this.onUpdate(this.roster)}),s.querySelector(".input-shirt").addEventListener("input",c=>{t.shirtColor=c.target.value,jo(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-hat").addEventListener("change",c=>{t.hat=c.target.value,jo(t,l),this.onUpdate(this.roster)}),s.querySelector(".input-photo").addEventListener("change",c=>{const u=c.target.files?.[0];if(!u)return;const d=new FileReader;d.onload=()=>{const f=new Image;f.onload=()=>{const g=document.createElement("canvas");g.width=256,g.height=256;const v=g.getContext("2d"),m=Math.min(f.width,f.height);v.drawImage(f,(f.width-m)/2,(f.height-m)*.35,m,m,0,0,256,256),t.photoUrl=g.toDataURL("image/jpeg",.85),jo(t,l),uh(this.roster),this.onUpdate(this.roster),s.querySelector(".photo-upload-label").childNodes[0].textContent="📷 Change Face Photo"},f.src=d.result},d.readAsDataURL(u)}),this.grid.appendChild(s)})}}function ga(){if(typeof window>"u")return!1;const i=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t="ontouchstart"in window||(navigator.maxTouchPoints||0)>0,e=window.innerWidth<=900;return!!(i||t||e)}function qv(i){const t=String(i||"").toUpperCase();return t.includes("PINT")||t.includes("DRINK")||t.includes("BEER")||t.includes("COLD")?"🍺":t.includes("BAT")?"🏏":t.includes("SURF")?"🏄":t.includes("BAR")||t.includes("SLIDE")?"🍻":t.includes("POOL")||t.includes("TABLE")?"🎱":t.includes("JUKE")?"🎵":t.includes("THROW")||t.includes("SLAM")||t.includes("TAKEDOWN")?"💥":"⚡"}function Qo(i=12){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i)}catch{}}class Yv{constructor({onPunch:t=null,onShove:e=null,onDodge:n=null,onInteract:s=null,onCameraDrag:o=null,onFirstTouch:a=null}={}){this.callbacks={onPunch:t,onShove:e,onDodge:n,onInteract:s,onCameraDrag:o,onFirstTouch:a},this.visible=!1,this.forceShow=!1,this.firstTouchFired=!1,this.stickPointerId=null,this.stickCenterX=0,this.stickCenterY=0,this.stickMaxRadius=52,this.stickDeadzone=.14,this.moveVec={x:0,z:0},this.camPointerId=null,this.camLastX=0,this.hasBat=!1,this.dazedNearby=!1,this.isGrabbing=!1,this.contextLabel=null,this._listeners=[],this._mediaQuery=null,this._mountDOM(),this._bindEvents(),this._updateDeviceClass(),this._syncVisibility()}getMoveVector(){return this.visible?{x:this.moveVec.x,z:this.moveVec.z}:{x:0,z:0}}isTouchActive(){return this.forceShow||ga()}setForceShow(t){this.forceShow=!!t,this._updateDeviceClass(),this._syncVisibility()}setVisible(t){this.visible=!!t,this.visible||this._resetAllInputs(),this._syncVisibility()}setHasBat(t){const e=!!t;e!==this.hasBat&&(this.hasBat=e,this.btnPunch.classList.toggle("tc-has-bat",e),this.punchIconEl.textContent=e?"🏏":"🥊",this.punchLabelEl.textContent=e?"BAT":"PUNCH")}setDazedNearby(t){const e=!!t;e!==this.dazedNearby&&(this.dazedNearby=e,this._refreshShoveButton())}setGrabbing(t){const e=!!t;e!==this.isGrabbing&&(this.isGrabbing=e,this._refreshShoveButton())}setContextAction(t){const e=t?String(t).trim():null;e!==this.contextLabel&&(this.contextLabel=e,e?(this.interactIconEl.textContent=qv(e),this.interactLabelEl.textContent=e,this.btnInteract.classList.add("tc-context-active"),this.btnInteract.classList.remove("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","false")):(this.btnInteract.classList.remove("tc-context-active"),this.btnInteract.classList.add("tc-context-hidden"),this.btnInteract.setAttribute("aria-hidden","true")))}destroy(){this._resetAllInputs();for(const{target:t,type:e,handler:n,options:s}of this._listeners)t.removeEventListener(e,n,s);this._listeners=[],this.root&&this.root.parentNode&&this.root.parentNode.removeChild(this.root)}_mountDOM(){const t=document.getElementById("touch-controls");t&&t.remove();const e=document.createElement("div");e.id="touch-controls",e.className="touch-controls hidden",e.setAttribute("aria-label","Touch Controls");const n=document.createElement("div");n.className="tc-cam-zone",n.setAttribute("aria-hidden","true"),e.appendChild(n);const s=document.createElement("div");s.className="tc-move-zone";const o=document.createElement("div");o.className="tc-stick-base";const a=document.createElement("div");a.className="tc-stick-ring",o.appendChild(a);const r=document.createElement("div");r.className="tc-stick-puck",o.appendChild(r);const l=document.createElement("span");l.className="tc-stick-hint",l.textContent="MOVE",o.appendChild(l),s.appendChild(o),e.appendChild(s);const h=document.createElement("div");h.className="tc-action-pad";const c=document.createElement("button");c.type="button",c.className="tc-btn tc-btn-interact tc-context-hidden",c.setAttribute("aria-hidden","true"),c.innerHTML=`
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
    `,u.appendChild(d),u.appendChild(f),u.appendChild(g),h.appendChild(u),e.appendChild(h),(document.getElementById("app")||document.body).appendChild(e),this.root=e,this.camZone=n,this.moveZone=s,this.stickBase=o,this.stickPuck=r,this.btnInteract=c,this.interactIconEl=c.querySelector(".tc-btn-icon"),this.interactLabelEl=c.querySelector(".tc-btn-label"),this.btnShove=d,this.shoveIconEl=d.querySelector(".tc-btn-icon"),this.shoveLabelEl=d.querySelector(".tc-btn-label"),this.btnDodge=f,this.btnPunch=g,this.punchIconEl=g.querySelector(".tc-btn-icon"),this.punchLabelEl=g.querySelector(".tc-btn-label")}_on(t,e,n,s){t.addEventListener(e,n,s),this._listeners.push({target:t,type:e,handler:n,options:s})}_bindEvents(){this._on(this.root,"touchmove",s=>{s.preventDefault()},{passive:!1}),this._on(this.root,"contextmenu",s=>s.preventDefault());const t=s=>{this.visible&&s.preventDefault()};this._on(document,"gesturestart",t,{passive:!1}),this._on(document,"gesturechange",t,{passive:!1});let e=0;this._on(this.root,"touchend",s=>{const o=Date.now();o-e<300&&s.preventDefault(),e=o},{passive:!1}),this._on(this.moveZone,"pointerdown",s=>this._onStickDown(s)),this._on(this.moveZone,"pointermove",s=>this._onStickMove(s)),this._on(this.moveZone,"pointerup",s=>this._onStickUp(s)),this._on(this.moveZone,"pointercancel",s=>this._onStickUp(s)),this._on(this.moveZone,"lostpointercapture",s=>this._onStickUp(s)),this._on(this.camZone,"pointerdown",s=>this._onCamDown(s)),this._on(this.camZone,"pointermove",s=>this._onCamMove(s)),this._on(this.camZone,"pointerup",s=>this._onCamUp(s)),this._on(this.camZone,"pointercancel",s=>this._onCamUp(s)),this._on(this.camZone,"lostpointercapture",s=>this._onCamUp(s)),this._bindActionButton(this.btnPunch,()=>{Qo(this.hasBat?18:12),this.callbacks.onPunch?.()}),this._bindActionButton(this.btnShove,()=>{Qo(this.isGrabbing?20:15),this.callbacks.onShove?.()}),this._bindActionButton(this.btnDodge,()=>{Qo(10),this.callbacks.onDodge?.()}),this._bindActionButton(this.btnInteract,()=>{this.contextLabel&&(Qo([14,24,18]),this.callbacks.onInteract?.())});const n=()=>{this._updateDeviceClass(),this._syncVisibility(),this.stickPointerId!==null&&this._resetStick()};this._on(window,"resize",n),this._on(window,"orientationchange",n),this._on(window,"blur",()=>this._resetAllInputs()),typeof window.matchMedia=="function"&&(this._mediaQuery=window.matchMedia("(pointer: coarse)"),typeof this._mediaQuery.addEventListener=="function"&&this._on(this._mediaQuery,"change",n))}_bindActionButton(t,e){let n=null;this._on(t,"pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this._notifyFirstTouch(),n=o.pointerId;try{t.setPointerCapture(o.pointerId)}catch{}t.classList.add("pressed"),e()});const s=o=>{n!==null&&o.pointerId!==n||(n=null,t.classList.remove("pressed"))};this._on(t,"pointerup",s),this._on(t,"pointercancel",s),this._on(t,"lostpointercapture",s)}_notifyFirstTouch(){this.firstTouchFired||(this.firstTouchFired=!0,this.callbacks.onFirstTouch?.())}_onStickDown(t){if(this.stickPointerId!==null)return;t.preventDefault(),this._notifyFirstTouch(),this.stickPointerId=t.pointerId;try{this.moveZone.setPointerCapture(t.pointerId)}catch{}const e=this.moveZone.getBoundingClientRect(),n=Math.max(46,Math.min(62,(this.stickBase.offsetWidth||116)*.5));this.stickMaxRadius=Math.round(n*.88);const s=n+8,o=Math.max(s,Math.min(e.width-s,t.clientX-e.left)),a=Math.max(s,Math.min(e.height-s,t.clientY-e.top));this.stickCenterX=e.left+o,this.stickCenterY=e.top+a,this.stickBase.style.left=`${o}px`,this.stickBase.style.top=`${a}px`,this.stickBase.classList.add("floating","active"),this._updateStickPosition(t.clientX,t.clientY)}_onStickMove(t){t.pointerId===this.stickPointerId&&(t.preventDefault(),this._updateStickPosition(t.clientX,t.clientY))}_onStickUp(t){this.stickPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.stickPointerId||this._resetStick())}_updateStickPosition(t,e){const n=t-this.stickCenterX,s=e-this.stickCenterY,o=Math.hypot(n,s),a=this.stickMaxRadius,r=Math.min(o,a),l=o>.001?Math.atan2(s,n):0,h=Math.cos(l)*r,c=Math.sin(l)*r;this.stickPuck.style.transform=`translate3d(${h.toFixed(1)}px, ${c.toFixed(1)}px, 0)`;const u=r/a;if(u<=this.stickDeadzone)this.moveVec.x=0,this.moveVec.z=0;else{const d=(u-this.stickDeadzone)/(1-this.stickDeadzone);this.moveVec.x=Math.cos(l)*d,this.moveVec.z=Math.sin(l)*d}}_resetStick(){this.stickPointerId=null,this.moveVec.x=0,this.moveVec.z=0,this.stickPuck.style.transform="translate3d(0px, 0px, 0px)",this.stickBase.classList.remove("active","floating"),this.stickBase.style.left="",this.stickBase.style.top=""}_onCamDown(t){if(this.camPointerId===null){t.preventDefault(),this._notifyFirstTouch(),this.camPointerId=t.pointerId,this.camLastX=t.clientX;try{this.camZone.setPointerCapture(t.pointerId)}catch{}}}_onCamMove(t){if(t.pointerId!==this.camPointerId)return;t.preventDefault();const e=t.clientX-this.camLastX;this.camLastX=t.clientX,Math.abs(e)>.25&&this.callbacks.onCameraDrag?.(e)}_onCamUp(t){this.camPointerId!==null&&(t&&t.pointerId!==void 0&&t.pointerId!==this.camPointerId||(this.camPointerId=null))}_refreshShoveButton(){this.btnShove.classList.remove("tc-pulse-grab","tc-pulse-throw"),this.isGrabbing?(this.btnShove.classList.add("tc-pulse-throw"),this.shoveIconEl.textContent="💥",this.shoveLabelEl.textContent="THROW!"):this.dazedNearby?(this.btnShove.classList.add("tc-pulse-grab"),this.shoveIconEl.textContent="🤼",this.shoveLabelEl.textContent="GRAB!"):(this.shoveIconEl.textContent="✋",this.shoveLabelEl.textContent="SHOVE")}_resetAllInputs(){this._resetStick(),this.camPointerId=null,this.btnPunch.classList.remove("pressed"),this.btnShove.classList.remove("pressed"),this.btnDodge.classList.remove("pressed"),this.btnInteract.classList.remove("pressed")}_updateDeviceClass(){if(typeof document>"u")return;const t=this.isTouchActive();document.documentElement.classList.toggle("is-touch-device",t)}_syncVisibility(){const t=this.visible&&this.isTouchActive();this.root.classList.toggle("hidden",!t)}}let Mr=null;function $v(){if(typeof navigator>"u")return!1;const i=navigator.userAgent||"",t=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return/Android|iPhone|iPad|iPod|Mobile/i.test(i)||t}function ta(i,t=2800){if(typeof document>"u")return;let e=document.getElementById("toast-banner"),n=!1;e||(e=document.getElementById("mobile-share-toast"),e||(e=document.createElement("div"),e.id="mobile-share-toast",e.className="mobile-share-toast",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),document.body.appendChild(e)),n=!0),e.textContent=i,e.classList.remove("hidden"),e.offsetWidth,e.classList.add("show","visible"),Mr&&clearTimeout(Mr),Mr=setTimeout(()=>{e.classList.remove("show","visible"),n||e.classList.add("hidden")},t)}async function Sh(i){try{if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-9999px",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,i.length);const e=document.execCommand("copy");return document.body.removeChild(t),!!e}catch{return!1}}function Kv({playerName:i="WALLA",won:t=void 0,score:e=0,barTab:n=0,maxCombo:s=0,takedownCount:o=0,level:a=1,url:r}={}){const l=r||(typeof window<"u"?window.location.href:""),h=String(i||"WALLA").trim().toUpperCase(),c=Math.max(0,Math.round(Number(e||n)||0)),u=Math.max(0,Math.round(Number(s)||0)),d=Math.max(0,Math.round(Number(o)||0)),f=d===1?"1 takedown":`${d} takedowns`;return t==null?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🥊 ${h} is calling out the crew — survive Level 1 & beat Boss Mulesy in Level 2!`,`Play on your phone: ${l}`].join(`
`):t?["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`👑 ${h} beat BOSS MULESY & cleared Level 2 — ${c} PTS · ${u}x combo · ${f}!`,`Think you can beat my high score? Play on your phone: ${l}`].join(`
`):["🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!",`🤕 ${h} fell on Level ${a} with ${c} PTS · ${u}x combo · ${f}!`,`Think you can beat Boss Mulesy? Play on your phone: ${l}`].join(`
`)}async function Tu({playerName:i="WALLA",won:t=void 0,barTab:e=0,maxCombo:n=0,takedownCount:s=0,url:o,directWhatsApp:a=!1}={}){const r=o||(typeof window<"u"?window.location.href:""),l=Kv({playerName:i,won:t,barTab:e,maxCombo:n,takedownCount:s,url:r});if(!a&&$v()&&typeof navigator<"u"&&typeof navigator.share=="function")try{return await navigator.share({title:"Last Call at Ice & Fuel — Kirkwood 3D Brawler",text:l}),ta("📲 Shared! Challenge sent to the crew."),{ok:!0,method:"native",text:l}}catch(u){if(u&&u.name==="AbortError")return{ok:!1,method:"cancelled",text:l}}const h=`https://wa.me/?text=${encodeURIComponent(l)}`;try{if(window.open(h,"_blank","noopener,noreferrer"))return Sh(l),ta("📲 Opening WhatsApp — score also copied!"),{ok:!0,method:"whatsapp",text:l}}catch{}if(await Sh(l))return ta("📋 Challenge copied! Paste it straight into WhatsApp."),{ok:!0,method:"clipboard",text:l};try{return window.location.href=h,{ok:!0,method:"whatsapp-redirect",text:l}}catch{return ta("Could not open share — copy the URL to invite friends!"),{ok:!1,method:"none",text:l}}}const Ul=ga()||window.innerWidth<=900,va=document.getElementById("game-canvas"),yi=new k1({canvas:va,antialias:!Ul,powerPreference:"high-performance"});yi.setPixelRatio(Math.min(window.devicePixelRatio||1,Ul?1.5:2));yi.setSize(window.innerWidth,window.innerHeight);yi.shadowMap.enabled=!0;yi.shadowMap.type=Rh;yi.toneMapping=fl;yi.toneMappingExposure=1.24;const si=new ru;si.background=new ie(723470);si.fog=new Sl(1248785,.028);(()=>{const i=new rl(yi),t=new ru;t.background=new ie(1840146);const e=(s,o,a,r,l,h,c=0,u=0)=>{const d=new D(new Ge(l,h),new He({color:s,side:on}));d.position.set(o,a,r),d.rotation.set(u,c,0),t.add(d)};e(16763243,-2,6,-2,10,2.5,0,Math.PI/2),e(16758866,3,6,1,7,2.2,0,Math.PI/2),e(2807039,-2,2.5,-7,6.5,2.4,0,0),e(11020332,7,2.5,0,8,4,-Math.PI/2,0),e(16747566,-7,2,1,4,3,Math.PI/2,0);const n=i.fromScene(t,.04);si.environment=n.texture,si.environmentIntensity=.72,i.dispose()})();function wu(){const i=window.innerWidth/Math.max(1,window.innerHeight);return i<.78?60:i<1.1?54:48}const Kt=new In(wu(),window.innerWidth/window.innerHeight,.1,60);Kt.position.set(.2,2.75,5.9);const vo=new X1(yi);vo.addPass(new q1(si,Kt));const Zv=new Is(new _t(window.innerWidth,window.innerHeight),Ul?.28:.34,.55,.78);vo.addPass(Zv);vo.addPass(new K1);const Ht=Sv(si),Ks=new Av(si),ct=new Cv,$t=new Dv(si),it=new Wv,Zi=new Vv,Eu=Z1(),Nl=document.getElementById("leaderboard-modal"),bh=document.getElementById("live-online-count"),Th=document.getElementById("lb-modal-online"),Au=document.getElementById("modal-lb-rows"),Bl=document.getElementById("end-lb-rows");let Ss=null;Zi.subscribe(({isGlobal:i,onlineCount:t,scores:e})=>{bh&&(bh.textContent=String(t)),Th&&(Th.textContent=`🟢 ${t} PLAYING NOW`),lo(Au,e,i,Ss),lo(Bl,e,i,Ss)});Zi.startPresence("WALLA");document.getElementById("btn-open-leaderboard")?.addEventListener("click",()=>{ct.playButtonTap(),Zi.refreshScores(),Nl?.classList.remove("hidden")});document.getElementById("btn-close-leaderboard")?.addEventListener("click",()=>{Nl?.classList.add("hidden")});document.getElementById("btn-done-leaderboard")?.addEventListener("click",()=>{Nl?.classList.add("hidden")});Ht.setOnGlassShatter((i,t)=>{ct.playGlassCrash(),$t.spawnGlassShards(i,t,18),$t.spawnBeerSpray(i,10)});Ht.setOnJukeboxSpark(i=>{$t.spawnElectricSparks(i,10),Math.random()<.45&&ct.playElectricZap()});const Ol=()=>ct.unlock();window.addEventListener("pointerdown",Ol,{passive:!0});window.addEventListener("touchstart",Ol,{passive:!0});window.addEventListener("keydown",Ol,{passive:!0});const cn={};for(const i of Eu)cn[i.id]=new Tv(i,si);const Ve=cn.bartender,ze=cn.chud,Be=cn.emily,to=cn.buddy8,ua=Object.values(cn),wh=xv(),Qe=new Gt,Jv=new D(new Bt(.055,.055,.19,14),new lt({map:wh,emissiveMap:wh,emissive:9098495,emissiveIntensity:.45,roughness:.25,metalness:.6}));Qe.add(Jv);const Cu=new D(new Bt(.052,.054,.012,14),new lt({color:14476524,roughness:.2,metalness:.9}));Cu.position.y=.098;Qe.add(Cu);Qe.visible=!1;si.add(Qe);const $n={active:!1,vel:new E,life:0};function jv(i){Qe.position.copy(i),Qe.visible=!0;const t=A.position.clone().add(new E(0,1.25,0)),e=t.x-i.x,n=t.z-i.z,s=Math.max(1.5,Math.hypot(e,n)),o=Math.min(.85,Math.max(.42,s/9.5));$n.vel.set(e/o,(t.y-i.y+.5*9.8*o*o)/o,n/o),$n.active=!0,$n.life=2}let Pu="player",A=cn.player,pn=[cn.enemy1,cn.enemy2],da=[],xe=[...pn];const Qv=4,Eh=[[-3.3,-1.03,.15],[3.6,-2.25,.25],[-2.1,-1.03,-.1],[5.2,.2,-1.2]];function _a(i){(!cn[i]||i==="bartender")&&(i="player"),Pu=i,A=cn[i],pn=["enemy1","enemy2"].map(e=>e===i?"player":e).map(e=>cn[e]),da=ua.filter(e=>e!==A&&!pn.includes(e)&&e!==Ve&&!(e.profile.hiddenUntilTrigger&&e!==A)),A.profile.role="player",pn[0].profile.role="enemy",pn[0].profile.accent="orange",pn[1].profile.role="enemy",pn[1].profile.accent="blue",da.forEach((e,n)=>{e.profile.role="regular",e.profile.accent=n%2===0?"orange":"blue"}),Ve.profile.role="bartender",xe=[...pn],document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(e=>{const n=e.dataset.fighterId===i;e.classList.toggle("selected",n),e.setAttribute("aria-pressed",n?"true":"false")})}function xa(){da.forEach((n,s)=>{const[o,a,r]=n.profile.seatPos||Eh[s%Eh.length];n.maxHp=n.profile.maxHp||75,n.resetForMatch(o,a,r),n.state=n.profile.seatMode==="standing"?"idle":"seated",n.heldPint.visible=n.state==="seated",n.provoked=!1});const[i,t,e]=Ve.profile.seatPos||[-2.9,-3.15,0];Ve.maxHp=999,Ve.resetForMatch(i,t,e),Ve.state="bartender",ze&&ze!==A&&(ze.maxHp=ze.profile.maxHp||90,ze.resetForMatch(-6.6,2.35,1.3),ze.root.visible=!1),Be&&Be!==A&&(Be.maxHp=Be.profile.maxHp||85,Be.resetForMatch(1.15,-1.75,-Math.PI*.5),Be.root.visible=!1),A&&(A.root.visible=!0),pn.forEach(n=>{n.root.visible=!0}),$n.active=!1,Qe.visible=!1}const Dn=new Xv(Eu,i=>{for(const t of i)cn[t.id]&&cn[t.id].applyProfile(t);document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(t=>{const e=i.find(n=>n.id===t.dataset.fighterId);e&&(t.textContent=e.name)})},i=>{ct.playButtonTap(),_a(i),it.showToast(`Playing as ${A.profile.name}!`),S.phase==="fighting"||S.phase==="intro"?ya():xa()});_a("player");Dn.setSelectedPlayable("player");xa();document.querySelectorAll("#fighter-select-strip .fighter-chip").forEach(i=>{i.addEventListener("click",()=>{ct.unlock(),ct.playButtonTap(),ye("tap");const t=i.dataset.fighterId;_a(t),Dn.setSelectedPlayable(t),Zi.setFighter(A.profile.name),xa(),it.showToast(`Selected ${A.profile.name}!`)})});const S={phase:"title",level:1,levelTransitioning:!1,bossChar:null,timer:240,introTimer:0,blackoutTimer:0,celebrationTimer:0,celebrationWon:!1,winnerChar:null,lightLevel:1,score:0,barTab:20,bonuses:[],scoreSaved:!1,lastSavedTs:null,tokens:3,combo:0,comboDecay:0,maxCombo:0,takedownCount:0,hitstop:0,slowMoTimer:0,cameraShake:0,camYawOffset:0,grabbedEnemy:null,activeTakedown:null,activeBarSlide:null,pintConsumed:!1,batSwingsLeft:0,batRespawnTimer:0,fightElapsed:0,nextSkylarTime:15,skylarPasses:0,emilyOnBar:!1,emilyHopTimer:0,emilyHopStart:new E,chudEntered:!1};function En(i,t,e=null,n="⭐"){S.score+=t,S.barTab+=Math.round(t*.4),S.bonuses.push({icon:n,label:i,pts:t}),ct.playCashPickup(),ye("milestone"),it.showToast(`${n} ${i}! +${t} PTS`,2600),e&&it.spawnFloatingNumber(e.clone().add(new E(0,.35,0)),`+${t} ${i}!`,Kt,"heal")}const qn=new Yv({onPunch:()=>{!Dn.isOpen()&&(S.phase==="intro"||S.phase==="fighting")&&zl()},onShove:()=>{!Dn.isOpen()&&(S.phase==="intro"||S.phase==="fighting")&&Gl()},onDodge:()=>{!Dn.isOpen()&&(S.phase==="intro"||S.phase==="fighting")&&Nu()},onInteract:()=>{!Dn.isOpen()&&(S.phase==="intro"||S.phase==="fighting")&&Wl()},onCameraDrag:i=>{(S.phase==="intro"||S.phase==="fighting")&&(S.camYawOffset=gt.clamp(S.camYawOffset-i*.0045,-.55,.55))},onFirstTouch:()=>ct.unlock()}),Yn={};let Fl=!1,cl=0;window.addEventListener("keydown",i=>{const t=i.code;Yn[t]=!0,!Dn.isOpen()&&(S.phase!=="intro"&&S.phase!=="fighting"||(t==="KeyJ"&&zl(),t==="KeyK"&&Gl(),(t==="KeyF"||t==="KeyE")&&Wl(),(t==="Space"||t==="ShiftLeft")&&(i.preventDefault(),Nu())))});window.addEventListener("keyup",i=>{Yn[i.code]=!1});va.addEventListener("mousedown",i=>{Dn.isOpen()||S.phase!=="intro"&&S.phase!=="fighting"||(i.button===0?zl():i.button===2?Gl():i.button===1&&(Fl=!0,cl=i.clientX))});va.addEventListener("mousemove",i=>{if(Fl){const t=i.clientX-cl;cl=i.clientX,S.camYawOffset=gt.clamp(S.camYawOffset-t*.005,-.55,.55)}});window.addEventListener("mouseup",()=>{Fl=!1});va.addEventListener("contextmenu",i=>i.preventDefault());it.onPromptClick=()=>{(S.phase==="intro"||S.phase==="fighting")&&Wl()};const t_=document.getElementById("title-screen"),Ru=document.getElementById("end-screen");document.getElementById("btn-play")?.addEventListener("click",()=>{ct.unlock(),ct.playButtonTap(),ye("tap"),ya()});document.getElementById("btn-rematch")?.addEventListener("click",()=>{ct.unlock(),ct.playButtonTap(),ye("tap"),ya()});document.getElementById("btn-restart-ingame")?.addEventListener("click",()=>{ct.playButtonTap(),ya()});document.getElementById("btn-open-roster")?.addEventListener("click",()=>{ct.playButtonTap(),Dn.open()});document.getElementById("btn-roster-ingame")?.addEventListener("click",()=>{ct.playButtonTap(),Dn.open()});document.getElementById("btn-end-roster")?.addEventListener("click",()=>{ct.playButtonTap(),Dn.open()});document.getElementById("btn-share-title")?.addEventListener("click",async()=>{ct.unlock(),ct.playButtonTap(),ye("tap"),await Tu({playerName:A.profile.name,directWhatsApp:!ga()})});document.getElementById("btn-share-whatsapp")?.addEventListener("click",async()=>{ct.unlock(),ct.playButtonTap(),ye("tap"),await Tu({playerName:A.profile.name,won:S.celebrationWon,barTab:S.barTab,maxCombo:S.maxCombo,takedownCount:S.takedownCount,directWhatsApp:!ga()})});const On=document.getElementById("initials-input"),co=document.getElementById("btn-save-score"),eo=document.getElementById("initials-saved-msg");async function Lu(){if(S.scoreSaved)return;const i=Ds(On?.value,A.profile.name.slice(0,3));On&&(On.value=i),S.scoreSaved=!0,co&&(co.disabled=!0),On&&(On.disabled=!0);const t=await Zi.submitScore({initials:i,fighter:A.profile.name,score:S.score,barTab:S.barTab,maxCombo:S.maxCombo,takedownCount:S.takedownCount,level:S.level,won:S.celebrationWon});Ss=t.ts,S.lastSavedTs=t.ts;const e=Zi.getSnapshot();lo(Bl,e.scores,e.isGlobal,Ss),lo(Au,e.scores,e.isGlobal,Ss),ct.playCashPickup(),ye("milestone"),eo&&(eo.textContent=`✅ SAVED AS "${i}" — ${S.score} PTS!`,eo.classList.remove("hidden"))}On?.addEventListener("input",()=>{On.value=On.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)});On?.addEventListener("keydown",i=>{i.stopPropagation(),i.key==="Enter"&&(i.preventDefault(),Lu())});co?.addEventListener("click",()=>{ct.unlock(),ct.playButtonTap(),Lu()});const Ah=document.getElementById("btn-mute");Ah?.addEventListener("click",()=>{const i=ct.toggleMute();Ah.textContent=i?"🔇":"🔊"});function ya(){ct.unlock(),ct.startJukebox(),t_.classList.add("hidden"),Ru.classList.add("hidden"),it.setVisible(!0),_a(Pu),Ht.resetProps(),Ks.reset(),xe=[...pn],xa(),A.maxHp=Math.max(160,A.profile.maxHp||160),A.resetForMatch(-1.4,1.35,-Math.PI*.85),A.hasBat=!1,A.heldBat.visible=!1,A.hasBottle=!1,A.heldBottle.visible=!1,A.heldPint.visible=!1,pn[0].maxHp=pn[0].profile.maxHp||105,pn[0].resetForMatch(-4.1,.75,Math.PI*.45),pn[1].maxHp=pn[1].profile.maxHp||100,pn[1].resetForMatch(2.5,.25,-Math.PI*.55),S.phase="intro",S.level=1,S.levelTransitioning=!1,S.bossChar=null,S.timer=240,S.introTimer=10,S.blackoutTimer=0,S.celebrationTimer=0,S.winnerChar=null,S.lightLevel=1,S.score=0,S.barTab=20,S.bonuses=[],S.scoreSaved=!1,S.lastSavedTs=null,Ss=null,S.tokens=3,S.combo=0,S.maxCombo=0,S.takedownCount=0,S.hitstop=0,S.slowMoTimer=0,S.cameraShake=0,S.camYawOffset=0,S.grabbedEnemy=null,S.activeTakedown=null,S.activeBarSlide=null,S.pintConsumed=!1,S.batSwingsLeft=0,S.batRespawnTimer=0,S.fightElapsed=0,S.nextSkylarTime=15,S.skylarPasses=0,S.emilyOnBar=!1,S.emilyHopTimer=0,S.chudEntered=!1,ua.forEach(i=>{i.isBoss=!1,i.bossCharging=!1,i.bossChargeWindup=0,i.bossChargeTimer=0,i.bossSpecialTimer=0}),Ht.setBossAura(null),it.setBlackout(0),it.showLevelBanner("KIRKWOOD ICE & FUEL CO.","LEVEL 1","CLEAR THE BAR · GRAB A COLD ONE & THE BAT!",2800,"level1"),it.showDialogue(Ve.profile.name,"Cold one's on the bar if you need a boost before last call!",4.2)}function Iu(){S.phase==="intro"&&(S.phase="blackout",S.blackoutTimer=1.15,ct.playRecordScratch(),it.showDialogue(Ve.profile.name,"LAST CALL, KIRKWOOD! SETTLE YOUR TAB!",3.2))}function e_(){if(S.phase!=="fighting"||S.level>=2)return;S.level=2,S.levelTransitioning=!1,S.activeTakedown=null,S.activeBarSlide=null,S.grabbedEnemy=null,S.timer=Math.max(S.timer,120);const i=to&&to!==A?to:cn.enemy5!==A?cn.enemy5:cn.enemy1;S.bossChar=i;const t=60;A.hp=Math.min(A.maxHp,A.hp+t),Ht.pickupBat.visible=!A.hasBat,it.spawnFloatingNumber(A.getHeadWorldPosition(),`+${t} LVL 2 HEAL!`,Kt,"heal"),i.root.visible=!0,i.maxHp=240,i.resetForMatch(-2.2,.95,0),i.profile.role="enemy",i.profile.accent="orange",i.isBoss=!0,i.bossSpecialTimer=4.8,i.bossCharging=!1,i.bossChargeWindup=0,i.bossChargeTimer=0,i.bossChargeDir=new E(0,0,1),i.aiCooldown=1.6,i.heldPint.visible=!1,i.provoked=!0;const e=Math.atan2(A.position.x-i.position.x,A.position.z-i.position.z);i.facingAngle=e,i.targetFacing=e,xe=[i],ct.playRecordScratch(),ct.playCrowdOoh(),ye("ko"),S.cameraShake=.3,$t.spawnHitBurst(i.position.clone().add(new E(0,1.1,0)),16729156,24,5.8),Ht.knockPropsNear(i.position,2.2,4.5),it.showLevelBanner("LEVEL 2 · FINAL BOSS",`LEVEL 2: ${i.profile.name}`,"KING OF THE JUKEBOX · +60 HP SECOND WIND!",2800,"boss"),it.showDialogue(i.profile.name,`LEVEL 2!! ${i.profile.name} RUNS ICE & FUEL — STEP UP TO THE BOSS!!`,4),ji()}function ho(i){if(S.phase==="celebration"||S.phase==="victory"||S.phase==="defeat")return;const t=i?A:xe.find(l=>l.state!=="ko")||xe[0];S.phase="celebration",S.celebrationWon=i,S.celebrationTimer=0,S.winnerChar=t,S.activeTakedown=null,S.activeBarSlide=null,S.grabbedEnemy=null,Ht.setBossAura(null),t.state="chug",t.chugTimer=0,t.velocity.set(0,0,0),t.isDazed=!1,t.hasBat=!1,t.heldBat.visible=!1,t.hasBottle=!1,t.heldBottle.visible=!1,t.heldPint.visible=!0,t.heldPint.position.set(0,-.26,.06),t.heldPint.rotation.set(Math.PI/2,0,0),t.heldPintBeer.visible=!0,t.heldPintBeer.scale.y=1,t.heldPintBeer.position.y=.064,t.heldPintFoam.visible=!0,t.heldPintFoam.scale.set(1,1,1),t.heldPintFoam.position.y=.152,t.heldPintStream&&(t.heldPintStream.visible=!1),t.foamMustache&&(t.foamMustache.visible=!1),t.targetFacing=0,t.facingAngle=0,it.setVisible(!1),qn.setVisible(!1),ct.playChugCelebration(),ye("chug"),ji();const e=document.getElementById("end-eyebrow"),n=document.getElementById("end-title"),s=document.getElementById("end-subtitle"),o=document.getElementById("end-stats"),a=document.getElementById("end-bonuses");if(i?(e.textContent="LEVEL 2 CLEARED · BOSS MULESY DEFEATED",n.textContent=`${t.profile.name} TAKES THE CROWN!`,s.textContent=`${t.profile.name} survived Level 1, knocked out Boss ${S.bossChar?.profile.name||"MULESY"}, and earned the victory chug!`):(e.textContent=`LEVEL ${S.level} · LAST CALL`,n.textContent=`${t.profile.name} WINS THE BAR!`,s.textContent=A.hp<=0?`${t.profile.name} chugs the victory pint over ${A.profile.name}. Enter your initials and run it back!`:`${Ve.profile.name} called last call before you finished Level ${S.level}. Enter your initials and run it back!`),o.innerHTML=`
    <div class="stat-tile"><div class="val">${S.score}</div><div class="lbl">Final Score</div></div>
    <div class="stat-tile"><div class="val">LVL ${S.level}</div><div class="lbl">${i?"Boss Cleared":"Reached"}</div></div>
    <div class="stat-tile"><div class="val">${S.maxCombo}x</div><div class="lbl">Best Combo</div></div>
  `,a)if(S.bonuses.length>0){const l=new Map;for(const h of S.bonuses){const c=`${h.icon} ${h.label}`,u=l.get(c)||{icon:h.icon,label:h.label,pts:0,count:0};u.pts+=h.pts,u.count+=1,l.set(c,u)}a.innerHTML=[...l.values()].map(h=>`<span class="bonus-pill">${h.icon} ${h.label}${h.count>1?` ×${h.count}`:""} +${h.pts}</span>`).join(""),a.classList.remove("hidden")}else a.innerHTML="",a.classList.add("hidden");S.scoreSaved=!1,On&&(On.disabled=!1,On.value=kv(A.profile.name.slice(0,3))),co&&(co.disabled=!1),eo&&eo.classList.add("hidden");const r=Zi.getSnapshot();lo(Bl,r.scores,r.isGlobal,null)}function Ji(){return da.filter(i=>!xe.includes(i))}function Du(){return xe.filter(i=>i.state!=="ko").length}function hl(i,t="bump"){if(!i||i===Ve||i===A||i.state==="ko"||i.state==="bar_dance"||xe.includes(i))return!1;if(S.level===1&&i===to&&to!==A)return(!i._bossTeaseCd||i._bossTeaseCd<=0)&&(i._bossTeaseCd=4,it.showDialogue(i.profile.name,"EASY PAL — SAVE IT FOR LEVEL 2! I'M THE BOSS!",2.5)),!1;if(Du()>=Qv)return!1;if(i.state==="seated"){i.heldPint.visible=!1,ct.playGlassCrash(),Ht.knockPropsNear(i.position,1.3,3.2);const s=i.position.z<-2.4?.95:.75;i.position.z+=s}i.provoked=!0,i.state==="seated"&&(i.state="idle"),i.aiCooldown=.9+Math.random()*.5,xe.push(i),ct.playCrowdOoh(),it.spawnFloatingNumber(i.getHeadWorldPosition(),"JOINED BRAWL!",Kt,"heavy");const e=i.profile.lines?.taunt||[`HEY! YOU BUMPED MY DRINK, ${A.profile.name}!`,`WATCH IT! NOW YOU'RE DEALING WITH ${i.profile.name}!`,"YOU SPILLED MY BEER — LET'S GO!"],n=t==="bump"?`Hey! Watch it — ${_i(e,"Let's go!")}`:_i(e,"Let's go!");return it.showDialogue(i.profile.name,n,2.8),!0}function ul(){return!Ht.pickupBat.visible||A.hasBat||S.activeTakedown?!1:Math.hypot(A.position.x-Ht.pickupBat.position.x,A.position.z-Ht.pickupBat.position.z)<2.2}function kl(i=99,t=!1,e=!1){let n=null,s=i;const o=e?[...xe,...Ji(),Ve]:xe;for(const a of o){if(a.state==="ko"||t&&a.state==="knockdown")continue;const r=A.position.distanceTo(a.position);r<s&&(s=r,n=a)}return n}function Uu(){if(S.phase!=="fighting"||S.activeTakedown||S.activeBarSlide)return null;const i=[...xe,...Ji().filter(t=>t.provoked&&t.state!=="seated")];for(const t of Ht.hotspots)if(!((t.id==="bar_counter"?Math.hypot(Math.max(0,Math.max(-6.3-A.position.x,A.position.x-.5)),A.position.z- -1.1):Math.hypot(A.position.x-t.pos.x,A.position.z-t.pos.z))>t.triggerRadius))for(const n of i){if(n.state==="ko"||n.state==="knockdown"||n.state==="bar_slide")continue;const s=t.id==="bar_counter"?Math.hypot(Math.max(0,Math.max(-6.3-n.position.x,n.position.x-.5)),n.position.z- -1.1):Math.hypot(n.position.x-t.pos.x,n.position.z-t.pos.z),o=A.position.distanceTo(n.position);if(s<t.triggerRadius+1.2&&o<2.75)return{hotspot:t,target:n}}return null}function bs(i=1){if(S.combo+=i,S.maxCombo=Math.max(S.maxCombo,S.combo),S.comboDecay=3,S.score+=i*6,Nv(S.combo)){ct.playComboMilestone(S.combo),ye("milestone");const t=Su(S.combo);t&&it.spawnFloatingNumber(A.getHeadWorldPosition(),t.label,Kt,"heavy"),S.combo===5?En("5x COMBO STREAK",50,A.getHeadWorldPosition(),"🔥"):S.combo===10?En("10x UNSTOPPABLE",100,A.getHeadWorldPosition(),"🔥"):S.combo===15&&En("15x KIRKWOOD LEGEND",150,A.getHeadWorldPosition(),"🔥")}}function zl(){if(S.activeTakedown||A.state==="hit"||A.state==="knockdown"||A.state==="ko")return;if(S.grabbedEnemy){Vl();return}if(A.state==="punch"&&A.stateTimer>.12)return;it.pulseButton("punch"),A.comboStep=A.comboStep%3+1,ct.playWhoosh(A.hasBat||A.comboStep===3),A.comboResetTimer=.95,A.state="punch",A.stateTimer=A.comboStep===3?.36:.27,A.attackHasHit=!1;const i=kl(2.75,!0,!0);if(i){const t=i.position.x-A.position.x,e=i.position.z-A.position.z;A.targetFacing=Math.atan2(t,e);const n=Math.hypot(t,e);n>.95&&i!==Ve&&(A.velocity.x+=t/n*3.8,A.velocity.z+=e/n*3.8)}}function Gl(){if(S.activeTakedown||A.state==="hit"||A.state==="knockdown"||A.state==="ko")return;if(it.pulseButton("shove"),S.grabbedEnemy){Vl();return}const i=kl(2.35,!0,!0);if(i&&i!==Ve&&i.state!=="bar_dance"&&i.state!=="bar_slide"&&(i.isDazed||i.state==="hit"||i.hp<=i.maxHp*.55)){S.grabbedEnemy=i,A.state="grab",A.stateTimer=2.4,i.state="grabbed",i.velocity.set(0,0,0),ct.playWhoosh(!0),ye("shove"),it.showDialogue(A.profile.name,`Get over here, ${i.profile.name}! Throw 'em at the bar or jukebox!`,2);return}A.state==="shove"&&A.stateTimer>.1||(ct.playWhoosh(!1),A.state="shove",A.stateTimer=.34,A.attackHasHit=!1,i&&(A.targetFacing=Math.atan2(i.position.x-A.position.x,i.position.z-A.position.z)))}function Hl(i,t=0){if(!i||i===Ve||i.state==="ko")return;S.grabbedEnemy===i&&(S.grabbedEnemy=null);const e=gt.clamp(i.position.x,-5.4,.35);let n=t;Math.abs(n)<.25?n=e>-2.8?-1:1:(n=Math.sign(n),n<0&&e<-4.6&&(n=1),n>0&&e>-1&&(n=-1));const s=n<0?-6.35:.72,o=n<0?-6.75:1.55,a=n<0?-.55:-1.25;i.state="bar_slide",i.isDazed=!1,i.daze=0,i.velocity.set(0,0,0),i.facingAngle=n<0?-Math.PI/2:Math.PI/2,i.targetFacing=i.facingAngle,A.state="shove",A.stateTimer=.42,S.activeBarSlide={target:i,startPos:i.position.clone(),startX:e,endX:s,landingX:o,landingZ:a,dirX:n,timer:0,hopDur:.22,slideDur:.78,fallDur:.34,impactDone:!1},ct.playWoodSlam(),ct.playWhoosh(!0),ct.playCrowdOoh(),ye("heavy"),S.cameraShake=.22,S.hitstop=.05,it.showDialogue(A.profile.name,`SLIDE DOWN THE OAK BAR, ${i.profile.name}!!`,2.4),it.spawnFloatingNumber(i.getHeadWorldPosition(),"BAR SLIDE!!",Kt,"heavy")}function n_(i){if(!i||i.jukeboxSmashCooldown>0)return;i.jukeboxSmashCooldown=1.8;const t=Ht.smashJukebox(),e=new E(-6.35,1.15,.55),n=t?45:30;i.hp=Math.max(0,i.hp-n),i.isDazed=!1,i.daze=0,i.state="knockdown",i.stateTimer=1.6,i.velocity.set(5.2,0,(Math.random()-.5)*2.4),i.triggerHitFlash(),S.hitstop=.1,S.slowMoTimer=.26,S.cameraShake=.42,S.barTab+=t?30:15,S.takedownCount+=1,bs(2),ct.playJukeboxSmash(),ct.playCrowdOoh(),ye("ko"),it.flashHit(!1),$t.spawnElectricSparks(e,26),$t.spawnGlassShards(e,5431551,26),$t.spawnHitBurst(e,16754219,22,6.2),$t.spawnDustPuff(new E(-6.2,.2,.55),14),Ht.knockPropsNear(e,2.6,5.2),it.spawnFloatingNumber(i.getHeadWorldPosition(),t?`JUKEBOX SMASHED!! -${n}`:`ELECTRIC ZAP! -${n}`,Kt,"heavy"),t?(En("JUKEBOX SMASHER",75,e,"🎵"),it.showDialogue(Ve.profile.name,"MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!",3.6)):(S.score+=30,it.showDialogue(i.profile.name,"BZZZT!! WATCH THE LIVE WIRES!!",2.2)),ji(),i.hp<=0&&ks(i)}function Vl(){const i=S.grabbedEnemy;if(!i)return;S.grabbedEnemy=null;const t=Math.sin(A.facingAngle),e=Math.cos(A.facingAngle);if(A.position.x>-6.5&&A.position.x<1.15&&A.position.z<.2&&e<.35){Hl(i,t);return}i.state="knockdown",i.stateTimer=1.55,i.isDazed=!1,i.daze=0,i.thrownByPlayer=!0;const s=A.profile.damageMult||1,o=Math.round(32*s);i.velocity.set(t*(12.8*Math.min(1.25,s)),0,e*(12.8*Math.min(1.25,s))),i.hp=Math.max(0,i.hp-o),i.triggerHitFlash(),A.state="shove",A.stateTimer=.32,ct.playWoodSlam(),ct.playCrowdOoh(),ye("heavy"),S.cameraShake=.24,S.hitstop=.055,S.barTab+=10,S.score+=20,it.spawnFloatingNumber(i.getHeadWorldPosition(),`THROWN! -${o}`,Kt,"heavy"),$t.spawnHitBurst(i.position.clone().add(new E(0,1.1,0)),16756285,16,5.2),$t.spawnDustPuff(i.position.clone().add(new E(0,.15,0)),10),ji(),i.hp<=0&&ks(i)}function Nu(){if(S.activeTakedown||S.grabbedEnemy||A.state==="knockdown"||A.state==="ko"||A.state==="dodge")return;ct.playDodgeWhoosh(),ye("dodge"),$t.spawnDustPuff(A.position.clone().add(new E(0,.12,0)),8),A.state="dodge",A.stateTimer=.26,A.invulnTimer=.36;const i=Bu();i.lengthSq()>.01?(A.velocity.x=i.x*9.5,A.velocity.z=i.z*9.5,A.targetFacing=Math.atan2(i.x,i.z)):(A.velocity.x=Math.sin(A.facingAngle)*8.5,A.velocity.z=Math.cos(A.facingAngle)*8.5)}function Wl(){if(S.phase==="intro"&&!S.pintConsumed&&Math.hypot(A.position.x-Ht.pickupPint.position.x,A.position.z-(Ht.pickupPint.position.z+.8))<2.3){S.pintConsumed=!0,Ht.pickupPint.visible=!1,A.maxHp=190,A.hp=190,ct.playPintDrink(),ye("tap"),it.spawnFloatingNumber(A.getHeadWorldPosition(),"+30 COLD ONE!",Kt,"heal"),it.showDialogue(A.profile.name,"Ahhh, ice cold! Ready for last call.",2.2);return}if(ul()){Ht.pickupBat.visible=!1,A.hasBat=!0,A.heldBat.visible=!0,A.hasBottle=!1,A.heldBottle.visible=!1,S.batSwingsLeft=10,ct.playWoodSlam(),ye("bat"),it.spawnFloatingNumber(A.getHeadWorldPosition(),"BAT EQUIPPED! (10 SWINGS)",Kt,"heal"),it.showDialogue(A.profile.name,"Batter up, Kirkwood!",2.2);return}const i=Uu();if(i){const{hotspot:t,target:e}=i;if(S.grabbedEnemy===e&&(S.grabbedEnemy=null),t.id==="bar_counter"){Hl(e,Math.sin(A.facingAngle));return}S.activeTakedown={hotspot:t,target:e,timer:0,duration:1.18,impactDone:!1},A.state="takedown_atk",e.state="takedown_vic",A.velocity.set(0,0,0),e.velocity.set(0,0,0);const n=Math.atan2(t.pos.x-A.position.x,t.pos.z-A.position.z);A.targetFacing=n,A.facingAngle=n,e.facingAngle=n+Math.PI;const s=_i(A.profile.lines?.takedown,"WELCOME TO ICE & FUEL!");it.showDialogue(A.profile.name,s,2.4),ct.playWhoosh(!0);return}if(!A.hasBat&&!A.hasBottle&&!S.activeTakedown){const t=Ht.findNearestBottle(A.position,2.15);t&&Ht.takeBottle(t)&&(A.hasBottle=!0,A.bottleTint=t.glassTint||13204264,A.heldBottleGlassMat.color.setHex(A.bottleTint),A.heldBottle.visible=!0,ct.playButtonTap(),ye("tap"),it.spawnFloatingNumber(A.getHeadWorldPosition(),"BOTTLE GRABBED!",Kt,"heal"),it.showDialogue(A.profile.name,"Somebody's about to wear this longneck!",2))}}function ji(){const i=Ji().filter(t=>t.state==="seated");if(i.forEach(t=>{t.cheerTimer=1.6}),i.length>0&&Math.random()<.65){const t=i[Math.floor(Math.random()*i.length)],e=t.profile.lines?.cheer||t.profile.lines?.taunt||["GET HIM!"];it.showDialogue(t.profile.name,_i(e,"GET HIM!"),2.3)}}function ks(i){i.hp=0,i.state="ko",i.isDazed=!1,ct.playKO(),ye("ko"),$t.spawnKoBurst(i.position.clone().add(new E(0,1.15,0))),S.hitstop=.13,S.slowMoTimer=.24,S.cameraShake=.38;const t=i.position.clone().sub(A.position).setY(0);t.lengthSq()>.001&&(t.normalize(),i.velocity.set(t.x*7.2,0,t.z*7.2)),xe.includes(i)&&(S.barTab+=25),S.score+=50;const e=i.getHeadWorldPosition();i.isBoss?En(`${i.profile.name} BOSS SLAYER`,250,e,"👑"):i.profile.id==="buddy9"?En("BRAD KO BONUS",100,e,"🏈"):i.profile.id==="chud"?En("CHUD SLAYER",100,e,"👴"):i.profile.id==="buddy10"&&En("LIL RO UPSET",75,e,"💪"),A.hp>0&&A.hp<A.maxHp&&(A.hp=Math.min(A.maxHp,A.hp+20),it.spawnFloatingNumber(A.getHeadWorldPosition(),"+20 KO RUSH!",Kt,"heal")),it.spawnFloatingNumber(e,"KNOCKOUT!",Kt,"heavy"),ji(),xe.every(n=>n.state==="ko")&&(S.level===1&&!S.levelTransitioning?(S.levelTransitioning=!0,En("LEVEL 1 CLEARED",75,A.getHeadWorldPosition(),"🍻"),setTimeout(()=>{S.phase==="fighting"&&e_()},1150)):S.level>=2&&setTimeout(()=>{S.phase==="fighting"&&ho(!0)},1250))}function Bu(){let i=0,t=0;(Yn.KeyW||Yn.ArrowUp)&&(t-=1),(Yn.KeyS||Yn.ArrowDown)&&(t+=1),(Yn.KeyA||Yn.ArrowLeft)&&(i-=1),(Yn.KeyD||Yn.ArrowRight)&&(i+=1);const e=qn.getMoveVector();i+=e.x,t+=e.z;const n=new E(i,0,t),s=n.length();return s>.001&&(s>1&&n.divideScalar(s),n.applyAxisAngle(new E(0,1,0),S.camYawOffset)),n}function uo(i){const t=Ht.bounds;i.position.x=gt.clamp(i.position.x,t.minX,t.maxX),i.position.z=gt.clamp(i.position.z,t.minZ,t.maxZ);const e=i.radius;for(const n of Ht.colliders){const s=gt.clamp(i.position.x,n.minX,n.maxX),o=gt.clamp(i.position.z,n.minZ,n.maxZ),a=i.position.x-s,r=i.position.z-o,l=a*a+r*r;if(l<e*e){const h=Math.sqrt(l);if(h>1e-4){const c=e-h;i.position.x+=a/h*c,i.position.z+=r/h*c}else i.position.z=n.maxZ+e}}}function i_(i){for(let t=0;t<i.length;t++)for(let e=t+1;e<i.length;e++){const n=i[t],s=i[e];if(n.state==="ko"||s.state==="ko"||n.state==="grabbed"||s.state==="grabbed")continue;const o=s.position.x-n.position.x,a=s.position.z-n.position.z,r=Math.hypot(o,a),l=n.radius+s.radius;if(r>.001&&r<l){const h=(l-r)*.5,c=o/r,u=a/r;n.position.x-=c*h,n.position.z-=u*h,s.position.x+=c*h,s.position.z+=u*h,n.state==="knockdown"&&n.velocity.length()>4.5&&xe.includes(s)&&s.state!=="knockdown"&&(s.state="knockdown",s.stateTimer=1.2,s.hp=Math.max(0,s.hp-15),s.velocity.set(c*5.5,0,u*5.5),s.triggerHitFlash(),ct.playPunch(3),ye("heavy"),$t.spawnDustPuff(s.position.clone().add(new E(0,.15,0)),8),it.spawnFloatingNumber(s.getHeadWorldPosition(),"STRIKE! -15",Kt,"heavy"),s.hp<=0&&ks(s))}}}const Ch=new mu;function s_(i){const t=S.activeTakedown;if(!t)return;t.timer+=i;const e=Math.min(1,t.timer/t.duration),{hotspot:n,target:s}=t,o=n.pos.clone();if(o.y=0,n.id==="surfboard"){const a=Ht.surfboardGroup;e<.55?(a.position.lerp(A.position.clone().add(new E(.4,.35,.2)),i*10),a.rotation.z=gt.lerp(a.rotation.z,1.3,i*10),a.rotation.y+=i*12):(a.position.lerp(new E(6.65,0,-3.55),i*6),a.rotation.set(-.09,-.58,0))}else n.id==="bar_counter"?e<.65&&(s.position.x=gt.lerp(s.position.x,n.pos.x+(e-.3)*2.2,i*8),s.position.z=gt.lerp(s.position.z,-1.2,i*10)):(s.position.x=gt.lerp(s.position.x,o.x,i*7),s.position.z=gt.lerp(s.position.z,o.z+.35,i*7));if(!t.impactDone&&e>=.52){if(t.impactDone=!0,S.hitstop=.09,S.cameraShake=.34,S.barTab+=n.tabBonus,S.score+=40,S.takedownCount+=1,bs(2),s.hp=Math.max(0,s.hp-n.damage),s.isDazed=!1,s.daze=0,s.triggerHitFlash(),it.flashHit(!1),ye("heavy"),ct.playWoodSlam(),ct.playCrowdOoh(),n.id==="draft_taps")ct.playBeerSpray(),$t.spawnBeerSpray(n.pos.clone().add(new E(0,.1,.2)),30);else if(n.id==="bar_counter")ct.playGlassCrash(),$t.spawnWoodSplinters(n.pos,14);else if(n.id==="dining_table")ct.playTableScrape(),$t.spawnWoodSplinters(n.pos,18),$t.spawnDustPuff(n.pos.clone().setY(.15),12);else if(n.id==="jukebox"){const r=Ht.smashJukebox();ct.playJukeboxSmash(),$t.spawnElectricSparks(n.pos,24),$t.spawnGlassShards(n.pos,5431551,22),S.slowMoTimer=.24,r&&En("JUKEBOX SMASHER",75,n.pos,"🎵"),it.showDialogue(Ve.profile.name,"MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!",3.4)}else n.id==="surfboard"&&(ct.playBatCrack(),$t.spawnWoodSplinters(n.pos,16));Ht.knockPropsNear(n.pos,2.8,5.5)&&ct.playGlassCrash(),$t.spawnHitBurst(n.pos,16762946,22,6.2),it.spawnFloatingNumber(s.getHeadWorldPosition(),`${n.label}! -${n.damage}`,Kt,"heavy"),ji()}if(e>=1){if(A.state="idle",s.hp<=0)ks(s);else{s.state="knockdown",s.stateTimer=1.45;const a=s.position.clone().sub(A.position);a.y=0,a.lengthSq()<.01&&a.set(0,0,1),a.normalize(),s.velocity.set(a.x*6.5,0,a.z*6.5),$t.spawnDustPuff(s.position.clone().add(new E(0,.12,0)),10)}S.activeTakedown=null}}function o_(i){const t=S.activeBarSlide;if(!t)return;t.timer+=i;const{target:e}=t,n=1.16,s=-1.84;if(t.timer<t.hopDur){const o=t.timer/t.hopDur,a=o*o*(3-2*o);e.position.x=gt.lerp(t.startPos.x,t.startX,a),e.position.z=gt.lerp(t.startPos.z,s,a),e.position.y=gt.lerp(0,n,a)+Math.sin(o*Math.PI)*.45}else if(t.timer<t.hopDur+t.slideDur){const o=(t.timer-t.hopDur)/t.slideDur,a=1-Math.pow(1-o,1.35);e.position.x=gt.lerp(t.startX,t.endX,a),e.position.y=n,e.position.z=s,Ht.sweepBarTopAtX(e.position.x,t.dirX)&&(S.cameraShake=Math.max(S.cameraShake,.16),$t.spawnWoodSplinters(e.position.clone().add(new E(0,.15,.15)),5)),Math.random()<i*18&&$t.spawnDustPuff(e.position.clone().add(new E(0,.08,.15)),1)}else if(t.timer<t.hopDur+t.slideDur+t.fallDur){const o=(t.timer-t.hopDur-t.slideDur)/t.fallDur;e.position.x=gt.lerp(t.endX,t.landingX,o),e.position.z=gt.lerp(s,t.landingZ,o),e.position.y=gt.lerp(n,0,o*o)+Math.sin(o*Math.PI)*.25}else{e.position.set(t.landingX,0,t.landingZ),uo(e);const o=48;e.hp=Math.max(0,e.hp-o),e.triggerHitFlash(),S.hitstop=.08,S.slowMoTimer=.2,S.cameraShake=.34,S.barTab+=25,S.takedownCount+=1,bs(2),En("OAK BAR SLIDER",60,e.getHeadWorldPosition(),"🍻"),ct.playWoodSlam(),ct.playGlassCrash(),ct.playCrowdOoh(),ye("heavy"),it.flashHit(!1),$t.spawnHitBurst(e.position.clone().add(new E(0,.4,0)),16762946,22,5.8),$t.spawnDustPuff(e.position.clone().add(new E(0,.15,0)),14),Ht.knockPropsNear(e.position,2.4,5.5),it.spawnFloatingNumber(e.getHeadWorldPosition(),`BAR SLIDE!! -${o}`,Kt,"heavy"),ji(),S.activeBarSlide=null,e.hp<=0?ks(e):(e.state="knockdown",e.stateTimer=1.5,e.velocity.set(t.dirX*3.5,0,2.4))}}function a_(i){if(!S.activeTakedown){if(S.grabbedEnemy){const t=S.grabbedEnemy,e=Math.sin(A.facingAngle),n=Math.cos(A.facingAngle);t.position.set(A.position.x+e*.72,0,A.position.z+n*.72),t.facingAngle=A.facingAngle+Math.PI,A.stateTimer-=i,A.stateTimer<=0&&Vl()}if(A.state==="punch"||A.state==="shove"||A.state==="dodge"||A.state==="hit"||A.state==="knockdown"){if(A.stateTimer-=i,(A.state==="punch"||A.state==="shove")&&!A.attackHasHit&&A.stateTimer<.2){const t=Math.sin(A.facingAngle),e=Math.cos(A.facingAngle),n=[...xe,...Ji(),Ve],s=A.state==="punch"&&A.hasBat,o=A.state==="punch"&&A.hasBottle;let a=0;for(const c of n){if(c.state==="ko"||c.state==="knockdown"||c.state==="grabbed"||c.state==="bar_dance"||c.state==="bar_slide")continue;const u=c.position.x-A.position.x,d=c.position.z-A.position.z,f=Math.hypot(u,d),g=c===Ve?2.55:s?2.25:o?1.95:A.state==="shove"?1.65:1.6;if(f<=g&&((u*t+d*e)/Math.max(.001,f)>(s?.05:.2)||f<1)){if(A.attackHasHit=!0,a+=1,c===Ve){c.state="hit",c.stateTimer=.45,c.triggerHitFlash(),ct.playGlassCrash(),ct.playBeerSpray(),ye("heavy"),S.cameraShake=.2,S.barTab=Math.max(0,S.barTab-10),$t.spawnBeerSpray(new E(A.position.x,1.35,-1.7),24),Ht.knockPropsNear(new E(c.position.x,1.15,-1.8),1.8,4),it.spawnFloatingNumber(c.getHeadWorldPosition(),"CUT OFF! -$10",Kt,"heavy");const p=["OH NO YOU DIDN'T! YOU'RE CUT OFF!","SWING AT THE BARTENDER?! DOUBLE TAB!","GET OUTTA MY BAR, SMARTASS!"];it.showDialogue(c.profile.name,_i(p,"YOU'RE CUT OFF!"),2.6),A.velocity.z+=5.5;break}if(S.phase==="intro"&&c!==Ve&&Iu(),!xe.includes(c)&&c!==Ve&&!hl(c,"hit")&&c.state==="seated"){c.heldPint.visible=!1,c.provoked=!0,ct.playGlassCrash(),Ht.knockPropsNear(c.position,1.6,4.2);const _=c.position.z<-2.5?new E(0,0,1):new E(t,0,Math.max(.5,e)).normalize();c.position.addScaledVector(_,.55)}const m=new E(t,.25,e).normalize();if(A.state==="shove"){const p=Math.round(14*(A.profile.damageMult||1));c.hp=Math.max(0,c.hp-p),c.daze=Math.min(100,c.daze+55),c.state=xe.includes(c)?"hit":"knockdown",c.stateTimer=xe.includes(c)?.45:1.15,c.velocity.set(t*8.2,0,e*8.2),c.triggerHitFlash(),ct.playPunch(2),ye("shove"),S.cameraShake=.14,$t.spawnHitBurst(c.position.clone().add(new E(0,1.2,0)),8115954,12,4.4),$t.spawnDustPuff(c.position.clone().add(new E(0,.12,0)),7),it.spawnFloatingNumber(c.getHeadWorldPosition(),`SHOVE -${p}`,Kt),Ht.knockPropsNear(c.position,1.35,3.8),c.profile.id==="buddy5"&&it.showDialogue(c.profile.name,"Ye",1.8)}else if(o){c.hp=Math.max(0,c.hp-46),c.daze=100,c.state="hit",c.stateTimer=.65,c.velocity.set(t*6.8,0,e*6.8),c.triggerHitFlash(),A.hasBottle=!1,A.heldBottle.visible=!1,ct.playGlassCrash(),ct.playPunch(3),ct.playCrowdOoh(),ye("heavy"),S.hitstop=.085,S.cameraShake=.28,it.flashHit(!1),bs(2),S.barTab+=12;const _=c.getHeadWorldPosition();En("LONGNECK SMASH",40,_,"🍾"),$t.spawnGlassShards(_,A.bottleTint||13204264,24),$t.spawnBeerSpray(_,18),$t.spawnHitBurst(_,16770180,16,5.2),it.spawnFloatingNumber(_,"BOTTLE SMASH! -46",Kt,"heavy"),it.showDialogue(c.profile.name,"WHOA!! YOU JUST SMASHED A BOTTLE ON MY HEAD!",2.5)}else if(s){const p=A.comboStep===3,_=p?52:34;c.hp=Math.max(0,c.hp-_),c.daze=Math.min(100,c.daze+(p?85:58)),c.state=p?"knockdown":"hit",c.stateTimer=p?1.25:.45,c.velocity.set(t*(p?10.5:6.4),0,e*(p?10.5:6.4)),c.triggerHitFlash(),ct.playBatCrack(),ye("bat"),S.hitstop=p?.085:.045,S.cameraShake=p?.28:.16,it.flashHit(!1),bs(1),p&&(S.barTab+=10);const T=c.position.clone().add(new E(0,1.25,0));$t.spawnHitBurst(T,16766287,p?22:14,6.2),$t.spawnWoodSplinters(T,p?16:9),$t.spawnSweatSplash(c.getHeadWorldPosition(),m,10),Ht.knockPropsNear(c.position,1.8,4.8),it.spawnFloatingNumber(c.getHeadWorldPosition(),p?`HOME RUN! -${_}`:`CRACK! -${_}`,Kt,"heavy"),c.profile.id==="buddy5"&&it.showDialogue(c.profile.name,"Ye",1.8)}else{const p=A.comboStep===3,_=Math.round((p?26:14)*(A.profile.damageMult||1));c.hp=Math.max(0,c.hp-_),c.daze=Math.min(100,c.daze+(p?48:30)),c.state=p&&!xe.includes(c)?"knockdown":"hit",c.stateTimer=p?xe.includes(c)?.5:1.2:.34,c.velocity.set(t*(p?6.5:3.2),0,e*(p?6.5:3.2)),c.triggerHitFlash(),ct.playPunch(A.comboStep),ye(p?"heavy":"light"),S.hitstop=p?.06:.025,S.cameraShake=p?.18:.08,it.flashHit(!1),bs(1),p&&xe.includes(c)&&(S.barTab+=5);const T=A.getRightHandWorldPosition();$t.spawnHitBurst(T,p?16756275:16770180,p?16:9,p?5.2:3.6),$t.spawnSweatSplash(c.getHeadWorldPosition(),m,p?12:6),it.spawnFloatingNumber(c.getHeadWorldPosition(),`-${_}`,Kt,p?"heavy":""),c.profile.id==="buddy5"?it.showDialogue(c.profile.name,"Ye",1.8):Math.random()<.28&&c.profile.lines?.hurt&&it.showDialogue(c.profile.name,_i(c.profile.lines.hurt,"Ow!"),1.8)}if(c.hp>0&&c.daze>=100&&!c.isDazed){c.isDazed=!0,c.dazeTimer=5.5;const p=c.profile.lines?.dazed||["Whoa, easy...","My head's spinnin'..."];it.showDialogue(c.profile.name,_i(p,"Dizzy..."),2.2)}if(c.hp<=0&&ks(c),!s||a>=3)break}}s&&a>0&&(S.batSwingsLeft-=1,S.batSwingsLeft<=0&&(A.hasBat=!1,A.heldBat.visible=!1,S.batRespawnTimer=10,ct.playWoodSlam(),$t.spawnWoodSplinters(A.getRightHandWorldPosition(),20),it.spawnFloatingNumber(A.getHeadWorldPosition(),"BAT BROKE!",Kt,"heavy"),it.showDialogue(A.profile.name,"Broke the Louisville Slugger! Back to fists!",2.2)));const r=s?2.15:A.state==="shove"?1.55:1.45,l=s?8.2:A.state==="shove"?7:5.2,h=Ht.hitPropsInArc(A.position,t,e,r,l,s||A.comboStep===3);h.hitSomething&&a===0&&(A.attackHasHit=!0,h.hitGlass?ct.playGlassCrash():s?(ct.playBatCrack(),$t.spawnWoodSplinters(A.position.clone().add(new E(t*1.1,.9,e*1.1)),10)):ct.playTableScrape(),ye("light"),S.cameraShake=Math.max(S.cameraShake,s?.14:.08))}A.stateTimer<=0&&A.state!=="ko"&&(A.state="idle")}else{const t=Bu(),e=S.grabbedEnemy?2.8:4.65;t.lengthSq()>.005?(A.velocity.x=gt.lerp(A.velocity.x,t.x*e,i*12),A.velocity.z=gt.lerp(A.velocity.z,t.z*e,i*12),A.targetFacing=Math.atan2(t.x,t.z)):(A.velocity.x*=Math.pow(.001,i),A.velocity.z*=Math.pow(.001,i))}A.state!=="idle"&&A.state!=="grab"&&(A.velocity.x*=Math.pow(.015,i),A.velocity.z*=Math.pow(.015,i)),A.position.addScaledVector(A.velocity,i),Ht.pushPropsWithMover(A.position,A.velocity,A.radius,A.state==="dodge"),uo(A)}}function r_(i){if(S.phase!=="fighting"||S.activeTakedown)return;let t=null,e=99;for(const n of xe)if(n.state!=="ko"&&n.state!=="knockdown"&&n.state!=="grabbed"&&!n.isDazed){const s=n.position.distanceTo(A.position);s<e&&(e=s,t=n)}xe.forEach((n,s)=>{if(n.jukeboxSmashCooldown>0&&(n.jukeboxSmashCooldown-=i),n.state==="ko"||n.state==="grabbed"||n.state==="bar_slide")return;if(n.isBoss&&!n.isDazed&&n.state!=="hit"&&n.state!=="knockdown"){if(n.bossChargeWindup>0){n.bossChargeWindup-=i,n.velocity.multiplyScalar(Math.pow(.01,i));const a=A.position.clone().sub(n.position).setY(0);a.lengthSq()>.01&&(a.normalize(),n.bossChargeDir.copy(a),n.targetFacing=Math.atan2(a.x,a.z)),n.setWindupGlow(!0,"both"),n.bossChargeWindup<=0&&(n.bossCharging=!0,n.bossChargeTimer=.65,n.bossChargeHit=!1,n.state="shove",n.stateTimer=.65,ct.playWhoosh(!0),$t.spawnDustPuff(n.position.clone().add(new E(0,.15,0)),10));return}if(n.bossCharging){n.bossChargeTimer-=i,n.velocity.set(n.bossChargeDir.x*9.2,0,n.bossChargeDir.z*9.2),n.position.addScaledVector(n.velocity,i),Ht.pushPropsWithMover(n.position,n.velocity,n.radius+.15,!0),uo(n);const a=n.position.distanceTo(A.position);if(!n.bossChargeHit&&a<1.25&&A.invulnTimer<=0&&!S.activeTakedown){n.bossChargeHit=!0;const r=14;A.hp=Math.max(0,A.hp-r),A.state="hit",A.stateTimer=.35,A.triggerHitFlash(),S.combo=0,S.cameraShake=.32,it.flashHit(!0),ct.playPunch(3),ye("ko"),A.velocity.set(n.bossChargeDir.x*8.5,0,n.bossChargeDir.z*8.5),$t.spawnHitBurst(A.position.clone().add(new E(0,1.15,0)),16731469,16,5.2),it.spawnFloatingNumber(A.getHeadWorldPosition(),`BULL RUSH! -${r}`,Kt,"heavy"),A.hp<=0&&(A.state="ko",ct.playKO(),setTimeout(()=>{S.phase==="fighting"&&ho(!1)},1300))}n.bossChargeTimer<=0&&(n.bossCharging=!1,n.setWindupGlow(!1,"both"),n.bossSpecialTimer=6.2+Math.random()*2,n.bossChargeHit?n.state="idle":(n.state="hit",n.stateTimer=.85,n.daze=Math.min(100,n.daze+45),it.spawnFloatingNumber(n.getHeadWorldPosition(),"DODGED! PUNISH!",Kt,"heal")));return}if(n.bossSpecialTimer>0)n.bossSpecialTimer-=i;else if(n.state==="idle"&&n.position.distanceTo(A.position)>2){n.bossChargeWindup=.72,n.bossSpecialTimer=7,ct.playRecordScratch(),it.showDialogue(n.profile.name,`${n.profile.name} EXPRESS COMING THROUGH!! DODGE!`,2.2),it.spawnFloatingNumber(n.getHeadWorldPosition(),"⚠️ BULL RUSH!",Kt,"heavy");return}}if(n.isDazed?(n.dazeTimer-=i,n.dazeTimer<=0&&(n.isDazed=!1,n.daze=0)):n.daze=Math.max(0,n.daze-i*5),n.aiCooldown>0&&(n.aiCooldown-=i),n.state==="hit"||n.state==="knockdown"||n.state==="punch"){if(n.stateTimer-=i,n.state==="punch"&&!n.attackHasHit&&n.stateTimer<.21&&n.position.distanceTo(A.position)<1.42&&A.invulnTimer<=0&&!S.activeTakedown){n.attackHasHit=!0;const r=(n.profile.damageMult||1)*(n.isBoss?1.65:1),l=Math.round(5*r);A.hp=Math.max(0,A.hp-l),A.state="hit",A.stateTimer=.26,A.triggerHitFlash(),S.combo=0,S.cameraShake=.16*Math.min(1.5,r),it.flashHit(!0),ct.playPunch(r>1.2?3:1),ye("heavy");const h=A.position.clone().sub(n.position).setY(0).normalize();A.velocity.addScaledVector(h,4.5*r),$t.spawnHitBurst(A.position.clone().add(new E(0,1.25,0)),16734786,10,4),$t.spawnSweatSplash(A.getHeadWorldPosition(),h,8),it.spawnFloatingNumber(A.getHeadWorldPosition(),`-${l}`,Kt,"heavy"),S.grabbedEnemy&&(S.grabbedEnemy.state="idle",S.grabbedEnemy=null),A.hp<=0&&(A.state="ko",ct.playKO(),ye("ko"),$t.spawnKoBurst(A.position.clone().add(new E(0,1,0))),setTimeout(()=>{S.phase==="fighting"&&ho(!1)},1300))}n.stateTimer<=0&&(n.state="idle")}else if(n.isDazed)n.velocity.multiplyScalar(Math.pow(.01,i));else{const a=A.position.clone().sub(n.position);a.y=0;const r=a.length();n.targetFacing=Math.atan2(a.x,a.z);const l=n===t,h=l?1.15:2.6,c=l?2.75:2.15;if(r>h+.15)a.normalize(),n.velocity.x=gt.lerp(n.velocity.x,a.x*c,i*6),n.velocity.z=gt.lerp(n.velocity.z,a.z*c,i*6);else if(l){if(n.velocity.multiplyScalar(Math.pow(.01,i)),(!n.aiCooldown||n.aiCooldown<=0)&&(n.state="punch",n.comboStep=Math.random()<.5?1:2,n.stateTimer=.5,n.attackHasHit=!1,n.aiCooldown=1.75+Math.random()*.85,ct.playWhoosh(!1),Math.random()<.25)){const u=n.profile.lines?.taunt||n.profile.lines?.cheer||["Let's go!"];it.showDialogue(n.profile.name,_i(u,"Let's go!"),2.2)}}else{const u=new E(-a.z,0,a.x).normalize().multiplyScalar(s%2===0?1.5:-1.5);n.velocity.x=gt.lerp(n.velocity.x,u.x,i*5),n.velocity.z=gt.lerp(n.velocity.z,u.z,i*5)}}(n.state==="hit"||n.state==="knockdown")&&(n.velocity.x*=Math.pow(.03,i),n.velocity.z*=Math.pow(.03,i)),n.position.addScaledVector(n.velocity,i);const o=Math.hypot(n.velocity.x,n.velocity.z);if(Ht.pushPropsWithMover(n.position,n.velocity,n.radius,n.state==="knockdown"),(n.state==="knockdown"||n.thrownByPlayer)&&o>3.6&&n.position.x<-5.82&&n.position.z>-.25&&n.position.z<1.38)n.thrownByPlayer=!1,n_(n);else if(n.thrownByPlayer&&o>4.2&&!S.activeBarSlide&&n.position.x>-6.3&&n.position.x<.8&&n.position.z<-.95){n.thrownByPlayer=!1,Hl(n,n.velocity.x);return}n.state!=="knockdown"&&(n.thrownByPlayer=!1),uo(n)})}function l_(i){Ve.state==="hit"&&(Ve.stateTimer-=i,Ve.stateTimer<=0&&(Ve.state="bartender"));const t=Ji();for(const e of t)e._bossTeaseCd>0&&(e._bossTeaseCd-=i);if(S.phase==="fighting"){const e=Math.hypot(A.velocity.x,A.velocity.z);for(const n of t){if(n.state==="ko"||n.state==="grabbed"||n.state==="bar_dance")continue;if(Math.hypot(A.position.x-n.position.x,A.position.z-n.position.z)<.96&&e>.65){hl(n,"bump");continue}for(const o of xe)if(o.state==="knockdown"&&o.velocity.length()>3.2&&Math.hypot(o.position.x-n.position.x,o.position.z-n.position.z)<.95){hl(n,"bump");break}}}for(const e of Ji())if(!(e.state==="seated"||e.state==="ko"||e.state==="grabbed"||e.state==="bar_dance")){if(e.isDazed&&(e.dazeTimer-=i,e.dazeTimer<=0&&(e.isDazed=!1,e.daze=0)),e.state==="hit"||e.state==="knockdown")e.stateTimer-=i,e.velocity.x*=Math.pow(.03,i),e.velocity.z*=Math.pow(.03,i),e.stateTimer<=0&&(e.state="idle");else{e.velocity.multiplyScalar(Math.pow(.01,i));const n=A.position.x-e.position.x,s=A.position.z-e.position.z;e.targetFacing=Math.atan2(n,s)}e.position.addScaledVector(e.velocity,i),Ht.pushPropsWithMover(e.position,e.velocity,e.radius,e.state==="knockdown"),uo(e)}}function c_(i,t){const e=window.innerWidth/Math.max(1,window.innerHeight),n=e<.85?1.45:0;if(S.phase==="title"){const a=Math.sin(t*.22)*2.2;Kt.position.set(a,2.35,4.9+n),Kt.lookAt(a*.35,1.35,-1.8);return}if((S.phase==="celebration"||S.phase==="victory"||S.phase==="defeat")&&S.winnerChar){const a=S.winnerChar,r=a.getHeadWorldPosition(),l=-.36+Math.sin(S.celebrationTimer*.62)*.48,h=(S.phase==="celebration"?1.48:1.95)+(e<.85?.35:0),c=new E(a.position.x+Math.sin(l)*h,r.y-.12,a.position.z+Math.cos(l)*h);Kt.position.lerp(c,Math.min(1,i*4.5)),Kt.lookAt(a.position.x,r.y-.18,a.position.z+.06);return}Yn.KeyQ&&(S.camYawOffset=gt.clamp(S.camYawOffset+i*1.1,-.55,.55));let s=new E,o=new E;if(S.activeBarSlide){const a=S.activeBarSlide.target.position;s.set(gt.clamp(a.x*.72,-5.4,4.2),2.25+n*.15,Math.min(4.6,2.95+n*.65)),o.set(a.x,1.32,a.z)}else if(S.activeTakedown){const a=S.activeTakedown.hotspot.pos;s.set(a.x*.65,2.05,Math.min(3.6,a.z+3.25+n*.5)),o.set(a.x,1.25,a.z)}else{const a=A.position.clone(),r=kl(5.5);r&&S.phase==="fighting"&&a.lerp(r.position,.26);const l=new E(0,2.55+n*.25,5.15+n).applyAxisAngle(new E(0,1,0),S.camYawOffset);s.copy(a).add(l),s.x=gt.clamp(s.x,-5.8,5.8),s.z=gt.clamp(s.z,2.2,6.6+n),o.set(a.x,1.22,a.z-.65)}Kt.position.lerp(s,Math.min(1,i*6.5)),S.cameraShake>0&&(Kt.position.x+=(Math.random()-.5)*S.cameraShake,Kt.position.y+=(Math.random()-.5)*S.cameraShake,S.cameraShake=Math.max(0,S.cameraShake-i*1.4)),Kt.lookAt(o)}function h_(){let i=null;if(S.phase==="intro"&&!S.pintConsumed){if(ul()){const a=Ht.pickupBat.position.clone().add(new E(0,.95,0));it.updateWorldPrompt(a,"F","PICK UP BAT",Kt),it.setHint("F","Grab the wooden baseball bat leaning against the bar!"),qn.setContextAction("PICK UP BAT");return}const s=Ht.pickupPint.position.clone().add(new E(0,.35,0));it.updateWorldPrompt(s,"F","DRINK COLD ONE (+30 HP)",Kt),it.setHint("F","Grab your cold pint or the baseball bat by the bar!");const o=Math.hypot(A.position.x-Ht.pickupPint.position.x,A.position.z-(Ht.pickupPint.position.z+.8));qn.setContextAction(o<2.6?"DRINK PINT":null);return}if(S.phase!=="fighting"){it.updateWorldPrompt(null),it.setHint(null,null),qn.setContextAction(null),Ht.setHotspotBeacon(null);return}if(ul()){const s=Ht.pickupBat.position.clone().add(new E(0,.95,0));it.updateWorldPrompt(s,"F","PICK UP BAT",Kt),it.setHint("Press F","Pick up the Louisville Slugger baseball bat!"),qn.setContextAction("PICK UP BAT"),Ht.setHotspotBeacon(Ht.pickupBat.position,16766287);return}const t=Uu(),e=!A.hasBat&&!A.hasBottle?Ht.findNearestBottle(A.position,2):null;if(t){const s=t.hotspot.id==="bar_counter"?new E(gt.clamp(A.position.x,-5.8,.2),1.55,-1.3):t.hotspot.pos.clone().add(new E(0,.3,0));it.updateWorldPrompt(s,"F",t.hotspot.label,Kt),Ht.setHotspotBeacon(new E(s.x,0,s.z),16764749),i=t.hotspot.label}else if(S.grabbedEnemy){const s=Math.hypot(A.position.x- -6.1,A.position.z-.55),o=Math.hypot(Math.max(0,Math.max(-6.2-A.position.x,A.position.x-.5)),A.position.z- -1.1);if(s<o&&s<5){const a=new E(-6.1,1.5,.55);it.updateWorldPrompt(a,"K","THROW INTO JUKEBOX!",Kt),Ht.setHotspotBeacon(new E(-6.1,0,.55),5431551)}else if(o<4.5){const a=new E(gt.clamp(A.position.x,-5.6,.2),1.55,-1.25);it.updateWorldPrompt(a,"K","THROW FOR BAR SLIDE!",Kt),Ht.setHotspotBeacon(new E(a.x,0,-1.1),16757575)}else it.updateWorldPrompt(null),Ht.setHotspotBeacon(null)}else if(e)it.updateWorldPrompt(e.mesh.position.clone().add(new E(0,.42,0)),"F","GRAB BOTTLE",Kt),Ht.setHotspotBeacon(null),i="GRAB BOTTLE";else if(Ht.pickupBat.visible&&!A.hasBat){const s=Ht.pickupBat.position.clone().add(new E(0,1.05,0));it.updateWorldPrompt(s,"F","BASEBALL BAT",Kt),Ht.setHotspotBeacon(null)}else it.updateWorldPrompt(null),Ht.setHotspotBeacon(null);qn.setContextAction(i);const n=xe.find(s=>s.state!=="ko"&&s.state!=="bar_slide"&&(s.isDazed||s.state==="hit"||s.hp<=s.maxHp*.55));qn.setHasBat(A.hasBat),qn.setGrabbing(!!S.grabbedEnemy),qn.setDazedNearby(!!(n&&A.position.distanceTo(n.position)<2.4)),S.grabbedEnemy?it.setHint("Right-click / K",`Throw ${S.grabbedEnemy.profile.name} at the BAR (Bar Slide) or JUKEBOX (Smash)!`):t?it.setHint("Press F",`Execute ${t.hotspot.label} takedown on ${t.target.profile.name}!`):A.hasBottle?it.setHint("Left-click","Longneck Bottle equipped — smash it over a buddy’s head for instant DAZE!"):e?it.setHint("Press F","Grab a beer bottle off the bar/table to smash!"):A.hasBat?it.setHint("Left-click",`Baseball Bat equipped (${S.batSwingsLeft} swings left) — cleave multiple buddies!`):n?it.setHint("Right-click / K",`Grab ${n.profile.name} and hurl him down the bar or into the jukebox!`):it.setHint(null,null)}function Ou(){requestAnimationFrame(Ou);const i=Math.min(.05,Ch.getDelta()),t=Ch.elapsedTime;let e=i;if(S.hitstop>0?(S.hitstop-=i,e=i*.08):S.slowMoTimer>0&&(S.slowMoTimer-=i,e=i*.34),S.comboDecay>0&&(S.comboDecay-=i,S.comboDecay<=0&&(S.combo=0)),S.phase==="intro")S.introTimer-=e,S.introTimer<=0&&Iu();else if(S.phase==="blackout")S.blackoutTimer-=i,S.blackoutTimer>.45?(S.lightLevel=Math.random()<.35?.25:.05,it.setBlackout(.75)):S.blackoutTimer>0?(S.lightLevel=1.15,it.setBlackout(0)):(S.lightLevel=1,it.setBlackout(0),S.phase="fighting",it.showDialogue(xe[0].profile.name,_i(xe[0].profile.lines?.taunt,"Let's go!"),3));else if(S.phase==="fighting"){if(S.timer-=e,S.fightElapsed+=e,S.fightElapsed>=S.nextSkylarTime&&!Ks.active&&(S.skylarPasses+=1,S.nextSkylarTime=S.fightElapsed+42,Ks.launch(S.skylarPasses%2===1),ct.playFairyChime(),ye("milestone"),it.showDialogue("SKYLAR THE STARBOI","Peace, love, dollar bills & hot chicken wings, Kirkwood!! ✨💸🍗",4.2)),S.fightElapsed>=20&&!S.emilyOnBar&&Be&&Be!==A){S.emilyOnBar=!0,S.emilyHopTimer=.001,Be.root.visible=!0,Be.resetForMatch(1.15,-1.75,-Math.PI*.5),S.emilyHopStart.set(1.15,0,-1.75);const s=xe.indexOf(Be);s!==-1&&xe.splice(s,1),S.grabbedEnemy===Be&&(S.grabbedEnemy=null),Be.provoked=!1,Be.isDazed=!1,Be.daze=0,Be.velocity.set(0,0,0),Be.heldPint.visible=!1,Be.state="bar_dance",ct.playCrowdOoh(),ct.playFairyChime(),ye("milestone");const o=new E(-3,1.45,-1.72);$t.spawnHitBurst(o,16766287,18,4.6),it.spawnFloatingNumber(o,"EMILY'S ON THE BAR! 💃",Kt,"heal"),it.showDialogue("EMILY","TURN UP THE JUKEBOX — EMILY'S ON THE BAR!! 💃🍻",4)}if(S.emilyOnBar&&Be&&Be.state==="bar_dance")if(S.emilyHopTimer>0&&S.emilyHopTimer<1.25)if(S.emilyHopTimer+=e,S.emilyHopTimer<.42){const l=Math.min(1,S.emilyHopTimer/.42),h=l*l*(3-2*l);Be.position.x=gt.lerp(S.emilyHopStart.x,.45,h),Be.position.z=gt.lerp(S.emilyHopStart.z,-1.72,h),Be.position.y=gt.lerp(S.emilyHopStart.y,1.145,h)+Math.sin(l*Math.PI)*.65}else{const l=Math.min(1,(S.emilyHopTimer-.42)/.83),h=l*l*(3-2*l);Be.position.x=gt.lerp(.45,-3,h),Be.position.y=1.145,Be.position.z=-1.72}else Be.position.set(-3,1.145,-1.72),Math.random()<e*2.4&&$t.spawnHitBurst(new E(-3+(Math.random()-.5)*.6,1.145+1.35,-1.72),16770180,2,1.6);if(S.fightElapsed>=30&&!S.chudEntered&&ze&&ze!==A){S.chudEntered=!0,ze.root.visible=!0,ze.maxHp=ze.profile.maxHp||90,ze.resetForMatch(-6.2,2.35,1.2);const s=A.position.x-ze.position.x,o=A.position.z-ze.position.z;ze.facingAngle=Math.atan2(s,o),ze.targetFacing=ze.facingAngle,ze.state="shove",ze.stateTimer=.45,ze.aiCooldown=.9,ze.profile.role="enemy",xe.includes(ze)||xe.push(ze),ct.playRecordScratch(),ct.playWhoosh(!0),ct.playCrowdOoh(),ye("heavy"),it.spawnFloatingNumber(ze.getHeadWorldPosition(),"CHUD ENTERED!",Kt,"heavy"),it.showDialogue("CHUD","KEEP IT DOWN IN HERE! CATCH THIS BUSCH LIGHT!",3.8),jv(ze.position.clone().add(new E(0,1.4,0)))}$n.active&&($n.life-=e,$n.vel.y-=9.8*e,Qe.position.addScaledVector($n.vel,e),Qe.rotation.x+=e*16,Qe.rotation.z+=e*11,Math.hypot(Qe.position.x-A.position.x,Qe.position.z-A.position.z)<.72&&Qe.position.y>.3&&Qe.position.y<1.95?($n.active=!1,Qe.visible=!1,A.invulnTimer<=0&&!S.activeTakedown?(A.hp=Math.max(0,A.hp-12),A.state="hit",A.stateTimer=.35,A.triggerHitFlash(),S.combo=0,S.cameraShake=.24,it.flashHit(!0),ct.playBeerSpray(),ct.playPunch(2),ye("heavy"),$t.spawnBeerSpray(A.getHeadWorldPosition(),26),it.spawnFloatingNumber(A.getHeadWorldPosition(),"BUSCH LIGHT! -12",Kt,"heavy"),A.hp<=0&&(A.state="ko",ct.playKO(),setTimeout(()=>{S.phase==="fighting"&&ho(!1)},1200))):(ct.playBeerSpray(),$t.spawnBeerSpray(Qe.position.clone(),16),it.spawnFloatingNumber(A.getHeadWorldPosition(),"DODGED BUSCH LIGHT!",Kt,"heal"))):(Qe.position.y<=.1||$n.life<=0)&&($n.active=!1,Qe.visible=!1,ct.playBeerSpray(),$t.spawnBeerSpray(Qe.position.clone().setY(.18),18))),S.batRespawnTimer>0&&(S.batRespawnTimer-=e,S.batRespawnTimer<=0&&(Ht.pickupBat.visible=!0)),S.timer<=0&&ho(!1)}else if(S.phase==="celebration"){if(S.celebrationTimer+=i,S.celebrationTimer>1.05&&S.celebrationTimer<2.85&&Math.random()<i*9&&S.winnerChar){const s=S.winnerChar.getHeadWorldPosition().add(new E(.02,-.22,.16));$t.spawnBeerSpray(s,2)}S.celebrationTimer>=4&&(S.phase=S.celebrationWon?"victory":"defeat",Ru.classList.remove("hidden"))}else(S.phase==="victory"||S.phase==="defeat")&&(S.celebrationTimer+=i);Dn.isOpen()||(S.phase==="intro"||S.phase==="fighting")&&(s_(e),o_(e),a_(e),r_(e),l_(e),i_([A,...xe.filter(s=>s.state!=="bar_slide"),...Ji().filter(s=>s.state!=="seated"&&s.state!=="bar_dance"&&s.state!=="bar_slide")])),Ht.setBossAura(S.level>=2&&S.bossChar&&S.bossChar.state!=="ko"?S.bossChar.position:null,!!(S.bossChar&&(S.bossChar.bossCharging||S.bossChar.bossChargeWindup>0))),Ht.update(e,t,S.lightLevel),Ks.update(e,t,S.phase==="fighting"?A.position:null,(s,o)=>{s==="money"?(S.barTab+=15,En("STARBOI CASH",25,o,"✨"),$t.spawnHitBurst(o,7272346,8,2.8)):(A.hp=Math.min(A.maxHp,A.hp+15),ct.playPintDrink(),En("STARBOI WING",25,o,"🍗"),$t.spawnHitBurst(o,16754744,8,2.8))});for(const s of ua)s.updateAnimation(e,t);$t.update(e,Kt),c_(i,t),h_();const n=S.phase==="intro"||S.phase==="blackout"||S.phase==="fighting";if(qn.setVisible(n&&!Dn.isOpen()),it.updateNameplates(ua,xe,Kt,n),it.updateFairyNameplate(Ks,Kt,n),n){const s=[...xe].sort((o,a)=>(o.state==="ko"?1:0)-(a.state==="ko"?1:0)).slice(0,2);it.update(i,{player:A,enemies:s,level:S.level,score:S.score,barTab:S.barTab,tokens:S.tokens,combo:S.combo,comboRank:Su(S.combo),batSwingsLeft:A.hasBat?S.batSwingsLeft:0,activeCount:Du(),timer:S.timer})}vo.render()}window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;Kt.fov=wu(),Kt.aspect=i/t,Kt.updateProjectionMatrix(),yi.setSize(i,t),vo.setSize(i,t)});Ou();
