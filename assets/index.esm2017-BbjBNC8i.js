import{L as pf,_ as _f,C as yf,r as qu,d as Tf,F as If,h as Jt,l as Ef,o as ei,u as wf,v as cl,j as Ns,w as vf,e as kt,S as Af}from"./index.esm2017-DtoaRKzQ.js";var Bu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var pe,ll;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(I,p){function y(){}y.prototype=p.prototype,I.D=p.prototype,I.prototype=new y,I.prototype.constructor=I,I.C=function(E,w,R){for(var _=Array(arguments.length-2),Ht=2;Ht<arguments.length;Ht++)_[Ht-2]=arguments[Ht];return p.prototype[w].apply(E,_)}}function e(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(n,e),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(I,p,y){y||(y=0);var E=Array(16);if(typeof p=="string")for(var w=0;16>w;++w)E[w]=p.charCodeAt(y++)|p.charCodeAt(y++)<<8|p.charCodeAt(y++)<<16|p.charCodeAt(y++)<<24;else for(w=0;16>w;++w)E[w]=p[y++]|p[y++]<<8|p[y++]<<16|p[y++]<<24;p=I.g[0],y=I.g[1],w=I.g[2];var R=I.g[3],_=p+(R^y&(w^R))+E[0]+3614090360&4294967295;p=y+(_<<7&4294967295|_>>>25),_=R+(w^p&(y^w))+E[1]+3905402710&4294967295,R=p+(_<<12&4294967295|_>>>20),_=w+(y^R&(p^y))+E[2]+606105819&4294967295,w=R+(_<<17&4294967295|_>>>15),_=y+(p^w&(R^p))+E[3]+3250441966&4294967295,y=w+(_<<22&4294967295|_>>>10),_=p+(R^y&(w^R))+E[4]+4118548399&4294967295,p=y+(_<<7&4294967295|_>>>25),_=R+(w^p&(y^w))+E[5]+1200080426&4294967295,R=p+(_<<12&4294967295|_>>>20),_=w+(y^R&(p^y))+E[6]+2821735955&4294967295,w=R+(_<<17&4294967295|_>>>15),_=y+(p^w&(R^p))+E[7]+4249261313&4294967295,y=w+(_<<22&4294967295|_>>>10),_=p+(R^y&(w^R))+E[8]+1770035416&4294967295,p=y+(_<<7&4294967295|_>>>25),_=R+(w^p&(y^w))+E[9]+2336552879&4294967295,R=p+(_<<12&4294967295|_>>>20),_=w+(y^R&(p^y))+E[10]+4294925233&4294967295,w=R+(_<<17&4294967295|_>>>15),_=y+(p^w&(R^p))+E[11]+2304563134&4294967295,y=w+(_<<22&4294967295|_>>>10),_=p+(R^y&(w^R))+E[12]+1804603682&4294967295,p=y+(_<<7&4294967295|_>>>25),_=R+(w^p&(y^w))+E[13]+4254626195&4294967295,R=p+(_<<12&4294967295|_>>>20),_=w+(y^R&(p^y))+E[14]+2792965006&4294967295,w=R+(_<<17&4294967295|_>>>15),_=y+(p^w&(R^p))+E[15]+1236535329&4294967295,y=w+(_<<22&4294967295|_>>>10),_=p+(w^R&(y^w))+E[1]+4129170786&4294967295,p=y+(_<<5&4294967295|_>>>27),_=R+(y^w&(p^y))+E[6]+3225465664&4294967295,R=p+(_<<9&4294967295|_>>>23),_=w+(p^y&(R^p))+E[11]+643717713&4294967295,w=R+(_<<14&4294967295|_>>>18),_=y+(R^p&(w^R))+E[0]+3921069994&4294967295,y=w+(_<<20&4294967295|_>>>12),_=p+(w^R&(y^w))+E[5]+3593408605&4294967295,p=y+(_<<5&4294967295|_>>>27),_=R+(y^w&(p^y))+E[10]+38016083&4294967295,R=p+(_<<9&4294967295|_>>>23),_=w+(p^y&(R^p))+E[15]+3634488961&4294967295,w=R+(_<<14&4294967295|_>>>18),_=y+(R^p&(w^R))+E[4]+3889429448&4294967295,y=w+(_<<20&4294967295|_>>>12),_=p+(w^R&(y^w))+E[9]+568446438&4294967295,p=y+(_<<5&4294967295|_>>>27),_=R+(y^w&(p^y))+E[14]+3275163606&4294967295,R=p+(_<<9&4294967295|_>>>23),_=w+(p^y&(R^p))+E[3]+4107603335&4294967295,w=R+(_<<14&4294967295|_>>>18),_=y+(R^p&(w^R))+E[8]+1163531501&4294967295,y=w+(_<<20&4294967295|_>>>12),_=p+(w^R&(y^w))+E[13]+2850285829&4294967295,p=y+(_<<5&4294967295|_>>>27),_=R+(y^w&(p^y))+E[2]+4243563512&4294967295,R=p+(_<<9&4294967295|_>>>23),_=w+(p^y&(R^p))+E[7]+1735328473&4294967295,w=R+(_<<14&4294967295|_>>>18),_=y+(R^p&(w^R))+E[12]+2368359562&4294967295,y=w+(_<<20&4294967295|_>>>12),_=p+(y^w^R)+E[5]+4294588738&4294967295,p=y+(_<<4&4294967295|_>>>28),_=R+(p^y^w)+E[8]+2272392833&4294967295,R=p+(_<<11&4294967295|_>>>21),_=w+(R^p^y)+E[11]+1839030562&4294967295,w=R+(_<<16&4294967295|_>>>16),_=y+(w^R^p)+E[14]+4259657740&4294967295,y=w+(_<<23&4294967295|_>>>9),_=p+(y^w^R)+E[1]+2763975236&4294967295,p=y+(_<<4&4294967295|_>>>28),_=R+(p^y^w)+E[4]+1272893353&4294967295,R=p+(_<<11&4294967295|_>>>21),_=w+(R^p^y)+E[7]+4139469664&4294967295,w=R+(_<<16&4294967295|_>>>16),_=y+(w^R^p)+E[10]+3200236656&4294967295,y=w+(_<<23&4294967295|_>>>9),_=p+(y^w^R)+E[13]+681279174&4294967295,p=y+(_<<4&4294967295|_>>>28),_=R+(p^y^w)+E[0]+3936430074&4294967295,R=p+(_<<11&4294967295|_>>>21),_=w+(R^p^y)+E[3]+3572445317&4294967295,w=R+(_<<16&4294967295|_>>>16),_=y+(w^R^p)+E[6]+76029189&4294967295,y=w+(_<<23&4294967295|_>>>9),_=p+(y^w^R)+E[9]+3654602809&4294967295,p=y+(_<<4&4294967295|_>>>28),_=R+(p^y^w)+E[12]+3873151461&4294967295,R=p+(_<<11&4294967295|_>>>21),_=w+(R^p^y)+E[15]+530742520&4294967295,w=R+(_<<16&4294967295|_>>>16),_=y+(w^R^p)+E[2]+3299628645&4294967295,y=w+(_<<23&4294967295|_>>>9),_=p+(w^(y|~R))+E[0]+4096336452&4294967295,p=y+(_<<6&4294967295|_>>>26),_=R+(y^(p|~w))+E[7]+1126891415&4294967295,R=p+(_<<10&4294967295|_>>>22),_=w+(p^(R|~y))+E[14]+2878612391&4294967295,w=R+(_<<15&4294967295|_>>>17),_=y+(R^(w|~p))+E[5]+4237533241&4294967295,y=w+(_<<21&4294967295|_>>>11),_=p+(w^(y|~R))+E[12]+1700485571&4294967295,p=y+(_<<6&4294967295|_>>>26),_=R+(y^(p|~w))+E[3]+2399980690&4294967295,R=p+(_<<10&4294967295|_>>>22),_=w+(p^(R|~y))+E[10]+4293915773&4294967295,w=R+(_<<15&4294967295|_>>>17),_=y+(R^(w|~p))+E[1]+2240044497&4294967295,y=w+(_<<21&4294967295|_>>>11),_=p+(w^(y|~R))+E[8]+1873313359&4294967295,p=y+(_<<6&4294967295|_>>>26),_=R+(y^(p|~w))+E[15]+4264355552&4294967295,R=p+(_<<10&4294967295|_>>>22),_=w+(p^(R|~y))+E[6]+2734768916&4294967295,w=R+(_<<15&4294967295|_>>>17),_=y+(R^(w|~p))+E[13]+1309151649&4294967295,y=w+(_<<21&4294967295|_>>>11),_=p+(w^(y|~R))+E[4]+4149444226&4294967295,p=y+(_<<6&4294967295|_>>>26),_=R+(y^(p|~w))+E[11]+3174756917&4294967295,R=p+(_<<10&4294967295|_>>>22),_=w+(p^(R|~y))+E[2]+718787259&4294967295,w=R+(_<<15&4294967295|_>>>17),_=y+(R^(w|~p))+E[9]+3951481745&4294967295,I.g[0]=I.g[0]+p&4294967295,I.g[1]=I.g[1]+(w+(_<<21&4294967295|_>>>11))&4294967295,I.g[2]=I.g[2]+w&4294967295,I.g[3]=I.g[3]+R&4294967295}n.prototype.u=function(I,p){p===void 0&&(p=I.length);for(var y=p-this.blockSize,E=this.B,w=this.h,R=0;R<p;){if(w==0)for(;R<=y;)s(this,I,R),R+=this.blockSize;if(typeof I=="string"){for(;R<p;)if(E[w++]=I.charCodeAt(R++),w==this.blockSize){s(this,E),w=0;break}}else for(;R<p;)if(E[w++]=I[R++],w==this.blockSize){s(this,E),w=0;break}}this.h=w,this.o+=p},n.prototype.v=function(){var I=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);I[0]=128;for(var p=1;p<I.length-8;++p)I[p]=0;var y=8*this.o;for(p=I.length-8;p<I.length;++p)I[p]=y&255,y/=256;for(this.u(I),I=Array(16),p=y=0;4>p;++p)for(var E=0;32>E;E+=8)I[y++]=this.g[p]>>>E&255;return I};function i(I,p){var y=u;return Object.prototype.hasOwnProperty.call(y,I)?y[I]:y[I]=p(I)}function a(I,p){this.h=p;for(var y=[],E=!0,w=I.length-1;0<=w;w--){var R=I[w]|0;E&&R==p||(y[w]=R,E=!1)}this.g=y}var u={};function l(I){return-128<=I&&128>I?i(I,function(p){return new a([p|0],0>p?-1:0)}):new a([I|0],0>I?-1:0)}function d(I){if(isNaN(I)||!isFinite(I))return g;if(0>I)return D(d(-I));for(var p=[],y=1,E=0;I>=y;E++)p[E]=I/y|0,y*=4294967296;return new a(p,0)}function f(I,p){if(I.length==0)throw Error("number format error: empty string");if(p=p||10,2>p||36<p)throw Error("radix out of range: "+p);if(I.charAt(0)=="-")return D(f(I.substring(1),p));if(0<=I.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=d(Math.pow(p,8)),E=g,w=0;w<I.length;w+=8){var R=Math.min(8,I.length-w),_=parseInt(I.substring(w,w+R),p);8>R?(R=d(Math.pow(p,R)),E=E.j(R).add(d(_))):(E=E.j(y),E=E.add(d(_)))}return E}var g=l(0),T=l(1),P=l(16777216);r=a.prototype,r.m=function(){if(k(this))return-D(this).m();for(var I=0,p=1,y=0;y<this.g.length;y++){var E=this.i(y);I+=(0<=E?E:4294967296+E)*p,p*=4294967296}return I},r.toString=function(I){if(I=I||10,2>I||36<I)throw Error("radix out of range: "+I);if(C(this))return"0";if(k(this))return"-"+D(this).toString(I);for(var p=d(Math.pow(I,6)),y=this,E="";;){var w=Y(y,p).g;y=j(y,w.j(p));var R=((0<y.g.length?y.g[0]:y.h)>>>0).toString(I);if(y=w,C(y))return R+E;for(;6>R.length;)R="0"+R;E=R+E}},r.i=function(I){return 0>I?0:I<this.g.length?this.g[I]:this.h};function C(I){if(I.h!=0)return!1;for(var p=0;p<I.g.length;p++)if(I.g[p]!=0)return!1;return!0}function k(I){return I.h==-1}r.l=function(I){return I=j(this,I),k(I)?-1:C(I)?0:1};function D(I){for(var p=I.g.length,y=[],E=0;E<p;E++)y[E]=~I.g[E];return new a(y,~I.h).add(T)}r.abs=function(){return k(this)?D(this):this},r.add=function(I){for(var p=Math.max(this.g.length,I.g.length),y=[],E=0,w=0;w<=p;w++){var R=E+(this.i(w)&65535)+(I.i(w)&65535),_=(R>>>16)+(this.i(w)>>>16)+(I.i(w)>>>16);E=_>>>16,R&=65535,_&=65535,y[w]=_<<16|R}return new a(y,y[y.length-1]&-2147483648?-1:0)};function j(I,p){return I.add(D(p))}r.j=function(I){if(C(this)||C(I))return g;if(k(this))return k(I)?D(this).j(D(I)):D(D(this).j(I));if(k(I))return D(this.j(D(I)));if(0>this.l(P)&&0>I.l(P))return d(this.m()*I.m());for(var p=this.g.length+I.g.length,y=[],E=0;E<2*p;E++)y[E]=0;for(E=0;E<this.g.length;E++)for(var w=0;w<I.g.length;w++){var R=this.i(E)>>>16,_=this.i(E)&65535,Ht=I.i(w)>>>16,Qn=I.i(w)&65535;y[2*E+2*w]+=_*Qn,z(y,2*E+2*w),y[2*E+2*w+1]+=R*Qn,z(y,2*E+2*w+1),y[2*E+2*w+1]+=_*Ht,z(y,2*E+2*w+1),y[2*E+2*w+2]+=R*Ht,z(y,2*E+2*w+2)}for(E=0;E<p;E++)y[E]=y[2*E+1]<<16|y[2*E];for(E=p;E<2*p;E++)y[E]=0;return new a(y,0)};function z(I,p){for(;(I[p]&65535)!=I[p];)I[p+1]+=I[p]>>>16,I[p]&=65535,p++}function q(I,p){this.g=I,this.h=p}function Y(I,p){if(C(p))throw Error("division by zero");if(C(I))return new q(g,g);if(k(I))return p=Y(D(I),p),new q(D(p.g),D(p.h));if(k(p))return p=Y(I,D(p)),new q(D(p.g),p.h);if(30<I.g.length){if(k(I)||k(p))throw Error("slowDivide_ only works with positive integers.");for(var y=T,E=p;0>=E.l(I);)y=tt(y),E=tt(E);var w=Q(y,1),R=Q(E,1);for(E=Q(E,2),y=Q(y,2);!C(E);){var _=R.add(E);0>=_.l(I)&&(w=w.add(y),R=_),E=Q(E,1),y=Q(y,1)}return p=j(I,w.j(p)),new q(w,p)}for(w=g;0<=I.l(p);){for(y=Math.max(1,Math.floor(I.m()/p.m())),E=Math.ceil(Math.log(y)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),R=d(y),_=R.j(p);k(_)||0<_.l(I);)y-=E,R=d(y),_=R.j(p);C(R)&&(R=T),w=w.add(R),I=j(I,_)}return new q(w,I)}r.A=function(I){return Y(this,I).h},r.and=function(I){for(var p=Math.max(this.g.length,I.g.length),y=[],E=0;E<p;E++)y[E]=this.i(E)&I.i(E);return new a(y,this.h&I.h)},r.or=function(I){for(var p=Math.max(this.g.length,I.g.length),y=[],E=0;E<p;E++)y[E]=this.i(E)|I.i(E);return new a(y,this.h|I.h)},r.xor=function(I){for(var p=Math.max(this.g.length,I.g.length),y=[],E=0;E<p;E++)y[E]=this.i(E)^I.i(E);return new a(y,this.h^I.h)};function tt(I){for(var p=I.g.length+1,y=[],E=0;E<p;E++)y[E]=I.i(E)<<1|I.i(E-1)>>>31;return new a(y,I.h)}function Q(I,p){var y=p>>5;p%=32;for(var E=I.g.length-y,w=[],R=0;R<E;R++)w[R]=0<p?I.i(R+y)>>>p|I.i(R+y+1)<<32-p:I.i(R+y);return new a(w,I.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,ll=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=f,pe=a}).apply(typeof Bu<"u"?Bu:typeof self<"u"?self:typeof window<"u"?window:{});var ps=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var hl,gr,dl,vs,io,fl,ml,gl;(function(){var r,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,c,h){return o==Array.prototype||o==Object.prototype||(o[c]=h.value),o};function e(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof ps=="object"&&ps];for(var c=0;c<o.length;++c){var h=o[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var n=e(this);function s(o,c){if(c)t:{var h=n;o=o.split(".");for(var m=0;m<o.length-1;m++){var A=o[m];if(!(A in h))break t;h=h[A]}o=o[o.length-1],m=h[o],c=c(m),c!=m&&c!=null&&t(h,o,{configurable:!0,writable:!0,value:c})}}function i(o,c){o instanceof String&&(o+="");var h=0,m=!1,A={next:function(){if(!m&&h<o.length){var S=h++;return{value:c(S,o[S]),done:!1}}return m=!0,{done:!0,value:void 0}}};return A[Symbol.iterator]=function(){return A},A}s("Array.prototype.values",function(o){return o||function(){return i(this,function(c,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},u=this||self;function l(o){var c=typeof o;return c=c!="object"?c:o?Array.isArray(o)?"array":c:"null",c=="array"||c=="object"&&typeof o.length=="number"}function d(o){var c=typeof o;return c=="object"&&o!=null||c=="function"}function f(o,c,h){return o.call.apply(o.bind,arguments)}function g(o,c,h){if(!o)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var A=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(A,m),o.apply(c,A)}}return function(){return o.apply(c,arguments)}}function T(o,c,h){return T=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,T.apply(null,arguments)}function P(o,c){var h=Array.prototype.slice.call(arguments,1);return function(){var m=h.slice();return m.push.apply(m,arguments),o.apply(this,m)}}function C(o,c){function h(){}h.prototype=c.prototype,o.aa=c.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(m,A,S){for(var N=Array(arguments.length-2),Z=2;Z<arguments.length;Z++)N[Z-2]=arguments[Z];return c.prototype[A].apply(m,N)}}function k(o){const c=o.length;if(0<c){const h=Array(c);for(let m=0;m<c;m++)h[m]=o[m];return h}return[]}function D(o,c){for(let h=1;h<arguments.length;h++){const m=arguments[h];if(l(m)){const A=o.length||0,S=m.length||0;o.length=A+S;for(let N=0;N<S;N++)o[A+N]=m[N]}else o.push(m)}}class j{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function z(o){return/^[\s\xa0]*$/.test(o)}function q(){var o=u.navigator;return o&&(o=o.userAgent)?o:""}function Y(o){return Y[" "](o),o}Y[" "]=function(){};var tt=q().indexOf("Gecko")!=-1&&!(q().toLowerCase().indexOf("webkit")!=-1&&q().indexOf("Edge")==-1)&&!(q().indexOf("Trident")!=-1||q().indexOf("MSIE")!=-1)&&q().indexOf("Edge")==-1;function Q(o,c,h){for(const m in o)c.call(h,o[m],m,o)}function I(o,c){for(const h in o)c.call(void 0,o[h],h,o)}function p(o){const c={};for(const h in o)c[h]=o[h];return c}const y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(o,c){let h,m;for(let A=1;A<arguments.length;A++){m=arguments[A];for(h in m)o[h]=m[h];for(let S=0;S<y.length;S++)h=y[S],Object.prototype.hasOwnProperty.call(m,h)&&(o[h]=m[h])}}function w(o){var c=1;o=o.split(":");const h=[];for(;0<c&&o.length;)h.push(o.shift()),c--;return o.length&&h.push(o.join(":")),h}function R(o){u.setTimeout(()=>{throw o},0)}function _(){var o=Pi;let c=null;return o.g&&(c=o.g,o.g=o.g.next,o.g||(o.h=null),c.next=null),c}class Ht{constructor(){this.h=this.g=null}add(c,h){const m=Qn.get();m.set(c,h),this.h?this.h.next=m:this.g=m,this.h=m}}var Qn=new j(()=>new Nd,o=>o.reset());class Nd{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Wn,Hn=!1,Pi=new Ht,qa=()=>{const o=u.Promise.resolve(void 0);Wn=()=>{o.then(Md)}};var Md=()=>{for(var o;o=_();){try{o.h.call(o.g)}catch(h){R(h)}var c=Qn;c.j(o),100>c.h&&(c.h++,o.next=c.g,c.g=o)}Hn=!1};function ie(){this.s=this.s,this.C=this.C}ie.prototype.s=!1,ie.prototype.ma=function(){this.s||(this.s=!0,this.N())},ie.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Et(o,c){this.type=o,this.g=this.target=c,this.defaultPrevented=!1}Et.prototype.h=function(){this.defaultPrevented=!0};var Fd=(function(){if(!u.addEventListener||!Object.defineProperty)return!1;var o=!1,c=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const h=()=>{};u.addEventListener("test",h,c),u.removeEventListener("test",h,c)}catch{}return o})();function Yn(o,c){if(Et.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,m=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=c,c=o.relatedTarget){if(tt){t:{try{Y(c.nodeName);var A=!0;break t}catch{}A=!1}A||(c=null)}}else h=="mouseover"?c=o.fromElement:h=="mouseout"&&(c=o.toElement);this.relatedTarget=c,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Od[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&Yn.aa.h.call(this)}}C(Yn,Et);var Od={2:"touch",3:"pen",4:"mouse"};Yn.prototype.h=function(){Yn.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Xr="closure_listenable_"+(1e6*Math.random()|0),Ld=0;function Ud(o,c,h,m,A){this.listener=o,this.proxy=null,this.src=c,this.type=h,this.capture=!!m,this.ha=A,this.key=++Ld,this.da=this.fa=!1}function Jr(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Zr(o){this.src=o,this.g={},this.h=0}Zr.prototype.add=function(o,c,h,m,A){var S=o.toString();o=this.g[S],o||(o=this.g[S]=[],this.h++);var N=bi(o,c,m,A);return-1<N?(c=o[N],h||(c.fa=!1)):(c=new Ud(c,this.src,S,!!m,A),c.fa=h,o.push(c)),c};function Si(o,c){var h=c.type;if(h in o.g){var m=o.g[h],A=Array.prototype.indexOf.call(m,c,void 0),S;(S=0<=A)&&Array.prototype.splice.call(m,A,1),S&&(Jr(c),o.g[h].length==0&&(delete o.g[h],o.h--))}}function bi(o,c,h,m){for(var A=0;A<o.length;++A){var S=o[A];if(!S.da&&S.listener==c&&S.capture==!!h&&S.ha==m)return A}return-1}var Ci="closure_lm_"+(1e6*Math.random()|0),xi={};function Ba(o,c,h,m,A){if(Array.isArray(c)){for(var S=0;S<c.length;S++)Ba(o,c[S],h,m,A);return null}return h=Ga(h),o&&o[Xr]?o.K(c,h,d(m)?!!m.capture:!1,A):qd(o,c,h,!1,m,A)}function qd(o,c,h,m,A,S){if(!c)throw Error("Invalid event type");var N=d(A)?!!A.capture:!!A,Z=ki(o);if(Z||(o[Ci]=Z=new Zr(o)),h=Z.add(c,h,m,N,S),h.proxy)return h;if(m=Bd(),h.proxy=m,m.src=o,m.listener=h,o.addEventListener)Fd||(A=N),A===void 0&&(A=!1),o.addEventListener(c.toString(),m,A);else if(o.attachEvent)o.attachEvent(za(c.toString()),m);else if(o.addListener&&o.removeListener)o.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Bd(){function o(h){return c.call(o.src,o.listener,h)}const c=jd;return o}function ja(o,c,h,m,A){if(Array.isArray(c))for(var S=0;S<c.length;S++)ja(o,c[S],h,m,A);else m=d(m)?!!m.capture:!!m,h=Ga(h),o&&o[Xr]?(o=o.i,c=String(c).toString(),c in o.g&&(S=o.g[c],h=bi(S,h,m,A),-1<h&&(Jr(S[h]),Array.prototype.splice.call(S,h,1),S.length==0&&(delete o.g[c],o.h--)))):o&&(o=ki(o))&&(c=o.g[c.toString()],o=-1,c&&(o=bi(c,h,m,A)),(h=-1<o?c[o]:null)&&Di(h))}function Di(o){if(typeof o!="number"&&o&&!o.da){var c=o.src;if(c&&c[Xr])Si(c.i,o);else{var h=o.type,m=o.proxy;c.removeEventListener?c.removeEventListener(h,m,o.capture):c.detachEvent?c.detachEvent(za(h),m):c.addListener&&c.removeListener&&c.removeListener(m),(h=ki(c))?(Si(h,o),h.h==0&&(h.src=null,c[Ci]=null)):Jr(o)}}}function za(o){return o in xi?xi[o]:xi[o]="on"+o}function jd(o,c){if(o.da)o=!0;else{c=new Yn(c,this);var h=o.listener,m=o.ha||o.src;o.fa&&Di(o),o=h.call(m,c)}return o}function ki(o){return o=o[Ci],o instanceof Zr?o:null}var Ni="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ga(o){return typeof o=="function"?o:(o[Ni]||(o[Ni]=function(c){return o.handleEvent(c)}),o[Ni])}function wt(){ie.call(this),this.i=new Zr(this),this.M=this,this.F=null}C(wt,ie),wt.prototype[Xr]=!0,wt.prototype.removeEventListener=function(o,c,h,m){ja(this,o,c,h,m)};function St(o,c){var h,m=o.F;if(m)for(h=[];m;m=m.F)h.push(m);if(o=o.M,m=c.type||c,typeof c=="string")c=new Et(c,o);else if(c instanceof Et)c.target=c.target||o;else{var A=c;c=new Et(m,o),E(c,A)}if(A=!0,h)for(var S=h.length-1;0<=S;S--){var N=c.g=h[S];A=ts(N,m,!0,c)&&A}if(N=c.g=o,A=ts(N,m,!0,c)&&A,A=ts(N,m,!1,c)&&A,h)for(S=0;S<h.length;S++)N=c.g=h[S],A=ts(N,m,!1,c)&&A}wt.prototype.N=function(){if(wt.aa.N.call(this),this.i){var o=this.i,c;for(c in o.g){for(var h=o.g[c],m=0;m<h.length;m++)Jr(h[m]);delete o.g[c],o.h--}}this.F=null},wt.prototype.K=function(o,c,h,m){return this.i.add(String(o),c,!1,h,m)},wt.prototype.L=function(o,c,h,m){return this.i.add(String(o),c,!0,h,m)};function ts(o,c,h,m){if(c=o.i.g[String(c)],!c)return!0;c=c.concat();for(var A=!0,S=0;S<c.length;++S){var N=c[S];if(N&&!N.da&&N.capture==h){var Z=N.listener,yt=N.ha||N.src;N.fa&&Si(o.i,N),A=Z.call(yt,m)!==!1&&A}}return A&&!m.defaultPrevented}function Ka(o,c,h){if(typeof o=="function")h&&(o=T(o,h));else if(o&&typeof o.handleEvent=="function")o=T(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:u.setTimeout(o,c||0)}function $a(o){o.g=Ka(()=>{o.g=null,o.i&&(o.i=!1,$a(o))},o.l);const c=o.h;o.h=null,o.m.apply(null,c)}class zd extends ie{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:$a(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Xn(o){ie.call(this),this.h=o,this.g={}}C(Xn,ie);var Qa=[];function Wa(o){Q(o.g,function(c,h){this.g.hasOwnProperty(h)&&Di(c)},o),o.g={}}Xn.prototype.N=function(){Xn.aa.N.call(this),Wa(this)},Xn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Mi=u.JSON.stringify,Gd=u.JSON.parse,Kd=class{stringify(o){return u.JSON.stringify(o,void 0)}parse(o){return u.JSON.parse(o,void 0)}};function Fi(){}Fi.prototype.h=null;function Ha(o){return o.h||(o.h=o.i())}function Ya(){}var Jn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Oi(){Et.call(this,"d")}C(Oi,Et);function Li(){Et.call(this,"c")}C(Li,Et);var Se={},Xa=null;function es(){return Xa=Xa||new wt}Se.La="serverreachability";function Ja(o){Et.call(this,Se.La,o)}C(Ja,Et);function Zn(o){const c=es();St(c,new Ja(c))}Se.STAT_EVENT="statevent";function Za(o,c){Et.call(this,Se.STAT_EVENT,o),this.stat=c}C(Za,Et);function bt(o){const c=es();St(c,new Za(c,o))}Se.Ma="timingevent";function tu(o,c){Et.call(this,Se.Ma,o),this.size=c}C(tu,Et);function tr(o,c){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){o()},c)}function er(){this.g=!0}er.prototype.xa=function(){this.g=!1};function $d(o,c,h,m,A,S){o.info(function(){if(o.g)if(S)for(var N="",Z=S.split("&"),yt=0;yt<Z.length;yt++){var H=Z[yt].split("=");if(1<H.length){var vt=H[0];H=H[1];var At=vt.split("_");N=2<=At.length&&At[1]=="type"?N+(vt+"="+H+"&"):N+(vt+"=redacted&")}}else N=null;else N=S;return"XMLHTTP REQ ("+m+") [attempt "+A+"]: "+c+`
`+h+`
`+N})}function Qd(o,c,h,m,A,S,N){o.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+A+"]: "+c+`
`+h+`
`+S+" "+N})}function sn(o,c,h,m){o.info(function(){return"XMLHTTP TEXT ("+c+"): "+Hd(o,h)+(m?" "+m:"")})}function Wd(o,c){o.info(function(){return"TIMEOUT: "+c})}er.prototype.info=function(){};function Hd(o,c){if(!o.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var m=h[o];if(!(2>m.length)){var A=m[1];if(Array.isArray(A)&&!(1>A.length)){var S=A[0];if(S!="noop"&&S!="stop"&&S!="close")for(var N=1;N<A.length;N++)A[N]=""}}}}return Mi(h)}catch{return c}}var ns={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},eu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ui;function rs(){}C(rs,Fi),rs.prototype.g=function(){return new XMLHttpRequest},rs.prototype.i=function(){return{}},Ui=new rs;function oe(o,c,h,m){this.j=o,this.i=c,this.l=h,this.R=m||1,this.U=new Xn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new nu}function nu(){this.i=null,this.g="",this.h=!1}var ru={},qi={};function Bi(o,c,h){o.L=1,o.v=as(Yt(c)),o.m=h,o.P=!0,su(o,null)}function su(o,c){o.F=Date.now(),ss(o),o.A=Yt(o.v);var h=o.A,m=o.R;Array.isArray(m)||(m=[String(m)]),yu(h.i,"t",m),o.C=0,h=o.j.J,o.h=new nu,o.g=Fu(o.j,h?c:null,!o.m),0<o.O&&(o.M=new zd(T(o.Y,o,o.g),o.O)),c=o.U,h=o.g,m=o.ca;var A="readystatechange";Array.isArray(A)||(A&&(Qa[0]=A.toString()),A=Qa);for(var S=0;S<A.length;S++){var N=Ba(h,A[S],m||c.handleEvent,!1,c.h||c);if(!N)break;c.g[N.key]=N}c=o.H?p(o.H):{},o.m?(o.u||(o.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,c)):(o.u="GET",o.g.ea(o.A,o.u,null,c)),Zn(),$d(o.i,o.u,o.A,o.l,o.R,o.m)}oe.prototype.ca=function(o){o=o.target;const c=this.M;c&&Xt(o)==3?c.j():this.Y(o)},oe.prototype.Y=function(o){try{if(o==this.g)t:{const At=Xt(this.g);var c=this.g.Ba();const un=this.g.Z();if(!(3>At)&&(At!=3||this.g&&(this.h.h||this.g.oa()||Ru(this.g)))){this.J||At!=4||c==7||(c==8||0>=un?Zn(3):Zn(2)),ji(this);var h=this.g.Z();this.X=h;e:if(iu(this)){var m=Ru(this.g);o="";var A=m.length,S=Xt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){be(this),nr(this);var N="";break e}this.h.i=new u.TextDecoder}for(c=0;c<A;c++)this.h.h=!0,o+=this.h.i.decode(m[c],{stream:!(S&&c==A-1)});m.length=0,this.h.g+=o,this.C=0,N=this.h.g}else N=this.g.oa();if(this.o=h==200,Qd(this.i,this.u,this.A,this.l,this.R,At,h),this.o){if(this.T&&!this.K){e:{if(this.g){var Z,yt=this.g;if((Z=yt.g?yt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!z(Z)){var H=Z;break e}}H=null}if(h=H)sn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,zi(this,h);else{this.o=!1,this.s=3,bt(12),be(this),nr(this);break t}}if(this.P){h=!0;let qt;for(;!this.J&&this.C<N.length;)if(qt=Yd(this,N),qt==qi){At==4&&(this.s=4,bt(14),h=!1),sn(this.i,this.l,null,"[Incomplete Response]");break}else if(qt==ru){this.s=4,bt(15),sn(this.i,this.l,N,"[Invalid Chunk]"),h=!1;break}else sn(this.i,this.l,qt,null),zi(this,qt);if(iu(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),At!=4||N.length!=0||this.h.h||(this.s=1,bt(16),h=!1),this.o=this.o&&h,!h)sn(this.i,this.l,N,"[Invalid Chunked Response]"),be(this),nr(this);else if(0<N.length&&!this.W){this.W=!0;var vt=this.j;vt.g==this&&vt.ba&&!vt.M&&(vt.j.info("Great, no buffering proxy detected. Bytes received: "+N.length),Hi(vt),vt.M=!0,bt(11))}}else sn(this.i,this.l,N,null),zi(this,N);At==4&&be(this),this.o&&!this.J&&(At==4?Du(this.j,this):(this.o=!1,ss(this)))}else mf(this.g),h==400&&0<N.indexOf("Unknown SID")?(this.s=3,bt(12)):(this.s=0,bt(13)),be(this),nr(this)}}}catch{}finally{}};function iu(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Yd(o,c){var h=o.C,m=c.indexOf(`
`,h);return m==-1?qi:(h=Number(c.substring(h,m)),isNaN(h)?ru:(m+=1,m+h>c.length?qi:(c=c.slice(m,m+h),o.C=m+h,c)))}oe.prototype.cancel=function(){this.J=!0,be(this)};function ss(o){o.S=Date.now()+o.I,ou(o,o.I)}function ou(o,c){if(o.B!=null)throw Error("WatchDog timer not null");o.B=tr(T(o.ba,o),c)}function ji(o){o.B&&(u.clearTimeout(o.B),o.B=null)}oe.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Wd(this.i,this.A),this.L!=2&&(Zn(),bt(17)),be(this),this.s=2,nr(this)):ou(this,this.S-o)};function nr(o){o.j.G==0||o.J||Du(o.j,o)}function be(o){ji(o);var c=o.M;c&&typeof c.ma=="function"&&c.ma(),o.M=null,Wa(o.U),o.g&&(c=o.g,o.g=null,c.abort(),c.ma())}function zi(o,c){try{var h=o.j;if(h.G!=0&&(h.g==o||Gi(h.h,o))){if(!o.K&&Gi(h.h,o)&&h.G==3){try{var m=h.Da.g.parse(c)}catch{m=null}if(Array.isArray(m)&&m.length==3){var A=m;if(A[0]==0){t:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)fs(h),hs(h);else break t;Wi(h),bt(18)}}else h.za=A[1],0<h.za-h.T&&37500>A[2]&&h.F&&h.v==0&&!h.C&&(h.C=tr(T(h.Za,h),6e3));if(1>=cu(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else xe(h,11)}else if((o.K||h.g==o)&&fs(h),!z(c))for(A=h.Da.g.parse(c),c=0;c<A.length;c++){let H=A[c];if(h.T=H[0],H=H[1],h.G==2)if(H[0]=="c"){h.K=H[1],h.ia=H[2];const vt=H[3];vt!=null&&(h.la=vt,h.j.info("VER="+h.la));const At=H[4];At!=null&&(h.Aa=At,h.j.info("SVER="+h.Aa));const un=H[5];un!=null&&typeof un=="number"&&0<un&&(m=1.5*un,h.L=m,h.j.info("backChannelRequestTimeoutMs_="+m)),m=h;const qt=o.g;if(qt){const gs=qt.g?qt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(gs){var S=m.h;S.g||gs.indexOf("spdy")==-1&&gs.indexOf("quic")==-1&&gs.indexOf("h2")==-1||(S.j=S.l,S.g=new Set,S.h&&(Ki(S,S.h),S.h=null))}if(m.D){const Yi=qt.g?qt.g.getResponseHeader("X-HTTP-Session-Id"):null;Yi&&(m.ya=Yi,nt(m.I,m.D,Yi))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),m=h;var N=o;if(m.qa=Mu(m,m.J?m.ia:null,m.W),N.K){lu(m.h,N);var Z=N,yt=m.L;yt&&(Z.I=yt),Z.B&&(ji(Z),ss(Z)),m.g=N}else Cu(m);0<h.i.length&&ds(h)}else H[0]!="stop"&&H[0]!="close"||xe(h,7);else h.G==3&&(H[0]=="stop"||H[0]=="close"?H[0]=="stop"?xe(h,7):Qi(h):H[0]!="noop"&&h.l&&h.l.ta(H),h.v=0)}}Zn(4)}catch{}}var Xd=class{constructor(o,c){this.g=o,this.map=c}};function au(o){this.l=o||10,u.PerformanceNavigationTiming?(o=u.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function uu(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function cu(o){return o.h?1:o.g?o.g.size:0}function Gi(o,c){return o.h?o.h==c:o.g?o.g.has(c):!1}function Ki(o,c){o.g?o.g.add(c):o.h=c}function lu(o,c){o.h&&o.h==c?o.h=null:o.g&&o.g.has(c)&&o.g.delete(c)}au.prototype.cancel=function(){if(this.i=hu(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function hu(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let c=o.i;for(const h of o.g.values())c=c.concat(h.D);return c}return k(o.i)}function Jd(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var c=[],h=o.length,m=0;m<h;m++)c.push(o[m]);return c}c=[],h=0;for(m in o)c[h++]=o[m];return c}function Zd(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var c=[];o=o.length;for(var h=0;h<o;h++)c.push(h);return c}c=[],h=0;for(const m in o)c[h++]=m;return c}}}function du(o,c){if(o.forEach&&typeof o.forEach=="function")o.forEach(c,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,c,void 0);else for(var h=Zd(o),m=Jd(o),A=m.length,S=0;S<A;S++)c.call(void 0,m[S],h&&h[S],o)}var fu=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function tf(o,c){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var m=o[h].indexOf("="),A=null;if(0<=m){var S=o[h].substring(0,m);A=o[h].substring(m+1)}else S=o[h];c(S,A?decodeURIComponent(A.replace(/\+/g," ")):"")}}}function Ce(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Ce){this.h=o.h,is(this,o.j),this.o=o.o,this.g=o.g,os(this,o.s),this.l=o.l;var c=o.i,h=new ir;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),mu(this,h),this.m=o.m}else o&&(c=String(o).match(fu))?(this.h=!1,is(this,c[1]||"",!0),this.o=rr(c[2]||""),this.g=rr(c[3]||"",!0),os(this,c[4]),this.l=rr(c[5]||"",!0),mu(this,c[6]||"",!0),this.m=rr(c[7]||"")):(this.h=!1,this.i=new ir(null,this.h))}Ce.prototype.toString=function(){var o=[],c=this.j;c&&o.push(sr(c,gu,!0),":");var h=this.g;return(h||c=="file")&&(o.push("//"),(c=this.o)&&o.push(sr(c,gu,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(sr(h,h.charAt(0)=="/"?rf:nf,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",sr(h,of)),o.join("")};function Yt(o){return new Ce(o)}function is(o,c,h){o.j=h?rr(c,!0):c,o.j&&(o.j=o.j.replace(/:$/,""))}function os(o,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);o.s=c}else o.s=null}function mu(o,c,h){c instanceof ir?(o.i=c,af(o.i,o.h)):(h||(c=sr(c,sf)),o.i=new ir(c,o.h))}function nt(o,c,h){o.i.set(c,h)}function as(o){return nt(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function rr(o,c){return o?c?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function sr(o,c,h){return typeof o=="string"?(o=encodeURI(o).replace(c,ef),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function ef(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var gu=/[#\/\?@]/g,nf=/[#\?:]/g,rf=/[#\?]/g,sf=/[#\?@]/g,of=/#/g;function ir(o,c){this.h=this.g=null,this.i=o||null,this.j=!!c}function ae(o){o.g||(o.g=new Map,o.h=0,o.i&&tf(o.i,function(c,h){o.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}r=ir.prototype,r.add=function(o,c){ae(this),this.i=null,o=on(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(c),this.h+=1,this};function pu(o,c){ae(o),c=on(o,c),o.g.has(c)&&(o.i=null,o.h-=o.g.get(c).length,o.g.delete(c))}function _u(o,c){return ae(o),c=on(o,c),o.g.has(c)}r.forEach=function(o,c){ae(this),this.g.forEach(function(h,m){h.forEach(function(A){o.call(c,A,m,this)},this)},this)},r.na=function(){ae(this);const o=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let m=0;m<c.length;m++){const A=o[m];for(let S=0;S<A.length;S++)h.push(c[m])}return h},r.V=function(o){ae(this);let c=[];if(typeof o=="string")_u(this,o)&&(c=c.concat(this.g.get(on(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)c=c.concat(o[h])}return c},r.set=function(o,c){return ae(this),this.i=null,o=on(this,o),_u(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[c]),this.h+=1,this},r.get=function(o,c){return o?(o=this.V(o),0<o.length?String(o[0]):c):c};function yu(o,c,h){pu(o,c),0<h.length&&(o.i=null,o.g.set(on(o,c),k(h)),o.h+=h.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var m=c[h];const S=encodeURIComponent(String(m)),N=this.V(m);for(m=0;m<N.length;m++){var A=S;N[m]!==""&&(A+="="+encodeURIComponent(String(N[m]))),o.push(A)}}return this.i=o.join("&")};function on(o,c){return c=String(c),o.j&&(c=c.toLowerCase()),c}function af(o,c){c&&!o.j&&(ae(o),o.i=null,o.g.forEach(function(h,m){var A=m.toLowerCase();m!=A&&(pu(this,m),yu(this,A,h))},o)),o.j=c}function uf(o,c){const h=new er;if(u.Image){const m=new Image;m.onload=P(ue,h,"TestLoadImage: loaded",!0,c,m),m.onerror=P(ue,h,"TestLoadImage: error",!1,c,m),m.onabort=P(ue,h,"TestLoadImage: abort",!1,c,m),m.ontimeout=P(ue,h,"TestLoadImage: timeout",!1,c,m),u.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=o}else c(!1)}function cf(o,c){const h=new er,m=new AbortController,A=setTimeout(()=>{m.abort(),ue(h,"TestPingServer: timeout",!1,c)},1e4);fetch(o,{signal:m.signal}).then(S=>{clearTimeout(A),S.ok?ue(h,"TestPingServer: ok",!0,c):ue(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(A),ue(h,"TestPingServer: error",!1,c)})}function ue(o,c,h,m,A){try{A&&(A.onload=null,A.onerror=null,A.onabort=null,A.ontimeout=null),m(h)}catch{}}function lf(){this.g=new Kd}function hf(o,c,h){const m=h||"";try{du(o,function(A,S){let N=A;d(A)&&(N=Mi(A)),c.push(m+S+"="+encodeURIComponent(N))})}catch(A){throw c.push(m+"type="+encodeURIComponent("_badmap")),A}}function us(o){this.l=o.Ub||null,this.j=o.eb||!1}C(us,Fi),us.prototype.g=function(){return new cs(this.l,this.j)},us.prototype.i=(function(o){return function(){return o}})({});function cs(o,c){wt.call(this),this.D=o,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(cs,wt),r=cs.prototype,r.open=function(o,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=c,this.readyState=1,ar(this)},r.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(c.body=o),(this.D||u).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,or(this)),this.readyState=0},r.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,ar(this)),this.g&&(this.readyState=3,ar(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Tu(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Tu(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}r.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var c=o.value?o.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!o.done}))&&(this.response=this.responseText+=c)}o.done?or(this):ar(this),this.readyState==3&&Tu(this)}},r.Ra=function(o){this.g&&(this.response=this.responseText=o,or(this))},r.Qa=function(o){this.g&&(this.response=o,or(this))},r.ga=function(){this.g&&or(this)};function or(o){o.readyState=4,o.l=null,o.j=null,o.v=null,ar(o)}r.setRequestHeader=function(o,c){this.u.append(o,c)},r.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=c.next();return o.join(`\r
`)};function ar(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(cs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Iu(o){let c="";return Q(o,function(h,m){c+=m,c+=":",c+=h,c+=`\r
`}),c}function $i(o,c,h){t:{for(m in h){var m=!1;break t}m=!0}m||(h=Iu(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):nt(o,c,h))}function ut(o){wt.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(ut,wt);var df=/^https?$/i,ff=["POST","PUT"];r=ut.prototype,r.Ha=function(o){this.J=o},r.ea=function(o,c,h,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);c=c?c.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ui.g(),this.v=this.o?Ha(this.o):Ha(Ui),this.g.onreadystatechange=T(this.Ea,this);try{this.B=!0,this.g.open(c,String(o),!0),this.B=!1}catch(S){Eu(this,S);return}if(o=h||"",h=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var A in m)h.set(A,m[A]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(const S of m.keys())h.set(S,m.get(S));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(h.keys()).find(S=>S.toLowerCase()=="content-type"),A=u.FormData&&o instanceof u.FormData,!(0<=Array.prototype.indexOf.call(ff,c,void 0))||m||A||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[S,N]of h)this.g.setRequestHeader(S,N);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Au(this),this.u=!0,this.g.send(o),this.u=!1}catch(S){Eu(this,S)}};function Eu(o,c){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=c,o.m=5,wu(o),ls(o)}function wu(o){o.A||(o.A=!0,St(o,"complete"),St(o,"error"))}r.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,St(this,"complete"),St(this,"abort"),ls(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ls(this,!0)),ut.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?vu(this):this.bb())},r.bb=function(){vu(this)};function vu(o){if(o.h&&typeof a<"u"&&(!o.v[1]||Xt(o)!=4||o.Z()!=2)){if(o.u&&Xt(o)==4)Ka(o.Ea,0,o);else if(St(o,"readystatechange"),Xt(o)==4){o.h=!1;try{const N=o.Z();t:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break t;default:c=!1}var h;if(!(h=c)){var m;if(m=N===0){var A=String(o.D).match(fu)[1]||null;!A&&u.self&&u.self.location&&(A=u.self.location.protocol.slice(0,-1)),m=!df.test(A?A.toLowerCase():"")}h=m}if(h)St(o,"complete"),St(o,"success");else{o.m=6;try{var S=2<Xt(o)?o.g.statusText:""}catch{S=""}o.l=S+" ["+o.Z()+"]",wu(o)}}finally{ls(o)}}}}function ls(o,c){if(o.g){Au(o);const h=o.g,m=o.v[0]?()=>{}:null;o.g=null,o.v=null,c||St(o,"ready");try{h.onreadystatechange=m}catch{}}}function Au(o){o.I&&(u.clearTimeout(o.I),o.I=null)}r.isActive=function(){return!!this.g};function Xt(o){return o.g?o.g.readyState:0}r.Z=function(){try{return 2<Xt(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(o){if(this.g){var c=this.g.responseText;return o&&c.indexOf(o)==0&&(c=c.substring(o.length)),Gd(c)}};function Ru(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function mf(o){const c={};o=(o.g&&2<=Xt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<o.length;m++){if(z(o[m]))continue;var h=w(o[m]);const A=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const S=c[A]||[];c[A]=S,S.push(h)}I(c,function(m){return m.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function ur(o,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||c}function Vu(o){this.Aa=0,this.i=[],this.j=new er,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=ur("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=ur("baseRetryDelayMs",5e3,o),this.cb=ur("retryDelaySeedMs",1e4,o),this.Wa=ur("forwardChannelMaxRetries",2,o),this.wa=ur("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new au(o&&o.concurrentRequestLimit),this.Da=new lf,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=Vu.prototype,r.la=8,r.G=1,r.connect=function(o,c,h,m){bt(0),this.W=o,this.H=c||{},h&&m!==void 0&&(this.H.OSID=h,this.H.OAID=m),this.F=this.X,this.I=Mu(this,null,this.W),ds(this)};function Qi(o){if(Pu(o),o.G==3){var c=o.U++,h=Yt(o.I);if(nt(h,"SID",o.K),nt(h,"RID",c),nt(h,"TYPE","terminate"),cr(o,h),c=new oe(o,o.j,c),c.L=2,c.v=as(Yt(h)),h=!1,u.navigator&&u.navigator.sendBeacon)try{h=u.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&u.Image&&(new Image().src=c.v,h=!0),h||(c.g=Fu(c.j,null),c.g.ea(c.v)),c.F=Date.now(),ss(c)}Nu(o)}function hs(o){o.g&&(Hi(o),o.g.cancel(),o.g=null)}function Pu(o){hs(o),o.u&&(u.clearTimeout(o.u),o.u=null),fs(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&u.clearTimeout(o.s),o.s=null)}function ds(o){if(!uu(o.h)&&!o.s){o.s=!0;var c=o.Ga;Wn||qa(),Hn||(Wn(),Hn=!0),Pi.add(c,o),o.B=0}}function gf(o,c){return cu(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=c.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=tr(T(o.Ga,o,c),ku(o,o.B)),o.B++,!0)}r.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const A=new oe(this,this.j,o);let S=this.o;if(this.S&&(S?(S=p(S),E(S,this.S)):S=this.S),this.m!==null||this.O||(A.H=S,S=null),this.P)t:{for(var c=0,h=0;h<this.i.length;h++){e:{var m=this.i[h];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break e}m=void 0}if(m===void 0)break;if(c+=m,4096<c){c=h;break t}if(c===4096||h===this.i.length-1){c=h+1;break t}}c=1e3}else c=1e3;c=bu(this,A,c),h=Yt(this.I),nt(h,"RID",o),nt(h,"CVER",22),this.D&&nt(h,"X-HTTP-Session-Id",this.D),cr(this,h),S&&(this.O?c="headers="+encodeURIComponent(String(Iu(S)))+"&"+c:this.m&&$i(h,this.m,S)),Ki(this.h,A),this.Ua&&nt(h,"TYPE","init"),this.P?(nt(h,"$req",c),nt(h,"SID","null"),A.T=!0,Bi(A,h,null)):Bi(A,h,c),this.G=2}}else this.G==3&&(o?Su(this,o):this.i.length==0||uu(this.h)||Su(this))};function Su(o,c){var h;c?h=c.l:h=o.U++;const m=Yt(o.I);nt(m,"SID",o.K),nt(m,"RID",h),nt(m,"AID",o.T),cr(o,m),o.m&&o.o&&$i(m,o.m,o.o),h=new oe(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),c&&(o.i=c.D.concat(o.i)),c=bu(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),Ki(o.h,h),Bi(h,m,c)}function cr(o,c){o.H&&Q(o.H,function(h,m){nt(c,m,h)}),o.l&&du({},function(h,m){nt(c,m,h)})}function bu(o,c,h){h=Math.min(o.i.length,h);var m=o.l?T(o.l.Na,o.l,o):null;t:{var A=o.i;let S=-1;for(;;){const N=["count="+h];S==-1?0<h?(S=A[0].g,N.push("ofs="+S)):S=0:N.push("ofs="+S);let Z=!0;for(let yt=0;yt<h;yt++){let H=A[yt].g;const vt=A[yt].map;if(H-=S,0>H)S=Math.max(0,A[yt].g-100),Z=!1;else try{hf(vt,N,"req"+H+"_")}catch{m&&m(vt)}}if(Z){m=N.join("&");break t}}}return o=o.i.splice(0,h),c.D=o,m}function Cu(o){if(!o.g&&!o.u){o.Y=1;var c=o.Fa;Wn||qa(),Hn||(Wn(),Hn=!0),Pi.add(c,o),o.v=0}}function Wi(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=tr(T(o.Fa,o),ku(o,o.v)),o.v++,!0)}r.Fa=function(){if(this.u=null,xu(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=tr(T(this.ab,this),o)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,bt(10),hs(this),xu(this))};function Hi(o){o.A!=null&&(u.clearTimeout(o.A),o.A=null)}function xu(o){o.g=new oe(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var c=Yt(o.qa);nt(c,"RID","rpc"),nt(c,"SID",o.K),nt(c,"AID",o.T),nt(c,"CI",o.F?"0":"1"),!o.F&&o.ja&&nt(c,"TO",o.ja),nt(c,"TYPE","xmlhttp"),cr(o,c),o.m&&o.o&&$i(c,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=as(Yt(c)),h.m=null,h.P=!0,su(h,o)}r.Za=function(){this.C!=null&&(this.C=null,hs(this),Wi(this),bt(19))};function fs(o){o.C!=null&&(u.clearTimeout(o.C),o.C=null)}function Du(o,c){var h=null;if(o.g==c){fs(o),Hi(o),o.g=null;var m=2}else if(Gi(o.h,c))h=c.D,lu(o.h,c),m=1;else return;if(o.G!=0){if(c.o)if(m==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var A=o.B;m=es(),St(m,new tu(m,h)),ds(o)}else Cu(o);else if(A=c.s,A==3||A==0&&0<c.X||!(m==1&&gf(o,c)||m==2&&Wi(o)))switch(h&&0<h.length&&(c=o.h,c.i=c.i.concat(h)),A){case 1:xe(o,5);break;case 4:xe(o,10);break;case 3:xe(o,6);break;default:xe(o,2)}}}function ku(o,c){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*c}function xe(o,c){if(o.j.info("Error code "+c),c==2){var h=T(o.fb,o),m=o.Xa;const A=!m;m=new Ce(m||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||is(m,"https"),as(m),A?uf(m.toString(),h):cf(m.toString(),h)}else bt(2);o.G=0,o.l&&o.l.sa(c),Nu(o),Pu(o)}r.fb=function(o){o?(this.j.info("Successfully pinged google.com"),bt(2)):(this.j.info("Failed to ping google.com"),bt(1))};function Nu(o){if(o.G=0,o.ka=[],o.l){const c=hu(o.h);(c.length!=0||o.i.length!=0)&&(D(o.ka,c),D(o.ka,o.i),o.h.i.length=0,k(o.i),o.i.length=0),o.l.ra()}}function Mu(o,c,h){var m=h instanceof Ce?Yt(h):new Ce(h);if(m.g!="")c&&(m.g=c+"."+m.g),os(m,m.s);else{var A=u.location;m=A.protocol,c=c?c+"."+A.hostname:A.hostname,A=+A.port;var S=new Ce(null);m&&is(S,m),c&&(S.g=c),A&&os(S,A),h&&(S.l=h),m=S}return h=o.D,c=o.ya,h&&c&&nt(m,h,c),nt(m,"VER",o.la),cr(o,m),m}function Fu(o,c,h){if(c&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=o.Ca&&!o.pa?new ut(new us({eb:h})):new ut(o.pa),c.Ha(o.J),c}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ou(){}r=Ou.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function ms(){}ms.prototype.g=function(o,c){return new Nt(o,c)};function Nt(o,c){wt.call(this),this.g=new Vu(c),this.l=o,this.h=c&&c.messageUrlParams||null,o=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(o?o["X-WebChannel-Content-Type"]=c.messageContentType:o={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(o?o["X-WebChannel-Client-Profile"]=c.va:o={"X-WebChannel-Client-Profile":c.va}),this.g.S=o,(o=c&&c.Sb)&&!z(o)&&(this.g.m=o),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!z(c)&&(this.g.D=c,o=this.h,o!==null&&c in o&&(o=this.h,c in o&&delete o[c])),this.j=new an(this)}C(Nt,wt),Nt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Nt.prototype.close=function(){Qi(this.g)},Nt.prototype.o=function(o){var c=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=Mi(o),o=h);c.i.push(new Xd(c.Ya++,o)),c.G==3&&ds(c)},Nt.prototype.N=function(){this.g.l=null,delete this.j,Qi(this.g),delete this.g,Nt.aa.N.call(this)};function Lu(o){Oi.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var c=o.__sm__;if(c){t:{for(const h in c){o=h;break t}o=void 0}(this.i=o)&&(o=this.i,c=c!==null&&o in c?c[o]:void 0),this.data=c}else this.data=o}C(Lu,Oi);function Uu(){Li.call(this),this.status=1}C(Uu,Li);function an(o){this.g=o}C(an,Ou),an.prototype.ua=function(){St(this.g,"a")},an.prototype.ta=function(o){St(this.g,new Lu(o))},an.prototype.sa=function(o){St(this.g,new Uu)},an.prototype.ra=function(){St(this.g,"b")},ms.prototype.createWebChannel=ms.prototype.g,Nt.prototype.send=Nt.prototype.o,Nt.prototype.open=Nt.prototype.m,Nt.prototype.close=Nt.prototype.close,gl=function(){return new ms},ml=function(){return es()},fl=Se,io={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ns.NO_ERROR=0,ns.TIMEOUT=8,ns.HTTP_ERROR=6,vs=ns,eu.COMPLETE="complete",dl=eu,Ya.EventType=Jn,Jn.OPEN="a",Jn.CLOSE="b",Jn.ERROR="c",Jn.MESSAGE="d",wt.prototype.listen=wt.prototype.K,gr=Ya,ut.prototype.listenOnce=ut.prototype.L,ut.prototype.getLastError=ut.prototype.Ka,ut.prototype.getLastErrorCode=ut.prototype.Ba,ut.prototype.getStatus=ut.prototype.Z,ut.prototype.getResponseJson=ut.prototype.Oa,ut.prototype.getResponseText=ut.prototype.oa,ut.prototype.send=ut.prototype.ea,ut.prototype.setWithCredentials=ut.prototype.Ha,hl=ut}).apply(typeof ps<"u"?ps:typeof self<"u"?self:typeof window<"u"?window:{});const ju="@firebase/firestore",zu="4.7.10";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gt{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}gt.UNAUTHENTICATED=new gt(null),gt.GOOGLE_CREDENTIALS=new gt("google-credentials-uid"),gt.FIRST_PARTY=new gt("first-party-uid"),gt.MOCK_USER=new gt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Un="11.5.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const je=new pf("@firebase/firestore");function gn(){return je.logLevel}function b(r,...t){if(je.logLevel<=Jt.DEBUG){const e=t.map(ko);je.debug(`Firestore (${Un}): ${r}`,...e)}}function ct(r,...t){if(je.logLevel<=Jt.ERROR){const e=t.map(ko);je.error(`Firestore (${Un}): ${r}`,...e)}}function wn(r,...t){if(je.logLevel<=Jt.WARN){const e=t.map(ko);je.warn(`Firestore (${Un}): ${r}`,...e)}}function ko(r){if(typeof r=="string")return r;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(e){return JSON.stringify(e)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F(r="Unexpected state"){const t=`FIRESTORE (${Un}) INTERNAL ASSERTION FAILED: `+r;throw ct(t),new Error(t)}function L(r,t){r||F()}function O(r,t){return r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class x extends If{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ut{constructor(){this.promise=new Promise(((t,e)=>{this.resolve=t,this.reject=e}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pl{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class Rf{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable((()=>e(gt.UNAUTHENTICATED)))}shutdown(){}}class Vf{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable((()=>e(this.token.user)))}shutdown(){this.changeListener=null}}class Pf{constructor(t){this.t=t,this.currentUser=gt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){L(this.o===void 0);let n=this.i;const s=l=>this.i!==n?(n=this.i,e(l)):Promise.resolve();let i=new Ut;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Ut,t.enqueueRetryable((()=>s(this.currentUser)))};const a=()=>{const l=i;t.enqueueRetryable((async()=>{await l.promise,await s(this.currentUser)}))},u=l=>{b("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>u(l))),setTimeout((()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?u(l):(b("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Ut)}}),0),a()}getToken(){const t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then((n=>this.i!==t?(b("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(L(typeof n.accessToken=="string"),new pl(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const t=this.auth&&this.auth.getUid();return L(t===null||typeof t=="string"),new gt(t)}}class Sf{constructor(t,e,n){this.l=t,this.h=e,this.P=n,this.type="FirstParty",this.user=gt.FIRST_PARTY,this.T=new Map}I(){return this.P?this.P():null}get headers(){this.T.set("X-Goog-AuthUser",this.l);const t=this.I();return t&&this.T.set("Authorization",t),this.h&&this.T.set("X-Goog-Iam-Authorization-Token",this.h),this.T}}class bf{constructor(t,e,n){this.l=t,this.h=e,this.P=n}getToken(){return Promise.resolve(new Sf(this.l,this.h,this.P))}start(t,e){t.enqueueRetryable((()=>e(gt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Gu{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Cf{constructor(t,e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null,this.V=null,Tf(t)&&t.settings.appCheckToken&&(this.V=t.settings.appCheckToken)}start(t,e){L(this.o===void 0);const n=i=>{i.error!=null&&b("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.R;return this.R=i.token,b("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?e(i.token):Promise.resolve()};this.o=i=>{t.enqueueRetryable((()=>n(i)))};const s=i=>{b("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):b("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.V)return Promise.resolve(new Gu(this.V));const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then((e=>e?(L(typeof e.token=="string"),this.R=e.token,new Gu(e.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xf(r){const t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(r);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let n=0;n<r;n++)e[n]=Math.floor(256*Math.random());return e}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _l(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yl{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const s=xf(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<e&&(n+=t.charAt(s[i]%62))}return n}}function B(r,t){return r<t?-1:r>t?1:0}function oo(r,t){let e=0;for(;e<r.length&&e<t.length;){const n=r.codePointAt(e),s=t.codePointAt(e);if(n!==s){if(n<128&&s<128)return B(n,s);{const i=_l(),a=Df(i.encode(Ku(r,e)),i.encode(Ku(t,e)));return a!==0?a:B(n,s)}}e+=n>65535?2:1}return B(r.length,t.length)}function Ku(r,t){return r.codePointAt(t)>65535?r.substring(t,t+2):r.substring(t,t+1)}function Df(r,t){for(let e=0;e<r.length&&e<t.length;++e)if(r[e]!==t[e])return B(r[e],t[e]);return B(r.length,t.length)}function vn(r,t,e){return r.length===t.length&&r.every(((n,s)=>e(n,t[s])))}function Tl(r){return r+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $u=-62135596800,Qu=1e6;class at{static now(){return at.fromMillis(Date.now())}static fromDate(t){return at.fromMillis(t.getTime())}static fromMillis(t){const e=Math.floor(t/1e3),n=Math.floor((t-1e3*e)*Qu);return new at(e,n)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new x(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new x(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<$u)throw new x(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new x(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Qu}_compareTo(t){return this.seconds===t.seconds?B(this.nanoseconds,t.nanoseconds):B(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const t=this.seconds-$u;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{static fromTimestamp(t){return new U(t)}static min(){return new U(new at(0,0))}static max(){return new U(new at(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wu="__name__";class jt{constructor(t,e,n){e===void 0?e=0:e>t.length&&F(),n===void 0?n=t.length-e:n>t.length-e&&F(),this.segments=t,this.offset=e,this.len=n}get length(){return this.len}isEqual(t){return jt.comparator(this,t)===0}child(t){const e=this.segments.slice(this.offset,this.limit());return t instanceof jt?t.forEach((n=>{e.push(n)})):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,n=this.limit();e<n;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){const n=Math.min(t.length,e.length);for(let s=0;s<n;s++){const i=jt.compareSegments(t.get(s),e.get(s));if(i!==0)return i}return B(t.length,e.length)}static compareSegments(t,e){const n=jt.isNumericId(t),s=jt.isNumericId(e);return n&&!s?-1:!n&&s?1:n&&s?jt.extractNumericId(t).compare(jt.extractNumericId(e)):oo(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return pe.fromString(t.substring(4,t.length-2))}}class W extends jt{construct(t,e,n){return new W(t,e,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const e=[];for(const n of t){if(n.indexOf("//")>=0)throw new x(V.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);e.push(...n.split("/").filter((s=>s.length>0)))}return new W(e)}static emptyPath(){return new W([])}}const kf=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class ot extends jt{construct(t,e,n){return new ot(t,e,n)}static isValidIdentifier(t){return kf.test(t)}canonicalString(){return this.toArray().map((t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ot.isValidIdentifier(t)||(t="`"+t+"`"),t))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Wu}static keyField(){return new ot([Wu])}static fromServerFormat(t){const e=[];let n="",s=0;const i=()=>{if(n.length===0)throw new x(V.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(n),n=""};let a=!1;for(;s<t.length;){const u=t[s];if(u==="\\"){if(s+1===t.length)throw new x(V.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const l=t[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new x(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);n+=l,s+=2}else u==="`"?(a=!a,s++):u!=="."||a?(n+=u,s++):(i(),s++)}if(i(),a)throw new x(V.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new ot(e)}static emptyPath(){return new ot([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M{constructor(t){this.path=t}static fromPath(t){return new M(W.fromString(t))}static fromName(t){return new M(W.fromString(t).popFirst(5))}static empty(){return new M(W.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&W.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return W.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new M(new W(t.slice()))}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const An=-1;class Ms{constructor(t,e,n,s){this.indexId=t,this.collectionGroup=e,this.fields=n,this.indexState=s}}function ao(r){return r.fields.find((t=>t.kind===2))}function ke(r){return r.fields.filter((t=>t.kind!==2))}Ms.UNKNOWN_ID=-1;class As{constructor(t,e){this.fieldPath=t,this.kind=e}}class Rr{constructor(t,e){this.sequenceNumber=t,this.offset=e}static empty(){return new Rr(0,Lt.min())}}function Il(r,t){const e=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=U.fromTimestamp(n===1e9?new at(e+1,0):new at(e,n));return new Lt(s,M.empty(),t)}function El(r){return new Lt(r.readTime,r.key,An)}class Lt{constructor(t,e,n){this.readTime=t,this.documentKey=e,this.largestBatchId=n}static min(){return new Lt(U.min(),M.empty(),An)}static max(){return new Lt(U.max(),M.empty(),An)}}function No(r,t){let e=r.readTime.compareTo(t.readTime);return e!==0?e:(e=M.comparator(r.documentKey,t.documentKey),e!==0?e:B(r.largestBatchId,t.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wl="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class vl{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((t=>t()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ae(r){if(r.code!==V.FAILED_PRECONDITION||r.message!==wl)throw r;b("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t((e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)}),(e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)}))}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&F(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new v(((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(t,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(e,i).next(n,s)}}))}toPromise(){return new Promise(((t,e)=>{this.next(t,e)}))}wrapUserFunction(t){try{const e=t();return e instanceof v?e:v.resolve(e)}catch(e){return v.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction((()=>t(e))):v.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction((()=>t(e))):v.reject(e)}static resolve(t){return new v(((e,n)=>{e(t)}))}static reject(t){return new v(((e,n)=>{n(t)}))}static waitFor(t){return new v(((e,n)=>{let s=0,i=0,a=!1;t.forEach((u=>{++s,u.next((()=>{++i,a&&i===s&&e()}),(l=>n(l)))})),a=!0,i===s&&e()}))}static or(t){let e=v.resolve(!1);for(const n of t)e=e.next((s=>s?v.resolve(s):n()));return e}static forEach(t,e){const n=[];return t.forEach(((s,i)=>{n.push(e.call(this,s,i))})),this.waitFor(n)}static mapArray(t,e){return new v(((n,s)=>{const i=t.length,a=new Array(i);let u=0;for(let l=0;l<i;l++){const d=l;e(t[d]).next((f=>{a[d]=f,++u,u===i&&n(a)}),(f=>s(f)))}}))}static doWhile(t,e){return new v(((n,s)=>{const i=()=>{t()===!0?e().next((()=>{i()}),s):n()};i()}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mt="SimpleDb";class ni{static open(t,e,n,s){try{return new ni(e,t.transaction(s,n))}catch(i){throw new Tr(e,i)}}constructor(t,e){this.action=t,this.transaction=e,this.aborted=!1,this.m=new Ut,this.transaction.oncomplete=()=>{this.m.resolve()},this.transaction.onabort=()=>{e.error?this.m.reject(new Tr(t,e.error)):this.m.resolve()},this.transaction.onerror=n=>{const s=Mo(n.target.error);this.m.reject(new Tr(t,s))}}get p(){return this.m.promise}abort(t){t&&this.m.reject(t),this.aborted||(b(Mt,"Aborting transaction:",t?t.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}S(){const t=this.transaction;this.aborted||typeof t.commit!="function"||t.commit()}store(t){const e=this.transaction.objectStore(t);return new Mf(e)}}class _e{static delete(t){return b(Mt,"Removing database:",t),Me(window.indexedDB.deleteDatabase(t)).toPromise()}static D(){if(!vf())return!1;if(_e.v())return!0;const t=Ns(),e=_e.C(t),n=0<e&&e<10,s=Al(t),i=0<s&&s<4.5;return!(t.indexOf("MSIE ")>0||t.indexOf("Trident/")>0||t.indexOf("Edge/")>0||n||i)}static v(){var t;return typeof process<"u"&&((t=process.__PRIVATE_env)===null||t===void 0?void 0:t.F)==="YES"}static M(t,e){return t.store(e)}static C(t){const e=t.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=e?e[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(t,e,n){this.name=t,this.version=e,this.O=n,_e.C(Ns())===12.2&&ct("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async N(t){return this.db||(b(Mt,"Opening database:",this.name),this.db=await new Promise(((e,n)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const a=i.target.result;e(a)},s.onblocked=()=>{n(new Tr(t,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const a=i.target.error;a.name==="VersionError"?n(new x(V.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new x(V.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new Tr(t,a))},s.onupgradeneeded=i=>{b(Mt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const a=i.target.result;this.O.B(a,s.transaction,i.oldVersion,this.version).next((()=>{b(Mt,"Database upgrade to version "+this.version+" complete")}))}}))),this.L&&(this.db.onversionchange=e=>this.L(e)),this.db}k(t){this.L=t,this.db&&(this.db.onversionchange=e=>t(e))}async runTransaction(t,e,n,s){const i=e==="readonly";let a=0;for(;;){++a;try{this.db=await this.N(t);const u=ni.open(this.db,t,i?"readonly":"readwrite",n),l=s(u).next((d=>(u.S(),d))).catch((d=>(u.abort(d),v.reject(d)))).toPromise();return l.catch((()=>{})),await u.p,l}catch(u){const l=u,d=l.name!=="FirebaseError"&&a<3;if(b(Mt,"Transaction failed with error:",l.message,"Retrying:",d),this.close(),!d)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function Al(r){const t=r.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}class Nf{constructor(t){this.q=t,this.$=!1,this.U=null}get isDone(){return this.$}get K(){return this.U}set cursor(t){this.q=t}done(){this.$=!0}W(t){this.U=t}delete(){return Me(this.q.delete())}}class Tr extends x{constructor(t,e){super(V.UNAVAILABLE,`IndexedDB transaction '${t}' failed: ${e}`),this.name="IndexedDbTransactionError"}}function Re(r){return r.name==="IndexedDbTransactionError"}class Mf{constructor(t){this.store=t}put(t,e){let n;return e!==void 0?(b(Mt,"PUT",this.store.name,t,e),n=this.store.put(e,t)):(b(Mt,"PUT",this.store.name,"<auto-key>",t),n=this.store.put(t)),Me(n)}add(t){return b(Mt,"ADD",this.store.name,t,t),Me(this.store.add(t))}get(t){return Me(this.store.get(t)).next((e=>(e===void 0&&(e=null),b(Mt,"GET",this.store.name,t,e),e)))}delete(t){return b(Mt,"DELETE",this.store.name,t),Me(this.store.delete(t))}count(){return b(Mt,"COUNT",this.store.name),Me(this.store.count())}G(t,e){const n=this.options(t,e),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(n.range);return new v(((a,u)=>{i.onerror=l=>{u(l.target.error)},i.onsuccess=l=>{a(l.target.result)}}))}{const i=this.cursor(n),a=[];return this.j(i,((u,l)=>{a.push(l)})).next((()=>a))}}H(t,e){const n=this.store.getAll(t,e===null?void 0:e);return new v(((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}}))}J(t,e){b(Mt,"DELETE ALL",this.store.name);const n=this.options(t,e);n.Y=!1;const s=this.cursor(n);return this.j(s,((i,a,u)=>u.delete()))}Z(t,e){let n;e?n=t:(n={},e=t);const s=this.cursor(n);return this.j(s,e)}X(t){const e=this.cursor({});return new v(((n,s)=>{e.onerror=i=>{const a=Mo(i.target.error);s(a)},e.onsuccess=i=>{const a=i.target.result;a?t(a.primaryKey,a.value).next((u=>{u?a.continue():n()})):n()}}))}j(t,e){const n=[];return new v(((s,i)=>{t.onerror=a=>{i(a.target.error)},t.onsuccess=a=>{const u=a.target.result;if(!u)return void s();const l=new Nf(u),d=e(u.primaryKey,u.value,l);if(d instanceof v){const f=d.catch((g=>(l.done(),v.reject(g))));n.push(f)}l.isDone?s():l.K===null?u.continue():u.continue(l.K)}})).next((()=>v.waitFor(n)))}options(t,e){let n;return t!==void 0&&(typeof t=="string"?n=t:e=t),{index:n,range:e}}cursor(t){let e="next";if(t.reverse&&(e="prev"),t.index){const n=this.store.index(t.index);return t.Y?n.openKeyCursor(t.range,e):n.openCursor(t.range,e)}return this.store.openCursor(t.range,e)}}function Me(r){return new v(((t,e)=>{r.onsuccess=n=>{const s=n.target.result;t(s)},r.onerror=n=>{const s=Mo(n.target.error);e(s)}}))}let Hu=!1;function Mo(r){const t=_e.C(Ns());if(t>=12.2&&t<13){const e="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(e)>=0){const n=new x("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${e}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Hu||(Hu=!0,setTimeout((()=>{throw n}),0)),n}}return r}const Ir="IndexBackfiller";class Ff{constructor(t,e){this.asyncQueue=t,this.ee=e,this.task=null}start(){this.te(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}te(t){b(Ir,`Scheduled in ${t}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",t,(async()=>{this.task=null;try{const e=await this.ee.ne();b(Ir,`Documents written: ${e}`)}catch(e){Re(e)?b(Ir,"Ignoring IndexedDB error during index backfill: ",e):await Ae(e)}await this.te(6e4)}))}}class Of{constructor(t,e){this.localStore=t,this.persistence=e}async ne(t=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",(e=>this.re(e,t)))}re(t,e){const n=new Set;let s=e,i=!0;return v.doWhile((()=>i===!0&&s>0),(()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(t).next((a=>{if(a!==null&&!n.has(a))return b(Ir,`Processing collection: ${a}`),this.ie(t,a,s).next((u=>{s-=u,n.add(a)}));i=!1})))).next((()=>e-s))}ie(t,e,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(t,e).next((s=>this.localStore.localDocuments.getNextDocuments(t,e,s,n).next((i=>{const a=i.changes;return this.localStore.indexManager.updateIndexEntries(t,a).next((()=>this.se(s,i))).next((u=>(b(Ir,`Updating offset: ${u}`),this.localStore.indexManager.updateCollectionGroup(t,e,u)))).next((()=>a.size))}))))}se(t,e){let n=t;return e.changes.forEach(((s,i)=>{const a=El(i);No(a,n)>0&&(n=a)})),new Lt(n.readTime,n.documentKey,Math.max(e.batchId,t.largestBatchId))}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xt{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=n=>this.oe(n),this._e=n=>e.writeSequenceNumber(n))}oe(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){const t=++this.previousValue;return this._e&&this._e(t),t}}xt.ae=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qe=-1;function Ur(r){return r==null}function Vr(r){return r===0&&1/r==-1/0}function Rl(r){return typeof r=="number"&&Number.isInteger(r)&&!Vr(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fs="";function Pt(r){let t="";for(let e=0;e<r.length;e++)t.length>0&&(t=Yu(t)),t=Lf(r.get(e),t);return Yu(t)}function Lf(r,t){let e=t;const n=r.length;for(let s=0;s<n;s++){const i=r.charAt(s);switch(i){case"\0":e+="";break;case Fs:e+="";break;default:e+=i}}return e}function Yu(r){return r+Fs+""}function Gt(r){const t=r.length;if(L(t>=2),t===2)return L(r.charAt(0)===Fs&&r.charAt(1)===""),W.emptyPath();const e=t-2,n=[];let s="";for(let i=0;i<t;){const a=r.indexOf(Fs,i);switch((a<0||a>e)&&F(),r.charAt(a+1)){case"":const u=r.substring(i,a);let l;s.length===0?l=u:(s+=u,l=s,s=""),n.push(l);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:F()}i=a+2}return new W(n)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ne="remoteDocuments",qr="owner",cn="owner",Pr="mutationQueues",Uf="userId",Bt="mutations",Xu="batchId",Ue="userMutationsIndex",Ju=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rs(r,t){return[r,Pt(t)]}function Vl(r,t,e){return[r,Pt(t),e]}const qf={},Rn="documentMutations",Os="remoteDocumentsV14",Bf=["prefixPath","collectionGroup","readTime","documentId"],Vs="documentKeyIndex",jf=["prefixPath","collectionGroup","documentId"],Pl="collectionGroupIndex",zf=["collectionGroup","readTime","prefixPath","documentId"],Sr="remoteDocumentGlobal",uo="remoteDocumentGlobalKey",Vn="targets",Sl="queryTargetsIndex",Gf=["canonicalId","targetId"],Pn="targetDocuments",Kf=["targetId","path"],Fo="documentTargetsIndex",$f=["path","targetId"],Ls="targetGlobalKey",Be="targetGlobal",br="collectionParents",Qf=["collectionId","parent"],Sn="clientMetadata",Wf="clientId",ri="bundles",Hf="bundleId",si="namedQueries",Yf="name",Oo="indexConfiguration",Xf="indexId",co="collectionGroupIndex",Jf="collectionGroup",Us="indexState",Zf=["indexId","uid"],bl="sequenceNumberIndex",tm=["uid","sequenceNumber"],qs="indexEntries",em=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Cl="documentKeyIndex",nm=["indexId","uid","orderedDocumentKey"],ii="documentOverlays",rm=["userId","collectionPath","documentId"],lo="collectionPathOverlayIndex",sm=["userId","collectionPath","largestBatchId"],xl="collectionGroupOverlayIndex",im=["userId","collectionGroup","largestBatchId"],Lo="globals",om="name",Dl=[Pr,Bt,Rn,Ne,Vn,qr,Be,Pn,Sn,Sr,br,ri,si],am=[...Dl,ii],kl=[Pr,Bt,Rn,Os,Vn,qr,Be,Pn,Sn,Sr,br,ri,si,ii],Nl=kl,Uo=[...Nl,Oo,Us,qs],um=Uo,cm=[...Uo,Lo];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ho extends vl{constructor(t,e){super(),this.ue=t,this.currentSequenceNumber=e}}function ft(r,t){const e=O(r);return _e.M(e.ue,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zu(r){let t=0;for(const e in r)Object.prototype.hasOwnProperty.call(r,e)&&t++;return t}function Ve(r,t){for(const e in r)Object.prototype.hasOwnProperty.call(r,e)&&t(e,r[e])}function lm(r,t){const e=[];for(const n in r)Object.prototype.hasOwnProperty.call(r,n)&&e.push(t(r[n],n,r));return e}function Ml(r){for(const t in r)if(Object.prototype.hasOwnProperty.call(r,t))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(t,e){this.comparator=t,this.root=e||Tt.EMPTY}insert(t,e){return new et(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,Tt.BLACK,null,null))}remove(t){return new et(this.comparator,this.root.remove(t,this.comparator).copy(null,null,Tt.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){const n=this.comparator(t,e.key);if(n===0)return e.value;n<0?e=e.left:n>0&&(e=e.right)}return null}indexOf(t){let e=0,n=this.root;for(;!n.isEmpty();){const s=this.comparator(t,n.key);if(s===0)return e+n.left.size;s<0?n=n.left:(e+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal(((e,n)=>(t(e,n),!1)))}toString(){const t=[];return this.inorderTraversal(((e,n)=>(t.push(`${e}:${n}`),!1))),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new _s(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new _s(this.root,t,this.comparator,!1)}getReverseIterator(){return new _s(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new _s(this.root,t,this.comparator,!0)}}class _s{constructor(t,e,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!t.isEmpty();)if(i=e?n(t.key,e):1,e&&s&&(i*=-1),i<0)t=this.isReverse?t.left:t.right;else{if(i===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class Tt{constructor(t,e,n,s,i){this.key=t,this.value=e,this.color=n??Tt.RED,this.left=s??Tt.EMPTY,this.right=i??Tt.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,n,s,i){return new Tt(t??this.key,e??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,n){let s=this;const i=n(t,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(t,e,n),null):i===0?s.copy(null,e,null,null,null):s.copy(null,null,null,null,s.right.insert(t,e,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Tt.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let n,s=this;if(e(t,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(t,e),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),e(t,s.key)===0){if(s.right.isEmpty())return Tt.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(t,e))}return s.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,Tt.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,Tt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw F();const t=this.left.check();if(t!==this.right.check())throw F();return t+(this.isRed()?0:1)}}Tt.EMPTY=null,Tt.RED=!0,Tt.BLACK=!1;Tt.EMPTY=new class{constructor(){this.size=0}get key(){throw F()}get value(){throw F()}get color(){throw F()}get left(){throw F()}get right(){throw F()}copy(t,e,n,s,i){return this}insert(t,e,n){return new Tt(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J{constructor(t){this.comparator=t,this.data=new et(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal(((e,n)=>(t(e),!1)))}forEachInRange(t,e){const n=this.data.getIteratorFrom(t[0]);for(;n.hasNext();){const s=n.getNext();if(this.comparator(s.key,t[1])>=0)return;e(s.key)}}forEachWhile(t,e){let n;for(n=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();n.hasNext();)if(!t(n.getNext().key))return}firstAfterOrEqual(t){const e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new tc(this.data.getIterator())}getIteratorFrom(t){return new tc(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach((n=>{e=e.add(n)})),e}isEqual(t){if(!(t instanceof J)||this.size!==t.size)return!1;const e=this.data.getIterator(),n=t.data.getIterator();for(;e.hasNext();){const s=e.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const t=[];return this.forEach((e=>{t.push(e)})),t}toString(){const t=[];return this.forEach((e=>t.push(e))),"SortedSet("+t.toString()+")"}copy(t){const e=new J(this.comparator);return e.data=t,e}}class tc{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function ln(r){return r.hasNext()?r.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt{constructor(t){this.fields=t,t.sort(ot.comparator)}static empty(){return new Dt([])}unionWith(t){let e=new J(ot.comparator);for(const n of this.fields)e=e.add(n);for(const n of t)e=e.add(n);return new Dt(e.toArray())}covers(t){for(const e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return vn(this.fields,t.fields,((e,n)=>e.isEqual(n)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fl extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ht{constructor(t){this.binaryString=t}static fromBase64String(t){const e=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Fl("Invalid base64 string: "+i):i}})(t);return new ht(e)}static fromUint8Array(t){const e=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(t);return new ht(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(e){return btoa(e)})(this.binaryString)}toUint8Array(){return(function(e){const n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return B(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}ht.EMPTY_BYTE_STRING=new ht("");const hm=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ee(r){if(L(!!r),typeof r=="string"){let t=0;const e=hm.exec(r);if(L(!!e),e[1]){let s=e[1];s=(s+"000000000").substr(0,9),t=Number(s)}const n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:t}}return{seconds:rt(r.seconds),nanos:rt(r.nanos)}}function rt(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function ne(r){return typeof r=="string"?ht.fromBase64String(r):ht.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ol="server_timestamp",Ll="__type__",Ul="__previous_value__",ql="__local_write_time__";function oi(r){var t,e;return((e=(((t=r?.mapValue)===null||t===void 0?void 0:t.fields)||{})[Ll])===null||e===void 0?void 0:e.stringValue)===Ol}function ai(r){const t=r.mapValue.fields[Ul];return oi(t)?ai(t):t}function Cr(r){const t=ee(r.mapValue.fields[ql].timestampValue);return new at(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dm{constructor(t,e,n,s,i,a,u,l,d){this.databaseId=t,this.appId=e,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=u,this.longPollingOptions=l,this.useFetchStreams=d}}const Bs="(default)";class ze{constructor(t,e){this.projectId=t,this.database=e||Bs}static empty(){return new ze("","")}get isDefaultDatabase(){return this.database===Bs}isEqual(t){return t instanceof ze&&t.projectId===this.projectId&&t.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qo="__type__",Bl="__max__",me={mapValue:{fields:{__type__:{stringValue:Bl}}}},Bo="__vector__",bn="value",Ps={nullValue:"NULL_VALUE"};function Te(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?oi(r)?4:jl(r)?9007199254740991:ui(r)?10:11:F()}function $t(r,t){if(r===t)return!0;const e=Te(r);if(e!==Te(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===t.booleanValue;case 4:return Cr(r).isEqual(Cr(t));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const a=ee(s.timestampValue),u=ee(i.timestampValue);return a.seconds===u.seconds&&a.nanos===u.nanos})(r,t);case 5:return r.stringValue===t.stringValue;case 6:return(function(s,i){return ne(s.bytesValue).isEqual(ne(i.bytesValue))})(r,t);case 7:return r.referenceValue===t.referenceValue;case 8:return(function(s,i){return rt(s.geoPointValue.latitude)===rt(i.geoPointValue.latitude)&&rt(s.geoPointValue.longitude)===rt(i.geoPointValue.longitude)})(r,t);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return rt(s.integerValue)===rt(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const a=rt(s.doubleValue),u=rt(i.doubleValue);return a===u?Vr(a)===Vr(u):isNaN(a)&&isNaN(u)}return!1})(r,t);case 9:return vn(r.arrayValue.values||[],t.arrayValue.values||[],$t);case 10:case 11:return(function(s,i){const a=s.mapValue.fields||{},u=i.mapValue.fields||{};if(Zu(a)!==Zu(u))return!1;for(const l in a)if(a.hasOwnProperty(l)&&(u[l]===void 0||!$t(a[l],u[l])))return!1;return!0})(r,t);default:return F()}}function xr(r,t){return(r.values||[]).find((e=>$t(e,t)))!==void 0}function Ie(r,t){if(r===t)return 0;const e=Te(r),n=Te(t);if(e!==n)return B(e,n);switch(e){case 0:case 9007199254740991:return 0;case 1:return B(r.booleanValue,t.booleanValue);case 2:return(function(i,a){const u=rt(i.integerValue||i.doubleValue),l=rt(a.integerValue||a.doubleValue);return u<l?-1:u>l?1:u===l?0:isNaN(u)?isNaN(l)?0:-1:1})(r,t);case 3:return ec(r.timestampValue,t.timestampValue);case 4:return ec(Cr(r),Cr(t));case 5:return oo(r.stringValue,t.stringValue);case 6:return(function(i,a){const u=ne(i),l=ne(a);return u.compareTo(l)})(r.bytesValue,t.bytesValue);case 7:return(function(i,a){const u=i.split("/"),l=a.split("/");for(let d=0;d<u.length&&d<l.length;d++){const f=B(u[d],l[d]);if(f!==0)return f}return B(u.length,l.length)})(r.referenceValue,t.referenceValue);case 8:return(function(i,a){const u=B(rt(i.latitude),rt(a.latitude));return u!==0?u:B(rt(i.longitude),rt(a.longitude))})(r.geoPointValue,t.geoPointValue);case 9:return nc(r.arrayValue,t.arrayValue);case 10:return(function(i,a){var u,l,d,f;const g=i.fields||{},T=a.fields||{},P=(u=g[bn])===null||u===void 0?void 0:u.arrayValue,C=(l=T[bn])===null||l===void 0?void 0:l.arrayValue,k=B(((d=P?.values)===null||d===void 0?void 0:d.length)||0,((f=C?.values)===null||f===void 0?void 0:f.length)||0);return k!==0?k:nc(P,C)})(r.mapValue,t.mapValue);case 11:return(function(i,a){if(i===me.mapValue&&a===me.mapValue)return 0;if(i===me.mapValue)return 1;if(a===me.mapValue)return-1;const u=i.fields||{},l=Object.keys(u),d=a.fields||{},f=Object.keys(d);l.sort(),f.sort();for(let g=0;g<l.length&&g<f.length;++g){const T=oo(l[g],f[g]);if(T!==0)return T;const P=Ie(u[l[g]],d[f[g]]);if(P!==0)return P}return B(l.length,f.length)})(r.mapValue,t.mapValue);default:throw F()}}function ec(r,t){if(typeof r=="string"&&typeof t=="string"&&r.length===t.length)return B(r,t);const e=ee(r),n=ee(t),s=B(e.seconds,n.seconds);return s!==0?s:B(e.nanos,n.nanos)}function nc(r,t){const e=r.values||[],n=t.values||[];for(let s=0;s<e.length&&s<n.length;++s){const i=Ie(e[s],n[s]);if(i)return i}return B(e.length,n.length)}function Cn(r){return fo(r)}function fo(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(e){const n=ee(e);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(e){return ne(e).toBase64()})(r.bytesValue):"referenceValue"in r?(function(e){return M.fromName(e).toString()})(r.referenceValue):"geoPointValue"in r?(function(e){return`geo(${e.latitude},${e.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(e){let n="[",s=!0;for(const i of e.values||[])s?s=!1:n+=",",n+=fo(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(e){const n=Object.keys(e.fields||{}).sort();let s="{",i=!0;for(const a of n)i?i=!1:s+=",",s+=`${a}:${fo(e.fields[a])}`;return s+"}"})(r.mapValue):F()}function Ss(r){switch(Te(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const t=ai(r);return t?16+Ss(t):16;case 5:return 2*r.stringValue.length;case 6:return ne(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return(function(n){return(n.values||[]).reduce(((s,i)=>s+Ss(i)),0)})(r.arrayValue);case 10:case 11:return(function(n){let s=0;return Ve(n.fields,((i,a)=>{s+=i.length+Ss(a)})),s})(r.mapValue);default:throw F()}}function Ge(r,t){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${t.path.canonicalString()}`}}function mo(r){return!!r&&"integerValue"in r}function Dr(r){return!!r&&"arrayValue"in r}function rc(r){return!!r&&"nullValue"in r}function sc(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function bs(r){return!!r&&"mapValue"in r}function ui(r){var t,e;return((e=(((t=r?.mapValue)===null||t===void 0?void 0:t.fields)||{})[qo])===null||e===void 0?void 0:e.stringValue)===Bo}function Er(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){const t={mapValue:{fields:{}}};return Ve(r.mapValue.fields,((e,n)=>t.mapValue.fields[e]=Er(n))),t}if(r.arrayValue){const t={arrayValue:{values:[]}};for(let e=0;e<(r.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=Er(r.arrayValue.values[e]);return t}return Object.assign({},r)}function jl(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===Bl}const zl={mapValue:{fields:{[qo]:{stringValue:Bo},[bn]:{arrayValue:{}}}}};function fm(r){return"nullValue"in r?Ps:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?Ge(ze.empty(),M.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?ui(r)?zl:{mapValue:{}}:F()}function mm(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?Ge(ze.empty(),M.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?zl:"mapValue"in r?ui(r)?{mapValue:{}}:me:F()}function ic(r,t){const e=Ie(r.value,t.value);return e!==0?e:r.inclusive&&!t.inclusive?-1:!r.inclusive&&t.inclusive?1:0}function oc(r,t){const e=Ie(r.value,t.value);return e!==0?e:r.inclusive&&!t.inclusive?1:!r.inclusive&&t.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(t){this.value=t}static empty(){return new It({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let n=0;n<t.length-1;++n)if(e=(e.mapValue.fields||{})[t.get(n)],!bs(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=Er(e)}setAll(t){let e=ot.emptyPath(),n={},s=[];t.forEach(((a,u)=>{if(!e.isImmediateParentOf(u)){const l=this.getFieldsMap(e);this.applyChanges(l,n,s),n={},s=[],e=u.popLast()}a?n[u.lastSegment()]=Er(a):s.push(u.lastSegment())}));const i=this.getFieldsMap(e);this.applyChanges(i,n,s)}delete(t){const e=this.field(t.popLast());bs(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return $t(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let n=0;n<t.length;++n){let s=e.mapValue.fields[t.get(n)];bs(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},e.mapValue.fields[t.get(n)]=s),e=s}return e.mapValue.fields}applyChanges(t,e,n){Ve(e,((s,i)=>t[s]=i));for(const s of n)delete t[s]}clone(){return new It(Er(this.value))}}function Gl(r){const t=[];return Ve(r.fields,((e,n)=>{const s=new ot([e]);if(bs(n)){const i=Gl(n.mapValue).fields;if(i.length===0)t.push(s);else for(const a of i)t.push(s.child(a))}else t.push(s)})),new Dt(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class st{constructor(t,e,n,s,i,a,u){this.key=t,this.documentType=e,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=u}static newInvalidDocument(t){return new st(t,0,U.min(),U.min(),U.min(),It.empty(),0)}static newFoundDocument(t,e,n,s){return new st(t,1,e,U.min(),n,s,0)}static newNoDocument(t,e){return new st(t,2,e,U.min(),U.min(),It.empty(),0)}static newUnknownDocument(t,e){return new st(t,3,e,U.min(),U.min(),It.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(U.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=It.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=It.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=U.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof st&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new st(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ee{constructor(t,e){this.position=t,this.inclusive=e}}function ac(r,t,e){let n=0;for(let s=0;s<r.position.length;s++){const i=t[s],a=r.position[s];if(i.field.isKeyField()?n=M.comparator(M.fromName(a.referenceValue),e.key):n=Ie(a,e.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function uc(r,t){if(r===null)return t===null;if(t===null||r.inclusive!==t.inclusive||r.position.length!==t.position.length)return!1;for(let e=0;e<r.position.length;e++)if(!$t(r.position[e],t.position[e]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{constructor(t,e="asc"){this.field=t,this.dir=e}}function gm(r,t){return r.dir===t.dir&&r.field.isEqual(t.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kl{}class K extends Kl{constructor(t,e,n){super(),this.field=t,this.op=e,this.value=n}static create(t,e,n){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,n):new pm(t,e,n):e==="array-contains"?new Tm(t,n):e==="in"?new Xl(t,n):e==="not-in"?new Im(t,n):e==="array-contains-any"?new Em(t,n):new K(t,e,n)}static createKeyFieldInFilter(t,e,n){return e==="in"?new _m(t,n):new ym(t,n)}matches(t){const e=t.data.field(this.field);return this.op==="!="?e!==null&&this.matchesComparison(Ie(e,this.value)):e!==null&&Te(this.value)===Te(e)&&this.matchesComparison(Ie(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return F()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class X extends Kl{constructor(t,e){super(),this.filters=t,this.op=e,this.ce=null}static create(t,e){return new X(t,e)}matches(t){return xn(this)?this.filters.find((e=>!e.matches(t)))===void 0:this.filters.find((e=>e.matches(t)))!==void 0}getFlattenedFilters(){return this.ce!==null||(this.ce=this.filters.reduce(((t,e)=>t.concat(e.getFlattenedFilters())),[])),this.ce}getFilters(){return Object.assign([],this.filters)}}function xn(r){return r.op==="and"}function go(r){return r.op==="or"}function jo(r){return $l(r)&&xn(r)}function $l(r){for(const t of r.filters)if(t instanceof X)return!1;return!0}function po(r){if(r instanceof K)return r.field.canonicalString()+r.op.toString()+Cn(r.value);if(jo(r))return r.filters.map((t=>po(t))).join(",");{const t=r.filters.map((e=>po(e))).join(",");return`${r.op}(${t})`}}function Ql(r,t){return r instanceof K?(function(n,s){return s instanceof K&&n.op===s.op&&n.field.isEqual(s.field)&&$t(n.value,s.value)})(r,t):r instanceof X?(function(n,s){return s instanceof X&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce(((i,a,u)=>i&&Ql(a,s.filters[u])),!0):!1})(r,t):void F()}function Wl(r,t){const e=r.filters.concat(t);return X.create(e,r.op)}function Hl(r){return r instanceof K?(function(e){return`${e.field.canonicalString()} ${e.op} ${Cn(e.value)}`})(r):r instanceof X?(function(e){return e.op.toString()+" {"+e.getFilters().map(Hl).join(" ,")+"}"})(r):"Filter"}class pm extends K{constructor(t,e,n){super(t,e,n),this.key=M.fromName(n.referenceValue)}matches(t){const e=M.comparator(t.key,this.key);return this.matchesComparison(e)}}class _m extends K{constructor(t,e){super(t,"in",e),this.keys=Yl("in",e)}matches(t){return this.keys.some((e=>e.isEqual(t.key)))}}class ym extends K{constructor(t,e){super(t,"not-in",e),this.keys=Yl("not-in",e)}matches(t){return!this.keys.some((e=>e.isEqual(t.key)))}}function Yl(r,t){var e;return(((e=t.arrayValue)===null||e===void 0?void 0:e.values)||[]).map((n=>M.fromName(n.referenceValue)))}class Tm extends K{constructor(t,e){super(t,"array-contains",e)}matches(t){const e=t.data.field(this.field);return Dr(e)&&xr(e.arrayValue,this.value)}}class Xl extends K{constructor(t,e){super(t,"in",e)}matches(t){const e=t.data.field(this.field);return e!==null&&xr(this.value.arrayValue,e)}}class Im extends K{constructor(t,e){super(t,"not-in",e)}matches(t){if(xr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const e=t.data.field(this.field);return e!==null&&!xr(this.value.arrayValue,e)}}class Em extends K{constructor(t,e){super(t,"array-contains-any",e)}matches(t){const e=t.data.field(this.field);return!(!Dr(e)||!e.arrayValue.values)&&e.arrayValue.values.some((n=>xr(this.value.arrayValue,n)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wm{constructor(t,e=null,n=[],s=[],i=null,a=null,u=null){this.path=t,this.collectionGroup=e,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=u,this.le=null}}function _o(r,t=null,e=[],n=[],s=null,i=null,a=null){return new wm(r,t,e,n,s,i,a)}function Ke(r){const t=O(r);if(t.le===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map((n=>po(n))).join(","),e+="|ob:",e+=t.orderBy.map((n=>(function(i){return i.field.canonicalString()+i.dir})(n))).join(","),Ur(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map((n=>Cn(n))).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map((n=>Cn(n))).join(",")),t.le=e}return t.le}function Br(r,t){if(r.limit!==t.limit||r.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<r.orderBy.length;e++)if(!gm(r.orderBy[e],t.orderBy[e]))return!1;if(r.filters.length!==t.filters.length)return!1;for(let e=0;e<r.filters.length;e++)if(!Ql(r.filters[e],t.filters[e]))return!1;return r.collectionGroup===t.collectionGroup&&!!r.path.isEqual(t.path)&&!!uc(r.startAt,t.startAt)&&uc(r.endAt,t.endAt)}function js(r){return M.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function zs(r,t){return r.filters.filter((e=>e instanceof K&&e.field.isEqual(t)))}function cc(r,t,e){let n=Ps,s=!0;for(const i of zs(r,t)){let a=Ps,u=!0;switch(i.op){case"<":case"<=":a=fm(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,u=!1;break;case"!=":case"not-in":a=Ps}ic({value:n,inclusive:s},{value:a,inclusive:u})<0&&(n=a,s=u)}if(e!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(t)){const a=e.position[i];ic({value:n,inclusive:s},{value:a,inclusive:e.inclusive})<0&&(n=a,s=e.inclusive);break}}return{value:n,inclusive:s}}function lc(r,t,e){let n=me,s=!0;for(const i of zs(r,t)){let a=me,u=!0;switch(i.op){case">=":case">":a=mm(i.value),u=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,u=!1;break;case"!=":case"not-in":a=me}oc({value:n,inclusive:s},{value:a,inclusive:u})>0&&(n=a,s=u)}if(e!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(t)){const a=e.position[i];oc({value:n,inclusive:s},{value:a,inclusive:e.inclusive})>0&&(n=a,s=e.inclusive);break}}return{value:n,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ze{constructor(t,e=null,n=[],s=[],i=null,a="F",u=null,l=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=u,this.endAt=l,this.he=null,this.Pe=null,this.Te=null,this.startAt,this.endAt}}function Jl(r,t,e,n,s,i,a,u){return new Ze(r,t,e,n,s,i,a,u)}function jr(r){return new Ze(r)}function hc(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function zo(r){return r.collectionGroup!==null}function In(r){const t=O(r);if(t.he===null){t.he=[];const e=new Set;for(const i of t.explicitOrderBy)t.he.push(i),e.add(i.field.canonicalString());const n=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(a){let u=new J(ot.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((d=>{d.isInequality()&&(u=u.add(d.field))}))})),u})(t).forEach((i=>{e.has(i.canonicalString())||i.isKeyField()||t.he.push(new kr(i,n))})),e.has(ot.keyField().canonicalString())||t.he.push(new kr(ot.keyField(),n))}return t.he}function Ot(r){const t=O(r);return t.Pe||(t.Pe=Zl(t,In(r))),t.Pe}function vm(r){const t=O(r);return t.Te||(t.Te=Zl(t,r.explicitOrderBy)),t.Te}function Zl(r,t){if(r.limitType==="F")return _o(r.path,r.collectionGroup,t,r.filters,r.limit,r.startAt,r.endAt);{t=t.map((s=>{const i=s.dir==="desc"?"asc":"desc";return new kr(s.field,i)}));const e=r.endAt?new Ee(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Ee(r.startAt.position,r.startAt.inclusive):null;return _o(r.path,r.collectionGroup,t,r.filters,r.limit,e,n)}}function yo(r,t){const e=r.filters.concat([t]);return new Ze(r.path,r.collectionGroup,r.explicitOrderBy.slice(),e,r.limit,r.limitType,r.startAt,r.endAt)}function Gs(r,t,e){return new Ze(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),t,e,r.startAt,r.endAt)}function ci(r,t){return Br(Ot(r),Ot(t))&&r.limitType===t.limitType}function th(r){return`${Ke(Ot(r))}|lt:${r.limitType}`}function pn(r){return`Query(target=${(function(e){let n=e.path.canonicalString();return e.collectionGroup!==null&&(n+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(n+=`, filters: [${e.filters.map((s=>Hl(s))).join(", ")}]`),Ur(e.limit)||(n+=", limit: "+e.limit),e.orderBy.length>0&&(n+=`, orderBy: [${e.orderBy.map((s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s))).join(", ")}]`),e.startAt&&(n+=", startAt: ",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map((s=>Cn(s))).join(",")),e.endAt&&(n+=", endAt: ",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map((s=>Cn(s))).join(",")),`Target(${n})`})(Ot(r))}; limitType=${r.limitType})`}function zr(r,t){return t.isFoundDocument()&&(function(n,s){const i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):M.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,t)&&(function(n,s){for(const i of In(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,t)&&(function(n,s){for(const i of n.filters)if(!i.matches(s))return!1;return!0})(r,t)&&(function(n,s){return!(n.startAt&&!(function(a,u,l){const d=ac(a,u,l);return a.inclusive?d<=0:d<0})(n.startAt,In(n),s)||n.endAt&&!(function(a,u,l){const d=ac(a,u,l);return a.inclusive?d>=0:d>0})(n.endAt,In(n),s))})(r,t)}function eh(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function nh(r){return(t,e)=>{let n=!1;for(const s of In(r)){const i=Am(s,t,e);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function Am(r,t,e){const n=r.field.isKeyField()?M.comparator(t.key,e.key):(function(i,a,u){const l=a.data.field(i),d=u.data.field(i);return l!==null&&d!==null?Ie(l,d):F()})(r.field,t,e);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return F()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class re{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){const e=this.mapKeyFn(t),n=this.inner[e];if(n!==void 0){for(const[s,i]of n)if(this.equalsFn(s,t))return i}}has(t){return this.get(t)!==void 0}set(t,e){const n=this.mapKeyFn(t),s=this.inner[n];if(s===void 0)return this.inner[n]=[[t,e]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],t))return void(s[i]=[t,e]);s.push([t,e]),this.innerSize++}delete(t){const e=this.mapKeyFn(t),n=this.inner[e];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],t))return n.length===1?delete this.inner[e]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(t){Ve(this.inner,((e,n)=>{for(const[s,i]of n)t(s,i)}))}isEmpty(){return Ml(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rm=new et(M.comparator);function Ft(){return Rm}const rh=new et(M.comparator);function pr(...r){let t=rh;for(const e of r)t=t.insert(e.key,e);return t}function sh(r){let t=rh;return r.forEach(((e,n)=>t=t.insert(e,n.overlayedDocument))),t}function Kt(){return wr()}function ih(){return wr()}function wr(){return new re((r=>r.toString()),((r,t)=>r.isEqual(t)))}const Vm=new et(M.comparator),Pm=new J(M.comparator);function G(...r){let t=Pm;for(const e of r)t=t.add(e);return t}const Sm=new J(B);function Go(){return Sm}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ko(r,t){if(r.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Vr(t)?"-0":t}}function oh(r){return{integerValue:""+r}}function ah(r,t){return Rl(t)?oh(t):Ko(r,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class li{constructor(){this._=void 0}}function bm(r,t,e){return r instanceof Dn?(function(s,i){const a={fields:{[Ll]:{stringValue:Ol},[ql]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&oi(i)&&(i=ai(i)),i&&(a.fields[Ul]=i),{mapValue:a}})(e,t):r instanceof $e?ch(r,t):r instanceof Qe?lh(r,t):(function(s,i){const a=uh(s,i),u=dc(a)+dc(s.Ie);return mo(a)&&mo(s.Ie)?oh(u):Ko(s.serializer,u)})(r,t)}function Cm(r,t,e){return r instanceof $e?ch(r,t):r instanceof Qe?lh(r,t):e}function uh(r,t){return r instanceof kn?(function(n){return mo(n)||(function(i){return!!i&&"doubleValue"in i})(n)})(t)?t:{integerValue:0}:null}class Dn extends li{}class $e extends li{constructor(t){super(),this.elements=t}}function ch(r,t){const e=hh(t);for(const n of r.elements)e.some((s=>$t(s,n)))||e.push(n);return{arrayValue:{values:e}}}class Qe extends li{constructor(t){super(),this.elements=t}}function lh(r,t){let e=hh(t);for(const n of r.elements)e=e.filter((s=>!$t(s,n)));return{arrayValue:{values:e}}}class kn extends li{constructor(t,e){super(),this.serializer=t,this.Ie=e}}function dc(r){return rt(r.integerValue||r.doubleValue)}function hh(r){return Dr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gr{constructor(t,e){this.field=t,this.transform=e}}function xm(r,t){return r.field.isEqual(t.field)&&(function(n,s){return n instanceof $e&&s instanceof $e||n instanceof Qe&&s instanceof Qe?vn(n.elements,s.elements,$t):n instanceof kn&&s instanceof kn?$t(n.Ie,s.Ie):n instanceof Dn&&s instanceof Dn})(r.transform,t.transform)}class Dm{constructor(t,e){this.version=t,this.transformResults=e}}class it{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new it}static exists(t){return new it(void 0,t)}static updateTime(t){return new it(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}function Cs(r,t){return r.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(r.updateTime):r.exists===void 0||r.exists===t.isFoundDocument()}class hi{}function dh(r,t){if(!r.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return r.isNoDocument()?new Bn(r.key,it.none()):new qn(r.key,r.data,it.none());{const e=r.data,n=It.empty();let s=new J(ot.comparator);for(let i of t.fields)if(!s.has(i)){let a=e.field(i);a===null&&i.length>1&&(i=i.popLast(),a=e.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new se(r.key,n,new Dt(s.toArray()),it.none())}}function km(r,t,e){r instanceof qn?(function(s,i,a){const u=s.value.clone(),l=mc(s.fieldTransforms,i,a.transformResults);u.setAll(l),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(r,t,e):r instanceof se?(function(s,i,a){if(!Cs(s.precondition,i))return void i.convertToUnknownDocument(a.version);const u=mc(s.fieldTransforms,i,a.transformResults),l=i.data;l.setAll(fh(s)),l.setAll(u),i.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(r,t,e):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,t,e)}function vr(r,t,e,n){return r instanceof qn?(function(i,a,u,l){if(!Cs(i.precondition,a))return u;const d=i.value.clone(),f=gc(i.fieldTransforms,l,a);return d.setAll(f),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null})(r,t,e,n):r instanceof se?(function(i,a,u,l){if(!Cs(i.precondition,a))return u;const d=gc(i.fieldTransforms,l,a),f=a.data;return f.setAll(fh(i)),f.setAll(d),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),u===null?null:u.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((g=>g.field)))})(r,t,e,n):(function(i,a,u){return Cs(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):u})(r,t,e)}function Nm(r,t){let e=null;for(const n of r.fieldTransforms){const s=t.data.field(n.field),i=uh(n.transform,s||null);i!=null&&(e===null&&(e=It.empty()),e.set(n.field,i))}return e||null}function fc(r,t){return r.type===t.type&&!!r.key.isEqual(t.key)&&!!r.precondition.isEqual(t.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&vn(n,s,((i,a)=>xm(i,a)))})(r.fieldTransforms,t.fieldTransforms)&&(r.type===0?r.value.isEqual(t.value):r.type!==1||r.data.isEqual(t.data)&&r.fieldMask.isEqual(t.fieldMask))}class qn extends hi{constructor(t,e,n,s=[]){super(),this.key=t,this.value=e,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class se extends hi{constructor(t,e,n,s,i=[]){super(),this.key=t,this.data=e,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function fh(r){const t=new Map;return r.fieldMask.fields.forEach((e=>{if(!e.isEmpty()){const n=r.data.field(e);t.set(e,n)}})),t}function mc(r,t,e){const n=new Map;L(r.length===e.length);for(let s=0;s<e.length;s++){const i=r[s],a=i.transform,u=t.data.field(i.field);n.set(i.field,Cm(a,u,e[s]))}return n}function gc(r,t,e){const n=new Map;for(const s of r){const i=s.transform,a=e.data.field(s.field);n.set(s.field,bm(i,a,t))}return n}class Bn extends hi{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class $o extends hi{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qo{constructor(t,e,n,s){this.batchId=t,this.localWriteTime=e,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(t,e){const n=e.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(t.key)&&km(i,t,n[s])}}applyToLocalView(t,e){for(const n of this.baseMutations)n.key.isEqual(t.key)&&(e=vr(n,t,e,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(t.key)&&(e=vr(n,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){const n=ih();return this.mutations.forEach((s=>{const i=t.get(s.key),a=i.overlayedDocument;let u=this.applyToLocalView(a,i.mutatedFields);u=e.has(s.key)?null:u;const l=dh(a,u);l!==null&&n.set(s.key,l),a.isValidDocument()||a.convertToNoDocument(U.min())})),n}keys(){return this.mutations.reduce(((t,e)=>t.add(e.key)),G())}isEqual(t){return this.batchId===t.batchId&&vn(this.mutations,t.mutations,((e,n)=>fc(e,n)))&&vn(this.baseMutations,t.baseMutations,((e,n)=>fc(e,n)))}}class Wo{constructor(t,e,n,s){this.batch=t,this.commitVersion=e,this.mutationResults=n,this.docVersions=s}static from(t,e,n){L(t.mutations.length===n.length);let s=(function(){return Vm})();const i=t.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new Wo(t,e,n,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ho{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mm{constructor(t,e,n){this.alias=t,this.aggregateType=e,this.fieldPath=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fm{constructor(t,e){this.count=t,this.unchangedNames=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dt,$;function mh(r){switch(r){case V.OK:return F();case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0;default:return F()}}function gh(r){if(r===void 0)return ct("GRPC error has no .code"),V.UNKNOWN;switch(r){case dt.OK:return V.OK;case dt.CANCELLED:return V.CANCELLED;case dt.UNKNOWN:return V.UNKNOWN;case dt.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case dt.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case dt.INTERNAL:return V.INTERNAL;case dt.UNAVAILABLE:return V.UNAVAILABLE;case dt.UNAUTHENTICATED:return V.UNAUTHENTICATED;case dt.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case dt.NOT_FOUND:return V.NOT_FOUND;case dt.ALREADY_EXISTS:return V.ALREADY_EXISTS;case dt.PERMISSION_DENIED:return V.PERMISSION_DENIED;case dt.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case dt.ABORTED:return V.ABORTED;case dt.OUT_OF_RANGE:return V.OUT_OF_RANGE;case dt.UNIMPLEMENTED:return V.UNIMPLEMENTED;case dt.DATA_LOSS:return V.DATA_LOSS;default:return F()}}($=dt||(dt={}))[$.OK=0]="OK",$[$.CANCELLED=1]="CANCELLED",$[$.UNKNOWN=2]="UNKNOWN",$[$.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",$[$.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",$[$.NOT_FOUND=5]="NOT_FOUND",$[$.ALREADY_EXISTS=6]="ALREADY_EXISTS",$[$.PERMISSION_DENIED=7]="PERMISSION_DENIED",$[$.UNAUTHENTICATED=16]="UNAUTHENTICATED",$[$.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",$[$.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",$[$.ABORTED=10]="ABORTED",$[$.OUT_OF_RANGE=11]="OUT_OF_RANGE",$[$.UNIMPLEMENTED=12]="UNIMPLEMENTED",$[$.INTERNAL=13]="INTERNAL",$[$.UNAVAILABLE=14]="UNAVAILABLE",$[$.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Om=new pe([4294967295,4294967295],0);function pc(r){const t=_l().encode(r),e=new ll;return e.update(t),new Uint8Array(e.digest())}function _c(r){const t=new DataView(r.buffer),e=t.getUint32(0,!0),n=t.getUint32(4,!0),s=t.getUint32(8,!0),i=t.getUint32(12,!0);return[new pe([e,n],0),new pe([s,i],0)]}class Yo{constructor(t,e,n){if(this.bitmap=t,this.padding=e,this.hashCount=n,e<0||e>=8)throw new _r(`Invalid padding: ${e}`);if(n<0)throw new _r(`Invalid hash count: ${n}`);if(t.length>0&&this.hashCount===0)throw new _r(`Invalid hash count: ${n}`);if(t.length===0&&e!==0)throw new _r(`Invalid padding when bitmap length is 0: ${e}`);this.Ee=8*t.length-e,this.de=pe.fromNumber(this.Ee)}Ae(t,e,n){let s=t.add(e.multiply(pe.fromNumber(n)));return s.compare(Om)===1&&(s=new pe([s.getBits(0),s.getBits(1)],0)),s.modulo(this.de).toNumber()}Re(t){return!!(this.bitmap[Math.floor(t/8)]&1<<t%8)}mightContain(t){if(this.Ee===0)return!1;const e=pc(t),[n,s]=_c(e);for(let i=0;i<this.hashCount;i++){const a=this.Ae(n,s,i);if(!this.Re(a))return!1}return!0}static create(t,e,n){const s=t%8==0?0:8-t%8,i=new Uint8Array(Math.ceil(t/8)),a=new Yo(i,s,e);return n.forEach((u=>a.insert(u))),a}insert(t){if(this.Ee===0)return;const e=pc(t),[n,s]=_c(e);for(let i=0;i<this.hashCount;i++){const a=this.Ae(n,s,i);this.Ve(a)}}Ve(t){const e=Math.floor(t/8),n=t%8;this.bitmap[e]|=1<<n}}class _r extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr{constructor(t,e,n,s,i){this.snapshotVersion=t,this.targetChanges=e,this.targetMismatches=n,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(t,e,n){const s=new Map;return s.set(t,$r.createSynthesizedTargetChangeForCurrentChange(t,e,n)),new Kr(U.min(),s,new et(B),Ft(),G())}}class $r{constructor(t,e,n,s,i){this.resumeToken=t,this.current=e,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(t,e,n){return new $r(n,e,G(),G(),G())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xs{constructor(t,e,n,s){this.me=t,this.removedTargetIds=e,this.key=n,this.fe=s}}class ph{constructor(t,e){this.targetId=t,this.ge=e}}class _h{constructor(t,e,n=ht.EMPTY_BYTE_STRING,s=null){this.state=t,this.targetIds=e,this.resumeToken=n,this.cause=s}}class yc{constructor(){this.pe=0,this.ye=Tc(),this.we=ht.EMPTY_BYTE_STRING,this.Se=!1,this.be=!0}get current(){return this.Se}get resumeToken(){return this.we}get De(){return this.pe!==0}get ve(){return this.be}Ce(t){t.approximateByteSize()>0&&(this.be=!0,this.we=t)}Fe(){let t=G(),e=G(),n=G();return this.ye.forEach(((s,i)=>{switch(i){case 0:t=t.add(s);break;case 2:e=e.add(s);break;case 1:n=n.add(s);break;default:F()}})),new $r(this.we,this.Se,t,e,n)}Me(){this.be=!1,this.ye=Tc()}xe(t,e){this.be=!0,this.ye=this.ye.insert(t,e)}Oe(t){this.be=!0,this.ye=this.ye.remove(t)}Ne(){this.pe+=1}Be(){this.pe-=1,L(this.pe>=0)}Le(){this.be=!0,this.Se=!0}}class Lm{constructor(t){this.ke=t,this.qe=new Map,this.Qe=Ft(),this.$e=ys(),this.Ue=ys(),this.Ke=new et(B)}We(t){for(const e of t.me)t.fe&&t.fe.isFoundDocument()?this.Ge(e,t.fe):this.ze(e,t.key,t.fe);for(const e of t.removedTargetIds)this.ze(e,t.key,t.fe)}je(t){this.forEachTarget(t,(e=>{const n=this.He(e);switch(t.state){case 0:this.Je(e)&&n.Ce(t.resumeToken);break;case 1:n.Be(),n.De||n.Me(),n.Ce(t.resumeToken);break;case 2:n.Be(),n.De||this.removeTarget(e);break;case 3:this.Je(e)&&(n.Le(),n.Ce(t.resumeToken));break;case 4:this.Je(e)&&(this.Ye(e),n.Ce(t.resumeToken));break;default:F()}}))}forEachTarget(t,e){t.targetIds.length>0?t.targetIds.forEach(e):this.qe.forEach(((n,s)=>{this.Je(s)&&e(s)}))}Ze(t){const e=t.targetId,n=t.ge.count,s=this.Xe(e);if(s){const i=s.target;if(js(i))if(n===0){const a=new M(i.path);this.ze(e,a,st.newNoDocument(a,U.min()))}else L(n===1);else{const a=this.et(e);if(a!==n){const u=this.tt(t),l=u?this.nt(u,t,a):1;if(l!==0){this.Ye(e);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ke=this.Ke.insert(e,d)}}}}}tt(t){const e=t.ge.unchangedNames;if(!e||!e.bits)return null;const{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=e;let a,u;try{a=ne(n).toUint8Array()}catch(l){if(l instanceof Fl)return wn("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{u=new Yo(a,s,i)}catch(l){return wn(l instanceof _r?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return u.Ee===0?null:u}nt(t,e,n){return e.ge.count===n-this.st(t,e.targetId)?0:2}st(t,e){const n=this.ke.getRemoteKeysForTarget(e);let s=0;return n.forEach((i=>{const a=this.ke.it(),u=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;t.mightContain(u)||(this.ze(e,i,null),s++)})),s}ot(t){const e=new Map;this.qe.forEach(((i,a)=>{const u=this.Xe(a);if(u){if(i.current&&js(u.target)){const l=new M(u.target.path);this._t(l).has(a)||this.ut(a,l)||this.ze(a,l,st.newNoDocument(l,t))}i.ve&&(e.set(a,i.Fe()),i.Me())}}));let n=G();this.Ue.forEach(((i,a)=>{let u=!0;a.forEachWhile((l=>{const d=this.Xe(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(u=!1,!1)})),u&&(n=n.add(i))})),this.Qe.forEach(((i,a)=>a.setReadTime(t)));const s=new Kr(t,e,this.Ke,this.Qe,n);return this.Qe=Ft(),this.$e=ys(),this.Ue=ys(),this.Ke=new et(B),s}Ge(t,e){if(!this.Je(t))return;const n=this.ut(t,e.key)?2:0;this.He(t).xe(e.key,n),this.Qe=this.Qe.insert(e.key,e),this.$e=this.$e.insert(e.key,this._t(e.key).add(t)),this.Ue=this.Ue.insert(e.key,this.ct(e.key).add(t))}ze(t,e,n){if(!this.Je(t))return;const s=this.He(t);this.ut(t,e)?s.xe(e,1):s.Oe(e),this.Ue=this.Ue.insert(e,this.ct(e).delete(t)),this.Ue=this.Ue.insert(e,this.ct(e).add(t)),n&&(this.Qe=this.Qe.insert(e,n))}removeTarget(t){this.qe.delete(t)}et(t){const e=this.He(t).Fe();return this.ke.getRemoteKeysForTarget(t).size+e.addedDocuments.size-e.removedDocuments.size}Ne(t){this.He(t).Ne()}He(t){let e=this.qe.get(t);return e||(e=new yc,this.qe.set(t,e)),e}ct(t){let e=this.Ue.get(t);return e||(e=new J(B),this.Ue=this.Ue.insert(t,e)),e}_t(t){let e=this.$e.get(t);return e||(e=new J(B),this.$e=this.$e.insert(t,e)),e}Je(t){const e=this.Xe(t)!==null;return e||b("WatchChangeAggregator","Detected inactive target",t),e}Xe(t){const e=this.qe.get(t);return e&&e.De?null:this.ke.lt(t)}Ye(t){this.qe.set(t,new yc),this.ke.getRemoteKeysForTarget(t).forEach((e=>{this.ze(t,e,null)}))}ut(t,e){return this.ke.getRemoteKeysForTarget(t).has(e)}}function ys(){return new et(M.comparator)}function Tc(){return new et(M.comparator)}const Um={asc:"ASCENDING",desc:"DESCENDING"},qm={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Bm={and:"AND",or:"OR"};class jm{constructor(t,e){this.databaseId=t,this.useProto3Json=e}}function To(r,t){return r.useProto3Json||Ur(t)?t:{value:t}}function Nn(r,t){return r.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function yh(r,t){return r.useProto3Json?t.toBase64():t.toUint8Array()}function zm(r,t){return Nn(r,t.toTimestamp())}function pt(r){return L(!!r),U.fromTimestamp((function(e){const n=ee(e);return new at(n.seconds,n.nanos)})(r))}function Xo(r,t){return Io(r,t).canonicalString()}function Io(r,t){const e=(function(s){return new W(["projects",s.projectId,"databases",s.database])})(r).child("documents");return t===void 0?e:e.child(t)}function Th(r){const t=W.fromString(r);return L(Ph(t)),t}function Nr(r,t){return Xo(r.databaseId,t.path)}function te(r,t){const e=Th(t);if(e.get(1)!==r.databaseId.projectId)throw new x(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+e.get(1)+" vs "+r.databaseId.projectId);if(e.get(3)!==r.databaseId.database)throw new x(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+e.get(3)+" vs "+r.databaseId.database);return new M(wh(e))}function Ih(r,t){return Xo(r.databaseId,t)}function Eh(r){const t=Th(r);return t.length===4?W.emptyPath():wh(t)}function Eo(r){return new W(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function wh(r){return L(r.length>4&&r.get(4)==="documents"),r.popFirst(5)}function Ic(r,t,e){return{name:Nr(r,t),fields:e.value.mapValue.fields}}function Gm(r,t,e){const n=te(r,t.name),s=pt(t.updateTime),i=t.createTime?pt(t.createTime):U.min(),a=new It({mapValue:{fields:t.fields}}),u=st.newFoundDocument(n,s,i,a);return e&&u.setHasCommittedMutations(),e?u.setHasCommittedMutations():u}function Km(r,t){return"found"in t?(function(n,s){L(!!s.found),s.found.name,s.found.updateTime;const i=te(n,s.found.name),a=pt(s.found.updateTime),u=s.found.createTime?pt(s.found.createTime):U.min(),l=new It({mapValue:{fields:s.found.fields}});return st.newFoundDocument(i,a,u,l)})(r,t):"missing"in t?(function(n,s){L(!!s.missing),L(!!s.readTime);const i=te(n,s.missing),a=pt(s.readTime);return st.newNoDocument(i,a)})(r,t):F()}function $m(r,t){let e;if("targetChange"in t){t.targetChange;const n=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:F()})(t.targetChange.targetChangeType||"NO_CHANGE"),s=t.targetChange.targetIds||[],i=(function(d,f){return d.useProto3Json?(L(f===void 0||typeof f=="string"),ht.fromBase64String(f||"")):(L(f===void 0||f instanceof Buffer||f instanceof Uint8Array),ht.fromUint8Array(f||new Uint8Array))})(r,t.targetChange.resumeToken),a=t.targetChange.cause,u=a&&(function(d){const f=d.code===void 0?V.UNKNOWN:gh(d.code);return new x(f,d.message||"")})(a);e=new _h(n,s,i,u||null)}else if("documentChange"in t){t.documentChange;const n=t.documentChange;n.document,n.document.name,n.document.updateTime;const s=te(r,n.document.name),i=pt(n.document.updateTime),a=n.document.createTime?pt(n.document.createTime):U.min(),u=new It({mapValue:{fields:n.document.fields}}),l=st.newFoundDocument(s,i,a,u),d=n.targetIds||[],f=n.removedTargetIds||[];e=new xs(d,f,l.key,l)}else if("documentDelete"in t){t.documentDelete;const n=t.documentDelete;n.document;const s=te(r,n.document),i=n.readTime?pt(n.readTime):U.min(),a=st.newNoDocument(s,i),u=n.removedTargetIds||[];e=new xs([],u,a.key,a)}else if("documentRemove"in t){t.documentRemove;const n=t.documentRemove;n.document;const s=te(r,n.document),i=n.removedTargetIds||[];e=new xs([],i,s,null)}else{if(!("filter"in t))return F();{t.filter;const n=t.filter;n.targetId;const{count:s=0,unchangedNames:i}=n,a=new Fm(s,i),u=n.targetId;e=new ph(u,a)}}return e}function Mr(r,t){let e;if(t instanceof qn)e={update:Ic(r,t.key,t.value)};else if(t instanceof Bn)e={delete:Nr(r,t.key)};else if(t instanceof se)e={update:Ic(r,t.key,t.data),updateMask:Zm(t.fieldMask)};else{if(!(t instanceof $o))return F();e={verify:Nr(r,t.key)}}return t.fieldTransforms.length>0&&(e.updateTransforms=t.fieldTransforms.map((n=>(function(i,a){const u=a.transform;if(u instanceof Dn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(u instanceof $e)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:u.elements}};if(u instanceof Qe)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:u.elements}};if(u instanceof kn)return{fieldPath:a.field.canonicalString(),increment:u.Ie};throw F()})(0,n)))),t.precondition.isNone||(e.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:zm(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:F()})(r,t.precondition)),e}function wo(r,t){const e=t.currentDocument?(function(i){return i.updateTime!==void 0?it.updateTime(pt(i.updateTime)):i.exists!==void 0?it.exists(i.exists):it.none()})(t.currentDocument):it.none(),n=t.updateTransforms?t.updateTransforms.map((s=>(function(a,u){let l=null;if("setToServerValue"in u)L(u.setToServerValue==="REQUEST_TIME"),l=new Dn;else if("appendMissingElements"in u){const f=u.appendMissingElements.values||[];l=new $e(f)}else if("removeAllFromArray"in u){const f=u.removeAllFromArray.values||[];l=new Qe(f)}else"increment"in u?l=new kn(a,u.increment):F();const d=ot.fromServerFormat(u.fieldPath);return new Gr(d,l)})(r,s))):[];if(t.update){t.update.name;const s=te(r,t.update.name),i=new It({mapValue:{fields:t.update.fields}});if(t.updateMask){const a=(function(l){const d=l.fieldPaths||[];return new Dt(d.map((f=>ot.fromServerFormat(f))))})(t.updateMask);return new se(s,i,a,e,n)}return new qn(s,i,e,n)}if(t.delete){const s=te(r,t.delete);return new Bn(s,e)}if(t.verify){const s=te(r,t.verify);return new $o(s,e)}return F()}function Qm(r,t){return r&&r.length>0?(L(t!==void 0),r.map((e=>(function(s,i){let a=s.updateTime?pt(s.updateTime):pt(i);return a.isEqual(U.min())&&(a=pt(i)),new Dm(a,s.transformResults||[])})(e,t)))):[]}function vh(r,t){return{documents:[Ih(r,t.path)]}}function Jo(r,t){const e={structuredQuery:{}},n=t.path;let s;t.collectionGroup!==null?(s=n,e.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(s=n.popLast(),e.structuredQuery.from=[{collectionId:n.lastSegment()}]),e.parent=Ih(r,s);const i=(function(d){if(d.length!==0)return Vh(X.create(d,"and"))})(t.filters);i&&(e.structuredQuery.where=i);const a=(function(d){if(d.length!==0)return d.map((f=>(function(T){return{field:de(T.field),direction:Ym(T.dir)}})(f)))})(t.orderBy);a&&(e.structuredQuery.orderBy=a);const u=To(r,t.limit);return u!==null&&(e.structuredQuery.limit=u),t.startAt&&(e.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(t.startAt)),t.endAt&&(e.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(t.endAt)),{ht:e,parent:s}}function Wm(r,t,e,n){const{ht:s,parent:i}=Jo(r,t),a={},u=[];let l=0;return e.forEach((d=>{const f="aggregate_"+l++;a[f]=d.alias,d.aggregateType==="count"?u.push({alias:f,count:{}}):d.aggregateType==="avg"?u.push({alias:f,avg:{field:de(d.fieldPath)}}):d.aggregateType==="sum"&&u.push({alias:f,sum:{field:de(d.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:u,structuredQuery:s.structuredQuery},parent:s.parent},Pt:a,parent:i}}function Ah(r){let t=Eh(r.parent);const e=r.structuredQuery,n=e.from?e.from.length:0;let s=null;if(n>0){L(n===1);const f=e.from[0];f.allDescendants?s=f.collectionId:t=t.child(f.collectionId)}let i=[];e.where&&(i=(function(g){const T=Rh(g);return T instanceof X&&jo(T)?T.getFilters():[T]})(e.where));let a=[];e.orderBy&&(a=(function(g){return g.map((T=>(function(C){return new kr(_n(C.field),(function(D){switch(D){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(C.direction))})(T)))})(e.orderBy));let u=null;e.limit&&(u=(function(g){let T;return T=typeof g=="object"?g.value:g,Ur(T)?null:T})(e.limit));let l=null;e.startAt&&(l=(function(g){const T=!!g.before,P=g.values||[];return new Ee(P,T)})(e.startAt));let d=null;return e.endAt&&(d=(function(g){const T=!g.before,P=g.values||[];return new Ee(P,T)})(e.endAt)),Jl(t,s,a,i,u,"F",l,d)}function Hm(r,t){const e=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return F()}})(t.purpose);return e==null?null:{"goog-listen-tags":e}}function Rh(r){return r.unaryFilter!==void 0?(function(e){switch(e.unaryFilter.op){case"IS_NAN":const n=_n(e.unaryFilter.field);return K.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=_n(e.unaryFilter.field);return K.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=_n(e.unaryFilter.field);return K.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=_n(e.unaryFilter.field);return K.create(a,"!=",{nullValue:"NULL_VALUE"});default:return F()}})(r):r.fieldFilter!==void 0?(function(e){return K.create(_n(e.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return F()}})(e.fieldFilter.op),e.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(e){return X.create(e.compositeFilter.filters.map((n=>Rh(n))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return F()}})(e.compositeFilter.op))})(r):F()}function Ym(r){return Um[r]}function Xm(r){return qm[r]}function Jm(r){return Bm[r]}function de(r){return{fieldPath:r.canonicalString()}}function _n(r){return ot.fromServerFormat(r.fieldPath)}function Vh(r){return r instanceof K?(function(e){if(e.op==="=="){if(sc(e.value))return{unaryFilter:{field:de(e.field),op:"IS_NAN"}};if(rc(e.value))return{unaryFilter:{field:de(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(sc(e.value))return{unaryFilter:{field:de(e.field),op:"IS_NOT_NAN"}};if(rc(e.value))return{unaryFilter:{field:de(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:de(e.field),op:Xm(e.op),value:e.value}}})(r):r instanceof X?(function(e){const n=e.getFilters().map((s=>Vh(s)));return n.length===1?n[0]:{compositeFilter:{op:Jm(e.op),filters:n}}})(r):F()}function Zm(r){const t=[];return r.fields.forEach((e=>t.push(e.canonicalString()))),{fieldPaths:t}}function Ph(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(t,e,n,s,i=U.min(),a=U.min(),u=ht.EMPTY_BYTE_STRING,l=null){this.target=t,this.targetId=e,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=u,this.expectedCount=l}withSequenceNumber(t){return new Zt(this.target,this.targetId,this.purpose,t,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(t,e){return new Zt(this.target,this.targetId,this.purpose,this.sequenceNumber,e,this.lastLimboFreeSnapshotVersion,t,null)}withExpectedCount(t){return new Zt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,t)}withLastLimboFreeSnapshotVersion(t){return new Zt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,t,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sh{constructor(t){this.Tt=t}}function tg(r,t){let e;if(t.document)e=Gm(r.Tt,t.document,!!t.hasCommittedMutations);else if(t.noDocument){const n=M.fromSegments(t.noDocument.path),s=He(t.noDocument.readTime);e=st.newNoDocument(n,s),t.hasCommittedMutations&&e.setHasCommittedMutations()}else{if(!t.unknownDocument)return F();{const n=M.fromSegments(t.unknownDocument.path),s=He(t.unknownDocument.version);e=st.newUnknownDocument(n,s)}}return t.readTime&&e.setReadTime((function(s){const i=new at(s[0],s[1]);return U.fromTimestamp(i)})(t.readTime)),e}function Ec(r,t){const e=t.key,n={prefixPath:e.getCollectionPath().popLast().toArray(),collectionGroup:e.collectionGroup,documentId:e.path.lastSegment(),readTime:Ks(t.readTime),hasCommittedMutations:t.hasCommittedMutations};if(t.isFoundDocument())n.document=(function(i,a){return{name:Nr(i,a.key),fields:a.data.value.mapValue.fields,updateTime:Nn(i,a.version.toTimestamp()),createTime:Nn(i,a.createTime.toTimestamp())}})(r.Tt,t);else if(t.isNoDocument())n.noDocument={path:e.path.toArray(),readTime:We(t.version)};else{if(!t.isUnknownDocument())return F();n.unknownDocument={path:e.path.toArray(),version:We(t.version)}}return n}function Ks(r){const t=r.toTimestamp();return[t.seconds,t.nanoseconds]}function We(r){const t=r.toTimestamp();return{seconds:t.seconds,nanoseconds:t.nanoseconds}}function He(r){const t=new at(r.seconds,r.nanoseconds);return U.fromTimestamp(t)}function Fe(r,t){const e=(t.baseMutations||[]).map((i=>wo(r.Tt,i)));for(let i=0;i<t.mutations.length-1;++i){const a=t.mutations[i];if(i+1<t.mutations.length&&t.mutations[i+1].transform!==void 0){const u=t.mutations[i+1];a.updateTransforms=u.transform.fieldTransforms,t.mutations.splice(i+1,1),++i}}const n=t.mutations.map((i=>wo(r.Tt,i))),s=at.fromMillis(t.localWriteTimeMs);return new Qo(t.batchId,s,e,n)}function yr(r){const t=He(r.readTime),e=r.lastLimboFreeSnapshotVersion!==void 0?He(r.lastLimboFreeSnapshotVersion):U.min();let n;return n=(function(i){return i.documents!==void 0})(r.query)?(function(i){return L(i.documents.length===1),Ot(jr(Eh(i.documents[0])))})(r.query):(function(i){return Ot(Ah(i))})(r.query),new Zt(n,r.targetId,"TargetPurposeListen",r.lastListenSequenceNumber,t,e,ht.fromBase64String(r.resumeToken))}function bh(r,t){const e=We(t.snapshotVersion),n=We(t.lastLimboFreeSnapshotVersion);let s;s=js(t.target)?vh(r.Tt,t.target):Jo(r.Tt,t.target).ht;const i=t.resumeToken.toBase64();return{targetId:t.targetId,canonicalId:Ke(t.target),readTime:e,resumeToken:i,lastListenSequenceNumber:t.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function Ch(r){const t=Ah({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Gs(t,t.limit,"L"):t}function Xi(r,t){return new Ho(t.largestBatchId,wo(r.Tt,t.overlayMutation))}function wc(r,t){const e=t.path.lastSegment();return[r,Pt(t.path.popLast()),e]}function vc(r,t,e,n){return{indexId:r,uid:t,sequenceNumber:e,readTime:We(n.readTime),documentKey:Pt(n.documentKey.path),largestBatchId:n.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eg{getBundleMetadata(t,e){return Ac(t).get(e).next((n=>{if(n)return(function(i){return{id:i.bundleId,createTime:He(i.createTime),version:i.version}})(n)}))}saveBundleMetadata(t,e){return Ac(t).put((function(s){return{bundleId:s.id,createTime:We(pt(s.createTime)),version:s.version}})(e))}getNamedQuery(t,e){return Rc(t).get(e).next((n=>{if(n)return(function(i){return{name:i.name,query:Ch(i.bundledQuery),readTime:He(i.readTime)}})(n)}))}saveNamedQuery(t,e){return Rc(t).put((function(s){return{name:s.name,readTime:We(pt(s.readTime)),bundledQuery:s.bundledQuery}})(e))}}function Ac(r){return ft(r,ri)}function Rc(r){return ft(r,si)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class di{constructor(t,e){this.serializer=t,this.userId=e}static It(t,e){const n=e.uid||"";return new di(t,n)}getOverlay(t,e){return lr(t).get(wc(this.userId,e)).next((n=>n?Xi(this.serializer,n):null))}getOverlays(t,e){const n=Kt();return v.forEach(e,(s=>this.getOverlay(t,s).next((i=>{i!==null&&n.set(s,i)})))).next((()=>n))}saveOverlays(t,e,n){const s=[];return n.forEach(((i,a)=>{const u=new Ho(e,a);s.push(this.Et(t,u))})),v.waitFor(s)}removeOverlaysForBatchId(t,e,n){const s=new Set;e.forEach((a=>s.add(Pt(a.getCollectionPath()))));const i=[];return s.forEach((a=>{const u=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(lr(t).J(lo,u))})),v.waitFor(i)}getOverlaysForCollection(t,e,n){const s=Kt(),i=Pt(e),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return lr(t).G(lo,a).next((u=>{for(const l of u){const d=Xi(this.serializer,l);s.set(d.getKey(),d)}return s}))}getOverlaysForCollectionGroup(t,e,n,s){const i=Kt();let a;const u=IDBKeyRange.bound([this.userId,e,n],[this.userId,e,Number.POSITIVE_INFINITY],!0);return lr(t).Z({index:xl,range:u},((l,d,f)=>{const g=Xi(this.serializer,d);i.size()<s||g.largestBatchId===a?(i.set(g.getKey(),g),a=g.largestBatchId):f.done()})).next((()=>i))}Et(t,e){return lr(t).put((function(s,i,a){const[u,l,d]=wc(i,a.mutation.key);return{userId:i,collectionPath:l,documentId:d,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:Mr(s.Tt,a.mutation)}})(this.serializer,this.userId,e))}}function lr(r){return ft(r,ii)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ng{dt(t){return ft(t,Lo)}getSessionToken(t){return this.dt(t).get("sessionToken").next((e=>{const n=e?.value;return n?ht.fromUint8Array(n):ht.EMPTY_BYTE_STRING}))}setSessionToken(t,e){return this.dt(t).put({name:"sessionToken",value:e.toUint8Array()})}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oe{constructor(){}At(t,e){this.Rt(t,e),e.Vt()}Rt(t,e){if("nullValue"in t)this.ft(e,5);else if("booleanValue"in t)this.ft(e,10),e.gt(t.booleanValue?1:0);else if("integerValue"in t)this.ft(e,15),e.gt(rt(t.integerValue));else if("doubleValue"in t){const n=rt(t.doubleValue);isNaN(n)?this.ft(e,13):(this.ft(e,15),Vr(n)?e.gt(0):e.gt(n))}else if("timestampValue"in t){let n=t.timestampValue;this.ft(e,20),typeof n=="string"&&(n=ee(n)),e.yt(`${n.seconds||""}`),e.gt(n.nanos||0)}else if("stringValue"in t)this.wt(t.stringValue,e),this.St(e);else if("bytesValue"in t)this.ft(e,30),e.bt(ne(t.bytesValue)),this.St(e);else if("referenceValue"in t)this.Dt(t.referenceValue,e);else if("geoPointValue"in t){const n=t.geoPointValue;this.ft(e,45),e.gt(n.latitude||0),e.gt(n.longitude||0)}else"mapValue"in t?jl(t)?this.ft(e,Number.MAX_SAFE_INTEGER):ui(t)?this.vt(t.mapValue,e):(this.Ct(t.mapValue,e),this.St(e)):"arrayValue"in t?(this.Ft(t.arrayValue,e),this.St(e)):F()}wt(t,e){this.ft(e,25),this.Mt(t,e)}Mt(t,e){e.yt(t)}Ct(t,e){const n=t.fields||{};this.ft(e,55);for(const s of Object.keys(n))this.wt(s,e),this.Rt(n[s],e)}vt(t,e){var n,s;const i=t.fields||{};this.ft(e,53);const a=bn,u=((s=(n=i[a].arrayValue)===null||n===void 0?void 0:n.values)===null||s===void 0?void 0:s.length)||0;this.ft(e,15),e.gt(rt(u)),this.wt(a,e),this.Rt(i[a],e)}Ft(t,e){const n=t.values||[];this.ft(e,50);for(const s of n)this.Rt(s,e)}Dt(t,e){this.ft(e,37),M.fromName(t).path.forEach((n=>{this.ft(e,60),this.Mt(n,e)}))}ft(t,e){t.gt(e)}St(t){t.gt(2)}}Oe.xt=new Oe;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hn=255;function rg(r){if(r===0)return 8;let t=0;return r>>4||(t+=4,r<<=4),r>>6||(t+=2,r<<=2),r>>7||(t+=1),t}function Vc(r){const t=64-(function(n){let s=0;for(let i=0;i<8;++i){const a=rg(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(t/8)}class sg{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ot(t){const e=t[Symbol.iterator]();let n=e.next();for(;!n.done;)this.Nt(n.value),n=e.next();this.Bt()}Lt(t){const e=t[Symbol.iterator]();let n=e.next();for(;!n.done;)this.kt(n.value),n=e.next();this.qt()}Qt(t){for(const e of t){const n=e.charCodeAt(0);if(n<128)this.Nt(n);else if(n<2048)this.Nt(960|n>>>6),this.Nt(128|63&n);else if(e<"\uD800"||"\uDBFF"<e)this.Nt(480|n>>>12),this.Nt(128|63&n>>>6),this.Nt(128|63&n);else{const s=e.codePointAt(0);this.Nt(240|s>>>18),this.Nt(128|63&s>>>12),this.Nt(128|63&s>>>6),this.Nt(128|63&s)}}this.Bt()}$t(t){for(const e of t){const n=e.charCodeAt(0);if(n<128)this.kt(n);else if(n<2048)this.kt(960|n>>>6),this.kt(128|63&n);else if(e<"\uD800"||"\uDBFF"<e)this.kt(480|n>>>12),this.kt(128|63&n>>>6),this.kt(128|63&n);else{const s=e.codePointAt(0);this.kt(240|s>>>18),this.kt(128|63&s>>>12),this.kt(128|63&s>>>6),this.kt(128|63&s)}}this.qt()}Ut(t){const e=this.Kt(t),n=Vc(e);this.Wt(1+n),this.buffer[this.position++]=255&n;for(let s=e.length-n;s<e.length;++s)this.buffer[this.position++]=255&e[s]}Gt(t){const e=this.Kt(t),n=Vc(e);this.Wt(1+n),this.buffer[this.position++]=~(255&n);for(let s=e.length-n;s<e.length;++s)this.buffer[this.position++]=~(255&e[s])}zt(){this.jt(hn),this.jt(255)}Ht(){this.Jt(hn),this.Jt(255)}reset(){this.position=0}seed(t){this.Wt(t.length),this.buffer.set(t,this.position),this.position+=t.length}Yt(){return this.buffer.slice(0,this.position)}Kt(t){const e=(function(i){const a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(t),n=!!(128&e[0]);e[0]^=n?255:128;for(let s=1;s<e.length;++s)e[s]^=n?255:0;return e}Nt(t){const e=255&t;e===0?(this.jt(0),this.jt(255)):e===hn?(this.jt(hn),this.jt(0)):this.jt(e)}kt(t){const e=255&t;e===0?(this.Jt(0),this.Jt(255)):e===hn?(this.Jt(hn),this.Jt(0)):this.Jt(t)}Bt(){this.jt(0),this.jt(1)}qt(){this.Jt(0),this.Jt(1)}jt(t){this.Wt(1),this.buffer[this.position++]=t}Jt(t){this.Wt(1),this.buffer[this.position++]=~t}Wt(t){const e=t+this.position;if(e<=this.buffer.length)return;let n=2*this.buffer.length;n<e&&(n=e);const s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}}class ig{constructor(t){this.Zt=t}bt(t){this.Zt.Ot(t)}yt(t){this.Zt.Qt(t)}gt(t){this.Zt.Ut(t)}Vt(){this.Zt.zt()}}class og{constructor(t){this.Zt=t}bt(t){this.Zt.Lt(t)}yt(t){this.Zt.$t(t)}gt(t){this.Zt.Gt(t)}Vt(){this.Zt.Ht()}}class hr{constructor(){this.Zt=new sg,this.Xt=new ig(this.Zt),this.en=new og(this.Zt)}seed(t){this.Zt.seed(t)}tn(t){return t===0?this.Xt:this.en}Yt(){return this.Zt.Yt()}reset(){this.Zt.reset()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Le{constructor(t,e,n,s){this.indexId=t,this.documentKey=e,this.arrayValue=n,this.directionalValue=s}nn(){const t=this.directionalValue.length,e=t===0||this.directionalValue[t-1]===255?t+1:t,n=new Uint8Array(e);return n.set(this.directionalValue,0),e!==t?n.set([0],this.directionalValue.length):++n[n.length-1],new Le(this.indexId,this.documentKey,this.arrayValue,n)}}function ce(r,t){let e=r.indexId-t.indexId;return e!==0?e:(e=Pc(r.arrayValue,t.arrayValue),e!==0?e:(e=Pc(r.directionalValue,t.directionalValue),e!==0?e:M.comparator(r.documentKey,t.documentKey)))}function Pc(r,t){for(let e=0;e<r.length&&e<t.length;++e){const n=r[e]-t[e];if(n!==0)return n}return r.length-t.length}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sc{constructor(t){this.rn=new J(((e,n)=>ot.comparator(e.field,n.field))),this.collectionId=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment(),this.sn=t.orderBy,this._n=[];for(const e of t.filters){const n=e;n.isInequality()?this.rn=this.rn.add(n):this._n.push(n)}}get an(){return this.rn.size>1}un(t){if(L(t.collectionGroup===this.collectionId),this.an)return!1;const e=ao(t);if(e!==void 0&&!this.cn(e))return!1;const n=ke(t);let s=new Set,i=0,a=0;for(;i<n.length&&this.cn(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.rn.size>0){const u=this.rn.getIterator().getNext();if(!s.has(u.field.canonicalString())){const l=n[i];if(!this.ln(u,l)||!this.hn(this.sn[a++],l))return!1}++i}for(;i<n.length;++i){const u=n[i];if(a>=this.sn.length||!this.hn(this.sn[a++],u))return!1}return!0}Pn(){if(this.an)return null;let t=new J(ot.comparator);const e=[];for(const n of this._n)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")e.push(new As(n.field,2));else{if(t.has(n.field))continue;t=t.add(n.field),e.push(new As(n.field,0))}for(const n of this.sn)n.field.isKeyField()||t.has(n.field)||(t=t.add(n.field),e.push(new As(n.field,n.dir==="asc"?0:1)));return new Ms(Ms.UNKNOWN_ID,this.collectionId,e,Rr.empty())}cn(t){for(const e of this._n)if(this.ln(e,t))return!0;return!1}ln(t,e){if(t===void 0||!t.field.isEqual(e.fieldPath))return!1;const n=t.op==="array-contains"||t.op==="array-contains-any";return e.kind===2===n}hn(t,e){return!!t.field.isEqual(e.fieldPath)&&(e.kind===0&&t.dir==="asc"||e.kind===1&&t.dir==="desc")}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xh(r){var t,e;if(L(r instanceof K||r instanceof X),r instanceof K){if(r instanceof Xl){const s=((e=(t=r.value.arrayValue)===null||t===void 0?void 0:t.values)===null||e===void 0?void 0:e.map((i=>K.create(r.field,"==",i))))||[];return X.create(s,"or")}return r}const n=r.filters.map((s=>xh(s)));return X.create(n,r.op)}function ag(r){if(r.getFilters().length===0)return[];const t=Ro(xh(r));return L(Dh(t)),vo(t)||Ao(t)?[t]:t.getFilters()}function vo(r){return r instanceof K}function Ao(r){return r instanceof X&&jo(r)}function Dh(r){return vo(r)||Ao(r)||(function(e){if(e instanceof X&&go(e)){for(const n of e.getFilters())if(!vo(n)&&!Ao(n))return!1;return!0}return!1})(r)}function Ro(r){if(L(r instanceof K||r instanceof X),r instanceof K)return r;if(r.filters.length===1)return Ro(r.filters[0]);const t=r.filters.map((n=>Ro(n)));let e=X.create(t,r.op);return e=$s(e),Dh(e)?e:(L(e instanceof X),L(xn(e)),L(e.filters.length>1),e.filters.reduce(((n,s)=>Zo(n,s))))}function Zo(r,t){let e;return L(r instanceof K||r instanceof X),L(t instanceof K||t instanceof X),e=r instanceof K?t instanceof K?(function(s,i){return X.create([s,i],"and")})(r,t):bc(r,t):t instanceof K?bc(t,r):(function(s,i){if(L(s.filters.length>0&&i.filters.length>0),xn(s)&&xn(i))return Wl(s,i.getFilters());const a=go(s)?s:i,u=go(s)?i:s,l=a.filters.map((d=>Zo(d,u)));return X.create(l,"or")})(r,t),$s(e)}function bc(r,t){if(xn(t))return Wl(t,r.getFilters());{const e=t.filters.map((n=>Zo(r,n)));return X.create(e,"or")}}function $s(r){if(L(r instanceof K||r instanceof X),r instanceof K)return r;const t=r.getFilters();if(t.length===1)return $s(t[0]);if($l(r))return r;const e=t.map((s=>$s(s))),n=[];return e.forEach((s=>{s instanceof K?n.push(s):s instanceof X&&(s.op===r.op?n.push(...s.filters):n.push(s))})),n.length===1?n[0]:X.create(n,r.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ug{constructor(){this.Tn=new ta}addToCollectionParentIndex(t,e){return this.Tn.add(e),v.resolve()}getCollectionParents(t,e){return v.resolve(this.Tn.getEntries(e))}addFieldIndex(t,e){return v.resolve()}deleteFieldIndex(t,e){return v.resolve()}deleteAllFieldIndexes(t){return v.resolve()}createTargetIndexes(t,e){return v.resolve()}getDocumentsMatchingTarget(t,e){return v.resolve(null)}getIndexType(t,e){return v.resolve(0)}getFieldIndexes(t,e){return v.resolve([])}getNextCollectionGroupToUpdate(t){return v.resolve(null)}getMinOffset(t,e){return v.resolve(Lt.min())}getMinOffsetFromCollectionGroup(t,e){return v.resolve(Lt.min())}updateCollectionGroup(t,e,n){return v.resolve()}updateIndexEntries(t,e){return v.resolve()}}class ta{constructor(){this.index={}}add(t){const e=t.lastSegment(),n=t.popLast(),s=this.index[e]||new J(W.comparator),i=!s.has(n);return this.index[e]=s.add(n),i}has(t){const e=t.lastSegment(),n=t.popLast(),s=this.index[e];return s&&s.has(n)}getEntries(t){return(this.index[t]||new J(W.comparator)).toArray()}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cc="IndexedDbIndexManager",Ts=new Uint8Array(0);class cg{constructor(t,e){this.databaseId=e,this.In=new ta,this.En=new re((n=>Ke(n)),((n,s)=>Br(n,s))),this.uid=t.uid||""}addToCollectionParentIndex(t,e){if(!this.In.has(e)){const n=e.lastSegment(),s=e.popLast();t.addOnCommittedListener((()=>{this.In.add(e)}));const i={collectionId:n,parent:Pt(s)};return xc(t).put(i)}return v.resolve()}getCollectionParents(t,e){const n=[],s=IDBKeyRange.bound([e,""],[Tl(e),""],!1,!0);return xc(t).G(s).next((i=>{for(const a of i){if(a.collectionId!==e)break;n.push(Gt(a.parent))}return n}))}addFieldIndex(t,e){const n=dr(t),s=(function(u){return{indexId:u.indexId,collectionGroup:u.collectionGroup,fields:u.fields.map((l=>[l.fieldPath.canonicalString(),l.kind]))}})(e);delete s.indexId;const i=n.add(s);if(e.indexState){const a=fn(t);return i.next((u=>{a.put(vc(u,this.uid,e.indexState.sequenceNumber,e.indexState.offset))}))}return i.next()}deleteFieldIndex(t,e){const n=dr(t),s=fn(t),i=dn(t);return n.delete(e.indexId).next((()=>s.delete(IDBKeyRange.bound([e.indexId],[e.indexId+1],!1,!0)))).next((()=>i.delete(IDBKeyRange.bound([e.indexId],[e.indexId+1],!1,!0))))}deleteAllFieldIndexes(t){const e=dr(t),n=dn(t),s=fn(t);return e.J().next((()=>n.J())).next((()=>s.J()))}createTargetIndexes(t,e){return v.forEach(this.dn(e),(n=>this.getIndexType(t,n).next((s=>{if(s===0||s===1){const i=new Sc(n).Pn();if(i!=null)return this.addFieldIndex(t,i)}}))))}getDocumentsMatchingTarget(t,e){const n=dn(t);let s=!0;const i=new Map;return v.forEach(this.dn(e),(a=>this.An(t,a).next((u=>{s&&(s=!!u),i.set(a,u)})))).next((()=>{if(s){let a=G();const u=[];return v.forEach(i,((l,d)=>{b(Cc,`Using index ${(function(q){return`id=${q.indexId}|cg=${q.collectionGroup}|f=${q.fields.map((Y=>`${Y.fieldPath}:${Y.kind}`)).join(",")}`})(l)} to execute ${Ke(e)}`);const f=(function(q,Y){const tt=ao(Y);if(tt===void 0)return null;for(const Q of zs(q,tt.fieldPath))switch(Q.op){case"array-contains-any":return Q.value.arrayValue.values||[];case"array-contains":return[Q.value]}return null})(d,l),g=(function(q,Y){const tt=new Map;for(const Q of ke(Y))for(const I of zs(q,Q.fieldPath))switch(I.op){case"==":case"in":tt.set(Q.fieldPath.canonicalString(),I.value);break;case"not-in":case"!=":return tt.set(Q.fieldPath.canonicalString(),I.value),Array.from(tt.values())}return null})(d,l),T=(function(q,Y){const tt=[];let Q=!0;for(const I of ke(Y)){const p=I.kind===0?cc(q,I.fieldPath,q.startAt):lc(q,I.fieldPath,q.startAt);tt.push(p.value),Q&&(Q=p.inclusive)}return new Ee(tt,Q)})(d,l),P=(function(q,Y){const tt=[];let Q=!0;for(const I of ke(Y)){const p=I.kind===0?lc(q,I.fieldPath,q.endAt):cc(q,I.fieldPath,q.endAt);tt.push(p.value),Q&&(Q=p.inclusive)}return new Ee(tt,Q)})(d,l),C=this.Rn(l,d,T),k=this.Rn(l,d,P),D=this.Vn(l,d,g),j=this.mn(l.indexId,f,C,T.inclusive,k,P.inclusive,D);return v.forEach(j,(z=>n.H(z,e.limit).next((q=>{q.forEach((Y=>{const tt=M.fromSegments(Y.documentKey);a.has(tt)||(a=a.add(tt),u.push(tt))}))}))))})).next((()=>u))}return v.resolve(null)}))}dn(t){let e=this.En.get(t);return e||(t.filters.length===0?e=[t]:e=ag(X.create(t.filters,"and")).map((n=>_o(t.path,t.collectionGroup,t.orderBy,n.getFilters(),t.limit,t.startAt,t.endAt))),this.En.set(t,e),e)}mn(t,e,n,s,i,a,u){const l=(e!=null?e.length:1)*Math.max(n.length,i.length),d=l/(e!=null?e.length:1),f=[];for(let g=0;g<l;++g){const T=e?this.fn(e[g/d]):Ts,P=this.gn(t,T,n[g%d],s),C=this.pn(t,T,i[g%d],a),k=u.map((D=>this.gn(t,T,D,!0)));f.push(...this.createRange(P,C,k))}return f}gn(t,e,n,s){const i=new Le(t,M.empty(),e,n);return s?i:i.nn()}pn(t,e,n,s){const i=new Le(t,M.empty(),e,n);return s?i.nn():i}An(t,e){const n=new Sc(e),s=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment();return this.getFieldIndexes(t,s).next((i=>{let a=null;for(const u of i)n.un(u)&&(!a||u.fields.length>a.fields.length)&&(a=u);return a}))}getIndexType(t,e){let n=2;const s=this.dn(e);return v.forEach(s,(i=>this.An(t,i).next((a=>{a?n!==0&&a.fields.length<(function(l){let d=new J(ot.comparator),f=!1;for(const g of l.filters)for(const T of g.getFlattenedFilters())T.field.isKeyField()||(T.op==="array-contains"||T.op==="array-contains-any"?f=!0:d=d.add(T.field));for(const g of l.orderBy)g.field.isKeyField()||(d=d.add(g.field));return d.size+(f?1:0)})(i)&&(n=1):n=0})))).next((()=>(function(a){return a.limit!==null})(e)&&s.length>1&&n===2?1:n))}yn(t,e){const n=new hr;for(const s of ke(t)){const i=e.data.field(s.fieldPath);if(i==null)return null;const a=n.tn(s.kind);Oe.xt.At(i,a)}return n.Yt()}fn(t){const e=new hr;return Oe.xt.At(t,e.tn(0)),e.Yt()}wn(t,e){const n=new hr;return Oe.xt.At(Ge(this.databaseId,e),n.tn((function(i){const a=ke(i);return a.length===0?0:a[a.length-1].kind})(t))),n.Yt()}Vn(t,e,n){if(n===null)return[];let s=[];s.push(new hr);let i=0;for(const a of ke(t)){const u=n[i++];for(const l of s)if(this.Sn(e,a.fieldPath)&&Dr(u))s=this.bn(s,a,u);else{const d=l.tn(a.kind);Oe.xt.At(u,d)}}return this.Dn(s)}Rn(t,e,n){return this.Vn(t,e,n.position)}Dn(t){const e=[];for(let n=0;n<t.length;++n)e[n]=t[n].Yt();return e}bn(t,e,n){const s=[...t],i=[];for(const a of n.arrayValue.values||[])for(const u of s){const l=new hr;l.seed(u.Yt()),Oe.xt.At(a,l.tn(e.kind)),i.push(l)}return i}Sn(t,e){return!!t.filters.find((n=>n instanceof K&&n.field.isEqual(e)&&(n.op==="in"||n.op==="not-in")))}getFieldIndexes(t,e){const n=dr(t),s=fn(t);return(e?n.G(co,IDBKeyRange.bound(e,e)):n.G()).next((i=>{const a=[];return v.forEach(i,(u=>s.get([u.indexId,this.uid]).next((l=>{a.push((function(f,g){const T=g?new Rr(g.sequenceNumber,new Lt(He(g.readTime),new M(Gt(g.documentKey)),g.largestBatchId)):Rr.empty(),P=f.fields.map((([C,k])=>new As(ot.fromServerFormat(C),k)));return new Ms(f.indexId,f.collectionGroup,P,T)})(u,l))})))).next((()=>a))}))}getNextCollectionGroupToUpdate(t){return this.getFieldIndexes(t).next((e=>e.length===0?null:(e.sort(((n,s)=>{const i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:B(n.collectionGroup,s.collectionGroup)})),e[0].collectionGroup)))}updateCollectionGroup(t,e,n){const s=dr(t),i=fn(t);return this.vn(t).next((a=>s.G(co,IDBKeyRange.bound(e,e)).next((u=>v.forEach(u,(l=>i.put(vc(l.indexId,this.uid,a,n))))))))}updateIndexEntries(t,e){const n=new Map;return v.forEach(e,((s,i)=>{const a=n.get(s.collectionGroup);return(a?v.resolve(a):this.getFieldIndexes(t,s.collectionGroup)).next((u=>(n.set(s.collectionGroup,u),v.forEach(u,(l=>this.Cn(t,s,l).next((d=>{const f=this.Fn(i,l);return d.isEqual(f)?v.resolve():this.Mn(t,i,l,d,f)})))))))}))}xn(t,e,n,s){return dn(t).put({indexId:s.indexId,uid:this.uid,arrayValue:s.arrayValue,directionalValue:s.directionalValue,orderedDocumentKey:this.wn(n,e.key),documentKey:e.key.path.toArray()})}On(t,e,n,s){return dn(t).delete([s.indexId,this.uid,s.arrayValue,s.directionalValue,this.wn(n,e.key),e.key.path.toArray()])}Cn(t,e,n){const s=dn(t);let i=new J(ce);return s.Z({index:Cl,range:IDBKeyRange.only([n.indexId,this.uid,this.wn(n,e)])},((a,u)=>{i=i.add(new Le(n.indexId,e,u.arrayValue,u.directionalValue))})).next((()=>i))}Fn(t,e){let n=new J(ce);const s=this.yn(e,t);if(s==null)return n;const i=ao(e);if(i!=null){const a=t.data.field(i.fieldPath);if(Dr(a))for(const u of a.arrayValue.values||[])n=n.add(new Le(e.indexId,t.key,this.fn(u),s))}else n=n.add(new Le(e.indexId,t.key,Ts,s));return n}Mn(t,e,n,s,i){b(Cc,"Updating index entries for document '%s'",e.key);const a=[];return(function(l,d,f,g,T){const P=l.getIterator(),C=d.getIterator();let k=ln(P),D=ln(C);for(;k||D;){let j=!1,z=!1;if(k&&D){const q=f(k,D);q<0?z=!0:q>0&&(j=!0)}else k!=null?z=!0:j=!0;j?(g(D),D=ln(C)):z?(T(k),k=ln(P)):(k=ln(P),D=ln(C))}})(s,i,ce,(u=>{a.push(this.xn(t,e,n,u))}),(u=>{a.push(this.On(t,e,n,u))})),v.waitFor(a)}vn(t){let e=1;return fn(t).Z({index:bl,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},((n,s,i)=>{i.done(),e=s.sequenceNumber+1})).next((()=>e))}createRange(t,e,n){n=n.sort(((a,u)=>ce(a,u))).filter(((a,u,l)=>!u||ce(a,l[u-1])!==0));const s=[];s.push(t);for(const a of n){const u=ce(a,t),l=ce(a,e);if(u===0)s[0]=t.nn();else if(u>0&&l<0)s.push(a),s.push(a.nn());else if(l>0)break}s.push(e);const i=[];for(let a=0;a<s.length;a+=2){if(this.Nn(s[a],s[a+1]))return[];const u=[s[a].indexId,this.uid,s[a].arrayValue,s[a].directionalValue,Ts,[]],l=[s[a+1].indexId,this.uid,s[a+1].arrayValue,s[a+1].directionalValue,Ts,[]];i.push(IDBKeyRange.bound(u,l))}return i}Nn(t,e){return ce(t,e)>0}getMinOffsetFromCollectionGroup(t,e){return this.getFieldIndexes(t,e).next(Dc)}getMinOffset(t,e){return v.mapArray(this.dn(e),(n=>this.An(t,n).next((s=>s||F())))).next(Dc)}}function xc(r){return ft(r,br)}function dn(r){return ft(r,qs)}function dr(r){return ft(r,Oo)}function fn(r){return ft(r,Us)}function Dc(r){L(r.length!==0);let t=r[0].indexState.offset,e=t.largestBatchId;for(let n=1;n<r.length;n++){const s=r[n].indexState.offset;No(s,t)<0&&(t=s),e<s.largestBatchId&&(e=s.largestBatchId)}return new Lt(t.readTime,t.documentKey,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kc={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},kh=41943040;class Vt{static withCacheSize(t){return new Vt(t,Vt.DEFAULT_COLLECTION_PERCENTILE,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(t,e,n){this.cacheSizeCollectionThreshold=t,this.percentileToCollect=e,this.maximumSequenceNumbersToCollect=n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nh(r,t,e){const n=r.store(Bt),s=r.store(Rn),i=[],a=IDBKeyRange.only(e.batchId);let u=0;const l=n.Z({range:a},((f,g,T)=>(u++,T.delete())));i.push(l.next((()=>{L(u===1)})));const d=[];for(const f of e.mutations){const g=Vl(t,f.key.path,e.batchId);i.push(s.delete(g)),d.push(f.key)}return v.waitFor(i).next((()=>d))}function Qs(r){if(!r)return 0;let t;if(r.document)t=r.document;else if(r.unknownDocument)t=r.unknownDocument;else{if(!r.noDocument)throw F();t=r.noDocument}return JSON.stringify(t).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vt.DEFAULT_COLLECTION_PERCENTILE=10,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Vt.DEFAULT=new Vt(kh,Vt.DEFAULT_COLLECTION_PERCENTILE,Vt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Vt.DISABLED=new Vt(-1,0,0);class fi{constructor(t,e,n,s){this.userId=t,this.serializer=e,this.indexManager=n,this.referenceDelegate=s,this.Bn={}}static It(t,e,n,s){L(t.uid!=="");const i=t.isAuthenticated()?t.uid:"";return new fi(i,e,n,s)}checkEmpty(t){let e=!0;const n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return le(t).Z({index:Ue,range:n},((s,i,a)=>{e=!1,a.done()})).next((()=>e))}addMutationBatch(t,e,n,s){const i=yn(t),a=le(t);return a.add({}).next((u=>{L(typeof u=="number");const l=new Qo(u,e,n,s),d=(function(P,C,k){const D=k.baseMutations.map((z=>Mr(P.Tt,z))),j=k.mutations.map((z=>Mr(P.Tt,z)));return{userId:C,batchId:k.batchId,localWriteTimeMs:k.localWriteTime.toMillis(),baseMutations:D,mutations:j}})(this.serializer,this.userId,l),f=[];let g=new J(((T,P)=>B(T.canonicalString(),P.canonicalString())));for(const T of s){const P=Vl(this.userId,T.key.path,u);g=g.add(T.key.path.popLast()),f.push(a.put(d)),f.push(i.put(P,qf))}return g.forEach((T=>{f.push(this.indexManager.addToCollectionParentIndex(t,T))})),t.addOnCommittedListener((()=>{this.Bn[u]=l.keys()})),v.waitFor(f).next((()=>l))}))}lookupMutationBatch(t,e){return le(t).get(e).next((n=>n?(L(n.userId===this.userId),Fe(this.serializer,n)):null))}Ln(t,e){return this.Bn[e]?v.resolve(this.Bn[e]):this.lookupMutationBatch(t,e).next((n=>{if(n){const s=n.keys();return this.Bn[e]=s,s}return null}))}getNextMutationBatchAfterBatchId(t,e){const n=e+1,s=IDBKeyRange.lowerBound([this.userId,n]);let i=null;return le(t).Z({index:Ue,range:s},((a,u,l)=>{u.userId===this.userId&&(L(u.batchId>=n),i=Fe(this.serializer,u)),l.done()})).next((()=>i))}getHighestUnacknowledgedBatchId(t){const e=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let n=qe;return le(t).Z({index:Ue,range:e,reverse:!0},((s,i,a)=>{n=i.batchId,a.done()})).next((()=>n))}getAllMutationBatches(t){const e=IDBKeyRange.bound([this.userId,qe],[this.userId,Number.POSITIVE_INFINITY]);return le(t).G(Ue,e).next((n=>n.map((s=>Fe(this.serializer,s)))))}getAllMutationBatchesAffectingDocumentKey(t,e){const n=Rs(this.userId,e.path),s=IDBKeyRange.lowerBound(n),i=[];return yn(t).Z({range:s},((a,u,l)=>{const[d,f,g]=a,T=Gt(f);if(d===this.userId&&e.path.isEqual(T))return le(t).get(g).next((P=>{if(!P)throw F();L(P.userId===this.userId),i.push(Fe(this.serializer,P))}));l.done()})).next((()=>i))}getAllMutationBatchesAffectingDocumentKeys(t,e){let n=new J(B);const s=[];return e.forEach((i=>{const a=Rs(this.userId,i.path),u=IDBKeyRange.lowerBound(a),l=yn(t).Z({range:u},((d,f,g)=>{const[T,P,C]=d,k=Gt(P);T===this.userId&&i.path.isEqual(k)?n=n.add(C):g.done()}));s.push(l)})),v.waitFor(s).next((()=>this.kn(t,n)))}getAllMutationBatchesAffectingQuery(t,e){const n=e.path,s=n.length+1,i=Rs(this.userId,n),a=IDBKeyRange.lowerBound(i);let u=new J(B);return yn(t).Z({range:a},((l,d,f)=>{const[g,T,P]=l,C=Gt(T);g===this.userId&&n.isPrefixOf(C)?C.length===s&&(u=u.add(P)):f.done()})).next((()=>this.kn(t,u)))}kn(t,e){const n=[],s=[];return e.forEach((i=>{s.push(le(t).get(i).next((a=>{if(a===null)throw F();L(a.userId===this.userId),n.push(Fe(this.serializer,a))})))})),v.waitFor(s).next((()=>n))}removeMutationBatch(t,e){return Nh(t.ue,this.userId,e).next((n=>(t.addOnCommittedListener((()=>{this.qn(e.batchId)})),v.forEach(n,(s=>this.referenceDelegate.markPotentiallyOrphaned(t,s))))))}qn(t){delete this.Bn[t]}performConsistencyCheck(t){return this.checkEmpty(t).next((e=>{if(!e)return v.resolve();const n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return yn(t).Z({range:n},((i,a,u)=>{if(i[0]===this.userId){const l=Gt(i[1]);s.push(l)}else u.done()})).next((()=>{L(s.length===0)}))}))}containsKey(t,e){return Mh(t,this.userId,e)}Qn(t){return Fh(t).get(this.userId).next((e=>e||{userId:this.userId,lastAcknowledgedBatchId:qe,lastStreamToken:""}))}}function Mh(r,t,e){const n=Rs(t,e.path),s=n[1],i=IDBKeyRange.lowerBound(n);let a=!1;return yn(r).Z({range:i,Y:!0},((u,l,d)=>{const[f,g,T]=u;f===t&&g===s&&(a=!0),d.done()})).next((()=>a))}function le(r){return ft(r,Bt)}function yn(r){return ft(r,Rn)}function Fh(r){return ft(r,Pr)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ye{constructor(t){this.$n=t}next(){return this.$n+=2,this.$n}static Un(){return new Ye(0)}static Kn(){return new Ye(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lg{constructor(t,e){this.referenceDelegate=t,this.serializer=e}allocateTargetId(t){return this.Wn(t).next((e=>{const n=new Ye(e.highestTargetId);return e.highestTargetId=n.next(),this.Gn(t,e).next((()=>e.highestTargetId))}))}getLastRemoteSnapshotVersion(t){return this.Wn(t).next((e=>U.fromTimestamp(new at(e.lastRemoteSnapshotVersion.seconds,e.lastRemoteSnapshotVersion.nanoseconds))))}getHighestSequenceNumber(t){return this.Wn(t).next((e=>e.highestListenSequenceNumber))}setTargetsMetadata(t,e,n){return this.Wn(t).next((s=>(s.highestListenSequenceNumber=e,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),e>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=e),this.Gn(t,s))))}addTargetData(t,e){return this.zn(t,e).next((()=>this.Wn(t).next((n=>(n.targetCount+=1,this.jn(e,n),this.Gn(t,n))))))}updateTargetData(t,e){return this.zn(t,e)}removeTargetData(t,e){return this.removeMatchingKeysForTargetId(t,e.targetId).next((()=>mn(t).delete(e.targetId))).next((()=>this.Wn(t))).next((n=>(L(n.targetCount>0),n.targetCount-=1,this.Gn(t,n))))}removeTargets(t,e,n){let s=0;const i=[];return mn(t).Z(((a,u)=>{const l=yr(u);l.sequenceNumber<=e&&n.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(t,l)))})).next((()=>v.waitFor(i))).next((()=>s))}forEachTarget(t,e){return mn(t).Z(((n,s)=>{const i=yr(s);e(i)}))}Wn(t){return Nc(t).get(Ls).next((e=>(L(e!==null),e)))}Gn(t,e){return Nc(t).put(Ls,e)}zn(t,e){return mn(t).put(bh(this.serializer,e))}jn(t,e){let n=!1;return t.targetId>e.highestTargetId&&(e.highestTargetId=t.targetId,n=!0),t.sequenceNumber>e.highestListenSequenceNumber&&(e.highestListenSequenceNumber=t.sequenceNumber,n=!0),n}getTargetCount(t){return this.Wn(t).next((e=>e.targetCount))}getTargetData(t,e){const n=Ke(e),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]);let i=null;return mn(t).Z({range:s,index:Sl},((a,u,l)=>{const d=yr(u);Br(e,d.target)&&(i=d,l.done())})).next((()=>i))}addMatchingKeys(t,e,n){const s=[],i=fe(t);return e.forEach((a=>{const u=Pt(a.path);s.push(i.put({targetId:n,path:u})),s.push(this.referenceDelegate.addReference(t,n,a))})),v.waitFor(s)}removeMatchingKeys(t,e,n){const s=fe(t);return v.forEach(e,(i=>{const a=Pt(i.path);return v.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(t,n,i)])}))}removeMatchingKeysForTargetId(t,e){const n=fe(t),s=IDBKeyRange.bound([e],[e+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(t,e){const n=IDBKeyRange.bound([e],[e+1],!1,!0),s=fe(t);let i=G();return s.Z({range:n,Y:!0},((a,u,l)=>{const d=Gt(a[1]),f=new M(d);i=i.add(f)})).next((()=>i))}containsKey(t,e){const n=Pt(e.path),s=IDBKeyRange.bound([n],[Tl(n)],!1,!0);let i=0;return fe(t).Z({index:Fo,Y:!0,range:s},(([a,u],l,d)=>{a!==0&&(i++,d.done())})).next((()=>i>0))}lt(t,e){return mn(t).get(e).next((n=>n?yr(n):null))}}function mn(r){return ft(r,Vn)}function Nc(r){return ft(r,Be)}function fe(r){return ft(r,Pn)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mc="LruGarbageCollector",Oh=1048576;function Fc([r,t],[e,n]){const s=B(r,e);return s===0?B(t,n):s}class hg{constructor(t){this.Hn=t,this.buffer=new J(Fc),this.Jn=0}Yn(){return++this.Jn}Zn(t){const e=[t,this.Yn()];if(this.buffer.size<this.Hn)this.buffer=this.buffer.add(e);else{const n=this.buffer.last();Fc(e,n)<0&&(this.buffer=this.buffer.delete(n).add(e))}}get maxValue(){return this.buffer.last()[0]}}class Lh{constructor(t,e,n){this.garbageCollector=t,this.asyncQueue=e,this.localStore=n,this.Xn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.er(6e4)}stop(){this.Xn&&(this.Xn.cancel(),this.Xn=null)}get started(){return this.Xn!==null}er(t){b(Mc,`Garbage collection scheduled in ${t}ms`),this.Xn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",t,(async()=>{this.Xn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){Re(e)?b(Mc,"Ignoring IndexedDB error during garbage collection: ",e):await Ae(e)}await this.er(3e5)}))}}class dg{constructor(t,e){this.tr=t,this.params=e}calculateTargetCount(t,e){return this.tr.nr(t).next((n=>Math.floor(e/100*n)))}nthSequenceNumber(t,e){if(e===0)return v.resolve(xt.ae);const n=new hg(e);return this.tr.forEachTarget(t,(s=>n.Zn(s.sequenceNumber))).next((()=>this.tr.rr(t,(s=>n.Zn(s))))).next((()=>n.maxValue))}removeTargets(t,e,n){return this.tr.removeTargets(t,e,n)}removeOrphanedDocuments(t,e){return this.tr.removeOrphanedDocuments(t,e)}collect(t,e){return this.params.cacheSizeCollectionThreshold===-1?(b("LruGarbageCollector","Garbage collection skipped; disabled"),v.resolve(kc)):this.getCacheSize(t).next((n=>n<this.params.cacheSizeCollectionThreshold?(b("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),kc):this.ir(t,e)))}getCacheSize(t){return this.tr.getCacheSize(t)}ir(t,e){let n,s,i,a,u,l,d;const f=Date.now();return this.calculateTargetCount(t,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(b("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),s=this.params.maximumSequenceNumbersToCollect):s=g,a=Date.now(),this.nthSequenceNumber(t,s)))).next((g=>(n=g,u=Date.now(),this.removeTargets(t,n,e)))).next((g=>(i=g,l=Date.now(),this.removeOrphanedDocuments(t,n)))).next((g=>(d=Date.now(),gn()<=Jt.DEBUG&&b("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-f}ms
	Determined least recently used ${s} in `+(u-a)+`ms
	Removed ${i} targets in `+(l-u)+`ms
	Removed ${g} documents in `+(d-l)+`ms
Total Duration: ${d-f}ms`),v.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:g}))))}}function Uh(r,t){return new dg(r,t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fg{constructor(t,e){this.db=t,this.garbageCollector=Uh(this,e)}nr(t){const e=this.sr(t);return this.db.getTargetCache().getTargetCount(t).next((n=>e.next((s=>n+s))))}sr(t){let e=0;return this.rr(t,(n=>{e++})).next((()=>e))}forEachTarget(t,e){return this.db.getTargetCache().forEachTarget(t,e)}rr(t,e){return this._r(t,((n,s)=>e(s)))}addReference(t,e,n){return Is(t,n)}removeReference(t,e,n){return Is(t,n)}removeTargets(t,e,n){return this.db.getTargetCache().removeTargets(t,e,n)}markPotentiallyOrphaned(t,e){return Is(t,e)}ar(t,e){return(function(s,i){let a=!1;return Fh(s).X((u=>Mh(s,u,i).next((l=>(l&&(a=!0),v.resolve(!l)))))).next((()=>a))})(t,e)}removeOrphanedDocuments(t,e){const n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this._r(t,((a,u)=>{if(u<=e){const l=this.ar(t,a).next((d=>{if(!d)return i++,n.getEntry(t,a).next((()=>(n.removeEntry(a,U.min()),fe(t).delete((function(g){return[0,Pt(g.path)]})(a)))))}));s.push(l)}})).next((()=>v.waitFor(s))).next((()=>n.apply(t))).next((()=>i))}removeTarget(t,e){const n=e.withSequenceNumber(t.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(t,n)}updateLimboDocument(t,e){return Is(t,e)}_r(t,e){const n=fe(t);let s,i=xt.ae;return n.Z({index:Fo},(([a,u],{path:l,sequenceNumber:d})=>{a===0?(i!==xt.ae&&e(new M(Gt(s)),i),i=d,s=l):i=xt.ae})).next((()=>{i!==xt.ae&&e(new M(Gt(s)),i)}))}getCacheSize(t){return this.db.getRemoteDocumentCache().getSize(t)}}function Is(r,t){return fe(r).put((function(n,s){return{targetId:0,path:Pt(n.path),sequenceNumber:s}})(t,r.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qh{constructor(){this.changes=new re((t=>t.toString()),((t,e)=>t.isEqual(e))),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,st.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();const n=this.changes.get(e);return n!==void 0?v.resolve(n):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mg{constructor(t){this.serializer=t}setIndexManager(t){this.indexManager=t}addEntry(t,e,n){return De(t).put(n)}removeEntry(t,e,n){return De(t).delete((function(i,a){const u=i.path.toArray();return[u.slice(0,u.length-2),u[u.length-2],Ks(a),u[u.length-1]]})(e,n))}updateMetadata(t,e){return this.getMetadata(t).next((n=>(n.byteSize+=e,this.ur(t,n))))}getEntry(t,e){let n=st.newInvalidDocument(e);return De(t).Z({index:Vs,range:IDBKeyRange.only(fr(e))},((s,i)=>{n=this.cr(e,i)})).next((()=>n))}lr(t,e){let n={size:0,document:st.newInvalidDocument(e)};return De(t).Z({index:Vs,range:IDBKeyRange.only(fr(e))},((s,i)=>{n={document:this.cr(e,i),size:Qs(i)}})).next((()=>n))}getEntries(t,e){let n=Ft();return this.hr(t,e,((s,i)=>{const a=this.cr(s,i);n=n.insert(s,a)})).next((()=>n))}Pr(t,e){let n=Ft(),s=new et(M.comparator);return this.hr(t,e,((i,a)=>{const u=this.cr(i,a);n=n.insert(i,u),s=s.insert(i,Qs(a))})).next((()=>({documents:n,Tr:s})))}hr(t,e,n){if(e.isEmpty())return v.resolve();let s=new J(Uc);e.forEach((l=>s=s.add(l)));const i=IDBKeyRange.bound(fr(s.first()),fr(s.last())),a=s.getIterator();let u=a.getNext();return De(t).Z({index:Vs,range:i},((l,d,f)=>{const g=M.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;u&&Uc(u,g)<0;)n(u,null),u=a.getNext();u&&u.isEqual(g)&&(n(u,d),u=a.hasNext()?a.getNext():null),u?f.W(fr(u)):f.done()})).next((()=>{for(;u;)n(u,null),u=a.hasNext()?a.getNext():null}))}getDocumentsMatchingQuery(t,e,n,s,i){const a=e.path,u=[a.popLast().toArray(),a.lastSegment(),Ks(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],l=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return De(t).G(IDBKeyRange.bound(u,l,!0)).next((d=>{i?.incrementDocumentReadCount(d.length);let f=Ft();for(const g of d){const T=this.cr(M.fromSegments(g.prefixPath.concat(g.collectionGroup,g.documentId)),g);T.isFoundDocument()&&(zr(e,T)||s.has(T.key))&&(f=f.insert(T.key,T))}return f}))}getAllFromCollectionGroup(t,e,n,s){let i=Ft();const a=Lc(e,n),u=Lc(e,Lt.max());return De(t).Z({index:Pl,range:IDBKeyRange.bound(a,u,!0)},((l,d,f)=>{const g=this.cr(M.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(g.key,g),i.size===s&&f.done()})).next((()=>i))}newChangeBuffer(t){return new gg(this,!!t&&t.trackRemovals)}getSize(t){return this.getMetadata(t).next((e=>e.byteSize))}getMetadata(t){return Oc(t).get(uo).next((e=>(L(!!e),e)))}ur(t,e){return Oc(t).put(uo,e)}cr(t,e){if(e){const n=tg(this.serializer,e);if(!(n.isNoDocument()&&n.version.isEqual(U.min())))return n}return st.newInvalidDocument(t)}}function Bh(r){return new mg(r)}class gg extends qh{constructor(t,e){super(),this.Ir=t,this.trackRemovals=e,this.Er=new re((n=>n.toString()),((n,s)=>n.isEqual(s)))}applyChanges(t){const e=[];let n=0,s=new J(((i,a)=>B(i.canonicalString(),a.canonicalString())));return this.changes.forEach(((i,a)=>{const u=this.Er.get(i);if(e.push(this.Ir.removeEntry(t,i,u.readTime)),a.isValidDocument()){const l=Ec(this.Ir.serializer,a);s=s.add(i.path.popLast());const d=Qs(l);n+=d-u.size,e.push(this.Ir.addEntry(t,i,l))}else if(n-=u.size,this.trackRemovals){const l=Ec(this.Ir.serializer,a.convertToNoDocument(U.min()));e.push(this.Ir.addEntry(t,i,l))}})),s.forEach((i=>{e.push(this.Ir.indexManager.addToCollectionParentIndex(t,i))})),e.push(this.Ir.updateMetadata(t,n)),v.waitFor(e)}getFromCache(t,e){return this.Ir.lr(t,e).next((n=>(this.Er.set(e,{size:n.size,readTime:n.document.readTime}),n.document)))}getAllFromCache(t,e){return this.Ir.Pr(t,e).next((({documents:n,Tr:s})=>(s.forEach(((i,a)=>{this.Er.set(i,{size:a,readTime:n.get(i).readTime})})),n)))}}function Oc(r){return ft(r,Sr)}function De(r){return ft(r,Os)}function fr(r){const t=r.path.toArray();return[t.slice(0,t.length-2),t[t.length-2],t[t.length-1]]}function Lc(r,t){const e=t.documentKey.path.toArray();return[r,Ks(t.readTime),e.slice(0,e.length-2),e.length>0?e[e.length-1]:""]}function Uc(r,t){const e=r.path.toArray(),n=t.path.toArray();let s=0;for(let i=0;i<e.length-2&&i<n.length-2;++i)if(s=B(e[i],n[i]),s)return s;return s=B(e.length,n.length),s||(s=B(e[e.length-2],n[n.length-2]),s||B(e[e.length-1],n[n.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pg{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jh{constructor(t,e,n,s){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=n,this.indexManager=s}getDocument(t,e){let n=null;return this.documentOverlayCache.getOverlay(t,e).next((s=>(n=s,this.remoteDocumentCache.getEntry(t,e)))).next((s=>(n!==null&&vr(n.mutation,s,Dt.empty(),at.now()),s)))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next((n=>this.getLocalViewOfDocuments(t,n,G()).next((()=>n))))}getLocalViewOfDocuments(t,e,n=G()){const s=Kt();return this.populateOverlays(t,s,e).next((()=>this.computeViews(t,e,s,n).next((i=>{let a=pr();return i.forEach(((u,l)=>{a=a.insert(u,l.overlayedDocument)})),a}))))}getOverlayedDocuments(t,e){const n=Kt();return this.populateOverlays(t,n,e).next((()=>this.computeViews(t,e,n,G())))}populateOverlays(t,e,n){const s=[];return n.forEach((i=>{e.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(t,s).next((i=>{i.forEach(((a,u)=>{e.set(a,u)}))}))}computeViews(t,e,n,s){let i=Ft();const a=wr(),u=(function(){return wr()})();return e.forEach(((l,d)=>{const f=n.get(d.key);s.has(d.key)&&(f===void 0||f.mutation instanceof se)?i=i.insert(d.key,d):f!==void 0?(a.set(d.key,f.mutation.getFieldMask()),vr(f.mutation,d,f.mutation.getFieldMask(),at.now())):a.set(d.key,Dt.empty())})),this.recalculateAndSaveOverlays(t,i).next((l=>(l.forEach(((d,f)=>a.set(d,f))),e.forEach(((d,f)=>{var g;return u.set(d,new pg(f,(g=a.get(d))!==null&&g!==void 0?g:null))})),u)))}recalculateAndSaveOverlays(t,e){const n=wr();let s=new et(((a,u)=>a-u)),i=G();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next((a=>{for(const u of a)u.keys().forEach((l=>{const d=e.get(l);if(d===null)return;let f=n.get(l)||Dt.empty();f=u.applyToLocalView(d,f),n.set(l,f);const g=(s.get(u.batchId)||G()).add(l);s=s.insert(u.batchId,g)}))})).next((()=>{const a=[],u=s.getReverseIterator();for(;u.hasNext();){const l=u.getNext(),d=l.key,f=l.value,g=ih();f.forEach((T=>{if(!i.has(T)){const P=dh(e.get(T),n.get(T));P!==null&&g.set(T,P),i=i.add(T)}})),a.push(this.documentOverlayCache.saveOverlays(t,d,g))}return v.waitFor(a)})).next((()=>n))}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next((n=>this.recalculateAndSaveOverlays(t,n)))}getDocumentsMatchingQuery(t,e,n,s){return(function(a){return M.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):zo(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,n,s):this.getDocumentsMatchingCollectionQuery(t,e,n,s)}getNextDocuments(t,e,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,n,s).next((i=>{const a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,n.largestBatchId,s-i.size):v.resolve(Kt());let u=An,l=i;return a.next((d=>v.forEach(d,((f,g)=>(u<g.largestBatchId&&(u=g.largestBatchId),i.get(f)?v.resolve():this.remoteDocumentCache.getEntry(t,f).next((T=>{l=l.insert(f,T)}))))).next((()=>this.populateOverlays(t,d,i))).next((()=>this.computeViews(t,l,d,G()))).next((f=>({batchId:u,changes:sh(f)})))))}))}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new M(e)).next((n=>{let s=pr();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s}))}getDocumentsMatchingCollectionGroupQuery(t,e,n,s){const i=e.collectionGroup;let a=pr();return this.indexManager.getCollectionParents(t,i).next((u=>v.forEach(u,(l=>{const d=(function(g,T){return new Ze(T,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(e,l.child(i));return this.getDocumentsMatchingCollectionQuery(t,d,n,s).next((f=>{f.forEach(((g,T)=>{a=a.insert(g,T)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(t,e,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,n.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,n,i,s)))).next((a=>{i.forEach(((l,d)=>{const f=d.getKey();a.get(f)===null&&(a=a.insert(f,st.newInvalidDocument(f)))}));let u=pr();return a.forEach(((l,d)=>{const f=i.get(l);f!==void 0&&vr(f.mutation,d,Dt.empty(),at.now()),zr(e,d)&&(u=u.insert(l,d))})),u}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _g{constructor(t){this.serializer=t,this.dr=new Map,this.Ar=new Map}getBundleMetadata(t,e){return v.resolve(this.dr.get(e))}saveBundleMetadata(t,e){return this.dr.set(e.id,(function(s){return{id:s.id,version:s.version,createTime:pt(s.createTime)}})(e)),v.resolve()}getNamedQuery(t,e){return v.resolve(this.Ar.get(e))}saveNamedQuery(t,e){return this.Ar.set(e.name,(function(s){return{name:s.name,query:Ch(s.bundledQuery),readTime:pt(s.readTime)}})(e)),v.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yg{constructor(){this.overlays=new et(M.comparator),this.Rr=new Map}getOverlay(t,e){return v.resolve(this.overlays.get(e))}getOverlays(t,e){const n=Kt();return v.forEach(e,(s=>this.getOverlay(t,s).next((i=>{i!==null&&n.set(s,i)})))).next((()=>n))}saveOverlays(t,e,n){return n.forEach(((s,i)=>{this.Et(t,e,i)})),v.resolve()}removeOverlaysForBatchId(t,e,n){const s=this.Rr.get(n);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.Rr.delete(n)),v.resolve()}getOverlaysForCollection(t,e,n){const s=Kt(),i=e.length+1,a=new M(e.child("")),u=this.overlays.getIteratorFrom(a);for(;u.hasNext();){const l=u.getNext().value,d=l.getKey();if(!e.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>n&&s.set(l.getKey(),l)}return v.resolve(s)}getOverlaysForCollectionGroup(t,e,n,s){let i=new et(((d,f)=>d-f));const a=this.overlays.getIterator();for(;a.hasNext();){const d=a.getNext().value;if(d.getKey().getCollectionGroup()===e&&d.largestBatchId>n){let f=i.get(d.largestBatchId);f===null&&(f=Kt(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const u=Kt(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((d,f)=>u.set(d,f))),!(u.size()>=s)););return v.resolve(u)}Et(t,e,n){const s=this.overlays.get(n.key);if(s!==null){const a=this.Rr.get(s.largestBatchId).delete(n.key);this.Rr.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Ho(e,n));let i=this.Rr.get(e);i===void 0&&(i=G(),this.Rr.set(e,i)),this.Rr.set(e,i.add(n.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tg{constructor(){this.sessionToken=ht.EMPTY_BYTE_STRING}getSessionToken(t){return v.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,v.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ea{constructor(){this.Vr=new J(mt.mr),this.gr=new J(mt.pr)}isEmpty(){return this.Vr.isEmpty()}addReference(t,e){const n=new mt(t,e);this.Vr=this.Vr.add(n),this.gr=this.gr.add(n)}yr(t,e){t.forEach((n=>this.addReference(n,e)))}removeReference(t,e){this.wr(new mt(t,e))}Sr(t,e){t.forEach((n=>this.removeReference(n,e)))}br(t){const e=new M(new W([])),n=new mt(e,t),s=new mt(e,t+1),i=[];return this.gr.forEachInRange([n,s],(a=>{this.wr(a),i.push(a.key)})),i}Dr(){this.Vr.forEach((t=>this.wr(t)))}wr(t){this.Vr=this.Vr.delete(t),this.gr=this.gr.delete(t)}vr(t){const e=new M(new W([])),n=new mt(e,t),s=new mt(e,t+1);let i=G();return this.gr.forEachInRange([n,s],(a=>{i=i.add(a.key)})),i}containsKey(t){const e=new mt(t,0),n=this.Vr.firstAfterOrEqual(e);return n!==null&&t.isEqual(n.key)}}class mt{constructor(t,e){this.key=t,this.Cr=e}static mr(t,e){return M.comparator(t.key,e.key)||B(t.Cr,e.Cr)}static pr(t,e){return B(t.Cr,e.Cr)||M.comparator(t.key,e.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ig{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.Fr=1,this.Mr=new J(mt.mr)}checkEmpty(t){return v.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,n,s){const i=this.Fr;this.Fr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new Qo(i,e,n,s);this.mutationQueue.push(a);for(const u of s)this.Mr=this.Mr.add(new mt(u.key,i)),this.indexManager.addToCollectionParentIndex(t,u.key.path.popLast());return v.resolve(a)}lookupMutationBatch(t,e){return v.resolve(this.Or(e))}getNextMutationBatchAfterBatchId(t,e){const n=e+1,s=this.Nr(n),i=s<0?0:s;return v.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return v.resolve(this.mutationQueue.length===0?qe:this.Fr-1)}getAllMutationBatches(t){return v.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){const n=new mt(e,0),s=new mt(e,Number.POSITIVE_INFINITY),i=[];return this.Mr.forEachInRange([n,s],(a=>{const u=this.Or(a.Cr);i.push(u)})),v.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(t,e){let n=new J(B);return e.forEach((s=>{const i=new mt(s,0),a=new mt(s,Number.POSITIVE_INFINITY);this.Mr.forEachInRange([i,a],(u=>{n=n.add(u.Cr)}))})),v.resolve(this.Br(n))}getAllMutationBatchesAffectingQuery(t,e){const n=e.path,s=n.length+1;let i=n;M.isDocumentKey(i)||(i=i.child(""));const a=new mt(new M(i),0);let u=new J(B);return this.Mr.forEachWhile((l=>{const d=l.key.path;return!!n.isPrefixOf(d)&&(d.length===s&&(u=u.add(l.Cr)),!0)}),a),v.resolve(this.Br(u))}Br(t){const e=[];return t.forEach((n=>{const s=this.Or(n);s!==null&&e.push(s)})),e}removeMutationBatch(t,e){L(this.Lr(e.batchId,"removed")===0),this.mutationQueue.shift();let n=this.Mr;return v.forEach(e.mutations,(s=>{const i=new mt(s.key,e.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(t,s.key)})).next((()=>{this.Mr=n}))}qn(t){}containsKey(t,e){const n=new mt(e,0),s=this.Mr.firstAfterOrEqual(n);return v.resolve(e.isEqual(s&&s.key))}performConsistencyCheck(t){return this.mutationQueue.length,v.resolve()}Lr(t,e){return this.Nr(t)}Nr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Or(t){const e=this.Nr(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eg{constructor(t){this.kr=t,this.docs=(function(){return new et(M.comparator)})(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){const n=e.key,s=this.docs.get(n),i=s?s.size:0,a=this.kr(e);return this.docs=this.docs.insert(n,{document:e.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(t,n.path.popLast())}removeEntry(t){const e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){const n=this.docs.get(e);return v.resolve(n?n.document.mutableCopy():st.newInvalidDocument(e))}getEntries(t,e){let n=Ft();return e.forEach((s=>{const i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():st.newInvalidDocument(s))})),v.resolve(n)}getDocumentsMatchingQuery(t,e,n,s){let i=Ft();const a=e.path,u=new M(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){const{key:d,value:{document:f}}=l.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||No(El(f),n)<=0||(s.has(f.key)||zr(e,f))&&(i=i.insert(f.key,f.mutableCopy()))}return v.resolve(i)}getAllFromCollectionGroup(t,e,n,s){F()}qr(t,e){return v.forEach(this.docs,(n=>e(n)))}newChangeBuffer(t){return new wg(this)}getSize(t){return v.resolve(this.size)}}class wg extends qh{constructor(t){super(),this.Ir=t}applyChanges(t){const e=[];return this.changes.forEach(((n,s)=>{s.isValidDocument()?e.push(this.Ir.addEntry(t,s)):this.Ir.removeEntry(n)})),v.waitFor(e)}getFromCache(t,e){return this.Ir.getEntry(t,e)}getAllFromCache(t,e){return this.Ir.getEntries(t,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vg{constructor(t){this.persistence=t,this.Qr=new re((e=>Ke(e)),Br),this.lastRemoteSnapshotVersion=U.min(),this.highestTargetId=0,this.$r=0,this.Ur=new ea,this.targetCount=0,this.Kr=Ye.Un()}forEachTarget(t,e){return this.Qr.forEach(((n,s)=>e(s))),v.resolve()}getLastRemoteSnapshotVersion(t){return v.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return v.resolve(this.$r)}allocateTargetId(t){return this.highestTargetId=this.Kr.next(),v.resolve(this.highestTargetId)}setTargetsMetadata(t,e,n){return n&&(this.lastRemoteSnapshotVersion=n),e>this.$r&&(this.$r=e),v.resolve()}zn(t){this.Qr.set(t.target,t);const e=t.targetId;e>this.highestTargetId&&(this.Kr=new Ye(e),this.highestTargetId=e),t.sequenceNumber>this.$r&&(this.$r=t.sequenceNumber)}addTargetData(t,e){return this.zn(e),this.targetCount+=1,v.resolve()}updateTargetData(t,e){return this.zn(e),v.resolve()}removeTargetData(t,e){return this.Qr.delete(e.target),this.Ur.br(e.targetId),this.targetCount-=1,v.resolve()}removeTargets(t,e,n){let s=0;const i=[];return this.Qr.forEach(((a,u)=>{u.sequenceNumber<=e&&n.get(u.targetId)===null&&(this.Qr.delete(a),i.push(this.removeMatchingKeysForTargetId(t,u.targetId)),s++)})),v.waitFor(i).next((()=>s))}getTargetCount(t){return v.resolve(this.targetCount)}getTargetData(t,e){const n=this.Qr.get(e)||null;return v.resolve(n)}addMatchingKeys(t,e,n){return this.Ur.yr(e,n),v.resolve()}removeMatchingKeys(t,e,n){this.Ur.Sr(e,n);const s=this.persistence.referenceDelegate,i=[];return s&&e.forEach((a=>{i.push(s.markPotentiallyOrphaned(t,a))})),v.waitFor(i)}removeMatchingKeysForTargetId(t,e){return this.Ur.br(e),v.resolve()}getMatchingKeysForTargetId(t,e){const n=this.Ur.vr(e);return v.resolve(n)}containsKey(t,e){return v.resolve(this.Ur.containsKey(e))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class na{constructor(t,e){this.Wr={},this.overlays={},this.Gr=new xt(0),this.zr=!1,this.zr=!0,this.jr=new Tg,this.referenceDelegate=t(this),this.Hr=new vg(this),this.indexManager=new ug,this.remoteDocumentCache=(function(s){return new Eg(s)})((n=>this.referenceDelegate.Jr(n))),this.serializer=new Sh(e),this.Yr=new _g(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.zr=!1,Promise.resolve()}get started(){return this.zr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new yg,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let n=this.Wr[t.toKey()];return n||(n=new Ig(e,this.referenceDelegate),this.Wr[t.toKey()]=n),n}getGlobalsCache(){return this.jr}getTargetCache(){return this.Hr}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Yr}runTransaction(t,e,n){b("MemoryPersistence","Starting transaction:",t);const s=new Ag(this.Gr.next());return this.referenceDelegate.Zr(),n(s).next((i=>this.referenceDelegate.Xr(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}ei(t,e){return v.or(Object.values(this.Wr).map((n=>()=>n.containsKey(t,e))))}}class Ag extends vl{constructor(t){super(),this.currentSequenceNumber=t}}class mi{constructor(t){this.persistence=t,this.ti=new ea,this.ni=null}static ri(t){return new mi(t)}get ii(){if(this.ni)return this.ni;throw F()}addReference(t,e,n){return this.ti.addReference(n,e),this.ii.delete(n.toString()),v.resolve()}removeReference(t,e,n){return this.ti.removeReference(n,e),this.ii.add(n.toString()),v.resolve()}markPotentiallyOrphaned(t,e){return this.ii.add(e.toString()),v.resolve()}removeTarget(t,e){this.ti.br(e.targetId).forEach((s=>this.ii.add(s.toString())));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(t,e.targetId).next((s=>{s.forEach((i=>this.ii.add(i.toString())))})).next((()=>n.removeTargetData(t,e)))}Zr(){this.ni=new Set}Xr(t){const e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return v.forEach(this.ii,(n=>{const s=M.fromPath(n);return this.si(t,s).next((i=>{i||e.removeEntry(s,U.min())}))})).next((()=>(this.ni=null,e.apply(t))))}updateLimboDocument(t,e){return this.si(t,e).next((n=>{n?this.ii.delete(e.toString()):this.ii.add(e.toString())}))}Jr(t){return 0}si(t,e){return v.or([()=>v.resolve(this.ti.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.ei(t,e)])}}class Ws{constructor(t,e){this.persistence=t,this.oi=new re((n=>Pt(n.path)),((n,s)=>n.isEqual(s))),this.garbageCollector=Uh(this,e)}static ri(t,e){return new Ws(t,e)}Zr(){}Xr(t){return v.resolve()}forEachTarget(t,e){return this.persistence.getTargetCache().forEachTarget(t,e)}nr(t){const e=this.sr(t);return this.persistence.getTargetCache().getTargetCount(t).next((n=>e.next((s=>n+s))))}sr(t){let e=0;return this.rr(t,(n=>{e++})).next((()=>e))}rr(t,e){return v.forEach(this.oi,((n,s)=>this.ar(t,n,s).next((i=>i?v.resolve():e(s)))))}removeTargets(t,e,n){return this.persistence.getTargetCache().removeTargets(t,e,n)}removeOrphanedDocuments(t,e){let n=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.qr(t,(a=>this.ar(t,a,e).next((u=>{u||(n++,i.removeEntry(a,U.min()))})))).next((()=>i.apply(t))).next((()=>n))}markPotentiallyOrphaned(t,e){return this.oi.set(e,t.currentSequenceNumber),v.resolve()}removeTarget(t,e){const n=e.withSequenceNumber(t.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(t,n)}addReference(t,e,n){return this.oi.set(n,t.currentSequenceNumber),v.resolve()}removeReference(t,e,n){return this.oi.set(n,t.currentSequenceNumber),v.resolve()}updateLimboDocument(t,e){return this.oi.set(e,t.currentSequenceNumber),v.resolve()}Jr(t){let e=t.key.toString().length;return t.isFoundDocument()&&(e+=Ss(t.data.value)),e}ar(t,e,n){return v.or([()=>this.persistence.ei(t,e),()=>this.persistence.getTargetCache().containsKey(t,e),()=>{const s=this.oi.get(e);return v.resolve(s!==void 0&&s>n)}])}getCacheSize(t){return this.persistence.getRemoteDocumentCache().getSize(t)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rg{constructor(t){this.serializer=t}B(t,e,n,s){const i=new ni("createOrUpgrade",e);n<1&&s>=1&&((function(l){l.createObjectStore(qr)})(t),(function(l){l.createObjectStore(Pr,{keyPath:Uf}),l.createObjectStore(Bt,{keyPath:Xu,autoIncrement:!0}).createIndex(Ue,Ju,{unique:!0}),l.createObjectStore(Rn)})(t),qc(t),(function(l){l.createObjectStore(Ne)})(t));let a=v.resolve();return n<3&&s>=3&&(n!==0&&((function(l){l.deleteObjectStore(Pn),l.deleteObjectStore(Vn),l.deleteObjectStore(Be)})(t),qc(t)),a=a.next((()=>(function(l){const d=l.store(Be),f={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:U.min().toTimestamp(),targetCount:0};return d.put(Ls,f)})(i)))),n<4&&s>=4&&(n!==0&&(a=a.next((()=>(function(l,d){return d.store(Bt).G().next((g=>{l.deleteObjectStore(Bt),l.createObjectStore(Bt,{keyPath:Xu,autoIncrement:!0}).createIndex(Ue,Ju,{unique:!0});const T=d.store(Bt),P=g.map((C=>T.put(C)));return v.waitFor(P)}))})(t,i)))),a=a.next((()=>{(function(l){l.createObjectStore(Sn,{keyPath:Wf})})(t)}))),n<5&&s>=5&&(a=a.next((()=>this._i(i)))),n<6&&s>=6&&(a=a.next((()=>((function(l){l.createObjectStore(Sr)})(t),this.ai(i))))),n<7&&s>=7&&(a=a.next((()=>this.ui(i)))),n<8&&s>=8&&(a=a.next((()=>this.ci(t,i)))),n<9&&s>=9&&(a=a.next((()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(t)}))),n<10&&s>=10&&(a=a.next((()=>this.li(i)))),n<11&&s>=11&&(a=a.next((()=>{(function(l){l.createObjectStore(ri,{keyPath:Hf})})(t),(function(l){l.createObjectStore(si,{keyPath:Yf})})(t)}))),n<12&&s>=12&&(a=a.next((()=>{(function(l){const d=l.createObjectStore(ii,{keyPath:rm});d.createIndex(lo,sm,{unique:!1}),d.createIndex(xl,im,{unique:!1})})(t)}))),n<13&&s>=13&&(a=a.next((()=>(function(l){const d=l.createObjectStore(Os,{keyPath:Bf});d.createIndex(Vs,jf),d.createIndex(Pl,zf)})(t))).next((()=>this.hi(t,i))).next((()=>t.deleteObjectStore(Ne)))),n<14&&s>=14&&(a=a.next((()=>this.Pi(t,i)))),n<15&&s>=15&&(a=a.next((()=>(function(l){l.createObjectStore(Oo,{keyPath:Xf,autoIncrement:!0}).createIndex(co,Jf,{unique:!1}),l.createObjectStore(Us,{keyPath:Zf}).createIndex(bl,tm,{unique:!1}),l.createObjectStore(qs,{keyPath:em}).createIndex(Cl,nm,{unique:!1})})(t)))),n<16&&s>=16&&(a=a.next((()=>{e.objectStore(Us).clear()})).next((()=>{e.objectStore(qs).clear()}))),n<17&&s>=17&&(a=a.next((()=>{(function(l){l.createObjectStore(Lo,{keyPath:om})})(t)}))),a}ai(t){let e=0;return t.store(Ne).Z(((n,s)=>{e+=Qs(s)})).next((()=>{const n={byteSize:e};return t.store(Sr).put(uo,n)}))}_i(t){const e=t.store(Pr),n=t.store(Bt);return e.G().next((s=>v.forEach(s,(i=>{const a=IDBKeyRange.bound([i.userId,qe],[i.userId,i.lastAcknowledgedBatchId]);return n.G(Ue,a).next((u=>v.forEach(u,(l=>{L(l.userId===i.userId);const d=Fe(this.serializer,l);return Nh(t,i.userId,d).next((()=>{}))}))))}))))}ui(t){const e=t.store(Pn),n=t.store(Ne);return t.store(Be).get(Ls).next((s=>{const i=[];return n.Z(((a,u)=>{const l=new W(a),d=(function(g){return[0,Pt(g)]})(l);i.push(e.get(d).next((f=>f?v.resolve():(g=>e.put({targetId:0,path:Pt(g),sequenceNumber:s.highestListenSequenceNumber}))(l))))})).next((()=>v.waitFor(i)))}))}ci(t,e){t.createObjectStore(br,{keyPath:Qf});const n=e.store(br),s=new ta,i=a=>{if(s.add(a)){const u=a.lastSegment(),l=a.popLast();return n.put({collectionId:u,parent:Pt(l)})}};return e.store(Ne).Z({Y:!0},((a,u)=>{const l=new W(a);return i(l.popLast())})).next((()=>e.store(Rn).Z({Y:!0},(([a,u,l],d)=>{const f=Gt(u);return i(f.popLast())}))))}li(t){const e=t.store(Vn);return e.Z(((n,s)=>{const i=yr(s),a=bh(this.serializer,i);return e.put(a)}))}hi(t,e){const n=e.store(Ne),s=[];return n.Z(((i,a)=>{const u=e.store(Os),l=(function(g){return g.document?new M(W.fromString(g.document.name).popFirst(5)):g.noDocument?M.fromSegments(g.noDocument.path):g.unknownDocument?M.fromSegments(g.unknownDocument.path):F()})(a).path.toArray(),d={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(u.put(d))})).next((()=>v.waitFor(s)))}Pi(t,e){const n=e.store(Bt),s=Bh(this.serializer),i=new na(mi.ri,this.serializer.Tt);return n.G().next((a=>{const u=new Map;return a.forEach((l=>{var d;let f=(d=u.get(l.userId))!==null&&d!==void 0?d:G();Fe(this.serializer,l).keys().forEach((g=>f=f.add(g))),u.set(l.userId,f)})),v.forEach(u,((l,d)=>{const f=new gt(d),g=di.It(this.serializer,f),T=i.getIndexManager(f),P=fi.It(f,this.serializer,T,i.referenceDelegate);return new jh(s,P,g,T).recalculateAndSaveOverlaysForDocumentKeys(new ho(e,xt.ae),l).next()}))}))}}function qc(r){r.createObjectStore(Pn,{keyPath:Kf}).createIndex(Fo,$f,{unique:!0}),r.createObjectStore(Vn,{keyPath:"targetId"}).createIndex(Sl,Gf,{unique:!0}),r.createObjectStore(Be)}const he="IndexedDbPersistence",Ji=18e5,Zi=5e3,to="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",Vg="main";class ra{constructor(t,e,n,s,i,a,u,l,d,f,g=17){if(this.allowTabSynchronization=t,this.persistenceKey=e,this.clientId=n,this.Ti=i,this.window=a,this.document=u,this.Ii=d,this.Ei=f,this.di=g,this.Gr=null,this.zr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Ai=null,this.inForeground=!1,this.Ri=null,this.Vi=null,this.mi=Number.NEGATIVE_INFINITY,this.fi=T=>Promise.resolve(),!ra.D())throw new x(V.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new fg(this,s),this.gi=e+Vg,this.serializer=new Sh(l),this.pi=new _e(this.gi,this.di,new Rg(this.serializer)),this.jr=new ng,this.Hr=new lg(this.referenceDelegate,this.serializer),this.remoteDocumentCache=Bh(this.serializer),this.Yr=new eg,this.window&&this.window.localStorage?this.yi=this.window.localStorage:(this.yi=null,f===!1&&ct(he,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.wi().then((()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new x(V.FAILED_PRECONDITION,to);return this.Si(),this.bi(),this.Di(),this.runTransaction("getHighestListenSequenceNumber","readonly",(t=>this.Hr.getHighestSequenceNumber(t)))})).then((t=>{this.Gr=new xt(t,this.Ii)})).then((()=>{this.zr=!0})).catch((t=>(this.pi&&this.pi.close(),Promise.reject(t))))}Ci(t){return this.fi=async e=>{if(this.started)return t(e)},t(this.isPrimary)}setDatabaseDeletedListener(t){this.pi.k((async e=>{e.newVersion===null&&await t()}))}setNetworkEnabled(t){this.networkEnabled!==t&&(this.networkEnabled=t,this.Ti.enqueueAndForget((async()=>{this.started&&await this.wi()})))}wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",(t=>Es(t).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next((()=>{if(this.isPrimary)return this.Fi(t).next((e=>{e||(this.isPrimary=!1,this.Ti.enqueueRetryable((()=>this.fi(!1))))}))})).next((()=>this.Mi(t))).next((e=>this.isPrimary&&!e?this.xi(t).next((()=>!1)):!!e&&this.Oi(t).next((()=>!0)))))).catch((t=>{if(Re(t))return b(he,"Failed to extend owner lease: ",t),this.isPrimary;if(!this.allowTabSynchronization)throw t;return b(he,"Releasing owner lease after error during lease refresh",t),!1})).then((t=>{this.isPrimary!==t&&this.Ti.enqueueRetryable((()=>this.fi(t))),this.isPrimary=t}))}Fi(t){return mr(t).get(cn).next((e=>v.resolve(this.Ni(e))))}Bi(t){return Es(t).delete(this.clientId)}async Li(){if(this.isPrimary&&!this.ki(this.mi,Ji)){this.mi=Date.now();const t=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",(e=>{const n=ft(e,Sn);return n.G().next((s=>{const i=this.qi(s,Ji),a=s.filter((u=>i.indexOf(u)===-1));return v.forEach(a,(u=>n.delete(u.clientId))).next((()=>a))}))})).catch((()=>[]));if(this.yi)for(const e of t)this.yi.removeItem(this.Qi(e.clientId))}}Di(){this.Vi=this.Ti.enqueueAfterDelay("client_metadata_refresh",4e3,(()=>this.wi().then((()=>this.Li())).then((()=>this.Di()))))}Ni(t){return!!t&&t.ownerId===this.clientId}Mi(t){return this.Ei?v.resolve(!0):mr(t).get(cn).next((e=>{if(e!==null&&this.ki(e.leaseTimestampMs,Zi)&&!this.$i(e.ownerId)){if(this.Ni(e)&&this.networkEnabled)return!0;if(!this.Ni(e)){if(!e.allowTabSynchronization)throw new x(V.FAILED_PRECONDITION,to);return!1}}return!(!this.networkEnabled||!this.inForeground)||Es(t).G().next((n=>this.qi(n,Zi).find((s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,u=this.networkEnabled===s.networkEnabled;if(i||a&&u)return!0}return!1}))===void 0))})).next((e=>(this.isPrimary!==e&&b(he,`Client ${e?"is":"is not"} eligible for a primary lease.`),e)))}async shutdown(){this.zr=!1,this.Ui(),this.Vi&&(this.Vi.cancel(),this.Vi=null),this.Ki(),this.Wi(),await this.pi.runTransaction("shutdown","readwrite",[qr,Sn],(t=>{const e=new ho(t,xt.ae);return this.xi(e).next((()=>this.Bi(e)))})),this.pi.close(),this.Gi()}qi(t,e){return t.filter((n=>this.ki(n.updateTimeMs,e)&&!this.$i(n.clientId)))}zi(){return this.runTransaction("getActiveClients","readonly",(t=>Es(t).G().next((e=>this.qi(e,Ji).map((n=>n.clientId))))))}get started(){return this.zr}getGlobalsCache(){return this.jr}getMutationQueue(t,e){return fi.It(t,this.serializer,e,this.referenceDelegate)}getTargetCache(){return this.Hr}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(t){return new cg(t,this.serializer.Tt.databaseId)}getDocumentOverlayCache(t){return di.It(this.serializer,t)}getBundleCache(){return this.Yr}runTransaction(t,e,n){b(he,"Starting transaction:",t);const s=e==="readonly"?"readonly":"readwrite",i=(function(l){return l===17?cm:l===16?um:l===15?Uo:l===14?Nl:l===13?kl:l===12?am:l===11?Dl:void F()})(this.di);let a;return this.pi.runTransaction(t,s,i,(u=>(a=new ho(u,this.Gr?this.Gr.next():xt.ae),e==="readwrite-primary"?this.Fi(a).next((l=>!!l||this.Mi(a))).next((l=>{if(!l)throw ct(`Failed to obtain primary lease for action '${t}'.`),this.isPrimary=!1,this.Ti.enqueueRetryable((()=>this.fi(!1))),new x(V.FAILED_PRECONDITION,wl);return n(a)})).next((l=>this.Oi(a).next((()=>l)))):this.ji(a).next((()=>n(a)))))).then((u=>(a.raiseOnCommittedEvent(),u)))}ji(t){return mr(t).get(cn).next((e=>{if(e!==null&&this.ki(e.leaseTimestampMs,Zi)&&!this.$i(e.ownerId)&&!this.Ni(e)&&!(this.Ei||this.allowTabSynchronization&&e.allowTabSynchronization))throw new x(V.FAILED_PRECONDITION,to)}))}Oi(t){const e={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return mr(t).put(cn,e)}static D(){return _e.D()}xi(t){const e=mr(t);return e.get(cn).next((n=>this.Ni(n)?(b(he,"Releasing primary lease."),e.delete(cn)):v.resolve()))}ki(t,e){const n=Date.now();return!(t<n-e)&&(!(t>n)||(ct(`Detected an update time that is in the future: ${t} > ${n}`),!1))}Si(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ri=()=>{this.Ti.enqueueAndForget((()=>(this.inForeground=this.document.visibilityState==="visible",this.wi())))},this.document.addEventListener("visibilitychange",this.Ri),this.inForeground=this.document.visibilityState==="visible")}Ki(){this.Ri&&(this.document.removeEventListener("visibilitychange",this.Ri),this.Ri=null)}bi(){var t;typeof((t=this.window)===null||t===void 0?void 0:t.addEventListener)=="function"&&(this.Ai=()=>{this.Ui();const e=/(?:Version|Mobile)\/1[456]/;cl()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Ti.enterRestrictedMode(!0),this.Ti.enqueueAndForget((()=>this.shutdown()))},this.window.addEventListener("pagehide",this.Ai))}Wi(){this.Ai&&(this.window.removeEventListener("pagehide",this.Ai),this.Ai=null)}$i(t){var e;try{const n=((e=this.yi)===null||e===void 0?void 0:e.getItem(this.Qi(t)))!==null;return b(he,`Client '${t}' ${n?"is":"is not"} zombied in LocalStorage`),n}catch(n){return ct(he,"Failed to get zombied client id.",n),!1}}Ui(){if(this.yi)try{this.yi.setItem(this.Qi(this.clientId),String(Date.now()))}catch(t){ct("Failed to set zombie client id.",t)}}Gi(){if(this.yi)try{this.yi.removeItem(this.Qi(this.clientId))}catch{}}Qi(t){return`firestore_zombie_${this.persistenceKey}_${t}`}}function mr(r){return ft(r,qr)}function Es(r){return ft(r,Sn)}function zh(r,t){let e=r.projectId;return r.isDefaultDatabase||(e+="."+r.database),"firestore/"+t+"/"+e+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sa{constructor(t,e,n,s){this.targetId=t,this.fromCache=e,this.Hi=n,this.Ji=s}static Yi(t,e){let n=G(),s=G();for(const i of e.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new sa(t,e.fromCache,n,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pg{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gh{constructor(){this.Zi=!1,this.Xi=!1,this.es=100,this.ts=(function(){return cl()?8:Al(Ns())>0?6:4})()}initialize(t,e){this.ns=t,this.indexManager=e,this.Zi=!0}getDocumentsMatchingQuery(t,e,n,s){const i={result:null};return this.rs(t,e).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.ss(t,e,s,n).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;const a=new Pg;return this._s(t,e,a).next((u=>{if(i.result=u,this.Xi)return this.us(t,e,a,u.size)}))})).next((()=>i.result))}us(t,e,n,s){return n.documentReadCount<this.es?(gn()<=Jt.DEBUG&&b("QueryEngine","SDK will not create cache indexes for query:",pn(e),"since it only creates cache indexes for collection contains","more than or equal to",this.es,"documents"),v.resolve()):(gn()<=Jt.DEBUG&&b("QueryEngine","Query:",pn(e),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.ts*s?(gn()<=Jt.DEBUG&&b("QueryEngine","The SDK decides to create cache indexes for query:",pn(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Ot(e))):v.resolve())}rs(t,e){if(hc(e))return v.resolve(null);let n=Ot(e);return this.indexManager.getIndexType(t,n).next((s=>s===0?null:(e.limit!==null&&s===1&&(e=Gs(e,null,"F"),n=Ot(e)),this.indexManager.getDocumentsMatchingTarget(t,n).next((i=>{const a=G(...i);return this.ns.getDocuments(t,a).next((u=>this.indexManager.getMinOffset(t,n).next((l=>{const d=this.cs(e,u);return this.ls(e,d,a,l.readTime)?this.rs(t,Gs(e,null,"F")):this.hs(t,d,e,l)}))))})))))}ss(t,e,n,s){return hc(e)||s.isEqual(U.min())?v.resolve(null):this.ns.getDocuments(t,n).next((i=>{const a=this.cs(e,i);return this.ls(e,a,n,s)?v.resolve(null):(gn()<=Jt.DEBUG&&b("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),pn(e)),this.hs(t,a,e,Il(s,An)).next((u=>u)))}))}cs(t,e){let n=new J(nh(t));return e.forEach(((s,i)=>{zr(t,i)&&(n=n.add(i))})),n}ls(t,e,n,s){if(t.limit===null)return!1;if(n.size!==e.size)return!0;const i=t.limitType==="F"?e.last():e.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}_s(t,e,n){return gn()<=Jt.DEBUG&&b("QueryEngine","Using full collection scan to execute query:",pn(e)),this.ns.getDocumentsMatchingQuery(t,e,Lt.min(),n)}hs(t,e,n,s){return this.ns.getDocumentsMatchingQuery(t,n,s).next((i=>(e.forEach((a=>{i=i.insert(a.key,a)})),i)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ia="LocalStore",Sg=3e8;class bg{constructor(t,e,n,s){this.persistence=t,this.Ps=e,this.serializer=s,this.Ts=new et(B),this.Is=new re((i=>Ke(i)),Br),this.Es=new Map,this.ds=t.getRemoteDocumentCache(),this.Hr=t.getTargetCache(),this.Yr=t.getBundleCache(),this.As(n)}As(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new jh(this.ds,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.ds.setIndexManager(this.indexManager),this.Ps.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(e=>t.collect(e,this.Ts)))}}function Kh(r,t,e,n){return new bg(r,t,e,n)}async function $h(r,t){const e=O(r);return await e.persistence.runTransaction("Handle user change","readonly",(n=>{let s;return e.mutationQueue.getAllMutationBatches(n).next((i=>(s=i,e.As(t),e.mutationQueue.getAllMutationBatches(n)))).next((i=>{const a=[],u=[];let l=G();for(const d of s){a.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}for(const d of i){u.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}return e.localDocuments.getDocuments(n,l).next((d=>({Rs:d,removedBatchIds:a,addedBatchIds:u})))}))}))}function Cg(r,t){const e=O(r);return e.persistence.runTransaction("Acknowledge batch","readwrite-primary",(n=>{const s=t.batch.keys(),i=e.ds.newChangeBuffer({trackRemovals:!0});return(function(u,l,d,f){const g=d.batch,T=g.keys();let P=v.resolve();return T.forEach((C=>{P=P.next((()=>f.getEntry(l,C))).next((k=>{const D=d.docVersions.get(C);L(D!==null),k.version.compareTo(D)<0&&(g.applyToRemoteDocument(k,d),k.isValidDocument()&&(k.setReadTime(d.commitVersion),f.addEntry(k)))}))})),P.next((()=>u.mutationQueue.removeMutationBatch(l,g)))})(e,n,t,i).next((()=>i.apply(n))).next((()=>e.mutationQueue.performConsistencyCheck(n))).next((()=>e.documentOverlayCache.removeOverlaysForBatchId(n,s,t.batch.batchId))).next((()=>e.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(u){let l=G();for(let d=0;d<u.mutationResults.length;++d)u.mutationResults[d].transformResults.length>0&&(l=l.add(u.batch.mutations[d].key));return l})(t)))).next((()=>e.localDocuments.getDocuments(n,s)))}))}function Qh(r){const t=O(r);return t.persistence.runTransaction("Get last remote snapshot version","readonly",(e=>t.Hr.getLastRemoteSnapshotVersion(e)))}function xg(r,t){const e=O(r),n=t.snapshotVersion;let s=e.Ts;return e.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const a=e.ds.newChangeBuffer({trackRemovals:!0});s=e.Ts;const u=[];t.targetChanges.forEach(((f,g)=>{const T=s.get(g);if(!T)return;u.push(e.Hr.removeMatchingKeys(i,f.removedDocuments,g).next((()=>e.Hr.addMatchingKeys(i,f.addedDocuments,g))));let P=T.withSequenceNumber(i.currentSequenceNumber);t.targetMismatches.get(g)!==null?P=P.withResumeToken(ht.EMPTY_BYTE_STRING,U.min()).withLastLimboFreeSnapshotVersion(U.min()):f.resumeToken.approximateByteSize()>0&&(P=P.withResumeToken(f.resumeToken,n)),s=s.insert(g,P),(function(k,D,j){return k.resumeToken.approximateByteSize()===0||D.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=Sg?!0:j.addedDocuments.size+j.modifiedDocuments.size+j.removedDocuments.size>0})(T,P,f)&&u.push(e.Hr.updateTargetData(i,P))}));let l=Ft(),d=G();if(t.documentUpdates.forEach((f=>{t.resolvedLimboDocuments.has(f)&&u.push(e.persistence.referenceDelegate.updateLimboDocument(i,f))})),u.push(Dg(i,a,t.documentUpdates).next((f=>{l=f.Vs,d=f.fs}))),!n.isEqual(U.min())){const f=e.Hr.getLastRemoteSnapshotVersion(i).next((g=>e.Hr.setTargetsMetadata(i,i.currentSequenceNumber,n)));u.push(f)}return v.waitFor(u).next((()=>a.apply(i))).next((()=>e.localDocuments.getLocalViewOfDocuments(i,l,d))).next((()=>l))})).then((i=>(e.Ts=s,i)))}function Dg(r,t,e){let n=G(),s=G();return e.forEach((i=>n=n.add(i))),t.getEntries(r,n).next((i=>{let a=Ft();return e.forEach(((u,l)=>{const d=i.get(u);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(u)),l.isNoDocument()&&l.version.isEqual(U.min())?(t.removeEntry(u,l.readTime),a=a.insert(u,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(t.addEntry(l),a=a.insert(u,l)):b(ia,"Ignoring outdated watch update for ",u,". Current version:",d.version," Watch version:",l.version)})),{Vs:a,fs:s}}))}function kg(r,t){const e=O(r);return e.persistence.runTransaction("Get next mutation batch","readonly",(n=>(t===void 0&&(t=qe),e.mutationQueue.getNextMutationBatchAfterBatchId(n,t))))}function Hs(r,t){const e=O(r);return e.persistence.runTransaction("Allocate target","readwrite",(n=>{let s;return e.Hr.getTargetData(n,t).next((i=>i?(s=i,v.resolve(s)):e.Hr.allocateTargetId(n).next((a=>(s=new Zt(t,a,"TargetPurposeListen",n.currentSequenceNumber),e.Hr.addTargetData(n,s).next((()=>s)))))))})).then((n=>{const s=e.Ts.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(e.Ts=e.Ts.insert(n.targetId,n),e.Is.set(t,n.targetId)),n}))}async function Mn(r,t,e){const n=O(r),s=n.Ts.get(t),i=e?"readwrite":"readwrite-primary";try{e||await n.persistence.runTransaction("Release target",i,(a=>n.persistence.referenceDelegate.removeTarget(a,s)))}catch(a){if(!Re(a))throw a;b(ia,`Failed to update sequence numbers for target ${t}: ${a}`)}n.Ts=n.Ts.remove(t),n.Is.delete(s.target)}function Vo(r,t,e){const n=O(r);let s=U.min(),i=G();return n.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,d,f){const g=O(l),T=g.Is.get(f);return T!==void 0?v.resolve(g.Ts.get(T)):g.Hr.getTargetData(d,f)})(n,a,Ot(t)).next((u=>{if(u)return s=u.lastLimboFreeSnapshotVersion,n.Hr.getMatchingKeysForTargetId(a,u.targetId).next((l=>{i=l}))})).next((()=>n.Ps.getDocumentsMatchingQuery(a,t,e?s:U.min(),e?i:G()))).next((u=>(Yh(n,eh(t),u),{documents:u,gs:i})))))}function Wh(r,t){const e=O(r),n=O(e.Hr),s=e.Ts.get(t);return s?Promise.resolve(s.target):e.persistence.runTransaction("Get target data","readonly",(i=>n.lt(i,t).next((a=>a?a.target:null))))}function Hh(r,t){const e=O(r),n=e.Es.get(t)||U.min();return e.persistence.runTransaction("Get new document changes","readonly",(s=>e.ds.getAllFromCollectionGroup(s,t,Il(n,An),Number.MAX_SAFE_INTEGER))).then((s=>(Yh(e,t,s),s)))}function Yh(r,t,e){let n=r.Es.get(t)||U.min();e.forEach(((s,i)=>{i.readTime.compareTo(n)>0&&(n=i.readTime)})),r.Es.set(t,n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xh="firestore_clients";function Bc(r,t){return`${Xh}_${r}_${t}`}const Jh="firestore_mutations";function jc(r,t,e){let n=`${Jh}_${r}_${e}`;return t.isAuthenticated()&&(n+=`_${t.uid}`),n}const Zh="firestore_targets";function eo(r,t){return`${Zh}_${r}_${t}`}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zt="SharedClientState";class Ys{constructor(t,e,n,s){this.user=t,this.batchId=e,this.state=n,this.error=s}static Ss(t,e,n){const s=JSON.parse(n);let i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new x(s.error.code,s.error.message))),a?new Ys(t,e,s.state,i):(ct(zt,`Failed to parse mutation state for ID '${e}': ${n}`),null)}bs(){const t={state:this.state,updateTimeMs:Date.now()};return this.error&&(t.error={code:this.error.code,message:this.error.message}),JSON.stringify(t)}}class Ar{constructor(t,e,n){this.targetId=t,this.state=e,this.error=n}static Ss(t,e){const n=JSON.parse(e);let s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new x(n.error.code,n.error.message))),i?new Ar(t,n.state,s):(ct(zt,`Failed to parse target state for ID '${t}': ${e}`),null)}bs(){const t={state:this.state,updateTimeMs:Date.now()};return this.error&&(t.error={code:this.error.code,message:this.error.message}),JSON.stringify(t)}}class Xs{constructor(t,e){this.clientId=t,this.activeTargetIds=e}static Ss(t,e){const n=JSON.parse(e);let s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=Go();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=Rl(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new Xs(t,i):(ct(zt,`Failed to parse client data for instance '${t}': ${e}`),null)}}class oa{constructor(t,e){this.clientId=t,this.onlineState=e}static Ss(t){const e=JSON.parse(t);return typeof e=="object"&&["Unknown","Online","Offline"].indexOf(e.onlineState)!==-1&&typeof e.clientId=="string"?new oa(e.clientId,e.onlineState):(ct(zt,`Failed to parse online state: ${t}`),null)}}class Po{constructor(){this.activeTargetIds=Go()}Ds(t){this.activeTargetIds=this.activeTargetIds.add(t)}vs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}bs(){const t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}}class no{constructor(t,e,n,s,i){this.window=t,this.Ti=e,this.persistenceKey=n,this.Cs=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Fs=this.Ms.bind(this),this.xs=new et(B),this.started=!1,this.Os=[];const a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.Ns=Bc(this.persistenceKey,this.Cs),this.Bs=(function(l){return`firestore_sequence_number_${l}`})(this.persistenceKey),this.xs=this.xs.insert(this.Cs,new Po),this.Ls=new RegExp(`^${Xh}_${a}_([^_]*)$`),this.ks=new RegExp(`^${Jh}_${a}_(\\d+)(?:_(.*))?$`),this.qs=new RegExp(`^${Zh}_${a}_(\\d+)$`),this.Qs=(function(l){return`firestore_online_state_${l}`})(this.persistenceKey),this.$s=(function(l){return`firestore_bundle_loaded_v2_${l}`})(this.persistenceKey),this.window.addEventListener("storage",this.Fs)}static D(t){return!(!t||!t.localStorage)}async start(){const t=await this.syncEngine.zi();for(const n of t){if(n===this.Cs)continue;const s=this.getItem(Bc(this.persistenceKey,n));if(s){const i=Xs.Ss(n,s);i&&(this.xs=this.xs.insert(i.clientId,i))}}this.Us();const e=this.storage.getItem(this.Qs);if(e){const n=this.Ks(e);n&&this.Ws(n)}for(const n of this.Os)this.Ms(n);this.Os=[],this.window.addEventListener("pagehide",(()=>this.shutdown())),this.started=!0}writeSequenceNumber(t){this.setItem(this.Bs,JSON.stringify(t))}getAllActiveQueryTargets(){return this.Gs(this.xs)}isActiveQueryTarget(t){let e=!1;return this.xs.forEach(((n,s)=>{s.activeTargetIds.has(t)&&(e=!0)})),e}addPendingMutation(t){this.zs(t,"pending")}updateMutationState(t,e,n){this.zs(t,e,n),this.js(t)}addLocalQueryTarget(t,e=!0){let n="not-current";if(this.isActiveQueryTarget(t)){const s=this.storage.getItem(eo(this.persistenceKey,t));if(s){const i=Ar.Ss(t,s);i&&(n=i.state)}}return e&&this.Hs.Ds(t),this.Us(),n}removeLocalQueryTarget(t){this.Hs.vs(t),this.Us()}isLocalQueryTarget(t){return this.Hs.activeTargetIds.has(t)}clearQueryState(t){this.removeItem(eo(this.persistenceKey,t))}updateQueryState(t,e,n){this.Js(t,e,n)}handleUserChange(t,e,n){e.forEach((s=>{this.js(s)})),this.currentUser=t,n.forEach((s=>{this.addPendingMutation(s)}))}setOnlineState(t){this.Ys(t)}notifyBundleLoaded(t){this.Zs(t)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Fs),this.removeItem(this.Ns),this.started=!1)}getItem(t){const e=this.storage.getItem(t);return b(zt,"READ",t,e),e}setItem(t,e){b(zt,"SET",t,e),this.storage.setItem(t,e)}removeItem(t){b(zt,"REMOVE",t),this.storage.removeItem(t)}Ms(t){const e=t;if(e.storageArea===this.storage){if(b(zt,"EVENT",e.key,e.newValue),e.key===this.Ns)return void ct("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Ti.enqueueRetryable((async()=>{if(this.started){if(e.key!==null){if(this.Ls.test(e.key)){if(e.newValue==null){const n=this.Xs(e.key);return this.eo(n,null)}{const n=this.no(e.key,e.newValue);if(n)return this.eo(n.clientId,n)}}else if(this.ks.test(e.key)){if(e.newValue!==null){const n=this.ro(e.key,e.newValue);if(n)return this.io(n)}}else if(this.qs.test(e.key)){if(e.newValue!==null){const n=this.so(e.key,e.newValue);if(n)return this.oo(n)}}else if(e.key===this.Qs){if(e.newValue!==null){const n=this.Ks(e.newValue);if(n)return this.Ws(n)}}else if(e.key===this.Bs){const n=(function(i){let a=xt.ae;if(i!=null)try{const u=JSON.parse(i);L(typeof u=="number"),a=u}catch(u){ct(zt,"Failed to read sequence number from WebStorage",u)}return a})(e.newValue);n!==xt.ae&&this.sequenceNumberHandler(n)}else if(e.key===this.$s){const n=this._o(e.newValue);await Promise.all(n.map((s=>this.syncEngine.ao(s))))}}}else this.Os.push(e)}))}}get Hs(){return this.xs.get(this.Cs)}Us(){this.setItem(this.Ns,this.Hs.bs())}zs(t,e,n){const s=new Ys(this.currentUser,t,e,n),i=jc(this.persistenceKey,this.currentUser,t);this.setItem(i,s.bs())}js(t){const e=jc(this.persistenceKey,this.currentUser,t);this.removeItem(e)}Ys(t){const e={clientId:this.Cs,onlineState:t};this.storage.setItem(this.Qs,JSON.stringify(e))}Js(t,e,n){const s=eo(this.persistenceKey,t),i=new Ar(t,e,n);this.setItem(s,i.bs())}Zs(t){const e=JSON.stringify(Array.from(t));this.setItem(this.$s,e)}Xs(t){const e=this.Ls.exec(t);return e?e[1]:null}no(t,e){const n=this.Xs(t);return Xs.Ss(n,e)}ro(t,e){const n=this.ks.exec(t),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return Ys.Ss(new gt(i),s,e)}so(t,e){const n=this.qs.exec(t),s=Number(n[1]);return Ar.Ss(s,e)}Ks(t){return oa.Ss(t)}_o(t){return JSON.parse(t)}async io(t){if(t.user.uid===this.currentUser.uid)return this.syncEngine.uo(t.batchId,t.state,t.error);b(zt,`Ignoring mutation for non-active user ${t.user.uid}`)}oo(t){return this.syncEngine.co(t.targetId,t.state,t.error)}eo(t,e){const n=e?this.xs.insert(t,e):this.xs.remove(t),s=this.Gs(this.xs),i=this.Gs(n),a=[],u=[];return i.forEach((l=>{s.has(l)||a.push(l)})),s.forEach((l=>{i.has(l)||u.push(l)})),this.syncEngine.lo(a,u).then((()=>{this.xs=n}))}Ws(t){this.xs.get(t.clientId)&&this.onlineStateHandler(t.onlineState)}Gs(t){let e=Go();return t.forEach(((n,s)=>{e=e.unionWith(s.activeTargetIds)})),e}}class td{constructor(){this.ho=new Po,this.Po={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,n){}addLocalQueryTarget(t,e=!0){return e&&this.ho.Ds(t),this.Po[t]||"not-current"}updateQueryState(t,e,n){this.Po[t]=e}removeLocalQueryTarget(t){this.ho.vs(t)}isLocalQueryTarget(t){return this.ho.activeTargetIds.has(t)}clearQueryState(t){delete this.Po[t]}getAllActiveQueryTargets(){return this.ho.activeTargetIds}isActiveQueryTarget(t){return this.ho.activeTargetIds.has(t)}start(){return this.ho=new Po,Promise.resolve()}handleUserChange(t,e,n){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ng{To(t){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zc="ConnectivityMonitor";class Gc{constructor(){this.Io=()=>this.Eo(),this.Ao=()=>this.Ro(),this.Vo=[],this.mo()}To(t){this.Vo.push(t)}shutdown(){window.removeEventListener("online",this.Io),window.removeEventListener("offline",this.Ao)}mo(){window.addEventListener("online",this.Io),window.addEventListener("offline",this.Ao)}Eo(){b(zc,"Network connectivity changed: AVAILABLE");for(const t of this.Vo)t(0)}Ro(){b(zc,"Network connectivity changed: UNAVAILABLE");for(const t of this.Vo)t(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ws=null;function So(){return ws===null?ws=(function(){return 268435456+Math.round(2147483648*Math.random())})():ws++,"0x"+ws.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ro="RestConnection",Mg={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Fg{get fo(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const e=t.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.po=e+"://"+t.host,this.yo=`projects/${n}/databases/${s}`,this.wo=this.databaseId.database===Bs?`project_id=${n}`:`project_id=${n}&database_id=${s}`}So(t,e,n,s,i){const a=So(),u=this.bo(t,e.toUriEncodedString());b(ro,`Sending RPC '${t}' ${a}:`,u,n);const l={"google-cloud-resource-prefix":this.yo,"x-goog-request-params":this.wo};return this.Do(l,s,i),this.vo(t,u,l,n).then((d=>(b(ro,`Received RPC '${t}' ${a}: `,d),d)),(d=>{throw wn(ro,`RPC '${t}' ${a} failed with error: `,d,"url: ",u,"request:",n),d}))}Co(t,e,n,s,i,a){return this.So(t,e,n,s,i)}Do(t,e,n){t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Un})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach(((s,i)=>t[i]=s)),n&&n.headers.forEach(((s,i)=>t[i]=s))}bo(t,e){const n=Mg[t];return`${this.po}/v1/${e}:${n}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Og{constructor(t){this.Fo=t.Fo,this.Mo=t.Mo}xo(t){this.Oo=t}No(t){this.Bo=t}Lo(t){this.ko=t}onMessage(t){this.qo=t}close(){this.Mo()}send(t){this.Fo(t)}Qo(){this.Oo()}$o(){this.Bo()}Uo(t){this.ko(t)}Ko(t){this.qo(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rt="WebChannelConnection";class Lg extends Fg{constructor(t){super(t),this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}vo(t,e,n,s){const i=So();return new Promise(((a,u)=>{const l=new hl;l.setWithCredentials(!0),l.listenOnce(dl.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case vs.NO_ERROR:const f=l.getResponseJson();b(Rt,`XHR for RPC '${t}' ${i} received:`,JSON.stringify(f)),a(f);break;case vs.TIMEOUT:b(Rt,`RPC '${t}' ${i} timed out`),u(new x(V.DEADLINE_EXCEEDED,"Request time out"));break;case vs.HTTP_ERROR:const g=l.getStatus();if(b(Rt,`RPC '${t}' ${i} failed with status:`,g,"response text:",l.getResponseText()),g>0){let T=l.getResponseJson();Array.isArray(T)&&(T=T[0]);const P=T?.error;if(P&&P.status&&P.message){const C=(function(D){const j=D.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(j)>=0?j:V.UNKNOWN})(P.status);u(new x(C,P.message))}else u(new x(V.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new x(V.UNAVAILABLE,"Connection failed."));break;default:F()}}finally{b(Rt,`RPC '${t}' ${i} completed.`)}}));const d=JSON.stringify(s);b(Rt,`RPC '${t}' ${i} sending request:`,s),l.send(e,"POST",d,n,15)}))}Wo(t,e,n){const s=So(),i=[this.po,"/","google.firestore.v1.Firestore","/",t,"/channel"],a=gl(),u=ml(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Do(l.initMessageHeaders,e,n),l.encodeInitMessageHeaders=!0;const f=i.join("");b(Rt,`Creating RPC '${t}' stream ${s}: ${f}`,l);const g=a.createWebChannel(f,l);let T=!1,P=!1;const C=new Og({Fo:D=>{P?b(Rt,`Not sending because RPC '${t}' stream ${s} is closed:`,D):(T||(b(Rt,`Opening RPC '${t}' stream ${s} transport.`),g.open(),T=!0),b(Rt,`RPC '${t}' stream ${s} sending:`,D),g.send(D))},Mo:()=>g.close()}),k=(D,j,z)=>{D.listen(j,(q=>{try{z(q)}catch(Y){setTimeout((()=>{throw Y}),0)}}))};return k(g,gr.EventType.OPEN,(()=>{P||(b(Rt,`RPC '${t}' stream ${s} transport opened.`),C.Qo())})),k(g,gr.EventType.CLOSE,(()=>{P||(P=!0,b(Rt,`RPC '${t}' stream ${s} transport closed`),C.Uo())})),k(g,gr.EventType.ERROR,(D=>{P||(P=!0,wn(Rt,`RPC '${t}' stream ${s} transport errored:`,D),C.Uo(new x(V.UNAVAILABLE,"The operation could not be completed")))})),k(g,gr.EventType.MESSAGE,(D=>{var j;if(!P){const z=D.data[0];L(!!z);const q=z,Y=q?.error||((j=q[0])===null||j===void 0?void 0:j.error);if(Y){b(Rt,`RPC '${t}' stream ${s} received error:`,Y);const tt=Y.status;let Q=(function(y){const E=dt[y];if(E!==void 0)return gh(E)})(tt),I=Y.message;Q===void 0&&(Q=V.INTERNAL,I="Unknown error status: "+tt+" with message "+Y.message),P=!0,C.Uo(new x(Q,I)),g.close()}else b(Rt,`RPC '${t}' stream ${s} received:`,z),C.Ko(z)}})),k(u,fl.STAT_EVENT,(D=>{D.stat===io.PROXY?b(Rt,`RPC '${t}' stream ${s} detected buffering proxy`):D.stat===io.NOPROXY&&b(Rt,`RPC '${t}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{C.$o()}),0),C}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ed(){return typeof window<"u"?window:null}function Ds(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gi(r){return new jm(r,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aa{constructor(t,e,n=1e3,s=1.5,i=6e4){this.Ti=t,this.timerId=e,this.Go=n,this.zo=s,this.jo=i,this.Ho=0,this.Jo=null,this.Yo=Date.now(),this.reset()}reset(){this.Ho=0}Zo(){this.Ho=this.jo}Xo(t){this.cancel();const e=Math.floor(this.Ho+this.e_()),n=Math.max(0,Date.now()-this.Yo),s=Math.max(0,e-n);s>0&&b("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ho} ms, delay with jitter: ${e} ms, last attempt: ${n} ms ago)`),this.Jo=this.Ti.enqueueAfterDelay(this.timerId,s,(()=>(this.Yo=Date.now(),t()))),this.Ho*=this.zo,this.Ho<this.Go&&(this.Ho=this.Go),this.Ho>this.jo&&(this.Ho=this.jo)}t_(){this.Jo!==null&&(this.Jo.skipDelay(),this.Jo=null)}cancel(){this.Jo!==null&&(this.Jo.cancel(),this.Jo=null)}e_(){return(Math.random()-.5)*this.Ho}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kc="PersistentStream";class nd{constructor(t,e,n,s,i,a,u,l){this.Ti=t,this.n_=n,this.r_=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=u,this.listener=l,this.state=0,this.i_=0,this.s_=null,this.o_=null,this.stream=null,this.__=0,this.a_=new aa(t,e)}u_(){return this.state===1||this.state===5||this.c_()}c_(){return this.state===2||this.state===3}start(){this.__=0,this.state!==4?this.auth():this.l_()}async stop(){this.u_()&&await this.close(0)}h_(){this.state=0,this.a_.reset()}P_(){this.c_()&&this.s_===null&&(this.s_=this.Ti.enqueueAfterDelay(this.n_,6e4,(()=>this.T_())))}I_(t){this.E_(),this.stream.send(t)}async T_(){if(this.c_())return this.close(0)}E_(){this.s_&&(this.s_.cancel(),this.s_=null)}d_(){this.o_&&(this.o_.cancel(),this.o_=null)}async close(t,e){this.E_(),this.d_(),this.a_.cancel(),this.i_++,t!==4?this.a_.reset():e&&e.code===V.RESOURCE_EXHAUSTED?(ct(e.toString()),ct("Using maximum backoff delay to prevent overloading the backend."),this.a_.Zo()):e&&e.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.A_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.Lo(e)}A_(){}auth(){this.state=1;const t=this.R_(this.i_),e=this.i_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([n,s])=>{this.i_===e&&this.V_(n,s)}),(n=>{t((()=>{const s=new x(V.UNKNOWN,"Fetching auth token failed: "+n.message);return this.m_(s)}))}))}V_(t,e){const n=this.R_(this.i_);this.stream=this.f_(t,e),this.stream.xo((()=>{n((()=>this.listener.xo()))})),this.stream.No((()=>{n((()=>(this.state=2,this.o_=this.Ti.enqueueAfterDelay(this.r_,1e4,(()=>(this.c_()&&(this.state=3),Promise.resolve()))),this.listener.No())))})),this.stream.Lo((s=>{n((()=>this.m_(s)))})),this.stream.onMessage((s=>{n((()=>++this.__==1?this.g_(s):this.onNext(s)))}))}l_(){this.state=5,this.a_.Xo((async()=>{this.state=0,this.start()}))}m_(t){return b(Kc,`close with error: ${t}`),this.stream=null,this.close(4,t)}R_(t){return e=>{this.Ti.enqueueAndForget((()=>this.i_===t?e():(b(Kc,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Ug extends nd{constructor(t,e,n,s,i,a){super(t,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",e,n,s,a),this.serializer=i}f_(t,e){return this.connection.Wo("Listen",t,e)}g_(t){return this.onNext(t)}onNext(t){this.a_.reset();const e=$m(this.serializer,t),n=(function(i){if(!("targetChange"in i))return U.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?U.min():a.readTime?pt(a.readTime):U.min()})(t);return this.listener.p_(e,n)}y_(t){const e={};e.database=Eo(this.serializer),e.addTarget=(function(i,a){let u;const l=a.target;if(u=js(l)?{documents:vh(i,l)}:{query:Jo(i,l).ht},u.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){u.resumeToken=yh(i,a.resumeToken);const d=To(i,a.expectedCount);d!==null&&(u.expectedCount=d)}else if(a.snapshotVersion.compareTo(U.min())>0){u.readTime=Nn(i,a.snapshotVersion.toTimestamp());const d=To(i,a.expectedCount);d!==null&&(u.expectedCount=d)}return u})(this.serializer,t);const n=Hm(this.serializer,t);n&&(e.labels=n),this.I_(e)}w_(t){const e={};e.database=Eo(this.serializer),e.removeTarget=t,this.I_(e)}}class qg extends nd{constructor(t,e,n,s,i,a){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",e,n,s,a),this.serializer=i}get S_(){return this.__>0}start(){this.lastStreamToken=void 0,super.start()}A_(){this.S_&&this.b_([])}f_(t,e){return this.connection.Wo("Write",t,e)}g_(t){return L(!!t.streamToken),this.lastStreamToken=t.streamToken,L(!t.writeResults||t.writeResults.length===0),this.listener.D_()}onNext(t){L(!!t.streamToken),this.lastStreamToken=t.streamToken,this.a_.reset();const e=Qm(t.writeResults,t.commitTime),n=pt(t.commitTime);return this.listener.v_(n,e)}C_(){const t={};t.database=Eo(this.serializer),this.I_(t)}b_(t){const e={streamToken:this.lastStreamToken,writes:t.map((n=>Mr(this.serializer,n)))};this.I_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bg{}class jg extends Bg{constructor(t,e,n,s){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=n,this.serializer=s,this.F_=!1}M_(){if(this.F_)throw new x(V.FAILED_PRECONDITION,"The client has already been terminated.")}So(t,e,n,s){return this.M_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.So(t,Io(e,n),s,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new x(V.UNKNOWN,i.toString())}))}Co(t,e,n,s,i){return this.M_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,u])=>this.connection.Co(t,Io(e,n),s,a,u,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new x(V.UNKNOWN,a.toString())}))}terminate(){this.F_=!0,this.connection.terminate()}}class zg{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.x_=0,this.O_=null,this.N_=!0}B_(){this.x_===0&&(this.L_("Unknown"),this.O_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.O_=null,this.k_("Backend didn't respond within 10 seconds."),this.L_("Offline"),Promise.resolve()))))}q_(t){this.state==="Online"?this.L_("Unknown"):(this.x_++,this.x_>=1&&(this.Q_(),this.k_(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.L_("Offline")))}set(t){this.Q_(),this.x_=0,t==="Online"&&(this.N_=!1),this.L_(t)}L_(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}k_(t){const e=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.N_?(ct(e),this.N_=!1):b("OnlineStateTracker",e)}Q_(){this.O_!==null&&(this.O_.cancel(),this.O_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xe="RemoteStore";class Gg{constructor(t,e,n,s,i){this.localStore=t,this.datastore=e,this.asyncQueue=n,this.remoteSyncer={},this.U_=[],this.K_=new Map,this.W_=new Set,this.G_=[],this.z_=i,this.z_.To((a=>{n.enqueueAndForget((async()=>{tn(this)&&(b(Xe,"Restarting streams for network reachability change."),await(async function(l){const d=O(l);d.W_.add(4),await jn(d),d.j_.set("Unknown"),d.W_.delete(4),await Qr(d)})(this))}))})),this.j_=new zg(n,s)}}async function Qr(r){if(tn(r))for(const t of r.G_)await t(!0)}async function jn(r){for(const t of r.G_)await t(!1)}function pi(r,t){const e=O(r);e.K_.has(t.targetId)||(e.K_.set(t.targetId,t),la(e)?ca(e):Gn(e).c_()&&ua(e,t))}function Fn(r,t){const e=O(r),n=Gn(e);e.K_.delete(t),n.c_()&&rd(e,t),e.K_.size===0&&(n.c_()?n.P_():tn(e)&&e.j_.set("Unknown"))}function ua(r,t){if(r.H_.Ne(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(U.min())>0){const e=r.remoteSyncer.getRemoteKeysForTarget(t.targetId).size;t=t.withExpectedCount(e)}Gn(r).y_(t)}function rd(r,t){r.H_.Ne(t),Gn(r).w_(t)}function ca(r){r.H_=new Lm({getRemoteKeysForTarget:t=>r.remoteSyncer.getRemoteKeysForTarget(t),lt:t=>r.K_.get(t)||null,it:()=>r.datastore.serializer.databaseId}),Gn(r).start(),r.j_.B_()}function la(r){return tn(r)&&!Gn(r).u_()&&r.K_.size>0}function tn(r){return O(r).W_.size===0}function sd(r){r.H_=void 0}async function Kg(r){r.j_.set("Online")}async function $g(r){r.K_.forEach(((t,e)=>{ua(r,t)}))}async function Qg(r,t){sd(r),la(r)?(r.j_.q_(t),ca(r)):r.j_.set("Unknown")}async function Wg(r,t,e){if(r.j_.set("Online"),t instanceof _h&&t.state===2&&t.cause)try{await(async function(s,i){const a=i.cause;for(const u of i.targetIds)s.K_.has(u)&&(await s.remoteSyncer.rejectListen(u,a),s.K_.delete(u),s.H_.removeTarget(u))})(r,t)}catch(n){b(Xe,"Failed to remove targets %s: %s ",t.targetIds.join(","),n),await Js(r,n)}else if(t instanceof xs?r.H_.We(t):t instanceof ph?r.H_.Ze(t):r.H_.je(t),!e.isEqual(U.min()))try{const n=await Qh(r.localStore);e.compareTo(n)>=0&&await(function(i,a){const u=i.H_.ot(a);return u.targetChanges.forEach(((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const f=i.K_.get(d);f&&i.K_.set(d,f.withResumeToken(l.resumeToken,a))}})),u.targetMismatches.forEach(((l,d)=>{const f=i.K_.get(l);if(!f)return;i.K_.set(l,f.withResumeToken(ht.EMPTY_BYTE_STRING,f.snapshotVersion)),rd(i,l);const g=new Zt(f.target,l,d,f.sequenceNumber);ua(i,g)})),i.remoteSyncer.applyRemoteEvent(u)})(r,e)}catch(n){b(Xe,"Failed to raise snapshot:",n),await Js(r,n)}}async function Js(r,t,e){if(!Re(t))throw t;r.W_.add(1),await jn(r),r.j_.set("Offline"),e||(e=()=>Qh(r.localStore)),r.asyncQueue.enqueueRetryable((async()=>{b(Xe,"Retrying IndexedDB access"),await e(),r.W_.delete(1),await Qr(r)}))}function id(r,t){return t().catch((e=>Js(r,e,t)))}async function zn(r){const t=O(r),e=we(t);let n=t.U_.length>0?t.U_[t.U_.length-1].batchId:qe;for(;Hg(t);)try{const s=await kg(t.localStore,n);if(s===null){t.U_.length===0&&e.P_();break}n=s.batchId,Yg(t,s)}catch(s){await Js(t,s)}od(t)&&ad(t)}function Hg(r){return tn(r)&&r.U_.length<10}function Yg(r,t){r.U_.push(t);const e=we(r);e.c_()&&e.S_&&e.b_(t.mutations)}function od(r){return tn(r)&&!we(r).u_()&&r.U_.length>0}function ad(r){we(r).start()}async function Xg(r){we(r).C_()}async function Jg(r){const t=we(r);for(const e of r.U_)t.b_(e.mutations)}async function Zg(r,t,e){const n=r.U_.shift(),s=Wo.from(n,t,e);await id(r,(()=>r.remoteSyncer.applySuccessfulWrite(s))),await zn(r)}async function tp(r,t){t&&we(r).S_&&await(async function(n,s){if((function(a){return mh(a)&&a!==V.ABORTED})(s.code)){const i=n.U_.shift();we(n).h_(),await id(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s))),await zn(n)}})(r,t),od(r)&&ad(r)}async function $c(r,t){const e=O(r);e.asyncQueue.verifyOperationInProgress(),b(Xe,"RemoteStore received new credentials");const n=tn(e);e.W_.add(3),await jn(e),n&&e.j_.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.W_.delete(3),await Qr(e)}async function bo(r,t){const e=O(r);t?(e.W_.delete(2),await Qr(e)):t||(e.W_.add(2),await jn(e),e.j_.set("Unknown"))}function Gn(r){return r.J_||(r.J_=(function(e,n,s){const i=O(e);return i.M_(),new Ug(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{xo:Kg.bind(null,r),No:$g.bind(null,r),Lo:Qg.bind(null,r),p_:Wg.bind(null,r)}),r.G_.push((async t=>{t?(r.J_.h_(),la(r)?ca(r):r.j_.set("Unknown")):(await r.J_.stop(),sd(r))}))),r.J_}function we(r){return r.Y_||(r.Y_=(function(e,n,s){const i=O(e);return i.M_(),new qg(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{xo:()=>Promise.resolve(),No:Xg.bind(null,r),Lo:tp.bind(null,r),D_:Jg.bind(null,r),v_:Zg.bind(null,r)}),r.G_.push((async t=>{t?(r.Y_.h_(),await zn(r)):(await r.Y_.stop(),r.U_.length>0&&(b(Xe,`Stopping write stream with ${r.U_.length} pending writes`),r.U_=[]))}))),r.Y_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ha{constructor(t,e,n,s,i){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new Ut,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(t,e,n,s,i){const a=Date.now()+n,u=new ha(t,e,a,s,i);return u.start(n),u}start(t){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new x(V.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((t=>this.deferred.resolve(t)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function da(r,t){if(ct("AsyncQueue",`${t}: ${r}`),Re(r))return new x(V.UNAVAILABLE,`${t}: ${r}`);throw r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class En{static emptySet(t){return new En(t.comparator)}constructor(t){this.comparator=t?(e,n)=>t(e,n)||M.comparator(e.key,n.key):(e,n)=>M.comparator(e.key,n.key),this.keyedMap=pr(),this.sortedSet=new et(this.comparator)}has(t){return this.keyedMap.get(t)!=null}get(t){return this.keyedMap.get(t)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(t){const e=this.keyedMap.get(t);return e?this.sortedSet.indexOf(e):-1}get size(){return this.sortedSet.size}forEach(t){this.sortedSet.inorderTraversal(((e,n)=>(t(e),!1)))}add(t){const e=this.delete(t.key);return e.copy(e.keyedMap.insert(t.key,t),e.sortedSet.insert(t,null))}delete(t){const e=this.get(t);return e?this.copy(this.keyedMap.remove(t),this.sortedSet.remove(e)):this}isEqual(t){if(!(t instanceof En)||this.size!==t.size)return!1;const e=this.sortedSet.getIterator(),n=t.sortedSet.getIterator();for(;e.hasNext();){const s=e.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const t=[];return this.forEach((e=>{t.push(e.toString())})),t.length===0?"DocumentSet ()":`DocumentSet (
  `+t.join(`  
`)+`
)`}copy(t,e){const n=new En;return n.comparator=this.comparator,n.keyedMap=t,n.sortedSet=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qc{constructor(){this.Z_=new et(M.comparator)}track(t){const e=t.doc.key,n=this.Z_.get(e);n?t.type!==0&&n.type===3?this.Z_=this.Z_.insert(e,t):t.type===3&&n.type!==1?this.Z_=this.Z_.insert(e,{type:n.type,doc:t.doc}):t.type===2&&n.type===2?this.Z_=this.Z_.insert(e,{type:2,doc:t.doc}):t.type===2&&n.type===0?this.Z_=this.Z_.insert(e,{type:0,doc:t.doc}):t.type===1&&n.type===0?this.Z_=this.Z_.remove(e):t.type===1&&n.type===2?this.Z_=this.Z_.insert(e,{type:1,doc:n.doc}):t.type===0&&n.type===1?this.Z_=this.Z_.insert(e,{type:2,doc:t.doc}):F():this.Z_=this.Z_.insert(e,t)}X_(){const t=[];return this.Z_.inorderTraversal(((e,n)=>{t.push(n)})),t}}class On{constructor(t,e,n,s,i,a,u,l,d){this.query=t,this.docs=e,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=u,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(t,e,n,s,i){const a=[];return e.forEach((u=>{a.push({type:0,doc:u})})),new On(t,e,En.emptySet(e),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(t){if(!(this.fromCache===t.fromCache&&this.hasCachedResults===t.hasCachedResults&&this.syncStateChanged===t.syncStateChanged&&this.mutatedKeys.isEqual(t.mutatedKeys)&&ci(this.query,t.query)&&this.docs.isEqual(t.docs)&&this.oldDocs.isEqual(t.oldDocs)))return!1;const e=this.docChanges,n=t.docChanges;if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++)if(e[s].type!==n[s].type||!e[s].doc.isEqual(n[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ep{constructor(){this.ea=void 0,this.ta=[]}na(){return this.ta.some((t=>t.ra()))}}class np{constructor(){this.queries=Wc(),this.onlineState="Unknown",this.ia=new Set}terminate(){(function(e,n){const s=O(e),i=s.queries;s.queries=Wc(),i.forEach(((a,u)=>{for(const l of u.ta)l.onError(n)}))})(this,new x(V.ABORTED,"Firestore shutting down"))}}function Wc(){return new re((r=>th(r)),ci)}async function fa(r,t){const e=O(r);let n=3;const s=t.query;let i=e.queries.get(s);i?!i.na()&&t.ra()&&(n=2):(i=new ep,n=t.ra()?0:1);try{switch(n){case 0:i.ea=await e.onListen(s,!0);break;case 1:i.ea=await e.onListen(s,!1);break;case 2:await e.onFirstRemoteStoreListen(s)}}catch(a){const u=da(a,`Initialization of query '${pn(t.query)}' failed`);return void t.onError(u)}e.queries.set(s,i),i.ta.push(t),t.sa(e.onlineState),i.ea&&t.oa(i.ea)&&ga(e)}async function ma(r,t){const e=O(r),n=t.query;let s=3;const i=e.queries.get(n);if(i){const a=i.ta.indexOf(t);a>=0&&(i.ta.splice(a,1),i.ta.length===0?s=t.ra()?0:1:!i.na()&&t.ra()&&(s=2))}switch(s){case 0:return e.queries.delete(n),e.onUnlisten(n,!0);case 1:return e.queries.delete(n),e.onUnlisten(n,!1);case 2:return e.onLastRemoteStoreUnlisten(n);default:return}}function rp(r,t){const e=O(r);let n=!1;for(const s of t){const i=s.query,a=e.queries.get(i);if(a){for(const u of a.ta)u.oa(s)&&(n=!0);a.ea=s}}n&&ga(e)}function sp(r,t,e){const n=O(r),s=n.queries.get(t);if(s)for(const i of s.ta)i.onError(e);n.queries.delete(t)}function ga(r){r.ia.forEach((t=>{t.next()}))}var Co,Hc;(Hc=Co||(Co={}))._a="default",Hc.Cache="cache";class pa{constructor(t,e,n){this.query=t,this.aa=e,this.ua=!1,this.ca=null,this.onlineState="Unknown",this.options=n||{}}oa(t){if(!this.options.includeMetadataChanges){const n=[];for(const s of t.docChanges)s.type!==3&&n.push(s);t=new On(t.query,t.docs,t.oldDocs,n,t.mutatedKeys,t.fromCache,t.syncStateChanged,!0,t.hasCachedResults)}let e=!1;return this.ua?this.la(t)&&(this.aa.next(t),e=!0):this.ha(t,this.onlineState)&&(this.Pa(t),e=!0),this.ca=t,e}onError(t){this.aa.error(t)}sa(t){this.onlineState=t;let e=!1;return this.ca&&!this.ua&&this.ha(this.ca,t)&&(this.Pa(this.ca),e=!0),e}ha(t,e){if(!t.fromCache||!this.ra())return!0;const n=e!=="Offline";return(!this.options.Ta||!n)&&(!t.docs.isEmpty()||t.hasCachedResults||e==="Offline")}la(t){if(t.docChanges.length>0)return!0;const e=this.ca&&this.ca.hasPendingWrites!==t.hasPendingWrites;return!(!t.syncStateChanged&&!e)&&this.options.includeMetadataChanges===!0}Pa(t){t=On.fromInitialDocuments(t.query,t.docs,t.mutatedKeys,t.fromCache,t.hasCachedResults),this.ua=!0,this.aa.next(t)}ra(){return this.options.source!==Co.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ud{constructor(t){this.key=t}}class cd{constructor(t){this.key=t}}class ip{constructor(t,e){this.query=t,this.fa=e,this.ga=null,this.hasCachedResults=!1,this.current=!1,this.pa=G(),this.mutatedKeys=G(),this.ya=nh(t),this.wa=new En(this.ya)}get Sa(){return this.fa}ba(t,e){const n=e?e.Da:new Qc,s=e?e.wa:this.wa;let i=e?e.mutatedKeys:this.mutatedKeys,a=s,u=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(t.inorderTraversal(((f,g)=>{const T=s.get(f),P=zr(this.query,g)?g:null,C=!!T&&this.mutatedKeys.has(T.key),k=!!P&&(P.hasLocalMutations||this.mutatedKeys.has(P.key)&&P.hasCommittedMutations);let D=!1;T&&P?T.data.isEqual(P.data)?C!==k&&(n.track({type:3,doc:P}),D=!0):this.va(T,P)||(n.track({type:2,doc:P}),D=!0,(l&&this.ya(P,l)>0||d&&this.ya(P,d)<0)&&(u=!0)):!T&&P?(n.track({type:0,doc:P}),D=!0):T&&!P&&(n.track({type:1,doc:T}),D=!0,(l||d)&&(u=!0)),D&&(P?(a=a.add(P),i=k?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),i=i.delete(f.key),n.track({type:1,doc:f})}return{wa:a,Da:n,ls:u,mutatedKeys:i}}va(t,e){return t.hasLocalMutations&&e.hasCommittedMutations&&!e.hasLocalMutations}applyChanges(t,e,n,s){const i=this.wa;this.wa=t.wa,this.mutatedKeys=t.mutatedKeys;const a=t.Da.X_();a.sort(((f,g)=>(function(P,C){const k=D=>{switch(D){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return F()}};return k(P)-k(C)})(f.type,g.type)||this.ya(f.doc,g.doc))),this.Ca(n),s=s!=null&&s;const u=e&&!s?this.Fa():[],l=this.pa.size===0&&this.current&&!s?1:0,d=l!==this.ga;return this.ga=l,a.length!==0||d?{snapshot:new On(this.query,t.wa,i,a,t.mutatedKeys,l===0,d,!1,!!n&&n.resumeToken.approximateByteSize()>0),Ma:u}:{Ma:u}}sa(t){return this.current&&t==="Offline"?(this.current=!1,this.applyChanges({wa:this.wa,Da:new Qc,mutatedKeys:this.mutatedKeys,ls:!1},!1)):{Ma:[]}}xa(t){return!this.fa.has(t)&&!!this.wa.has(t)&&!this.wa.get(t).hasLocalMutations}Ca(t){t&&(t.addedDocuments.forEach((e=>this.fa=this.fa.add(e))),t.modifiedDocuments.forEach((e=>{})),t.removedDocuments.forEach((e=>this.fa=this.fa.delete(e))),this.current=t.current)}Fa(){if(!this.current)return[];const t=this.pa;this.pa=G(),this.wa.forEach((n=>{this.xa(n.key)&&(this.pa=this.pa.add(n.key))}));const e=[];return t.forEach((n=>{this.pa.has(n)||e.push(new cd(n))})),this.pa.forEach((n=>{t.has(n)||e.push(new ud(n))})),e}Oa(t){this.fa=t.gs,this.pa=G();const e=this.ba(t.documents);return this.applyChanges(e,!0)}Na(){return On.fromInitialDocuments(this.query,this.wa,this.mutatedKeys,this.ga===0,this.hasCachedResults)}}const Kn="SyncEngine";class op{constructor(t,e,n){this.query=t,this.targetId=e,this.view=n}}class ap{constructor(t){this.key=t,this.Ba=!1}}class up{constructor(t,e,n,s,i,a){this.localStore=t,this.remoteStore=e,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.La={},this.ka=new re((u=>th(u)),ci),this.qa=new Map,this.Qa=new Set,this.$a=new et(M.comparator),this.Ua=new Map,this.Ka=new ea,this.Wa={},this.Ga=new Map,this.za=Ye.Kn(),this.onlineState="Unknown",this.ja=void 0}get isPrimaryClient(){return this.ja===!0}}async function cp(r,t,e=!0){const n=_i(r);let s;const i=n.ka.get(t);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Na()):s=await ld(n,t,e,!0),s}async function lp(r,t){const e=_i(r);await ld(e,t,!0,!1)}async function ld(r,t,e,n){const s=await Hs(r.localStore,Ot(t)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,e);let u;return n&&(u=await _a(r,t,i,a==="current",s.resumeToken)),r.isPrimaryClient&&e&&pi(r.remoteStore,s),u}async function _a(r,t,e,n,s){r.Ha=(g,T,P)=>(async function(k,D,j,z){let q=D.view.ba(j);q.ls&&(q=await Vo(k.localStore,D.query,!1).then((({documents:I})=>D.view.ba(I,q))));const Y=z&&z.targetChanges.get(D.targetId),tt=z&&z.targetMismatches.get(D.targetId)!=null,Q=D.view.applyChanges(q,k.isPrimaryClient,Y,tt);return xo(k,D.targetId,Q.Ma),Q.snapshot})(r,g,T,P);const i=await Vo(r.localStore,t,!0),a=new ip(t,i.gs),u=a.ba(i.documents),l=$r.createSynthesizedTargetChangeForCurrentChange(e,n&&r.onlineState!=="Offline",s),d=a.applyChanges(u,r.isPrimaryClient,l);xo(r,e,d.Ma);const f=new op(t,e,a);return r.ka.set(t,f),r.qa.has(e)?r.qa.get(e).push(t):r.qa.set(e,[t]),d.snapshot}async function hp(r,t,e){const n=O(r),s=n.ka.get(t),i=n.qa.get(s.targetId);if(i.length>1)return n.qa.set(s.targetId,i.filter((a=>!ci(a,t)))),void n.ka.delete(t);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Mn(n.localStore,s.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(s.targetId),e&&Fn(n.remoteStore,s.targetId),Ln(n,s.targetId)})).catch(Ae)):(Ln(n,s.targetId),await Mn(n.localStore,s.targetId,!0))}async function dp(r,t){const e=O(r),n=e.ka.get(t),s=e.qa.get(n.targetId);e.isPrimaryClient&&s.length===1&&(e.sharedClientState.removeLocalQueryTarget(n.targetId),Fn(e.remoteStore,n.targetId))}async function fp(r,t,e){const n=Ea(r);try{const s=await(function(a,u){const l=O(a),d=at.now(),f=u.reduce(((P,C)=>P.add(C.key)),G());let g,T;return l.persistence.runTransaction("Locally write mutations","readwrite",(P=>{let C=Ft(),k=G();return l.ds.getEntries(P,f).next((D=>{C=D,C.forEach(((j,z)=>{z.isValidDocument()||(k=k.add(j))}))})).next((()=>l.localDocuments.getOverlayedDocuments(P,C))).next((D=>{g=D;const j=[];for(const z of u){const q=Nm(z,g.get(z.key).overlayedDocument);q!=null&&j.push(new se(z.key,q,Gl(q.value.mapValue),it.exists(!0)))}return l.mutationQueue.addMutationBatch(P,d,j,u)})).next((D=>{T=D;const j=D.applyToLocalDocumentSet(g,k);return l.documentOverlayCache.saveOverlays(P,D.batchId,j)}))})).then((()=>({batchId:T.batchId,changes:sh(g)})))})(n.localStore,t);n.sharedClientState.addPendingMutation(s.batchId),(function(a,u,l){let d=a.Wa[a.currentUser.toKey()];d||(d=new et(B)),d=d.insert(u,l),a.Wa[a.currentUser.toKey()]=d})(n,s.batchId,e),await Pe(n,s.changes),await zn(n.remoteStore)}catch(s){const i=da(s,"Failed to persist write");e.reject(i)}}async function hd(r,t){const e=O(r);try{const n=await xg(e.localStore,t);t.targetChanges.forEach(((s,i)=>{const a=e.Ua.get(i);a&&(L(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?a.Ba=!0:s.modifiedDocuments.size>0?L(a.Ba):s.removedDocuments.size>0&&(L(a.Ba),a.Ba=!1))})),await Pe(e,n,t)}catch(n){await Ae(n)}}function Yc(r,t,e){const n=O(r);if(n.isPrimaryClient&&e===0||!n.isPrimaryClient&&e===1){const s=[];n.ka.forEach(((i,a)=>{const u=a.view.sa(t);u.snapshot&&s.push(u.snapshot)})),(function(a,u){const l=O(a);l.onlineState=u;let d=!1;l.queries.forEach(((f,g)=>{for(const T of g.ta)T.sa(u)&&(d=!0)})),d&&ga(l)})(n.eventManager,t),s.length&&n.La.p_(s),n.onlineState=t,n.isPrimaryClient&&n.sharedClientState.setOnlineState(t)}}async function mp(r,t,e){const n=O(r);n.sharedClientState.updateQueryState(t,"rejected",e);const s=n.Ua.get(t),i=s&&s.key;if(i){let a=new et(M.comparator);a=a.insert(i,st.newNoDocument(i,U.min()));const u=G().add(i),l=new Kr(U.min(),new Map,new et(B),a,u);await hd(n,l),n.$a=n.$a.remove(i),n.Ua.delete(t),Ia(n)}else await Mn(n.localStore,t,!1).then((()=>Ln(n,t,e))).catch(Ae)}async function gp(r,t){const e=O(r),n=t.batch.batchId;try{const s=await Cg(e.localStore,t);Ta(e,n,null),ya(e,n),e.sharedClientState.updateMutationState(n,"acknowledged"),await Pe(e,s)}catch(s){await Ae(s)}}async function pp(r,t,e){const n=O(r);try{const s=await(function(a,u){const l=O(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let f;return l.mutationQueue.lookupMutationBatch(d,u).next((g=>(L(g!==null),f=g.keys(),l.mutationQueue.removeMutationBatch(d,g)))).next((()=>l.mutationQueue.performConsistencyCheck(d))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(d,f,u))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f))).next((()=>l.localDocuments.getDocuments(d,f)))}))})(n.localStore,t);Ta(n,t,e),ya(n,t),n.sharedClientState.updateMutationState(t,"rejected",e),await Pe(n,s)}catch(s){await Ae(s)}}function ya(r,t){(r.Ga.get(t)||[]).forEach((e=>{e.resolve()})),r.Ga.delete(t)}function Ta(r,t,e){const n=O(r);let s=n.Wa[n.currentUser.toKey()];if(s){const i=s.get(t);i&&(e?i.reject(e):i.resolve(),s=s.remove(t)),n.Wa[n.currentUser.toKey()]=s}}function Ln(r,t,e=null){r.sharedClientState.removeLocalQueryTarget(t);for(const n of r.qa.get(t))r.ka.delete(n),e&&r.La.Ja(n,e);r.qa.delete(t),r.isPrimaryClient&&r.Ka.br(t).forEach((n=>{r.Ka.containsKey(n)||dd(r,n)}))}function dd(r,t){r.Qa.delete(t.path.canonicalString());const e=r.$a.get(t);e!==null&&(Fn(r.remoteStore,e),r.$a=r.$a.remove(t),r.Ua.delete(e),Ia(r))}function xo(r,t,e){for(const n of e)n instanceof ud?(r.Ka.addReference(n.key,t),_p(r,n)):n instanceof cd?(b(Kn,"Document no longer in limbo: "+n.key),r.Ka.removeReference(n.key,t),r.Ka.containsKey(n.key)||dd(r,n.key)):F()}function _p(r,t){const e=t.key,n=e.path.canonicalString();r.$a.get(e)||r.Qa.has(n)||(b(Kn,"New document in limbo: "+e),r.Qa.add(n),Ia(r))}function Ia(r){for(;r.Qa.size>0&&r.$a.size<r.maxConcurrentLimboResolutions;){const t=r.Qa.values().next().value;r.Qa.delete(t);const e=new M(W.fromString(t)),n=r.za.next();r.Ua.set(n,new ap(e)),r.$a=r.$a.insert(e,n),pi(r.remoteStore,new Zt(Ot(jr(e.path)),n,"TargetPurposeLimboResolution",xt.ae))}}async function Pe(r,t,e){const n=O(r),s=[],i=[],a=[];n.ka.isEmpty()||(n.ka.forEach(((u,l)=>{a.push(n.Ha(l,t,e).then((d=>{var f;if((d||e)&&n.isPrimaryClient){const g=d?!d.fromCache:(f=e?.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;n.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(d){s.push(d);const g=sa.Yi(l.targetId,d);i.push(g)}})))})),await Promise.all(a),n.La.p_(s),await(async function(l,d){const f=O(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>v.forEach(d,(T=>v.forEach(T.Hi,(P=>f.persistence.referenceDelegate.addReference(g,T.targetId,P))).next((()=>v.forEach(T.Ji,(P=>f.persistence.referenceDelegate.removeReference(g,T.targetId,P)))))))))}catch(g){if(!Re(g))throw g;b(ia,"Failed to update sequence numbers: "+g)}for(const g of d){const T=g.targetId;if(!g.fromCache){const P=f.Ts.get(T),C=P.snapshotVersion,k=P.withLastLimboFreeSnapshotVersion(C);f.Ts=f.Ts.insert(T,k)}}})(n.localStore,i))}async function yp(r,t){const e=O(r);if(!e.currentUser.isEqual(t)){b(Kn,"User change. New user:",t.toKey());const n=await $h(e.localStore,t);e.currentUser=t,(function(i,a){i.Ga.forEach((u=>{u.forEach((l=>{l.reject(new x(V.CANCELLED,a))}))})),i.Ga.clear()})(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,n.removedBatchIds,n.addedBatchIds),await Pe(e,n.Rs)}}function Tp(r,t){const e=O(r),n=e.Ua.get(t);if(n&&n.Ba)return G().add(n.key);{let s=G();const i=e.qa.get(t);if(!i)return s;for(const a of i){const u=e.ka.get(a);s=s.unionWith(u.view.Sa)}return s}}async function Ip(r,t){const e=O(r),n=await Vo(e.localStore,t.query,!0),s=t.view.Oa(n);return e.isPrimaryClient&&xo(e,t.targetId,s.Ma),s}async function Ep(r,t){const e=O(r);return Hh(e.localStore,t).then((n=>Pe(e,n)))}async function wp(r,t,e,n){const s=O(r),i=await(function(u,l){const d=O(u),f=O(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",(g=>f.Ln(g,l).next((T=>T?d.localDocuments.getDocuments(g,T):v.resolve(null)))))})(s.localStore,t);i!==null?(e==="pending"?await zn(s.remoteStore):e==="acknowledged"||e==="rejected"?(Ta(s,t,n||null),ya(s,t),(function(u,l){O(O(u).mutationQueue).qn(l)})(s.localStore,t)):F(),await Pe(s,i)):b(Kn,"Cannot apply mutation batch with id: "+t)}async function vp(r,t){const e=O(r);if(_i(e),Ea(e),t===!0&&e.ja!==!0){const n=e.sharedClientState.getAllActiveQueryTargets(),s=await Xc(e,n.toArray());e.ja=!0,await bo(e.remoteStore,!0);for(const i of s)pi(e.remoteStore,i)}else if(t===!1&&e.ja!==!1){const n=[];let s=Promise.resolve();e.qa.forEach(((i,a)=>{e.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then((()=>(Ln(e,a),Mn(e.localStore,a,!0)))),Fn(e.remoteStore,a)})),await s,await Xc(e,n),(function(a){const u=O(a);u.Ua.forEach(((l,d)=>{Fn(u.remoteStore,d)})),u.Ka.Dr(),u.Ua=new Map,u.$a=new et(M.comparator)})(e),e.ja=!1,await bo(e.remoteStore,!1)}}async function Xc(r,t,e){const n=O(r),s=[],i=[];for(const a of t){let u;const l=n.qa.get(a);if(l&&l.length!==0){u=await Hs(n.localStore,Ot(l[0]));for(const d of l){const f=n.ka.get(d),g=await Ip(n,f);g.snapshot&&i.push(g.snapshot)}}else{const d=await Wh(n.localStore,a);u=await Hs(n.localStore,d),await _a(n,fd(d),a,!1,u.resumeToken)}s.push(u)}return n.La.p_(i),s}function fd(r){return Jl(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function Ap(r){return(function(e){return O(O(e).persistence).zi()})(O(r).localStore)}async function Rp(r,t,e,n){const s=O(r);if(s.ja)return void b(Kn,"Ignoring unexpected query state notification.");const i=s.qa.get(t);if(i&&i.length>0)switch(e){case"current":case"not-current":{const a=await Hh(s.localStore,eh(i[0])),u=Kr.createSynthesizedRemoteEventForCurrentChange(t,e==="current",ht.EMPTY_BYTE_STRING);await Pe(s,a,u);break}case"rejected":await Mn(s.localStore,t,!0),Ln(s,t,n);break;default:F()}}async function Vp(r,t,e){const n=_i(r);if(n.ja){for(const s of t){if(n.qa.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){b(Kn,"Adding an already active target "+s);continue}const i=await Wh(n.localStore,s),a=await Hs(n.localStore,i);await _a(n,fd(i),a.targetId,!1,a.resumeToken),pi(n.remoteStore,a)}for(const s of e)n.qa.has(s)&&await Mn(n.localStore,s,!1).then((()=>{Fn(n.remoteStore,s),Ln(n,s)})).catch(Ae)}}function _i(r){const t=O(r);return t.remoteStore.remoteSyncer.applyRemoteEvent=hd.bind(null,t),t.remoteStore.remoteSyncer.getRemoteKeysForTarget=Tp.bind(null,t),t.remoteStore.remoteSyncer.rejectListen=mp.bind(null,t),t.La.p_=rp.bind(null,t.eventManager),t.La.Ja=sp.bind(null,t.eventManager),t}function Ea(r){const t=O(r);return t.remoteStore.remoteSyncer.applySuccessfulWrite=gp.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=pp.bind(null,t),t}class Fr{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=gi(t.databaseInfo.databaseId),this.sharedClientState=this.Za(t),this.persistence=this.Xa(t),await this.persistence.start(),this.localStore=this.eu(t),this.gcScheduler=this.tu(t,this.localStore),this.indexBackfillerScheduler=this.nu(t,this.localStore)}tu(t,e){return null}nu(t,e){return null}eu(t){return Kh(this.persistence,new Gh,t.initialUser,this.serializer)}Xa(t){return new na(mi.ri,this.serializer)}Za(t){return new td}async terminate(){var t,e;(t=this.gcScheduler)===null||t===void 0||t.stop(),(e=this.indexBackfillerScheduler)===null||e===void 0||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Fr.provider={build:()=>new Fr};class Pp extends Fr{constructor(t){super(),this.cacheSizeBytes=t}tu(t,e){L(this.persistence.referenceDelegate instanceof Ws);const n=this.persistence.referenceDelegate.garbageCollector;return new Lh(n,t.asyncQueue,e)}Xa(t){const e=this.cacheSizeBytes!==void 0?Vt.withCacheSize(this.cacheSizeBytes):Vt.DEFAULT;return new na((n=>Ws.ri(n,e)),this.serializer)}}class md extends Fr{constructor(t,e,n){super(),this.ru=t,this.cacheSizeBytes=e,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(t){await super.initialize(t),await this.ru.initialize(this,t),await Ea(this.ru.syncEngine),await zn(this.ru.remoteStore),await this.persistence.Ci((()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve())))}eu(t){return Kh(this.persistence,new Gh,t.initialUser,this.serializer)}tu(t,e){const n=this.persistence.referenceDelegate.garbageCollector;return new Lh(n,t.asyncQueue,e)}nu(t,e){const n=new Of(e,this.persistence);return new Ff(t.asyncQueue,n)}Xa(t){const e=zh(t.databaseInfo.databaseId,t.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?Vt.withCacheSize(this.cacheSizeBytes):Vt.DEFAULT;return new ra(this.synchronizeTabs,e,t.clientId,n,t.asyncQueue,ed(),Ds(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Za(t){return new td}}class Sp extends md{constructor(t,e){super(t,e,!1),this.ru=t,this.cacheSizeBytes=e,this.synchronizeTabs=!0}async initialize(t){await super.initialize(t);const e=this.ru.syncEngine;this.sharedClientState instanceof no&&(this.sharedClientState.syncEngine={uo:wp.bind(null,e),co:Rp.bind(null,e),lo:Vp.bind(null,e),zi:Ap.bind(null,e),ao:Ep.bind(null,e)},await this.sharedClientState.start()),await this.persistence.Ci((async n=>{await vp(this.ru.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())}))}Za(t){const e=ed();if(!no.D(e))throw new x(V.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const n=zh(t.databaseInfo.databaseId,t.databaseInfo.persistenceKey);return new no(e,t.asyncQueue,n,t.clientId,t.initialUser)}}class Or{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Yc(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=yp.bind(null,this.syncEngine),await bo(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return(function(){return new np})()}createDatastore(t){const e=gi(t.databaseInfo.databaseId),n=(function(i){return new Lg(i)})(t.databaseInfo);return(function(i,a,u,l){return new jg(i,a,u,l)})(t.authCredentials,t.appCheckCredentials,n,e)}createRemoteStore(t){return(function(n,s,i,a,u){return new Gg(n,s,i,a,u)})(this.localStore,this.datastore,t.asyncQueue,(e=>Yc(this.syncEngine,e,0)),(function(){return Gc.D()?new Gc:new Ng})())}createSyncEngine(t,e){return(function(s,i,a,u,l,d,f){const g=new up(s,i,a,u,l,d);return f&&(g.ja=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await(async function(s){const i=O(s);b(Xe,"RemoteStore shutting down."),i.W_.add(5),await jn(i),i.z_.shutdown(),i.j_.set("Unknown")})(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(e=this.eventManager)===null||e===void 0||e.terminate()}}Or.provider={build:()=>new Or};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wa{constructor(t){this.observer=t,this.muted=!1}next(t){this.muted||this.observer.next&&this.iu(this.observer.next,t)}error(t){this.muted||(this.observer.error?this.iu(this.observer.error,t):ct("Uncaught Error in snapshot listener:",t.toString()))}su(){this.muted=!0}iu(t,e){setTimeout((()=>{this.muted||t(e)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bp{constructor(t){this.datastore=t,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(t){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new x(V.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const e=await(async function(s,i){const a=O(s),u={documents:i.map((g=>Nr(a.serializer,g)))},l=await a.Co("BatchGetDocuments",a.serializer.databaseId,W.emptyPath(),u,i.length),d=new Map;l.forEach((g=>{const T=Km(a.serializer,g);d.set(T.key.toString(),T)}));const f=[];return i.forEach((g=>{const T=d.get(g.toString());L(!!T),f.push(T)})),f})(this.datastore,t);return e.forEach((n=>this.recordVersion(n))),e}set(t,e){this.write(e.toMutation(t,this.precondition(t))),this.writtenDocs.add(t.toString())}update(t,e){try{this.write(e.toMutation(t,this.preconditionForUpdate(t)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(t.toString())}delete(t){this.write(new Bn(t,this.precondition(t))),this.writtenDocs.add(t.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const t=this.readVersions;this.mutations.forEach((e=>{t.delete(e.key.toString())})),t.forEach(((e,n)=>{const s=M.fromPath(n);this.mutations.push(new $o(s,this.precondition(s)))})),await(async function(n,s){const i=O(n),a={writes:s.map((u=>Mr(i.serializer,u)))};await i.So("Commit",i.serializer.databaseId,W.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(t){let e;if(t.isFoundDocument())e=t.version;else{if(!t.isNoDocument())throw F();e=U.min()}const n=this.readVersions.get(t.key.toString());if(n){if(!e.isEqual(n))throw new x(V.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(t.key.toString(),e)}precondition(t){const e=this.readVersions.get(t.toString());return!this.writtenDocs.has(t.toString())&&e?e.isEqual(U.min())?it.exists(!1):it.updateTime(e):it.none()}preconditionForUpdate(t){const e=this.readVersions.get(t.toString());if(!this.writtenDocs.has(t.toString())&&e){if(e.isEqual(U.min()))throw new x(V.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return it.updateTime(e)}return it.exists(!0)}write(t){this.ensureCommitNotCalled(),this.mutations.push(t)}ensureCommitNotCalled(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cp{constructor(t,e,n,s,i){this.asyncQueue=t,this.datastore=e,this.options=n,this.updateFunction=s,this.deferred=i,this.Tu=n.maxAttempts,this.a_=new aa(this.asyncQueue,"transaction_retry")}Iu(){this.Tu-=1,this.Eu()}Eu(){this.a_.Xo((async()=>{const t=new bp(this.datastore),e=this.du(t);e&&e.then((n=>{this.asyncQueue.enqueueAndForget((()=>t.commit().then((()=>{this.deferred.resolve(n)})).catch((s=>{this.Au(s)}))))})).catch((n=>{this.Au(n)}))}))}du(t){try{const e=this.updateFunction(t);return!Ur(e)&&e.catch&&e.then?e:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(e){return this.deferred.reject(e),null}}Au(t){this.Tu>0&&this.Ru(t)?(this.Tu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Eu(),Promise.resolve())))):this.deferred.reject(t)}Ru(t){if(t.name==="FirebaseError"){const e=t.code;return e==="aborted"||e==="failed-precondition"||e==="already-exists"||!mh(e)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ve="FirestoreClient";class xp{constructor(t,e,n,s,i){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=n,this.databaseInfo=s,this.user=gt.UNAUTHENTICATED,this.clientId=yl.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,(async a=>{b(ve,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(n,(a=>(b(ve,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();const t=new Ut;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){const n=da(e,"Failed to shutdown persistence");t.reject(n)}})),t.promise}}async function so(r,t){r.asyncQueue.verifyOperationInProgress(),b(ve,"Initializing OfflineComponentProvider");const e=r.configuration;await t.initialize(e);let n=e.initialUser;r.setCredentialChangeListener((async s=>{n.isEqual(s)||(await $h(t.localStore,s),n=s)})),t.persistence.setDatabaseDeletedListener((()=>r.terminate())),r._offlineComponents=t}async function Jc(r,t){r.asyncQueue.verifyOperationInProgress();const e=await gd(r);b(ve,"Initializing OnlineComponentProvider"),await t.initialize(e,r.configuration),r.setCredentialChangeListener((n=>$c(t.remoteStore,n))),r.setAppCheckTokenChangeListener(((n,s)=>$c(t.remoteStore,s))),r._onlineComponents=t}async function gd(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){b(ve,"Using user provided OfflineComponentProvider");try{await so(r,r._uninitializedComponentsProvider._offline)}catch(t){const e=t;if(!(function(s){return s.name==="FirebaseError"?s.code===V.FAILED_PRECONDITION||s.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(e))throw e;wn("Error using user provided cache. Falling back to memory cache: "+e),await so(r,new Fr)}}else b(ve,"Using default OfflineComponentProvider"),await so(r,new Pp(void 0));return r._offlineComponents}async function yi(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(b(ve,"Using user provided OnlineComponentProvider"),await Jc(r,r._uninitializedComponentsProvider._online)):(b(ve,"Using default OnlineComponentProvider"),await Jc(r,new Or))),r._onlineComponents}function pd(r){return gd(r).then((t=>t.persistence))}function _d(r){return yi(r).then((t=>t.remoteStore))}function Dp(r){return yi(r).then((t=>t.syncEngine))}function yd(r){return yi(r).then((t=>t.datastore))}async function Zs(r){const t=await yi(r),e=t.eventManager;return e.onListen=cp.bind(null,t.syncEngine),e.onUnlisten=hp.bind(null,t.syncEngine),e.onFirstRemoteStoreListen=lp.bind(null,t.syncEngine),e.onLastRemoteStoreUnlisten=dp.bind(null,t.syncEngine),e}function kp(r){return r.asyncQueue.enqueue((async()=>{const t=await pd(r),e=await _d(r);return t.setNetworkEnabled(!0),(function(s){const i=O(s);return i.W_.delete(0),Qr(i)})(e)}))}function Np(r){return r.asyncQueue.enqueue((async()=>{const t=await pd(r),e=await _d(r);return t.setNetworkEnabled(!1),(async function(s){const i=O(s);i.W_.add(0),await jn(i),i.j_.set("Offline")})(e)}))}function Td(r,t,e={}){const n=new Ut;return r.asyncQueue.enqueueAndForget((async()=>(function(i,a,u,l,d){const f=new wa({next:T=>{f.su(),a.enqueueAndForget((()=>ma(i,g)));const P=T.docs.has(u);!P&&T.fromCache?d.reject(new x(V.UNAVAILABLE,"Failed to get document because the client is offline.")):P&&T.fromCache&&l&&l.source==="server"?d.reject(new x(V.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(T)},error:T=>d.reject(T)}),g=new pa(jr(u.path),f,{includeMetadataChanges:!0,Ta:!0});return fa(i,g)})(await Zs(r),r.asyncQueue,t,e,n))),n.promise}function Mp(r,t,e={}){const n=new Ut;return r.asyncQueue.enqueueAndForget((async()=>(function(i,a,u,l,d){const f=new wa({next:T=>{f.su(),a.enqueueAndForget((()=>ma(i,g))),T.fromCache&&l.source==="server"?d.reject(new x(V.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(T)},error:T=>d.reject(T)}),g=new pa(u,f,{includeMetadataChanges:!0,Ta:!0});return fa(i,g)})(await Zs(r),r.asyncQueue,t,e,n))),n.promise}function Fp(r,t,e){const n=new Ut;return r.asyncQueue.enqueueAndForget((async()=>{try{const s=await yd(r);n.resolve((async function(a,u,l){var d;const f=O(a),{request:g,Pt:T,parent:P}=Wm(f.serializer,vm(u),l);f.connection.fo||delete g.parent;const C=(await f.Co("RunAggregationQuery",f.serializer.databaseId,P,g,1)).filter((D=>!!D.result));L(C.length===1);const k=(d=C[0].result)===null||d===void 0?void 0:d.aggregateFields;return Object.keys(k).reduce(((D,j)=>(D[T[j]]=k[j],D)),{})})(s,t,e))}catch(s){n.reject(s)}})),n.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Id(r){const t={};return r.timeoutSeconds!==void 0&&(t.timeoutSeconds=r.timeoutSeconds),t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zc=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ed(r,t,e){if(!e)throw new x(V.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${t}.`)}function Op(r,t,e,n){if(t===!0&&n===!0)throw new x(V.INVALID_ARGUMENT,`${r} and ${e} cannot be used together.`)}function tl(r){if(!M.isDocumentKey(r))throw new x(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function el(r){if(M.isDocumentKey(r))throw new x(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Ti(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const t=(function(n){return n.constructor?n.constructor.name:null})(r);return t?`a custom ${t} object`:"an object"}}return typeof r=="function"?"a function":F()}function lt(r,t){if("_delegate"in r&&(r=r._delegate),!(r instanceof t)){if(t.name===r.constructor.name)throw new x(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const e=Ti(r);throw new x(V.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return r}function Lp(r,t){if(t<=0)throw new x(V.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${t}.`)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wd="firestore.googleapis.com",nl=!0;class rl{constructor(t){var e,n;if(t.host===void 0){if(t.ssl!==void 0)throw new x(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=wd,this.ssl=nl}else this.host=t.host,this.ssl=(e=t.ssl)!==null&&e!==void 0?e:nl;if(this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=kh;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<Oh)throw new x(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}Op("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Id((n=t.experimentalLongPollingOptions)!==null&&n!==void 0?n:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new x(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new x(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new x(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class Ii{constructor(t,e,n,s){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new rl({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new x(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new x(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new rl(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Rf;switch(n.type){case"firstParty":return new bf(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new x(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const n=Zc.get(e);n&&(b("ComponentProvider","Removing Datastore"),Zc.delete(e),n.terminate())})(this),Promise.resolve()}}function c_(r,t,e,n={}){var s;const i=(r=lt(r,Ii))._getSettings(),a=Object.assign(Object.assign({},i),{emulatorOptions:r._getEmulatorOptions()}),u=`${t}:${e}`;i.host!==wd&&i.host!==u&&wn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const l=Object.assign(Object.assign({},i),{host:u,ssl:!1,emulatorOptions:n});if(!ei(l,a)&&(r._setSettings(l),n.mockUserToken)){let d,f;if(typeof n.mockUserToken=="string")d=n.mockUserToken,f=gt.MOCK_USER;else{d=wf(n.mockUserToken,(s=r._app)===null||s===void 0?void 0:s.options.projectId);const g=n.mockUserToken.sub||n.mockUserToken.user_id;if(!g)throw new x(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new gt(g)}r._authCredentials=new Vf(new pl(d,f))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt{constructor(t,e,n){this.converter=e,this._query=n,this.type="query",this.firestore=t}withConverter(t){return new Qt(this.firestore,t,this._query)}}class _t{constructor(t,e,n){this.converter=e,this._key=n,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ye(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new _t(this.firestore,t,this._key)}}class ye extends Qt{constructor(t,e,n){super(t,e,jr(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new _t(this.firestore,null,new M(t))}withConverter(t){return new ye(this.firestore,t,this._path)}}function l_(r,t,...e){if(r=kt(r),Ed("collection","path",t),r instanceof Ii){const n=W.fromString(t,...e);return el(n),new ye(r,null,n)}{if(!(r instanceof _t||r instanceof ye))throw new x(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(W.fromString(t,...e));return el(n),new ye(r.firestore,null,n)}}function Up(r,t,...e){if(r=kt(r),arguments.length===1&&(t=yl.newId()),Ed("doc","path",t),r instanceof Ii){const n=W.fromString(t,...e);return tl(n),new _t(r,null,new M(n))}{if(!(r instanceof _t||r instanceof ye))throw new x(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(W.fromString(t,...e));return tl(n),new _t(r.firestore,r instanceof ye?r.converter:null,new M(n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sl="AsyncQueue";class il{constructor(t=Promise.resolve()){this.Vu=[],this.mu=!1,this.fu=[],this.gu=null,this.pu=!1,this.yu=!1,this.wu=[],this.a_=new aa(this,"async_queue_retry"),this.Su=()=>{const n=Ds();n&&b(sl,"Visibility state changed to "+n.visibilityState),this.a_.t_()},this.bu=t;const e=Ds();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.Su)}get isShuttingDown(){return this.mu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.Du(),this.vu(t)}enterRestrictedMode(t){if(!this.mu){this.mu=!0,this.yu=t||!1;const e=Ds();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.Su)}}enqueue(t){if(this.Du(),this.mu)return new Promise((()=>{}));const e=new Ut;return this.vu((()=>this.mu&&this.yu?Promise.resolve():(t().then(e.resolve,e.reject),e.promise))).then((()=>e.promise))}enqueueRetryable(t){this.enqueueAndForget((()=>(this.Vu.push(t),this.Cu())))}async Cu(){if(this.Vu.length!==0){try{await this.Vu[0](),this.Vu.shift(),this.a_.reset()}catch(t){if(!Re(t))throw t;b(sl,"Operation failed with retryable error: "+t)}this.Vu.length>0&&this.a_.Xo((()=>this.Cu()))}}vu(t){const e=this.bu.then((()=>(this.pu=!0,t().catch((n=>{this.gu=n,this.pu=!1;const s=(function(a){let u=a.message||"";return a.stack&&(u=a.stack.includes(a.message)?a.stack:a.message+`
`+a.stack),u})(n);throw ct("INTERNAL UNHANDLED ERROR: ",s),n})).then((n=>(this.pu=!1,n))))));return this.bu=e,e}enqueueAfterDelay(t,e,n){this.Du(),this.wu.indexOf(t)>-1&&(e=0);const s=ha.createAndSchedule(this,t,e,n,(i=>this.Fu(i)));return this.fu.push(s),s}Du(){this.gu&&F()}verifyOperationInProgress(){}async Mu(){let t;do t=this.bu,await t;while(t!==this.bu)}xu(t){for(const e of this.fu)if(e.timerId===t)return!0;return!1}Ou(t){return this.Mu().then((()=>{this.fu.sort(((e,n)=>e.targetTimeMs-n.targetTimeMs));for(const e of this.fu)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.Mu()}))}Nu(t){this.wu.push(t)}Fu(t){const e=this.fu.indexOf(t);this.fu.splice(e,1)}}function ol(r){return(function(e,n){if(typeof e!="object"||e===null)return!1;const s=e;for(const i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}class Ct extends Ii{constructor(t,e,n,s){super(t,e,n,s),this.type="firestore",this._queue=new il,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const t=this._firestoreClient.terminate();this._queue=new il(t),this._firestoreClient=void 0,await t}}}function h_(r,t,e){e||(e=Bs);const n=Ef(r,"firestore");if(n.isInitialized(e)){const s=n.getImmediate({identifier:e}),i=n.getOptions(e);if(ei(i,t))return s;throw new x(V.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(t.cacheSizeBytes!==void 0&&t.localCache!==void 0)throw new x(V.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(t.cacheSizeBytes!==void 0&&t.cacheSizeBytes!==-1&&t.cacheSizeBytes<Oh)throw new x(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return n.initialize({options:t,instanceIdentifier:e})}function Wt(r){if(r._terminated)throw new x(V.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||qp(r),r._firestoreClient}function qp(r){var t,e,n;const s=r._freezeSettings(),i=(function(u,l,d,f){return new dm(u,l,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Id(f.experimentalLongPollingOptions),f.useFetchStreams)})(r._databaseId,((t=r._app)===null||t===void 0?void 0:t.options.appId)||"",r._persistenceKey,s);r._componentsProvider||!((e=s.localCache)===null||e===void 0)&&e._offlineComponentProvider&&(!((n=s.localCache)===null||n===void 0)&&n._onlineComponentProvider)&&(r._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),r._firestoreClient=new xp(r._authCredentials,r._appCheckCredentials,r._queue,i,r._componentsProvider&&(function(u){const l=u?._online.build();return{_offline:u?._offline.build(l),_online:l}})(r._componentsProvider))}function d_(r){return kp(Wt(r=lt(r,Ct)))}function f_(r){return Np(Wt(r=lt(r,Ct)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bp{constructor(t="count",e){this._internalFieldPath=e,this.type="AggregateField",this.aggregateType=t}}class jp{constructor(t,e,n){this._userDataWriter=e,this._data=n,this.type="AggregateQuerySnapshot",this.query=t}data(){return this._userDataWriter.convertObjectMap(this._data)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Je{constructor(t){this._byteString=t}static fromBase64String(t){try{return new Je(ht.fromBase64String(t))}catch(e){throw new x(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new Je(ht.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $n{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new x(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ot(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en{constructor(t){this._methodName=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class va{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new x(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new x(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(t){return B(this._lat,t._lat)||B(this._long,t._long)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Aa{constructor(t){this._values=(t||[]).map((e=>e))}toArray(){return this._values.map((t=>t))}isEqual(t){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,t._values)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zp=/^__.*__$/;class Gp{constructor(t,e,n){this.data=t,this.fieldMask=e,this.fieldTransforms=n}toMutation(t,e){return this.fieldMask!==null?new se(t,this.data,this.fieldMask,e,this.fieldTransforms):new qn(t,this.data,e,this.fieldTransforms)}}class vd{constructor(t,e,n){this.data=t,this.fieldMask=e,this.fieldTransforms=n}toMutation(t,e){return new se(t,this.data,this.fieldMask,e,this.fieldTransforms)}}function Ad(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw F()}}class Ei{constructor(t,e,n,s,i,a){this.settings=t,this.databaseId=e,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.Bu(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Lu(){return this.settings.Lu}ku(t){return new Ei(Object.assign(Object.assign({},this.settings),t),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}qu(t){var e;const n=(e=this.path)===null||e===void 0?void 0:e.child(t),s=this.ku({path:n,Qu:!1});return s.$u(t),s}Uu(t){var e;const n=(e=this.path)===null||e===void 0?void 0:e.child(t),s=this.ku({path:n,Qu:!1});return s.Bu(),s}Ku(t){return this.ku({path:void 0,Qu:!0})}Wu(t){return ti(t,this.settings.methodName,this.settings.Gu||!1,this.path,this.settings.zu)}contains(t){return this.fieldMask.find((e=>t.isPrefixOf(e)))!==void 0||this.fieldTransforms.find((e=>t.isPrefixOf(e.field)))!==void 0}Bu(){if(this.path)for(let t=0;t<this.path.length;t++)this.$u(this.path.get(t))}$u(t){if(t.length===0)throw this.Wu("Document fields must not be empty");if(Ad(this.Lu)&&zp.test(t))throw this.Wu('Document fields cannot begin and end with "__"')}}class Kp{constructor(t,e,n){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=n||gi(t)}ju(t,e,n,s=!1){return new Ei({Lu:t,methodName:e,zu:n,path:ot.emptyPath(),Qu:!1,Gu:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function nn(r){const t=r._freezeSettings(),e=gi(r._databaseId);return new Kp(r._databaseId,!!t.ignoreUndefinedProperties,e)}function wi(r,t,e,n,s,i={}){const a=r.ju(i.merge||i.mergeFields?2:0,t,e,s);xa("Data must be an object, but it was:",a,n);const u=Pd(n,a);let l,d;if(i.merge)l=new Dt(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){const f=[];for(const g of i.mergeFields){const T=Do(t,g,e);if(!a.contains(T))throw new x(V.INVALID_ARGUMENT,`Field '${T}' is specified in your field mask but missing from your input data.`);bd(f,T)||f.push(T)}l=new Dt(f),d=a.fieldTransforms.filter((g=>l.covers(g.field)))}else l=null,d=a.fieldTransforms;return new Gp(new It(u),l,d)}class Wr extends en{_toFieldTransform(t){if(t.Lu!==2)throw t.Lu===1?t.Wu(`${this._methodName}() can only appear at the top level of your update data`):t.Wu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return t.fieldMask.push(t.path),null}isEqual(t){return t instanceof Wr}}function Rd(r,t,e){return new Ei({Lu:3,zu:t.settings.zu,methodName:r._methodName,Qu:e},t.databaseId,t.serializer,t.ignoreUndefinedProperties)}class Ra extends en{_toFieldTransform(t){return new Gr(t.path,new Dn)}isEqual(t){return t instanceof Ra}}class Va extends en{constructor(t,e){super(t),this.Hu=e}_toFieldTransform(t){const e=Rd(this,t,!0),n=this.Hu.map((i=>rn(i,e))),s=new $e(n);return new Gr(t.path,s)}isEqual(t){return t instanceof Va&&ei(this.Hu,t.Hu)}}class Pa extends en{constructor(t,e){super(t),this.Hu=e}_toFieldTransform(t){const e=Rd(this,t,!0),n=this.Hu.map((i=>rn(i,e))),s=new Qe(n);return new Gr(t.path,s)}isEqual(t){return t instanceof Pa&&ei(this.Hu,t.Hu)}}class Sa extends en{constructor(t,e){super(t),this.Ju=e}_toFieldTransform(t){const e=new kn(t.serializer,ah(t.serializer,this.Ju));return new Gr(t.path,e)}isEqual(t){return t instanceof Sa&&this.Ju===t.Ju}}function ba(r,t,e,n){const s=r.ju(1,t,e);xa("Data must be an object, but it was:",s,n);const i=[],a=It.empty();Ve(n,((l,d)=>{const f=Da(t,l,e);d=kt(d);const g=s.Uu(f);if(d instanceof Wr)i.push(f);else{const T=rn(d,g);T!=null&&(i.push(f),a.set(f,T))}}));const u=new Dt(i);return new vd(a,u,s.fieldTransforms)}function Ca(r,t,e,n,s,i){const a=r.ju(1,t,e),u=[Do(t,n,e)],l=[s];if(i.length%2!=0)throw new x(V.INVALID_ARGUMENT,`Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let T=0;T<i.length;T+=2)u.push(Do(t,i[T])),l.push(i[T+1]);const d=[],f=It.empty();for(let T=u.length-1;T>=0;--T)if(!bd(d,u[T])){const P=u[T];let C=l[T];C=kt(C);const k=a.Uu(P);if(C instanceof Wr)d.push(P);else{const D=rn(C,k);D!=null&&(d.push(P),f.set(P,D))}}const g=new Dt(d);return new vd(f,g,a.fieldTransforms)}function Vd(r,t,e,n=!1){return rn(e,r.ju(n?4:3,t))}function rn(r,t){if(Sd(r=kt(r)))return xa("Unsupported field value:",t,r),Pd(r,t);if(r instanceof en)return(function(n,s){if(!Ad(s.Lu))throw s.Wu(`${n._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Wu(`${n._methodName}() is not currently supported inside arrays`);const i=n._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(r,t),null;if(r===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),r instanceof Array){if(t.settings.Qu&&t.Lu!==4)throw t.Wu("Nested arrays are not supported");return(function(n,s){const i=[];let a=0;for(const u of n){let l=rn(u,s.Ku(a));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),a++}return{arrayValue:{values:i}}})(r,t)}return(function(n,s){if((n=kt(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return ah(s.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const i=at.fromDate(n);return{timestampValue:Nn(s.serializer,i)}}if(n instanceof at){const i=new at(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:Nn(s.serializer,i)}}if(n instanceof va)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof Je)return{bytesValue:yh(s.serializer,n._byteString)};if(n instanceof _t){const i=s.databaseId,a=n.firestore._databaseId;if(!a.isEqual(i))throw s.Wu(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Xo(n.firestore._databaseId||s.databaseId,n._key.path)}}if(n instanceof Aa)return(function(a,u){return{mapValue:{fields:{[qo]:{stringValue:Bo},[bn]:{arrayValue:{values:a.toArray().map((d=>{if(typeof d!="number")throw u.Wu("VectorValues must only contain numeric values.");return Ko(u.serializer,d)}))}}}}}})(n,s);throw s.Wu(`Unsupported field value: ${Ti(n)}`)})(r,t)}function Pd(r,t){const e={};return Ml(r)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):Ve(r,((n,s)=>{const i=rn(s,t.qu(n));i!=null&&(e[n]=i)})),{mapValue:{fields:e}}}function Sd(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof at||r instanceof va||r instanceof Je||r instanceof _t||r instanceof en||r instanceof Aa)}function xa(r,t,e){if(!Sd(e)||!(function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)})(e)){const n=Ti(e);throw n==="an object"?t.Wu(r+" a custom object"):t.Wu(r+" "+n)}}function Do(r,t,e){if((t=kt(t))instanceof $n)return t._internalPath;if(typeof t=="string")return Da(r,t);throw ti("Field path arguments must be of type string or ",r,!1,void 0,e)}const $p=new RegExp("[~\\*/\\[\\]]");function Da(r,t,e){if(t.search($p)>=0)throw ti(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,e);try{return new $n(...t.split("."))._internalPath}catch{throw ti(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,e)}}function ti(r,t,e,n,s){const i=n&&!n.isEmpty(),a=s!==void 0;let u=`Function ${t}() called with invalid data`;e&&(u+=" (via `toFirestore()`)"),u+=". ";let l="";return(i||a)&&(l+=" (found",i&&(l+=` in field ${n}`),a&&(l+=` in document ${s}`),l+=")"),new x(V.INVALID_ARGUMENT,u+r+l)}function bd(r,t){return r.some((e=>e.isEqual(t)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lr{constructor(t,e,n,s,i){this._firestore=t,this._userDataWriter=e,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new _t(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const t=new Qp(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}get(t){if(this._document){const e=this._document.data.field(vi("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}}class Qp extends Lr{data(){return super.data()}}function vi(r,t){return typeof t=="string"?Da(r,t):t instanceof $n?t._internalPath:t._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cd(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new x(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class ka{}class Ai extends ka{}function m_(r,t,...e){let n=[];t instanceof ka&&n.push(t),n=n.concat(e),(function(i){const a=i.filter((l=>l instanceof Na)).length,u=i.filter((l=>l instanceof Ri)).length;if(a>1||a>0&&u>0)throw new x(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(const s of n)r=s._apply(r);return r}class Ri extends Ai{constructor(t,e,n){super(),this._field=t,this._op=e,this._value=n,this.type="where"}static _create(t,e,n){return new Ri(t,e,n)}_apply(t){const e=this._parse(t);return xd(t._query,e),new Qt(t.firestore,t.converter,yo(t._query,e))}_parse(t){const e=nn(t.firestore);return(function(i,a,u,l,d,f,g){let T;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new x(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){ul(g,f);const C=[];for(const k of g)C.push(al(l,i,k));T={arrayValue:{values:C}}}else T=al(l,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||ul(g,f),T=Vd(u,a,g,f==="in"||f==="not-in");return K.create(d,f,T)})(t._query,"where",e,t.firestore._databaseId,this._field,this._op,this._value)}}function g_(r,t,e){const n=t,s=vi("where",r);return Ri._create(s,n,e)}class Na extends ka{constructor(t,e){super(),this.type=t,this._queryConstraints=e}static _create(t,e){return new Na(t,e)}_parse(t){const e=this._queryConstraints.map((n=>n._parse(t))).filter((n=>n.getFilters().length>0));return e.length===1?e[0]:X.create(e,this._getOperator())}_apply(t){const e=this._parse(t);return e.getFilters().length===0?t:((function(s,i){let a=s;const u=i.getFlattenedFilters();for(const l of u)xd(a,l),a=yo(a,l)})(t._query,e),new Qt(t.firestore,t.converter,yo(t._query,e)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Ma extends Ai{constructor(t,e){super(),this._field=t,this._direction=e,this.type="orderBy"}static _create(t,e){return new Ma(t,e)}_apply(t){const e=(function(s,i,a){if(s.startAt!==null)throw new x(V.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new x(V.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new kr(i,a)})(t._query,this._field,this._direction);return new Qt(t.firestore,t.converter,(function(s,i){const a=s.explicitOrderBy.concat([i]);return new Ze(s.path,s.collectionGroup,a,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)})(t._query,e))}}function p_(r,t="asc"){const e=t,n=vi("orderBy",r);return Ma._create(n,e)}class Fa extends Ai{constructor(t,e,n){super(),this.type=t,this._limit=e,this._limitType=n}static _create(t,e,n){return new Fa(t,e,n)}_apply(t){return new Qt(t.firestore,t.converter,Gs(t._query,this._limit,this._limitType))}}function __(r){return Lp("limit",r),Fa._create("limit",r,"F")}class Oa extends Ai{constructor(t,e,n){super(),this.type=t,this._docOrFields=e,this._inclusive=n}static _create(t,e,n){return new Oa(t,e,n)}_apply(t){const e=Wp(t,this.type,this._docOrFields,this._inclusive);return new Qt(t.firestore,t.converter,(function(s,i){return new Ze(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,i,s.endAt)})(t._query,e))}}function y_(...r){return Oa._create("startAfter",r,!1)}function Wp(r,t,e,n){if(e[0]=kt(e[0]),e[0]instanceof Lr)return(function(i,a,u,l,d){if(!l)throw new x(V.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${u}().`);const f=[];for(const g of In(i))if(g.field.isKeyField())f.push(Ge(a,l.key));else{const T=l.data.field(g.field);if(oi(T))throw new x(V.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+g.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(T===null){const P=g.field.canonicalString();throw new x(V.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${P}' (used as the orderBy) does not exist.`)}f.push(T)}return new Ee(f,d)})(r._query,r.firestore._databaseId,t,e[0]._document,n);{const s=nn(r.firestore);return(function(a,u,l,d,f,g){const T=a.explicitOrderBy;if(f.length>T.length)throw new x(V.INVALID_ARGUMENT,`Too many arguments provided to ${d}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const P=[];for(let C=0;C<f.length;C++){const k=f[C];if(T[C].field.isKeyField()){if(typeof k!="string")throw new x(V.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${d}(), but got a ${typeof k}`);if(!zo(a)&&k.indexOf("/")!==-1)throw new x(V.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${d}() must be a plain document ID, but '${k}' contains a slash.`);const D=a.path.child(W.fromString(k));if(!M.isDocumentKey(D))throw new x(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${d}() must result in a valid document path, but '${D}' is not because it contains an odd number of segments.`);const j=new M(D);P.push(Ge(u,j))}else{const D=Vd(l,d,k);P.push(D)}}return new Ee(P,g)})(r._query,r.firestore._databaseId,s,t,e,n)}}function al(r,t,e){if(typeof(e=kt(e))=="string"){if(e==="")throw new x(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!zo(t)&&e.indexOf("/")!==-1)throw new x(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${e}' contains a '/' character.`);const n=t.path.child(W.fromString(e));if(!M.isDocumentKey(n))throw new x(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return Ge(r,new M(n))}if(e instanceof _t)return Ge(r,e._key);throw new x(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ti(e)}.`)}function ul(r,t){if(!Array.isArray(r)||r.length===0)throw new x(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${t.toString()}' filters.`)}function xd(r,t){const e=(function(s,i){for(const a of s)for(const u of a.getFlattenedFilters())if(i.indexOf(u.op)>=0)return u.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(t.op));if(e!==null)throw e===t.op?new x(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${t.op.toString()}' filter.`):new x(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${t.op.toString()}' filters with '${e.toString()}' filters.`)}class Dd{convertValue(t,e="none"){switch(Te(t)){case 0:return null;case 1:return t.booleanValue;case 2:return rt(t.integerValue||t.doubleValue);case 3:return this.convertTimestamp(t.timestampValue);case 4:return this.convertServerTimestamp(t,e);case 5:return t.stringValue;case 6:return this.convertBytes(ne(t.bytesValue));case 7:return this.convertReference(t.referenceValue);case 8:return this.convertGeoPoint(t.geoPointValue);case 9:return this.convertArray(t.arrayValue,e);case 11:return this.convertObject(t.mapValue,e);case 10:return this.convertVectorValue(t.mapValue);default:throw F()}}convertObject(t,e){return this.convertObjectMap(t.fields,e)}convertObjectMap(t,e="none"){const n={};return Ve(t,((s,i)=>{n[s]=this.convertValue(i,e)})),n}convertVectorValue(t){var e,n,s;const i=(s=(n=(e=t.fields)===null||e===void 0?void 0:e[bn].arrayValue)===null||n===void 0?void 0:n.values)===null||s===void 0?void 0:s.map((a=>rt(a.doubleValue)));return new Aa(i)}convertGeoPoint(t){return new va(rt(t.latitude),rt(t.longitude))}convertArray(t,e){return(t.values||[]).map((n=>this.convertValue(n,e)))}convertServerTimestamp(t,e){switch(e){case"previous":const n=ai(t);return n==null?null:this.convertValue(n,e);case"estimate":return this.convertTimestamp(Cr(t));default:return null}}convertTimestamp(t){const e=ee(t);return new at(e.seconds,e.nanos)}convertDocumentKey(t,e){const n=W.fromString(t);L(Ph(n));const s=new ze(n.get(1),n.get(3)),i=new M(n.popFirst(5));return s.isEqual(e)||ct(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${e.projectId}/${e.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vi(r,t,e){let n;return n=r?e&&(e.merge||e.mergeFields)?r.toFirestore(t,e):r.toFirestore(t):t,n}class Hp extends Dd{constructor(t){super(),this.firestore=t}convertBytes(t){return new Je(t)}convertReference(t){const e=this.convertDocumentKey(t,this.firestore._databaseId);return new _t(this.firestore,null,e)}}function Yp(){return new Bp("count")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tn{constructor(t,e){this.hasPendingWrites=t,this.fromCache=e}isEqual(t){return this.hasPendingWrites===t.hasPendingWrites&&this.fromCache===t.fromCache}}class La extends Lr{constructor(t,e,n,s,i,a){super(t,e,n,s,a),this._firestore=t,this._firestoreImpl=t,this.metadata=i}exists(){return super.exists()}data(t={}){if(this._document){if(this._converter){const e=new ks(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(e,t)}return this._userDataWriter.convertValue(this._document.data.value,t.serverTimestamps)}}get(t,e={}){if(this._document){const n=this._document.data.field(vi("DocumentSnapshot.get",t));if(n!==null)return this._userDataWriter.convertValue(n,e.serverTimestamps)}}}class ks extends La{data(t={}){return super.data(t)}}class kd{constructor(t,e,n,s){this._firestore=t,this._userDataWriter=e,this._snapshot=s,this.metadata=new Tn(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){const t=[];return this.forEach((e=>t.push(e))),t}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(t,e){this._snapshot.docs.forEach((n=>{t.call(e,new ks(this._firestore,this._userDataWriter,n.key,n,new Tn(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(t={}){const e=!!t.includeMetadataChanges;if(e&&this._snapshot.excludesMetadataChanges)throw new x(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===e||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map((u=>{const l=new ks(s._firestore,s._userDataWriter,u.doc.key,u.doc,new Tn(s._snapshot.mutatedKeys.has(u.doc.key),s._snapshot.fromCache),s.query.converter);return u.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((u=>i||u.type!==3)).map((u=>{const l=new ks(s._firestore,s._userDataWriter,u.doc.key,u.doc,new Tn(s._snapshot.mutatedKeys.has(u.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,f=-1;return u.type!==0&&(d=a.indexOf(u.doc.key),a=a.delete(u.doc.key)),u.type!==1&&(a=a.add(u.doc),f=a.indexOf(u.doc.key)),{type:Xp(u.type),doc:l,oldIndex:d,newIndex:f}}))}})(this,e),this._cachedChangesIncludeMetadataChanges=e),this._cachedChanges}}function Xp(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return F()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function T_(r){r=lt(r,_t);const t=lt(r.firestore,Ct);return Td(Wt(t),r._key).then((e=>Ua(t,r,e)))}class Hr extends Dd{constructor(t){super(),this.firestore=t}convertBytes(t){return new Je(t)}convertReference(t){const e=this.convertDocumentKey(t,this.firestore._databaseId);return new _t(this.firestore,null,e)}}function I_(r){r=lt(r,_t);const t=lt(r.firestore,Ct);return Td(Wt(t),r._key,{source:"server"}).then((e=>Ua(t,r,e)))}function E_(r){r=lt(r,Qt);const t=lt(r.firestore,Ct),e=Wt(t),n=new Hr(t);return Cd(r._query),Mp(e,r._query).then((s=>new kd(t,n,r,s)))}function w_(r,t,e){r=lt(r,_t);const n=lt(r.firestore,Ct),s=Vi(r.converter,t,e);return Yr(n,[wi(nn(n),"setDoc",r._key,s,r.converter!==null,e).toMutation(r._key,it.none())])}function v_(r,t,e,...n){r=lt(r,_t);const s=lt(r.firestore,Ct),i=nn(s);let a;return a=typeof(t=kt(t))=="string"||t instanceof $n?Ca(i,"updateDoc",r._key,t,e,n):ba(i,"updateDoc",r._key,t),Yr(s,[a.toMutation(r._key,it.exists(!0))])}function A_(r){return Yr(lt(r.firestore,Ct),[new Bn(r._key,it.none())])}function R_(r,t){const e=lt(r.firestore,Ct),n=Up(r),s=Vi(r.converter,t);return Yr(e,[wi(nn(r.firestore),"addDoc",n._key,s,r.converter!==null,{}).toMutation(n._key,it.exists(!1))]).then((()=>n))}function V_(r,...t){var e,n,s;r=kt(r);let i={includeMetadataChanges:!1,source:"default"},a=0;typeof t[a]!="object"||ol(t[a])||(i=t[a],a++);const u={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(ol(t[a])){const g=t[a];t[a]=(e=g.next)===null||e===void 0?void 0:e.bind(g),t[a+1]=(n=g.error)===null||n===void 0?void 0:n.bind(g),t[a+2]=(s=g.complete)===null||s===void 0?void 0:s.bind(g)}let l,d,f;if(r instanceof _t)d=lt(r.firestore,Ct),f=jr(r._key.path),l={next:g=>{t[a]&&t[a](Ua(d,r,g))},error:t[a+1],complete:t[a+2]};else{const g=lt(r,Qt);d=lt(g.firestore,Ct),f=g._query;const T=new Hr(d);l={next:P=>{t[a]&&t[a](new kd(d,T,g,P))},error:t[a+1],complete:t[a+2]},Cd(r._query)}return(function(T,P,C,k){const D=new wa(k),j=new pa(P,D,C);return T.asyncQueue.enqueueAndForget((async()=>fa(await Zs(T),j))),()=>{D.su(),T.asyncQueue.enqueueAndForget((async()=>ma(await Zs(T),j)))}})(Wt(d),f,u,l)}function Yr(r,t){return(function(n,s){const i=new Ut;return n.asyncQueue.enqueueAndForget((async()=>fp(await Dp(n),s,i))),i.promise})(Wt(r),t)}function Ua(r,t,e){const n=e.docs.get(t._key),s=new Hr(r);return new La(r,s,t._key,n,new Tn(e.hasPendingWrites,e.fromCache),t.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P_(r){return Jp(r,{count:Yp()})}function Jp(r,t){const e=lt(r.firestore,Ct),n=Wt(e),s=lm(t,((i,a)=>new Mm(a,i.aggregateType,i._internalFieldPath)));return Fp(n,r._query,s).then((i=>(function(u,l,d){const f=new Hr(u);return new jp(l,f,d)})(e,r,i)))}class Zp{constructor(t){let e;this.kind="persistent",t?.tabManager?(t.tabManager._initialize(t),e=t.tabManager):(e=n_(),e._initialize(t)),this._onlineComponentProvider=e._onlineComponentProvider,this._offlineComponentProvider=e._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function S_(r){return new Zp(r)}class t_{constructor(t){this.forceOwnership=t,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(t){this._onlineComponentProvider=Or.provider,this._offlineComponentProvider={build:e=>new md(e,t?.cacheSizeBytes,this.forceOwnership)}}}class e_{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(t){this._onlineComponentProvider=Or.provider,this._offlineComponentProvider={build:e=>new Sp(e,t?.cacheSizeBytes)}}}function n_(r){return new t_(void 0)}function b_(){return new e_}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const r_={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s_{constructor(t,e){this._firestore=t,this._commitHandler=e,this._mutations=[],this._committed=!1,this._dataReader=nn(t)}set(t,e,n){this._verifyNotCommitted();const s=ge(t,this._firestore),i=Vi(s.converter,e,n),a=wi(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,it.none())),this}update(t,e,n,...s){this._verifyNotCommitted();const i=ge(t,this._firestore);let a;return a=typeof(e=kt(e))=="string"||e instanceof $n?Ca(this._dataReader,"WriteBatch.update",i._key,e,n,s):ba(this._dataReader,"WriteBatch.update",i._key,e),this._mutations.push(a.toMutation(i._key,it.exists(!0))),this}delete(t){this._verifyNotCommitted();const e=ge(t,this._firestore);return this._mutations=this._mutations.concat(new Bn(e._key,it.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new x(V.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function ge(r,t){if((r=kt(r)).firestore!==t)throw new x(V.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i_{constructor(t,e){this._firestore=t,this._transaction=e,this._dataReader=nn(t)}get(t){const e=ge(t,this._firestore),n=new Hp(this._firestore);return this._transaction.lookup([e._key]).then((s=>{if(!s||s.length!==1)return F();const i=s[0];if(i.isFoundDocument())return new Lr(this._firestore,n,i.key,i,e.converter);if(i.isNoDocument())return new Lr(this._firestore,n,e._key,null,e.converter);throw F()}))}set(t,e,n){const s=ge(t,this._firestore),i=Vi(s.converter,e,n),a=wi(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,n);return this._transaction.set(s._key,a),this}update(t,e,n,...s){const i=ge(t,this._firestore);let a;return a=typeof(e=kt(e))=="string"||e instanceof $n?Ca(this._dataReader,"Transaction.update",i._key,e,n,s):ba(this._dataReader,"Transaction.update",i._key,e),this._transaction.update(i._key,a),this}delete(t){const e=ge(t,this._firestore);return this._transaction.delete(e._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o_ extends i_{constructor(t,e){super(t,e),this._firestore=t}get(t){const e=ge(t,this._firestore),n=new Hr(this._firestore);return super.get(t).then((s=>new La(this._firestore,n,e._key,s._document,new Tn(!1,!1),e.converter)))}}function C_(r,t,e){r=lt(r,Ct);const n=Object.assign(Object.assign({},r_),e);return(function(i){if(i.maxAttempts<1)throw new x(V.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n),(function(i,a,u){const l=new Ut;return i.asyncQueue.enqueueAndForget((async()=>{const d=await yd(i);new Cp(i.asyncQueue,d,u,a,l).Iu()})),l.promise})(Wt(r),(s=>t(new o_(r,s))),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x_(){return new Wr("deleteField")}function D_(){return new Ra("serverTimestamp")}function k_(...r){return new Va("arrayUnion",r)}function N_(...r){return new Pa("arrayRemove",r)}function M_(r){return new Sa("increment",r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F_(r){return Wt(r=lt(r,Ct)),new s_(r,(t=>Yr(r,t)))}(function(t,e=!0){(function(s){Un=s})(Af),_f(new yf("firestore",((n,{instanceIdentifier:s,options:i})=>{const a=n.getProvider("app").getImmediate(),u=new Ct(new Pf(n.getProvider("auth-internal")),new Cf(a,n.getProvider("app-check-internal")),(function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new x(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ze(d.options.projectId,f)})(a,s),a);return i=Object.assign({useFetchStreams:e},i),u._setSettings(i),u}),"PUBLIC").setMultipleInstances(!0)),qu(ju,zu,t),qu(ju,zu,"esm2017")})();export{Aa as $,b_ as A,Je as B,f_ as C,d_ as D,Dd as E,Bp as F,jp as G,ye as H,_t as I,La as J,$n as K,en as L,Ct as M,x as N,va as O,Na as P,Qt as Q,Ai as R,ks as S,at as T,Ri as U,Fa as V,Ma as W,kd as X,Oa as Y,Tn as Z,o_ as _,E_ as a,s_ as a0,yl as a1,ht as a2,ze as a3,M as a4,Rf as a5,ot as a6,lt as a7,wn as a8,Op as a9,Yp as aa,Wt as ab,Yr as ac,Jp as ad,n_ as ae,F_ as b,l_ as c,Up as d,V_ as e,I_ as f,T_ as g,D_ as h,y_ as i,A_ as j,M_ as k,__ as l,k_ as m,N_ as n,p_ as o,x_ as p,m_ as q,C_ as r,w_ as s,R_ as t,v_ as u,P_ as v,g_ as w,c_ as x,h_ as y,S_ as z};
