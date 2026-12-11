var $u=Object.defineProperty;var Ku=(s,t,e)=>t in s?$u(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var _e=(s,t,e)=>Ku(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ml="170",ju=0,Xl=1,Zu=2,Dh=1,Ju=2,Ii=3,en=0,We=1,xe=2,Oi=0,Jn=1,ie=2,ql=3,Yl=4,js=5,mn=100,Qu=101,td=102,ed=103,id=104,nd=200,Zs=201,sd=202,rd=203,mo=204,xn=205,ad=206,od=207,ld=208,cd=209,hd=210,ud=211,dd=212,fd=213,pd=214,vo=0,go=1,xo=2,ss=3,_o=4,yo=5,So=6,Mo=7,Ih=0,md=1,vd=2,Mi=0,gd=1,xd=2,_d=3,Fh=4,yd=5,Sd=6,Md=7,Nh=300,rs=301,as=302,wo=303,bo=304,oa=306,ta=1e3,Si=1001,To=1002,Ke=1003,wd=1004,rr=1005,Fe=1006,ga=1007,Ji=1008,zi=1009,Oh=1010,kh=1011,Gs=1012,vl=1013,_n=1014,Fi=1015,Be=1016,gl=1017,xl=1018,os=1020,zh=35902,Bh=1021,Hh=1022,oi=1023,Gh=1024,Vh=1025,Qn=1026,ls=1027,Wh=1028,_l=1029,Xh=1030,yl=1031,Sl=1033,Yr=33776,$r=33777,Kr=33778,jr=33779,Eo=35840,Ao=35841,Co=35842,Ro=35843,Po=36196,Lo=37492,Uo=37496,Do=37808,Io=37809,Fo=37810,No=37811,Oo=37812,ko=37813,zo=37814,Bo=37815,Ho=37816,Go=37817,Vo=37818,Wo=37819,Xo=37820,qo=37821,Zr=36492,Yo=36494,$o=36495,qh=36283,Ko=36284,jo=36285,Zo=36286,bd=3200,Td=3201,Yh=0,Ed=1,ri="",Te="srgb",ds="srgb-linear",la="linear",he="srgb",Tn=7680,$l=519,Ad=512,Cd=513,Rd=514,$h=515,Pd=516,Ld=517,Ud=518,Dd=519,Jo=35044,Kl="300 es",Ni=2e3,ea=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jl=1234567;const Ns=Math.PI/180,Vs=180/Math.PI;function wi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Ie(s,t,e){return Math.max(t,Math.min(e,s))}function Ml(s,t){return(s%t+t)%t}function Id(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Fd(s,t,e){return s!==t?(e-s)/(t-s):0}function Os(s,t,e){return(1-e)*s+e*t}function Nd(s,t,e,i){return Os(s,t,1-Math.exp(-e*i))}function Od(s,t=1){return t-Math.abs(Ml(s,t*2)-t)}function kd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function zd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Hd(s,t){return s+Math.random()*(t-s)}function Gd(s){return s*(.5-Math.random())}function Vd(s){s!==void 0&&(jl=s);let t=jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wd(s){return s*Ns}function Xd(s){return s*Vs}function qd(s){return(s&s-1)===0&&s!==0}function Yd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $d(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Kd(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),v=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*v,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*v,o*c);break;case"ZYZ":s.set(l*v,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function pi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ti={DEG2RAD:Ns,RAD2DEG:Vs,generateUUID:wi,clamp:Ie,euclideanModulo:Ml,mapLinear:Id,inverseLerp:Fd,lerp:Os,damp:Nd,pingpong:Od,smoothstep:kd,smootherstep:zd,randInt:Bd,randFloat:Hd,randFloatSpread:Gd,seededRandom:Vd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Kd,normalize:le,denormalize:pi};class Q{constructor(t=0,e=0){Q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,i,n,r,a,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],g=n[0],m=n[3],p=n[6],w=n[1],y=n[4],x=n[7],P=n[2],A=n[5],C=n[8];return r[0]=a*g+o*w+l*P,r[3]=a*m+o*y+l*A,r[6]=a*p+o*x+l*C,r[1]=c*g+h*w+u*P,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*C,r[2]=d*g+f*w+v*P,r[5]=d*m+f*y+v*A,r[8]=d*p+f*x+v*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,v=e*u+i*d+n*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=u*g,t[1]=(n*c-h*i)*g,t[2]=(o*i-n*a)*g,t[3]=d*g,t[4]=(h*e-n*l)*g,t[5]=(n*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xa.makeScale(t,e)),this}rotate(t){return this.premultiply(xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xa=new $t;function Kh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jd(){const s=Ws("canvas");return s.style.display="block",s}const Zl={};function Is(s){s in Zl||(Zl[s]=!0,console.warn(s))}function Zd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Jd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?la:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Jl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],tc=[.3127,.329],ec=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[ds]:{primaries:Jl,whitePoint:tc,transfer:la,toXYZ:ec,fromXYZ:ic,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:Jl,whitePoint:tc,transfer:he,toXYZ:ec,fromXYZ:ic,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});let En;class tf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{En===void 0&&(En=Ws("canvas")),En.width=t.width,En.height=t.height;const i=En.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=En}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ef=0;class jh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(_a(n[a].image)):r.push(_a(n[a]))}else r=_a(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function _a(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nf=0;class Ce extends fs{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,i=Si,n=Si,r=Fe,a=Ji,o=oi,l=zi,c=Ce.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=wi(),this.name="",this.source=new jh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ta:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ta:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Nh;Ce.DEFAULT_ANISOTROPY=1;class Qt{constructor(t=0,e=0,i=0,n=1){Qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,P=(p+1)/2,A=(h+d)/4,C=(u+g)/4,R=(v+m)/4;return y>x&&y>P?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=A/i,r=C/i):x>P?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=A/n,r=R/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=C/r,n=R/r),this.set(i,n,r,e),this}let w=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-v)/w,this.y=(u-g)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sf extends fs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ce(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Re extends sf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Zh extends Ce{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rf extends Ce{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=r[a+0],f=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-o;const p=l*d+c*f+h*v+u*g,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),A=Math.atan2(P,p*w);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}const x=o*w;if(l=l*m+d*x,c=c*m+f*x,h=h*m+v*x,u=u*m+g*x,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new U,nc=new ps;class Js{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),or.subVectors(this.max,_s),An.subVectors(t.a,_s),Cn.subVectors(t.b,_s),Rn.subVectors(t.c,_s),Vi.subVectors(Cn,An),Wi.subVectors(Rn,Cn),an.subVectors(An,Rn);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-an.z,an.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,an.z,0,-an.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-an.y,an.x,0];return!Sa(e,An,Cn,Rn,or)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,An,Cn,Rn,or))?!1:(lr.crossVectors(Vi,Wi),e=[lr.x,lr.y,lr.z],Sa(e,An,Cn,Rn,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ri=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,ar=new Js,An=new U,Cn=new U,Rn=new U,Vi=new U,Wi=new U,an=new U,_s=new U,or=new U,lr=new U,on=new U;function Sa(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){on.fromArray(s,r);const o=n.x*Math.abs(on.x)+n.y*Math.abs(on.y)+n.z*Math.abs(on.z),l=t.dot(on),c=e.dot(on),h=i.dot(on);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const af=new Js,ys=new U,Ma=new U;class ca{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):af.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ys,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Ma)),this.expandByPoint(ys.copy(t.center).sub(Ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new U,wa=new U,cr=new U,Xi=new U,ba=new U,hr=new U,Ta=new U;class Jh{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){wa.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(wa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=Xi.dot(this.direction),l=-Xi.dot(cr),c=Xi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=r*h,u>=0)if(d>=-v)if(d<=v){const g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(wa).addScaledVector(cr,d),f}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),n=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,n,r){ba.subVectors(e,t),hr.subVectors(i,t),Ta.crossVectors(ba,hr);let a=this.direction.dot(Ta),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,t);const l=o*this.direction.dot(hr.crossVectors(Xi,hr));if(l<0)return null;const c=o*this.direction.dot(ba.cross(Xi));if(c<0||l+c>a)return null;const h=-o*Xi.dot(Ta);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,v,g,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,v,g,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Pn.setFromMatrixColumn(t,0).length(),r=1/Pn.setFromMatrixColumn(t,1).length(),a=1/Pn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){const d=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,lf)}lookAt(t,e,i){const n=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),qi.crossVectors(i,Je),qi.lengthSq()===0&&(Math.abs(i.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),qi.crossVectors(i,Je)),qi.normalize(),ur.crossVectors(Je,qi),n[0]=qi.x,n[4]=ur.x,n[8]=Je.x,n[1]=qi.y,n[5]=ur.y,n[9]=Je.y,n[2]=qi.z,n[6]=ur.z,n[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],w=i[3],y=i[7],x=i[11],P=i[15],A=n[0],C=n[4],R=n[8],M=n[12],_=n[1],E=n[5],D=n[9],I=n[13],k=n[2],X=n[6],B=n[10],K=n[14],H=n[3],ot=n[7],mt=n[11],ct=n[15];return r[0]=a*A+o*_+l*k+c*H,r[4]=a*C+o*E+l*X+c*ot,r[8]=a*R+o*D+l*B+c*mt,r[12]=a*M+o*I+l*K+c*ct,r[1]=h*A+u*_+d*k+f*H,r[5]=h*C+u*E+d*X+f*ot,r[9]=h*R+u*D+d*B+f*mt,r[13]=h*M+u*I+d*K+f*ct,r[2]=v*A+g*_+m*k+p*H,r[6]=v*C+g*E+m*X+p*ot,r[10]=v*R+g*D+m*B+p*mt,r[14]=v*M+g*I+m*K+p*ct,r[3]=w*A+y*_+x*k+P*H,r[7]=w*C+y*E+x*X+P*ot,r[11]=w*R+y*D+x*B+P*mt,r[15]=w*M+y*I+x*K+P*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+r*l*u-n*c*u-r*o*d+i*c*d+n*o*f-i*l*f)+g*(+e*l*f-e*c*d+r*a*d-n*a*f+n*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-n*o*h-e*l*u+e*o*d+n*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],w=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,y=v*d*c-h*m*c-v*l*f+a*m*f+h*l*p-a*d*p,x=h*g*c-v*u*c+v*o*f-a*g*f-h*o*p+a*u*p,P=v*u*l-h*g*l-v*o*d+a*g*d+h*o*m-a*u*m,A=e*w+i*y+n*x+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=w*C,t[1]=(g*d*r-u*m*r-g*n*f+i*m*f+u*n*p-i*d*p)*C,t[2]=(o*m*r-g*l*r+g*n*c-i*m*c-o*n*p+i*l*p)*C,t[3]=(u*l*r-o*d*r-u*n*c+i*d*c+o*n*f-i*l*f)*C,t[4]=y*C,t[5]=(h*m*r-v*d*r+v*n*f-e*m*f-h*n*p+e*d*p)*C,t[6]=(v*l*r-a*m*r-v*n*c+e*m*c+a*n*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*n*c-e*d*c-a*n*f+e*l*f)*C,t[8]=x*C,t[9]=(v*u*r-h*g*r-v*i*f+e*g*f+h*i*p-e*u*p)*C,t[10]=(a*g*r-v*o*r+v*i*c-e*g*c-a*i*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*C,t[12]=P*C,t[13]=(h*g*n-v*u*n+v*i*d-e*g*d-h*i*m+e*u*m)*C,t[14]=(v*o*n-a*g*n-v*i*l+e*g*l+a*i*m-e*o*m)*C,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*d+e*o*d)*C,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,v=r*u,g=a*h,m=a*u,p=o*u,w=l*c,y=l*h,x=l*u,P=i.x,A=i.y,C=i.z;return n[0]=(1-(g+p))*P,n[1]=(f+x)*P,n[2]=(v-y)*P,n[3]=0,n[4]=(f-x)*A,n[5]=(1-(d+p))*A,n[6]=(m+w)*A,n[7]=0,n[8]=(v+y)*C,n[9]=(m-w)*C,n[10]=(1-(d+g))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=Pn.set(n[0],n[1],n[2]).length();const a=Pn.set(n[4],n[5],n[6]).length(),o=Pn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],di.copy(this);const c=1/r,h=1/a,u=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Ni){const l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,v;if(o===Ni)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ea)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ni){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),d=(e+t)*c,f=(i+n)*h;let v,g;if(o===Ni)v=(a+r)*u,g=-2*u;else if(o===ea)v=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Pn=new U,di=new me,of=new U(0,0,0),lf=new U(1,1,1),qi=new U,ur=new U,Je=new U,sc=new me,rc=new ps;class Ti{constructor(t=0,e=0,i=0,n=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class Qh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cf=0;const ac=new U,Ln=new ps,Li=new me,dr=new U,Ss=new U,hf=new U,uf=new ps,oc=new U(1,0,0),lc=new U(0,1,0),cc=new U(0,0,1),hc={type:"added"},df={type:"removed"},Un={type:"childadded",child:null},Ea={type:"childremoved",child:null};class Ne extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new U,e=new Ti,i=new ps,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new $t}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.premultiply(Ln),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dr.copy(t):dr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ss,dr,this.up):Li.lookAt(dr,Ss,this.up),this.quaternion.setFromRotationMatrix(Li),n&&(Li.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(Li),this.quaternion.premultiply(Ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Un.child=t,this.dispatchEvent(Un),Un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new U,Ui=new U,Aa=new U,Di=new U,Dn=new U,In=new U,uc=new U,Ca=new U,Ra=new U,Pa=new U,La=new Qt,Ua=new Qt,Da=new Qt;class ai{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),fi.subVectors(t,e),n.cross(fi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){fi.subVectors(n,e),Ui.subVectors(i,e),Aa.subVectors(t,e);const a=fi.dot(fi),o=fi.dot(Ui),l=fi.dot(Aa),c=Ui.dot(Ui),h=Ui.dot(Aa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return La.setScalar(0),Ua.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,i),Da.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(La,r.x),a.addScaledVector(Ua,r.y),a.addScaledVector(Da,r.z),a}static isFrontFacing(t,e,i,n){return fi.subVectors(i,e),Ui.subVectors(t,e),fi.cross(Ui).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),fi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Dn.subVectors(n,i),In.subVectors(r,i),Ca.subVectors(t,i);const l=Dn.dot(Ca),c=In.dot(Ca);if(l<=0&&c<=0)return e.copy(i);Ra.subVectors(t,n);const h=Dn.dot(Ra),u=In.dot(Ra);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Dn,a);Pa.subVectors(t,r);const f=Dn.dot(Pa),v=In.dot(Pa);if(v>=0&&f<=v)return e.copy(r);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(In,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return uc.subVectors(r,n),o=(u-h)/(u-h+(f-v)),e.copy(n).addScaledVector(uc,o);const p=1/(m+g+d);return a=g*p,o=d*p,e.copy(i).addScaledVector(Dn,a).addScaledVector(In,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ia(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class at{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=Ml(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ia(a,r,t+1/3),this.g=Ia(a,r,t),this.b=Ia(a,r,t-1/3)}return ee.toWorkingColorSpace(this,n),this}setStyle(t,e=Te){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const i=tu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ee.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ie(Ve.r*255,0,255))*65536+Math.round(Ie(Ve.g*255,0,255))*256+Math.round(Ie(Ve.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ve.copy(this),e);const i=Ve.r,n=Ve.g,r=Ve.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Te){ee.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,n=Ve.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(fr);const i=Os(Yi.h,fr.h,e),n=Os(Yi.s,fr.s,e),r=Os(Yi.l,fr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new at;at.NAMES=tu;let ff=0;class Mn extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=wi(),this.name="",this.blending=Jn,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=xn,this.blendEquation=mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tn,this.stencilZFail=Tn,this.stencilZPass=Tn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(i.blending=this.blending),this.side!==en&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mo&&(i.blendSrc=this.blendSrc),this.blendDst!==xn&&(i.blendDst=this.blendDst),this.blendEquation!==mn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bi extends Mn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new U,pr=new Q;class se{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jo,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jo&&(t.usage=this.usage),t}}class eu extends se{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class iu extends se{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends se{constructor(t,e,i){super(new Float32Array(t),e,i)}}let pf=0;const ii=new me,Fa=new Ne,Fn=new U,Qe=new Js,Ms=new Js,Ue=new U;class ue extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kh(t)?iu:eu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fn).negate(),this.translate(Fn.x,Fn.y,Fn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(Qe.min,Ms.min),Qe.expandByPoint(Ue),Ue.addVectors(Qe.max,Ms.max),Qe.expandByPoint(Ue)):(Qe.expandByPoint(Ms.min),Qe.expandByPoint(Ms.max))}Qe.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(Fn.fromBufferAttribute(t,c),Ue.add(Fn)),n=Math.max(n,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new U,l[R]=new U;const c=new U,h=new U,u=new U,d=new Q,f=new Q,v=new Q,g=new U,m=new U;function p(R,M,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),v.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const E=1/(f.x*v.y-v.x*f.y);isFinite(E)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(E),o[R].add(g),o[M].add(g),o[_].add(g),l[R].add(m),l[M].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,M=w.length;R<M;++R){const _=w[R],E=_.start,D=_.count;for(let I=E,k=E+D;I<k;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new U,x=new U,P=new U,A=new U;function C(R){P.fromBufferAttribute(n,R),A.copy(P);const M=o[R];y.copy(M),y.sub(P.multiplyScalar(P.dot(M))).normalize(),x.crossVectors(A,M);const E=x.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,E)}for(let R=0,M=w.length;R<M;++R){const _=w[R],E=_.start,D=_.count;for(let I=E,k=E+D;I<k;I+=3)C(t.getX(I+0)),C(t.getX(I+1)),C(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dc=new me,ln=new Jh,mr=new ca,fc=new U,vr=new U,gr=new U,xr=new U,Na=new U,_r=new U,pc=new U,yr=new U;class W extends Ne{constructor(t=new ue,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Na.fromBufferAttribute(u,t),a?_r.addScaledVector(Na,h):_r.addScaledVector(Na.sub(e),h))}e.add(_r)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(r),ln.copy(t.ray).recast(t.near),!(mr.containsPoint(ln.origin)===!1&&(ln.intersectSphere(mr,fc)===null||ln.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(dc.copy(r).invert(),ln.copy(t.ray).applyMatrix4(dc),!(i.boundingBox!==null&&ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ln)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=a[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=w,P=y;x<P;x+=3){const A=o.getX(x),C=o.getX(x+1),R=o.getX(x+2);n=Sr(this,p,t,i,c,h,u,A,C,R),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const w=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);n=Sr(this,a,t,i,c,h,u,w,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=a[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=w,P=y;x<P;x+=3){const A=x,C=x+1,R=x+2;n=Sr(this,p,t,i,c,h,u,A,C,R),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const w=m,y=m+1,x=m+2;n=Sr(this,a,t,i,c,h,u,w,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function mf(s,t,e,i,n,r,a,o){let l;if(t.side===We?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===en,o),l===null)return null;yr.copy(o),yr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:s}}function Sr(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,vr),s.getVertexPosition(l,gr),s.getVertexPosition(c,xr);const h=mf(s,t,e,i,vr,gr,xr,pc);if(h){const u=new U;ai.getBarycoord(pc,vr,gr,xr,u),n&&(h.uv=ai.getInterpolatedAttribute(n,o,l,c,u,new Q)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,l,c,u,new Q)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};ai.getNormal(vr,gr,xr,d.normal),h.face=d,h.barycoord=u}return h}class De extends ue{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,n,a,2),v("x","z","y",1,-1,t,i,-e,n,a,3),v("x","y","z",1,-1,t,e,i,n,r,4),v("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function v(g,m,p,w,y,x,P,A,C,R,M){const _=x/C,E=P/R,D=x/2,I=P/2,k=A/2,X=C+1,B=R+1;let K=0,H=0;const ot=new U;for(let mt=0;mt<B;mt++){const ct=mt*E-I;for(let Ft=0;Ft<X;Ft++){const Xt=Ft*_-D;ot[g]=Xt*w,ot[m]=ct*y,ot[p]=k,c.push(ot.x,ot.y,ot.z),ot[g]=0,ot[m]=0,ot[p]=A>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Ft/C),u.push(1-mt/R),K+=1}}for(let mt=0;mt<R;mt++)for(let ct=0;ct<C;ct++){const Ft=d+ct+X*mt,Xt=d+ct+X*(mt+1),$=d+(ct+1)+X*(mt+1),nt=d+(ct+1)+X*mt;l.push(Ft,Xt,nt),l.push(Xt,$,nt),H+=6}o.addGroup(f,H,M),f+=H,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const i=cs(s[e]);for(const n in i)t[n]=i[n]}return t}function vf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const ia={clone:cs,merge:$e};var gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mt extends Mn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class su extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new U,mc=new Q,vc=new Q;class we extends su{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,mc,vc),e.subVectors(vc,mc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Nn=-90,On=1;class _f extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new we(Nn,On,t,e);n.layers=this.layers,this.add(n);const r=new we(Nn,On,t,e);r.layers=this.layers,this.add(r);const a=new we(Nn,On,t,e);a.layers=this.layers,this.add(a);const o=new we(Nn,On,t,e);o.layers=this.layers,this.add(o);const l=new we(Nn,On,t,e);l.layers=this.layers,this.add(l);const c=new we(Nn,On,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class ru extends Ce{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yf extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ru(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new De(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Oi});r.uniforms.tEquirect.value=e;const a=new W(n,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Fe),new _f(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const Oa=new U,Sf=new U,Mf=new $t;class fn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Oa.subVectors(i,e).cross(Sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Oa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Mf.getNormalMatrix(t),n=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cn=new ca,Mr=new U;class wl{constructor(t=new fn,e=new fn,i=new fn,n=new fn,r=new fn,a=new fn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],v=n[9],g=n[10],m=n[11],p=n[12],w=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-r,d-c,m-f,x-p).normalize(),i[1].setComponents(l+r,d+c,m+f,x+p).normalize(),i[2].setComponents(l+a,d+h,m+v,x+w).normalize(),i[3].setComponents(l-a,d-h,m-v,x-w).normalize(),i[4].setComponents(l-o,d-u,m-g,x-y).normalize(),e===Ni)i[5].setComponents(l+o,d+u,m+g,x+y).normalize();else if(e===ea)i[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cn)}intersectsSprite(t){return cn.center.set(0,0,0),cn.radius=.7071067811865476,cn.applyMatrix4(t.matrixWorld),this.intersectsSphere(cn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Mr.x=n.normal.x>0?t.max.x:t.min.x,Mr.y=n.normal.y>0?t.max.y:t.min.y,Mr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function au(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wf(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}class kt extends ue{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const w=p*d-a;for(let y=0;y<c;y++){const x=y*u-r;v.push(x,-w,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const y=w+c*p,x=w+c*(p+1),P=w+1+c*(p+1),A=w+1+c*p;f.push(y,x,A),f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kt(t.width,t.height,t.widthSegments,t.heightSegments)}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,$f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,Mp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tm=`uniform vec3 color;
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
}`,em=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:bf,alphahash_pars_fragment:Tf,alphamap_fragment:Ef,alphamap_pars_fragment:Af,alphatest_fragment:Cf,alphatest_pars_fragment:Rf,aomap_fragment:Pf,aomap_pars_fragment:Lf,batching_pars_vertex:Uf,batching_vertex:Df,begin_vertex:If,beginnormal_vertex:Ff,bsdfs:Nf,iridescence_fragment:Of,bumpmap_pars_fragment:kf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Gf,color_fragment:Vf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:qf,common:Yf,cube_uv_reflection_fragment:$f,defaultnormal_vertex:Kf,displacementmap_pars_vertex:jf,displacementmap_vertex:Zf,emissivemap_fragment:Jf,emissivemap_pars_fragment:Qf,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:ip,envmap_common_pars_fragment:np,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:vp,envmap_vertex:ap,fog_vertex:op,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:dp,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:gp,lights_toon_pars_fragment:xp,lights_phong_fragment:_p,lights_phong_pars_fragment:yp,lights_physical_fragment:Sp,lights_physical_pars_fragment:Mp,lights_fragment_begin:wp,lights_fragment_maps:bp,lights_fragment_end:Tp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Rp,map_fragment:Pp,map_pars_fragment:Lp,map_particle_fragment:Up,map_particle_pars_fragment:Dp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Np,morphcolor_vertex:Op,morphnormal_vertex:kp,morphtarget_pars_vertex:zp,morphtarget_vertex:Bp,normal_fragment_begin:Hp,normal_fragment_maps:Gp,normal_pars_fragment:Vp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:Qp,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:i0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:v0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:y0,uv_vertex:S0,worldpos_vertex:M0,background_vert:w0,background_frag:b0,backgroundCube_vert:T0,backgroundCube_frag:E0,cube_vert:A0,cube_frag:C0,depth_vert:R0,depth_frag:P0,distanceRGBA_vert:L0,distanceRGBA_frag:U0,equirect_vert:D0,equirect_frag:I0,linedashed_vert:F0,linedashed_frag:N0,meshbasic_vert:O0,meshbasic_frag:k0,meshlambert_vert:z0,meshlambert_frag:B0,meshmatcap_vert:H0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:$0,meshtoon_vert:K0,meshtoon_frag:j0,points_vert:Z0,points_frag:J0,shadow_vert:Q0,shadow_frag:tm,sprite_vert:em,sprite_frag:im},vt={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},yi={basic:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new at(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:$e([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:$e([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new at(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:$e([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:$e([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:$e([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:$e([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:$e([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:$e([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:$e([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:$e([vt.lights,vt.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};yi.physical={uniforms:$e([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const wr={r:0,b:0,g:0},hn=new Ti,nm=new me;function sm(s,t,e,i,n,r,a){const o=new at(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function g(w){let y=!1;const x=v(w);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,y){const x=v(y);x&&(x.isCubeTexture||x.mapping===oa)?(h===void 0&&(h=new W(new De(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:cs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),hn.copy(y.backgroundRotation),hn.x*=-1,hn.y*=-1,hn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hn.y*=-1,hn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(hn)),h.material.toneMapped=ee.getTransfer(x.colorSpace)!==he,(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new W(new kt(2,2),new Mt({name:"BackgroundMaterial",uniforms:cs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ee.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,y){w.getRGB(wr,nu(s)),i.buffers.color.setClear(wr.r,wr.g,wr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:g,addToRenderList:m}}function rm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let r=n,a=!1;function o(_,E,D,I,k){let X=!1;const B=u(I,D,E);r!==B&&(r=B,c(r.object)),X=f(_,I,D,k),X&&v(_,I,D,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(_,E,D,I),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,E,D){const I=D.wireframe===!0;let k=i[_.id];k===void 0&&(k={},i[_.id]=k);let X=k[E.id];X===void 0&&(X={},k[E.id]=X);let B=X[I];return B===void 0&&(B=d(l()),X[I]=B),B}function d(_){const E=[],D=[],I=[];for(let k=0;k<e;k++)E[k]=0,D[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,E,D,I){const k=r.attributes,X=E.attributes;let B=0;const K=D.getAttributes();for(const H in K)if(K[H].location>=0){const mt=k[H];let ct=X[H];if(ct===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),mt===void 0||mt.attribute!==ct||ct&&mt.data!==ct.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function v(_,E,D,I){const k={},X=E.attributes;let B=0;const K=D.getAttributes();for(const H in K)if(K[H].location>=0){let mt=X[H];mt===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor));const ct={};ct.attribute=mt,mt&&mt.data&&(ct.data=mt.data),k[H]=ct,B++}r.attributes=k,r.attributesNum=B,r.index=I}function g(){const _=r.newAttributes;for(let E=0,D=_.length;E<D;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){const D=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;D[_]=1,I[_]===0&&(s.enableVertexAttribArray(_),I[_]=1),k[_]!==E&&(s.vertexAttribDivisor(_,E),k[_]=E)}function w(){const _=r.newAttributes,E=r.enabledAttributes;for(let D=0,I=E.length;D<I;D++)E[D]!==_[D]&&(s.disableVertexAttribArray(D),E[D]=0)}function y(_,E,D,I,k,X,B){B===!0?s.vertexAttribIPointer(_,E,D,k,X):s.vertexAttribPointer(_,E,D,I,k,X)}function x(_,E,D,I){g();const k=I.attributes,X=D.getAttributes(),B=E.defaultAttributeValues;for(const K in X){const H=X[K];if(H.location>=0){let ot=k[K];if(ot===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor)),ot!==void 0){const mt=ot.normalized,ct=ot.itemSize,Ft=t.get(ot);if(Ft===void 0)continue;const Xt=Ft.buffer,$=Ft.type,nt=Ft.bytesPerElement,Et=$===s.INT||$===s.UNSIGNED_INT||ot.gpuType===vl;if(ot.isInterleavedBufferAttribute){const ft=ot.data,Nt=ft.stride,Vt=ot.offset;if(ft.isInstancedInterleavedBuffer){for(let Ht=0;Ht<H.locationSize;Ht++)p(H.location+Ht,ft.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ht=0;Ht<H.locationSize;Ht++)m(H.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let Ht=0;Ht<H.locationSize;Ht++)y(H.location+Ht,ct/H.locationSize,$,mt,Nt*nt,(Vt+ct/H.locationSize*Ht)*nt,Et)}else{if(ot.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)p(H.location+ft,ot.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let ft=0;ft<H.locationSize;ft++)y(H.location+ft,ct/H.locationSize,$,mt,ct*nt,ct/H.locationSize*ft*nt,Et)}}else if(B!==void 0){const mt=B[K];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(H.location,mt);break;case 3:s.vertexAttrib3fv(H.location,mt);break;case 4:s.vertexAttrib4fv(H.location,mt);break;default:s.vertexAttrib1fv(H.location,mt)}}}}w()}function P(){R();for(const _ in i){const E=i[_];for(const D in E){const I=E[D];for(const k in I)h(I[k].object),delete I[k];delete E[D]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;const E=i[_.id];for(const D in E){const I=E[D];for(const k in I)h(I[k].object),delete I[k];delete E[D]}delete i[_.id]}function C(_){for(const E in i){const D=i[E];if(D[_.id]===void 0)continue;const I=D[_.id];for(const k in I)h(I[k].object),delete I[k];delete D[_.id]}}function R(){M(),a=!0,r!==n&&(r=n,c(r.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:w}}function am(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)a(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function om(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(C){return!(C!==oi&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const R=C===Be&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zi&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Fi&&!R)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function lm(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new fn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||v===null||v.length===0||r&&!m)r?h(null):c();else{const w=r?0:i,y=w*4;let x=p.clippingState||null;l.value=x,x=h(v,d,y,f);for(let P=0;P!==y;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==g;++y,x+=4)a.copy(u[y]).applyMatrix4(w,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function cm(s){let t=new WeakMap;function e(a,o){return o===wo?a.mapping=rs:o===bo&&(a.mapping=as),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===wo||o===bo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new yf(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class sn extends su{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const $n=4,gc=[.125,.215,.35,.446,.526,.582],vn=20,ka=new sn,xc=new at;let za=null,Ba=0,Ha=0,Ga=!1;const pn=(1+Math.sqrt(5))/2,kn=1/pn,_c=[new U(-pn,kn,0),new U(pn,kn,0),new U(-kn,0,pn),new U(kn,0,pn),new U(0,pn,-kn),new U(0,pn,kn),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Qo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,Ba,Ha),this._renderer.xr.enabled=Ga,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Be,format:oi,colorSpace:ds,depthBuffer:!1},n=yc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hm(r)),this._blurMaterial=um(r,t,e)}return n}_compileMaterial(t){const e=new W(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,i,n){const o=new we(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xc),h.toneMapping=Mi,h.autoClear=!1;const f=new bi({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),v=new W(new De,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(xc),g=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;br(n,w*y,p>2?y:0,y,y),h.setRenderTarget(n),g&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===rs||t.mapping===as;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;br(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ka)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_c[(n-r-1)%_c.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new W(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vn-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):vn;m>vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vn}`);const p=[];let w=0;for(let C=0;C<vn;++C){const R=C/g,M=Math.exp(-R*R/2);p.push(M),C===0?w+=M:C<m&&(w+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=v,d.mipInt.value=y-i;const x=this._sizeLods[n],P=3*x*(n>y-$n?n-y+$n:0),A=4*(this._cubeSize-x);br(e,P,A,3*x,2*x),l.setRenderTarget(e),l.render(u,ka)}}function hm(s){const t=[],e=[],i=[];let n=s;const r=s-$n+1+gc.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>s-$n?l=gc[a-s+$n-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,w=new Float32Array(g*v*f),y=new Float32Array(m*v*f),x=new Float32Array(p*v*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,R=A>2?0:-1,M=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];w.set(M,g*v*A),y.set(d,m*v*A);const _=[A,A,A,A,A,A];x.set(_,p*v*A)}const P=new ue;P.setAttribute("position",new se(w,g)),P.setAttribute("uv",new se(y,m)),P.setAttribute("faceIndex",new se(x,p)),t.push(P),n>$n&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yc(s,t,e){const i=new Re(s,t,e);return i.texture.mapping=oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function br(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function um(s,t,e){const i=new Float32Array(vn),n=new U(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Sc(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Mc(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function dm(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===wo||l===bo,h=l===rs||l===as;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Qo(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Qo(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function fm(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Is("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function pm(s,t,e,i){const n={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",a),delete n[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const v in d)t.update(d[v],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const g=f[v];for(let m=0,p=g.length;m<p;m++)t.update(g[m],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,v=u.attributes.position;let g=0;if(f!==null){const w=f.array;g=f.version;for(let y=0,x=w.length;y<x;y+=3){const P=w[y+0],A=w[y+1],C=w[y+2];d.push(P,A,A,C,C,P)}}else if(v!==void 0){const w=v.array;g=v.version;for(let y=0,x=w.length/3-1;y<x;y+=3){const P=y+0,A=y+1,C=y+2;d.push(P,A,A,C,C,P)}}else return;const m=new(Kh(d)?iu:eu)(d,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function mm(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,v){v!==0&&(s.drawElementsInstanced(i,f,r,d*a,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function u(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,v);let p=0;for(let w=0;w<v;w++)p+=f[w]*g[w];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function gm(s,t,e){const i=new WeakMap,n=new Qt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let _=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;v===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let P=o.attributes.position.count*x,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*A*4*u),R=new Zh(C,P,A,u);R.type=Fi,R.needsUpdate=!0;const M=x*4;for(let E=0;E<u;E++){const D=p[E],I=w[E],k=y[E],X=P*A*4*E;for(let B=0;B<D.count;B++){const K=B*M;v===!0&&(n.fromBufferAttribute(D,B),C[X+K+0]=n.x,C[X+K+1]=n.y,C[X+K+2]=n.z,C[X+K+3]=0),g===!0&&(n.fromBufferAttribute(I,B),C[X+K+4]=n.x,C[X+K+5]=n.y,C[X+K+6]=n.z,C[X+K+7]=0),m===!0&&(n.fromBufferAttribute(k,B),C[X+K+8]=n.x,C[X+K+9]=n.y,C[X+K+10]=n.z,C[X+K+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new Q(P,A)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function xm(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class ou extends Ce{constructor(t,e,i,n,r,a,o,l,c,h=Qn){if(h!==Qn&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Qn&&(i=_n),i===void 0&&h===ls&&(i=os),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lu=new Ce,wc=new ou(1,1),cu=new Zh,hu=new rf,uu=new ru,bc=[],Tc=[],Ec=new Float32Array(16),Ac=new Float32Array(9),Cc=new Float32Array(4);function ms(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=bc[n];if(r===void 0&&(r=new Float32Array(n),bc[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function ha(s,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function _m(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function wm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Cc.set(i),s.uniformMatrix2fv(this.addr,!1,Cc),Le(e,i)}}function bm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Ac.set(i),s.uniformMatrix3fv(this.addr,!1,Ac),Le(e,i)}}function Tm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Ec.set(i),s.uniformMatrix4fv(this.addr,!1,Ec),Le(e,i)}}function Em(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Pm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Im(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(wc.compareFunction=$h,r=wc):r=lu,e.setTexture2D(t||r,n)}function Fm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||hu,n)}function Nm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||uu,n)}function Om(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||cu,n)}function km(s){switch(s){case 5126:return _m;case 35664:return ym;case 35665:return Sm;case 35666:return Mm;case 35674:return wm;case 35675:return bm;case 35676:return Tm;case 5124:case 35670:return Em;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Pm;case 36294:return Lm;case 36295:return Um;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(s,t){s.uniform1fv(this.addr,t)}function Bm(s,t){const e=ms(t,this.size,2);s.uniform2fv(this.addr,e)}function Hm(s,t){const e=ms(t,this.size,3);s.uniform3fv(this.addr,e)}function Gm(s,t){const e=ms(t,this.size,4);s.uniform4fv(this.addr,e)}function Vm(s,t){const e=ms(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Wm(s,t){const e=ms(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Xm(s,t){const e=ms(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qm(s,t){s.uniform1iv(this.addr,t)}function Ym(s,t){s.uniform2iv(this.addr,t)}function $m(s,t){s.uniform3iv(this.addr,t)}function Km(s,t){s.uniform4iv(this.addr,t)}function jm(s,t){s.uniform1uiv(this.addr,t)}function Zm(s,t){s.uniform2uiv(this.addr,t)}function Jm(s,t){s.uniform3uiv(this.addr,t)}function Qm(s,t){s.uniform4uiv(this.addr,t)}function tv(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||lu,r[a])}function ev(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||hu,r[a])}function iv(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||uu,r[a])}function nv(s,t,e){const i=this.cache,n=t.length,r=ha(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||cu,r[a])}function sv(s){switch(s){case 5126:return zm;case 35664:return Bm;case 35665:return Hm;case 35666:return Gm;case 35674:return Vm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return $m;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Zm;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return nv}}class rv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=km(e.type)}}class av{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}}class ov{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function Rc(s,t){s.seq.push(t),s.map[t.id]=t}function lv(s,t,e){const i=s.name,n=i.length;for(Va.lastIndex=0;;){const r=Va.exec(i),a=Va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Rc(e,c===void 0?new rv(o,s,t):new av(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new ov(o),Rc(e,u)),e=u}}}class Jr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);lv(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Pc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const cv=37297;let hv=0;function uv(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Lc=new $t;function dv(s){ee._getMatrix(Lc,ee.workingColorSpace,s);const t=`mat3( ${Lc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case la:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Uc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+uv(s.getShaderSource(t),a)}else return n}function fv(s,t){const e=dv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pv(s,t){let e;switch(t){case gd:e="Linear";break;case xd:e="Reinhard";break;case _d:e="Cineon";break;case Fh:e="ACESFilmic";break;case Sd:e="AgX";break;case Md:e="Neutral";break;case yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new U;function mv(){ee.getLuminanceCoefficients(Tr);const s=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function gv(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xv(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Fs(s){return s!==""}function Dc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ic(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(s){return s.replace(_v,Sv)}const yv=new Map;function Sv(s,t){let e=jt[t];if(e===void 0){const i=yv.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(s){return s.replace(Mv,wv)}function wv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Nc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function bv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Tv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ev(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function Av(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case md:t="ENVMAP_BLENDING_MIX";break;case vd:t="ENVMAP_BLENDING_ADD";break}return t}function Cv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Rv(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=bv(e),c=Tv(e),h=Ev(e),u=Av(e),d=Cv(e),f=vv(e),v=gv(r),g=n.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(m=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=tl(a),a=Dc(a,e),a=Ic(a,e),o=tl(o),o=Dc(o,e),o=Ic(o,e),a=Fc(a),o=Fc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=w+m+a,x=w+p+o,P=Pc(n,n.VERTEX_SHADER,y),A=Pc(n,n.FRAGMENT_SHADER,x);n.attachShader(g,P),n.attachShader(g,A),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function C(E){if(s.debug.checkShaderErrors){const D=n.getProgramInfoLog(g).trim(),I=n.getShaderInfoLog(P).trim(),k=n.getShaderInfoLog(A).trim();let X=!0,B=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,P,A);else{const K=Uc(n,P,"vertex"),H=Uc(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+K+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||k==="")&&(B=!1);B&&(E.diagnostics={runnable:X,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:k,prefix:p}})}n.deleteShader(P),n.deleteShader(A),R=new Jr(n,g),M=xv(n,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(g,cv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=A,this}let Pv=0;class Lv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Uv(t),e.set(t,i)),i}}class Uv{constructor(t){this.id=Pv++,this.code=t,this.usedTimes=0}}function Dv(s,t,e,i,n,r,a){const o=new Qh,l=new Lv,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,E,D,I){const k=D.fog,X=I.geometry,B=M.isMeshStandardMaterial?D.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),H=K&&K.mapping===oa?K.image.height:null,ot=v[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ct=mt!==void 0?mt.length:0;let Ft=0;X.morphAttributes.position!==void 0&&(Ft=1),X.morphAttributes.normal!==void 0&&(Ft=2),X.morphAttributes.color!==void 0&&(Ft=3);let Xt,$,nt,Et;if(ot){const oe=yi[ot];Xt=oe.vertexShader,$=oe.fragmentShader}else Xt=M.vertexShader,$=M.fragmentShader,l.update(M),nt=l.getVertexShaderID(M),Et=l.getFragmentShaderID(M);const ft=s.getRenderTarget(),Nt=s.state.buffers.depth.getReversed(),Vt=I.isInstancedMesh===!0,Ht=I.isBatchedMesh===!0,te=!!M.map,tt=!!M.matcap,ht=!!K,L=!!M.aoMap,Dt=!!M.lightMap,st=!!M.bumpMap,Tt=!!M.normalMap,pt=!!M.displacementMap,zt=!!M.emissiveMap,wt=!!M.metalnessMap,T=!!M.roughnessMap,S=M.anisotropy>0,z=M.clearcoat>0,j=M.dispersion>0,et=M.iridescence>0,Z=M.sheen>0,Rt=M.transmission>0,gt=S&&!!M.anisotropyMap,bt=z&&!!M.clearcoatMap,Zt=z&&!!M.clearcoatNormalMap,lt=z&&!!M.clearcoatRoughnessMap,At=et&&!!M.iridescenceMap,Bt=et&&!!M.iridescenceThicknessMap,Gt=Z&&!!M.sheenColorMap,Ct=Z&&!!M.sheenRoughnessMap,Jt=!!M.specularMap,Kt=!!M.specularColorMap,de=!!M.specularIntensityMap,F=Rt&&!!M.transmissionMap,xt=Rt&&!!M.thicknessMap,q=!!M.gradientMap,J=!!M.alphaMap,St=M.alphaTest>0,_t=!!M.alphaHash,qt=!!M.extensions;let Se=Mi;M.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Se=s.toneMapping);const He={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:$,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&I._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&I.instanceColor!==null,instancingMorph:Vt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ft===null?s.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ds,alphaToCoverage:!!M.alphaToCoverage,map:te,matcap:tt,envMap:ht,envMapMode:ht&&K.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Dt,bumpMap:st,normalMap:Tt,displacementMap:d&&pt,emissiveMap:zt,normalMapObjectSpace:Tt&&M.normalMapType===Ed,normalMapTangentSpace:Tt&&M.normalMapType===Yh,metalnessMap:wt,roughnessMap:T,anisotropy:S,anisotropyMap:gt,clearcoat:z,clearcoatMap:bt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:lt,dispersion:j,iridescence:et,iridescenceMap:At,iridescenceThicknessMap:Bt,sheen:Z,sheenColorMap:Gt,sheenRoughnessMap:Ct,specularMap:Jt,specularColorMap:Kt,specularIntensityMap:de,transmission:Rt,transmissionMap:F,thicknessMap:xt,gradientMap:q,opaque:M.transparent===!1&&M.blending===Jn&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:St,alphaHash:_t,combine:M.combine,mapUv:te&&g(M.map.channel),aoMapUv:L&&g(M.aoMap.channel),lightMapUv:Dt&&g(M.lightMap.channel),bumpMapUv:st&&g(M.bumpMap.channel),normalMapUv:Tt&&g(M.normalMap.channel),displacementMapUv:pt&&g(M.displacementMap.channel),emissiveMapUv:zt&&g(M.emissiveMap.channel),metalnessMapUv:wt&&g(M.metalnessMap.channel),roughnessMapUv:T&&g(M.roughnessMap.channel),anisotropyMapUv:gt&&g(M.anisotropyMap.channel),clearcoatMapUv:bt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&g(M.sheenRoughnessMap.channel),specularMapUv:Jt&&g(M.specularMap.channel),specularColorMapUv:Kt&&g(M.specularColorMap.channel),specularIntensityMapUv:de&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:xt&&g(M.thicknessMap.channel),alphaMapUv:J&&g(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Tt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!X.attributes.uv&&(te||J),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:I.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Ft,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:te&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===he,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===he,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xe,flipSided:M.side===We,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const E in M.defines)_.push(E),_.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(w(_,M),y(_,M),_.push(s.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function w(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const _=v[M.type];let E;if(_){const D=yi[_];E=ia.clone(D.uniforms)}else E=M.uniforms;return E}function P(M,_){let E;for(let D=0,I=h.length;D<I;D++){const k=h[D];if(k.cacheKey===_){E=k,++E.usedTimes;break}}return E===void 0&&(E=new Rv(s,_,M,r),h.push(E)),E}function A(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function Iv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Fv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Oc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kc(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,f,v,g,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function o(u,d,f,v,g,m){const p=a(u,d,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,v,g,m){const p=a(u,d,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Fv),i.length>1&&i.sort(d||Oc),n.length>1&&n.sort(d||Oc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function Nv(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new kc,s.set(i,[a])):n>=r.length?(a=new kc,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ov(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new at};break;case"SpotLight":e={position:new U,direction:new U,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new at,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new at,groundColor:new at};break;case"RectAreaLight":e={color:new at,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function kv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let zv=0;function Bv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Hv(s){const t=new Ov,e=kv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const n=new U,r=new me,a=new me;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,w=0,y=0,x=0,P=0,A=0,C=0;c.sort(Bv);for(let M=0,_=c.length;M<_;M++){const E=c[M],D=E.color,I=E.intensity,k=E.distance,X=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*I,u+=D.g*I,d+=D.b*I;else if(E.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(E.sh.coefficients[B],I);C++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const K=E.shadow,H=e.get(E);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=E.shadow.matrix,w++}i.directional[f]=B,f++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(D).multiplyScalar(I),B.distance=k,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,i.spot[g]=B;const K=E.shadow;if(E.map&&(i.spotLightMap[P]=E.map,P++,K.updateMatrices(E),E.castShadow&&A++),i.spotLightMatrix[g]=K.matrix,E.castShadow){const H=e.get(E);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=X,x++}g++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(D).multiplyScalar(I),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=B,m++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const K=E.shadow,H=e.get(E);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[v]=H,i.pointShadowMap[v]=X,i.pointShadowMatrix[v]=E.shadow.matrix,y++}i.point[v]=B,v++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(I),B.groundColor.copy(E.groundColor).multiplyScalar(I),i.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==v||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==P||R.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,R.directionalLength=f,R.pointLength=v,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=P,R.numLightProbes=C,i.version=zv++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const y=c[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function zc(s){const t=new Hv(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gv(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new zc(s),t.set(n,[o])):r>=a.length?(o=new zc(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Vv extends Mn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wv extends Mn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function Yv(s,t,e){let i=new wl;const n=new Q,r=new Q,a=new Qt,o=new Vv({depthPacking:Td}),l=new Wv,c={},h=e.maxTextureSize,u={[en]:We,[We]:en,[xe]:xe},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new ue;v.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new W(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let p=this.type;this.render=function(A,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=s.getRenderTarget(),_=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Oi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==Ii&&this.type===Ii,k=p===Ii&&this.type!==Ii;for(let X=0,B=A.length;X<B;X++){const K=A[X],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const ot=H.getFrameExtents();if(n.multiply(ot),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ot.x),n.x=r.x*ot.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ot.y),n.y=r.y*ot.y,H.mapSize.y=r.y)),H.map===null||I===!0||k===!0){const ct=this.type!==Ii?{minFilter:Ke,magFilter:Ke}:{};H.map!==null&&H.map.dispose(),H.map=new Re(n.x,n.y,ct),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const mt=H.getViewportCount();for(let ct=0;ct<mt;ct++){const Ft=H.getViewport(ct);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),D.viewport(a),H.updateMatrices(K,ct),i=H.getFrustum(),x(C,R,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Ii&&w(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,_,E)};function w(A,C){const R=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Re(n.x,n.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,R,d,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,R,f,g,null)}function y(A,C,R,M){let _=null;const E=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)_=E;else if(_=R.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const D=_.uuid,I=C.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let X=k[I];X===void 0&&(X=_.clone(),k[I]=X,C.addEventListener("dispose",P)),_=X}if(_.visible=C.visible,_.wireframe=C.wireframe,M===Ii?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=s.properties.get(_);D.light=R}return _}function x(A,C,R,M,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Ii)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const I=t.update(A),k=A.material;if(Array.isArray(k)){const X=I.groups;for(let B=0,K=X.length;B<K;B++){const H=X[B],ot=k[H.materialIndex];if(ot&&ot.visible){const mt=y(A,ot,M,_);A.onBeforeShadow(s,A,C,R,I,mt,H),s.renderBufferDirect(R,null,I,mt,A,H),A.onAfterShadow(s,A,C,R,I,mt,H)}}}else if(k.visible){const X=y(A,k,M,_);A.onBeforeShadow(s,A,C,R,I,X,null),s.renderBufferDirect(R,null,I,X,A,null),A.onAfterShadow(s,A,C,R,I,X,null)}}const D=A.children;for(let I=0,k=D.length;I<k;I++)x(D[I],C,R,M,_)}function P(A){A.target.removeEventListener("dispose",P);for(const R in c){const M=c[R],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const $v={[vo]:go,[xo]:So,[_o]:Mo,[ss]:yo,[go]:vo,[So]:xo,[Mo]:_o,[yo]:ss};function Kv(s,t){function e(){let F=!1;const xt=new Qt;let q=null;const J=new Qt(0,0,0,0);return{setMask:function(St){q!==St&&!F&&(s.colorMask(St,St,St,St),q=St)},setLocked:function(St){F=St},setClear:function(St,_t,qt,Se,He){He===!0&&(St*=Se,_t*=Se,qt*=Se),xt.set(St,_t,qt,Se),J.equals(xt)===!1&&(s.clearColor(St,_t,qt,Se),J.copy(xt))},reset:function(){F=!1,q=null,J.set(-1,0,0,0)}}}function i(){let F=!1,xt=!1,q=null,J=null,St=null;return{setReversed:function(_t){if(xt!==_t){const qt=t.get("EXT_clip_control");xt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Se=St;St=null,this.setClear(Se)}xt=_t},getReversed:function(){return xt},setTest:function(_t){_t?ft(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(_t){q!==_t&&!F&&(s.depthMask(_t),q=_t)},setFunc:function(_t){if(xt&&(_t=$v[_t]),J!==_t){switch(_t){case vo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case xo:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case So:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=_t}},setLocked:function(_t){F=_t},setClear:function(_t){St!==_t&&(xt&&(_t=1-_t),s.clearDepth(_t),St=_t)},reset:function(){F=!1,q=null,J=null,St=null,xt=!1}}}function n(){let F=!1,xt=null,q=null,J=null,St=null,_t=null,qt=null,Se=null,He=null;return{setTest:function(oe){F||(oe?ft(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(oe){xt!==oe&&!F&&(s.stencilMask(oe),xt=oe)},setFunc:function(oe,ci,Ai){(q!==oe||J!==ci||St!==Ai)&&(s.stencilFunc(oe,ci,Ai),q=oe,J=ci,St=Ai)},setOp:function(oe,ci,Ai){(_t!==oe||qt!==ci||Se!==Ai)&&(s.stencilOp(oe,ci,Ai),_t=oe,qt=ci,Se=Ai)},setLocked:function(oe){F=oe},setClear:function(oe){He!==oe&&(s.clearStencil(oe),He=oe)},reset:function(){F=!1,xt=null,q=null,J=null,St=null,_t=null,qt=null,Se=null,He=null}}}const r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,w=null,y=null,x=null,P=null,A=null,C=new at(0,0,0),R=0,M=!1,_=null,E=null,D=null,I=null,k=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=K>=2);let ot=null,mt={};const ct=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),Xt=new Qt().fromArray(ct),$=new Qt().fromArray(Ft);function nt(F,xt,q,J){const St=new Uint8Array(4),_t=s.createTexture();s.bindTexture(F,_t),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<q;qt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(xt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return _t}const Et={};Et[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(s.DEPTH_TEST),a.setFunc(ss),st(!1),Tt(Xl),ft(s.CULL_FACE),L(Oi);function ft(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Nt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Vt(F,xt){return u[F]!==xt?(s.bindFramebuffer(F,xt),u[F]=xt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=xt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function Ht(F,xt){let q=f,J=!1;if(F){q=d.get(xt),q===void 0&&(q=[],d.set(xt,q));const St=F.textures;if(q.length!==St.length||q[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,qt=St.length;_t<qt;_t++)q[_t]=s.COLOR_ATTACHMENT0+_t;q.length=St.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function te(F){return v!==F?(s.useProgram(F),v=F,!0):!1}const tt={[mn]:s.FUNC_ADD,[Qu]:s.FUNC_SUBTRACT,[td]:s.FUNC_REVERSE_SUBTRACT};tt[ed]=s.MIN,tt[id]=s.MAX;const ht={[nd]:s.ZERO,[Zs]:s.ONE,[sd]:s.SRC_COLOR,[mo]:s.SRC_ALPHA,[hd]:s.SRC_ALPHA_SATURATE,[ld]:s.DST_COLOR,[ad]:s.DST_ALPHA,[rd]:s.ONE_MINUS_SRC_COLOR,[xn]:s.ONE_MINUS_SRC_ALPHA,[cd]:s.ONE_MINUS_DST_COLOR,[od]:s.ONE_MINUS_DST_ALPHA,[ud]:s.CONSTANT_COLOR,[dd]:s.ONE_MINUS_CONSTANT_COLOR,[fd]:s.CONSTANT_ALPHA,[pd]:s.ONE_MINUS_CONSTANT_ALPHA};function L(F,xt,q,J,St,_t,qt,Se,He,oe){if(F===Oi){g===!0&&(Nt(s.BLEND),g=!1);return}if(g===!1&&(ft(s.BLEND),g=!0),F!==js){if(F!==m||oe!==M){if((p!==mn||x!==mn)&&(s.blendEquation(s.FUNC_ADD),p=mn,x=mn),oe)switch(F){case Jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ie:s.blendFunc(s.ONE,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ie:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,y=null,P=null,A=null,C.set(0,0,0),R=0,m=F,M=oe}return}St=St||xt,_t=_t||q,qt=qt||J,(xt!==p||St!==x)&&(s.blendEquationSeparate(tt[xt],tt[St]),p=xt,x=St),(q!==w||J!==y||_t!==P||qt!==A)&&(s.blendFuncSeparate(ht[q],ht[J],ht[_t],ht[qt]),w=q,y=J,P=_t,A=qt),(Se.equals(C)===!1||He!==R)&&(s.blendColor(Se.r,Se.g,Se.b,He),C.copy(Se),R=He),m=F,M=!1}function Dt(F,xt){F.side===xe?Nt(s.CULL_FACE):ft(s.CULL_FACE);let q=F.side===We;xt&&(q=!q),st(q),F.blending===Jn&&F.transparent===!1?L(Oi):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const J=F.stencilWrite;o.setTest(J),J&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(F){_!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),_=F)}function Tt(F){F!==ju?(ft(s.CULL_FACE),F!==E&&(F===Xl?s.cullFace(s.BACK):F===Zu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),E=F}function pt(F){F!==D&&(B&&s.lineWidth(F),D=F)}function zt(F,xt,q){F?(ft(s.POLYGON_OFFSET_FILL),(I!==xt||k!==q)&&(s.polygonOffset(xt,q),I=xt,k=q)):Nt(s.POLYGON_OFFSET_FILL)}function wt(F){F?ft(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function T(F){F===void 0&&(F=s.TEXTURE0+X-1),ot!==F&&(s.activeTexture(F),ot=F)}function S(F,xt,q){q===void 0&&(ot===null?q=s.TEXTURE0+X-1:q=ot);let J=mt[q];J===void 0&&(J={type:void 0,texture:void 0},mt[q]=J),(J.type!==F||J.texture!==xt)&&(ot!==q&&(s.activeTexture(q),ot=q),s.bindTexture(F,xt||Et[F]),J.type=F,J.texture=xt)}function z(){const F=mt[ot];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(F){Xt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Xt.copy(F))}function Ct(F){$.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function Jt(F,xt){let q=c.get(xt);q===void 0&&(q=new WeakMap,c.set(xt,q));let J=q.get(F);J===void 0&&(J=s.getUniformBlockIndex(xt,F.name),q.set(F,J))}function Kt(F,xt){const J=c.get(xt).get(F);l.get(xt)!==J&&(s.uniformBlockBinding(xt,J,F.__bindingPointIndex),l.set(xt,J))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ot=null,mt={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,w=null,y=null,x=null,P=null,A=null,C=new at(0,0,0),R=0,M=!1,_=null,E=null,D=null,I=null,k=null,Xt.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Nt,bindFramebuffer:Vt,drawBuffers:Ht,useProgram:te,setBlending:L,setMaterial:Dt,setFlipSided:st,setCullFace:Tt,setLineWidth:pt,setPolygonOffset:zt,setScissorTest:wt,activeTexture:T,bindTexture:S,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:At,texImage3D:Bt,updateUBOMapping:Jt,uniformBlockBinding:Kt,texStorage2D:Zt,texStorage3D:lt,texSubImage2D:Z,texSubImage3D:Rt,compressedTexSubImage2D:gt,compressedTexSubImage3D:bt,scissor:Gt,viewport:Ct,reset:de}}function Bc(s,t,e,i){const n=jv(i);switch(e){case Bh:return s*t;case Gh:return s*t;case Vh:return s*t*2;case Wh:return s*t/n.components*n.byteLength;case _l:return s*t/n.components*n.byteLength;case Xh:return s*t*2/n.components*n.byteLength;case yl:return s*t*2/n.components*n.byteLength;case Hh:return s*t*3/n.components*n.byteLength;case oi:return s*t*4/n.components*n.byteLength;case Sl:return s*t*4/n.components*n.byteLength;case Yr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kr:case jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Ro:return Math.max(s,16)*Math.max(t,8)/4;case Eo:case Co:return Math.max(s,8)*Math.max(t,8)/2;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Zr:case Yo:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qh:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jo:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jv(s){switch(s){case zi:case Oh:return{byteLength:1,components:1};case Gs:case kh:case Be:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case _n:case vl:case Fi:return{byteLength:4,components:1};case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Zv(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,S){return f?new OffscreenCanvas(T,S):Ws("canvas")}function g(T,S,z){let j=1;const et=wt(T);if((et.width>z||et.height>z)&&(j=z/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor(j*et.width),Rt=Math.floor(j*et.height);u===void 0&&(u=v(Z,Rt));const gt=S?v(Z,Rt):u;return gt.width=Z,gt.height=Rt,gt.getContext("2d").drawImage(T,0,0,Z,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+Rt+")."),gt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,S,z,j,et=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=S;if(S===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),S===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),S===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),S===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),S===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),S===s.RGBA){const Rt=et?la:ee.getTransfer(j);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=Rt===he?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(T,S){let z;return T?S===null||S===_n||S===os?z=s.DEPTH24_STENCIL8:S===Fi?z=s.DEPTH32F_STENCIL8:S===Gs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_n||S===os?z=s.DEPTH_COMPONENT24:S===Fi?z=s.DEPTH_COMPONENT32F:S===Gs&&(z=s.DEPTH_COMPONENT16),z}function P(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ke&&T.minFilter!==Fe?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function A(T){const S=T.target;S.removeEventListener("dispose",A),R(S),S.isVideoTexture&&h.delete(S)}function C(T){const S=T.target;S.removeEventListener("dispose",C),_(S)}function R(T){const S=i.get(T);if(S.__webglInit===void 0)return;const z=T.source,j=d.get(z);if(j){const et=j[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(T),Object.keys(j).length===0&&d.delete(z)}i.remove(T)}function M(T){const S=i.get(T);s.deleteTexture(S.__webglTexture);const z=T.source,j=d.get(z);delete j[S.__cacheKey],a.memory.textures--}function _(T){const S=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let et=0;et<S.__webglFramebuffer[j].length;et++)s.deleteFramebuffer(S.__webglFramebuffer[j][et]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=T.textures;for(let j=0,et=z.length;j<et;j++){const Z=i.get(z[j]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(z[j])}i.remove(T)}let E=0;function D(){E=0}function I(){const T=E;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),E+=1,T}function k(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function X(T,S){const z=i.get(T);if(T.isVideoTexture&&pt(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,T,S);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function B(T,S){const z=i.get(T);if(T.version>0&&z.__version!==T.version){$(z,T,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function K(T,S){const z=i.get(T);if(T.version>0&&z.__version!==T.version){$(z,T,S);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function H(T,S){const z=i.get(T);if(T.version>0&&z.__version!==T.version){nt(z,T,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}const ot={[ta]:s.REPEAT,[Si]:s.CLAMP_TO_EDGE,[To]:s.MIRRORED_REPEAT},mt={[Ke]:s.NEAREST,[wd]:s.NEAREST_MIPMAP_NEAREST,[rr]:s.NEAREST_MIPMAP_LINEAR,[Fe]:s.LINEAR,[ga]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},ct={[Ad]:s.NEVER,[Dd]:s.ALWAYS,[Cd]:s.LESS,[$h]:s.LEQUAL,[Rd]:s.EQUAL,[Ud]:s.GEQUAL,[Pd]:s.GREATER,[Ld]:s.NOTEQUAL};function Ft(T,S){if(S.type===Fi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Fe||S.magFilter===ga||S.magFilter===rr||S.magFilter===Ji||S.minFilter===Fe||S.minFilter===ga||S.minFilter===rr||S.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ot[S.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ot[S.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ot[S.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,mt[S.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ke||S.minFilter!==rr&&S.minFilter!==Ji||S.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(T,S){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",A));const j=S.source;let et=d.get(j);et===void 0&&(et={},d.set(j,et));const Z=k(S);if(Z!==T.__cacheKey){et[Z]===void 0&&(et[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),et[Z].usedTimes++;const Rt=et[T.__cacheKey];Rt!==void 0&&(et[T.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(S)),T.__cacheKey=Z,T.__webglTexture=et[Z].texture}return z}function $(T,S,z){let j=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=s.TEXTURE_3D);const et=Xt(T,S),Z=S.source;e.bindTexture(j,T.__webglTexture,s.TEXTURE0+z);const Rt=i.get(Z);if(Z.version!==Rt.__version||et===!0){e.activeTexture(s.TEXTURE0+z);const gt=ee.getPrimaries(ee.workingColorSpace),bt=S.colorSpace===ri?null:ee.getPrimaries(S.colorSpace),Zt=S.colorSpace===ri||gt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let lt=g(S.image,!1,n.maxTextureSize);lt=zt(S,lt);const At=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type);let Gt=y(S.internalFormat,At,Bt,S.colorSpace,S.isVideoTexture);Ft(j,S);let Ct;const Jt=S.mipmaps,Kt=S.isVideoTexture!==!0,de=Rt.__version===void 0||et===!0,F=Z.dataReady,xt=P(S,lt);if(S.isDepthTexture)Gt=x(S.format===ls,S.type),de&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Gt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Gt,lt.width,lt.height,0,At,Bt,null));else if(S.isDataTexture)if(Jt.length>0){Kt&&de&&e.texStorage2D(s.TEXTURE_2D,xt,Gt,Jt[0].width,Jt[0].height);for(let q=0,J=Jt.length;q<J;q++)Ct=Jt[q],Kt?F&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Bt,Ct.data):e.texImage2D(s.TEXTURE_2D,q,Gt,Ct.width,Ct.height,0,At,Bt,Ct.data);S.generateMipmaps=!1}else Kt?(de&&e.texStorage2D(s.TEXTURE_2D,xt,Gt,lt.width,lt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,At,Bt,lt.data)):e.texImage2D(s.TEXTURE_2D,0,Gt,lt.width,lt.height,0,At,Bt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Kt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Gt,Jt[0].width,Jt[0].height,lt.depth);for(let q=0,J=Jt.length;q<J;q++)if(Ct=Jt[q],S.format!==oi)if(At!==null)if(Kt){if(F)if(S.layerUpdates.size>0){const St=Bc(Ct.width,Ct.height,S.format,S.type);for(const _t of S.layerUpdates){const qt=Ct.data.subarray(_t*St/Ct.data.BYTES_PER_ELEMENT,(_t+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,_t,Ct.width,Ct.height,1,At,qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,lt.depth,At,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Gt,Ct.width,Ct.height,lt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,lt.depth,At,Bt,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Gt,Ct.width,Ct.height,lt.depth,0,At,Bt,Ct.data)}else{Kt&&de&&e.texStorage2D(s.TEXTURE_2D,xt,Gt,Jt[0].width,Jt[0].height);for(let q=0,J=Jt.length;q<J;q++)Ct=Jt[q],S.format!==oi?At!==null?Kt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?F&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Bt,Ct.data):e.texImage2D(s.TEXTURE_2D,q,Gt,Ct.width,Ct.height,0,At,Bt,Ct.data)}else if(S.isDataArrayTexture)if(Kt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Gt,lt.width,lt.height,lt.depth),F)if(S.layerUpdates.size>0){const q=Bc(lt.width,lt.height,S.format,S.type);for(const J of S.layerUpdates){const St=lt.data.subarray(J*q/lt.data.BYTES_PER_ELEMENT,(J+1)*q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,lt.width,lt.height,1,At,Bt,St)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,Bt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,lt.width,lt.height,lt.depth,0,At,Bt,lt.data);else if(S.isData3DTexture)Kt?(de&&e.texStorage3D(s.TEXTURE_3D,xt,Gt,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,Bt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,lt.width,lt.height,lt.depth,0,At,Bt,lt.data);else if(S.isFramebufferTexture){if(de)if(Kt)e.texStorage2D(s.TEXTURE_2D,xt,Gt,lt.width,lt.height);else{let q=lt.width,J=lt.height;for(let St=0;St<xt;St++)e.texImage2D(s.TEXTURE_2D,St,Gt,q,J,0,At,Bt,null),q>>=1,J>>=1}}else if(Jt.length>0){if(Kt&&de){const q=wt(Jt[0]);e.texStorage2D(s.TEXTURE_2D,xt,Gt,q.width,q.height)}for(let q=0,J=Jt.length;q<J;q++)Ct=Jt[q],Kt?F&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,At,Bt,Ct):e.texImage2D(s.TEXTURE_2D,q,Gt,At,Bt,Ct);S.generateMipmaps=!1}else if(Kt){if(de){const q=wt(lt);e.texStorage2D(s.TEXTURE_2D,xt,Gt,q.width,q.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Bt,lt)}else e.texImage2D(s.TEXTURE_2D,0,Gt,At,Bt,lt);m(S)&&p(j),Rt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function nt(T,S,z){if(S.image.length!==6)return;const j=Xt(T,S),et=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+z);const Z=i.get(et);if(et.version!==Z.__version||j===!0){e.activeTexture(s.TEXTURE0+z);const Rt=ee.getPrimaries(ee.workingColorSpace),gt=S.colorSpace===ri?null:ee.getPrimaries(S.colorSpace),bt=S.colorSpace===ri||Rt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Zt=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,At=[];for(let J=0;J<6;J++)!Zt&&!lt?At[J]=g(S.image[J],!0,n.maxCubemapSize):At[J]=lt?S.image[J].image:S.image[J],At[J]=zt(S,At[J]);const Bt=At[0],Gt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Jt=y(S.internalFormat,Gt,Ct,S.colorSpace),Kt=S.isVideoTexture!==!0,de=Z.__version===void 0||j===!0,F=et.dataReady;let xt=P(S,Bt);Ft(s.TEXTURE_CUBE_MAP,S);let q;if(Zt){Kt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Jt,Bt.width,Bt.height);for(let J=0;J<6;J++){q=At[J].mipmaps;for(let St=0;St<q.length;St++){const _t=q[St];S.format!==oi?Gt!==null?Kt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,0,0,_t.width,_t.height,Gt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,Jt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,0,0,_t.width,_t.height,Gt,Ct,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,Jt,_t.width,_t.height,0,Gt,Ct,_t.data)}}}else{if(q=S.mipmaps,Kt&&de){q.length>0&&xt++;const J=wt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Jt,J.width,J.height)}for(let J=0;J<6;J++)if(lt){Kt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,At[J].width,At[J].height,Gt,Ct,At[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,At[J].width,At[J].height,0,Gt,Ct,At[J].data);for(let St=0;St<q.length;St++){const qt=q[St].image[J].image;Kt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,0,0,qt.width,qt.height,Gt,Ct,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,Jt,qt.width,qt.height,0,Gt,Ct,qt.data)}}else{Kt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Gt,Ct,At[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,Gt,Ct,At[J]);for(let St=0;St<q.length;St++){const _t=q[St];Kt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,0,0,Gt,Ct,_t.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,Jt,Gt,Ct,_t.image[J])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),Z.__version=et.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Et(T,S,z,j,et,Z){const Rt=r.convert(z.format,z.colorSpace),gt=r.convert(z.type),bt=y(z.internalFormat,Rt,gt,z.colorSpace),Zt=i.get(S),lt=i.get(z);if(lt.__renderTarget=S,!Zt.__hasExternalTextures){const At=Math.max(1,S.width>>Z),Bt=Math.max(1,S.height>>Z);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,bt,At,Bt,S.depth,0,Rt,gt,null):e.texImage2D(et,Z,bt,At,Bt,0,Rt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Tt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,et,lt.__webglTexture,0,st(S)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,et,lt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(T,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,T),S.depthBuffer){const j=S.depthTexture,et=j&&j.isDepthTexture?j.type:null,Z=x(S.stencilBuffer,et),Rt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=st(S);Tt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,Z,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,Z,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Z,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,T)}else{const j=S.textures;for(let et=0;et<j.length;et++){const Z=j[et],Rt=r.convert(Z.format,Z.colorSpace),gt=r.convert(Z.type),bt=y(Z.internalFormat,Rt,gt,Z.colorSpace),Zt=st(S);z&&Tt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,bt,S.width,S.height):Tt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,bt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,bt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);const et=j.__webglTexture,Z=st(S);if(S.depthTexture.format===Qn)Tt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(S.depthTexture.format===ls)Tt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Vt(T){const S=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=j}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,T)}else if(z){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=s.createRenderbuffer(),ft(S.__webglDepthbuffer[j],T,!1);else{const et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ft(S.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(T,S,z){const j=i.get(T);S!==void 0&&Et(j.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Vt(T)}function te(T){const S=T.texture,z=i.get(T),j=i.get(S);T.addEventListener("dispose",C);const et=T.textures,Z=T.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=S.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[gt]=[];for(let bt=0;bt<S.mipmaps.length;bt++)z.__webglFramebuffer[gt][bt]=s.createFramebuffer()}else z.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)z.__webglFramebuffer[gt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let gt=0,bt=et.length;gt<bt;gt++){const Zt=i.get(et[gt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Tt(T)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let gt=0;gt<et.length;gt++){const bt=et[gt];z.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);const Zt=r.convert(bt.format,bt.colorSpace),lt=r.convert(bt.type),At=y(bt.internalFormat,Zt,lt,bt.colorSpace,T.isXRRenderTarget===!0),Bt=st(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,At,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,z.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ft(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Et(z.__webglFramebuffer[gt][bt],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else Et(z.__webglFramebuffer[gt],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let gt=0,bt=et.length;gt<bt;gt++){const Zt=et[gt],lt=i.get(Zt);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),Ft(s.TEXTURE_2D,Zt),Et(z.__webglFramebuffer,T,Zt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),m(Zt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(gt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,j.__webglTexture),Ft(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Et(z.__webglFramebuffer[bt],T,S,s.COLOR_ATTACHMENT0,gt,bt);else Et(z.__webglFramebuffer,T,S,s.COLOR_ATTACHMENT0,gt,0);m(S)&&p(gt),e.unbindTexture()}T.depthBuffer&&Vt(T)}function tt(T){const S=T.textures;for(let z=0,j=S.length;z<j;z++){const et=S[z];if(m(et)){const Z=w(T),Rt=i.get(et).__webglTexture;e.bindTexture(Z,Rt),p(Z),e.unbindTexture()}}}const ht=[],L=[];function Dt(T){if(T.samples>0){if(Tt(T)===!1){const S=T.textures,z=T.width,j=T.height;let et=s.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(T),gt=S.length>1;if(gt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const Zt=i.get(S[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,z,j,0,0,z,j,et,s.NEAREST),l===!0&&(ht.length=0,L.length=0,ht.push(s.COLOR_ATTACHMENT0+bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ht.push(Z),L.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const Zt=i.get(S[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function st(T){return Math.min(n.maxSamples,T.samples)}function Tt(T){const S=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pt(T){const S=a.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function zt(T,S){const z=T.colorSpace,j=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==ds&&z!==ri&&(ee.getTransfer(z)===he?(j!==oi||et!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Ht,this.setupRenderTarget=te,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Tt}function Jv(s,t){function e(i,n=ri){let r;const a=ee.getTransfer(n);if(i===zi)return s.UNSIGNED_BYTE;if(i===gl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return s.BYTE;if(i===kh)return s.SHORT;if(i===Gs)return s.UNSIGNED_SHORT;if(i===vl)return s.INT;if(i===_n)return s.UNSIGNED_INT;if(i===Fi)return s.FLOAT;if(i===Be)return s.HALF_FLOAT;if(i===Bh)return s.ALPHA;if(i===Hh)return s.RGB;if(i===oi)return s.RGBA;if(i===Gh)return s.LUMINANCE;if(i===Vh)return s.LUMINANCE_ALPHA;if(i===Qn)return s.DEPTH_COMPONENT;if(i===ls)return s.DEPTH_STENCIL;if(i===Wh)return s.RED;if(i===_l)return s.RED_INTEGER;if(i===Xh)return s.RG;if(i===yl)return s.RG_INTEGER;if(i===Sl)return s.RGBA_INTEGER;if(i===Yr||i===$r||i===Kr||i===jr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===Ao||i===Co||i===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Po||i===Lo||i===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Po||i===Lo)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Do||i===Io||i===Fo||i===No||i===Oo||i===ko||i===zo||i===Bo||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Go)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zr||i===Yo||i===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zr)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qh||i===Ko||i===jo||i===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Qv extends we{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class be extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tg={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`;class ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Ce,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Mt({vertexShader:eg,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends fs{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const g=new ng,m=e.getContextAttributes();let p=null,w=null;const y=[],x=[],P=new Q;let A=null;const C=new we;C.viewport=new Qt;const R=new we;R.viewport=new Qt;const M=[C,R],_=new Qv;let E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=y[$];return nt===void 0&&(nt=new Wa,y[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=y[$];return nt===void 0&&(nt=new Wa,y[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=y[$];return nt===void 0&&(nt=new Wa,y[$]=nt),nt.getHandSpace()};function I($){const nt=x.indexOf($.inputSource);if(nt===-1)return;const Et=y[nt];Et!==void 0&&(Et.update($.inputSource,$.frame,c||a),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",X);for(let $=0;$<y.length;$++){const nt=x[$];nt!==null&&(x[$]=null,y[$].disconnect(nt))}E=null,D=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,w=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",k),n.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,nt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Re(f.framebufferWidth,f.framebufferHeight,{format:oi,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,Et=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?ls:Qn,Et=m.stencil?os:_n);const Nt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Nt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Re(d.textureWidth,d.textureHeight,{format:oi,type:zi,depthTexture:new ou(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Xt.setContext(n),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let nt=0;nt<$.removed.length;nt++){const Et=$.removed[nt],ft=x.indexOf(Et);ft>=0&&(x[ft]=null,y[ft].disconnect(Et))}for(let nt=0;nt<$.added.length;nt++){const Et=$.added[nt];let ft=x.indexOf(Et);if(ft===-1){for(let Vt=0;Vt<y.length;Vt++)if(Vt>=x.length){x.push(Et),ft=Vt;break}else if(x[Vt]===null){x[Vt]=Et,ft=Vt;break}if(ft===-1)break}const Nt=y[ft];Nt&&Nt.connect(Et)}}const B=new U,K=new U;function H($,nt,Et){B.setFromMatrixPosition(nt.matrixWorld),K.setFromMatrixPosition(Et.matrixWorld);const ft=B.distanceTo(K),Nt=nt.projectionMatrix.elements,Vt=Et.projectionMatrix.elements,Ht=Nt[14]/(Nt[10]-1),te=Nt[14]/(Nt[10]+1),tt=(Nt[9]+1)/Nt[5],ht=(Nt[9]-1)/Nt[5],L=(Nt[8]-1)/Nt[0],Dt=(Vt[8]+1)/Vt[0],st=Ht*L,Tt=Ht*Dt,pt=ft/(-L+Dt),zt=pt*-L;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(zt),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Nt[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const wt=Ht+pt,T=te+pt,S=st-zt,z=Tt+(ft-zt),j=tt*te/T*wt,et=ht*te/T*wt;$.projectionMatrix.makePerspective(S,z,j,et,wt,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ot($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let nt=$.near,Et=$.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),_.near=R.near=C.near=nt,_.far=R.far=C.far=Et,(E!==_.near||D!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,D=_.far),C.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,_.layers.mask=C.layers.mask|R.layers.mask;const ft=$.parent,Nt=_.cameras;ot(_,ft);for(let Vt=0;Vt<Nt.length;Vt++)ot(Nt[Vt],ft);Nt.length===2?H(_,C,R):_.projectionMatrix.copy(C.projectionMatrix),mt($,_,ft)};function mt($,nt,Et){Et===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)};let ct=null;function Ft($,nt){if(h=nt.getViewerPose(c||a),v=nt,h!==null){const Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ft=!1;Et.length!==_.cameras.length&&(_.cameras.length=0,ft=!0);for(let Vt=0;Vt<Et.length;Vt++){const Ht=Et[Vt];let te=null;if(f!==null)te=f.getViewport(Ht);else{const ht=u.getViewSubImage(d,Ht);te=ht.viewport,Vt===0&&(t.setRenderTargetTextures(w,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(w))}let tt=M[Vt];tt===void 0&&(tt=new we,tt.layers.enable(Vt),tt.viewport=new Qt,M[Vt]=tt),tt.matrix.fromArray(Ht.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ht.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(te.x,te.y,te.width,te.height),Vt===0&&(_.matrix.copy(tt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ft===!0&&_.cameras.push(tt)}const Nt=n.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const Vt=u.getDepthInformation(Et[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(t,Vt,n.renderState)}}for(let Et=0;Et<y.length;Et++){const ft=x[Et],Nt=y[Et];ft!==null&&Nt!==void 0&&Nt.update(ft,nt,c||a)}ct&&ct($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),v=null}const Xt=new au;Xt.setAnimationLoop(Ft),this.setAnimationLoop=function($){ct=$},this.dispose=function(){}}}const un=new Ti,rg=new me;function ag(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,w,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),y=w.envMap,x=w.envMapRotation;y&&(m.envMap.value=y,un.copy(x),un.x*=-1,un.y*=-1,un.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),m.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(un)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function og(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){const x=y.program;i.uniformBlockBinding(w,x)}function c(w,y){let x=n[w.id];x===void 0&&(v(w),x=h(w),n[w.id]=x,w.addEventListener("dispose",m));const P=y.program;i.updateUBOMapping(w,P);const A=t.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){const y=u();w.__bindingPointIndex=y;const x=s.createBuffer(),P=w.__size,A=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=n[w.id],x=w.uniforms,P=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,C=x.length;A<C;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,_=R.length;M<_;M++){const E=R[M];if(f(E,A,M,P)===!0){const D=E.__offset,I=Array.isArray(E.value)?E.value:[E.value];let k=0;for(let X=0;X<I.length;X++){const B=I[X],K=g(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,D+k,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,y,x,P){const A=w.value,C=y+"_"+x;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{const R=P[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return P[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function v(w){const y=w.uniforms;let x=0;const P=16;for(let C=0,R=y.length;C<R;C++){const M=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,E=M.length;_<E;_++){const D=M[_],I=Array.isArray(D.value)?D.value:[D.value];for(let k=0,X=I.length;k<X;k++){const B=I[k],K=g(B),H=x%P,ot=H%K.boundary,mt=H+ot;x+=ot,mt!==0&&P-mt<K.storage&&(x+=P-mt),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=K.storage}}}const A=x%P;return A>0&&(x+=P-A),w.__size=x,w.__cache={},this}function g(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){const y=w.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function p(){for(const w in n)s.deleteBuffer(n[w]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}class lg{constructor(t={}){const{canvas:e=jd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=Mi,this.toneMappingExposure=1;const x=this;let P=!1,A=0,C=0,R=null,M=-1,_=null;const E=new Qt,D=new Qt;let I=null;const k=new at(0);let X=0,B=e.width,K=e.height,H=1,ot=null,mt=null;const ct=new Qt(0,0,B,K),Ft=new Qt(0,0,B,K);let Xt=!1;const $=new wl;let nt=!1,Et=!1;const ft=new me,Nt=new me,Vt=new U,Ht=new Qt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ht(){return R===null?H:1}let L=i;function Dt(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){const N="webgl2";if(L=Dt(N,b),L===null)throw Dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let st,Tt,pt,zt,wt,T,S,z,j,et,Z,Rt,gt,bt,Zt,lt,At,Bt,Gt,Ct,Jt,Kt,de,F;function xt(){st=new fm(L),st.init(),Kt=new Jv(L,st),Tt=new om(L,st,t,Kt),pt=new Kv(L,st),Tt.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),zt=new vm(L),wt=new Iv,T=new Zv(L,st,pt,wt,Tt,Kt,zt),S=new cm(x),z=new dm(x),j=new wf(L),de=new rm(L,j),et=new pm(L,j,zt,de),Z=new xm(L,et,j,zt),Gt=new gm(L,Tt,T),lt=new lm(wt),Rt=new Dv(x,S,z,st,Tt,de,lt),gt=new ag(x,wt),bt=new Nv,Zt=new Gv(st),Bt=new sm(x,S,z,pt,Z,f,l),At=new Yv(x,Z,Tt),F=new og(L,zt,Tt,pt),Ct=new am(L,st,zt),Jt=new mm(L,st,zt),zt.programs=Rt.programs,x.capabilities=Tt,x.extensions=st,x.properties=wt,x.renderLists=bt,x.shadowMap=At,x.state=pt,x.info=zt}xt();const q=new sg(x,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=st.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=st.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(B,K,!1))},this.getSize=function(b){return b.set(B,K)},this.setSize=function(b,N,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,K=N,e.width=Math.floor(b*H),e.height=Math.floor(N*H),G===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(B*H,K*H).floor()},this.setDrawingBufferSize=function(b,N,G){B=b,K=N,H=G,e.width=Math.floor(b*G),e.height=Math.floor(N*G),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(ct)},this.setViewport=function(b,N,G,V){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,N,G,V),pt.viewport(E.copy(ct).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(Ft)},this.setScissor=function(b,N,G,V){b.isVector4?Ft.set(b.x,b.y,b.z,b.w):Ft.set(b,N,G,V),pt.scissor(D.copy(Ft).multiplyScalar(H).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(b){pt.setScissorTest(Xt=b)},this.setOpaqueSort=function(b){ot=b},this.setTransparentSort=function(b){mt=b},this.getClearColor=function(b){return b.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(b=!0,N=!0,G=!0){let V=0;if(b){let O=!1;if(R!==null){const ut=R.texture.format;O=ut===Sl||ut===yl||ut===_l}if(O){const ut=R.texture.type,yt=ut===zi||ut===_n||ut===Gs||ut===os||ut===gl||ut===xl,Pt=Bt.getClearColor(),Lt=Bt.getClearAlpha(),Wt=Pt.r,Yt=Pt.g,Ut=Pt.b;yt?(v[0]=Wt,v[1]=Yt,v[2]=Ut,v[3]=Lt,L.clearBufferuiv(L.COLOR,0,v)):(g[0]=Wt,g[1]=Yt,g[2]=Ut,g[3]=Lt,L.clearBufferiv(L.COLOR,0,g))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT),G&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Zt.dispose(),wt.dispose(),S.dispose(),z.dispose(),Z.dispose(),de.dispose(),F.dispose(),Rt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ol),q.removeEventListener("sessionend",kl),rn.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=zt.autoReset,N=At.enabled,G=At.autoUpdate,V=At.needsUpdate,O=At.type;xt(),zt.autoReset=b,At.enabled=N,At.autoUpdate=G,At.needsUpdate=V,At.type=O}function _t(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qt(b){const N=b.target;N.removeEventListener("dispose",qt),Se(N)}function Se(b){He(b),wt.remove(b)}function He(b){const N=wt.get(b).programs;N!==void 0&&(N.forEach(function(G){Rt.releaseProgram(G)}),b.isShaderMaterial&&Rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,G,V,O,ut){N===null&&(N=te);const yt=O.isMesh&&O.matrixWorld.determinant()<0,Pt=Xu(b,N,G,V,O);pt.setMaterial(V,yt);let Lt=G.index,Wt=1;if(V.wireframe===!0){if(Lt=et.getWireframeAttribute(G),Lt===void 0)return;Wt=2}const Yt=G.drawRange,Ut=G.attributes.position;let ne=Yt.start*Wt,fe=(Yt.start+Yt.count)*Wt;ut!==null&&(ne=Math.max(ne,ut.start*Wt),fe=Math.min(fe,(ut.start+ut.count)*Wt)),Lt!==null?(ne=Math.max(ne,0),fe=Math.min(fe,Lt.count)):Ut!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,Ut.count));const ve=fe-ne;if(ve<0||ve===1/0)return;de.setup(O,V,Pt,G,Lt);let je,re=Ct;if(Lt!==null&&(je=j.get(Lt),re=Jt,re.setIndex(je)),O.isMesh)V.wireframe===!0?(pt.setLineWidth(V.wireframeLinewidth*ht()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(O.isLine){let It=V.linewidth;It===void 0&&(It=1),pt.setLineWidth(It*ht()),O.isLineSegments?re.setMode(L.LINES):O.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else O.isPoints?re.setMode(L.POINTS):O.isSprite&&re.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const It=O._multiDrawStarts,Ci=O._multiDrawCounts,ae=O._multiDrawCount,hi=Lt?j.get(Lt).bytesPerElement:1,bn=wt.get(V).currentProgram.getUniforms();for(let Ze=0;Ze<ae;Ze++)bn.setValue(L,"_gl_DrawID",Ze),re.render(It[Ze]/hi,Ci[Ze])}else if(O.isInstancedMesh)re.renderInstances(ne,ve,O.count);else if(G.isInstancedBufferGeometry){const It=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ci=Math.min(G.instanceCount,It);re.renderInstances(ne,ve,Ci)}else re.render(ne,ve)};function oe(b,N,G){b.transparent===!0&&b.side===xe&&b.forceSinglePass===!1?(b.side=We,b.needsUpdate=!0,sr(b,N,G),b.side=en,b.needsUpdate=!0,sr(b,N,G),b.side=xe):sr(b,N,G)}this.compile=function(b,N,G=null){G===null&&(G=b),p=Zt.get(G),p.init(N),y.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==G&&b.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ut=O.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){const Pt=ut[yt];oe(Pt,G,O),V.add(Pt)}else oe(ut,G,O),V.add(ut)}),y.pop(),p=null,V},this.compileAsync=function(b,N,G=null){const V=this.compile(b,N,G);return new Promise(O=>{function ut(){if(V.forEach(function(yt){wt.get(yt).currentProgram.isReady()&&V.delete(yt)}),V.size===0){O(b);return}setTimeout(ut,10)}st.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ci=null;function Ai(b){ci&&ci(b)}function Ol(){rn.stop()}function kl(){rn.start()}const rn=new au;rn.setAnimationLoop(Ai),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(b){ci=b,q.setAnimationLoop(b),b===null?rn.stop():rn.start()},q.addEventListener("sessionstart",Ol),q.addEventListener("sessionend",kl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,N,R),p=Zt.get(b,y.length),p.init(N),y.push(p),Nt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Nt),Et=this.localClippingEnabled,nt=lt.init(this.clippingPlanes,Et),m=bt.get(b,w.length),m.init(),w.push(m),q.enabled===!0&&q.isPresenting===!0){const ut=x.xr.getDepthSensingMesh();ut!==null&&va(ut,N,-1/0,x.sortObjects)}va(b,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,mt),tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,tt&&Bt.addToRenderList(m,b),this.info.render.frame++,nt===!0&&lt.beginShadows();const G=p.state.shadowsArray;At.render(G,b,N),nt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ut=N.cameras;if(O.length>0)for(let yt=0,Pt=ut.length;yt<Pt;yt++){const Lt=ut[yt];Bl(V,O,b,Lt)}tt&&Bt.render(b);for(let yt=0,Pt=ut.length;yt<Pt;yt++){const Lt=ut[yt];zl(m,b,Lt,Lt.viewport)}}else O.length>0&&Bl(V,O,b,N),tt&&Bt.render(b),zl(m,b,N);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(x,b,N),de.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function va(b,N,G,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){V&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Nt);const yt=Z.update(b),Pt=b.material;Pt.visible&&m.push(b,yt,Pt,G,Ht.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){const yt=Z.update(b),Pt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ht.copy(yt.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(Nt)),Array.isArray(Pt)){const Lt=yt.groups;for(let Wt=0,Yt=Lt.length;Wt<Yt;Wt++){const Ut=Lt[Wt],ne=Pt[Ut.materialIndex];ne&&ne.visible&&m.push(b,yt,ne,G,Ht.z,Ut)}}else Pt.visible&&m.push(b,yt,Pt,G,Ht.z,null)}}const ut=b.children;for(let yt=0,Pt=ut.length;yt<Pt;yt++)va(ut[yt],N,G,V)}function zl(b,N,G,V){const O=b.opaque,ut=b.transmissive,yt=b.transparent;p.setupLightsView(G),nt===!0&&lt.setGlobalState(x.clippingPlanes,G),V&&pt.viewport(E.copy(V)),O.length>0&&nr(O,N,G),ut.length>0&&nr(ut,N,G),yt.length>0&&nr(yt,N,G),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Bl(b,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Re(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Be:zi,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ut=p.state.transmissionRenderTarget[V.id],yt=V.viewport||E;ut.setSize(yt.z,yt.w);const Pt=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(k),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Bt.render(G);const Lt=x.toneMapping;x.toneMapping=Mi;const Wt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),nt===!0&&lt.setGlobalState(x.clippingPlanes,V),nr(b,G,V),T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut),st.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ut=0,ne=N.length;Ut<ne;Ut++){const fe=N[Ut],ve=fe.object,je=fe.geometry,re=fe.material,It=fe.group;if(re.side===xe&&ve.layers.test(V.layers)){const Ci=re.side;re.side=We,re.needsUpdate=!0,Hl(ve,G,V,je,re,It),re.side=Ci,re.needsUpdate=!0,Yt=!0}}Yt===!0&&(T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut))}x.setRenderTarget(Pt),x.setClearColor(k,X),Wt!==void 0&&(V.viewport=Wt),x.toneMapping=Lt}function nr(b,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ut=b.length;O<ut;O++){const yt=b[O],Pt=yt.object,Lt=yt.geometry,Wt=V===null?yt.material:V,Yt=yt.group;Pt.layers.test(G.layers)&&Hl(Pt,N,G,Lt,Wt,Yt)}}function Hl(b,N,G,V,O,ut){b.onBeforeRender(x,N,G,V,O,ut),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(x,N,G,V,b,ut),O.transparent===!0&&O.side===xe&&O.forceSinglePass===!1?(O.side=We,O.needsUpdate=!0,x.renderBufferDirect(G,N,V,O,b,ut),O.side=en,O.needsUpdate=!0,x.renderBufferDirect(G,N,V,O,b,ut),O.side=xe):x.renderBufferDirect(G,N,V,O,b,ut),b.onAfterRender(x,N,G,V,O,ut)}function sr(b,N,G){N.isScene!==!0&&(N=te);const V=wt.get(b),O=p.state.lights,ut=p.state.shadowsArray,yt=O.state.version,Pt=Rt.getParameters(b,O.state,ut,N,G),Lt=Rt.getProgramCacheKey(Pt);let Wt=V.programs;V.environment=b.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(b.isMeshStandardMaterial?z:S).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Wt===void 0&&(b.addEventListener("dispose",qt),Wt=new Map,V.programs=Wt);let Yt=Wt.get(Lt);if(Yt!==void 0){if(V.currentProgram===Yt&&V.lightsStateVersion===yt)return Vl(b,Pt),Yt}else Pt.uniforms=Rt.getUniforms(b),b.onBeforeCompile(Pt,x),Yt=Rt.acquireProgram(Pt,Lt),Wt.set(Lt,Yt),V.uniforms=Pt.uniforms;const Ut=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),Vl(b,Pt),V.needsLights=Yu(b),V.lightsStateVersion=yt,V.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Yt,V.uniformsList=null,Yt}function Gl(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Jr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Vl(b,N){const G=wt.get(b);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Xu(b,N,G,V,O){N.isScene!==!0&&(N=te),T.resetTextureUnits();const ut=N.fog,yt=V.isMeshStandardMaterial?N.environment:null,Pt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ds,Lt=(V.isMeshStandardMaterial?z:S).get(V.envMap||yt),Wt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ut=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,fe=!!G.morphAttributes.color;let ve=Mi;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=x.toneMapping);const je=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=je!==void 0?je.length:0,It=wt.get(V),Ci=p.state.lights;if(nt===!0&&(Et===!0||b!==_)){const ei=b===_&&V.id===M;lt.setState(V,b,ei)}let ae=!1;V.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Ci.state.version||It.outputColorSpace!==Pt||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==Lt||V.fog===!0&&It.fog!==ut||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==lt.numPlanes||It.numIntersection!==lt.numIntersection)||It.vertexAlphas!==Wt||It.vertexTangents!==Yt||It.morphTargets!==Ut||It.morphNormals!==ne||It.morphColors!==fe||It.toneMapping!==ve||It.morphTargetsCount!==re)&&(ae=!0):(ae=!0,It.__version=V.version);let hi=It.currentProgram;ae===!0&&(hi=sr(V,N,O));let bn=!1,Ze=!1,gs=!1;const ge=hi.getUniforms(),mi=It.uniforms;if(pt.useProgram(hi.program)&&(bn=!0,Ze=!0,gs=!0),V.id!==M&&(M=V.id,Ze=!0),bn||_!==b){pt.buffers.depth.getReversed()?(ft.copy(b.projectionMatrix),Jd(ft),Qd(ft),ge.setValue(L,"projectionMatrix",ft)):ge.setValue(L,"projectionMatrix",b.projectionMatrix),ge.setValue(L,"viewMatrix",b.matrixWorldInverse);const Hi=ge.map.cameraPosition;Hi!==void 0&&Hi.setValue(L,Vt.setFromMatrixPosition(b.matrixWorld)),Tt.logarithmicDepthBuffer&&ge.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Ze=!0,gs=!0)}if(O.isSkinnedMesh){ge.setOptional(L,O,"bindMatrix"),ge.setOptional(L,O,"bindMatrixInverse");const ei=O.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),ge.setValue(L,"boneTexture",ei.boneTexture,T))}O.isBatchedMesh&&(ge.setOptional(L,O,"batchingTexture"),ge.setValue(L,"batchingTexture",O._matricesTexture,T),ge.setOptional(L,O,"batchingIdTexture"),ge.setValue(L,"batchingIdTexture",O._indirectTexture,T),ge.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(L,"batchingColorTexture",O._colorsTexture,T));const xs=G.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&Gt.update(O,G,hi),(Ze||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,ge.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(mi.envMap.value=Lt,mi.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(mi.envMapIntensity.value=N.environmentIntensity),Ze&&(ge.setValue(L,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&qu(mi,gs),ut&&V.fog===!0&&gt.refreshFogUniforms(mi,ut),gt.refreshMaterialUniforms(mi,V,H,K,p.state.transmissionRenderTarget[b.id]),Jr.upload(L,Gl(It),mi,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Jr.upload(L,Gl(It),mi,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(L,"center",O.center),ge.setValue(L,"modelViewMatrix",O.modelViewMatrix),ge.setValue(L,"normalMatrix",O.normalMatrix),ge.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const ei=V.uniformsGroups;for(let Hi=0,Gi=ei.length;Hi<Gi;Hi++){const Wl=ei[Hi];F.update(Wl,hi),F.bind(Wl,hi)}}return hi}function qu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Yu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,N,G){wt.get(b.texture).__webglTexture=N,wt.get(b.depthTexture).__webglTexture=G;const V=wt.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const G=wt.get(b);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,G=0){R=b,A=N,C=G;let V=!0,O=null,ut=!1,yt=!1;if(b){const Lt=wt.get(b);if(Lt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(Lt.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Lt.__hasExternalTextures)T.rebindTextures(b,wt.get(b.texture).__webglTexture,wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ut=b.depthTexture;if(Lt.__boundDepthTexture!==Ut){if(Ut!==null&&wt.has(Ut)&&(b.width!==Ut.image.width||b.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Wt=b.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);const Yt=wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Yt[N])?O=Yt[N][G]:O=Yt[N],ut=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?O=wt.get(b).__webglMultisampledFramebuffer:Array.isArray(Yt)?O=Yt[G]:O=Yt,E.copy(b.viewport),D.copy(b.scissor),I=b.scissorTest}else E.copy(ct).multiplyScalar(H).floor(),D.copy(Ft).multiplyScalar(H).floor(),I=Xt;if(pt.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&pt.drawBuffers(b,O),pt.viewport(E),pt.scissor(D),pt.setScissorTest(I),ut){const Lt=wt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Lt.__webglTexture,G)}else if(yt){const Lt=wt.get(b.texture),Wt=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.__webglTexture,G||0,Wt)}M=-1},this.readRenderTargetPixels=function(b,N,G,V,O,ut,yt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){pt.bindFramebuffer(L.FRAMEBUFFER,Pt);try{const Lt=b.texture,Wt=Lt.format,Yt=Lt.type;if(!Tt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&G>=0&&G<=b.height-O&&L.readPixels(N,G,V,O,Kt.convert(Wt),Kt.convert(Yt),ut)}finally{const Lt=R!==null?wt.get(R).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(b,N,G,V,O,ut,yt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){const Lt=b.texture,Wt=Lt.format,Yt=Lt.type;if(!Tt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-V&&G>=0&&G<=b.height-O){pt.bindFramebuffer(L.FRAMEBUFFER,Pt);const Ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),L.readPixels(N,G,V,O,Kt.convert(Wt),Kt.convert(Yt),0);const ne=R!==null?wt.get(R).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,ne);const fe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zd(L,fe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.deleteBuffer(Ut),L.deleteSync(fe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,G=0){b.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-G),O=Math.floor(b.image.width*V),ut=Math.floor(b.image.height*V),yt=N!==null?N.x:0,Pt=N!==null?N.y:0;T.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,yt,Pt,O,ut),pt.unbindTexture()},this.copyTextureToTexture=function(b,N,G=null,V=null,O=0){b.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],N=arguments[2],O=arguments[3]||0,G=null);let ut,yt,Pt,Lt,Wt,Yt,Ut,ne,fe;const ve=b.isCompressedTexture?b.mipmaps[O]:b.image;G!==null?(ut=G.max.x-G.min.x,yt=G.max.y-G.min.y,Pt=G.isBox3?G.max.z-G.min.z:1,Lt=G.min.x,Wt=G.min.y,Yt=G.isBox3?G.min.z:0):(ut=ve.width,yt=ve.height,Pt=ve.depth||1,Lt=0,Wt=0,Yt=0),V!==null?(Ut=V.x,ne=V.y,fe=V.z):(Ut=0,ne=0,fe=0);const je=Kt.convert(N.format),re=Kt.convert(N.type);let It;N.isData3DTexture?(T.setTexture3D(N,0),It=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),It=L.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),It=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const Ci=L.getParameter(L.UNPACK_ROW_LENGTH),ae=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hi=L.getParameter(L.UNPACK_SKIP_PIXELS),bn=L.getParameter(L.UNPACK_SKIP_ROWS),Ze=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yt);const gs=b.isDataArrayTexture||b.isData3DTexture,ge=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const mi=wt.get(b),xs=wt.get(N),ei=wt.get(mi.__renderTarget),Hi=wt.get(xs.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,ei.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Gi=0;Gi<Pt;Gi++)gs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(b).__webglTexture,O,Yt+Gi),b.isDepthTexture?(ge&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(N).__webglTexture,O,fe+Gi),L.blitFramebuffer(Lt,Wt,ut,yt,Ut,ne,ut,yt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ge?L.copyTexSubImage3D(It,O,Ut,ne,fe+Gi,Lt,Wt,ut,yt):L.copyTexSubImage2D(It,O,Ut,ne,fe+Gi,Lt,Wt,ut,yt);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ge?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(It,O,Ut,ne,fe,ut,yt,Pt,je,re,ve.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(It,O,Ut,ne,fe,ut,yt,Pt,je,ve.data):L.texSubImage3D(It,O,Ut,ne,fe,ut,yt,Pt,je,re,ve):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Ut,ne,ut,yt,je,re,ve.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Ut,ne,ve.width,ve.height,je,ve.data):L.texSubImage2D(L.TEXTURE_2D,O,Ut,ne,ut,yt,je,re,ve);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ci),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hi),L.pixelStorei(L.UNPACK_SKIP_ROWS,bn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ze),O===0&&N.generateMipmaps&&L.generateMipmap(It),pt.unbindTexture()},this.copyTextureToTexture3D=function(b,N,G=null,V=null,O=0){return b.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,b=arguments[2],N=arguments[3],O=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,G,V,O)},this.initRenderTarget=function(b){wt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),pt.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,pt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class Tl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(t),this.density=e}clone(){return new Tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bi extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new U;class na{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new na(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qr extends Mn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zn;const ws=new U,Bn=new U,Hn=new U,Gn=new Q,bs=new Q,du=new me,Er=new U,Ts=new U,Ar=new U,Hc=new Q,Xa=new Q,Gc=new Q;class qa extends Ne{constructor(t=new Qr){if(super(),this.isSprite=!0,this.type="Sprite",zn===void 0){zn=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cg(e,5);zn.setIndex([0,1,2,0,2,3]),zn.setAttribute("position",new na(i,3,0,!1)),zn.setAttribute("uv",new na(i,2,3,!1))}this.geometry=zn,this.material=t,this.center=new Q(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bn.setFromMatrixScale(this.matrixWorld),du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bn.multiplyScalar(-Hn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;Cr(Er.set(-.5,-.5,0),Hn,a,Bn,n,r),Cr(Ts.set(.5,-.5,0),Hn,a,Bn,n,r),Cr(Ar.set(.5,.5,0),Hn,a,Bn,n,r),Hc.set(0,0),Xa.set(1,0),Gc.set(1,1);let o=t.ray.intersectTriangle(Er,Ts,Ar,!1,ws);if(o===null&&(Cr(Ts.set(-.5,.5,0),Hn,a,Bn,n,r),Xa.set(0,1),o=t.ray.intersectTriangle(Er,Ar,Ts,!1,ws),o===null))return;const l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:ai.getInterpolation(ws,Er,Ts,Ar,Hc,Xa,Gc,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cr(s,t,e,i,n,r){Gn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(bs.x=r*Gn.x-n*Gn.y,bs.y=n*Gn.x+r*Gn.y):bs.copy(Gn),s.copy(t),s.x+=bs.x,s.y+=bs.y,s.applyMatrix4(du)}class hg extends Ce{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ke,h=Ke,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn extends se{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}class el extends Mn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vc=new me,il=new Jh,Rr=new ca,Pr=new U;class nn extends Ne{constructor(t=new ue,e=new el){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(n),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;Vc.copy(n).invert(),il.copy(t.ray).applyMatrix4(Vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);Pr.fromBufferAttribute(u,m),Wc(Pr,m,l,n,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let v=d,g=f;v<g;v++)Pr.fromBufferAttribute(u,v),Wc(Pr,v,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wc(s,t,e,i,n,r,a){const o=il.distanceSqToPoint(s);if(o<e){const l=new U;il.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class fu extends Ce{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Fe,this.magFilter=r!==void 0?r:Fe,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class ug extends Ce{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ke,this.minFilter=Ke,this.generateMipmaps=!1,this.needsUpdate=!0}}class wn extends Ce{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Q:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new U,n=[],r=[],a=[],o=new U,l=new me;for(let f=0;f<=t;f++){const v=f/t;n[f]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Ie(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Ie(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(n[v],f*v)),a[v].crossVectors(n[v],r[v])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class El extends Ei{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Q){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dg extends El{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const Lr=new U,Ya=new Al,$a=new Al,Ka=new Al;class pu extends Ei{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new U){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Lr.subVectors(n[0],n[1]).add(n[0]),c=Lr);const u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Lr.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Ya.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,m),$a.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,m),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$a.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ya.calc(l),$a.calc(l),Ka.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new U().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xc(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function fg(s,t){const e=1-s;return e*e*t}function pg(s,t){return 2*(1-s)*s*t}function mg(s,t){return s*s*t}function ks(s,t,e,i){return fg(s,t)+pg(s,e)+mg(s,i)}function vg(s,t){const e=1-s;return e*e*e*t}function gg(s,t){const e=1-s;return 3*e*e*s*t}function xg(s,t){return 3*(1-s)*s*s*t}function _g(s,t){return s*s*s*t}function zs(s,t,e,i,n){return vg(s,t)+gg(s,e)+xg(s,i)+_g(s,n)}class mu extends Ei{constructor(t=new Q,e=new Q,i=new Q,n=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Q){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zs(t,n.x,r.x,a.x,o.x),zs(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yg extends Ei{constructor(t=new U,e=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new U){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zs(t,n.x,r.x,a.x,o.x),zs(t,n.y,r.y,a.y,o.y),zs(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vu extends Ei{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sg extends Ei{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends Ei{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ks(t,n.x,r.x,a.x),ks(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends Ei{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ks(t,n.x,r.x,a.x),ks(t,n.y,r.y,a.y),ks(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Xc(o,l.x,c.x,h.x,u.x),Xc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new Q().fromArray(n))}return this}}var sa=Object.freeze({__proto__:null,ArcCurve:dg,CatmullRomCurve3:pu,CubicBezierCurve:mu,CubicBezierCurve3:yg,EllipseCurve:El,LineCurve:vu,LineCurve3:Sg,QuadraticBezierCurve:gu,QuadraticBezierCurve3:xu,SplineCurve:_u});class Mg extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new sa[n.type]().fromJSON(n))}return this}}class qc extends Mg{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new vu(this.currentPoint.clone(),new Q(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new gu(this.currentPoint.clone(),new Q(t,e),new Q(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new mu(this.currentPoint.clone(),new Q(t,e),new Q(i,n),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new _u(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new El(t,e,i,n,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qi extends ue{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,h=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qs extends ue{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],d=[],f=[];let v=0;const g=[],m=i/2;let p=0;w(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function w(){const x=new U,P=new U;let A=0;const C=(e-t)/i;for(let R=0;R<=r;R++){const M=[],_=R/r,E=_*(e-t)+t;for(let D=0;D<=n;D++){const I=D/n,k=I*l+o,X=Math.sin(k),B=Math.cos(k);P.x=E*X,P.y=-_*i+m,P.z=E*B,u.push(P.x,P.y,P.z),x.set(X,C,B).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-_),M.push(v++)}g.push(M)}for(let R=0;R<n;R++)for(let M=0;M<r;M++){const _=g[M][R],E=g[M+1][R],D=g[M+1][R+1],I=g[M][R+1];(t>0||M!==0)&&(h.push(_,E,I),A+=3),(e>0||M!==r-1)&&(h.push(E,D,I),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const P=v,A=new Q,C=new U;let R=0;const M=x===!0?t:e,_=x===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),v++;const E=v;for(let D=0;D<=n;D++){const k=D/n*l+o,X=Math.cos(k),B=Math.sin(k);C.x=M*B,C.y=m*_,C.z=M*X,u.push(C.x,C.y,C.z),d.push(0,_,0),A.x=X*.5+.5,A.y=B*.5*_+.5,f.push(A.x,A.y),v++}for(let D=0;D<n;D++){const I=P+D,k=E+D;x===!0?h.push(k,k+1,I):h.push(k+1,k,I),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xs extends Qs{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cl extends qc{constructor(t){super(t),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new qc().fromJSON(n))}return this}}const wg={triangulate:function(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let r=yu(s,0,n,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=Cg(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let v=e;v<n;v+=e)u=s[v],d=s[v+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return qs(r,a,e,o,l,f,0),a}};function yu(s,t,e,i,n){let r,a;if(n===zg(s,t,e,i)>0)for(r=t;r<e;r+=i)a=Yc(r,s[r],s[r+1],a);else for(r=e-i;r>=t;r-=i)a=Yc(r,s[r],s[r+1],a);return a&&ua(a,a.next)&&($s(a),a=a.next),a}function yn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(ua(e,e.next)||ye(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qs(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Dg(s,i,n,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Tg(s,i,n,r):bg(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),$s(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Eg(yn(s),t,e),qs(s,t,e,i,n,r,2)):a===2&&Ag(s,t,e,i,n,r):qs(yn(s),t,e,i,n,r,1);break}}}function bg(s){const t=s.prev,e=s,i=s.next;if(ye(t,e,i)>=0)return!1;const n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=n<r?n<a?n:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=n>r?n>a?n:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=f&&jn(n,o,r,l,a,c,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Tg(s,t,e,i){const n=s.prev,r=s,a=s.next;if(ye(n,r,a)>=0)return!1;const o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,v=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=nl(f,v,t,e,i),w=nl(g,m,t,e,i);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=p&&x&&x.z<=w;){if(y.x>=f&&y.x<=g&&y.y>=v&&y.y<=m&&y!==n&&y!==a&&jn(o,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=g&&x.y>=v&&x.y<=m&&x!==n&&x!==a&&jn(o,h,l,u,c,d,x.x,x.y)&&ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=g&&y.y>=v&&y.y<=m&&y!==n&&y!==a&&jn(o,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=w;){if(x.x>=f&&x.x<=g&&x.y>=v&&x.y<=m&&x!==n&&x!==a&&jn(o,h,l,u,c,d,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Eg(s,t,e){let i=s;do{const n=i.prev,r=i.next.next;!ua(n,r)&&Su(n,i,i.next,r)&&Ys(n,r)&&Ys(r,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),$s(i),$s(i.next),i=s=r),i=i.next}while(i!==s);return yn(i)}function Ag(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ng(a,o)){let l=Mu(a,o);a=yn(a,a.next),l=yn(l,l.next),qs(a,t,e,i,n,r,0),qs(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Cg(s,t,e,i){const n=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=yu(s,o,l,i,!1),c===c.next&&(c.steiner=!0),n.push(Fg(c));for(n.sort(Rg),r=0;r<n.length;r++)e=Pg(n[r],e);return e}function Rg(s,t){return s.x-t.x}function Pg(s,t){const e=Lg(s,t);if(!e)return t;const i=Mu(e,s);return yn(i,i.next),yn(e,e.next)}function Lg(s,t){let e=t,i=-1/0,n;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===r))return n}e=e.next}while(e!==t);if(!n)return null;const o=n,l=n.x,c=n.y;let h=1/0,u;e=n;do r>=e.x&&e.x>=l&&r!==e.x&&jn(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Ys(e,s)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&Ug(n,e)))&&(n=e,h=u)),e=e.next;while(e!==o);return n}function Ug(s,t){return ye(s.prev,s,t.prev)<0&&ye(t.next,s,s.next)<0}function Dg(s,t,e,i){let n=s;do n.z===0&&(n.z=nl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Ig(n)}function Ig(s){let t,e,i,n,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;e=i}r.nextZ=null,c*=2}while(a>1);return s}function nl(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Fg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function jn(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Ng(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Og(s,t)&&(Ys(s,t)&&Ys(t,s)&&kg(s,t)&&(ye(s.prev,s,t.prev)||ye(s,t.prev,t))||ua(s,t)&&ye(s.prev,s,s.next)>0&&ye(t.prev,t,t.next)>0)}function ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ua(s,t){return s.x===t.x&&s.y===t.y}function Su(s,t,e,i){const n=Dr(ye(s,t,e)),r=Dr(ye(s,t,i)),a=Dr(ye(e,i,s)),o=Dr(ye(e,i,t));return!!(n!==r&&a!==o||n===0&&Ur(s,e,t)||r===0&&Ur(s,i,t)||a===0&&Ur(e,s,i)||o===0&&Ur(e,t,i))}function Ur(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Dr(s){return s>0?1:s<0?-1:0}function Og(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ys(s,t){return ye(s.prev,s,s.next)<0?ye(s,t,s.next)>=0&&ye(s,s.prev,t)>=0:ye(s,t,s.prev)<0||ye(s,s.next,t)<0}function kg(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Mu(s,t){const e=new sl(s.i,s.x,s.y),i=new sl(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yc(s,t,e,i){const n=new sl(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function $s(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zg(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}class Bs{static area(t){const e=t.length;let i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){const i=[],n=[],r=[];$c(t),Kc(i,t);let a=t.length;e.forEach($c);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Kc(i,e[l]);const o=wg.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function $c(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Kc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class da extends ue{constructor(t=new Cl([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ce(n,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Bg;let y,x=!1,P,A,C,R;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,P=p.computeFrenetFrames(h,!1),A=new U,C=new U,R=new U),d||(m=0,f=0,v=0,g=0);const M=o.extractPoints(c);let _=M.shape;const E=M.holes;if(!Bs.isClockWise(_)){_=_.reverse();for(let tt=0,ht=E.length;tt<ht;tt++){const L=E[tt];Bs.isClockWise(L)&&(E[tt]=L.reverse())}}const I=Bs.triangulateShape(_,E),k=_;for(let tt=0,ht=E.length;tt<ht;tt++){const L=E[tt];_=_.concat(L)}function X(tt,ht,L){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,L)}const B=_.length,K=I.length;function H(tt,ht,L){let Dt,st,Tt;const pt=tt.x-ht.x,zt=tt.y-ht.y,wt=L.x-tt.x,T=L.y-tt.y,S=pt*pt+zt*zt,z=pt*T-zt*wt;if(Math.abs(z)>Number.EPSILON){const j=Math.sqrt(S),et=Math.sqrt(wt*wt+T*T),Z=ht.x-zt/j,Rt=ht.y+pt/j,gt=L.x-T/et,bt=L.y+wt/et,Zt=((gt-Z)*T-(bt-Rt)*wt)/(pt*T-zt*wt);Dt=Z+pt*Zt-tt.x,st=Rt+zt*Zt-tt.y;const lt=Dt*Dt+st*st;if(lt<=2)return new Q(Dt,st);Tt=Math.sqrt(lt/2)}else{let j=!1;pt>Number.EPSILON?wt>Number.EPSILON&&(j=!0):pt<-Number.EPSILON?wt<-Number.EPSILON&&(j=!0):Math.sign(zt)===Math.sign(T)&&(j=!0),j?(Dt=-zt,st=pt,Tt=Math.sqrt(S)):(Dt=pt,st=zt,Tt=Math.sqrt(S/2))}return new Q(Dt/Tt,st/Tt)}const ot=[];for(let tt=0,ht=k.length,L=ht-1,Dt=tt+1;tt<ht;tt++,L++,Dt++)L===ht&&(L=0),Dt===ht&&(Dt=0),ot[tt]=H(k[tt],k[L],k[Dt]);const mt=[];let ct,Ft=ot.concat();for(let tt=0,ht=E.length;tt<ht;tt++){const L=E[tt];ct=[];for(let Dt=0,st=L.length,Tt=st-1,pt=Dt+1;Dt<st;Dt++,Tt++,pt++)Tt===st&&(Tt=0),pt===st&&(pt=0),ct[Dt]=H(L[Dt],L[Tt],L[pt]);mt.push(ct),Ft=Ft.concat(ct)}for(let tt=0;tt<m;tt++){const ht=tt/m,L=f*Math.cos(ht*Math.PI/2),Dt=v*Math.sin(ht*Math.PI/2)+g;for(let st=0,Tt=k.length;st<Tt;st++){const pt=X(k[st],ot[st],Dt);ft(pt.x,pt.y,-L)}for(let st=0,Tt=E.length;st<Tt;st++){const pt=E[st];ct=mt[st];for(let zt=0,wt=pt.length;zt<wt;zt++){const T=X(pt[zt],ct[zt],Dt);ft(T.x,T.y,-L)}}}const Xt=v+g;for(let tt=0;tt<B;tt++){const ht=d?X(_[tt],Ft[tt],Xt):_[tt];x?(C.copy(P.normals[0]).multiplyScalar(ht.x),A.copy(P.binormals[0]).multiplyScalar(ht.y),R.copy(y[0]).add(C).add(A),ft(R.x,R.y,R.z)):ft(ht.x,ht.y,0)}for(let tt=1;tt<=h;tt++)for(let ht=0;ht<B;ht++){const L=d?X(_[ht],Ft[ht],Xt):_[ht];x?(C.copy(P.normals[tt]).multiplyScalar(L.x),A.copy(P.binormals[tt]).multiplyScalar(L.y),R.copy(y[tt]).add(C).add(A),ft(R.x,R.y,R.z)):ft(L.x,L.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const ht=tt/m,L=f*Math.cos(ht*Math.PI/2),Dt=v*Math.sin(ht*Math.PI/2)+g;for(let st=0,Tt=k.length;st<Tt;st++){const pt=X(k[st],ot[st],Dt);ft(pt.x,pt.y,u+L)}for(let st=0,Tt=E.length;st<Tt;st++){const pt=E[st];ct=mt[st];for(let zt=0,wt=pt.length;zt<wt;zt++){const T=X(pt[zt],ct[zt],Dt);x?ft(T.x,T.y+y[h-1].y,y[h-1].x+L):ft(T.x,T.y,u+L)}}}$(),nt();function $(){const tt=n.length/3;if(d){let ht=0,L=B*ht;for(let Dt=0;Dt<K;Dt++){const st=I[Dt];Nt(st[2]+L,st[1]+L,st[0]+L)}ht=h+m*2,L=B*ht;for(let Dt=0;Dt<K;Dt++){const st=I[Dt];Nt(st[0]+L,st[1]+L,st[2]+L)}}else{for(let ht=0;ht<K;ht++){const L=I[ht];Nt(L[2],L[1],L[0])}for(let ht=0;ht<K;ht++){const L=I[ht];Nt(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}i.addGroup(tt,n.length/3-tt,0)}function nt(){const tt=n.length/3;let ht=0;Et(k,ht),ht+=k.length;for(let L=0,Dt=E.length;L<Dt;L++){const st=E[L];Et(st,ht),ht+=st.length}i.addGroup(tt,n.length/3-tt,1)}function Et(tt,ht){let L=tt.length;for(;--L>=0;){const Dt=L;let st=L-1;st<0&&(st=tt.length-1);for(let Tt=0,pt=h+m*2;Tt<pt;Tt++){const zt=B*Tt,wt=B*(Tt+1),T=ht+Dt+zt,S=ht+st+zt,z=ht+st+wt,j=ht+Dt+wt;Vt(T,S,z,j)}}}function ft(tt,ht,L){l.push(tt),l.push(ht),l.push(L)}function Nt(tt,ht,L){Ht(tt),Ht(ht),Ht(L);const Dt=n.length/3,st=w.generateTopUV(i,n,Dt-3,Dt-2,Dt-1);te(st[0]),te(st[1]),te(st[2])}function Vt(tt,ht,L,Dt){Ht(tt),Ht(ht),Ht(Dt),Ht(ht),Ht(L),Ht(Dt);const st=n.length/3,Tt=w.generateSideWallUV(i,n,st-6,st-3,st-2,st-1);te(Tt[0]),te(Tt[1]),te(Tt[3]),te(Tt[1]),te(Tt[2]),te(Tt[3])}function Ht(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function te(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Hg(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new sa[n.type]().fromJSON(n)),new da(i,t.options)}}const Bg={generateTopUV:function(s,t,e,i,n){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new Q(r,a),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],v=t[n*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-u),new Q(d,1-v),new Q(g,1-p)]:[new Q(o,1-l),new Q(h,1-u),new Q(f,1-v),new Q(m,1-p)]}};function Hg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class tr extends ue{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const w=[],y=p/i;let x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(n+A*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(n+A*r)*Math.sin(a+y*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+x,1-y),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){const y=h[p][w+1],x=h[p][w],P=h[p+1][w],A=h[p+1][w+1];(p!==0||a>0)&&f.push(y,x,A),(p!==i-1||l<Math.PI)&&f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rl extends ue{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let v=0;v<=n;v++){const g=v/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=n;v++){const g=(n+1)*f+v-1,m=(n+1)*(f-1)+v-1,p=(n+1)*(f-1)+v,w=(n+1)*f+v;a.push(g,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Pl extends ue{constructor(t=new xu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new Q;let h=new U;const u=[],d=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),w(),p()}function m(y){h=t.getPointAt(y/e,h);const x=a.normals[y],P=a.binormals[y];for(let A=0;A<=n;A++){const C=A/n*Math.PI*2,R=Math.sin(C),M=-Math.cos(C);l.x=M*x.x+R*P.x,l.y=M*x.y+R*P.y,l.z=M*x.z+R*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=n;x++){const P=(n+1)*(y-1)+(x-1),A=(n+1)*y+(x-1),C=(n+1)*y+x,R=(n+1)*(y-1)+x;v.push(P,A,R),v.push(A,C,R)}}function w(){for(let y=0;y<=e;y++)for(let x=0;x<=n;x++)c.x=y/e,c.y=x/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Pl(new sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class rl extends Mn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gg extends rl{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const jc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Vg{constructor(t,e,i){const n=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null}}}const Wg=new Vg;class Ll{constructor(t){this.manager=t!==void 0?t:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";class Xg extends Ll{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=jc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Ws("img");function l(){h(),jc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Ul extends Ll{constructor(t){super(t)}load(t,e,i,n){const r=new Ce,a=new Xg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}}class Dl extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new at(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const ja=new me,Zc=new U,Jc=new U;class wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zc),Jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jc),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Qc=new me,Es=new U,Za=new U;class qg extends wu{constructor(){super(new we(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Es.setFromMatrixPosition(t.matrixWorld),i.position.copy(Es),Za.copy(i.position),Za.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Za),i.updateMatrixWorld(),n.makeTranslation(-Es.x,-Es.y,-Es.z),Qc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc)}}class bu extends Dl{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new qg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Yg extends wu{constructor(){super(new sn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $g extends Dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Yg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kg extends Dl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Tu extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class jg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=th();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function th(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);const Eu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Zg=new sn(-1,1,1,-1,0,1);class Jg extends ue{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const Qg=new Jg;class Au{constructor(t){this._mesh=new W(Qg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Zg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Cu extends er{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Mt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ia.clone(t.uniforms),this.material=new Mt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Au(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class eh extends er{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class tx extends er{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ex{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Q);this._width=i.width,this._height=i.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Be}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cu(Eu),this.copyPass.material.blending=Oi,this.clock=new jg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}eh!==void 0&&(a instanceof eh?i=!0:a instanceof tx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ix extends er{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new at}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const nx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class hs extends er{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Q(t.x,t.y):new Q(256,256),this.clearColor=new at(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,a,{type:Be}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Re(r,a,{type:Be});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Re(r,a,{type:Be});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=nx;this.highPassUniforms=ia.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Q(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Eu;this.copyUniforms=ia.clone(h.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ie,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new at,this.oldClearAlpha=1,this.basic=new bi,this.fsQuad=new Au(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=hs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=hs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Mt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Mt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}hs.BlurDirectionX=new Q(1,0);hs.BlurDirectionY=new Q(0,1);const sx={bloom:.55,bloomRadius:.55,bloomThreshold:.82,exposure:1,toneMap:1,vignette:.28,grain:.035,saturation:1},rx={uniforms:{tDiffuse:{value:null},uExposure:{value:1},uToneMap:{value:1},uVignette:{value:.28},uGrain:{value:.035},uTime:{value:0},uFade:{value:0},uSat:{value:1},uRes:{value:new Q(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uExposure,uToneMap,uVignette,uGrain,uTime,uFade,uSat; uniform vec2 uRes;
    varying vec2 vUv;
    vec3 aces(vec3 x){ // ACES fitted (Narkowicz)
      x*=0.6; return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.,1.); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-0.055, step(0.0031308,c)); }
    float hash(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb * uExposure;
      c = mix(c, aces(c), uToneMap);
      float l = dot(c, vec3(0.2126,0.7152,0.0722)); c = mix(vec3(l), c, uSat);
      c = toSRGB(clamp(c,0.,1.));
      vec2 q = vUv-0.5; q.x *= uRes.x/uRes.y; float v = smoothstep(1.05, 0.25, length(q));
      c *= mix(1.0, v, uVignette);
      float g = hash(vUv*uRes + fract(uTime*7.13)*917.0) - 0.5;
      c += g * uGrain * (1.0 - l*0.5);
      c *= 1.0 - uFade;
      gl_FragColor = vec4(c, 1.0);
    }`};class ax{constructor(t){this.renderer=t;const e=t.getSize(new Q),i=new Re(e.x,e.y,{type:Be,samples:4});this.composer=new ex(t,i),this.renderPass=new ix(new Bi,new we),this.bloom=new hs(new Q(e.x/2,e.y/2),.5,.5,.85),this.grade=new Cu(rx),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.fade=0,this.noBloom=!1,this.direct=!1}checkBroken(t){const e=this.bloom,i=[e.materialHighPassFilter,e.compositeMaterial,e.blendMaterial,e.copyMaterial,...e.separableBlurMaterials||[]].filter(Boolean);!this.noBloom&&i.some(t)&&(this.noBloom=!0,console.warn("bloom is off: its shader failed on this GPU")),!this.direct&&t(this.grade.material)&&(this.direct=!0,console.warn("grading is off: its shader failed on this GPU"))}setSize(t,e){this.composer.setSize(t,e),this.bloom.setSize(Math.ceil(t/2),Math.ceil(e/2)),this.grade.uniforms.uRes.value.set(t,e)}render(t,e){const i={...sx,...t.post||{}};if(this.direct)return this.renderDirect(t,i);this.renderPass.scene=t.scene,this.renderPass.camera=t.camera,this.bloom.enabled=i.bloom>.001&&!this.noBloom&&!this.lowPower,this.bloom.strength=i.bloom,this.bloom.radius=i.bloomRadius,this.bloom.threshold=i.bloomThreshold;const n=this.grade.uniforms;n.uExposure.value=i.exposure,n.uToneMap.value=i.toneMap,n.uVignette.value=i.vignette,n.uGrain.value=i.grain,n.uSat.value=i.saturation,n.uTime.value=e,n.uFade.value=Math.min(1,this.fade+(i.fade||0)),this.composer.render()}renderDirect(t,e){const i=this.renderer;if(i.setRenderTarget(null),Math.min(1,this.fade+(e.fade||0))>.98){i.setClearColor(0,1),i.clear();return}const n=i.toneMapping,r=i.toneMappingExposure;i.toneMapping=e.toneMap?Fh:Mi,i.toneMappingExposure=e.exposure;try{i.render(t.scene,t.camera)}finally{i.toneMapping=n,i.toneMappingExposure=r}}}class ox{constructor(){this.ac=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),this.master=this.ac.createGain(),this.limiter=this.ac.createDynamicsCompressor(),Object.assign(this.limiter,{}),this.limiter.threshold.value=-6,this.limiter.knee.value=6,this.limiter.ratio.value=12,this.limiter.attack.value=.003,this.limiter.release.value=.2,this.clip=this.ac.createWaveShaper();const t=4096,e=new Float32Array(t),i=.75,n=.94-i;for(let r=0;r<t;r++){const a=r/(t-1)*2-1,o=Math.abs(a);e[r]=Math.sign(a)*(o<=i?o:i+n*Math.tanh((o-i)/n))}this.clip.curve=e,this.clip.oversample="none",this.master.connect(this.limiter).connect(this.clip).connect(this.ac.destination),this.master.gain.value=.9,this.buses=new Map,this.muted=!1,this._media=new WeakMap}async unlock(){this.ac.state!=="running"&&await this.ac.resume()}bus(t){if(!this.buses.has(t)){const e=this.ac.createGain();e.connect(this.master),this.buses.set(t,e)}return this.buses.get(t)}fade(t,e,i=1){const n=t?this.bus(t).gain:this.master.gain,r=this.ac.currentTime;n.cancelScheduledValues(r),n.setValueAtTime(n.value,r),n.linearRampToValueAtTime(e,r+Math.max(.01,i))}routeMedia(t,e){let i=this._media.get(t);i||(i=this.ac.createMediaElementSource(t),this._media.set(t,i));try{i.disconnect()}catch{}return i.connect(this.bus(e)),i}toggleMute(){return this.muted=!this.muted,this.fade(null,this.muted?0:.9,.25),this.muted}get now(){return this.ac.currentTime}}const lx={};class cx{constructor(t){this.audio=t,this.items=new Map}get(t){if(this.items.has(t))return this.items.get(t);const e=lx[t];if(!e)throw new Error("unknown media "+t);const i=document.createElement("video");i.src=e.src,i.preload="auto",i.playsInline=!0,i.crossOrigin="anonymous",i.loop=!!e.loop,i.muted=!1;const n=new fu(i);n.colorSpace=Te,n.minFilter=Fe,n.magFilter=Fe,n.generateMipmaps=!1;const r={video:i,tex:n,name:t,ready:new Promise(a=>i.addEventListener("canplaythrough",a,{once:!0}))};return this.items.set(t,r),r}async play(t,{bus:e=t,from:i=null,loop:n}={}){const r=this.get(t);this.audio.routeMedia(r.video,e),n!==void 0&&(r.video.loop=n),i!==null&&(r.video.currentTime=i);try{await r.video.play()}catch(a){console.warn("video play failed",t,a)}return r}pause(t){const e=this.items.get(t);e&&e.video.pause()}hold(t,e){const i=this.get(t);return i.video.pause(),i.video.currentTime=e,i}preload(t){return Promise.all(t.map(e=>this.get(e).ready))}}const Ot=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),dt=(s,t,e)=>s+(t-s)*e,Y=(s,t,e)=>Ot((e-s)/(t-s)),it=s=>(s=Ot(s),s*s*(3-2*s)),Ru=s=>(s=Ot(s),s*s*s*(s*(s*6-15)+10)),es=(s,t,e,i)=>dt(s,t,1-Math.exp(-e*i)),rt={linear:s=>s,silk:s=>1-Math.pow(1-Ot(s),3.2),glide:s=>(s=Ot(s),s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2),land:s=>{s=Ot(s);const t=1.15;return 1+(t+1)*Math.pow(s-1,3)+t*Math.pow(s-1,2)},expoIn:s=>s<=0?0:Math.pow(2,10*Ot(s)-10),expoOut:s=>s>=1?1:1-Math.pow(2,-10*Ot(s))};function Sn(s=1){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ih(s,{font:t='600 120px "Playfair Display"',color:e="#f3e7cf",lineHeight:i=1.15,pad:n=24,align:r="center",letterSpacing:a=0,shadow:o=null,maxWidth:l=4096}={}){s=Array.isArray(s)?s:[s];const c=document.createElement("canvas"),h=c.getContext("2d");h.font=t;const u=parseFloat(t.match(/(\d+(?:\.\d+)?)px/)[1]),d=s.map(m=>h.measureText(m).width+a*m.length),f=Math.min(l,Math.ceil(Math.max(...d)+n*2)),v=Math.ceil(u*i*s.length+n*2);c.width=f,c.height=v,h.font=t,h.fillStyle=e,h.textBaseline="middle",h.textAlign=r,"letterSpacing"in h&&(h.letterSpacing=a+"px"),o&&(h.shadowColor=o.color,h.shadowBlur=o.blur),s.forEach((m,p)=>{const w=r==="center"?f/2:r==="right"?f-n:n;h.fillText(m,w,n+u*i*(p+.5))});const g=new wn(c);return g.colorSpace=Te,g.anisotropy=8,{tex:g,w:f,h:v,aspect:f/v,canvas:c}}function al(s){const t=new W(new kt(2,2),s);return t.frustumCulled=!1,t}const Ks=new Set;function nh(s,t,e=rt.silk,{delay:i=0}={}){return new Promise(n=>{const r={t:-i,dur:Math.max(1e-4,s),fn:t,ease:e,resolve:n,dead:!1};r.cancel=()=>{r.dead=!0,Ks.delete(r),n(!1)},Ks.add(r),i<=0&&t(e(0))})}function Ir(s){for(const t of[...Ks])t.cancel()}function sh(s){for(const t of[...Ks]){if(t.dead||(t.t+=s,t.t<0))continue;const e=Ot(t.t/t.dur);t.fn(t.ease(e)),e>=1&&(Ks.delete(t),t.resolve(!0))}}const hx={school:"Heritage Xperiential Learning School",className:"Class 8I",theme:"Past vs Future: Breaking Stereotypes",date:"Friday, 11 December 2026 · 9:05 AM · MP Hall",prayer:{kicker:"Class 8I Assembly",title:"Morning Prayer",instruction:"Please stand, fold your hands and close your eyes",lines:[],closing:""},thought:{title:"Thought of the Day",paragraph:"Stereotypes often lead people to judge others without truly knowing them. Every individual has their own abilities, thoughts and qualities that make them unique. No one should be defined by assumptions or general opinions.",last:"True understanding comes from looking beyond stereotypes and respecting everyone for who they are.",author:""},skits:[{hero:"SKIT 1",name:"Past vs Present",mood:"cyan",pairs:[["BOYS DON'T CRY","BOYS CAN CRY"],["GIRLS CAN'T CODE","GIRLS SHIP CODE"],["ART IS NOT A CAREER","ART IS A CAREER"],["DOCTOR OR ENGINEER","BE ANYTHING"],["LOG KYA KAHENGE?","LET THEM TALK"],["BE NORMAL","BE YOU"]]},{hero:"SKIT 2",name:"Old Rules, New Roles",mood:"magenta",pairs:[["COOKING IS A GIRL'S JOB","COOKING IS EVERYONE'S JOB"],["GRANDPARENTS CAN'T USE TECH","DADI HAS A CHANNEL"],["MATHS IS FOR BOYS","MATHS IS FOR ANYONE"],["DANCE IS FOR GIRLS","DANCE IS FOR ANYONE"],["GIRLS DON'T PLAY CRICKET","GIRLS PLAY CRICKET"],["KNOW YOUR PLACE","MAKE YOUR PLACE"]]}],backdrops:{skit1:[],skit2:[]},band:{kicker:"Class 8I presents",hero:"THE BAND",labels:{drums:"Drums",guitar:"Guitar",bass:"Bass",vocals:"Vocals"},track:["media/band/track.mp3","media/band/track.m4a","media/band/track.wav","media/band/track.ogg"],bpm:101},dance:{title:"Dance",hero:"DANCE",track:["media/dance/track.mp3","media/dance/track.m4a","media/dance/track.wav","media/dance/track.ogg"],bpm:112},thanks:{title:"Thank You",line:"Stereotypes are only old habits. Today we broke a few. Tomorrow is ours to write.",by:"Class 8I Assembly"},anthem:{call:"Please stand for the National Anthem",title:"Jana Gana Mana",titleHi:"जन गण मन"}};class li{constructor(t){this.ctx=t,this.scene=new Bi,this.camera=new we(40,t.size.aspect,.05,2e3),this.camera.position.set(0,0,10),this.steps=1,this.step=0,this.time=0,this.post={},this.el=document.createElement("div"),this.el.className="section-layer",this.el.dataset.section=this.constructor.id,t.overlayRoot.appendChild(this.el),this.el.style.display="none"}async load(){}enter(t){}setStep(t,e=!1){this.step=t}update(t,e){}hurry(){return!1}wheel(t){return!1}async leave(){return null}exit(){}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}}_e(li,"id","base"),_e(li,"title","Base");const tn=new URLSearchParams(location.search).has("shot"),fa=s=>"./"+s;class Pu{constructor(t,e,i,{loop:n=!1}={}){this.ctx=t,this.bus=i;const r=document.createElement("video");r.src=fa(e),r.preload="auto",r.playsInline=!0,r.crossOrigin="anonymous",r.loop=n,r.muted=!1,this.video=r,this.tex=new fu(r),this.tex.colorSpace=Te,this.tex.minFilter=Fe,this.tex.magFilter=Fe,this.tex.generateMipmaps=!1,this.ready=new Promise(a=>{r.readyState>=3?a():r.addEventListener("canplaythrough",a,{once:!0}),setTimeout(a,8e3)}),this.routed=!1,this.want=null,this.ended=new Promise(a=>r.addEventListener("ended",a))}get aspect(){return(this.video.videoWidth||16)/(this.video.videoHeight||9)}get duration(){return this.video.duration||0}route(){this.routed||(this.ctx.audio.routeMedia(this.video,this.bus),this.routed=!0)}async play(t=null){if(t!==null&&(this.video.currentTime=t),tn){this.want=t??this.video.currentTime;return}this.route();try{await this.video.play()}catch(e){console.warn("play failed",this.video.src,e)}}pause(){this.video.pause()}seek(t){if(!tn)return;const e=this.duration||1e9;t=this.video.loop?t%e:Math.min(t,e-.02),Math.abs(this.video.currentTime-t)>.004&&(this.video.pause(),this.video.currentTime=t)}settle(){const t=this.video;return new Promise(e=>{const i=()=>{this.tex.needsUpdate=!0,e()};if(!t.seeking&&t.readyState>=2)return i();t.addEventListener("seeked",i,{once:!0}),setTimeout(i,4e3)})}}class Lu{constructor(t,e){this.ctx=t,this.bus=e,this.buf={},this.live=new Set}async load(t){const e=this.ctx.audio.ac;await Promise.all(Object.entries(t).map(async([i,n])=>{try{const r=await fetch(fa(n));this.buf[i]=await e.decodeAudioData(await r.arrayBuffer())}catch(r){console.warn("sfx load failed",n,r)}}))}play(t,{gain:e=1,loop:i=!1,at:n=0,fadeIn:r=0,loopLen:a=0}={}){const o=this.buf[t];if(!o||tn)return{fade(){},stop(){}};const l=this.ctx.audio.ac,c=l.createBufferSource();c.buffer=o,c.loop=i,i&&a&&(c.loopStart=Math.max(0,o.duration-a),c.loopEnd=o.duration);const h=l.createGain();c.connect(h).connect(this.ctx.audio.bus(this.bus));const u=l.currentTime+n;r>0?(h.gain.setValueAtTime(0,u),h.gain.linearRampToValueAtTime(e,u+r)):h.gain.value=e,c.start(u);const d={fade:(f,v=1)=>{const g=l.currentTime;h.gain.cancelScheduledValues(g),h.gain.setValueAtTime(h.gain.value,g),h.gain.linearRampToValueAtTime(f,g+Math.max(.02,v))},stop:(f=.6)=>{d.fade(0,f);try{c.stop(l.currentTime+f+.05)}catch{}this.live.delete(d)}};return c.onended=()=>this.live.delete(d),this.live.add(d),d}stopAll(t=.8){for(const e of[...this.live])e.stop(t)}}function ra(s,t,e=1){s.audio.fade(t,e,.02)}function Uu(s,t,e=new Qt){return s>t?e.set(t/s,1,(1-t/s)/2,0):e.set(1,s/t,0,(1-s/t)/2)}function is(s,t=0){const e=new W(new kt(2,2),s);return e.frustumCulled=!1,e.renderOrder=t,e}const ns="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",ux=`
  float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
    return mix(mix(hash12(i), hash12(i+vec2(1,0)), u.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`;function dx(s){const t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild}function fx(s,t){if(document.getElementById(s))return;const e=document.createElement("style");e.id=s,e.textContent=t,document.head.appendChild(e)}const Ja=[.9968,.9939,.9907,.9872,.9834,.9794,.9752,.9706,.9656,.9601,.9543,.9483,.9419,.935,.9277,.92,.9119,.9033,.8944,.885,.8752,.865,.8544,.8433,.8319,.82,.8076,.795,.782,.7687,.755,.7407,.7261,.7114,.6962,.6809,.6653,.6494,.6332,.6166,.6,.5834,.5668,.55,.5332,.5163,.4994,.4825,.4654,.4485,.4315,.4147,.3979,.3814,.3653,.3491,.3334,.3176,.3022,.2872,.2724,.2579,.2439,.2301,.2169,.2038,.1911,.1788,.1669,.1554,.1444,.1337,.1235,.1138,.1044,.0957,.0873,.0794,.0718,.0645,.0575,.0508,.0447,.0389,.0336,.0287,.024,.0197,.0156,.0117,.0082,.005,.0022],px=[[44,1],[224,-1]];function mx(s){for(const[t,e]of px){const i=s-t;if(i>=0&&i<Ja.length)return e>0?Ja[i]:1-Ja[i]}return null}const vx=30,gx=360;class ol extends li{constructor(t){super(t),this.steps=1,this.post={bloom:0,toneMap:0,vignette:0,grain:.012},this.plate=new Pu(t,"media/title/title-shadow.mp4","title",{loop:!0}),this.mat=new Mt({uniforms:{tVid:{value:this.plate.tex},uCover:{value:new Qt(1,1,0,0)},uScale:{value:1},uLift:{value:1}},vertexShader:ns,fragmentShader:`
        uniform sampler2D tVid; uniform vec4 uCover; uniform float uScale, uLift; varying vec2 vUv;
        vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
        void main(){
          vec2 uv = (vUv - .5) / uScale + .5;
          uv = uv * uCover.xy + uCover.zw;
          gl_FragColor = vec4(lin(texture2D(tVid, uv).rgb) * uLift, 1.);
        }`,depthTest:!1,depthWrite:!1}),this.scene.add(is(this.mat))}async load(){await this.plate.ready}resize(t,e){super.resize(t,e),Uu(this.plate.aspect,t/e,this.mat.uniforms.uCover.value)}enter(t){ra(this.ctx,"title"),this.resize(this.ctx.size.w,this.ctx.size.h);const e=this.mat.uniforms;this.plate.play(0),this._shown?(e.uLift.value=1,e.uScale.value=1):(e.uLift.value=0,this.ctx.anim(1.8,i=>{e.uLift.value=i},rt.silk),this.ctx.anim(3.2,i=>{e.uScale.value=1.035-.035*i},rt.glide)),this._shown=!0}update(t){this.plate.seek(t)}shotSync(){return this.plate.settle()}toScreenX(t){const e=this.mat.uniforms.uCover.value,i=this.mat.uniforms.uScale.value;return((t-e.z)/e.x-.5)*i+.5}bladeX(){const t=Math.round((this.plate.video.currentTime||0)*vx)%gx,e=mx(t);return e===null?null:this.toScreenX(e)}async leave(){const t=this.bladeX(),e=t!==null&&t>.16&&t<.84;return{gateX:e?t:.5,onBlade:e,bladeX:t,videoTime:this.plate.video.currentTime}}exit(){this.ctx.audio.fade("title",0,1.4);const t=this.plate.video;if(tn){t.pause();return}setTimeout(()=>{this.ctx.show.cur!==this&&t.pause()},1600)}}_e(ol,"id","title"),_e(ol,"title","Title");const Qa={drop:[53.05,53.6],open:[53.55,54.95],sheen:[54.45,55.6],close:[55.85,56.5],lift:[56.4,56.95]},si=2400,ze=640,ni=.026,to=.011;function xx(){const s=document.createElement("canvas");s.width=si,s.height=ze;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,ze);e.addColorStop(0,"#081129"),e.addColorStop(.22,"#12255a"),e.addColorStop(.5,"#183170"),e.addColorStop(.78,"#12255a"),e.addColorStop(1,"#081129"),t.fillStyle=e,t.fillRect(0,0,si,ze),t.globalAlpha=.06,t.strokeStyle="#9fb6ff",t.lineWidth=1;for(let u=-ze;u<si;u+=7)t.beginPath(),t.moveTo(u,0),t.lineTo(u+ze,ze),t.stroke();t.globalAlpha=.05,t.strokeStyle="#000";for(let u=0;u<si+ze;u+=9)t.beginPath(),t.moveTo(u,0),t.lineTo(u-ze,ze),t.stroke();t.globalAlpha=1;const i=(u,d)=>{const f=t.createLinearGradient(0,u,0,d);return f.addColorStop(0,"#fff3c4"),f.addColorStop(.28,"#f2c96a"),f.addColorStop(.5,"#b8812c"),f.addColorStop(.62,"#d9a646"),f.addColorStop(.82,"#ffe7a3"),f.addColorStop(1,"#9a6a22"),f};t.fillStyle="rgba(0,0,0,.35)",t.fillRect(0,0,si,34),t.fillRect(0,ze-34,si,34),t.strokeStyle=i(0,ze),t.lineWidth=7,t.strokeRect(46,46,si-92,ze-92),t.lineWidth=2.5,t.strokeRect(66,66,si-132,ze-132),t.fillStyle=i(0,ze);for(const[u,d]of[[66,66],[si-66,66],[66,ze-66],[si-66,ze-66]])t.save(),t.translate(u,d),t.rotate(Math.PI/4),t.fillRect(-13,-13,26,26),t.restore();const n=si/2,r=262;t.font=`900 ${r}px "Playfair Display", Georgia, serif`,"letterSpacing"in t&&(t.letterSpacing="14px"),t.textAlign="center",t.textBaseline="alphabetic";const a=352;t.save(),t.shadowColor="rgba(0,0,0,.65)",t.shadowBlur=26,t.shadowOffsetY=12,t.fillStyle="#4a2f0c",t.fillText("CLASS 8-I",n,a+5),t.restore(),t.fillStyle=i(a-r*.78,a+8),t.fillText("CLASS 8-I",n,a),t.lineWidth=2,t.strokeStyle="rgba(255,244,210,.55)",t.strokeText("CLASS 8-I",n,a),t.font='700 66px "Space Mono", "Courier New", monospace',"letterSpacing"in t&&(t.letterSpacing="14px"),t.fillStyle="#ecd9a6";const o="BREAKING STEREOTYPES",l=530;t.fillText(o,n+8,l);const c=t.measureText(o).width/2+40;t.fillStyle=i(l-30,l);for(const u of[-1,1])t.fillRect(n+u*c-(u>0?0:120),l-24,120,4),t.save(),t.translate(n+u*(c+128),l-22),t.rotate(Math.PI/4),t.fillRect(-7,-7,14,14),t.restore();"letterSpacing"in t&&(t.letterSpacing="0px");const h=new wn(s);return h.colorSpace=Te,h.anisotropy=8,h.generateMipmaps=!0,h.minFilter=Ji,h}class _x{constructor(t){this.group=new be,this.group.visible=!1,t.add(this.group),this.U={tCloth:{value:null},uW:{value:2.4},uH:{value:.64},uR:{value:0},uOuter:{value:ni},uTime:{value:0},uWave:{value:0},uAlpha:{value:0},uSheen:{value:-1},uTotal:{value:1}};const e=new kt(1,1,360,6);this.cloth=new W(e,new Mt({uniforms:this.U,side:xe,transparent:!0,depthTest:!0,depthWrite:!0,vertexShader:`
        uniform float uW, uH, uR, uOuter, uTime, uWave, uTotal;
        varying vec2 vUv; varying vec3 vN; varying float vRoll, vX;
        void main(){
          vUv = uv;
          float X = position.x * uW, Y = position.y * uH;
          float ax = abs(X), sg = X < 0. ? -1. : 1.;
          vec3 P; vec3 N = vec3(0., 0., 1.);
          if (ax <= uR) {
            // open cloth: a slow breath travelling across it, pinned at the rods
            float pin = smoothstep(0., .25, uR - ax);
            float w = uWave * pin * (sin(X * 4.2 - uTime * 1.3) * .010 + sin(X * 9.1 + Y * 3. + uTime * 2.1) * .004);
            P = vec3(X, Y, w);
            N = normalize(vec3(-uWave * pin * (cos(X * 4.2 - uTime * 1.3) * .042), 0., 1.));
            vRoll = 0.;
          } else {
            // wound on the rod: a spiral from the outer layer inwards
            float s = ax - uR;
            float r = max(uOuter - s * ${to.toFixed(4)}, ${(ni*.98).toFixed(4)});
            float a = log(uOuter / r) / ${to.toFixed(4)};
            P = vec3(sg * (uR + r * sin(a)), Y, -uOuter + r * cos(a));
            N = vec3(sg * sin(a), 0., cos(a));
            vRoll = 1.;
          }
          vX = ax;
          vN = normalize(normalMatrix * N);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.);
        }`,fragmentShader:`
        uniform sampler2D tCloth; uniform float uAlpha, uSheen, uR;
        varying vec2 vUv; varying vec3 vN; varying float vRoll, vX;
        void main(){
          vec3 c = texture2D(tCloth, vUv).rgb;
          vec3 n = normalize(vN); if (!gl_FrontFacing) { n = -n; c = vec3(.035, .05, .11); }
          vec3 L = normalize(vec3(-.35, .55, .85));
          float dif = .6 + .55 * max(dot(n, L), 0.);
          // gold in the texture: warm and bright
          float goldness = smoothstep(.12, .35, c.r - c.b) * smoothstep(.05, .3, c.r);
          // a glint sweeping across, slanted
          float band = exp(-pow((vUv.x - uSheen - (vUv.y - .5) * .12) * 11., 2.));
          vec3 spec = vec3(1., .88, .6) * pow(max(dot(reflect(-L, n), vec3(0., 0., 1.)), 0.), 18.) * .25;
          c *= dif;
          c += goldness * (band * vec3(1.6, 1.25, .7) + spec * 2.);
          // shadow where the cloth meets its roll
          c *= mix(1., .55, vRoll * .6) * (1. - .35 * exp(-(uR - vX) * 40.) * (1. - vRoll));
          gl_FragColor = vec4(c, uAlpha);
        }`})),this.cloth.frustumCulled=!1,this.cloth.renderOrder=7,this.group.add(this.cloth),this.shadowMat=new Mt({uniforms:{...this.U,uSW:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vP; uniform float uSW, uH; void main(){ vP = position.xy * vec2(uSW + .5, uH + .5); gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 0., 1.); }",fragmentShader:`
        uniform float uSW, uH, uAlpha; varying vec2 vP;
        void main(){
          vec2 d = max(abs(vP) - vec2(uSW, uH) * .5 + .02, 0.);
          float a = exp(-dot(d, d) * 260.) * .55 * uAlpha;
          gl_FragColor = vec4(0., 0., 0., a);
        }`}),this.shadow=new W(new kt(1,1),this.shadowMat),this.shadow.position.set(.035,-.05,-.12),this.shadow.renderOrder=6,this.shadow.frustumCulled=!1,this.group.add(this.shadow),this.brassMat=new Mt({uniforms:{uAlpha:this.U.uAlpha},transparent:!0,vertexShader:"varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:`
        uniform float uAlpha; varying vec3 vN, vV;
        void main(){
          vec3 n = normalize(vN), v = normalize(vV), L = normalize(vec3(-.35, .55, .85));
          vec3 base = vec3(.62, .40, .13);
          float dif = .35 + .75 * max(dot(n, L), 0.);
          float sp = pow(max(dot(reflect(-L, n), v), 0.), 40.);
          float fr = pow(1. - max(dot(n, v), 0.), 3.);
          vec3 c = base * dif + vec3(1., .86, .55) * (sp * 1.6 + fr * .35);
          gl_FragColor = vec4(c, uAlpha);
        }`}),this.rods=[-1,1].map(()=>{const l=new be,c=new W(new Qs(ni*.9,ni*.9,1,24),this.brassMat),h=new tr(ni*1.75,24,16),u=new Xs(ni*.9,ni*2.6,20),d=[1,-1].map(f=>{const v=new be,g=new W(h,this.brassMat),m=new W(u,this.brassMat);return m.position.y=f*ni*2.4,f<0&&(m.rotation.z=Math.PI),v.add(g,m),l.add(v),v});return l.add(c),l.userData={bar:c,caps:d},[c,...d].forEach(f=>{f.renderOrder=8}),l.traverse(f=>{f.frustumCulled=!1,f.renderOrder=8}),this.group.add(l),l});const i=140,n=Sn(853),r=new Float32Array(i*4),a=new Float32Array(i*4);for(let l=0;l<i*4;l++)r[l]=n(),a[l]=n();const o=new ue;o.setAttribute("position",new se(new Float32Array(i*3),3)),o.setAttribute("aA",new se(r,4)),o.setAttribute("aB",new se(a,4)),this.sparkU={uFt:{value:0},uPx:{value:1},uAlpha:this.U.uAlpha,uW:this.U.uW,uH:this.U.uH},this.sparks=new nn(o,new Mt({uniforms:this.sparkU,transparent:!0,depthTest:!1,depthWrite:!1,blending:ie,vertexShader:`
        attribute vec4 aA, aB; uniform float uFt, uPx, uW, uH;
        varying vec3 vCol; varying float vA;
        float glide(float t){ t = clamp(t, 0., 1.); return t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.; }
        void main(){
          float t0 = ${Qa.open[0].toFixed(3)}, t1 = ${Qa.open[1].toFixed(3)};
          float te = t0 + .05 + pow(aA.x, .8) * (t1 - t0 - .15);     // when it leaves the rod
          float life = .5 + aA.y * .7, age = uFt - te;
          if (age < 0. || age > life) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
          float hw = uW * .5;
          float R = mix(${(ni*2).toFixed(4)}, hw, glide((te - t0) / (t1 - t0)));
          float side = aA.w < .5 ? -1. : 1.;
          // most from the finials (top and bottom), some from along the cloth edge
          float yy = aA.z < .7 ? (aA.z < .35 ? 1. : -1.) * (uH * .55 + .03) : (aB.w - .5) * uH;
          vec2 v = vec2(side * (.15 + .55 * aB.x), (aB.y - .35) * .9);
          float k = 3., f = (1. - exp(-k * age)) / k;
          vec3 P = vec3(side * R + v.x * f, yy + v.y * f - .7 * age * age, .05 + aB.z * .05);
          vec4 mv = modelViewMatrix * vec4(P, 1.);
          gl_Position = projectionMatrix * mv;
          float heat = 1. - age / life;
          gl_PointSize = (1.8 + 3.2 * aB.w * aB.w) * uPx * (.4 + .6 * sqrt(heat));
          vCol = mix(vec3(1., .55, .15), vec3(1., .9, .6), smoothstep(.3, .9, heat));
          vA = smoothstep(0., .03, age) * (.3 + .7 * heat) * (.7 + .3 * sin(age * 50. + aB.z * 30.));
        }`,fragmentShader:`
        uniform float uAlpha; varying vec3 vCol; varying float vA;
        void main(){ vec2 d = gl_PointCoord - .5; float a = exp(-dot(d, d) * 24.); gl_FragColor = vec4(vCol * a * vA * 2.2 * uAlpha, 1.); }`})),this.sparks.frustumCulled=!1,this.sparks.renderOrder=9,this.group.add(this.sparks)}async load(){try{await Promise.race([Promise.all(['900 262px "Playfair Display"','700 66px "Space Mono"'].map(t=>document.fonts.load(t))),new Promise(t=>setTimeout(t,3e3))])}catch{}this.U.tCloth.value=xx(),this.ok=!0}layout(t,e=1){this.sparkU.uPx.value=e;const i=Math.min(2.5,2*t*.72),n=i*ze/si;this.W=i,this.H=n,this.U.uW.value=i,this.U.uH.value=n,this.y0=.4,this.rods.forEach(r=>{const a=n*1.1;r.userData.bar.scale.y=a,r.userData.caps.forEach((o,l)=>{o.position.y=(l===0?1:-1)*(a/2+ni*.9)})})}hide(){this.group.visible=!1}update(t,e,i=1){if(!this.ok)return;const n=Qa;if(t<n.drop[0]-.05||t>n.lift[1]+.05||i<=.001){this.group.visible=!1;return}this.group.visible=!0;const r=this.U,a=this.W;this.H;const o=rt.land(Y(n.drop[0],n.drop[1],t)),l=rt.expoIn(Y(n.lift[0],n.lift[1],t)),c=this.y0+(1-o)*1.35+l*1.5,h=rt.glide(Y(n.open[0],n.open[1],t))*(1-rt.glide(Y(n.close[0],n.close[1],t))),u=a/2,d=u-ni*2,f=dt(u-d,u,h),v=u-f,g=ni+v*to;r.uR.value=f,r.uOuter.value=g,r.uTime.value=e,this.sparkU.uFt.value=t,r.uWave.value=it(Y(n.open[1]-.4,n.open[1]+.6,t)),r.uSheen.value=dt(-.25,1.25,it(Y(n.sheen[0],n.sheen[1],t))),r.uAlpha.value=i>=.999?1:Ot(i);const m=Math.sin((t-n.drop[1])*5.2)*Math.exp(-Math.max(t-n.drop[1],0)*2.2)*.02*o;this.group.position.set(0,c,0),this.group.rotation.set(0,0,m-l*.05),this.rods.forEach((p,w)=>{const y=w===0?-1:1;p.position.set(y*f,0,-g),p.rotation.y=-y*(f/Math.max(g,.001))}),this.shadowMat.uniforms.uSW.value=2*f+g*2}}const rh={grow:.42,crack:[.4,.75],open:[.62,2.35],haze:[.4,.8,1.05,2.55],fly:[.95,2.95],filmAt:1.7,end:2.95},yx=1.34,Sx=.05,ah=1.35,Fr=900,Du=40,dn=1/Math.tan(ti.degToRad(Du/2)),Mx="vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }";class ll extends li{constructor(t){super(t),this.steps=1,this.post={bloom:0,bloomThreshold:.92,bloomRadius:.5,toneMap:0,vignette:0,grain:.02},this.plate=new Pu(t,"media/film/film-hd.mp4","film",{loop:!1}),this.sfx=new Lu(t,"film-fx"),this.camera=new we(Du,t.size.aspect,.01,50),this.camera.position.set(0,0,dn),this.U={tPrev:{value:null},tFilm:{value:this.plate.tex},tStill:{value:null},uFilmCover:{value:new Qt(1,1,0,0)},uHasPrev:{value:0},uFilmScale:{value:1},uStill:{value:0},uFade:{value:1},uAsp:{value:t.size.aspect},uTime:{value:0},uGate:{value:.5},uTheta:{value:0},uDim:{value:1},uLight:{value:0},uRim:{value:0},uHaze:{value:0},uGapL:{value:.5},uGapR:{value:.5},uGateW:{value:0},uGrow:{value:0},uCore:{value:0},uGlow:{value:0},uFlare:{value:0},uSeamT:{value:0},uPx:{value:1},uMote:{value:0},uOldX:{value:-1}},this.bgMat=new Mt({uniforms:this.U,vertexShader:ns,depthTest:!1,depthWrite:!1,fragmentShader:`
        uniform sampler2D tFilm, tStill; uniform vec4 uFilmCover;
        uniform float uHasPrev, uFilmScale, uStill, uFade, uAsp, uHaze, uGapL, uGapR;
        varying vec2 vUv;
        ${Mx}
        vec3 film(vec2 p){
          vec2 q = .5 + (p - .5) / uFilmScale;
          vec2 uv = clamp(q, .001, .999) * uFilmCover.xy + uFilmCover.zw;
          vec3 c = lin(texture2D(tFilm, uv).rgb);
          if (uStill > 0.) c = mix(c, texture2D(tStill, uv).rgb, uStill);
          return c;
        }
        void main(){
          vec3 c = film(vUv);
          if (uHasPrev > .5 && uHaze > 0.) {
            // the light flooding through the gap: brightest at its middle, a cool-white haze over the film
            float cx = (uGapL + uGapR) * .5, hw = max((uGapR - uGapL) * .5, .002);
            float dx = (vUv.x - cx) / (hw + .06);
            float h = uHaze * exp(-dx * dx * 1.6) * (1. - .25 * abs(vUv.y - .5));
            // translucent: the film's own light shows through it, so the gap is luminous, never a flat white slab
            float fl = dot(c, vec3(.2126, .7152, .0722));
            c = mix(c, vec3(.82, .9, 1.) * (.78 + .3 * fl), clamp(h * .82, 0., 1.));
          }
          gl_FragColor = vec4(c * uFade, 1.);
        }`}),this.scene.add(is(this.bgMat,0));const e=new kt(1,1,1,1);this.flats=[1,-1].map(d=>{const f=new Mt({uniforms:{...this.U,uSide:{value:d}},depthTest:!1,depthWrite:!1,side:xe,vertexShader:`
          uniform float uSide, uGate, uTheta, uAsp;
          varying vec2 vScr; varying float vDist; varying vec3 vP, vN;
          void main(){
            vec2 l = position.xy + .5;
            float W = (uSide > 0. ? uGate : 1. - uGate) * 2. * uAsp;   // width in world units
            float s = uSide > 0. ? l.x : 1. - l.x;                     // 0 at the hinge (screen edge), 1 at the cut
            float hinge = -uSide * uAsp;
            float c = cos(uTheta), sn = sin(uTheta);
            vec3 P = vec3(hinge + uSide * s * W * c, (l.y - .5) * 2. * ${ah.toFixed(2)}, -s * W * sn);
            vScr = vec2(uSide > 0. ? l.x * uGate : uGate + l.x * (1. - uGate), (l.y - .5) * ${ah.toFixed(2)} + .5);
            vDist = (1. - s) * W;
            vP = P; vN = vec3(uSide * sn, 0., c);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.);
          }`,fragmentShader:`
          uniform sampler2D tPrev; uniform float uSide, uDim, uLight, uRim, uGateW, uFade, uTheta, uOldX;
          varying vec2 vScr; varying float vDist; varying vec3 vP, vN;
          void main(){
            vec2 sc = clamp(vScr, vec2(.0005), vec2(.9995));
            vec3 col = texture2D(tPrev, sc).rgb;
            // the loop's own blade, when the cut is somewhere else: paint its line out so there's only one light
            float w = .0045;
            if (uOldX > 0. && abs(sc.x - uOldX) < w) {
              vec3 a = texture2D(tPrev, vec2(uOldX - w, sc.y)).rgb, b = texture2D(tPrev, vec2(uOldX + w, sc.y)).rgb;
              col = mix(a, b, smoothstep(-w, w, sc.x - uOldX));
            }
            // past the frame's top and bottom the stage just continues into the dark
            float out_ = max(-vScr.y, vScr.y - 1.);
            col *= 1. - smoothstep(0., .12, out_) * .9;
            // lit from the gap: the face turning toward the light catches it
            vec3 G = vec3(uGateW, 0., -.7);
            float lam = max(dot(normalize(vN), normalize(G - vP)), 0.);
            float shade = uDim * (.8 + .6 * lam * uLight);
            col *= shade;
            // depth: the far edge falls away into shadow
            col *= mix(1., .5, clamp(-vP.z * .2, 0., 1.));
            // the cut itself glows, and light washes across the flat beside it
            vec3 blade = vec3(.78, .9, 1.);
            float rim = exp(-vDist * 70.) * uRim;
            float wash = (exp(-vDist * 3.5) * .2 + exp(-vDist * 14.) * .22) * uLight;
            col += blade * (rim * 2.2 + wash);
            gl_FragColor = vec4(col * uFade, 1.);
          }`}),v=new W(e,f);return v.frustumCulled=!1,v.renderOrder=2,this.scene.add(v),v}),this.lightMat=new Mt({uniforms:this.U,vertexShader:ns,depthTest:!1,depthWrite:!1,transparent:!0,blending:ie,fragmentShader:`
        uniform float uAsp, uGapL, uGapR, uGrow, uCore, uGlow, uFlare, uHaze, uFade;
        varying vec2 vUv;
        void main(){
          float cx = (uGapL + uGapR) * .5, hw = (uGapR - uGapL) * .5 * uAsp;
          float dx = max(abs(vUv.x - cx) * uAsp - hw, 0.);          // distance from the light, aspect-true
          float ay = abs(vUv.y - .5) * 2.;
          float body = smoothstep(uGrow + .001, uGrow - .06, ay);   // the line runs out from the middle
          float tip = exp(-pow((ay - uGrow) * 9., 2.)) * (1. - smoothstep(.9, 1., uGrow));   // hot points at its running ends
          float core = uCore * (exp(-dx * 900.) * body + exp(-dx * 260.) * tip * .9);
          float glow = uGlow * (exp(-dx * 22.) * (.35 + .65 * body) * .55 + exp(-dx * 5.) * .12);
          float flare = uFlare * exp(-abs(vUv.y - .5) * 320.) * exp(-dx * 1.5);
          glow += uHaze * (exp(-dx * 16.) * .32 + exp(-dx * 4.) * .08) * (1. - .3 * ay);
          vec3 c = vec3(.96, .98, 1.) * core + vec3(.6, .78, 1.) * glow + vec3(.72, .86, 1.) * flare;
          gl_FragColor = vec4(c * uFade, 1.);
        }`}),this.light=is(this.lightMat,4),this.scene.add(this.light);const i=Sn(811),n=new Float32Array(Fr*4),r=new Float32Array(Fr*4);for(let d=0;d<Fr*4;d++)n[d]=i(),r[d]=i();const a=new ue;a.setAttribute("position",new se(new Float32Array(Fr*3),3)),a.setAttribute("aA",new se(n,4)),a.setAttribute("aB",new se(r,4)),this.sparkMat=new Mt({uniforms:this.U,depthTest:!1,depthWrite:!1,transparent:!0,blending:ie,vertexShader:`
        attribute vec4 aA, aB; uniform float uSeamT, uGateW, uPx;
        varying vec3 vCol; varying float vA;
        void main(){
          float ts = .02 + pow(aA.x, 1.7) * .62;                      // most fly off as the blade ignites
          float life = .45 + aA.y * 1.05;
          float age = uSeamT - ts;
          if (age < 0. || age > life) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
          float g0 = 1. - pow(1. - clamp(ts / ${rh.grow.toFixed(2)}, 0., 1.), 3.);
          float y0 = (aA.z * 2. - 1.) * g0;
          float dir = aA.w < .5 ? -1. : 1.;
          vec2 v = vec2(dir * (.18 + 1.5 * pow(aB.x, 1.6)), (aB.y - .3) * 1.5);
          float k = 2.6, f = (1. - exp(-k * age)) / k;
          vec3 P = vec3(uGateW + v.x * f, y0 + v.y * f - .55 * age * age, .03 + aB.z * .12);
          vec4 mv = modelViewMatrix * vec4(P, 1.);
          gl_Position = projectionMatrix * mv;
          float heat = 1. - age / life;
          gl_PointSize = (2.2 + 4.6 * aB.w * aB.w) * uPx * (${dn.toFixed(4)} / -mv.z) * (.45 + .55 * sqrt(heat));
          vec3 c = mix(vec3(1., .42, .1), vec3(1., .78, .42), smoothstep(.15, .6, heat));
          c = mix(c, vec3(1., .97, .9), smoothstep(.72, 1., heat));
          vCol = c;
          vA = (.65 + .35 * sin(age * 55. + aB.z * 40.)) * smoothstep(0., .04, age) * (.35 + .65 * heat);
        }`,fragmentShader:`
        uniform float uFade; varying vec3 vCol; varying float vA;
        void main(){
          vec2 d = gl_PointCoord - .5;
          float a = exp(-dot(d, d) * 26.);
          gl_FragColor = vec4(vCol * a * vA * 3. * uFade, 1.);
        }`}),this.sparks=new nn(a,this.sparkMat),this.sparks.frustumCulled=!1,this.sparks.renderOrder=5,this.scene.add(this.sparks);const o=320,l=Sn(77),c=new Float32Array(o*3),h=new Float32Array(o*4);for(let d=0;d<o;d++){c[d*3]=(l()*2-1)*1.1,c[d*3+1]=(l()*2-1)*1.15,c[d*3+2]=-.2-Math.pow(l(),.8)*4.2;for(let f=0;f<4;f++)h[d*4+f]=l()}const u=new ue;u.setAttribute("position",new se(c,3)),u.setAttribute("aS",new se(h,4)),this.moteMat=new Mt({uniforms:this.U,depthTest:!1,depthWrite:!1,transparent:!0,blending:ie,vertexShader:`
        attribute vec4 aS; uniform float uSeamT, uGateW, uPx, uMote, uGapL, uGapR;
        varying float vA;
        void main(){
          vec3 P = position + vec3(uGateW, 0., 0.);
          P += vec3(sin(uSeamT * (.3 + aS.x * .5) + aS.y * 6.28) * .05, (uSeamT * .04 + sin(uSeamT * .7 + aS.z * 6.28) * .03), 0.);
          vec4 mv = modelViewMatrix * vec4(P, 1.);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          float sx = gl_Position.x / gl_Position.w * .5 + .5;
          float inGap = smoothstep(uGapL - .01, uGapL + .03, sx) * smoothstep(uGapR + .01, uGapR - .03, sx);
          gl_PointSize = (1. + 2.2 * aS.w) * uPx * ${dn.toFixed(4)} / max(d, .05);
          vA = uMote * inGap * smoothstep(.08, .5, d) * smoothstep(6., 2.5, d) * (.25 + .75 * aS.x);
        }`,fragmentShader:`
        uniform float uFade; varying float vA;
        void main(){ vec2 d = gl_PointCoord - .5; float a = exp(-dot(d, d) * 18.); gl_FragColor = vec4(vec3(.85, .92, 1.) * a * vA * .55 * uFade, 1.); }`}),this.motes=new nn(u,this.moteMat),this.motes.frustumCulled=!1,this.motes.renderOrder=3,this.scene.add(this.motes),this.seamObjs=[...this.flats,this.light,this.sparks,this.motes],this.seamObjs.forEach(d=>{d.visible=!1}),this.still=new Ul().load(fa("media/film/film-last.jpg"),d=>{d.colorSpace=Te}),this.still.colorSpace=Te,this.U.tStill.value=this.still,this.prevCopy=null,this._v=new U;try{this.banner=new _x(this.scene)}catch(d){console.warn("banner off",d),this.banner=null}}async load(){const t=this.banner?this.banner.load().catch(e=>{console.warn("banner off",e),this.banner=null}):null;await Promise.all([this.plate.ready,this.sfx.load({blade:"media/film/seam-blade.mp3"}),t])}filmTime(t){return this.filmStarted?tn?t-this.filmT0:this.plate.video.currentTime:-1}bannerTick(t){if(this.banner)try{const e=this.U.uFade.value*(1-this.U.uStill.value);this.banner.update(this.filmTime(t),t,e)}catch(e){console.warn("banner off",e);try{this.banner.hide()}catch{}this.banner=null}}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.U.uAsp.value=t/e,this.U.uPx.value=this.ctx.renderer.getPixelRatio()*e/1080*1.6,Uu(this.plate.aspect,t/e,this.U.uFilmCover.value);try{this.banner?.layout(t/e,this.U.uPx.value)}catch{this.banner=null}}copyPrev(t){const e=this.ctx.renderer,{width:i,height:n}=t.image;return(!this.prevCopy||this.prevCopy.width!==i||this.prevCopy.height!==n)&&(this.prevCopy?.dispose(),this.prevCopy=new Re(i,n,{type:Be,depthBuffer:!1}),this.copyScene=new Bi,this.copyMat=new Mt({uniforms:{t:{value:null}},vertexShader:ns,fragmentShader:"uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }",depthTest:!1}),this.copyScene.add(is(this.copyMat))),this.copyMat.uniforms.t.value=t,e.setRenderTarget(this.prevCopy),e.render(this.copyScene,this.camera),e.setRenderTarget(null),this.prevCopy.texture}enter(t){const e=this.U;if(this.resize(this.ctx.size.w,this.ctx.size.h),this.seamT=null,this.endT=0,this.ended=!1,this.leaving=!1,e.uStill.value=0,e.uFilmScale.value=1,this.camera.position.set(0,0,dn),this.plate.video.currentTime=0,this.plate.ended.then(()=>{this.ctx.show.cur===this&&(this.ended=!0)}),ra(this.ctx,"film-fx"),t&&t.tex){e.tPrev.value=this.copyPrev(t.tex),e.uHasPrev.value=1,e.uFade.value=1;const i=t.state&&typeof t.state.gateX=="number"?Ot(t.state.gateX,.16,.84):.5;e.uGate.value=i;const n=t.state&&typeof t.state.bladeX=="number"?t.state.bladeX:null;e.uOldX.value=n!==null&&!t.state.onBlade&&Math.abs(n-i)>.01?n:-1,e.uGateW.value=(i-.5)*2*e.uAsp.value,e.uGapL.value=e.uGapR.value=i,this.seamObjs.forEach(r=>{r.visible=!0}),this.ctx.audio.fade("film",0,.02),this.seamT=0,this.seam(0),this.sfx.play("blade",{gain:1}),this.filmStarted=!1}else e.uHasPrev.value=0,e.uFade.value=0,this.seamObjs.forEach(i=>{i.visible=!1}),ra(this.ctx,"film"),this.plate.play(0),this.filmStarted=!0,this.filmT0=0,this.ctx.anim(1.4,i=>{e.uFade.value=i},rt.silk)}screenX(t,e){return this._v.set(t,0,e).project(this.camera).x*.5+.5}seam(t){const e=this.U,i=rh,n=e.uAsp.value;e.uSeamT.value=t,e.uGrow.value=rt.expoOut(Y(0,i.grow,t));const r=it(Y(0,.1,t));e.uCore.value=r*(1.6-.75*it(Y(.12,.55,t)))*(1-it(Y(.85,1.7,t))),e.uGlow.value=r*(1.2-.5*it(Y(.15,.7,t)))*(1-it(Y(1.2,2.3,t))),e.uFlare.value=.85*it(Y(.02,.12,t))*(1-it(Y(.18,1,t))),e.uDim.value=dt(1,.52,rt.silk(Y(0,.8,t))),e.uLight.value=it(Y(.35,.75,t))*(1-it(Y(1.7,2.6,t))),e.uRim.value=it(Y(.25,.55,t))*(1-it(Y(1,2.1,t))),e.uHaze.value=it(Y(i.haze[0],i.haze[1],t))*(1-it(Y(i.haze[2],i.haze[3],t)));const a=Sx*it(Y(i.crack[0],i.crack[1],t));e.uTheta.value=dt(a,yx,rt.glide(Y(i.open[0],i.open[1],t)));const o=rt.glide(Y(i.fly[0],i.fly[1],t)),l=dn*(1-.014*rt.silk(Y(0,.9,t)));this.camera.position.set(e.uGateW.value*.9*o,0,dt(l,dn*.1,Math.pow(o,1.3))),this.camera.updateMatrixWorld();const c=e.uGate.value,h=e.uTheta.value,u=c*2*n,d=(1-c)*2*n;e.uGapL.value=this.screenX(-n+u*Math.cos(h),-u*Math.sin(h)),e.uGapR.value=this.screenX(n-d*Math.cos(h),-d*Math.sin(h)),e.uFilmScale.value=dt(.93,1,o),this.post.bloom=.42*Math.max(e.uCore.value/1.6,e.uHaze.value*.4),e.uMote.value=it(Y(.6,1.1,t))*(1-it(Y(2.3,2.9,t))),!this.filmStarted&&t>=i.filmAt&&(this.filmStarted=!0,this.filmT0=i.filmAt,this.ctx.audio.fade("film",0,.02),this.plate.play(0),this.ctx.audio.fade("film",1,i.end-i.filmAt+.4)),this.filmStarted||(this.plate.tex.needsUpdate=!0),t>=i.end&&(this.seamT=null,this.seamObjs.forEach(f=>{f.visible=!1}),e.uHasPrev.value=0,e.uFade.value=1,this.post.bloom=0,e.uHaze.value=0,this.camera.position.set(0,0,dn),e.uFilmScale.value=1.012,this.ctx.anim(.9,f=>{e.uFilmScale.value=1.012-.012*f},rt.land))}update(t,e){const i=this.U;i.uTime.value=t,this.seamT!==null&&(this.seamT+=e,this.seam(this.seamT)),this.filmStarted&&this.plate.seek(t-this.filmT0),this.bannerTick(t),tn&&this.filmStarted&&t-this.filmT0>=this.plate.duration-.05&&this.plate.duration&&(this.ended=!0),this.ended&&this.seamT===null&&!this.leaving&&(this.endT+=e,i.uFilmScale.value=1+.03*it(this.endT/14))}shotSync(){return this.plate.settle()}async leave(){if(this.leaving=!0,!this.ended){const t=this.U,e=t.uFilmScale.value;this.ctx.audio.fade("film",0,.9),await this.ctx.anim(.9,i=>{t.uStill.value=i,t.uFilmScale.value=dt(e,1.03,i)},rt.silk)}return{endedNaturally:this.ended}}exit(){try{this.banner?.hide()}catch{}this.ctx.audio.fade("film",0,1),this.ctx.audio.fade("film-fx",0,1),this.sfx.stopAll(1);const t=this.plate.video;if(tn){t.pause();return}setTimeout(()=>{this.ctx.show.cur!==this&&t.pause()},1100)}}_e(ll,"id","film"),_e(ll,"title","Short Film");const Vn=Math.PI/180,eo=36,wx=.2,oh=Math.acos(1/(1+wx)),lh={glow:[.2,1.4],part:[1,4.2],crest:4.8,text:5.2,bed:5.8},bx=`
.pr { position:absolute; inset:0; text-align:center; color:var(--paper); }
.pr > * { position:absolute; left:0; right:0; margin:0 auto; will-change: transform, opacity, filter; }
.pr-kicker { top:17.5vh; font:700 3.2vh var(--mono); letter-spacing:.42em; text-transform:uppercase; color:var(--bronze); padding-left:.42em; }
.pr-kicker::before, .pr-kicker::after { content:''; display:inline-block; vertical-align:middle; width:6vw; height:1px; margin:0 1.6vw; }
.pr-kicker::before { background:linear-gradient(90deg, transparent, var(--bronze-hi)); }
.pr-kicker::after { background:linear-gradient(90deg, var(--bronze-hi), transparent); }
.pr-title { top:22.5vh; font:400 9.6vh/1.1 var(--serif); color:#fff3dc; letter-spacing:.01em;
  text-shadow: 0 0 4vh rgba(0,0,0,.55); }
.pr-rule { top:36.5vh; width:16vw; height:1px; background:linear-gradient(90deg, transparent, var(--bronze-hi), transparent); }
.pr-instr { top:40vh; font:italic 400 5.2vh/1.3 var(--serif-2); color:var(--paper); text-shadow:0 0 3vh rgba(0,0,0,.6); }
.pr-lines { top:20.5vh; }
.pr-line { display:block; font:600 4.7vh/1.36 var(--serif-2); color:#f6ecd8; text-shadow:0 0 2.4vh rgba(0,0,0,.65); }
.pr-close { top:60vh; font:italic 400 4.5vh/1.3 var(--serif); color:#ffe2b8; text-shadow:0 0 .4vh rgba(0,0,0,.95), 0 0 1.2vh rgba(0,0,0,.9), 0 0 4vh rgba(0,0,0,.8); }
/* a soft dark scrim so the closing line stays crisp over the sunrise glow */
.pr-close::before { content:''; position:absolute; z-index:-1; left:20%; right:20%; top:-3vh; bottom:-3vh;
  background:radial-gradient(closest-side, rgba(0,0,0,.6), rgba(0,0,0,.3) 60%, transparent); }
`;class cl extends li{constructor(t){super(t),this.steps=((t.content.prayer||{}).lines||[]).length?3:1,this.base={bloom:.48,bloomRadius:.6,bloomThreshold:.8,toneMap:1,vignette:.24,grain:.022,exposure:1},this.post={...this.base},this.sfx=new Lu(t,"prayer"),this.camera=new we(eo,t.size.aspect,.01,10);const e=()=>new U;this.U={uRight:{value:e()},uUp:{value:e()},uFwd:{value:e()},uTh:{value:Math.tan(eo/2*Vn)},uAsp:{value:t.size.aspect},uC:{value:new U(0,-1.2,0)},uSun:{value:e()},uSunS:{value:new Q(.5,.25)},uSunVis:{value:0},uSunAmt:{value:0},uDawn:{value:0},uSpread:{value:0},uStars:{value:1},uTime:{value:0},tCloud:{value:null},uCloudOn:{value:0},uHoleR:{value:0},uCloudZoom:{value:1},uBack:{value:0},uPreGlow:{value:0},uRimK:{value:1},uGather:{value:0},uGlowC:{value:new Q(.5,.5)},uGlowR:{value:.125},uFade:{value:1}},this.mat=new Mt({uniforms:this.U,vertexShader:ns,depthTest:!1,depthWrite:!1,fragmentShader:`
        ${ux}
        uniform vec3 uRight, uUp, uFwd, uC, uSun; uniform float uTh, uAsp, uSunVis, uSunAmt, uDawn, uSpread, uStars, uTime;
        uniform vec2 uSunS; uniform sampler2D tCloud; uniform float uCloudOn, uHoleR, uCloudZoom, uBack, uPreGlow, uRimK;
        uniform float uGather, uGlowR, uFade; uniform vec2 uGlowC;
        varying vec2 vUv;
        const vec3 GOLD = vec3(1., .70, .26), AMBER = vec3(1., .42, .08), HOT = vec3(1., .93, .80), SKYB = vec3(.13, .28, .78);
        const vec3 DAWN = vec3(1., .6654, .3231);
        const vec3 AIRG = vec3(.25, .95, .45), AURT = vec3(.2, .85, .8), AURD = vec3(1., .72, .38);           // #ffd59a in linear light
        float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float sm(float x){ x = clamp(x, 0., 1.); return x * x * (3. - 2. * x); }
        vec3 rayDir(vec2 uv){ vec2 n = (uv - .5) * 2.; return normalize(uFwd + n.x * uAsp * uTh * uRight + n.y * uTh * uUp); }

        vec3 stars(vec3 d){
          vec3 col = vec3(0.);
          for (int L = 0; L < 2; L++){
            float K = L == 0 ? 160. : 420.;
            vec3 g = d * K, cell = floor(g);
            float h = hash13(cell + float(L) * 71.);
            if (h > (L == 0 ? .86 : .93)) {
              vec3 sp = cell + .5 + (vec3(hash13(cell + 1.7), hash13(cell + 5.3), hash13(cell + 9.1)) - .5) * .7;
              float r = length(g - sp);
              float b = pow(hash13(cell + 3.3), 3.) * (L == 0 ? 1.6 : .7);
              float tw = .75 + .25 * sin(uTime * (1. + 2. * hash13(cell + 2.)) + h * 40.);
              vec3 tint = mix(vec3(1., .86, .7), vec3(.75, .85, 1.), hash13(cell + 8.));
              col += tint * b * tw * exp(-r * r * (L == 0 ? 26. : 40.));
            }
          }
          return col;
        }

        vec3 space(vec2 uv){
          vec3 d = rayDir(uv);
          float b = dot(d, uC), c = dot(uC, uC) - 1.;
          float disc = b * b - c;
          bool hit = disc > 0. && b > 0.;
          vec3 pc = d * max(b, 0.) - uC;                  // closest point of the ray to the planet centre
          float dmin = length(pc);
          float a = acos(clamp(dot(d, uSun), -1., 1.));   // angle from the sun
          // light spreading along the limb from the sunrise point
          float spread = mix(.06, .95, uSpread);
          float near = exp(-a / spread);
          float glowAmt = uDawn * (.035 + 1.5 * near) + .008;
          vec3 hue = mix(SKYB, mix(GOLD, HOT, exp(-a / .05)), exp(-a / (spread * 1.1)));
          vec3 col;
          if (!hit) {
            float h = dmin - 1.;
            float thin = exp(-h / .0035), broad = exp(-h / .028), haze = exp(-h / .16);
            col = hue * glowAmt * (1.6 * thin + .55 * broad) + mix(SKYB, AMBER, near) * haze * uDawn * .05;
            col += stars(d) * uStars * (1. - clamp(broad * 1.5 + near * uDawn * 2., 0., 1.));
            // airglow: the thin green shell that orbit photos show just above the night limb
            col += AIRG * exp(-abs(h - .0075) / .0022) * (1. - near) * (.25 + .75 * uDawn) * .07;
            // aurora, only in the outer 15% of each side (never near the words): slow, faint curtains
            // rising off the limb, dawn gold at the horizon turning cool teal above
            float phi = atan(d.x, -d.z);
            float side = smoothstep(.7, .92, abs(uv.x - .5) * 2.);
            if (side > 0.) {
              float band = smoothstep(.4, .78, fbm(vec2(phi * 5. + uTime * .015, uTime * .02)));
              float rays = .55 + .45 * vnoise(vec2(phi * 90. + uTime * .05, uTime * .08));
              float hh = h - .004;
              float prof = smoothstep(0., .006, hh) * exp(-max(hh, 0.) / .035);
              col += mix(AURD, AURT, smoothstep(.002, .03, hh)) * band * rays * prof * side * .13;
            }
            // the sun's disc, only where the planet doesn't hide it
            col += HOT * uSunAmt * (smoothstep(.0105, .0075, a) * 30. + exp(-a / .012) * 3.);
          } else {
            float t = b - sqrt(disc);
            vec3 n = normalize(d * t - uC);
            float inEdge = (1. - dmin) ;
            // night side, with sunlit cloud tops only right at the dawn edge
            float lit = smoothstep(-.04, .16, dot(n, uSun));
            vec2 sph = vec2(atan(n.z, n.x), n.y);
            float litNear = lit * near * uDawn;               // cloud tops only show at the dawn edge: skip the noise elsewhere
            float cl = litNear > .002 ? smoothstep(.45, .8, fbm(sph * vec2(9., 22.) + vec2(uTime * .002, 0.))) : 0.;
            vec3 ground = mix(vec3(.004, .007, .016), vec3(.55, .42, .3), cl * lit) ;
            col = ground * (.12 + uDawn * lit * 1.4 * near);
            // atmosphere seen against the planet's edge
            col += hue * glowAmt * (1.3 * exp(-inEdge / .0025) + .25 * exp(-inEdge / .02));
          }
          // lens: soft glow and a flat starburst around the sun, scaled by how much of it has cleared the limb
          vec2 q = uv - uSunS; q.x *= uAsp; float r = length(q);
          float ang = atan(q.y, q.x);
          float spikes = pow(abs(cos(ang * 3.)), 140.) * exp(-r * 16.) + pow(abs(cos(ang * 3. + .52)), 220.) * exp(-r * 24.) * .6;
          float streak = exp(-abs(q.y) * 420.) * exp(-abs(q.x) * 5.5);
          col += (HOT * (spikes * .35 + exp(-r * 30.) * .9) + GOLD * (streak * .45 + exp(-r * 9.) * .16)) * uSunVis * uSunAmt;
          return col;
        }

        vec3 clouds(vec2 uv, vec3 behind){
          vec2 dq = uv - uSunS; dq.x *= uAsp;
          float r = length(dq);
          float t = uTime;
          // billowing, low-frequency edge (position-based noise: no seams)
          // sampled around a circle (angle, not x/y), so the opening is round and billowing, never boxy
          vec2 ring = r > 1e-4 ? dq / r : vec2(1., 0.);
          float edgeN = (fbm(ring * 1.7 + vec2(t * .04, -t * .03)) - .5) * (.1 + .26 * min(uHoleR, 1.35))
                      + (vnoise(ring * 5. - t * .2) - .5) * .025;
          float re = r + edgeN;
          float hr = uHoleR - .14;
          // clouds roll outward away from the opening, and we push in through them
          float push = max(hr, 0.) * .55 * exp(-max(re - hr, 0.) * 2.5);
          float rs = max(r - push, 0.) / uCloudZoom;
          vec2 dir = r > 1e-4 ? dq / r : vec2(0.);
          vec2 cuv = uSunS + vec2(dir.x / uAsp, dir.y) * rs;
          cuv += (vec2(fbm(cuv * 6. + t * .1), fbm(cuv * 6. - t * .1)) - .5) * .012 * (uBack + uHoleR);
          vec3 cl = texture2D(tCloud, clamp(cuv, .001, .999)).rgb;
          float lum = dot(cl, vec3(.2126, .7152, .0722));
          // light behind: silhouettes darken, edges catch gold, thin wisps glow
          float rim = exp(-max(re - hr, 0.) / .09) * uBack * uRimK;
          cl *= mix(1., .42, uBack);
          cl += GOLD * rim * (.5 + 1.8 * (1. - smoothstep(0., .5, lum)));
          cl += mix(AMBER, GOLD, .5) * uPreGlow * exp(-r * 3.2) * (.35 + .65 * (1. - smoothstep(0., .4, lum)));
          // the first light through the opening is warm and bright, not empty space
          behind += mix(GOLD, HOT, exp(-r * 7.)) * exp(-r * 8.) * uBack * (1. - sm(uHoleR * 1.4)) * 1.6;
          float m = smoothstep(hr - .06, hr + .2, re) * uCloudOn;
          cl += GOLD * (1. - smoothstep(hr, hr + .16, re)) * uBack * .6 * uRimK;
          return mix(behind, cl, m);
        }

        void main(){
          vec2 uv = vUv;
          vec3 col = space(uv);
          if (uCloudOn > 0.) col = clouds(uv, col);
          if (uGather > 0.) {
            vec2 q = uv - uGlowC; q.x *= uAsp;
            float r = length(q) / uGlowR;
            float prof = exp(-r * r * 2.6) * (1. - smoothstep(.55, 1., r) * .35);
            prof = max(prof - .0015, 0.);
            // the scene (and the hard sun disc on the horizon) goes first, so only the one soft glow is left
            col = mix(col * (1. - sm(uGather * 2.2)), DAWN * prof, smoothstep(.15, 1., uGather));
          }
          gl_FragColor = vec4(col * uFade, 1.);
        }
      `}),this.scene.add(is(this.mat)),this.fallbackCloud=new Ul().load(fa("media/film/film-last.jpg")),this.fallbackCloud.colorSpace=Te,this.cloudCopy=null,fx("prayer-css",bx);const i=t.content.prayer;this.el.appendChild(dx(`<div class="pr">
      <div class="pr-kicker">${i.kicker}</div>
      <div class="pr-title">${i.title}</div>
      <div class="pr-rule"></div>
      <div class="pr-instr">${i.instruction}</div>
      <div class="pr-lines">${i.lines.map(r=>`<span class="pr-line">${r}</span>`).join("")}</div>
      <div class="pr-close">${i.closing}</div>
    </div>`));const n=r=>this.el.querySelector(r);this.dom={kicker:n(".pr-kicker"),title:n(".pr-title"),rule:n(".pr-rule"),instr:n(".pr-instr"),lines:[...this.el.querySelectorAll(".pr-line")],close:n(".pr-close")},this.view={cam:0}}async load(){await this.sfx.load({rise:"media/prayer/prayer-rise.mp3",bed:"media/prayer/prayer-bed.mp3",chime:"media/prayer/prayer-chime.mp3",gather:"media/prayer/prayer-gather.mp3"})}resize(t,e){this.camera.aspect=t/e,this.U.uAsp.value=t/e}setEl(t,e,i=0,n=0,r=1){t.style.opacity=e.toFixed(3),t.style.transform=`translateY(${i.toFixed(3)}vh) scale(${r.toFixed(4)})`,t.style.filter=n>.05?`blur(${n.toFixed(2)}px)`:"none"}layout(t){const e={},i=t===0?[1,0,1]:[1,-13,.62];return e.kicker=t===0?[1,0,1]:[0,-6,1],e.title=i,e.rule=t===0?[.9,0,1]:[0,-12,.6],e.instr=t===0?[1,0,1]:[0,-2,1],e.lines=this.dom.lines.map(()=>t>=1?[1,0,1]:[0,1.4,1]),e.close=t>=2?[1,0,1]:[0,1.4,1],e}applyText(t,e,i=0){const n=this.layout(t),r=this.dom,a=(o,[l,c,h],u=0,d=1.5)=>{const f=o._st||[0,1.4,1];if(o._st=[l,c,h],e){this.setEl(o,l,c,0,h);return}const v=+f[0],g=+f[1],m=+f[2],p=l>v?7:0,w=l<v?5:0;this.ctx.anim(d,y=>this.setEl(o,dt(v,l,y),dt(g,c,y),dt(p,w,y),dt(m,h,y)),rt.silk,{delay:u})};a(r.kicker,n.kicker,i),a(r.title,n.title,i+(t===0?.25:0),t===0?2:1.4),a(r.rule,n.rule,i+(t===0?.6:0)),a(r.instr,n.instr,i+(t===0?.9:0),t===0?1.6:.8),r.lines.forEach((o,l)=>a(o,n.lines[l],i+(t===1?.35+l*.3:0),t===1?1.6:1)),a(r.close,n.close,i+(t===2?.15:0),1.8)}hideText(){for(const t of[this.dom.kicker,this.dom.title,this.dom.rule,this.dom.instr,this.dom.close,...this.dom.lines])t._st=[0,1.4,1],this.setEl(t,0,1.4,0,1)}lightFor(t){return[{dawn:.75,spread:.32,sun:1,elev:.5},{dawn:.85,spread:.45,sun:.9,elev:.55},{dawn:1,spread:.62,sun:.45,elev:.5}][t]}copyCloud(t){const e=this.ctx.renderer,{width:i,height:n}=t.image;return(!this.cloudCopy||this.cloudCopy.width!==i||this.cloudCopy.height!==n)&&(this.cloudCopy?.dispose(),this.cloudCopy=new Re(i,n,{type:Be,depthBuffer:!1}),this.copyScene=new Bi,this.copyMat=new Mt({uniforms:{t:{value:null}},vertexShader:ns,fragmentShader:"uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }",depthTest:!1}),this.copyScene.add(is(this.copyMat))),this.copyMat.uniforms.t.value=t,e.setRenderTarget(this.cloudCopy),e.render(this.copyScene,this.camera),e.setRenderTarget(null),this.cloudCopy.texture}enter(t){const e=this.U;this.resize(this.ctx.size.w,this.ctx.size.h),ra(this.ctx,"prayer"),this.hideText(),this.L={dawn:0,spread:0,sun:0,elev:-1.6},this.gather=null,this.bed=null,this.textShown=!1,e.uGather.value=0,e.uFade.value=1,e.tCloud.value=t&&t.tex?this.copyCloud(t.tex):this.fallbackCloud,this.seamT=0,e.uCloudOn.value=1,e.uHoleR.value=0,e.uCloudZoom.value=1,e.uBack.value=0,e.uPreGlow.value=0,e.uRimK.value=1,this.post={...this.base,toneMap:0,vignette:0,grain:.02,bloom:0},this.sfx.play("rise",{gain:1}),this.chimeNext=lh.crest}seam(t){const e=this.U,i=lh;e.uPreGlow.value=it(Y(i.glow[0],i.glow[1],t))*(1-it(Y(i.part[0]+.6,i.part[1],t))),e.uBack.value=it(Y(.5,2,t));const n=Y(i.part[0],i.part[1],t),r=rt.glide(n),a=e.uSunS.value,o=Math.hypot(Math.max(a.x,1-a.x)*e.uAsp.value,Math.max(a.y,1-a.y));e.uHoleR.value=r*Math.max(1.35,o+.5),e.uCloudZoom.value=1+.9*r;const l=it(Y(.35,.92,n));e.uCloudOn.value=t>i.part[1]?0:1-l,e.uRimK.value=1-.8*l;const c=it(Y(.4,2.6,t));this.post.toneMap=c,this.post.vignette=this.base.vignette*c,this.post.bloom=this.base.bloom*it(Y(1,3,t));const h=Y(1.2,i.crest+1.6,t);this.L.elev=dt(-1.6,.55,rt.glide(h)),this.L.dawn=.75*it(Y(.8,i.crest-1,t)),this.L.spread=.32*rt.silk(Y(i.crest-.4,i.crest+2.8,t)),this.L.sun=it(Y(i.crest-1.2,i.crest,t)),t>=i.text&&!this.textShown&&(this.textShown=!0,this.applyText(0,!1)),t>=i.bed&&!this.bed&&(this.bed=this.sfx.play("bed",{loop:!0,loopLen:40,gain:1,fadeIn:2.2})),t>=i.crest+3.4&&(this.seamT=null)}setStep(t,e=!1){const i=this.step;if(this.step=t,e){this.seamT=null,this.U.uCloudOn.value=0,this.post={...this.base},Object.assign(this.L,this.lightFor(t)),this.textShown=!0,this.applyText(t,!0),!this.bed&&!tn&&(this.bed=this.sfx.play("bed",{loop:!0,loopLen:40,gain:1,fadeIn:1.5}));return}this.seamT!==null&&(this.seamT=null,this.U.uCloudOn.value=0,this.post={...this.base},this.bed||(this.bed=this.sfx.play("bed",{loop:!0,loopLen:40,gain:1,fadeIn:1.5}))),this.textShown=!0,this.applyText(t,!1),t>i&&this.sfx.play("chime",{gain:.9})}update(t,e){const i=this.U;if(i.uTime.value=t,this.seamT!==null)this.seamT+=e,this.seam(this.seamT);else if(!this.gather){const v=this.lightFor(this.step),g=1-Math.exp(-e/1.6);for(const m in v)this.L[m]+=(v[m]-this.L[m])*g}const n=.35*Math.sin(t*.07)*Vn,r=(-1.2+.9*Math.sin(t*.05))*Vn,a=-(oh*180/Math.PI-8.6)*Vn+.15*Math.sin(t*.09)*Vn,o=eo-2.2*it(t/60);i.uTh.value=Math.tan(o/2*Vn);const l=this.camera;l.rotation.set(a,n,r,"YXZ"),l.updateMatrixWorld();const c=l.matrixWorld.elements;i.uRight.value.set(c[0],c[1],c[2]),i.uUp.value.set(c[4],c[5],c[6]),i.uFwd.value.set(-c[8],-c[9],-c[10]);const h=-oh+this.L.elev*.018;i.uSun.value.set(0,Math.sin(h),-Math.cos(h));const u=i.uSun.value,d=i.uFwd.value,f=u.dot(d);i.uSunS.value.set(.5+u.dot(i.uRight.value)/f/(2*i.uAsp.value*i.uTh.value),.5+u.dot(i.uUp.value)/f/(2*i.uTh.value)),i.uSunVis.value=it(Y(-.6,.6,this.L.elev)),i.uSunAmt.value=this.L.sun,i.uDawn.value=this.L.dawn,i.uSpread.value=this.L.spread,i.uStars.value=1-.55*this.L.dawn}async leave(){const t=this.dom;for(const r of[t.kicker,t.title,t.rule,t.instr,t.close,...t.lines]){const a=+r.style.opacity||0,o=r.style.transform;a>0&&this.ctx.anim(.4,l=>{r.style.opacity=(a*(1-l)).toFixed(3),r.style.transform=o},rt.silk)}this.sfx.play("gather",{gain:1}),this.bed&&this.bed.fade(0,1.2);const e=this.U,i=e.uSunS.value.clone(),n={...this.post};return this.gather=!0,this.seamT=null,e.uCloudOn.value=0,await this.ctx.anim(1.1,r=>{e.uGather.value=r,e.uGlowC.value.set(dt(i.x,.5,rt.glide(r)),dt(i.y,.5,rt.glide(r))),e.uGlowR.value=dt(.06,.125,rt.silk(r)),this.post.toneMap=dt(n.toneMap,0,r),this.post.bloom=dt(n.bloom,0,r),this.post.vignette=dt(n.vignette,0,r)},rt.linear,{delay:.25}),{glow:{x:.5,y:.5,radius:.125,color:"#ffd59a"}}}exit(){this.ctx.audio.fade("prayer",0,1.2),this.sfx.stopAll(1.2),this.bed=null,this.gather=null,this.textShown=!1}}_e(cl,"id","prayer"),_e(cl,"title","Morning Prayer");function Tx(s,t=4.2,e=2.6,i=.35){const n=Math.floor(s.sampleRate*t),r=s.createBuffer(2,n,s.sampleRate);for(let a=0;a<2;a++){const o=r.getChannelData(a);let l=0,c=a?2654435769:2135587861;for(let h=0;h<n;h++){c^=c<<13,c^=c>>>17,c^=c<<5;const u=(c>>>0)/4294967296*2-1,d=h/n;l+=(u-l)*(1-i*d);const f=h<s.sampleRate*.08&&Math.random()<.004?1.6:0;o[h]=(l+f*u)*Math.pow(1-d,e)*(h<64?h/64:1)}}return r}function Ex(s,t=2){const e=s.sampleRate*t|0,i=s.createBuffer(2,e,s.sampleRate);for(let n=0;n<2;n++){const r=i.getChannelData(n);let a=0;for(let o=0;o<e;o++){const l=Math.random()*2-1;a=.97*a+.03*l,r[o]=l*.6+a*3}}return i}function Ax(s=2.2){const e=new Float32Array(2048);for(let i=0;i<2048;i++){const n=i/2047*2-1;e[i]=Math.tanh(s*n)/Math.tanh(s)}return e}class ir{constructor(t,e,{wet:i=.32}={}){this.A=t,this.ac=t.ac;const n=this.ac;this.out=n.createGain(),this.out.gain.value=.85,this.out.connect(t.bus(e)),this.verb=n.createConvolver(),this.verb.buffer=Tx(n),this.wet=n.createGain(),this.wet.gain.value=i,this.verb.connect(this.wet).connect(this.out),this.dry=n.createGain(),this.dry.connect(this.out),this.sat=n.createWaveShaper(),this.sat.curve=Ax(),this.sat.oversample="2x",this.sat.connect(this.dry),this.sat.connect(this.verb),this.noise=Ex(n)}_send(t,e=1){if(t.connect(this.sat),e>0){const i=this.ac.createGain();i.gain.value=e,t.connect(i).connect(this.verb)}}_env(t,e,i,n,r,a){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(n,e+i),t.gain.setValueAtTime(n,e+i+r),t.gain.exponentialRampToValueAtTime(1e-4,e+i+r+a)}_noise(t,e){const i=this.ac.createBufferSource();return i.buffer=this.noise,i.loop=!0,i.start(t,Math.random()),i.stop(t+e+.1),i}at(t){return this.ac.currentTime+Math.max(0,t||0)}impact(t=0,e=1){const i=this.ac,n=this.at(t),r=i.createOscillator(),a=i.createGain();r.frequency.setValueAtTime(92,n),r.frequency.exponentialRampToValueAtTime(30,n+1.6*e),this._env(a,n,.006,.9*e,.05,1.9*e),r.connect(a),this._send(a,.15),r.start(n),r.stop(n+2.5*e);const o=this._noise(n,.25),l=i.createBiquadFilter(),c=i.createGain();l.type="highpass",l.frequency.value=2400,this._env(c,n,.002,.55*e,.01,.16),o.connect(l).connect(c),this._send(c,.8);const h=this._noise(n,1.6),u=i.createBiquadFilter(),d=i.createGain();u.type="lowpass",u.frequency.setValueAtTime(3800,n),u.frequency.exponentialRampToValueAtTime(140,n+1.2),u.Q.value=.8,this._env(d,n,.004,.7*e,.03,1.3*e),h.connect(u).connect(d),this._send(d,1.2),[173,241,389,611].forEach((f,v)=>{const g=i.createOscillator(),m=i.createGain();g.type="sine",g.frequency.value=f*(1+e*.02),this._env(m,n,.003,.05/(v+1),0,2.2),g.connect(m),this._send(m,1.5),g.start(n),g.stop(n+2.4)})}riser(t=0,e=2){const i=this.ac,n=this.at(t),r=this._noise(n,e),a=i.createBiquadFilter(),o=i.createGain();a.type="bandpass",a.Q.value=2.2,a.frequency.setValueAtTime(180,n),a.frequency.exponentialRampToValueAtTime(7200,n+e),o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.5,n+e*.97),o.gain.linearRampToValueAtTime(1e-4,n+e+.04),r.connect(a).connect(o),this._send(o,1.1),[-9,0,7,12].forEach((l,c)=>{const h=i.createOscillator(),u=i.createGain(),d=i.createBiquadFilter(),f=i.createStereoPanner();h.type="sawtooth",h.detune.value=l,h.frequency.setValueAtTime(110*(c===3?1.5:1),n),h.frequency.exponentialRampToValueAtTime(110*3*(c===3?1.5:1),n+e),d.type="lowpass",d.frequency.setValueAtTime(300,n),d.frequency.exponentialRampToValueAtTime(5200,n+e),f.pan.value=[-.7,-.2,.25,.7][c],u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(.06,n+e*.98),u.gain.linearRampToValueAtTime(1e-4,n+e+.03),h.connect(d).connect(u).connect(f),this._send(f,.9),h.start(n),h.stop(n+e+.1)})}whoosh(t=0,e=.9,i=-.8,n=.8,r=.5){const a=this.ac,o=this.at(t),l=this._noise(o,e),c=a.createBiquadFilter(),h=a.createGain(),u=a.createStereoPanner();c.type="bandpass",c.Q.value=1.4,c.frequency.setValueAtTime(400,o),c.frequency.exponentialRampToValueAtTime(3600,o+e*.55),c.frequency.exponentialRampToValueAtTime(700,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(r,o+e*.5),h.gain.exponentialRampToValueAtTime(1e-4,o+e),u.pan.setValueAtTime(i,o),u.pan.linearRampToValueAtTime(n,o+e),l.connect(c).connect(h).connect(u),this._send(u,.7)}shimmer(t=0,e=220,i=4,n=.08){const r=this.ac,a=this.at(t);[1,1.5,2,2.5,3,4,5].forEach((o,l)=>{[-6,6].forEach(c=>{const h=r.createOscillator(),u=r.createGain();h.type="sine",h.frequency.value=e*o,h.detune.value=c;const d=.4+l*.12;this._env(u,a,d,n/(1+l*.6),i*.3,i*.7),h.connect(u),this._send(u,2.2),h.start(a),h.stop(a+d+i+.2)})})}pad(t=[110,164.8,220,277.2],e=.05,i=1400){const n=this.ac,r=n.currentTime,a=[],o=n.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(e,r+2.5);const l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=i,l.Q.value=.6;const c=n.createOscillator(),h=n.createGain();return c.frequency.value=.09,h.gain.value=i*.45,c.connect(h).connect(l.frequency),c.start(),l.connect(o),this._send(o,1.8),t.forEach((u,d)=>[-8,0,8].forEach((f,v)=>{const g=n.createOscillator();g.type=v===1?"triangle":"sawtooth",g.frequency.value=u,g.detune.value=f+d;const m=n.createGain();m.gain.value=v===1?.5:.22,g.connect(m).connect(l),g.start(),a.push(g)})),a.push(c),(u=1.5)=>{const d=n.currentTime;o.gain.cancelScheduledValues(d),o.gain.setValueAtTime(o.gain.value,d),o.gain.exponentialRampToValueAtTime(1e-4,d+u),a.forEach(f=>{try{f.stop(d+u+.1)}catch{}})}}tear(t=0,e=.35,i=.5){const n=this.ac,r=this.at(t),a=this._noise(r,e+.1),o=n.createBiquadFilter(),l=n.createBiquadFilter(),c=n.createGain(),h=n.createStereoPanner();o.type="highpass",o.frequency.value=700,l.type="peaking",l.frequency.setValueAtTime(1800,r),l.frequency.linearRampToValueAtTime(4200,r+e),l.gain.value=8,c.gain.setValueAtTime(1e-4,r);let u=r,d=625341585;for(;u<r+e;){d^=d<<13,d^=d>>>17,d^=d<<5;const m=(d>>>0)/4294967296;c.gain.setValueAtTime(i*(.25+.75*m)*(.6+.4*(u-r)/e),u),c.gain.setValueAtTime(1e-4,u+.002+m*.004),u+=.004+m*.01}h.pan.setValueAtTime(0,r),h.pan.linearRampToValueAtTime(.15,r+e),a.connect(o).connect(l).connect(c).connect(h),this._send(h,.5);const f=this._noise(r,.2),v=n.createBiquadFilter(),g=n.createGain();v.type="lowpass",v.frequency.value=600,this._env(g,r,.004,i*.5,.02,.15),f.connect(v).connect(g),this._send(g,.4)}clap(t=0,e=.5,i=0){const n=this.ac,r=this.at(t),a=this._noise(r,.3),o=n.createBiquadFilter(),l=n.createGain(),c=n.createStereoPanner();o.type="bandpass",o.frequency.value=1150,o.Q.value=1.1,c.pan.value=i,l.gain.setValueAtTime(1e-4,r),[0,.011,.022].forEach((h,u)=>{l.gain.setValueAtTime(e*(u===2?1:.7),r+h),l.gain.exponentialRampToValueAtTime(.02,r+h+.009)}),l.gain.setValueAtTime(e*.9,r+.033),l.gain.exponentialRampToValueAtTime(1e-4,r+.21),a.connect(o).connect(l).connect(c),this._send(c,.9)}vortex(t=0,e=1.8,i=.5){const n=this.ac,r=this.at(t),a=r+e,o=n.createOscillator(),l=n.createGain();o.frequency.setValueAtTime(70,r),o.frequency.exponentialRampToValueAtTime(34,a),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(.55*i,a-.05),l.gain.linearRampToValueAtTime(1e-4,a),o.connect(l),this._send(l,.1),o.start(r),o.stop(a+.05);const c=this._noise(r,e),h=n.createBiquadFilter(),u=n.createGain(),d=n.createStereoPanner();h.type="bandpass",h.Q.value=3,h.frequency.setValueAtTime(260,r),h.frequency.exponentialRampToValueAtTime(1900,a),u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(.45*i,a-.06),u.gain.linearRampToValueAtTime(1e-4,a);const f=n.createOscillator(),v=n.createGain();f.frequency.setValueAtTime(.6,r),f.frequency.exponentialRampToValueAtTime(9,a),v.gain.value=.9,f.connect(v).connect(d.pan),f.start(r),f.stop(a+.05),c.connect(h).connect(u).connect(d),this._send(d,.8);const g=n.createOscillator(),m=n.createGain();g.type="triangle",g.frequency.setValueAtTime(1400,r+e*.3),g.frequency.exponentialRampToValueAtTime(220,a),m.gain.setValueAtTime(1e-4,r+e*.3),m.gain.exponentialRampToValueAtTime(.05*i,a-.1),m.gain.linearRampToValueAtTime(1e-4,a),g.connect(m),this._send(m,1.4),g.start(r+e*.3),g.stop(a+.05)}zing(t=0,e=330,i=990,n=.12){const r=this.ac,a=this.at(t);[0,7].forEach((o,l)=>{const c=r.createOscillator(),h=r.createGain();c.type=l?"sine":"triangle",c.detune.value=o,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(i,a+.32);const u=r.createOscillator(),d=r.createGain();u.frequency.value=6.5,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(i*.008,a+.8),u.connect(d).connect(c.frequency),u.start(a),u.stop(a+2.4),this._env(h,a,.01,n/(l+1),.25,1.9),c.connect(h),this._send(h,1.6),c.start(a),c.stop(a+2.4)})}pulley(t=0,e=.9,i=.3,n=!0){const r=this.ac,a=this.at(t),o=this._noise(a,e),l=r.createBiquadFilter(),c=r.createGain(),h=r.createGain();l.type="bandpass",l.Q.value=4,l.frequency.setValueAtTime(n?520:760,a),l.frequency.linearRampToValueAtTime(n?760:520,a+e);const u=r.createOscillator(),d=r.createGain();u.type="square",u.frequency.setValueAtTime(14,a),u.frequency.linearRampToValueAtTime(26,a+e*.5),u.frequency.linearRampToValueAtTime(9,a+e),d.gain.value=.5,h.gain.value=.5,u.connect(d).connect(h.gain),u.start(a),u.stop(a+e+.05),this._env(c,a,.08,i,e-.25,.17),o.connect(l).connect(h).connect(c),this._send(c,.6)}tick(t=0,e=2400,i=.06){const n=this.ac,r=this.at(t),a=n.createOscillator(),o=n.createGain();a.type="sine",a.frequency.setValueAtTime(e,r),a.frequency.exponentialRampToValueAtTime(e*.6,r+.08),this._env(o,r,.002,i,0,.12),a.connect(o),this._send(o,.9),a.start(r),a.stop(r+.2)}}const Cx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }";class us{constructor(t,e,i={},{D:n=4,renderOrder:r=999,segments:a=1,vertexShader:o=Cx}={}){this.camera=t,this.D=n,this.u={tPrev:{value:null},uAspect:{value:16/9},uView:{value:new Q(1920,1080)},...i},this.mat=new Mt({uniforms:this.u,vertexShader:o,fragmentShader:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:js,blendSrc:Zs,blendDst:xn,side:xe});const l=new kt(1,1,a,a);l.translate(0,.5,0),this.mesh=new W(l,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r,this.pivot=new be,this.pivot.add(this.mesh),this.pivot.visible=!1,t.add(this.pivot),this.copy=null,this.active=!1}hold(t,e){if(!e)return this.release(),!1;const i=e.image||{},n=i.width||1920,r=i.height||1080;if(!this.copy||this.copy.width!==n||this.copy.height!==r){this.copy?.dispose(),this.copy=new Re(n,r,{type:Be,depthBuffer:!1}),this.cs=new Bi,this.cc=new sn(-1,1,1,-1,0,1),this.cm=new Mt({uniforms:{t:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); }"});const o=new W(new kt(2,2),this.cm);o.frustumCulled=!1,this.cs.add(o)}this.cm.uniforms.t.value=e;const a=t.getRenderTarget();return t.setRenderTarget(this.copy),t.render(this.cs,this.cc),t.setRenderTarget(a),this.u.tPrev.value=this.copy.texture,this.u.uView.value.set(n,r),this.pivot.rotation.set(0,0,0),this.pivot.visible=!0,this.active=!0,this.fit(),!0}fit(){const t=this.camera,e=this.D,i=2*e*Math.tan(ti.degToRad(t.fov/2)),n=i*t.aspect;this.pivot.position.set(0,-i/2,-e),this.mesh.scale.set(n*1.002,i*1.002,1),this.u.uAspect.value=t.aspect,this.w=n,this.h=i}release(){this.pivot.visible=!1,this.active=!1}}class Rx extends Bi{constructor(){super();const t=new De;t.deleteAttribute("uv");const e=new rl({side:We}),i=new rl,n=new bu(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const r=new W(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new W(t,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new W(t,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new W(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new W(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new W(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new W(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new W(t,Wn(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new W(t,Wn(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const v=new W(t,Wn(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const g=new W(t,Wn(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new W(t,Wn(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new W(t,Wn(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Wn(s){const t=new bi;return t.color.setScalar(s),t}let Nr=null;function Px(s){if(Nr)return Nr;const t=new Qo(s);return Nr=t.fromScene(new Rx,.04).texture,t.dispose(),Nr}function Lx(s,t,e=40,i=16/9){const n=Math.tan(ti.degToRad(e/2));s.fov=t>=i?e:2*ti.radToDeg(Math.atan(n*i/t)),s.aspect=t,s.updateProjectionMatrix()}const Ux=`
vec3 invAces(vec3 y){
  y = clamp(y, 0.0, 0.985);
  vec3 a = 2.43*y - 2.51, b = 0.59*y - 0.03, c = 0.14*y;
  vec3 x = (-b - sqrt(max(b*b - 4.0*a*c, 0.0)))/(2.0*a);
  return max(x, 0.0)/0.6;
}`,Dx="void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); }",Ix="void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); }";function Iu(s){const t=new W(new kt(2,2),new Mt({vertexShader:Dx,fragmentShader:Ix,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return t.frustumCulled=!1,t.renderOrder=997,t.visible=!1,s.add(t),t}const Fu={toneMap:0,vignette:0,grain:0,exposure:1,saturation:1},Fx=`
uniform float uK, uAspect, uDepth;
varying vec2 vUv; varying float vSpin; varying float vR;
void main(){
  vUv = uv;
  vec2 p = vec2((uv.x - 0.5)*uAspect, uv.y - 0.5);
  float r = length(p), k = uK;
  // the pull starts in the middle and spreads out; the inner ring always leads
  float lead = clamp(k*1.35 - r*0.5, 0.0, 1.0);
  float pull = lead*lead*(3.0 - 2.0*lead);
  // swirl: tighter near the eye (angular speed ~ 1/r), growing all the way in
  float ang = pull*(1.6 + 2.6/(r + 0.25)) + k*k*3.0;
  float rr = r*(1.0 - pull*0.97);
  vec2 q = rr > 0.0 ? mat2(cos(ang), -sin(ang), sin(ang), cos(ang))*p*(rr/max(r, 1e-4)) : p;
  // the funnel: the sheet sinks away from the camera, deepest where it has been pulled furthest
  float z = -uDepth*(pull*pull*(0.6 + 0.4/(r + 0.35)) + k*k*k*0.6);
  // a soft bulge toward the camera at the rim, as if the surface tension lifts before it gives
  z += 0.35*sin(clamp(lead*3.14159, 0.0, 3.14159))*(1.0 - k);
  vSpin = pull; vR = rr;
  vec3 pos = vec3(q.x/uAspect, q.y + 0.5, z);
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`,Nx=`
uniform sampler2D tPrev; uniform float uK, uAspect; uniform vec3 uCol;
varying vec2 vUv; varying float vSpin; varying float vR;
void main(){
  vec3 src = texture2D(tPrev, vUv).rgb;
  // one colour: the picture is toned to the seam colour as it starts to turn, so the whirl reads as
  // a single warm metal, not a rainbow
  float lum = dot(src, vec3(0.3, 0.59, 0.11));
  vec3 col = mix(src, uCol*lum*1.5, smoothstep(0.0, 0.3, uK));
  // light gathers along the inner turns (the accretion glow) and warms toward the eye
  float glow = vSpin*vSpin*exp(-vR*3.0);
  col = col*(1.0 - 0.6*vSpin) + uCol*glow*1.6 + mix(uCol, vec3(1.0, 0.95, 0.85), 0.5)*pow(glow, 3.0)*1.2;
  float a = 1.0 - smoothstep(0.8, 1.0, uK);
  gl_FragColor = vec4(col*a, a);
}`,Ox=`
uniform float uI, uAspect; uniform vec3 uCol; varying vec2 vUv;
void main(){
  // one warm point of light with a soft halo: no flare cross
  vec2 d = (vUv - 0.5)*vec2(uAspect, 1.0); float r = length(d);
  float core = exp(-r*r*7000.0)*2.4 + exp(-r*60.0)*0.8 + exp(-r*16.0)*0.18;
  vec3 col = mix(uCol, vec3(1.0, 0.96, 0.88), clamp(core*0.45, 0.0, 1.0))*core*uI;
  gl_FragColor = vec4(col, 0.0);                                  // additive over whatever is behind
}`;class Nu{constructor(t,{segments:e=128}={}){this.camera=t,this.black=Iu(t),this.u={uK:{value:0},uDepth:{value:7},uCol:{value:new at("#e9c48a")}},this.frame=new us(t,Nx,this.u,{segments:e,vertexShader:Fx,renderOrder:998}),this.starU={uI:{value:0},uCol:this.u.uCol},this.star=new us(t,Ox,this.starU,{renderOrder:999,D:3.9}),this.star.pivot.visible=!1}async play(t,{dur:e=1.2,color:i="#e9c48a"}={}){const n=t.ctx,{tex:r}=n.show.capture();Object.assign(t.post,Fu),this.u.uCol.value.set(i),this.frame.hold(n.renderer,r),this.star.hold(n.renderer,r),this.black.visible=!0,await n.anim(e,a=>{this.frame.fit(),this.star.fit(),this.u.uK.value=a,this.starU.uI.value=Math.min(1,Math.pow(Math.max(0,(a-.25)/.6),1.6))},a=>a),this.frame.release()}release(){this.frame.release(),this.star.release(),this.black.visible=!1,this.u.uK.value=0,this.starU.uI.value=0}}const kx=`
attribute vec2 aPolar; attribute float aBlade;
uniform float uK, uAsp, uN;
varying vec2 vUv; varying float vEdge; varying float vBack; varying float vR;
void main(){
  float r = aPolar.x, th = aPolar.y;
  vec2 p = vec2(cos(th), sin(th))*r;
  vUv = vec2(p.x/uAsp + 0.5, p.y + 0.5);
  float w = 6.28318/uN, c = (aBlade + 0.5)*w;
  vEdge = min(th - aBlade*w, (aBlade + 1.0)*w - th)*r;            // distance to the blade's cut sides
  vR = r;
  // open: each blade swings about a hinge tangent to a circle outside the frame, lifting its tip
  // toward the camera; the whole aperture twists as it opens
  float k = uK, open = k*k*(3.0 - 2.0*k);
  float phi = open*(1.75 + 0.25*sin(aBlade*2.3));
  float tw = open*0.75;
  vec2 dir = vec2(cos(c + tw), sin(c + tw));
  vec2 q = vec2(cos(th + tw), sin(th + tw))*r;
  float along = dot(q, dir), H = 1.35;
  vec2 side = q - dir*along;
  float d = H - along;                                           // distance from the hinge, inward
  vec3 pos = vec3(dir*(H - d*cos(phi)) + side, d*sin(phi));
  vBack = step(1.5708, phi)*0.0 + smoothstep(1.2, 2.0, phi);
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`,zx=`
uniform sampler2D tPrev; uniform float uK, uFlare, uExp, uInv; varying vec2 vUv; varying float vEdge; varying float vBack; varying float vR;
${Ux}
void main(){
  vec3 c = texture2D(tPrev, clamp(vUv, 0.0, 1.0)).rgb;
  if (uInv > 0.5) c = invAces(c)/uExp;
  c += vec3(1.0, 0.82, 0.55)*uFlare*exp(-vR*vR*30.0)*1.1;         // the centre flares before it opens
  float rim = exp(-vEdge*140.0)*smoothstep(0.0, 0.12, uK);
  c = c*(1.0 - 0.6*vBack)*(1.0 - 0.4*smoothstep(0.1, 0.6, uK)) + vec3(3.0, 2.0, 0.9)*rim*(1.0 - smoothstep(0.7, 1.0, uK));
  float a = 1.0 - smoothstep(0.86, 1.0, uK);
  gl_FragColor = vec4(c*a, a);
}`;function Bx(){let s=null,t,e,i;return(n,r)=>{const a=r.image||{},o=a.width||1920,l=a.height||1080;if(!s||s.width!==o||s.height!==l){s?.dispose(),s=new Re(o,l,{type:Be,depthBuffer:!1}),t=new Bi,e=new sn(-1,1,1,-1,0,1),i=new Mt({uniforms:{t:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); }"});const h=new W(new kt(2,2),i);h.frustumCulled=!1,t.add(h)}i.uniforms.t.value=r;const c=n.getRenderTarget();return n.setRenderTarget(s),n.render(t,e),n.setRenderTarget(c),s.texture}}class Hx{constructor(t,{blades:e=8,rings:i=28,segs:n=18,invAces:r=!1,D:a=4,renderOrder:o=1e3}={}){this.camera=t,this.D=a,this.copy=Bx();const l=[],c=[],h=[],u=1.3;for(let f=0;f<e;f++){const v=l.length/2;for(let g=0;g<=i;g++)for(let m=0;m<=n;m++)l.push(u*Math.pow(g/i,1.15),(f+m/n)*Math.PI*2/e),c.push(f);for(let g=0;g<i;g++)for(let m=0;m<n;m++){const p=v+g*(n+1)+m,w=p+n+1;h.push(p,w,p+1,p+1,w,w+1)}}const d=new ue;d.setAttribute("position",new se(new Float32Array(l.length/2*3),3)),d.setAttribute("aPolar",new se(new Float32Array(l),2)),d.setAttribute("aBlade",new se(new Float32Array(c),1)),d.setIndex(h),this.u={tPrev:{value:null},uK:{value:0},uFlare:{value:0},uAsp:{value:16/9},uN:{value:e},uExp:{value:1},uInv:{value:r?1:0}},this.mesh=new W(d,new Mt({uniforms:this.u,vertexShader:kx,fragmentShader:zx,side:xe,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,blending:js,blendSrc:Zs,blendDst:xn})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=o,this.mesh.visible=!1,t.add(this.mesh),this.t=0,this.active=!1}start(t,e,{delay:i=.1,flare:n=.35,open:r=1.5}={}){return e?(this.u.tPrev.value=this.copy(t,e),this.t=-i,this.flare=n,this.open=r,this.active=!0,this.mesh.visible=!0,this.u.uK.value=0,this.u.uFlare.value=0,this.fit(),!0):(this.release(),!1)}fit(){const t=this.camera,e=2*this.D*Math.tan(ti.degToRad(t.fov/2));this.mesh.position.set(0,0,-this.D),this.mesh.scale.setScalar(e*1.002),this.u.uAsp.value=t.aspect}update(t,e=1){if(!this.active)return!1;this.t+=t,this.fit(),this.u.uExp.value=e;const i=Math.max(0,Math.min(1,this.t/this.flare));this.u.uFlare.value=i*i;const n=Math.max(0,Math.min(1,(this.t-this.flare*.7)/this.open));return this.u.uK.value=n,n>=1&&this.release(),!0}release(){this.active=!1,this.mesh.visible=!1}}const Gx=`
uniform float uK, uH; varying vec2 vUv; varying float vShade;
void main(){
  vUv = uv;
  float dy = uv.y - 0.5, s = sign(dy), a = uK*1.5708;
  // a little curl: the far edges lead, as paper does when it folds
  float ac = min(a*(1.0 + 0.18*abs(dy)*2.0), 1.5708);
  vec3 pos = vec3(position.x, 0.5 + dy*cos(ac), -abs(dy)*sin(ac)*uH);
  vShade = cos(ac);
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`,Vx=`
uniform sampler2D tPrev; uniform float uK; uniform vec3 uCol; varying vec2 vUv; varying float vShade;
void main(){
  vec3 c = texture2D(tPrev, vUv).rgb;
  // the pages darken as they turn away; the light gathers along the fold, in the string's colour
  float fold = exp(-abs(vUv.y - 0.5)*18.0);
  c = c*mix(0.25, 1.0, vShade) + uCol*fold*uK*1.2;
  float a = 1.0 - smoothstep(0.9, 1.0, uK);
  gl_FragColor = vec4(c*a, a);
}`,Wx=`
uniform float uI, uAmp, uPhase, uMode; uniform vec3 uCol; uniform vec2 uView; varying vec2 vUv;
void main(){
  float x = vUv.x;
  // the standing wave of a plucked string: fixed at both ends, the fundamental plus a little of the 2nd
  float y = 0.5 + uAmp*(sin(3.14159*x)*sin(uPhase) + 0.3*sin(6.28318*x)*sin(uPhase*2.03 + 0.7));
  float d = abs(vUv.y - y)*uView.y;                       // distance in drawing-buffer pixels
  float px = uView.y/1080.0;
  float core = exp(-d*d/(2.2*px*px))*1.7 + exp(-d/(7.0*px))*0.4 + exp(-d/(60.0*px))*0.07;
  float ends = smoothstep(0.0, 0.03, x)*smoothstep(1.0, 0.97, x);
  vec3 col = mix(uCol, vec3(1.0, 0.97, 0.9), clamp(core*0.35, 0.0, 1.0))*core*uI*mix(0.6, 1.0, ends);
  gl_FragColor = vec4(col, 0.0);                                  // additive
}`,Xx=`
uniform float uK, uTop; uniform vec3 uCol; uniform vec2 uView; varying vec2 vUv;
void main(){
  // inner edge (the split string) is at v = 0 on the bottom door's top edge, v = 1 ... we pass uTop
  float e = uTop > 0.5 ? vUv.y : 1.0 - vUv.y;               // 0 at the inner (string) edge
  float d = e*uView.y*0.5, px = uView.y/1080.0;
  float glow = (exp(-d/(3.0*px))*1.2 + exp(-d/(40.0*px))*0.15)*(1.0 - smoothstep(0.55, 1.0, uK));
  gl_FragColor = vec4(uCol*glow, 1.0);
}`;class Ou{constructor(t,{color:e="#e9c48a"}={}){this.camera=t,this.col=new at(e),this.black=Iu(t),this.u={uK:{value:0},uH:{value:1},uCol:{value:this.col}},this.frame=new us(t,Vx,this.u,{segments:96,vertexShader:Gx,renderOrder:998}),this.su={uI:{value:0},uAmp:{value:0},uPhase:{value:0},uMode:{value:1},uCol:{value:this.col}},this.str=new us(t,Wx,this.su,{renderOrder:1e3,D:3.9}),this.doors=[];for(const i of[1,0]){const n={uK:{value:0},uTop:{value:i},uCol:{value:this.col},uView:this.str.u.uView},r=new W(new kt(1,1),new Mt({uniforms:n,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }",fragmentShader:Xx,depthTest:!1,depthWrite:!1,toneMapped:!1,side:xe}));r.geometry.translate(0,i?-.5:.5,0),r.frustumCulled=!1,r.renderOrder=999;const a=new be;a.add(r),a.visible=!1,t.add(a),this.doors.push({hinge:a,m:r,du:n,top:i})}this.t=-1}_fitDoors(t=3.95){const e=this.camera,i=2*t*Math.tan(ti.degToRad(e.fov/2)),n=i*e.aspect;for(const r of this.doors)r.hinge.position.set(0,r.top?i/2:-i/2,-t),r.m.scale.set(n*1.01,i/2*1.004,1)}async close(t,{dur:e=1.25}={}){const i=t.ctx,{tex:n}=i.show.capture();Object.assign(t.post,Fu),this.frame.hold(i.renderer,n),this.str.hold(i.renderer,n),this.black.visible=!0,await i.anim(e,r=>{this.frame.fit(),this.str.fit(),this.u.uH.value=this.frame.h,this.u.uK.value=r*r*(3-2*r),this.su.uI.value=Math.min(1,Math.max(0,(r-.45)/.45)),this.su.uAmp.value=.0025*this.su.uI.value,this.su.uPhase.value=r*60},r=>r),this.frame.release()}open(t,e){if(!e)return this.release(),!1;this.str.hold(t,e);for(const i of this.doors)i.hinge.visible=!0;return this.t=0,this._fitDoors(),this.update(0),!0}update(t){if(this.t<0)return;this.t+=Math.min(t,1/20);const e=this.t;this.str.fit(),this._fitDoors();const i=Math.max(0,e-.12);this.su.uI.value=e<.12?1:1+.8*Math.exp(-i*5),this.su.uAmp.value=e<.12?.0025:.03*Math.exp(-i*3.2)+.002,this.su.uPhase.value=e*55;const n=Math.min(1,Math.max(0,(e-.5)/1.5)),r=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;for(const a of this.doors)a.hinge.rotation.x=(a.top?-1:1)*r*1.95,a.du.uK.value=n;this.su.uI.value*=1-Math.min(1,n*4),n>=1&&this.release()}release(){this.t=-1,this.frame.release(),this.str.release(),this.black.visible=!1;for(const t of this.doors)t.hinge.visible=!1;this.u.uK.value=0,this.su.uI.value=0}}const qx=typeof location<"u"&&new URLSearchParams(location.search).has("shot"),io=26,Yx=34,Or=.6,$x={title:1},Yn=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),kr=s=>s.split(/\s+/).filter(Boolean).length;function Kx(s){return(s.quote||[s.paragraph,s.last].filter(Boolean).join(" ")).replace(/\s+/g," ").trim().replace(/^["“”‘’']+|["“”‘’']+$/g,"").trim()}function jx(s){if(kr(s)<=Yx)return[s];let t=(s.match(/[^.!?]+[.!?]+["'”’)\]]*|[^.!?]+$/g)||[s]).map(o=>o.trim()).filter(Boolean);t=t.flatMap(o=>{if(kr(o)<=io+4)return[o];const l=o.length/2;let c=-1;for(const h of o.matchAll(/[,;:—–]\s/g))(c<0||Math.abs(h.index-l)<Math.abs(c-l))&&(c=h.index);return c>0?[o.slice(0,c+1).trim(),o.slice(c+1).trim()]:[o]});const e=t.reduce((o,l)=>o+kr(l),0),i=e/Math.ceil(e/io),n=[];let r=[],a=0;for(const o of t){const l=kr(o);r.length&&(a+l>io||a>=i*.9)&&(n.push(r.join(" ")),r=[],a=0),r.push(o),a+=l}return r.length&&n.push(r.join(" ")),n}function Zx(s){let t=!1;return s.split(/\s+/).filter(Boolean).map(e=>{let i=!1,n=!1;e.startsWith("*")&&(i=!0,e=e.slice(1)),/\*[.,;:!?'"”’)]*$/.test(e)&&(n=!0,e=e.replace(/\*([.,;:!?'"”’)]*)$/,"$1")),i&&(t=!0);const r=t?"qd-w em":"qd-w";return n&&(t=!1),`<span class="${r}"><span class="qd-wi">${Yn(e)}</span></span>`}).join(" ")}function Jx(s){const t=s.replace(/\*/g,"").length;return t<=28?.1:t<=60?.084:t<=100?.072:t<=150?.062:.054}function Qx(){const s=new Cl,t=Math.atan2(.36,.35);s.moveTo(Math.cos(t)*.5,Math.sin(t)*.5),s.absarc(0,0,.5,t,-Math.PI,!0),s.bezierCurveTo(-.52,.6,-.2,1.05,.38,1.2),s.quadraticCurveTo(.5,1.22,.47,1.12),s.bezierCurveTo(.12,1.02,-.04,.72,Math.cos(t)*.5,Math.sin(t)*.5);const e=new da(s,{depth:.34,curveSegments:28,bevelEnabled:!0,bevelThickness:.08,bevelSize:.03,bevelSegments:6});return e.translate(0,-.36,-.17),e.computeVertexNormals(),e}const t1=`
uniform float uT, uMix, uLift; varying vec2 vUv;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float n2(vec2 x){ vec2 i = floor(x), f = fract(x); f = f*f*(3.0 - 2.0*f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a*n2(p); p = p*2.03 + 17.1; a *= 0.5; } return s; }
void main(){
  vec2 p = (vUv - 0.5)*vec2(3.6, 2.0);
  vec2 w = vec2(fbm(p*1.3 + vec2(uT*0.025, 0.0)), fbm(p*1.3 + vec2(5.2, -uT*0.02)));
  float n = fbm(p*1.1 + w*1.6 + vec2(-uT*0.012, uT*0.008));
  float silk = smoothstep(0.35, 0.95, n);
  vec3 pastLo = vec3(0.030, 0.017, 0.008), pastHi = vec3(0.95, 0.52, 0.20);
  vec3 futLo  = vec3(0.006, 0.020, 0.040), futHi  = vec3(0.30, 0.66, 1.00);
  vec3 midLo = vec3(0.028, 0.012, 0.022), midHi = vec3(0.95, 0.42, 0.40);
  float a = smoothstep(0.0, 0.55, uMix), b = smoothstep(0.45, 1.0, uMix);
  vec3 lo = mix(mix(pastLo, midLo, a), futLo, b), hi = mix(mix(pastHi, midHi, a), futHi, b);
  vec3 col = lo + hi*silk*silk*0.75 + hi*smoothstep(0.55, 0.75, n)*0.06;
  // a slow diagonal shaft of light
  vec2 q = vUv - vec2(0.18 + 0.05*sin(uT*0.07), 1.05);
  float shaft = exp(-abs(dot(q, normalize(vec2(0.82, 0.57))))*9.0)*smoothstep(1.3, 0.1, length(q));
  col += hi*shaft*0.10;
  // keep the middle dark: the words live there
  float d = length((vUv - vec2(0.5, 0.5))*vec2(1.5, 1.0));
  col *= (0.22 + 0.78*smoothstep(0.12, 0.78, d))*uLift;
  gl_FragColor = vec4(col, 1.0);
}`,ch="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }",e1=`
uniform float uT, uOn; uniform vec3 uCol; varying vec2 vUv;
void main(){
  vec2 p = (vUv - 0.5)*8.0; float r = length(p), a = atan(p.y, p.x);
  float s = sin(a*7.0 + uT*0.11)*0.5 + sin(a*13.0 - uT*0.07)*0.3 + sin(a*3.0 + uT*0.05)*0.2;
  float rays = smoothstep(0.15, 0.95, s*0.5 + 0.5);
  float fall = exp(-r*0.85)*smoothstep(0.25, 0.9, r)*smoothstep(4.0, 2.0, r);
  float up = pow(clamp(p.y/max(r, 1e-3)*0.5 + 0.5, 0.0, 1.0), 2.4);   // strongest straight up, gone below
  gl_FragColor = vec4(uCol*rays*fall*up*uOn*0.3, 1.0);
}`,i1=`
uniform float uT, uOn, uGlint; uniform vec3 uCol; varying vec2 vUv;
void main(){
  float v = (vUv.y - 0.5)*6.0, u = vUv.x;
  float ends = smoothstep(0.0, 0.32, u)*smoothstep(1.0, 0.68, u);
  float core = exp(-abs(v)*90.0), glow = exp(-abs(v)*7.0)*0.16, haze = exp(-abs(v)*1.6)*0.035;
  float g = exp(-pow((u - uGlint)*7.0, 2.0));
  float line = (core*(0.55 + 1.3*g) + glow*(0.6 + 1.6*g) + haze)*ends;
  gl_FragColor = vec4(uCol*line*uOn, 1.0);
}`,n1=new at(1,.64,.32),s1=new at(1,.56,.5),r1=new at(.48,.74,1);function a1(s,t){return t.copy(n1).lerp(s1,it(s/.55)).lerp(r1,it((s-.45)/.55))}const o1=[[248,242,230],[255,214,150]],l1=[[255,213,154],[255,246,228]],As={every:9,pass:3,width:.13,after:3};class hl extends li{constructor(t){super(t);const e=t.content.thought||{};this.quote=Kx(e),this.pages=jx(this.quote),this.steps=1+this.pages.length,this.post={bloom:0,bloomThreshold:1.25,bloomRadius:.55,toneMap:1,exposure:1,vignette:.34,grain:.03,saturation:1},this.camera=new we(40,t.size.aspect,.1,200),this.camera.position.set(0,0,10),this.scene.add(this.camera),this.scene.background=new at(197638);const i=(e.title||"Thought of the Day").trim(),[n,...r]=i.split(/\s+/),a=c=>[...c].map(h=>h===" "?" ":`<span class="qd-l"><span class="qd-li">${Yn(h)}</span></span>`).join(""),o=t.content.className?`${t.content.className} · ${i}`:i;this.el.innerHTML=`<div class="qd">
      <div class="qd-cover"><div class="qd-ck">${Yn(t.content.className?t.content.className+" Assembly":"")}</div>
        <div class="qd-t1">${a(n)}</div><div class="qd-t2">${a(r.join(" "))}</div></div>
      <div class="qd-head">${Yn(o)}</div>
      <div class="qd-body"><p class="qd-quote"></p>
        <div class="qd-by"><i class="qd-rule"></i><div class="qd-name">${Yn(e.author||"")}</div>${e.role?`<div class="qd-role">${Yn(e.role)}</div>`:""}</div></div>
      <div class="qd-count"></div>
      <div class="qd-frame"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i></div></div>`;const l=c=>this.el.querySelector(c);this.dom={root:l(".qd"),cover:l(".qd-cover"),ck:l(".qd-ck"),t1:l(".qd-t1"),head:l(".qd-head"),body:l(".qd-body"),quote:l(".qd-quote"),by:l(".qd-by"),rule:l(".qd-rule"),name:l(".qd-name"),role:l(".qd-role"),count:l(".qd-count"),frame:l(".qd-frame")},this.titleL=[...this.el.querySelectorAll(".qd-li")].map((c,h)=>({el:c,d:h*.055})),this.hasAuthor=!!(e.author||e.role),this.time=0,this.resetState()}async load(){try{await Promise.all(['900 100px "Playfair Display"','italic 400 100px "Playfair Display"','500 100px "Playfair Display"','400 100px "Cormorant Garamond"','italic 400 100px "Cormorant Garamond"'].map(d=>document.fonts.load(d)))}catch{}const t=this.scene,e=this.ctx.renderer;t.environment=Px(e),t.environmentIntensity=1.1,this.fieldU={uT:{value:0},uMix:{value:0},uLift:{value:1}};const i=new W(new kt(80,45),new Mt({uniforms:this.fieldU,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }",fragmentShader:t1}));i.position.z=-30,t.add(i);const n=Sn(7),r=1400,a=new Float32Array(r*3),o=new Float32Array(r);for(let d=0;d<r;d++)a[d*3]=(n()-.5)*34,a[d*3+1]=(n()-.5)*20,a[d*3+2]=-24+n()*30,o[d]=n();const l=new ue;l.setAttribute("position",new se(a,3)),l.setAttribute("aS",new se(o,1)),this.uPx={value:800},this.motesU={uT:this.fieldU.uT,uMix:this.fieldU.uMix,uPx:this.uPx,uOn:{value:1}};const c=new nn(l,new Mt({uniforms:this.motesU,transparent:!0,depthWrite:!1,blending:ie,fog:!1,vertexShader:`uniform float uT, uPx; attribute float aS; varying float vA;
        void main(){ vec3 p = position; p.y = mod(p.y + 10.0 + uT*(0.04 + aS*0.07), 20.0) - 10.0; p.x += sin(uT*0.2 + aS*30.0)*0.4;
          vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_PointSize = max(1.2, (0.02 + aS*0.035)*uPx/max(0.5, -mv.z));
          vA = (0.25 + 0.75*aS)*smoothstep(36.0, 8.0, -mv.z)*smoothstep(1.5, 4.0, -mv.z)*(0.6 + 0.4*sin(uT*0.8 + aS*40.0)); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float uMix, uOn; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d)*vA*uOn;
          vec3 c = mix(mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.66, 0.62), smoothstep(0.0, 0.55, uMix)), vec3(0.62, 0.84, 1.0), smoothstep(0.45, 1.0, uMix));
          gl_FragColor = vec4(c*a*0.55, 1.0); }`}));c.frustumCulled=!1,t.add(c),this.hiCol=new at,this.raysU={uT:this.fieldU.uT,uOn:{value:0},uCol:{value:new at}},this.rays=new W(new kt(8,8),new Mt({uniforms:this.raysU,vertexShader:ch,fragmentShader:e1,transparent:!0,depthWrite:!1,blending:ie,fog:!1})),this.rays.frustumCulled=!1,t.add(this.rays),this.horizonU={uT:this.fieldU.uT,uOn:{value:0},uGlint:{value:.5},uCol:{value:new at}},this.horizon=new W(new kt(40,6),new Mt({uniforms:this.horizonU,vertexShader:ch,fragmentShader:i1,transparent:!0,depthWrite:!1,blending:ie,fog:!1})),this.horizon.position.z=-8,this.horizon.frustumCulled=!1,t.add(this.horizon),this.horizonY=.8,this.horizonYGoal=.8,this.markMat=new Gg({color:13145434,metalness:1,roughness:.14,clearcoat:1,clearcoatRoughness:.06,emissive:2757636,emissiveIntensity:1}),this.pastCol=new at(13671e3),this.futCol=new at(12440554),this.pastEm=new at(2757636),this.futEm=new at(662060),this.midCol=new at(14853267),this.midEm=new at(2756112);const h=Qx();this.mark=new be;for(const d of[-.6,.6]){const f=new W(h,this.markMat);f.position.x=d,this.mark.add(f)}t.add(this.mark),this.markPos=new U(0,2,Or),this.markGoal=new U(0,2,Or),this.markScale=.62,this.anchor={x:.5,y:.25},t.add(new Kg(16777215,.08));const u=new $g(16773597,1.6);u.position.set(-4,6,8),t.add(u),this.rim=new bu(16766362,14,12,1.6),this.rim.position.set(3,1,3),t.add(this.rim),this.aperture=new Hx(this.camera,{invAces:!0}),this.cine=new ir(this.ctx.audio,"thought",{wet:.38}),this.update(0,0)}get sound(){return!qx&&this.ctx.audio.ac.state==="running"}resetState(){Object.assign(this,{tEnter:-1/0,tTitle:1/0,tTitleOut:1/0,page:-1,tPage:1/0,tOut:1/0,pendingPage:-1,revealEnd:0,tAuthor:1/0,stepT:0,words:[],needLayout:!1,mix:0,mixGoal:0})}enter(t){this.el.style.display="",this.dom.root.classList.remove("out"),this.ctx.audio.bus("thought").gain.value=1,this.resetState();const e=this.time,i=!!(t&&t.tex);i?this.aperture.start(this.ctx.renderer,t.tex,{delay:.1,flare:.35,open:1.5}):this.aperture.release(),this.tEnter=e,this.tTitle=e+(i?$x.title:.3),this.dom.quote.innerHTML="",this.setCount(-1),this.mix=0,this.mixGoal=0,this.anchorTo(this.dom.ck,"title"),this.page=-1,this.placeHorizon(),this.horizonY=this.horizonYGoal,this.markPos.copy(this.markGoal).add(new U(0,-.6,-3)),this.camPush=0,this.sound&&(this.cine.whoosh(.05,1.3,-.5,.5,.22),this.cine.shimmer(.9,220,4,.04),this.padStop?.(.3),this.padStop=this.cine.pad([110,164.8,220,329.6],.022,1100),this.titleL.forEach((n,r)=>{r%2===0&&this.cine.tick(this.tTitle-e+n.d+.3,1900+r*35,.02)}))}setStep(t,e=!1){this.step=t;const i=this.time;if(e){this.aperture.release(),this.tEnter=i-30,this.tTitle=i-30,this.tTitleOut=t>=1?i-30:1/0,t>=1?this.showPage(t-1,i-30):(this.page=-1,this.dom.quote.innerHTML="",this.setCount(-1),this.anchorTo(this.dom.ck,"title"),this.tAuthor=1/0),this.mix=this.mixGoal=this.mixFor(t),t===0&&this.placeHorizon(),this.horizonY=this.horizonYGoal,this.markPos.copy(this.markGoal),this.stepT=i-30;return}if(this.stepT=i,this.mixGoal=this.mixFor(t),t===0){this.setStep(0,!0);return}this.tTitleOut===1/0&&(this.tTitleOut=i,this.tTitle>i&&(this.tTitle=i-30)),this.tOut=this.page>=0?i:1/0,this.pendingPage=t-1,this.tPending=i+(this.page>=0?.42:.35),this.sound&&(this.cine.whoosh(0,.9,.3,-.3,.16),this.cine.impact(.45,.32),this.cine.shimmer(.55,t%2?196:246.9,3.5,.035))}mixFor(t){return t<=0?0:this.pages.length===1?.7:dt(.25,1,(t-1)/(this.pages.length-1))}showPage(t,e){this.page=t,this.tOut=1/0,this.pendingPage=-1;const i=this.pages[t],n=this.dom.quote;n.innerHTML=Zx(i),n.dataset.size=Jx(i.replace(/\*/g,"")),this.words=[...n.querySelectorAll(".qd-w")].map(r=>({el:r,inner:r.firstChild,d:0,em:r.classList.contains("em")})),this.tPage=e,this.isLast=t===this.pages.length-1,this.tAuthor=1/0,this.setCount(t),this._settled=!1,this.dom.by.style.display=this.isLast&&this.hasAuthor?"":"none",this.needLayout=!0,this.layout()}layout(){if(this.el.style.display==="none"||!this.words.length)return;const t=window.innerHeight||this.ctx.size.h,e=this.dom.quote;let i=+e.dataset.size*t;e.style.fontSize=i.toFixed(1)+"px";for(let h=0;h<12&&e.offsetHeight>t*.5&&i>t*.036;h++)i*=.93,e.style.fontSize=i.toFixed(1)+"px";if(!e.offsetHeight)return;let n=-1,r=-1e9,a=0;for(const h of this.words){const u=h.el.offsetTop;u>r+4&&(n++,r=u,a=0),h.d=n*.24+a*.045,a++}const o=e.offsetWidth||1,l=e.offsetHeight||1;for(const h of this.words)h.x=(h.el.offsetLeft+h.el.offsetWidth/2)/o+.18*(h.el.offsetTop/l);const c=this.words[this.words.length-1];this.revealEnd=this.tPage+(c?c.d:0)+.95,this.tAuthor=this.isLast&&this.hasAuthor?this.revealEnd+.25:1/0,this.anchorTo(e,"quote"),this.placeHorizon(),this.needLayout=!1}anchorTo(t,e){const i=t.getBoundingClientRect(),n=window.innerWidth||this.ctx.size.w,r=window.innerHeight||this.ctx.size.h;i.height?this.anchor={x:(i.left+i.width/2)/n,y:Math.max(.1,(i.top-r*(e==="title"?.105:.1))/r)}:this.anchor=e==="title"?{x:.5,y:.27}:{x:.5,y:.2},this.markScale=e==="title"?.62:.5,this.markGoalFromAnchor()}markGoalFromAnchor(){const t=this.camera;t.updateMatrixWorld();const i=new U(this.anchor.x*2-1,-(this.anchor.y*2-1),.5).unproject(t).sub(t.position).normalize(),n=(Or-t.position.z)/i.z;this.markGoal.copy(t.position).addScaledVector(i,n)}placeHorizon(){const t=window.innerHeight||this.ctx.size.h,e=this.page>=0?[this.dom.quote,...this.isLast&&this.hasAuthor?[this.dom.by]:[]]:[this.dom.cover];let i=0;for(const n of e){const r=n.getBoundingClientRect();r.height&&(i=Math.max(i,r.bottom))}this.page>=0&&this.isLast&&this.hasAuthor&&(i+=this.dom.by.offsetHeight?0:t*.12),this.horizonYGoal=i?Ot(i/t+.075,.72,.93):.8}setCount(t){const e=this.pages.length;this.dom.count.textContent=t>=0&&e>1?`${String(t+1).padStart(2,"0")} / ${String(e).padStart(2,"0")}`:""}hurry(){const t=this.time;return this.step===0&&t<this.tTitle+1.6?(this.setStep(0,!0),!0):this.step>=1&&(this.pendingPage>=0||t<this.revealEnd||this.isLast&&this.hasAuthor&&t<this.tAuthor+.8)?(this.setStep(this.step,!0),!0):!1}update(t,e){this.fieldU.uT.value=t,this.uPx.value=this.ctx.size.h*this.ctx.show.pixelRatio/(2*Math.tan(ti.degToRad(this.camera.fov/2))),this.aperture.update(e,this.post.exposure),this.pendingPage>=0&&t>=this.tPending&&this.showPage(this.pendingPage,t+.05),this.needLayout&&this.layout();const i=t-this.tTitle,n=t-this.tTitleOut,r=it(Ot(n/.55));for(const x of this.titleL){const P=rt.silk(Ot((i-x.d)/1));x.el.style.transform=`translate3d(0, ${((1-P)*105-r*40).toFixed(2)}%, 0)`}const a=this.dom;a.cover.style.opacity=(it(Ot(i/.3))*(1-r)).toFixed(3),a.ck.style.opacity=it(Y(.6,1.4,i)).toFixed(3),a.cover.style.display=r>=1?"none":"",a.head.style.opacity=it(Y(.3,1,n)).toFixed(3),a.head.style.letterSpacing=dt(.5,.34,rt.silk(Ot((n-.3)/1.2))).toFixed(3)+"em";const o=it(Ot((t-this.tOut)/.38));if(a.quote.style.opacity=(1-o).toFixed(3),a.quote.style.transform=`translate3d(0, ${(-o*2.2).toFixed(2)}vh, 0)`,t<this.revealEnd+.2)for(const x of this.words){const P=rt.silk(Ot((t-this.tPage-x.d)/.9));x.inner.style.transform=`translate3d(0, ${((1-P)*108).toFixed(2)}%, 0)`,x.inner.style.opacity=it(Ot((t-this.tPage-x.d)/.5)).toFixed(3)}else if(!this._settled||this._settledPage!==this.page){for(const x of this.words)x.inner.style.transform="none",x.inner.style.opacity="1";this._settled=!0,this._settledPage=this.page}t<this.revealEnd&&(this._settled=!1);const l=t-this.revealEnd-As.after;if(this.page>=0&&l>0&&o<1){const x=l%As.every,P=-.35+x/As.pass*1.9,A=x<As.pass;if(A||this._sheenOn){for(const C of this.words){const R=A?Math.exp(-((((C.x||0)-P)/As.width)**2)):0,[M,_]=C.em?l1:o1;C.inner.style.color=R>.01?`rgb(${M.map((E,D)=>Math.round(dt(E,_[D],R))).join(", ")})`:""}this._sheenOn=A}}else if(this._sheenOn){for(const x of this.words)x.inner.style.color="";this._sheenOn=!1}a.count.style.opacity=(it(Ot((t-this.tPage)/.6))*(1-o)*.9).toFixed(3);const c=t-this.tAuthor,h=this.isLast&&this.page>=0&&c>0;a.by.style.visibility=h?"visible":"hidden",h?(a.rule.style.transform=`scaleX(${rt.silk(Ot(c/.9)).toFixed(3)})`,a.name.style.opacity=it(Y(.35,1,c)).toFixed(3),a.name.style.letterSpacing=dt(.42,.24,rt.silk(Ot((c-.3)/1.6))).toFixed(3)+"em",a.role&&(a.role.style.opacity=(it(Y(.6,1.3,c))*.8).toFixed(3)),!this._authorSnd&&c<.2&&this.sound&&(this.cine.tick(0,2600,.03),this.cine.shimmer(.1,329.6,3,.03)),this._authorSnd=!0):this._authorSnd=!1,a.by.style.opacity=(1-o).toFixed(3);const u=rt.silk(Ot((t-this.tTitle-.2)/1.4));a.frame.style.opacity=(u*.6).toFixed(3),a.frame.style.setProperty("--fk",u.toFixed(3)),this.mix=es(this.mix,this.mixGoal,1.1,e||0),this.fieldU.uMix.value=this.mix,this.motesU.uMix.value=this.mix,this.fieldU.uLift.value=.85+.15*Math.sin(t*.35);const d=it(this.mix/.55),f=it((this.mix-.45)/.55);this.markMat.color.copy(this.pastCol).lerp(this.midCol,d).lerp(this.futCol,f),this.markMat.emissive.copy(this.pastEm).lerp(this.midEm,d).lerp(this.futEm,f),this.rim.color.setRGB(dt(1,.7,this.mix),dt(.84,.88,this.mix),dt(.6,1,this.mix)),a1(this.mix,this.hiCol),this.raysU.uCol.value.copy(this.hiCol),this.horizonU.uCol.value.copy(this.hiCol);const v=rt.silk(Ot((t-this.tTitle+.6)/1.6));this.markGoalFromAnchor();const g=1-Math.exp(-(e||0)*3.2);this.markPos.lerp(this.markGoal,e?g:1),this.mark.position.copy(this.markPos),this.mark.position.y+=Math.sin(t*.9)*.04;const m=dt(.001,this.markScale,v)*(this.mark.scale.x>0,1);this.mark.scale.setScalar(es(this.mark.scale.x||m,m,4,e||1)),this.mark.rotation.set(Math.sin(t*.31)*.12,Math.sin(t*.23)*.38+(1-v)*1.6,Math.sin(t*.17)*.04),this.mark.visible=v>.001,this.rays.position.set(this.markPos.x,this.markPos.y+.15,Or-1.2),this.rays.scale.setScalar(.6+this.mark.scale.x*1.6),this.raysU.uOn.value=v*(.85+.15*Math.sin(t*.6)),this.horizonY=es(this.horizonY,this.horizonYGoal,3,e||0);const p=(10-this.horizon.position.z)*Math.tan(ti.degToRad(this.camera.fov/2));this.horizon.position.y=-(this.horizonY*2-1)*p,this.horizonU.uGlint.value=.5+Math.sin(t*.21)*.22,this.horizonU.uOn.value=rt.silk(Ot((t-this.tTitle-.4)/1.8))*(.9+.1*Math.sin(t*.47)),this.rim.intensity=14*(1-.6*Ot((this.camPush||0)/1.6)),this.rim.position.set(this.markPos.x+Math.sin(t*.5)*3.2,this.markPos.y+.8,this.markPos.z+2.2+Math.cos(t*.5)*1.2);const w=this.camera,y=this.camPush||0;w.position.set(Math.sin(t*.13)*.25,Math.sin(t*.11)*.12,10-y),w.lookAt(Math.sin(t*.13)*.08,0,0),w.updateMatrixWorld()}async leave(){return this.dom.root.classList.add("out"),this.sound&&this.cine.whoosh(0,.9,-.4,.4,.22),await this.ctx.anim(.75,t=>{this.camPush=t*1.6},rt.silk),null}exit(){this.padStop?.(1),this.padStop=null,this.sound&&this.ctx.audio.fade("thought",0,1),this.el.style.display="none"}resize(t,e){Lx(this.camera,t/e),this.page>=0?this.needLayout=!0:this.anchorTo(this.dom.ck,"title")}}_e(hl,"id","thought"),_e(hl,"title","Thought of the Day");const Oe={kicker:"Skit 1",hero:"Ghar Ki Soch",name:"Equality begins at home",cast:[{id:"dadaji",name:"Dadaji",role:"Helps cook",icon:"carrot",oldRole:"Set in his ways",oldIcon:"chair",room:[1.5,-2.2,4.5,0]},{id:"papa",name:"Papa",role:"Cooks tonight",icon:"pan",oldRole:"Reads the paper",oldIcon:"paper",room:[-4.5,-2.2,-1.5,0]},{id:"mummy",name:"Mummy",role:"Leads at work",icon:"case",oldRole:"Does all chores",oldIcon:"broom",room:[-1.5,-2.2,1.5,0]},{id:"rahul",name:"Rahul",role:"Future chef",icon:"chef",oldRole:"Never cooks",oldIcon:"car",room:[-4.5,0,0,2.2]},{id:"priya",name:"Priya",role:"Future engineer",icon:"rocket",oldRole:"Told to stay in",oldIcon:"doll",room:[0,0,4.5,2.2]}],oldLabel:"Kal · Then",newLabel:"Aaj · Now",flips:[{who:"papa",old:"Housework is women's work",now:"Housework is family work"},{who:"mummy",old:"A woman's place is at home",now:"Mummy leads the big meeting"},{who:"rahul",old:"Boys don't cook",now:"Chef Rahul"},{who:"priya",old:"Maths is for boys",now:"First rank in Maths"},{who:"priya",old:"Girls don't play cricket",now:"Priya opens the batting"},{who:"dadaji",old:"Too old to change",now:"Learning never stops"}],finale:["Equality","begins at home"]},Cs=4,zr=3.4,Br={pan:"M3 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M15 12h7 M7 10.5h3",case:"M3 8h18v11H3z M9 8V5h6v3 M3 13h18 M11 13v2h2v-2",carrot:"M4 20C6 14 10.5 9.5 15 8.5C15.5 13 10.5 17.5 4 20Z M8.5 15.5l2 1 M11 12.5l1.8 1 M15 8.5l1.5-5 M15 8.5l5.5-1 M15 8.5l4-4",chef:"M7 14h10v6H7z M7 14c-3 0-4-3-2.5-5c1-1.4 2.6-1.4 3.4-.8c.4-2.2 2-3.2 4.1-3.2s3.7 1 4.1 3.2c.8-.6 2.4-.6 3.4.8c1.5 2 .5 5-2.5 5 M7 17h10",rocket:"M12 2c3 2.2 4.8 6 4 11l-4 3-4-3c-.8-5 1-8.8 4-11z M12 9m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0 M8 13l-3 2.2V19l3.6-1.8 M16 13l3 2.2V19l-3.6-1.8 M10.5 19.5L12 22l1.5-2.5",paper:"M4 5h13v14H6a2 2 0 0 1-2-2z M17 8h3v9a2 2 0 0 1-2 2 M7 8h7 M7 11h7 M7 14h4",broom:"M15 2l-3 9 M6 11h10l1.5 10h-13z M9 14l-.8 7 M12 14v7 M15 14l.8 7",chair:"M6 11V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5 M3 10h3v4h12v-4h3v7H3z M5 17v3 M19 17v3",car:"M3 15l2-5h13l3 5v3H3z M6 10l2-3h7l2 3 M7.5 18m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0 M16.5 18m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0",doll:"M12 3m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0 M12 8.5l-5.5 12h11z M8.5 12.5h7 M10 20.5v1.5 M14 20.5v1.5"},hh=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${s}"/></svg>`,vs=`
uniform float uSeam, uT, uSoft; uniform vec2 uView; uniform vec3 uA, uB, uC;
float side(){ float sx = gl_FragCoord.x/uView.x; return smoothstep(uSeam - uSoft, uSeam + uSoft, sx); }
vec3 sepia(float k){ return mix(vec3(0.16, 0.09, 0.04), vec3(0.98, 0.84, 0.6), k); }
vec3 now(float x){ x = 1.0 - abs(fract(x)*2.0 - 1.0); return x < 0.5 ? mix(uA, uB, x*2.0) : mix(uB, uC, (x - 0.5)*2.0); }
`,no=`
attribute float aK; attribute float aDim; varying float vK; varying float vDim;
void main(){ vK = aK; vDim = aDim; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }`,so=`
${vs}
uniform float uDraw, uOp; varying float vK; varying float vDim;
void main(){
  if (vK > uDraw) discard;
  float s = side();
  float head = exp(-(uDraw - vK)*60.0)*step(uDraw, 0.999);        // the running tip of the pen is hot
  vec3 past = sepia(0.95)*0.95;
  vec3 pres = mix(now(gl_FragCoord.y/uView.y*0.7 + uT*0.04), vec3(1.0), 0.45)*0.95;
  vec3 col = mix(past, pres, s)*vDim + vec3(1.0, 0.85, 0.6)*head*1.5;
  gl_FragColor = vec4(col*uOp, 1.0);
}`,Hr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }",c1=`
${vs}
uniform sampler2D tIcon, tOld; uniform float uLit, uHi, uOp, uMorph; varying vec2 vUv;
float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(hsh(i), hsh(i + vec2(1, 0)), f.x), mix(hsh(i + vec2(0, 1)), hsh(i + vec2(1, 1)), f.x), f.y); }
void main(){
  float s = side();
  vec2 c = vUv - 0.5;
  float glow = 1.0 - smoothstep(0.1, 0.75, length(c*vec2(0.9, 1.2)));
  vec3 lamp = mix(vec3(1.0, 0.72, 0.38), mix(vec3(1.0, 0.9, 0.75), now(vUv.y*0.4 + uT*0.03), 0.35), s);
  // the old object dissolves into the new one, with a bright edge where it is turning
  float n = vn(vUv*9.0)*0.7 + vn(vUv*23.0)*0.3;
  float m = uMorph*1.2 - 0.1;
  float k = smoothstep(m - 0.03, m + 0.03, n);           // 1 = still old here
  float ic = mix(texture2D(tIcon, vUv).r, texture2D(tOld, vUv).r, k);
  float rim = (1.0 - smoothstep(0.0, 0.07, abs(n - m)))*step(0.001, uMorph)*step(uMorph, 0.999);
  float blind = 0.86 + 0.14*smoothstep(0.2, 0.5, abs(fract(vUv.y*9.0) - 0.5));      // soft blinds in the glass
  float flick = 1.0 - mix(0.09, 0.03, s)*(0.5 + 0.5*sin(uT*7.3 + vUv.x*3.0)*sin(uT*3.1));   // the old lamp flickers more
  vec3 col = lamp*(0.22 + 0.55*glow)*uLit*(1.0 + uHi*0.9)*blind*flick;
  col = mix(col, col*0.12, ic*uLit);                                   // the object stands against the light
  col += vec3(1.0)*uHi*glow*0.25 + vec3(0.75, 0.92, 1.0)*rim*uLit*1.2;
  float edge = smoothstep(0.0, 0.04, vUv.x)*smoothstep(1.0, 0.96, vUv.x)*smoothstep(0.0, 0.04, vUv.y)*smoothstep(1.0, 0.96, vUv.y);
  gl_FragColor = vec4(col*edge*uOp, 1.0);
}`,h1=`
${vs}
uniform float uLit, uHi, uOp; varying vec2 vUv;
void main(){
  float s = side(); vec2 c = vUv - 0.5;
  float g = exp(-dot(c, c)*14.0);
  vec3 lamp = mix(vec3(1.0, 0.62, 0.28), now(0.3 + uT*0.03), s*0.6);
  gl_FragColor = vec4(lamp*g*(0.12*uLit + 0.5*uHi)*uOp, 1.0);
}`,u1=`
attribute float aR; uniform float uT, uPx; varying float vA;
void main(){
  vec3 p = position; p.y = mod(p.y + uT*(0.12 + aR*0.25) + 6.0, 12.0) - 6.0; p.x += sin(uT*0.3 + aR*20.0)*0.3;
  vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_Position = projectionMatrix*mv;
  gl_PointSize = uPx*(1.0 + aR*2.0)/(-mv.z)*6.0; vA = 0.35 + 0.65*aR;
}`,d1=`
${vs}
uniform float uOp; varying float vA;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = exp(-dot(c, c)*18.0); float s = side();
  vec3 col = mix(vec3(1.0, 0.78, 0.48), now(gl_FragCoord.y/uView.y + uT*0.05), s);
  gl_FragColor = vec4(col*d*vA*uOp*0.5, 1.0); }`,f1=`
${vs}
uniform float uOp; uniform vec3 uPoolLo; uniform vec2 uPoolHi; varying vec2 vUv;
float pool(vec2 p, float x, float w, float len){ vec2 d = vec2((p.x - x)/(w + p.y*0.18), p.y/len); return exp(-d.x*d.x*2.2)*exp(-max(d.y, 0.0)*1.6)*smoothstep(-0.05, 0.25, p.y); }
void main(){
  float s = side();
  vec2 p = vec2((vUv.x - 0.5)*18.0, vUv.y*7.0);          // x across, y = distance out from the front wall
  vec2 g = abs(fract(vec2(p.x*0.5, p.y*0.7)) - 0.5);
  float tile = (1.0 - smoothstep(0.0, 0.035, min(g.x, g.y)))*0.07;
  float fade = smoothstep(7.0, 1.5, p.y)*smoothstep(9.0, 5.0, abs(p.x));
  float lo = pool(p, -3.0, 0.9, 2.6)*uPoolLo.x + pool(p, 0.0, 0.9, 2.6)*uPoolLo.y + pool(p, 3.0, 0.9, 2.6)*uPoolLo.z;
  float hi = pool(p, -2.25, 1.6, 1.6)*uPoolHi.x + pool(p, 2.25, 1.6, 1.6)*uPoolHi.y;
  float light = lo + hi*0.45;
  vec3 warm = mix(vec3(1.0, 0.66, 0.32), mix(vec3(1.0, 0.86, 0.66), now(0.25 + p.x*0.02 + uT*0.03), 0.5), s);
  vec3 ink = mix(sepia(0.55), mix(uA, uB, 0.5)*0.6, s);
  vec3 col = ink*tile*(0.35 + light*1.6) + warm*light*0.6;
  gl_FragColor = vec4(col*fade*uOp, 1.0);
}`,p1=`
${vs}
uniform float uOp; varying vec2 vUv;
void main(){
  vec2 c = (vUv - vec2(0.5, 0.42))*vec2(2.0, 1.25);
  float r = length(c), a = atan(c.y, c.x);
  float shafts = pow(0.5 + 0.5*sin(a*3.0 + uT*0.04), 3.0);           // six soft, wide shafts
  float fall = exp(-r*2.0);
  float core = exp(-r*r*7.0);
  vec3 dawn = vec3(1.0, 0.835, 0.604);                                  // #ffd59a
  vec3 col = dawn*(shafts*fall*0.22 + core*0.18);
  gl_FragColor = vec4(col*uOp*smoothstep(1.4, 0.6, r), 1.0);
}`;function uh(s){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256),e.save(),e.translate(48,40),e.scale(160/24,160/24),e.strokeStyle="#fff",e.lineWidth=2.2,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(s)),e.restore();const i=new wn(t);return i.colorSpace=ri,i}function ro(s,t=.06){const e=[],i=[],n=[],r=[],a=s.length,o=(c,h,u,d,f,v,g,m,p)=>{const w=e.length/3;e.push(c[0]-f+u,c[1]-v+d,c[2],c[0]-f-u,c[1]-v-d,c[2],h[0]+f+u,h[1]+v+d,h[2],h[0]+f-u,h[1]+v-d,h[2]),i.push(g,g,m,m),n.push(p,p,p,p),r.push(w,w+1,w+2,w+1,w+3,w+2)};s.forEach(([c,h,u=1],d)=>{const f=h[0]-c[0],v=h[1]-c[1],g=Math.hypot(f,v),m=d/a,p=(d+1)/a,w=t*.5;if(g<1e-6){o(c,h,w,0,0,0,m,p,u),o(c,h,0,w,0,0,m,p,u);return}o(c,h,-v/g*w,f/g*w,f/g*w,v/g*w,m,p,u)});const l=new ue;return l.setAttribute("position",new ce(e,3)),l.setAttribute("aK",new ce(i,1)),l.setAttribute("aDim",new ce(n,1)),l.setIndex(r),l}function m1(s){return class extends s{constructor(e){super(e),this.cfg={...this.cfg,hero:Oe.hero,name:Oe.name,pairs:Oe.flips.map(i=>[i.old,i.now])},this.U.uA.value=new at("#9fd8ff"),this.U.uB.value=new at("#5d9be0"),this.U.uC.value=new at("#d8f0ff"),this.steps=4,this.stepT=0}async load(){await Promise.all([super.load(),document.fonts.load('900 100px "Playfair Display"'),document.fonts.load("400 100px Anton"),document.fonts.load("500 40px Inter"),document.fonts.load('700 30px "Space Mono"')]),this.rows.forEach(e=>{e.m.visible=!1}),this.buildHouse(),this.buildMotes(),this.buildDom()}buildHouse(){const e=this.U,i=new be;i.position.set(0,-.15,-5),this.house=i,this.scene.add(i);const n=-1.6,r=(P,A)=>[P,A,0],a=(P,A)=>[P,A,n],o=[],l=[[-4.5,-2.2],[4.5,-2.2],[4.5,2.2],[0,4.2],[-4.5,2.2]],c=(P,A=1,C=!0)=>{for(let R=0;R<P.length-(C?0:1);R++)o.push([r(...P[R]),r(...P[(R+1)%P.length]),A])};o.push([r(-6.2,-2.2),r(6.2,-2.2),.6]),c([[4.5,-2.2],[4.5,2.2],[0,4.2],[-4.5,2.2],[-4.5,-2.2]],1,!1),o.push([r(-5.1,1.95),r(0,4.55),1],[r(0,4.55),r(5.1,1.95),1]),o.push([r(2.4,3.3),r(2.4,4.5),.9],[r(2.4,4.5),r(3.3,4.5),.9],[r(3.3,4.5),r(3.3,2.85),.9]),o.push([r(-4.5,0),r(4.5,0),.9]),o.push([r(-1.5,-2.2),r(-1.5,0),.8],[r(1.5,-2.2),r(1.5,0),.8],[r(0,0),r(0,2.2),.8]);for(let P=0;P<l.length;P++)o.push([a(...l[P]),a(...l[(P+1)%l.length]),.35]);for(const P of l)o.push([r(...P),a(...P),.45]);this.houseU={...e,uDraw:{value:0},uOp:{value:0}};const h=new W(ro(o,.07),new Mt({uniforms:this.houseU,vertexShader:no,fragmentShader:so,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,side:xe}));h.renderOrder=2,i.add(h),this.windows={};for(const P of Oe.cast){const[A,C,R,M]=P.room,_=(R-A)*.62,E=(M-C)*.64,D={...e,tIcon:{value:uh(Br[P.icon])},tOld:{value:uh(Br[P.oldIcon])},uLit:{value:0},uHi:{value:0},uOp:{value:1},uMorph:{value:0}},I=new W(new kt(E*1*(_/E>1.6,1),E),new Mt({uniforms:D,vertexShader:Hr,fragmentShader:c1,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,side:xe}));I.scale.set(_/E,1,1),I.position.set((A+R)/2,(C+M)/2+.05,-.02),I.renderOrder=1,i.add(I);const k=_/E;if(k>1){const K=I.geometry.attributes.uv;for(let H=0;H<K.count;H++)K.setX(H,.5+(K.getX(H)-.5)*k);K.needsUpdate=!0,D.tIcon.value.wrapS=Si,D.tOld.value.wrapS=Si}const X={...e,uLit:D.uLit,uHi:D.uHi,uOp:D.uOp},B=new W(new kt(_*2.4,E*2.6),new Mt({uniforms:X,vertexShader:Hr,fragmentShader:h1,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,side:xe}));B.position.copy(I.position),B.position.z=-.05,B.renderOrder=0,i.add(B),this.windows[P.id]=D}const u=[];for(const P of Oe.cast){const[A,C,R,M]=P.room,_=(A+R)/2,E=(C+M)/2+.05,D=(R-A)*.62/2,I=(M-C)*.64/2;u.push([r(_-D,E-I),r(_+D,E-I),.7],[r(_+D,E-I),r(_+D,E+I),.7],[r(_+D,E+I),r(_-D,E+I),.7],[r(_-D,E+I),r(_-D,E-I),.7])}this.frameU={...e,uDraw:{value:0},uOp:{value:0}};const d=new W(ro(u,.045),new Mt({uniforms:this.frameU,vertexShader:no,fragmentShader:so,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,side:xe}));d.position.z=.01,d.renderOrder=3,i.add(d);const f=[],v=(P,A)=>[4.5*P+.406*A,4.2-2*P+.914*A];for(const[P,A]of[[.12,.3],[.33,.51],[.54,.72]]){const C=v(P,.12),R=v(A,.12),M=v(A,.5),_=v(P,.5),E=v((P+A)/2,.12),D=v((P+A)/2,.5);f.push([r(...C),r(...R),1],[r(...R),r(...M),1],[r(...M),r(..._),1],[r(..._),r(...C),1],[r(...E),r(...D),.6],[r(...v(P,.31)),r(...v(A,.31)),.6])}const g=.9,m=-4.2,p=-.4;f.push([[m,0,g],[p,0,g],1],[[m,.95,g],[p,.95,g],1]);for(let P=m;P<=p+1e-6;P+=(p-m)/5)f.push([[P,0,g],[P,.95,g],.55]);f.push([[m,0,0],[m,0,g],.7],[[p,0,0],[p,0,g],.7],[[m,.95,0],[m,.95,g],.7],[[p,.95,0],[p,.95,g],.7]),this.addU={...e,uDraw:{value:0},uOp:{value:0}};const w=new W(ro(f,.06),new Mt({uniforms:this.addU,vertexShader:no,fragmentShader:so,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,side:xe}));w.renderOrder=3,i.add(w),this.floorU={...e,uOp:{value:0},uPoolLo:{value:new U},uPoolHi:{value:new Q}};const y=new W(new kt(18,7),new Mt({uniforms:this.floorU,vertexShader:Hr,fragmentShader:f1,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,side:xe}));y.rotation.x=Math.PI/2,y.position.set(0,-2.2,3.5),y.renderOrder=-1,i.add(y),this.burstU={...e,uOp:{value:0}};const x=new W(new kt(30,18),new Mt({uniforms:this.burstU,vertexShader:Hr,fragmentShader:p1,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie}));x.position.set(0,2.85,-8.5),x.renderOrder=-3,this.scene.add(x),this.burst=x}buildMotes(){const i=Sn(11),n=new Float32Array(420*3),r=new Float32Array(420);for(let l=0;l<420;l++)n[l*3]=(i()-.5)*22,n[l*3+1]=(i()-.5)*12,n[l*3+2]=-2-i()*14,r[l]=i();const a=new ue;a.setAttribute("position",new se(n,3)),a.setAttribute("aR",new se(r,1)),this.moteU={...this.U,uOp:{value:0},uPx:{value:1}};const o=new nn(a,new Mt({uniforms:this.moteU,vertexShader:u1,fragmentShader:d1,transparent:!0,depthWrite:!1,blending:ie}));o.frustumCulled=!1,o.renderOrder=-2,this.scene.add(o)}buildDom(){const e=document.createElement("div");e.className="s1",e.innerHTML=`
        <div class="s1-grain"></div>
        <div class="s1-head"><span class="s1-k">${Oe.kicker}</span><span class="s1-t">${Oe.hero}</span></div>
        <div class="s1-flip">
          <div class="s1-old"><span class="s1-lab">${Oe.oldLabel}</span><span class="s1-lw"><span class="s1-line"></span><i class="s1-strike"></i></span></div>
          <div class="s1-new"><span class="s1-lab">${Oe.newLabel}</span><span class="s1-was"></span><span class="s1-line"></span></div>
        </div>
        <div class="s1-final"><span class="s1-f1">${Oe.finale[0]}</span><span class="s1-f2">${Oe.finale[1]}</span></div>
        <div class="s1-cast">${Oe.cast.map(i=>`
          <div class="s1-card past" data-id="${i.id}"><span class="s1-ic">${hh(Br[i.oldIcon])}</span>
            <span class="s1-txt"><b>${i.name}</b><em>${i.oldRole}</em></span></div>`).join("")}</div>`,this.el.appendChild(e),this.dom=e,this.$=i=>e.querySelector(i),this.cards=Object.fromEntries([...e.querySelectorAll(".s1-card")].map(i=>[i.dataset.id,i])),this.flipIdx=-1,this.flipKey="",this.domFade=1,this.cardsNow=!1}setCards(e){if(e!==this.cardsNow){this.cardsNow=e;for(const i of Oe.cast){const n=this.cards[i.id];n.querySelector(".s1-ic").innerHTML=hh(Br[e?i.icon:i.oldIcon]),n.querySelector("em").textContent=e?i.role:i.oldRole,n.classList.toggle("past",!e),n.classList.toggle("now",e)}}}enter(e){super.enter(e),this.stepT=0,this.flipIdx=-1,this.flipKey="",this.domFade=1,this.lastBeat=-1,this.oldA=0,this.oldAtClick=0,this.U.uSeam.value=-1,this.spin=0,this.setCards(!1)}setStep(e,i=!1){if(this.step=e,i){this.endSeam(),this.t0=this.time-10,this.stepT=this.time-10,this.sweepT=e>=2?this.time-10:1/0,this.oldAtClick=0;return}this.stepT=this.time,this.lastBeat=-1,e===2?(this.oldAtClick=this.oldA||0,this.sweepT=this.time+.45,this.sound&&(this.cine.riser(0,1.3),this.cine.whoosh(.5,1.6,.6,-.6,.45),this.cine.impact(1.35,1),this.cine.shimmer(1.45,196,5,.06))):e>=3?this.sound&&(this.cine.impact(.85,.7),this.cine.shimmer(.9,196,4,.05)):this.sound&&(this.cine.whoosh(0,.8,-.4,.4,.3),e===1&&this.cine.shimmer(.3,130,3,.04))}hurry(){return this.step===0?super.hurry():this.step===1&&this.time-this.stepT<1.4?(this.stepT=this.time-3,!0):this.step===2&&this.time-this.stepT<zr?(this.stepT=this.time-zr,this.sweepT=this.time-2,!0):!1}update(e,i){super.update(e,i);const n=this.U,r=e-this.t0,a=e-this.stepT,o=this.step,l=Ru(Y(.15,.9,r)),c=o===2?rt.glide(Y(.45,2.45,a)):o>=3?1:0;let h;o<=1?h=dt(.5,1.06,rt.glide(Y(.35,1.25,r))):h=dt(1.24,-.24,c),n.uSeam.value=l<.01?-1:h,n.uSoft.value=o>=2?.18:.002,n.uGlare.value=o>=2?0:1,n.uGrid.value=.3,this.bgU.uOn.value*=dt(dt(1,.4,it(Y(1,3,r))),.85,c);const u=o===1?it(Y(0,.7,a)):o>=2?1:0,d=.88*Math.min(1,n.uView.value.x/n.uView.value.y/(16/9));for(const ct of[this.hero,this.sub])ct.m.scale.multiplyScalar(d),ct.u.uOp.value*=1-u,ct.m.position.y=ct.y+u*1.2;const f=rt.silk(Y(.9,3.4,r));this.houseU.uDraw.value=f*1.001,this.frameU.uDraw.value=rt.silk(Y(2.6,3.8,r))*1.001;const v=o===2?Math.sin(Math.PI*Ot(Y(.9,2.1,a))):0,g=o===0?.24:o===1?dt(.24,.85,it(Y(0,1,a))):o===2?dt(.85,.7,c)+v*.3:dt(.7,.6,it(Y(0,1.2,a)));this.houseU.uOp.value=g,this.frameU.uOp.value=g;const m=Math.min(1,n.uView.value.x/n.uView.value.y/(16/9));this.house.scale.setScalar(m);const p=(o===1||o===2?2.7:0)*m,w=o===0?-6.5:o===1?-7:o===2?-7-v*.6:-5;this.house.position.x=o===2?p:Xn(this.house.position.x,p,2.2,i),this.house.position.z=Xn(this.house.position.z,w,2.2,i),this.spin=o===2?rt.silk(Y(.5,2.6,a))*Math.PI*2:o>=3?Math.PI*2:0,this.house.rotation.y=this.spin+Math.sin(e*.15)*.08,this.house.position.y=Xn(this.house.position.y,o===0?-.6:.15,2.2,i),this.addU.uDraw.value=o===2?rt.silk(Y(1.5,3,a))*1.001:o>=3?1.001:0,this.addU.uOp.value=g,this.moteU.uOp.value=it(Y(.6,2.5,r))*(o>=1?1:.6)*(1+v*1.5),this.moteU.uPx.value=this.ctx.size.h*(this.ctx.show.pixelRatio||1)/1080;const y=o===1,x=o===2&&a>zr,P=y?Math.max(0,a-.8):x?a-zr:0,A=y||x?Math.floor(P/Cs)%Oe.flips.length:-1,C=y||x?P%Cs:0,R=A>=0?Oe.flips[A]:null,M=(x?"n":"o")+A;if(M!==this.flipKey&&R&&(this.flipKey=M,this.flipIdx=A,y?this.$(".s1-old .s1-line").textContent=R.old:(this.$(".s1-new .s1-line").textContent=R.now,this.$(".s1-was").textContent=R.old)),R&&this.sound){const ct=(x?100:0)+Math.floor(P/Cs);ct!==this.lastBeat&&C>(x?.4:.3)&&(this.lastBeat=ct,x?this.cine.tick(0,2200,.05):this.cine.tick(0,900,.04))}const _=R?it(Y(0,.6,C)):0,E=R?it(Y(Cs-.5,Cs,C)):1,D=o===2?rt.silk(Y(.9,2.1,a)):o>=3?1:0;Oe.cast.forEach((ct,Ft)=>{const Xt=this.windows[ct.id],$=o===0?0:o===1?it(Y(.5+Ft*.32,.9+Ft*.32,a)):1,nt=R&&R.who===ct.id?_*(1-E):0,Et=o>=3?.06+.04*Math.sin(e*1.6+Ft):nt*(x?.9:.5)+v*.5;Xt.uLit.value=Xn(Xt.uLit.value,$*(o===1?.8:o>=3?.3:1),4,i),Xt.uHi.value=Xn(Xt.uHi.value,Et,6,i),Xt.uMorph.value=D});const I=ct=>this.windows[ct].uLit.value*(1+this.windows[ct].uHi.value*.15)*dt(1,.3,c);this.floorU.uPoolLo.value.set(I("papa"),I("mummy"),I("dadaji")),this.floorU.uPoolHi.value.set(I("rahul"),I("priya")),this.floorU.uOp.value=it(Y(2,3.6,r))*(o===0?.4:.8);const k=o<=1?0:o===2?v*.4+.06*c:.12+.18*rt.silk(Y(.6,2.4,a));this.burst.position.x=this.house.position.x*1.2,this.burstU.uOp.value=o===2?k:Xn(this.burstU.uOp.value,k,2.5,i);const X=this.domFade,B=(ct,Ft,Xt=0,$=1)=>{const nt=this.$(ct);nt.style.opacity=(Ft*X).toFixed(3),nt.style.transform=`translate3d(0, ${Xt.toFixed(2)}vh, 0) scale(${$.toFixed(3)})`};this.$(".s1-grain").style.opacity=((1-c)*it(Y(.2,1.2,r))*X).toFixed(3),B(".s1-head",o>=1?it(Y(.3,1,o===1?a:9))*(o===3?1-it(Y(0,.6,a))*.4:1):0,0),this.$(".s1-head").classList.toggle("now",c>.5),this.setCards(o>=3||o===2&&a>1.5),Oe.cast.forEach((ct,Ft)=>{const Xt=this.cards[ct.id],$=o===0?0:o===1?rt.silk(Y(.45+Ft*.32,1.25+Ft*.32,a)):1,nt=R&&R.who===ct.id?_*(1-E):o>=3?1:0,Et=o===2?Math.sin(Math.PI*Ot(Y(1.15+(4-Ft)*.06,1.85+(4-Ft)*.06,a))):0;Xt.style.opacity=($*X*(y||x?.6+.4*nt:1)*(1-.5*Et)).toFixed(3),Xt.style.transform=`translate3d(0, ${((1-$)*6-nt*1.6).toFixed(2)}vh, 0)`,Xt.classList.toggle("on",nt>.5)});const K=o===2?rt.silk(Y(.05,.5,a)):0,H=y?_*(1-E)*it(Y(.6,1.1,a)):o===2?(this.oldAtClick||0)*(1-it(Y(.6,1,a))):0;y&&(this.oldA=H),B(".s1-old",H,y?(1-_)*2:0),this.$(".s1-old .s1-line").style.setProperty("--k",`${(K*100).toFixed(1)}%`),this.$(".s1-old .s1-line").style.opacity=(1-K*.45).toFixed(3);const ot=x?_*(1-E):0;B(".s1-new",ot,(1-_)*2.5,.96+.04*_);const mt=o>=3?rt.silk(Y(.9,2,a)):0;B(".s1-final",mt,(1-mt)*3,.94+.06*mt)}async leave(){return this.ctx.anim(.3,e=>{this.domFade=1-e},rt.silk),super.leave()}exit(){super.exit(),this.domFade=1}}}const Xn=(s,t,e,i)=>dt(s,t,1-Math.exp(-e*i)),v1=typeof location<"u"&&new URLSearchParams(location.search).has("shot"),Gr={cyan:{a:new at(.1,.85,1),b:new at(.55,.35,1),c:new at(.2,1,.6)},magenta:{a:new at(1,.2,.75),b:new at(1,.6,.15),c:new at(.6,.3,1)}},Il=`
uniform float uSeam, uT, uRes, uSoft, uGlare, uGrid; uniform vec2 uView;
uniform vec3 uA, uB, uC;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float side(){ float sx = gl_FragCoord.x/uView.x; float wob = (h21(vec2(floor(gl_FragCoord.y*0.25), floor(uT*24.0))) - 0.5)*0.0025; return smoothstep(uSeam - uSoft, uSeam + uSoft, sx + wob); }
vec3 sepia(float k){ return mix(vec3(0.16, 0.09, 0.04), vec3(0.98, 0.84, 0.6), k); }
vec3 now(float x){ x = 1.0 - abs(fract(x)*2.0 - 1.0); return x < 0.5 ? mix(uA, uB, x*2.0) : mix(uB, uC, (x - 0.5)*2.0); }
`,g1=`
varying vec2 vUv;
${Il}
uniform float uOn;
void main(){
  vec2 uv = vUv; float s = side();
  // PAST: dark paper, film flicker, dust and scratches
  float fl = 0.92 + 0.08*h21(vec2(floor(uT*18.0), 1.0));
  float grain = h21(uv*vec2(1920.0, 1080.0) + floor(uT*24.0)) - 0.5;
  float scratch = step(0.997, h21(vec2(floor(uv.x*420.0 + floor(uT*12.0)*13.0), 2.0)))*0.35;
  vec3 past = sepia(0.12 + 0.1*(1.0 - length(uv - 0.5)))*fl + grain*0.05 + scratch*vec3(0.9, 0.75, 0.5);
  // PRESENT: deep glass dark, a perspective floor grid, a horizon glow
  vec2 g = uv - vec2(0.5, 0.36);
  float hz = exp(-abs(g.y)*18.0);
  vec3 pres = mix(vec3(0.01, 0.012, 0.03), now(uv.x*0.6 + uT*0.03)*0.12, smoothstep(0.0, 1.0, uv.y));
  if (g.y < 0.0) { float z = 0.08/(-g.y + 0.001); vec2 gp = vec2(g.x*z, z + uT*0.9);
    vec2 gl = abs(fract(gp) - 0.5); float line = smoothstep(0.47, 0.5, max(gl.x, gl.y*1.0));
    pres += now(gp.y*0.05 + uv.x*0.3)*line*0.7*smoothstep(8.0, 0.2, z)*uGrid; }
  pres += now(uv.x + uT*0.05)*hz*0.5;
  vec3 col = mix(past, pres, s);
  // the seam itself: a hot white core with a coloured halo, flickering with sparks
  float sx = gl_FragCoord.x/uView.x; float d = abs(sx - uSeam)*uView.x/uView.y;
  float core = exp(-d*900.0)*3.0 + exp(-d*90.0)*0.7;
  float spark = step(0.985, h21(vec2(floor(uv.y*160.0), floor(uT*30.0))))*exp(-d*220.0)*4.0;
  col += (vec3(1.0)*core + now(uv.y + uT*0.2)*(exp(-d*30.0)*0.35 + spark))*step(0.001, uSeam)*step(uSeam, 0.999)*uGlare;
  gl_FragColor = vec4(col*uOn, 1.0);
}`,x1=`
varying vec2 vUv;
${Il}
uniform sampler2D tPast, tNow; uniform float uScroll, uRep, uOp;
void main(){
  vec2 uv = vec2(fract(vUv.x*uRep - uScroll), vUv.y);
  float s = side();
  float a = texture2D(tPast, uv).r, b = texture2D(tNow, uv).r;
  float edge = smoothstep(0.0, 0.08, vUv.x)*smoothstep(1.0, 0.92, vUv.x);
  vec3 past = sepia(0.75)*a*0.75;
  vec3 pres = now(vUv.x*1.3 - uT*0.1)*b*0.85;
  vec3 col = min(mix(past, pres, s), vec3(0.9));
  float al = mix(a, b, s)*edge*uOp;
  gl_FragColor = vec4(col*edge*uOp, al);
}`,_1=`
varying vec2 vUv;
${Il}
uniform sampler2D tPast, tNow; uniform float uOp, uIn, uSplit;
void main(){
  float s = side();
  vec2 o = vec2(uSplit, 0.0);
  float a = texture2D(tPast, vUv).r;
  float b = texture2D(tNow, vUv).r, br = texture2D(tNow, vUv + o).r, bb = texture2D(tNow, vUv - o).r;
  vec3 past = sepia(0.95)*a*0.95 + vec3(0.3, 0.15, 0.05)*texture2D(tPast, vUv + vec2(0.003, -0.006)).r*0.4;
  vec3 pres = vec3(br, b, bb)*mix(vec3(1.0), now(vUv.x*0.8 + uT*0.08), 0.6)*0.9;
  vec3 col = mix(past, pres, s);
  float al = max(mix(a, max(b, max(br, bb)), s), 0.0);
  // the landing: a white flash that burns off the letters
  col += vec3(1.0)*al*(1.0 - uIn)*0.6;
  col = min(col, vec3(0.9 + 0.3*(1.0 - uIn)));     // settled type stays under the bloom threshold: crisp, no haze
  gl_FragColor = vec4(col*uOp, al*uOp);
}`,y1=`
uniform sampler2D tPrev; uniform float uAspect, uStress, uRip, uPart, uAge; uniform vec3 uA, uB;
varying vec2 vUv;
float h11(float x){ return fract(sin(x*127.1)*43758.5453); }
float vn(float x){ float i = floor(x), f = fract(x); f = f*f*(3.0 - 2.0*f); return mix(h11(i), h11(i + 1.0), f); }
float tearX(float y){ return 0.5 + (vn(y*7.0) - 0.5)*0.03 + (vn(y*31.0 + 4.0) - 0.5)*0.012 + (vn(y*140.0 + 9.0) - 0.5)*0.004; }
vec2 rot(vec2 p, vec2 o, float a){ p -= o; p.x *= uAspect; p = mat2(cos(a), -sin(a), sin(a), cos(a))*p; p.x /= uAspect; return p + o; }
vec3 sepia(vec3 c){ float l = dot(c, vec3(0.3, 0.59, 0.11)); return mix(vec3(0.16, 0.09, 0.04), vec3(1.0, 0.84, 0.58), l*1.2); }
// one half: undo its motion to find where on the sheet this pixel came from
vec4 piece(vec2 uv, float s){                       // s = -1 left, +1 right
  float off = uPart*uPart*0.75, ang = -s*uPart*0.16;
  vec2 piv = vec2(s < 0.0 ? 0.0 : 1.0, 1.0);    // each half hinges on its outer top corner, as if pulled by a hand there
  vec2 src = rot(uv - vec2(s*off, -uPart*uPart*0.05), piv, -ang);
  if (src.x < 0.0 || src.x > 1.0 || src.y < 0.0 || src.y > 1.0) return vec4(0.0);
  float tx = tearX(src.y);
  float d = (src.x - tx)*s;                    // > 0 on this half's side of the tear
  float ripped = step(1.0 - uRip, src.y);
  if (d < 0.0 && ripped > 0.5) return vec4(0.0);
  // tension before the rip: the sheet crinkles toward the line
  vec2 pull = vec2(-s*uStress*0.004*exp(-abs(src.x - tx)*60.0), 0.0);
  vec3 c = texture2D(tPrev, src + pull).rgb;
  c *= 1.0 - uStress*0.35*exp(-abs(src.x - tx)*120.0);
  // the torn edge shows white paper fibres
  float fib = ripped*exp(-max(d, 0.0)*uAspect*420.0)*(0.6 + 0.4*vn(src.y*900.0));
  c = mix(c, vec3(1.0, 0.95, 0.86)*1.4, fib);
  // the halves age: left into the past, right into the present
  vec3 aged = s < 0.0 ? sepia(c)*1.05 : mix(vec3(0.0), mix(uA, uB, src.y), dot(c, vec3(0.33))*1.4) + c*0.25;
  c = mix(c, aged, uAge);
  return vec4(c, 1.0);
}
void main(){
  vec4 L = piece(vUv, -1.0), R = piece(vUv, 1.0);
  vec4 c = L.a > 0.0 ? L : R;
  // the running end of the rip: a hot point where the fibres give
  float front = 1.0 - uRip;
  vec2 fp = vec2(tearX(front), front); vec2 d = (vUv - fp)*vec2(uAspect, 1.0);
  float hot = exp(-dot(d, d)*9000.0)*step(0.001, uRip)*step(uRip, 0.999)*3.0;
  float a = c.a*(1.0 - smoothstep(0.55, 1.0, uPart));
  gl_FragColor = vec4(c.rgb*a + vec3(1.0, 0.9, 0.7)*hot, a);
}`,S1=`
uniform sampler2D tPrev; uniform float uAspect, uFade, uLen, uThin, uFlick; uniform vec2 uPt; uniform vec3 uCol;
varying vec2 vUv;
void main(){
  vec3 prev = texture2D(tPrev, vUv).rgb*uFade;
  float dx = abs(vUv.x - uPt.x)*uAspect, dy = max(0.0, abs(vUv.y - uPt.y) - uLen);
  float w = mix(0.012, 0.0009, uThin);
  float line = (exp(-dx/w)*1.6 + exp(-dx*28.0)*0.35)*exp(-dy*dy*900.0);
  float knot = exp(-length((vUv - uPt)*vec2(uAspect, 1.0))*mix(30.0, 70.0, uThin))*(1.0 - uThin*0.6)*2.0;
  vec3 col = prev + (uCol*1.6 + vec3(1.0)*exp(-dx/w*2.0))*line*uFlick + mix(vec3(1.0), uCol, 0.4)*knot;
  gl_FragColor = vec4(col, uFade);
}`,dh="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }";function fh(s,t,e=2048,i=512,n="#fff",r=0){const a=document.createElement("canvas");a.width=e,a.height=i;const o=a.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e,i);let l=parseFloat(t.match(/(\d+)px/)[1]);const c=()=>{o.font=t.replace(/\d+px/,l+"px"),"letterSpacing"in o&&(o.letterSpacing=r*l+"px")};for(c();o.measureText(s).width>e*.92&&l>30;)l-=6,c();o.fillStyle=n,o.textAlign="center",o.textBaseline="middle",o.fillText(s,e/2+r*l*.5,i*.54);const h=new wn(a);return h.colorSpace=ri,h.anisotropy=8,h}function M1(s,t){const n=document.createElement("canvas"),r=document.createElement("canvas");n.width=r.width=4096,n.height=r.height=256;const a=n.getContext("2d"),o=r.getContext("2d"),l=`900 ${t}px "Playfair Display"`,c=`400 ${t*1.1}px Anton`;a.font=l,o.font=c;const h=s.map(([g,m])=>(a.font=l,o.font=c,Math.max(a.measureText(g).width,o.measureText(m).width)+t*1.6)),u=h.reduce((g,m)=>g+m,0),d=4096/u;for(const g of[a,o])g.fillStyle="#000",g.fillRect(0,0,4096,256),g.fillStyle="#fff",g.textAlign="center",g.textBaseline="middle";let f=0;s.forEach(([g,m],p)=>{const w=h[p]*d,y=f+w/2;a.font=l,a.save(),a.translate(y,256*.55),a.scale(Math.min(1,d),1),a.fillText(g,0,0),a.restore(),o.font=c,o.save(),o.translate(y,256*.55),o.scale(Math.min(1,d),1),o.fillText(m,0,0),o.restore(),f+=w});const v=g=>{const m=new wn(g);return m.colorSpace=ri,m.wrapS=ta,m.anisotropy=8,m};return{past:v(n),now:v(r)}}function w1(s){const t=b1(s);return m1(t)}function b1(s){var t;return t=class extends li{constructor(i){super(i),this.cfg=i.content.skits[s],this.steps=2,this.post={bloom:.42,bloomThreshold:1,bloomRadius:.5,toneMap:1,exposure:1,vignette:.32,grain:.035,saturation:1.08},this.camera=new we(40,i.size.aspect,.05,200),this.camera.position.set(0,0,10),this.scene.add(this.camera),this.scene.background=new at(0);const n=Gr[this.cfg.mood]||Gr.cyan;this.U={uSeam:{value:.5},uSoft:{value:.0015},uGlare:{value:1},uGrid:{value:1},uT:{value:0},uRes:{value:1},uView:{value:new Q(1920,1080)},uA:{value:n.a},uB:{value:n.b},uC:{value:n.c}}}async load(){await Promise.all([document.fonts.load('900 100px "Playfair Display"'),document.fonts.load("400 100px Anton")]);const i=this.U;this.bgU={...i,uOn:{value:1}},this.bg=new W(new kt(2,2),new Mt({uniforms:this.bgU,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:g1,depthWrite:!1})),this.bg.frustumCulled=!1,this.bg.renderOrder=-10,this.scene.add(this.bg);const n=this.cfg.pairs;this.rows=[],[{y:2.6,z:-6,rx:.12,ry:-.18,h:.9,sp:.018,size:150,op:.5},{y:-2.5,z:-4,rx:-.1,ry:.14,h:.8,sp:.024,size:150,op:.6},{y:3.9,z:-14,rx:.2,ry:.1,h:1.6,sp:.012,size:150,op:.35},{y:-4.2,z:-12,rx:-.25,ry:-.08,h:1.6,sp:.014,size:150,op:.35},{y:.2,z:-22,rx:0,ry:.22,h:2.4,sp:.008,size:150,op:.22}].forEach((l,c)=>{const h=n.slice(c%n.length).concat(n.slice(0,c%n.length)),u=M1(h,l.size),d={...i,tPast:{value:u.past},tNow:{value:u.now},uScroll:{value:0},uRep:{value:1},uOp:{value:0}},f=l.h*16*1.6,v=new W(new kt(f,l.h),new Mt({uniforms:d,vertexShader:dh,fragmentShader:x1,transparent:!0,depthWrite:!1,blending:ie}));v.position.set(0,l.y,l.z),v.rotation.set(l.rx,l.ry,0),v.renderOrder=-1-c,this.scene.add(v),this.rows.push({m:v,u:d,L:l})});const a=(l,c,h,u,d,f=.02)=>{const v={...i,tPast:{value:fh(l,u)},tNow:{value:fh(l.toUpperCase(),d,2048,512,"#fff",f)},uOp:{value:0},uIn:{value:0},uSplit:{value:0}},g=new W(new kt(c*4,c),new Mt({uniforms:v,vertexShader:dh,fragmentShader:_1,transparent:!0,depthWrite:!1,depthTest:!1}));return g.position.set(0,h,0),g.renderOrder=10,this.scene.add(g),{m:g,u:v,y:h,h:c}};this.hero=a(this.cfg.hero,3.2,.55,'900 380px "Playfair Display"',"400 420px Anton",.03),this.sub=a(this.cfg.name,1,-1.55,'italic 700 300px "Playfair Display"',"400 300px Anton",.12);const o=Gr[this.cfg.mood]||Gr.cyan;this.tearU={uStress:{value:0},uRip:{value:0},uPart:{value:0},uAge:{value:0},uA:{value:o.a},uB:{value:o.b}},this.tear=new us(this.camera,y1,this.tearU),this.starU={uFade:{value:1},uLen:{value:0},uThin:{value:0},uFlick:{value:1},uPt:{value:new Q(.5,.5)},uCol:{value:new at}},this.star=new us(this.camera,S1,this.starU),this.cine=new ir(this.ctx.audio,this.constructor.id,{wet:.34}),this.goldString=new Ou(this.camera)}get sound(){return!v1&&this.ctx.audio.ac.state==="running"}enter(i){this.el.style.display="",this.ctx.audio.bus(this.constructor.id).gain.value=1,this.sweepT=1/0,this.seamFrom=.5,this.tear.release(),this.star.release();const n=i&&i.tex&&i.state&&i.state.point;n?(this.mode="star",this.star.hold(this.ctx.renderer,i.tex),this.starU.uPt.value.set(n[0],n[1]),this.starU.uCol.value.set(i.state.color||"#ffffff"),this.t0=.62):i&&i.tex?(this.mode="tear",this.tear.hold(this.ctx.renderer,i.tex),this.t0=.62):(this.mode=null,this.t0=0),this.seamT=0,this.sound&&(this.padStop?.(.3),this.padStop=this.cine.pad([98,146.8,196,233.1],.025,900),this.mode==="tear"?(this.cine.tear(.3,.34,.5),this.cine.impact(this.t0+.2,.35)):this.mode==="star"?(this.cine.zing(.18,392,1175,.11),this.cine.impact(this.t0+.12,.5)):this.cine.impact(.5,.5),this.cine.tick(this.t0+.9,3200,.05))}setStep(i,n=!1){if(this.step=i,n){this.endSeam(),this.t0=this.time-10,this.sweepT=i>=1?this.time-10:1/0;return}i>=1&&(this.sweepT=this.time,this.sound&&(this.cine.riser(0,.9),this.cine.impact(.95,1),this.cine.shimmer(1,196,4,.05)))}hurry(){return this.step===0&&this.time-this.t0<1.6?(this.endSeam(),this.t0=this.time-3,!0):!1}endSeam(){this.tear.release(),this.star.release(),this.mode=null}seamUpdate(i){const n=i-this.seamT;if(this.tear.active){this.tear.fit();const r=this.tearU;r.uStress.value=it(Y(0,.3,n))*(1-it(Y(.3,.6,n))),r.uRip.value=rt.expoOut(Y(.3,.64,n)),r.uPart.value=rt.glide(Y(.62,1.75,n)),r.uAge.value=it(Y(.55,1.3,n)),n>1.8&&this.tear.release()}if(this.star.active){this.star.fit();const r=this.starU;r.uLen.value=.75*rt.expoOut(Y(.18,.62,n)),r.uThin.value=it(Y(.2,.7,n)),r.uFlick.value=.85+.15*Math.sin(i*90)*(1-it(Y(.6,1,n))),r.uFade.value=1-it(Y(.55,1.05,n)),n>1.1&&this.star.release()}}update(i,n){this.seamUpdate(i);const r=this.U;r.uT.value=i;const a=this.ctx.show.pixelRatio,o=this.ctx.show.post?.composer?.renderTarget1;o?r.uView.value.set(o.width,o.height):r.uView.value.set(this.ctx.size.w*a,this.ctx.size.h*a);const l=i-this.t0,c=Ru(Y(.15,.9,l));let h=.5+Math.sin(i*.35)*.04*c;const u=this.sweepT<1/0?rt.glide(Y(0,1.1,i-this.sweepT)):0;h=dt(h,-.01,u),r.uSeam.value=c<.01?-1:h,this.bgU.uOn.value=it(Y(.1,.7,l)),this.rows.forEach((f,v)=>{f.u.uScroll.value=i*f.L.sp*(1+u*2)+v*.17,f.u.uOp.value=f.L.op*it(Y(.4+v*.1,1.4+v*.1,l))*(1+u*.6),f.m.position.x=Math.sin(i*.1+v)*.3});for(const[f,v]of[[this.hero,.55],[this.sub,.85]]){const g=Ot((l-v)/.6),m=rt.land(g);f.u.uOp.value=it(g*3),f.u.uIn.value=it(Y(0,.7,g)),f.u.uSplit.value=(1-it(g))*.02+(u>0&&u<1?Math.sin(u*Math.PI)*.01:0);const p=dt(1.6,1,m);f.m.scale.set(p,p,1),f.m.position.z=dt(3,0,m)}const d=this.camera;d.position.set(Math.sin(i*.12)*.8,Math.cos(i*.1)*.35,10-u*.8+(1-c)*2),d.lookAt(0,0,-6)}async leave(){return this.goldString?(await this.goldString.close(this,{dur:1.25}),{string:!0,color:"#e9c48a"}):(await this.ctx.anim(.7,i=>{this.camera.position.z-=i*.2,this.post.exposure=1+i*.25},rt.silk),null)}exit(){this.padStop?.(1),this.padStop=null,this.sound&&this.ctx.audio.fade(this.constructor.id,0,1),this.post.exposure=1,this.el.style.display="none",this.goldString?.release()}resize(i,n){super.resize(i,n),this.tear?.fit(),this.star?.fit()}},_e(t,"id","skit"+(s+1)),_e(t,"title","Skit "+(s+1)),t}const T1=`
attribute vec4 aCell; attribute vec4 aRnd;
uniform float uT, uMode, uD; uniform vec2 uSize, uO;
varying vec2 vUv; varying vec2 vLocal; varying float vP; varying vec4 vR;
mat3 rot(vec3 a, float t){ a = normalize(a); float c = cos(t), s = sin(t), C = 1.0 - c;
  return mat3(c + a.x*a.x*C, a.y*a.x*C + a.z*s, a.z*a.x*C - a.y*s,
              a.x*a.y*C - a.z*s, c + a.y*a.y*C, a.z*a.y*C + a.x*s,
              a.x*a.z*C + a.y*s, a.y*a.z*C - a.x*s, c + a.z*a.z*C); }
void main(){
  vec2 uvC = (aCell.xy + aCell.zw)*0.5;
  vec2 cell = (aCell.zw - aCell.xy)*uSize;
  vUv = mix(aCell.xy, aCell.zw, uv); vLocal = uv; vR = aRnd;
  vec2 c = (uvC - 0.5)*uSize; vec2 o = (uO - 0.5)*uSize;
  float dist = length((uvC - uO)*vec2(uSize.x/uSize.y, 1.0));
  float delay = clamp(dist/1.2, 0.0, 1.0)*0.5 + aRnd.w*0.12;
  float p = clamp((uT*1.12 - delay)/0.5, 0.0, 1.0); vP = p;
  vec3 local = vec3(position.xy*cell*1.004, 0.0);
  vec3 pos;
  if (uMode < 0.5) {                               // explode
    float e = p*p*(3.0 - 2.0*p)*p;
    vec2 dir = normalize(c - o + (aRnd.xy - 0.5)*0.3*uSize.y);
    local = rot(vec3(aRnd.xyz - 0.5), e*(4.0 + aRnd.z*7.0))*local;
    pos = vec3(c + dir*e*uSize.y*(0.6 + aRnd.x), -uD + e*uD*(0.7 + aRnd.y*0.9)) + local;
  } else if (uMode < 1.5) {                        // implode into the origin
    float e = p*p*p;
    float ang = e*(2.6 + aRnd.x*2.0);
    vec2 r = c - o; r = mat2(cos(ang), -sin(ang), sin(ang), cos(ang))*r;
    local = rot(vec3(aRnd.xyz - 0.5), e*6.0)*local*(1.0 - e*0.96);
    pos = vec3(o + r*(1.0 - e), -uD - e*uD*0.35*aRnd.y) + local;
  } else {                                          // peel: flip on the vertical axis, fall back
    float e = p*p*(3.0 - 2.0*p);
    local = rot(vec3(0.0, 1.0, 0.15*(aRnd.x - 0.5)), e*3.14159)*local;
    pos = vec3(c, -uD - e*e*uD*0.5) + local;
  }
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`,E1=`
uniform sampler2D tPrev; uniform float uMode, uT, uHot;
varying vec2 vUv; varying vec2 vLocal; varying float vP; varying vec4 vR;
vec3 neon(float x){ return 0.5 + 0.5*cos(6.2832*(x + vec3(0.0, 0.33, 0.67))); }
void main(){
  vec3 col = texture2D(tPrev, vUv).rgb;
  if (!gl_FrontFacing) col *= 0.18;
  vec2 e = min(vLocal, 1.0 - vLocal); float edge = 1.0 - smoothstep(0.0, 0.08, min(e.x, e.y));
  float lit = smoothstep(0.0, 0.25, vP)*(1.0 - smoothstep(0.75, 1.0, vP));
  col += neon(vR.x*0.6 + vP*0.5 + 0.8)*edge*lit*3.0;
  if (uMode > 0.5 && uMode < 1.5) col = mix(col, vec3(4.0, 3.4, 4.2), smoothstep(0.55, 1.0, vP)*uHot);
  float a = uMode < 0.5 ? 1.0 - smoothstep(0.7, 1.0, vP) : (uMode < 1.5 ? 1.0 - smoothstep(0.92, 1.0, vP) : 1.0 - smoothstep(0.55, 0.95, vP));
  if (a <= 0.003) discard;
  gl_FragColor = vec4(col*a, a);
}`;class ku{constructor(t,{cols:e=40,rows:i=24}={}){this.camera=t,this.cols=e,this.rows=i;const n=e*i,r=new Tu,a=new kt(1,1);a.translate(0,0,0),r.index=a.index,r.attributes.position=a.attributes.position,r.attributes.uv=a.attributes.uv;const o=new Float32Array(n*4),l=new Float32Array(n*4);let c=12345;const h=()=>(c=c*16807%2147483647,c/2147483647);for(let u=0,d=0;u<i;u++)for(let f=0;f<e;f++,d++)o.set([f/e,u/i,(f+1)/e,(u+1)/i],d*4),l.set([h(),h(),h(),h()],d*4);r.setAttribute("aCell",new Kn(o,4)),r.setAttribute("aRnd",new Kn(l,4)),r.instanceCount=n,this.u={tPrev:{value:null},uT:{value:0},uMode:{value:0},uD:{value:4},uSize:{value:new Q(1,1)},uO:{value:new Q(.5,.5)},uHot:{value:1}},this.mat=new Mt({uniforms:this.u,vertexShader:T1,fragmentShader:E1,side:xe,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0,blending:js,blendSrc:Zs,blendDst:xn}),this.mesh=new W(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=999,this.mesh.visible=!1,t.add(this.mesh),this.t=0,this.dur=1.6,this.done=!0,this.copy=null}_copy(t,e){const i=e.image||{},n=i.width||1920,r=i.height||1080;if(!this.copy||this.copy.width!==n||this.copy.height!==r){this.copy?.dispose(),this.copy=new Re(n,r,{type:Be,depthBuffer:!1}),this.cs=new Bi,this.cc=new sn(-1,1,1,-1,0,1),this.cm=new Mt({uniforms:{t:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); }"});const o=new W(new kt(2,2),this.cm);o.frustumCulled=!1,this.cs.add(o)}this.cm.uniforms.t.value=e;const a=t.getRenderTarget();return t.setRenderTarget(this.copy),t.render(this.cs,this.cc),t.setRenderTarget(a),this.copy.texture}start(t,e,{mode:i="explode",origin:n=[.5,.5],dur:r=1.6,hot:a=1}={}){return e?(this.u.tPrev.value=this._copy(t,e),this.u.uMode.value=i==="explode"?0:i==="implode"?1:2,this.u.uO.value.set(n[0],n[1]),this.u.uHot.value=a,this.t=0,this.dur=r,this.done=!1,this.mesh.visible=!0,this.u.uT.value=0,this.fit(),!0):(this.mesh.visible=!1,this.done=!0,!1)}fit(){const t=this.camera,e=4,i=2*e*Math.tan(ti.degToRad(t.fov/2)),n=i*t.aspect;this.u.uD.value=e,this.u.uSize.value.set(n,i)}finish(){this.t=this.dur,this.u.uT.value=1,this.mesh.visible=!1,this.done=!0}update(t){if(this.done)return;this.fit(),this.t+=t;const e=Math.min(1,this.t/this.dur);this.u.uT.value=e,e>=1&&this.finish()}}const A1=typeof location<"u"&&new URLSearchParams(location.search).has("shot"),C1=`
uniform sampler2D tMap; uniform float uOp, uImgAspect, uScreenAspect, uZoom, uDim, uEdge, uT;
varying vec2 vUv;
void main(){
  vec2 uv = vUv - 0.5;
  // cover-fit
  if (uImgAspect > uScreenAspect) uv.x *= uScreenAspect/uImgAspect; else uv.y *= uImgAspect/uScreenAspect;
  uv = uv/uZoom + 0.5;
  vec3 c = texture2D(tMap, uv).rgb*(1.0 - uDim);
  // stage light: a warm pool from the rig above centre stage, the sides and floor a touch darker
  vec2 q = vUv - vec2(0.5, 0.72); float pool = exp(-(q.x*q.x*2.4 + q.y*q.y*2.0));
  c *= mix(0.84, 1.04, pool) * mix(vec3(1.0), vec3(1.04, 1.0, 0.93), pool*0.6);
  // now and then a soft light glides across, as if a lamp moved on the rig
  float s = fract(uT/17.0)*1.9 - 0.45;
  float b = (vUv.x*0.8 + vUv.y*0.35 - s)*5.0;
  c += vec3(1.0, 0.86, 0.66)*exp(-b*b)*0.045;
  vec2 e = min(vUv, 1.0 - vUv); float edge = 1.0 - smoothstep(0.0, 0.006, min(e.x, e.y));
  c += vec3(1.0, 0.95, 0.9)*edge*uEdge;
  gl_FragColor = vec4(c*uOp, uOp);
}`,R1="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }";function ph(s,t){var e;return e=class extends li{constructor(n){super(n),this.post={bloom:0,toneMap:0,vignette:.12,grain:.02,exposure:1,saturation:1},this.camera=new we(40,n.size.aspect,.05,200),this.camera.position.set(0,0,10),this.scene.add(this.camera),this.scene.background=new at(0),this.cards=[],this.cur=0,this.changeT=-99,this.prev=-1,this.active=!1,addEventListener("dragover",r=>{this.active&&r.preventDefault()}),addEventListener("drop",r=>{if(!this.active)return;r.preventDefault(),[...r.dataTransfer?.files||[]].filter(o=>/^image\//.test(o.type)).forEach(o=>this.addImage(URL.createObjectURL(o)).then(()=>{this.steps=Math.max(1,this.cards.length)}))})}async load(){const n=this.ctx.content.backdrops&&this.ctx.content.backdrops[s]||[];for(const r of n)await this.addImage(r).catch(()=>console.warn("backdrop missing",r));this.steps=Math.max(1,this.cards.length),this.cards.length||(this.failed=!0),this.shatter=new ku(this.camera,{cols:24,rows:14}),this.cine=new ir(this.ctx.audio,this.constructor.id,{wet:.25})}addImage(n){return new Promise((r,a)=>{new Ul().load(n,o=>{o.colorSpace=Te,o.anisotropy=8;const l={tMap:{value:o},uOp:{value:0},uImgAspect:{value:o.image.width/o.image.height},uScreenAspect:{value:16/9},uZoom:{value:1},uDim:{value:0},uEdge:{value:0},uT:{value:0}},c=new W(new kt(1,1),new Mt({uniforms:l,vertexShader:R1,fragmentShader:C1,transparent:!0,depthWrite:!1}));c.visible=!1,c.frustumCulled=!1,this.scene.add(c);const h=new bi({color:9077624,transparent:!0,opacity:0,depthWrite:!1});for(const u of[-.3,.3]){const d=new W(new kt(.0025,1.4),h);d.position.set(u,.5+.7,-.001),d.frustumCulled=!1,d.renderOrder=3,c.add(d)}this.cards.push({m:c,u:l,rope:h}),this.failed=!1,r()},void 0,a)})}get sound(){return!A1&&this.ctx.audio.ac.state==="running"}enter(n){this.active=!0,this.el.style.display="",this.ctx.audio.bus(this.constructor.id).gain.value=1,this.cur=0,this.prev=-1,this.changeT=this.time;const r=this.shatter.start(this.ctx.renderer,n&&n.tex,{mode:"peel",origin:[.5,.5],dur:1.5});this.inDelay=r?.35:0,this.sound&&(this.cine.whoosh(0,1.2,-.5,.5,.35),this.cine.pulley?.(this.inDelay,1.1,.28,!1))}setStep(n,r=!1){this.step=n;const a=Ot(n,0,this.cards.length-1);if(r){this.prev=-1,this.cur=a,this.changeT=this.time-5,this.inDelay=0,this.shatter.finish();return}this.prev=this.cur,this.cur=a,this.changeT=this.time,this.inDelay=0,this.sound&&(this.cine.pulley?.(0,1.3,.28,!0),this.cine.pulley?.(.25,1.1,.24,!1),this.cine.impact(1.25,.22))}hurry(){return this.time-this.changeT<1.6?(this.changeT=this.time-3,this.shatter.finish(),!0):!1}update(n,r){this.shatter.update(r);const a=10,o=2*a*Math.tan(ti.degToRad(20)),l=o*this.camera.aspect,c=n-this.changeT,h=Ot((c-this.inDelay-(this.prev>=0?.25:0))/1.6),u=rt.silk(Ot(c/1.3)),d=1-Math.pow(1-h,3);this.cards.forEach((f,v)=>{const g=v===this.cur,m=v===this.prev;if(f.m.visible=g||m&&u<1,f.u.uScreenAspect.value=this.camera.aspect,f.u.uT.value=c,f.m.scale.set(l*1.002,o*1.002,1),g){const p=Math.sin(h*11)*Math.pow(1-h,2);f.m.position.set(0,o*1.12*(1-d)-p*.05,0),f.m.rotation.set(0,0,p*.02),f.u.uOp.value=1,f.u.uEdge.value=0,f.u.uDim.value=(1-h)*.25,f.rope.opacity=.85*(1-it(Y(.85,1,h))),f.u.uZoom.value=1+.04*it(Y(0,30,c)),f.m.renderOrder=2}else m&&(f.m.position.set(0,o*1.15*u,-.02),f.m.rotation.set(0,0,0),f.u.uOp.value=1,f.u.uDim.value=u*.5,f.u.uEdge.value=0,f.rope.opacity=.85*(1-u),f.m.renderOrder=1)}),this.camera.position.set(Math.sin(n*.1)*.05,Math.cos(n*.08)*.03,10),this.camera.lookAt(0,0,0)}async leave(){return await this.ctx.anim(.5,n=>{this.post.exposure=1-n*.15}),null}exit(){this.active=!1,this.post.exposure=1,this.el.style.display="none"}resize(n,r){super.resize(n,r),this.shatter?.fit()}},_e(e,"id","backdrop-"+s),_e(e,"title",t),e}const P1=typeof location<"u"&&new URLSearchParams(location.search).has("shot"),mh="OLD RULES",L1="NEW ROLES",xi=3.2,_i=1.62,Rs=.84,U1=[[-2.95,.9],[0,.9],[2.95,.9],[-2.95,-.55],[0,-.55],[2.95,-.55]],vh=3.02,gh=.42,xh=2.22,ao=.84,D1=1.72,Vr=[0,3,1,4,2,5],I1=2,_h=3.2,yh=1.1,Ps=1.45,oo=1.6,qn=2;function Xe(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function qe(s,t=!0){const e=new wn(s);return e.colorSpace=t?Te:ri,e.anisotropy=8,e}function zu(s,t,e,i,n,r,a=40){for(;i>=a;i-=4){s.font=e(i);const o=t.split(" "),l=[];let c="";for(const h of o){const u=c?c+" "+h:h;s.measureText(u).width<=n||!c?c=u:(l.push(c),c=h)}if(c&&l.push(c),l.length<=r&&l.every(h=>s.measureText(h).width<=n))return{lines:l,size:i}}return s.font=e(a),{lines:[t],size:a}}function gn(s,t,e,i,n,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+i,e,t+i,e+n,r),s.arcTo(t+i,e+n,t,e+n,r),s.arcTo(t,e+n,t,e,r),s.arcTo(t,e,t+i,e,r),s.closePath()}function Bu(s,t,e,i,n,r){s.font='700 64px "Space Mono"',s.textAlign="center",s.textBaseline="middle","letterSpacing"in s&&(s.letterSpacing="6px");const o=s.measureText(t).width-6;s.fillStyle=n,s.fillText(t,e/2+6/2,i),"letterSpacing"in s&&(s.letterSpacing="0px"),s.fillStyle=r,s.fillRect(e/2-o/2-76,i-1.5,48,3),s.fillRect(e/2+o/2+28,i-1.5,48,3)}function F1(s,t,e){const n=Math.round(1024*_i/xi),r=Xe(1024,n),a=r.getContext("2d"),o=a.createRadialGradient(1024*.45,n*.4,40,1024*.5,n*.5,1024*.7);o.addColorStop(0,"#f4ead3"),o.addColorStop(.7,"#e6d3ab"),o.addColorStop(1,"#c9ad7c"),a.fillStyle=o,a.fillRect(0,0,1024,n);for(let d=0;d<1400;d++)a.fillStyle=`rgba(90,60,25,${(e()*.12).toFixed(3)})`,a.fillRect(e()*1024,e()*n,1+e()*2.5,1+e()*2.5);for(let d=0;d<3;d++){const f=e()*1024,v=e()*n,g=40+e()*90,m=a.createRadialGradient(f,v,g*.6,f,v,g);m.addColorStop(0,"rgba(150,105,45,0)"),m.addColorStop(.85,"rgba(150,105,45,0.10)"),m.addColorStop(1,"rgba(150,105,45,0)"),a.fillStyle=m,a.fillRect(0,0,1024,n)}a.strokeStyle="#8a6532",a.lineWidth=6,a.strokeRect(22,22,980,n-44),a.lineWidth=2,a.strokeRect(36,36,952,n-72),Bu(a,`OLD RULE No. ${t}`,1024,92,"#5a3a16","#8a6532");const{lines:l,size:c}=zu(a,s,d=>`900 ${d}px "Playfair Display"`,96,874,2,44),h=c*1.1,u=n*.6-(l.length-1)*h/2;return a.fillStyle="#2a1a0c",l.forEach((d,f)=>a.fillText(d,1024/2,u+f*h)),qe(r)}function N1(s){const e=Math.round(1024*_i/xi),i=Xe(1024,e),n=i.getContext("2d"),r=n.createLinearGradient(0,0,1024,e);r.addColorStop(0,"#141b30"),r.addColorStop(1,"#070a15"),n.fillStyle=r,n.fillRect(0,0,1024,e);const a=n.createRadialGradient(1024*.5,e*1.05,20,1024*.5,e*1.05,1024*.62);a.addColorStop(0,"rgba(159,216,255,0.16)"),a.addColorStop(1,"rgba(159,216,255,0)"),n.fillStyle=a,n.fillRect(0,0,1024,e);const o=n.createLinearGradient(0,0,0,e*.45);o.addColorStop(0,"rgba(255,255,255,0.07)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,1024,e*.45),n.strokeStyle="#9fd8ff",n.lineWidth=3,gn(n,20,20,984,e-40,24),n.stroke(),Bu(n,"NEW ROLE",1024,92,"#cfe9ff","#9fd8ff");const{lines:l,size:c}=zu(n,s.toUpperCase(),d=>`400 ${d}px Anton`,120,894,2,52),h=c*1.08,u=e*.62-(l.length-1)*h/2;return n.fillStyle="#f4f2f4",n.shadowColor="rgba(0,0,0,0.55)",n.shadowBlur=8,l.forEach((d,f)=>n.fillText(d,1024/2,u+f*h)),qe(i)}function O1(s){const i=Xe(640,220),n=i.getContext("2d");n.strokeStyle="#d42a22",n.fillStyle="#d42a22",n.lineWidth=12,gn(n,14,14,612,192,18),n.stroke(),n.lineWidth=4,gn(n,34,34,572,152,10),n.stroke(),n.font="400 124px Anton",n.textAlign="center",n.textBaseline="middle","letterSpacing"in n&&(n.letterSpacing="10px"),n.fillText("OUTDATED",640/2+5,220/2+6),n.globalCompositeOperation="destination-out";for(let r=0;r<900;r++)n.globalAlpha=.3+s()*.7,n.fillRect(s()*640,s()*220,1+s()*5,1+s()*3);return n.globalAlpha=1,n.globalCompositeOperation="source-over",qe(i)}function Sh(s,t){const n=Xe(256,336),r=n.getContext("2d");if(t==="old"){const a=r.createLinearGradient(0,0,0,336);a.addColorStop(0,"#3a2614"),a.addColorStop(1,"#22150a"),r.fillStyle=a,gn(r,6,6,244,324,18),r.fill(),r.strokeStyle="#8a6532",r.lineWidth=4,gn(r,6,6,244,324,18),r.stroke(),r.fillStyle="#efe5cf",r.font='900 230px "Playfair Display"'}else{const a=r.createLinearGradient(0,0,0,336);a.addColorStop(0,"#161d33"),a.addColorStop(1,"#090c18"),r.fillStyle=a,gn(r,6,6,244,324,18),r.fill(),r.strokeStyle="#9fd8ff",r.lineWidth=3,gn(r,6,6,244,324,18),r.stroke(),r.fillStyle="#f4f2f4",r.font="400 250px Anton",r.shadowColor="rgba(0,0,0,0.5)",r.shadowBlur=8}return r.textAlign="center",r.textBaseline="middle",r.fillText(s,256/2,336/2+(t==="old"?12:8)),r.shadowBlur=0,r.fillStyle="rgba(0,0,0,0.55)",r.fillRect(6,336/2-3,244,6),qe(n)}function Mh(s,t="SKIT 2"){const n=Xe(2048,512),r=n.getContext("2d");return r.textAlign="center",r.textBaseline="middle",s==="old"?(r.font='900 360px "Playfair Display"',r.fillStyle="#efe5cf",r.shadowColor="rgba(0,0,0,0.6)",r.shadowBlur=18,r.fillText(t,2048/2,512*.56)):(r.font="400 400px Anton","letterSpacing"in r&&(r.letterSpacing="24px"),r.fillStyle="#f4f2f4",r.shadowColor="rgba(159,216,255,0.5)",r.shadowBlur=22,r.fillText(t,2048/2+12,512*.54)),qe(n)}function Ls(s,t,e=256){const i=Xe(e,e),n=i.getContext("2d"),r=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return r.addColorStop(0,s),r.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.45)")),r.addColorStop(1,t),n.fillStyle=r,n.fillRect(0,0,e,e),qe(i)}function wh(s){const i=Xe(1024,576),n=i.getContext("2d");n.fillStyle=s==="old"?"#0b0907":"#04060e",n.fillRect(0,0,1024,576);const r=(a,o,l,c)=>{const h=n.createRadialGradient(a,o,0,a,o,l);h.addColorStop(0,c),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(0,0,1024,576)};return s==="old"?(r(1024*.5,576*.42,1024*.62,"rgba(92,58,26,0.85)"),r(1024*.5,576*.2,1024*.3,"rgba(140,96,48,0.35)")):(r(1024*.5,576*.95,1024*.7,"rgba(70,62,170,0.42)"),r(1024*.12,576*.2,1024*.45,"rgba(50,90,200,0.32)"),r(1024*.9,576*.25,1024*.42,"rgba(105,72,185,0.28)"),r(1024*.5,576*.4,1024*.4,"rgba(18,24,70,0.6)")),qe(i)}function k1(){const e=Xe(128,512),i=e.getContext("2d"),n=i.createImageData(128,512);for(let r=0;r<512;r++)for(let a=0;a<128;a++){const o=(a-64)/64,l=r/512,c=Math.exp(-o*o*5)*Math.pow(1-l,1.6)*Math.min(1,l*8),h=(r*128+a)*4;n.data[h]=n.data[h+1]=n.data[h+2]=255,n.data[h+3]=Math.round(c*255)}return i.putImageData(n,0,0),qe(e)}function z1(){const t=Xe(128,128),e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(255,255,255,0.35)"),i.addColorStop(.78,"rgba(255,255,255,0.5)"),i.addColorStop(.9,"rgba(255,255,255,0.75)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),qe(t)}function B1(){const e=Xe(1920,1080),i=e.getContext("2d");i.strokeStyle="#ffffff",i.lineWidth=2;const n=56,r=54;for(const[a,o,l,c]of[[n,n,1,1],[1920-n,n,-1,1],[n,1080-n,1,-1],[1920-n,1080-n,-1,-1]])i.beginPath(),i.moveTo(a,o+c*r),i.lineTo(a,o),i.lineTo(a+l*r,o),i.stroke(),i.beginPath(),i.arc(a+l*18,o+c*18,4,0,Math.PI*2),i.stroke();return qe(e)}function H1(){const e=Xe(256,160),i=e.getContext("2d");return i.shadowColor="rgba(0,0,0,1)",i.shadowBlur=26,i.shadowOffsetX=1e3,i.fillStyle="#000",i.fillRect(-956,40,168,80),qe(e)}function G1(s){const e=new Float32Array(4096);for(let r=0;r<e.length;r++)e[r]=s();const i=(r,a)=>e[(a%64+64)%64*64+(r%64+64)%64],n=(r,a)=>{const o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=c*c*(3-2*c),d=h*h*(3-2*h);return dt(dt(i(o,l),i(o+1,l),u),dt(i(o,l+1),i(o+1,l+1),u),d)};return(r,a)=>n(r,a)*.55+n(r*2.3+17,a*2.3+5)*.3+n(r*5.1+3,a*5.1+29)*.15}function V1(s,t,e,i,n,r,a){const o=Xe(s,t),l=o.getContext("2d"),c=l.createImageData(s,t),h=Math.max(...[[0,0],[1,0],[0,1],[1,1]].map(([u,d])=>Math.hypot((u-e)*n,d-i)));for(let u=0;u<t;u++)for(let d=0;d<s;d++){const f=d/s,v=u/t,g=Math.hypot((f-e)*n,v-i)/h,m=r(f*a*n,v*a),p=Ot(.04+g*.8+(m-.5)*.3,.02,.98),w=(u*s+d)*4;c.data[w]=c.data[w+1]=c.data[w+2]=Math.round(p*255),c.data[w+3]=255}return l.putImageData(c,0,0),qe(o,!1)}const Fl=2048,Nl=1144;function W1(s){const t=[];for(let e=0;e<4;e++)for(let i=0;i<7;i++){const n=250+s()*80,r=250+s()*60;t.push({w:n,h:r,x:i*(Fl/7)+(s()-.5)*60+20,y:e*(Nl/4)+(s()-.5)*50+10,rot:(s()-.5)*.06})}return t}function X1(s,t){const e=Fl,i=Nl,n=Xe(e,i),r=n.getContext("2d"),a=r.createRadialGradient(e*.18,i*.3,60,e*.35,i*.5,e*.85);a.addColorStop(0,"#5a3d20"),a.addColorStop(.45,"#2c1d0f"),a.addColorStop(1,"#0d0804"),r.fillStyle=a,r.fillRect(0,0,e,i);const o=u=>`rgba(239,229,207,${u})`,l=["NOTICE","BY ORDER","HOUSEHOLD RULES","EST. 1952","THE WAY THINGS ARE","PUBLIC NOTICE","MIND YOUR MANNERS","RULES OF CONDUCT"];let c=0;for(const{w:u,h:d,x:f,y:v,rot:g}of t){r.save(),r.translate(f+u/2,v+d/2),r.rotate(g),r.fillStyle=`rgba(210,180,130,${(.05+s()*.06).toFixed(3)})`,r.fillRect(-u/2,-d/2,u,d),r.strokeStyle=o(.07),r.lineWidth=2,r.strokeRect(-u/2+10,-d/2+10,u-20,d-20),r.fillStyle=o(.1),r.textAlign="center",r.textBaseline="middle",r.font=`900 ${26+Math.round(s()*14)}px "Playfair Display"`,r.fillText(l[c++%l.length],0,-d/2+46),r.fillRect(-u/2+30,-d/2+72,u-60,2),r.fillStyle=o(.06);for(let m=-d/2+92;m<d/2-24;m+=15){const p=(u-60)*(.55+s()*.45);r.fillRect(-u/2+30,m,p,5)}r.restore()}for(let u=0;u<9e3;u++)r.fillStyle=`rgba(20,12,5,${(s()*.25).toFixed(3)})`,r.fillRect(s()*e,s()*i,1+s()*3,1+s()*3);const h=r.createRadialGradient(e*.5,i*.48,e*.2,e*.5,i*.5,e*.62);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,0.75)"),r.fillStyle=h,r.fillRect(0,0,e,i),qe(n)}function q1(s){const t=Fl,e=Nl,i=Xe(t,e),n=i.getContext("2d"),r=n.createRadialGradient(t*.18,e*.28,60,t*.35,e*.5,t*.85);r.addColorStop(0,"#3f5f82"),r.addColorStop(.45,"#18253d"),r.addColorStop(1,"#060a14"),n.fillStyle=r,n.fillRect(0,0,t,e);for(const{w:o,h:l,x:c,y:h}of s){n.save(),n.translate(c+o/2,h+l/2),n.fillStyle="rgba(159,216,255,0.05)",n.fillRect(-o/2,-l/2,o,l);const u=n.createLinearGradient(-o/2,-l/2,o/2,l/2);u.addColorStop(0,"rgba(255,255,255,0.07)"),u.addColorStop(.4,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(-o/2,-l/2,o,l),n.strokeStyle="rgba(159,216,255,0.32)",n.lineWidth=2,n.strokeRect(-o/2,-l/2,o,l),n.restore()}const a=n.createRadialGradient(t*.5,e*.48,t*.2,t*.5,e*.5,t*.62);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.6)"),n.fillStyle=a,n.fillRect(0,0,t,e),qe(i)}const ke=(s,t={})=>new bi({map:s,transparent:!0,depthWrite:!1,toneMapped:!1,...t});class ul extends li{constructor(t){super(t),this.cfg=t.content.skits[1],this.steps=2,this.post={bloom:.5,bloomThreshold:1,bloomRadius:.55,toneMap:0,exposure:1,vignette:.34,grain:.04,saturation:1.05},this.camera=new we(40,t.size.aspect,.05,200),this.camera.position.set(0,0,10),this.scene.add(this.camera),this.scene.background=new at(723207),this.t0=0,this.sweepT=1/0,this.push=0}async load(){this.vortex=new Nu(this.camera),await Promise.all([document.fonts.load('900 100px "Playfair Display"'),document.fonts.load("400 100px Anton"),document.fonts.load('700 30px "Space Mono"')]);const t=Sn(82),e=this.cfg.pairs.slice(0,6),i=new kt(40,22.5);this.bgOld=new W(i,ke(wh("old"),{transparent:!1})),this.bgNew=new W(i,ke(wh("new"),{opacity:0})),this.bgOld.position.z=-14,this.bgNew.position.z=-13.9,this.bgOld.renderOrder=-20,this.bgNew.renderOrder=-19,this.scene.add(this.bgOld,this.bgNew);const n=G1(t),r=new kt(36,20.1),a=W1(t),o=(()=>{const _=Xe(256,256),E=_.getContext("2d"),D=E.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);D.addColorStop(0,"#000"),D.addColorStop(.55,"#000"),D.addColorStop(1,"#fff"),E.fillStyle="#fff",E.fillRect(0,0,256,256),E.fillStyle=D,E.fillRect(0,0,256,256);const I=qe(_,!1);return I.wrapS=I.wrapT=Si,I.generateMipmaps=!1,I.minFilter=Fe,I.anisotropy=1,I})();this.wall=new W(r,new bi({map:X1(t,a),alphaMap:o,transparent:!0,depthWrite:!1,toneMapped:!1}));const l=(()=>{const _=Xe(256,256),E=_.getContext("2d"),D=E.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return D.addColorStop(0,"rgba(255,255,255,0)"),D.addColorStop(.5,"rgba(255,255,255,0)"),D.addColorStop(.78,"rgba(255,255,255,1)"),D.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=D,E.fillRect(0,0,256,256),qe(_)})();this.wallLight=new W(new kt(1,1),ke(l,{opacity:0,blending:ie})),this.wallLight.position.set(0,-.3,-12.4),this.wallLight.renderOrder=-15,this.wallNow=new W(r,new bi({map:q1(a),toneMapped:!1})),this.wallNow.position.set(0,-.3,-12.62),this.wallNow.renderOrder=-18,this.scene.add(this.wallNow),this.wall.position.set(0,-.3,-12.5),this.wall.renderOrder=-17,this.scene.add(this.wall,this.wallLight);const c=420,h=new Float32Array(c*3);this.dustSeed=new Float32Array(c*3);for(let M=0;M<c;M++)h[M*3]=(t()-.5)*20,h[M*3+1]=(t()-.5)*11,h[M*3+2]=-9+t()*11,this.dustSeed[M*3]=t(),this.dustSeed[M*3+1]=t(),this.dustSeed[M*3+2]=t();this.dustBase=h.slice();const u=new ue;u.setAttribute("position",new se(h,3)),this.dustMat=new el({size:.07,map:Ls("rgba(255,255,255,1)","rgba(255,255,255,0)",64),color:new at(.85,.66,.42),transparent:!0,opacity:0,depthWrite:!1,blending:ie,toneMapped:!1,sizeAttenuation:!0}),this.dust=new nn(u,this.dustMat),this.dust.frustumCulled=!1,this.dust.renderOrder=-5,this.scene.add(this.dust);const d=new kt(6.4,1.6);this.heroOld=new W(d,ke(Mh("old",this.cfg.hero),{opacity:0})),this.heroNew=new W(d,ke(Mh("new",this.cfg.hero),{opacity:0})),this.hero=new be,this.hero.add(this.heroOld,this.heroNew),this.heroNew.position.z=.01,this.hero.position.set(0,vh,0),this.hero.renderOrder=5,this.scene.add(this.hero);const f=.7,v=.08,g=new kt(f,f*336/256);this.tiles=[];const m=mh.length,p=-((m-1)*(f+v))/2;for(let M=0;M<m;M++){const _=mh[M],E=L1[M];if(_===" "){this.tiles.push(null);continue}const D=new be,I=new W(g,ke(Sh(_,"old"),{opacity:0})),k=new W(g,ke(Sh(E,"new"),{opacity:0}));k.rotation.x=Math.PI,D.add(I,k),D.position.set((p+M*(f+v))*ao,xh,.2),D.scale.setScalar(ao),this.scene.add(D),this.tiles.push({grp:D,front:I,back:k,changed:_!==E})}const w=new kt(xi,_i),y=new kt(2.3,2.3*220/640),x=Ls("rgba(255,255,255,1)","rgba(255,255,255,0)",128);this.cards=e.map(([M,_],E)=>{const D=new be,I=F1(M,E+1,t),k=new W(w,ke(I,{opacity:0,depthWrite:!0})),X=new W(w,ke(N1(_),{opacity:0,depthWrite:!0}));X.position.z=-.03,X.renderOrder=1;const B=new W(y,ke(O1(t),{opacity:0}));B.position.set((t()-.5)*.4,(t()-.5)*.2,.02),B.rotation.z=-.2+(t()-.5)*.18,B.renderOrder=3;const K=V1(256,130,(B.position.x+xi/2)/xi,1-(B.position.y+_i/2)/_i,xi/_i,n,3.2),H=new W(w,new bi({map:I,alphaMap:K,alphaTest:1.01,toneMapped:!1})),ot=new W(w,ke(null,{alphaMap:K,alphaTest:1.01,blending:ie,color:new at(2.4,1,.3)}));ot.position.z=-.015,ot.renderOrder=2;const mt=new qa(new Qr({map:x,color:new at(1,.45,.85),transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:ie,toneMapped:!1}));mt.renderOrder=20,D.add(k,X,B,H,ot),this.scene.add(D,mt);const[ct,Ft]=U1[E];return{grp:D,front:k,back:X,stamp:B,flash:mt,burn:H,ember:ot,sx:B.position.x,sy:B.position.y,x:ct,y:Ft,z:-Math.abs(ct)*.14,ry:-ct*.045,from:{rx:-1.3+t()*.4,ry:(t()-.5)*1.2,rz:(t()-.5)*.8},phase:t()*6.28,stampRz:B.rotation.z}});{const _=this.cards.length*46,E=new Float32Array(_*3),D=new Float32Array(_*3);this.sparks=[],this.cards.forEach((k,X)=>{const B=Vr.indexOf(X);for(let K=0;K<46;K++){const H=t()*Math.PI*2,ot=.1+t()*.9,mt=Ot(k.sx+Math.cos(H)*ot*xi*.6,-xi/2,xi/2),ct=Ot(k.sy+Math.sin(H)*ot*_i*.6,-_i/2,_i/2);this.sparks.push({c:k,ox:mt,oy:ct,at:.3+B*.22+.22+ot*yh*.85,life:.8+t()*.8,vy:.5+t()*.9,vx:(t()-.5)*.5,ph:t()*6.28})}});const I=new ue;I.setAttribute("position",new se(E,3)),I.setAttribute("color",new se(D,3)),this.sparkPts=new nn(I,new el({size:.075,map:Ls("rgba(255,255,255,1)","rgba(255,255,255,0)",64),vertexColors:!0,transparent:!0,depthWrite:!1,blending:ie,toneMapped:!1,sizeAttenuation:!0})),this.sparkPts.frustumCulled=!1,this.sparkPts.renderOrder=12,this.scene.add(this.sparkPts)}this.sheen=new W(new kt(4.5,6),ke(Ls("rgba(255,226,170,1)","rgba(255,226,170,0)"),{opacity:0,blending:ie})),this.sheen.position.set(0,.2,.4),this.sheen.renderOrder=8,this.scene.add(this.sheen),this.prev=new W(new kt(1,1),ke(null,{opacity:1,depthTest:!1})),this.prev.renderOrder=900,this.prev.visible=!1,this.prev.frustumCulled=!1,this.camera.add(this.prev),this.star=new qa(new Qr({map:Ls("rgba(255,255,255,1)","rgba(255,255,255,0)",128),color:new at(1,.35,.24),transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:ie,toneMapped:!1})),this.star.renderOrder=950,this.star.visible=!1,this.camera.add(this.star);const P=k1();this.beams=[[-3.2,.16,3.2],[.4,-.05,4.2],[3.6,-.2,3]].map(([M,_,E])=>{const D=new W(new kt(E,16),ke(P,{opacity:0,blending:ie,color:new at(1,.8,.55)}));return D.geometry.translate(0,-8,0),D.position.set(M,7.5,-7),D.rotation.z=_,D.renderOrder=-15,D.userData.rz=_,this.scene.add(D),D});const A=z1();this.bokeh=Array.from({length:4},(M,_)=>{const E=new qa(new Qr({map:A,transparent:!0,opacity:0,depthWrite:!1,blending:ie,toneMapped:!1,color:new at(.9,.65,.4)})),D=.4+t()*.8;return E.scale.set(D,D,1),E.userData={x:(t()-.5)*22,y:2.2+t()*4,z:-11+t()*3,ph:t()*6.28,sp:.04+t()*.06,a:.05+t()*.08,hue:t()},E.renderOrder=-16,this.scene.add(E),E});const C=H1(),R=new kt(xi*1.25,_i*1.4);for(const M of this.cards)M.shadow=new W(R,ke(C,{opacity:0})),M.shadow.renderOrder=-2,this.scene.add(M.shadow);this.rule=new W(new kt(7.4*ao,.018),ke(null,{opacity:0,color:new at(.78,.62,.39)})),this.rule.position.set(0,D1,.2),this.scene.add(this.rule),this.frame=new W(new kt(1,1),ke(B1(),{opacity:0,depthTest:!1,color:new at(.78,.62,.39)})),this.frame.renderOrder=800,this.frame.frustumCulled=!1,this.camera.add(this.frame),this.cine=new ir(this.ctx.audio,"skit2",{wet:.34})}get sound(){return!P1&&this.ctx.audio.ac.state==="running"}enter(t){if(this.el.style.display="",this.hero.visible=!0,this.ctx.audio.bus("skit2").gain.value=1,this.sweepT=1/0,this.push=0,this.post.exposure=1,this.prev.visible=!1,this.star.visible=!1,this.mode=null,t&&t.tex){this.prev.material.map=t.tex,this.prev.material.needsUpdate=!0,this.prev.visible=!0;const e=t.state&&t.state.point;e?(this.mode="star",this.star.visible=!0,this.star.material.color.set(t.state.color||"#ff5a3c").multiplyScalar(3),this.starPt=e):this.mode="fade",this.t0=this.mode==="star"?.55:.35}else this.t0=.05;if(this.sound){this.padStop?.(.3),this.padStop=this.cine.pad([87.3,130.8,174.6,207.7],.025,900),this.mode==="star"&&(this.cine.zing(.05,349,1046,.1),this.cine.whoosh(.3,.6,-.8,.8,.3)),this.cine.impact(this.t0+.45,.5);for(let e=0;e<6;e++)this.cine.tick(this.t0+.1+e*.09,2600+e*120,.05);for(let e=0;e<8;e++)this.cine.tick(this.t0+.95+e*.05,3400,.04)}}setStep(t,e=!1){if(this.step=t,e){this.t0=Math.min(this.t0,this.time-10),this.sweepT=t>=1?this.time-10:1/0,this.endHandoff();return}if(t>=1&&(this.sweepT=this.time,this.sound)){this.cine.riser(0,.5),Vr.forEach((i,n)=>{const r=.3+n*.22;this.cine.impact(r,.35),this.cine.tear(r+.24,.5,.12)}),this.cine.whoosh(Ps,oo,-.6,.6,.3);for(let i=0;i<this.tiles.length;i++)this.tiles[i]&&this.cine.tick(qn+.05+i*.06,this.tiles[i].changed?2200:3e3,.06);this.cine.impact(qn+.6,.5),this.cine.shimmer(_h-.2,174.6,4,.05)}}hurry(){return this.step===0&&this.time-this.t0<I1?(this.t0=this.time-10,this.endHandoff(),!0):this.step>=1&&this.time-this.sweepT<_h?(this.sweepT=this.time-10,!0):!1}endHandoff(){this.prev.visible=!1,this.star.visible=!1,this.mode=null}handoff(t){if(!this.prev.visible&&!this.star.visible)return;const e=this.camera,i=4,n=2*i*Math.tan(ti.degToRad(e.fov/2)),r=n*e.aspect;if(this.prev.position.set(0,0,-i),this.prev.scale.set(r*1.002,n*1.002,1),this.prev.material.opacity=1-it(Y(.15,.6,t)),this.star.visible){const[a,o]=this.starPt,l=it(Y(0,.25,t)),c=rt.expoOut(Y(.22,.55,t)),h=it(Y(.55,.95,t));this.star.position.set((a-.5)*r,(o-.5)*n,-i+.01);const u=dt(.25,.9,l)*(1-c*.85);this.star.scale.set(u+c*r*1.4,u*(1-c)+c*.07,1),this.star.material.opacity=Math.min(1,l*1.5)*(1-h)}t>1&&this.endHandoff()}update(t,e){this.handoff(t);const i=t-this.t0,n=t-this.sweepT,r=Ot((n-Ps)/oo),a=it(r);this.bgNew.material.opacity=it(Y(Ps-.5,Ps,n));{const g=Ot((n-Ps)/oo),m=g<=0?.001:dt(.6,34,rt.silk(g)),p=.5/m,w=this.wall.material.alphaMap;w.repeat.set(36*p,20.1*p),w.offset.set(.5-.5*36*p,.5-.5*20.1*p),this.wall.visible=g<1,this.wall.material.color.setScalar(it(Y(0,.7,i))),this.wallNow.material.color.setScalar(it(Y(0,.7,i))),this.wallLight.scale.set(m*2,m*2,1),this.wallLight.material.opacity=g>0&&g<1?Math.sin(g*Math.PI)*.22:0,this.wallLight.material.color.setRGB(dt(1,.62,g),dt(.78,.85,g),dt(.5,1,g)),this.post.grain=dt(.07,.03,it(g))}this.bgOld.material.color.setScalar(it(Y(0,.7,i))),this.bgNew.material.color.setScalar(1);const o=this.dust.geometry.attributes.position,l=o.array,c=this.dustBase,h=this.dustSeed,u=.12+a*.5;for(let g=0;g<l.length;g+=3){const m=(t*u*(.5+h[g])+h[g+1]*11)%11;l[g]=c[g]+Math.sin(t*.3+h[g+2]*6.28)*.4,l[g+1]=-5.5+m}o.needsUpdate=!0,this.dustMat.opacity=it(Y(.2,1.2,i))*(.55+a*.45),this.dustMat.color.setRGB(dt(.85,.85,a),dt(.66,1.05,a),dt(.42,1.3,a)),this.dustMat.size=.07+a*.03;{const g=Ot((i-.35)/.8),m=rt.land(g),p=dt(1.5,1,m)*(1+Math.sin(Ot((n-qn-.1)/.5)*Math.PI)*.06);this.hero.scale.set(p*gh,p*gh,1),this.hero.position.set(0,vh+Math.sin(t*.7)*.03,dt(3,0,m));const w=it(g*2.5),y=it(Y(qn+.1,qn+.5,n));this.heroOld.material.opacity=w*(1-y),this.heroNew.material.opacity=w*y}this.tiles.forEach((g,m)=>{if(!g)return;const p=Ot((i-.95-m*.05)/.45),w=rt.land(Ot((n-qn-.05-m*.06)/.55));g.grp.rotation.x=-(1-rt.silk(p))*Math.PI*.5-w*Math.PI,g.grp.position.y=xh+Math.sin(t*.7+.4)*.03,g.grp.position.z=.2+Math.sin(Ot(w)*Math.PI)*.35;const y=it(p*2);g.front.material.opacity=y,g.back.material.opacity=y}),this.cards.forEach((g,m)=>{const p=Ot((i-.05-m*.09)/.9),w=rt.land(p),y=rt.silk(p),x=Vr.indexOf(m),P=.3+x*.22,A=P+.22,C=Ot((n-P)/.16),R=Ot((n-A)/yh),M=rt.silk(R)*1.06,_=Math.sin(t*.8+g.phase)*.035,E=Math.sin(R*Math.PI)*.25+it(R)*.08;g.grp.position.set(dt(0,g.x,y),dt(0,g.y,w)+_*y,dt(2.2,g.z,y)+E),g.grp.rotation.set(dt(g.from.rx,0,w)+Math.sin(t*.5+g.phase)*.02,dt(g.from.ry,g.ry,w),dt(g.from.rz,0,w));const D=dt(.25,1,y)*Rs;g.grp.scale.set(D,D,1);const I=it(p*4),k=n>=A;g.front.visible=!k,g.front.material.opacity=I,g.burn.material.alphaTest=k?Math.max(.001,M):1.01,g.back.material.opacity=k?1:0,g.ember.material.alphaTest=k&&R<1?Math.max(.001,M-.06):1.01,g.ember.material.color.setRGB(2.4,1,.3).multiplyScalar(1/Math.max(.15,M)*(1-it(Y(.85,1,R))));const X=rt.land(C);g.stamp.material.opacity=C>0?Math.min(1,C*3)*I*(1-it(Y(.05,.3,R))):0;const B=it(Y(0,.12,R));g.stamp.material.color.setRGB(1+B*1.2,1+B*.4,1+B*.1);const K=dt(2.2,1,X);g.stamp.scale.set(K,K,1),g.stamp.rotation.z=g.stampRz+(1-X)*.25;const H=Ot((n-A)/.5);g.flash.position.set(g.grp.position.x+g.sx*Rs,g.grp.position.y+g.sy*Rs,g.grp.position.z+.3);const ot=dt(.8,3.2,rt.silk(H));g.flash.scale.set(ot,ot*.7,1),g.flash.material.opacity=H>0&&H<1?(1-H)*.7:0,g.flash.material.color.setRGB(2.2,1.1,.45)});{const g=this.sparkPts.geometry.attributes.position,m=this.sparkPts.geometry.attributes.color;this.sparks.forEach((p,w)=>{const y=n-p.at,x=p.c;if(y>0&&y<p.life){const P=1-y/p.life;g.setXYZ(w,x.grp.position.x+p.ox*Rs+p.vx*y+Math.sin(y*5+p.ph)*.05,x.grp.position.y+p.oy*Rs+p.vy*y+.25*y*y,x.grp.position.z+.06),m.setXYZ(w,2.2*P*P,.95*P*P*P,.3*P*P*P)}else m.setXYZ(w,0,0,0)}),g.needsUpdate=!0,m.needsUpdate=!0}const d=it(Y(0,1.2,i));this.beams.forEach((g,m)=>{g.rotation.z=g.userData.rz+Math.sin(t*.17+m*1.7)*.05,g.material.opacity=d*(.13+.03*Math.sin(t*.6+m))*(1+a*.25);const p=m===1?[.82,.9,1]:[.6,.76,1];g.material.color.setRGB(dt(1,p[0],a),dt(.8,p[1],a),dt(.55,p[2],a))}),this.bokeh.forEach(g=>{const m=g.userData;g.position.set(m.x+Math.sin(t*m.sp+m.ph)*1.2,m.y+Math.cos(t*m.sp*.8+m.ph)*.6,m.z),g.material.opacity=d*m.a*(.8+.2*Math.sin(t*.9+m.ph))*(1+a*.6);const p=m.hue<.5?[.6,.82,1]:[.72,.68,1];g.material.color.setRGB(dt(.9,p[0],a),dt(.65,p[1],a),dt(.4,p[2],a))}),this.cards.forEach(g=>{const m=g.grp.position,p=m.z-g.z;g.shadow.position.set(m.x+.06+p*.18,m.y-.16-p*.25,m.z-.3),g.shadow.rotation.set(0,g.ry,g.grp.rotation.z);const w=Math.abs(Math.cos(g.grp.rotation.y-g.ry));g.shadow.scale.set(g.grp.scale.x*Math.max(.12,w)*(1+p*.15),g.grp.scale.y*(1+p*.15),1),g.shadow.material.opacity=g.front.material.opacity*.5*(1-p*.4)});{const g=rt.silk(Ot((i-1.3)/.9));this.rule.scale.x=Math.max(.001,g),this.rule.material.opacity=g*.85,this.rule.material.color.setRGB(dt(.78,.62,a),dt(.62,.85,a),dt(.39,1,a));const m=this.camera,p=3.95,w=2*p*Math.tan(ti.degToRad(m.fov/2));this.frame.position.set(0,0,-p),this.frame.scale.set(w*m.aspect,w,1),this.frame.material.opacity=it(Y(1.4,2.2,i))*.45,this.frame.material.color.setRGB(dt(.78,.62,a),dt(.62,.85,a),dt(.39,1,a))}this.sheen.position.x=Math.sin(t*.45)*4.2,this.sheen.material.opacity=it(Y(1.2,2.2,i))*.22*(1-a);let f=0;for(let g=0;g<Vr.length;g++){const m=n-.3-g*.22;m>0&&m<.3&&(f+=(1-m/.3)*.05)}{const g=i-.75;g>0&&g<.35&&(f+=(1-g/.35)*.04)}const v=this.camera;v.position.set(Math.sin(t*.13)*.35+Math.sin(t*61)*f,Math.cos(t*.11)*.15+Math.cos(t*47)*f,10.4-it(Y(0,.9,i))*.4-a*.25-this.push),v.lookAt(0,.05,0)}async leave(){await this.ctx.anim(.5,i=>{this.push=i*.5,this.post.exposure=1+i*.18},rt.silk),this.sound&&this.cine.whoosh(0,1.1,-.6,.8,.4);const t=[];for(let i=0;i<30;i++){const n=i*2.39996,r=Math.sqrt((i+.5)/30);t.push({x:Math.cos(n)*r*.72,y:Math.sin(n)*r*.5-.05,a:.8})}this._post={...this.post};const e=this.vortex.play(this,{dur:1.2,color:"#e9c48a"});return this.hero.visible=!1,await e,{spots:t}}exit(){this.padStop?.(1),this.padStop=null,this.sound&&this.ctx.audio.fade("skit2",0,1),this._post&&(Object.assign(this.post,this._post),this._post=null),this.vortex.release(),this.hero.visible=!0,this.post.exposure=1,this.push=0,this.endHandoff(),this.el.style.display="none"}}_e(ul,"id","skit2"),_e(ul,"title","Skit 2");const Wr=s=>!isFinite(s)||s<0?"–:––":(s=Math.floor(s),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`),bh="M 36 26 L 36 74 L 78 50 L 78 50 Z M 36 50 L 36 50 L 36 50 L 36 50 Z",Y1="M 32 27 L 32 73 L 45 73 L 45 27 Z M 57 27 L 57 73 L 70 73 L 70 27 Z";let Th=!1;class $1{constructor(t,e,{bus:i,sources:n=[],bpm:r=100,theme:a="band"}={}){this.ctx=t,this.busName=i,this.sources=n,this.bpm=r,this.ok=!1,this.playing=!1,this.level=0,this.low=0,this.mid=0,this.high=0,this.beat=0,this.beatCount=0,this.lastBeat=-9,this.avgLow=0,this.flux=0,this.simT=0,this.sim=!1,this.bars=new Float32Array(96),this.freq=null,this.el=document.createElement("div"),this.el.className=`trk trk-${a} trk-empty`,this.el.innerHTML=`
      <div class="trk-orb">
        <canvas class="trk-spec" width="512" height="512"></canvas>
        <div class="trk-ring"></div><div class="trk-ring trk-ring2"></div>
        <button class="trk-btn" aria-label="Play the track">
          <svg viewBox="0 0 100 100"><defs><linearGradient id="trkg-${a}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffd7ff"/></linearGradient></defs>
            <path class="trk-icon" d="${bh}" fill="url(#trkg-${a})"/></svg>
        </button>
      </div>
      <div class="trk-line">
        <span class="trk-now">0:00</span>
        <div class="trk-bar"><i class="trk-fill"></i><b class="trk-head"></b></div>
        <span class="trk-dur">–:––</span>
      </div>`,e.appendChild(this.el),this.orb=this.el.querySelector(".trk-orb"),this.btn=this.el.querySelector(".trk-btn"),this.icon=this.el.querySelector(".trk-icon"),this.spec=this.el.querySelector(".trk-spec"),this.g=this.spec.getContext("2d"),this.nowEl=this.el.querySelector(".trk-now"),this.durEl=this.el.querySelector(".trk-dur"),this.fill=this.el.querySelector(".trk-fill"),this.head=this.el.querySelector(".trk-head"),this.barEl=this.el.querySelector(".trk-bar");const o=l=>{l.stopPropagation()};for(const l of[this.btn,this.barEl,this.orb])l.addEventListener("pointerdown",o),l.addEventListener("click",o);if(this.btn.addEventListener("click",()=>this.toggle()),this.barEl.addEventListener("pointerdown",l=>this.seekFrom(l)),this.orb.addEventListener("pointermove",l=>{const c=this.orb.getBoundingClientRect(),h=(l.clientX-(c.left+c.width/2))/c.width,u=(l.clientY-(c.top+c.height/2))/c.height;this.orb.style.setProperty("--mx",(h*18).toFixed(1)+"px"),this.orb.style.setProperty("--my",(u*18).toFixed(1)+"px")}),this.orb.addEventListener("pointerleave",()=>{this.orb.style.setProperty("--mx","0px"),this.orb.style.setProperty("--my","0px")}),!Th){Th=!0;let l=0;addEventListener("pointermove",()=>{document.body.classList.add("cursor-on"),clearTimeout(l),l=setTimeout(()=>document.body.classList.remove("cursor-on"),2200)})}this.active=!1,addEventListener("keydown",l=>{this.active&&(l.key==="p"||l.key==="P")&&!l.repeat&&this.toggle()}),addEventListener("dragover",l=>{this.active&&l.preventDefault()}),addEventListener("drop",l=>{if(!this.active)return;l.preventDefault();const c=[...l.dataTransfer?.files||[]].find(h=>/^audio\//.test(h.type)||/\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(h.name));c&&this.useUrl(URL.createObjectURL(c),!0)})}async load(){for(const t of this.sources)if(await this.useUrl(t,!1))return!0;return!1}useUrl(t,e){return new Promise(i=>{const n=new Audio;n.preload="auto",n.crossOrigin="anonymous";const r=o=>{if(n.oncanplay=n.onerror=null,clearTimeout(a),!o){i(!1);return}this.attach(n),e&&this.play(),i(!0)},a=setTimeout(()=>r(!1),8e3);n.oncanplay=()=>r(!0),n.onerror=()=>r(!1),n.src=t})}attach(t){this.audio&&this.audio.pause(),this.audio=t,this.ok=!0,this.el.classList.remove("trk-empty");const e=this.ctx.audio,i=e.routeMedia(t,this.busName);this.an||(this.an=e.ac.createAnalyser(),this.an.fftSize=1024,this.an.smoothingTimeConstant=.72,this.freq=new Uint8Array(this.an.frequencyBinCount)),i.connect(this.an),t.addEventListener("loadedmetadata",()=>{this.durEl.textContent=Wr(t.duration)}),t.addEventListener("ended",()=>this.setPlaying(!1)),isFinite(t.duration)&&(this.durEl.textContent=Wr(t.duration))}setPlaying(t){this.playing=t,this.icon.style.d=`path("${t?Y1:bh}")`,this.el.classList.toggle("trk-on",t),this.btn.setAttribute("aria-label",t?"Pause the track":"Play the track")}press(){this.orb.classList.remove("trk-press"),this.orb.offsetWidth,this.orb.classList.add("trk-press")}async play(){if(this.press(),!this.ok){this.sim=!0,this.setPlaying(!0);return}this.ctx.audio.fade(this.busName,1,.05);try{await this.ctx.audio.unlock(),await this.audio.play(),this.setPlaying(!0)}catch(t){console.warn("track play failed",t)}}pause(){this.press(),this.audio&&this.audio.pause(),this.sim=!1,this.setPlaying(!1)}toggle(){this.playing?this.pause():this.play()}seekFrom(t){if(!this.ok||!isFinite(this.audio.duration))return;const e=this.barEl.getBoundingClientRect();this.audio.currentTime=Math.max(0,Math.min(1,(t.clientX-e.left)/e.width))*this.audio.duration}stop(t=1){if(this.audio&&!this.audio.paused){this.ctx.audio.fade(this.busName,0,t);const e=this.audio;setTimeout(()=>{e.pause()},t*1e3+50)}this.sim=!1,this.setPlaying(!1)}show(t){this.el.classList.toggle("trk-in",t),this.active=t}update(t,e){const i=this.ok&&this.playing&&this.an;let n=0,r=0,a=0;if(i){this.an.getByteFrequencyData(this.freq);const l=this.freq,c=l.length;for(let h=1;h<10;h++)n+=l[h];n/=9*255;for(let h=10;h<90;h++)r+=l[h];r/=80*255;for(let h=90;h<300;h++)a+=l[h];a/=210*255;for(let h=0;h<96;h++){const u=Math.floor(Math.pow(h/96,1.9)*(c*.6))+1,d=Math.max(u+1,Math.floor(Math.pow((h+1)/96,1.9)*(c*.6))+1);let f=0;for(let v=u;v<d;v++)f+=l[v];f/=(d-u)*255,this.bars[h]+=(f-this.bars[h])*.5}}else if(this.playing||this.sim){this.simT+=e;const l=this.simT*this.bpm/60,c=l%1;n=.35+.6*Math.exp(-c*7),r=.3+.35*Math.exp(-((l+1)%2)*6)+.1*Math.sin(t*3),a=.25+.3*Math.exp(-((l+.5)%1)*10);for(let u=0;u<96;u++){const d=u/96,f=(1-d)*n*.9+Math.sin(d*17+t*5)*.08+r*.5*Math.exp(-Math.pow((d-.35)*4,2))+a*.4*d;this.bars[u]+=(Math.max(0,f)-this.bars[u])*.4}}else for(let l=0;l<96;l++)this.bars[l]*=.9;const o=n-this.low;if(this.low=n,this.mid=r,this.high=a,this.avgLow+=(n-this.avgLow)*Math.min(1,e*1.5),this.level+=(n*.5+r*.35+a*.15-this.level)*Math.min(1,e*12),this.beat*=Math.exp(-e*6),(i||this.sim||this.playing)&&o>.06&&n>this.avgLow*1.08&&t-this.lastBeat>.24&&(this.lastBeat=t,this.beat=1,this.beatCount++),this.ok){const l=this.audio.duration,c=this.audio.currentTime,h=isFinite(l)&&l>0?c/l:0;this.fill.style.transform=`scaleX(${h.toFixed(4)})`,this.head.style.left=(h*100).toFixed(3)+"%";const u=Wr(c);u!==this._now&&(this._now=u,this.nowEl.textContent=u)}else if(this.sim){const l=Wr(this.simT);l!==this._now&&(this._now=l,this.nowEl.textContent=l)}this.el.style.setProperty("--lvl",this.level.toFixed(3)),this.el.style.setProperty("--beat",this.beat.toFixed(3)),this.drawSpec(t)}drawSpec(t){const e=this.g,i=512,n=i/2;e.clearRect(0,0,i,i);const r=150,a=this.playing?1:.35;e.lineCap="round";for(let o=0;o<96;o++){const l=this.bars[o]*a,c=o/96*Math.PI*2-Math.PI/2+t*.15,h=6+l*92,u=(300+o*2.2+t*40)%360;e.strokeStyle=`hsla(${u}, 100%, ${62+l*25}%, ${.35+l*.65})`,e.lineWidth=4+l*3;const d=Math.cos(c),f=Math.sin(c);e.beginPath(),e.moveTo(n+d*r,n+f*r),e.lineTo(n+d*(r+h),n+f*(r+h)),e.stroke()}}}const K1=`varying vec3 vN, vV, vW;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,j1=`uniform vec3 uBody, uRimCol; uniform float uRim, uLight, uSpot, uSheen;
varying vec3 vN, vV, vW;
void main(){
  vec3 n = normalize(vN), v = normalize(vV); if (!gl_FrontFacing) n = -n;
  float fr = pow(1.0 - max(dot(n, v), 0.0), 2.4);
  float key = max(dot(n, normalize(vec3(0.15, 1.0, 0.45))), 0.0);
  vec3 h = normalize(normalize(vec3(0.15, 1.0, 0.45)) + v);
  float spec = pow(max(dot(n, h), 0.0), 40.0) * uSheen;
  vec3 col = uBody * (0.18 + uSpot * (0.95 * key + 0.3)) + vec3(1.0, 0.92, 0.85) * spec * uSpot + uRimCol * fr * uRim;
  gl_FragColor = vec4(col * uLight, 1.0);
}`,Z1="uniform vec3 uCol; uniform float uI, uLight; void main(){ gl_FragColor = vec4(uCol * uI * uLight, 1.0); }",J1="void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";class pa{constructor(t){this.U={uRimCol:{value:new at(t)},uRim:{value:1.2},uLight:{value:1},uSpot:{value:0}},this.glows=[],this.group=new be}solid(t,e=.25){return new Mt({vertexShader:K1,fragmentShader:j1,side:xe,uniforms:{uBody:{value:new at(t)},uSheen:{value:e},...this.U}})}glow(t,e=1,i="main"){const n={uCol:{value:new at(t)},uI:{value:e},uLight:this.U.uLight};return this.glows.push({u:n,base:e,tag:i}),new Mt({vertexShader:J1,fragmentShader:Z1,uniforms:n})}pulse(t,e){for(const i of this.glows)i.tag===t&&(i.u.uI.value=i.base*e)}add(t,e=0,i=0,n=0){return t.position.set(e,i,n),this.group.add(t),t}}const Ae=(s,t,e,i=40,n=!1)=>new Qs(s,t,e,i,1,n),ji=(s,t,e=64)=>new Rl(s,t,6,e);function Q1(){const s=new pa("#ff5a3c"),t=s.solid("#5a0f17",.6),e=s.solid("#8a8a92",1.4),i=s.solid("#d8d0c4",.15),n=s.solid("#7a5418",1.3),r=s.glow("#ffd6b0",.9,"hoop"),a=s.glow("#ff4a2e",1,"kick"),o=s.glow("#ff8a5c",0,"skin"),l=new be;s.group.add(l),l.position.set(0,1.05,0);const c=new W(Ae(1.05,1.05,.8,56,!0),t);c.rotation.x=Math.PI/2,l.add(c);const h=new W(new Qi(1,56),i);h.position.z=.4,l.add(h);for(const y of[-.41,.41]){const x=new W(ji(1.05,.035),y>0?r:e);x.position.z=y,l.add(x)}const u=new W(ji(.62,.03),a);u.position.z=.405,l.add(u);const d=new W(ji(.3,.02),a);d.position.z=.405,l.add(d);const f=new W(new Qi(.62,56),o);f.position.z=.402,l.add(f),s.kick=l;for(const y of[-1,1]){const x=new W(Ae(.025,.025,.6,8),e);x.position.set(y*.85,.25,.25),x.rotation.z=y*.5,s.group.add(x)}const v=(y,x,P,A,C,R,M=0)=>{const _=new be;_.position.set(P,A,C),_.rotation.set(R,0,M),_.add(new W(Ae(y,y,x,44,!0),t));const E=new W(new Qi(y*.97,44),i);E.rotation.x=-Math.PI/2,E.position.y=x/2,_.add(E);const D=new W(new Qi(y*.96,44),o);D.rotation.x=-Math.PI/2,D.position.y=x/2+.004,_.add(D);const I=new W(ji(y,.025,48),r);I.rotation.x=Math.PI/2,I.position.y=x/2,_.add(I);const k=new W(ji(y,.02,48),e);return k.rotation.x=Math.PI/2,k.position.y=-x/2,_.add(k),s.group.add(_),_};s.toms=[v(.36,.32,-.48,2.35,.05,.5,.12),v(.4,.34,.5,2.38,.05,.5,-.12)],s.snare=v(.44,.2,1.25,1.62,.55,.28,-.08),s.floorTom=v(.52,.55,-1.45,1.25,.45,.12,.06);const g=(y,x,P)=>{const A=new W(Ae(.022,.022,P,8),e);A.position.set(y,P/2,x),s.group.add(A);for(let C=0;C<3;C++){const R=C*2.094,M=new W(Ae(.018,.018,.55,6),e);M.position.set(y+Math.cos(R)*.2,.18,x+Math.sin(R)*.2),M.rotation.set(Math.sin(R)*.9,0,-Math.cos(R)*.9),s.group.add(M)}};g(1.25,.55,1.5),g(-1.45,.45,1);const m=(y,x,P,A,C,R)=>{g(x,A,P);const M=new be;M.position.set(x,P+.02,A),M.rotation.x=C,M.add(new W(Ae(.035,y,.07,48),n));const _=new W(ji(y,.012,64),s.glow("#ffcf7a",.25,R));return _.rotation.x=Math.PI/2,_.position.y=-.035,M.add(_),s.group.add(M),M};s.hat=m(.42,1.95,1.95,.25,.12,"hat");const p=new W(Ae(.42,.035,.06,48),n);p.position.set(1.95,1.9,.25),p.rotation.x=.12,s.group.add(p),s.crash=m(.66,-1.55,3.05,-.1,.42,"crash"),s.ride=m(.74,1.55,2.85,-.35,.36,"ride");const w=new W(Ae(.34,.34,.14,28),s.solid("#1a1012",.2));return w.position.set(.2,1.15,-1.1),s.group.add(w),s}function t_(s,t,e){const i=new Cl,n=s/2,r=t/2;return i.moveTo(0,-r),i.bezierCurveTo(n*.9,-r,n*1.05,-r*.55,n,-r*.1),i.bezierCurveTo(n*.95,r*.2,n*.7,r*.25,n*.78,r*.55),i.bezierCurveTo(n*.85,r*(e?1.05:.92),n*.55,r*(e?1.15:1),n*.35,r*.62),i.bezierCurveTo(n*.25,r*.45,n*.18,r*.55,n*.16,r*.72),i.lineTo(-n*.16,r*.72),i.bezierCurveTo(-n*.2,r*.5,-n*.3,r*.5,-n*.38,r*.6),i.bezierCurveTo(-n*.55,r*.82,-n*.85,r*.75,-n*.82,r*.45),i.bezierCurveTo(-n*.75,r*.2,-n*.95,r*.1,-n,-r*.15),i.bezierCurveTo(-n*1.05,-r*.6,-n*.9,-r,0,-r),i}function Eh({bass:s=!1,body:t="#7a0c22",rim:e="#3de0ff",strings:i="#e8f6ff",accent:n="#3de0ff"}={}){const r=new pa(e),a=s?1.25:1.15,o=s?1.55:1.45,l=s?2.55:1.95,c=s?4:6,h=new be;r.group.add(h),r.inst=h;const u=r.solid(t,1.2),d=r.solid("#0b0b0e",.5),f=r.solid("#9a9aa4",1.5),v=r.solid("#3a2416",.4),g=new da(t_(a,o,s),{depth:.12,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:24});g.translate(0,0,-.06);const m=new W(g,u);h.add(m);const p=s?[[.12,.05]]:[[.18,.04],[-.12,.04]];for(const[D]of p){const I=new W(new De(s?.36:.3,.1,.05),d);I.position.set(0,D,.1),h.add(I);const k=new W(new De(s?.38:.32,.012,.012),r.glow(n,.8,"pick"));k.position.set(0,D+.056,.125),h.add(k)}const w=new W(new De(.34,.09,.05),f);w.position.set(0,-.42,.1),h.add(w);for(let D=0;D<(s?2:3);D++){const I=new W(Ae(.04,.04,.05,16),f);I.rotation.x=Math.PI/2,I.position.set(.34+D%2*.12,-.38-D*.13,.1),h.add(I)}const y=new W(new De(s?.17:.15,l,.07),v);y.position.set(0,o*.36+l/2,.04),h.add(y);for(let D=1;D<14;D++){const I=o*.36+l*(1-Math.pow(.5,D/12)*1)*.98,k=new W(new De(s?.17:.15,.008,.012),f);k.position.set(0,I,.08),h.add(k)}const x=o*.36+l+.22,P=new W(new De(s?.26:.24,.46,.05),u);P.position.set(0,x,.02),P.rotation.z=.05,h.add(P);for(let D=0;D<c;D++){const I=s?D<2?-1:1:D<3?-1:1,k=s?D%2:D%3,X=new W(Ae(.025,.025,.08,10),f);X.rotation.z=Math.PI/2,X.position.set(I*.16,x-.12+k*.12,.03),h.add(X)}const A=x-.18,C=-.42,R=A-C;r.strings=[];for(let D=0;D<c;D++){const I=(D-(c-1)/2)*(s?.032:.022),k=new W(new De(s?.009:.006,R,.006),r.glow(i,.35,"str"));k.position.set(I,C+R/2,.095),h.add(k),r.strings.push(k)}h.position.set(0,.55+o/2,0),h.rotation.x=-.16;for(const D of[-1,1]){const I=new W(Ae(.02,.02,1,8),f);I.position.set(D*.32,.45,-.05),I.rotation.z=D*.35,r.group.add(I)}const M=new W(Ae(.02,.02,1,8),f);M.position.set(0,.45,-.42),M.rotation.x=-.5,r.group.add(M);const _=new W(new De(.75,.05,.14),d);_.position.set(0,.62,.06),r.group.add(_);const E=new W(Ae(.02,.02,o+l*.35,8),f);return E.position.set(0,.6+(o+l*.35)/2,-.28),E.rotation.x=-.16,r.group.add(E),r}function e_(){const s=new pa("#ffd36a"),t=s.solid("#101014",.8),e=s.solid("#a8a8b0",1.6),i=new W(Ae(.3,.36,.05,32),t);i.position.y=.025,s.group.add(i);const n=new W(Ae(.022,.022,2.35,10),e);n.position.y=1.2,s.group.add(n);const r=new W(Ae(.045,.045,.1,12),t);r.position.y=1.35,s.group.add(r);const a=new be;a.position.set(0,2.38,0),a.rotation.x=.55,s.group.add(a);const o=new W(Ae(.03,.03,.12,10),t);o.position.y=-.06,a.add(o);const l=new W(Ae(.06,.04,.34,20),t);l.position.y=.12,a.add(l);const c=new W(new tr(.1,24,16),s.glow("#ffe2a0",.45,"grille"));c.position.y=.33,c.scale.y=1.15,a.add(c);const h=new W(ji(.085,.012,32),e);h.position.y=.29,h.rotation.x=Math.PI/2,a.add(h);const u=[];for(let f=0;f<=40;f++){const v=f/40;u.push(new U(Math.sin(v*9)*.25*v+v*.6,.02,Math.cos(v*9)*.2*v-v*.4))}const d=new W(new Pl(new pu(u),80,.012,6),t);return s.group.add(d),s.mic=a,s}function Ah(){const s=new pa("#ff7a3c"),t=s.solid("#141216",.3),e=s.solid("#2a2420",.1),i=s.solid("#c9a45a",1.2),n=(l,c,h)=>{const u=new W(new De(1.7,c,.75),t);u.position.y=l,s.group.add(u);const d=new W(new kt(1.52,c-.16),e);d.position.set(0,l,.38),s.group.add(d);for(const[f,v]of h){const g=new W(ji(.3,.018,48),s.glow("#ff7a3c",.35,"cone"));g.position.set(f,l+v,.39),s.group.add(g);const m=new W(new Qi(.11,32),s.glow("#ff5a2c",.18,"cone"));m.position.set(f,l+v,.39),s.group.add(m)}};n(.75,1.5,[[-.38,.33],[.38,.33],[-.38,-.33],[.38,-.33]]),n(2.15,1.2,[[-.38,0],[.38,0]]);const r=new W(new De(1.7,.5,.7),t);r.position.y=3.02,s.group.add(r);const a=new W(new kt(1.5,.2),i);a.position.set(0,3,.355),s.group.add(a);for(let l=0;l<8;l++){const c=new W(Ae(.035,.035,.05,12),s.solid("#0a0a0a",1));c.rotation.x=Math.PI/2,c.position.set(-.6+l*.15,3,.38),s.group.add(c)}const o=new W(new Qi(.03,12),s.glow("#ff3a2a",1.6,"lamp"));return o.position.set(.68,3,.37),s.group.add(o),s}const Ch=typeof location<"u"&&new URLSearchParams(location.search).has("shot"),vi={bloom:.7,bloomThreshold:.8,bloomRadius:.55,saturation:1.08,vignette:.5,grain:.03,exposure:1,toneMap:1},Us=2.5,Rh=10,lo=-7.5,Xr=new U(0,3.7,17.5),co=new U(0,4.4,-3),ho=6,uo="varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",i_=`
uniform sampler2D tL; uniform float uOpacity, uReveal, uSheen, uLine, uBeat, uPad, uX0, uX1;
uniform vec3 uTop, uBot, uLineCol;
varying vec2 vUv;
void main(){
  vec2 s = texture2D(tL, vUv).rg;
  float g = clamp((vUv.y - uPad) / (1.0 - 2.0 * uPad), 0.0, 1.0);
  float mask = 1.0 - smoothstep(uReveal * 1.25 - 0.25, uReveal * 1.25, g);
  float a = max(s.r, s.g) * uOpacity * mask; if (a < 0.003) discard;
  float gx = mix(uX0, uX1, vUv.x);
  vec3 fill = mix(uBot, uTop, smoothstep(0.0, 1.0, g));
  float sd = (gx * 0.85 + g * 0.25 - uSheen) * 6.0; float sheen = exp(-sd * sd);
  vec3 col = fill * s.r * (0.72 + 0.12 * sheen) + uLineCol * s.g * (0.7 * uLine + 0.2 * uBeat);   // under the bloom threshold: crisp
  gl_FragColor = vec4(col, a);
}`,n_=`
uniform vec4 uPool[7]; uniform vec3 uPoolCol[7]; uniform float uLight, uLip, uT, uBeat;
varying vec2 vUv; varying vec3 vW;
void main(){
  vec2 p = vW.xz;
  float board = smoothstep(0.0, 0.04, fract(p.x / 1.2)) * (1.0 - smoothstep(0.96, 1.0, fract(p.x / 1.2)));
  vec3 col = vec3(0.018, 0.014, 0.016) * (0.75 + 0.25 * board);
  for (int i = 0; i < 7; i++) {
    vec2 d = (p - uPool[i].xy) / vec2(uPool[i].z, uPool[i].z * 0.8);
    col += uPoolCol[i] * uPool[i].w * exp(-dot(d, d) * 1.6) * 0.42;
  }
  float stage = 1.0 - smoothstep(3.15, 3.25, p.y);                         // the stage ends at z = 3.2
  float ld = (p.y - 3.2) * 9.0; float lip = exp(-ld * ld) * (1.0 - smoothstep(9.0 * uLip - 0.6, 9.0 * uLip + 0.2, abs(p.x))) * uLip;
  col = col * mix(0.25, 1.0, stage) + vec3(1.0, 0.42, 0.22) * lip * (0.9 + 0.6 * uBeat);
  gl_FragColor = vec4(col * uLight, 1.0);
}`,s_=`
uniform sampler2D tBars; uniform float uOn, uLight, uT, uDrop, uHue;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
vec3 pal(float x){ x = fract(x); return 0.5 + 0.5 * cos(6.2831 * (x + vec3(0.0, 0.33, 0.67))); }
void main(){
  vec2 grid = vec2(96.0, 36.0);
  vec2 c = floor(vUv * grid), f = fract(vUv * grid);
  float dot_ = 1.0 - smoothstep(0.25, 0.42, length(f - 0.5));
  float x = (c.x + 0.5) / grid.x, y = (c.y + 0.5) / grid.y;
  float b = texture2D(tBars, vec2(0.01 + abs(x - 0.5) * 1.8, 0.5)).r;
  float lit = step(y, b * 0.62) * uDrop;
  vec3 ember = vec3(0.9, 0.22, 0.12) * (0.05 + 0.05 * sin(uT * 0.7 + x * 9.0 + y * 4.0)) * (1.0 - smoothstep(0.0, 0.8, y));
  float tw = step(0.985, h(c + floor(uT * 3.0))) * 0.25;
  vec3 hot = mix(vec3(0.91, 0.77, 0.54), vec3(0.62, 0.85, 1.0), smoothstep(0.15, 0.85, y + 0.15 * sin(uHue * 6.2831 + x * 3.0)));
  vec3 col = (ember + hot * lit * (0.09 + 0.1 * y) + vec3(1.0, 0.6, 0.4) * tw * 0.12) * dot_ * uOn;
  col *= (1.0 - smoothstep(0.7, 1.0, vUv.y)) * smoothstep(0.0, 0.05, vUv.y);
  gl_FragColor = vec4(col * uLight, 1.0);
}`,Ph=`uniform float uLen; varying float vH; varying vec3 vN, vV;
void main(){ vH = -position.y / uLen; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,Lh=`uniform vec3 uCol; uniform float uI; varying float vH; varying vec3 vN, vV;
void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float a = f * f * pow(clamp(1.0 - vH, 0.0, 1.0), 1.3) * smoothstep(0.0, 0.05, vH) * uI; gl_FragColor = vec4(uCol * a, 1.0); }`,fo=2400,r_=`
attribute vec4 aSeed; uniform float uT, uPx; uniform vec3 uLamp[6], uDir[6], uCol[6]; uniform float uLen[6], uRad[6];
varying vec3 vC;
void main(){
  vec3 p = aSeed.xyz;
  p.y = mod(p.y + uT * (0.05 + 0.08 * aSeed.w), 14.0);
  p.x += sin(uT * 0.23 + aSeed.w * 40.0) * 0.25; p.z += cos(uT * 0.19 + aSeed.w * 23.0) * 0.2;
  vec3 c = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    vec3 v = p - uLamp[i]; float s = dot(v, uDir[i]);
    float rr = length(v - uDir[i] * s), cr = uRad[i] * clamp(s / uLen[i], 0.0, 1.0);
    float w = (1.0 - smoothstep(cr * 0.55, cr, rr)) * step(0.5, s) * step(s, uLen[i]);
    c += uCol[i] * w;
  }
  vC = c * (0.45 + 0.9 * fract(aSeed.w * 91.7)) * (0.75 + 0.25 * sin(uT * 1.7 + aSeed.w * 60.0));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(uPx * 34.0 / -mv.z, 1.0, 5.0 * uPx);
  gl_Position = projectionMatrix * mv;
}`,a_=`varying vec3 vC;
void main(){ float d = length(gl_PointCoord - 0.5); float a = 1.0 - smoothstep(0.1, 0.5, d); gl_FragColor = vec4(vC * a, 1.0); }`,Ki=[{key:"drums",label:"Drums",at:0,pos:[0,.7,-4.6],rotY:0,spot:"#ffe6cc",drop:"#e9c48a",r:2.8,aim:1.6},{key:"guitar",label:"Guitar",at:.45,pos:[-5.6,0,-.4],rotY:.42,spot:"#e6f4ff",drop:"#9fd8ff",r:1.6,aim:1.4},{key:"bass",label:"Bass",at:.9,pos:[5.6,0,-.4],rotY:-.42,spot:"#f6e6ff",drop:"#9fd8ff",r:1.6,aim:1.6},{key:"ampL",label:null,at:1.3,pos:[-4.4,0,-4.2],rotY:.18,spot:"#ffd9b8",drop:"#e9c48a",r:1.3,aim:1.6},{key:"ampR",label:null,at:1.3,pos:[4.4,0,-4.2],rotY:-.18,spot:"#ffd9b8",drop:"#e9c48a",r:1.3,aim:1.6},{key:"vocals",label:"Vocals",at:1.75,pos:[0,0,1.4],rotY:0,spot:"#fff2d6",drop:"#e9c48a",r:1.4,aim:1.4}],qr=1.15,o_=.18;class dl extends li{constructor(t){super(t),this.steps=2,this.post={...vi},this.camera=new we(40,t.size.aspect,.1,300),this.camera.position.copy(Xr),this.scene.add(this.camera),this.scene.background=new at(197124),this.scene.fog=new Tl(197124,.012),this.dropT=1/0,this.leaving=!1,this.out=0,this.hue=0,this.kick=0,this.punch=0,this._v=new U,this._q=new ps,this._up=new U(0,-1,0)}async load(){const t=this.scene,e=this.ctx.content.band||{};this.barData=new Uint8Array(96*4),this.barTex=new hg(this.barData,96,1,oi),this.barTex.magFilter=this.barTex.minFilter=Fe,this.barTex.needsUpdate=!0,this.floorU={uPool:{value:Ki.map(()=>new Qt(0,0,1,0))},uPoolCol:{value:Ki.map(()=>new at)},uLight:{value:1},uLip:{value:0},uT:{value:0},uBeat:{value:0}},this.floorU.uPool.value.push(new Qt(0,0,1,0)),this.floorU.uPoolCol.value.push(new at);const i=new W(new kt(80,60),new Mt({uniforms:this.floorU,vertexShader:uo,fragmentShader:n_}));i.rotation.x=-Math.PI/2,t.add(i);const n=new bi({color:722953}),r=new W(new De(6.4,.7,3.6),n);r.position.set(0,.35,-4.8),t.add(r),this.riserEdgeU={uCol:{value:new at("#ff5a32")},uI:{value:0}};const a=new Mt({uniforms:this.riserEdgeU,vertexShader:"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uCol; uniform float uI; void main(){ gl_FragColor = vec4(uCol * uI, 1.0); }"}),o=new W(new De(6.4,.035,.035),a);o.position.set(0,.7,-3),t.add(o),this.wallU={tBars:{value:this.barTex},uOn:{value:0},uLight:{value:1},uT:{value:0},uDrop:{value:0},uHue:{value:0}};const l=new W(new kt(36,13.5),new Mt({uniforms:this.wallU,vertexShader:uo,fragmentShader:s_}));l.position.set(0,6.75,-10),t.add(l);const c={drums:()=>Q1(),vocals:()=>e_(),ampL:()=>Ah(),ampR:()=>Ah(),guitar:()=>Eh({body:"#8c0f24",rim:"#36d6ff",accent:"#36d6ff"}),bass:()=>Eh({bass:!0,body:"#1b2a6e",rim:"#d06cff",accent:"#d06cff",strings:"#f3e6ff"})};this.rig=Ki.map(v=>{const g=c[v.key](),m=new be;m.add(g.group),m.position.set(...v.pos),m.rotation.y=v.rotY,t.add(m);const p=new U(v.pos[0]*.8,17,v.pos[2]+3.5),w=new U(v.pos[0],v.pos[1]+v.aim*.2,v.pos[2]),y=p.distanceTo(w)+1.5,x=new Xs(v.r,y,40,1,!0);x.translate(0,-y/2,0);const P={uCol:{value:new at(v.spot)},uI:{value:0},uLen:{value:y}},A=new W(x,new Mt({uniforms:P,vertexShader:Ph,fragmentShader:Lh,transparent:!0,blending:ie,depthWrite:!1,side:xe}));return A.position.copy(p),A.quaternion.setFromUnitVectors(this._up,w.clone().sub(p).normalize()),A.frustumCulled=!1,t.add(A),{...v,kit:g,holder:m,beam:A,beamU:P,spotCol:new at(v.spot),dropCol:new at(v.drop),on:0,landed:!1,lit:!1,wob:0}}),this.byKey=Object.fromEntries(this.rig.map(v=>[v.key,v]));const h=new Float32Array(fo*4);for(let v=0;v<fo;v++)h.set([(Math.random()-.5)*18,Math.random()*14,-6.5+Math.random()*10,Math.random()],v*4);const u=new ue;u.setAttribute("position",new se(new Float32Array(fo*3),3)),u.setAttribute("aSeed",new se(h,4));const d=()=>new U;this.moteU={uT:{value:0},uPx:{value:1},uLamp:{value:Ki.map(d)},uDir:{value:Ki.map(d)},uCol:{value:Ki.map(d)},uLen:{value:Ki.map(()=>1)},uRad:{value:Ki.map(()=>1)}},this.motes=new nn(u,new Mt({uniforms:this.moteU,vertexShader:r_,fragmentShader:a_,transparent:!0,blending:ie,depthWrite:!1})),this.motes.frustumCulled=!1,this.motes.renderOrder=4,t.add(this.motes),this.sweeps=[];for(let v=0;v<ho;v++){const m=new Xs(1.6,34,32,1,!0);m.translate(0,-34/2,0);const p={uCol:{value:new at},uI:{value:0},uLen:{value:34}},w=new W(m,new Mt({uniforms:p,vertexShader:Ph,fragmentShader:Lh,transparent:!0,blending:ie,depthWrite:!1,side:xe}));w.position.set((v-(ho-1)/2)*5.4,13.8,-9.5),w.rotation.order="YXZ",w.frustumCulled=!1,t.add(w),this.sweeps.push({m:w,u:p,ph:v*1.1})}await document.fonts.load("400 200px Anton"),this.word=new be,t.add(this.word);const f=(Array.isArray(e.hero)?e.hero.join(" "):e.hero)||"THE BAND";this.letters=[...f.toUpperCase()].map(v=>v.trim()?this.makeLetter(v):{space:!0,w:Us*.32,home:new U}),this.layout(),this.kicker=document.createElement("div"),this.kicker.className="bd-kicker",this.kicker.textContent=e.kicker||"Class 8I presents",this.el.appendChild(this.kicker);for(const v of this.rig){if(!v.label)continue;const g=e.labels&&e.labels[v.key]||v.label;v.labEl=document.createElement("div"),v.labEl.className="bd-lab",v.labEl.innerHTML="<i></i><span></span>",v.labEl.querySelector("span").textContent=g,this.el.appendChild(v.labEl)}this.shatter=new ku(this.camera),this.vortex=new Nu(this.camera),this.goldString=new Ou(this.camera),this.cine=new ir(this.ctx.audio,"band-fx",{wet:.36}),this.deck=new $1(this.ctx,this.el,{bus:"band",sources:e.track||["media/band/track.mp3"],bpm:e.bpm||101,theme:"band"}),Ch||await this.deck.load()}makeLetter(t){const n=document.createElement("canvas"),r=n.getContext("2d");r.font="400 520px Anton";const a=r.measureText(t),o=a.actualBoundingBoxAscent,l=a.actualBoundingBoxDescent;n.width=Math.ceil(a.actualBoundingBoxLeft+a.actualBoundingBoxRight)+50*2,n.height=Math.ceil(o+l)+50*2,r.fillStyle="#000",r.fillRect(0,0,n.width,n.height),r.font="400 520px Anton",r.textBaseline="alphabetic",r.globalCompositeOperation="lighter",r.fillStyle="#f00",r.fillText(t,50+a.actualBoundingBoxLeft,50+o),r.strokeStyle="#0f0",r.lineWidth=8,r.lineJoin="round",r.strokeText(t,50+a.actualBoundingBoxLeft,50+o);const c=new wn(n);c.anisotropy=4;const h={tL:{value:c},uOpacity:{value:0},uReveal:{value:0},uSheen:{value:-1},uLine:{value:.9},uBeat:{value:0},uPad:{value:50/n.height},uX0:{value:0},uX1:{value:1},uTop:{value:new at(.95,.88,.76)},uBot:{value:new at(.78,.2,.12)},uLineCol:{value:new at(1,.55,.3)}},u=new W(new kt(1,1),new Mt({uniforms:h,vertexShader:uo,fragmentShader:i_,transparent:!0,depthWrite:!1}));u.renderOrder=5;const d=Us*n.height/(o+l);return u.scale.set(d*n.width/n.height,d,1),this.word.add(u),{mesh:u,u:h,w:Us*(n.width-50*2)/(o+l),home:new U}}layout(){const t=Us*.08,e=this.letters.reduce((l,c)=>l+c.w,0)+t*(this.letters.length-1),n=2*(this.camera.position.z-lo)*Math.tan(ti.degToRad(this.camera.fov/2))*this.camera.aspect,r=Math.min(1,n*.8/e);this.word.scale.setScalar(r);let a=-e/2;for(const l of this.letters)l.home.set(a+l.w/2,0,0),a+=l.w+t,l.u&&(l.u.uX0.value=(l.home.x-l.w/2+e/2)/e,l.u.uX1.value=(l.home.x+l.w/2+e/2)/e);this.word.position.set(0,Rh,lo),this.titleK=r;const o=Ot((this.camera.aspect-1.33)/.45);for(const l of this.rig||[])l.x=l.pos[0],(l.key==="guitar"||l.key==="bass")&&(l.x=Math.sign(l.pos[0])*dt(4.25,5.6,o)),l.holder.position.x=l.x,l.beam.position.x=l.pos[0]*.8+(l.x-l.pos[0])}get sound(){return!Ch&&this.ctx.audio.ac.state==="running"}enter(t){this.el.style.display="",this.el.classList.remove("bd-out","bd-kick"),this.leaving=!1,this.out=0,this.dropT=1/0,this.kick=0,this.punch=0,this.beatSeen=this.deck.beatCount,this.hue=0,this.ctx.audio.bus("band-fx").gain.value=1,this.vortex.release(),this.goldString.release();const e=!!(t&&t.tex&&t.state&&t.state.string)&&this.goldString.open(this.ctx.renderer,t.tex),i=!e&&this.shatter.start(this.ctx.renderer,t&&t.tex,{mode:"explode",origin:[.5,.45],dur:1.2});this.t0=e?1:i?.5:.15,this.gearT=this.t0+.9;for(const n of this.rig)n.landed=!1,n.lit=!1,n.on=0,n.wob=0,n.labEl?.classList.remove("on");Object.assign(this.post,vi,{toneMap:i?0:1,vignette:i?0:vi.vignette,grain:i?0:vi.grain}),this.deck.show(!1),this.deckShown=!1,this.kicker.classList.remove("on"),this.sound&&(this.cine.whoosh(0,1,.8,-.6,.35),this.padStop?.(.3),this.padStop=this.cine.pad([82.4,123.5,164.8,196],.03,800)),this.sound&&!this.deck.playing&&this.deck.play()}setStep(t,e=!1){if(this.step=t,e){this.settle(),t>=1&&(this.dropT=this.time-4);return}t>=1&&this.drop()}settle(){this.shatter.finish(),this.goldString.release(),Object.assign(this.post,vi);const t=this.time-8;this.t0=Math.min(this.t0,t),this.gearT=Math.min(this.gearT,t+.9);for(const e of this.rig)e.landed=!0,e.lit=!0;this.deckShown=!0,this.deck.show(!0)}hurry(){return this.step===0&&this.time<this.gearT+1.75+qr?(this.settle(),!0):!1}drop(){this.time<this.gearT+1.75+qr&&this.settle(),this.dropT=this.time,this.punch=1,this.sound&&(this.cine.impact(0,1.2),this.padStop?.(1.5),this.padStop=null),this.deck.playing||this.deck.play()}update(t,e){this.shatter.update(e),this.goldString.update(e);const i=this.deck;i.update(t,e);const n=i.playing?0:1;for(let p=0;p<96;p++)this.barData[p*4]=Math.min(255,(i.bars[p]+n*(.08+.04*Math.sin(t*1.1+p*.3)))*255);this.barTex.needsUpdate=!0,i.beatCount!==this.beatSeen&&(this.beatSeen=i.beatCount,i.playing&&!this.leaving&&(this.kick=1,this.onBeat(i.beatCount))),this.kick*=Math.exp(-e*7),this.punch*=Math.exp(-e*2.5);const r=this.dropT<1/0?it((t-this.dropT)/.8):0,a=r*(i.playing?1:.4);this.hue+=e*(.01+.03*i.level);const o=1-this.out;if(this.post.toneMap<1&&t<1.3){const p=it(t/1.3);this.post.toneMap=p,this.post.vignette=vi.vignette*p,this.post.grain=vi.grain*p}else this.post.toneMap<1&&Object.assign(this.post,vi);this.post.bloom=vi.bloom+.06*this.kick*a+.1*this.punch;const l=it((t-this.t0)/1.8)*o,c=this.wallU;c.uT.value=t,c.uOn.value=l,c.uDrop.value=a,c.uHue.value=this.hue,c.uLight.value=1;const h=this.floorU;h.uT.value=t,h.uLight.value=1,h.uBeat.value=this.kick*a,h.uLip.value=rt.silk((t-this.t0-.2)/1.6)*o,this.riserEdgeU.uI.value=(.25+.9*it((t-this.gearT+.1)/.5))*o*(1+.8*this.kick*a),this.letters.length;let u=0;for(const p of this.letters){if(p.space){u++;continue}const w=this.t0+u*.075,y=Ot((t-w)/1),x=rt.glide(y),P=rt.silk(y),A=p.mesh,C=i.playing?Math.pow(Math.max(0,Math.sin((t*(i.bpm||101)/60-u*.1)*Math.PI)),8)*.12*a:0;A.position.set(p.home.x,dt(-1.6,0,P)+C-this.out*(2+u*.15),dt(1.2,0,x));const R=p.u;R.uOpacity.value=it(y*2.5)*o,R.uReveal.value=P,R.uSheen.value=dt(-.4,1.5,Ot((t-this.t0-1)/1.6))+(r>0?(t-this.dropT)*.4%2.2-.35:0)*(t>this.t0+2.6?1:0),R.uLine.value=.6+.4*a,R.uBeat.value=this.kick*a,u++}for(const p of this.rig){const w=this.gearT+p.at;!p.lit&&t>=w&&(p.lit=!0,this.sound&&!this.leaving&&(this.cine.tick(0,140+p.at*60,.1),this.cine.impact(0,.3)));const y=it((t-w)/.25),x=rt.glide((t-w-o_)/qr);!p.landed&&x>=1&&(p.landed=!0),p.holder.position.y=p.pos[1]-5.2*(1-x),p.labEl?.classList.toggle("on",x>.85&&!this.leaving);const P=p.beamU;P.uCol.value.copy(p.spotCol).lerp(p.dropCol,a*.8);const A=p.key==="drums"?1:1-.4*a;P.uI.value=y*o*(.26+.12*a+.22*this.kick*a)*A;const C=p.kit;C.U.uSpot.value=y*o*(.9+.3*this.kick*a),C.U.uLight.value=o*it((t-w)/.35),C.U.uRim.value=1+.8*a+.6*this.kick*a;const R=this.rig.indexOf(p);h.uPool.value[R].set(p.x,p.pos[2]+.4,p.r*1.5,y*o*(.9+.5*this.kick*a)),h.uPoolCol.value[R].copy(P.uCol.value)}this.animateGear(t,e,a);const d=this.moteU;d.uT.value=t,d.uPx.value=this.ctx.renderer.getPixelRatio()*this.ctx.size.h/1080,this.rig.forEach((p,w)=>{d.uLamp.value[w].copy(p.beam.position),d.uDir.value[w].set(0,-1,0).applyQuaternion(p.beam.quaternion),d.uLen.value[w]=p.beamU.uLen.value,d.uRad.value[w]=p.r;const y=p.beamU.uCol.value,x=p.beamU.uI.value*1.2;d.uCol.value[w].set(y.r*x,y.g*x,y.b*x)}),this.sweeps.forEach((p,w)=>{const y=Math.sin(t*.9+p.ph)*.55;p.m.rotation.set(-.55-Math.sin(t*.6+p.ph)*.18,0,y+(w-(ho-1)/2)*.06),p.u.uI.value=a*o*(.07+.1*this.kick*((w+this.beatSeen)%2)),p.u.uCol.value.set(w%2?"#9fd8ff":"#e9c48a")});const f=this.camera;f.updateMatrixWorld(),this.kicker.classList.toggle("on",t>this.t0+.25&&!this.leaving),this.placeDom(this.kicker,0,Rh+Us*.5*this.titleK+.95,lo);for(const p of this.rig)p.labEl&&(p.key==="drums"?this.placeDom(p.labEl,p.x,4.75,p.pos[2]):this.placeDom(p.labEl,p.x,.02,p.pos[2]+.85));this.el.classList.toggle("bd-live",a>.5),t>this.gearT+1.75+qr+.2&&!this.deckShown&&!this.leaving&&(this.deckShown=!0,this.deck.show(!0));const v=Math.sin(t*.09)*.05,g=1-rt.glide((t-this.t0)/3.2);f.position.set(Math.sin(v)*Xr.z,Xr.y+Math.sin(t*.21)*.12+g*.6,Math.cos(v)*Xr.z+g*2.5-this.punch*1.2-r*.6),f.lookAt(co.x,co.y+g*.3,co.z);const m=40-.8*this.kick*a;Math.abs(f.fov-m)>.001&&(f.fov=m,f.updateProjectionMatrix())}onBeat(t){const e=this.byKey.drums;t%4===0&&(this.byKey.drums.kit.crashWob=1),e.kit.rideWob=.5,t%2===1&&(e.kit.hatWob=.6)}animateGear(t,e,i){const n=this.deck,r=this.kick*i,a=this.byKey.drums.kit;a.pulse("kick",1+1.4*r),a.pulse("skin",.25*i*(n.mid+.6*r)),a.pulse("hoop",.9+.8*r),a.kick.scale.setScalar(1+.025*r);for(const l of["crashWob","rideWob","hatWob"])a[l]=(a[l]||0)*Math.exp(-e*3.2);a.crash.rotation.set(.42+Math.sin(t*17)*.12*a.crashWob,0,Math.sin(t*13)*.1*a.crashWob),a.ride.rotation.set(.36+Math.sin(t*15)*.06*a.rideWob,0,0),a.hat.position.y=1.97+.05*a.hatWob,a.pulse("crash",.25+1.6*a.crashWob*i),a.pulse("ride",.25+1*a.rideWob*i),a.pulse("hat",.25+1*a.hatWob*i);const o=n.playing?Math.sin(t*(n.bpm||101)/60*Math.PI):0;for(const[l,c,h]of[["guitar",n.mid,3.2],["bass",n.low,2.6]]){const u=this.byKey[l].kit;u.pulse("str",1+h*c*i+.3*Math.sin(t*40)*i*c),u.pulse("pick",.8+1.2*c*i),u.inst.rotation.z=o*.015*i*(l==="bass"?-1:1)}for(const l of["ampL","ampR"])this.byKey[l].kit.pulse("cone",1+3*(n.low*i+r*.6));this.byKey.vocals.kit.pulse("grille",1+2.4*n.mid*i)}placeDom(t,e,i,n){this._v.set(e,i,n).project(this.camera),t.style.transform=`translate(-50%, -50%) translate(${((this._v.x+1)/2*100).toFixed(2)}vw, ${((1-this._v.y)/2*100).toFixed(2)}vh)`}async leave(){return this.leaving=!0,this.deck.show(!1),this.deckShown=!1,this.el.classList.add("bd-out"),this.deck.stop(1.2),this.sound&&(this.cine.whoosh(0,1.1,-.6,.8,.35),this.padStop?.(.8),this.padStop=null),await this.vortex.play(this,{dur:1.2,color:"#e9c48a"}),{point:[.5,.5],color:"#e9c48a"}}exit(){this.goldString.release(),this.deck.stop(.6),this.deck.show(!1),this.deckShown=!1,this.padStop?.(.6),this.padStop=null,this.sound&&this.ctx.audio.fade("band-fx",0,.8),this.el.style.display="none",this.leaving=!1,this.out=0,this.vortex.release(),Object.assign(this.post,vi),this.camera.fov=40,this.camera.updateProjectionMatrix()}resize(t,e){super.resize(t,e),this.letters&&this.layout(),this.shatter?.fit()}}_e(dl,"id","band"),_e(dl,"title","The Band");const Zi=640,l_=30,c_=1;function h_(s,t,e,i){const n=t*4,r=s.base[n],a=s.base[n+1],o=s.base[n+2],l=s.base[n+3],c=s.motion[n],h=s.motion[n+1],u=s.hero[n+3]>.5;let d;u?d=s.hero[n+1]+e*c:d=l+(e*c+h*o)%o;const f=Math.sin(e*.37+h*17)*.18+Math.sin(e*.13+h*5)*.25,v=u?s.hero[n]+f*.5:r+f,g=u?s.hero[n+2]:a;return i.set(v,d,g)}const u_=`
uniform float uTime, uFlip, uGather, uFade, uSize, uPx, uHeroIn, uBoxZ;
uniform vec4 uBox;   // screen box (NDC x0, y0, x1, y1) of the words; lanterns nearer than uBoxZ stay out of it
attribute vec4 aBase;    // bx, bz, H, yb
attribute vec4 aMotion;  // speed, phase, size, delay
attribute vec4 aHero;    // x, y, z, isHero
attribute vec4 aTarget;  // x, y, z, chosen
varying vec2 vUv; varying float vA; varying float vWarm; varying float vFlick; varying float vDist; varying float vGrow;
vec3 lanternPos(){
  float sp = aMotion.x, ph = aMotion.y;
  float H = aBase.z;
  float local = mod(uTime*sp + ph*H, H);
  float y = aHero.w > 0.5 ? aHero.y + uTime*sp : aBase.w + local;
  float sw = sin(uTime*0.37 + ph*17.0)*0.18 + sin(uTime*0.13 + ph*5.0)*0.25;
  float x = aHero.w > 0.5 ? aHero.x + sw*0.5 : aBase.x + sw;
  float z = aHero.w > 0.5 ? aHero.z : aBase.y;
  // lit near the water, fade out high in the sky (normal lanterns only)
  vGrow = aHero.w > 0.5 ? uHeroIn : 1.0;
  vA = aHero.w > 0.5 ? 1.0 : smoothstep(0.0, 0.9, local) * smoothstep(H, H*0.72, local) * smoothstep(aMotion.w, aMotion.w + 1.4, uTime);
  return vec3(x, y, z);
}
`,d_=`
${u_}
void main(){
  vec3 p = lanternPos();
  float g = uGather * aTarget.w;
  float gs = smoothstep(0.0, 1.0, clamp((uGather - fract(aMotion.y*7.0)*0.25) / 0.75, 0.0, 1.0)) * aTarget.w;
  p = mix(p, aTarget.xyz, gs);
  vA *= mix(1.0 - smoothstep(0.0, 0.6, uGather), 1.0, aTarget.w);
  vA *= 1.0 - uFade;
  vWarm = fract(aMotion.y * 13.7);
  vFlick = 0.9 + 0.1*sin(uTime*7.0 + aMotion.y*20.0)*sin(uTime*3.1 + aMotion.y*5.0);
  // about 40% fewer lanterns, thinned most in the middle of the frame so the words sit in calm dark
  float nx = abs(aBase.x) / (-aBase.y * 0.775 + 2.5);
  float drop = mix(0.62, 0.2, smoothstep(0.08, 0.7, nx));
  if (aHero.w < 0.5) vA *= mix(step(drop, fract(aMotion.y * 91.7 + aMotion.z * 13.1)), 1.0, gs);
  float sz = uSize * aMotion.z * mix(1.0, 0.42, gs) * mix(0.3, 1.0, vGrow);
  vec3 wp = p;
  if (uFlip < 0.0) {
    wp.y = -p.y;
    vA *= 0.42 * exp(-p.y*0.09) * (1.0 - uGather);
    wp.x += sin(uTime*1.3 + p.y*3.0 + aMotion.y*9.0) * 0.03 * (1.0 + p.y*0.2);
  }
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  vDist = -mv.z;
  // the words stay clear: a lantern in front of them fades while it crosses their box
  if (uFlip > 0.0 && vDist < uBoxZ) {
    vec4 cp = projectionMatrix * mv; vec2 nd = cp.xy / max(cp.w, 1e-4);
    float inb = smoothstep(uBox.x - 0.14, uBox.x - 0.02, nd.x) * smoothstep(uBox.z + 0.14, uBox.z + 0.02, nd.x)
              * smoothstep(uBox.y - 0.16, uBox.y - 0.03, nd.y) * smoothstep(uBox.w + 0.16, uBox.w + 0.03, nd.y);
    vA *= 1.0 - inb * (1.0 - uGather);
  }
  // keep far lanterns at least ~1.6 px, so the far sky is full of points rather than nothing
  float minW = 1.6 * (-mv.z) * 2.0 * 0.364 / (1080.0 * uPx) * 2.2;
  float w = max(sz, minW);
  vec2 q = position.xy;  // -1..1
  vUv = q;
  float stretch = uFlip < 0.0 ? 1.9 : 1.0;
  mv.xy += vec2(q.x * w * 0.62, q.y * w * 0.9 * stretch);
  gl_Position = projectionMatrix * mv;
}
`,f_=`
uniform float uTime, uFlip;
varying vec2 vUv; varying float vA; varying float vWarm; varying float vFlick; varying float vDist; varying float vGrow;
void main(){
  vec2 u = vUv;
  // paper body: a little wider at the top, open at the bottom; spans y -0.55..0.6
  float yy = u.y;
  float hw = mix(0.34, 0.44, smoothstep(-0.55, 0.6, yy));
  float inX = smoothstep(hw, hw - 0.06, abs(u.x));
  float inY = smoothstep(-0.6, -0.5, yy) * smoothstep(0.66, 0.56, yy);
  float body = inX * inY * smoothstep(0.15, 0.9, vGrow);
  // light inside: hottest at the flame near the opening, paper glows warmer and softer higher up
  float flame = exp(-pow(length((u - vec2(0.0, -0.42)) * vec2(2.6, 3.4)), 2.0));
  float grad = mix(1.0, 0.42, smoothstep(-0.5, 0.6, yy));
  float ribs = 0.88 + 0.12*cos(u.x / hw * 3.14159 * 2.0);
  float edge = 1.0 - 0.45*smoothstep(hw*0.55, hw, abs(u.x));
  vec3 paperA = vec3(1.0, 0.52, 0.18), paperB = vec3(1.0, 0.66, 0.3);
  vec3 paper = mix(paperA, paperB, vWarm);
  vec3 c = paper * body * grad * ribs * edge * 0.62 + vec3(1.0, 0.9, 0.66) * flame * 0.95 * body;
  // halo (carries far lanterns, which are only a pixel or two of body)
  float r = length(u * vec2(1.0, 0.8));
  float far = smoothstep(18.0, 60.0, vDist);
  c += mix(vec3(1.0, 0.8, 0.55), paper, vGrow) * exp(-r*r*mix(9.0, 3.2, vGrow)) * mix(1.6, 0.07 + 0.4*far, vGrow);
  c *= vFlick * vA;
  if (uFlip < 0.0) c *= vec3(0.9, 0.82, 0.78);
  gl_FragColor = vec4(c, 1.0);
}
`;function p_(){const s=Sn(2026),t=new Float32Array(Zi*4),e=new Float32Array(Zi*4),i=new Float32Array(Zi*4),n=new Float32Array(Zi*4);for(let h=0;h<Zi;h++){const u=5+Math.pow(s(),.85)*105,d=-u,f=(s()-.5)*(u*1.55+5),v=5+u*.62;t.set([f,d,v,.25+s()*.3],h*4),e.set([.1+s()*.16+u*.0015,s(),.8+s()*.45,.3+s()*3.6],h*4)}const r=new kt(2,2),a=new Tu;a.index=r.index,a.setAttribute("position",r.getAttribute("position")),a.instanceCount=Zi;const o={base:t,motion:e,hero:i,target:n,aBase:new Kn(t,4),aMotion:new Kn(e,4),aHero:new Kn(i,4),aTarget:new Kn(n,4)};a.setAttribute("aBase",o.aBase),a.setAttribute("aMotion",o.aMotion),a.setAttribute("aHero",o.aHero),a.setAttribute("aTarget",o.aTarget);const l={uTime:{value:0},uFlip:{value:1},uGather:{value:0},uFade:{value:0},uSize:{value:.44},uPx:{value:1},uHeroIn:{value:1},uBox:{value:new Qt(0,0,0,0)},uBoxZ:{value:0}},c=h=>{const u=new W(a,new Mt({uniforms:{...l,uFlip:{value:h}},vertexShader:d_,fragmentShader:f_,transparent:!0,depthWrite:!1,depthTest:!0,blending:ie}));return u.frustumCulled=!1,u.renderOrder=h>0?3:1,u};return{mesh:c(1),mirror:c(-1),uniforms:l,A:o}}function m_(){const s={uTime:{value:0},uAmt:{value:1},uNight:{value:0}},t=new W(new tr(300,64,32),new Mt({uniforms:s,side:We,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 w = modelMatrix*vec4(position,1.0); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      uniform float uTime, uAmt, uNight; varying vec3 vD;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*noise(p); p*=2.07; a*=0.5;} return s; }
      vec3 sky(vec3 d){
        float y = max(d.y, 0.0);
        float az = atan(d.x, -d.z);
        vec3 night = vec3(0.004, 0.005, 0.016), indigo = vec3(0.014, 0.016, 0.05), rose = vec3(0.085, 0.032, 0.048), amber = vec3(0.95, 0.42, 0.14);
        vec3 c = mix(rose, indigo, smoothstep(0.03, 0.22, y));
        c = mix(c, night, smoothstep(0.2, 0.7, y));
        float glow = exp(-y*y/0.004) * (0.35 + 0.65*exp(-az*az*2.2));
        c = mix(c, amber, glow*0.42);
        c += amber * exp(-y/0.03) * exp(-az*az*6.0) * 0.16;
        // high thin cloud catching the last light
        float cl = fbm(vec2(az*2.2, y*14.0) + vec2(uTime*0.004, 0.0));
        c += vec3(0.16, 0.06, 0.07) * smoothstep(0.55, 0.85, cl) * smoothstep(0.02, 0.08, y) * smoothstep(0.35, 0.1, y) * 0.22;
        // stars, fading in towards the zenith
        vec2 g = vec2(az*150.0, y*150.0); vec2 id = floor(g); float h = hash(id);
        vec2 jit = vec2(hash(id+3.1), hash(id+7.7))*0.6 + 0.2;
        float st = step(0.986, h) * smoothstep(0.09, 0.0, length(fract(g)-jit)) * (0.6 + 0.4*sin(uTime*(1.0+h*3.0) + h*40.0));
        c += vec3(0.85, 0.88, 1.0) * st * smoothstep(0.1, 0.45, y) * 0.5;
        // a thin new moon high on the right, clear of the words, with a faint halo (the lake mirrors it)
        vec3 md = normalize(vec3(0.47, 0.31, -0.83));
        float ma = length(d - md);
        float disc = smoothstep(0.0165, 0.0145, ma);
        float shade = smoothstep(0.0145, 0.0165, length(d - md - vec3(-0.0055, 0.0042, 0.0)));
        c += vec3(1.0, 0.93, 0.8) * disc * shade * 0.9;
        c += vec3(0.55, 0.5, 0.6) * exp(-ma*ma/0.0035) * 0.03;
        return c;
      }
      // a nearer, darker ridge that rises at both sides and frames the lake: a second layer of depth
      float ridge2(float az){ return -0.006 + 0.15*fbm(vec2(az*2.3, 5.3)) * smoothstep(0.28, 0.9, abs(az)); }
      float ridge(float az){ return 0.006 + 0.016*fbm(vec2(az*1.6, 1.7)) * smoothstep(1.6, 0.3, abs(az)) + 0.003*noise(vec2(az*30.0, 0.0)); }
      void main(){
        vec3 d = normalize(vD);
        float az = atan(d.x, -d.z);
        float rh = ridge(az);
        vec3 hills = mix(vec3(0.006,0.006,0.014), vec3(0.03,0.014,0.016), exp(-az*az*3.0)*0.6);
        vec3 c;
        if (d.y >= 0.0) {
          c = sky(d);
          float hm = smoothstep(rh + 0.0015, rh - 0.0015, d.y);
          c = mix(c, hills * (1.0 + 0.6*smoothstep(rh, rh*0.2, d.y)*0.0), hm);
          float r2 = ridge2(az);
          c += vec3(0.95, 0.42, 0.14) * exp(-pow((d.y - r2) / 0.0022, 2.0)) * 0.025 * exp(-az*az*1.5);
          c = mix(c, vec3(0.0025, 0.0025, 0.006), smoothstep(r2 + 0.0015, r2 - 0.0015, d.y));
        } else {
          // the lake: plane coords for ripples, mirror the sky and hills, fresnel
          vec2 pc = d.xz / -d.y;
          float rip = fbm(vec2(pc.x*0.35, pc.y*2.2) + vec2(0.0, uTime*0.12)) - 0.5;
          vec3 r = normalize(vec3(d.x + rip*0.01, -d.y + rip*0.006*(1.0+(-d.y)*30.0), d.z));
          vec3 rc = sky(r);
          float hm = smoothstep(rh + 0.002, rh - 0.002, r.y);
          rc = mix(rc, hills*0.8, hm);
          rc = mix(rc, vec3(0.002, 0.002, 0.005), smoothstep(ridge2(az) + 0.002, ridge2(az) - 0.002, r.y));
          float fres = mix(0.85, 0.28, smoothstep(0.0, 0.5, -d.y));
          c = rc * fres;
          c += vec3(1.0,0.6,0.3) * smoothstep(0.004, 0.0, abs(rip)) * exp(-pow(az*1.6,2.0)) * smoothstep(0.25, 0.0, -d.y) * 0.03;
        }
        // low mist lying on the water at the far shore, drifting very slowly
        float mist = exp(-abs(d.y) / 0.022) * (0.55 + 0.45 * fbm(vec2(az*3.2 + uTime*0.008, d.y*30.0)));
        c = mix(c, vec3(0.075, 0.05, 0.06), mist * 0.22);
        c = mix(vec3(0.0), c, uAmt);
        c = mix(c, vec3(0.01,0.012,0.03) + c*0.05, uNight);
        gl_FragColor = vec4(c, 1.0);
      }`}));return t.renderOrder=-1,{mesh:t,uniforms:s}}const Zn={h:.56,cy:.045},Hu=.925;function Gu(){return{cx:0,cy:Zn.cy*2,r:Zn.h/3*Hu}}const Hs=2;class aa{constructor(t,{y:e=2.2,blur:i=8,k:n=2.4,scale:r=0}={}){this.el=t,this.v=0,this.t=0,this.y=e,this.blur=i,this.k=n,this.scale=r,this.last=-1,this.apply()}set(t,e=!1){this.t=t?1:0,e&&(this.v=this.t,this.apply())}update(t){this.v!==this.t&&(this.v=es(this.v,this.t,this.k*(this.t<this.v?1.6:1),t),Math.abs(this.v-this.t)<.002&&(this.v=this.t),this.apply())}apply(){const t=this.v;if(Math.abs(t-this.last)<.0015&&t!==0&&t!==1)return;this.last=t;const e=this.el.style;e.opacity=(t*t*(3-2*t)).toFixed(3),e.visibility=t<=.001?"hidden":"visible";const i=this.scale?` scale(${(1+this.scale*(1-t)).toFixed(4)})`:"";e.transform=t>=1?(this.scale,"none"):`translate3d(0, ${((1-t)*this.y).toFixed(3)}vh, 0)${i}`,e.filter=t>=.995?"none":`blur(${((1-t)*this.blur).toFixed(2)}px)`}}const Vu=`
  uniform sampler2D tPrev; uniform float uMix; varying vec2 vUv;
  void main(){
    vec3 c = texture2D(tPrev, vUv).rgb;
    c = mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
    gl_FragColor = vec4(c, uMix);
  }`,gi={bloom:.7,bloomRadius:.7,bloomThreshold:.72,toneMap:1,exposure:1,vignette:.3,grain:.03},po=-17,v_="varying vec2 vUv; void main(){ vUv = uv; vec3 p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }",g_=`
  uniform sampler2D tMap; uniform float uReveal, uOut, uTime, uFlip, uAlpha, uDepth;
  varying vec2 vUv;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  void main(){
    vec2 uv = vUv;
    if (uFlip < 0.0) uv.x += sin(uv.y*60.0 + uTime*1.6)*0.003;
    float a = texture2D(tMap, uv).a;
    // a soft wipe from left to right, like light running along the words
    float w = uReveal*1.35 - 0.2;
    float m = smoothstep(w, w - 0.22, uv.x);
    float shimmer = exp(-pow((uv.x - (fract(uTime*0.07)*2.2 - 0.6))*5.0, 2.0));
    vec3 gold = mix(vec3(1.0, 0.78, 0.46), vec3(1.0, 0.95, 0.84), smoothstep(0.25, 0.85, uv.y));
    vec3 c = gold * (1.15 + 0.6*shimmer);
    float alpha = a * m * (1.0 - uOut) * uAlpha;
    if (uDepth > 0.5) { if (alpha < 0.5) discard; gl_FragColor = vec4(0.0); return; }
    if (uFlip < 0.0) { c *= vec3(0.75, 0.62, 0.55); alpha *= 0.26 * smoothstep(0.0, 0.6, uv.y); }
    gl_FragColor = vec4(c * alpha, alpha);
  }`;class fl extends li{constructor(t){super(t);const e=t.content.thanks;this.gratitude=Array.isArray(e.gratitude)&&e.gratitude.length?e.gratitude:null,this.steps=this.gratitude?3:2,this.post={...gi},this.camera=new we(40,t.size.aspect,.05,1e3),this.sky=m_(),this.scene.add(this.sky.mesh),this.L=p_(),this.scene.add(this.L.mirror,this.L.mesh),this.fromMat=new Mt({uniforms:{tPrev:{value:null},uMix:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Vu,transparent:!0,depthTest:!1,depthWrite:!1}),this.fromQuad=al(this.fromMat),this.fromQuad.renderOrder=99,this.fromQuad.visible=!1,this.scene.add(this.fromQuad),this.v={pitch:.105,title:0,out:0},this.entry=99,this.gather=0,this._t=new U,this._d=new U,this._f=new U,this._look=new U,this.w=t.size.w,this.h=t.size.h,this.buildDOM()}async load(){await Promise.all([document.fonts.load('italic 400 200px "Playfair Display"'),document.fonts.load('700 60px "Space Mono"')]).catch(()=>{}),await document.fonts.ready,document.fonts.check('italic 400 100px "Playfair Display"')||console.warn("thanks: Playfair italic not ready");const t=this.ctx.content.thanks,e=ih([t.title],{font:'italic 400 300px "Playfair Display"',color:"#fff",pad:40,letterSpacing:2}),i=ih([t.by.toUpperCase()],{font:'700 64px "Space Mono"',color:"#fff",pad:30,letterSpacing:26}),n=(r,a,o,l=!1)=>{const c=new Mt({uniforms:{tMap:{value:r.tex},uReveal:{value:0},uOut:{value:0},uTime:{value:0},uFlip:{value:o},uAlpha:{value:1},uDepth:{value:l?1:0}},vertexShader:v_,fragmentShader:g_,transparent:!l,depthWrite:l,depthTest:!0,colorWrite:!l,blending:js,blendSrc:Zs,blendDst:xn}),h=new W(new kt(a*r.aspect,a),c);return h.renderOrder=l?0:2,h};this.title=n(e,3.1,1),this.titleR=n(e,3.1,-1),this.titleD=n(e,3.1,1,!0),this.by=n(i,.62,1),this.titleY=3.9,this.byY=2,this.title.position.set(0,this.titleY,po),this.titleD.position.copy(this.title.position),this.titleR.position.set(0,-this.titleY,po),this.titleR.scale.y=-1,this.by.position.set(0,this.byY,po+.01),this.scene.add(this.titleD),this.scene.add(this.title,this.titleR,this.by)}buildDOM(){const e=this.ctx.content.thanks.line.split(/(?<=\.)\s+/);this.el.innerHTML=`<div class="th">
      <div class="th-line">${e.map(n=>`<span>${n}</span>`).join("")}</div>
      ${this.gratitude?`<div class="th-grat"><div class="th-kicker">With thanks to</div>${this.gratitude.map(n=>`<div class="th-name">${n}</div>`).join("")}</div>`:""}
    </div>`,this.root=this.el.querySelector(".th"),this.rLine=new aa(this.el.querySelector(".th-line"),{y:2.4,blur:10,k:1.7});const i=this.el.querySelector(".th-grat");this.rGrat=i?new aa(i,{y:2.4,blur:10,k:1.7}):null}placeHeroes(t){const e=this.L.A,i=this.camera;i.updateMatrixWorld(),i.updateProjectionMatrix();for(let n=0;n<l_;n++){const r=n*4,a=t&&t[n];if(!a){e.hero[r+3]=0;continue}const o=8.5+n%6*.9;this.rayAt(a.x,a.y,o,this._t),e.hero.set([this._t.x,this._t.y,this._t.z,1],r)}e.aHero.needsUpdate=!0}rayAt(t,e,i,n){const r=this.camera;return this._d.set(t,e,.5).unproject(r).sub(r.position).normalize(),r.getWorldDirection(this._f),n.copy(r.position).addScaledVector(this._d,i/this._d.dot(this._f))}enter(t){const e=this.L.A;this.root.classList.remove("out"),this.gather=0,this.L.uniforms.uGather.value=0,this.L.uniforms.uFade.value=0,this._boxSet=!1,this.sky.uniforms.uNight.value=0;for(let n=0;n<Zi;n++)e.target[n*4+3]=0;e.aTarget.needsUpdate=!0,this.v.out=0,this.v.pitch=.105,this.entry=0,this.placeCamera(0,0);const i=t&&t.state&&t.state.spots;this.placeHeroes(i&&i.length?i:null),this.hasFrom=!!(t&&t.raw),this.fromQuad.visible=this.hasFrom,this.fromMat.uniforms.tPrev.value=this.hasFrom?t.raw:null,this.fromMat.uniforms.uMix.value=this.hasFrom?1:0,this.rLine.set(!1,!0),this.rGrat&&this.rGrat.set(!1,!0),this.setStep(0,!1)}setStep(t,e=!1){this.step=t,e&&(this.entry=99,this.fromQuad.visible=!1,Object.assign(this.post,gi),this.v.out=t>=1?1:0),e||t!==1?(this.lineDue=null,this.rLine.set(t===1,e)):(this.lineDue=this.entry+.8,this.rLine.set(!1)),this.rGrat&&this.rGrat.set(t===2,e)}placeCamera(t,e){const i=this.camera,n=this.step>=1?.2:.105;this.v.pitch=e?es(this.v.pitch,n,.5,e):n,i.position.set(Math.sin(t*.05)*.35,c_+Math.sin(t*.11)*.04,Math.sin(t*.031)*.3);const r=this.v.pitch+Math.sin(t*.07)*.006;this._look.set(i.position.x*.6+Math.sin(t*.04)*.15,i.position.y+Math.tan(r)*20,i.position.z-20),i.lookAt(this._look),i.updateMatrixWorld()}update(t,e){this.entry+=e;const i=this.entry;this.gathering||this.placeCamera(t,e),this.sky.mesh.position.copy(this.camera.position);let n=rt.glide(Y(.2,3.4,i));if(this.fromQuad.visible){const a=1-rt.silk(Y(.1,1.3,i));this.fromMat.uniforms.uMix.value=a;const o=1-a;this.post.toneMap=gi.toneMap*o,this.post.bloom=gi.bloom*o,this.post.vignette=gi.vignette*o,this.post.exposure=dt(1,gi.exposure,o),this.post.grain=gi.grain*o,a<=.001&&(this.fromQuad.visible=!1,Object.assign(this.post,gi))}this.sky.uniforms.uAmt.value=n,this.sky.uniforms.uTime.value=t;const r=this.L.uniforms;for(const a of[this.L.mesh,this.L.mirror]){const o=a.material.uniforms;o.uTime.value=t,o.uPx.value=this.ctx.renderer.getPixelRatio()*this.h/1080,o.uGather.value=this.gather,o.uFade.value=r.uFade.value,o.uHeroIn.value=rt.glide(Y(.15,1.6,this.entry))}if(this.title){const a=rt.silk(Y(2.1,5.6,i));this.v.out=es(this.v.out,this.step>=1?1:0,3.2,e),this.step>=1&&this.v.out>.985&&(this.v.out=1);const o=this.v.out;for(const h of[this.title,this.titleR,this.titleD,this.by])h.visible=o<1;for(const h of[this.title,this.titleR,this.titleD]){const u=h.material.uniforms;u.uReveal.value=a,u.uOut.value=o,u.uTime.value=t,u.uAlpha.value=1-this.gather}const l=rt.glide(o)*.9;this.title.position.y=this.titleY+l,this.titleD.position.y=this.title.position.y,this.titleR.position.y=-(this.titleY+l);const c=this.by.material.uniforms;c.uReveal.value=rt.silk(Y(4.4,6.6,i)),c.uOut.value=Math.max(o,0),c.uTime.value=t+3,c.uAlpha.value=1-this.gather,this.by.position.y=this.byY+l}this.lineDue!=null&&this.entry>=this.lineDue&&(this.lineDue=null,this.step===1&&this.rLine.set(!0)),this._dt=e,this.title&&this.clearBox(),this.rLine.update(e),this.rGrat&&this.rGrat.update(e)}clearBox(){const t=this.camera,e=this.L.uniforms,i=this._cb||(this._cb=new U);let n=1,r=1,a=-1,o=-1;const l=this.step>=1?this.step>=2&&this.rGrat?this.el.querySelector(".th-grat"):this.el.querySelector(".th-line"):null,c=l&&this.root.getBoundingClientRect();if(l&&c.width>0){const d=this._rg||(this._rg=document.createRange());for(const f of l.children){d.selectNodeContents(f);const v=d.getBoundingClientRect();v.width&&(n=Math.min(n,(v.left-c.left)/c.width*2-1),a=Math.max(a,(v.right-c.left)/c.width*2-1),r=Math.min(r,1-(v.bottom-c.top)/c.height*2),o=Math.max(o,1-(v.top-c.top)/c.height*2))}}else for(const d of[this.title,this.by]){const f=d.geometry.parameters,v=f.width/2,g=f.height/2;for(const[m,p]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.set(d.position.x+m*v*.92,d.position.y+p*g*.8,d.position.z).project(t),n=Math.min(n,i.x),a=Math.max(a,i.x),r=Math.min(r,i.y),o=Math.max(o,i.y)}if(a<n)return;const h=e.uBox.value,u=this._boxSet?1-Math.exp(-(this._dt||.016)*4):1;h.set(h.x+(n-h.x)*u,h.y+(r-h.y)*u,h.z+(a-h.z)*u,h.w+(o-h.w)*u),this._boxSet=!0,e.uBoxZ.value=1e6}async leave(){this.root.classList.add("out"),this.rLine.set(!1),this.rGrat&&this.rGrat.set(!1),this.gathering=!0;const t=this.L.A;this.time+1.5;const e=this.camera,{cx:i,cy:n,r}=Gu(),a=this.w/this.h,o=[],l=this._t;for(let u=0;u<Zi;u++){h_(t,u,this.time,l);const d=-(l.z-e.position.z);if(d<5||d>26)continue;const f=l.clone().project(e);Math.abs(f.x)>1||Math.abs(f.y)>1||o.push({i:u,x:f.x,y:f.y})}const c=new Set;for(let u=0;u<24;u++){const d=Math.PI/2-u/24*Math.PI*2,f=i+Math.cos(d)*r*.58*Hs/a,v=n+Math.sin(d)*r*.58*Hs;let g=-1,m=1e9;for(const p of o){if(c.has(p.i))continue;const w=(p.x-f)**2+(p.y-v)**2;w<m&&(m=w,g=p.i)}if(g<0)break;c.add(g),this.rayAt(f,v,9,l),t.target.set([l.x,l.y,l.z,1],g*4)}t.aTarget.needsUpdate=!0;const h=this.sky.uniforms.uNight.value;return await this.ctx.anim(1.5,u=>{this.gather=rt.glide(u),this.post.bloom=gi.bloom*(1-.35*this.gather),this.sky.uniforms.uNight.value=dt(h,1,rt.glide(Ot(u*1.15)))},rt.linear),{chakra:!0}}exit(){this.gathering=!1,this.gather=0,this.sky.uniforms.uNight.value=0,Object.assign(this.post,gi)}resize(t,e){this.w=t,this.h=e,super.resize(t,e)}}_e(fl,"id","thanks"),_e(fl,"title","Thank You");const ma=s=>new at(s),x_=ma("#FF9933"),__=ma("#FFFFFF"),y_=ma("#138808"),S_=ma("#000080"),Wu=`
#define PI 3.14159265
// p in units of the chakra's outer radius, y up. Spoke k points at angle (90° - k*15°), clockwise from the top.
// grow: 0 = a bright point at 0.58 on each spoke's line, 1 = the full spoke. Returns coverage 0..1.
// pixel size in chakra units, set once per fragment from the (continuous) position, because fwidth of a
// distance that changes branch between neighbouring pixels would leave grey specks
float gPx = 0.01;
void setPx(vec2 p){ gPx = max(length(fwidth(p)) * 0.75, 1e-5); }
float aa(float d){ return clamp(0.5 - d / gPx, 0.0, 1.0); }
float spokeSD(vec2 p, float k, float grow){
  float a = PI*0.5 - k*(PI/12.0);
  vec2 dir = vec2(cos(a), sin(a)), perp = vec2(-dir.y, dir.x);
  float s = dot(p, dir), d = abs(dot(p, perp));
  float g = max(grow, 0.001);
  float se = 0.58 + (s - 0.58) / g;            // stretch along the spoke from its middle
  float w;
  if (se < 0.1 || se > 0.875) w = -1.0;
  else if (se < 0.35) w = 0.03 * (se - 0.1) / 0.25;
  else w = 0.03 * (0.875 - se) / 0.525;
  return d - w;                                 // < 0 inside
}
float chakraSpokes(vec2 p, float grow){
  float ang = atan(p.x, p.y);                    // 0 at top, clockwise positive
  float k = floor(ang / (PI/12.0) + 0.5);
  float c = 0.0;
  for (int j = -1; j <= 1; j++) { float kk = mod(k + float(j), 24.0); c = max(c, aa(spokeSD(p, kk, grow))); }
  return c;
}
// rim (sweeps in clockwise from the top as rimT goes 0..1), its 24 small circles, and the hub
float chakraRest(vec2 p, float rimT, float hubT){
  float r = length(p);
  float ang = atan(p.x, p.y); float u = fract(ang / (2.0*PI) + 1.0);
  float sweep = smoothstep(rimT*1.02 - 0.02, rimT*1.02 - 0.03, u) ;
  sweep = rimT >= 0.999 ? 1.0 : sweep;
  float rim = aa(abs(r - 0.9375) - 0.0625) * sweep;
  float seg = PI/12.0;
  float a2 = (floor(ang / seg) + 0.5) * seg;                        // nearest angle between two spokes
  float best = 1e9;
  for (int j = -1; j <= 1; j++) { float aj = a2 + float(j)*seg; vec2 c = 0.875 * vec2(sin(aj), cos(aj)); best = min(best, length(p - c)); }
  float dots = aa(best - 0.04375) * sweep;
  float hub = aa(r - 0.175 * hubT);
  return max(max(rim, dots), hub);
}
`;function M_(){const s={uUnfurl:{value:1},uWave:{value:0},uTime:{value:0},uChakra:{value:1},uAspect:{value:1.5},uSaffron:{value:x_},uWhite:{value:__},uGreen:{value:y_},uNavy:{value:S_},uRo:{value:Hu/3/2}},t=new kt(1.5,1,150,100),e=new Mt({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uUnfurl, uWave, uTime;
      varying vec2 vUv; varying float vShade;
      void main(){
        vUv = uv;
        vec3 p = position;
        float x = uv.x;
        // travelling waves, held still at the hoist, larger towards the fly
        float amp = uWave * (0.02 + 0.05 * x) * smoothstep(0.0, 0.25, x);
        float ph = x * 9.0 - uTime * 3.2;
        float h = sin(ph) + 0.35 * sin(ph * 1.9 + uv.y * 3.0 + 1.3);
        float dh = cos(ph) * 9.0 + 0.35 * cos(ph * 1.9 + uv.y * 3.0 + 1.3) * 1.9 * 9.0;
        p.y += h * amp * 0.5;
        p.x -= amp * 1.4 * x;                      // a waving flag is a little shorter
        vShade = 1.0 + clamp(dh * amp * 0.9, -0.4, 0.4) * uWave;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float uUnfurl, uTime, uChakra, uRo;
      uniform vec3 uSaffron, uWhite, uGreen, uNavy;
      varying vec2 vUv; varying float vShade;
      ${Wu}
      void main(){
        vec2 uv = vUv;
        // unfurl from the hoist: a soft, slightly wavy leading edge
        float front = uUnfurl * 1.12 - 0.06 + 0.03 * sin(uv.y * 7.0 + uTime * 2.0) * (1.0 - uUnfurl);
        float m = smoothstep(front, front - 0.05, uv.x);
        vec3 c = uv.y > 2.0/3.0 ? uSaffron : (uv.y > 1.0/3.0 ? uWhite : uGreen);
        // crisp band edges (no blur from interpolation)
        vec2 q = vec2((uv.x - 0.5) * 1.5, uv.y - 0.5) / uRo;
        setPx(q);
        float ch = max(chakraSpokes(q, 1.0), chakraRest(q, 1.0, 1.0)) * uChakra;
        c = mix(c, uNavy, ch);
        c *= vShade;
        gl_FragColor = vec4(c, m);
      }`});return{mesh:new W(t,e),uniforms:s}}function w_(){const s={uGrow:{value:0},uRim:{value:0},uHub:{value:0},uAlpha:{value:1},uGlow:{value:1},uTime:{value:0},uDots:{value:1}},t=new W(new kt(2.6,2.6),new Mt({uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uGrow, uRim, uHub, uAlpha, uGlow, uTime, uDots;
      varying vec2 vP;
      ${Wu}
      void main(){
        vec2 p = vP; setPx(p);
        // each spoke grows a little after the one before it, clockwise from the top
        float ang = atan(p.x, p.y); float k = mod(floor(ang / (PI/12.0) + 0.5), 24.0);
        float g = clamp((uGrow * 1.5 - k / 24.0 * 0.5), 0.0, 1.0); g = g*g*(3.0-2.0*g);
        float spokes = chakraSpokes(p, g);
        float rest = chakraRest(p, uRim, uHub);
        // the lantern lights at the middle of each spoke line, fading as the spoke takes shape
        float a = PI*0.5 - k*(PI/12.0);
        vec2 c0 = 0.58 * vec2(cos(a), sin(a));
        float dd = length(p - c0);
        float dotGlow = (exp(-dd*dd/0.0016) * 1.4 + exp(-dd*dd/0.012) * 0.35) * (1.0 - g) * uDots;
        float shape = max(spokes, rest);
        float halo = exp(-pow(length(p) - 0.6, 2.0) / 0.12) * 0.06 * uGlow;
        vec3 gold = vec3(1.0, 0.68, 0.3);
        vec3 col = gold * (shape * (0.8 + 0.3*uGlow) + dotGlow) + gold * halo * smoothstep(0.0, 0.5, uGrow);
        gl_FragColor = vec4(col * uAlpha, 1.0);
      }`}));return t.renderOrder=5,{mesh:t,uniforms:s}}const Uh={bloom:0,bloomRadius:.5,bloomThreshold:.8,toneMap:0,exposure:1,vignette:.16,grain:.01,saturation:1},b_=.55;class pl extends li{constructor(t){super(t),this.steps=2,this.post={...Uh},this.aspect=t.size.aspect,this.camera=new sn(-this.aspect,this.aspect,1,-1,-10,10),this.bgU={uAspect:{value:this.aspect},uCy:{value:Zn.cy*2},uAmt:{value:1},uWarm:{value:1},uRays:{value:1},uShadow:{value:1}};const e=al(new Mt({uniforms:this.bgU,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float uAspect, uCy, uAmt, uWarm, uRays, uShadow; varying vec2 vUv;
        float box(vec2 q, vec2 b){ vec2 d = abs(q) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
        void main(){ vec2 p = (vUv - 0.5) * 2.0; p.x *= uAspect; p.y -= uCy;
          float d = length(p * vec2(0.62, 1.0));
          vec3 navy = vec3(0.0019, 0.0022, 0.0068);
          vec3 c = mix(navy, vec3(0.0075, 0.0062, 0.0055), uWarm) + vec3(0.03, 0.024, 0.02) * exp(-d*d*1.6) * uAmt * uWarm;
          // rays: 24, soft-edged, strongest just outside the flag and gone well before the screen edge
          float r = length(p), a = atan(p.y, p.x);
          float ray = pow(abs(cos(a * 12.0)), 18.0);
          float fall = smoothstep(0.55, 0.95, r) * exp(-r * 1.25);
          vec3 gold = vec3(1.0, 0.74, 0.40);
          c += gold * ray * fall * 0.022 * uRays;
          // two hairline rings, a whisper of the chakra's rim
          float ring = exp(-pow((r - 1.08) / 0.0035, 2.0)) * 0.55 + exp(-pow((r - 1.30) / 0.0025, 2.0)) * 0.35;
          c += gold * ring * 0.016 * uRays * smoothstep(1.8, 0.9, abs(p.x));
          // the flag's soft shadow, offset down and right, growing with the cloth as it unfurls
          float w = 0.75 * uShadow;
          float sd = box(p - vec2(-0.75 + w + 0.035, -0.05), vec2(w, 0.5));
          c *= 1.0 - 0.55 * uShadow * (1.0 - smoothstep(-0.02, 0.16, sd));
          gl_FragColor = vec4(c, 1.0); }`}));e.renderOrder=-10,this.scene.add(e);const i=Zn.h*2;this.flag=M_(),this.flag.mesh.scale.set(i,i,1),this.flag.mesh.position.set(0,Zn.cy*2,0),this.scene.add(this.flag.mesh);const{r:n}=Gu();this.gold=w_(),this.gold.mesh.scale.set(n*Hs,n*Hs,1),this.chakraR=n,this.gold.mesh.position.set(0,Zn.cy*2,.5),this.scene.add(this.gold.mesh),this.fromMat=new Mt({uniforms:{tPrev:{value:null},uMix:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Vu,transparent:!0,depthTest:!1,depthWrite:!1}),this.fromQuad=al(this.fromMat),this.fromQuad.renderOrder=99,this.fromQuad.visible=!1,this.scene.add(this.fromQuad),this.entry=99,this._wordsDue=-1,this.buildDOM()}buildDOM(){const t=this.ctx.content.anthem;this.el.innerHTML=`<div class="an">
      <div class="an-call">${t.call}</div>
      <div class="an-title"><span class="an-en">${t.title}</span><span class="an-hi" lang="hi">${t.titleHi}</span></div>
    </div>`,this.root=this.el.querySelector(".an"),this.rCall=new aa(this.el.querySelector(".an-call"),{y:1.6,blur:6,k:1.5}),this.rTitle=new aa(this.el.querySelector(".an-title"),{y:1.2,blur:6,k:1.3})}enter(t){this.root.classList.remove("out"),this.hasFrom=!!(t&&t.raw),this.fromQuad.visible=this.hasFrom,this.fromMat.uniforms.tPrev.value=this.hasFrom?t.raw:null,this.fromMat.uniforms.uMix.value=this.hasFrom?1:0,this.rCall.set(!1,!0),this.rTitle.set(!1,!0),this._wordsDue=-1,this.entry=0,this.waveT=0,this.wordsAt=1.5,this.setStep(0,!1)}setStep(t,e=!1){this.step=t,e&&(this.entry=99,this.fromQuad.visible=!1,this._wordsDue=t),!e&&t>0&&this.entry<this.wordsAt&&(this.wordsAt=Math.min(this.wordsAt,this.entry+.6)),(e||this.entry>this.wordsAt)&&(this.rCall.set(t===0,e),this.rTitle.set(t===1,e))}update(t,e){this.entry+=e;const i=this.entry,n=this.gold.uniforms,r=this.flag.uniforms;if(this.fromQuad.visible){const c=1-rt.silk(Y(.25,1.4,i));this.fromMat.uniforms.uMix.value=c,c<=.001&&(this.fromQuad.visible=!1)}n.uGrow.value=rt.glide(Y(.2,2.1,i)),this.bgU.uWarm.value=this.hasFrom?rt.glide(Y(.3,2.2,i)):1,n.uRim.value=rt.glide(Y(1,2.5,i)),n.uHub.value=rt.land(Y(1.5,2.4,i)),n.uTime.value=t,r.uUnfurl.value=rt.glide(Y(2,4,i)),this.bgU.uShadow.value=r.uUnfurl.value,this.bgU.uRays.value=rt.glide(Y(2.4,4.8,i)),r.uWave.value=Y(1.8,2.4,i)*(1-.8*rt.glide(Y(3.6,5,i))),r.uTime.value=this.waveT=(this.waveT||0)+e*dt(1,.45,rt.glide(Y(3.6,5,i)));const a=rt.glide(Y(2.2,3.6,i)),o=this.chakraR*dt(Hs,1,a);this.gold.mesh.scale.set(o,o,1);const l=rt.glide(Y(2.9,3.8,i));r.uChakra.value=l,n.uAlpha.value=1-l,n.uGlow.value=1-rt.glide(Y(2.2,3.4,i)),this.gold.mesh.visible=n.uAlpha.value>.001,this.post.bloom=b_*(1-rt.glide(Y(1.9,2.6,i))),i>this.wordsAt&&this._wordsDue!==this.step&&(this._wordsDue=this.step,this.rCall.set(this.step===0),this.rTitle.set(this.step===1)),this.rCall.update(e),this.rTitle.update(e)}async leave(){return this.root.classList.add("out"),this.rCall.set(!1),this.rTitle.set(!1),await this.ctx.anim(1,()=>{},rt.linear),null}exit(){this._wordsDue=-1,Object.assign(this.post,Uh)}resize(t,e){this.aspect=t/e,this.camera.left=-this.aspect,this.camera.right=this.aspect,this.camera.updateProjectionMatrix(),this.bgU.uAspect.value=this.aspect}}_e(pl,"id","anthem"),_e(pl,"title","National Anthem");const T_=[ol,ll,cl,hl,w1(0),ph("skit1","Skit 1 backdrops"),dl,ul,ph("skit2","Skit 2 backdrops"),fl,pl],Ds=new URLSearchParams(location.search),Me={section:Ds.get("s"),step:+(Ds.get("step")||0),fast:+(Ds.get("t")||0),shot:Ds.has("shot"),hud:Ds.has("hud")},pe=window.SAFETY||{at(){},beat(){},cover(){},uncover(){},booted_(){},count:()=>0,hasStill:()=>!1,stillLuma:()=>null,reloadInto(){},stills(){},covering:null,mode:"live",resumeInfo:null};class E_{constructor(){const t=document.getElementById("gl");this.renderer=new lg({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Me.shot}),this.renderer.toneMapping=Mi,this.pixelRatio=Math.min(window.devicePixelRatio||1,+(localStorage.getItem("pr")||1.25)),this.renderer.setPixelRatio(this.pixelRatio),this.size={w:innerWidth,h:innerHeight,aspect:innerWidth/innerHeight},this.renderer.setSize(this.size.w,this.size.h,!1),this.post=new ax(this.renderer),this.post.setSize(this.size.w*this.pixelRatio,this.size.h*this.pixelRatio),this.shaderFail=0,this.renderer.debug.onShaderError=(e,i,n,r)=>{this.shaderFail++;const a=o=>(e.getShaderInfoLog(o)||"").trim();console.error("shader failed on this GPU",{program:(e.getProgramInfoLog(i)||"").trim(),vertex:a(n),fragment:a(r)})},t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.contextLost=!0,console.error("WebGL context lost: waiting for the browser to restore it"),!Me.shot&&(pe.cover("context"),clearTimeout(this._ctxT1),clearTimeout(this._ctxT2),this._ctxT1=setTimeout(()=>{if(this.contextLost)try{this.renderer.forceContextRestore()}catch{}},2500),this._ctxT2=setTimeout(()=>{this.contextLost&&pe.reloadInto("graphics context did not come back")},6e3))}),t.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this._restoredAt=performance.now(),console.warn("WebGL context restored"),clearTimeout(this._ctxT1),clearTimeout(this._ctxT2);try{this.resize()}catch(e){console.error(e)}}),this.prFull=this.pixelRatio,this.low=localStorage.getItem("low")==="1",this.low&&this.applyLow(),this.audio=new ox,this.media=new cx(this.audio),this.overlayRoot=document.getElementById("overlay"),this.ctx={renderer:this.renderer,audio:this.audio,media:this.media,content:hx,size:this.size,show:this,anim:nh,overlayRoot:this.overlayRoot},this.sections=T_.map(e=>new e(this.ctx)),this.idx=-1,this.cur=null,this.busy=!1,this.time=0,this.black=!1,this.capTex=null,window.SHOW=this}async boot(){await document.fonts.ready;const t=document.getElementById("progress");let e=0;if(await Promise.all(this.sections.map(async a=>{try{await a.load()}catch(o){a.failed=!0,console.error("load failed",a.constructor.id,o)}e++,t&&(t.style.width=80*e/this.sections.length+"%")})),!Me.shot){let a=0;for(const o of this.sections)await this.warm(o),a++,t&&(t.style.width=80+20*a/this.sections.length+"%");this.warmRT?.dispose(),this.warmRT=null}if(!Me.shot)for(const a of this.sections){const o=a.failed&&pe.count(a.constructor.id);o&&(a.failed=!1,a.stillOnly=!0,a.steps=o,console.warn("slide plays as stills on this device",a.constructor.id))}this.bindInput(),addEventListener("resize",()=>this.resize());const i=!Me.shot&&!Me.section&&pe.resumeInfo;if(Me.section){const a=this.sections.findIndex(o=>o.constructor.id===Me.section);await this.start(Math.max(0,a),Me.step)}else if(i){const a=this.sections.findIndex(o=>o.constructor.id===i.id);document.getElementById("start")?.remove(),await this.start(this.usable(Math.max(0,a)),i.step,!0)}if(Me.shot){window.READY=!0;return}!Me.section&&!i&&document.body.classList.add("ready");let n=performance.now();const r=a=>{const o=Math.min(.05,(a-n)/1e3);n=a,requestAnimationFrame(r);try{this.frame(o)}catch(l){this._errOnce||(this._errOnce=!0,console.error(l))}};pe.booted_(),requestAnimationFrame(r),window.READY=!0}async warm(t){const e=[];t.scene.traverse(n=>{n.visible||(e.push(n),n.visible=!0)});const i=this.renderer;try{i.setRenderTarget(this.post.composer.readBuffer),i.compileAsync?await i.compileAsync(t.scene,t.camera):i.compile(t.scene,t.camera),i.setRenderTarget(this.post.composer.readBuffer);const n=new Set;t.scene.traverse(r=>{for(const a of[].concat(r.material||[])){for(const o of Object.values(a))o&&o.isTexture&&!o.isRenderTargetTexture&&!n.has(o)&&(n.add(o),i.initTexture(o));if(a.uniforms)for(const o of Object.values(a.uniforms)){const l=o&&o.value;l&&l.isTexture&&!l.isRenderTargetTexture&&!n.has(l)&&(n.add(l),i.initTexture(l))}}}),this.warmRT||(this.warmRT=new Re(256,144,{type:Be,samples:4})),i.setRenderTarget(this.warmRT),i.render(t.scene,t.camera),await new Promise(r=>requestAnimationFrame(r))}catch(n){console.warn("warm-up failed",t.constructor.id,n)}i.setRenderTarget(null);for(const n of e)n.visible=!1;this.hideBroken(t)}brokenMat(t){const e=this.renderer.properties.get(t).currentProgram;return!!(e&&e.diagnostics&&e.diagnostics.runnable===!1)}hideBroken(t){t.scene.traverse(e=>{if(e.userData.brokenShader||!e.material)return;const i=[].concat(e.material).find(n=>this.brokenMat(n));i&&(e.userData.brokenShader=!0,e.layers.disableAll(),console.warn("hid an object whose shader failed on this GPU",t.constructor.id,e.name||e.type,i.name||i.type))}),this.post.checkBroken(e=>this.brokenMat(e))}async start(t,e=0,i=!1){if(document.body.classList.remove("ready"),document.body.classList.add("live"),(Me.shot||Me.section)&&document.getElementById("start")?.remove(),await Promise.race([this.audio.unlock().catch(()=>{}),new Promise(n=>setTimeout(n,400))]),this.enter(t,{id:null,tex:null,state:null}),e&&this.cur.stillOnly)this.cur.step=Math.min(e,this.cur.steps-1),this.hud();else if(e)for(let n=1;n<=e;n++)try{this.cur.setStep(n,n<e||Me.shot||i)}catch(r){this.fault(r);break}this.hud(),Me.fast&&this.advance(Me.fast)}enter(t,e){if(this.idx=t,this.cur=this.sections[t],this.cur.time=0,this.cur.step=0,this.cur.broken=!1,this.enteredAt=performance.now(),this.cur.stillOnly){this.cur.broken=!0,this.hud(),pe.cover("fault");return}(pe.covering==="fault"||pe.covering==="video")&&pe.uncover("new slide"),this.cur.el.style.display="",this.cur.resize(this.size.w,this.size.h);try{this.cur.enter(e)}catch(i){this.hud(),this.fault(i);return}this.hud()}frame(t){if(!this.paused&&(this.time+=t,sh(t),this.cur)){if(this.cur.time+=t,Me.shot){this.cur.update(this.cur.time,t),this.post.render(this.cur,this.time);return}if(this.cur.stillOnly){pe.beat();return}try{this.cur.update(this.cur.time,t)}catch(i){this.fault(i)}let e=!1;if(!this.contextLost)try{this.post.render(this.cur,this.time),e=!0}catch(i){this.fault(i)}this.shaderFail!==this._shaderSeen&&(this._shaderSeen=this.shaderFail,this.hideBroken(this.cur)),e&&(pe.beat(),this.checkBlank())}}fault(t){this.cur.broken||console.error("section failed",this.cur.constructor.id,t),this.cur.broken=!0,Me.shot||pe.cover("fault")}checkBlank(){const t=performance.now();if(t-(this._blankAt||0)<1e3)return;this._blankAt=t;const e=this.cur.plate&&this.cur.plate.video;if(e&&t-(this.enteredAt||0)>4e3?e.error||e.readyState<2?(this._vidBad=(this._vidBad||0)+1,this._vidBad>=2&&pe.cover("video")):(this._vidBad=0,pe.covering==="video"&&pe.uncover("video is playing")):this._vidBad=0,this.black||this.post.fade+(this.cur.post&&this.cur.post.fade||0)>.02||this.busy||pe.mode!=="live"){this._blankN=0;return}if(!(!this._blankN&&this.cur.time<2.5))try{if(!this._probe){const o=document.createElement("canvas");o.width=32,o.height=18,this._probe=o.getContext("2d",{willReadFrequently:!0})}this._probe.drawImage(this.renderer.domElement,0,0,32,18);const i=this._probe.getImageData(0,0,32,18).data;let n=0;for(let o=0;o<i.length;o+=4)n=Math.max(n,i[o],i[o+1],i[o+2]);if(n>2){this._blankN=0,pe.covering==="blank"&&pe.uncover("picture is back");return}this._blankN=(this._blankN||0)+1;const r=this.cur.constructor.id,a=pe.stillLuma(r,this.cur.step);this._blankN>=2&&(a===null||a>6)&&pe.hasStill(r,this.cur.step)&&pe.cover("blank"),this._blankN>=5&&this._restoredAt&&t-this._restoredAt<3e4&&pe.reloadInto("picture stayed black after the graphics came back")}catch{}}usable(t){for(;t<this.sections.length-1&&this.sections[t].failed;)t++;return t}usableBack(t){for(;t>0&&this.sections[t].failed;)t--;return t}playable(){return this.sections.map((t,e)=>e).filter(t=>!this.sections[t].failed)}advance(t,e=30){const i=1/e,n=Math.round(t*e);for(let r=0;r<n;r++)this.time+=i,sh(i),this.cur&&(this.cur.time+=i,this.cur.update(this.cur.time,i));this.cur&&this.post.render(this.cur,this.time)}capture(){const t=this.size.w*this.pixelRatio|0,e=this.size.h*this.pixelRatio|0;if(!this.capRaw||this.capRaw.image.width!==t||this.capRaw.image.height!==e){this.capRaw&&(this.capRaw.dispose(),this.capLin.dispose()),this.capRaw=new ug(t,e),this.capLin=new Re(t,e,{type:Be,depthBuffer:!1}),this.decodeScene=new Bi,this.decodeMat=new Mt({uniforms:{t:{value:this.capRaw}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; varying vec2 vUv; void main(){ vec3 c=texture2D(t,vUv).rgb;
          c = mix(c/12.92, pow((c+0.055)/1.055, vec3(2.4)), step(0.04045, c)); gl_FragColor=vec4(c,1.); }`});const i=new W(new kt(2,2),this.decodeMat);i.frustumCulled=!1,this.decodeScene.add(i),this.decodeCam=new sn(-1,1,1,-1,0,1)}return this.post.render(this.cur,this.time),this.renderer.copyFramebufferToTexture(this.capRaw,new Q(0,0)),this.renderer.setRenderTarget(this.capLin),this.renderer.render(this.decodeScene,this.decodeCam),this.renderer.setRenderTarget(null),{tex:this.capLin.texture,raw:this.capRaw}}async next(){if(this.busy&&performance.now()-(this.busySince||0)>1e4){console.error("hand-off stuck, moving on"),this.busy=!1,Ir(),this.jump(this.usable(Math.min(this.idx+1,this.sections.length-1)));return}if(!(this.busy||!this.cur)){if(this.cur.broken){const t=this.cur.constructor.id;if(pe.hasStill(t,this.cur.step+1)){this.cur.step++,this.hud(),pe.cover("fault");return}this.idx<this.sections.length-1&&this.jump(this.usable(this.idx+1));return}try{if(this.cur.hurry())return;if(this.cur.step<this.cur.steps-1){this.cur.setStep(this.cur.step+1),this.hud();return}}catch(t){this.fault(t);return}this.idx<this.sections.length-1&&await this.go(this.usable(this.idx+1))}}prev(){if(!(this.busy||!this.cur)){if(this.cur.broken&&this.cur.step>0){this.cur.step--,this.hud(),pe.cover("fault");return}if(this.cur.step>0){try{this.cur.setStep(this.cur.step-1,!0)}catch(t){this.fault(t)}this.hud();return}if(this.idx>0){const t=this.usableBack(this.idx-1);t!==this.idx&&this.jump(t,!0)}}}async go(t){this.busy=!0,this.busySince=performance.now();try{const e=await Promise.race([this.cur.leave(),this.showDelay(3)]),{tex:i,raw:n}=this.capture(),r=this.cur.constructor.id;this.cur.exit(),this.cur.el.style.display="none",this.enter(t,{id:r,tex:i,raw:n,state:e})}catch(e){if(console.error(e),this.idx!==t){this.busy=!1,Ir(),this.jump(t);return}this.fault(e)}this.busy=!1}showDelay(t){const e=this.time;return new Promise(i=>{const n=setTimeout(()=>i(null),1e4),r=()=>{this.time-e>=t?(clearTimeout(n),i(null)):requestAnimationFrame(r)};requestAnimationFrame(r)})}jump(t,e=!1){if(!this.busy){if(this.sections[t]?.failed&&(t=this.usable(t)),Ir(),this.cur){try{this.cur.exit()}catch(i){console.error(i)}this.cur.el.style.display="none"}try{if(this.enter(t,{id:null,tex:null,state:null}),e&&this.cur.stillOnly)this.cur.step=this.cur.steps-1;else if(e&&!this.cur.broken)for(let i=1;i<this.cur.steps;i++)this.cur.setStep(i,!0)}catch(i){this.fault(i)}this.hud()}}applyLow(){this.post.lowPower=this.low,this.pixelRatio=this.low?Math.min(this.prFull,.75):this.prFull,this.renderer.setPixelRatio(this.pixelRatio),this.sections?this.resize():(this.renderer.setSize(this.size.w,this.size.h,!1),this.post.setSize(this.size.w*this.pixelRatio,this.size.h*this.pixelRatio))}toggleLow(){this.low=!this.low,localStorage.setItem("low",this.low?"1":"0"),this.applyLow(),console.warn("low-power mode",this.low?"on":"off")}pauseForStills(){this.paused=!0;try{this.audio.ac.suspend()}catch{}}resumeFromStills(t,e){this.paused=!1,this.audio.unlock().catch(()=>{});let i=this.sections.findIndex(n=>n.constructor.id===t);if(i<0&&(i=Math.max(0,this.idx)),this.busy=!1,Ir(),this.jump(i),this.cur.stillOnly||this.cur.broken)this.cur.step=Math.min(e,this.cur.steps-1);else for(let n=1;n<=e&&n<this.cur.steps;n++)try{this.cur.setStep(n,!0)}catch(r){this.fault(r);break}this.hud()}resize(){this.size.w=innerWidth,this.size.h=innerHeight,this.size.aspect=innerWidth/innerHeight,this.renderer.setSize(this.size.w,this.size.h,!1),this.post.setSize(this.size.w*this.pixelRatio,this.size.h*this.pixelRatio),this.sections.forEach(t=>t.resize(this.size.w,this.size.h))}toggleBlack(){this.black=!this.black;const t=this.post.fade,e=this.black?1:0;nh(.6,i=>{this.post.fade=t+(e-t)*i}),this.audio.fade(null,this.black||this.audio.muted?0:.9,.6),this.overlayRoot.style.opacity=this.black?0:1}bindInput(){let t=0;const e=["ArrowRight","ArrowDown"," ","Enter","PageDown","n"],i=["ArrowLeft","ArrowUp","PageUp","Backspace"];addEventListener("keydown",n=>{if(n.repeat)return;const r=n.key;if(document.body.classList.contains("ready")&&r!=="F"&&r!=="f"){this.start(0);return}this.audio.ac.state!=="running"&&this.audio.unlock().catch(()=>{});const a=performance.now();if(e.includes(r)){if(n.preventDefault(),a-t<220)return;t=a,this.next()}else if(i.includes(r)){if(n.preventDefault(),a-t<220)return;t=a,this.prev()}else if(r==="f"||r==="F")this.fullscreen();else if(r==="m"||r==="M")this.audio.toggleMute();else if(r==="b"||r==="B"||r===".")this.toggleBlack();else if(r==="h"||r==="H")Me.hud=!Me.hud,this.hud();else if("1234567890-=".includes(r)&&r.length===1){const o=this.playable(),l="1234567890-=".indexOf(r);l<o.length&&this.jump(o[l])}else if(r==="End")this.jump(this.usableBack(this.sections.length-1));else if(r==="l"||r==="L")this.toggleLow();else if(r==="q"||r==="Q"){const o=this.pixelRatio>1?1:Math.min(2,devicePixelRatio||1);localStorage.setItem("pr",o),location.reload()}}),addEventListener("pointerdown",n=>{if(document.body.classList.contains("ready")){this.start(0);return}this.audio.ac.state!=="running"&&this.audio.unlock().catch(()=>{}),n.button===0?this.next():n.button===2&&this.prev()}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("wheel",n=>{this.cur&&!this.busy&&this.cur.wheel(n.deltaY)},{passive:!0})}fullscreen(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}hud(){const t=document.getElementById("hud");t&&(t.style.display=Me.hud?"block":"none",this.cur&&(t.textContent=`${this.idx+1}/${this.sections.length} ${this.cur.constructor.title} · step ${this.cur.step+1}/${this.cur.steps}`),this.cur&&!Me.shot&&pe.at(this.cur.constructor.id,this.cur.step,this.cur.constructor.title))}}try{new E_().boot().catch(s=>{console.error(s),window.BOOT_ERROR=String(s&&s.stack||s)})}catch(s){console.error(s),window.BOOT_ERROR=String(s&&s.stack||s)}
