import { createRequire as __ogCreateRequire } from "node:module";
const require = __ogCreateRequire(import.meta.url);
var QT=Object.create;var gh=Object.defineProperty;var ek=Object.getOwnPropertyDescriptor;var tk=Object.getOwnPropertyNames;var rk=Object.getPrototypeOf,nk=Object.prototype.hasOwnProperty;var qe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var ak=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of tk(t))!nk.call(e,a)&&a!==r&&gh(e,a,{get:()=>t[a],
enumerable:!(n=ek(t,a))||n.enumerable});return e};var ae=(e,t,r)=>(r=e!=null?QT(rk(e)):{},ak(t||!e||!e.__esModule?gh(r,"default",{value:e,enumerable:!0}):r,e));var qn=qe(ee=>{"use strict";var ik=ee&&ee.__spreadArray||function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,
i;n<a;n++)(i||!(n in t))&&(i||(i=Array.prototype.slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.
call(t))};Object.defineProperty(ee,"__esModule",{value:!0});ee.dual=ee.getEndomorphismMonoid=ee.SK=ee.hole=ee.constVoid=
ee.constUndefined=ee.constNull=ee.constFalse=ee.constTrue=ee.unsafeCoerce=ee.apply=ee.getRing=ee.getSemiring=ee.getMonoid=
ee.getSemigroup=ee.getBooleanAlgebra=void 0;ee.identity=tu;ee.constant=Vi;ee.flip=pk;ee.flow=yh;ee.tuple=fk;ee.increment=
hk;ee.decrement=mk;ee.absurd=vh;ee.tupled=gk;ee.untupled=yk;ee.pipe=vk;ee.not=wk;var ok=function(e){return function(){return{
meet:function(t,r){return function(n){return e.meet(t(n),r(n))}},join:function(t,r){return function(n){return e.join(t(n),
r(n))}},zero:function(){return e.zero},one:function(){return e.one},implies:function(t,r){return function(n){return e.implies(
t(n),r(n))}},not:function(t){return function(r){return e.not(t(r))}}}}};ee.getBooleanAlgebra=ok;var sk=function(e){return function(){
return{concat:function(t,r){return function(n){return e.concat(t(n),r(n))}}}}};ee.getSemigroup=sk;var lk=function(e){var t=(0,ee.
getSemigroup)(e);return function(){return{concat:t().concat,empty:function(){return e.empty}}}};ee.getMonoid=lk;var ck=function(e){
return{add:function(t,r){return function(n){return e.add(t(n),r(n))}},zero:function(){return e.zero},mul:function(t,r){return function(n){
return e.mul(t(n),r(n))}},one:function(){return e.one}}};ee.getSemiring=ck;var uk=function(e){var t=(0,ee.getSemiring)(e);
return{add:t.add,mul:t.mul,one:t.one,zero:t.zero,sub:function(r,n){return function(a){return e.sub(r(a),n(a))}}}};ee.getRing=
uk;var dk=function(e){return function(t){return t(e)}};ee.apply=dk;function tu(e){return e}ee.unsafeCoerce=tu;function Vi(e){
return function(){return e}}ee.constTrue=Vi(!0);ee.constFalse=Vi(!1);ee.constNull=Vi(null);ee.constUndefined=Vi(void 0);
ee.constVoid=ee.constUndefined;function pk(e){return function(){for(var t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];
return t.length>1?e(t[1],t[0]):function(n){return e(n)(t[0])}}}function yh(e,t,r,n,a,i,o,s,l){switch(arguments.length){case 1:
return e;case 2:return function(){return t(e.apply(this,arguments))};case 3:return function(){return r(t(e.apply(this,arguments)))};case 4:
return function(){return n(r(t(e.apply(this,arguments))))};case 5:return function(){return a(n(r(t(e.apply(this,arguments)))))};case 6:
return function(){return i(a(n(r(t(e.apply(this,arguments))))))};case 7:return function(){return o(i(a(n(r(t(e.apply(this,
arguments)))))))};case 8:return function(){return s(o(i(a(n(r(t(e.apply(this,arguments))))))))};case 9:return function(){
return l(s(o(i(a(n(r(t(e.apply(this,arguments)))))))))}}}function fk(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];
return e}function hk(e){return e+1}function mk(e){return e-1}function vh(e){throw new Error("Called `absurd` function wh\
ich should be uncallable")}function gk(e){return function(t){return e.apply(void 0,t)}}function yk(e){return function(){
for(var t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return e(t)}}function vk(e,t,r,n,a,i,o,s,l){switch(arguments.length){case 1:
return e;case 2:return t(e);case 3:return r(t(e));case 4:return n(r(t(e)));case 5:return a(n(r(t(e))));case 6:return i(a(
n(r(t(e)))));case 7:return o(i(a(n(r(t(e))))));case 8:return s(o(i(a(n(r(t(e)))))));case 9:return l(s(o(i(a(n(r(t(e))))))));default:{
for(var c=arguments[0],u=1;u<arguments.length;u++)c=arguments[u](c);return c}}}ee.hole=vh;var bk=function(e,t){return t};
ee.SK=bk;function wk(e){return function(t){return!e(t)}}var Tk=function(){return{concat:function(e,t){return yh(e,t)},empty:tu}};
ee.getEndomorphismMonoid=Tk;var kk=function(e,t){var r=typeof e=="number"?function(n){return n.length>=e}:e;return function(){
var n=Array.from(arguments);return r(arguments)?t.apply(this,n):function(a){return t.apply(void 0,ik([a],n,!1))}}};ee.dual=
kk});var zi=qe(Y=>{"use strict";var Sk=Y&&Y.__spreadArray||function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,
i;n<a;n++)(i||!(n in t))&&(i||(i=Array.prototype.slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.
call(t))};Object.defineProperty(Y,"__esModule",{value:!0});Y.flatMapReader=Y.flatMapTask=Y.flatMapIO=Y.flatMapEither=Y.flatMapOption=
Y.flatMapNullable=Y.liftOption=Y.liftNullable=Y.fromReadonlyNonEmptyArray=Y.has=Y.emptyRecord=Y.emptyReadonlyArray=Y.tail=
Y.head=Y.isNonEmpty=Y.singleton=Y.right=Y.left=Y.isRight=Y.isLeft=Y.some=Y.none=Y.isSome=Y.isNone=void 0;var za=qn(),Ek=function(e){
return e._tag==="None"};Y.isNone=Ek;var xk=function(e){return e._tag==="Some"};Y.isSome=xk;Y.none={_tag:"None"};var _k=function(e){
return{_tag:"Some",value:e}};Y.some=_k;var Ak=function(e){return e._tag==="Left"};Y.isLeft=Ak;var $k=function(e){return e.
_tag==="Right"};Y.isRight=$k;var Rk=function(e){return{_tag:"Left",left:e}};Y.left=Rk;var Ik=function(e){return{_tag:"Ri\
ght",right:e}};Y.right=Ik;var Ok=function(e){return[e]};Y.singleton=Ok;var Ck=function(e){return e.length>0};Y.isNonEmpty=
Ck;var Nk=function(e){return e[0]};Y.head=Nk;var Pk=function(e){return e.slice(1)};Y.tail=Pk;Y.emptyReadonlyArray=[];Y.emptyRecord=
{};Y.has=Object.prototype.hasOwnProperty;var Dk=function(e){return Sk([e[0]],e.slice(1),!0)};Y.fromReadonlyNonEmptyArray=
Dk;var Mk=function(e){return function(t,r){return function(){for(var n=[],a=0;a<arguments.length;a++)n[a]=arguments[a];var i=t.
apply(void 0,n);return e.fromEither(i==null?(0,Y.left)(r.apply(void 0,n)):(0,Y.right)(i))}}};Y.liftNullable=Mk;var jk=function(e){
return function(t,r){return function(){for(var n=[],a=0;a<arguments.length;a++)n[a]=arguments[a];var i=t.apply(void 0,n);
return e.fromEither((0,Y.isNone)(i)?(0,Y.left)(r.apply(void 0,n)):(0,Y.right)(i.value))}}};Y.liftOption=jk;var Lk=function(e,t){
return(0,za.dual)(3,function(r,n,a){return t.flatMap(r,(0,Y.liftNullable)(e)(n,a))})};Y.flatMapNullable=Lk;var Uk=function(e,t){
return(0,za.dual)(3,function(r,n,a){return t.flatMap(r,(0,Y.liftOption)(e)(n,a))})};Y.flatMapOption=Uk;var Fk=function(e,t){
return(0,za.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromEither(n(a))})})};Y.flatMapEither=Fk;var Bk=function(e,t){
return(0,za.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromIO(n(a))})})};Y.flatMapIO=Bk;var Wk=function(e,t){
return(0,za.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromTask(n(a))})})};Y.flatMapTask=Wk;var Hk=function(e,t){
return(0,za.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromReader(n(a))})})};Y.flatMapReader=Hk});var au=qe(Wt=>{"use strict";var qk=Wt&&Wt.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),Vk=Wt&&Wt.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),zk=Wt&&
Wt.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&qk(t,e,r);return Vk(t,e),t};Object.defineProperty(Wt,"__esModule",{value:!0});Wt.ap=Gk;Wt.apFirst=
Jk;Wt.apSecond=Zk;Wt.apS=Xk;Wt.getApplySemigroup=Qk;Wt.sequenceT=tS;Wt.sequenceS=nS;var Yk=qn(),Kk=zk(zi());function Gk(e,t){
return function(r){return function(n){return e.ap(e.map(n,function(a){return function(i){return t.ap(a,i)}}),r)}}}function Jk(e){
return function(t){return function(r){return e.ap(e.map(r,function(n){return function(){return n}}),t)}}}function Zk(e){
return function(t){return function(r){return e.ap(e.map(r,function(){return function(n){return n}}),t)}}}function Xk(e){
return function(t,r){return function(n){return e.ap(e.map(n,function(a){return function(i){var o;return Object.assign({},
a,(o={},o[t]=i,o))}}),r)}}}function Qk(e){return function(t){return{concat:function(r,n){return e.ap(e.map(r,function(a){
return function(i){return t.concat(a,i)}}),n)}}}}function nu(e,t,r){return function(n){for(var a=Array(r.length+1),i=0;i<
r.length;i++)a[i]=r[i];return a[r.length]=n,t===0?e.apply(null,a):nu(e,t-1,a)}}var ru={1:function(e){return[e]},2:function(e){
return function(t){return[e,t]}},3:function(e){return function(t){return function(r){return[e,t,r]}}},4:function(e){return function(t){
return function(r){return function(n){return[e,t,r,n]}}}},5:function(e){return function(t){return function(r){return function(n){
return function(a){return[e,t,r,n,a]}}}}}};function eS(e){return Kk.has.call(ru,e)||(ru[e]=nu(Yk.tuple,e-1,[])),ru[e]}function tS(e){
return function(){for(var t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];for(var n=t.length,a=eS(n),i=e.map(t[0],a),o=1;o<
n;o++)i=e.ap(i,t[o]);return i}}function rS(e){var t=e.length;switch(t){case 1:return function(r){var n;return n={},n[e[0]]=
r,n};case 2:return function(r){return function(n){var a;return a={},a[e[0]]=r,a[e[1]]=n,a}};case 3:return function(r){return function(n){
return function(a){var i;return i={},i[e[0]]=r,i[e[1]]=n,i[e[2]]=a,i}}};case 4:return function(r){return function(n){return function(a){
return function(i){var o;return o={},o[e[0]]=r,o[e[1]]=n,o[e[2]]=a,o[e[3]]=i,o}}}};case 5:return function(r){return function(n){
return function(a){return function(i){return function(o){var s;return s={},s[e[0]]=r,s[e[1]]=n,s[e[2]]=a,s[e[3]]=i,s[e[4]]=
o,s}}}}};default:return nu(function(){for(var r=[],n=0;n<arguments.length;n++)r[n]=arguments[n];for(var a={},i=0;i<t;i++)
a[e[i]]=r[i];return a},t-1,[])}}function nS(e){return function(t){for(var r=Object.keys(t),n=r.length,a=rS(r),i=e.map(t[r[0]],
a),o=1;o<n;o++)i=e.ap(i,t[r[o]]);return i}}});var el=qe(vn=>{"use strict";Object.defineProperty(vn,"__esModule",{value:!0});vn.map=bh;vn.flap=iS;vn.bindTo=oS;vn.let=sS;
vn.getFunctorComposition=lS;vn.as=wh;vn.asUnit=cS;var aS=qn();function bh(e,t){return function(r){return function(n){return e.
map(n,function(a){return t.map(a,r)})}}}function iS(e){return function(t){return function(r){return e.map(r,function(n){
return n(t)})}}}function oS(e){return function(t){return function(r){return e.map(r,function(n){var a;return a={},a[t]=n,
a})}}}function sS(e){return function(t,r){return function(n){return e.map(n,function(a){var i;return Object.assign({},a,
(i={},i[t]=r(a),i))})}}}function lS(e,t){var r=bh(e,t);return{map:function(n,a){return(0,aS.pipe)(n,r(a))}}}function wh(e){
return function(t,r){return e.map(t,function(){return r})}}function cS(e){var t=wh(e);return function(r){return t(r,void 0)}}});var kh=qe(tl=>{"use strict";Object.defineProperty(tl,"__esModule",{value:!0});tl.getApplicativeMonoid=pS;tl.getApplicativeComposition=
fS;var Th=au(),uS=qn(),dS=el();function pS(e){var t=(0,Th.getApplySemigroup)(e);return function(r){return{concat:t(r).concat,
empty:e.of(r.empty)}}}function fS(e,t){var r=(0,dS.getFunctorComposition)(e,t).map,n=(0,Th.ap)(e,t);return{map:r,of:function(a){
return e.of(t.of(a))},ap:function(a,i){return(0,uS.pipe)(a,n(i))}}}});var iu=qe(Yi=>{"use strict";Object.defineProperty(Yi,"__esModule",{value:!0});Yi.chainFirst=hS;Yi.tap=Sh;Yi.bind=mS;function hS(e){
var t=Sh(e);return function(r){return function(n){return t(n,r)}}}function Sh(e){return function(t,r){return e.chain(t,function(n){
return e.map(r(n),function(){return n})})}}function mS(e){return function(t,r){return function(n){return e.chain(n,function(a){
return e.map(r(a),function(i){var o;return Object.assign({},a,(o={},o[t]=i,o))})})}}}});var Eh=qe(rl=>{"use strict";Object.defineProperty(rl,"__esModule",{value:!0});rl.tailRec=void 0;var gS=function(e,t){for(var r=t(
e);r._tag==="Left";)r=t(r.left);return r.right};rl.tailRec=gS});var Rh=qe(_t=>{"use strict";var yS=_t&&_t.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),vS=_t&&_t.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),bS=_t&&
_t.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&yS(t,e,r);return vS(t,e),t};Object.defineProperty(_t,"__esModule",{value:!0});_t.fromOption=_h;
_t.fromPredicate=TS;_t.fromOptionK=Ah;_t.chainOptionK=kS;_t.fromEitherK=ou;_t.chainEitherK=SS;_t.chainFirstEitherK=ES;_t.
filterOrElse=xS;_t.tapEither=$h;var wS=iu(),xh=qn(),fa=bS(zi());function _h(e){return function(t){return function(r){return e.
fromEither(fa.isNone(r)?fa.left(t()):fa.right(r.value))}}}function TS(e){return function(t,r){return function(n){return e.
fromEither(t(n)?fa.right(n):fa.left(r(n)))}}}function Ah(e){var t=_h(e);return function(r){var n=t(r);return function(a){
return(0,xh.flow)(a,n)}}}function kS(e,t){var r=Ah(e);return function(n){var a=r(n);return function(i){return function(o){
return t.chain(o,a(i))}}}}function ou(e){return function(t){return(0,xh.flow)(t,e.fromEither)}}function SS(e,t){var r=ou(
e);return function(n){return function(a){return t.chain(a,r(n))}}}function ES(e,t){var r=$h(e,t);return function(n){return function(a){
return r(a,n)}}}function xS(e,t){return function(r,n){return function(a){return t.chain(a,function(i){return e.fromEither(
r(i)?fa.right(i):fa.left(n(i)))})}}}function $h(e,t){var r=ou(e),n=(0,wS.tap)(t);return function(a,i){return n(a,r(i))}}});var Ih=qe(Se=>{"use strict";Object.defineProperty(Se,"__esModule",{value:!0});Se.right=Se.left=Se.flap=Se.Functor=Se.Bifunctor=
Se.URI=Se.bimap=Se.mapLeft=Se.map=Se.separated=void 0;var su=qn(),_S=el(),AS=function(e,t){return{left:e,right:t}};Se.separated=
AS;var $S=function(e,t){return(0,su.pipe)(e,(0,Se.map)(t))},RS=function(e,t){return(0,su.pipe)(e,(0,Se.mapLeft)(t))},IS=function(e,t,r){
return(0,su.pipe)(e,(0,Se.bimap)(t,r))},OS=function(e){return function(t){return(0,Se.separated)((0,Se.left)(t),e((0,Se.
right)(t)))}};Se.map=OS;var CS=function(e){return function(t){return(0,Se.separated)(e((0,Se.left)(t)),(0,Se.right)(t))}};
Se.mapLeft=CS;var NS=function(e,t){return function(r){return(0,Se.separated)(e((0,Se.left)(r)),t((0,Se.right)(r)))}};Se.
bimap=NS;Se.URI="Separated";Se.Bifunctor={URI:Se.URI,mapLeft:RS,bimap:IS};Se.Functor={URI:Se.URI,map:$S};Se.flap=(0,_S.flap)(
Se.Functor);var PS=function(e){return e.left};Se.left=PS;var DS=function(e){return e.right};Se.right=DS});var Ch=qe(zr=>{"use strict";var MS=zr&&zr.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),jS=zr&&zr.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),LS=zr&&
zr.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&MS(t,e,r);return jS(t,e),t};Object.defineProperty(zr,"__esModule",{value:!0});zr.wiltDefault=US;
zr.witherDefault=FS;zr.filterE=BS;var Oh=LS(zi());function US(e,t){return function(r){var n=e.traverse(r);return function(a,i){
return r.map(n(a,i),t.separate)}}}function FS(e,t){return function(r){var n=e.traverse(r);return function(a,i){return r.
map(n(a,i),t.compact)}}}function BS(e){return function(t){var r=e.wither(t);return function(n){return function(a){return r(
a,function(i){return t.map(n(i),function(o){return o?Oh.some(i):Oh.none})})}}}}});var Fh=qe(m=>{"use strict";var WS=m&&m.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),HS=m&&m.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),Ph=m&&
m.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&WS(t,e,r);return HS(t,e),t};Object.defineProperty(m,"__esModule",{value:!0});m.match=m.foldW=m.
matchW=m.isRight=m.isLeft=m.fromOption=m.fromPredicate=m.FromEither=m.MonadThrow=m.throwError=m.ChainRec=m.Extend=m.extend=
m.Alt=m.alt=m.altW=m.Bifunctor=m.mapLeft=m.bimap=m.Traversable=m.sequence=m.traverse=m.Foldable=m.reduceRight=m.foldMap=
m.reduce=m.Monad=m.Chain=m.Applicative=m.Apply=m.ap=m.apW=m.Pointed=m.of=m.asUnit=m.as=m.Functor=m.map=m.getAltValidation=
m.getApplicativeValidation=m.getWitherable=m.getFilterable=m.getCompactable=m.getSemigroup=m.getEq=m.getShow=m.URI=m.flatMap=
m.right=m.left=void 0;m.either=m.stringifyJSON=m.chainFirstW=m.chainFirst=m.chain=m.chainW=m.sequenceArray=m.traverseArray=
m.traverseArrayWithIndex=m.traverseReadonlyArrayWithIndex=m.traverseReadonlyNonEmptyArrayWithIndex=m.ApT=m.apSW=m.apS=m.
bindW=m.bind=m.let=m.bindTo=m.Do=m.exists=m.toUnion=m.chainNullableK=m.fromNullableK=m.tryCatchK=m.tryCatch=m.fromNullable=
m.orElse=m.orElseW=m.swap=m.filterOrElseW=m.filterOrElse=m.flatMapOption=m.flatMapNullable=m.liftOption=m.liftNullable=m.
chainOptionKW=m.chainOptionK=m.fromOptionK=m.duplicate=m.flatten=m.flattenW=m.tap=m.apSecondW=m.apSecond=m.apFirstW=m.apFirst=
m.flap=m.getOrElse=m.getOrElseW=m.fold=void 0;m.getValidationMonoid=m.getValidationSemigroup=m.getApplyMonoid=m.getApplySemigroup=
void 0;m.toError=bE;m.elem=Uh;m.parseJSON=xE;m.getValidation=RE;var Dh=kh(),Ki=au(),Mh=Ph(iu()),qS=Eh(),Gi=Rh(),dt=qn(),
Ji=el(),Nr=Ph(zi()),bn=Ih(),Nh=Ch();m.left=Nr.left;m.right=Nr.right;m.flatMap=(0,dt.dual)(2,function(e,t){return(0,m.isLeft)(
e)?e:t(e.right)});var Nt=function(e,t){return(0,dt.pipe)(e,(0,m.map)(t))},ha=function(e,t){return(0,dt.pipe)(e,(0,m.ap)(
t))},Zi=function(e,t,r){return(0,dt.pipe)(e,(0,m.reduce)(t,r))},Xi=function(e){return function(t,r){var n=(0,m.foldMap)(
e);return(0,dt.pipe)(t,n(r))}},Qi=function(e,t,r){return(0,dt.pipe)(e,(0,m.reduceRight)(t,r))},nl=function(e){var t=(0,m.
traverse)(e);return function(r,n){return(0,dt.pipe)(r,t(n))}},lu=function(e,t,r){return(0,dt.pipe)(e,(0,m.bimap)(t,r))},
cu=function(e,t){return(0,dt.pipe)(e,(0,m.mapLeft)(t))},jh=function(e,t){return(0,dt.pipe)(e,(0,m.alt)(t))},uu=function(e,t){
return(0,dt.pipe)(e,(0,m.extend)(t))},du=function(e,t){return(0,qS.tailRec)(t(e),function(r){return(0,m.isLeft)(r)?(0,m.
right)((0,m.left)(r.left)):(0,m.isLeft)(r.right)?(0,m.left)(t(r.right.left)):(0,m.right)((0,m.right)(r.right.right))})};
m.URI="Either";var VS=function(e,t){return{show:function(r){return(0,m.isLeft)(r)?"left(".concat(e.show(r.left),")"):"ri\
ght(".concat(t.show(r.right),")")}}};m.getShow=VS;var zS=function(e,t){return{equals:function(r,n){return r===n||((0,m.isLeft)(
r)?(0,m.isLeft)(n)&&e.equals(r.left,n.left):(0,m.isRight)(n)&&t.equals(r.right,n.right))}}};m.getEq=zS;var YS=function(e){
return{concat:function(t,r){return(0,m.isLeft)(r)?t:(0,m.isLeft)(t)?r:(0,m.right)(e.concat(t.right,r.right))}}};m.getSemigroup=
YS;var KS=function(e){var t=(0,m.left)(e.empty);return{URI:m.URI,_E:void 0,compact:function(r){return(0,m.isLeft)(r)?r:r.
right._tag==="None"?t:(0,m.right)(r.right.value)},separate:function(r){return(0,m.isLeft)(r)?(0,bn.separated)(r,r):(0,m.
isLeft)(r.right)?(0,bn.separated)((0,m.right)(r.right.left),t):(0,bn.separated)(t,(0,m.right)(r.right.right))}}};m.getCompactable=
KS;var GS=function(e){var t=(0,m.left)(e.empty),r=(0,m.getCompactable)(e),n=r.compact,a=r.separate,i=function(s,l){return(0,m.
isLeft)(s)||l(s.right)?s:t},o=function(s,l){return(0,m.isLeft)(s)?(0,bn.separated)(s,s):l(s.right)?(0,bn.separated)(t,(0,m.
right)(s.right)):(0,bn.separated)((0,m.right)(s.right),t)};return{URI:m.URI,_E:void 0,map:Nt,compact:n,separate:a,filter:i,
filterMap:function(s,l){if((0,m.isLeft)(s))return s;var c=l(s.right);return c._tag==="None"?t:(0,m.right)(c.value)},partition:o,
partitionMap:function(s,l){if((0,m.isLeft)(s))return(0,bn.separated)(s,s);var c=l(s.right);return(0,m.isLeft)(c)?(0,bn.separated)(
(0,m.right)(c.left),t):(0,bn.separated)(t,(0,m.right)(c.right))}}};m.getFilterable=GS;var JS=function(e){var t=(0,m.getFilterable)(
e),r=(0,m.getCompactable)(e);return{URI:m.URI,_E:void 0,map:Nt,compact:t.compact,separate:t.separate,filter:t.filter,filterMap:t.
filterMap,partition:t.partition,partitionMap:t.partitionMap,traverse:nl,sequence:m.sequence,reduce:Zi,foldMap:Xi,reduceRight:Qi,
wither:(0,Nh.witherDefault)(m.Traversable,r),wilt:(0,Nh.wiltDefault)(m.Traversable,r)}};m.getWitherable=JS;var ZS=function(e){
return{URI:m.URI,_E:void 0,map:Nt,ap:function(t,r){return(0,m.isLeft)(t)?(0,m.isLeft)(r)?(0,m.left)(e.concat(t.left,r.left)):
t:(0,m.isLeft)(r)?r:(0,m.right)(t.right(r.right))},of:m.of}};m.getApplicativeValidation=ZS;var XS=function(e){return{URI:m.
URI,_E:void 0,map:Nt,alt:function(t,r){if((0,m.isRight)(t))return t;var n=r();return(0,m.isLeft)(n)?(0,m.left)(e.concat(
t.left,n.left)):n}}};m.getAltValidation=XS;var QS=function(e){return function(t){return(0,m.isLeft)(t)?t:(0,m.right)(e(t.
right))}};m.map=QS;m.Functor={URI:m.URI,map:Nt};m.as=(0,dt.dual)(2,(0,Ji.as)(m.Functor));m.asUnit=(0,Ji.asUnit)(m.Functor);
m.of=m.right;m.Pointed={URI:m.URI,of:m.of};var eE=function(e){return function(t){return(0,m.isLeft)(t)?t:(0,m.isLeft)(e)?
e:(0,m.right)(t.right(e.right))}};m.apW=eE;m.ap=m.apW;m.Apply={URI:m.URI,map:Nt,ap:ha};m.Applicative={URI:m.URI,map:Nt,ap:ha,
of:m.of};m.Chain={URI:m.URI,map:Nt,ap:ha,chain:m.flatMap};m.Monad={URI:m.URI,map:Nt,ap:ha,of:m.of,chain:m.flatMap};var tE=function(e,t){
return function(r){return(0,m.isLeft)(r)?e:t(e,r.right)}};m.reduce=tE;var rE=function(e){return function(t){return function(r){
return(0,m.isLeft)(r)?e.empty:t(r.right)}}};m.foldMap=rE;var nE=function(e,t){return function(r){return(0,m.isLeft)(r)?e:
t(r.right,e)}};m.reduceRight=nE;m.Foldable={URI:m.URI,reduce:Zi,foldMap:Xi,reduceRight:Qi};var aE=function(e){return function(t){
return function(r){return(0,m.isLeft)(r)?e.of((0,m.left)(r.left)):e.map(t(r.right),m.right)}}};m.traverse=aE;var iE=function(e){
return function(t){return(0,m.isLeft)(t)?e.of((0,m.left)(t.left)):e.map(t.right,m.right)}};m.sequence=iE;m.Traversable={
URI:m.URI,map:Nt,reduce:Zi,foldMap:Xi,reduceRight:Qi,traverse:nl,sequence:m.sequence};var oE=function(e,t){return function(r){
return(0,m.isLeft)(r)?(0,m.left)(e(r.left)):(0,m.right)(t(r.right))}};m.bimap=oE;var sE=function(e){return function(t){return(0,m.
isLeft)(t)?(0,m.left)(e(t.left)):t}};m.mapLeft=sE;m.Bifunctor={URI:m.URI,bimap:lu,mapLeft:cu};var lE=function(e){return function(t){
return(0,m.isLeft)(t)?e():t}};m.altW=lE;m.alt=m.altW;m.Alt={URI:m.URI,map:Nt,alt:jh};var cE=function(e){return function(t){
return(0,m.isLeft)(t)?t:(0,m.right)(e(t))}};m.extend=cE;m.Extend={URI:m.URI,map:Nt,extend:uu};m.ChainRec={URI:m.URI,map:Nt,
ap:ha,chain:m.flatMap,chainRec:du};m.throwError=m.left;m.MonadThrow={URI:m.URI,map:Nt,ap:ha,of:m.of,chain:m.flatMap,throwError:m.
throwError};m.FromEither={URI:m.URI,fromEither:dt.identity};m.fromPredicate=(0,Gi.fromPredicate)(m.FromEither);m.fromOption=
(0,Gi.fromOption)(m.FromEither);m.isLeft=Nr.isLeft;m.isRight=Nr.isRight;var uE=function(e,t){return function(r){return(0,m.
isLeft)(r)?e(r.left):t(r.right)}};m.matchW=uE;m.foldW=m.matchW;m.match=m.matchW;m.fold=m.match;var dE=function(e){return function(t){
return(0,m.isLeft)(t)?e(t.left):t.right}};m.getOrElseW=dE;m.getOrElse=m.getOrElseW;m.flap=(0,Ji.flap)(m.Functor);m.apFirst=
(0,Ki.apFirst)(m.Apply);m.apFirstW=m.apFirst;m.apSecond=(0,Ki.apSecond)(m.Apply);m.apSecondW=m.apSecond;m.tap=(0,dt.dual)(
2,Mh.tap(m.Chain));m.flattenW=(0,m.flatMap)(dt.identity);m.flatten=m.flattenW;m.duplicate=(0,m.extend)(dt.identity);m.fromOptionK=
(0,Gi.fromOptionK)(m.FromEither);m.chainOptionK=(0,Gi.chainOptionK)(m.FromEither,m.Chain);m.chainOptionKW=m.chainOptionK;
var al={fromEither:m.FromEither.fromEither};m.liftNullable=Nr.liftNullable(al);m.liftOption=Nr.liftOption(al);var Lh={flatMap:m.
flatMap};m.flatMapNullable=Nr.flatMapNullable(al,Lh);m.flatMapOption=Nr.flatMapOption(al,Lh);m.filterOrElse=(0,Gi.filterOrElse)(
m.FromEither,m.Chain);m.filterOrElseW=m.filterOrElse;var pE=function(e){return(0,m.isLeft)(e)?(0,m.right)(e.left):(0,m.left)(
e.right)};m.swap=pE;var fE=function(e){return function(t){return(0,m.isLeft)(t)?e(t.left):t}};m.orElseW=fE;m.orElse=m.orElseW;
var hE=function(e){return function(t){return t==null?(0,m.left)(e):(0,m.right)(t)}};m.fromNullable=hE;var mE=function(e,t){
try{return(0,m.right)(e())}catch(r){return(0,m.left)(t(r))}};m.tryCatch=mE;var gE=function(e,t){return function(){for(var r=[],
n=0;n<arguments.length;n++)r[n]=arguments[n];return(0,m.tryCatch)(function(){return e.apply(void 0,r)},t)}};m.tryCatchK=
gE;var yE=function(e){var t=(0,m.fromNullable)(e);return function(r){return(0,dt.flow)(r,t)}};m.fromNullableK=yE;var vE=function(e){
var t=(0,m.fromNullableK)(e);return function(r){return(0,m.flatMap)(t(r))}};m.chainNullableK=vE;m.toUnion=(0,m.foldW)(dt.
identity,dt.identity);function bE(e){try{return e instanceof Error?e:new Error(String(e))}catch{return new Error}}function Uh(e){
return function(t,r){if(r===void 0){var n=Uh(e);return function(a){return n(t,a)}}return(0,m.isLeft)(r)?!1:e.equals(t,r.
right)}}var wE=function(e){return function(t){return(0,m.isLeft)(t)?!1:e(t.right)}};m.exists=wE;m.Do=(0,m.of)(Nr.emptyRecord);
m.bindTo=(0,Ji.bindTo)(m.Functor);var TE=(0,Ji.let)(m.Functor);m.let=TE;m.bind=Mh.bind(m.Chain);m.bindW=m.bind;m.apS=(0,Ki.
apS)(m.Apply);m.apSW=m.apS;m.ApT=(0,m.of)(Nr.emptyReadonlyArray);var kE=function(e){return function(t){var r=e(0,Nr.head(
t));if((0,m.isLeft)(r))return r;for(var n=[r.right],a=1;a<t.length;a++){var i=e(a,t[a]);if((0,m.isLeft)(i))return i;n.push(
i.right)}return(0,m.right)(n)}};m.traverseReadonlyNonEmptyArrayWithIndex=kE;var SE=function(e){var t=(0,m.traverseReadonlyNonEmptyArrayWithIndex)(
e);return function(r){return Nr.isNonEmpty(r)?t(r):m.ApT}};m.traverseReadonlyArrayWithIndex=SE;m.traverseArrayWithIndex=
m.traverseReadonlyArrayWithIndex;var EE=function(e){return(0,m.traverseReadonlyArrayWithIndex)(function(t,r){return e(r)})};
m.traverseArray=EE;m.sequenceArray=(0,m.traverseArray)(dt.identity);m.chainW=m.flatMap;m.chain=m.flatMap;m.chainFirst=m.
tap;m.chainFirstW=m.tap;function xE(e,t){return(0,m.tryCatch)(function(){return JSON.parse(e)},t)}var _E=function(e,t){return(0,m.
tryCatch)(function(){var r=JSON.stringify(e);if(typeof r!="string")throw new Error("Converting unsupported structure to \
JSON");return r},t)};m.stringifyJSON=_E;m.either={URI:m.URI,map:Nt,of:m.of,ap:ha,chain:m.flatMap,reduce:Zi,foldMap:Xi,reduceRight:Qi,
traverse:nl,sequence:m.sequence,bimap:lu,mapLeft:cu,alt:jh,extend:uu,chainRec:du,throwError:m.throwError};m.getApplySemigroup=
(0,Ki.getApplySemigroup)(m.Apply);m.getApplyMonoid=(0,Dh.getApplicativeMonoid)(m.Applicative);var AE=function(e,t){return(0,Ki.
getApplySemigroup)((0,m.getApplicativeValidation)(e))(t)};m.getValidationSemigroup=AE;var $E=function(e,t){return(0,Dh.getApplicativeMonoid)(
(0,m.getApplicativeValidation)(e))(t)};m.getValidationMonoid=$E;function RE(e){var t=(0,m.getApplicativeValidation)(e).ap,
r=(0,m.getAltValidation)(e).alt;return{URI:m.URI,_E:void 0,map:Nt,of:m.of,chain:m.flatMap,bimap:lu,mapLeft:cu,reduce:Zi,
foldMap:Xi,reduceRight:Qi,extend:uu,traverse:nl,sequence:m.sequence,chainRec:du,throwError:m.throwError,ap:t,alt:r}}});var je=qe(w=>{"use strict";var De=w&&w.__extends||function(){var e=function(t,r){return e=Object.setPrototypeOf||{__proto__:[]}instanceof
Array&&function(n,a){n.__proto__=a}||function(n,a){for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(n[i]=a[i])},
e(t,r)};return function(t,r){if(typeof r!="function"&&r!==null)throw new TypeError("Class extends value "+String(r)+" is\
 not a constructor or null");e(t,r);function n(){this.constructor=t}t.prototype=r===null?Object.create(r):(n.prototype=r.
prototype,new n)}}(),Ya=w&&w.__assign||function(){return Ya=Object.assign||function(e){for(var t,r=1,n=arguments.length;r<
n;r++){t=arguments[r];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e},Ya.apply(this,arguments)},
IE=w&&w.__spreadArray||function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,i;n<a;n++)(i||!(n in t))&&(i||(i=
Array.prototype.slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.call(t))};Object.defineProperty(w,
"__esModule",{value:!0});w.partial=w.PartialType=w.type=w.InterfaceType=w.array=w.ArrayType=w.recursion=w.RecursiveType=
w.Int=w.brand=w.RefinementType=w.keyof=w.KeyofType=w.literal=w.LiteralType=w.void=w.undefined=w.null=w.UnknownRecord=w.AnyDictionaryType=
w.UnknownArray=w.AnyArrayType=w.boolean=w.BooleanType=w.bigint=w.BigIntType=w.number=w.NumberType=w.string=w.StringType=
w.unknown=w.UnknownType=w.voidType=w.VoidType=w.UndefinedType=w.nullType=w.NullType=w.getIndex=w.getTags=w.emptyTags=w.mergeAll=
w.getDomainKeys=w.appendContext=w.getContextEntry=w.getFunctionName=w.identity=w.Type=w.success=w.failure=w.failures=void 0;
w.alias=w.clean=w.StrictType=w.dictionary=w.object=w.ObjectType=w.Dictionary=w.getDefaultContext=w.getValidationError=w.
interface=w.Array=w.taggedUnion=w.TaggedUnionType=w.Integer=w.refinement=w.any=w.AnyType=w.never=w.NeverType=w.Function=
w.FunctionType=w.exact=w.ExactType=w.strict=w.readonlyArray=w.ReadonlyArrayType=w.readonly=w.ReadonlyType=w.tuple=w.TupleType=
w.intersection=w.IntersectionType=w.union=w.UnionType=w.record=w.DictionaryType=void 0;var pt=Fh();w.failures=pt.left;var OE=function(e,t,r){
return(0,w.failures)([{value:e,context:t,message:r}])};w.failure=OE;w.success=pt.right;var Me=function(){function e(t,r,n,a){
this.name=t,this.is=r,this.validate=n,this.encode=a,this.decode=this.decode.bind(this)}return e.prototype.pipe=function(t,r){
var n=this;return r===void 0&&(r="pipe(".concat(this.name,", ").concat(t.name,")")),new e(r,t.is,function(a,i){var o=n.validate(
a,i);return(0,pt.isLeft)(o)?o:t.validate(o.right,i)},this.encode===w.identity&&t.encode===w.identity?w.identity:function(a){
return n.encode(t.encode(a))})},e.prototype.asDecoder=function(){return this},e.prototype.asEncoder=function(){return this},
e.prototype.decode=function(t){return this.validate(t,[{key:"",type:this,actual:t}])},e}();w.Type=Me;var CE=function(e){
return e};w.identity=CE;function qh(e){return e.displayName||e.name||"<function".concat(e.length,">")}w.getFunctionName=
qh;function NE(e,t){return{key:e,type:t}}w.getContextEntry=NE;function Qr(e,t,r,n){for(var a=e.length,i=Array(a+1),o=0;o<
a;o++)i[o]=e[o];return i[a]={key:t,type:r,actual:n},i}w.appendContext=Qr;function ga(e,t){for(var r=t.length,n=0;n<r;n++)
e.push(t[n])}var ma=Object.prototype.hasOwnProperty;function fu(e){return Object.keys(e).map(function(t){return"".concat(
t,": ").concat(e[t].name)}).join(", ")}function eo(e){for(var t=0;t<e.length;t++)if(e[t].encode!==w.identity)return!1;return!0}
function Vh(e){return"{ ".concat(fu(e)," }")}function zh(e){return"Partial<".concat(e,">")}function PE(e,t,r,n){n===void 0&&
(n="{ [K in ".concat(t.name,"]: ").concat(r.name," }"));for(var a=e.length,i={},o=0;o<a;o++)i[e[o]]=r;var s=(0,w.strict)(
i,n);return new bu(n,function(l){return s.is(l)},s.validate,s.encode,t,r)}function gu(e){var t;if(Gh(e)){var r=e.value;if(w.
string.is(r))return t={},t[r]=null,t}else{if(FE(e))return e.keys;if(Zh(e)){var n=e.types.map(function(a){return gu(a)});
return n.some(il.is)?void 0:Object.assign.apply(Object,IE([{}],n,!1))}}}w.getDomainKeys=gu;function Bh(e,t){for(var r=Object.
keys(e),n=r.length,a=!1,i={},o=0;o<n;o++){var s=r[o];t.is(s)?i[s]=e[s]:a=!0}return a?i:e}function DE(e,t,r){return r===void 0&&
(r="{ [K in ".concat(e.name,"]: ").concat(t.name," }")),new bu(r,function(n){return w.UnknownRecord.is(n)?Object.keys(n).
every(function(a){return!e.is(a)||t.is(n[a])}):Hh(t)&&Array.isArray(n)},function(n,a){if(w.UnknownRecord.is(n)){for(var i={},
o=[],s=Object.keys(n),l=s.length,c=!1,u=0;u<l;u++){var d=s[u],f=n[d],h=e.validate(d,Qr(a,d,e,d));if((0,pt.isLeft)(h))c=!0;else{
var v=h.right;c=c||v!==d,d=v;var b=t.validate(f,Qr(a,d,t,f));if((0,pt.isLeft)(b))ga(o,b.left);else{var T=b.right;c=c||T!==
f,i[d]=T}}}return o.length>0?(0,w.failures)(o):(0,w.success)(c?i:n)}return Hh(t)&&Array.isArray(n)?(0,w.success)(n):(0,w.
failure)(n,a)},e.encode===w.identity&&t.encode===w.identity?function(n){return Bh(n,e)}:function(n){for(var a={},i=Object.
keys(Bh(n,e)),o=i.length,s=0;s<o;s++){var l=i[s];a[String(e.encode(l))]=t.encode(n[l])}return a},e,t)}function Yh(e){return"\
("+e.map(function(t){return t.name}).join(" | ")+")"}function hu(e,t){for(var r=!0,n=!0,a=!w.UnknownRecord.is(e),i=0,o=t;i<
o.length;i++){var s=o[i];s!==e&&(r=!1),w.UnknownRecord.is(s)&&(n=!1)}if(r)return e;if(n)return t[t.length-1];for(var l={},
c=0,u=t;c<u.length;c++){var s=u[c];for(var d in s)(!ma.call(l,d)||a||s[d]!==e[d])&&(l[d]=s[d])}return l}w.mergeAll=hu;function mu(e){
switch(e._tag){case"RefinementType":case"ReadonlyType":return mu(e.type);case"InterfaceType":case"StrictType":case"Parti\
alType":return e.props;case"IntersectionType":return e.types.reduce(function(t,r){return Object.assign(t,mu(r))},{})}}function Wh(e,t){
for(var r=Object.getOwnPropertyNames(e),n=!1,a={},i=0;i<r.length;i++){var o=r[i];ma.call(t,o)?a[o]=e[o]:n=!0}return n?a:
e}function ME(e){return Jh(e)?"{| ".concat(fu(e.props)," |}"):BE(e)?zh("{| ".concat(fu(e.props)," |}")):"Exact<".concat(
e.name,">")}function jE(e){return e.length>0}w.emptyTags={};function Kh(e,t){for(var r=[],n=0,a=e;n<a.length;n++){var i=a[n];
t.indexOf(i)!==-1&&r.push(i)}return r}function LE(e,t){if(e===w.emptyTags)return t;if(t===w.emptyTags)return e;var r=Object.
assign({},e);for(var n in t)if(ma.call(e,n)){var a=Kh(e[n],t[n]);if(jE(a))r[n]=a;else{r=w.emptyTags;break}}else r[n]=t[n];
return r}function UE(e,t){if(e===w.emptyTags||t===w.emptyTags)return w.emptyTags;var r=w.emptyTags;for(var n in e)if(ma.
call(t,n)){var a=Kh(e[n],t[n]);a.length===0&&(r===w.emptyTags&&(r={}),r[n]=e[n].concat(t[n]))}return r}function Hh(e){return e.
_tag==="AnyType"}function Gh(e){return e._tag==="LiteralType"}function FE(e){return e._tag==="KeyofType"}function Jh(e){
return e._tag==="InterfaceType"}function BE(e){return e._tag==="PartialType"}function WE(e){return e._tag==="StrictType"}
function HE(e){return e._tag==="ExactType"}function qE(e){return e._tag==="RefinementType"}function VE(e){return e._tag===
"IntersectionType"}function Zh(e){return e._tag==="UnionType"}function zE(e){return e._tag==="RecursiveType"}function YE(e){
return e._tag==="ReadonlyType"}var pu=[];function Vn(e){if(pu.indexOf(e)!==-1)return w.emptyTags;if(Jh(e)||WE(e)){var t=w.
emptyTags;for(var r in e.props){var n=e.props[r];Gh(n)&&(t===w.emptyTags&&(t={}),t[r]=[n.value])}return t}else{if(HE(e)||
qE(e)||YE(e))return Vn(e.type);if(VE(e))return e.types.reduce(function(i,o){return LE(i,Vn(o))},w.emptyTags);if(Zh(e))return e.
types.slice(1).reduce(function(i,o){return UE(i,Vn(o))},Vn(e.types[0]));if(zE(e)){pu.push(e);var a=Vn(e.type);return pu.
pop(),a}}return w.emptyTags}w.getTags=Vn;function Xh(e){var t=Vn(e[0]),r=Object.keys(t),n=e.length,a=function(c){for(var u=t[c].
slice(),d=[t[c]],f=1;f<n;f++){var h=e[f],v=Vn(h),b=v[c];if(b===void 0)return"continue-keys";if(b.some(function(T){return u.
indexOf(T)!==-1}))return"continue-keys";u.push.apply(u,b),d.push(b)}return{value:[c,d]}};e:for(var i=0,o=r;i<o.length;i++){
var s=o[i],l=a(s);if(typeof l=="object")return l.value;switch(l){case"continue-keys":continue e}}}w.getIndex=Xh;var Qh=function(e){
De(t,e);function t(){var r=e.call(this,"null",function(n){return n===null},function(n,a){return r.is(n)?(0,w.success)(n):
(0,w.failure)(n,a)},w.identity)||this;return r._tag="NullType",r}return t}(Me);w.NullType=Qh;w.nullType=new Qh;w.null=w.
nullType;var em=function(e){De(t,e);function t(){var r=e.call(this,"undefined",function(n){return n===void 0},function(n,a){
return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="UndefinedType",r}return t}(Me);w.UndefinedType=
em;var il=new em;w.undefined=il;var tm=function(e){De(t,e);function t(){var r=e.call(this,"void",il.is,il.validate,w.identity)||
this;return r._tag="VoidType",r}return t}(Me);w.VoidType=tm;w.voidType=new tm;w.void=w.voidType;var rm=function(e){De(t,
e);function t(){var r=e.call(this,"unknown",function(n){return!0},w.success,w.identity)||this;return r._tag="UnknownType",
r}return t}(Me);w.UnknownType=rm;w.unknown=new rm;var nm=function(e){De(t,e);function t(){var r=e.call(this,"string",function(n){
return typeof n=="string"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r.
_tag="StringType",r}return t}(Me);w.StringType=nm;w.string=new nm;var am=function(e){De(t,e);function t(){var r=e.call(this,
"number",function(n){return typeof n=="number"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||
this;return r._tag="NumberType",r}return t}(Me);w.NumberType=am;w.number=new am;var im=function(e){De(t,e);function t(){
var r=e.call(this,"bigint",function(n){return typeof n=="bigint"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(
n,a)},w.identity)||this;return r._tag="BigIntType",r}return t}(Me);w.BigIntType=im;w.bigint=new im;var om=function(e){De(
t,e);function t(){var r=e.call(this,"boolean",function(n){return typeof n=="boolean"},function(n,a){return r.is(n)?(0,w.
success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="BooleanType",r}return t}(Me);w.BooleanType=om;w.boolean=
new om;var sm=function(e){De(t,e);function t(){var r=e.call(this,"UnknownArray",Array.isArray,function(n,a){return r.is(
n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="AnyArrayType",r}return t}(Me);w.AnyArrayType=sm;
w.UnknownArray=new sm;w.Array=w.UnknownArray;var lm=function(e){De(t,e);function t(){var r=e.call(this,"UnknownRecord",function(n){
return n!==null&&typeof n=="object"&&!Array.isArray(n)},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},
w.identity)||this;return r._tag="AnyDictionaryType",r}return t}(Me);w.AnyDictionaryType=lm;w.UnknownRecord=new lm;var cm=function(e){
De(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.value=o,s._tag="LiteralType",s}return t}(Me);w.LiteralType=
cm;function KE(e,t){t===void 0&&(t=JSON.stringify(e));var r=function(n){return n===e};return new cm(t,r,function(n,a){return r(
n)?(0,w.success)(e):(0,w.failure)(n,a)},w.identity,e)}w.literal=KE;var um=function(e){De(t,e);function t(r,n,a,i,o){var s=e.
call(this,r,n,a,i)||this;return s.keys=o,s._tag="KeyofType",s}return t}(Me);w.KeyofType=um;function GE(e,t){t===void 0&&
(t=Object.keys(e).map(function(n){return JSON.stringify(n)}).join(" | "));var r=function(n){return w.string.is(n)&&ma.call(
e,n)};return new um(t,r,function(n,a){return r(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity,e)}w.keyof=GE;var dm=function(e){
De(t,e);function t(r,n,a,i,o,s){var l=e.call(this,r,n,a,i)||this;return l.type=o,l.predicate=s,l._tag="RefinementType",l}
return t}(Me);w.RefinementType=dm;function pm(e,t,r){return Tu(e,t,r)}w.brand=pm;w.Int=pm(w.number,function(e){return Number.
isInteger(e)},"Int");var yu=function(e){De(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.runDefinition=
o,s._tag="RecursiveType",s}return t}(Me);w.RecursiveType=yu;Object.defineProperty(yu.prototype,"type",{get:function(){return this.
runDefinition()},enumerable:!0,configurable:!0});function JE(e,t){var r,n=function(){return r||(r=t(a),r.name=e),r},a=new yu(
e,function(i){return n().is(i)},function(i,o){return n().validate(i,o)},function(i){return n().encode(i)},n);return a}w.
recursion=JE;var fm=function(e){De(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="A\
rrayType",s}return t}(Me);w.ArrayType=fm;function hm(e,t){return t===void 0&&(t="Array<".concat(e.name,">")),new fm(t,function(r){
return w.UnknownArray.is(r)&&r.every(e.is)},function(r,n){var a=w.UnknownArray.validate(r,n);if((0,pt.isLeft)(a))return a;
for(var i=a.right,o=i.length,s=i,l=[],c=0;c<o;c++){var u=i[c],d=e.validate(u,Qr(n,String(c),e,u));if((0,pt.isLeft)(d))ga(
l,d.left);else{var f=d.right;f!==u&&(s===i&&(s=i.slice()),s[c]=f)}}return l.length>0?(0,w.failures)(l):(0,w.success)(s)},
e.encode===w.identity?w.identity:function(r){return r.map(e.encode)},e)}w.array=hm;var mm=function(e){De(t,e);function t(r,n,a,i,o){
var s=e.call(this,r,n,a,i)||this;return s.props=o,s._tag="InterfaceType",s}return t}(Me);w.InterfaceType=mm;function vu(e,t){
t===void 0&&(t=Vh(e));var r=Object.keys(e),n=r.map(function(i){return e[i]}),a=r.length;return new mm(t,function(i){if(w.
UnknownRecord.is(i)){for(var o=0;o<a;o++){var s=r[o],l=i[s];if(l===void 0&&!ma.call(i,s)||!n[o].is(l))return!1}return!0}
return!1},function(i,o){var s=w.UnknownRecord.validate(i,o);if((0,pt.isLeft)(s))return s;for(var l=s.right,c=l,u=[],d=0;d<
a;d++){var f=r[d],h=c[f],v=n[d],b=v.validate(h,Qr(o,f,v,h));if((0,pt.isLeft)(b))ga(u,b.left);else{var T=b.right;(T!==h||
T===void 0&&!ma.call(c,f))&&(c===l&&(c=Ya({},l)),c[f]=T)}}return u.length>0?(0,w.failures)(u):(0,w.success)(c)},eo(n)?w.
identity:function(i){for(var o=Ya({},i),s=0;s<a;s++){var l=r[s],c=n[s].encode;c!==w.identity&&(o[l]=c(i[l]))}return o},e)}
w.type=vu;w.interface=vu;var gm=function(e){De(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.props=
o,s._tag="PartialType",s}return t}(Me);w.PartialType=gm;function ZE(e,t){t===void 0&&(t=zh(Vh(e)));var r=Object.keys(e),
n=r.map(function(i){return e[i]}),a=r.length;return new gm(t,function(i){if(w.UnknownRecord.is(i)){for(var o=0;o<a;o++){
var s=r[o],l=i[s];if(l!==void 0&&!e[s].is(l))return!1}return!0}return!1},function(i,o){var s=w.UnknownRecord.validate(i,
o);if((0,pt.isLeft)(s))return s;for(var l=s.right,c=l,u=[],d=0;d<a;d++){var f=r[d],h=c[f],v=e[f],b=v.validate(h,Qr(o,f,v,
h));if((0,pt.isLeft)(b))h!==void 0&&ga(u,b.left);else{var T=b.right;T!==h&&(c===l&&(c=Ya({},l)),c[f]=T)}}return u.length>
0?(0,w.failures)(u):(0,w.success)(c)},eo(n)?w.identity:function(i){for(var o=Ya({},i),s=0;s<a;s++){var l=r[s],c=i[l];c!==
void 0&&(o[l]=n[s].encode(c))}return o},e)}w.partial=ZE;var bu=function(e){De(t,e);function t(r,n,a,i,o,s){var l=e.call(
this,r,n,a,i)||this;return l.domain=o,l.codomain=s,l._tag="DictionaryType",l}return t}(Me);w.DictionaryType=bu;function ym(e,t,r){
var n=gu(e);return n?PE(Object.keys(n),e,t,r):DE(e,t,r)}w.record=ym;var wu=function(e){De(t,e);function t(r,n,a,i,o){var s=e.
call(this,r,n,a,i)||this;return s.types=o,s._tag="UnionType",s}return t}(Me);w.UnionType=wu;function vm(e,t){t===void 0&&
(t=Yh(e));var r=Xh(e);if(r!==void 0&&e.length>0){var n=r[0],a=r[1],i=a.length,o=function(s){for(var l=0;l<i;l++)if(a[l].
indexOf(s)!==-1)return l};return new ol(t,function(s){if(w.UnknownRecord.is(s)){var l=o(s[n]);return l!==void 0?e[l].is(
s):!1}return!1},function(s,l){var c=w.UnknownRecord.validate(s,l);if((0,pt.isLeft)(c))return c;var u=c.right,d=o(u[n]);if(d===
void 0)return(0,w.failure)(s,l);var f=e[d];return f.validate(u,Qr(l,String(d),f,u))},eo(e)?w.identity:function(s){var l=o(
s[n]);if(l===void 0)throw new Error("no codec found to encode value in union codec ".concat(t));return e[l].encode(s)},e,
n)}else return new wu(t,function(s){return e.some(function(l){return l.is(s)})},function(s,l){for(var c=[],u=0;u<e.length;u++){
var d=e[u],f=d.validate(s,Qr(l,String(u),d,s));if((0,pt.isLeft)(f))ga(c,f.left);else return(0,w.success)(f.right)}return(0,w.
failures)(c)},eo(e)?w.identity:function(s){for(var l=0,c=e;l<c.length;l++){var u=c[l];if(u.is(s))return u.encode(s)}throw new Error(
"no codec found to encode value in union type ".concat(t))},e)}w.union=vm;var bm=function(e){De(t,e);function t(r,n,a,i,o){
var s=e.call(this,r,n,a,i)||this;return s.types=o,s._tag="IntersectionType",s}return t}(Me);w.IntersectionType=bm;function XE(e,t){
t===void 0&&(t="(".concat(e.map(function(n){return n.name}).join(" & "),")"));var r=e.length;return new bm(t,function(n){
return e.every(function(a){return a.is(n)})},e.length===0?w.success:function(n,a){for(var i=[],o=[],s=0;s<r;s++){var l=e[s],
c=l.validate(n,Qr(a,String(s),l,n));(0,pt.isLeft)(c)?ga(o,c.left):i.push(c.right)}return o.length>0?(0,w.failures)(o):(0,w.
success)(hu(n,i))},e.length===0?w.identity:function(n){return hu(n,e.map(function(a){return a.encode(n)}))},e)}w.intersection=
XE;var wm=function(e){De(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.types=o,s._tag="TupleType",
s}return t}(Me);w.TupleType=wm;function QE(e,t){t===void 0&&(t="[".concat(e.map(function(n){return n.name}).join(", "),"\
]"));var r=e.length;return new wm(t,function(n){return w.UnknownArray.is(n)&&n.length===r&&e.every(function(a,i){return a.
is(n[i])})},function(n,a){var i=w.UnknownArray.validate(n,a);if((0,pt.isLeft)(i))return i;for(var o=i.right,s=o.length>r?
o.slice(0,r):o,l=[],c=0;c<r;c++){var u=o[c],d=e[c],f=d.validate(u,Qr(a,String(c),d,u));if((0,pt.isLeft)(f))ga(l,f.left);else{
var h=f.right;h!==u&&(s===o&&(s=o.slice()),s[c]=h)}}return l.length>0?(0,w.failures)(l):(0,w.success)(s)},eo(e)?w.identity:
function(n){return e.map(function(a,i){return a.encode(n[i])})},e)}w.tuple=QE;var Tm=function(e){De(t,e);function t(r,n,a,i,o){
var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="ReadonlyType",s}return t}(Me);w.ReadonlyType=Tm;function e1(e,t){
return t===void 0&&(t="Readonly<".concat(e.name,">")),new Tm(t,e.is,e.validate,e.encode,e)}w.readonly=e1;var km=function(e){
De(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="ReadonlyArrayType",s}return t}(Me);
w.ReadonlyArrayType=km;function t1(e,t){t===void 0&&(t="ReadonlyArray<".concat(e.name,">"));var r=hm(e);return new km(t,
r.is,r.validate,r.encode,e)}w.readonlyArray=t1;var r1=function(e,t){return Em(vu(e),t)};w.strict=r1;var Sm=function(e){De(
t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="ExactType",s}return t}(Me);w.ExactType=
Sm;function Em(e,t){t===void 0&&(t=ME(e));var r=mu(e);return new Sm(t,e.is,function(n,a){var i=w.UnknownRecord.validate(
n,a);if((0,pt.isLeft)(i))return i;var o=e.validate(n,a);return(0,pt.isLeft)(o)?o:(0,pt.right)(Wh(o.right,r))},function(n){
return e.encode(Wh(n,r))},e)}w.exact=Em;var xm=function(e){De(t,e);function t(){var r=e.call(this,"Function",function(n){
return typeof n=="function"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r.
_tag="FunctionType",r}return t}(Me);w.FunctionType=xm;w.Function=new xm;var _m=function(e){De(t,e);function t(){var r=e.
call(this,"never",function(n){return!1},function(n,a){return(0,w.failure)(n,a)},function(){throw new Error("cannot encod\
e never")})||this;return r._tag="NeverType",r}return t}(Me);w.NeverType=_m;w.never=new _m;var Am=function(e){De(t,e);function t(){
var r=e.call(this,"any",function(n){return!0},w.success,w.identity)||this;return r._tag="AnyType",r}return t}(Me);w.AnyType=
Am;w.any=new Am;function Tu(e,t,r){return r===void 0&&(r="(".concat(e.name," | ").concat(qh(t),")")),new dm(r,function(n){
return e.is(n)&&t(n)},function(n,a){var i=e.validate(n,a);if((0,pt.isLeft)(i))return i;var o=i.right;return t(o)?(0,w.success)(
o):(0,w.failure)(o,a)},e.encode,e,t)}w.refinement=Tu;w.Integer=Tu(w.number,Number.isInteger,"Integer");var ol=function(e){
De(t,e);function t(r,n,a,i,o,s){var l=e.call(this,r,n,a,i,o)||this;return l.tag=s,l}return t}(wu);w.TaggedUnionType=ol;var n1=function(e,t,r){
r===void 0&&(r=Yh(t));var n=vm(t,r);return n instanceof ol?n:(console.warn("[io-ts] Cannot build a tagged union for ".concat(
r,", returning a de-optimized union")),new ol(r,n.is,n.validate,n.encode,t,e))};w.taggedUnion=n1;var a1=function(e,t){return{
value:e,context:t}};w.getValidationError=a1;var i1=function(e){return[{key:"",type:e}]};w.getDefaultContext=i1;w.Dictionary=
w.UnknownRecord;var $m=function(e){De(t,e);function t(){var r=e.call(this,"object",function(n){return n!==null&&typeof n==
"object"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="ObjectType",
r}return t}(Me);w.ObjectType=$m;w.object=new $m;w.dictionary=ym;var o1=function(e){De(t,e);function t(r,n,a,i,o){var s=e.
call(this,r,n,a,i)||this;return s.props=o,s._tag="StrictType",s}return t}(Me);w.StrictType=o1;function s1(e){return e}w.
clean=s1;function l1(e){return function(){return e}}w.alias=l1});var Nm=qe((l6,Cm)=>{"use strict";var lt=class e extends Array{constructor(t,r){if(super(t),this.sign=r,Object.setPrototypeOf(
this,e.prototype),t>e.__kMaxLength)throw new RangeError("Maximum BigInt size exceeded")}static BigInt(t){var r=Math.floor,
n=Number.isFinite;if(typeof t=="number"){if(t===0)return e.__zero();if(e.__isOneDigitInt(t))return 0>t?e.__oneDigit(-t,!0):
e.__oneDigit(t,!1);if(!n(t)||r(t)!==t)throw new RangeError("The number "+t+" cannot be converted to BigInt because it is\
 not an integer");return e.__fromDouble(t)}if(typeof t=="string"){let a=e.__fromString(t);if(a===null)throw new SyntaxError(
"Cannot convert "+t+" to a BigInt");return a}if(typeof t=="boolean")return t===!0?e.__oneDigit(1,!1):e.__zero();if(typeof t==
"object"){if(t.constructor===e)return t;let a=e.__toPrimitive(t);return e.BigInt(a)}throw new TypeError("Cannot convert "+
t+" to a BigInt")}toDebugString(){let t=["BigInt["];for(let r of this)t.push((r&&(r>>>0).toString(16))+", ");return t.push(
"]"),t.join("")}toString(t=10){if(2>t||36<t)throw new RangeError("toString() radix argument must be between 2 and 36");return this.
length===0?"0":(t&t-1)==0?e.__toStringBasePowerOfTwo(this,t):e.__toStringGeneric(this,t,!1)}valueOf(){throw new Error("C\
onvert JSBI instances to native numbers using `toNumber`.")}static toNumber(t){let r=t.length;if(r===0)return 0;if(r===1){
let T=t.__unsignedDigit(0);return t.sign?-T:T}let n=t.__digit(r-1),a=e.__clz30(n),i=30*r-a;if(1024<i)return t.sign?-1/0:
1/0;let o=i-1,s=n,l=r-1,c=a+3,u=c===32?0:s<<c;u>>>=12;let d=c-12,f=12<=c?0:s<<20+c,h=20+c;for(0<d&&0<l&&(l--,s=t.__digit(
l),u|=s>>>30-d,f=s<<d+2,h=d+2);0<h&&0<l;)l--,s=t.__digit(l),f|=30<=h?s<<h-30:s>>>30-h,h-=30;let v=e.__decideRounding(t,h,
l,s);if((v===1||v===0&&(1&f)==1)&&(f=f+1>>>0,f===0&&(u++,u>>>20!=0&&(u=0,o++,1023<o))))return t.sign?-1/0:1/0;let b=t.sign?
-2147483648:0;return o=o+1023<<20,e.__kBitConversionInts[e.__kBitConversionIntHigh]=b|o|u,e.__kBitConversionInts[e.__kBitConversionIntLow]=
f,e.__kBitConversionDouble[0]}static unaryMinus(t){if(t.length===0)return t;let r=t.__copy();return r.sign=!t.sign,r}static bitwiseNot(t){
return t.sign?e.__absoluteSubOne(t).__trim():e.__absoluteAddOne(t,!0)}static exponentiate(t,r){if(r.sign)throw new RangeError(
"Exponent must be positive");if(r.length===0)return e.__oneDigit(1,!1);if(t.length===0)return t;if(t.length===1&&t.__digit(
0)===1)return t.sign&&(1&r.__digit(0))==0?e.unaryMinus(t):t;if(1<r.length)throw new RangeError("BigInt too big");let n=r.
__unsignedDigit(0);if(n===1)return t;if(n>=e.__kMaxLengthBits)throw new RangeError("BigInt too big");if(t.length===1&&t.
__digit(0)===2){let o=1+(0|n/30),s=t.sign&&(1&n)!=0,l=new e(o,s);l.__initializeDigits();let c=1<<n%30;return l.__setDigit(
o-1,c),l}let a=null,i=t;for((1&n)!=0&&(a=t),n>>=1;n!==0;n>>=1)i=e.multiply(i,i),(1&n)!=0&&(a===null?a=i:a=e.multiply(a,i));
return a}static multiply(t,r){if(t.length===0)return t;if(r.length===0)return r;let n=t.length+r.length;30<=t.__clzmsd()+
r.__clzmsd()&&n--;let a=new e(n,t.sign!==r.sign);a.__initializeDigits();for(let i=0;i<t.length;i++)e.__multiplyAccumulate(
r,t.__digit(i),a,i);return a.__trim()}static divide(t,r){if(r.length===0)throw new RangeError("Division by zero");if(0>e.
__absoluteCompare(t,r))return e.__zero();let n=t.sign!==r.sign,a=r.__unsignedDigit(0),i;if(r.length===1&&32767>=a){if(a===
1)return n===t.sign?t:e.unaryMinus(t);i=e.__absoluteDivSmall(t,a,null)}else i=e.__absoluteDivLarge(t,r,!0,!1);return i.sign=
n,i.__trim()}static remainder(t,r){if(r.length===0)throw new RangeError("Division by zero");if(0>e.__absoluteCompare(t,r))
return t;let n=r.__unsignedDigit(0);if(r.length===1&&32767>=n){if(n===1)return e.__zero();let i=e.__absoluteModSmall(t,n);
return i===0?e.__zero():e.__oneDigit(i,t.sign)}let a=e.__absoluteDivLarge(t,r,!1,!0);return a.sign=t.sign,a.__trim()}static add(t,r){
let n=t.sign;return n===r.sign?e.__absoluteAdd(t,r,n):0<=e.__absoluteCompare(t,r)?e.__absoluteSub(t,r,n):e.__absoluteSub(
r,t,!n)}static subtract(t,r){let n=t.sign;return n===r.sign?0<=e.__absoluteCompare(t,r)?e.__absoluteSub(t,r,n):e.__absoluteSub(
r,t,!n):e.__absoluteAdd(t,r,n)}static leftShift(t,r){return r.length===0||t.length===0?t:r.sign?e.__rightShiftByAbsolute(
t,r):e.__leftShiftByAbsolute(t,r)}static signedRightShift(t,r){return r.length===0||t.length===0?t:r.sign?e.__leftShiftByAbsolute(
t,r):e.__rightShiftByAbsolute(t,r)}static unsignedRightShift(){throw new TypeError("BigInts have no unsigned right shift\
; use >> instead")}static lessThan(t,r){return 0>e.__compareToBigInt(t,r)}static lessThanOrEqual(t,r){return 0>=e.__compareToBigInt(
t,r)}static greaterThan(t,r){return 0<e.__compareToBigInt(t,r)}static greaterThanOrEqual(t,r){return 0<=e.__compareToBigInt(
t,r)}static equal(t,r){if(t.sign!==r.sign||t.length!==r.length)return!1;for(let n=0;n<t.length;n++)if(t.__digit(n)!==r.__digit(
n))return!1;return!0}static notEqual(t,r){return!e.equal(t,r)}static bitwiseAnd(t,r){var n=Math.max;if(!t.sign&&!r.sign)
return e.__absoluteAnd(t,r).__trim();if(t.sign&&r.sign){let a=n(t.length,r.length)+1,i=e.__absoluteSubOne(t,a),o=e.__absoluteSubOne(
r);return i=e.__absoluteOr(i,o,i),e.__absoluteAddOne(i,!0,i).__trim()}return t.sign&&([t,r]=[r,t]),e.__absoluteAndNot(t,
e.__absoluteSubOne(r)).__trim()}static bitwiseXor(t,r){var n=Math.max;if(!t.sign&&!r.sign)return e.__absoluteXor(t,r).__trim();
if(t.sign&&r.sign){let o=n(t.length,r.length),s=e.__absoluteSubOne(t,o),l=e.__absoluteSubOne(r);return e.__absoluteXor(s,
l,s).__trim()}let a=n(t.length,r.length)+1;t.sign&&([t,r]=[r,t]);let i=e.__absoluteSubOne(r,a);return i=e.__absoluteXor(
i,t,i),e.__absoluteAddOne(i,!0,i).__trim()}static bitwiseOr(t,r){var n=Math.max;let a=n(t.length,r.length);if(!t.sign&&!r.
sign)return e.__absoluteOr(t,r).__trim();if(t.sign&&r.sign){let o=e.__absoluteSubOne(t,a),s=e.__absoluteSubOne(r);return o=
e.__absoluteAnd(o,s,o),e.__absoluteAddOne(o,!0,o).__trim()}t.sign&&([t,r]=[r,t]);let i=e.__absoluteSubOne(r,a);return i=
e.__absoluteAndNot(i,t,i),e.__absoluteAddOne(i,!0,i).__trim()}static asIntN(t,r){var n=Math.floor;if(r.length===0)return r;
if(t=n(t),0>t)throw new RangeError("Invalid value: not (convertible to) a safe integer");if(t===0)return e.__zero();if(t>=
e.__kMaxLengthBits)return r;let a=0|(t+29)/30;if(r.length<a)return r;let i=r.__unsignedDigit(a-1),o=1<<(t-1)%30;if(r.length===
a&&i<o)return r;if((i&o)!==o)return e.__truncateToNBits(t,r);if(!r.sign)return e.__truncateAndSubFromPowerOfTwo(t,r,!0);
if((i&o-1)==0){for(let s=a-2;0<=s;s--)if(r.__digit(s)!==0)return e.__truncateAndSubFromPowerOfTwo(t,r,!1);return r.length===
a&&i===o?r:e.__truncateToNBits(t,r)}return e.__truncateAndSubFromPowerOfTwo(t,r,!1)}static asUintN(t,r){var n=Math.floor;
if(r.length===0)return r;if(t=n(t),0>t)throw new RangeError("Invalid value: not (convertible to) a safe integer");if(t===
0)return e.__zero();if(r.sign){if(t>e.__kMaxLengthBits)throw new RangeError("BigInt too big");return e.__truncateAndSubFromPowerOfTwo(
t,r,!1)}if(t>=e.__kMaxLengthBits)return r;let a=0|(t+29)/30;if(r.length<a)return r;let i=t%30;return r.length==a&&(i===0||
!(r.__digit(a-1)>>>i))?r:e.__truncateToNBits(t,r)}static ADD(t,r){if(t=e.__toPrimitive(t),r=e.__toPrimitive(r),typeof t==
"string")return typeof r!="string"&&(r=r.toString()),t+r;if(typeof r=="string")return t.toString()+r;if(t=e.__toNumeric(
t),r=e.__toNumeric(r),e.__isBigInt(t)&&e.__isBigInt(r))return e.add(t,r);if(typeof t=="number"&&typeof r=="number")return t+
r;throw new TypeError("Cannot mix BigInt and other types, use explicit conversions")}static LT(t,r){return e.__compare(t,
r,0)}static LE(t,r){return e.__compare(t,r,1)}static GT(t,r){return e.__compare(t,r,2)}static GE(t,r){return e.__compare(
t,r,3)}static EQ(t,r){for(;;){if(e.__isBigInt(t))return e.__isBigInt(r)?e.equal(t,r):e.EQ(r,t);if(typeof t=="number"){if(e.
__isBigInt(r))return e.__equalToNumber(r,t);if(typeof r!="object")return t==r;r=e.__toPrimitive(r)}else if(typeof t=="st\
ring"){if(e.__isBigInt(r))return t=e.__fromString(t),t!==null&&e.equal(t,r);if(typeof r!="object")return t==r;r=e.__toPrimitive(
r)}else if(typeof t=="boolean"){if(e.__isBigInt(r))return e.__equalToNumber(r,+t);if(typeof r!="object")return t==r;r=e.
__toPrimitive(r)}else if(typeof t=="symbol"){if(e.__isBigInt(r))return!1;if(typeof r!="object")return t==r;r=e.__toPrimitive(
r)}else if(typeof t=="object"){if(typeof r=="object"&&r.constructor!==e)return t==r;t=e.__toPrimitive(t)}else return t==
r}}static NE(t,r){return!e.EQ(t,r)}static DataViewGetBigInt64(t,r,n=!1){return e.asIntN(64,e.DataViewGetBigUint64(t,r,n))}static DataViewGetBigUint64(t,r,n=!1){
let[a,i]=n?[4,0]:[0,4],o=t.getUint32(r+a,n),s=t.getUint32(r+i,n),l=new e(3,!1);return l.__setDigit(0,1073741823&s),l.__setDigit(
1,(268435455&o)<<2|s>>>30),l.__setDigit(2,o>>>28),l.__trim()}static DataViewSetBigInt64(t,r,n,a=!1){e.DataViewSetBigUint64(
t,r,n,a)}static DataViewSetBigUint64(t,r,n,a=!1){n=e.asUintN(64,n);let i=0,o=0;if(0<n.length&&(o=n.__digit(0),1<n.length)){
let c=n.__digit(1);o|=c<<30,i=c>>>2,2<n.length&&(i|=n.__digit(2)<<28)}let[s,l]=a?[4,0]:[0,4];t.setUint32(r+s,i,a),t.setUint32(
r+l,o,a)}static __zero(){return new e(0,!1)}static __oneDigit(t,r){let n=new e(1,r);return n.__setDigit(0,t),n}__copy(){
let t=new e(this.length,this.sign);for(let r=0;r<this.length;r++)t[r]=this[r];return t}__trim(){let t=this.length,r=this[t-
1];for(;r===0;)t--,r=this[t-1],this.pop();return t===0&&(this.sign=!1),this}__initializeDigits(){for(let t=0;t<this.length;t++)
this[t]=0}static __decideRounding(t,r,n,a){if(0<r)return-1;let i;if(0>r)i=-r-1;else{if(n===0)return-1;n--,a=t.__digit(n),
i=29}let o=1<<i;if((a&o)==0)return-1;if(o-=1,(a&o)!=0)return 1;for(;0<n;)if(n--,t.__digit(n)!==0)return 1;return 0}static __fromDouble(t){
e.__kBitConversionDouble[0]=t;let r=2047&e.__kBitConversionInts[e.__kBitConversionIntHigh]>>>20,n=r-1023,a=(0|n/30)+1,i=new e(
a,0>t),o=1048575&e.__kBitConversionInts[e.__kBitConversionIntHigh]|1048576,s=e.__kBitConversionInts[e.__kBitConversionIntLow],
l=20,c=n%30,u,d=0;if(c<20){let f=l-c;d=f+32,u=o>>>f,o=o<<32-f|s>>>f,s<<=32-f}else if(c===20)d=32,u=o,o=s,s=0;else{let f=c-
l;d=32-f,u=o<<f|s>>>32-f,o=s<<f,s=0}i.__setDigit(a-1,u);for(let f=a-2;0<=f;f--)0<d?(d-=30,u=o>>>2,o=o<<30|s>>>2,s<<=30):
u=0,i.__setDigit(f,u);return i.__trim()}static __isWhitespace(t){return 13>=t&&9<=t||(159>=t?t==32:131071>=t?t==160||t==
5760:196607>=t?(t&=131071,10>=t||t==40||t==41||t==47||t==95||t==4096):t==65279)}static __fromString(t,r=0){let n=0,a=t.length,
i=0;if(i===a)return e.__zero();let o=t.charCodeAt(i);for(;e.__isWhitespace(o);){if(++i===a)return e.__zero();o=t.charCodeAt(
i)}if(o===43){if(++i===a)return null;o=t.charCodeAt(i),n=1}else if(o===45){if(++i===a)return null;o=t.charCodeAt(i),n=-1}
if(r===0){if(r=10,o===48){if(++i===a)return e.__zero();if(o=t.charCodeAt(i),o===88||o===120){if(r=16,++i===a)return null;
o=t.charCodeAt(i)}else if(o===79||o===111){if(r=8,++i===a)return null;o=t.charCodeAt(i)}else if(o===66||o===98){if(r=2,++i===
a)return null;o=t.charCodeAt(i)}}}else if(r===16&&o===48){if(++i===a)return e.__zero();if(o=t.charCodeAt(i),o===88||o===
120){if(++i===a)return null;o=t.charCodeAt(i)}}if(n!=0&&r!==10)return null;for(;o===48;){if(++i===a)return e.__zero();o=
t.charCodeAt(i)}let s=a-i,l=e.__kMaxBitsPerChar[r],c=e.__kBitsPerCharTableMultiplier-1;if(s>1073741824/l)return null;let u=l*
s+c>>>e.__kBitsPerCharTableShift,d=new e(0|(u+29)/30,!1),f=10>r?r:10,h=10<r?r-10:0;if((r&r-1)==0){l>>=e.__kBitsPerCharTableShift;
let v=[],b=[],T=!1;do{let k=0,S=0;for(;;){let $;if(o-48>>>0<f)$=o-48;else if((32|o)-97>>>0<h)$=(32|o)-87;else{T=!0;break}
if(S+=l,k=k<<l|$,++i===a){T=!0;break}if(o=t.charCodeAt(i),30<S+l)break}v.push(k),b.push(S)}while(!T);e.__fillFromParts(d,
v,b)}else{d.__initializeDigits();let v=!1,b=0;do{let T=0,k=1;for(;;){let $;if(o-48>>>0<f)$=o-48;else if((32|o)-97>>>0<h)
$=(32|o)-87;else{v=!0;break}let N=k*r;if(1073741823<N)break;if(k=N,T=T*r+$,b++,++i===a){v=!0;break}o=t.charCodeAt(i)}c=30*
e.__kBitsPerCharTableMultiplier-1;let S=0|(l*b+c>>>e.__kBitsPerCharTableShift)/30;d.__inplaceMultiplyAdd(k,T,S)}while(!v)}
if(i!==a){if(!e.__isWhitespace(o))return null;for(i++;i<a;i++)if(o=t.charCodeAt(i),!e.__isWhitespace(o))return null}return d.
sign=n==-1,d.__trim()}static __fillFromParts(t,r,n){let a=0,i=0,o=0;for(let s=r.length-1;0<=s;s--){let l=r[s],c=n[s];i|=
l<<o,o+=c,o===30?(t.__setDigit(a++,i),o=0,i=0):30<o&&(t.__setDigit(a++,1073741823&i),o-=30,i=l>>>c-o)}if(i!==0){if(a>=t.
length)throw new Error("implementation bug");t.__setDigit(a++,i)}for(;a<t.length;a++)t.__setDigit(a,0)}static __toStringBasePowerOfTwo(t,r){
let n=t.length,a=r-1;a=(85&a>>>1)+(85&a),a=(51&a>>>2)+(51&a),a=(15&a>>>4)+(15&a);let i=a,o=r-1,s=t.__digit(n-1),l=e.__clz30(
s),c=0|(30*n-l+i-1)/i;if(t.sign&&c++,268435456<c)throw new Error("string too long");let u=Array(c),d=c-1,f=0,h=0;for(let b=0;b<
n-1;b++){let T=t.__digit(b),k=(f|T<<h)&o;u[d--]=e.__kConversionChars[k];let S=i-h;for(f=T>>>S,h=30-S;h>=i;)u[d--]=e.__kConversionChars[f&
o],f>>>=i,h-=i}let v=(f|s<<h)&o;for(u[d--]=e.__kConversionChars[v],f=s>>>i-h;f!==0;)u[d--]=e.__kConversionChars[f&o],f>>>=
i;if(t.sign&&(u[d--]="-"),d!=-1)throw new Error("implementation bug");return u.join("")}static __toStringGeneric(t,r,n){
let a=t.length;if(a===0)return"";if(a===1){let b=t.__unsignedDigit(0).toString(r);return n===!1&&t.sign&&(b="-"+b),b}let i=30*
a-e.__clz30(t.__digit(a-1)),o=e.__kMaxBitsPerChar[r],s=o-1,l=i*e.__kBitsPerCharTableMultiplier;l+=s-1,l=0|l/s;let c=l+1>>
1,u=e.exponentiate(e.__oneDigit(r,!1),e.__oneDigit(c,!1)),d,f,h=u.__unsignedDigit(0);if(u.length===1&&32767>=h){d=new e(
t.length,!1),d.__initializeDigits();let b=0;for(let T=2*t.length-1;0<=T;T--){let k=b<<15|t.__halfDigit(T);d.__setHalfDigit(
T,0|k/h),b=0|k%h}f=b.toString(r)}else{let b=e.__absoluteDivLarge(t,u,!0,!0);d=b.quotient;let T=b.remainder.__trim();f=e.
__toStringGeneric(T,r,!0)}d.__trim();let v=e.__toStringGeneric(d,r,!0);for(;f.length<c;)f="0"+f;return n===!1&&t.sign&&(v=
"-"+v),v+f}static __unequalSign(t){return t?-1:1}static __absoluteGreater(t){return t?-1:1}static __absoluteLess(t){return t?
1:-1}static __compareToBigInt(t,r){let n=t.sign;if(n!==r.sign)return e.__unequalSign(n);let a=e.__absoluteCompare(t,r);return 0<
a?e.__absoluteGreater(n):0>a?e.__absoluteLess(n):0}static __compareToNumber(t,r){if(e.__isOneDigitInt(r)){let n=t.sign,a=0>
r;if(n!==a)return e.__unequalSign(n);if(t.length===0){if(a)throw new Error("implementation bug");return r===0?0:-1}if(1<
t.length)return e.__absoluteGreater(n);let i=Math.abs(r),o=t.__unsignedDigit(0);return o>i?e.__absoluteGreater(n):o<i?e.
__absoluteLess(n):0}return e.__compareToDouble(t,r)}static __compareToDouble(t,r){if(r!==r)return r;if(r===1/0)return-1;
if(r===-1/0)return 1;let n=t.sign;if(n!==0>r)return e.__unequalSign(n);if(r===0)throw new Error("implementation bug: sho\
uld be handled elsewhere");if(t.length===0)return-1;e.__kBitConversionDouble[0]=r;let a=2047&e.__kBitConversionInts[e.__kBitConversionIntHigh]>>>
20;if(a==2047)throw new Error("implementation bug: handled elsewhere");let i=a-1023;if(0>i)return e.__absoluteGreater(n);
let o=t.length,s=t.__digit(o-1),l=e.__clz30(s),c=30*o-l,u=i+1;if(c<u)return e.__absoluteLess(n);if(c>u)return e.__absoluteGreater(
n);let d=1048576|1048575&e.__kBitConversionInts[e.__kBitConversionIntHigh],f=e.__kBitConversionInts[e.__kBitConversionIntLow],
h=20,v=29-l;if(v!==(0|(c-1)%30))throw new Error("implementation bug");let b,T=0;if(20>v){let k=h-v;T=k+32,b=d>>>k,d=d<<32-
k|f>>>k,f<<=32-k}else if(v===20)T=32,b=d,d=f,f=0;else{let k=v-h;T=32-k,b=d<<k|f>>>32-k,d=f<<k,f=0}if(s>>>=0,b>>>=0,s>b)return e.
__absoluteGreater(n);if(s<b)return e.__absoluteLess(n);for(let k=o-2;0<=k;k--){0<T?(T-=30,b=d>>>2,d=d<<30|f>>>2,f<<=30):
b=0;let S=t.__unsignedDigit(k);if(S>b)return e.__absoluteGreater(n);if(S<b)return e.__absoluteLess(n)}if(d!==0||f!==0){if(T===
0)throw new Error("implementation bug");return e.__absoluteLess(n)}return 0}static __equalToNumber(t,r){var n=Math.abs;return e.
__isOneDigitInt(r)?r===0?t.length===0:t.length===1&&t.sign===0>r&&t.__unsignedDigit(0)===n(r):e.__compareToDouble(t,r)===
0}static __comparisonResultToBool(t,r){return r===0?0>t:r===1?0>=t:r===2?0<t:r===3?0<=t:void 0}static __compare(t,r,n){if(t=
e.__toPrimitive(t),r=e.__toPrimitive(r),typeof t=="string"&&typeof r=="string")switch(n){case 0:return t<r;case 1:return t<=
r;case 2:return t>r;case 3:return t>=r}if(e.__isBigInt(t)&&typeof r=="string")return r=e.__fromString(r),r!==null&&e.__comparisonResultToBool(
e.__compareToBigInt(t,r),n);if(typeof t=="string"&&e.__isBigInt(r))return t=e.__fromString(t),t!==null&&e.__comparisonResultToBool(
e.__compareToBigInt(t,r),n);if(t=e.__toNumeric(t),r=e.__toNumeric(r),e.__isBigInt(t)){if(e.__isBigInt(r))return e.__comparisonResultToBool(
e.__compareToBigInt(t,r),n);if(typeof r!="number")throw new Error("implementation bug");return e.__comparisonResultToBool(
e.__compareToNumber(t,r),n)}if(typeof t!="number")throw new Error("implementation bug");if(e.__isBigInt(r))return e.__comparisonResultToBool(
e.__compareToNumber(r,t),2^n);if(typeof r!="number")throw new Error("implementation bug");return n===0?t<r:n===1?t<=r:n===
2?t>r:n===3?t>=r:void 0}__clzmsd(){return e.__clz30(this.__digit(this.length-1))}static __absoluteAdd(t,r,n){if(t.length<
r.length)return e.__absoluteAdd(r,t,n);if(t.length===0)return t;if(r.length===0)return t.sign===n?t:e.unaryMinus(t);let a=t.
length;(t.__clzmsd()===0||r.length===t.length&&r.__clzmsd()===0)&&a++;let i=new e(a,n),o=0,s=0;for(;s<r.length;s++){let l=t.
__digit(s)+r.__digit(s)+o;o=l>>>30,i.__setDigit(s,1073741823&l)}for(;s<t.length;s++){let l=t.__digit(s)+o;o=l>>>30,i.__setDigit(
s,1073741823&l)}return s<i.length&&i.__setDigit(s,o),i.__trim()}static __absoluteSub(t,r,n){if(t.length===0)return t;if(r.
length===0)return t.sign===n?t:e.unaryMinus(t);let a=new e(t.length,n),i=0,o=0;for(;o<r.length;o++){let s=t.__digit(o)-r.
__digit(o)-i;i=1&s>>>30,a.__setDigit(o,1073741823&s)}for(;o<t.length;o++){let s=t.__digit(o)-i;i=1&s>>>30,a.__setDigit(o,
1073741823&s)}return a.__trim()}static __absoluteAddOne(t,r,n=null){let a=t.length;n===null?n=new e(a,r):n.sign=r;let i=1;
for(let o=0;o<a;o++){let s=t.__digit(o)+i;i=s>>>30,n.__setDigit(o,1073741823&s)}return i!=0&&n.__setDigitGrow(a,1),n}static __absoluteSubOne(t,r){
let n=t.length;r=r||n;let a=new e(r,!1),i=1;for(let o=0;o<n;o++){let s=t.__digit(o)-i;i=1&s>>>30,a.__setDigit(o,1073741823&
s)}if(i!=0)throw new Error("implementation bug");for(let o=n;o<r;o++)a.__setDigit(o,0);return a}static __absoluteAnd(t,r,n=null){
let a=t.length,i=r.length,o=i;if(a<i){o=a;let c=t,u=a;t=r,a=i,r=c,i=u}let s=o;n===null?n=new e(s,!1):s=n.length;let l=0;
for(;l<o;l++)n.__setDigit(l,t.__digit(l)&r.__digit(l));for(;l<s;l++)n.__setDigit(l,0);return n}static __absoluteAndNot(t,r,n=null){
let a=t.length,i=r.length,o=i;a<i&&(o=a);let s=a;n===null?n=new e(s,!1):s=n.length;let l=0;for(;l<o;l++)n.__setDigit(l,t.
__digit(l)&~r.__digit(l));for(;l<a;l++)n.__setDigit(l,t.__digit(l));for(;l<s;l++)n.__setDigit(l,0);return n}static __absoluteOr(t,r,n=null){
let a=t.length,i=r.length,o=i;if(a<i){o=a;let c=t,u=a;t=r,a=i,r=c,i=u}let s=a;n===null?n=new e(s,!1):s=n.length;let l=0;
for(;l<o;l++)n.__setDigit(l,t.__digit(l)|r.__digit(l));for(;l<a;l++)n.__setDigit(l,t.__digit(l));for(;l<s;l++)n.__setDigit(
l,0);return n}static __absoluteXor(t,r,n=null){let a=t.length,i=r.length,o=i;if(a<i){o=a;let c=t,u=a;t=r,a=i,r=c,i=u}let s=a;
n===null?n=new e(s,!1):s=n.length;let l=0;for(;l<o;l++)n.__setDigit(l,t.__digit(l)^r.__digit(l));for(;l<a;l++)n.__setDigit(
l,t.__digit(l));for(;l<s;l++)n.__setDigit(l,0);return n}static __absoluteCompare(t,r){let n=t.length-r.length;if(n!=0)return n;
let a=t.length-1;for(;0<=a&&t.__digit(a)===r.__digit(a);)a--;return 0>a?0:t.__unsignedDigit(a)>r.__unsignedDigit(a)?1:-1}static __multiplyAccumulate(t,r,n,a){
if(r===0)return;let i=32767&r,o=r>>>15,s=0,l=0;for(let c,u=0;u<t.length;u++,a++){c=n.__digit(a);let d=t.__digit(u),f=32767&
d,h=d>>>15,v=e.__imul(f,i),b=e.__imul(f,o),T=e.__imul(h,i),k=e.__imul(h,o);c+=l+v+s,s=c>>>30,c&=1073741823,c+=((32767&b)<<
15)+((32767&T)<<15),s+=c>>>30,l=k+(b>>>15)+(T>>>15),n.__setDigit(a,1073741823&c)}for(;s!=0||l!==0;a++){let c=n.__digit(a);
c+=s+l,l=0,s=c>>>30,n.__setDigit(a,1073741823&c)}}static __internalMultiplyAdd(t,r,n,a,i){let o=n,s=0;for(let l=0;l<a;l++){
let c=t.__digit(l),u=e.__imul(32767&c,r),d=e.__imul(c>>>15,r),f=u+((32767&d)<<15)+s+o;o=f>>>30,s=d>>>15,i.__setDigit(l,1073741823&
f)}if(i.length>a)for(i.__setDigit(a++,o+s);a<i.length;)i.__setDigit(a++,0);else if(o+s!==0)throw new Error("implementati\
on bug")}__inplaceMultiplyAdd(t,r,n){n>this.length&&(n=this.length);let a=32767&t,i=t>>>15,o=0,s=r;for(let l=0;l<n;l++){
let c=this.__digit(l),u=32767&c,d=c>>>15,f=e.__imul(u,a),h=e.__imul(u,i),v=e.__imul(d,a),b=e.__imul(d,i),T=s+f+o;o=T>>>30,
T&=1073741823,T+=((32767&h)<<15)+((32767&v)<<15),o+=T>>>30,s=b+(h>>>15)+(v>>>15),this.__setDigit(l,1073741823&T)}if(o!=0||
s!==0)throw new Error("implementation bug")}static __absoluteDivSmall(t,r,n=null){n===null&&(n=new e(t.length,!1));let a=0;
for(let i,o=2*t.length-1;0<=o;o-=2){i=(a<<15|t.__halfDigit(o))>>>0;let s=0|i/r;a=0|i%r,i=(a<<15|t.__halfDigit(o-1))>>>0;
let l=0|i/r;a=0|i%r,n.__setDigit(o>>>1,s<<15|l)}return n}static __absoluteModSmall(t,r){let n=0;for(let a=2*t.length-1;0<=
a;a--)n=0|((n<<15|t.__halfDigit(a))>>>0)%r;return n}static __absoluteDivLarge(t,r,n,a){let i=r.__halfDigitLength(),o=r.length,
s=t.__halfDigitLength()-i,l=null;n&&(l=new e(s+2>>>1,!1),l.__initializeDigits());let c=new e(i+2>>>1,!1);c.__initializeDigits();
let u=e.__clz15(r.__halfDigit(i-1));0<u&&(r=e.__specialLeftShift(r,u,0));let d=e.__specialLeftShift(t,u,1),f=r.__halfDigit(
i-1),h=0;for(let v,b=s;0<=b;b--){v=32767;let T=d.__halfDigit(b+i);if(T!==f){let S=(T<<15|d.__halfDigit(b+i-1))>>>0;v=0|S/
f;let $=0|S%f,N=r.__halfDigit(i-2),A=d.__halfDigit(b+i-2);for(;e.__imul(v,N)>>>0>($<<16|A)>>>0&&(v--,$+=f,!(32767<$)););}
e.__internalMultiplyAdd(r,v,0,o,c);let k=d.__inplaceSub(c,b,i+1);k!==0&&(k=d.__inplaceAdd(r,b,i),d.__setHalfDigit(b+i,32767&
d.__halfDigit(b+i)+k),v--),n&&(1&b?h=v<<15:l.__setDigit(b>>>1,h|v))}if(a)return d.__inplaceRightShift(u),n?{quotient:l,remainder:d}:
d;if(n)return l;throw new Error("unreachable")}static __clz15(t){return e.__clz30(t)-15}__inplaceAdd(t,r,n){let a=0;for(let i=0;i<
n;i++){let o=this.__halfDigit(r+i)+t.__halfDigit(i)+a;a=o>>>15,this.__setHalfDigit(r+i,32767&o)}return a}__inplaceSub(t,r,n){
let a=0;if(1&r){r>>=1;let i=this.__digit(r),o=32767&i,s=0;for(;s<n-1>>>1;s++){let u=t.__digit(s),d=(i>>>15)-(32767&u)-a;
a=1&d>>>15,this.__setDigit(r+s,(32767&d)<<15|32767&o),i=this.__digit(r+s+1),o=(32767&i)-(u>>>15)-a,a=1&o>>>15}let l=t.__digit(
s),c=(i>>>15)-(32767&l)-a;if(a=1&c>>>15,this.__setDigit(r+s,(32767&c)<<15|32767&o),r+s+1>=this.length)throw new RangeError(
"out of bounds");(1&n)==0&&(i=this.__digit(r+s+1),o=(32767&i)-(l>>>15)-a,a=1&o>>>15,this.__setDigit(r+t.length,1073709056&
i|32767&o))}else{r>>=1;let i=0;for(;i<t.length-1;i++){let u=this.__digit(r+i),d=t.__digit(i),f=(32767&u)-(32767&d)-a;a=1&
f>>>15;let h=(u>>>15)-(d>>>15)-a;a=1&h>>>15,this.__setDigit(r+i,(32767&h)<<15|32767&f)}let o=this.__digit(r+i),s=t.__digit(
i),l=(32767&o)-(32767&s)-a;a=1&l>>>15;let c=0;(1&n)==0&&(c=(o>>>15)-(s>>>15)-a,a=1&c>>>15),this.__setDigit(r+i,(32767&c)<<
15|32767&l)}return a}__inplaceRightShift(t){if(t===0)return;let r=this.__digit(0)>>>t,n=this.length-1;for(let a=0;a<n;a++){
let i=this.__digit(a+1);this.__setDigit(a,1073741823&i<<30-t|r),r=i>>>t}this.__setDigit(n,r)}static __specialLeftShift(t,r,n){
let a=t.length,i=new e(a+n,!1);if(r===0){for(let s=0;s<a;s++)i.__setDigit(s,t.__digit(s));return 0<n&&i.__setDigit(a,0),
i}let o=0;for(let s=0;s<a;s++){let l=t.__digit(s);i.__setDigit(s,1073741823&l<<r|o),o=l>>>30-r}return 0<n&&i.__setDigit(
a,o),i}static __leftShiftByAbsolute(t,r){let n=e.__toShiftAmount(r);if(0>n)throw new RangeError("BigInt too big");let a=0|
n/30,i=n%30,o=t.length,s=i!==0&&t.__digit(o-1)>>>30-i!=0,l=o+a+(s?1:0),c=new e(l,t.sign);if(i===0){let u=0;for(;u<a;u++)
c.__setDigit(u,0);for(;u<l;u++)c.__setDigit(u,t.__digit(u-a))}else{let u=0;for(let d=0;d<a;d++)c.__setDigit(d,0);for(let d=0;d<
o;d++){let f=t.__digit(d);c.__setDigit(d+a,1073741823&f<<i|u),u=f>>>30-i}if(s)c.__setDigit(o+a,u);else if(u!==0)throw new Error(
"implementation bug")}return c.__trim()}static __rightShiftByAbsolute(t,r){let n=t.length,a=t.sign,i=e.__toShiftAmount(r);
if(0>i)return e.__rightShiftByMaximum(a);let o=0|i/30,s=i%30,l=n-o;if(0>=l)return e.__rightShiftByMaximum(a);let c=!1;if(a){
if((t.__digit(o)&(1<<s)-1)!=0)c=!0;else for(let d=0;d<o;d++)if(t.__digit(d)!==0){c=!0;break}}c&&s===0&&~t.__digit(n-1)==
0&&l++;let u=new e(l,a);if(s===0){u.__setDigit(l-1,0);for(let d=o;d<n;d++)u.__setDigit(d-o,t.__digit(d))}else{let d=t.__digit(
o)>>>s,f=n-o-1;for(let h=0;h<f;h++){let v=t.__digit(h+o+1);u.__setDigit(h,1073741823&v<<30-s|d),d=v>>>s}u.__setDigit(f,d)}
return c&&(u=e.__absoluteAddOne(u,!0,u)),u.__trim()}static __rightShiftByMaximum(t){return t?e.__oneDigit(1,!0):e.__zero()}static __toShiftAmount(t){
if(1<t.length)return-1;let r=t.__unsignedDigit(0);return r>e.__kMaxLengthBits?-1:r}static __toPrimitive(t,r="default"){if(typeof t!=
"object"||t.constructor===e)return t;if(typeof Symbol<"u"&&typeof Symbol.toPrimitive=="symbol"&&t[Symbol.toPrimitive]){let i=t[Symbol.
toPrimitive](r);if(typeof i!="object")return i;throw new TypeError("Cannot convert object to primitive value")}let n=t.valueOf;
if(n){let i=n.call(t);if(typeof i!="object")return i}let a=t.toString;if(a){let i=a.call(t);if(typeof i!="object")return i}
throw new TypeError("Cannot convert object to primitive value")}static __toNumeric(t){return e.__isBigInt(t)?t:+t}static __isBigInt(t){
return typeof t=="object"&&t!==null&&t.constructor===e}static __truncateToNBits(t,r){let n=0|(t+29)/30,a=new e(n,r.sign),
i=n-1;for(let s=0;s<i;s++)a.__setDigit(s,r.__digit(s));let o=r.__digit(i);if(t%30!=0){let s=32-t%30;o=o<<s>>>s}return a.
__setDigit(i,o),a.__trim()}static __truncateAndSubFromPowerOfTwo(t,r,n){var a=Math.min;let i=0|(t+29)/30,o=new e(i,n),s=0,
l=i-1,c=0;for(let h=a(l,r.length);s<h;s++){let v=0-r.__digit(s)-c;c=1&v>>>30,o.__setDigit(s,1073741823&v)}for(;s<l;s++)o.
__setDigit(s,0|1073741823&-c);let u=l<r.length?r.__digit(l):0,d=t%30,f;if(d==0)f=0-u-c,f&=1073741823;else{let h=32-d;u=u<<
h>>>h;let v=1<<32-h;f=v-u-c,f&=v-1}return o.__setDigit(l,f),o.__trim()}__digit(t){return this[t]}__unsignedDigit(t){return this[t]>>>
0}__setDigit(t,r){this[t]=0|r}__setDigitGrow(t,r){this[t]=0|r}__halfDigitLength(){let t=this.length;return 32767>=this.__unsignedDigit(
t-1)?2*t-1:2*t}__halfDigit(t){return 32767&this[t>>>1]>>>15*(1&t)}__setHalfDigit(t,r){let n=t>>>1,a=this.__digit(n),i=1&
t?32767&a|r<<15:1073709056&a|32767&r;this.__setDigit(n,i)}static __digitPow(t,r){let n=1;for(;0<r;)1&r&&(n*=t),r>>>=1,t*=
t;return n}static __detectBigEndian(){return e.__kBitConversionDouble[0]=-0,e.__kBitConversionInts[0]!==0}static __isOneDigitInt(t){
return(1073741823&t)===t}};lt.__kMaxLength=33554432,lt.__kMaxLengthBits=lt.__kMaxLength<<5,lt.__kMaxBitsPerChar=[0,0,32,
51,64,75,83,90,96,102,107,111,115,119,122,126,128,131,134,136,139,141,143,145,147,149,151,153,154,156,158,159,160,162,163,
165,166],lt.__kBitsPerCharTableShift=5,lt.__kBitsPerCharTableMultiplier=1<<lt.__kBitsPerCharTableShift,lt.__kConversionChars=
["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t",
"u","v","w","x","y","z"],lt.__kBitConversionBuffer=new ArrayBuffer(8),lt.__kBitConversionDouble=new Float64Array(lt.__kBitConversionBuffer),
lt.__kBitConversionInts=new Int32Array(lt.__kBitConversionBuffer),lt.__kBitConversionIntHigh=lt.__detectBigEndian()?0:1,
lt.__kBitConversionIntLow=lt.__detectBigEndian()?1:0,lt.__clz30=Math.clz32?function(e){return Math.clz32(e)-2}:function(e){
return e===0?30:0|29-(0|Math.log(e>>>0)/Math.LN2)},lt.__imul=Math.imul||function(e,t){return 0|e*t},Cm.exports=lt});var gy=qe((f6,my)=>{"use strict";var hy="ArrowFunctionExpression",cx={name:"arrow",init(e){e.addBinaryOp("=>",.1,!0),e.hooks.
add("gobble-expression",function(n){if(this.gobbleSpaces(),this.code===e.OPAREN_CODE){let a=this.index;if(this.index++,this.
gobbleSpaces(),this.code===e.CPAREN_CODE){this.index++;let i=this.gobbleBinaryOp();if(i==="=>"){let o=this.gobbleBinaryExpression();
o||this.throwError("Expected expression after "+i),n.node={type:hy,params:null,body:o};return}}this.index=a}}),e.hooks.add(
"after-expression",function(n){t(n.node)});function t(r){r&&(Object.values(r).forEach(n=>{n&&typeof n=="object"&&t(n)}),
r.operator==="=>"&&(r.type=hy,r.params=r.left?[r.left]:null,r.body=r.right,r.params&&r.params[0].type===e.SEQUENCE_EXP&&
(r.params=r.params[0].expressions),delete r.left,delete r.right,delete r.operator))}}};my.exports=cx});var by=qe((h6,vy)=>{"use strict";var ux="ObjectExpression",yy="Property",dx={name:"object",init(e){function t(r){if(this.
code===123){this.index++;let n=[];for(;!isNaN(this.code);){if(this.gobbleSpaces(),this.code===125){this.index++,r.node=this.
gobbleTokenProperty({type:ux,properties:n});return}let a=this.gobbleExpression();if(!a)break;if(this.gobbleSpaces(),a.type===
e.IDENTIFIER&&(this.code===e.COMMA_CODE||this.code===125))n.push({type:yy,computed:!1,key:a,value:a,shorthand:!0});else if(this.
code===e.COLON_CODE){this.index++;let i=this.gobbleExpression();i||this.throwError("unexpected object property");let o=a.
type===e.ARRAY_EXP;n.push({type:yy,computed:o,key:o?a.elements[0]:a,value:i,shorthand:!1}),this.gobbleSpaces()}else a&&n.
push(a);this.code===e.COMMA_CODE&&this.index++}this.throwError("missing }")}}e.hooks.add("gobble-token",t)}};vy.exports=
dx});var Ty=qe((m6,wy)=>{"use strict";var px={name:"regex",init(e){e.hooks.add("gobble-token",function(r){if(this.code===47){
let n=++this.index,a=!1;for(;this.index<this.expr.length;){if(this.code===47&&!a){let i=this.expr.slice(n,this.index),o="";
for(;++this.index<this.expr.length;){let l=this.code;if(l>=97&&l<=122||l>=65&&l<=90||l>=48&&l<=57)o+=this.char;else break}
let s;try{s=new RegExp(i,o)}catch(l){this.throwError(l.message)}return r.node={type:e.LITERAL,value:s,raw:this.expr.slice(
n-1,this.index)},r.node=this.gobbleTokenProperty(r.node),r.node}this.code===e.OBRACK_CODE?a=!0:a&&this.code===e.CBRACK_CODE&&
(a=!1),this.index+=this.code===92?2:1}this.throwError("Unclosed Regex")}})}};wy.exports=px});var Sy=qe((g6,ky)=>{"use strict";var fx={name:"jsepSpread",init(e){e.hooks.add("gobble-token",function(r){[0,1,2].every(
n=>this.expr.charCodeAt(this.index+n)===e.PERIOD_CODE)&&(this.index+=3,r.node={type:"SpreadElement",argument:this.gobbleExpression()})})}};
ky.exports=fx});var xy=qe((y6,Ey)=>{"use strict";var hx="TaggedTemplateExpression",mx="TemplateLiteral",gx="TemplateElement",yx={name:"j\
sepTemplateLiteral",init(e){function t(r,n=!0){if(this.code===96){let a={type:mx,quasis:[],expressions:[]},i="",o="",s=!1,
l=this.expr.length,c=()=>a.quasis.push({type:gx,value:{raw:o,cooked:i},tail:s});for(;this.index<l;){let u=this.expr.charAt(
++this.index);if(u==="`")return this.index+=1,s=!0,c(),r.node=a,n&&(r.node=this.gobbleTokenProperty(r.node)),r.node;if(u===
"$"&&this.expr.charAt(this.index+1)==="{")this.index+=2,c(),o="",i="",a.expressions.push(...this.gobbleExpressions(125)),
this.code!==125&&this.throwError("unclosed ${");else if(u==="\\")switch(o+=u,u=this.expr.charAt(++this.index),o+=u,u){case"\
n":i+=`
`;break;case"r":i+="\r";break;case"t":i+="	";break;case"b":i+="\b";break;case"f":i+="\f";break;case"v":i+="\v";break;default:
i+=u}else i+=u,o+=u}this.throwError("Unclosed `")}}e.hooks.add("gobble-token",t),e.hooks.add("after-token",function(n){if((n.
node.type===e.IDENTIFIER||n.node.type===e.MEMBER_EXP)&&this.code===96)return n.node={type:hx,tag:n.node,quasi:t.bind(this)(
n,!1)},n.node=this.gobbleTokenProperty(n.node),n.node})}};Ey.exports=yx});var Fy=qe(ge=>{"use strict";var Bd=Symbol.for("react.transitional.element"),Px=Symbol.for("react.portal"),Dx=Symbol.for(
"react.fragment"),Mx=Symbol.for("react.strict_mode"),jx=Symbol.for("react.profiler"),Lx=Symbol.for("react.consumer"),Ux=Symbol.
for("react.context"),Fx=Symbol.for("react.forward_ref"),Bx=Symbol.for("react.suspense"),Wx=Symbol.for("react.memo"),Py=Symbol.
for("react.lazy"),Ry=Symbol.iterator;function Hx(e){return e===null||typeof e!="object"?null:(e=Ry&&e[Ry]||e["@@iterator"],
typeof e=="function"?e:null)}var Dy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},
enqueueSetState:function(){}},My=Object.assign,jy={};function gi(e,t,r){this.props=e,this.context=t,this.refs=jy,this.updater=
r||Dy}gi.prototype.isReactComponent={};gi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&
e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variabl\
es.");this.updater.enqueueSetState(this,e,t,"setState")};gi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(
this,e,"forceUpdate")};function Ly(){}Ly.prototype=gi.prototype;function Wd(e,t,r){this.props=e,this.context=t,this.refs=
jy,this.updater=r||Dy}var Hd=Wd.prototype=new Ly;Hd.constructor=Wd;My(Hd,gi.prototype);Hd.isPureReactComponent=!0;var Iy=Array.
isArray,Xe={H:null,A:null,T:null,S:null,V:null},Uy=Object.prototype.hasOwnProperty;function qd(e,t,r,n,a,i){return r=i.ref,
{$$typeof:Bd,type:e,key:t,ref:r!==void 0?r:null,props:i}}function qx(e,t){return qd(e.type,t,void 0,void 0,void 0,e.props)}
function Vd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Bd}function Vx(e){var t={"=":"=0",":":"=2"};return"$"+e.
replace(/[=:]/g,function(r){return t[r]})}var Oy=/\/+/g;function Fd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?
Vx(""+e.key):t.toString(36)}function Cy(){}function zx(e){switch(e.status){case"fulfilled":return e.value;case"rejected":
throw e.reason;default:switch(typeof e.status=="string"?e.then(Cy,Cy):(e.status="pending",e.then(function(t){e.status===
"pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"\
fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function mi(e,t,r,n,a){var i=typeof e;(i==="undefined"||
i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"\
object":switch(e.$$typeof){case Bd:case Px:o=!0;break;case Py:return o=e._init,mi(o(e._payload),t,r,n,a)}}if(o)return a=
a(e),o=n===""?"."+Fd(e,0):n,Iy(a)?(r="",o!=null&&(r=o.replace(Oy,"$&/")+"/"),mi(a,t,r,"",function(c){return c})):a!=null&&
(Vd(a)&&(a=qx(a,r+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(Oy,"$&/")+"/")+o)),t.push(a)),1;o=0;var s=n===""?
".":n+":";if(Iy(e))for(var l=0;l<e.length;l++)n=e[l],i=s+Fd(n,l),o+=mi(n,t,r,i,a);else if(l=Hx(e),typeof l=="function")for(e=
l.call(e),l=0;!(n=e.next()).done;)n=n.value,i=s+Fd(n,l++),o+=mi(n,t,r,i,a);else if(i==="object"){if(typeof e.then=="func\
tion")return mi(zx(e),t,r,n,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object O\
bject]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use a\
n array instead.")}return o}function Hl(e,t,r){if(e==null)return e;var n=[],a=0;return mi(e,n,"","",function(i){return t.
call(r,i,a++)}),n}function Yx(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===
-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&
(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ny=typeof reportError=="function"?
reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("e\
rror",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(
e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.
emit("uncaughtException",e);return}console.error(e)};function Kx(){}ge.Children={map:Hl,forEach:function(e,t,r){Hl(e,function(){
t.apply(this,arguments)},r)},count:function(e){var t=0;return Hl(e,function(){t++}),t},toArray:function(e){return Hl(e,function(t){
return t})||[]},only:function(e){if(!Vd(e))throw Error("React.Children.only expected to receive a single React element c\
hild.");return e}};ge.Component=gi;ge.Fragment=Dx;ge.Profiler=jx;ge.PureComponent=Wd;ge.StrictMode=Mx;ge.Suspense=Bx;ge.
__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xe;ge.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Xe.
H.useMemoCache(e)}};ge.cache=function(e){return function(){return e.apply(null,arguments)}};ge.cloneElement=function(e,t,r){
if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=My({},e.props),a=e.key,i=void 0;
if(t!=null)for(o in t.ref!==void 0&&(i=void 0),t.key!==void 0&&(a=""+t.key),t)!Uy.call(t,o)||o==="key"||o==="__self"||o===
"__source"||o==="ref"&&t.ref===void 0||(n[o]=t[o]);var o=arguments.length-2;if(o===1)n.children=r;else if(1<o){for(var s=Array(
o),l=0;l<o;l++)s[l]=arguments[l+2];n.children=s}return qd(e.type,a,void 0,void 0,i,n)};ge.createContext=function(e){return e=
{$$typeof:Ux,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Lx,
_context:e},e};ge.createElement=function(e,t,r){var n,a={},i=null;if(t!=null)for(n in t.key!==void 0&&(i=""+t.key),t)Uy.
call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(a[n]=t[n]);var o=arguments.length-2;if(o===1)a.children=r;else if(1<
o){for(var s=Array(o),l=0;l<o;l++)s[l]=arguments[l+2];a.children=s}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)a[n]===
void 0&&(a[n]=o[n]);return qd(e,i,void 0,void 0,null,a)};ge.createRef=function(){return{current:null}};ge.forwardRef=function(e){
return{$$typeof:Fx,render:e}};ge.isValidElement=Vd;ge.lazy=function(e){return{$$typeof:Py,_payload:{_status:-1,_result:e},
_init:Yx}};ge.memo=function(e,t){return{$$typeof:Wx,type:e,compare:t===void 0?null:t}};ge.startTransition=function(e){var t=Xe.
T,r={};Xe.T=r;try{var n=e(),a=Xe.S;a!==null&&a(r,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Kx,Ny)}catch(i){
Ny(i)}finally{Xe.T=t}};ge.unstable_useCacheRefresh=function(){return Xe.H.useCacheRefresh()};ge.use=function(e){return Xe.
H.use(e)};ge.useActionState=function(e,t,r){return Xe.H.useActionState(e,t,r)};ge.useCallback=function(e,t){return Xe.H.
useCallback(e,t)};ge.useContext=function(e){return Xe.H.useContext(e)};ge.useDebugValue=function(){};ge.useDeferredValue=
function(e,t){return Xe.H.useDeferredValue(e,t)};ge.useEffect=function(e,t,r){var n=Xe.H;if(typeof r=="function")throw Error(
"useEffect CRUD overload is not enabled in this build of React.");return n.useEffect(e,t)};ge.useId=function(){return Xe.
H.useId()};ge.useImperativeHandle=function(e,t,r){return Xe.H.useImperativeHandle(e,t,r)};ge.useInsertionEffect=function(e,t){
return Xe.H.useInsertionEffect(e,t)};ge.useLayoutEffect=function(e,t){return Xe.H.useLayoutEffect(e,t)};ge.useMemo=function(e,t){
return Xe.H.useMemo(e,t)};ge.useOptimistic=function(e,t){return Xe.H.useOptimistic(e,t)};ge.useReducer=function(e,t,r){return Xe.
H.useReducer(e,t,r)};ge.useRef=function(e){return Xe.H.useRef(e)};ge.useState=function(e){return Xe.H.useState(e)};ge.useSyncExternalStore=
function(e,t,r){return Xe.H.useSyncExternalStore(e,t,r)};ge.useTransition=function(){return Xe.H.useTransition()};ge.version=
"19.1.0"});var By=qe((fe,ql)=>{"use strict";process.env.NODE_ENV!=="production"&&function(){function e(y,_){Object.defineProperty(n.
prototype,y,{get:function(){console.warn("%s(...) is deprecated in plain JavaScript React classes. %s",_[0],_[1])}})}function t(y){
return y===null||typeof y!="object"?null:(y=yn&&y[yn]||y["@@iterator"],typeof y=="function"?y:null)}function r(y,_){y=(y=
y.constructor)&&(y.displayName||y.name)||"ReactClass";var U=y+"."+_;qa[U]||(console.error("Can't call %s on a component \
that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.stat\
e` directly or define a `state = {};` class property with the desired state in the %s component.",_,y),qa[U]=!0)}function n(y,_,U){
this.props=y,this.context=_,this.refs=Qc,this.updater=U||Ks}function a(){}function i(y,_,U){this.props=y,this.context=_,
this.refs=Qc,this.updater=U||Ks}function o(y){return""+y}function s(y){try{o(y);var _=!1}catch{_=!0}if(_){_=console;var U=_.
error,H=typeof Symbol=="function"&&Symbol.toStringTag&&y[Symbol.toStringTag]||y.constructor.name||"Object";return U.call(
_,"The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",H),o(y)}}function l(y){
if(y==null)return null;if(typeof y=="function")return y.$$typeof===KT?null:y.displayName||y.name||null;if(typeof y=="str\
ing")return y;switch(y){case Bt:return"Fragment";case M:return"Profiler";case da:return"StrictMode";case Vr:return"Suspe\
nse";case Or:return"SuspenseList";case St:return"Activity"}if(typeof y=="object")switch(typeof y.tag=="number"&&console.
error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),
y.$$typeof){case tt:return"Portal";case He:return(y.displayName||"Context")+".Provider";case pe:return(y._context.displayName||
"Context")+".Consumer";case gt:var _=y.render;return y=y.displayName,y||(y=_.displayName||_.name||"",y=y!==""?"ForwardRe\
f("+y+")":"ForwardRef"),y;case pa:return _=y.displayName||null,_!==null?_:l(y.type)||"Memo";case Wn:_=y._payload,y=y._init;
try{return l(y(_))}catch{}}return null}function c(y){if(y===Bt)return"<>";if(typeof y=="object"&&y!==null&&y.$$typeof===
Wn)return"<...>";try{var _=l(y);return _?"<"+_+">":"<...>"}catch{return"<...>"}}function u(){var y=xe.A;return y===null?
null:y.getOwner()}function d(){return Error("react-stack-top-frame")}function f(y){if(Js.call(y,"key")){var _=Object.getOwnPropertyDescriptor(
y,"key").get;if(_&&_.isReactWarning)return!1}return y.key!==void 0}function h(y,_){function U(){lh||(lh=!0,console.error(
"%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same \
value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",_))}U.
isReactWarning=!0,Object.defineProperty(y,"key",{get:U,configurable:!0})}function v(){var y=l(this.type);return uh[y]||(uh[y]=
!0,console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the \
JSX Element type in a future release.")),y=this.props.ref,y!==void 0?y:null}function b(y,_,U,H,Q,_e,ve,Fe){return U=_e.ref,
y={$$typeof:Ze,type:y,key:_,props:_e,_owner:Q},(U!==void 0?U:null)!==null?Object.defineProperty(y,"ref",{enumerable:!1,get:v}):
Object.defineProperty(y,"ref",{enumerable:!1,value:null}),y._store={},Object.defineProperty(y._store,"validated",{configurable:!1,
enumerable:!1,writable:!0,value:0}),Object.defineProperty(y,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),
Object.defineProperty(y,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:ve}),Object.defineProperty(y,"_de\
bugTask",{configurable:!1,enumerable:!1,writable:!0,value:Fe}),Object.freeze&&(Object.freeze(y.props),Object.freeze(y)),
y}function T(y,_){return _=b(y.type,_,void 0,void 0,y._owner,y.props,y._debugStack,y._debugTask),y._store&&(_._store.validated=
y._store.validated),_}function k(y){return typeof y=="object"&&y!==null&&y.$$typeof===Ze}function S(y){var _={"=":"=0","\
:":"=2"};return"$"+y.replace(/[=:]/g,function(U){return _[U]})}function $(y,_){return typeof y=="object"&&y!==null&&y.key!=
null?(s(y.key),S(""+y.key)):_.toString(36)}function N(){}function A(y){switch(y.status){case"fulfilled":return y.value;case"\
rejected":throw y.reason;default:switch(typeof y.status=="string"?y.then(N,N):(y.status="pending",y.then(function(_){y.status===
"pending"&&(y.status="fulfilled",y.value=_)},function(_){y.status==="pending"&&(y.status="rejected",y.reason=_)})),y.status){case"\
fulfilled":return y.value;case"rejected":throw y.reason}}throw y}function L(y,_,U,H,Q){var _e=typeof y;(_e==="undefined"||
_e==="boolean")&&(y=null);var ve=!1;if(y===null)ve=!0;else switch(_e){case"bigint":case"string":case"number":ve=!0;break;case"\
object":switch(y.$$typeof){case Ze:case tt:ve=!0;break;case Wn:return ve=y._init,L(ve(y._payload),_,U,H,Q)}}if(ve){ve=y,
Q=Q(ve);var Fe=H===""?"."+$(ve,0):H;return oh(Q)?(U="",Fe!=null&&(U=Fe.replace(ph,"$&/")+"/"),L(Q,_,U,"",function(Hn){return Hn})):
Q!=null&&(k(Q)&&(Q.key!=null&&(ve&&ve.key===Q.key||s(Q.key)),U=T(Q,U+(Q.key==null||ve&&ve.key===Q.key?"":(""+Q.key).replace(
ph,"$&/")+"/")+Fe),H!==""&&ve!=null&&k(ve)&&ve.key==null&&ve._store&&!ve._store.validated&&(U._store.validated=2),Q=U),_.
push(Q)),1}if(ve=0,Fe=H===""?".":H+":",oh(y))for(var ke=0;ke<y.length;ke++)H=y[ke],_e=Fe+$(H,ke),ve+=L(H,_,U,_e,Q);else if(ke=
t(y),typeof ke=="function")for(ke===y.entries&&(dh||console.warn("Using Maps as children is not supported. Use an array \
of keyed ReactElements instead."),dh=!0),y=ke.call(y),ke=0;!(H=y.next()).done;)H=H.value,_e=Fe+$(H,ke++),ve+=L(H,_,U,_e,
Q);else if(_e==="object"){if(typeof y.then=="function")return L(A(y),_,U,H,Q);throw _=String(y),Error("Objects are not v\
alid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":_)+"). If you \
meant to render a collection of children, use an array instead.")}return ve}function B(y,_,U){if(y==null)return y;var H=[],
Q=0;return L(y,H,"","",function(_e){return _.call(U,_e,Q++)}),H}function G(y){if(y._status===-1){var _=y._result;_=_(),_.
then(function(U){(y._status===0||y._status===-1)&&(y._status=1,y._result=U)},function(U){(y._status===0||y._status===-1)&&
(y._status=2,y._result=U)}),y._status===-1&&(y._status=0,y._result=_)}if(y._status===1)return _=y._result,_===void 0&&console.
error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`,_),"default"in _||console.error(`lazy: Expected the result of \
a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`,_),_.default;throw y._result}function W(){var y=xe.H;return y===
null&&console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could \
happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`),y}function he(){}function ne(y){
if(Zs===null)try{var _=("require"+Math.random()).slice(0,7);Zs=(ql&&ql[_]).call(ql,"timers").setImmediate}catch{Zs=function(H){
hh===!1&&(hh=!0,typeof MessageChannel>"u"&&console.error("This browser does not have a MessageChannel implementation, so\
 enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/iss\
ues if you encounter this warning."));var Q=new MessageChannel;Q.port1.onmessage=H,Q.port2.postMessage(void 0)}}return Zs(
y)}function X(y){return 1<y.length&&typeof AggregateError=="function"?new AggregateError(y):y[0]}function Ie(y,_){_!==Xs-
1&&console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls\
 before making a new one. "),Xs=_}function Te(y,_,U){var H=xe.actQueue;if(H!==null)if(H.length!==0)try{Je(H),ne(function(){
return Te(y,_,U)});return}catch(Q){xe.thrownErrors.push(Q)}else xe.actQueue=null;0<xe.thrownErrors.length?(H=X(xe.thrownErrors),
xe.thrownErrors.length=0,U(H)):_(y)}function Je(y){if(!eu){eu=!0;var _=0;try{for(;_<y.length;_++){var U=y[_];do{xe.didUsePromise=
!1;var H=U(!1);if(H!==null){if(xe.didUsePromise){y[_]=U,y.splice(0,_);return}U=H}else break}while(!0)}y.length=0}catch(Q){
y.splice(0,_+1),xe.thrownErrors.push(Q)}finally{eu=!1}}}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.
registerInternalModuleStart=="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var Ze=Symbol.
for("react.transitional.element"),tt=Symbol.for("react.portal"),Bt=Symbol.for("react.fragment"),da=Symbol.for("react.str\
ict_mode"),M=Symbol.for("react.profiler");Symbol.for("react.provider");var pe=Symbol.for("react.consumer"),He=Symbol.for(
"react.context"),gt=Symbol.for("react.forward_ref"),Vr=Symbol.for("react.suspense"),Or=Symbol.for("react.suspense_list"),
pa=Symbol.for("react.memo"),Wn=Symbol.for("react.lazy"),St=Symbol.for("react.activity"),yn=Symbol.iterator,qa={},Ks={isMounted:function(){
return!1},enqueueForceUpdate:function(y){r(y,"forceUpdate")},enqueueReplaceState:function(y){r(y,"replaceState")},enqueueSetState:function(y){
r(y,"setState")}},ih=Object.assign,Qc={};Object.freeze(Qc),n.prototype.isReactComponent={},n.prototype.setState=function(y,_){
if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("takes an object of state variables to update or a func\
tion which returns an object of state variables.");this.updater.enqueueSetState(this,y,_,"setState")},n.prototype.forceUpdate=
function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};var Cr={isMounted:["isMounted","Instead, make sure to\
 clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],replaceState:["replaceSt\
ate","Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]},Gs;for(Gs in Cr)
Cr.hasOwnProperty(Gs)&&e(Gs,Cr[Gs]);a.prototype=n.prototype,Cr=i.prototype=new a,Cr.constructor=i,ih(Cr,n.prototype),Cr.
isPureReactComponent=!0;var oh=Array.isArray,KT=Symbol.for("react.client.reference"),xe={H:null,A:null,T:null,S:null,V:null,
actQueue:null,isBatchingLegacy:!1,didScheduleLegacyUpdate:!1,didUsePromise:!1,thrownErrors:[],getCurrentStack:null,recentlyCreatedOwnerStacks:0},
Js=Object.prototype.hasOwnProperty,sh=console.createTask?console.createTask:function(){return null};Cr={"react-stack-bot\
tom-frame":function(y){return y()}};var lh,ch,uh={},GT=Cr["react-stack-bottom-frame"].bind(Cr,d)(),JT=sh(c(d)),dh=!1,ph=/\/+/g,
fh=typeof reportError=="function"?reportError:function(y){if(typeof window=="object"&&typeof window.ErrorEvent=="functio\
n"){var _=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof y=="object"&&y!==null&&typeof y.message==
"string"?String(y.message):String(y),error:y});if(!window.dispatchEvent(_))return}else if(typeof process=="object"&&typeof process.
emit=="function"){process.emit("uncaughtException",y);return}console.error(y)},hh=!1,Zs=null,Xs=0,Qs=!1,eu=!1,mh=typeof queueMicrotask==
"function"?function(y){queueMicrotask(function(){return queueMicrotask(y)})}:ne;Cr=Object.freeze({__proto__:null,c:function(y){
return W().useMemoCache(y)}}),fe.Children={map:B,forEach:function(y,_,U){B(y,function(){_.apply(this,arguments)},U)},count:function(y){
var _=0;return B(y,function(){_++}),_},toArray:function(y){return B(y,function(_){return _})||[]},only:function(y){if(!k(
y))throw Error("React.Children.only expected to receive a single React element child.");return y}},fe.Component=n,fe.Fragment=
Bt,fe.Profiler=M,fe.PureComponent=i,fe.StrictMode=da,fe.Suspense=Vr,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=
xe,fe.__COMPILER_RUNTIME=Cr,fe.act=function(y){var _=xe.actQueue,U=Xs;Xs++;var H=xe.actQueue=_!==null?_:[],Q=!1;try{var _e=y()}catch(ke){
xe.thrownErrors.push(ke)}if(0<xe.thrownErrors.length)throw Ie(_,U),y=X(xe.thrownErrors),xe.thrownErrors.length=0,y;if(_e!==
null&&typeof _e=="object"&&typeof _e.then=="function"){var ve=_e;return mh(function(){Q||Qs||(Qs=!0,console.error("You c\
alled act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act cal\
ls and mixing their scopes. You should - await act(async () => ...);"))}),{then:function(ke,Hn){Q=!0,ve.then(function(Va){
if(Ie(_,U),U===0){try{Je(H),ne(function(){return Te(Va,ke,Hn)})}catch(XT){xe.thrownErrors.push(XT)}if(0<xe.thrownErrors.
length){var ZT=X(xe.thrownErrors);xe.thrownErrors.length=0,Hn(ZT)}}else ke(Va)},function(Va){Ie(_,U),0<xe.thrownErrors.length&&
(Va=X(xe.thrownErrors),xe.thrownErrors.length=0),Hn(Va)})}}}var Fe=_e;if(Ie(_,U),U===0&&(Je(H),H.length!==0&&mh(function(){
Q||Qs||(Qs=!0,console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testi\
ng React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"))}),xe.actQueue=
null),0<xe.thrownErrors.length)throw y=X(xe.thrownErrors),xe.thrownErrors.length=0,y;return{then:function(ke,Hn){Q=!0,U===
0?(xe.actQueue=H,ne(function(){return Te(Fe,ke,Hn)})):ke(Fe)}}},fe.cache=function(y){return function(){return y.apply(null,
arguments)}},fe.captureOwnerStack=function(){var y=xe.getCurrentStack;return y===null?null:y()},fe.cloneElement=function(y,_,U){
if(y==null)throw Error("The argument must be a React element, but you passed "+y+".");var H=ih({},y.props),Q=y.key,_e=y.
_owner;if(_!=null){var ve;e:{if(Js.call(_,"ref")&&(ve=Object.getOwnPropertyDescriptor(_,"ref").get)&&ve.isReactWarning){
ve=!1;break e}ve=_.ref!==void 0}ve&&(_e=u()),f(_)&&(s(_.key),Q=""+_.key);for(Fe in _)!Js.call(_,Fe)||Fe==="key"||Fe==="_\
_self"||Fe==="__source"||Fe==="ref"&&_.ref===void 0||(H[Fe]=_[Fe])}var Fe=arguments.length-2;if(Fe===1)H.children=U;else if(1<
Fe){ve=Array(Fe);for(var ke=0;ke<Fe;ke++)ve[ke]=arguments[ke+2];H.children=ve}for(H=b(y.type,Q,void 0,void 0,_e,H,y._debugStack,
y._debugTask),Q=2;Q<arguments.length;Q++)_e=arguments[Q],k(_e)&&_e._store&&(_e._store.validated=1);return H},fe.createContext=
function(y){return y={$$typeof:He,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null},y.Provider=
y,y.Consumer={$$typeof:pe,_context:y},y._currentRenderer=null,y._currentRenderer2=null,y},fe.createElement=function(y,_,U){
for(var H=2;H<arguments.length;H++){var Q=arguments[H];k(Q)&&Q._store&&(Q._store.validated=1)}if(H={},Q=null,_!=null)for(ke in ch||
!("__self"in _)||"key"in _||(ch=!0,console.warn("Your app (or one of its dependencies) is using an outdated JSX transfor\
m. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")),f(_)&&(s(_.key),
Q=""+_.key),_)Js.call(_,ke)&&ke!=="key"&&ke!=="__self"&&ke!=="__source"&&(H[ke]=_[ke]);var _e=arguments.length-2;if(_e===
1)H.children=U;else if(1<_e){for(var ve=Array(_e),Fe=0;Fe<_e;Fe++)ve[Fe]=arguments[Fe+2];Object.freeze&&Object.freeze(ve),
H.children=ve}if(y&&y.defaultProps)for(ke in _e=y.defaultProps,_e)H[ke]===void 0&&(H[ke]=_e[ke]);Q&&h(H,typeof y=="funct\
ion"?y.displayName||y.name||"Unknown":y);var ke=1e4>xe.recentlyCreatedOwnerStacks++;return b(y,Q,void 0,void 0,u(),H,ke?
Error("react-stack-top-frame"):GT,ke?sh(c(y)):JT)},fe.createRef=function(){var y={current:null};return Object.seal(y),y},
fe.forwardRef=function(y){y!=null&&y.$$typeof===pa?console.error("forwardRef requires a render function but received a `\
memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."):typeof y!="function"?console.error("forw\
ardRef requires a render function but was given %s.",y===null?"null":typeof y):y.length!==0&&y.length!==2&&console.error(
"forwardRef render functions accept exactly two parameters: props and ref. %s",y.length===1?"Did you forget to use the r\
ef parameter?":"Any additional parameter will be undefined."),y!=null&&y.defaultProps!=null&&console.error("forwardRef r\
ender functions do not support defaultProps. Did you accidentally pass a React component?");var _={$$typeof:gt,render:y},
U;return Object.defineProperty(_,"displayName",{enumerable:!1,configurable:!0,get:function(){return U},set:function(H){U=
H,y.name||y.displayName||(Object.defineProperty(y,"name",{value:H}),y.displayName=H)}}),_},fe.isValidElement=k,fe.lazy=function(y){
return{$$typeof:Wn,_payload:{_status:-1,_result:y},_init:G}},fe.memo=function(y,_){y==null&&console.error("memo: The fir\
st argument must be a component. Instead received: %s",y===null?"null":typeof y),_={$$typeof:pa,type:y,compare:_===void 0?
null:_};var U;return Object.defineProperty(_,"displayName",{enumerable:!1,configurable:!0,get:function(){return U},set:function(H){
U=H,y.name||y.displayName||(Object.defineProperty(y,"name",{value:H}),y.displayName=H)}}),_},fe.startTransition=function(y){
var _=xe.T,U={};xe.T=U,U._updatedFibers=new Set;try{var H=y(),Q=xe.S;Q!==null&&Q(U,H),typeof H=="object"&&H!==null&&typeof H.
then=="function"&&H.then(he,fh)}catch(_e){fh(_e)}finally{_===null&&U._updatedFibers&&(y=U._updatedFibers.size,U._updatedFibers.
clear(),10<y&&console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription \
please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")),xe.T=_}},fe.unstable_useCacheRefresh=
function(){return W().useCacheRefresh()},fe.use=function(y){return W().use(y)},fe.useActionState=function(y,_,U){return W().
useActionState(y,_,U)},fe.useCallback=function(y,_){return W().useCallback(y,_)},fe.useContext=function(y){var _=W();return y.
$$typeof===pe&&console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to\
 call useContext(Context) instead?"),_.useContext(y)},fe.useDebugValue=function(y,_){return W().useDebugValue(y,_)},fe.useDeferredValue=
function(y,_){return W().useDeferredValue(y,_)},fe.useEffect=function(y,_,U){y==null&&console.warn("React Hook useEffect\
 requires an effect callback. Did you forget to pass a callback to the hook?");var H=W();if(typeof U=="function")throw Error(
"useEffect CRUD overload is not enabled in this build of React.");return H.useEffect(y,_)},fe.useId=function(){return W().
useId()},fe.useImperativeHandle=function(y,_,U){return W().useImperativeHandle(y,_,U)},fe.useInsertionEffect=function(y,_){
return y==null&&console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callba\
ck to the hook?"),W().useInsertionEffect(y,_)},fe.useLayoutEffect=function(y,_){return y==null&&console.warn("React Hook\
 useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"),W().useLayoutEffect(y,_)},
fe.useMemo=function(y,_){return W().useMemo(y,_)},fe.useOptimistic=function(y,_){return W().useOptimistic(y,_)},fe.useReducer=
function(y,_,U){return W().useReducer(y,_,U)},fe.useRef=function(y){return W().useRef(y)},fe.useState=function(y){return W().
useState(y)},fe.useSyncExternalStore=function(y,_,U){return W().useSyncExternalStore(y,_,U)},fe.useTransition=function(){
return W().useTransition()},fe.version="19.1.0",typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.
registerInternalModuleStop=="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())}()});var Ln=qe((x6,zd)=>{"use strict";process.env.NODE_ENV==="production"?zd.exports=Fy():zd.exports=By()});var Hy=qe(Vl=>{"use strict";var Gx=Symbol.for("react.transitional.element"),Jx=Symbol.for("react.fragment");function Wy(e,t,r){
var n=null;if(r!==void 0&&(n=""+r),t.key!==void 0&&(n=""+t.key),"key"in t){r={};for(var a in t)a!=="key"&&(r[a]=t[a])}else
r=t;return t=r.ref,{$$typeof:Gx,type:e,key:n,ref:t!==void 0?t:null,props:r}}Vl.Fragment=Jx;Vl.jsx=Wy;Vl.jsxs=Wy});var qy=qe(zl=>{"use strict";process.env.NODE_ENV!=="production"&&function(){function e(M){if(M==null)return null;if(typeof M==
"function")return M.$$typeof===he?null:M.displayName||M.name||null;if(typeof M=="string")return M;switch(M){case b:return"\
Fragment";case k:return"Profiler";case T:return"StrictMode";case A:return"Suspense";case L:return"SuspenseList";case W:return"\
Activity"}if(typeof M=="object")switch(typeof M.tag=="number"&&console.error("Received an unexpected object in getCompon\
entNameFromType(). This is likely a bug in React. Please file an issue."),M.$$typeof){case v:return"Portal";case $:return(M.
displayName||"Context")+".Provider";case S:return(M._context.displayName||"Context")+".Consumer";case N:var pe=M.render;
return M=M.displayName,M||(M=pe.displayName||pe.name||"",M=M!==""?"ForwardRef("+M+")":"ForwardRef"),M;case B:return pe=M.
displayName||null,pe!==null?pe:e(M.type)||"Memo";case G:pe=M._payload,M=M._init;try{return e(M(pe))}catch{}}return null}
function t(M){return""+M}function r(M){try{t(M);var pe=!1}catch{pe=!0}if(pe){pe=console;var He=pe.error,gt=typeof Symbol==
"function"&&Symbol.toStringTag&&M[Symbol.toStringTag]||M.constructor.name||"Object";return He.call(pe,"The provided key \
is an unsupported type %s. This value must be coerced to a string before using it here.",gt),t(M)}}function n(M){if(M===
b)return"<>";if(typeof M=="object"&&M!==null&&M.$$typeof===G)return"<...>";try{var pe=e(M);return pe?"<"+pe+">":"<...>"}catch{
return"<...>"}}function a(){var M=ne.A;return M===null?null:M.getOwner()}function i(){return Error("react-stack-top-fram\
e")}function o(M){if(X.call(M,"key")){var pe=Object.getOwnPropertyDescriptor(M,"key").get;if(pe&&pe.isReactWarning)return!1}
return M.key!==void 0}function s(M,pe){function He(){Je||(Je=!0,console.error("%s: `key` is not a prop. Trying to access\
 it will result in `undefined` being returned. If you need to access the same value within the child component, you shou\
ld pass it as a different prop. (https://react.dev/link/special-props)",pe))}He.isReactWarning=!0,Object.defineProperty(
M,"key",{get:He,configurable:!0})}function l(){var M=e(this.type);return Ze[M]||(Ze[M]=!0,console.error("Accessing eleme\
nt.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future rele\
ase.")),M=this.props.ref,M!==void 0?M:null}function c(M,pe,He,gt,Vr,Or,pa,Wn){return He=Or.ref,M={$$typeof:h,type:M,key:pe,
props:Or,_owner:Vr},(He!==void 0?He:null)!==null?Object.defineProperty(M,"ref",{enumerable:!1,get:l}):Object.defineProperty(
M,"ref",{enumerable:!1,value:null}),M._store={},Object.defineProperty(M._store,"validated",{configurable:!1,enumerable:!1,
writable:!0,value:0}),Object.defineProperty(M,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.
defineProperty(M,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:pa}),Object.defineProperty(M,"_debugTask",
{configurable:!1,enumerable:!1,writable:!0,value:Wn}),Object.freeze&&(Object.freeze(M.props),Object.freeze(M)),M}function u(M,pe,He,gt,Vr,Or,pa,Wn){
var St=pe.children;if(St!==void 0)if(gt)if(Ie(St)){for(gt=0;gt<St.length;gt++)d(St[gt]);Object.freeze&&Object.freeze(St)}else
console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or Rea\
ct.jsxDEV. Use the Babel transform instead.");else d(St);if(X.call(pe,"key")){St=e(M);var yn=Object.keys(pe).filter(function(Ks){
return Ks!=="key"});gt=0<yn.length?"{key: someKey, "+yn.join(": ..., ")+": ...}":"{key: someKey}",da[St+gt]||(yn=0<yn.length?
"{"+yn.join(": ..., ")+": ...}":"{}",console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,gt,St,yn,St),da[St+gt]=!0)}if(St=null,He!==void 0&&(r(He),St=""+He),o(pe)&&(r(pe.key),
St=""+pe.key),"key"in pe){He={};for(var qa in pe)qa!=="key"&&(He[qa]=pe[qa])}else He=pe;return St&&s(He,typeof M=="funct\
ion"?M.displayName||M.name||"Unknown":M),c(M,St,Or,Vr,a(),He,pa,Wn)}function d(M){typeof M=="object"&&M!==null&&M.$$typeof===
h&&M._store&&(M._store.validated=1)}var f=Ln(),h=Symbol.for("react.transitional.element"),v=Symbol.for("react.portal"),b=Symbol.
for("react.fragment"),T=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler");Symbol.for("react.provider");var S=Symbol.
for("react.consumer"),$=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),L=Symbol.
for("react.suspense_list"),B=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),he=Symbol.
for("react.client.reference"),ne=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=Object.prototype.hasOwnProperty,
Ie=Array.isArray,Te=console.createTask?console.createTask:function(){return null};f={"react-stack-bottom-frame":function(M){
return M()}};var Je,Ze={},tt=f["react-stack-bottom-frame"].bind(f,i)(),Bt=Te(n(i)),da={};zl.Fragment=b,zl.jsx=function(M,pe,He,gt,Vr){
var Or=1e4>ne.recentlyCreatedOwnerStacks++;return u(M,pe,He,!1,gt,Vr,Or?Error("react-stack-top-frame"):tt,Or?Te(n(M)):Bt)},
zl.jsxs=function(M,pe,He,gt,Vr){var Or=1e4>ne.recentlyCreatedOwnerStacks++;return u(M,pe,He,!0,gt,Vr,Or?Error("react-sta\
ck-top-frame"):tt,Or?Te(n(M)):Bt)}}()});var Yl=qe(($6,Yd)=>{"use strict";process.env.NODE_ENV==="production"?Yd.exports=Hy():Yd.exports=qy()});var Kd=qe(z=>{"use strict";Object.defineProperty(z,"__esModule",{value:!0});z.Allow=z.ALL=z.COLLECTION=z.ATOM=z.SPECIAL=
z.INF=z._INFINITY=z.INFINITY=z.NAN=z.BOOL=z.NULL=z.OBJ=z.ARR=z.NUM=z.STR=void 0;z.STR=1;z.NUM=2;z.ARR=4;z.OBJ=8;z.NULL=16;
z.BOOL=32;z.NAN=64;z.INFINITY=128;z._INFINITY=256;z.INF=z.INFINITY|z._INFINITY;z.SPECIAL=z.NULL|z.BOOL|z.INF|z.NAN;z.ATOM=
z.STR|z.NUM|z.SPECIAL;z.COLLECTION=z.ARR|z.OBJ;z.ALL=z.ATOM|z.COLLECTION;z.Allow={STR:z.STR,NUM:z.NUM,ARR:z.ARR,OBJ:z.OBJ,
NULL:z.NULL,BOOL:z.BOOL,NAN:z.NAN,INFINITY:z.INFINITY,_INFINITY:z._INFINITY,INF:z.INF,SPECIAL:z.SPECIAL,ATOM:z.ATOM,COLLECTION:z.
COLLECTION,ALL:z.ALL};z.default=z.Allow});var Gd=qe(Ot=>{"use strict";var Zx=Ot&&Ot.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),Xx=Ot&&Ot.__exportStar||function(e,t){
for(var r in e)r!=="default"&&!Object.prototype.hasOwnProperty.call(t,r)&&Zx(t,e,r)};Object.defineProperty(Ot,"__esModul\
e",{value:!0});Ot.Allow=Ot.MalformedJSON=Ot.PartialJSON=Ot.parseJSON=Ot.parse=void 0;var sr=Kd();Object.defineProperty(Ot,
"Allow",{enumerable:!0,get:function(){return sr.Allow}});Xx(Kd(),Ot);var Kl=class extends Error{};Ot.PartialJSON=Kl;var Gl=class extends Error{};
Ot.MalformedJSON=Gl;function Vy(e,t=sr.Allow.ALL){if(typeof e!="string")throw new TypeError(`expecting str, got ${typeof e}`);
if(!e.trim())throw new Error(`${e} is empty`);return Qx(e.trim(),t)}Ot.parseJSON=Vy;var Qx=(e,t)=>{let r=e.length,n=0,a=f=>{
throw new Kl(`${f} at position ${n}`)},i=f=>{throw new Gl(`${f} at position ${n}`)},o=()=>(d(),n>=r&&a("Unexpected end o\
f input"),e[n]==='"'?s():e[n]==="{"?l():e[n]==="["?c():e.substring(n,n+4)==="null"||sr.Allow.NULL&t&&r-n<4&&"null".startsWith(
e.substring(n))?(n+=4,null):e.substring(n,n+4)==="true"||sr.Allow.BOOL&t&&r-n<4&&"true".startsWith(e.substring(n))?(n+=4,
!0):e.substring(n,n+5)==="false"||sr.Allow.BOOL&t&&r-n<5&&"false".startsWith(e.substring(n))?(n+=5,!1):e.substring(n,n+8)===
"Infinity"||sr.Allow.INFINITY&t&&r-n<8&&"Infinity".startsWith(e.substring(n))?(n+=8,1/0):e.substring(n,n+9)==="-Infinity"||
sr.Allow._INFINITY&t&&1<r-n&&r-n<9&&"-Infinity".startsWith(e.substring(n))?(n+=9,-1/0):e.substring(n,n+3)==="NaN"||sr.Allow.
NAN&t&&r-n<3&&"NaN".startsWith(e.substring(n))?(n+=3,NaN):u()),s=()=>{let f=n,h=!1;for(n++;n<r&&(e[n]!=='"'||h&&e[n-1]===
"\\");)h=e[n]==="\\"?!h:!1,n++;if(e.charAt(n)=='"')try{return JSON.parse(e.substring(f,++n-Number(h)))}catch(v){i(String(
v))}else if(sr.Allow.STR&t)try{return JSON.parse(e.substring(f,n-Number(h))+'"')}catch{return JSON.parse(e.substring(f,e.
lastIndexOf("\\"))+'"')}a("Unterminated string literal")},l=()=>{n++,d();let f={};try{for(;e[n]!=="}";){if(d(),n>=r&&sr.
Allow.OBJ&t)return f;let h=s();d(),n++;try{let v=o();f[h]=v}catch(v){if(sr.Allow.OBJ&t)return f;throw v}d(),e[n]===","&&
n++}}catch{if(sr.Allow.OBJ&t)return f;a("Expected '}' at end of object")}return n++,f},c=()=>{n++;let f=[];try{for(;e[n]!==
"]";)f.push(o()),d(),e[n]===","&&n++}catch{if(sr.Allow.ARR&t)return f;a("Expected ']' at end of array")}return n++,f},u=()=>{
if(n===0){e==="-"&&i("Not sure what '-' is");try{return JSON.parse(e)}catch(h){if(sr.Allow.NUM&t)try{return JSON.parse(e.
substring(0,e.lastIndexOf("e")))}catch{}i(String(h))}}let f=n;for(e[n]==="-"&&n++;e[n]&&",]}".indexOf(e[n])===-1;)n++;n==
r&&!(sr.Allow.NUM&t)&&a("Unterminated number literal");try{return JSON.parse(e.substring(f,n))}catch{e.substring(f,n)===
"-"&&a("Not sure what '-' is");try{return JSON.parse(e.substring(f,e.lastIndexOf("e")))}catch(v){i(String(v))}}},d=()=>{
for(;n<r&&` 
\r	`.includes(e[n]);)n++};return o()},e_=Vy;Ot.parse=e_});import{fileURLToPath as qj}from"node:url";var Ue=ae(je(),1),ot=ae(je(),1);var sl={done:!1,hasNext:!1};function ku(e,...t){let r=e,n=t.map(i=>"lazy"in i?c1(i):void 0),a=0;for(;a<t.length;){if(n[a]===void 0||!u1(r)){let l=t[a];
r=l(r),a+=1;continue}let i=[];for(let l=a;l<t.length;l++){let c=n[l];if(c===void 0||(i.push(c),c.isSingle))break}let o=[];
for(let l of r)if(Rm(l,o,i))break;let{isSingle:s}=i.at(-1);r=s?o[0]:o,a+=i.length}return r}function Rm(e,t,r){if(r.length===
0)return t.push(e),!1;let n=e,a=sl,i=!1;for(let[o,s]of r.entries()){let{index:l,items:c}=s;if(c.push(n),a=s(n,l,c),s.index+=
1,a.hasNext){if(a.hasMany??!1){for(let u of a.next)if(Rm(u,t,r.slice(o+1)))return!0;return i}n=a.next}if(!a.hasNext)break;
a.done&&(i=!0)}return a.hasNext&&t.push(n),i}function c1(e){let{lazy:t,lazyArgs:r}=e,n=t(...r);return Object.assign(n,{isSingle:t.
single??!1,index:0,items:[]})}function u1(e){return typeof e=="string"||typeof e=="object"&&e!==null&&Symbol.iterator in
e}function Im(e,t){let r=t.length-e.length;if(r===1){let[n,...a]=t;return ku(n,{lazy:e,lazyArgs:a})}if(r===0){let n={lazy:e,
lazyArgs:t};return Object.assign(a=>ku(a,n),n)}throw new Error("Wrong number of arguments")}function Om(e,t,r){let n=a=>e(a,...t);return r===void 0?n:Object.assign(n,{lazy:r,lazyArgs:t})}function Pt(e,t,r){let n=e.length-t.length;if(n===0)return e(...t);if(n===1)return Om(e,t,r);throw new Error("Wrong numb\
er of arguments")}function Su(...e){return Pt(d1,e)}function d1(e,t){if(e<1)return[];let r=Number.isInteger(e)?e:Math.floor(e),n=new Array(
r);for(let a=0;a<r;a++)n[a]=t(a);return n}function ya(...e){return Im(p1,e)}function p1(){let e=new Set;return t=>e.has(t)?sl:(e.add(t),{done:!1,hasNext:!0,next:t})}function Eu(e,t,r){return typeof t=="number"||t===void 0?n=>n.split(e,t):e.split(t,r)}function wn(...e){return Pt(f1,e)}var f1=(e,t)=>e[t];function xu(...e){return Pt(h1,e)}function h1(e,t){let r={};for(let[n,a]of Object.entries(e)){let i=t(a,n,e);r[n]=i}return r}function Tn(e){if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype}function ll(...e){return Pt(m1,e)}var m1=e=>e.at(-1);function kn(e){return typeof e=="number"&&!Number.isNaN(e)}function _u(e){return typeof e=="object"&&e!==null}function Dt(e){return typeof e=="string"}function Au(e){return e===void 0?!0:typeof e=="string"||Array.isArray(e)?e.length===0:Object.keys(e).length===0}function to(e){return typeof e=="function"}function $u(e){return Array.isArray(e)}function Ru(e){return typeof e=="boolean"}function ro(e){return e!==void 0}function Sn(...e){return Pt(g1,e)}var g1=(e,t)=>{let r=new Map;for(let[n,a]of e.entries()){let i=t(a,n,e);if(i!==void 0){
let o=r.get(i);o===void 0&&(o=[],r.set(i,o)),o.push(a)}}return Object.fromEntries(r)};function Iu(...e){return Pt(no,e)}function no(e,t){if(e===t||Object.is(e,t))return!0;if(typeof e!="object"||typeof t!="o\
bject"||e===null||t===null||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;if(Array.isArray(e))return y1(e,
t);if(e instanceof Map)return v1(e,t);if(e instanceof Set)return b1(e,t);if(e instanceof Date)return e.getTime()===t.getTime();
if(e instanceof RegExp)return e.toString()===t.toString();if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let[
r,n]of Object.entries(e))if(!(r in t)||!no(n,t[r]))return!1;return!0}function y1(e,t){if(e.length!==t.length)return!1;for(let[
r,n]of e.entries())if(!no(n,t[r]))return!1;return!0}function v1(e,t){if(e.size!==t.size)return!1;for(let[r,n]of e.entries())
if(!t.has(r)||!no(n,t.get(r)))return!1;return!0}function b1(e,t){if(e.size!==t.size)return!1;let r=[...t];for(let n of e){
let a=!1;for(let[i,o]of r.entries())if(no(n,o)){a=!0,r.splice(i,1);break}if(!a)return!1}return!0}function Ou(){return w1}var w1=e=>e;function Ht(...e){return Pt(T1,e)}function T1(e,t){let r={};for(let[n,a]of e.entries()){let i=t(a,n,e);r[i]=a}return r}function Cu(...e){return Pt(k1,e)}var k1=e=>`${e[0]?.toUpperCase()??""}${e.slice(1)}`;var I=ae(Nm(),1),Sr=I.default.BigInt(0),ko=I.default.BigInt(1),Ed=I.default.BigInt(2),S1=I.default.BigInt(10),E1=I.default.
BigInt(24),x1=I.default.BigInt(60),_1=I.default.BigInt(1e3),Fo=I.default.BigInt(1e6),go=I.default.BigInt(1e9),hg=I.default.
multiply(I.default.BigInt(3600),go),A1=I.default.multiply(x1,go),Zn=I.default.multiply(hg,E1);function xn(e){return typeof e==
"bigint"?I.default.BigInt(e.toString(10)):e}function mg(e){return I.default.equal(I.default.remainder(e,Ed),Sr)}function va(e){
return I.default.lessThan(e,Sr)?I.default.unaryMinus(e):e}function dl(e,t){return I.default.lessThan(e,t)?-1:I.default.greaterThan(
e,t)?1:0}function so(e,t){return{quotient:I.default.divide(e,t),remainder:I.default.remainder(e,t)}}var Pm,Dm,ie="slot-e\
pochNanoSeconds",oe="slot-iso-date",Ye="slot-iso-date-time",at="slot-time",j="slot-calendar",gg="slot-date-brand",yg="sl\
ot-year-month-brand",vg="slot-month-day-brand",Ne="slot-time-zone",Yt="slot-years",Kt="slot-months",ur="slot-weeks",Gt="\
slot-days",Jt="slot-hours",Zt="slot-minutes",Xt="slot-seconds",Qt="slot-milliseconds",er="slot-microseconds",dr="slot-na\
noseconds",bg="date",wg="ym",Tg="md",kg="time",Sg="datetime",Eg="instant",Ra="original",Za="timezone-canonical",Lu="time\
zone-original",lo="calendar-id",xg="locale",Uu="options",_g=new WeakMap,Fu=Symbol.for("@@Temporal__GetSlots");(Pm=globalThis)[Fu]||
(Pm[Fu]=function(e){return _g.get(e)});var Al=globalThis[Fu],Bu=Symbol.for("@@Temporal__CreateSlots");(Dm=globalThis)[Bu]||
(Dm[Bu]=function(e){_g.set(e,Object.create(null))});var Mn=globalThis[Bu];function ir(e,...t){if(!e||typeof e!="object")
return!1;let r=Al(e);return!!r&&t.every(n=>n in r)}function g(e,t){let r=Al(e)?.[t];if(r===void 0)throw new TypeError(`M\
issing internal slot ${t}`);return r}function me(e,t,r){let n=Al(e);if(n===void 0)throw new TypeError("Missing slots for\
 the given container");if(n[t])throw new TypeError(`${t} already has set`);n[t]=r}var Wu={};function jn(e,t){Object.defineProperty(
e.prototype,Symbol.toStringTag,{value:t,writable:!1,enumerable:!1,configurable:!0});let r=Object.getOwnPropertyNames(e);
for(let a=0;a<r.length;a++){let i=r[a],o=Object.getOwnPropertyDescriptor(e,i);o.configurable&&o.enumerable&&(o.enumerable=
!1,Object.defineProperty(e,i,o))}let n=Object.getOwnPropertyNames(e.prototype);for(let a=0;a<n.length;a++){let i=n[a],o=Object.
getOwnPropertyDescriptor(e.prototype,i);o.configurable&&o.enumerable&&(o.enumerable=!1,Object.defineProperty(e.prototype,
i,o))}Hu(t,e),Hu(`${t}.prototype`,e.prototype)}function Hu(e,t){let r=`%${e}%`;if(Wu[r]!==void 0)throw new Error(`intrin\
sic ${e} already exists`);Wu[r]=t}function It(e){return Wu[e]}function Qa(e,t){let r=e;if(r===0)return{div:r,mod:r};let n=Math.
sign(r);r=Math.abs(r);let a=Math.trunc(1+Math.log10(r));if(t>=a)return{div:0*n,mod:n*r};if(t===0)return{div:n*r,mod:0*n};
let i=r.toPrecision(a);return{div:n*Number.parseInt(i.slice(0,a-t),10),mod:n*Number.parseInt(i.slice(a-t),10)}}function Nu(e,t,r){
let n=e,a=r;if(n===0)return a;let i=Math.sign(n)||Math.sign(a);n=Math.abs(n),a=Math.abs(a);let o=n.toPrecision(Math.trunc(
1+Math.log10(n)));if(a===0)return i*Number.parseInt(o+"0".repeat(t),10);let s=o+a.toPrecision(Math.trunc(1+Math.log10(a))).
padStart(t,"0");return i*Number.parseInt(s,10)}function $l(e,t){let r=t==="negative";switch(e){case"ceil":return r?"zero":
"infinity";case"floor":return r?"infinity":"zero";case"expand":return"infinity";case"trunc":return"zero";case"halfCeil":
return r?"half-zero":"half-infinity";case"halfFloor":return r?"half-infinity":"half-zero";case"halfExpand":return"half-i\
nfinity";case"halfTrunc":return"half-zero";case"halfEven":return"half-even"}}function Rl(e,t,r,n,a){return a==="zero"?e:
a==="infinity"?t:r<0?e:r>0?t:a==="half-zero"?e:a==="half-infinity"?t:n?e:t}var Be=class e{constructor(t){this.totalNs=xn(
t),this.sec=I.default.toNumber(I.default.divide(this.totalNs,go)),this.subsec=I.default.toNumber(I.default.remainder(this.
totalNs,go))}static validateNew(t,r){if(I.default.greaterThan(va(t),e.MAX))throw new RangeError(`${r} of duration time u\
nits cannot exceed ${e.MAX} s`);return new e(t)}static fromEpochNsDiff(t,r){let n=I.default.subtract(xn(t),xn(r));return new e(
n)}static fromComponents(t,r,n,a,i,o){let s=I.default.add(I.default.add(I.default.add(I.default.add(I.default.add(I.default.
BigInt(o),I.default.multiply(I.default.BigInt(i),_1)),I.default.multiply(I.default.BigInt(a),Fo)),I.default.multiply(I.default.
BigInt(n),go)),I.default.multiply(I.default.BigInt(r),A1)),I.default.multiply(I.default.BigInt(t),hg));return e.validateNew(
s,"total")}abs(){return new e(va(this.totalNs))}add(t){return e.validateNew(I.default.add(this.totalNs,t.totalNs),"sum")}add24HourDays(t){
return e.validateNew(I.default.add(this.totalNs,I.default.multiply(I.default.BigInt(t),Zn)),"sum")}addToEpochNs(t){return I.default.
add(xn(t),this.totalNs)}cmp(t){return dl(this.totalNs,t.totalNs)}divmod(t){let{quotient:r,remainder:n}=so(this.totalNs,I.default.
BigInt(t));return{quotient:I.default.toNumber(r),remainder:new e(n)}}fdiv(t){let r=xn(t),n=I.default.BigInt(r),{quotient:a,
remainder:i}=so(this.totalNs,n),o=[],s,l=(I.default.lessThan(this.totalNs,Sr)?-1:1)*Math.sign(I.default.toNumber(r));for(;!I.default.
equal(i,Sr)&&o.length<50;)i=I.default.multiply(i,S1),{quotient:s,remainder:i}=so(i,n),o.push(Math.abs(I.default.toNumber(
s)));return l*+(va(a).toString()+"."+o.join(""))}isZero(){return I.default.equal(this.totalNs,Sr)}round(t,r){let n=xn(t);
if(I.default.equal(n,ko))return this;let{quotient:a,remainder:i}=so(this.totalNs,n),o=I.default.lessThan(this.totalNs,Sr)?
"negative":"positive",s=I.default.multiply(va(a),n),l=I.default.add(s,n),c=dl(va(I.default.multiply(i,Ed)),n),u=$l(r,o),
d=I.default.equal(va(this.totalNs),s)?s:Rl(s,l,c,mg(a),u),f=o==="positive"?d:I.default.unaryMinus(d);return e.validateNew(
f,"rounding")}sign(){return this.cmp(new e(Sr))}subtract(t){return e.validateNew(I.default.subtract(this.totalNs,t.totalNs),
"difference")}};Be.MAX=I.default.BigInt("9007199254740991999999999"),Be.ZERO=new Be(Sr);var Mm=/[A-Za-z._][A-Za-z._0-9+-]*/,
Bo=new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${Mm.source})(?:\\/(?:${Mm.source}))*)`),
Ag=/(?:[+-]\d{6}|\d{4})/,pl=/(?:0[1-9]|1[0-2])/,qu=/(?:0[1-9]|[12]\d|3[01])/,$1=new RegExp(`(${Ag.source})(?:-(${pl.source}\
)-(${qu.source})|(${pl.source})(${qu.source}))`),$g=/(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/,
Rg=/((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/,Ig=new RegExp(`([zZ])|${Rg.
source}?`),ni=/\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g,R1=new RegExp([`^${$1.source}`,`(?:(?:[tT]\
|\\s+)${$g.source}(?:${Ig.source})?)?`,`(?:\\[!?(${Bo.source})\\])?`,`((?:${ni.source})*)$`].join("")),I1=new RegExp([`^\
[tT]?${$g.source}`,`(?:${Ig.source})?`,`(?:\\[!?${Bo.source}\\])?`,`((?:${ni.source})*)$`].join("")),O1=new RegExp(`^(${Ag.
source})-?(${pl.source})(?:\\[!?${Bo.source}\\])?((?:${ni.source})*)$`),C1=new RegExp(`^(?:--)?(${pl.source})-?(${qu.source}\
)(?:\\[!?${Bo.source}\\])?((?:${ni.source})*)$`),Pu=/(\d+)(?:[.,](\d{1,9}))?/,N1=new RegExp(`(?:${Pu.source}H)?(?:${Pu.source}\
M)?(?:${Pu.source}S)?`),P1=new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${N1.source}\
)?$`,"i"),Xn=864e5,fl=1e6*Xn,D1=6e10,Og=1e8*Xn,ai=Gr(Og),So=I.default.unaryMinus(ai),M1=I.default.add(I.default.subtract(
So,Zn),ko),j1=I.default.subtract(I.default.add(ai,Zn),ko),L1=146097*Xn,jm=-271821,Lm=275760,yo=Date.UTC(1847,0,1),U1=["i\
so8601","hebrew","islamic","islamic-umalqura","islamic-tbla","islamic-civil","islamic-rgsa","islamicc","persian","ethiop\
ic","ethioaa","ethiopic-amete-alem","coptic","chinese","dangi","roc","indian","buddhist","japanese","gregory"],F1=new Set(
["ACT","AET","AGT","ART","AST","BET","BST","CAT","CNT","CST","CTT","EAT","ECT","IET","IST","JST","MIT","NET","NST","PLT",
"PNT","PRT","PST","SST","VST"]);function it(e){return typeof e=="object"&&e!==null||typeof e=="function"}function Il(e){
if(typeof e=="bigint")throw new TypeError("Cannot convert BigInt to number");return Number(e)}function Ol(e){if(typeof e==
"symbol")throw new TypeError("Cannot convert a Symbol value to a String");return String(e)}function ce(e){let t=Il(e);if(t===
0)return 0;if(Number.isNaN(t)||t===1/0||t===-1/0)throw new RangeError("invalid number value");let r=Math.trunc(t);return r===
0?0:r}function Um(e,t){let r=ce(e);if(r<=0)throw t!==void 0?new RangeError(`property '${t}' cannot be a a number less th\
an one`):new RangeError("Cannot convert a number less than one to a positive integer");return r}function Yr(e){let t=Il(
e);if(Number.isNaN(t))throw new RangeError("not a number");if(t===1/0||t===-1/0)throw new RangeError("infinity is out of\
 range");if(!function(r){if(typeof r!="number"||Number.isNaN(r)||r===1/0||r===-1/0)return!1;let n=Math.abs(r);return Math.
floor(n)===n}(t))throw new RangeError(`unsupported fractional value ${e}`);return t===0?0:t}function Eo(e,t){return String(
e).padStart(t,"0")}function yt(e){if(typeof e!="string")throw new TypeError(`expected a string, not ${String(e)}`);return e}
function Vu(e,t){if(it(e)){let r=e?.toString();if(typeof r=="string"||typeof r=="number")return r;throw new TypeError("C\
annot convert object to primitive value")}return e}var zu=["era","eraYear","year","month","monthCode","day","hour","minu\
te","second","millisecond","microsecond","nanosecond","offset","timeZone"],B1={era:Ol,eraYear:ce,year:ce,month:Um,monthCode:function(e){
let t=yt(Vu(e));if(t.length<3||t.length>4||t[0]!=="M"||"0123456789".indexOf(t[1])===-1||"0123456789".indexOf(t[2])===-1||
t[1]+t[2]==="00"&&t[3]!=="L"||t[3]!=="L"&&t[3]!==void 0)throw new RangeError(`bad month code ${t}; must match M01-M99 or\
 M00L-M99L`);return t},day:Um,hour:ce,minute:ce,second:ce,millisecond:ce,microsecond:ce,nanosecond:ce,offset:function(e){
let t=yt(Vu(e));return fi(t),t},timeZone:nr},W1={hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},ii=[
["years","year","date"],["months","month","date"],["weeks","week","date"],["days","day","date"],["hours","hour","time"],
["minutes","minute","time"],["seconds","second","time"],["milliseconds","millisecond","time"],["microseconds","microseco\
nd","time"],["nanoseconds","nanosecond","time"]],Fm=Object.fromEntries(ii.map(e=>[e[0],e[1]])),H1=Object.fromEntries(ii.
map(([e,t])=>[t,e])),vo=ii.map(([,e])=>e),oi={day:fl,hour:36e11,minute:6e10,second:1e9,millisecond:1e6,microsecond:1e3,nanosecond:1},
hl=["days","hours","microseconds","milliseconds","minutes","months","nanoseconds","seconds","weeks","years"],q1=Intl.DateTimeFormat,
Bm=new Map;function Cg(e){let t=Ro(e),r=Bm.get(t);return r===void 0&&(r=new q1("en-us",{timeZone:t,hour12:!1,era:"short",
year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),Bm.set(t,r)),r}function At(e){
return ir(e,ie)&&!ir(e,Ne,j)}function rt(e){return ir(e,Yt,Kt,Gt,Jt,Zt,Xt,Qt,er,dr)}function nt(e){return ir(e,gg)}function ct(e){
return ir(e,at)}function Ve(e){return ir(e,Ye)}function $t(e){return ir(e,yg)}function kr(e){return ir(e,vg)}function be(e){
return ir(e,ie,Ne,j)}function C(e,t){if(!t(e))throw new TypeError("invalid receiver: method called with the wrong type o\
f this-object")}function ui(e){if(ir(e,j)||ir(e,Ne))throw new TypeError("with() does not support a calendar or timeZone \
property");if(ct(e))throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");if(e.calendar!==
void 0)throw new TypeError("with() does not support a calendar property");if(e.timeZone!==void 0)throw new TypeError("wi\
th() does not support a timeZone property")}function Wo(e,t){return t==="never"||t==="auto"&&e==="iso8601"?"":`[${t==="c\
ritical"?"!":""}u-ca=${e}]`}function Cl(e){let t,r,n=!1;for(ni.lastIndex=0;r=ni.exec(e);){let{1:a,2:i,3:o}=r;if(i==="u-c\
a"){if(t===void 0)t=o,n=a==="!";else if(a==="!"||n)throw new RangeError(`Invalid annotations in ${e}: more than one u-ca\
 present with critical flag`)}else if(a==="!")throw new RangeError(`Unrecognized annotation: !${i}=${o}`)}return t}function cn(e){
let t=R1.exec(e);if(!t)throw new RangeError(`invalid RFC 9557 string: ${e}`);let r=Cl(t[16]),n=t[1];if(n==="-000000")throw new RangeError(
`invalid RFC 9557 string: ${e}`);let a=+n,i=+(t[2]??t[4]??1),o=+(t[3]??t[5]??1),s=t[6]!==void 0,l=+(t[6]??0),c=+(t[7]??t[10]??
0),u=+(t[8]??t[11]??0);u===60&&(u=59);let d=(t[9]??t[12]??"")+"000000000",f=+d.slice(0,3),h=+d.slice(3,6),v=+d.slice(6,9),
b,T=!1;t[13]?(b=void 0,T=!0):t[14]&&(b=t[14]);let k=t[15];return Id(a,i,o,l,c,u,f,h,v),{year:a,month:i,day:o,time:s?{hour:l,
minute:c,second:u,millisecond:f,microsecond:h,nanosecond:v}:"start-of-day",tzAnnotation:k,offset:b,z:T,calendar:r}}function Ng(e){
let t=I1.exec(e),r,n,a,i,o,s,l;if(t){l=Cl(t[10]),r=+(t[1]??0),n=+(t[2]??t[5]??0),a=+(t[3]??t[6]??0),a===60&&(a=59);let c=(t[4]??
t[7]??"")+"000000000";if(i=+c.slice(0,3),o=+c.slice(3,6),s=+c.slice(6,9),t[8])throw new RangeError("Z designator not sup\
ported for PlainTime")}else{let c,u;if({time:c,z:u,calendar:l}=cn(e),c==="start-of-day")throw new RangeError(`time is mi\
ssing in string: ${e}`);if(u)throw new RangeError("Z designator not supported for PlainTime");({hour:r,minute:n,second:a,
millisecond:i,microsecond:o,nanosecond:s}=c)}if(Ml(r,n,a,i,o,s),/[tT ][0-9][0-9]/.test(e))return{hour:r,minute:n,second:a,
millisecond:i,microsecond:o,nanosecond:s,calendar:l};try{let{month:c,day:u}=_d(e);Sa(1972,c,u)}catch{try{let{year:c,month:u}=xd(
e);Sa(c,u,1)}catch{return{hour:r,minute:n,second:a,millisecond:i,microsecond:o,nanosecond:s,calendar:l}}}throw new RangeError(
`invalid RFC 9557 time-only string ${e}; may need a T prefix`)}function xd(e){let t=O1.exec(e),r,n,a,i;if(t){a=Cl(t[3]);
let o=t[1];if(o==="-000000")throw new RangeError(`invalid RFC 9557 string: ${e}`);if(r=+o,n=+t[2],i=1,a!==void 0&&a!=="i\
so8601")throw new RangeError("YYYY-MM format is only valid with iso8601 calendar")}else{let o;if({year:r,month:n,calendar:a,
day:i,z:o}=cn(e),o)throw new RangeError("Z designator not supported for PlainYearMonth")}return{year:r,month:n,calendar:a,
referenceISODay:i}}function _d(e){let t=C1.exec(e),r,n,a,i;if(t){if(a=Cl(t[3]),r=+t[1],n=+t[2],a!==void 0&&a!=="iso8601")
throw new RangeError("MM-DD format is only valid with iso8601 calendar")}else{let o;if({month:r,day:n,calendar:a,year:i,
z:o}=cn(e),o)throw new RangeError("Z designator not supported for PlainMonthDay")}return{month:r,day:n,calendar:a,referenceISOYear:i}}
var Pg=new RegExp(`^${Bo.source}$`,"i"),Dg=new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);function Mg(e){
let t=z1.test(e)?"Seconds not allowed in offset time zone":"Invalid time zone";throw new RangeError(`${t}: ${e}`)}function Jn(e){
return Pg.test(e)||Mg(e),Dg.test(e)?{offsetMinutes:fi(e)/6e10}:{tzName:e}}function bo(e,t,r,n){let a=e,i=t,o=r;switch(n){case"\
reject":Sa(a,i,o);break;case"constrain":({year:a,month:i,day:o}=Qg(a,i,o))}return{year:a,month:i,day:o}}function Nl(e,t,r,n,a,i,o){
let s=e,l=t,c=r,u=n,d=a,f=i;switch(o){case"reject":Ml(s,l,c,u,d,f);break;case"constrain":s=tr(s,0,23),l=tr(l,0,59),c=tr(
c,0,59),u=tr(u,0,999),d=tr(d,0,999),f=tr(f,0,999)}return{hour:s,minute:l,second:c,millisecond:u,microsecond:d,nanosecond:f}}
function jg(e){if(!it(e))throw new TypeError("invalid duration-like");let t={years:void 0,months:void 0,weeks:void 0,days:void 0,
hours:void 0,minutes:void 0,seconds:void 0,milliseconds:void 0,microseconds:void 0,nanoseconds:void 0},r=!1;for(let n=0;n<
hl.length;n++){let a=hl[n],i=e[a];i!==void 0&&(r=!0,t[a]=Yr(i))}if(!r)throw new TypeError("invalid duration-like");return t}
function jt({years:e,months:t,weeks:r,days:n},a,i,o){return{years:e,months:o??t,weeks:i??r,days:a??n}}function Oe(e,t){return{
isoDate:e,time:t}}function Re(e){return Cn(e,"overflow",["constrain","reject"],"constrain")}function wo(e){return Cn(e,"\
disambiguation",["compatible","earlier","later","reject"],"compatible")}function Jr(e,t){return Cn(e,"roundingMode",["ce\
il","floor","expand","trunc","halfCeil","halfFloor","halfExpand","halfTrunc","halfEven"],t)}function ul(e,t){return Cn(e,
"offset",["prefer","use","ignore","reject"],t)}function Ho(e){return Cn(e,"calendarName",["auto","always","never","criti\
cal"],"auto")}function di(e){let t=e.roundingIncrement;if(t===void 0)return 1;let r=ce(t);if(r<1||r>1e9)throw new RangeError(
`roundingIncrement must be at least 1 and at most 1e9, not ${t}`);return r}function pi(e,t,r){let n=r?t:t-1;if(e>n)throw new RangeError(
`roundingIncrement must be at least 1 and less than ${n}, not ${e}`);if(t%e!=0)throw new RangeError(`Rounding increment \
must divide evenly into ${t}`)}function qo(e){let t=e.fractionalSecondDigits;if(t===void 0)return"auto";if(typeof t!="nu\
mber"){if(Ol(t)!=="auto")throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);return"a\
uto"}let r=Math.floor(t);if(!Number.isFinite(r)||r<0||r>9)throw new RangeError(`fractionalSecondDigits must be 'auto' or\
 0 through 9, not ${t}`);return r}function Vo(e,t){switch(e){case"minute":return{precision:"minute",unit:"minute",increment:1};case"\
second":return{precision:0,unit:"second",increment:1};case"millisecond":return{precision:3,unit:"millisecond",increment:1};case"\
microsecond":return{precision:6,unit:"microsecond",increment:1};case"nanosecond":return{precision:9,unit:"nanosecond",increment:1}}
switch(t){case"auto":return{precision:t,unit:"nanosecond",increment:1};case 0:return{precision:t,unit:"second",increment:1};case 1:case 2:case 3:
return{precision:t,unit:"millisecond",increment:10**(3-t)};case 4:case 5:case 6:return{precision:t,unit:"microsecond",increment:10**
(6-t)};case 7:case 8:case 9:return{precision:t,unit:"nanosecond",increment:10**(9-t)};default:throw new RangeError(`frac\
tionalSecondDigits must be 'auto' or 0 through 9, not ${t}`)}}var Pn=Symbol("~required~");function fr(e,t,r,n,a=[]){let i=[];
for(let c=0;c<ii.length;c++){let u=ii[c],d=u[1],f=u[2];r!=="datetime"&&r!==f||i.push(d)}i=i.concat(a);let o=n;o===Pn?o=void 0:
o!==void 0&&i.push(o);let s=[];s=s.concat(i);for(let c=0;c<i.length;c++){let u=i[c],d=H1[u];d!==void 0&&s.push(d)}let l=Cn(
e,t,s,o);if(l===void 0&&n===Pn)throw new RangeError(`${t} is required`);return l&&l in Fm?Fm[l]:l}function Du(e){let t=e.
relativeTo;if(t===void 0)return{};let r,n,a,i,o,s="option",l=!1;if(it(t)){if(be(t))return{zonedRelativeTo:t};if(nt(t))return{
plainRelativeTo:t};if(Ve(t))return{plainRelativeTo:rr(g(t,Ye).isoDate,g(t,j))};a=Jo(t);let c=Ar(a,t,["year","month","mon\
thCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],[]);({isoDate:r,time:n}=
Yo(a,c,"constrain")),{offset:o,timeZone:i}=c,o===void 0&&(s="wall")}else{let c,u,d,f,h;if({year:d,month:f,day:h,time:n,calendar:a,
tzAnnotation:c,offset:o,z:u}=cn(yt(t)),c)i=nr(c),u?s="exact":o||(s="wall"),l=!0;else if(u)throw new RangeError("Z design\
ator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");a||(a="iso8601"),a=or(a),
r={year:d,month:f,day:h}}return i===void 0?{plainRelativeTo:rr(r,a)}:{zonedRelativeTo:Mt(ml(r,n,s,s==="option"?fi(o):0,i,
"compatible","reject",l),i,a)}}function _n(e){return g(e,Yt)!==0?"year":g(e,Kt)!==0?"month":g(e,ur)!==0?"week":g(e,Gt)!==
0?"day":g(e,Jt)!==0?"hour":g(e,Zt)!==0?"minute":g(e,Xt)!==0?"second":g(e,Qt)!==0?"millisecond":g(e,er)!==0?"microsecond":
"nanosecond"}function In(e,t){return vo.indexOf(e)>vo.indexOf(t)?t:e}function tn(e){return e==="year"||e==="month"||e===
"week"}function An(e){return tn(e)||e==="day"?"date":"time"}function ta(e){return It("%calendarImpl%")(e)}function zo(e){
return It("%calendarImpl%")(g(e,j))}function ar(e,t,r="date"){let n=Object.create(null),a=ta(e).isoToDate(t,{year:!0,monthCode:!0,
day:!0});return n.monthCode=a.monthCode,r!=="month-day"&&r!=="date"||(n.day=a.day),r!=="year-month"&&r!=="date"||(n.year=
a.year),n}function Ar(e,t,r,n,a){let i=ta(e).extraFields(r),o=r.concat(n,i),s=Object.create(null),l=!1;o.sort();for(let c=0;c<
o.length;c++){let u=o[c],d=t[u];if(d!==void 0)l=!0,s[u]=(0,B1[u])(d);else if(a!=="partial"){if(a.includes(u))throw new TypeError(
`required property '${u}' missing or undefined`);s[u]=W1[u]}}if(a==="partial"&&!l)throw new TypeError("no supported prop\
erties found");return s}function Yu(e,t="complete"){let r=["hour","microsecond","millisecond","minute","nanosecond","sec\
ond"],n=!1,a=Object.create(null);for(let i=0;i<r.length;i++){let o=r[i],s=e[o];s!==void 0?(a[o]=ce(s),n=!0):t==="complet\
e"&&(a[o]=0)}if(!n)throw new TypeError("invalid time-like");return a}function co(e,t){if(it(e)){if(nt(e))return Re(J(t)),
rr(g(e,oe),g(e,j));if(be(e)){let l=jr(g(e,Ne),g(e,ie));return Re(J(t)),rr(l.isoDate,g(e,j))}if(Ve(e))return Re(J(t)),rr(
g(e,Ye).isoDate,g(e,j));let s=Jo(e);return rr(Qn(s,Ar(s,e,["year","month","monthCode","day"],[],[]),Re(J(t))),s)}let{year:r,
month:n,day:a,calendar:i,z:o}=cn(yt(e));if(o)throw new RangeError("Z designator not supported for PlainDate");return i||
(i="iso8601"),i=or(i),Re(J(t)),rr({year:r,month:n,day:a},i)}function Yo(e,t,r){return Oe(Qn(e,t,r),Nl(t.hour,t.minute,t.
second,t.millisecond,t.microsecond,t.nanosecond,r))}function uo(e,t){let r,n,a;if(it(e)){if(Ve(e))return Re(J(t)),Pr(g(e,
Ye),g(e,j));if(be(e)){let s=jr(g(e,Ne),g(e,ie));return Re(J(t)),Pr(s,g(e,j))}if(nt(e))return Re(J(t)),Pr(Oe(g(e,oe),{deltaDays:0,
hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),g(e,j));a=Jo(e);let i=Ar(a,e,["year","month","monthC\
ode","day"],["hour","minute","second","millisecond","microsecond","nanosecond"],[]),o=Re(J(t));({isoDate:r,time:n}=Yo(a,
i,o))}else{let i,o,s,l;if({year:o,month:s,day:l,time:n,calendar:a,z:i}=cn(yt(e)),i)throw new RangeError("Z designator no\
t supported for PlainDateTime");n==="start-of-day"&&(n={deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0}),Id(o,s,l,n.hour,n.minute,n.second,n.millisecond,n.microsecond,n.nanosecond),a||(a="iso8601"),a=or(a),Re(J(
t)),r={year:o,month:s,day:l}}return Pr(Oe(r,n),a)}function Mr(e){let t=It("%Temporal.Duration%");if(rt(e))return new t(g(
e,Yt),g(e,Kt),g(e,ur),g(e,Gt),g(e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,er),g(e,dr));if(!it(e))return function(a){let{years:i,
months:o,weeks:s,days:l,hours:c,minutes:u,seconds:d,milliseconds:f,microseconds:h,nanoseconds:v}=function(b){let T=P1.exec(
b);if(!T)throw new RangeError(`invalid duration: ${b}`);if(T.every((Bt,da)=>da<2||Bt===void 0))throw new RangeError(`inv\
alid duration: ${b}`);let k=T[1]==="-"?-1:1,S=T[2]===void 0?0:ce(T[2])*k,$=T[3]===void 0?0:ce(T[3])*k,N=T[4]===void 0?0:
ce(T[4])*k,A=T[5]===void 0?0:ce(T[5])*k,L=T[6]===void 0?0:ce(T[6])*k,B=T[7],G=T[8],W=T[9],he=T[10],ne=T[11],X=0,Ie=0,Te=0;
if(B!==void 0){if(G??W??he??ne)throw new RangeError("only the smallest unit can be fractional");Te=3600*ce((B+"000000000").
slice(0,9))*k}else if(X=G===void 0?0:ce(G)*k,W!==void 0){if(he??ne)throw new RangeError("only the smallest unit can be f\
ractional");Te=60*ce((W+"000000000").slice(0,9))*k}else Ie=he===void 0?0:ce(he)*k,ne!==void 0&&(Te=ce((ne+"000000000").slice(
0,9))*k);let Je=Te%1e3,Ze=Math.trunc(Te/1e3)%1e3,tt=Math.trunc(Te/1e6)%1e3;return Ie+=Math.trunc(Te/1e9)%60,X+=Math.trunc(
Te/6e10),jl(S,$,N,A,L,X,Ie,tt,Ze,Je),{years:S,months:$,weeks:N,days:A,hours:L,minutes:X,seconds:Ie,milliseconds:tt,microseconds:Ze,
nanoseconds:Je}}(a);return new(It("%Temporal.Duration%"))(i,o,s,l,c,u,d,f,h,v)}(yt(e));let r={years:0,months:0,weeks:0,days:0,
hours:0,minutes:0,seconds:0,milliseconds:0,microseconds:0,nanoseconds:0},n=jg(e);for(let a=0;a<hl.length;a++){let i=hl[a],
o=n[i];o!==void 0&&(r[i]=o)}return new t(r.years,r.months,r.weeks,r.days,r.hours,r.minutes,r.seconds,r.milliseconds,r.microseconds,
r.nanoseconds)}function po(e){let t;if(it(e)){if(At(e)||be(e))return Kr(g(e,ie));t=Vu(e)}else t=e;let{year:r,month:n,day:a,
time:i,offset:o,z:s}=function(b){let T=cn(b);if(!T.z&&!T.offset)throw new RangeError("Temporal.Instant requires a time z\
one offset");return T}(yt(t)),{hour:l=0,minute:c=0,second:u=0,millisecond:d=0,microsecond:f=0,nanosecond:h=0}=i==="start\
-of-day"?{}:i,v=$o(r,n,a,l,c,u,d,f,h-(s?0:fi(o)));return ri(v.isoDate),Kr(Rt(v))}function Wm(e,t){if(it(e)){if(kr(e))return Re(
J(t)),ei(g(e,oe),g(e,j));let s;return ir(e,j)?s=g(e,j):(s=e.calendar,s===void 0&&(s="iso8601"),s=Go(s)),ei(gl(s,Ar(s,e,[
"year","month","monthCode","day"],[],[]),Re(J(t))),s)}let{month:r,day:n,referenceISOYear:a,calendar:i}=_d(yt(e));if(i===
void 0&&(i="iso8601"),i=or(i),Re(J(t)),i==="iso8601")return ei({year:1972,month:r,day:n},i);let o={year:a,month:r,day:n};
return Ia(o),o=gl(i,ar(i,o,"month-day"),"constrain"),ei(o,i)}function Kn(e,t){let r;if(it(e)){if(ct(e))return Re(J(t)),$n(
g(e,at));if(Ve(e))return Re(J(t)),$n(g(e,Ye).time);if(be(e)){let c=jr(g(e,Ne),g(e,ie));return Re(J(t)),$n(c.time)}let{hour:n,
minute:a,second:i,millisecond:o,microsecond:s,nanosecond:l}=Yu(e);r=Nl(n,a,i,o,s,l,Re(J(t)))}else r=Ng(yt(e)),Re(J(t));return $n(
r)}function Lg(e){return e===void 0?{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}:g(Kn(
e),at)}function fo(e,t){if(it(e)){if($t(e))return Re(J(t)),ti(g(e,oe),g(e,j));let s=Jo(e);return ti(xo(s,Ar(s,e,["year",
"month","monthCode"],[],[]),Re(J(t))),s)}let{year:r,month:n,referenceISODay:a,calendar:i}=xd(yt(e));i===void 0&&(i="iso8\
601"),i=or(i),Re(J(t));let o={year:r,month:n,day:a};return Od(o),o=xo(i,ar(i,o,"year-month"),"constrain"),ti(o,i)}function ml(e,t,r,n,a,i,o,s){
if(t==="start-of-day")return zn(a,e);let l=Oe(e,t);if(r==="wall"||o==="ignore")return Lt(a,l,i);if(r==="exact"||o==="use"){
let d=$o(e.year,e.month,e.day,t.hour,t.minute,t.second,t.millisecond,t.microsecond,t.nanosecond-n);ri(d.isoDate);let f=Rt(
d);return sn(f),f}ri(e);let c=Rt(l),u=_o(a,l);for(let d=0;d<u.length;d++){let f=u[d],h=I.default.toNumber(I.default.subtract(
c,f)),v=Gn(h,6e10,"halfExpand");if(h===n||s&&v===n)return f}if(o==="reject"){let d=Ku(n),f=Ao(l,"iso8601","auto");throw new RangeError(
`Offset ${d} is invalid for ${f} in ${a}`)}return Yg(u,a,l,i)}function ho(e,t){let r,n,a,i,o,s,l,c=!1,u="option";if(it(e)){
if(be(e)){let b=J(t);return wo(b),ul(b,"reject"),Re(b),Mt(g(e,ie),g(e,Ne),g(e,j))}o=Jo(e);let f=Ar(o,e,["year","month","\
monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],["timeZone"]);
({offset:i,timeZone:a}=f),i===void 0&&(u="wall");let h=J(t);s=wo(h),l=ul(h,"reject");let v=Re(h);({isoDate:r,time:n}=Yo(
o,f,v))}else{let f,h,v,b,T;({year:v,month:b,day:T,time:n,tzAnnotation:f,offset:i,z:h,calendar:o}=function(S){let $=cn(S);
if(!$.tzAnnotation)throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");return $}(yt(e))),
a=nr(f),h?u="exact":i||(u="wall"),o||(o="iso8601"),o=or(o),c=!0;let k=J(t);s=wo(k),l=ul(k,"reject"),Re(k),r={year:v,month:b,
day:T}}let d=0;return u==="option"&&(d=fi(i)),Mt(ml(r,n,u,d,a,s,l,c),a,o)}function Ug(e,t,r){Ia(t),Mn(e),me(e,oe,t),me(e,
j,r),me(e,gg,!0)}function rr(e,t){let r=It("%Temporal.PlainDate%"),n=Object.create(r.prototype);return Ug(n,e,t),n}function Fg(e,t,r){
Ea(t),Mn(e),me(e,Ye,t),me(e,j,r)}function Pr(e,t){let r=It("%Temporal.PlainDateTime%"),n=Object.create(r.prototype);return Fg(
n,e,t),n}function Bg(e,t,r){Ia(t),Mn(e),me(e,oe,t),me(e,j,r),me(e,vg,!0)}function ei(e,t){let r=It("%Temporal.PlainMonth\
Day%"),n=Object.create(r.prototype);return Bg(n,e,t),n}function Wg(e,t){Mn(e),me(e,at,t)}function $n(e){let t=It("%Tempo\
ral.PlainTime%"),r=Object.create(t.prototype);return Wg(r,e),r}function Hg(e,t,r){Od(t),Mn(e),me(e,oe,t),me(e,j,r),me(e,
yg,!0)}function ti(e,t){let r=It("%Temporal.PlainYearMonth%"),n=Object.create(r.prototype);return Hg(n,e,t),n}function qg(e,t){
sn(t),Mn(e),me(e,ie,t)}function Kr(e){let t=It("%Temporal.Instant%"),r=Object.create(t.prototype);return qg(r,e),r}function Vg(e,t,r,n){
sn(t),Mn(e),me(e,ie,t),me(e,Ne,r),me(e,j,n)}function Mt(e,t,r="iso8601"){let n=It("%Temporal.ZonedDateTime%"),a=Object.create(
n.prototype);return Vg(a,e,t,r),a}function Hm(e){return zu.filter(t=>e[t]!==void 0)}function ka(e,t,r){let n=Hm(r),a=ta(
e).fieldKeysToIgnore(n),i=Object.create(null),o=Hm(t);for(let s=0;s<zu.length;s++){let l,c=zu[s];o.includes(c)&&!a.includes(
c)&&(l=t[c]),n.includes(c)&&(l=r[c]),l!==void 0&&(i[c]=l)}return i}function xr(e,t,r,n){let a=ta(e).dateAdd(t,r,n);return Ia(
a),a}function Ko(e,t,r,n){return ta(e).dateUntil(t,r,n)}function Go(e){if(it(e)&&ir(e,j))return g(e,j);let t=yt(e);try{return or(
t)}catch{}let r;try{({calendar:r}=cn(t))}catch{try{({calendar:r}=Ng(t))}catch{try{({calendar:r}=xd(t))}catch{({calendar:r}=
_d(t))}}}return r||(r="iso8601"),or(r)}function Jo(e){if(ir(e,j))return g(e,j);let{calendar:t}=e;return t===void 0?"iso8\
601":Go(t)}function on(e,t){return or(e)===or(t)}function Qn(e,t,r){let n=ta(e);n.resolveFields(t,"date");let a=n.dateToISO(
t,r);return Ia(a),a}function xo(e,t,r){let n=ta(e);n.resolveFields(t,"year-month"),t.day=1;let a=n.dateToISO(t,r);return Od(
a),a}function gl(e,t,r){let n=ta(e);n.resolveFields(t,"month-day");let a=n.monthDayToISOReferenceDate(t,r);return Ia(a),
a}function nr(e){if(it(e)&&be(e))return g(e,Ne);let t=yt(e);if(t==="UTC")return"UTC";let{tzName:r,offsetMinutes:n}=function(i){
let{tzAnnotation:o,offset:s,z:l}=function(c){if(Pg.test(c))return{tzAnnotation:c,offset:void 0,z:!1};try{let{tzAnnotation:u,
offset:d,z:f}=cn(c);if(f||u||d)return{tzAnnotation:u,offset:d,z:f}}catch{}Mg(c)}(i);return o?Jn(o):l?Jn("UTC"):s?Jn(s):void 0}(
t);if(n!==void 0)return Ad(n);let a=yl(r);if(!a)throw new RangeError(`Unrecognized time zone ${r}`);return a.identifier}
function zg(e,t){if(e===t)return!0;let r=Jn(e).offsetMinutes,n=Jn(t).offsetMinutes;if(r===void 0&&n===void 0){let a=yl(t);
if(!a)return!1;let i=yl(e);return!!i&&i.primaryIdentifier===a.primaryIdentifier}return r===n}function Rn(e,t){let r=Jn(e).
offsetMinutes;return r!==void 0?6e10*r:Gu(e,t)}function Ku(e){let t=e<0?"-":"+",r=Math.abs(e),n=Math.floor(r/36e11),a=Math.
floor(r/6e10)%60,i=Math.floor(r/1e9)%60,o=r%1e9;return`${t}${Pl(n,a,i,o,i===0&&o===0?"minute":"auto")}`}function jr(e,t){
let r=Rn(e,t),{isoDate:{year:n,month:a,day:i},time:{hour:o,minute:s,second:l,millisecond:c,microsecond:u,nanosecond:d}}=Jg(
t);return $o(n,a,i,o,s,l,c,u,d+r)}function Lt(e,t,r){return Yg(_o(e,t),e,t,r)}function Yg(e,t,r,n){let a=e.length;if(a===
1)return e[0];if(a)switch(n){case"compatible":case"earlier":return e[0];case"later":return e[a-1];case"reject":throw new RangeError(
"multiple instants found")}if(n==="reject")throw new RangeError("multiple instants found");let i=Rt(r),o=I.default.subtract(
i,Zn);sn(o);let s=Rn(t,o),l=I.default.add(i,Zn);sn(l);let c=Rn(t,l)-s;switch(n){case"earlier":{let u=Be.fromComponents(0,
0,0,0,0,-c),d=si(r.time,u);return _o(t,Oe(hr(r.isoDate.year,r.isoDate.month,r.isoDate.day+d.deltaDays),d))[0]}case"compa\
tible":case"later":{let u=Be.fromComponents(0,0,0,0,0,c),d=si(r.time,u),f=_o(t,Oe(hr(r.isoDate.year,r.isoDate.month,r.isoDate.
day+d.deltaDays),d));return f[f.length-1]}}}function _o(e,t){if(e==="UTC")return ri(t.isoDate),[Rt(t)];let r=Jn(e).offsetMinutes;
if(r!==void 0){let n=$o(t.isoDate.year,t.isoDate.month,t.isoDate.day,t.time.hour,t.time.minute-r,t.time.second,t.time.millisecond,
t.time.microsecond,t.time.nanosecond);ri(n.isoDate);let a=Rt(n);return sn(a),[a]}return ri(t.isoDate),function(n,a){let i=Rt(
a),o=I.default.subtract(i,Zn);I.default.lessThan(o,So)&&(o=i);let s=I.default.add(i,Zn);I.default.greaterThan(s,ai)&&(s=
i);let l=Gu(n,o),c=Gu(n,s);return(l===c?[l]:[l,c]).map(d=>{let f=I.default.subtract(i,I.default.BigInt(d)),h=function(v,b){
let{epochMilliseconds:T,time:{millisecond:k,microsecond:S,nanosecond:$}}=Jg(b),{year:N,month:A,day:L,hour:B,minute:G,second:W}=Zg(
v,T);return $o(N,A,L,B,G,W,k,S,$)}(n,f);if(li(a,h)===0)return sn(f),f}).filter(d=>d!==void 0)}(e,t)}function zn(e,t){let r=Oe(
t,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),n=_o(e,r);if(n.length)return n[0];let a=Rt(
r),i=I.default.subtract(a,Zn);return sn(i),Rd(e,i)}function Zo(e){let t;return t=e<0||e>9999?(e<0?"-":"+")+Eo(Math.abs(e),
6):Eo(e,4),t}function _r(e){return Eo(e,2)}function Kg(e,t){let r;if(t==="auto"){if(e===0)return"";r=Eo(e,9).replace(/0+$/,
"")}else{if(t===0)return"";r=Eo(e,9).slice(0,t)}return`.${r}`}function Pl(e,t,r,n,a){let i=`${_r(e)}:${_r(t)}`;return a===
"minute"||(i+=`:${_r(r)}`,i+=Kg(n,a)),i}function qm(e,t,r){let n=t;n===void 0&&(n="UTC");let a=g(e,ie),i=Ao(jr(n,a),"iso\
8601",r,"never"),o="Z";return t!==void 0&&(o=Gg(Rn(n,a))),`${i}${o}`}function cl(e,t){let r=g(e,Yt),n=g(e,Kt),a=g(e,ur),
i=g(e,Gt),o=g(e,Jt),s=g(e,Zt),l=bl(e),c="";r!==0&&(c+=`${Math.abs(r)}Y`),n!==0&&(c+=`${Math.abs(n)}M`),a!==0&&(c+=`${Math.
abs(a)}W`),i!==0&&(c+=`${Math.abs(i)}D`);let u="";o!==0&&(u+=`${Math.abs(o)}H`),s!==0&&(u+=`${Math.abs(s)}M`);let d=Be.fromComponents(
0,0,g(e,Xt),g(e,Qt),g(e,er),g(e,dr));d.isZero()&&!["second","millisecond","microsecond","nanosecond"].includes(_n(e))&&t===
"auto"||(u+=`${Math.abs(d.sec)}${Kg(Math.abs(d.subsec),t)}S`);let f=`${l<0?"-":""}P${c}`;return u&&(f=`${f}T${u}`),f}function Vm(e,t="\
auto"){let{year:r,month:n,day:a}=g(e,oe);return`${Zo(r)}-${_r(n)}-${_r(a)}${Wo(g(e,j),t)}`}function zm({hour:e,minute:t,
second:r,millisecond:n,microsecond:a,nanosecond:i},o){return Pl(e,t,r,1e6*n+1e3*a+i,o)}function Ao(e,t,r,n="auto"){let{isoDate:{
year:a,month:i,day:o},time:{hour:s,minute:l,second:c,millisecond:u,microsecond:d,nanosecond:f}}=e;return`${Zo(a)}-${_r(i)}\
-${_r(o)}T${Pl(s,l,c,1e6*u+1e3*d+f,r)}${Wo(t,n)}`}function Ym(e,t="auto"){let{year:r,month:n,day:a}=g(e,oe),i=`${_r(n)}-${_r(
a)}`,o=g(e,j);t!=="always"&&t!=="critical"&&o==="iso8601"||(i=`${Zo(r)}-${i}`);let s=Wo(o,t);return s&&(i+=s),i}function Km(e,t="\
auto"){let{year:r,month:n,day:a}=g(e,oe),i=`${Zo(r)}-${_r(n)}`,o=g(e,j);t!=="always"&&t!=="critical"&&o==="iso8601"||(i+=
`-${_r(a)}`);let s=Wo(o,t);return s&&(i+=s),i}function Gm(e,t,r="auto",n="auto",a="auto",i=void 0){let o=g(e,ie);if(i){let{
unit:u,increment:d,roundingMode:f}=i;o=Qu(o,d,u,f)}let s=g(e,Ne),l=Rn(s,o),c=Ao(jr(s,o),"iso8601",t,"never");return a!==
"never"&&(c+=Gg(l)),n!=="never"&&(c+=`[${n==="critical"?"!":""}${s}]`),c+=Wo(g(e,j),r),c}function Jm(e){return Dg.test(e)}
function fi(e){let t=Y1.exec(e);if(!t)throw new RangeError(`invalid time zone offset: ${e}; must match \xB1HH:MM[:SS.SSSSSS\
SSS]`);return(t[1]==="-"?-1:1)*(1e9*(60*(60*+t[2]+ +(t[3]||0))+ +(t[4]||0))+ +((t[5]||0)+"000000000").slice(0,9))}var ao,
V1=Object.assign(Object.create(null),{"/":!0,"-":!0,_:!0});function yl(e){if(ao===void 0){let i=Intl.supportedValuesOf?.(
"timeZone");if(i){ao=new Map;for(let o=0;o<i.length;o++){let s=i[o];ao.set(Ro(s),s)}}else ao=null}let t=Ro(e),r=ao?.get(
t);if(r)return{identifier:r,primaryIdentifier:r};try{r=Cg(e).resolvedOptions().timeZone}catch{return}if(t==="antarctica/\
south_pole"&&(r="Antarctica/McMurdo"),F1.has(e))throw new RangeError(`${e} is a legacy time zone identifier from ICU. Us\
e ${r} instead`);let n=[...t].map((i,o)=>o===0||V1[t[o-1]]?i.toUpperCase():i).join("").split("/");if(n.length===1)return t===
"gb-eire"?{identifier:"GB-Eire",primaryIdentifier:r}:{identifier:t.length<=3||/[-0-9]/.test(t)?t.toUpperCase():n[0],primaryIdentifier:r};
if(n[0]==="Etc")return{identifier:`Etc/${["Zulu","Greenwich","Universal"].includes(n[1])?n[1]:n[1].toUpperCase()}`,primaryIdentifier:r};
if(n[0]==="Us")return{identifier:`US/${n[1]}`,primaryIdentifier:r};let a=new Map([["Act","ACT"],["Lhi","LHI"],["Nsw","NS\
W"],["Dar_Es_Salaam","Dar_es_Salaam"],["Port_Of_Spain","Port_of_Spain"],["Port-Au-Prince","Port-au-Prince"],["Isle_Of_Ma\
n","Isle_of_Man"],["Comodrivadavia","ComodRivadavia"],["Knox_In","Knox_IN"],["Dumontdurville","DumontDUrville"],["Mcmurd\
o","McMurdo"],["Denoronha","DeNoronha"],["Easterisland","EasterIsland"],["Bajanorte","BajaNorte"],["Bajasur","BajaSur"]]);
return n[1]=a.get(n[1])??n[1],n.length>2&&(n[2]=a.get(n[2])??n[2]),{identifier:n.join("/"),primaryIdentifier:r}}function wa(e,t){
let{year:r,month:n,day:a,hour:i,minute:o,second:s}=Zg(e,t),l=t%1e3;return l<0&&(l+=1e3),1e6*($d({isoDate:{year:r,month:n,
day:a},time:{hour:i,minute:o,second:s,millisecond:l}})-t)}function Gu(e,t){return wa(e,Lr(t,"floor"))}function Ad(e){let t=e<
0?"-":"+",r=Math.abs(e);return`${t}${Pl(Math.floor(r/60),r%60,0,0,"minute")}`}function Gg(e){return Ad(Gn(e,D1,"halfExpa\
nd")/6e10)}function $d({isoDate:{year:e,month:t,day:r},time:{hour:n,minute:a,second:i,millisecond:o}}){let s=e%400,l=(e-
s)/400,c=new Date;return c.setUTCHours(n,a,i,o),c.setUTCFullYear(s,t-1,r),c.getTime()+L1*l}function Rt(e){let t=$d(e),r=1e3*
e.time.microsecond+e.time.nanosecond;return I.default.add(Gr(t),I.default.BigInt(r))}function Jg(e){let t=Lr(e,"trunc"),
r=I.default.toNumber(I.default.remainder(e,Fo));r<0&&(r+=1e6,t-=1);let n=Math.floor(r/1e3)%1e3,a=r%1e3,i=new Date(t);return{
epochMilliseconds:t,isoDate:{year:i.getUTCFullYear(),month:i.getUTCMonth()+1,day:i.getUTCDate()},time:{hour:i.getUTCHours(),
minute:i.getUTCMinutes(),second:i.getUTCSeconds(),millisecond:i.getUTCMilliseconds(),microsecond:n,nanosecond:a}}}function Rd(e,t){
if(e==="UTC")return null;let r=Lr(t,"floor");if(r<yo)return Rd(e,Gr(yo));let n=Date.now(),a=Math.max(r,n)+366*Xn*3,i=r,o=wa(
e,i),s=i,l=o;for(;o===l&&i<a;){if(s=i+2*Xn*7,s>Og)return null;l=wa(e,s),o===l&&(i=s)}return o===l?null:Gr(sy(c=>wa(e,c),
i,s,o,l))}function Ju(e,t){if(e==="UTC")return null;let r=Lr(t,"ceil"),n=Date.now(),a=n+366*Xn*3;if(r>a){let c=Ju(e,Gr(a));
if(c===null||I.default.lessThan(c,Gr(n)))return c}if(e==="Africa/Casablanca"||e==="Africa/El_Aaiun"){let c=Date.UTC(2088,
0,1);if(c<r)return Ju(e,Gr(c))}let i=r-1;if(i<yo)return null;let o=wa(e,i),s=i,l=o;for(;o===l&&i>yo;){if(s=i-2*Xn*7,s<yo)
return null;l=wa(e,s),o===l&&(i=s)}return o===l?null:Gr(sy(c=>wa(e,c),s,i,l,o))}function Zg(e,t){return function(r){let n=r.
split(/[^\w]+/);if(n.length!==7)throw new RangeError(`expected 7 parts in "${r}`);let a=+n[0],i=+n[1],o=+n[2],s=n[3];if(s[0]===
"b"||s[0]==="B")o=1-o;else if(s[0]!=="a"&&s[0]!=="A")throw new RangeError(`Unknown era ${s} in "${r}`);let l=n[4]==="24"?
0:+n[4],c=+n[5],u=+n[6];if(!(Number.isFinite(o)&&Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(l)&&Number.isFinite(
c)&&Number.isFinite(u)))throw new RangeError(`Invalid number in "${r}`);return{year:o,month:a,day:i,hour:l,minute:c,second:u}}(
Cg(e).format(t))}function vl(e){return e!==void 0&&!(e%4!=0||e%100==0&&e%400!=0)}function Ta(e,t){return{standard:[31,28,
31,30,31,30,31,31,30,31,30,31],leapyear:[31,29,31,30,31,30,31,31,30,31,30,31]}[vl(e)?"leapyear":"standard"][t-1]}function bl(e){
let t=[g(e,Yt),g(e,Kt),g(e,ur),g(e,Gt),g(e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,er),g(e,dr)];for(let r=0;r<t.length;r++){let n=t[r];
if(n!==0)return n<0?-1:1}return 0}function Dl(e){let t=["years","months","weeks","days"];for(let r=0;r<t.length;r++){let n=e[t[r]];
if(n!==0)return n<0?-1:1}return 0}function Xg(e){let t=Dl(e.date);return t!==0?t:e.time.sign()}function ba(e,t){let r=e,
n=t;if(!Number.isFinite(r)||!Number.isFinite(n))throw new RangeError("infinity is out of range");return n-=1,r+=Math.floor(
n/12),n%=12,n<0&&(n+=12),n+=1,{year:r,month:n}}function hr(e,t,r){let n=e,a=t,i=r;if(!Number.isFinite(i))throw new RangeError(
"infinity is out of range");({year:n,month:a}=ba(n,a));let o=146097;if(Math.abs(i)>o){let c=Math.trunc(i/o);n+=400*c,i-=
c*o}let s=0,l=a>2?n:n-1;for(;s=vl(l)?366:365,i<-s;)n-=1,l-=1,i+=s;for(l+=1;s=vl(l)?366:365,i>s;)n+=1,l+=1,i-=s;for(;i<1;)
({year:n,month:a}=ba(n,a-1)),i+=Ta(n,a);for(;i>Ta(n,a);)i-=Ta(n,a),{year:n,month:a}=ba(n,a+1);return{year:n,month:a,day:i}}
function $o(e,t,r,n,a,i,o,s,l){let c=Yn(n,a,i,o,s,l);return Oe(hr(e,t,r+c.deltaDays),c)}function Yn(e,t,r,n,a,i){let o,s=e,
l=t,c=r,u=n,d=a,f=i;({div:o,mod:f}=Qa(f,3)),d+=o,f<0&&(d-=1,f+=1e3),{div:o,mod:d}=Qa(d,3),u+=o,d<0&&(u-=1,d+=1e3),c+=Math.
trunc(u/1e3),u%=1e3,u<0&&(c-=1,u+=1e3),l+=Math.trunc(c/60),c%=60,c<0&&(l-=1,c+=60),s+=Math.trunc(l/60),l%=60,l<0&&(s-=1,
l+=60);let h=Math.trunc(s/24);return s%=24,s<0&&(h-=1,s+=24),h+=0,s+=0,l+=0,c+=0,u+=0,d+=0,f+=0,{deltaDays:h,hour:s,minute:l,
second:c,millisecond:u,microsecond:d,nanosecond:f}}function Zm(e,t){let r=jt(e,0);if(Dl(r)===0)return e.days;let n=g(t,oe),
a=xr(g(t,j),n,r,"constrain"),i=xa(n.year,n.month-1,n.day),o=xa(a.year,a.month-1,a.day)-i;return e.days+o}function mr(e){
return new(It("%Temporal.Duration%"))(-g(e,Yt),-g(e,Kt),-g(e,ur),-g(e,Gt),-g(e,Jt),-g(e,Zt),-g(e,Xt),-g(e,Qt),-g(e,er),-g(
e,dr))}function tr(e,t,r){return Math.min(r,Math.max(t,e))}function Qg(e,t,r){let n=tr(t,1,12);return{year:e,month:n,day:tr(
r,1,Ta(e,n))}}function Et(e,t,r){if(e<t||e>r)throw new RangeError(`value out of range: ${t} <= ${e} <= ${r}`)}function Sa(e,t,r){
Et(t,1,12),Et(r,1,Ta(e,t))}function Ia(e){Ea(Oe(e,{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}))}
function Ml(e,t,r,n,a,i){Et(e,0,23),Et(t,0,59),Et(r,0,59),Et(n,0,999),Et(a,0,999),Et(i,0,999)}function Id(e,t,r,n,a,i,o,s,l){
Sa(e,t,r),Ml(n,a,i,o,s,l)}function Ea(e){let t=Rt(e);(I.default.lessThan(t,M1)||I.default.greaterThan(t,j1))&&sn(t)}function Zu(e){
Rt(e)}function sn(e){if(I.default.lessThan(e,So)||I.default.greaterThan(e,ai))throw new RangeError("date/time value is o\
utside of supported range")}function Od({year:e,month:t}){Et(e,jm,Lm),e===jm?Et(t,4,12):e===Lm&&Et(t,1,9)}function jl(e,t,r,n,a,i,o,s,l,c){
let u=0,d=[e,t,r,n,a,i,o,s,l,c];for(let k=0;k<d.length;k++){let S=d[k];if(S===1/0||S===-1/0)throw new RangeError("infini\
te values not allowed as duration fields");if(S!==0){let $=S<0?-1:1;if(u!==0&&$!==u)throw new RangeError("mixed-sign val\
ues not allowed as duration fields");u=$}}if(Math.abs(e)>=2**32||Math.abs(t)>=2**32||Math.abs(r)>=2**32)throw new RangeError(
"years, months, and weeks must be < 2\xB3\xB2");let f=Qa(s,3),h=Qa(l,6),v=Qa(c,9),b=Qa(1e6*f.mod+1e3*h.mod+v.mod,9).div,
T=86400*n+3600*a+60*i+o+f.div+h.div+v.div+b;if(!Number.isSafeInteger(T))throw new RangeError("total of duration time uni\
ts cannot exceed 9007199254740991.999999999 s")}function Xa(e){return{date:{years:g(e,Yt),months:g(e,Kt),weeks:g(e,ur),days:g(
e,Gt)},time:Be.fromComponents(g(e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,er),g(e,dr))}}function nn(e){let t=Be.fromComponents(g(
e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,er),g(e,dr)).add24HourDays(g(e,Gt));return{date:{years:g(e,Yt),months:g(e,Kt),weeks:g(
e,ur),days:0},time:t}}function ey(e){let t=nn(e),r=Math.trunc(t.time.sec/86400);return jl(t.date.years,t.date.months,t.date.
weeks,r,0,0,0,0,0,0),{...t.date,days:r}}function Dr(e,t){let r=e.time.sign(),n=e.time.abs().subsec,a=0,i=0,o=e.time.abs().
sec,s=0,l=0,c=0;switch(t){case"year":case"month":case"week":case"day":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=
1e3,o+=Math.trunc(i/1e3),i%=1e3,s=Math.trunc(o/60),o%=60,l=Math.trunc(s/60),s%=60,c=Math.trunc(l/24),l%=24;break;case"ho\
ur":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=1e3,o+=Math.trunc(i/1e3),i%=1e3,s=Math.trunc(o/60),o%=60,l=Math.trunc(
s/60),s%=60;break;case"minute":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=1e3,o+=Math.trunc(i/1e3),i%=1e3,s=Math.
trunc(o/60),o%=60;break;case"second":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=1e3,o+=Math.trunc(i/1e3),i%=1e3;break;case"\
millisecond":a=Math.trunc(n/1e3),n%=1e3,i=Nu(o,3,Math.trunc(a/1e3)),a%=1e3,o=0;break;case"microsecond":a=Nu(o,6,Math.trunc(
n/1e3)),n%=1e3,o=0;break;case"nanosecond":n=Nu(o,9,n),o=0}return new(It("%Temporal.Duration%"))(e.date.years,e.date.months,
e.date.weeks,e.date.days+r*c,r*l,r*s,r*o,r*i,r*a,r*n)}function On(e,t){return Dl(e),t.sign(),{date:e,time:t}}function xa(e,t,r){
return $d({isoDate:{year:e,month:t+1,day:r},time:{hour:0,minute:0,second:0,millisecond:0}})/Xn}function ri({year:e,month:t,
day:r}){if(Math.abs(xa(e,t-1,r))>1e8)throw new RangeError("date/time value is outside the supported range")}function Cd(e,t){
let r=t.hour-e.hour,n=t.minute-e.minute,a=t.second-e.second,i=t.millisecond-e.millisecond,o=t.microsecond-e.microsecond,
s=t.nanosecond-e.nanosecond;return Be.fromComponents(r,n,a,i,o,s)}function Nd(e,t,r,n,a){let i=Be.fromEpochNsDiff(t,e);return i=
wl(i,r,n,a),On({years:0,months:0,weeks:0,days:0},i)}function ty(e,t,r,n){Zu(e),Zu(t);let a=Cd(e.time,t.time),i=a.sign(),
o=ln(e.isoDate,t.isoDate),s=t.isoDate;o===i&&(s=hr(s.year,s.month,s.day+i),a=a.add24HourDays(-i));let l=In("day",n),c=Ko(
r,e.isoDate,s,l);return n!==l&&(a=a.add24HourDays(c.days),c.days=0),On(c,a)}function ry(e,t,r,n,a){let i=I.default.subtract(
t,e);if(I.default.equal(i,Sr))return{date:{years:0,months:0,weeks:0,days:0},time:Be.ZERO};let o=I.default.lessThan(i,Sr)?
-1:1,s=jr(r,e),l=jr(r,t),c,u=0,d=o===1?2:1,f=Cd(s.time,l.time);for(f.sign()===-o&&u++;u<=d;u++){c=Oe(hr(l.isoDate.year,l.
isoDate.month,l.isoDate.day-u*o),s.time);let v=Lt(r,c,"compatible");if(f=Be.fromEpochNsDiff(t,v),f.sign()!==-o)break}let h=In(
"day",a);return On(Ko(n,s.isoDate,c.isoDate,h),f)}function ny(e,t,r,n,a,i,o,s,l){let c,u,d,f,h=t;switch(s){case"year":{let X=Gn(
h.date.years,o,"trunc");c=X,u=X+o*e,d={years:c,months:0,weeks:0,days:0},f={...d,years:u};break}case"month":{let X=Gn(h.date.
months,o,"trunc");c=X,u=X+o*e,d=jt(h.date,0,0,c),f=jt(h.date,0,0,u);break}case"week":{let X=jt(h.date,0,0),Ie=xr(i,n.isoDate,
X,"constrain"),Te=Ko(i,Ie,hr(Ie.year,Ie.month,Ie.day+h.date.days),"week"),Je=Gn(h.date.weeks+Te.weeks,o,"trunc");c=Je,u=
Je+o*e,d=jt(h.date,0,c),f=jt(h.date,0,u);break}case"day":{let X=Gn(h.date.days,o,"trunc");c=X,u=X+o*e,d=jt(h.date,c),f=jt(
h.date,u);break}}let v=xr(i,n.isoDate,d,"constrain"),b=xr(i,n.isoDate,f,"constrain"),T,k,S=Oe(v,n.time),$=Oe(b,n.time);a?
(T=Lt(a,S,"compatible"),k=Lt(a,$,"compatible")):(T=Rt(S),k=Rt($));let N=Be.fromEpochNsDiff(r,T),A=Be.fromEpochNsDiff(k,T),
L=$l(l,e<0?"negative":"positive"),B=N.add(N).abs().subtract(A.abs()).sign(),G=Math.abs(c)/o%2==0,W=N.isZero()?Math.abs(c):
N.cmp(A)?Rl(Math.abs(c),Math.abs(u),B,G,L):Math.abs(u),he=new Be(I.default.add(I.default.multiply(A.totalNs,I.default.BigInt(
c)),I.default.multiply(N.totalNs,I.default.BigInt(o*e)))).fdiv(A.totalNs),ne=W===Math.abs(u);return h={date:ne?f:d,time:Be.
ZERO},{nudgeResult:{duration:h,nudgedEpochNs:ne?k:T,didExpandCalendarUnit:ne},total:he}}function Ll(e,t,r,n,a,i,o,s,l){let c=e,
u=tn(s)||n&&s==="day",d=Xg(c)<0?-1:1,f;return u?{nudgeResult:f}=ny(d,c,t,r,n,a,o,s,l):f=n?function(h,v,b,T,k,S,$,N){let A=v,
L=xr(k,b.isoDate,A.date,"constrain"),B=Oe(L,b.time),G=Oe(hr(L.year,L.month,L.day+h),b.time),W=Lt(T,B,"compatible"),he=Lt(
T,G,"compatible"),ne=Be.fromEpochNsDiff(he,W);if(ne.sign()!==h)throw new RangeError("time zone returned inconsistent Ins\
tants");let X=I.default.BigInt(oi[$]*S),Ie=A.time.round(X,N),Te=Ie.subtract(ne),Je=Te.sign()!==-h,Ze,tt;return Je?(Ze=h,
Ie=Te.round(X,N),tt=Ie.addToEpochNs(he)):(Ze=0,tt=Ie.addToEpochNs(W)),{duration:On(jt(A.date,A.date.days+Ze),Ie),nudgedEpochNs:tt,
didExpandCalendarUnit:Je}}(d,c,r,n,a,o,s,l):function(h,v,b,T,k,S){let $=h,N=$.time.add24HourDays($.date.days),A=N.round(
I.default.BigInt(T*oi[k]),S),L=A.subtract(N),{quotient:B}=N.divmod(fl),{quotient:G}=A.divmod(fl),W=Math.sign(G-B)===N.sign(),
he=L.addToEpochNs(v),ne=0,X=A;return An(b)==="date"&&(ne=G,X=A.add(Be.fromComponents(24*-G,0,0,0,0,0))),{duration:{date:jt(
$.date,ne),time:X},nudgedEpochNs:he,didExpandCalendarUnit:W}}(c,t,i,o,s,l),c=f.duration,f.didExpandCalendarUnit&&s!=="we\
ek"&&(c=function(h,v,b,T,k,S,$,N){let A=v;if(N===$)return A;let L=vo.indexOf($);for(let B=vo.indexOf(N)-1;B>=L;B--){let G=vo[B];
if(G==="week"&&$!=="week")continue;let W;switch(G){case"year":W={years:A.date.years+h,months:0,weeks:0,days:0};break;case"\
month":{let X=A.date.months+h;W=jt(A.date,0,0,X);break}case"week":{let X=A.date.weeks+h;W=jt(A.date,0,X);break}}let he=Oe(
xr(S,T.isoDate,W,"constrain"),T.time),ne;if(ne=k?Lt(k,he,"compatible"):Rt(he),dl(b,ne)===-h)break;A={date:W,time:Be.ZERO}}
return A}(d,c,f.nudgedEpochNs,r,n,a,i,In(s,"day"))),c}function Xm(e,t,r,n,a,i){return tn(i)||n&&i==="day"?ny(Xg(e)<0?-1:
1,e,t,r,n,a,1,i,"trunc").total:To(e.time.add24HourDays(e.date.days),i)}function ay(e,t,r,n,a,i,o){if(li(e,t)==0)return{date:{
years:0,months:0,weeks:0,days:0},time:Be.ZERO};Ea(e),Ea(t);let s=ty(e,t,r,n);return i==="nanosecond"&&a===1?s:Ll(s,Rt(t),
e,null,r,n,a,i,o)}function iy(e,t,r,n,a,i,o,s){if(An(a)==="time")return Nd(e,t,i,o,s);let l=ry(e,t,r,n,a);return o==="na\
nosecond"&&i===1?l:Ll(l,t,jr(r,e),r,n,a,i,o,s)}function hi(e,t,r,n,a,i){let o=ii.reduce((h,v)=>{let b=v[0],T=v[1],k=v[2];
return r!=="datetime"&&k!==r||n.includes(T)||h.push(T,b),h},[]),s=fr(t,"largestUnit",r,"auto");if(n.includes(s))throw new RangeError(
`largestUnit must be one of ${o.join(", ")}, not ${s}`);let l=di(t),c=Jr(t,"trunc");e==="since"&&(c=function(h){switch(h){case"\
ceil":return"floor";case"floor":return"ceil";case"halfCeil":return"halfFloor";case"halfFloor":return"halfCeil";default:return h}}(
c));let u=fr(t,"smallestUnit",r,a);if(n.includes(u))throw new RangeError(`smallestUnit must be one of ${o.join(", ")}, n\
ot ${u}`);let d=In(i,u);if(s==="auto"&&(s=d),In(s,u)!==s)throw new RangeError(`largestUnit ${s} cannot be smaller than s\
mallestUnit ${u}`);let f={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[u];return f!==void 0&&
pi(l,f,!1),{largestUnit:s,roundingIncrement:l,roundingMode:c,smallestUnit:u}}function Qm(e,t,r,n){let a=po(r),i=hi(e,J(n),
"time",[],"nanosecond","second"),o=Dr(Nd(g(t,ie),g(a,ie),i.roundingIncrement,i.smallestUnit,i.roundingMode),i.largestUnit);
return e==="since"&&(o=mr(o)),o}function eg(e,t,r,n){let a=co(r),i=g(t,j),o=g(a,j);if(!on(i,o))throw new RangeError(`can\
not compute difference between dates of ${i} and ${o} calendars`);let s=hi(e,J(n),"date",[],"day","day"),l=It("%Temporal\
.Duration%"),c=g(t,oe),u=g(a,oe);if(ln(c,u)===0)return new l;let d={date:Ko(i,c,u,s.largestUnit),time:Be.ZERO};if(s.smallestUnit!==
"day"||s.roundingIncrement!==1){let h=Oe(c,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});
d=Ll(d,Rt(Oe(u,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),h,null,i,s.largestUnit,
s.roundingIncrement,s.smallestUnit,s.roundingMode)}let f=Dr(d,"day");return e==="since"&&(f=mr(f)),f}function tg(e,t,r,n){
let a=uo(r),i=g(t,j),o=g(a,j);if(!on(i,o))throw new RangeError(`cannot compute difference between dates of ${i} and ${o}\
 calendars`);let s=hi(e,J(n),"datetime",[],"nanosecond","day"),l=It("%Temporal.Duration%"),c=g(t,Ye),u=g(a,Ye);if(li(c,u)===
0)return new l;let d=Dr(ay(c,u,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode),s.largestUnit);return e===
"since"&&(d=mr(d)),d}function rg(e,t,r,n){let a=Kn(r),i=hi(e,J(n),"time",[],"nanosecond","hour"),o=Cd(g(t,at),g(a,at));o=
wl(o,i.roundingIncrement,i.smallestUnit,i.roundingMode);let s=Dr(On({years:0,months:0,weeks:0,days:0},o),i.largestUnit);
return e==="since"&&(s=mr(s)),s}function ng(e,t,r,n){let a=fo(r),i=g(t,j),o=g(a,j);if(!on(i,o))throw new RangeError(`can\
not compute difference between months of ${i} and ${o} calendars`);let s=hi(e,J(n),"date",["week","day"],"month","year"),
l=It("%Temporal.Duration%");if(ln(g(t,oe),g(a,oe))==0)return new l;let c=ar(i,g(t,oe),"year-month");c.day=1;let u=Qn(i,c,
"constrain"),d=ar(i,g(a,oe),"year-month");d.day=1;let f=Qn(i,d,"constrain"),h={date:jt(Ko(i,u,f,s.largestUnit),0,0),time:Be.
ZERO};if(s.smallestUnit!=="month"||s.roundingIncrement!==1){let b=Oe(u,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,
microsecond:0,nanosecond:0});h=Ll(h,Rt(Oe(f,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),
b,null,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode)}let v=Dr(h,"day");return e==="since"&&(v=mr(v)),
v}function ag(e,t,r,n){let a=ho(r),i=g(t,j),o=g(a,j);if(!on(i,o))throw new RangeError(`cannot compute difference between\
 dates of ${i} and ${o} calendars`);let s=hi(e,J(n),"datetime",[],"nanosecond","hour"),l=g(t,ie),c=g(a,ie),u=It("%Tempor\
al.Duration%"),d;if(An(s.largestUnit)!=="date")d=Dr(Nd(l,c,s.roundingIncrement,s.smallestUnit,s.roundingMode),s.largestUnit);else{
let f=g(t,Ne);if(!zg(f,g(a,Ne)))throw new RangeError("When calculating difference between time zones, largestUnit must b\
e 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");if(I.default.
equal(l,c))return new u;d=Dr(iy(l,c,f,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode),"hour")}return e===
"since"&&(d=mr(d)),d}function si({hour:e,minute:t,second:r,millisecond:n,microsecond:a,nanosecond:i},o){let s=r,l=i;return s+=
o.sec,l+=o.subsec,Yn(e,t,s,n,a,l)}function Xu(e,t){let r=t.addToEpochNs(e);return sn(r),r}function mo(e,t,r,n,a="constra\
in"){if(Dl(n.date)===0)return Xu(e,n.time);let i=jr(t,e);return Xu(Lt(t,Oe(xr(r,i.isoDate,n.date,a),i.time),"compatible"),
n.time)}function ig(e,t,r){let n=Mr(r);e==="subtract"&&(n=mr(n));let a=In(_n(t),_n(n));if(tn(a))throw new RangeError("Fo\
r years, months, or weeks arithmetic, use date arithmetic relative to a starting point");let i=nn(t),o=nn(n);return Dr(On(
{years:0,months:0,weeks:0,days:0},i.time.add(o.time)),a)}function og(e,t,r){let n=Mr(r);e==="subtract"&&(n=mr(n));let a=_n(
n);if(An(a)==="date")throw new RangeError(`Duration field ${a} not supported by Temporal.Instant. Try Temporal.ZonedDate\
Time instead.`);let i=nn(n);return Kr(Xu(g(t,ie),i.time))}function sg(e,t,r,n){let a=g(t,j),i=Mr(r);e==="subtract"&&(i=mr(
i));let o=ey(i),s=Re(J(n));return rr(xr(a,g(t,oe),o,s),a)}function lg(e,t,r,n){let a=Mr(r);e==="subtract"&&(a=mr(a));let i=Re(
J(n)),o=g(t,j),s=nn(a),l=g(t,Ye),c=si(l.time,s.time),u=jt(s.date,c.deltaDays);return jl(u.years,u.months,u.weeks,u.days,
0,0,0,0,0,0),Pr(Oe(xr(o,l.isoDate,u,i),c),o)}function cg(e,t,r){let n=Mr(r);e==="subtract"&&(n=mr(n));let a=nn(n),{hour:i,
minute:o,second:s,millisecond:l,microsecond:c,nanosecond:u}=si(g(t,at),a.time);return $n(Nl(i,o,s,l,c,u,"reject"))}function ug(e,t,r,n){
let a=Mr(r);e==="subtract"&&(a=mr(a));let i=Re(J(n)),o=bl(a),s=g(t,j),l=ar(s,g(t,oe),"year-month");l.day=1;let c=Qn(s,l,
"constrain");if(o<0){let d=xr(s,c,{months:1},"constrain");c=hr(d.year,d.month,d.day-1)}let u=ey(a);return Ia(c),ti(xo(s,
ar(s,xr(s,c,u,i),"year-month"),i),s)}function dg(e,t,r,n){let a=Mr(r);e==="subtract"&&(a=mr(a));let i=Re(J(n)),o=g(t,Ne),
s=g(t,j),l=Xa(a);return Mt(mo(g(t,ie),o,s,l,i),o,s)}function Gn(e,t,r){let n=Math.trunc(e/t),a=e%t,i=e<0?"negative":"pos\
itive",o=Math.abs(n),s=o+1,l=pr(Math.abs(2*a)-t),c=o%2==0,u=$l(r,i),d=a===0?o:Rl(o,s,l,c,u);return t*(i==="positive"?d:-d)}
function Qu(e,t,r,n){let a=oi[r]*t;return function(i,o,s){let l=xn(i),c=xn(o),u=I.default.divide(l,c),d=I.default.remainder(
l,c),f=$l(s,"positive"),h,v;I.default.lessThan(l,Sr)?(h=I.default.subtract(u,ko),v=u):(h=u,v=I.default.add(u,ko));let b=dl(
va(I.default.multiply(d,Ed)),c)*(I.default.lessThan(l,Sr)?-1:1)+0,T=I.default.equal(d,Sr)?u:Rl(h,v,b,mg(h),f);return I.default.
multiply(T,c)}(e,I.default.BigInt(a),n)}function ed(e,t,r,n){Zu(e);let{year:a,month:i,day:o}=e.isoDate,s=td(e.time,t,r,n);
return Oe(hr(a,i,o+s.deltaDays),s)}function td({hour:e,minute:t,second:r,millisecond:n,microsecond:a,nanosecond:i},o,s,l){
let c;switch(s){case"day":case"hour":c=1e3*(1e3*(1e3*(60*(60*e+t)+r)+n)+a)+i;break;case"minute":c=1e3*(1e3*(1e3*(60*t+r)+
n)+a)+i;break;case"second":c=1e3*(1e3*(1e3*r+n)+a)+i;break;case"millisecond":c=1e3*(1e3*n+a)+i;break;case"microsecond":c=
1e3*a+i;break;case"nanosecond":c=i}let u=oi[s],d=Gn(c,u*o,l)/u;switch(s){case"day":return{deltaDays:d,hour:0,minute:0,second:0,
millisecond:0,microsecond:0,nanosecond:0};case"hour":return Yn(d,0,0,0,0,0);case"minute":return Yn(e,d,0,0,0,0);case"sec\
ond":return Yn(e,t,d,0,0,0);case"millisecond":return Yn(e,t,r,d,0,0);case"microsecond":return Yn(e,t,r,n,d,0);case"nanos\
econd":return Yn(e,t,r,n,a,d);default:throw new Error(`Invalid unit ${s}`)}}function wl(e,t,r,n){let a=oi[r];return e.round(
I.default.BigInt(a*t),n)}function To(e,t){let r=oi[t];return e.fdiv(I.default.BigInt(r))}function ln(e,t){return e.year!==
t.year?pr(e.year-t.year):e.month!==t.month?pr(e.month-t.month):e.day!==t.day?pr(e.day-t.day):0}function rd(e,t){return e.
hour!==t.hour?pr(e.hour-t.hour):e.minute!==t.minute?pr(e.minute-t.minute):e.second!==t.second?pr(e.second-t.second):e.millisecond!==
t.millisecond?pr(e.millisecond-t.millisecond):e.microsecond!==t.microsecond?pr(e.microsecond-t.microsecond):e.nanosecond!==
t.nanosecond?pr(e.nanosecond-t.nanosecond):0}function li(e,t){let r=ln(e.isoDate,t.isoDate);return r!==0?r:rd(e.time,t.time)}
function oy(e){let t=Tl(e);return globalThis.BigInt!==void 0?globalThis.BigInt(t.toString(10)):t}function Lr(e,t){let r=xn(
e),{quotient:n,remainder:a}=so(r,Fo),i=I.default.toNumber(n);return t==="floor"&&I.default.toNumber(a)<0&&(i-=1),t==="ce\
il"&&I.default.toNumber(a)>0&&(i+=1),i}function Gr(e){if(!Number.isInteger(e))throw new RangeError("epoch milliseconds m\
ust be an integer");return I.default.multiply(I.default.BigInt(e),Fo)}function Tl(e){let t=e;if(typeof e=="object"){let r=e[Symbol.
toPrimitive];r&&typeof r=="function"&&(t=r.call(e,"number"))}if(typeof t=="number")throw new TypeError("cannot convert n\
umber to bigint");return typeof t=="bigint"?I.default.BigInt(t.toString(10)):I.default.BigInt(t)}var nd=(()=>{let e=I.default.
BigInt(Date.now()%1e6);return()=>{let t=Date.now(),r=I.default.BigInt(t),n=I.default.add(Gr(t),e);return e=I.default.remainder(
r,Fo),I.default.greaterThan(n,ai)?ai:I.default.lessThan(n,So)?So:n}})();function io(){return new Intl.DateTimeFormat().resolvedOptions().
timeZone}function pr(e){return e<0?-1:e>0?1:e}function J(e){if(e===void 0)return Object.create(null);if(it(e)&&e!==null)
return e;throw new TypeError("Options parameter must be an object, not "+(e===null?"null":typeof e))}function _a(e,t){let r=Object.
create(null);return r[e]=t,r}function Cn(e,t,r,n){let a=e[t];if(a!==void 0){if(a=Ol(a),!r.includes(a))throw new RangeError(
`${t} must be one of ${r.join(", ")}, not ${a}`);return a}if(n===Pn)throw new RangeError(`${t} option is required`);return n}
function or(e){let t=Ro(e);if(!U1.includes(Ro(t)))throw new RangeError(`invalid calendar identifier ${t}`);switch(t){case"\
ethiopic-amete-alem":return"ethioaa";case"islamicc":return"islamic-civil"}return t}function Ro(e){let t="";for(let r=0;r<
e.length;r++){let n=e.charCodeAt(r);t+=n>=65&&n<=90?String.fromCharCode(n+32):String.fromCharCode(n)}return t}function ra(e){
throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${e==="PlainMon\
thDay"?"Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))":`Temporal.${e}.compare(obj1, obj2)`}\
, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use pr\
operties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), n\
ot str + obj. In React, coerce to a string before rendering a Temporal object.`)}var z1=new RegExp(`^${Rg.source}$`),Y1=new RegExp(
`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);function sy(e,t,r,n=e(
t),a=e(r)){let i=t,o=r,s=n,l=a;for(;o-i>1;){let c=Math.trunc((i+o)/2),u=e(c);u===s?(i=c,s=u):u===l&&(o=c,l=u)}return o}function ly(e){
return[...e]}function cy(e,t){if(e!=="gregory"&&e!=="iso8601")return;let r=Xo[e],n=t.year,{dayOfWeek:a,dayOfYear:i,daysInYear:o}=r.
isoToDate(t,{dayOfWeek:!0,dayOfYear:!0,daysInYear:!0}),s=r.getFirstDayOfWeek(),l=r.getMinimalDaysInFirstWeek(),c=(a+7-s)%
7,u=(a-i+7001-s)%7,d=Math.floor((i-1+u)/7);if(7-u>=l&&++d,d==0)d=function(f,h,v,b){let T=(b-f-v+1)%7;T<0&&(T+=7);let k=Math.
floor((v+T-1)/7);return 7-T>=h&&++k,k}(s,l,i+r.isoToDate(r.dateAdd(t,{years:-1},"constrain"),{daysInYear:!0}).daysInYear,
a),n--;else if(i>=o-5){let f=(c+o-i)%7;f<0&&(f+=7),6-f>=l&&i+7-c>o&&(d=1,n++)}return{week:d,year:n}}function pg(e,t,r,n,a){
if(t!==a.year){if(e*(t-a.year)>0)return!0}else if(r!==a.month){if(e*(r-a.month)>0)return!0}else if(n!==a.day&&e*(n-a.day)>
0)return!0;return!1}var Xo={};function Aa(e){if(!e.startsWith("M"))throw new RangeError(`Invalid month code: ${e}.  Mont\
h codes must start with M.`);let t=+e.slice(1);if(Number.isNaN(t))throw new RangeError(`Invalid month code: ${e}`);return t}
function an(e,t=!1){return`M${`${e}`.padStart(2,"0")}${t?"L":""}`}function Pd(e,t=void 0,r=12){let{month:n,monthCode:a}=e;
if(a===void 0){if(n===void 0)throw new TypeError("Either month or monthCode are required");t==="reject"&&Et(n,1,r),t==="\
constrain"&&(n=tr(n,1,r)),a=an(n)}else{let i=Aa(a);if(a!==an(i))throw new RangeError(`Invalid month code: ${a}`);if(n!==
void 0&&n!==i)throw new RangeError(`monthCode ${a} and month ${n} must match if both are present`);if(n=i,n<1||n>r)throw new RangeError(
`Invalid monthCode: ${a}`)}return{...e,month:n,monthCode:a}}Xo.iso8601={resolveFields(e,t){if((t==="date"||t==="year-mon\
th")&&e.year===void 0)throw new TypeError("year is required");if((t==="date"||t==="month-day")&&e.day===void 0)throw new TypeError(
"day is required");Object.assign(e,Pd(e))},dateToISO:(e,t)=>bo(e.year,e.month,e.day,t),monthDayToISOReferenceDate(e,t){let{
month:r,day:n}=bo(e.year??1972,e.month,e.day,t);return{month:r,day:n,year:1972}},extraFields:()=>[],fieldKeysToIgnore(e){
let t=new Set;for(let r=0;r<e.length;r++){let n=e[r];t.add(n),n==="month"?t.add("monthCode"):n==="monthCode"&&t.add("mon\
th")}return ly(t)},dateAdd(e,{years:t=0,months:r=0,weeks:n=0,days:a=0},i){let{year:o,month:s,day:l}=e;return o+=t,s+=r,{
year:o,month:s}=ba(o,s),{year:o,month:s,day:l}=bo(o,s,l,i),l+=a+7*n,hr(o,s,l)},dateUntil(e,t,r){let n=-ln(e,t);if(n===0)
return{years:0,months:0,weeks:0,days:0};let a,i=0,o=0;if(r==="year"||r==="month"){let u=t.year-e.year;for(u!==0&&(u-=n);!pg(
n,e.year+u,e.month,e.day,t);)i=u,u+=n;let d=n;for(a=ba(e.year+i,e.month+d);!pg(n,a.year,a.month,e.day,t);)o=d,d+=n,a=ba(
a.year,a.month+n);r==="month"&&(o+=12*i,i=0)}a=ba(e.year+i,e.month+o);let s=Qg(a.year,a.month,e.day),l=0,c=xa(t.year,t.month-
1,t.day)-xa(s.year,s.month-1,s.day);return r==="week"&&(l=Math.trunc(c/7),c%=7),{years:i,months:o,weeks:l,days:c}},isoToDate({
year:e,month:t,day:r},n){let a={era:void 0,eraYear:void 0,year:e,month:t,day:r,daysInWeek:7,monthsInYear:12};if(n.monthCode&&
(a.monthCode=an(t)),n.dayOfWeek){let i=t+(t<3?10:-2),o=e-(t<3?1:0),s=Math.floor(o/100),l=o-100*s,c=(r+Math.floor(2.6*i-.2)+
(l+Math.floor(l/4))+(Math.floor(s/4)-2*s))%7;a.dayOfWeek=c+(c<=0?7:0)}if(n.dayOfYear){let i=r;for(let o=t-1;o>0;o--)i+=Ta(
e,o);a.dayOfYear=i}return n.weekOfYear&&(a.weekOfYear=cy("iso8601",{year:e,month:t,day:r})),n.daysInMonth&&(a.daysInMonth=
Ta(e,t)),(n.daysInYear||n.inLeapYear)&&(a.inLeapYear=vl(e),a.daysInYear=a.inLeapYear?366:365),a},getFirstDayOfWeek:()=>1,
getMinimalDaysInFirstWeek:()=>4};var Tr=class e{constructor(t){if(this.map=new Map,this.calls=0,this.hits=0,this.misses=
0,t!==void 0){let r=0;for(let n of t.map.entries()){if(++r>e.MAX_CACHE_ENTRIES)break;this.map.set(...n)}}}get(t){let r=this.
map.get(t);return r&&(this.hits++,this.report()),this.calls++,r}set(t,r){this.map.set(t,r),this.misses++,this.report()}report(){}setObject(t){
if(e.objectMap.get(t))throw new RangeError("object already cached");e.objectMap.set(t,this),this.report()}static getCacheForObject(t){
let r=e.objectMap.get(t);return r||(r=new e,e.objectMap.set(t,r)),r}};function uy({isoYear:e,isoMonth:t,isoDay:r}){return`${Zo(
e)}-${_r(t)}-${_r(r)}T00:00Z`}function Mu(e,t){return{years:e.year-t.year,months:e.month-t.month,days:e.day-t.day}}Tr.objectMap=
new WeakMap,Tr.MAX_CACHE_ENTRIES=1e3;var Dn=class{constructor(){this.eras=[],this.hasEra=!1,this.erasBeginMidYear=!1}getFormatter(){
return this.formatter===void 0&&(this.formatter=new Intl.DateTimeFormat(`en-US-u-ca-${this.id}`,{day:"numeric",month:"nu\
meric",year:"numeric",era:"short",timeZone:"UTC"})),this.formatter}getCalendarParts(t){let r=this.getFormatter(),n=new Date(
t);if(t==="-271821-04-19T00:00Z"){let a=r.resolvedOptions();r=new Intl.DateTimeFormat(a.locale,{...a,timeZone:"Etc/GMT+1"}),
n=new Date("-271821-04-20T00:00Z")}try{return r.formatToParts(n)}catch{throw new RangeError(`Invalid ISO date: ${t}`)}}isoToCalendarDate(t,r){
let{year:n,month:a,day:i}=t,o=JSON.stringify({func:"isoToCalendarDate",isoYear:n,isoMonth:a,isoDay:i,id:this.id}),s=r.get(
o);if(s)return s;let l=uy({isoYear:n,isoMonth:a,isoDay:i}),c=this.getCalendarParts(l),u={};for(let f=0;f<c.length;f++){let{
type:h,value:v}=c[f];if(h!=="year"&&h!=="relatedYear"||(this.hasEra?u.eraYear=+v:u.year=+v),h==="month"){let b=/^([0-9]*)(.*?)$/.
exec(v);if(!b||b.length!=3||!b[1]&&!b[2])throw new RangeError(`Unexpected month: ${v}`);if(u.month=b[1]?+b[1]:1,u.month<
1)throw new RangeError(`Invalid month ${v} from ${l}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/is\
sues/detail?id=10527)`);if(u.month>13)throw new RangeError(`Invalid month ${v} from ${l}[u-ca-${this.id}] (probably due \
to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);b[2]&&(u.monthExtra=b[2])}h==="day"&&(u.day=+v),this.hasEra&&
h==="era"&&v!=null&&v!==""&&(u.era=v.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu,"").replace(/ /g,"-").toLowerCase())}
if(this.hasEra&&u.eraYear===void 0)throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id}\
 calendar. Try Node 14+ or modern browsers.`);if(this.hasEra){let f=this.eras.find(h=>u.era===h.genericName);f&&(u.era=f.
code)}if(this.reviseIntlEra){let{era:f,eraYear:h}=this.reviseIntlEra(u,t);u.era=f,u.eraYear=h}this.checkIcuBugs&&this.checkIcuBugs(
t);let d=this.adjustCalendarDate(u,r,"constrain",!0);if(d.year===void 0)throw new RangeError(`Missing year converting ${JSON.
stringify(t)}`);if(d.month===void 0)throw new RangeError(`Missing month converting ${JSON.stringify(t)}`);if(d.day===void 0)
throw new RangeError(`Missing day converting ${JSON.stringify(t)}`);return r.set(o,d),["constrain","reject"].forEach(f=>{
let h=JSON.stringify({func:"calendarToIsoDate",year:d.year,month:d.month,day:d.day,overflow:f,id:this.id});r.set(h,t)}),
d}validateCalendarDate(t){let{month:r,year:n,day:a,eraYear:i,monthCode:o,monthExtra:s}=t;if(s!==void 0)throw new RangeError(
"Unexpected `monthExtra` value");if(n===void 0&&i===void 0)throw new TypeError("year or eraYear is required");if(r===void 0&&
o===void 0)throw new TypeError("month or monthCode is required");if(a===void 0)throw new RangeError("Missing day");if(o!==
void 0){if(typeof o!="string")throw new RangeError("monthCode must be a string, not "+typeof o);if(!/^M([01]?\d)(L?)$/.test(
o))throw new RangeError(`Invalid monthCode: ${o}`)}if(this.hasEra&&t.era===void 0!=(t.eraYear===void 0))throw new TypeError(
"properties era and eraYear must be provided together")}adjustCalendarDate(t,r=void 0,n="constrain",a=!1){if(this.calendarType===
"lunisolar")throw new RangeError("Override required for lunisolar calendars");let i=t;this.validateCalendarDate(i);let o=this.
monthsInYear(i,r),{month:s,monthCode:l}=i;return{month:s,monthCode:l}=Pd(i,n,o),{...i,month:s,monthCode:l}}regulateMonthDayNaive(t,r,n){
let a=this.monthsInYear(t,n),{month:i,day:o}=t;return r==="reject"?(Et(i,1,a),Et(o,1,this.maximumMonthLength(t))):(i=tr(
i,1,a),o=tr(o,1,this.maximumMonthLength({...t,month:i}))),{...t,month:i,day:o}}calendarToIsoDate(t,r="constrain",n){let a=t,
i=this.adjustCalendarDate(t,n,r,!1);i=this.regulateMonthDayNaive(i,r,n);let{year:o,month:s,day:l}=i,c=JSON.stringify({func:"\
calendarToIsoDate",year:o,month:s,day:l,overflow:r,id:this.id}),u,d=n.get(c);if(d||a.year!==void 0&&a.month!==void 0&&a.
day!==void 0&&(a.year!==i.year||a.month!==i.month||a.day!==i.day)&&(u=JSON.stringify({func:"calendarToIsoDate",year:a.year,
month:a.month,day:a.day,overflow:r,id:this.id}),d=n.get(u),d))return d;let f=this.estimateIsoDate({year:o,month:s,day:l}),
h=S=>{let $=this.addDaysIso(f,S);if(i.day>this.minimumMonthLength(i)){let N=this.isoToCalendarDate($,n);for(;N.month!==s||
N.year!==o;){if(r==="reject")throw new RangeError(`day ${l} does not exist in month ${s} of year ${o}`);$=this.addDaysIso(
$,-1),N=this.isoToCalendarDate($,n)}}return $},v=0,b=this.isoToCalendarDate(f,n),T=Mu(i,b);if(T.years!==0||T.months!==0||
T.days!==0){let S=365*T.years+30*T.months+T.days;f=this.addDaysIso(f,S),b=this.isoToCalendarDate(f,n),T=Mu(i,b),T.years===
0&&T.months===0?f=h(T.days):v=this.compareCalendarDates(i,b)}let k=8;for(;v;){f=this.addDaysIso(f,v*k);let S=b;b=this.isoToCalendarDate(
f,n);let $=v;if(v=this.compareCalendarDates(i,b),v){if(T=Mu(i,b),T.years===0&&T.months===0)f=h(T.days),v=0;else if($&&v!==
$)if(k>1)k/=2;else{if(r==="reject")throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({...a})}`);
this.compareCalendarDates(b,S)>0&&(f=this.addDaysIso(f,-1)),v=0}}}if(n.set(c,f),u&&n.set(u,f),i.year===void 0||i.month===
void 0||i.day===void 0||i.monthCode===void 0||this.hasEra&&(i.era===void 0||i.eraYear===void 0))throw new RangeError("Un\
expected missing property");return f}compareCalendarDates(t,r){return t.year!==r.year?pr(t.year-r.year):t.month!==r.month?
pr(t.month-r.month):t.day!==r.day?pr(t.day-r.day):0}regulateDate(t,r="constrain",n){let a=this.calendarToIsoDate(t,r,n);
return this.isoToCalendarDate(a,n)}addDaysIso(t,r){return hr(t.year,t.month,t.day+r)}addDaysCalendar(t,r,n){let a=this.calendarToIsoDate(
t,"constrain",n),i=this.addDaysIso(a,r);return this.isoToCalendarDate(i,n)}addMonthsCalendar(t,r,n,a){let i=t,{day:o}=i;
for(let s=0,l=Math.abs(r);s<l;s++){let{month:c}=i,u=i,d=r<0?-Math.max(o,this.daysInPreviousMonth(i,a)):this.daysInMonth(
i,a),f=this.calendarToIsoDate(i,"constrain",a),h=this.addDaysIso(f,d);if(i=this.isoToCalendarDate(h,a),r>0){let v=this.monthsInYear(
u,a);for(;i.month-1!=c%v;)h=this.addDaysIso(h,-1),i=this.isoToCalendarDate(h,a)}i.day!==o&&(i=this.regulateDate({...i,day:o},
"constrain",a))}if(n==="reject"&&i.day!==o)throw new RangeError(`Day ${o} does not exist in resulting calendar month`);return i}addCalendar(t,{
years:r=0,months:n=0,weeks:a=0,days:i=0},o,s){let{year:l,day:c,monthCode:u}=t,d=this.adjustCalendarDate({year:l+r,monthCode:u,
day:c},s),f=this.addMonthsCalendar(d,n,o,s),h=i+7*a;return this.addDaysCalendar(f,h,s)}untilCalendar(t,r,n,a){let i=0,o=0,
s=0,l=0;switch(n){case"day":i=this.calendarDaysUntil(t,r,a);break;case"week":{let c=this.calendarDaysUntil(t,r,a);i=c%7,
o=(c-i)/7;break}case"month":case"year":{let c=this.compareCalendarDates(r,t);if(!c)return{years:0,months:0,weeks:0,days:0};
let u=r.year-t.year,d=r.day-t.day;if(n==="year"&&u){let v=0;r.monthCode>t.monthCode&&(v=1),r.monthCode<t.monthCode&&(v=-1),
v||(v=Math.sign(d)),l=v*c<0?u-c:u}let f,h=l?this.addCalendar(t,{years:l},"constrain",a):t;do s+=c,f=h,h=this.addMonthsCalendar(
f,c,"constrain",a),h.day!==t.day&&(h=this.regulateDate({...h,day:t.day},"constrain",a));while(this.compareCalendarDates(
r,h)*c>=0);s-=c,i=this.calendarDaysUntil(f,r,a);break}}return{years:l,months:s,weeks:o,days:i}}daysInMonth(t,r){let{day:n}=t,
a=this.maximumMonthLength(t),i=this.minimumMonthLength(t);if(i===a)return i;let o=n<=a-i?a:i,s=this.calendarToIsoDate(t,
"constrain",r),l=this.addDaysIso(s,o),c=this.isoToCalendarDate(l,r),u=this.addDaysIso(l,-c.day);return this.isoToCalendarDate(
u,r).day}daysInPreviousMonth(t,r){let{day:n,month:a,year:i}=t,o={year:a>1?i:i-1,month:a,day:1},s=a>1?a-1:this.monthsInYear(
o,r);o={...o,month:s};let l=this.minimumMonthLength(o),c=this.maximumMonthLength(o);if(l===c)return c;let u=this.calendarToIsoDate(
t,"constrain",r),d=this.addDaysIso(u,-n);return this.isoToCalendarDate(d,r).day}startOfCalendarYear(t){return{year:t.year,
month:1,monthCode:"M01",day:1}}startOfCalendarMonth(t){return{year:t.year,month:t.month,day:1}}calendarDaysUntil(t,r,n){
let a=this.calendarToIsoDate(t,"constrain",n),i=this.calendarToIsoDate(r,"constrain",n);return xa(i.year,i.month-1,i.day)-
xa(a.year,a.month-1,a.day)}monthDaySearchStartYear(t,r){return 1972}monthDayFromFields(t,r,n){let a,i,o,s,l,{era:c,eraYear:u,
year:d,month:f,monthCode:h,day:v}=t;if(f!==void 0&&d===void 0&&(!this.hasEra||c===void 0||u===void 0))throw new TypeError(
"when month is present, year (or era and eraYear) are required");(h===void 0||d!==void 0||this.hasEra&&u!==void 0)&&({monthCode:h,
day:v}=this.isoToCalendarDate(this.calendarToIsoDate(t,r,n),n));let b={year:this.monthDaySearchStartYear(h,v),month:12,day:31},
T=this.isoToCalendarDate(b,n),k=T.monthCode>h||T.monthCode===h&&T.day>=v?T.year:T.year-1;for(let S=0;S<20;S++){let $=this.
adjustCalendarDate({day:v,monthCode:h,year:k-S},n),N=this.calendarToIsoDate($,"constrain",n),A=this.isoToCalendarDate(N,
n);if({year:a,month:i,day:o}=N,A.monthCode===h&&A.day===v)return{month:i,day:o,year:a};if(r==="constrain"){let L=this.maxLengthOfMonthCodeInAnyYear(
A.monthCode);if(A.monthCode===h&&A.day===L&&v>L)return{month:i,day:o,year:a};(s===void 0||A.monthCode===s.monthCode&&A.day>
s.day)&&(s=A,l=N)}}if(r==="constrain"&&l!==void 0)return l;throw new RangeError(`No recent ${this.id} year with monthCod\
e ${h} and day ${v}`)}getFirstDayOfWeek(){}getMinimalDaysInFirstWeek(){}},ad=class extends Dn{constructor(){super(...arguments),
this.id="hebrew",this.calendarType="lunisolar",this.months={Tishri:{leap:1,regular:1,monthCode:"M01",days:30},Heshvan:{leap:2,
regular:2,monthCode:"M02",days:{min:29,max:30}},Kislev:{leap:3,regular:3,monthCode:"M03",days:{min:29,max:30}},Tevet:{leap:4,
regular:4,monthCode:"M04",days:29},Shevat:{leap:5,regular:5,monthCode:"M05",days:30},Adar:{leap:void 0,regular:6,monthCode:"\
M06",days:29},"Adar I":{leap:6,regular:void 0,monthCode:"M05L",days:30},"Adar II":{leap:7,regular:void 0,monthCode:"M06",
days:29},Nisan:{leap:8,regular:7,monthCode:"M07",days:30},Iyar:{leap:9,regular:8,monthCode:"M08",days:29},Sivan:{leap:10,
regular:9,monthCode:"M09",days:30},Tamuz:{leap:11,regular:10,monthCode:"M10",days:29},Av:{leap:12,regular:11,monthCode:"\
M11",days:30},Elul:{leap:13,regular:12,monthCode:"M12",days:29}}}inLeapYear(t){let{year:r}=t;return(7*r+1)%19<7}monthsInYear(t){
return this.inLeapYear(t)?13:12}minimumMonthLength(t){return this.minMaxMonthLength(t,"min")}maximumMonthLength(t){return this.
minMaxMonthLength(t,"max")}minMaxMonthLength(t,r){let{month:n,year:a}=t,i=this.getMonthCode(a,n),o=Object.entries(this.months).
find(l=>l[1].monthCode===i);if(o===void 0)throw new RangeError(`unmatched Hebrew month: ${n}`);let s=o[1].days;return typeof s==
"number"?s:s[r]}maxLengthOfMonthCodeInAnyYear(t){return["M04","M06","M08","M10","M12"].includes(t)?29:30}estimateIsoDate(t){
let{year:r}=t;return{year:r-3760,month:1,day:1}}getMonthCode(t,r){return this.inLeapYear({year:t})?r===6?an(5,!0):an(r<6?
r:r-1):an(r)}adjustCalendarDate(t,r,n="constrain",a=!1){let{year:i,month:o,monthCode:s,day:l,monthExtra:c}=t;if(i===void 0)
throw new TypeError("Missing property: year");if(a){if(c){let u=this.months[c];if(!u)throw new RangeError(`Unrecognized \
month from formatToParts: ${c}`);o=this.inLeapYear({year:i})?u.leap:u.regular}return s=this.getMonthCode(i,o),{year:i,month:o,
day:l,monthCode:s}}if(this.validateCalendarDate(t),o===void 0)if(s.endsWith("L")){if(s!=="M05L")throw new RangeError(`He\
brew leap month must have monthCode M05L, not ${s}`);if(o=6,!this.inLeapYear({year:i})){if(n==="reject")throw new RangeError(
`Hebrew monthCode M05L is invalid in year ${i} which is not a leap year`);o=6,s="M06"}}else{o=Aa(s),this.inLeapYear({year:i})&&
o>=6&&o++;let u=this.monthsInYear({year:i});if(o<1||o>u)throw new RangeError(`Invalid monthCode: ${s}`)}else if(n==="rej\
ect"?(Et(o,1,this.monthsInYear({year:i})),Et(l,1,this.maximumMonthLength({year:i,month:o}))):(o=tr(o,1,this.monthsInYear(
{year:i})),l=tr(l,1,this.maximumMonthLength({year:i,month:o}))),s===void 0)s=this.getMonthCode(i,o);else if(this.getMonthCode(
i,o)!==s)throw new RangeError(`monthCode ${s} doesn't correspond to month ${o} in Hebrew year ${i}`);return{...t,day:l,month:o,
monthCode:s,year:i}}},ea=class extends Dn{constructor(){super(...arguments),this.calendarType="lunar",this.DAYS_PER_ISLAMIC_YEAR=
354+11/30,this.DAYS_PER_ISO_YEAR=365.2425}inLeapYear(t,r){let n={year:t.year,month:1,monthCode:"M01",day:1},a={year:t.year+
1,month:1,monthCode:"M01",day:1};return this.calendarDaysUntil(n,a,r)===355}monthsInYear(){return 12}minimumMonthLength(){
return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(){return 30}estimateIsoDate(t){let{year:r}=this.adjustCalendarDate(
t);return{year:Math.floor(r*this.DAYS_PER_ISLAMIC_YEAR/this.DAYS_PER_ISO_YEAR)+622,month:1,day:1}}},id=class extends ea{constructor(){
super(...arguments),this.id="islamic"}},od=class extends ea{constructor(){super(...arguments),this.id="islamic-umalqura"}},
sd=class extends ea{constructor(){super(...arguments),this.id="islamic-tbla"}},ld=class extends ea{constructor(){super(...arguments),
this.id="islamic-civil"}},cd=class extends ea{constructor(){super(...arguments),this.id="islamic-rgsa"}},ud=class extends ea{constructor(){
super(...arguments),this.id="islamicc"}},dd=class extends Dn{constructor(){super(...arguments),this.id="persian",this.calendarType=
"solar"}inLeapYear(t,r){return this.daysInMonth({year:t.year,month:12,day:1},r)===30}monthsInYear(){return 12}minimumMonthLength(t){
let{month:r}=t;return r===12?29:r<=6?31:30}maximumMonthLength(t){let{month:r}=t;return r===12?30:r<=6?31:30}maxLengthOfMonthCodeInAnyYear(t){
return Aa(t)<=6?31:30}estimateIsoDate(t){let{year:r}=this.adjustCalendarDate(t);return{year:r+621,month:1,day:1}}},pd=class extends Dn{constructor(){
super(...arguments),this.id="indian",this.calendarType="solar",this.months={1:{length:30,month:3,day:22,leap:{length:31,
month:3,day:21}},2:{length:31,month:4,day:21},3:{length:31,month:5,day:22},4:{length:31,month:6,day:22},5:{length:31,month:7,
day:23},6:{length:31,month:8,day:23},7:{length:30,month:9,day:23},8:{length:30,month:10,day:23},9:{length:30,month:11,day:22},
10:{length:30,month:12,day:22},11:{length:30,month:1,nextYear:!0,day:21},12:{length:30,month:2,nextYear:!0,day:20}},this.
vulnerableToBceBug=new Date("0000-01-01T00:00Z").toLocaleDateString("en-US-u-ca-indian",{timeZone:"UTC"})!=="10/11/-79 S\
aka"}inLeapYear(t){return Dd(t.year+78)}monthsInYear(){return 12}minimumMonthLength(t){return this.getMonthInfo(t).length}maximumMonthLength(t){
return this.getMonthInfo(t).length}maxLengthOfMonthCodeInAnyYear(t){let r=Aa(t),n=this.months[r];return n=n.leap??n,n.length}getMonthInfo(t){
let{month:r}=t,n=this.months[r];if(n===void 0)throw new RangeError(`Invalid month: ${r}`);return this.inLeapYear(t)&&n.leap&&
(n=n.leap),n}estimateIsoDate(t){let r=this.adjustCalendarDate(t),n=this.getMonthInfo(r);return hr(r.year+78+(n.nextYear?
1:0),n.month,n.day+r.day-1)}checkIcuBugs(t){if(this.vulnerableToBceBug&&t.year<1)throw new RangeError(`calendar '${this.
id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`)}};function Dd(e){
return e%4==0&&(e%100!=0||e%400==0)}var kl=class extends Dn{constructor(t,r){super(),this.calendarType="solar",this.id=t,
this.isoEpoch=r}inLeapYear(t){let{year:r}=this.estimateIsoDate({month:1,day:1,year:t.year});return Dd(r)}monthsInYear(){
return 12}minimumMonthLength(t){let{month:r}=t;return r===2?this.inLeapYear(t)?29:28:[4,6,9,11].indexOf(r)>=0?30:31}maximumMonthLength(t){
return this.minimumMonthLength(t)}maxLengthOfMonthCodeInAnyYear(t){return[31,29,31,30,31,30,31,31,30,31,30,31][Aa(t)-1]}estimateIsoDate(t){
let r=this.adjustCalendarDate(t);return bo(r.year+this.isoEpoch.year,r.month+this.isoEpoch.month,r.day+this.isoEpoch.day,
"constrain")}},Sl=class extends Dn{constructor(t,r){super(),this.hasEra=!0,this.calendarType="solar",this.id=t;let{eras:n,
anchorEra:a}=function(i){let o,s=i;if(s.length===0)throw new RangeError("Invalid era data: eras are required");if(s.length===
1&&s[0].reverseOf)throw new RangeError("Invalid era data: anchor era cannot count years backwards");if(s.length===1&&!s[0].
code)throw new RangeError("Invalid era data: at least one named era is required");if(s.filter(c=>c.reverseOf!=null).length>
1)throw new RangeError("Invalid era data: only one era can count years backwards");s.forEach(c=>{if(c.isAnchor||!c.anchorEpoch&&
!c.reverseOf){if(o)throw new RangeError("Invalid era data: cannot have multiple anchor eras");o=c,c.anchorEpoch={year:c.
hasYearZero?0:1}}else if(!c.code)throw new RangeError("If era name is blank, it must be the anchor era")}),s=s.filter(c=>c.
code),s.forEach(c=>{let{reverseOf:u}=c;if(u){let d=s.find(f=>f.code===u);if(d===void 0)throw new RangeError(`Invalid era\
 data: unmatched reverseOf era: ${u}`);c.reverseOf=d,c.anchorEpoch=d.anchorEpoch,c.isoEpoch=d.isoEpoch}c.anchorEpoch.month===
void 0&&(c.anchorEpoch.month=1),c.anchorEpoch.day===void 0&&(c.anchorEpoch.day=1)}),s.sort((c,u)=>{if(c.reverseOf)return 1;
if(u.reverseOf)return-1;if(!c.isoEpoch||!u.isoEpoch)throw new RangeError("Invalid era data: missing ISO epoch");return u.
isoEpoch.year-c.isoEpoch.year});let l=s[s.length-1].reverseOf;if(l&&l!==s[s.length-2])throw new RangeError("Invalid era \
data: invalid reverse-sign era");return s.forEach((c,u)=>{c.genericName="era"+(s.length-1-u)}),{eras:s,anchorEra:o||s[0]}}(
r);this.anchorEra=a,this.eras=n}inLeapYear(t){let{year:r}=this.estimateIsoDate({month:1,day:1,year:t.year});return Dd(r)}monthsInYear(){
return 12}minimumMonthLength(t){let{month:r}=t;return r===2?this.inLeapYear(t)?29:28:[4,6,9,11].indexOf(r)>=0?30:31}maximumMonthLength(t){
return this.minimumMonthLength(t)}maxLengthOfMonthCodeInAnyYear(t){return[31,29,31,30,31,30,31,31,30,31,30,31][Aa(t)-1]}completeEraYear(t){
let r=(s,l,c)=>{let u=t[s];if(u!=null&&u!=l&&!(c||[]).includes(u)){let d=c?.[0];throw new RangeError(`Input ${s} ${u} do\
esn't match calculated value ${d?`${l} (also called ${d})`:l}`)}},n=s=>{let l,c={...t,year:s},u=this.eras.find((d,f)=>{if(f===
this.eras.length-1){if(d.reverseOf){if(s>0)throw new RangeError(`Signed year ${s} is invalid for era ${d.code}`);return l=
d.anchorEpoch.year-s,!0}return l=s-d.anchorEpoch.year+(d.hasYearZero?0:1),!0}return this.compareCalendarDates(c,d.anchorEpoch)>=
0&&(l=s-d.anchorEpoch.year+(d.hasYearZero?0:1),!0)});if(!u)throw new RangeError(`Year ${s} was not matched by any era`);
return{eraYear:l,era:u.code,eraNames:u.names}},{year:a,eraYear:i,era:o}=t;if(a!=null){let s=n(a);({eraYear:i,era:o}=s),r(
"era",o,s?.eraNames),r("eraYear",i)}else{if(i==null)throw new RangeError("Either year or eraYear and era are required");
{if(o===void 0)throw new RangeError("era and eraYear must be provided together");let s=this.eras.find(({code:l,names:c=[]})=>l===
o||c.includes(o));if(!s)throw new RangeError(`Era ${o} (ISO year ${i}) was not matched by any era`);a=s.reverseOf?s.anchorEpoch.
year-i:i+s.anchorEpoch.year-(s.hasYearZero?0:1),r("year",a),{eraYear:i,era:o}=n(a)}}return{...t,year:a,eraYear:i,era:o}}adjustCalendarDate(t,r,n="\
constrain"){let a=t,{month:i,monthCode:o}=a;return i===void 0&&(a={...a,month:Aa(o)}),this.validateCalendarDate(a),a=this.
completeEraYear(a),super.adjustCalendarDate(a,r,n)}estimateIsoDate(t){let r=this.adjustCalendarDate(t),{year:n,month:a,day:i}=r,
{anchorEra:o}=this;return bo(n+o.isoEpoch.year-(o.hasYearZero?0:1),a,i,"constrain")}},Io=class extends Sl{constructor(t,r){
super(t,r)}isoToCalendarDate(t){let{year:r,month:n,day:a}=t,i=an(n),o=r-this.anchorEra.isoEpoch.year+1;return this.completeEraYear(
{year:o,month:n,monthCode:i,day:a})}},rn={inLeapYear(e){let{year:t}=e;return(t+1)%4==0},monthsInYear:()=>13,minimumMonthLength(e){
let{month:t}=e;return t===13?this.inLeapYear(e)?6:5:30},maximumMonthLength(e){return this.minimumMonthLength(e)},maxLengthOfMonthCodeInAnyYear:e=>e===
"M13"?6:30},fd=class extends kl{constructor(t,r){super(t,r),this.inLeapYear=rn.inLeapYear,this.monthsInYear=rn.monthsInYear,
this.minimumMonthLength=rn.minimumMonthLength,this.maximumMonthLength=rn.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=
rn.maxLengthOfMonthCodeInAnyYear}},El=class extends Sl{constructor(t,r){super(t,r),this.inLeapYear=rn.inLeapYear,this.monthsInYear=
rn.monthsInYear,this.minimumMonthLength=rn.minimumMonthLength,this.maximumMonthLength=rn.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=
rn.maxLengthOfMonthCodeInAnyYear}},hd=class extends fd{constructor(){super("ethioaa",{year:-5492,month:7,day:17})}},md=class extends El{constructor(){
super("coptic",[{code:"coptic",isoEpoch:{year:284,month:8,day:29}},{code:"coptic-inverse",reverseOf:"coptic"}])}},gd=class extends El{constructor(){
super("ethiopic",[{code:"ethioaa",names:["ethiopic-amete-alem","mundi"],isoEpoch:{year:-5492,month:7,day:17}},{code:"eth\
iopic",names:["incar"],isoEpoch:{year:8,month:8,day:27},anchorEpoch:{year:5501}}])}},yd=class extends Io{constructor(){super(
"roc",[{code:"roc",names:["minguo"],isoEpoch:{year:1912,month:1,day:1}},{code:"roc-inverse",names:["before-roc"],reverseOf:"\
roc"}])}},vd=class extends kl{constructor(){super("buddhist",{year:-543,month:1,day:1})}},bd=class extends Io{constructor(){
super("gregory",[{code:"gregory",names:["ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"gregory-inverse",names:["be",
"bce"],reverseOf:"gregory"}])}reviseIntlEra(t){let{era:r,eraYear:n}=t;return r==="b"&&(r="gregory-inverse"),r==="a"&&(r=
"gregory"),{era:r,eraYear:n}}getFirstDayOfWeek(){return 1}getMinimalDaysInFirstWeek(){return 1}},wd=class extends Io{constructor(){
super("japanese",[{code:"reiwa",isoEpoch:{year:2019,month:5,day:1},anchorEpoch:{year:2019,month:5,day:1}},{code:"heisei",
isoEpoch:{year:1989,month:1,day:8},anchorEpoch:{year:1989,month:1,day:8}},{code:"showa",isoEpoch:{year:1926,month:12,day:25},
anchorEpoch:{year:1926,month:12,day:25}},{code:"taisho",isoEpoch:{year:1912,month:7,day:30},anchorEpoch:{year:1912,month:7,
day:30}},{code:"meiji",isoEpoch:{year:1868,month:9,day:8},anchorEpoch:{year:1868,month:9,day:8}},{code:"japanese",names:[
"japanese","gregory","ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"japanese-inverse",names:["japanese-inverse","gre\
gory-inverse","bc","bce"],reverseOf:"japanese"}]),this.erasBeginMidYear=!0}reviseIntlEra(t,r){let{era:n,eraYear:a}=t,{year:i}=r;
return this.eras.find(o=>o.code===n)?{era:n,eraYear:a}:i<1?{era:"japanese-inverse",eraYear:1-i}:{era:"japanese",eraYear:i}}},
xl=class extends Dn{constructor(){super(...arguments),this.calendarType="lunisolar"}inLeapYear(t,r){let n=this.getMonthList(
t.year,r);return Object.entries(n).length===13}monthsInYear(t,r){return this.inLeapYear(t,r)?13:12}minimumMonthLength(){
return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(t){return["M01L","M09L","M10L","M11L","M12L"].includes(
t)?29:30}monthDaySearchStartYear(t,r){let n={M01L:[1651,1651],M02L:[1947,1765],M03L:[1966,1955],M04L:[1963,1944],M05L:[1971,
1952],M06L:[1960,1941],M07L:[1968,1938],M08L:[1957,1718],M09L:[1832,1832],M10L:[1870,1870],M11L:[1814,1814],M12L:[1890,1890]}[t]??
[1972,1972];return r<30?n[0]:n[1]}getMonthList(t,r){if(t===void 0)throw new TypeError("Missing year");let n=JSON.stringify(
{func:"getMonthList",calendarYear:t,id:this.id}),a=r.get(n);if(a)return a;let i=this.getFormatter(),o=(T,k)=>{let S=uy({
isoYear:T,isoMonth:2,isoDay:1}),$=new Date(S);$.setUTCDate(k+1);let N=i.formatToParts($),A=N.find(W=>W.type==="month").value,
L=+N.find(W=>W.type==="day").value,B=N.find(W=>W.type==="relatedYear"),G;if(B===void 0)throw new RangeError(`Intl.DateTi\
meFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);return G=+B.value,{calendarMonthString:A,
calendarDay:L,calendarYearToVerify:G}},s=17,{calendarMonthString:l,calendarDay:c,calendarYearToVerify:u}=o(t,s);l!=="1"&&
(s+=29,{calendarMonthString:l,calendarDay:c}=o(t,s)),s-=c-5;let d={},f,h,v=1,b=!1;do({calendarMonthString:l,calendarDay:c,
calendarYearToVerify:u}=o(t,s)),f&&(d[h].daysInMonth=f+30-c),u!==t?b=!0:(d[l]={monthIndex:v++},s+=30),f=c,h=l;while(!b);
return d[h].daysInMonth=f+30-c,r.set(n,d),d}estimateIsoDate(t){let{year:r,month:n}=t;return{year:r,month:n>=12?12:n+1,day:1}}adjustCalendarDate(t,r,n="\
constrain",a=!1){let{year:i,month:o,monthExtra:s,day:l,monthCode:c}=t;if(i===void 0)throw new TypeError("Missing propert\
y: year");if(a){if(s&&s!=="bis")throw new RangeError(`Unexpected leap month suffix: ${s}`);let u=an(o,s!==void 0),d=`${o}${s||
""}`,f=this.getMonthList(i,r)[d];if(f===void 0)throw new RangeError(`Unmatched month ${d} in Chinese year ${i}`);return o=
f.monthIndex,{year:i,month:o,day:l,monthCode:u}}if(this.validateCalendarDate(t),o===void 0){let u=this.getMonthList(i,r),
d=c.replace(/^M|L$/g,h=>h==="L"?"bis":"");d[0]==="0"&&(d=d.slice(1));let f=u[d];if(o=f&&f.monthIndex,o===void 0&&c.endsWith(
"L")&&c!="M13L"&&n==="constrain"){let h=+c.replace(/^M0?|L$/g,"");f=u[h],f&&(o=f.monthIndex,c=an(h))}if(o===void 0)throw new RangeError(
`Unmatched month ${c} in Chinese year ${i}`)}else if(c===void 0){let u=this.getMonthList(i,r),d=Object.entries(u),f=d.length;
n==="reject"?(Et(o,1,f),Et(l,1,this.maximumMonthLength())):(o=tr(o,1,f),l=tr(l,1,this.maximumMonthLength()));let h=d.find(
v=>v[1].monthIndex===o);if(h===void 0)throw new RangeError(`Invalid month ${o} in Chinese year ${i}`);c=an(+h[0].replace(
"bis",""),h[0].indexOf("bis")!==-1)}else{let u=this.getMonthList(i,r),d=c.replace(/^M|L$/g,h=>h==="L"?"bis":"");d[0]==="\
0"&&(d=d.slice(1));let f=u[d];if(!f)throw new RangeError(`Unmatched monthCode ${c} in Chinese year ${i}`);if(o!==f.monthIndex)
throw new RangeError(`monthCode ${c} doesn't correspond to month ${o} in Chinese year ${i}`)}return{...t,year:i,month:o,
monthCode:c,day:l}}},Td=class extends xl{constructor(){super(...arguments),this.id="chinese"}},kd=class extends xl{constructor(){
super(...arguments),this.id="dangi"}},Sd=class{constructor(t){this.helper=t}extraFields(t){return this.helper.hasEra&&t.
includes("year")?["era","eraYear"]:[]}resolveFields(t){if(this.helper.calendarType!=="lunisolar"){let r=new Tr;Pd(t,void 0,
this.helper.monthsInYear({year:t.year??1972},r))}}dateToISO(t,r){let n=new Tr,a=this.helper.calendarToIsoDate(t,r,n);return n.
setObject(a),a}monthDayToISOReferenceDate(t,r){let n=new Tr,a=this.helper.monthDayFromFields(t,r,n);return n.setObject(a),
a}fieldKeysToIgnore(t){let r=new Set;for(let n=0;n<t.length;n++){let a=t[n];switch(r.add(a),a){case"era":r.add("eraYear"),
r.add("year");break;case"eraYear":r.add("era"),r.add("year");break;case"year":r.add("era"),r.add("eraYear");break;case"m\
onth":r.add("monthCode"),this.helper.erasBeginMidYear&&(r.add("era"),r.add("eraYear"));break;case"monthCode":r.add("mont\
h"),this.helper.erasBeginMidYear&&(r.add("era"),r.add("eraYear"));break;case"day":this.helper.erasBeginMidYear&&(r.add("\
era"),r.add("eraYear"))}}return ly(r)}dateAdd(t,{years:r,months:n,weeks:a,days:i},o){let s=Tr.getCacheForObject(t),l=this.
helper.isoToCalendarDate(t,s),c=this.helper.addCalendar(l,{years:r,months:n,weeks:a,days:i},o,s),u=this.helper.calendarToIsoDate(
c,"constrain",s);return Tr.getCacheForObject(u)||new Tr(s).setObject(u),u}dateUntil(t,r,n){let a=Tr.getCacheForObject(t),
i=Tr.getCacheForObject(r),o=this.helper.isoToCalendarDate(t,a),s=this.helper.isoToCalendarDate(r,i);return this.helper.untilCalendar(
o,s,n,a)}isoToDate(t,r){let n=Tr.getCacheForObject(t),a=this.helper.isoToCalendarDate(t,n);if(r.dayOfWeek&&(a.dayOfWeek=
Xo.iso8601.isoToDate(t,{dayOfWeek:!0}).dayOfWeek),r.dayOfYear){let i=this.helper.startOfCalendarYear(a),o=this.helper.calendarDaysUntil(
i,a,n);a.dayOfYear=o+1}if(r.weekOfYear&&(a.weekOfYear=cy(this.helper.id,t)),a.daysInWeek=7,r.daysInMonth&&(a.daysInMonth=
this.helper.daysInMonth(a,n)),r.daysInYear){let i=this.helper.startOfCalendarYear(a),o=this.helper.addCalendar(i,{years:1},
"constrain",n);a.daysInYear=this.helper.calendarDaysUntil(i,o,n)}return r.monthsInYear&&(a.monthsInYear=this.helper.monthsInYear(
a,n)),r.inLeapYear&&(a.inLeapYear=this.helper.inLeapYear(a,n)),a}getFirstDayOfWeek(){return this.helper.getFirstDayOfWeek()}getMinimalDaysInFirstWeek(){
return this.helper.getMinimalDaysInFirstWeek()}};for(let e of[ad,dd,gd,hd,md,Td,kd,yd,pd,vd,bd,wd,id,od,sd,ld,cd,ud]){let t=new e;
Xo[t.id]=new Sd(t)}Hu("calendarImpl",function(e){return Xo[e]});var Oo=Intl.DateTimeFormat;function Ka(e,t){let r=g(e,t);
return typeof r=="function"&&(r=new Oo(g(e,xg),r(g(e,Uu))),function(n,a,i){let o=Al(n);if(o===void 0)throw new TypeError(
"Missing slots for the given container");if(o[a]===void 0)throw new TypeError(`tried to reset ${a} which was not set`);o[a]=
i}(e,t,r)),r}function oo(e){return ir(e,Ra)}var $a=class{constructor(t=void 0,r=void 0){(function(n,a,i){let o=i!==void 0,
s;if(o){let d=["localeMatcher","calendar","numberingSystem","hour12","hourCycle","timeZone","weekday","era","year","mont\
h","day","dayPeriod","hour","minute","second","fractionalSecondDigits","timeZoneName","formatMatcher","dateStyle","timeS\
tyle"];s=function(h){if(h==null)throw new TypeError(`Expected object not ${h}`);return Object(h)}(i);let f=Object.create(
null);for(let h=0;h<d.length;h++){let v=d[h];Object.prototype.hasOwnProperty.call(s,v)&&(f[v]=s[v])}s=f}else s=Object.create(
null);let l=new Oo(a,s),c=l.resolvedOptions();if(Mn(n),o){let d=Object.assign(Object.create(null),c);for(let f in d)Object.
prototype.hasOwnProperty.call(s,f)||delete d[f];d.hour12=s.hour12,d.hourCycle=s.hourCycle,me(n,Uu,d)}else me(n,Uu,s);me(
n,xg,c.locale),me(n,Ra,l),me(n,Za,c.timeZone),me(n,lo,c.calendar),me(n,bg,rx),me(n,wg,ex),me(n,Tg,tx),me(n,kg,Q1),me(n,Sg,
nx),me(n,Eg,ax);let u=o?s.timeZone:void 0;if(u===void 0)me(n,Lu,c.timeZone);else{let d=Ol(u);if(d.startsWith("\u2212"))throw new RangeError(
"Unicode minus (U+2212) is not supported in time zone offsets");me(n,Lu,nr(d))}})(this,t,r)}get format(){C(this,oo);let t=G1.
bind(this);return Object.defineProperties(t,{length:{value:1,enumerable:!1,writable:!1,configurable:!0},name:{value:"",enumerable:!1,
writable:!1,configurable:!0}}),t}formatRange(t,r){return C(this,oo),Z1.call(this,t,r)}formatToParts(t,...r){return C(this,
oo),J1.call(this,t,...r)}formatRangeToParts(t,r){return C(this,oo),X1.call(this,t,r)}resolvedOptions(){return C(this,oo),
K1.call(this)}};"formatToParts"in Oo.prototype||delete $a.prototype.formatToParts,"formatRangeToParts"in Oo.prototype||delete $a.
prototype.formatRangeToParts;var Er=function(e=void 0,t=void 0){return new $a(e,t)};function K1(){let e=g(this,Ra).resolvedOptions();
return e.timeZone=g(this,Lu),e}function G1(e,...t){let r,n,a=ci(e,this);return a.formatter?(r=a.formatter,n=[Lr(a.epochNs,
"floor")]):(r=g(this,Ra),n=[e,...t]),r.format(...n)}function J1(e,...t){let r,n,a=ci(e,this);return a.formatter?(r=a.formatter,
n=[Lr(a.epochNs,"floor")]):(r=g(this,Ra),n=[e,...t]),r.formatToParts(...n)}function Z1(e,t){if(e===void 0||t===void 0)throw new TypeError(
"Intl.DateTimeFormat.formatRange requires two values");let r=_l(e),n=_l(t),a,i=[r,n];if(Nn(r)!==Nn(n))throw new TypeError(
"Intl.DateTimeFormat.formatRange accepts two values of the same type");if(Nn(r)){if(!dy(r,n))throw new TypeError("Intl.D\
ateTimeFormat.formatRange accepts two values of the same type");let{epochNs:o,formatter:s}=ci(r,this),{epochNs:l,formatter:c}=ci(
n,this);s&&(a=s,i=[Lr(o,"floor"),Lr(l,"floor")])}return a||(a=g(this,Ra)),a.formatRange(...i)}function X1(e,t){if(e===void 0||
t===void 0)throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");let r=_l(e),n=_l(t),a,i=[r,n];if(Nn(
r)!==Nn(n))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");if(Nn(r)){if(!dy(
r,n))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");let{epochNs:o,formatter:s}=ci(
r,this),{epochNs:l,formatter:c}=ci(n,this);s&&(a=s,i=[Lr(o,"floor"),Lr(l,"floor")])}return a||(a=g(this,Ra)),a.formatRangeToParts(
...i)}function Qo(e={},t={}){let r=Object.assign({},e),n=["year","month","day","hour","minute","second","weekday","dayPe\
riod","timeZoneName","dateStyle","timeStyle"];for(let a=0;a<n.length;a++){let i=n[a];r[i]=i in t?t[i]:r[i],r[i]!==!1&&r[i]!==
void 0||delete r[i]}return r}function Q1(e){let t=Qo(e,{year:!1,month:!1,day:!1,weekday:!1,timeZoneName:!1,dateStyle:!1});
if(t.timeStyle!=="long"&&t.timeStyle!=="full"||(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"\
2-digit"})),!Fl(t)){if(es(e))throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(e)}]`);Object.
assign(t,{hour:"numeric",minute:"numeric",second:"numeric"})}return t}function ex(e){let t={short:{year:"2-digit",month:"\
numeric"},medium:{year:"numeric",month:"short"},long:{year:"numeric",month:"long"},full:{year:"numeric",month:"long"}},r=Qo(
e,{day:!1,hour:!1,minute:!1,second:!1,weekday:!1,dayPeriod:!1,timeZoneName:!1,timeStyle:!1});if("dateStyle"in r&&r.dateStyle){
let n=r.dateStyle;delete r.dateStyle,Object.assign(r,t[n])}if(!("year"in r||"month"in r||"era"in r)){if(es(e))throw new TypeError(
`cannot format PlainYearMonth with options [${Object.keys(e)}]`);Object.assign(r,{year:"numeric",month:"numeric"})}return r}
function tx(e){let t={short:{month:"numeric",day:"numeric"},medium:{month:"short",day:"numeric"},long:{month:"long",day:"\
numeric"},full:{month:"long",day:"numeric"}},r=Qo(e,{year:!1,hour:!1,minute:!1,second:!1,weekday:!1,dayPeriod:!1,timeZoneName:!1,
timeStyle:!1});if("dateStyle"in r&&r.dateStyle){let n=r.dateStyle;delete r.dateStyle,Object.assign(r,t[n])}if(!("month"in
r)&&!("day"in r)){if(es(e))throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(e)}]`);Object.assign(
r,{month:"numeric",day:"numeric"})}return r}function rx(e){let t=Qo(e,{hour:!1,minute:!1,second:!1,dayPeriod:!1,timeZoneName:!1,
timeStyle:!1});if(!Ul(t)){if(es(e))throw new TypeError(`cannot format PlainDate with options [${Object.keys(e)}]`);Object.
assign(t,{year:"numeric",month:"numeric",day:"numeric"})}return t}function nx(e){let t=Qo(e,{timeZoneName:!1});if((t.timeStyle===
"long"||t.timeStyle==="full")&&(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"2-digit"}),t.
dateStyle)&&(Object.assign(t,{short:{year:"numeric",month:"numeric",day:"numeric"},medium:{year:"numeric",month:"short",
day:"numeric"},long:{year:"numeric",month:"long",day:"numeric"},full:{year:"numeric",month:"long",day:"numeric",weekday:"\
long"}}[t.dateStyle]),delete t.dateStyle),!Fl(t)&&!Ul(t)){if(es(e))throw new TypeError(`cannot format PlainDateTime with\
 options [${Object.keys(e)}]`);Object.assign(t,{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"nume\
ric",second:"numeric"})}return t}function ax(e){let t=e;return Fl(t)||Ul(t)||(t=Object.assign({},t,{year:"numeric",month:"\
numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"})),t}function Ul(e){return"year"in e||"month"in e||
"day"in e||"weekday"in e||"dateStyle"in e||"era"in e}function Fl(e){return"hour"in e||"minute"in e||"second"in e||"timeS\
tyle"in e||"dayPeriod"in e||"fractionalSecondDigits"in e}function es(e){return Ul(e)||Fl(e)||"dateStyle"in e||"timeStyle"in
e||"timeZoneName"in e}function Nn(e){return nt(e)||ct(e)||Ve(e)||be(e)||$t(e)||kr(e)||At(e)}function _l(e){return Nn(e)?
e:Il(e)}function dy(e,t){return!(!Nn(e)||!Nn(t)||ct(e)&&!ct(t)||nt(e)&&!nt(t)||Ve(e)&&!Ve(t)||be(e)&&!be(t)||$t(e)&&!$t(
t)||kr(e)&&!kr(t)||At(e)&&!At(t))}function ci(e,t){if(ct(e)){let r={isoDate:{year:1970,month:1,day:1},time:g(e,at)};return{
epochNs:Lt(g(t,Za),r,"compatible"),formatter:Ka(t,kg)}}if($t(e)){let r=g(e,j),n=g(t,lo);if(r!==n)throw new RangeError(`c\
annot format PlainYearMonth with calendar ${r} in locale with calendar ${n}`);let a=Oe(g(e,oe),{deltaDays:0,hour:12,minute:0,
second:0,millisecond:0,microsecond:0,nanosecond:0});return{epochNs:Lt(g(t,Za),a,"compatible"),formatter:Ka(t,wg)}}if(kr(
e)){let r=g(e,j),n=g(t,lo);if(r!==n)throw new RangeError(`cannot format PlainMonthDay with calendar ${r} in locale with \
calendar ${n}`);let a=Oe(g(e,oe),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return{
epochNs:Lt(g(t,Za),a,"compatible"),formatter:Ka(t,Tg)}}if(nt(e)){let r=g(e,j),n=g(t,lo);if(r!=="iso8601"&&r!==n)throw new RangeError(
`cannot format PlainDate with calendar ${r} in locale with calendar ${n}`);let a=Oe(g(e,oe),{deltaDays:0,hour:12,minute:0,
second:0,millisecond:0,microsecond:0,nanosecond:0});return{epochNs:Lt(g(t,Za),a,"compatible"),formatter:Ka(t,bg)}}if(Ve(
e)){let r=g(e,j),n=g(t,lo);if(r!=="iso8601"&&r!==n)throw new RangeError(`cannot format PlainDateTime with calendar ${r} \
in locale with calendar ${n}`);let a=g(e,Ye);return{epochNs:Lt(g(t,Za),a,"compatible"),formatter:Ka(t,Sg)}}if(be(e))throw new TypeError(
"Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");return At(e)?{epochNs:g(
e,ie),formatter:Ka(t,Eg)}:{}}function py(e){let t=Object.create(null);return t.years=g(e,Yt),t.months=g(e,Kt),t.weeks=g(
e,ur),t.days=g(e,Gt),t.hours=g(e,Jt),t.minutes=g(e,Zt),t.seconds=g(e,Xt),t.milliseconds=g(e,Qt),t.microseconds=g(e,er),t.
nanoseconds=g(e,dr),t}$a.prototype.constructor=Er,Object.defineProperty(Er,"prototype",{value:$a.prototype,writable:!1,enumerable:!1,
configurable:!1}),Er.supportedLocalesOf=Oo.supportedLocalesOf,jn(Er,"Intl.DateTimeFormat");var{format:ix,formatToParts:ox}=Intl.
DurationFormat?.prototype??Object.create(null);function Md(e){Intl.DurationFormat.prototype.resolvedOptions.call(this);let t=py(
Mr(e));return ix.call(this,t)}Intl.DurationFormat?.prototype&&(Intl.DurationFormat.prototype.format=Md,Intl.DurationFormat.
prototype.formatToParts=function(e){Intl.DurationFormat.prototype.resolvedOptions.call(this);let t=py(Mr(e));return ox.call(
this,t)});var c6=Object.freeze({__proto__:null,DateTimeFormat:Er,ModifiedIntlDurationFormatPrototypeFormat:Md}),Co=class{constructor(t){
if(arguments.length<1)throw new TypeError("missing argument: epochNanoseconds is required");qg(this,Tl(t))}get epochMilliseconds(){
return C(this,At),Lr(g(this,ie),"floor")}get epochNanoseconds(){return C(this,At),oy(I.default.BigInt(g(this,ie)))}add(t){
return C(this,At),og("add",this,t)}subtract(t){return C(this,At),og("subtract",this,t)}until(t,r=void 0){return C(this,At),
Qm("until",this,t,r)}since(t,r=void 0){return C(this,At),Qm("since",this,t,r)}round(t){if(C(this,At),t===void 0)throw new TypeError(
"options parameter is required");let r=typeof t=="string"?_a("smallestUnit",t):J(t),n=di(r),a=Jr(r,"halfExpand"),i=fr(r,
"smallestUnit","time",Pn);return pi(n,{hour:24,minute:1440,second:86400,millisecond:864e5,microsecond:864e8,nanosecond:864e11}[i],
!0),Kr(Qu(g(this,ie),n,i,a))}equals(t){C(this,At);let r=po(t),n=g(this,ie),a=g(r,ie);return I.default.equal(I.default.BigInt(
n),I.default.BigInt(a))}toString(t=void 0){C(this,At);let r=J(t),n=qo(r),a=Jr(r,"trunc"),i=fr(r,"smallestUnit","time",void 0);
if(i==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');let o=r.timeZone;o!==void 0&&(o=
nr(o));let{precision:s,unit:l,increment:c}=Vo(i,n);return qm(Kr(Qu(g(this,ie),c,l,a)),o,s)}toJSON(){return C(this,At),qm(
this,void 0,"auto")}toLocaleString(t=void 0,r=void 0){return C(this,At),new Er(t,r).format(this)}valueOf(){ra("Instant")}toZonedDateTimeISO(t){
C(this,At);let r=nr(t);return Mt(g(this,ie),r,"iso8601")}static fromEpochMilliseconds(t){return Kr(Gr(Il(t)))}static fromEpochNanoseconds(t){
return Kr(Tl(t))}static from(t){return po(t)}static compare(t,r){let n=po(t),a=po(r),i=g(n,ie),o=g(a,ie);return I.default.
lessThan(i,o)?-1:I.default.greaterThan(i,o)?1:0}};jn(Co,"Temporal.Instant");var No=class{constructor(t,r,n,a="iso8601"){
let i=ce(t),o=ce(r),s=ce(n),l=or(a===void 0?"iso8601":yt(a));Sa(i,o,s),Ug(this,{year:i,month:o,day:s},l)}get calendarId(){
return C(this,nt),g(this,j)}get era(){return qt(this,"era")}get eraYear(){return qt(this,"eraYear")}get year(){return qt(
this,"year")}get month(){return qt(this,"month")}get monthCode(){return qt(this,"monthCode")}get day(){return qt(this,"d\
ay")}get dayOfWeek(){return qt(this,"dayOfWeek")}get dayOfYear(){return qt(this,"dayOfYear")}get weekOfYear(){return qt(
this,"weekOfYear")?.week}get yearOfWeek(){return qt(this,"weekOfYear")?.year}get daysInWeek(){return qt(this,"daysInWeek")}get daysInMonth(){
return qt(this,"daysInMonth")}get daysInYear(){return qt(this,"daysInYear")}get monthsInYear(){return qt(this,"monthsInY\
ear")}get inLeapYear(){return qt(this,"inLeapYear")}with(t,r=void 0){if(C(this,nt),!it(t))throw new TypeError("invalid a\
rgument");ui(t);let n=g(this,j),a=ar(n,g(this,oe));return a=ka(n,a,Ar(n,t,["year","month","monthCode","day"],[],"partial")),
rr(Qn(n,a,Re(J(r))),n)}withCalendar(t){C(this,nt);let r=Go(t);return rr(g(this,oe),r)}add(t,r=void 0){return C(this,nt),
sg("add",this,t,r)}subtract(t,r=void 0){return C(this,nt),sg("subtract",this,t,r)}until(t,r=void 0){return C(this,nt),eg(
"until",this,t,r)}since(t,r=void 0){return C(this,nt),eg("since",this,t,r)}equals(t){C(this,nt);let r=co(t);return ln(g(
this,oe),g(r,oe))===0&&on(g(this,j),g(r,j))}toString(t=void 0){return C(this,nt),Vm(this,Ho(J(t)))}toJSON(){return C(this,
nt),Vm(this)}toLocaleString(t=void 0,r=void 0){return C(this,nt),new Er(t,r).format(this)}valueOf(){ra("PlainDate")}toPlainDateTime(t=void 0){
C(this,nt);let r=Lg(t);return Pr(Oe(g(this,oe),r),g(this,j))}toZonedDateTime(t){let r,n;if(C(this,nt),it(t)){let o=t.timeZone;
o===void 0?r=nr(t):(r=nr(o),n=t.plainTime)}else r=nr(t);let a=g(this,oe),i;return n===void 0?i=zn(r,a):(n=Kn(n),i=Lt(r,Oe(
a,g(n,at)),"compatible")),Mt(i,r,g(this,j))}toPlainYearMonth(){C(this,nt);let t=g(this,j);return ti(xo(t,ar(t,g(this,oe)),
"constrain"),t)}toPlainMonthDay(){C(this,nt);let t=g(this,j);return ei(gl(t,ar(t,g(this,oe)),"constrain"),t)}static from(t,r=void 0){
return co(t,r)}static compare(t,r){let n=co(t),a=co(r);return ln(g(n,oe),g(a,oe))}};function qt(e,t){C(e,nt);let r=g(e,oe);
return zo(e).isoToDate(r,{[t]:!0})[t]}jn(No,"Temporal.PlainDate");var Po=class{constructor(t,r,n,a=0,i=0,o=0,s=0,l=0,c=0,u="\
iso8601"){let d=ce(t),f=ce(r),h=ce(n),v=a===void 0?0:ce(a),b=i===void 0?0:ce(i),T=o===void 0?0:ce(o),k=s===void 0?0:ce(s),
S=l===void 0?0:ce(l),$=c===void 0?0:ce(c),N=or(u===void 0?"iso8601":yt(u));Id(d,f,h,v,b,T,k,S,$),Fg(this,{isoDate:{year:d,
month:f,day:h},time:{hour:v,minute:b,second:T,millisecond:k,microsecond:S,nanosecond:$}},N)}get calendarId(){return C(this,
Ve),g(this,j)}get year(){return Vt(this,"year")}get month(){return Vt(this,"month")}get monthCode(){return Vt(this,"mont\
hCode")}get day(){return Vt(this,"day")}get hour(){return Ga(this,"hour")}get minute(){return Ga(this,"minute")}get second(){
return Ga(this,"second")}get millisecond(){return Ga(this,"millisecond")}get microsecond(){return Ga(this,"microsecond")}get nanosecond(){
return Ga(this,"nanosecond")}get era(){return Vt(this,"era")}get eraYear(){return Vt(this,"eraYear")}get dayOfWeek(){return Vt(
this,"dayOfWeek")}get dayOfYear(){return Vt(this,"dayOfYear")}get weekOfYear(){return Vt(this,"weekOfYear")?.week}get yearOfWeek(){
return Vt(this,"weekOfYear")?.year}get daysInWeek(){return Vt(this,"daysInWeek")}get daysInYear(){return Vt(this,"daysIn\
Year")}get daysInMonth(){return Vt(this,"daysInMonth")}get monthsInYear(){return Vt(this,"monthsInYear")}get inLeapYear(){
return Vt(this,"inLeapYear")}with(t,r=void 0){if(C(this,Ve),!it(t))throw new TypeError("invalid argument");ui(t);let n=g(
this,j),a=g(this,Ye),i={...ar(n,a.isoDate),...a.time};return i=ka(n,i,Ar(n,t,["year","month","monthCode","day"],["hour",
"minute","second","millisecond","microsecond","nanosecond"],"partial")),Pr(Yo(n,i,Re(J(r))),n)}withPlainTime(t=void 0){C(
this,Ve);let r=Lg(t);return Pr(Oe(g(this,Ye).isoDate,r),g(this,j))}withCalendar(t){C(this,Ve);let r=Go(t);return Pr(g(this,
Ye),r)}add(t,r=void 0){return C(this,Ve),lg("add",this,t,r)}subtract(t,r=void 0){return C(this,Ve),lg("subtract",this,t,
r)}until(t,r=void 0){return C(this,Ve),tg("until",this,t,r)}since(t,r=void 0){return C(this,Ve),tg("since",this,t,r)}round(t){
if(C(this,Ve),t===void 0)throw new TypeError("options parameter is required");let r=typeof t=="string"?_a("smallestUnit",
t):J(t),n=di(r),a=Jr(r,"halfExpand"),i=fr(r,"smallestUnit","time",Pn,["day"]),o={day:1,hour:24,minute:60,second:60,millisecond:1e3,
microsecond:1e3,nanosecond:1e3}[i];pi(n,o,o===1);let s=g(this,Ye);return Pr(n===1&&i==="nanosecond"?s:ed(s,n,i,a),g(this,
j))}equals(t){C(this,Ve);let r=uo(t);return li(g(this,Ye),g(r,Ye))===0&&on(g(this,j),g(r,j))}toString(t=void 0){C(this,Ve);
let r=J(t),n=Ho(r),a=qo(r),i=Jr(r,"trunc"),o=fr(r,"smallestUnit","time",void 0);if(o==="hour")throw new RangeError('smal\
lestUnit must be a time unit other than "hour"');let{precision:s,unit:l,increment:c}=Vo(o,a),u=ed(g(this,Ye),c,l,i);return Ea(
u),Ao(u,g(this,j),s,n)}toJSON(){return C(this,Ve),Ao(g(this,Ye),g(this,j),"auto")}toLocaleString(t=void 0,r=void 0){return C(
this,Ve),new Er(t,r).format(this)}valueOf(){ra("PlainDateTime")}toZonedDateTime(t,r=void 0){C(this,Ve);let n=nr(t),a=wo(
J(r));return Mt(Lt(n,g(this,Ye),a),n,g(this,j))}toPlainDate(){return C(this,Ve),rr(g(this,Ye).isoDate,g(this,j))}toPlainTime(){
return C(this,Ve),$n(g(this,Ye).time)}static from(t,r=void 0){return uo(t,r)}static compare(t,r){let n=uo(t),a=uo(r);return li(
g(n,Ye),g(a,Ye))}};function Vt(e,t){C(e,Ve);let r=g(e,Ye).isoDate;return zo(e).isoToDate(r,{[t]:!0})[t]}function Ga(e,t){
return C(e,Ve),g(e,Ye).time[t]}jn(Po,"Temporal.PlainDateTime");var Do=class e{constructor(t=0,r=0,n=0,a=0,i=0,o=0,s=0,l=0,c=0,u=0){
let d=t===void 0?0:Yr(t),f=r===void 0?0:Yr(r),h=n===void 0?0:Yr(n),v=a===void 0?0:Yr(a),b=i===void 0?0:Yr(i),T=o===void 0?
0:Yr(o),k=s===void 0?0:Yr(s),S=l===void 0?0:Yr(l),$=c===void 0?0:Yr(c),N=u===void 0?0:Yr(u);jl(d,f,h,v,b,T,k,S,$,N),Mn(this),
me(this,Yt,d),me(this,Kt,f),me(this,ur,h),me(this,Gt,v),me(this,Jt,b),me(this,Zt,T),me(this,Xt,k),me(this,Qt,S),me(this,
er,$),me(this,dr,N)}get years(){return C(this,rt),g(this,Yt)}get months(){return C(this,rt),g(this,Kt)}get weeks(){return C(
this,rt),g(this,ur)}get days(){return C(this,rt),g(this,Gt)}get hours(){return C(this,rt),g(this,Jt)}get minutes(){return C(
this,rt),g(this,Zt)}get seconds(){return C(this,rt),g(this,Xt)}get milliseconds(){return C(this,rt),g(this,Qt)}get microseconds(){
return C(this,rt),g(this,er)}get nanoseconds(){return C(this,rt),g(this,dr)}get sign(){return C(this,rt),bl(this)}get blank(){
return C(this,rt),bl(this)===0}with(t){C(this,rt);let r=jg(t),{years:n=g(this,Yt),months:a=g(this,Kt),weeks:i=g(this,ur),
days:o=g(this,Gt),hours:s=g(this,Jt),minutes:l=g(this,Zt),seconds:c=g(this,Xt),milliseconds:u=g(this,Qt),microseconds:d=g(
this,er),nanoseconds:f=g(this,dr)}=r;return new e(n,a,i,o,s,l,c,u,d,f)}negated(){return C(this,rt),mr(this)}abs(){return C(
this,rt),new e(Math.abs(g(this,Yt)),Math.abs(g(this,Kt)),Math.abs(g(this,ur)),Math.abs(g(this,Gt)),Math.abs(g(this,Jt)),
Math.abs(g(this,Zt)),Math.abs(g(this,Xt)),Math.abs(g(this,Qt)),Math.abs(g(this,er)),Math.abs(g(this,dr)))}add(t){return C(
this,rt),ig("add",this,t)}subtract(t){return C(this,rt),ig("subtract",this,t)}round(t){if(C(this,rt),t===void 0)throw new TypeError(
"options parameter is required");let r=_n(this),n=typeof t=="string"?_a("smallestUnit",t):J(t),a=fr(n,"largestUnit","dat\
etime",void 0,["auto"]),{plainRelativeTo:i,zonedRelativeTo:o}=Du(n),s=di(n),l=Jr(n,"halfExpand"),c=fr(n,"smallestUnit","\
datetime",void 0),u=!0;c||(u=!1,c="nanosecond");let d=In(r,c),f=!0;if(a||(f=!1,a=d),a==="auto"&&(a=d),!u&&!f)throw new RangeError(
"at least one of smallestUnit or largestUnit is required");if(In(a,c)!==a)throw new RangeError(`largestUnit ${a} cannot \
be smaller than smallestUnit ${c}`);let h={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[c];
if(h!==void 0&&pi(s,h,!1),s>1&&An(c)==="date"&&a!==c)throw new RangeError("For calendar units with roundingIncrement > 1\
, use largestUnit = smallestUnit");if(o){let b=Xa(this),T=g(o,Ne),k=g(o,j),S=g(o,ie);return b=iy(S,mo(S,T,k,b),T,k,a,s,c,
l),An(a)==="date"&&(a="hour"),Dr(b,a)}if(i){let b=nn(this),T=si({deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0},b.time),k=g(i,oe),S=g(i,j),$=xr(S,k,jt(b.date,T.deltaDays),"constrain");return b=ay(Oe(k,{deltaDays:0,hour:0,
minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),Oe($,T),S,a,s,c,l),Dr(b,a)}if(tn(r))throw new RangeError(`a\
 starting point is required for ${r}s balancing`);if(tn(a))throw new RangeError(`a starting point is required for ${a}s \
balancing`);let v=nn(this);if(c==="day"){let{quotient:b,remainder:T}=v.time.divmod(fl),k=v.date.days+b+To(T,"day");k=Gn(
k,s,l),v=On({years:0,months:0,weeks:0,days:k},Be.ZERO)}else v=On({years:0,months:0,weeks:0,days:0},wl(v.time,s,c,l));return Dr(
v,a)}total(t){if(C(this,rt),t===void 0)throw new TypeError("options argument is required");let r=typeof t=="string"?_a("\
unit",t):J(t),{plainRelativeTo:n,zonedRelativeTo:a}=Du(r),i=fr(r,"unit","datetime",Pn);if(a){let s=Xa(this),l=g(a,Ne),c=g(
a,j),u=g(a,ie);return function(d,f,h,v,b){return An(b)==="time"?To(Be.fromEpochNsDiff(f,d),b):Xm(ry(d,f,h,v,b),f,jr(h,d),
h,v,b)}(u,mo(u,l,c,s),l,c,i)}if(n){let s=nn(this),l=si({deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0},s.time),c=g(n,oe),u=g(n,j),d=xr(u,c,jt(s.date,l.deltaDays),"constrain");return function(f,h,v,b){if(li(f,h)==
0)return 0;Ea(f),Ea(h);let T=ty(f,h,v,b);return b==="nanosecond"?I.default.toNumber(T.time.totalNs):Xm(T,Rt(h),f,null,v,
b)}(Oe(c,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),Oe(d,l),u,i)}let o=_n(this);if(tn(
o))throw new RangeError(`a starting point is required for ${o}s total`);if(tn(i))throw new RangeError(`a starting point \
is required for ${i}s total`);return To(nn(this).time,i)}toString(t=void 0){C(this,rt);let r=J(t),n=qo(r),a=Jr(r,"trunc"),
i=fr(r,"smallestUnit","time",void 0);if(i==="hour"||i==="minute")throw new RangeError('smallestUnit must be a time unit \
other than "hours" or "minutes"');let{precision:o,unit:s,increment:l}=Vo(i,n);if(s==="nanosecond"&&l===1)return cl(this,
o);let c=_n(this),u=Xa(this),d=wl(u.time,l,s,a);return u=On(u.date,d),cl(Dr(u,In(c,"second")),o)}toJSON(){return C(this,
rt),cl(this,"auto")}toLocaleString(t=void 0,r=void 0){if(C(this,rt),typeof Intl.DurationFormat=="function"){let n=new Intl.
DurationFormat(t,r);return Md.call(n,this)}return console.warn("Temporal.Duration.prototype.toLocaleString() requires In\
tl.DurationFormat."),cl(this,"auto")}valueOf(){ra("Duration")}static from(t){return Mr(t)}static compare(t,r,n=void 0){let a=Mr(
t),i=Mr(r),o=J(n),{plainRelativeTo:s,zonedRelativeTo:l}=Du(o);if(g(a,Yt)===g(i,Yt)&&g(a,Kt)===g(i,Kt)&&g(a,ur)===g(i,ur)&&
g(a,Gt)===g(i,Gt)&&g(a,Jt)===g(i,Jt)&&g(a,Zt)===g(i,Zt)&&g(a,Xt)===g(i,Xt)&&g(a,Qt)===g(i,Qt)&&g(a,er)===g(i,er)&&g(a,dr)===
g(i,dr))return 0;let c=_n(a),u=_n(i),d=Xa(a),f=Xa(i);if(l&&(An(c)==="date"||An(u)==="date")){let k=g(l,Ne),S=g(l,j),$=g(
l,ie),N=mo($,k,S,d),A=mo($,k,S,f);return pr(I.default.toNumber(I.default.subtract(N,A)))}let h=d.date.days,v=f.date.days;
if(tn(c)||tn(u)){if(!s)throw new RangeError("A starting point is required for years, months, or weeks comparison");h=Zm(
d.date,s),v=Zm(f.date,s)}let b=d.time.add24HourDays(h),T=f.time.add24HourDays(v);return b.cmp(T)}};jn(Do,"Temporal.Durat\
ion");var Mo=class{constructor(t,r,n="iso8601",a=1972){let i=ce(t),o=ce(r),s=or(n===void 0?"iso8601":yt(n)),l=ce(a);Sa(l,
i,o),Bg(this,{year:l,month:i,day:o},s)}get monthCode(){return fg(this,"monthCode")}get day(){return fg(this,"day")}get calendarId(){
return C(this,kr),g(this,j)}with(t,r=void 0){if(C(this,kr),!it(t))throw new TypeError("invalid argument");ui(t);let n=g(
this,j),a=ar(n,g(this,oe),"month-day");return a=ka(n,a,Ar(n,t,["year","month","monthCode","day"],[],"partial")),ei(gl(n,
a,Re(J(r))),n)}equals(t){C(this,kr);let r=Wm(t);return ln(g(this,oe),g(r,oe))===0&&on(g(this,j),g(r,j))}toString(t=void 0){
return C(this,kr),Ym(this,Ho(J(t)))}toJSON(){return C(this,kr),Ym(this)}toLocaleString(t=void 0,r=void 0){return C(this,
kr),new Er(t,r).format(this)}valueOf(){ra("PlainMonthDay")}toPlainDate(t){if(C(this,kr),!it(t))throw new TypeError("argu\
ment should be an object");let r=g(this,j);return rr(Qn(r,ka(r,ar(r,g(this,oe),"month-day"),Ar(r,t,["year"],[],[])),"con\
strain"),r)}static from(t,r=void 0){return Wm(t,r)}};function fg(e,t){C(e,kr);let r=g(e,oe);return zo(e).isoToDate(r,{[t]:!0})[t]}
function ju(e){return jr(e,nd())}jn(Mo,"Temporal.PlainMonthDay");var fy={instant:()=>Kr(nd()),plainDateTimeISO:(e=io())=>Pr(
ju(nr(e)),"iso8601"),plainDateISO:(e=io())=>rr(ju(nr(e)).isoDate,"iso8601"),plainTimeISO:(e=io())=>$n(ju(nr(e)).time),timeZoneId:()=>io(),
zonedDateTimeISO:(e=io())=>{let t=nr(e);return Mt(nd(),t,"iso8601")},[Symbol.toStringTag]:"Temporal.Now"};Object.defineProperty(
fy,Symbol.toStringTag,{value:"Temporal.Now",writable:!1,enumerable:!1,configurable:!0});var jo=class e{constructor(t=0,r=0,n=0,a=0,i=0,o=0){
let s=t===void 0?0:ce(t),l=r===void 0?0:ce(r),c=n===void 0?0:ce(n),u=a===void 0?0:ce(a),d=i===void 0?0:ce(i),f=o===void 0?
0:ce(o);Ml(s,l,c,u,d,f),Wg(this,{hour:s,minute:l,second:c,millisecond:u,microsecond:d,nanosecond:f})}get hour(){return C(
this,ct),g(this,at).hour}get minute(){return C(this,ct),g(this,at).minute}get second(){return C(this,ct),g(this,at).second}get millisecond(){
return C(this,ct),g(this,at).millisecond}get microsecond(){return C(this,ct),g(this,at).microsecond}get nanosecond(){return C(
this,ct),g(this,at).nanosecond}with(t,r=void 0){if(C(this,ct),!it(t))throw new TypeError("invalid argument");ui(t);let n=Yu(
t,"partial"),a=Yu(this),{hour:i,minute:o,second:s,millisecond:l,microsecond:c,nanosecond:u}=Object.assign(a,n),d=Re(J(r));
return{hour:i,minute:o,second:s,millisecond:l,microsecond:c,nanosecond:u}=Nl(i,o,s,l,c,u,d),new e(i,o,s,l,c,u)}add(t){return C(
this,ct),cg("add",this,t)}subtract(t){return C(this,ct),cg("subtract",this,t)}until(t,r=void 0){return C(this,ct),rg("un\
til",this,t,r)}since(t,r=void 0){return C(this,ct),rg("since",this,t,r)}round(t){if(C(this,ct),t===void 0)throw new TypeError(
"options parameter is required");let r=typeof t=="string"?_a("smallestUnit",t):J(t),n=di(r),a=Jr(r,"halfExpand"),i=fr(r,
"smallestUnit","time",Pn);return pi(n,{hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[i],!1),
$n(td(g(this,at),n,i,a))}equals(t){C(this,ct);let r=Kn(t);return rd(g(this,at),g(r,at))===0}toString(t=void 0){C(this,ct);
let r=J(t),n=qo(r),a=Jr(r,"trunc"),i=fr(r,"smallestUnit","time",void 0);if(i==="hour")throw new RangeError('smallestUnit\
 must be a time unit other than "hour"');let{precision:o,unit:s,increment:l}=Vo(i,n);return zm(td(g(this,at),l,s,a),o)}toJSON(){
return C(this,ct),zm(g(this,at),"auto")}toLocaleString(t=void 0,r=void 0){return C(this,ct),new Er(t,r).format(this)}valueOf(){
ra("PlainTime")}static from(t,r=void 0){return Kn(t,r)}static compare(t,r){let n=Kn(t),a=Kn(r);return rd(g(n,at),g(a,at))}};
jn(jo,"Temporal.PlainTime");var Lo=class{constructor(t,r,n="iso8601",a=1){let i=ce(t),o=ce(r),s=or(n===void 0?"iso8601":
yt(n)),l=ce(a);Sa(i,o,l),Hg(this,{year:i,month:o,day:l},s)}get year(){return En(this,"year")}get month(){return En(this,
"month")}get monthCode(){return En(this,"monthCode")}get calendarId(){return C(this,$t),g(this,j)}get era(){return En(this,
"era")}get eraYear(){return En(this,"eraYear")}get daysInMonth(){return En(this,"daysInMonth")}get daysInYear(){return En(
this,"daysInYear")}get monthsInYear(){return En(this,"monthsInYear")}get inLeapYear(){return En(this,"inLeapYear")}with(t,r=void 0){
if(C(this,$t),!it(t))throw new TypeError("invalid argument");ui(t);let n=g(this,j),a=ar(n,g(this,oe),"year-month");return a=
ka(n,a,Ar(n,t,["year","month","monthCode"],[],"partial")),ti(xo(n,a,Re(J(r))),n)}add(t,r=void 0){return C(this,$t),ug("a\
dd",this,t,r)}subtract(t,r=void 0){return C(this,$t),ug("subtract",this,t,r)}until(t,r=void 0){return C(this,$t),ng("unt\
il",this,t,r)}since(t,r=void 0){return C(this,$t),ng("since",this,t,r)}equals(t){C(this,$t);let r=fo(t);return ln(g(this,
oe),g(r,oe))===0&&on(g(this,j),g(r,j))}toString(t=void 0){return C(this,$t),Km(this,Ho(J(t)))}toJSON(){return C(this,$t),
Km(this)}toLocaleString(t=void 0,r=void 0){return C(this,$t),new Er(t,r).format(this)}valueOf(){ra("PlainYearMonth")}toPlainDate(t){
if(C(this,$t),!it(t))throw new TypeError("argument should be an object");let r=g(this,j);return rr(Qn(r,ka(r,ar(r,g(this,
oe),"year-month"),Ar(r,t,["day"],[],[])),"constrain"),r)}static from(t,r=void 0){return fo(t,r)}static compare(t,r){let n=fo(
t),a=fo(r);return ln(g(n,oe),g(a,oe))}};function En(e,t){C(e,$t);let r=g(e,oe);return zo(e).isoToDate(r,{[t]:!0})[t]}jn(
Lo,"Temporal.PlainYearMonth");var sx=Er.prototype.resolvedOptions,Uo=class{constructor(t,r,n="iso8601"){if(arguments.length<
1)throw new TypeError("missing argument: epochNanoseconds is required");let a=Tl(t),i=yt(r),{tzName:o,offsetMinutes:s}=Jn(
i);if(s===void 0){let l=yl(o);if(!l)throw new RangeError(`unknown time zone ${o}`);i=l.identifier}else i=Ad(s);Vg(this,a,
i,or(n===void 0?"iso8601":yt(n)))}get calendarId(){return C(this,be),g(this,j)}get timeZoneId(){return C(this,be),g(this,
Ne)}get year(){return zt(this,"year")}get month(){return zt(this,"month")}get monthCode(){return zt(this,"monthCode")}get day(){
return zt(this,"day")}get hour(){return Ja(this,"hour")}get minute(){return Ja(this,"minute")}get second(){return Ja(this,
"second")}get millisecond(){return Ja(this,"millisecond")}get microsecond(){return Ja(this,"microsecond")}get nanosecond(){
return Ja(this,"nanosecond")}get era(){return zt(this,"era")}get eraYear(){return zt(this,"eraYear")}get epochMilliseconds(){
return C(this,be),Lr(g(this,ie),"floor")}get epochNanoseconds(){return C(this,be),oy(g(this,ie))}get dayOfWeek(){return zt(
this,"dayOfWeek")}get dayOfYear(){return zt(this,"dayOfYear")}get weekOfYear(){return zt(this,"weekOfYear")?.week}get yearOfWeek(){
return zt(this,"weekOfYear")?.year}get hoursInDay(){C(this,be);let t=g(this,Ne),r=en(this).isoDate,n=hr(r.year,r.month,r.
day+1),a=zn(t,r),i=zn(t,n);return To(Be.fromEpochNsDiff(i,a),"hour")}get daysInWeek(){return zt(this,"daysInWeek")}get daysInMonth(){
return zt(this,"daysInMonth")}get daysInYear(){return zt(this,"daysInYear")}get monthsInYear(){return zt(this,"monthsInY\
ear")}get inLeapYear(){return zt(this,"inLeapYear")}get offset(){return C(this,be),Ku(Rn(g(this,Ne),g(this,ie)))}get offsetNanoseconds(){
return C(this,be),Rn(g(this,Ne),g(this,ie))}with(t,r=void 0){if(C(this,be),!it(t))throw new TypeError("invalid zoned-dat\
e-time-like");ui(t);let n=g(this,j),a=g(this,Ne),i=Rn(a,g(this,ie)),o=en(this),s={...ar(n,o.isoDate),...o.time,offset:Ku(
i)};s=ka(n,s,Ar(n,t,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond",
"offset"],"partial"));let l=J(r),c=wo(l),u=ul(l,"prefer"),d=Yo(n,s,Re(l)),f=fi(s.offset);return Mt(ml(d.isoDate,d.time,"\
option",f,a,c,u,!1),a,n)}withPlainTime(t=void 0){C(this,be);let r=g(this,Ne),n=g(this,j),a=en(this).isoDate,i;return i=t===
void 0?zn(r,a):Lt(r,Oe(a,g(Kn(t),at)),"compatible"),Mt(i,r,n)}withTimeZone(t){C(this,be);let r=nr(t);return Mt(g(this,ie),
r,g(this,j))}withCalendar(t){C(this,be);let r=Go(t);return Mt(g(this,ie),g(this,Ne),r)}add(t,r=void 0){return C(this,be),
dg("add",this,t,r)}subtract(t,r=void 0){return C(this,be),dg("subtract",this,t,r)}until(t,r=void 0){return C(this,be),ag(
"until",this,t,r)}since(t,r=void 0){return C(this,be),ag("since",this,t,r)}round(t){if(C(this,be),t===void 0)throw new TypeError(
"options parameter is required");let r=typeof t=="string"?_a("smallestUnit",t):J(t),n=di(r),a=Jr(r,"halfExpand"),i=fr(r,
"smallestUnit","time",Pn,["day"]),o={day:1,hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[i];
if(pi(n,o,o===1),i==="nanosecond"&&n===1)return Mt(g(this,ie),g(this,Ne),g(this,j));let s=g(this,Ne),l=g(this,ie),c=en(this),
u;if(i==="day"){let d=c.isoDate,f=hr(d.year,d.month,d.day+1),h=zn(s,d),v=zn(s,f),b=I.default.subtract(v,h);u=Be.fromEpochNsDiff(
l,h).round(b,a).addToEpochNs(h)}else{let d=ed(c,n,i,a),f=Rn(s,l);u=ml(d.isoDate,d.time,"option",f,s,"compatible","prefer",
!1)}return Mt(u,s,g(this,j))}equals(t){C(this,be);let r=ho(t),n=g(this,ie),a=g(r,ie);return!!I.default.equal(I.default.BigInt(
n),I.default.BigInt(a))&&!!zg(g(this,Ne),g(r,Ne))&&on(g(this,j),g(r,j))}toString(t=void 0){C(this,be);let r=J(t),n=Ho(r),
a=qo(r),i=function(f){return Cn(f,"offset",["auto","never"],"auto")}(r),o=Jr(r,"trunc"),s=fr(r,"smallestUnit","time",void 0);
if(s==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');let l=function(f){return Cn(f,"\
timeZoneName",["auto","never","critical"],"auto")}(r),{precision:c,unit:u,increment:d}=Vo(s,a);return Gm(this,c,n,l,i,{unit:u,
increment:d,roundingMode:o})}toLocaleString(t=void 0,r=void 0){C(this,be);let n=J(r),a=Object.create(null);if(function(l,c,u,d){
if(c==null)return;let f=Reflect.ownKeys(c);for(let h=0;h<f.length;h++){let v=f[h];if(!u.some(b=>Object.is(b,v))&&Object.
prototype.propertyIsEnumerable.call(c,v)){let b=c[v];l[v]=b}}}(a,n,["timeZone"]),n.timeZone!==void 0)throw new TypeError(
"ZonedDateTime toLocaleString does not accept a timeZone option");if(a.year===void 0&&a.month===void 0&&a.day===void 0&&
a.era===void 0&&a.weekday===void 0&&a.dateStyle===void 0&&a.hour===void 0&&a.minute===void 0&&a.second===void 0&&a.fractionalSecondDigits===
void 0&&a.timeStyle===void 0&&a.dayPeriod===void 0&&a.timeZoneName===void 0&&(a.timeZoneName="short"),a.timeZone=g(this,
Ne),Jm(a.timeZone))throw new RangeError("toLocaleString does not currently support offset time zones");let i=new Er(t,a),
o=sx.call(i).calendar,s=g(this,j);if(s!=="iso8601"&&o!=="iso8601"&&!on(o,s))throw new RangeError(`cannot format ZonedDat\
eTime with calendar ${s} in locale with calendar ${o}`);return i.format(Kr(g(this,ie)))}toJSON(){return C(this,be),Gm(this,
"auto")}valueOf(){ra("ZonedDateTime")}startOfDay(){C(this,be);let t=g(this,Ne);return Mt(zn(t,en(this).isoDate),t,g(this,
j))}getTimeZoneTransition(t){C(this,be);let r=g(this,Ne);if(t===void 0)throw new TypeError("options parameter is require\
d");let n=Cn(typeof t=="string"?_a("direction",t):J(t),"direction",["next","previous"],Pn);if(n===void 0)throw new TypeError(
"direction option is required");if(Jm(r)||r==="UTC")return null;let a=g(this,ie),i=n==="next"?Rd(r,a):Ju(r,a);return i===
null?null:Mt(i,r,g(this,j))}toInstant(){return C(this,be),Kr(g(this,ie))}toPlainDate(){return C(this,be),rr(en(this).isoDate,
g(this,j))}toPlainTime(){return C(this,be),$n(en(this).time)}toPlainDateTime(){return C(this,be),Pr(en(this),g(this,j))}static from(t,r=void 0){
return ho(t,r)}static compare(t,r){let n=ho(t),a=ho(r),i=g(n,ie),o=g(a,ie);return I.default.lessThan(I.default.BigInt(i),
I.default.BigInt(o))?-1:I.default.greaterThan(I.default.BigInt(i),I.default.BigInt(o))?1:0}};function en(e){return jr(g(
e,Ne),g(e,ie))}function zt(e,t){C(e,be);let r=en(e).isoDate;return zo(e).isoToDate(r,{[t]:!0})[t]}function Ja(e,t){return C(
e,be),en(e).time[t]}jn(Uo,"Temporal.ZonedDateTime");var ze=Object.freeze({__proto__:null,Duration:Do,Instant:Co,Now:fy,PlainDate:No,
PlainDateTime:Po,PlainMonthDay:Mo,PlainTime:jo,PlainYearMonth:Lo,ZonedDateTime:Uo}),u6=class{toTemporalInstant(){return Kr(
Gr(Date.prototype.valueOf.call(this)))}}.prototype.toTemporalInstant,lx=[Co,No,Po,Do,Mo,jo,Lo,Uo];for(let e of lx){let t=Object.
getOwnPropertyDescriptor(e,"prototype");(t.configurable||t.enumerable||t.writable)&&(t.configurable=!1,t.enumerable=!1,t.
writable=!1,Object.defineProperty(e,"prototype",t))}var Ur=ae(je(),1);var Le=ae(je(),1),p=ae(je(),1),Ft=ae(je(),1),ht=ae(je(),1);var Sb=ae(gy(),1),Eb=ae(by(),1),xb=ae(Ty(),1),_b=ae(Sy(),1),Ab=ae(xy(),1);var jd=class{add(t,r,n){if(typeof arguments[0]!="string")for(let a in arguments[0])this.add(a,arguments[0][a],arguments[1]);else
(Array.isArray(t)?t:[t]).forEach(function(a){this[a]=this[a]||[],r&&this[a][n?"unshift":"push"](r)},this)}run(t,r){this[t]=
this[t]||[],this[t].forEach(function(n){n.call(r&&r.context?r.context:r,r)})}},Ld=class{constructor(t){this.jsep=t,this.
registered={}}register(...t){t.forEach(r=>{if(typeof r!="object"||!r.name||!r.init)throw new Error("Invalid JSEP plugin \
format");this.registered[r.name]||(r.init(this.jsep),this.registered[r.name]=r)})}},gr=class e{static get version(){return"\
1.4.0"}static toString(){return"JavaScript Expression Parser (JSEP) v"+e.version}static addUnaryOp(t){return e.max_unop_len=
Math.max(t.length,e.max_unop_len),e.unary_ops[t]=1,e}static addBinaryOp(t,r,n){return e.max_binop_len=Math.max(t.length,
e.max_binop_len),e.binary_ops[t]=r,n?e.right_associative.add(t):e.right_associative.delete(t),e}static addIdentifierChar(t){
return e.additional_identifier_chars.add(t),e}static addLiteral(t,r){return e.literals[t]=r,e}static removeUnaryOp(t){return delete e.
unary_ops[t],t.length===e.max_unop_len&&(e.max_unop_len=e.getMaxKeyLen(e.unary_ops)),e}static removeAllUnaryOps(){return e.
unary_ops={},e.max_unop_len=0,e}static removeIdentifierChar(t){return e.additional_identifier_chars.delete(t),e}static removeBinaryOp(t){
return delete e.binary_ops[t],t.length===e.max_binop_len&&(e.max_binop_len=e.getMaxKeyLen(e.binary_ops)),e.right_associative.
delete(t),e}static removeAllBinaryOps(){return e.binary_ops={},e.max_binop_len=0,e}static removeLiteral(t){return delete e.
literals[t],e}static removeAllLiterals(){return e.literals={},e}get char(){return this.expr.charAt(this.index)}get code(){
return this.expr.charCodeAt(this.index)}constructor(t){this.expr=t,this.index=0}static parse(t){return new e(t).parse()}static getMaxKeyLen(t){
return Math.max(0,...Object.keys(t).map(r=>r.length))}static isDecimalDigit(t){return t>=48&&t<=57}static binaryPrecedence(t){
return e.binary_ops[t]||0}static isIdentifierStart(t){return t>=65&&t<=90||t>=97&&t<=122||t>=128&&!e.binary_ops[String.fromCharCode(
t)]||e.additional_identifier_chars.has(String.fromCharCode(t))}static isIdentifierPart(t){return e.isIdentifierStart(t)||
e.isDecimalDigit(t)}throwError(t){let r=new Error(t+" at character "+this.index);throw r.index=this.index,r.description=
t,r}runHook(t,r){if(e.hooks[t]){let n={context:this,node:r};return e.hooks.run(t,n),n.node}return r}searchHook(t){if(e.hooks[t]){
let r={context:this};return e.hooks[t].find(function(n){return n.call(r.context,r),r.node}),r.node}}gobbleSpaces(){let t=this.
code;for(;t===e.SPACE_CODE||t===e.TAB_CODE||t===e.LF_CODE||t===e.CR_CODE;)t=this.expr.charCodeAt(++this.index);this.runHook(
"gobble-spaces")}parse(){this.runHook("before-all");let t=this.gobbleExpressions(),r=t.length===1?t[0]:{type:e.COMPOUND,
body:t};return this.runHook("after-all",r)}gobbleExpressions(t){let r=[],n,a;for(;this.index<this.expr.length;)if(n=this.
code,n===e.SEMCOL_CODE||n===e.COMMA_CODE)this.index++;else if(a=this.gobbleExpression())r.push(a);else if(this.index<this.
expr.length){if(n===t)break;this.throwError('Unexpected "'+this.char+'"')}return r}gobbleExpression(){let t=this.searchHook(
"gobble-expression")||this.gobbleBinaryExpression();return this.gobbleSpaces(),this.runHook("after-expression",t)}gobbleBinaryOp(){
this.gobbleSpaces();let t=this.expr.substr(this.index,e.max_binop_len),r=t.length;for(;r>0;){if(e.binary_ops.hasOwnProperty(
t)&&(!e.isIdentifierStart(this.code)||this.index+t.length<this.expr.length&&!e.isIdentifierPart(this.expr.charCodeAt(this.
index+t.length))))return this.index+=r,t;t=t.substr(0,--r)}return!1}gobbleBinaryExpression(){let t,r,n,a,i,o,s,l,c;if(o=
this.gobbleToken(),!o||(r=this.gobbleBinaryOp(),!r))return o;for(i={value:r,prec:e.binaryPrecedence(r),right_a:e.right_associative.
has(r)},s=this.gobbleToken(),s||this.throwError("Expected expression after "+r),a=[o,i,s];r=this.gobbleBinaryOp();){if(n=
e.binaryPrecedence(r),n===0){this.index-=r.length;break}i={value:r,prec:n,right_a:e.right_associative.has(r)},c=r;let u=d=>i.
right_a&&d.right_a?n>d.prec:n<=d.prec;for(;a.length>2&&u(a[a.length-2]);)s=a.pop(),r=a.pop().value,o=a.pop(),t={type:e.BINARY_EXP,
operator:r,left:o,right:s},a.push(t);t=this.gobbleToken(),t||this.throwError("Expected expression after "+c),a.push(i,t)}
for(l=a.length-1,t=a[l];l>1;)t={type:e.BINARY_EXP,operator:a[l-1].value,left:a[l-2],right:t},l-=2;return t}gobbleToken(){
let t,r,n,a;if(this.gobbleSpaces(),a=this.searchHook("gobble-token"),a)return this.runHook("after-token",a);if(t=this.code,
e.isDecimalDigit(t)||t===e.PERIOD_CODE)return this.gobbleNumericLiteral();if(t===e.SQUOTE_CODE||t===e.DQUOTE_CODE)a=this.
gobbleStringLiteral();else if(t===e.OBRACK_CODE)a=this.gobbleArray();else{for(r=this.expr.substr(this.index,e.max_unop_len),
n=r.length;n>0;){if(e.unary_ops.hasOwnProperty(r)&&(!e.isIdentifierStart(this.code)||this.index+r.length<this.expr.length&&
!e.isIdentifierPart(this.expr.charCodeAt(this.index+r.length)))){this.index+=n;let i=this.gobbleToken();return i||this.throwError(
"missing unaryOp argument"),this.runHook("after-token",{type:e.UNARY_EXP,operator:r,argument:i,prefix:!0})}r=r.substr(0,
--n)}e.isIdentifierStart(t)?(a=this.gobbleIdentifier(),e.literals.hasOwnProperty(a.name)?a={type:e.LITERAL,value:e.literals[a.
name],raw:a.name}:a.name===e.this_str&&(a={type:e.THIS_EXP})):t===e.OPAREN_CODE&&(a=this.gobbleGroup())}return a?(a=this.
gobbleTokenProperty(a),this.runHook("after-token",a)):this.runHook("after-token",!1)}gobbleTokenProperty(t){this.gobbleSpaces();
let r=this.code;for(;r===e.PERIOD_CODE||r===e.OBRACK_CODE||r===e.OPAREN_CODE||r===e.QUMARK_CODE;){let n;if(r===e.QUMARK_CODE){
if(this.expr.charCodeAt(this.index+1)!==e.PERIOD_CODE)break;n=!0,this.index+=2,this.gobbleSpaces(),r=this.code}this.index++,
r===e.OBRACK_CODE?(t={type:e.MEMBER_EXP,computed:!0,object:t,property:this.gobbleExpression()},t.property||this.throwError(
'Unexpected "'+this.char+'"'),this.gobbleSpaces(),r=this.code,r!==e.CBRACK_CODE&&this.throwError("Unclosed ["),this.index++):
r===e.OPAREN_CODE?t={type:e.CALL_EXP,arguments:this.gobbleArguments(e.CPAREN_CODE),callee:t}:(r===e.PERIOD_CODE||n)&&(n&&
this.index--,this.gobbleSpaces(),t={type:e.MEMBER_EXP,computed:!1,object:t,property:this.gobbleIdentifier()}),n&&(t.optional=
!0),this.gobbleSpaces(),r=this.code}return t}gobbleNumericLiteral(){let t="",r,n;for(;e.isDecimalDigit(this.code);)t+=this.
expr.charAt(this.index++);if(this.code===e.PERIOD_CODE)for(t+=this.expr.charAt(this.index++);e.isDecimalDigit(this.code);)
t+=this.expr.charAt(this.index++);if(r=this.char,r==="e"||r==="E"){for(t+=this.expr.charAt(this.index++),r=this.char,(r===
"+"||r==="-")&&(t+=this.expr.charAt(this.index++));e.isDecimalDigit(this.code);)t+=this.expr.charAt(this.index++);e.isDecimalDigit(
this.expr.charCodeAt(this.index-1))||this.throwError("Expected exponent ("+t+this.char+")")}return n=this.code,e.isIdentifierStart(
n)?this.throwError("Variable names cannot start with a number ("+t+this.char+")"):(n===e.PERIOD_CODE||t.length===1&&t.charCodeAt(
0)===e.PERIOD_CODE)&&this.throwError("Unexpected period"),{type:e.LITERAL,value:parseFloat(t),raw:t}}gobbleStringLiteral(){
let t="",r=this.index,n=this.expr.charAt(this.index++),a=!1;for(;this.index<this.expr.length;){let i=this.expr.charAt(this.
index++);if(i===n){a=!0;break}else if(i==="\\")switch(i=this.expr.charAt(this.index++),i){case"n":t+=`
`;break;case"r":t+="\r";break;case"t":t+="	";break;case"b":t+="\b";break;case"f":t+="\f";break;case"v":t+="\v";break;default:
t+=i}else t+=i}return a||this.throwError('Unclosed quote after "'+t+'"'),{type:e.LITERAL,value:t,raw:this.expr.substring(
r,this.index)}}gobbleIdentifier(){let t=this.code,r=this.index;for(e.isIdentifierStart(t)?this.index++:this.throwError("\
Unexpected "+this.char);this.index<this.expr.length&&(t=this.code,e.isIdentifierPart(t));)this.index++;return{type:e.IDENTIFIER,
name:this.expr.slice(r,this.index)}}gobbleArguments(t){let r=[],n=!1,a=0;for(;this.index<this.expr.length;){this.gobbleSpaces();
let i=this.code;if(i===t){n=!0,this.index++,t===e.CPAREN_CODE&&a&&a>=r.length&&this.throwError("Unexpected token "+String.
fromCharCode(t));break}else if(i===e.COMMA_CODE){if(this.index++,a++,a!==r.length){if(t===e.CPAREN_CODE)this.throwError(
"Unexpected token ,");else if(t===e.CBRACK_CODE)for(let o=r.length;o<a;o++)r.push(null)}}else if(r.length!==a&&a!==0)this.
throwError("Expected comma");else{let o=this.gobbleExpression();(!o||o.type===e.COMPOUND)&&this.throwError("Expected com\
ma"),r.push(o)}}return n||this.throwError("Expected "+String.fromCharCode(t)),r}gobbleGroup(){this.index++;let t=this.gobbleExpressions(
e.CPAREN_CODE);if(this.code===e.CPAREN_CODE)return this.index++,t.length===1?t[0]:t.length?{type:e.SEQUENCE_EXP,expressions:t}:
!1;this.throwError("Unclosed (")}gobbleArray(){return this.index++,{type:e.ARRAY_EXP,elements:this.gobbleArguments(e.CBRACK_CODE)}}},
vx=new jd;Object.assign(gr,{hooks:vx,plugins:new Ld(gr),COMPOUND:"Compound",SEQUENCE_EXP:"SequenceExpression",IDENTIFIER:"\
Identifier",MEMBER_EXP:"MemberExpression",LITERAL:"Literal",THIS_EXP:"ThisExpression",CALL_EXP:"CallExpression",UNARY_EXP:"\
UnaryExpression",BINARY_EXP:"BinaryExpression",ARRAY_EXP:"ArrayExpression",TAB_CODE:9,LF_CODE:10,CR_CODE:13,SPACE_CODE:32,
PERIOD_CODE:46,COMMA_CODE:44,SQUOTE_CODE:39,DQUOTE_CODE:34,OPAREN_CODE:40,CPAREN_CODE:41,OBRACK_CODE:91,CBRACK_CODE:93,QUMARK_CODE:63,
SEMCOL_CODE:59,COLON_CODE:58,unary_ops:{"-":1,"!":1,"~":1,"+":1},binary_ops:{"||":1,"??":1,"&&":2,"|":3,"^":4,"&":5,"==":6,
"!=":6,"===":6,"!==":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,">>>":8,"+":9,"-":9,"*":10,"/":10,"%":10,"**":11},right_associative:new Set(
["**"]),additional_identifier_chars:new Set(["$","_"]),literals:{true:!0,false:!1,null:null},this_str:"this"});gr.max_unop_len=
gr.getMaxKeyLen(gr.unary_ops);gr.max_binop_len=gr.getMaxKeyLen(gr.binary_ops);var de=e=>new gr(e).parse(),bx=Object.getOwnPropertyNames(
class{});Object.getOwnPropertyNames(gr).filter(e=>!bx.includes(e)&&de[e]===void 0).forEach(e=>{de[e]=gr[e]});de.Jsep=gr;
var wx="ConditionalExpression",Tx={name:"ternary",init(e){e.hooks.add("after-expression",function(r){if(r.node&&this.code===
e.QUMARK_CODE){this.index++;let n=r.node,a=this.gobbleExpression();if(a||this.throwError("Expected expression"),this.gobbleSpaces(),
this.code===e.COLON_CODE){this.index++;let i=this.gobbleExpression();if(i||this.throwError("Expected expression"),r.node=
{type:wx,test:n,consequent:a,alternate:i},n.operator&&e.binary_ops[n.operator]<=.9){let o=n;for(;o.right.operator&&e.binary_ops[o.
right.operator]<=.9;)o=o.right;r.node.test=o.right,o.right=r.node,r.node=n}}else this.throwError("Expected :")}})}};de.plugins.
register(Tx);var Mb=ae(je(),1),ye=ae(je(),1),wt=ae(je(),1),$e=ae(je(),1),Ma=ae(je(),1),qb=ae(je(),1);var kx=(e,t,r)=>{if(t.length===1&&t[0]===r){let n=!1;try{let a={};e(a)===a&&(n=!0)}catch{}if(n){let a;try{throw new Error}catch(i){
({stack:a}=i)}console.warn(`The result function returned its own inputs without modification. e.g
\`createSelector([state => state.todos], todos => todos)\`
This could lead to inefficient memoization and unnecessary re-renders.
Ensure transformation logic is in the result function, and extraction logic is in the input selectors.`,{stack:a})}}},Sx=(e,t,r)=>{
let{memoize:n,memoizeOptions:a}=t,{inputSelectorResults:i,inputSelectorResultsCopy:o}=e,s=n(()=>({}),...a);if(!(s.apply(
null,i)===s.apply(null,o))){let c;try{throw new Error}catch(u){({stack:c}=u)}console.warn(`An input selector returned a \
different result when passed same arguments.
This means your output selector will likely run more frequently than intended.
Avoid returning a new reference inside your input selector, e.g.
\`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)\``,{arguments:r,firstInputs:i,secondInputs:o,
stack:c})}},Ex={inputStabilityCheck:"once",identityFunctionCheck:"once"};function xx(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function _x(e,t=`\
expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function Ax(e,t="expecte\
d all items to be functions, instead received the following types: "){if(!e.every(r=>typeof r=="function")){let r=e.map(
n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${r}]`)}}var _y=e=>Array.
isArray(e)?e:[e];function $x(e){let t=Array.isArray(e[0])?e[0]:e;return Ax(t,"createSelector expects all input-selectors\
 to be functions, but received the following types: "),t}function Ay(e,t){let r=[],{length:n}=e;for(let a=0;a<n;a++)r.push(
e[a].apply(null,t));return r}var Rx=(e,t)=>{let{identityFunctionCheck:r,inputStabilityCheck:n}={...Ex,...t};return{identityFunctionCheck:{
shouldRun:r==="always"||r==="once"&&e,run:kx},inputStabilityCheck:{shouldRun:n==="always"||n==="once"&&e,run:Sx}}};var w6=Symbol();var T6=Object.getPrototypeOf({});var Ix=class{constructor(e){this.value=e}deref(){return this.value}},Ox=typeof WeakRef<"u"?WeakRef:Ix,Cx=0,$y=1;function Bl(){
return{s:Cx,v:void 0,o:null,p:null}}function Wl(e,t={}){let r=Bl(),{resultEqualityCheck:n}=t,a,i=0;function o(){let s=r,
{length:l}=arguments;for(let d=0,f=l;d<f;d++){let h=arguments[d];if(typeof h=="function"||typeof h=="object"&&h!==null){
let v=s.o;v===null&&(s.o=v=new WeakMap);let b=v.get(h);b===void 0?(s=Bl(),v.set(h,s)):s=b}else{let v=s.p;v===null&&(s.p=
v=new Map);let b=v.get(h);b===void 0?(s=Bl(),v.set(h,s)):s=b}}let c=s,u;if(s.s===$y)u=s.v;else if(u=e.apply(null,arguments),
i++,n){let d=a?.deref?.()??a;d!=null&&n(d,u)&&(u=d,i!==0&&i--),a=typeof u=="object"&&u!==null||typeof u=="function"?new Ox(
u):u}return c.s=$y,c.v=u,u}return o.clearCache=()=>{r=Bl(),o.resetResultsCount()},o.resultsCount=()=>i,o.resetResultsCount=
()=>{i=0},o}function Ud(e,...t){let r=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...a)=>{let i=0,o=0,s,l={},
c=a.pop();typeof c=="object"&&(l=c,c=a.pop()),xx(c,`createSelector expects an output function after the inputs, but rece\
ived: [${typeof c}]`);let u={...r,...l},{memoize:d,memoizeOptions:f=[],argsMemoize:h=Wl,argsMemoizeOptions:v=[],devModeChecks:b={}}=u,
T=_y(f),k=_y(v),S=$x(a),$=d(function(){return i++,c.apply(null,arguments)},...T),N=!0,A=h(function(){o++;let B=Ay(S,arguments);
if(s=$.apply(null,B),process.env.NODE_ENV!=="production"){let{identityFunctionCheck:G,inputStabilityCheck:W}=Rx(N,b);if(G.
shouldRun&&G.run(c,B,s),W.shouldRun){let he=Ay(S,arguments);W.run({inputSelectorResults:B,inputSelectorResultsCopy:he},{
memoize:d,memoizeOptions:T},arguments)}N&&(N=!1)}return s},...k);return Object.assign(A,{resultFunc:c,memoizedResultFunc:$,
dependencies:S,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>s,recomputations:()=>i,
resetRecomputations:()=>{i=0},memoize:d,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}var V=Ud(Wl),Nx=Object.
assign((e,t=V)=>{_x(e,`createStructuredSelector expects first argument to be an object where each property is a selector\
, instead received a ${typeof e}`);let r=Object.keys(e),n=r.map(i=>e[i]);return t(n,(...i)=>i.reduce((o,s,l)=>(o[r[l]]=s,
o),{}))},{withTypes:()=>Nx});var Xr=ae(je(),1),_0=ae(Ln(),1),A0=ae(Ln(),1);var R0=ae(je(),1),I0=ae(je(),1),C0=ae(Ln(),1);var G0=ae(je(),1),mt=ae(je(),1);var Ws=ae(je(),1),pw=ae(je(),1);var se=ae(je(),1),Ui=ae(je(),1);var Wi=ae(Ln(),1);var Hi=ae(Ln(),1);var Jf=ae(Ln(),1),HD=ae(Yl(),1),Zf=ae(Yl(),1),TT=ae(Ln(),1),qD=ae(Yl(),1);var Jc=ae(je(),1),kt=ae(je(),1),te=ae(je(),1);var D=ae(je(),1),FT=ae(je(),1);var bc=ae(Gd(),1),WT=ae(Gd(),1),Ge=ae(je(),1),O=ae(je(),1),Pe=e=>({left:e}),lc=Pe,R=e=>({right:e}),P=e=>"left"in e,Ee=e=>"\
right"in e;var Ke=e=>{if(Ee(e))return e.right;throw typeof e.left=="string"?new Error(e.left):e.left},pp=(e,t)=>Ee(e)?e.right:t;var t_=()=>ze.Now.plainDateISO(),Ut=e=>e instanceof ze.PlainDate,r_=e=>ze.PlainDate.from(e),qv=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/,
os=e=>typeof e=="string"&&qv.test(e),cc=(e,t)=>typeof e=="string"?/^\d{4}-\d{2}-\d{2}$/.test(e)?ze.PlainDate.from(e).toZonedDateTime(
{timeZone:t,plainTime:{hour:0}}):qv.test(e)?ze.PlainDateTime.from(e).toZonedDateTime(t):e.includes("[")?ze.ZonedDateTime.
from(e).withTimeZone(t):ze.Instant.from(e).toZonedDateTimeISO(t):e instanceof ze.Instant?e.toZonedDateTimeISO(t):e instanceof
ze.ZonedDateTime?e.withTimeZone(t):e.toZonedDateTime({timeZone:t,plainTime:{hour:0}});var n_=(e,t)=>ze.PlainDate.compare(e,t);var Vv=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],a_=["Sun","Mon","Tue","Wed","Thu","Fri",
"Sat"],Mp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Jd=["January","February","March","Ap\
ril","May","June","July","August","September","October","November","December"],fp=(e,t)=>{let r=e.toPlainDate(),n=t.toPlainDate();
return r.since(n,{largestUnit:"days"}).days},zv=e=>{let t=["th","st","nd","rd"],r=e%100;return`${e}${t[(r-20)%10]||t[r]||
t[0]}`},zy=e=>Vv[e.dayOfWeek%7],xi=e=>`${zv(e.day)} ${Mp[e.month-1]}`,gs=e=>`${zv(e.day)} ${Mp[e.month-1]} ${e.year}`,i_=Ur.union(
[Ur.literal("weekdayShort"),Ur.literal("dayOfMonth"),Ur.literal("weekdayLong"),Ur.literal("fullDate"),Ur.literal("monthL\
ong"),Ur.literal("monthShort"),Ur.literal("monthNumber"),Ur.literal("year"),Ur.literal("monthYear")]),o_=(e,t,r={})=>{try{
return s_(e,t,r)}catch{return String(e)}},s_=(e,t,r={})=>{var n;let a=(n=r.timeZone)!=null?n:"Europe/London",i=cc(e,a);switch(t){case"\
weekdayShort":return a_[i.dayOfWeek%7];case"dayOfMonth":return String(i.day);case"weekdayLong":return Vv[i.dayOfWeek%7];case"\
fullDate":return`${Jd[i.month-1]} ${i.day}, ${i.year}`;case"monthLong":return Jd[i.month-1];case"monthShort":return Mp[i.
month-1];case"monthNumber":return String(i.month);case"year":return String(i.year);case"monthYear":return`${Jd[i.month-1]}\
 ${i.year}`}},rc=e=>e.slice(11,16),Yy=(e,t,r)=>{if(t===0)return"today";if(t>0)return t===1?"tomorrow":t<7?`on ${zy(e)}`:
t<=14?`${zy(e)} ${xi(e)}`:e.year===r.year?xi(e):gs(e);let n=-t;return n===1?"yesterday":n<7?`${n} days ago`:n<14?"1 week\
 ago":n<22?`${Math.floor(n/7)} weeks ago`:e.year===r.year?xi(e):gs(e)},hp=(e,t={})=>{try{return l_(e,t)}catch{return String(
e)}},l_=(e,t={})=>{var r,n;let a=(r=t.timeZone)!=null?r:"Europe/London",i=(n=t.now)!=null?n:ze.Now.zonedDateTimeISO(a),o=cc(
e,a),s=fp(o,i);if(os(e))return`${Yy(o,s,i)}, ${rc(e)}`;if(s>0)return Yy(o,s,i);let l=Math.abs(o.epochMilliseconds-i.epochMilliseconds),
c=Math.floor(l/1e3),u=Math.floor(c/60),d=Math.floor(u/60),f=Math.floor(d/24),h=Math.floor(f/7);return c<45?"just now":c<
90?"1 minute ago":u<45?`${u} minutes ago`:u<90?"1 hour ago":d<6?`${Math.round(u/60)} hours ago`:s===0?"today":f<2?"yeste\
rday":f<7?`${f} days ago`:f<14?"1 week ago":f<22?`${h} weeks ago`:o.year===i.year?`${xi(o)}`:`${gs(o)}`},c_=(e,t,r={})=>{
try{return u_(e,t,r)}catch{return t?`${String(e)} \u2013 ${String(t)}`:String(e)}},u_=(e,t,r={})=>{var n,a;let i=(n=r.timeZone)!=
null?n:"Europe/London",o=(a=r.now)!=null?a:ze.Now.zonedDateTimeISO(i),s=cc(e,i);if(!t)return hp(e,r);let l=cc(t,i);if(fp(
l,s)===0){let N=hp(e,r);return os(e)&&os(t)?`${N}\u2013${rc(t)}`:N}let c=Math.abs(fp(l,s))+1,u=c===1?"1 day":`${c} days`,
d=s.year,f=l.year,h=o.year,v=d!==h||d!==f,b=f!==h||d!==f,T=os(e)?`, ${rc(e)}`:"",k=os(t)?`, ${rc(t)}`:"",S=v?gs(s):xi(s),
$=b?gs(l):xi(l);return`${u}, from ${S}${T} to ${$}${k}`},d_=(e,t,r,n)=>{let a=p_(e),i=h_(t),o=y_(n);if(!a||!i||!o||typeof r!=
"string")return;let s;try{s=a.toZonedDateTimeISO(r).toPlainDate()}catch{return}for(let l=0;l<=7;l++){let c=s.add({days:l});
if(!o.has(c.dayOfWeek))continue;let u=c.toZonedDateTime({timeZone:r,plainTime:i}).toInstant().epochMilliseconds;if(u>a.epochMilliseconds)
return u}},p_=e=>{try{if(typeof e=="number")return Number.isFinite(e)?ze.Instant.fromEpochMilliseconds(e):void 0;if(typeof e==
"string")return ze.Instant.from(e)}catch{}},f_=/^([01]\d|2[0-3]):([0-5]\d)$/,h_=e=>{let t=typeof e=="string"?f_.exec(e):
null;return t?new ze.PlainTime(Number(t[1]),Number(t[2])):void 0},m_={mon:1,tue:2,wed:3,thu:4,fri:5,sat:6,sun:7},g_=new Set(
[1,2,3,4,5,6,7]),y_=e=>{if(e==null)return g_;if(typeof e!="string")return;let t=e.split(",").map(n=>n.trim().toLowerCase()).
filter(n=>n.length>0);if(t.length===0)return;let r=new Set;for(let n of t){let a=m_[n];if(a===void 0)return;r.add(a)}return r};var v_=(e,t)=>to(e)?e(t):e,ps=()=>!0,b_=e=>e instanceof Error,w_=e=>b_(e)?e.message:String(e),T_=e=>e===void 0?[]:Array.
isArray(e)?e:[e];var na=(e,t)=>e===t?0:e===void 0?1:t===void 0?-1:Ut(e)&&Ut(t)?ze.PlainDate.compare(e,t):typeof e=="number"&&typeof t=="n\
umber"?e-t:typeof e=="string"&&typeof t=="string"?e.localeCompare(t):String(e).localeCompare(String(t));var Yv={};var le=e=>ot.union([e,ot.undefined]),Ce=le(ot.boolean),F=le(ot.string),wr=le(ot.number),Un=ot.record(ot.string,ot.unknown),
k_=ot.array(Un),S_=ot.record(ot.string,ot.string),M6=ot.record(ot.string,ot.boolean);var E_=Ue.intersection([Ue.type({version:Ue.number,verticalId:Ue.string,answers:Un,derived:Ue.type({entities:Ue.array(Ue.string),
features:Ue.array(Ue.string)})}),Ue.partial({notes:Ue.string})]),x_=Ue.keyof({clone:null,orgGen:null,orgGenHighRisk:null}),
__=Ue.type({id:Ue.string,label:Ue.string,weight:Ue.number,triggered:Ue.boolean}),A_=Ue.type({score:Ue.number,factors:Ue.array(
__),strategy:x_}),j6=Ue.intersection([E_,Ue.type({risk:A_})]);var $_=function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,i;n<a;n++)(i||!(n in t))&&(i||(i=Array.prototype.
slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.call(t))};function R_(e){return e}function Kv(e,t,r,n,a,i,o,s,l){
switch(arguments.length){case 1:return e;case 2:return t(e);case 3:return r(t(e));case 4:return n(r(t(e)));case 5:return a(
n(r(t(e))));case 6:return i(a(n(r(t(e)))));case 7:return o(i(a(n(r(t(e))))));case 8:return s(o(i(a(n(r(t(e)))))));case 9:
return l(s(o(i(a(n(r(t(e))))))));default:{for(var c=arguments[0],u=1;u<arguments.length;u++)c=arguments[u](c);return c}}}
var jp=function(e,t){var r=typeof e=="number"?function(n){return n.length>=e}:e;return function(){var n=Array.from(arguments);
return r(arguments)?t.apply(this,n):function(a){return t.apply(void 0,$_([a],n,!1))}}},I_=function(e){return e._tag==="L\
eft"},O_=function(e){return e._tag==="Right"};var C_=function(e){return{_tag:"Right",right:e}};function Gv(e){return function(t,r){return e.map(t,function(){return r})}}
function N_(e){var t=Gv(e);return function(r){return t(r,void 0)}}function P_(e){return function(t,r){return e.chain(t,function(n){
return e.map(r(n),function(){return n})})}}var Jv=C_,D_=jp(2,function(e,t){return uc(e)?e:t(e.right)}),Zv=function(e,t){return Kv(e,j_(t))},M_=function(e,t){return Kv(
e,U_(t))},Lp="Either",j_=function(e){return function(t){return uc(t)?t:Jv(e(t.right))}},Xv={URI:Lp,map:Zv},L6=jp(2,Gv(Xv)),
U6=N_(Xv),L_=function(e){return function(t){return uc(t)?t:uc(e)?e:Jv(t.right(e.right))}},U_=L_,F_={URI:Lp,map:Zv,ap:M_,
chain:D_},B_={URI:Lp,fromEither:R_},uc=I_,W_=O_;var F6=jp(2,P_(F_)),B6={fromEither:B_.fromEither},dn=e=>Ft.union([e,Ft.array(e)]),Ae=e=>{let t=r=>typeof r=="string";return new Ft.Type(
`lax(${e.name})`,t,(r,n)=>t(r)?Ft.success(r):Ft.failure(r,n),Ft.identity)};function mp(e){return e.length===0?"":e[0].context.map(r=>r.key).filter(Boolean).join(".")}function H_(e){if(e.length===
0)return"No errors";if(e.length===1){let a=e[0],i=mp(e);return`Invalid value${i?` at ${i}`:""}: ${a.message||a.value}`}let t={};
e.forEach(a=>{let i=mp([a]);t[i]||(t[i]=[]),t[i].push(a)});let r=Object.keys(t).length,n=e.length;return`${n} validation\
 error${n>1?"s":""} in ${r} location${r>1?"s":""}`}var q_=ht.type({type:ht.literal("static"),name:ht.string,value:ht.unknown}),V_=ht.type({type:ht.literal("dynamic"),name:ht.string,
formula:ht.string}),wc=ht.recursion("pluginParam",()=>ht.union([q_,V_,ht.type({type:ht.literal("complex"),params:ht.array(
wc)})])),dc=e=>e?.dataType!==void 0,z_=Ae(p.union([p.literal("embedded"),p.literal("storage"),p.literal("realtime"),p.literal(
"callable")])),Y_=Ae(p.union([p.literal("list"),p.literal("value")])),K_=Ae(p.union([p.literal("form"),p.literal("none")])),
Qv=Ae(p.union([p.literal("always"),p.literal("problems")])),eb=Ae(p.union([p.literal("public"),p.literal("private")])),G_=Ae(
p.union([p.literal("columns"),p.literal("grid"),p.literal("spatial"),p.literal("flow")])),J_=Ae(p.union([p.literal("x"),
p.literal("y")])),Z_=Ae(p.union([p.literal("jpeg"),p.literal("png"),p.literal("webp")])),Tc=Ae(p.union([p.literal("small"),
p.literal("medium")])),tb=Ae(p.union([p.literal("inline"),p.literal("masterDetail")])),rb=Ae(p.union([p.literal("basic"),
p.literal("multiline"),p.literal("stringArray")])),Up=Ae(p.union([p.literal("none"),p.literal("uppercase"),p.literal("lo\
wercase")])),X_=Ae(p.union([p.literal("image"),p.literal("file"),p.literal("video"),p.literal("audio")])),nb=Ae(p.union(
[p.literal("integer"),p.literal("slider"),p.literal("decimal"),p.literal("money"),p.literal("intArray")])),Fp=Ae(p.union(
[p.literal("date"),p.literal("datetime"),p.literal("time")])),Q_=Ae(p.union([p.literal("single"),p.literal("multiple")])),
Bp=Ae(p.union([p.literal("select"),p.literal("radio"),p.literal("combobox")])),ab=Ae(p.union([p.literal("global"),p.literal(
"user"),p.literal("variant"),p.literal("group"),p.literal("all"),p.literal("inbox")])),ib=Ae(p.union([p.literal("light"),
p.literal("dark"),p.literal("auto")])),Wp=Ae(p.union([p.literal("setUserProfile"),p.literal("triggerWorldcupSync"),p.literal(
"socialFollow"),p.literal("socialUnfollow"),p.literal("socialLike"),p.literal("socialUnlike"),p.literal("kickFromHome"),
p.literal("postWish"),p.literal("updateMyWish"),p.literal("answerReportQuestion"),p.literal("answerWishInvite"),p.literal(
"handBackWish")])),eA=Ae(p.union([p.literal("contained"),p.literal("outlined"),p.literal("text"),p.literal("menu"),p.literal(
"pill")])),tA=Ae(p.union([p.literal("musicgen"),p.literal("minimax-music-2.5")])),rA=Ae(p.literal("gpt-4o-transcribe")),
nA=Ae(p.union([p.literal("flux-schnell"),p.literal("nano-banana-2")])),kc=Ae(p.union([p.literal("claude-haiku-5-5"),p.literal(
"claude-haiku-4-5"),p.literal("claude-sonnet-5")])),aA=Ae(p.union([p.literal("none"),p.literal("menu"),p.literal("tabs")])),
iA=Ae(p.union([p.literal("onWrite"),p.literal("onTimer")])),oA=Ae(p.union([p.literal("repeat"),p.literal("once"),p.literal(
"grid")])),ob=Ae(p.union([p.literal("tiles"),p.literal("bar"),p.literal("audioOnly"),p.literal("minimal")])),Hp=Ae(p.union(
[p.literal("video"),p.literal("audio")])),sA=Ae(p.union([p.literal("anyone"),p.literal("admins")])),lA=Ae(p.literal("Per\
son")),sb=Ae(p.union([p.literal("variable"),p.literal("text"),p.literal("number"),p.literal("boolean"),p.literal("tempor\
al"),p.literal("parentRef"),p.literal("image"),p.literal("imageUpload")])),W6=Ae(p.union([p.literal("id"),p.literal("typ\
e"),p.literal("_scope"),p.literal("createdAt"),p.literal("updatedAt"),p.literal("createdBy"),p.literal("updatedBy"),p.literal(
"createdByUid"),p.literal("updatedByUid"),p.literal("isDeleted"),p.literal("_parent")])),cA=Ae(p.union([p.literal("tabGr\
oup"),p.literal("tab"),p.literal("folder")])),uA=Ae(p.union([p.literal("aiQuery"),p.literal("aiChat"),p.literal("fetchDa\
ta"),p.literal("imageGeneration"),p.literal("audioGeneration"),p.literal("transcribe"),p.literal("publishData"),p.literal(
"script")])),dA=p.partial({field:p.string,direction:p.union([p.literal("asc"),p.literal("desc")])}),pA=p.partial({startField:p.string,
endField:p.string,axis:p.string,mode:oA,slots:p.string}),lb=p.partial({label:p.string,onPublishType:p.string,enabled:p.boolean,
titleTemplate:p.string,bodyTemplate:p.string,clickPath:p.string,onCreate:p.boolean,onUpdate:p.boolean,onDelete:p.boolean,
condition:p.string}),cb=p.partial({label:p.string,enabled:p.boolean,trigger:iA,watchType:p.string,onDelete:p.boolean,targetType:p.string,
targetId:p.string,condition:p.string,next:p.string,rejectionReason:p.string,notifyTurnUidField:p.string,notifyTitleTemplate:p.string,
notifyBodyTemplate:p.string,notifyClickPath:p.string,notifyTo:p.string,notifyTitle:p.string,notifyBody:p.string,notifyKey:p.string,
notifyClickVariant:p.string,smsTo:p.string,smsBody:p.string,smsPrivateType:p.string,smsReadUids:p.string,dueAt:p.string,
nextPrivate:p.string,privateType:p.string,privateReadUids:p.string,endOfLife:p.boolean,archive:p.boolean,archiveType:p.string,
archiveData:p.string,archiveId:p.string,perpetual:p.boolean,seed:p.string}),ub=p.partial({label:p.string,enabled:p.boolean,
watchType:p.string,moveType:p.string,isBotTurn:p.string,privateType:p.string,privateKey:p.string,privateReady:p.string,state:p.string,
questions:p.string,moveId:p.string,move:p.string,fallbackMove:p.string,delayMs:p.union([p.number,p.string]),minDelayMs:p.union(
[p.number,p.string]),maxDecisions:p.number,maxDailyDecisions:p.number,journal:p.boolean}),fA=p.partial({functionName:p.string,
args:p.string}),db=p.partial({dataType:p.string,scope:ab,groupKey:p.string}),qp=p.partial({maxColumns:p.number,columnBreaks:p.array(
p.number),axis:J_,mode:G_,minColumnWidth:p.number,columnWeights:p.array(p.number),cols:p.union([p.number,p.string]),rows:p.union(
[p.number,p.string]),rowHeight:p.number}),Vp=p.partial({x:p.union([p.number,p.string]),y:p.union([p.number,p.string]),w:p.union(
[p.number,p.string]),h:p.union([p.number,p.string])}),zp=p.partial({marginBottom:p.number,justifySelf:p.union([p.literal(
"left"),p.literal("center"),p.literal("right")]),overlay:p.union([p.literal("topLeft"),p.literal("topRight"),p.literal("\
bottomLeft"),p.literal("bottomRight")]),overlayInset:p.number,overlayWidth:p.number,maxWidth:p.number}),hA=p.partial({width:p.number,
height:p.number}),ys=p.partial({bg:p.string,surface:p.string,accent:p.string,text:p.string,mutedText:p.string,border:p.string}),
pb=p.type({style:aA}),Yp=p.intersection([hA,p.partial({format:Z_})]),Kp=p.type({expression:p.string,errorMessage:p.string}),
mA=p.intersection([p.type({id:p.string,label:p.string}),p.partial({group:p.string})]),fb=p.union([p.string,mA]),hb=p.intersection(
[p.type({allowedChildTypes:p.array(p.string)}),p.partial({icon:p.string,color:p.string,category:p.string,label:p.string,
labelField:p.string,detail:p.string,badge:p.string,badgeColor:p.string,lockedFields:p.union([p.string,p.array(p.string)]),
canEdit:p.union([p.boolean,p.string]),edit:K_,editScript:p.string})]),Sc=p.intersection([p.type({type:p.string}),p.partial(
{id:p.string})]),gA=p.union([nb,p.undefined]),yA=p.type({x:p.number,y:p.number}),vA=p.type({rotation:p.number,zoom:p.number,
pan:yA}),mb=p.intersection([p.type({name:p.string}),p.partial({url:p.string,ext:p.string,aiPrompt:p.string,previewUrl:p.string,
editState:vA,takenAt:p.string})]),bA=p.intersection([p.type({name:p.string}),p.partial({url:p.string,ext:p.string,previewUrl:p.string,
takenAt:p.string})]),wA=p.union([mb,p.array(bA)]),TA=p.intersection([p.type({title:p.string}),p.partial({body:p.string,ok:p.string,
cancel:p.string,destructive:p.boolean,info:p.boolean})]),gb=p.partial({params:p.array(p.string),script:p.string,confirm:TA}),
kA=p.partial({type:p.string,idField:p.string}),yb=p.partial({name:p.string,type:p.string,isList:p.boolean,multiline:p.boolean,
variant:p.string,compute:p.string,isTransient:p.boolean,description:p.string,fileNameFormula:p.string,aiEnabled:p.boolean,
aiSystemPromptFormula:p.string,searchFormula:p.string}),SA=p.intersection([p.type({name:p.string,fields:p.array(yb)}),p.partial(
{icon:p.string,parent:kA,writeAccess:sA,keepDeleted:p.boolean,wellKnown:lA})]),vb=p.intersection([p.type({id:p.string,version:p.number,
hash:p.string}),p.partial({omitted:p.array(p.string)})]),EA=p.intersection([p.type({name:p.string,node:p.string,kind:Y_}),
p.partial({default:p.string})]),xA=p.type({name:p.string,slot:p.string,fn:p.string,hostType:p.string}),bb=p.intersection(
[p.type({id:p.string,version:p.number}),p.partial({hash:p.string,slots:p.array(EA),seams:p.array(xA)})]),Oi=p.partial({dataType:p.string,
sort:dn(dA),whereClause:p.string,source:z_,scope:ab,groupKey:p.string,callable:fA,span:pA}),_A=p.intersection([p.type({name:p.string,
type:p.string}),p.partial({actionLabel:p.string,actionMenu:p.union([p.boolean,p.string]),actions:p.record(p.string,gb),aiEnabled:p.boolean,
aiSystemPromptFormula:p.string,appLogo:p.string,args:p.string,audioSourceUrl:p.string,authDescription:p.string,authMode:eb,
authTitle:p.string,autoAdvance:p.boolean,botActors:dn(ub),canAdd:p.union([p.boolean,p.string]),canEdit:p.union([p.boolean,
p.string]),collapsedByDefault:p.union([p.boolean,p.string]),collapsible:p.union([p.boolean,p.string]),color:p.string,compute:p.unknown,
containerStyle:zp,contentMaxWidth:p.number,customCss:p.string,data:Oi,deepHelp:p.string,displayMode:ob,displayName:p.string,
durationSec:p.union([p.number,p.string]),examples:p.array(p.string),feature:bb,fetchUrl:p.string,fieldType:p.union([sb,p.string]),
finishLabel:p.string,focusIdentity:p.string,format:p.union([Fp,p.string]),formConfig:db,functionName:Wp,headerLogo:p.string,
help:p.string,hidden:p.union([p.boolean,p.string]),hideHeader:p.union([p.boolean,p.string]),hideNav:p.union([p.boolean,p.string]),
hideTopBar:p.union([p.boolean,p.string]),htmlTemplate:p.string,icon:p.string,identity:p.string,idiom:p.union([Bp,p.string]),
idleDescription:p.string,idleTitle:p.string,imageOutputOptions:Yp,imageSource:p.string,inputPlaceholder:p.string,isDerived:p.boolean,
isOwnScope:p.boolean,isRecord:p.boolean,isRepeating:p.boolean,isTransient:p.boolean,itemLabel:p.string,iterationLabel:p.string,
label:p.string,language:p.string,layout:qp,library:vb,lyrics:p.string,max:p.union([p.number,p.string]),maxLength:p.union(
[p.number,p.string]),maxSizeMb:p.union([p.number,p.string]),maxTiles:p.union([p.number,p.string]),maxUserTurns:p.number,
mediaMode:Hp,min:p.union([p.number,p.string]),mockAudioUrl:p.string,mockEnabled:p.boolean,mockImageUrl:p.string,mockReplies:p.string,
mockResultCount:p.number,mockResults:p.string,mockTranscript:p.string,model:p.union([kc,p.string]),multiple:p.boolean,navigation:pb,
nextLabel:p.string,noCreditsDescription:p.string,noCreditsTitle:p.string,nodeTypes:p.record(p.string,hb),notifications:dn(
lb),nounLabel:p.string,onSuccessNavigate:p.string,orderField:p.string,orgLogin:p.boolean,pageSize:p.union([p.number,p.string]),
parameters:p.string,pickerValues:p.union([p.string,p.array(fb)]),place:Vp,placeholder:p.string,placeholderIcon:p.string,
pluginName:p.string,pluginParams:p.array(wc),prompt:p.string,promptTemplate:p.string,publishDataType:p.string,publishScope:p.string,
publishVariant:p.string,purpose:p.string,recordKey:p.string,recordValue:p.string,refreshCallables:p.array(p.string),reorderable:p.union(
[p.boolean,p.string]),required:p.union([p.boolean,p.string]),resultObjectType:p.string,returns:p.string,returnTypeHint:p.string,
roomKey:p.string,rootType:p.string,runningDescription:p.string,runningTitle:p.string,script:p.string,showCamera:p.boolean,
showCommit:p.boolean,showEdit:p.boolean,showFilePicker:p.boolean,showHeader:p.union([p.boolean,p.string]),showSearch:p.boolean,
signInFirst:p.string,size:Tc,sourceExpression:p.string,speakReplies:p.boolean,speechLang:p.string,stateKey:p.string,steeringChips:p.string,
step:p.union([p.number,p.string]),submitObjectType:p.string,successMessage:p.string,summary:p.string,syncBar:Qv,textTransform:Up,
theme:ib,themeColors:ys,themeColorsDark:ys,transitions:dn(cb),typeDescription:p.string,userAvatarUid:p.string,validation:dn(
Kp),value:p.unknown,variant:p.string,voiceInput:p.boolean})]),H6=Le.type({verticalId:Le.string,title:Le.string,entities:Le.array(
Le.string),seedSlots:Le.array(Le.string),labels:Le.array(Le.string)}),AA=Le.keyof({light:null,dark:null,auto:null}),$A=Le.partial(
{labels:Le.record(Le.string,Le.string),theme:Le.partial({preset:AA,colors:ys}),entityRenames:Le.record(Le.string,Le.string),
seedSlots:Le.array(Le.string)}),q6=Le.intersection([Le.type({appName:Le.string}),$A]),Gp={dataSourceType:["embedded","st\
orage","realtime","callable"],featureSlotKind:["list","value"],treeEditMode:["form","none"],syncBarMode:["always","probl\
ems"],authMode:["public","private"],mode:["columns","grid","spatial","flow"],axis:["x","y"],imageFormat:["jpeg","png","w\
ebp"],inputSize:["small","medium"],subsectionVariant:["inline","masterDetail"],textVariant:["basic","multiline","stringA\
rray"],textTransform:["none","uppercase","lowercase"],fileVariant:["image","file","video","audio"],numberVariant:["integ\
er","slider","decimal","money","intArray"],temporalVariant:["date","datetime","time"],pickerVariant:["single","multiple"],
pickerIdiom:["select","radio","combobox"],dataScope:["global","user","variant","group","all","inbox"],themePreset:["ligh\
t","dark","auto"],callableButtonFunction:["setUserProfile","triggerWorldcupSync","socialFollow","socialUnfollow","social\
Like","socialUnlike","kickFromHome","postWish","updateMyWish","answerReportQuestion","answerWishInvite","handBackWish"],
callableButtonVariant:["contained","outlined","text","menu","pill"],audioGenerationModel:["musicgen","minimax-music-2.5"],
transcribeModel:["gpt-4o-transcribe"],imageGenerationModel:["flux-schnell","nano-banana-2"],textGenerationModel:["claude\
-haiku-5-5","claude-haiku-4-5","claude-sonnet-5"],navigationStyle:["none","menu","tabs"],transitionTrigger:["onWrite","o\
nTimer"],spanMode:["repeat","once","grid"],videoDisplayMode:["tiles","bar","audioOnly","minimal"],mediaMode:["video","au\
dio"],objectTypeWriteAccess:["anyone","admins"],wellKnownType:["Person"],fieldTypeBuiltin:["variable","text","number","b\
oolean","temporal","parentRef","image","imageUpload"],recordMetaField:["id","type","_scope","createdAt","updatedAt","cre\
atedBy","updatedBy","createdByUid","updatedByUid","isDeleted","_parent"]};var wb=new Set(Gp.fieldTypeBuiltin),RA=e=>wb.has(e),V6=Gp.fieldTypeBuiltin.filter(RA);var IA=e=>{if(typeof e!="string")return[];let t=[];for(let r of e.split(",")){let n=r.trim();if(!n)continue;let a=n.indexOf(
":");if(a===-1){t.push({name:n});continue}let i=n.slice(0,a).trim(),o=n.slice(a+1).trim();i&&t.push(o?{name:i,type:o}:{name:i})}
return t},Ky=e=>IA(e).map(t=>t.name),OA="__interp";var Ec="app",Ci="appNode",vr="tree",vs="screen",xc="form",$s="flow",Hr="flowStep",_c="repeat",Ac="callableButton";var oa="content",Rs="textInput",Is="numberInput",Ni="variable",la="function",ca="const",Os="booleanInput",Cs="temporalIn\
put",Ns="selectInput",Pi="fileInput",Jp="pluginLeaf",Zp="mediaRoom",CA="videoRoom",Ps="subsection",NA=["app","appNode","\
booleanInput","callableButton","const","content","fileInput","flow","flowStep","form","function","mediaRoom","numberInpu\
t","pluginLeaf","repeat","screen","selectInput","subsection","temporalInput","textInput","tree","variable"],PA=["appNode\
:folder","appNode:tab","appNode:tabGroup","flowStep:aiChat","flowStep:aiQuery","flowStep:audioGeneration","flowStep:fetc\
hData","flowStep:imageGeneration","flowStep:publishData","flowStep:script","flowStep:transcribe"],Xp={aiChat:{type:"flow\
Step",variant:"aiChat"},aiQuery:{type:"flowStep",variant:"aiQuery"},audioGeneration:{type:"flowStep",variant:"audioGener\
ation"},fetchData:{type:"flowStep",variant:"fetchData"},folder:{type:"appNode",variant:"folder"},imageGeneration:{type:"\
flowStep",variant:"imageGeneration"},publishData:{type:"flowStep",variant:"publishData"},script:{type:"flowStep",variant:"\
script"},tab:{type:"appNode",variant:"tab"},tabGroup:{type:"appNode",variant:"tabGroup"},transcribe:{type:"flowStep",variant:"\
transcribe"}},DA={form:["formConfig"],callableButton:["functionName","name"],tree:["nodeTypes","rootType"],variable:["na\
me"],function:["name"],const:["name","value"],mediaRoom:["roomKey"]},MA={form:{since:"2026-10",use:"inputs on a screen o\
r flow screen, saved by `publishData` / `updateData` in a script"}},jA={appNode:{submitObjectType:{since:"2026-10",use:"\
a declared action or a flow `script` step that calls `publishData({type, data: {...}})` with the inputs named explicitly"}},
"appNode:folder":{submitObjectType:{since:"2026-10",use:"a declared action or a flow `script` step that calls `publishDa\
ta({type, data: {...}})` with the inputs named explicitly"}},"appNode:tab":{submitObjectType:{since:"2026-10",use:"a dec\
lared action or a flow `script` step that calls `publishData({type, data: {...}})` with the inputs named explicitly"}},"\
appNode:tabGroup":{submitObjectType:{since:"2026-10",use:"a declared action or a flow `script` step that calls `publishD\
ata({type, data: {...}})` with the inputs named explicitly"}},screen:{submitObjectType:{since:"2026-10",use:"a declared \
action or a flow `script` step that calls `publishData({type, data: {...}})` with the inputs named explicitly"}},subsection:{
submitObjectType:{since:"2026-10",use:"a declared action or a flow `script` step that calls `publishData({type, data: {.\
..}})` with the inputs named explicitly"}}},LA={objectTypeField:{isList:{since:"2026-10",use:'`type: "list<T>"`'},multiline:{
since:"2026-10",use:'`variant: "multiline"` on a text field'}}},Tb={list:"subsection",videoRoom:"mediaRoom"},UA=e=>{var t;
return(t=Tb[e])!=null?t:e};var kb=e=>{var t;return(t=Xp[e])!=null?t:{type:e}};var z6=Object.fromEntries(Object.entries(Xp).map(([e,t])=>[`${t.type}:${t.variant}`,e]));var Gy="MatchExpression",Jy="MatchArm",gp="->",Zy=123,Xy=125,FA=44,BA=e=>e>=48&&e<=57||e>=65&&e<=90||e>=97&&e<=122||e===
36||e===95||e>=128,yi=e=>e.code,Zd=e=>typeof e=="object"&&e!==null&&typeof e.type=="string",WA=(e,t)=>{if(Zd(t)&&t.type===
"ConditionalExpression"){let r=t.test;if(Zd(r)&&r.type==="BinaryExpression"&&r.operator===gp)return{type:Jy,test:r.left,
consequent:{type:"ConditionalExpression",test:r.right,consequent:t.consequent,alternate:t.alternate}}}return Zd(t)&&t.type===
"BinaryExpression"&&t.operator===gp?{type:Jy,test:t.left,consequent:t.right}:e.throwError("Expected `condition -> expres\
sion` in match block")},HA={name:"orgigglyMatch",init(e){e.addBinaryOp(gp,.5),e.hooks.add("gobble-token",function(r){if(this.
gobbleSpaces(),!this.expr.startsWith("match",this.index))return;let n=this.index+5;if(n<this.expr.length&&BA(this.expr.charCodeAt(
n)))return;let a=this.index;this.index=n,this.gobbleSpaces();let i;if(yi(this)!==Zy){let s=!1;try{s=this.gobbleExpression()}catch{
s=!1}if(this.gobbleSpaces(),!s||yi(this)!==Zy){this.index=a;return}i=s}this.index++;let o=[];for(;;){if(this.gobbleSpaces(),
yi(this)===Xy){this.index++;break}Number.isNaN(yi(this))&&this.throwError("Unclosed match block \u2014 expected `}`");let s=this.
gobbleExpression();if(s||this.throwError("Expected `condition -> expression` in match block"),o.push(WA(this,s)),this.gobbleSpaces(),
yi(this)===FA){this.index++;continue}if(yi(this)===Xy){this.index++;break}this.throwError("Expected `,` or `}` after mat\
ch arm")}o.length===0&&this.throwError("A match block needs at least one arm"),r.node=i?{type:Gy,scrutinee:i,arms:o}:{type:Gy,
arms:o}})}},Qy="LetExpression",ev=61,qA=62,$b=e=>e>=65&&e<=90||e>=97&&e<=122||e===36||e===95||e>=128,tv=e=>$b(e)||e>=48&&
e<=57,Xd=e=>e.code,VA=e=>e,ts=e=>e,zA=new Set(["??","||"]),vi=e=>{let t=VA(e);if(t.type==="BinaryExpression"&&t.operator===
";"){let[r,n]=vi(t.left),a=n?ts({type:"BinaryExpression",operator:";",left:n,right:t.right}):t.right;return[r,a]}if(t.type===
"BinaryExpression"&&zA.has(String(t.operator))){let[r,n]=vi(t.left);return n?[r,ts({...t,left:n})]:[e,void 0]}if(t.type===
"ConditionalExpression"){let[r,n]=vi(t.test);if(n)return[r,ts({...t,test:n})];let[a,i]=vi(t.alternate);return i?[ts({...t,
alternate:a}),i]:[e,void 0]}if(t.type==="ArrowFunctionExpression"){let[r,n]=vi(t.body);return n?[ts({...t,body:r}),n]:[e,
void 0]}return[e,void 0]},YA={name:"orgigglyLet",init(e){e.hooks.add("gobble-token",function(r){if(this.gobbleSpaces(),!this.
expr.startsWith("let",this.index))return;let n=this.index+3;if(n<this.expr.length&&tv(this.expr.charCodeAt(n)))return;let a=this.
index;this.index=n,this.gobbleSpaces();let i=this.index;if(!$b(Xd(this))){/^[^\s=]+\s*=(?![=>])/.test(this.expr.slice(this.
index))&&this.throwError("Expected a name after let"),this.index=a;return}for(;tv(Xd(this));)this.index++;let o=this.expr.
slice(i,this.index);if(this.gobbleSpaces(),Xd(this)!==ev){this.index=a;return}let s=this.expr.charCodeAt(this.index+1);if(s===
ev||s===qA){this.index=a;return}this.index++;let l=this.gobbleExpression();l||this.throwError(`Expected an initialiser a\
fter let ${o} =`);let[c,u]=vi(l);r.node=u?{type:Qy,id:o,init:c,body:u}:{type:Qy,id:o,init:c}})}},fs=e=>e,bs=e=>typeof e==
"object"&&e!==null&&typeof e.type=="string",Qp=(e,t)=>e.type==="BinaryExpression"&&e.operator===t,KA=new Set(["||","&&",
"??"]),ki=(e,t,r)=>({type:"BinaryExpression",operator:e,left:t,right:r}),yp=e=>{if(Qp(e,";")){let[t,r]=yp(fs(e.left));return[
t,r?ki(";",r,e.right):fs(e.right)]}if(e.type==="ConditionalExpression"){let[t,r]=yp(fs(e.alternate));return r?[{...e,alternate:t},
r]:[e]}return[e]},vp=(e,t)=>{if(!Qp(e,";"))return t(e);let r=vp(fs(e.right),t);return r?ki(";",e.left,r):void 0},rv=e=>Qp(
e,"=")?e:void 0,bp=e=>{if(e.type==="BinaryExpression"&&KA.has(String(e.operator))&&bs(e.left)){let t=String(e.operator),
r=vp(e.left,n=>{let a=rv(n);return a?ki("=",a.left,bp(ki(t,a.right,e.right))):void 0});if(r)return r}if(e.type==="Condit\
ionalExpression"&&bs(e.test)){let[t,r]=yp(fs(e.alternate)),n=vp(e.test,a=>{let i=rv(a);return i?ki("=",i.left,bp({...e,test:i.
right,alternate:t})):void 0});if(n)return r?ki(";",n,r):n}return e},wp=e=>{let t={...e};for(let r of Object.keys(e)){if(r===
"parent")continue;let n=e[r];bs(n)?t[r]=wp(n):Array.isArray(n)&&(t[r]=n.map(a=>bs(a)?wp(a):a))}return bp(t)},GA={name:"o\
rgigglyAssign",init(e){e.hooks.add("after-all",function(r){bs(r.node)&&(r.node=wp(r.node))})}},JA=()=>{de._orgigglyTemplatePluginRegistered||
(de.plugins.register(Ab.default),de._orgigglyTemplatePluginRegistered=!0),de._orgigglyObjectPluginRegistered||(de.plugins.
register(Eb.default),de._orgigglyObjectPluginRegistered=!0),de._orgigglyRegexPluginRegistered||(de.plugins.register(xb.default),
de._orgigglyRegexPluginRegistered=!0),de._orgigglySpreadPluginRegistered||(de.plugins.register(_b.default),de._orgigglySpreadPluginRegistered=
!0),de._orgigglyArrowPluginRegistered||(de.plugins.register(Sb.default),de._orgigglyArrowPluginRegistered=!0),de._orgigglyAtUnaryRegistered||
(de.addUnaryOp("@"),de._orgigglyAtUnaryRegistered=!0),de._orgigglysemicolonRegistered||(de.addBinaryOp(";",1),de._orgigglysemicolonRegistered=
!0),de._orgigglyAssignmentRegistered||(de.addBinaryOp("=",2,!0),de._orgigglyAssignmentRegistered=!0),de._orgigglyNullishCoalescingRegistered||
(de.addBinaryOp("??",1),de._orgigglyNullishCoalescingRegistered=!0),de._orgigglyMatchPluginRegistered||(de.plugins.register(
HA),de._orgigglyMatchPluginRegistered=!0),de._orgigglyLetPluginRegistered||(de.plugins.register(YA),de._orgigglyLetPluginRegistered=
!0),de._orgigglyAssignPluginRegistered||(de.plugins.register(GA),de._orgigglyAssignPluginRegistered=!0)};JA();var pc=e=>e.
type==="Literal",_i=e=>e.type==="BinaryExpression",$c=e=>e.type==="CallExpression",$r=e=>e.type==="Identifier",ws=e=>e.type===
"MemberExpression",Rb=e=>e.type==="ThisExpression",Ib=e=>e.type==="UnaryExpression",ef=e=>e.type==="ConditionalExpressio\
n";var ZA=e=>e.type==="Compound",Ob=e=>e.type==="ArrayExpression",Cb=e=>e.type==="TemplateLiteral",XA=e=>e.type==="TaggedTe\
mplateExpression",Nb=e=>e.type==="ObjectExpression",nv=e=>e&&e.type==="SpreadElement",Pb=e=>e.type==="ArrowFunctionExpre\
ssion",QA=e=>e.type==="MatchExpression",Db=e=>e.type==="LetExpression",av=e=>typeof e=="object"&&e!==null&&"type"in e,e$=e=>{
let t=e;for(;t.parent;)t=t.parent;let r=t._source;return r||""},t$=e=>e$(e).slice(e.start,e.end),vt=(e,t,r,n)=>{let a=e;
if(a.parent=n,$r(e)){let i=t.indexOf(e.name,r),o=i+e.name.length;return a.start=i,a.end=o,{start:i,end:o}}if(pc(e)){let i=e.
raw;if(i){let c=t.indexOf(i,r),u=c+i.length;return a.start=c,a.end=u,{start:c,end:u}}let o=String(e.value),s=t.indexOf(o,
r),l=s+o.length;return a.start=s,a.end=l,{start:s,end:l}}if(_i(e)){let i=vt(e.left,t,r,a),o=vt(e.right,t,i.end,a);return a.
start=i.start,a.end=o.end,{start:i.start,end:o.end}}if(Ib(e)){let i=t.indexOf(e.operator,r),o=vt(e.argument,t,i+e.operator.
length,a);return a.start=i,a.end=o.end,{start:i,end:o.end}}if($c(e)){let i=vt(e.callee,t,r,a),o=i.end;for(let c of e.arguments)
o=vt(c,t,o,a).end;let l=t.indexOf(")",o)+1;return a.start=i.start,a.end=l,{start:i.start,end:l}}if(ws(e)){let i=vt(e.object,
t,r,a);if(e.computed){let o=vt(e.property,t,i.end,a),l=t.indexOf("]",o.end)+1;return a.start=i.start,a.end=l,{start:i.start,
end:l}}else{let o=vt(e.property,t,i.end,a);return a.start=i.start,a.end=o.end,{start:i.start,end:o.end}}}if(ef(e)){let i=vt(
e.test,t,r,a),o=vt(e.consequent,t,i.end,a),s=vt(e.alternate,t,o.end,a);return a.start=i.start,a.end=s.end,{start:i.start,
end:s.end}}if(Ob(e)){let i=t.indexOf("[",r),o=i+1;for(let c of e.elements)c&&(o=vt(c,t,o,a).end);let l=t.indexOf("]",o)+
1;return a.start=i,a.end=l,{start:i,end:l}}if(Nb(e)){let i=t.indexOf("{",r),o=i+1;for(let c of e.properties){let u=c;u.key&&
(o=vt(u.key,t,o,a).end),u.value&&!u.shorthand&&(o=vt(u.value,t,o,a).end)}let l=t.indexOf("}",o)+1;return a.start=i,a.end=
l,{start:i,end:l}}if(Cb(e)){let i=t.indexOf("`",r),o=i+1;for(let c of e.expressions)o=vt(c,t,o,a).end;let l=t.indexOf("`",
o)+1;return a.start=i,a.end=l,{start:i,end:l}}if(Rb(e)){let i=t.indexOf("this",r),o=i+4;return a.start=i,a.end=o,{start:i,
end:o}}if(ZA(e)){let i=e.body||[];if(i.length===0)return a.start=r,a.end=r,{start:r,end:r};let o=r,s=r,l=r;for(let c=0;c<
i.length;c++){let u=vt(i[c],t,o,a);c===0&&(s=u.start),l=u.end,o=u.end}return a.start=s,a.end=l,{start:s,end:l}}{let i=-1,
o=r,s=r;for(let[l,c]of Object.entries(e))if(!(l==="type"||l==="parent")){if(Array.isArray(c)){for(let u of c)if(av(u)){let d=vt(
u,t,s,a);i===-1&&(i=d.start),o=d.end,s=d.end}}else if(av(c)){let u=vt(c,t,s,a);i===-1&&(i=u.start),o=u.end,s=u.end}}return i===
-1?(a.start=r,a.end=r,{start:r,end:r}):(a.start=i,a.end=o,{start:i,end:o})}},r$=e=>{let t=de(e);return vt(t,e,0),t._source=
e,t},Da="@",n$=(e,t,r)=>{if(Mb.string.is(e)){let a=e.startsWith(Da);if(a){let i=jb(e);return{isFormula:a,value:i,targetCodec:t,
name:r}}}return{isFormula:!1,value:e,targetCodec:t,name:r}},jb=e=>e.slice(Da.length).trim(),tf=e=>e.startsWith(Da)?jb(e):
e;var Lb=e=>!e.startsWith(Da)&&e.includes("${"),rf=e=>{if(!Lb(e))return e;let t=e.trim();return t.length>1&&t.startsWith("\
`")&&t.endsWith("`")?Da+e:`${Da}\`${a$(e)}\``},a$=e=>{let t="",r=0,n=o=>{for(t+=e[r++];r<e.length&&e[r]!==o;)e[r]==="\\"&&
(t+=e[r++]),r<e.length&&(t+=e[r++]);r<e.length&&(t+=e[r++])},a=()=>{let o=1;for(;r<e.length;){let s=e[r];if(s==="'"||s===
'"')n(s);else if(s==="`")t+=e[r++],i(!0);else if(s==="{"&&o++,s==="}"&&o--,t+=e[r++],o===0)return}},i=o=>{for(;r<e.length;){
let s=e[r];if(s==="\\")t+=e[r++],r<e.length&&(t+=e[r++]);else if(s==="`"){if(o){t+=e[r++];return}t+="\\`",r++}else s==="\
$"&&e[r+1]==="{"?(t+="${",r+=2,a()):t+=e[r++]}};return i(!1),t};var i$=ye.union([ye.literal(Rs),ye.literal(Os),ye.literal(Is),ye.literal(Cs),ye.literal(Ns),ye.literal(Pi),ye.literal(Jp),
ye.literal(xc),ye.literal($s),ye.literal(Hr),ye.literal(_c),ye.literal(Ac),ye.literal(Ec),ye.literal(Ci),ye.literal(vs),
ye.literal(vr),ye.literal(Ni),ye.literal(la),ye.literal(ca),ye.literal(oa),ye.literal(Ps),ye.literal(Zp),ye.literal(CA)]),
o$=ye.recursion("node",()=>ye.intersection([ye.record(ye.string,ye.unknown),ye.partial({children:ye.array(o$)})]));var s$={type:"app",name:""},l$={};var c$={include:ps,traverseChildren:ps,traverseParent:ps},Rc={...c$,direction:"forward"},Bn=e=>({...Rc,...e});var u$=wt.union([wt.literal("before"),wt.literal("after"),wt.literal("into")]),d$=wt.union([wt.literal("top"),wt.literal(
"bottom"),wt.literal("center")]),p$=wt.type({target:wt.string,action:u$,position:d$}),K6=wt.type({currentDropZone:wt.union(
[wt.undefined,p$]),src:wt.string}),f$=$e.keyof({html:null,sandboxed:null}),Ub=$e.keyof({spotify:null}),Fb=$e.partial({aspectRatio:$e.number,
extraHeight:$e.number,minHeight:$e.number,maxHeight:$e.number,touchExtraHeight:$e.number});var h$=$e.partial({name:$e.string,type:$e.string,description:$e.string,exampleValue:$e.string,default:$e.string}),m$=$e.intersection(
[$e.type({name:$e.string,parameters:$e.array(h$),htmlTemplate:$e.string}),$e.partial({icon:$e.string,color:$e.string,description:$e.string,
image:mb,runtime:f$,embedsThirdPartyMedia:$e.boolean,connections:$e.array(Ub),widgetOwner:$e.string,widgetVersion:$e.number,
frameSize:Fb})]);var g$=Ma.intersection([Ma.type({name:Ma.string,type:Ma.string}),yb]);var y$=new Set(Gp.recordMetaField),Ds=(...e)=>new Set(e),v$=Ds("id"),b$=Ds("createdAt","updatedAt","createdBy","updatedB\
y"),w$=Ds("createdByUid","updatedByUid"),G6=Ds("type","_scope","isDeleted"),J6=Ds("_parent");var Z6=new Set([...v$,...b$,...w$]),T$=([e,t])=>({...t,name:e}),k$=e=>!!e[1],nf=e=>Object.entries(e).filter(k$).map(T$),
et=(e,t,r)=>(n={})=>({name:"",type:e,...n,...t,children:r?nf(r):void 0}),qr=(e,t)=>(r={},n={})=>{let a=nf(r),i=n.submitObjectType?
Bb():[],o=[...a,...i];return{name:"",type:e,...t,...n,children:o.length>0?o:void 0}},Qd=et(Ni),Bb=()=>nf({id:Qd(),createdAt:Qd(),
createdBy:Qd()}),Wb=qr(Ec),X6=qr(Ci),Q6=qr(Ci,{variant:"tabGroup"}),eU=qr(Ci,{variant:"tab"}),tU=qr(Ci,{variant:"folder"}),
rU=qr(vs),nU=qr(Ps),aU=qr(xc),iU=qr($s),oU=qr(_c,{isRepeating:!0}),sU=et(Hr),lU=et(Hr,{variant:"aiQuery"}),cU=et(Hr,{variant:"\
aiChat"}),uU=et(Hr,{variant:"fetchData"}),dU=et(Hr,{variant:"imageGeneration"}),pU=et(Hr,{variant:"audioGeneration"}),fU=et(
Hr,{variant:"transcribe"}),hU=et(Hr,{variant:"publishData"}),mU=et(Hr,{variant:"script"}),gU=et(Ac),yU=et(Rs),vU=et(Is),
bU=et(Os),wU=et(Cs),TU=et(Ns),kU=et(Pi),SU=et(oa),rs=et(Ni),EU=et(la),xU=et(ca),_U=et(Jp),AU=et(Zp),$U=qr(Ps,{isRepeating:!0,
variant:"masterDetail"}),RU=qr(Ps,{isRepeating:!0,isRecord:!0,variant:"masterDetail"}),Hb=et(vr,{isRepeating:!0},{value:rs(),
expanded:rs(),dragAndDropState:rs(),isDrawerClosed:rs(),leftPanelWidth:rs()});var Ic=(e,t=".")=>{let r=e.lastIndexOf(t),n=r===-1?"":e.slice(0,r),a=r===-1?e:e.slice(r+1);return[n,a]},S$=(e,t=".")=>{let r=e.
indexOf(t),n=r===-1?e:e.slice(0,r),a=r===-1?"":e.slice(r+1);return[n,a]},yr=(e,t=".")=>e.filter(Boolean).join(t),E$=e=>Eu(
e,/(?=[A-Z])/).map(t=>Cu(t)),Vb=e=>E$(e).join(" ");var x$=e=>{switch(e){case Rs:case Is:case Os:case Cs:case Ns:case Pi:case Jp:return!0;default:return!1}},_$=e=>{switch(e){case Ec:case Ci:case vs:case vr:case xc:case $s:case _c:case Ps:
return!0;default:return!1}},zb=e=>{let t=[];return t.push(e),t.push(...Ms(e).flatMap(zb)),t},Ms=e=>e.children||[],A$=(e,t)=>Yb(
e).filter(r=>r.name===t),$$=e=>{let t=new Map,r=(n,a)=>{t.set(n,a);for(let i of Ms(n))r(i,n)};return r(e,null),t},Yb=e=>Kb(
e)?[e]:e.isOwnScope||e.isRepeating?[e]:[e,...Ms(e).flatMap(Yb)],af=(e,t,r)=>{let n=e[r.name];if(!n||n.length===1)return r.
name;let a=t.get(r);if(a===null)return r.name;if(a===void 0)throw new Error(`Node with name ${r.name} is not in this tre\
e`);return`${af(e,t,a)}$${r.name}`},fc=e=>_$(e.type),R$=e=>e.type==="form"||!!e.submitObjectType,Kb=e=>!fc(e),Oc=e=>!!(e.
isRepeating||e.isOwnScope),st=(e,t)=>t,Cc=(e,t,r)=>r,I$=(e,t,r)=>r,O$=(e,t,r,n)=>n,C$=(e,t,r)=>r,Gb=(e,t)=>t,N$=(e,t,r)=>r,
Jb=(e,t,r)=>r,P$=(e,t)=>t,Ua=e=>e,Di=V(Ua,zb),OU=V(Ua,wn("compute")),D$=V(Ua,wn("name")),Nc=V(Di,e=>Sn(e,wn("name"))),of=V(
Ua,$$),Zb=V(Di,Nc,of,(e,t,r)=>Ht(e,n=>af(t,r,n))),sf=V(of,Gb,(e,t)=>{var r;return(r=e.get(t))!=null?r:void 0}),fn=V(Nc,of,
Gb,(e,t,r)=>af(e,t,r)),hc=V(Nc,Zb,st,(e,t,r)=>{let n=t[r];return n?[n]:e[r]||[]}),Ai=V(Ua,Nc,Zb,st,(e,t,r)=>r,(e,t,r,n,a)=>{
let i=r[n];if(i)return R(i);let o=t[n];if(!o){let[,s]=S$(n,"$");return s?Ai(e,s,a):lc(`Node with id ${n} not found`)}if(o.
length===1)return R(o[0]);if(!a){let s=Ms(e).find(c=>c.name===n);if(s)return R(s);let l=A$(e,n);return l.length===1?R(l[0]):
lc({matches:o.map(c=>fn(e,c))})}return Ai(a,n)}),CU=V(Ai,Ke),NU=V(D$,Vb),Fa=(e,t,r)=>V(Ua,n=>{let a=n[t];return a===void 0&&
r!==void 0&&(a=v_(r,n)),n$(a,e,t)}),M$=Fa(qb.string,"nounLabel","Item"),j$=e=>{let{value:t,isFormula:r}=M$(e);return`${r?
t:`'${t}'`} + ' ' + ($index + 1)`},L$=V(Ua,j$),PU=Fa(Ce,"multiline"),DU=V(Di,(e,t)=>t,(e,t)=>{let r=e.flatMap(n=>{var a;
return Oi.is(n.data)&&n.data.source===t?(a=n.data.dataType)!=null?a:[]:[]});return ya(r)}),MU=V(Di,e=>{var t;let r=[],n=new Set;
for(let a of e){if(!Oi.is(a.data)||a.data.source!=="callable")continue;let i=a.data.dataType,o=a.data.callable;if(!i||!o?.
functionName)continue;let s=`${i}::${o.functionName}::${(t=o.args)!=null?t:""}`;n.has(s)||(n.add(s),r.push({typeName:i,functionName:o.
functionName,...o.args?{args:o.args}:{}}))}return r}),U$=e=>{if(e.type===vr){let r=e.nodeTypes;return r&&typeof r=="obje\
ct"?Object.keys(r):[]}let t=Oi.is(e.data)?e.data.dataType:void 0;return t?[t]:[]},F$=V(Di,(e,t)=>t,(e,t)=>{var r,n;let a=new Map;
for(let o of e)if(Oi.is(o.data)&&o.data.source===t){let s=(r=o.data.scope)!=null?r:"global";for(let l of U$(o)){let c=(n=
a.get(l))!=null?n:new Set;s==="all"?(c.add("global"),c.add("user")):c.add(s),a.set(l,c)}}let i=[];for(let[o,s]of a)for(let l of s)
i.push({typeName:o,scope:l});return i}),B$=e=>e==="on"||e==="off"||e==="verify",W$=()=>{var e,t;if(typeof process>"u")return"\
on";let r=(e=process.env)==null?void 0:e.RENDER_MEMO;return B$(r)?r:((t=process.env)==null?void 0:t.JEST_WORKER_ID)!==void 0?
"verify":"on"},Tp=W$();var H$=[],q$=[],js=e=>{var t;return(t=e.instance)!=null?t:l$},Ls=e=>{var t,r;return(r=(t=e.instance)==null?void 0:t.data)!=
null?r:H$},Us=e=>{var t,r;return(r=(t=e.instance)==null?void 0:t.lengths)!=null?r:q$},V$=e=>{let t={};for(let r of e)t[r.
pointer]=r;return t},Xb=()=>{let e=new WeakMap,t,r={};return n=>{if(n===t)return r;let a=e.get(n);return a||(a=V$(n),e.set(
n,a)),t=n,r=a,a}},lf=Xb(),cf=Xb(),Qe={DATA:1,LENGTH:2,CTX:3,DATA_ALL:4,LENGTH_ALL:5,CTX_ALL:6,REPO:7,CURSOR_ARGS:8,INSTANCE:9,
VOLATILE:10,CHILD:11},Na=Object.freeze([]),z$=Object.freeze([Qe.VOLATILE,void 0,void 0]),aa=[],Mi=0,mn=(e,t,r)=>{Mi>0&&aa.
push(e,t,r)},Ts=()=>{Mi>0&&aa.push(Qe.VOLATILE,void 0,void 0)},nc=0,ac=0,kp=0,Y$=()=>{nc+=1,Ts()},K$=e=>e.cycleEpoch===0||
ac>0&&e.cycleEpoch===kp,G$=()=>(Mi+=1,aa.length),J$=e=>{if(Mi-=1,aa.length===e)return Na;let t=aa.slice(e);return aa.length=
e,t},Z$=e=>{Mi-=1,aa.length=e,Ts()},Sp=e=>{ac===0&&(kp+=1);let t=kp,r=nc;ac+=1;try{if(Tp==="off")return{result:e(),deps:z$,
seen:0,cycleEpoch:nc===r?0:t};let n=G$(),a;try{a=e()}catch(i){throw Z$(n),i}return{result:a,deps:J$(n),seen:0,cycleEpoch:nc===
r?0:t}}finally{ac-=1}},X$=e=>{Mi>0&&e.deps!==Na&&aa.push(Qe.CHILD,void 0,e)},Q$={volatile:!0,data:Na,lengths:Na,ctx:Na,whole:Na},
Ep=new Map,xp=new Map,_p=new Map,hs=new Map,Ap=0,ep=(e,t,r)=>e.has(t)?Object.is(e.get(t),r):(e.set(t,r),!0),Qb=e=>{for(let t=0;t<
e.length;t+=3){let r=e[t],n=e[t+2];switch(r){case Qe.CHILD:{let a=n;if(a.seen===Ap)break;if(a.seen=Ap,!Qb(a.deps))return!1;
break}case Qe.DATA:if(!ep(Ep,e[t+1],n))return!1;break;case Qe.LENGTH:if(!ep(xp,e[t+1],n))return!1;break;case Qe.CTX:if(!ep(
_p,e[t+1],n))return!1;break;case Qe.VOLATILE:return!1;default:if(hs.has(r)&&hs.get(r)!==n)return!1;hs.set(r,n)}}return!0},
Jl=e=>{if(e.size===0)return Na;let t=[];for(let[r,n]of e)t.push(r,n);return t},eR=e=>{Ap+=1;try{return Qb(e)?{volatile:!1,
data:Jl(Ep),lengths:Jl(xp),ctx:Jl(_p),whole:Jl(hs)}:Q$}finally{Ep.clear(),xp.clear(),_p.clear(),hs.clear()}},tR=(e,t,r)=>{
var n;switch(e){case Qe.DATA_ALL:return Ls(r)===t;case Qe.LENGTH_ALL:return Us(r)===t;case Qe.CTX_ALL:return r.context===
t;case Qe.REPO:return r.repo===t;case Qe.CURSOR_ARGS:return((n=r.instance)==null?void 0:n.cursorArgs)===t;case Qe.INSTANCE:
return r.instance===t;default:return!1}},rR=(e,t)=>{if(e.volatile)return!1;let{data:r,lengths:n,ctx:a,whole:i}=e;for(let o=0;o<
i.length;o+=2)if(!tR(i[o],i[o+1],t))return!1;if(r.length>0){let o=lf(Ls(t));for(let s=0;s<r.length;s+=2)if(o[r[s]]!==r[s+
1])return!1}if(n.length>0){let o=cf(Us(t));for(let s=0;s<n.length;s+=2)if(o[n[s]]!==n[s+1])return!1}if(a.length>0){let o=t.
context;for(let s=0;s<a.length;s+=2)if(!Object.is(o?.[a[s]],a[s+1]))return!1}return!0},nR=(e,t)=>{if(e.def!==t.def)return!1;
let r=e.instance,n=t.instance;return r===n?!0:r?.cursor===n?.cursor&&r?.navStack===n?.navStack&&r?.navStackArgs===n?.navStackArgs},
iv=e=>typeof e=="object"&&e!==null,e0=(e,t)=>{if(Object.is(e,t)||typeof e=="function"&&typeof t=="function")return!0;if(!iv(
e)||!iv(t))return!1;if(e instanceof Error||t instanceof Error)return e instanceof Error&&t instanceof Error&&e.message===
t.message;if(Array.isArray(e)!==Array.isArray(t))return!1;let r=Object.keys(e);if(r.length!==Object.keys(t).length)return!1;
for(let n of r)if(!(n in t)||!e0(e[n],t[n]))return!1;return!0},aR=class extends Error{constructor(e){super(`Render memo \
returned a stale result at "${e}": a selector read state the recorder did not see. Read state through the accessors in b\
asicSelectors.ts, or mark the evaluation volatile (#3038).`),this.name="RenderMemoMismatch"}},Zl=(e,t)=>{let r=Sp(()=>t(
e));return{state:e,result:r.result,reads:eR(r.deps)}},iR=(e,t,r,n="")=>{if(!e)return Zl(t,r);if(e.state===t)return e;if(Tp===
"off"||!nR(e.state,t)||!rR(e.reads,t))return Zl(t,r);if(Tp==="verify"){let a=Zl(t,r);if(!e0(e.result,a.result))throw new aR(
n)}return e.state=t,e},t0=[],K=e=>e;var r0=e=>(mn(Qe.INSTANCE,void 0,e.instance),js(e));var Ct=(e,t)=>{var r;let n=(r=e.context)==null?void 0:r[t];return mn(Qe.CTX,t,n),n},ji=e=>e.def,Br=e=>{let t=Ls(e);return mn(
Qe.DATA_ALL,void 0,t),t},uf=e=>{var t;return(t=js(e).navStack)!=null?t:t0},Wr=e=>{let t=Us(e);return mn(Qe.LENGTH_ALL,void 0,
t),t},n0=e=>{let t=Ls(e);return mn(Qe.DATA_ALL,void 0,t),lf(t)},df=e=>{let t=Us(e);return mn(Qe.LENGTH_ALL,void 0,t),cf(
t)},oR=(e,t)=>{let r=lf(Ls(e))[t];return mn(Qe.DATA,t,r),r},sR=(e,t)=>{let r=cf(Us(e))[t];return mn(Qe.LENGTH,t,r),r},pf=e=>js(
e).cursor||"",ff=e=>{let t=js(e).cursorArgs;return mn(Qe.CURSOR_ARGS,void 0,t),t},a0=e=>{var t;return(t=js(e).navStackArgs)!=
null?t:t0},lR={objects:[]},ic=e=>(mn(Qe.REPO,void 0,e.repo),e.repo),cR=e=>{var t;return(t=ic(e))!=null?t:lR},ov=e=>{let t=Wl(
(...a)=>Sp(()=>e(...a))),r=new WeakMap;return Object.assign((...a)=>{var i;let o=t(...a),s=(i=r.get(o))!=null?i:o;return K$(
s)||(s=Sp(()=>e(...a)),r.set(o,s)),X$(s),s.result},{clearCache:t.clearCache,resultsCount:t.resultsCount,resetResultsCount:t.
resetResultsCount})},x=Ud({memoize:ov,argsMemoize:ov}),i0="@@orgicore/INIT_APP",o0="@@orgicore/INIT_APP_INSTANCE",s0="@@\
orgicore/UPDATE_DEF",l0="@@orgicore/UPDATE_CONTEXT_DATA",c0="@@orgicore/UPDATE_REPO",hf="@@orgicore/UPDATE_VALUE",mf="@@\
orgicore/CLEAR_VALUE",gf="@@orgicore/INSERT_SLOT",yf="@@orgicore/SWAP_SLOT",vf="@@orgicore/MOVE_SLOT",u0="@@orgicore/SET\
_CURSOR",bf="@@orgicore/PUSH_CURSOR",d0="@@orgicore/POP_CURSOR",wf="@@orgicore/MOVE_NODE",Tf="@@orgicore/REMOVE_NODE",kf="\
@@orgicore/CLEAR_SUBTREE",p0="@@orgicore/BULK_ACTION",Sf="@@orgicore/LOAD_MORE",Pc="@@orgicore/SET_PAGE",uR=(e,t)=>({type:i0,
payload:{appDef:e,appInstance:t}}),dR=e=>({type:o0,payload:{appInstance:e}}),pR=e=>({type:s0,payload:{appDef:e}}),fR=e=>({
type:l0,payload:{data:e}}),hR=e=>({type:c0,payload:{repo:e}}),f0=(e,t)=>({type:hf,payload:{pointerKey:e,value:t}}),h0=e=>({
type:mf,payload:{pointerKey:e}}),m0=(e,t)=>({type:gf,payload:{pointerKey:e,index:t}}),mR=(e,t,r)=>({type:yf,payload:{pointerKey:e,
fromIndex:t,toIndex:r}}),gR=(e,t)=>({type:vf,payload:{pointerKey:e,toIndex:t}}),g0=(e,t)=>({type:u0,payload:{pointerKey:e,
args:t}}),yR=(e,t)=>({type:bf,payload:{pointerKey:e,args:t}}),vR=()=>({type:d0}),bR=(e,t,r)=>({type:wf,payload:{pointerKey:e,
toPointerKey:t,target:r}}),y0=e=>({type:Tf,payload:{pointerKey:e}}),v0=e=>({type:kf,payload:{pointerKey:e}}),wR=e=>({type:p0,
payload:{actions:e}}),TR=e=>({type:Sf,payload:{pointerKey:e}}),kR=(e,t)=>({type:Pc,payload:{pointerKey:e,page:t}}),sv={insertSlot:m0,
removeNode:y0,updateValue:f0,clearValue:h0,clearSubtree:v0,setCursor:g0},lv={initApp:uR,initAppInstance:dR,updateDef:pR,
updateContextData:fR,updateRepo:hR,updateValue:f0,clearValue:h0,clearSubtree:v0,insertSlot:m0,removeNode:y0,swapSlot:mR,
moveSlot:gR,setCursor:g0,pushCursor:yR,popCursor:vR,moveNode:bR,bulkAction:wR,loadMore:TR,setPage:kR},SR=e=>{let t={};for(let r in lv){
let n=lv[r];t[r]=(...a)=>e(n(...a))}return t},b0=e=>{let{parent:t}=e;return[...t?b0(t):[],e]},w0=e=>{let t=e.match(/^([\w\s()$]+)(?:\[(\d+)\])?$/);
if(!t)throw new Error(`part "${e}" invalid syntax`);let[,r,n]=t;return{nodeId:r,index:n!==void 0?Number(n):0}},Fs=e=>yr(
Ef(e).map(T0)),ER=e=>{let{scope:t,node:r,isIteration:n}=e,a=Fs(t);return n?a:yr([a,fn(t.node,r)])},Bs=e=>{let{parent:t,node:r}=e;
if(!t)return"";let n=fn(t.node,r);return yr([Fs(t),n])},T0=e=>{let{parent:t,node:r,index:n}=e,a=t?fn(t.node,r):"";return Oc(
r)?`${a}[${n}]`:a},k0=e=>({node:e,index:0,key:""}),cv=e=>e.parent===void 0,Ef=e=>{let{parent:t}=e;return[...t?Ef(t):[],e]},
S0=(e,t)=>e.parent===t.parent&&e.node===t.node,xR=(e,t)=>{let r=t.find(n=>S0(e,n));return r?r.index:-1},_R=(e,t,r)=>{let n=t.
map(a=>S0(e,a)?{...a,index:r}:a);return yr(n.map(T0))},LU=wn("key"),AR=(e,t)=>{let{parent:r,node:n,key:a}=e,i=hc(n,t);if(i.
length)return n===i[0]?{key:yr([r?.key,t]),isDeclared:!0}:{key:yr([a,t]),isDeclared:!0};if(t.includes("$")){let o=t.slice(
t.lastIndexOf("$")+1);if(hc(n,o).length)return{key:yr([a,t]),isDeclared:!0}}return{key:yr([a,t]),isDeclared:!1}},tp=(e,t,r)=>{
let n=$R(e,t,r);return n?fn(e,n):r},$R=(e,t,r)=>{let n=hc(e,r);if(n.length!==0)return n.length===1?n[0]:E0(e,t,r)},E0=(e,t,r)=>{
let n=hc(t,r);if(n.length)return n[0];let a=sf(e,t);if(a)return E0(e,a,r)},RR=(e,t)=>{if(t==="")return R(k0(e));let[r,n]=Ic(
t),{nodeId:a,index:i}=w0(n),o=ks({def:e},r);if(P(o))return o;let s=o.right,l=Ai(e,a,s.node);if(P(l))return l;let c=l.right,
u={parent:s,node:c,index:i,key:t},d=Fs(u);if(d!==t){let f=ks({def:e},d);return P(f)?R(u):f}return R(u)},IR=(e,t)=>{if(t===
"")return R({scope:k0(e),container:e});let[r,n]=Ic(t),a=x0({def:e},r);if(P(a))return a;let{nodeId:i,index:o}=w0(n),s=Ai(
e,i,a.right.container);if(P(s))return s;let l=s.right;if(!Oc(l))return R({scope:a.right.scope,container:l});let c={parent:a.
right.scope,node:l,index:o,key:""},u=Fs(c),d=ks({def:e},u);return R({scope:!P(d)&&d.right.node===l?d.right:{...c,key:u},
container:l})},OR=(e,t)=>{let[r,n]=Ic(t),a=n.endsWith("]"),i,o;if(a){let c=ks({def:e},t);if(P(c))return c;i=c.right,o=i.
node}else{let c=x0({def:e},r);if(P(c))return c;let u=Ai(e,n,c.right.container);if(P(u))return u;i=c.right.scope,o=u.right}
let s={scope:i,node:o,isIteration:a,key:t},l=ER(s);if(l!==t){let c=Rr({def:e},l);return P(c)||c.right.node!==o?R(s):c}return R(
s)},ks=x(ji,st,RR),x0=x(ji,st,IR),Fn=x(ks,e=>{if(P(e))throw new Error(`Invalid scope key: ${e.left}`);return e.right}),Rr=x(
ji,st,OR),q=x(Rr,e=>{if(P(e))throw new Error(`Invalid pointer key: ${e.left}`);return e.right}),xf=x(ji,Cc,(e,t)=>q({def:e},
t)),CR=x(q,wn("node")),_f=x(K,()=>"",q),Af=x(Fn,b0),sa=x(K,Fn,Cc,(e,t,r)=>xR(t,Af(e,r))),NR=x(K,Fn,Cc,O$,(e,t,r,n)=>{let a=Af(
e,r);return _R(t,a,n)}),oc=x(Fn,Cc,AR),ss=(e,t,r)=>{let n=Rr(e,t);if(P(n))return;let a=n.right.scope;for(;a;){let{key:i,
isDeclared:o}=oc(e,a.key,r);if(o)return P(Rr(e,i))?void 0:i;a=a.parent}},PR=e=>e.includes("[")||e.includes("."),DR=(e,t)=>{
try{let r=Rr(e,t);return P(r)?void 0:r.right.key}catch{return}},MR=(e,t,r)=>{if(typeof r!="object"||r===null||Array.isArray(
r))throw new Error("setValues: expected an object of {fieldName: value}, e.g. setValues({a: b, b: a})");return Object.entries(
r).map(([n,a])=>{let i=PR(n),o=i?DR(e,n):ss(e,t,n);if(o===void 0)throw new Error(i?`setValues: "${n}" is not a pointer k\
ey in this app \u2014 a key with [ or . is read from the app root, like setAppValue (e.g. 'rows[0].qty')`:`setValues: no\
 field named "${n}" is in scope here \u2014 a name must be declared on this node's scope or an enclosing one, like a formula \
read`);return a===void 0?sv.clearValue(o):sv.updateValue(o,a)})};var Li=(e,t)=>{let r=(0,A0.createContext)(t);return[r.Provider,()=>{let i=(0,_0.useContext)(r);if(i===void 0){if(t)return t;
throw new Error(`${e}Context not found`)}return i},r]},$0=(e,t)=>{let r=e.length,n=t.length;if(r===0)return n;if(n===0)return r;
let a=[];for(let i=0;i<=r;i++)a[i]=[i];for(let i=0;i<=n;i++)a[0][i]=i;for(let i=1;i<=r;i++)for(let o=1;o<=n;o++){let s=e[i-
1]===t[o-1]?0:1;a[i][o]=Math.min(a[i-1][o]+1,a[i][o-1]+1,a[i-1][o-1]+s)}return a[r][n]},uv=e=>e.toLowerCase().trim().replace(
/^the\s+/i,"").replace(/\s+/g," "),jR=(e,t,r={})=>{if(e.length===0)return"none";let{correctThreshold:n=1,closeThreshold:a=3}=r,
i=uv(e),o=uv(t);if(i===o)return"correct";if(i.length===0)return"wrong";let s=$0(i,o),l=Math.max(1,Math.floor(o.length/10)),
c=n*l,u=a*l;return s<=c?"correct":s<=u?"close":"wrong"};var bi=class{constructor(e){this.html=e}toString(){return this.html}toJSON(){return this.html}},mc=e=>e instanceof bi,gc=e=>e.
replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),LR=e=>e instanceof
ze.PlainDate,UR=e=>e instanceof ze.ZonedDateTime,FR=e=>e instanceof ze.Instant,ft=e=>R0.string.is(e)?e:mc(e)?e.html:LR(e)?
e.toString():UR(e)?e.toPlainDate().toString():FR(e)?e.toZonedDateTimeISO("UTC").toPlainDate().toString():Array.isArray(e)?
e.join(""):e===void 0?"":String(e),Dc=(e,t,r="no context")=>Ee(e)?O0(e.right,t,r):e,O0=(e,t,r="no context")=>t.is(e)?R(e):
lc(`Type mismatch: ${JSON.stringify(e)} is not a ${t.name} (${r})`),BR=(e,t,r="no context")=>{if(!Ee(e))return e;let n=e.
right;if(t.is(n))return R(n);let a=t;return a===I0.string||a===F&&n!==void 0?R(ft(n)):lc(`Type mismatch: ${JSON.stringify(
n)} is not a ${t.name} (${r})`)},WR=e=>{let t={},r=[];for(let n in e){let a=e[n];P(a)?r.push(a.left):t[n]=a.right}return r.
length?{left:r}:{right:t}};var we=e=>{let t=WR(e);if(P(t))throw new Error(t.left.join(`
`));return t.right};var[FU,BU]=Li("persistence"),[WU,HU]=Li("PersistenceKey","");var HR=e=>{let t=e;return()=>(t=t*1103515245+12345&2147483647,t/2147483647)},yc="0123456789abcdefghijklmnopqrstuvwxyzABC\
DEFGHIJKLMNOPQRSTUVWXYZ",qR=248,VR=()=>{let e=globalThis.crypto;if(!e?.getRandomValues)return Math.floor(Math.random()*yc.
length);let t=new Uint8Array(1);for(;;){e.getRandomValues(t);let r=t[0];if(r<qR)return r%yc.length}},zR=(e={})=>{let{length:t=8,
seed:r}=e;if(t<=0)throw new Error("Length must be greater than 0");let n=r!==void 0?(()=>{let i=HR(r);return()=>Math.floor(
i()*yc.length)})():VR,a="";for(let i=0;i<t;i++)a+=yc[n()];return a},YR=(e,{maxEntries:t,maxChars:r})=>{let n=new Map,a=0,
i=()=>{let s=n.keys().next();s.done||(n.delete(s.value),a-=s.value.length)};return Object.assign(s=>{let l=n.get(s);if(l!==
void 0||n.has(s))return l;let c=e(s);if(s.length>r)return c;for(;n.size>0&&(n.size>=t||a+s.length>r);)i();return n.set(s,
c),a+=s.length,c},{size:()=>n.size,chars:()=>a})},KR="23456789TJQKA",GR="shdc",JR=/^card_[shdc][2-9TJQKA]$/,ZR=["high ca\
rd","pair","two pair","three of a kind","straight","flush","full house","four of a kind","straight flush"],XR=e=>{if(typeof e!=
"string"||!JR.test(e))throw new Error(`handRank: bad card id ${JSON.stringify(e)} \u2014 expected card_{s|h|d|c}{2-9|T|J|Q|K|\
A}`);return{id:e,suit:GR.indexOf(e[5]),rank:KR.indexOf(e[6])+2}},ls={2:"two",3:"three",4:"four",5:"five",6:"six",7:"seve\
n",8:"eight",9:"nine",10:"ten",11:"jack",12:"queen",13:"king",14:"ace"},Oa=e=>e===6?"sixes":`${ls[e]}s`,dv=(e,t)=>{var r;
let n=e;for(let a=0;a<5;a++)n=n*15+((r=t[a])!=null?r:0);return n},pv=e=>{var t;let r=[...e].sort((f,h)=>h.rank-f.rank),n=new Map;
for(let f of r)n.set(f.rank,((t=n.get(f.rank))!=null?t:0)+1);let a=[...n.entries()].sort((f,h)=>h[1]-f[1]||h[0]-f[0]),i=e.
every(f=>f.suit===e[0].suit),o=a.map(([f])=>f),s=0;o.length===5&&(o[0]-o[4]===4?s=o[0]:o.join(",")==="14,5,4,3,2"&&(s=5));
let l=()=>a.flatMap(([f])=>r.filter(h=>h.rank===f));if(s>0){let f=s===5?[...r.slice(1),r[0]]:r,h=i?8:4;return{category:h,
rank:dv(h,[s]),tiebreak:[s],ordered:f}}let c=a.map(([,f])=>f).join(""),u;c==="41"?u=7:c==="32"?u=6:i?u=5:c==="311"?u=3:c===
"221"?u=2:c==="2111"?u=1:u=0;let d=o;return{category:u,rank:dv(u,d),tiebreak:d,ordered:l()}},QR=e=>{let t=e.tiebreak;switch(e.
category){case 8:return t[0]===14?"royal flush":`straight flush, ${ls[t[0]]} high`;case 7:return`four of a kind, ${Oa(t[0])}`;case 6:
return`full house, ${Oa(t[0])} over ${Oa(t[1])}`;case 5:return`flush, ${ls[t[0]]} high`;case 4:return`straight, ${ls[t[0]]}\
 high`;case 3:return`three of a kind, ${Oa(t[0])}`;case 2:return`two pair, ${Oa(t[0])} and ${Oa(t[1])}`;case 1:return`pa\
ir of ${Oa(t[0])}`;default:return`${ls[t[0]]}-high`}},eI=e=>{let t=e.length;if(t===5)return[e];if(t===6)return e.map((n,a)=>e.
filter((i,o)=>o!==a));let r=[];for(let n=0;n<t;n++)for(let a=n+1;a<t;a++)r.push(e.filter((i,o)=>o!==n&&o!==a));return r},
tI=e=>{if(!Array.isArray(e)||e.length<5||e.length>7){let i=Array.isArray(e)?`${e.length} cards`:typeof e;throw new Error(
`handRank: expected an array of 5\u20137 card ids, got ${i}`)}let t=e.map(XR),r=new Set;for(let i of t){if(r.has(i.id))throw new Error(
`handRank: duplicate card id ${i.id}`);r.add(i.id)}let n;for(let i of eI(t)){let o=pv(i);(!n||o.rank>n.rank)&&(n=o)}let a=n??
pv(t.slice(0,5));return{category:a.category,categoryName:ZR[a.category],rank:a.rank,best:a.ordered.map(i=>i.id),label:QR(
a)}},$f={map:["it","i"],filter:["it","i"],forEach:["it","i","arr"],reduce:["acc","it","i"],times:["i"],every:["it","i"],
some:["it","i"],find:["it","i"],findIndex:["it","i"],count:["it","i"],groupBy:["it","i"],sumBy:["it","i"]},rI=e=>e.params?
e.params.filter($r).map(t=>t.name):null,Rf="var(--og-accent, currentColor)",N0="var(--og-border, rgba(127,127,127,.25))",
nI="var(--og-text, currentColor)",aI=e=>e!=null&&typeof e=="object"&&!Array.isArray(e),If=e=>aI(e)?e:{},Ss=e=>{if(typeof e==
"number")return Number.isFinite(e)?e:void 0;if(typeof e=="string"&&e.trim()!==""){let t=Number(e);return Number.isFinite(
t)?t:void 0}},Pa=(e,t)=>{let r=Ss(e);return r!=null&&r>0?r:t},P0=(e,t)=>{let r=Ss(e),n=t===void 0?1:Ss(t);return r==null||
n==null||n<=0?0:Math.min(1,Math.max(0,r/n))},iI=/[;{}<>"'\\]|url\(|expression\(/i,$p=e=>{if(typeof e!="string")return;let t=e.
trim();return t!==""&&t.length<=100&&!iI.test(t)?t:void 0},Es=(e,t)=>{var r;return(r=$p(e))!=null?r:t},oI=(e,t)=>{var r,
n;return(n=(r=$p(e))!=null?r:$p(t))!=null?n:""},Si=e=>Math.round(e*100)/100,D0=e=>`role="progressbar" aria-valuemin="0" \
aria-valuemax="100" aria-valuenow="${e}"`,sI=(e,t)=>{let r=If(t),n=Math.round(P0(e,r.max)*100),a=Pa(r.height,8),i=Pa(r.radius,
a/2),o=Es(r.color,Rf),s=Es(r.track,N0);return`<div ${D0(n)} style="height:${a}px;border-radius:${i}px;background:${s};ov\
erflow:hidden;"><div style="width:${n}%;height:100%;background:${o};"></div></div>`},lI=(e,t)=>{let r=If(t),n=P0(e,r.max),
a=Math.round(n*100),i=Pa(r.size,64),o=Math.min(Pa(r.stroke,8),i/2),s=Es(r.color,Rf),l=Es(r.track,N0),c=r.caption==null?`${a}\
%`:gc(String(r.caption)),u=i/2,d=Si((i-o)/2),f=Si(2*Math.PI*d),h=(b,T="")=>`<circle cx="${u}" cy="${u}" r="${d}"${T} sty\
le="fill:none;stroke-width:${o};${b}"/>`,v=n>0?h(`stroke:${s};stroke-linecap:round;stroke-dasharray:${Si(n*f)} ${f};`,` \
transform="rotate(-90 ${u} ${u})"`):"";return`<svg ${D0(a)} width="${i}" height="${i}" viewBox="0 0 ${i} ${i}" style="di\
splay:block;">`+h(`stroke:${l};`)+v+`<text x="${u}" y="${u}" text-anchor="middle" dominant-baseline="central" style="fil\
l:${nI};font-size:${Si(i*.24)}px;font-weight:600;">${c}</text></svg>`},cI=(e,t)=>{if(!Array.isArray(e))return"";let r=e.
flatMap(v=>{let b=Ss(v);return b==null?[]:[b]});if(r.length<2)return"";let n=If(t),a=Ss(n.width),i=Pa(n.width,120),o=Pa(
n.height,32),s=Pa(n.strokeWidth,2),l=Es(n.color,Rf),c=Math.min(...r),u=Math.max(...r)-c,d=s/2,f=r.map((v,b)=>{let T=Si(b*
i/(r.length-1)),k=u===0?o/2:Si(d+(1-(v-c)/u)*(o-2*d));return`${T},${k}`}).join(" ");return`<svg role="img" aria-label="${`\
trend: ${r[0]} to ${r[r.length-1]}`}" width="${a!=null&&a>0?i:"100%"}" height="${o}" viewBox="0 0 ${i} ${o}" preserveAsp\
ectRatio="none" style="display:block;overflow:visible;"><polyline points="${f}" vector-effect="non-scaling-stroke" style\
="fill:none;stroke:${l};stroke-width:${s};stroke-linejoin:round;stroke-linecap:round;"/></svg>`},uI=e=>{var t,r,n;try{return R(
r$(e))}catch(a){let i=a,o=(t=i.message)!=null?t:"Parse error",s=(r=i.description)!=null?r:o,l=(n=i.index)!=null?n:-1;return Pe(
{message:o,description:s,source:e,index:l})}},Mc=YR(uI,{maxEntries:1e4,maxChars:4e6}),Of=e=>Fr(e)&&"__orgFunction"in e&&
e.__orgFunction===!0,dI=Object.prototype.hasOwnProperty,pI=Object.prototype,fI=Object.getPrototypeOf,We=Array.isArray,Fr=e=>{
if(typeof e!="object"||e===null)return!1;let t=fI(e);return t===null||t===pI},sc=new Set,fv=new Map,hI=e=>{let t=fv.get(
e);if(t===void 0){let r=typeof e=="string"&&e.startsWith("@")?e.slice(1).trim():String(e??"");t={formula:r,parsed:Mc(r)},
typeof e=="string"&&fv.set(e,t)}return t},hv=new Map,mI=e=>{if(typeof e!="string")return Ky(e);let t=hv.get(e);return t===
void 0&&(t=Ky(e),hv.set(e,t)),t},gI=()=>({map:new Map,ids:new WeakMap,next:{n:0}}),mv=(e,t)=>{if(t===null)return"null";let r=typeof t;
if(r==="object"||r==="function"){let n=e.ids.get(t);return n===void 0&&(n=e.next.n++,e.ids.set(t,n)),"#"+n}return r+":"+
String(t)},M0=e=>{e?.map.clear()},xs=e=>Fr(e)&&"__closure"in e&&e.__closure===!0,j0=(e,t)=>{var r;return{__closure:!0,params:(r=
rI(e))!=null?r:[],body:e.body,ctx:t}},rp=new Set,_s=(e,t)=>{if(rp.has(e))return R(void 0);let r={};for(let n=0;n<e.params.
length;n++)r[e.params[n]]=t[n];rp.add(e);try{return ue(e.body,jc(e.ctx,r),pn)}finally{rp.delete(e)}},L0=(e,t,r,n)=>{if(sc.
has(e.key))return R(void 0);let a=mI(e.parameters),i={};for(let u=0;u<a.length;u++)i[a[u]]=t[u];let{formula:o,parsed:s}=hI(
e.compute);if(P(s))return Pe(bt(`Error in function body: ${o}`,n));let l=e.memoSafe===!0?r.memo:void 0,c;if(l){let u=r.dc(
"$data",pn);c=e.key+"|"+mv(l,u)+"|"+t.map(f=>mv(l,f)).join(",");let d=l.map.get(c);if(d!==void 0)return d}sc.add(e.key);
try{let u=jc(r,i);u.letBound=void 0;let d=ue(s.right,u,pn);return l&&c!==void 0&&l.map.set(c,d),d}finally{sc.delete(e.key)}},
np=(e,t,r)=>{let n=[];for(let a of e){let i=ue(a,t,r);if(P(i))return i;n.push(i.right)}return R(n)},bt=(e,t)=>({message:e,
failingExpression:t}),yI=e=>{if($r(e))return e.name;if(ws(e)){let t=e.property;if($r(t))return t.name}return"function"},
U0=(e,t,r,n)=>{var a;let i=e;if(M0(r.memo),$r(e))return(a=r.letBound)!=null&&a.has(e.name)?Pe(bt(`Cannot reassign let bi\
nding '${e.name}'`,i)):r.setter?(r.setter(e.name,t),R(void 0)):Pe(bt("Cannot assign: no mutable context available",i));if(ws(
e)){let o=ue(e.object,r,n);if(P(o))return o;let s=o.right;if(s==null||typeof s!="object"&&typeof s!="function")if($r(e.object)){
if(!r.setter)return Pe(bt("Cannot auto-create object: no mutable context available",i));s={},r.setter(e.object.name,s)}else
return Pe(bt("Cannot assign property of non-object",i));let l=Rp(e,r.dc);if(P(l))return l;let c=l.right.property;return s[c]=
t,R(void 0)}return Pe(bt("Invalid assignment target: must be identifier or property access",i))},ue=(e,t,r=pn)=>{var n,a,
i;let o=e;if(pc(e))return R(e.value);if(_i(e)){if(e.operator==="->")return Pe(bt("`->` is only valid inside a `match { }\
` block (as `condition -> expression`)",e));if(e.operator===";"){let c=ue(e.left,t,r);return P(c)?c:ue(e.right,t,r)}if(e.
operator==="="){let c=ue(e.right,t,r);if(P(c))return c;let u=c.right,d=U0(e.left,u,t,r);return P(d)?d:R(u)}if(e.operator===
"&&"||e.operator==="||"||e.operator==="??"){let c=ue(e.left,t,r);if(P(c))return c;let u=c.right;return(e.operator==="&&"?
!u:e.operator==="||"?!!u:u!=null)?c:ue(e.right,t,r)}let s=ue(e.left,t,r);if(P(s))return s;let l=ue(e.right,t,r);if(P(l))
return l;try{return R(NI(e.operator)(s.right,l.right))}catch(c){return Pe(bt(String(c),e))}}if(Ib(e)){let s=ue(e.argument,
t,r);if(P(s))return s;try{return R(PI(e.operator)(s.right))}catch(l){return Pe(bt(String(l),e))}}if(ef(e)){let s=ue(e.test,
t,r);return P(s)?s:s.right?ue(e.consequent,t,r):ue(e.alternate,t,r)}if(Db(e)){if((n=t.letBound)!=null&&n.has(e.id))return Pe(
bt(`Cannot redeclare let binding '${e.id}'`,e));let s=ue(e.init,t,r);return P(s)?s:e.body?ue(e.body,B0(t,e.id,s.right),r):
R(s.right)}if(QA(e)){let s,l=e.scrutinee!==void 0;if(e.scrutinee!==void 0){let c=ue(e.scrutinee,t,r);if(P(c))return c;s=
c.right}for(let c of e.arms){if($r(c.test)&&c.test.name==="_")return ue(c.consequent,t,r);let u=ue(c.test,t,r);if(P(u))return u;
if(l?Nf(s,u.right):!!u.right)return ue(c.consequent,t,r)}return R(void 0)}if($c(e)){let s={...r,memberLookupContexts:[]};
if(ws(e.callee)){let u=ue(e.callee.object,t,wi(s,!1));if(P(u))return u;let d=u.right,f=Rp(e.callee,t.dc);if(P(f))return f;
let h=f.right.property,v=ap(h,t.dc,wi(s,!0));if(gv(v))return e.arguments.length>0?v(d,e.arguments[0],t):R(void 0);if(v===
cs){if(e.arguments.length>0){let T=e.arguments.length>1?ue(e.arguments[1],t,s):R(void 0);return P(T)?T:cs(d,e.arguments[0],
t,T.right)}return R(void 0)}let b;if(d!=null){if(b=d[h],xs(b)){let T=np(e.arguments,t,s);return P(T)?T:_s(b,T.right)}if(typeof b==
"function"){let T=b.bind(d),k=[];for(let S of e.arguments){let $=ue(S,t,s);if(P($))return $;k.push($.right)}try{return R(
T(...k))}catch(S){let $=S instanceof Error?S.message:String(S);return Pe(bt(`Error invoking ${h}(): ${$}`,o))}}}if(typeof v==
"function"){let T=[d];for(let k of e.arguments){let S=ue(k,t,s);if(P(S))return S;T.push(S.right)}try{return R(v(...T))}catch(k){
let S=k instanceof Error?k.message:String(k);return Pe(bt(`Error invoking ${h}(): ${S}`,o))}}return R(void 0)}let l=ue(e.
callee,t,wi(s,!0));if(P(l))return l;let c=l.right;if(xs(c)){let u=np(e.arguments,t,s);return P(u)?u:_s(c,u.right)}if(Of(
c)){if(sc.has(c.key))return R(void 0);let u=np(e.arguments,t,s);return P(u)?u:L0(c,u.right,t,e)}if(typeof c=="function"){
if(gv(c)){let d=ue(e.arguments[0],t,s);return P(d)?d:c(d.right,e.arguments[1],t)}if(c===cs){let d=ue(e.arguments[0],t,s);
if(P(d))return d;let f=e.arguments.length>2?ue(e.arguments[2],t,s):R(void 0);return P(f)?f:cs(d.right,e.arguments[1],t,f.
right)}let u=[];for(let d of e.arguments){let f=ue(d,t,s);if(P(f))return f;u.push(f.right)}try{return R(c(...u))}catch(d){
let f=yI(e.callee),h=d instanceof Error?d.message:String(d);return Pe(bt(`Error invoking ${f}(): ${h}`,o))}}return R(void 0)}
if(Rb(e))return R(t.thisContext);if($r(e))return R(ap(e.name,t.dc,r));if(ws(e)){let{object:s}=e,l=Rp(e,t.dc);if(P(l))return l;
let c=l.right,u=ue(s,t,CI(wi(r,!1),c));if(P(u))return u;let d=u.right;if(We(d)){if(c.type==="computed"){let f=Number(c.property);
return isNaN(f)?R(void 0):R(d[f])}return R(d.map(f=>Fr(f)?f[c.property]:void 0))}if(Fr(d))return R(d[c.property]);if(Dt(
d)&&c.type!=="computed"&&c.property==="length")return R(d.length);if(d!=null&&typeof d=="object"){let f=d[c.property];return R(
typeof f=="function"?f.bind(d):f)}return R(void 0)}if(Cb(e)){let s=[],{quasis:l,expressions:c}=e;for(let u=0;u<l.length;u++){
let d=l[u],f=(i=typeof d.value=="string"?d.value:(a=d.value)==null?void 0:a.cooked)!=null?i:"";if(s.push(f),u<c.length){
let h=ue(c[u],t,r);if(P(h))return h;s.push(ft(h.right))}}return R(s.join(""))}if(XA(e)){let s=ue(e.tag,t,wi(r,!0));if(P(
s))return s;let l=s.right;if(typeof l!="function")return R(void 0);let{quasis:c,expressions:u}=e.quasi,d=c.map(v=>{var b,
T;return(T=typeof v.value=="string"?v.value:(b=v.value)==null?void 0:b.cooked)!=null?T:""}),h=[Object.assign([...d],{raw:d.
slice()})];for(let v of u){let b=ue(v,t,r);if(P(b))return b;h.push(b.right)}return R(l(...h))}if(Ob(e)){let s=[];for(let l of e.
elements)if(l===null)s.push(void 0);else if(nv(l)){let c=ue(l.argument,t,r);if(P(c))return c;let u=c.right;We(u)&&s.push(
...u)}else{let c=ue(l,t,r);if(P(c))return c;s.push(c.right)}return R(s)}if(Nb(e)){let s={},{properties:l}=e;for(let c of l){
if(nv(c)){let h=ue(c.argument,t,r);if(P(h))return h;let v=h.right;Fr(v)?Object.assign(s,v):We(v)&&v.forEach((b,T)=>{s[String(
T)]=b});continue}let u=c.key,d=!!c.computed,f;if(!d&&$r(u))f=u.name;else if(!d&&pc(u))f=String(u.value);else{let h=ue(u,
t,r);if(P(h))return h;f=String(h.right)}if(c.shorthand)s[f]=ap(f,t.dc,r);else{let h=ue(c.value,t,r);if(P(h))return h;s[f]=
h.right}}return R(s)}return Pb(e)?R(j0(e,t)):Pe(bt(`Unsupported expression: ${e.type}`,o))},Rp=(e,t)=>{let{computed:r}=e,
n=vI(e,t);return P(n)?n:R({type:r?"computed":"static",property:n.right})},vI=(e,t)=>{let{property:r,computed:n}=e;if(!n&&
$r(r))return R(r.name);let a=ue(r,{dc:t,setter:void 0});return P(a)?a:R(String(a.right))},ap=(e,t,r)=>{let n=t(e,r);if(n!==
void 0&&(!r.isCall||to(n)||Of(n)||xs(n)))return n;if(r.isCall){let a=H0.get(e);if(a)return a;if(e==="reduce")return cs}if(e in
vc&&!(!r.isCall&&F0.has(e)))return vc[e]},F0=new Set(["html","keys","values","entries","first","last","progressBar","pro\
gressRing","sparkline","pow","exp","log","sqrt"]),B0=(e,t,r)=>{var n;let a=jc(e,{[t]:r});return a.letBound=new Set([...(n=
e.letBound)!=null?n:[],t]),a},jc=(e,t)=>{let r=e.letBound;if(r){let n=Object.keys(t).filter(a=>r.has(a));if(n.length>0){
let a=new Set(r);for(let i of n)a.delete(i);r=a}}return{dc:Uc(e.dc,t),setter:e.setter,thisContext:e.thisContext,memo:e.memo,
asyncHosts:e.asyncHosts,syncHosts:e.syncHosts,letBound:r}},ua=(e,t,r)=>{var n;let a=(n=$f[r])!=null?n:[];if(Pb(e)){let i=j0(
e,t);return o=>_s(i,o)}if($r(e)&&!a.includes(e.name)){let i=ue(e,t,wi(pn,!0));if(!P(i)&&xs(i.right)){let o=i.right;return s=>_s(
o,s)}if(!P(i)&&Of(i.right)){let o=i.right;return s=>L0(o,s,t,e)}}return(i,o)=>{let s={};for(let l=0;l<a.length;l++)s[a[l]]=
i[l];return o&&Object.assign(s,o),ue(e,jc(t,s),pn)}},bI=(e,t,r)=>{if(!Dt(e))return R("");let n=ua(t,r,"forEach"),a=[],i=e.
split(`
`);for(let o=0;o<i.length;o++){let s=n([i[o],o,i]);if(P(s))return s;a.push(String(s.right))}return R(a.join(""))},wI=(e,t,r)=>{
if(!We(e))return R([]);let n=ua(t,r,"filter"),a=[];for(let i=0;i<e.length;i++){let o=e[i],s=n([o,i]);if(P(s))return s;s.
right&&a.push(o)}return R(a)},TI=(e,t,r)=>{if(!We(e))return R([]);let n=ua(t,r,"map"),a=[];for(let i=0;i<e.length;i++){let o=n(
[e[i],i]);if(P(o))return o;a.push(o.right)}return R(a)},cs=(e,t,r,n)=>{if(!We(e))return R(n);let a=ua(t,r,"reduce"),i=n;
for(let o=0;o<e.length;o++){let s=a([i,e[o],o]);if(P(s))return s;i=s.right}return R(i)},Lc=(e,t,r,n,a,i)=>{if(!We(e))return R(
i);let o=ua(t,r,n);for(let s=0;s<e.length;s++){let l=e[s],c=o([l,s]);if(P(c))return c;let u=a(!!c.right,l,s);if(u)return R(
u.value)}return R(i)},kI=(e,t,r)=>Lc(e,t,r,"every",n=>n?void 0:{value:!1},!0),SI=(e,t,r)=>Lc(e,t,r,"some",n=>n?{value:!0}:
void 0,!1),EI=(e,t,r)=>Lc(e,t,r,"find",(n,a)=>n?{value:a}:void 0,void 0),xI=(e,t,r)=>Lc(e,t,r,"findIndex",(n,a,i)=>n?{value:i}:
void 0,-1),W0=(e,t,r)=>{if(e){if(pc(e)&&Dt(e.value)){let n=e.value;return([a])=>R(Fr(a)?a[n]:void 0)}return ua(e,t,r)}},
_I=(e,t,r)=>{if(!We(e))return R(0);if(!t)return R(e.length);let n=ua(t,r,"count"),a=0;for(let i=0;i<e.length;i++){let o=n(
[e[i],i]);if(P(o))return o;o.right&&a++}return R(a)},AI=(e,t,r)=>{var n;let a=W0(t,r,"groupBy");if(!We(e)||!a)return R({});
let i={};for(let o=0;o<e.length;o++){let s=a([e[o],o]);if(P(s))return s;if(s.right==null)continue;let l=ft(s.right);((n=
i[l])!=null?n:i[l]=[]).push(e[o])}return R(i)},$I=(e,t,r)=>{if(!We(e))return R(0);let n=W0(t,r,"sumBy"),a=0;for(let i=0;i<
e.length;i++){let o=n?n([e[i],i]):R(e[i]);if(P(o))return o;o.right!=null&&(a+=Number(o.right))}return R(a)},RI=(e,t,r)=>{
let n=Number(e);if(!kn(n)||isNaN(n)||n<0)return R([]);let a=ua(t,r,"times"),i=[];for(let o=0;o<n;o++){let s=a([o],{it:o});
if(P(s))return s;i.push(s.right)}return R(i)},H0=new Map([["forEach",bI],["filter",wI],["map",TI],["times",RI],["every",
kI],["some",SI],["find",EI],["findIndex",xI],["count",_I],["groupBy",AI],["sumBy",$I]]),II=new Set(H0.values()),gv=e=>typeof e==
"function"&&II.has(e);var q0=(e,t={},r)=>{let n=Mc(e);if(P(n))return n;let a=z0(t);return r!==void 0&&(a.thisContext=r),ue(n.right,a,pn)},OI=(e,t={},r)=>Ke(
q0(e,t,r)),pn={memberLookupContexts:[],isCall:!1},CI=(e,t)=>({...e,memberLookupContexts:[t,...e.memberLookupContexts]}),
wi=(e,t)=>({...e,isCall:t}),NI=e=>{let t=jI[e];return t||(()=>`<<UNSUPPORTED_OPERATOR: ${e}>>`)},PI=e=>{let t=LI[e];return t||
(()=>`<<UNSUPPORTED_OPERATOR: ${e}>>`)},Cf=(e,t)=>Ut(e)&&Ut(t)?e.equals(t):e===t,DI=(e,t)=>!Cf(e,t),Nf=(e,t)=>e==null&&t==
null?!0:Cf(e,t),MI=(e,t)=>!Nf(e,t),Xl=(e,t)=>e!=null&&t!=null,jI={"+":(e,t)=>Ut(e)&&kn(t)?e.add({days:t}):kn(e)&&Ut(t)?t.
add({days:e}):Dt(e)||Dt(t)?(e==null?"":String(e))+(t==null?"":String(t)):Ut(e)||Ut(t)?String(e)+String(t):Number(e)+Number(
t),"-":(e,t)=>Ut(e)&&kn(t)?e.subtract({days:t}):Ut(e)&&Ut(t)?e.since(t).total("days"):Number(e)-Number(t),"*":(e,t)=>Number(
e)*Number(t),"/":(e,t)=>Number(e)/Number(t),"%":(e,t)=>Number(e)%Number(t),"==":Nf,"===":Cf,"!=":MI,"!==":DI,">":(e,t)=>Xl(
e,t)&&na(e,t)>0,">=":(e,t)=>Xl(e,t)&&na(e,t)>=0,"<":(e,t)=>Xl(e,t)&&na(e,t)<0,"<=":(e,t)=>Xl(e,t)&&na(e,t)<=0},LI={"-":e=>-Number(
e),"!":e=>!e,"@":e=>e},yv=e=>{let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.
imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}},UI=e=>{var t;if(typeof e=="number"&&Number.isFinite(e))return e;let r=2166136261;
for(let n of String(e))r^=(t=n.codePointAt(0))!=null?t:0,r=Math.imul(r,16777619);return r>>>0},vv=e=>We(e)?e.map(ft):e==
null?[]:[ft(e)],V0=e=>e==null?"":mc(e)?e.html:We(e)?e.map(V0).join(""):gc(ft(e)),bv=e=>(e.length===1&&We(e[0])?e[0]:e).filter(
r=>r!=null).map(Number),Ca=e=>e==null||typeof e!="number"&&typeof e!="string"?NaN:Number(e),Ql=e=>Number.isFinite(e)?e:void 0,
ip=(e,t)=>{if(xs(e))return(...r)=>{let n=_s(e,r);if(P(n))throw new Error(n.left.message);return n.right};if(t&&typeof e==
"string"&&e.length>0)return r=>Fr(r)?r[e]:void 0},ec=e=>Fr(e)?Object.entries(e):We(e)?e.flatMap((t,r)=>t==null?[]:[[String(
r),t]]):[],vc={if:(e,t,r)=>e?t:r,and:(...e)=>e.every(t=>t),or:(...e)=>e.some(t=>t),length:e=>Dt(e)||We(e)?e.length:0,sum:e=>We(
e)?e.reduce((t,r)=>t+Number(r),0):0,avg:e=>!We(e)||e.length===0?0:e.reduce((r,n)=>r+Number(n),0)/e.length,min:(...e)=>{let t=bv(
e);return t.length===0?void 0:Math.min(...t)},max:(...e)=>{let t=bv(e);return t.length===0?void 0:Math.max(...t)},first:e=>We(
e)?e[0]:void 0,last:e=>We(e)&&e.length>0?e[e.length-1]:void 0,flatten:e=>We(e)?e.flat(1):[],clamp:(e,t,r)=>{if(e==null)return;
let n=Number(e);return t!=null&&(n=Math.max(n,Number(t))),r!=null&&(n=Math.min(n,Number(r))),n},split:(e,t)=>Dt(e)?t===void 0?
[e]:e.split(String(t)):[],join:(e,t)=>{if(!We(e))return"";let r=t!==void 0?String(t):",";return e.length>0&&e.every(mc)?
new bi(e.map(n=>n.html).join(gc(r))):e.map(String).join(r)},upper:e=>ft(e).toUpperCase(),lower:e=>ft(e).toLowerCase(),concat:(...e)=>e.
reduce((t,r)=>We(r)?t.concat(r):t,[]),today:t_,dateFrom:e=>{try{return r_(ft(e))}catch{return`<<INVALID_DATE: ${e}>>`}},
dateCompare:(e,t)=>n_(e,t),formatDate:(e,t)=>{try{return i_.is(t)?o_(e,t):hp(e)}catch{return`<<INVALID_DATE: ${e}>>`}},formatPeriod:(e,t)=>c_(
e,t),generateId:(e,t)=>zR({length:Number(e),seed:kn(t)?Number(t):void 0}),regex:(e,t)=>new RegExp(String(e),t?String(t):
void 0),fuzzyMatch:(e,t)=>jR(ft(e),ft(t)),toJson:(e,t)=>{let r=t!==void 0?Number(t):void 0;return JSON.stringify(e,null,
r)},dodgy:e=>{throw new Error("dodgy function failed!!")},rand:(e,t)=>{let r=Number(e);if(!kn(r)||isNaN(r)||r<=0)return 0;
let n=t==null?Math.random():yv(UI(t))();return Math.floor(n*r)},floor:e=>Math.floor(Number(e)),ceil:e=>Math.ceil(Number(
e)),round:e=>Math.round(Number(e)),abs:e=>Math.abs(Number(e)),pow:(e,t)=>Ql(Math.pow(Ca(e),Ca(t))),exp:e=>Ql(Math.exp(Ca(
e))),log:(e,t)=>Ql(t===void 0?Math.log(Ca(e)):Math.log(Ca(e))/Math.log(Ca(t))),sqrt:e=>Ql(Math.sqrt(Ca(e))),uniq:(e,t)=>{
if(!We(e))return[];let r=t!==void 0?e.map(n=>Fr(n)?n[String(t)]:void 0):e;return[...new Set(r)].filter(n=>n!==void 0)},sort:(e,t,r)=>{
if(!We(e))return[];let n=typeof t=="string"&&t.length>0,a=s=>n&&Fr(s)?s[t]:s,i=e.every(s=>typeof a(s)=="number"),o=r?-1:
1;return[...e].sort((s,l)=>{let c=a(s),u=a(l),d=i?c-u:String(c).localeCompare(String(u));return o*d})},shuffle:(e,t)=>{if(!We(
e))return[];let r=yv(Number(t)),n=[...e];for(let a=n.length-1;a>0;a--){let i=Math.floor(r()*(a+1));[n[a],n[i]]=[n[i],n[a]]}
return n},handRank:e=>tI(e),replace:(e,t,r)=>{let n=e==null?"":ft(e);if(t==null)return n;let a=r==null?"":ft(r);return n.
split(ft(t)).join(a)},omit:(e,t)=>{if(!Fr(e))return{};let r=new Set(vv(t));return Object.fromEntries(Object.entries(e).filter(
([n])=>!r.has(n)))},pick:(e,t)=>{if(!Fr(e))return{};let r=new Set(vv(t));return Object.fromEntries(Object.entries(e).filter(
([n])=>r.has(n)))},toMap:(e,t,r)=>{var n;if(!We(e))return{};let a=ip(t,!0);if(!a)return{};let i=(n=ip(r,!0))!=null?n:s=>s,
o={};return e.forEach((s,l)=>{let c=a(s,l);c!=null&&(o[ft(c)]=i(s,l))}),o},typeOf:e=>e==null||Number.isNaN(e)?"nothing":
mc(e)?"html":Ut(e)?"date":Ru(e)?"boolean":kn(e)?"number":Dt(e)?"string":$u(e)?"list":"object",keys:e=>ec(e).map(([t])=>t),
values:e=>ec(e).map(([,t])=>t),entries:e=>ec(e),mapValues:(e,t)=>{let r=ip(t,!1);return r?Object.fromEntries(ec(e).map(([
n,a])=>[n,r(a,n)])):{}},escapeHtml:e=>gc(e==null?"":ft(e)),html:(e,...t)=>{let r=We(e)?e.map(ft):[ft(e)],n="";for(let a=0;a<
r.length;a++)n+=r[a],a<t.length&&(n+=V0(t[a]));return new bi(n)},progressBar:(e,t)=>new bi(sI(e,t)),progressRing:(e,t)=>new bi(
lI(e,t)),sparkline:(e,t)=>new bi(cI(e,t)),safeCssColor:(e,t)=>oI(e,t),urlEncode:e=>encodeURIComponent(e==null?"":ft(e)),
now:()=>new Date().toISOString().slice(0,19)+"Z",nextOccurrence:d_,byId:()=>{}},FI={forEach:!0,filter:!0,map:!0,reduce:!0,
times:!0,every:!0,some:!0,find:!0,findIndex:!0,count:!0,groupBy:!0,sumBy:!0},BI=new Set([...Object.keys(vc),...Object.keys(
FI)]),qU=new Set(Object.keys(vc).filter(e=>!F0.has(e))),Pf=e=>typeof e=="function"?e:t=>e[t],Uc=(e,t)=>(r,n)=>dI.call(t,
r)?t[r]:e(r,n),z0=e=>{let t={},r=Uc(Pf(e),t),n=gI();return{dc:r,setter:(i,o)=>{t[i]=o,M0(n)},memo:n}},WI=async(e,t,r)=>{
let n=Mc(e);if(P(n))return n;let a=z0(t);return a.asyncHosts=r.asyncHosts,a.syncHosts=r.syncHosts,un(n.right,a)},un=async(e,t)=>{
var r;if(_i(e)&&e.operator===";"){let a=await un(e.left,t);return P(a)?a:un(e.right,t)}if(_i(e)&&e.operator==="="){let a=await un(
e.right,t);if(P(a))return a;let i=Ke(a),o=U0(e.left,i,t,pn);return P(o)?o:R(i)}if(Db(e)){if((r=t.letBound)!=null&&r.has(
e.id))return Pe(bt(`Cannot redeclare let binding '${e.id}'`,e));let a=await un(e.init,t);if(P(a))return a;let i=Ke(a);return e.
body?un(e.body,B0(t,e.id,i)):R(i)}let n=HI(e);if(n&&t.asyncHosts&&ms(e,t.asyncHosts)){if(n.kind==="?"&&_i(n.otherwise)&&
n.otherwise.operator===";")return Pe(bt("This `cond ? a : b` statement's else-branch is a `;` sequence \u2014 `;` binds loose\
r than `? :`, so it may have swallowed the rest of the script. Wrap the whole conditional in parentheses \u2014 `(cond ? a : \
b); next` \u2014 or write it as `cond && a; !cond && (b; c)`.",e));let a=await un(n.test,t);if(P(a))return a;let i=Ke(a);
switch(n.kind){case"?":return un(i?n.then:n.otherwise,t);case"&&":return i?un(n.then,t):R(i);case"||":return i?R(i):un(n.
then,t)}}if($c(e)&&$r(e.callee)&&t.asyncHosts&&e.callee.name in t.asyncHosts){let a=e.callee.name;for(let o of e.arguments)
if(ms(o,t.asyncHosts))return Pe(bt(`Async host call '${a}' has an argument that itself contains an async host call. Asyn\
c host calls must appear at statement top-level or as the RHS of an assignment, not nested inside other expressions. Bin\
d the inner result to a variable first.`,e));let i=[];for(let o of e.arguments){let s=ue(o,t,pn);if(P(s))return s;i.push(
Ke(s))}try{let o=await t.asyncHosts[a](...i);return R(o)}catch(o){let s=o instanceof Error?o.message:String(o);return Pe(
{...bt(s,e),host:a})}}return t.asyncHosts&&ms(e,t.asyncHosts)?Pe(bt("Async host call appears nested inside another expre\
ssion. Async host calls must appear at statement top-level, as the RHS of an assignment, or as a branch of a conditional\
 statement (`ok && host()`). Bind the inner result to a variable first.",e)):ue(e,t,pn)},HI=e=>ef(e)?{kind:"?",test:e.test,
then:e.consequent,otherwise:e.alternate}:_i(e)&&(e.operator==="&&"||e.operator==="||")?{kind:e.operator,test:e.left,then:e.
right}:null,qI=new Set(["parent"]),ms=(e,t)=>{if($c(e)&&$r(e.callee)&&e.callee.name in t)return!0;for(let r of Object.keys(
e)){if(qI.has(r))continue;let n=e[r];if(wv(n)){if(ms(n,t))return!0}else if(Array.isArray(n)){for(let a of n)if(wv(a)&&ms(
a,t))return!0}}return!1},wv=e=>typeof e=="object"&&e!==null&&typeof e.type=="string";var VI=(e,t)=>{var r;let n=new Map;for(let i of e){let o=t.get(i);if(!o)continue;let s=n.get(o.y);s?s.add(o.x):n.set(o.y,
new Set([o.x]))}let a=[];for(let i of[...n.keys()].sort((o,s)=>o-s)){let o=[...(r=n.get(i))!=null?r:[]].sort((c,u)=>c-u),
s=o[0],l=o[0];for(let c of o.slice(1)){if(c===l+1){l=c;continue}a.push({y:i,startCol:s,span:l-s+1}),s=c,l=c}o.length>0&&
a.push({y:i,startCol:s,span:l-s+1})}return a},zI=(e,t)=>{for(let r=t.startCol;r<t.startCol+t.span;r+=1)if(e.has(r))return!1;
return!0},Tv=(e,t)=>{for(let r=t.startCol;r<t.startCol+t.span;r+=1)e.add(r)},YI=(e,t)=>{let r=e.get(t.y);r||(r=[],e.set(
t.y,r));for(let a=0;a<r.length;a+=1)if(zI(r[a],t))return Tv(r[a],t),a;let n=new Set;return Tv(n,t),r.push(n),r.length-1},
KI=(e,t)=>{let r=new Map;for(let i of t)r.set(i.index,{x:i.x,y:i.y});let n=new Map,a=[];for(let i of e)for(let o of VI(i.
slots,r))a.push({recordKey:i.recordKey,...o,lane:YI(n,o)});return a};var GI=["USD","GBP","EUR","SEK"],JI=e=>typeof e=="string"&&GI.includes(e),ZI=new Set(["GB","GG","JE","IM"]),XI=new Set([
"AT","BE","BG","HR","CY","EE","FI","FR","DE","GR","IE","IT","LV","LT","LU","MT","NL","PT","SK","SI","ES","AD","MC","SM",
"VA","ME","XK"]),Y0=e=>{if(typeof e!="string")return"";let t=e.trim().toUpperCase();return/^[A-Z]{2}$/.test(t)?t:""},QI=e=>{
let t=Y0(e);return ZI.has(t)?"GBP":t==="SE"?"SEK":XI.has(t)?"EUR":"USD"};var eO=e=>e,Df=V(eO,e=>e.objects),K0=V(Df,e=>Sn(e,t=>t.type)),tO=V(Df,e=>xu(Sn(e,t=>t.type),t=>Ht(t,r=>r.id))),kv=e=>`${e.
type}\0${e.id}`;var rO=[],nO=V(Df,e=>{var t;return(t=e.deleted)!=null?t:rO},(e,t)=>{if(t.length===0)return{};let r=new Set(e.map(kv));return Sn(
t.filter(n=>!r.has(kv(n))),n=>n.type)}),aO=e=>new Set(e.filter(t=>t.keepDeleted===!0&&typeof t.name=="string").map(t=>t.
name));var Ip="__span",Op=e=>{if(typeof e!="object"||e===null)return;let t=e[Ip];if(!(typeof t!="object"||t===null))return t},iO=/^\d{4}-\d{2}-\d{2}([T ]|$)/,
Fc=e=>{if(!(!e?.startField||!e?.axis))return{startField:e.startField,axis:e.axis,endField:e.endField,mode:e.mode==="once"?
"once":e.mode==="grid"?"grid":"repeat",slots:e.slots}},$i=(e,t)=>Ut(e)&&!Ut(t)?na(e,Sv(t)):Ut(t)&&!Ut(e)?na(Sv(e),t):na(
e,t),Sv=e=>{if(typeof e!="string"||!iO.test(e))return e;try{return ze.PlainDate.from(e)}catch{return e}},Ev=(e,t)=>{let r=e[t.
startField];if(r==null||r==="")return;let n=t.endField?e[t.endField]:void 0;return n!=null&&n!==""?$i(n,r)<0?{start:r,end:r}:
{start:r,end:n}:{start:r,end:r}},Mf=(e,t)=>$i(e.start,t)<=0&&$i(e.end,t)>=0,oO=(e,t)=>$i(e.start,t)===0,sO=(e,t,r)=>r===
"once"?oO(e,t):Mf(e,t),lO=(e,t)=>{let r=$i(e.start,t)===0,n=$i(e.end,t)===0;return r&&n?"single":r?"start":n?"end":"midd\
le"},cO=(e,t,r)=>{let{dataType:n,sort:a,whereClause:i,scope:o,source:s,span:l}=t,c=K0(e)[n]||[];(o==="user"||o==="global")&&
s==="storage"&&(c=c.filter(v=>v._scope===o));let u=uO(c,Fc(l),r),d=dO(u,i,r);if(!a)return d;let f=(Array.isArray(a)?a:[a]).
filter(v=>typeof v.field=="string"&&v.field.length>0);return f.length===0?d:[...d].sort((v,b)=>{for(let T of f){let k=v[T.
field],S=b[T.field],$=k==null,N=S==null;if($&&N)continue;if($)return 1;if(N)return-1;let A=T.direction==="desc"?-1:1,L=na(
k,S);if(L!==0)return A*L}return 0})},uO=(e,t,r)=>{if(!t)return e;if(t.mode==="grid"){let o=[];for(let s of e){let l=Ev(s,
t);l&&o.push({...s,[Ip]:{start:l.start,end:l.end}})}return o}let n=r(t.axis,{});if(!Ee(n)||n.right===void 0)return[];let a=n.
right,i=[];for(let o of e){let s=Ev(o,t);s&&sO(s,a,t.mode)&&i.push({...o,[Ip]:{start:s.start,end:s.end,position:lO(s,a)}})}
return i},dO=(e,t,r)=>t?e.filter(n=>{let a=r(t,n);return Ee(a)&&!!a.right}):e,Zr=x(K,q,(e,t)=>{let{scope:r,isIteration:n,
node:a}=t,{parent:i}=r,o=sf(e.def,a);if(o)return n&&i?q(e,yr([i.key,fn(i.node,a)])):o.isRepeating?q(e,`${r.key}`):q(e,yr(
[r.key,fn(r.node,o)]))}),pO=Fa(G0.unknown,"stateKey"),J0=e=>e.stateKey!==void 0&&e.stateKey!==null&&e.stateKey!=="",xv=new WeakMap,
Z0=e=>{let t=xv.get(e);return t===void 0&&(t=Di(e).some(J0),xv.set(e,t)),t},fO=(e,t)=>{let r=[],n=t;for(;n;)r.push(n),n=
sf(e,n);return r},hO=(e,t)=>{let r=fO(e,t.node),n=Ef(t.scope).reverse(),a=[];return r.forEach((i,o)=>{if(!J0(i))return;if(o===
0&&!t.isIteration){a.push({key:t.key,node:i});return}if(o===r.length-1){a.push({key:"",node:i});return}let s=new Set(r.slice(
o+1)),l=n.find(c=>s.has(c.node));l&&a.push({key:yr([Fs(l),fn(l.node,i)]),node:i})}),a},_v=new WeakMap,mO=(e,t)=>{let r=ji(
e),n=_v.get(r);n||(n=new Map,_v.set(r,n));let a=n.get(t);if(!a){let i=Rr(e,t);a=P(i)?[]:hO(r,i.right),n.set(t,a)}return a},
op=new Set,us=Symbol("undecidable"),gO=(e,t,r)=>{let n=pO(t.node);if(!n.isFormula)return n.value;if(op.has(t.key))return us;
op.add(t.key);try{let a=r(e,n.value,t.key);return Ee(a)?a.right:void 0}finally{op.delete(t.key)}},jf=e=>{let t=(o,s)=>{if(!Z0(
ji(o)))return;let l=mO(o,s);if(l.length===0)return;let c=[];for(let u of l){let d=gO(o,u,e);if(d===us)return us;c.push([
u.key,d??null])}return JSON.stringify(c)},r=(o,s)=>{let l=t(o,s.pointer);return l===void 0||l===us?!0:s.stateStamp===l};
return{isLive:r,readLiveDataAt:(o,s)=>{let l=oR(o,s);return l&&r(o,l)?l:void 0},readLiveLengthAt:(o,s)=>{let l=sR(o,s);return l&&
r(o,l)?l:void 0},stampFor:(o,s)=>{let l=t(o,s);return l===us?void 0:l}}},yO=Fa(Xr.unknown,"compute"),vO=Fa(Xr.union([Xr.number,
Xr.undefined]),"maxLength"),Av=Fa(Xr.union([Xr.number,Xr.undefined]),"pageSize"),ds=(e,t,r,n)=>{let a=r.isFormula?n(e,r.
value,t.key):R(r.value);return Dc(a,r.targetCodec,r.name)},bO=e=>{let{readLiveDataAt:t,readLiveLengthAt:r}=jf((o,s,l)=>e(
o,s,l)),n=x(K,q,(o,s)=>{let{node:l,scope:c}=s,u=l.data;if(dc(u))if(s.isIteration){let f=Zr(o,s.key);if(f){let h=a(o,f.key);
if(Ee(h)&&Array.isArray(h.right))return R(h.right[c.index])}}else{let f=(v,b)=>e(o,v,c.key,b),h=cR(o);return R(cO(h,u,f))}
let d=yO(l);return ds(o,s,d,e)}),a=x(K,q,(o,s)=>{let{key:l}=s;if(s.node.type===ca)return R(s.node.value);let c=t(o,l);return c?
R(c?.value):n(o,s.key)}),i=x(K,q,(o,s)=>{var l;let{key:c,node:u}=s,d=(l=r(o,c))==null?void 0:l.length,f=vO(u),h=Ke(ds(o,
s,f,e)),v=u.data;if(dc(v)){let k=a(o,s.key);if(Ee(k)&&Array.isArray(k.right)){let S=k.right.length,$=h!==void 0?Math.min(
S,h):S,N=Av(u),A=Ke(ds(o,s,N,e));return R(d!==void 0?Math.min($,d):A!==void 0?Math.min($,A):$)}}let b=Av(u),T=Ke(ds(o,s,
b,e));if(T!==void 0){let k=d??T;return R(h!==void 0?Math.min(k,h):k)}return R(d!==void 0?d:h??0)});return{selectValue:a,
selectLength:i,selectComputedValue:n}},wO=new Set(["rand","generateId","today","dodgy","byId","now"]),TO=(e,t)=>e==="ran\
d"&&t.length>=2,$v=new Set(Object.keys($f)),kO=new Set(["includes","indexOf","lastIndexOf","slice","join","concat","spli\
t","toLowerCase","toUpperCase","trim","startsWith","endsWith","replace","replaceAll","substring","charAt","padStart","pa\
dEnd","repeat","toFixed","localeCompare"]),lr=e=>typeof e=="object"&&e!==null&&"type"in e&&typeof e.type=="string",SO=e=>{
if(typeof e=="string")return e.startsWith("@")?e.slice(1).trim():e},EO=e=>(typeof e=="string"?e:"").split(",").map(r=>r.
trim()).filter(Boolean),X0=e=>{let t=e.params;return Array.isArray(t)?t.filter(lr).filter(r=>r.type==="Identifier"&&typeof r.
name=="string").map(r=>r.name):[]},Rv=(e,t)=>{var r;return lr(t)&&t.type==="ArrowFunctionExpression"?X0(t):(r=$f[e])!=null?
r:[]},xO=(e,t,r,n=new Set)=>{let a=new Set,i;try{i=de(e)}catch{return{selfSafe:!1,deps:a}}let o=!0,s=()=>{o=!1},l=(u,d)=>{
d.has(u)||u!=="$data"&&(n.has(u)||s())},c=(u,d)=>{if(o){if(Array.isArray(u)){for(let f of u)c(f,d);return}if(lr(u))switch(u.
type){case"Literal":return;case"Identifier":{typeof u.name=="string"&&l(u.name,d);return}case"ThisExpression":s();return;case"\
TaggedTemplateExpression":{let f=u.tag;if(!(lr(f)&&f.type==="Identifier"&&f.name==="html"&&!d.has("html")&&!r.has("html"))){
s();return}let v=u.quasi,b=lr(v)?v.expressions:void 0;if(Array.isArray(b))for(let T of b)c(T,d);return}case"BinaryExpres\
sion":{let f=u.operator;if(f===";"||f==="="){s();return}c(u.left,d),c(u.right,d);return}case"UnaryExpression":c(u.argument,
d);return;case"ConditionalExpression":c(u.test,d),c(u.consequent,d),c(u.alternate,d);return;case"MatchExpression":{let f=u.
scrutinee;f!==void 0&&c(f,d);let h=u.arms;if(!Array.isArray(h))return;for(let v of h){if(!lr(v))continue;let b=v.test;lr(
b)&&b.type==="Identifier"&&b.name==="_"||c(b,d),c(v.consequent,d)}return}case"MemberExpression":{c(u.object,d),u.computed&&
c(u.property,d);return}case"ArrayExpression":{let f=u.elements;if(Array.isArray(f))for(let h of f)h!==null&&(lr(h)&&h.type===
"SpreadElement"?c(h.argument,d):c(h,d));return}case"ObjectExpression":{let f=u.properties;if(!Array.isArray(f))return;for(let h of f){
if(!lr(h))continue;if(h.type==="SpreadElement"){c(h.argument,d);continue}let v=!!h.computed,b=h.key;if(v&&c(b,d),h.shorthand){
lr(b)&&b.type==="Identifier"&&typeof b.name=="string"&&l(b.name,d);continue}c(h.value,d)}return}case"TemplateLiteral":{let{
expressions:f}=u;if(Array.isArray(f))for(let h of f)c(h,d);return}case"LetExpression":{let f=u.id;c(u.init,d);let h=u.body;
h!==void 0&&c(h,typeof f=="string"?new Set([...d,f]):d);return}case"ArrowFunctionExpression":c(u.body,new Set([...d,...X0(
u)]));return;case"CallExpression":{let f=u.callee,h=u.arguments,v=Array.isArray(h)?h:[];if(lr(f)&&f.type==="Identifier"){
let b=typeof f.name=="string"?f.name:"";if(d.has(b)){s();return}if($v.has(b)){v.forEach((T,k)=>{if(k===1){let S=new Set(
[...d,...Rv(b,T)]),$=lr(T)&&T.type==="ArrowFunctionExpression"?T.body:T;c($,S)}else c(T,d)});return}if(r.has(b))a.add(b);else if(!BI.
has(b)||wO.has(b)&&!TO(b,v)){s();return}for(let T of v)c(T,d);return}if(lr(f)&&f.type==="MemberExpression"){if(f.computed){
s();return}let b=f.property,T=lr(b)&&typeof b.name=="string"?b.name:"";if(c(f.object,d),$v.has(T)){v.forEach((k,S)=>{if(S===
0){let $=new Set([...d,...Rv(T,k)]),N=lr(k)&&k.type==="ArrowFunctionExpression"?k.body:k;c(N,$)}else c(k,d)});return}if(!kO.
has(T)){s();return}for(let k of v)c(k,d);return}s();return}default:s();return}}};return c(i,new Set(t)),{selfSafe:o,deps:a}},
_O=(e,t=new Set)=>{let r=new Map,n=new Set;for(let l of e)r.has(l.name)&&n.add(l.name),r.set(l.name,l);let a=new Set([...r.
keys()].filter(l=>!n.has(l))),i=new Map;for(let l of a){let c=r.get(l),u=SO(c.compute);if(u===void 0){i.set(l,{selfSafe:!1,
deps:new Set});continue}i.set(l,xO(u,EO(c.parameters),a,t))}let o=new Set,s=!0;for(;s;){s=!1;for(let[l,c]of i)o.has(l)||
!c.selfSafe||[...c.deps].every(u=>o.has(u))&&(o.add(l),s=!0)}return o},Iv=new WeakMap,Q0=(e,t)=>{if(e.type===la&&t.push(
{name:e.name,compute:e.compute,parameters:e.parameters}),Array.isArray(e.children))for(let r of e.children)Q0(r,t)},ew=(e,t)=>{
if(e.type===ca&&typeof e.name=="string"&&t.add(e.name),Array.isArray(e.children))for(let r of e.children)ew(r,t)},AO=e=>{
let t=Iv.get(e);if(t)return t;let r=[];Q0(e,r);let n=new Set;ew(e,n);let a=_O(r,n);return Iv.set(e,a),a},sp={objects:[]},
lp=new Set,$O=new Set(["rand","generateId","today","now"]),RO=e=>typeof e=="object"&&e!==null,Cp=e=>{if(Array.isArray(e))
return e.some(Cp);if(!RO(e))return!1;if(e.type==="Identifier")return typeof e.name=="string"&&$O.has(e.name);for(let t of Object.
keys(e)){if(t==="parent")continue;if(!(t==="property"&&e.type==="MemberExpression"&&e.computed!==!0)&&Cp(e[t]))return!0}
return!1},IO=/(?:^|[^\w$])(?:rand|generateId|today|now)(?![\w$])/,tc=new Map,tw=e=>{if(typeof e!="string"||!IO.test(e))return!1;
let t=tc.get(e);if(t!==void 0)return t;let r=Mc(e.startsWith("@")?e.slice(1):e),n=Ee(r)&&Cp(r.right);return tc.size>=2e3&&
tc.clear(),tc.set(e,n),n},OO=(e,t,r,n,a)=>{let i=t.scope,{readLiveDataAt:o}=jf(a),s=S=>{let $=r(e,S);if(Ee($))return $.right},
l=S=>{var $;if(cv(i))return;let N=yr([i.key,S]),A=($=o(e,N))==null?void 0:$.value;if(A!==void 0)return A;let L=s(i.key);
if(Tn(L)){let B=L;if(S in B)return B[S]}},c=()=>{let S=i;for(;S;){let $=Op(s(S.key));if($)return $;S=S.parent}},u=()=>{let S=i;
for(;S;){let $=Op(s(S.key));if($)return d(S,$);S=S.parent}},d=(S,$)=>{var N;let A=Rr(e,S.key);if(!Ee(A))return;let L=A.right,
B=Fc((N=L.node.data)==null?void 0:N.span);if(!B||B.mode!=="grid"||!B.slots)return;let G;try{let X=tp(e.def,L.node,B.slots);
G=oc(e,S.key,X).key}catch{return}let W=n(e,G);if(!Array.isArray(W))return;let he={start:$.start,end:$.end},ne=0;for(let X=0;X<
W.length;X+=1){let Ie=a(e,B.axis,`${G}[${X}]`);!Ee(Ie)||Ie.right===void 0||Mf(he,Ie.right)&&(ne+=1)}return ne},f=S=>{var $,
N,A,L;if(S==="$index"){let B=cv(i)?void 0:i.index;return R(B)}if(S==="$parentIndex")return R(($=i.parent)==null?void 0:$.
index);if(S==="$scopeKey")return R(i.key);if(S==="$state")return Ts(),R(e);if(S==="$data")return R(K0((N=ic(e))!=null?N:
sp));if(S==="$deleted")return R(nO((A=ic(e))!=null?A:sp));if(S==="$spanStart"||S==="$spanEnd"||S==="$spanPosition"){let B=c();
return R(S==="$spanStart"?B?.start:S==="$spanEnd"?B?.end:B?.position)}if(S==="$spanLength")return R(u());if(S==="$rows")
return R(G=>{if(!Dt(G))return;let W,he;try{let ne=tp(e.def,t.node,G),X=oc(e,i.key,ne).key;W=n(e,X),he=s(X)}catch{return}
if(Array.isArray(W))return W.map((ne,X)=>{let Ie=Array.isArray(he)?he[X]:void 0;return Tn(Ie)&&Tn(ne)?{...Ie,...ne}:ne??
Ie})});if(S==="$args")return R((L=ff(e))!=null?L:{});if(S==="$speech"){let B=Ct(e,"speech");return R(B??{text:null,lang:null})}
if(S==="$variant")return R(Ct(e,"variant"));if(S==="$now")return R(Ct(e,"now"));if(S==="$email")return R(Ct(e,"$email"));
if(S==="$username")return R(Ct(e,"$username"));if(S==="$fullName")return R(Ct(e,"$fullName"));if(S==="$userKey")return R(
Ct(e,"$userKey"));if(S==="$authKind")return R(Ct(e,"$authKind"));if(S==="$authUid")return R(Ct(e,"$authUid"));if(S==="$c\
onnections")return R(Ct(e,"$connections"));if(S==="$social")return R(Ct(e,"$social"));if(S==="$isOrgAdmin")return R(Ct(e,
"$isOrgAdmin"));if(S==="$orgUser")return R(Ct(e,"$orgUser"));if(S==="$country")return R(Y0(Ct(e,"$country")));if(S==="$c\
urrency"){let B=Ct(e,"$currency");return R(JI(B)?B:QI(Ct(e,"$country")))}return Pe("not_resolved")},h=S=>{let $=Ct(e,S);
return $!==void 0?R($):Pe("not_resolved")},v=(S,$,N)=>{var A,L,B;if(lp.has(N)){Y$();let G=(A=o(e,N))==null?void 0:A.value;
return G!==void 0?G:l(S)}lp.add(N);try{let G=Rr(e,N);if(P(G))return l(S);let{key:W,node:he}=G.right;if(he.type===la&&$.isCall)
return tw(he.compute)&&Ts(),{__orgFunction:!0,compute:he.compute,parameters:he.parameters,key:W,memoSafe:AO(e.def).has(he.
name)};if($.isCall&&fc(he))return;let ne=s(W);if(fc(he)){let{memberLookupContexts:X}=$,Te=(he.isRepeating?((L=X[0])==null?
void 0:L.type)==="computed":((B=X[0])==null?void 0:B.type)!=="computed")?X.map(Ze=>Ze.property):void 0,Je=n(e,W,Te);return ne===
void 0?Je:Array.isArray(ne)&&Array.isArray(Je)?ne.map((Ze,tt)=>{let Bt=Je[tt];return Tn(Bt)&&Tn(Ze)?{...Bt,...Ze}:Ze??Bt}):
Tn(ne)&&Tn(Je)?{...Je,...ne}:ne}else if(ne===void 0){let X=l(S);if(X!==void 0)return X}return ne}finally{lp.delete(N)}},
b=(S,$,N=i)=>{var A;return(A=T(S,$,N))==null?void 0:A.value},T=(S,$,N)=>{let{key:A,isDeclared:L}=oc(e,N.key,S),B=G=>{var W;
return(W=o(e,G))==null?void 0:W.value};if(L){let G=v(S,$,A);if(G!==void 0)return{value:G,isStored:B(A)!==void 0}}else if(N.
parent){let G=B(A);if(G!==void 0)return{value:G,isStored:!0};let W=T(S,$,N.parent);if(W?.isStored)return W;let he=v(S,$,
A);if(he!==void 0)return{value:he,isStored:!1};if(W!==void 0)return W}else{let G=v(S,$,A);if(G!==void 0)return{value:G,isStored:B(
A)!==void 0}}},k=(S,$)=>{var N,A;return!Dt(S)||!Dt($)||(A=tO((N=ic(e))!=null?N:sp)[S])==null?void 0:A[$]};return(S,$)=>{
let N=f(S);if(Ee(N))return N.right;let A=h(S);if(Ee(A))return A.right;let L=tp(e.def,t.node,S),B=b(L,$);if(B!==void 0)return B;
if(S==="byId")return k}},CO=e=>{let t=o=>o.type===vr&&o.isRepeating?[o]:[],r=o=>Ms(o).concat(t(o)),n=x(q,o=>r(o.node)),a=x(
K,q,(o,s)=>{if(s.node.isOwnScope)return[q(o,`${s.key}[0]`)];let l=Ke(e(o,s.key));return Su(l,c=>q(o,`${s.key}[${c}]`))}),
i=x(K,q,(o,s)=>n(o,s.key).map(l=>{let c=fn(o.def,l);return q(o,`${s.scope.key}.${c}`)}));return{selectChildIterationPointers:a,
selectChildNodePointers:i}},Bc=e=>!!(e.node.isRepeating&&!e.isIteration),Lf=e=>e.node.type===vr?e.node:{nodeTypes:{},rootType:""},
rw=e=>Oc(e.node)&&!e.isIteration,NO=e=>!!e.node.isOwnScope&&!e.isIteration,nw=e=>{let{isIteration:t,node:r}=e;return t&&
r.type===vr},hn=e=>e.node.type===vr&&e.scope.node!==e.node,ja=e=>hn(e)||nw(e),PO=e=>x$(e.node.type),DO=e=>{if(PO(e))return!0;
let{node:t}=e;return t.type!==oa?!1:"required"in t&&t.required!=null||"validation"in t&&t.validation!=null},MO=e=>{let{key:t,
node:r}=e;return hn(e)?t:`${t}.${r.name}`},Ov=e=>R$(e.node)&&!e.isIteration,jO=e=>typeof e=="object"&&e!==null&&!Array.isArray(
e),Cv=e=>!(!fc(e.node)||e.node.isRepeating||e.node.isOwnScope),LO=(e,t,r)=>{let n=(l,c,u,d=[])=>{var f;let{key:h,node:v}=c,
b=d.length?d.slice(1):[];if(!v.isTransient){if(Kb(v)){let T=e(l,h);return Ee(T)?T.right:void 0}if(rw(c)&&!u){if(c.node.isOwnScope){
let T=a(l,q(l,`${h}[0]`),d);return d.length===0&&Object.keys(T).length===0?void 0:T}if(d.length&&/^\d+$/.test(d[0])){let T=d[0],
k=q(l,`${h}[${T}]`),S=a(l,k,b);return{[T]:S}}else if(c.node.isRecord){let T=(f=c.node.recordKey)!=null?f:"key",k=typeof c.
node.recordValue=="string"?c.node.recordValue:void 0,S=t(l,h);return k!==void 0&&S.length===0?void 0:S.reduce(($,N)=>{let{
[T]:A,...L}=a(l,N,b);if(typeof A!="string")return $;if(k===void 0)return $[A]=L,$;let B=L[k];return B!==void 0&&($[A]=B),
$},{})}else return t(l,h).map(k=>a(l,k,b))}return a(l,c,d)}},a=(l,c,u)=>{let d={},f=u.length?u.slice(1):[],h=(b,T)=>{let{
node:k}=b,{name:S}=k,$=hn(b)&&c.node!==b.node,N=n(l,b,$,T);N!==void 0&&(Cv(b)?Object.assign(d,N):d[S]=N)},v=r(l,c.key);return u.
length?(v.forEach(b=>{b.node.name===u[0]?h(b,f):Cv(b)&&h(b,u)}),d):(v.forEach(b=>h(b,f)),d)},i=(l,c,u)=>n(l,c,hn(c),u),o=x(
K,q,C$,i),s=x(K,q,(l,c)=>{let u=i(l,c);return jO(u)?u:{}});return{selectOutput:o,selectOutputObject:s}};var UO=(e,t,r,n)=>n,br=x(K,st,I$,UO,(e,t,r="",n)=>{tw(t)&&Ts();let a=aw(e,r),i=n?Uc(Pf(a),n):a;return q0(t,i,n)}),aw=x(K,
q,(e,t)=>OO(e,t,cr,WO,(r,n,a)=>br(r,n,a))),FO=(e,t,r,n,a)=>{let i=aw(e,t),o=a?Uc(Pf(i),a):i;return WI(r,o,n)},{selectValue:cr,
selectComputedValue:BO,selectLength:Ba}=bO(br),Np=jf((e,t,r)=>br(e,t,r)),{selectChildIterationPointers:iw,selectChildNodePointers:ow}=CO(
Ba),{selectOutput:WO,selectOutputObject:Uf}=LO(cr,iw,ow),Wa=e=>x(cr,t=>Dc(t,e,"value")),sw=e=>x(cr,t=>BR(t,e,"value")),HO=e=>x(
BO,t=>Dc(t,e,"value")),Ff=sw(F),lw=Wa(mt.union([mt.undefined,mt.array(mt.string)])),qO=Wa(mt.union([mt.undefined,mt.array(
mt.number)])),YU=sw(mt.string),VO=Wa(wr),cw=Wa(Ce),zO=Wa(mt.union([mt.undefined,Un])),YO=HO(mt.union([mt.undefined,Un])),
KO=Wa(mt.union([mt.undefined,Sc])),Bf=Wa(wA),GO=(e,t,r,n)=>Dc(br(e,r,t.scope.key),n,r),xt=x(K,q,(e,t)=>rw(t)?iw(e,t.key):
ow(e,t.key)),uw=x(K,q,(e,t)=>{let r=NO(t)?`${t.key}[0]`:t.key;return xt(e,r)}),La=x(K,Zr,N$,(e,t,r=ps)=>{if(t)return r?.(
t)?t:La(e,t.key,r)}),KU=x(K,q,Zr,(e,t,r)=>r?xt(e,r.key):[t]),dw=x(K,q,xf,(e,t,r)=>{if(t.key===r.key)return!0;let n=Zr(e,
r.key);return n?dw(e,t.key,n.key):!1}),E=(e,t,r)=>{let n=Fa(e,t,r),a=x(CR,JO.has(t)?i=>ZO(n(i)):n);return x(K,q,a,(i,o,s)=>ds(
i,o,s,br))},JO=new Set(["htmlTemplate"]),ZO=e=>!e.isFormula&&pw.string.is(e.value)&&Lb(e.value)?{name:e.name,isFormula:!0,
value:tf(rf(e.value)),targetCodec:e.targetCodec}:e,XO=E(Ws.string,"label",e=>Vb(e.name)),QO=E(Ws.unknown,"iterationLabel"),
eC=x(K,q,QO,(e,t,r)=>{let{node:n}=t;if(P(r))return r;let a=r.right;if(a!=null&&a!=="")return R(String(a));let i=L$(n);return GO(
e,t,i,Ws.string)}),Wf=x(K,q,(e,t)=>{let{key:r,isIteration:n}=t;return n?eC(e,r):XO(e,r)}),tC=(...e)=>t=>e.every(r=>r(t)),
cp=(e,t)=>e===t?e:tC(e,t),fw=(e,t)=>({direction:e.direction,include:cp(e.include,t.include),traverseChildren:cp(e.traverseChildren,
t.traverseChildren),traverseParent:cp(e.traverseParent,t.traverseParent)}),hw=e=>(t,r)=>{let n=Zr(t,r.key);if(!n)return;
let a=xt(t,n.key),i=a.indexOf(r);if(i===-1)return;let s=a[i+(e==="back"?-1:1)];if(s)return s},rC=hw("forward"),nC=hw("ba\
ck"),mw=(e,t,r)=>{if(!r.traverseChildren(t))return t;let n=xt(e,t.key),a=ll(n);return a?mw(e,a,r):t},aC=(e,t,r)=>{let n=nC(
e,t);return n?mw(e,n,r):Zr(e,t.key)},gw=(e,t,r)=>{let n=rC(e,t);if(n)return n;let a=Zr(e,t.key);if(a&&r.traverseParent(a))
return gw(e,a,r)},yw=x(K,q,Jb,(e,t,r=Rc)=>aC(e,t,r)),Hf=x(K,q,Jb,(e,t,r=Rc)=>{if(r.traverseChildren(t)){let n=xt(e,t.key);
if(n.length>0)return n[0]}return gw(e,t,r)}),Ri=e=>{let{node:t}=e;switch(t.type){case"screen":return!0;default:return!1}},
iC=x(K,e=>xt(e,"").filter(Ri)),Hs=(e,t,r)=>{let n=r.direction==="back"?yw(e,t,r):Hf(e,t,r);if(n)return r.include(n)?n:Hs(
e,n.key,r)},vw=(e,t,r)=>{let n=[],a=t;for(;a!==void 0;){let i=r.direction==="back"?yw(e,a,r):Hf(e,a,r);if(!i)break;r.include(
i)&&n.push(i),a=i.key}return n},Wc=e=>x(K,st,(t,r)=>Hs(t,r,e)),GU=Wc(Bn({include:Ri,direction:"back"})),oC=Wc(Bn({include:Ri,
direction:"forward"})),sC=x(K,st,(e,t)=>{let r=La(e,t,Ri);if(!r){let n=Hf(e,"",Rc);return n||_f(e)}return r}),bw=x(K,pf,
(e,t)=>{let r=Rr(e,t);return P(r)?(console.warn(`[orgicore] cursor "${t}" does not resolve in the current app def \u2014 fall\
ing back to the home screen (${r.left}).`),_f(e)):r.right}),up=e=>e.node.type===$s,lC=(e,t)=>{let r=up(t)?t:void 0,n=La(
e,t.key,up);for(;n;)r=n,n=La(e,n.key,up);return r},qf=x(K,bw,(e,t)=>{if(Ri(t))return t;let r=La(e,t.key,Ri);if(r)return r;
let n=lC(e,t);return n||oC(e,t.key)||_f(e)}),JU=x(uf,e=>ll(e)),cC=x(K,qf,(e,t)=>sC(e,t.key).key),uC=e=>Bn({traverseParent:t=>e!==
t}),dC=x(q,uC),pC=x(dC,e=>fw(e,Bn({include:DO}))),fC=E(rb,"variant","basic"),hC=E(gA,"variant"),mC=E(wr,"pageSize"),gC=E(
wr,"maxLength"),ww=E(Ce,"required"),yC=E(Ce,"hidden"),vC=E(le(Tc),"size"),bC=E(le(dn(Kp)),"validation"),wC=E(le(Yp),"ima\
geOutputOptions"),TC=E(F,"pluginName"),Tw={maxColumns:1},kC=E(qp,"layout",Tw),Ha=x(q,yC,(e,t)=>{let{node:{type:r}}=e;return(r===
Ni||r===la||r===ca)&&Ee(t)&&t.right===void 0?R(!0):t}),SC=x(q,kC,(e,t)=>e.isIteration?R(Tw):t),EC=E(db,"formConfig"),ZU=E(
zp,"containerStyle",Yv),XU=E(Oi,"data",Yv),xC=E(le(Ui.array(wc)),"pluginParams"),Fi=x(Wf,Ha,(e,t)=>({label:e,hidden:t})),
Vf=x(cr,ww,(e,t)=>P(t)?t:P(e)?R(!1):R(!!t.right&&kw(e.right))),zf=x(K,q,bC,cr,(e,t,r,n)=>{if(P(r))return r;if(P(n)||kw(n.
right))return R(void 0);let a=T_(r.right);for(let i of a){let o=br(e,i.expression,t.scope.key);if(P(o))return Pe(`error \
evaluating validation rule "${i.expression}": ${o.left}`);if(!o.right)return R(_C(e,i.errorMessage,t.scope.key))}return R(
void 0)}),_C=(e,t,r)=>{if(!t.startsWith(Da))return t;let n=tf(t),a=br(e,n,r);return P(a)||a.right==null||a.right===""?n:
String(a.right)},AC=E(F,"help"),$C=E(F,"placeholder"),RC=E(F,"deepHelp"),IC=E(le(Ui.array(Ui.string)),"examples"),OC=E(Ce,
"aiEnabled"),kw=e=>typeof e=="string"?e.trim()==="":Array.isArray(e)?e.length===0:e==null,Hc=x(Fi,Vf,ww,zf,AC,$C,RC,IC,vC,
OC,(e,t,r,n,a,i,o,s,l,c)=>({...e,missingRequired:t,required:r,errorMessage:n,help:a,placeholder:i,deepHelp:o,examples:s,
size:l,aiEnabled:c})),Sw=x(Hc,qO,(e,t)=>({...e,value:t})),Ew=x(Hc,lw,(e,t)=>({...e,value:t})),xw=x(Fi,zO,YO,EC,(e,t,r,n)=>({
...e,currentValue:t,computedValue:r,config:n})),CC=E(Q_,"variant","single"),NC=E(Bp,"idiom","select"),PC=E(Ui.array(fb),
"pickerValues"),DC=e=>typeof e=="string"?{id:e,label:e}:e,MC=x(PC,e=>P(e)?e:R(e.right.map(DC))),qc=x(Hc,CC,MC,(e,t,r)=>({
...e,variant:t,pickerValues:r})),jC=x(qc,Ff,NC,(e,t,r)=>({...e,value:t,idiom:r})),LC=x(qc,lw,(e,t)=>({...e,value:t})),UC=e=>hn(
e)?"":`${e.key}.`,_w=e=>t=>`${UC(t)}${e}`,FC=_w("value"),BC=_w("expanded"),WC=x(q,FC),HC=x(q,BC),Yf=x(K,WC,KO),Aw=x(K,HC,
cw),$w=x(q,Fi,Yf,Aw,(e,t,r,n)=>{let a=hn(e);return{...t,value:r,expanded:n,isRoot:R(a)}}),QU=x(Fi,we),eF=x(Hc,we),qC=x(xw,
we),tF=x(Sw,we),rF=x(Ew,we),nF=x(qc,we),aF=x(jC,we),iF=x(LC,we),VC=x($w,we),zC=x(TC,xC,(e,t)=>({name:e,params:t})),YC=x(
zC,we),oF=x(K,q,YC,(e,t,{name:r,params:n=[]})=>{let a={};for(let i of n)if(i.type==="static"&&(a[i.name]=i.value),i.type===
"dynamic"){let o=br(e,i.formula,t.scope.key);if(P(o))return Pe(`Error evaluating plugin "${r}" param "${i.name}": ${o.left}`);
a[i.name]=o.right}return R(a)});var sF=x(K,q,mC,gC,(e,t,r,n)=>{let{node:a,key:i,isIteration:o}=t;if(o)return;let s=Ke(r),l=Ke(n);if(s===void 0)return;let c=l??
1/0,u=a.data;if(dc(u)){let f=cr(e,i);if(Ee(f)&&Array.isArray(f.right)){let h=f.right.length;c=l!==void 0?Math.min(h,l):h}}
let d=Ke(Ba(e,i));return{currentLength:d,totalLength:c,hasMore:d<c,pageSize:s}}),Ii={selectAppNodeVariant:E(cA,"variant",
"folder"),selectFlowStepVariant:E(uA,"variant","aiQuery"),selectHidden:Ha,selectLabel:Wf,selectMissingRequired:Vf,selectValidationError:zf},
lF=E(F,"name"),cF=E(F,"label"),uF=E(Ce,"isRepeating"),dF=E(Ce,"isOwnScope"),pF=E(Ce,"isRecord"),fF=E(F,"recordKey"),hF=E(
F,"recordValue"),mF=E(se.unknown,"compute"),gF=E(F,"stateKey"),yF=E(Ce,"isDerived"),vF=E(Ce,"isTransient"),bF=E(wr,"maxL\
ength"),wF=E(wr,"pageSize"),KC=E(le(Vp),"place"),GC=E(le(qp),"layout"),JC=E(le(zp),"containerStyle"),ZC=E(F,"submitObjec\
tType"),Rw=E(le(dn(Kp)),"validation"),Iw=E(Ce,"required"),XC=E(F,"help"),QC=E(F,"placeholder"),TF=E(F,"deepHelp"),kF=E(le(
se.array(se.string)),"examples"),e2=E(le(Tc),"size"),t2=E(Ce,"aiEnabled"),r2=E(F,"iterationLabel"),n2=E(F,"nounLabel"),Vc=E(
F,"icon"),Ow=E(F,"color"),SF=E(le(eb),"authMode"),EF=E(Ce,"orgLogin"),xF=E(F,"appLogo"),_F=E(le(dn(lb)),"notifications"),
AF=E(le(dn(cb)),"transitions"),$F=E(le(dn(ub)),"botActors"),RF=E(le(ib),"theme"),IF=E(le(ys),"themeColors"),OF=E(le(ys),
"themeColorsDark"),CF=E(F,"customCss"),NF=E(wr,"contentMaxWidth"),PF=E(le(Qv),"syncBar"),DF=E(F,"headerLogo"),MF=E(le(pb),
"navigation"),jF=E(le(vb),"library"),LF=E(le(bb),"feature"),Cw=E(Ce,"hideHeader"),Nw=E(F,"nextLabel"),Pw=E(F,"finishLabe\
l"),UF=E(le(tb),"variant"),a2=E(Ce,"showHeader"),i2=E(Ce,"collapsible"),o2=E(Ce,"collapsedByDefault"),s2=E(Ce,"actionMen\
u"),Dw=E(Ce,"reorderable"),l2=E(F,"orderField"),c2=E(Ce,"hideTopBar"),u2=E(Ce,"hideNav"),d2=E(F,"itemLabel"),p2=E(F,"sum\
mary"),Mw=E(wr,"min"),jw=E(wr,"max"),f2=E(Ce,"autoAdvance"),Lw=E(F,"actionLabel"),h2=E(F,"idleTitle"),m2=E(F,"idleDescri\
ption"),g2=E(F,"runningTitle"),y2=E(F,"runningDescription"),v2=E(F,"authTitle"),b2=E(F,"authDescription"),w2=E(F,"noCred\
itsTitle"),T2=E(F,"noCreditsDescription"),Uw=E(F,"promptTemplate"),FF=E(F,"imageSource"),Fw=E(F,"resultObjectType"),Bw=E(
F,"typeDescription"),BF=E(le(se.union([kc,se.string])),"model"),qs=E(Ce,"mockEnabled"),k2=E(wr,"mockResultCount"),S2=E(F,
"mockResults"),E2=E(wr,"maxUserTurns"),x2=E(F,"steeringChips"),_2=E(Ce,"voiceInput"),A2=E(Ce,"speakReplies"),$2=E(F,"spe\
echLang"),R2=E(F,"inputPlaceholder"),I2=E(F,"mockReplies"),O2=E(F,"fetchUrl"),Ww=E(F,"prompt"),C2=E(F,"mockImageUrl"),N2=E(
F,"lyrics"),P2=E(wr,"durationSec"),D2=E(F,"mockAudioUrl"),M2=E(F,"audioSourceUrl"),j2=E(F,"language"),L2=E(F,"mockTransc\
ript"),WF=E(F,"sourceExpression"),U2=E(F,"publishDataType"),F2=E(F,"publishScope"),B2=E(F,"publishVariant"),W2=E(F,"scri\
pt"),HF=E(le(Wp),"functionName"),qF=E(F,"args"),VF=E(F,"signInFirst"),H2=E(le(se.array(se.string)),"refreshCallables"),q2=E(
F,"onSuccessNavigate"),V2=E(F,"successMessage"),z2=E(le(se.record(se.string,hb)),"nodeTypes"),Y2=E(F,"rootType"),K2=E(Ce,
"canAdd"),G2=E(Ce,"canEdit"),zF=E(le(Up),"textTransform"),J2=E(wr,"step"),YF=E(le(se.union([Fp,se.string])),"format"),KF=E(
le(se.union([Bp,se.string])),"idiom"),GF=E(F,"placeholderIcon"),Z2=E(le(Yp),"imageOutputOptions"),X2=E(F,"aiSystemPrompt\
Formula"),Q2=E(F,"userAvatarUid"),eN=E(Ce,"showCamera"),tN=E(Ce,"showFilePicker"),rN=E(Ce,"showSearch"),nN=E(Ce,"showEdi\
t"),aN=E(Ce,"showCommit"),iN=E(Ce,"multiple"),oN=E(wr,"maxSizeMb"),sN=E(F,"htmlTemplate"),lN=E(F,"purpose"),cN=E(le(se.union(
[sb,se.string])),"fieldType"),uN=E(le(se.record(se.string,gb)),"actions"),dN=E(F,"parameters"),pN=E(F,"returns"),fN=E(F,
"returnTypeHint"),JF=E(F,"pluginName"),ZF=E(le(se.array(wc)),"pluginParams"),XF=E(F,"roomKey"),hN=E(F,"displayName"),mN=E(
F,"identity"),QF=E(le(Hp),"mediaMode"),gN=E(le(ob),"displayMode"),yN=E(wr,"maxTiles"),vN=E(F,"focusIdentity"),bN=E(tb,"v\
ariant","inline"),wN=E(se.unknown,"imageSource"),TN=E(le(se.union([kc,se.string])),"model"),kN=E(le(se.union([kc,se.string])),
"model"),SN=E(le(se.union([nA,se.string])),"model"),EN=E(le(se.union([tA,se.string])),"model"),xN=E(le(se.union([rA,se.string])),
"model"),_N=E(se.unknown,"sourceExpression"),AN=E(eA,"variant","contained"),$N=E(Wp,"functionName"),RN=E(se.unknown,"arg\
s"),IN=E(se.unknown,"signInFirst"),ON=E(Tc,"size","medium"),CN=E(rb,"variant","basic"),NN=E(Up,"textTransform","none"),PN=E(
le(se.union([nb,se.string])),"variant"),DN=E(le(se.union([se.literal("checkbox"),se.literal("toggle")])),"variant"),MN=E(
Fp,"format","date"),jN=E(le(se.union([X_,se.string])),"variant"),LN=E(se.string,"placeholderIcon","person"),UN=E(se.string,
"roomKey"),FN=E(Hp,"mediaMode","video"),Ir=x(Ii.selectLabel,Ii.selectHidden,KC,(e,t,r)=>({label:e,hidden:t,place:r})),Kf=x(
GC,JC,ZC,(e,t,r)=>({layout:e,containerStyle:t,submitObjectType:r})),Vs=x(Ir,Rw,Iw,XC,QC,e2,t2,Ii.selectMissingRequired,Ii.
selectValidationError,(e,t,r,n,a,i,o,s,l)=>({...e,validation:t,required:r,help:n,placeholder:a,size:i,aiEnabled:o,missingRequired:s,
errorMessage:l})),BN=x(r2,n2,Vc,Ow,(e,t,r,n)=>({iterationLabel:e,nounLabel:t,icon:r,color:n})),zc=x(Ir,Kf,Ii.selectAppNodeVariant,
(e,t,r)=>({...e,...t,variant:r})),WN=x(zc,e=>({...e,variant:R("tabGroup")})),HN=x(zc,e=>({...e,variant:R("tab")})),qN=x(
zc,e=>({...e,variant:R("folder")})),e3=x(Ir,Kf,Vc,Cw,Nw,Pw,(e,t,r,n,a,i)=>({...e,...t,icon:r,hideHeader:n,nextLabel:a,finishLabel:i})),
VN=x(Ir,Kf,BN,bN,a2,i2,o2,s2,Dw,l2,(e,t,r,n,a,i,o,s,l,c)=>({...e,...t,...r,variant:n,showHeader:a,collapsible:i,collapsedByDefault:o,
actionMenu:s,reorderable:l,orderField:c})),zN=x(Ir,c2,u2,(e,t,r)=>({...e,hideTopBar:t,hideNav:r})),YN=x(Ir,d2,p2,Mw,jw,(e,t,r,n,a)=>({
...e,itemLabel:t,summary:r,min:n,max:a})),gn=x(Ir,Ii.selectFlowStepVariant,f2,Nw,Pw,Lw,h2,m2,g2,y2,v2,b2,w2,T2,(e,t,r,n,a,i,o,s,l,c,u,d,f,h)=>({
...e,variant:t,autoAdvance:r,nextLabel:n,finishLabel:a,actionLabel:i,idleTitle:o,idleDescription:s,runningTitle:l,runningDescription:c,
authTitle:u,authDescription:d,noCreditsTitle:f,noCreditsDescription:h})),KN=x(gn,Uw,wN,Fw,Bw,TN,qs,k2,S2,(e,t,r,n,a,i,o,s,l)=>({
...e,variant:R("aiQuery"),promptTemplate:t,imageSource:r,resultObjectType:n,typeDescription:a,model:i,mockEnabled:o,mockResultCount:s,
mockResults:l})),GN=x(gn,Uw,Fw,Bw,kN,E2,x2,_2,A2,$2,R2,qs,I2,(e,t,r,n,a,i,o,s,l,c,u,d,f)=>({...e,variant:R("aiChat"),promptTemplate:t,
resultObjectType:r,typeDescription:n,model:a,maxUserTurns:i,steeringChips:o,voiceInput:s,speakReplies:l,speechLang:c,inputPlaceholder:u,
mockEnabled:d,mockReplies:f})),JN=x(gn,O2,(e,t)=>({...e,variant:R("fetchData"),fetchUrl:t})),ZN=x(gn,Ww,SN,qs,C2,(e,t,r,n,a)=>({
...e,variant:R("imageGeneration"),prompt:t,model:r,mockEnabled:n,mockImageUrl:a})),XN=x(gn,Ww,N2,EN,P2,qs,D2,(e,t,r,n,a,i,o)=>({
...e,variant:R("audioGeneration"),prompt:t,lyrics:r,model:n,durationSec:a,mockEnabled:i,mockAudioUrl:o})),QN=x(gn,M2,xN,
j2,qs,L2,(e,t,r,n,a,i)=>({...e,variant:R("transcribe"),audioSourceUrl:t,model:r,language:n,mockEnabled:a,mockTranscript:i})),
eP=x(gn,_N,U2,F2,B2,(e,t,r,n,a)=>({...e,variant:R("publishData"),sourceExpression:t,publishDataType:r,publishScope:n,publishVariant:a})),
tP=x(gn,W2,(e,t)=>({...e,variant:R("script"),script:t})),Hw=x(Ir,AN,$N,RN,IN,Lw,H2,q2,V2,ON,Vc,(e,t,r,n,a,i,o,s,l,c,u)=>({
...e,variant:t,functionName:r,args:n,signInFirst:a,actionLabel:i,refreshCallables:o,onSuccessNavigate:s,successMessage:l,
size:c,icon:u})),qw=x(Vs,CN,NN,Ff,(e,t,r,n)=>({...e,variant:t,textTransform:r,value:n})),Vw=x(Vs,PN,Mw,jw,J2,VO,(e,t,r,n,a,i)=>({
...e,variant:t,min:r,max:n,step:a,value:i})),zw=x(Vs,DN,cw,(e,t,r)=>({...e,variant:t,value:r})),Yw=x(Vs,MN,Ff,(e,t,r)=>({
...e,format:t,value:r})),Kw=x(Vs,jN,LN,Z2,X2,Q2,eN,tN,rN,nN,aN,iN,oN,Bf,(e,t,r,n,a,i,o,s,l,c,u,d,f,h)=>({...e,variant:t,
placeholderIcon:r,imageOutputOptions:n,aiSystemPromptFormula:a,userAvatarUid:i,showCamera:o,showFilePicker:s,showSearch:l,
showEdit:c,showCommit:u,multiple:d,maxSizeMb:f,value:h})),Gw=x(Ir,sN,lN,cN,Rw,Iw,uN,cr,(e,t,r,n,a,i,o,s)=>({...e,htmlTemplate:t,
purpose:r,fieldType:n,validation:a,required:i,actions:o,value:s})),Jw=x(Ir,cr,(e,t)=>({...e,value:t})),Zw=x(Ir,dN,pN,fN,
cr,(e,t,r,n,a)=>({...e,parameters:t,returns:r,returnTypeHint:n,value:a})),Xw=x(Ir,cr,(e,t)=>({...e,value:t})),Qw=x(Ir,UN,
hN,mN,FN,gN,yN,vN,(e,t,r,n,a,i,o,s)=>({...e,roomKey:t,displayName:r,identity:n,mediaMode:a,displayMode:i,maxTiles:o,focusIdentity:s})),
rP=(e,t)=>{if(e.type.includes(":")||e.type in t)return e.type;let r=kb(e.type);if(r.variant!==void 0)return`${r.type}:${r.
variant}`;if(e.variant){let n=e.variant.includes(":")?e.variant.split(":")[0]:e.variant;return`${e.type}:${n}`}return e.
type};var Yc=x(K,q,(e,t)=>{let{rootType:r,nodeTypes:n}=Lf(t);if(hn(t))return r;let a=Yf(e,t.key);if(Ee(a)&&a.right)return rP(a.
right,n)}),nP=e=>e,eT=x(nP,st,(e,t)=>{let{nodeTypes:r}=e,n=r[t];if(n){let{allowedChildTypes:a,category:i="",icon:o,color:s,
label:l}=n;return{allowedChildTypes:a,name:t,category:i,icon:o,color:s,label:l}}return{allowedChildTypes:[],name:t,category:""}}),
As=x(q,Yc,(e,t="")=>eT(Lf(e),t)),aP=x(As,e=>e.allowedChildTypes),iP=x(q,aP,(e,t)=>t.map(r=>eT(Lf(e),r))),oP=x(Yc,As,Vc,(e,t,r)=>Ee(
r)&&r.right?r.right:t.icon||e||"objects"),sP=x(As,Ow,(e,t)=>Ee(t)&&t.right?t.right:e.color||"#616161"),Kc=x(K,q,(e,t)=>hn(
t)?xt(e,t.key):nw(t)?xt(e,`${t.key}.${t.node.name}`):[]),tT=x(Kc,e=>e.length>0),lP=x(q,tT,(e,t)=>!t&&!hn(e)),cP=x(xt,e=>e.
find(t=>t.node.type===vr)),rT=x(K,q,(e,t)=>{let{scope:r}=t;return r.node.type!==vr?0:1+rT(e,Bs(r))}),uP=x(K,st,(e,t)=>La(
e,t,ja)),dP=x(K,q,xf,(e,t,r)=>{let n=Yc(e,t.key);if(!n)return[];let a=As(e,r.key),i=[];a.allowedChildTypes.includes(n)&&
i.push("into");let o=uP(e,r.key);return o&&As(e,o.key).allowedChildTypes.includes(n)&&(i.push("before"),i.push("after")),
i}),t3=x(K,q,xf,(e,t,r,n)=>n,(e,t,r,n)=>{let a=dP(e,t.key,r.key),{mouseY:i,elementTop:o,elementBottom:s}=n,l=r.key;if(a.
length===0)return;let c=s-o,u=i-o<=10,d=s-i<=10,f=!u&&!d,h=i-o<=c/2,v=s-i<=c/2,b=a.includes("before"),T=a.includes("afte\
r");if(a.includes("into")&&f)return{target:l,action:"into",position:"center"};if(h&&b)return{target:l,action:"before",position:"\
top"};if(v&&T)return{target:l,action:"after",position:"bottom"}}),r3=Wc(Bn({include:ja,direction:"forward"})),n3=Wc(Bn({
include:ja,direction:"back"})),nT=x(K,P$,(e,t)=>Bn({include:ja,direction:t,traverseChildren:r=>{if(!ja(r))return!0;let n=Aw(
e,r.key);return Ee(n)&&!!n.right}})),a3=x(K,st,(e,t)=>Hs(e,t,nT(e,"forward"))),i3=x(K,st,(e,t)=>Hs(e,t,nT(e,"back"))),o3=x(
K,e=>Uf(e,"")),pP=e=>x(Uf,t=>O0(t,e,"output")),fP=x(K,q,(e,t)=>Ov(t)?t:La(e,t.key,Ov)),s3=x(K,fP,(e,t)=>{if(!t||!t.node.
submitObjectType)return;let{scope:r,node:n,key:a}=t,i=Uf(e,a),o=fn(e.def,n),s=d=>yr([r.key,`${o}$${d}`]),l=s("id"),c=s("\
createdAt"),u=s("createdBy");return{pointer:t,type:t.node.submitObjectType,idKey:l,createdAtKey:c,createdByKey:u,obj:i}}),
aT=x(K,pC,(e,t)=>fw(t,Bn({include:r=>{let n=pp(Vf(e,r.key),!1),a=!!pp(zf(e,r.key),void 0);return n||a}}))),hP=x(K,st,aT,
Hs),mP=(e,t)=>P(Rr(e,t))?void 0:hP(e,t),l3=x(K,st,aT,vw),gP=x(K,st,(e,t)=>vw(e,t,Bn({traverseParent:ps,include:r=>{if(r.
node.type!==Pi)return!1;let n=Bf(e,r.key);if(P(n)||Array.isArray(n.right))return!1;let{url:a,previewUrl:i}=n.right;return!a&&
!!i}}))),c3=x(K,gP,(e,t)=>t.flatMap(r=>{let n=Ke(Bf(e,r.key));return Array.isArray(n)?[]:[{pointerKey:r.key,value:n,imageOutputOptions:pp(
wC(e,r.key),void 0)}]})),yP=x(zc,we),vP=x(WN,we),bP=x(HN,we),wP=x(qN,we),TP=x(VN,we),kP=x(zN,we),SP=x(YN,we),EP=x(gn,we),
xP=x(KN,we),_P=x(GN,we),AP=x(JN,we),$P=x(ZN,we),RP=x(XN,we),IP=x(QN,we),OP=x(eP,we),CP=x(tP,we),NP=x(Hw,we),PP=x(qw,we),
DP=x(Vw,we),MP=x(zw,we),jP=x(Yw,we),LP=x(Kw,we),UP=x(Gw,we),FP=x(Jw,we),BP=x(Zw,we),WP=x(Xw,we),HP=x(Qw,we),iT=x(Fi,z2,Y2,
K2,G2,Dw,(e,t,r,n,a,i)=>({...e,nodeTypes:t,rootType:r,canAdd:n,canEdit:a,reorderable:i})),qP=x(iT,we),VP=x(K,q,(e,t)=>{let{
node:r,key:n}=t;switch(UA(r.type)){case Rs:let a=fC(e,n);return Ee(a)&&a.right==="stringArray"?Ew(e,n):qw(e,n);case Os:return zw(
e,n);case Is:let i=hC(e,n);return Ee(i)&&i.right==="intArray"?Sw(e,n):Vw(e,n);case Cs:return Yw(e,n);case Pi:return Kw(e,
n);case Ns:return qc(e,n);case vr:return r.isRepeating?$w(e,n):iT(e,n);case oa:return Gw(e,n);case xc:return xw(e,n);case Ni:
return Jw(e,n);case la:return Zw(e,n);case ca:return Xw(e,n);case Hr:return gn(e,n);case Ac:return Hw(e,n);case Zp:return Qw(
e,n);default:return Fi(e,n)}}),zP=x(K,qf,(e,t)=>{let r=Cw(e,t.key);return Ee(r)&&r.right===!0}),Bi=x(K,uw,(e,t)=>t.filter(
r=>{let n=Ha(e,r.key);return!(Ee(n)&&n.right)})),Nv={kind:"auto"},YP=40,KP=e=>e?.mode==="spatial",Ei=(e,t,r)=>{if(typeof r==
"number")return Number.isFinite(r)?r:void 0;if(typeof r!="string")return;if(!r.startsWith("@")){if(r.trim()==="")return;
let i=Number(r);return Number.isFinite(i)?i:void 0}let n=br(e,tf(r),t);if(!Ee(n))return;let a=n.right;return typeof a=="\
number"&&Number.isFinite(a)?a:void 0},GP=x(K,q,SC,(e,t,r)=>{if(!Ee(r))return;let n=r.right;if(!KP(n))return;let a=Ei(e,t.
key,n.cols);if(a===void 0)return;let i=Math.floor(a);if(i<1)return;let o=Ei(e,t.key,n.rows),s=o!==void 0&&Math.floor(o)>=
1?Math.floor(o):void 0,l=typeof n.rowHeight=="number"&&Number.isFinite(n.rowHeight)&&n.rowHeight>0?n.rowHeight:void 0,c=typeof n.
minColumnWidth=="number"&&n.minColumnWidth>0?n.minColumnWidth:YP;return{cols:i,rows:s,rowHeight:l,minColumnWidth:c}}),Pv=e=>e===
void 0?1:Math.max(1,Math.floor(e)),JP=(e,t)=>{let r=Math.min(Math.max(0,Math.floor(e.x)),t.cols-1),n=Math.max(0,Math.floor(
e.y)),a=Math.min(Pv(e.w),t.cols-r),i=Pv(e.h);return t.rows!==void 0&&(n=Math.min(n,t.rows-1),i=Math.min(i,t.rows-n)),a=Math.
max(1,a),i=Math.max(1,i),{kind:"placed",x:r,y:n,w:a,h:i}},ZP=x(K,q,(e,t,r)=>r,(e,t,r)=>{let n=t.node.place,a=Vp.is(n)?n:
void 0;if(!a)return Nv;let i=Ei(e,t.key,a.x),o=Ei(e,t.key,a.y);if(i===void 0||o===void 0)return Nv;let s=Ei(e,t.key,a.w),
l=Ei(e,t.key,a.h);return JP({x:i,y:o,w:s,h:l},r)}),XP=x(K,Bi,(e,t)=>t.flatMap(r=>Bc(r)?oT(r)?[]:xt(e,r.key).filter(n=>{let a=Ha(
e,n.key);return!(Ee(a)&&a.right)}):[r])),oT=e=>{var t,r;return((r=Fc((t=e.node.data)==null?void 0:t.span))==null?void 0:
r.mode)==="grid"},QP=x(Bi,e=>e.filter(t=>Bc(t)&&oT(t))),eD=x(K,Bi,(e,t,r)=>r,(e,t,r,n)=>n,(e,t,r,n)=>{let a=t.find(o=>Bc(
o)&&o.node.name===r);if(!a)return[];let i=[];return xt(e,a.key).forEach((o,s)=>{let l=Ha(e,o.key);if(Ee(l)&&l.right)return;
let c=ZP(e,o.key,n);c.kind==="placed"&&i.push({index:s,x:c.x,y:c.y})}),i}),u3=x(K,(e,t)=>t,(e,t,r)=>r,(e,t,r,n)=>n,(e,t,r,n)=>{
var a;let i=q(e,r),o=Fc((a=i.node.data)==null?void 0:a.span);if(!o||o.mode!=="grid")return[];let s=eD(e,t,o.slots,n);if(s.
length===0)return[];let l=tD(e,t,o.slots),c=s.map(d=>{let f=l[d.index];if(f===void 0)return;let h=br(e,o.axis,f);return Ee(
h)?h.right:void 0}),u=[];for(let d of xt(e,r)){let f=Ha(e,d.key);if(Ee(f)&&f.right)continue;let h=cr(e,d.key),v=Ee(h)?Op(
h.right):void 0;if(!v)continue;let b={start:v.start,end:v.end},T=[];s.forEach((k,S)=>{let $=c[S];$!==void 0&&Mf(b,$)&&T.
push(k.index)}),T.length>0&&u.push({recordKey:d.key,slots:T})}return KI(u,s)}),tD=(e,t,r)=>{let n=Bi(e,t).find(a=>Bc(a)&&
a.node.name===r);return n?xt(e,n.key).map(a=>a.key):[]};var rD=e=>typeof e=="object"&&e!==null&&"status"in e&&e.status==="running",nD=(e,t)=>rD(Ke(cr(e,t)))?xt(e,t).map(r=>r.key):
[],aD=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Dv=new WeakMap,iD=(e,t)=>{var r;let n=Dv.get(e);n||(n=new Map,Dv.set(e,
n));let a=n.get(t);if(a!==void 0)return a;let i;try{i=new RegExp(`(^|[^\\w$.])${aD(t)}\\s*\\??\\.\\s*(partial|ready)\\b`).
test((r=JSON.stringify(e))!=null?r:"")}catch{i=!0}return n.set(t,i),i},oD=(e,t)=>{if(xt(e,t).length>0)return!0;let{name:r}=q(
e,t).node;return r?iD(e.def,r):!1},Tt=(e,t)=>{let r=r0(e);return{...e,instance:{...r,...t}}},sD=new Set([hf,mf,kf,gf,Tf,
yf,wf,vf,bf,Sf,Pc]),sT=(e,t)=>{if(!sD.has(t.type)||!e.def||!Z0(e.def))return Mv(e,t);let r=lD(e);return uD(r,Mv(r,t))},lD=e=>{
let t=Br(e),r=Wr(e),n=t.filter(i=>Np.isLive(e,i)),a=r.filter(i=>Np.isLive(e,i));return n.length===t.length&&a.length===r.
length?e:Tt(e,{data:n,lengths:a})},cD=(e,t)=>{let r=Np.stampFor(e,t.pointer);if(r===t.stateStamp)return t;if(r===void 0){
let{stateStamp:n,...a}=t;return a}return{...t,stateStamp:r}},uD=(e,t)=>{if(t===e)return t;let r=new Set(Br(e)),n=new Set(
Wr(e)),a=!1,i=(l,c)=>{if(l.has(c))return c;let u=cD(t,c);return u!==c&&(a=!0),u},o=Br(t).map(l=>i(r,l)),s=Wr(t).map(l=>i(
n,l));return a?Tt(t,{data:o,lengths:s}):t},Mv=(e,t)=>{switch(t.type){case i0:return fD(e,t);case o0:return hD(e,t);case s0:
return mD(e,t);case l0:return gD(e,t);case c0:return yD(e,t);case hf:return vD(e,t.payload);case mf:return bD(e,t);case kf:
return uT(e,t.payload);case gf:return TD(e,t);case Tf:return pT(e,t.payload);case yf:return kD(e,t.payload);case wf:return SD(
e,t);case vf:return Pp(e,t.payload);case u0:return ED(e,t);case bf:return AD(e,t);case d0:return RD(e);case Sf:return ID(
e,t);case Pc:return hT(e,t);case p0:return t.payload.actions.reduce((r,n)=>sT(r,n),e)}},dD=(e,t)=>{let r=t.payload.pointerKey;
return q(e,r)},lT=(e,t)=>{let r=Rr(e,t);if(P(r)){console.warn(`[orgicore] ignoring write to unresolvable pointer "${t}" \
\u2014 the node is not declared on the current app def (${r.left}).`);return}return r.right},pD=e=>t=>t.pointer===e.pointer?
e:t,fD=(e,t)=>{let{appDef:r,appInstance:n}=t.payload;return{...e,def:r,instance:n}},hD=(e,t)=>{let{appInstance:r}=t.payload;
return{...e,instance:r}},mD=(e,t)=>{let{appDef:r}=t.payload;return{...e,def:r}},gD=(e,t)=>{let{data:r}=t.payload;return{
...e,context:{...e.context,...r}}},yD=(e,t)=>{let{repo:r}=t.payload;return{...e,repo:r}},cT=(e,t,r)=>{let n=Wr(e),a=df(e),
i={pointer:t,length:r};if(!a[t])return Tt(e,{lengths:[...n,i]});let s=n.map(l=>l.pointer===t?i:l);return Tt(e,{lengths:s})},
vD=(e,t)=>{let{value:r,pointerKey:n}=t,a=lT(e,n);if(!a)return e;let{key:i,scope:o,node:s}=a;if(s.isDerived)return e;let l=Br(
e),c={pointer:i,value:r},d=n0(e)[i];if(!d){let v=Af(e,o.key).reduce((b,T)=>{if(Oc(T.node)){let k=T.index+1,S=Bs(T),$=Ke(
Ba(e,S));if(k>$)return cT(b,S,k)}return b},e);return Tt(v,{data:[...l,c]})}if(d.value===r)return e;let f=l.map(pD(c));return Tt(
e,{data:f})},Gc=e=>(t,r,n)=>NR(e,t,r,n),bD=(e,t)=>{let r=lT(e,t.payload.pointerKey);if(!r)return e;let a=Br(e).filter(i=>i.
pointer!==r.key);return Tt(e,{data:a})},uT=(e,{pointerKey:t})=>{let r=wD(e,t),n=Br(e),a=Wr(e),i=n.filter(s=>!r.has(s.pointer)),
o=a.filter(s=>!r.has(s.pointer));return i.length===n.length&&o.length===a.length?e:Tt(e,{data:i,lengths:o})},wD=(e,t)=>{
let r=new Set,n=a=>{if(!r.has(a)){r.add(a);for(let i of xt(e,a))n(i.key)}};return n(t),r},dT=(e,t,r)=>{let n=[],a=new Set,
i=s=>{if(!a.has(s.key)){a.add(s.key),r(s)&&n.push(s.key);for(let l of xt(e,s.key))i(l)}},o=Rr(e,t);return Ee(o)&&i(o.right),
n},TD=(e,t)=>{let{node:r,isIteration:n,key:a}=dD(e,t),{index:i}=t.payload,o=Br(e),s=Wr(e),l=df(e);if(!r.isRepeating||n)return e;
let c=Gc(e),u=o.map(h=>{let{pointer:v}=h,b=sa(e,a,v);if(b>=i){let T=c(a,v,b+1);return{...h,pointer:T}}return h}),d=s.map(
h=>{let{pointer:v,length:b}=h;if(a===v)return{pointer:v,length:b+1};let T=sa(e,a,v);if(T>=i){let k=c(a,v,T+1),S=Fn(e,k);
return{length:b,pointer:Bs(S)}}return h}),f=Tt(e,{data:u,lengths:d});if(!l[a]){let h=Wr(f);return Tt(f,{lengths:[...h,{pointer:a,
length:1}]})}return f},Pp=(e,{pointerKey:t,toIndex:r})=>{let n=Fn(e,t),a=n.key;if(!n.node.isRepeating)return e;let i=Br(
e),o=Wr(e),s=Gc(e),l=n.index,c=Math.min(l,r),u=Math.max(l,r),d=i.map(h=>{let{pointer:v}=h,b=sa(e,a,v);if(b>=c&&b<=u){let T=b===
l?r:b>l?b-1:b+1,k=s(a,v,T);return{...h,pointer:k}}return h}),f=o.map(h=>{let{pointer:v}=h,b=sa(e,a,v);if(b>=c&&b<=u){let T=b===
l?r:b>l?b-1:b+1,k=s(a,v,T),S=Fn(e,k);return{...h,pointer:Bs(S)}}return h});return Tt(e,{data:d,lengths:f})},kD=(e,{fromIndex:t,
toIndex:r,pointerKey:n})=>{let a=Fn(e,n),i=a.key,o=Br(e);if(!a.node.isRepeating)return e;let s=Gc(e),l=o.map(c=>{let{pointer:u}=c,
d=sa(e,i,u);if(d===t||d===r){let h=s(i,u,d===t?r:t);return{...c,pointer:h}}return c});return Tt(e,{data:l})},pT=(e,{pointerKey:t})=>{
var r;let{scope:n,isIteration:a,key:i}=q(e,t);if(!a){let h=`${t}[`,v=Br(e).filter(T=>!T.pointer.startsWith(h)),b=Wr(e).filter(
T=>T.pointer!==t&&!T.pointer.startsWith(h));return Tt(e,{data:v,lengths:b})}let o=((r=Zr(e,i))==null?void 0:r.key)||"",s=Br(
e),l=Wr(e),c=n.index,u=Gc(e),d=s.flatMap(h=>{let{pointer:v}=h,b=sa(e,o,v);if(b===c)return[];if(b>c){let T=u(o,v,b-1);return{
...h,pointer:T}}return h}),f=l.flatMap(h=>{let{pointer:v,length:b}=h;if(o===v){let k=h.length-1;return k===0?[]:{pointer:v,
length:k}}let T=sa(e,o,v);if(T===c)return[];if(T>c){let k=u(o,v,T-1),S=Fn(e,k);return{length:b,pointer:Bs(S)}}return h});
return Tt(e,{data:d,lengths:f})},SD=(e,t)=>{let{pointerKey:r,toPointerKey:n,target:a}=t.payload,i=q(e,r),o=Zr(e,i.key);if(!o)
return e;let s=q(e,n);if(!ja(i)||!ja(s)||i.key===s.key)return e;if(a==="into"){let l=MO(s),c=q(e,l);if(o.key===c.key)return e;
let[u]=jv(e,i,o,c);return u}if(a==="before"||a==="after"){if(hn(s))return e;let l=Zr(e,s.key);if(!l)return e;let c=i.scope.
index,u=s.scope.index,d=a==="before"?-1:0,f=a==="after"?1:0;if(o.key===l.key){if(c===u)return e;let b=c<u?d:f,T=u+b;return T===
c?e:Pp(e,{pointerKey:i.key,toIndex:T})}let[h,v]=jv(e,i,o,l);if(e!==h){let b=u+f;return Pp(h,{pointerKey:v,toIndex:b})}}return e},
jv=(e,t,r,n)=>{let{key:a,scope:i}=t;if(dw(e,a,n.key))return[e,a];let o=i.index,s=Ke(Ba(e,n.key)),l=df(e),c=Br(e),u=Wr(e),
d=`${n.key}[${s}]`,f=c.flatMap(T=>{if(sa(e,r.key,T.pointer)===o){let S=T.pointer.replace(a,d);return[T,{...T,pointer:S}]}
return T}),h=u.flatMap(T=>{if(n.key===T.pointer){let k=T.length+1;return{pointer:T.pointer,length:k}}if(T.pointer.startsWith(
a)){let k=T.pointer.replace(a,`${n.key}[${s}]`);return[T,{pointer:k,length:T.length}]}return T}),v=Tt(e,{data:f,lengths:h});
if(!l[n.key]){let T=Wr(v);v=Tt(v,{lengths:[...T,{pointer:n.key,length:1}]})}return[pT(v,{pointerKey:a}),d]},ED=(e,t)=>{let{
pointerKey:r,args:n}=t.payload;return Tt(e,n===void 0?{cursor:r}:{cursor:r,cursorArgs:n})},xD=new Set(["script","publish\
Data"]),_D=(e,t)=>{let r=n0(e);return dT(e,t,n=>n.node.type===Hr&&typeof n.node.variant=="string"&&xD.has(n.node.variant)).
some(n=>{var a;let i=(a=r[n])==null?void 0:a.value;return typeof i=="object"&&i!==null&&i.status==="running"})},AD=(e,t)=>{
let{pointerKey:r,args:n}=t.payload;if(!r)return e;let a=pf(e),i=ff(e),o=u=>dT(u,r,d=>d.node.type===$s).filter(d=>!_D(u,d)).
reduce((d,f)=>uT(d,{pointerKey:f}),u);if(r===a&&$D(i,n))return o(e);let s=uf(e),l=a0(e),c=Tt(e,{navStack:a?[...s,a]:s,navStackArgs:a?
[...l,i]:l,cursor:r,cursorArgs:n});return o(c)},$D=(e,t)=>{let r=e??{},n=t??{},a=Object.keys(r),i=Object.keys(n);return a.
length!==i.length?!1:a.every(o=>r[o]===n[o])},RD=e=>{let t=uf(e),r=a0(e),n=t.slice(0,-1),a=r.slice(0,-1),i=t[n.length]||
cC(e),o=r[n.length];return Tt(e,{navStack:n,navStackArgs:a,cursor:i,cursorArgs:o})},fT=(e,t)=>{let r=q(e,t),{node:n,key:a,
scope:i}=r,o=n.pageSize;if(o===void 0)return;let s=typeof o=="number"?o:Ke(br(e,o,i.key))||0;if(s<=0)return;let l=n.maxLength,
c=l===void 0?void 0:typeof l=="number"?l:Ke(br(e,l,i.key)),u=c??1/0,d=n.data;if(dc(d)){let h=cr(e,a);if(Ee(h)&&Array.isArray(
h.right)){let v=h.right.length;u=c!==void 0?Math.min(v,c):v}}let f=Ke(Ba(e,a));return{key:a,pageSizeValue:s,currentLength:f,
totalLength:u}},hT=(e,t)=>{let{pointerKey:r,page:n}=t.payload,a=fT(e,r);if(!a)return e;let i=(n+1)*a.pageSizeValue;return cT(
e,a.key,i)},ID=(e,t)=>{let{pointerKey:r}=t.payload,n=fT(e,r);if(!n)return e;let{currentLength:a,totalLength:i,pageSizeValue:o}=n;
if(a>=i)return e;let s=Math.ceil(a/o)-1;return hT(e,{type:Pc,payload:{pointerKey:r,page:s+1}})},OD=(e=s$,t={},r)=>{let n={
def:e,context:t,repo:r},i=SR(l=>{n=sT(n,l)}),o=()=>n;return i.getState=o,{api:i,getState:o,sel:l=>(...c)=>l(n,...c)}},CD=(e,t={})=>{
let{api:r,sel:n}=e,a=n(Rr);r.initAppInstance();let i=(o,s="")=>{Object.entries(o).forEach(([l,c])=>{var u;if(c!==void 0){
let d=yr([s,l]),f=a(d);if(P(f)){if(String(f.left).endsWith("not found"))return;throw new Error(String(f.left))}let h=f.right;
if(h.node.isRecord&&Un.is(c)){let v=(u=h.node.recordKey)!=null?u:"key",b=h.node.recordValue;Object.entries(c).forEach(([
T,k],S)=>{i(typeof b=="string"?{[v]:T,[b]:k}:{[v]:T,...Un.is(k)?k:{}},`${d}[${S}]`)})}else h.node.isRepeating&&k_.is(c)?
c.forEach((v,b)=>{Au(v)?r.insertSlot(h.key,b):i(v,`${d}[${b}]`)}):h.node.isOwnScope?Un.is(c)&&i(c,`${d}[0]`):r.updateValue(
h.key,c)}})};i(t)};var[d3,ND,p3]=Li("App"),[f3,PD,h3]=Li("Pointer"),mT=(e={})=>Dt(e)?{pointerKey:e}:e;var Dp=(e,t)=>{let r=Yf(e,t.key);if(!Ee(r)||r.right===void 0)return;let n=r.right,a=Kc(e,t.key);if(a.length===0)return{...n};
let i=[];for(let o of a){let s=Dp(e,o);s&&i.push(s)}return{...n,_children:i}};var gT=(e,t)=>e.length===t.length&&e.every((r,n)=>Object.is(r,t[n])),yT=(e,t)=>Object.is(e,t)||Iu(e,t),DD=(e,t,r,n=yT)=>{
let a=(0,Hi.useRef)(void 0),i=()=>{let o=e.getState(),s=a.current;if(s&&s.state===o&&gT(s.inputs,r))return s.result;let l=t(
o),c=s&&n(s.result,l)?s.result:l;return a.current={state:o,inputs:r,result:c},c};return(0,Hi.useSyncExternalStore)(e.subscribe,
i,i)},MD=(e,t,r,n)=>{let a=(0,Hi.useRef)(void 0),i=()=>{let o=e.getState(),s=a.current,l=s&&gT(s.inputs,r)?s.snapshot:void 0,
c=iR(l,o,t,n);return c!==l&&(s&&yT(s.snapshot.result,c.result)&&(c.result=s.snapshot.result),a.current={inputs:r,snapshot:c}),
c.result};return(0,Hi.useSyncExternalStore)(e.subscribe,i,i)},[m3,g3]=Li("AppData",{ctx:{}}),y3={createAppInstance:Ou(),
toOutputData:r0};var jD=(e,t)=>{switch(t){case"@root":return wT(e);case"@parent":return e.parentAppContext;case"@self":return e}return vT(
e,t)},vT=(e,t)=>e.name===t?e:e.parentAppContext?vT(e.parentAppContext,t):null,bT=(e,t)=>t===void 0||e.namespace===t?e:e.
parent?bT(e.parent,t):null,Gf=(e="@self")=>{let t=ND(),r=jD(t,e);if(!r)throw new Error(`App context not found for search\
 param ${e}`);return r},LD=e=>{let{namespace:t,pointerKey:r}=mT(e),{name:n}=Gf(t),a=PD();if(r)return{namespace:n,pointerKey:r};
let i=bT(a,n);if(!i)throw new Error(`Pointer context not found for namespace ${n}`);return i},UD=(e,t)=>{let{store:r}=Gf(
t);return DD(r,e,[e])};var FD=(e,t)=>UD(e,t),qi=e=>t=>FD(e,t),BD=e=>LD(e).pointerKey,WD=(e,t)=>{let r=BD(t),{store:n}=Gf(mT(t).namespace);return MD(
n,a=>e(a,r),[e,r],r)},re=e=>t=>WD(e,t),v3=re(q),b3=re(uw),w3=re(Bi),T3=re(GP),k3=re(XP);var S3=re(QP);var E3=re(x(Ba,Ke));var x3=qi(pf),_3=qi(ff),A3=qi(bw),$3=qi(qf),R3=qi(zP),I3=qi(iC);var O3=re(Wf);var C3=re(VP),N3=re(qP);var P3=re(qC);var D3=re(cP),M3=re(rT),j3=re(Kc),L3=re(tT),U3=re(iP),F3=re(lP),B3=re(oP),W3=re(sP),H3=re(Yc),q3=re(VC),V3=re(mP);var wT=e=>{let{parentAppContext:t}=e;return t?wT(t):e};var z3=re(yP),Y3=re(vP),K3=re(bP),G3=re(wP),J3=re(TP),Z3=re(kP),X3=re(SP),Q3=re(EP),eB=re(xP),tB=re(_P),rB=re(AP),nB=re(
$P),aB=re(RP),iB=re(IP),oB=re(OP),sB=re(CP),lB=re(NP),cB=re(PP),uB=re(DP),dB=re(MP),pB=re(jP),fB=re(LP),hB=re(UP),mB=re(
FP),gB=re(BP),yB=re(WP),vB=re(HP);var[bB,wB]=Li("form");var Xf=e=>e,VD=V(Xf,e=>Ht(e,t=>t.name)),zD=V(Xf,e=>e.reduce((t,r)=>(t[r.name]={allowedChildTypes:[],icon:r.icon||"extens\
ion",color:r.color||"#9E9E9E",category:"plugins"},t),{})),YD=V(Xf,e=>e.map(t=>t.name)),KD=V(VD,st,(e,t)=>e[t]),GD=[Rs,Is,
Os,Pi,Cs,Ns,Ni,la,ca],JD=e=>{let t=[...GD,oa,"textContent","subsection",Ac,...YD(e)],r=zD(e),n=["appNode:folder",vs,la,ca];
return{app:{allowedChildTypes:n,icon:"dashboard",color:"#3468b2"},screen:{allowedChildTypes:["appNode:tabGroup","form","\
flow",vr,...t],icon:"laptop_mac",color:"#6c46b9",category:"layout"},form:{allowedChildTypes:[...t],icon:"edit_square",color:"\
#ba6d36",category:"layout"},"appNode:folder":{allowedChildTypes:n,icon:"folder",color:"#b8853d",label:"Folder"},"appNode\
:tabGroup":{allowedChildTypes:["appNode:tab"],icon:"tab_group",color:"#4650b9",category:"layout",label:"Tab Group"},"app\
Node:tab":{allowedChildTypes:[...t,vr],icon:"tab",color:"#5e66ba",label:"Tab"},content:{allowedChildTypes:[],icon:"html",
color:"#a6593f",category:"content",label:"Html Content"},textContent:{allowedChildTypes:[],icon:"newsmode",color:"#a1456\
3",category:"content"},subsection:{allowedChildTypes:["appNode:tabGroup","form","flow",vr,...t],icon:"mobile_layout",color:"\
#3686a1",category:"layout",label:"Container"},tree:{allowedChildTypes:[...t],icon:"account_tree",color:"#00695c",category:"\
layout"},flow:{allowedChildTypes:["flowStep:aiQuery","flowStep:aiChat","flowStep:fetchData","flowStep:imageGeneration","\
flowStep:audioGeneration","flowStep:transcribe","flowStep:publishData","flowStep:script","repeat","appNode:tabGroup","fo\
rm",...t],icon:"route",color:"#2e7d32",category:"layout",label:"Flow"},repeat:{allowedChildTypes:[vs],icon:"repeat",color:"\
#558b2f",category:"layout",label:"Repeat"},"flowStep:aiQuery":{allowedChildTypes:[...t],icon:"smart_toy",color:"#1565c0",
label:"AI Query Step"},"flowStep:aiChat":{allowedChildTypes:[],icon:"forum",color:"#0277bd",label:"AI Chat Step"},"flowS\
tep:fetchData":{allowedChildTypes:[],icon:"cloud_download",color:"#00838f",label:"Fetch Data Step"},"flowStep:imageGener\
ation":{allowedChildTypes:[],icon:"image",color:"#7b1fa2",label:"Image Generation Step"},"flowStep:audioGeneration":{allowedChildTypes:[],
icon:"music_note",color:"#b6488d",label:"Audio Generation Step"},"flowStep:transcribe":{allowedChildTypes:[],icon:"mic",
color:"#00695c",label:"Transcribe Step"},"flowStep:publishData":{allowedChildTypes:[],icon:"cloud_upload",color:"#4a148c",
label:"Publish Data Step"},"flowStep:script":{allowedChildTypes:[],icon:"code",color:"#5d4037",label:"Script Step"},callableButton:{
allowedChildTypes:[],icon:"smart_button",color:"#0277bd",category:"input",label:"Callable Button"},textInput:{allowedChildTypes:[],
icon:"text_fields",color:"#339199",category:"input"},numberInput:{allowedChildTypes:[],icon:"numbers",color:"#389475",category:"\
input"},booleanInput:{allowedChildTypes:[],icon:"check_box",color:"#ac3973",category:"input"},fileInput:{allowedChildTypes:[],
icon:"attach_file",color:"#a18636",category:"input"},temporalInput:{allowedChildTypes:[],icon:"schedule",color:"#8c47ae",
category:"input"},selectInput:{allowedChildTypes:[],icon:"arrow_drop_down_circle",color:"#ac4d39",category:"input"},variable:{
allowedChildTypes:[],icon:"data_object",color:"#5c8599",category:"special"},function:{allowedChildTypes:[],icon:"functio\
n",color:"#7b1fa2",category:"special"},const:{allowedChildTypes:[],icon:"pin",color:"#455a64",category:"special"},...r}},
ZD=e=>Wb({t:Hb({rootType:"app",nodeTypes:e,iterationLabel:"@(value.label || value.name || 'New ' + (value.variant || val\
ue.type)) + (value.isRepeating ? '[...]' : '')",nounLabel:"@value.variant || value.type",label:"App Config"})}),Lv={anonOnly:"\
public",hybrid:"public",userOnly:"private"},XD="data-degraded-node",QD=`<div ${XD}="true" role="alert" style="margin:8px\
 0;padding:8px 12px;border:1px solid #e6b800;border-radius:6px;background:#fff8e1;color:#8a6d00;font-size:0.875rem;">\u26A0\uFE0F \
This part of the page couldn't be displayed.</div>`,eM=e=>({type:oa,name:e,htmlTemplate:QD}),tM=Jc.intersection([Jc.partial(
{value:Sc}),Un]),rM=pP(tM),nM=e=>typeof e=="string"&&e.length>0?`unnamed_${e.replace(/[^A-Za-z0-9_]/g,"_")}`:"unnamed",aM=(e,t,r={})=>{
let n=(h,v=!1)=>{var b;let{t:T=[],value:k}=h,S=T.length>0?T.map(A=>n(A)):void 0,$;try{$=a(k)}catch(A){if(!r.lenient)throw A;
return eM((b=k.name)!=null?b:"unnamed")}let N={...$,...v||$.name?{}:{name:nM(k.id)},children:S};return N.submitObjectType&&
(N.children||(N.children=[]),N.children=[...N.children,...Bb()]),N},a=h=>{let v=i(h),b=_A.decode(v);if(W_(b))return b.right;
let T=H_(b.left),k=mp(b.left),S=b.left.some(N=>N.context.some(A=>A.key==="columnBreaks")),$='Check that your node has a \
valid "type" property.';throw S&&($="columnBreaks format mismatch. System expects number[] (e.g., [2, 5, 7]) but you pro\
vided responsive objects. Convert to legacy format or update types."),new Error(`\u{1F6A8} Design Node Error - ${T}
\u{1F4CD} Location: ${k||"root"}
\u{1F4A1} Fix: ${$}
\u{1F4CB} Node: ${JSON.stringify(v,null,2).substring(0,500)}`)},i=h=>{let v=o(h),{name:b="",id:T,...k}=v;return{name:b,...k}},
o=h=>{let{type:v,...b}=h,T=KD(t,v);if(T){let{parameters:S={},description:$,icon:N,image:A,...L}=b;if(S_.is(S))return{type:oa,
htmlTemplate:`@${v}(${T.parameters.map(B=>S[B.name||""]||"undefined").join(",")})`,pluginName:v,...L}}let k=kb(v);if(k.variant!==
void 0)return{type:k.type,variant:k.variant,...b};if(v==="image"||v==="textContent")return{type:oa,...b};if(!i$.is(v))throw new Error(
`Invalid node type: ${v}`);if(v===_c)return{...h,isRepeating:!0};if(v===Ec){let{appLogo:S,...$}=h,N={type:v,...$},A=N.authMode;
return A&&Lv[A]&&(N={...N,authMode:Lv[A]}),N}return h},s={def:ZD(JD(t)),instance:e},l=rM(s,"t");if(P(l))return Pe(`Inval\
id design node: ${l.left}`);let c=l.right,{value:u={type:"app",name:""},...d}=c,f={value:{...u,name:""},...d};try{return R(
n(f,!0))}catch(h){return Pe(w_(h))}},iM=e=>e!==void 0&&!(typeof e=="object"&&e!==null&&!Array.isArray(e)&&Object.keys(e).
length===0),ns=e=>{var t;if(!e||!e.data||e.data.length===0)return;let r=(t=e.data.find(o=>o.pointer==="value"))==null?void 0:
t.value,n=iM(r),i={def:Wb({t:Hb({rootType:"app",nodeTypes:{}})}),instance:e};if(n){let o=q(i,"t");return Dp(i,o)}else{let o=q(
i,"t"),s=Kc(i,o.key);if(s.length===0)return{type:"folder",name:""};let l=[];for(let c of s){let u=Dp(i,c);u&&l.push(u)}return{
type:"folder",_children:l}}},kT=e=>({versionId:e.versionId,apiVersion:e.apiVersion,minClientVersion:e.minClientVersion,appConfig:ns(
e.appConfig),users:ns(e.users),objectTypes:ns(e.objectTypes),objectInstances:ns(e.objectInstances),plugins:ns(e.plugins)}),
ST=(e,t,r,n)=>{let{_children:a,...i}=e;if(r.push({pointer:`${t}.value`,value:i}),a&&a.length>0){r.push({pointer:`${t}.ex\
panded`,value:!0});let o=`${t}.t`;n.push({pointer:o,length:a.length}),a.forEach((s,l)=>{let c=`${o}[${l}]`;ST(s,c,r,n)})}},
as=(e,t,r)=>{if(!e)return{};let n=[],a=[],{_children:i,...o}=e;o.type==="folder"&&Object.keys(o).length===1||n.push({pointer:"\
value",value:o}),i&&i.length>0&&(n.push({pointer:"expanded",value:!0}),a.push({pointer:"t",length:i.length}),i.forEach((c,u)=>{
ST(c,`t[${u}]`,n,a)}));let l={data:n,lengths:a};return t&&(l.cursor=t),r&&(l.navStack=r),l},oM=e=>({versionId:e.versionId,
apiVersion:e.apiVersion,minClientVersion:e.minClientVersion,appConfig:as(e.appConfig,e.appConfig?"t[0]":void 0),users:as(
e.users,e.users?"t[0]":void 0),objectTypes:as(e.objectTypes,e.objectTypes?"t[0]":void 0),objectInstances:as(e.objectInstances,
e.objectInstances?"t[0].t[0]":void 0),plugins:as(e.plugins,e.plugins?"t[0]":void 0)});var sM="\0ORGIGGLY_SANDBOXED_WIDGET\0",kB=kt.intersection([kt.type({kind:kt.literal("sandboxed-widget"),pluginName:kt.string,
params:kt.UnknownRecord}),kt.partial({embedsThirdPartyMedia:kt.boolean,connections:kt.array(Ub),widgetOwner:kt.string,widgetVersion:kt.number,
frameSize:Fb})]),lM=(e,t,{embedsThirdPartyMedia:r,connections:n,widgetOwner:a,widgetVersion:i,frameSize:o}={})=>{let s={
kind:"sandboxed-widget",pluginName:e,params:t,...r?{embedsThirdPartyMedia:!0}:{},...n?.length?{connections:n}:{},...a!==
void 0?{widgetOwner:a}:{},...a!==void 0&&i!==void 0?{widgetVersion:i}:{},...o!==void 0?{frameSize:o}:{}};return sM+JSON.
stringify(s)};var cM=({name:e,htmlTemplate:t,parameters:r,runtime:n,embedsThirdPartyMedia:a,connections:i,widgetOwner:o,widgetVersion:s,
frameSize:l})=>(...c)=>{let u=r.reduce((d,f,h)=>(d[f.name||`param${h}`]=c[h],d),{});return n==="sandboxed"?lM(e,u,{embedsThirdPartyMedia:a,
connections:i,widgetOwner:o,widgetVersion:s,frameSize:l}):String(OI(rf(t),u))},uM=e=>e.reduce((t,r)=>(t[r.name]=cM(r),t),
{});var dM=te.intersection([te.type({name:te.string}),Sc]),pM=te.intersection([Sc,Un]),fM=te.union([te.literal("text"),te.literal(
"number"),te.literal("boolean"),te.literal("temporal")]),SB=fM.types.map(e=>e.value);var hM=te.type({pointer:te.string,value:te.unknown}),mM=te.type({pointer:te.string,length:te.number}),is=te.partial({cursor:te.string,
navStack:te.array(te.string),data:te.array(hM),lengths:te.array(mM)}),EB=te.intersection([te.type({versionId:te.string,appConfig:is,
users:is,objectTypes:is,objectInstances:is,plugins:is}),te.partial({apiVersion:te.string,minClientVersion:te.number})]),
gM=te.intersection([te.type({id:te.string,pointer:te.string,type:te.union([te.literal("user"),te.literal("group")])}),te.partial(
{name:te.string,email:te.string,isAdmin:te.boolean,usernames:te.string})]);var yM=e=>e,ET=V(yM,e=>e.fields.filter(t=>g$.is(t))),xT=V(ET,e=>Ht(e,t=>t.name)),AB=V(xT,st,(e,t)=>e[t]),vM=e=>{let t=e.
map(_T).filter(ro);return ya(["name",...t]).map(n=>`value.${n}`).join(" || ")},_T=e=>{let t=xT(e),r=t.name||t.Name;if(r)
return r.name;let n=ET(e)[0];return n&&(n.type==="text"||n.type==="number")?n.name:"id"};var AT=["type","_scope","_groupKey"],$B=new Set(AT);var bM=e=>ro(e.type)&&ro(e.id),wM=e=>e,$T=V(wM,e=>e.types),RB=V($T,vM),TM=V($T,e=>Ht(e,t=>t.name)),kM=V(TM,st,(e,t)=>e[t]),
IB=V(kM,e=>e&&_T(e));var RT=e=>e,SM=V(RT,e=>e.nodes),EM=V(RT,e=>e.plugins),CB=V(SM,EM,(e,t)=>ya([...e.map(r=>r.name),...t.map(r=>r.name)]));var xM=(e,t)=>({metaModel:e,repo:{objects:t}}),_M=e=>e,zs=e=>V(_M,t=>{let{data:r=[]}=t??{};return r.map(n=>_u(n.value)?{
...n.value,pointer:n.pointer}:n.value).filter(e.is)}),AM=zs(SA),$M=zs(pM),RM=zs(m$),DB=zs(dM),Qf=zs(gM),IT=e=>e,OT=(e,{lenient:t}={})=>{
let r=e.versionId,n=e.apiVersion,a=RM(e.plugins),i=$M(e.objectInstances).filter(bM),o=aM(e.appConfig,a,{lenient:t});return P(
o)?o:R({appConfig:o.right,users:e.users,objectTypes:AM(e.objectTypes),objectInstances:i,plugins:a,versionId:r,apiVersion:n})},
IM=V(IT,e=>OT(e)),MB=V(IT,e=>OT(e,{lenient:!0})),CT=e=>e,OM=V(CT,e=>({types:e.objectTypes})),jB=V(CT,OM,(e,t)=>xM(t,e.objectInstances)),
Zc=e=>e,NT=e=>{let[t]=Ic(e);return t},eh=e=>e.replace(/\.?value$/,""),PT=V(Qf,e=>Ht(e,t=>eh(t.pointer)));var th=V(Zc,PT,st,(e,t,r)=>{let n=t[r];if(!n)return;let{id:a,name:i=a,type:o,isAdmin:s}=n;if(o!=="group")return;let l=r?
th(e,NT(r)):void 0;return{id:a,name:i,parent:l,isAdmin:s}}),CM=V(Zc,PT,st,(e,t,r)=>{let n=t[r];if(!n)return;let{id:a,name:i=a,
email:o,type:s,isAdmin:l}=n;if(s!=="user"||!o)return;let c=th(e,NT(r));return{id:a,name:i,email:o,parent:c,isAdmin:l}}),
DT=V(Qf,e=>Sn(e,t=>t.type)),MT=V(Zc,DT,(e,t)=>(t.user||[]).flatMap(({pointer:a})=>{let i=CM(e,eh(a));return i?[i]:[]})),
LB=V(Zc,DT,(e,t)=>t.group.flatMap(({pointer:n})=>{let a=th(e,eh(n));return a?[a]:[]})),NM=V(MT,e=>Ht(e,t=>t.email)),PM=V(
MT,e=>Ht(e,t=>t.name)),UB=V(PM,st,(e,t)=>e[t]),FB=V(NM,st,(e,t)=>e[t]),Uv=e=>(e??"").split(/[\s,]+/).map(t=>t.trim().toLowerCase()).
filter(t=>t&&t!=="anon"),BB=V(Qf,st,(e,t)=>{var r;let n=t.trim().toLowerCase();if(!n||n==="anon")return;let a=e.find(i=>i.
type==="user"&&Uv(i.usernames).includes(n));if(a)return{id:a.id,name:(r=a.name)!=null?r:a.id,usernames:Uv(a.usernames)}});var WB=29*24*60*60*1e3;var jT=["flowStep:script","content:data-script","content:action"],Ys=[{name:"publishData",async:!0,signature:'publishDat\
a({type: string, data: object | object[], scope?: "global" | "user" | "variant" | "group", variant?: string, groupKey?: \
string}): {id: string, ...} | [{id: string, ...}, ...]',description:'Publishes one record (when `data` is an object) or \
N records (when `data` is an array of objects) of the given object type. Returns the created record(s) with server-stamp\
ed `id`, `createdAt`, `createdBy` fields populated. Use the returned `id` to link related records \u2014 e.g. stamp a parent\'\
s id into each child by including it in the child\'s object literal. `scope` must match the partition the type is bound a\
t, and defaults to `"global"`: `"user"` writes the signed-in user\'s own partition, `"variant"` needs a `variant` key, an\
d `"group"` needs a `groupKey` naming which group to write into (a member can be in several at once, so it is never infe\
rred \u2014 a group publish with no key is refused rather than falling back to the shared collection).',availableIn:["fl\
owStep:script","content:data-script","content:action"],examples:['post = publishData({type: "TravelPost", data: {AuthorI\
d: whoAmI, Details: comment}})','publishData({type: "Photo", data: photos.map((p) => ({Image: p.url, postId: post.id}))}\
)',`publishData({type: "Prediction", data: $rows('matchRows').map((r) => ({id: r.id, score: r.score}))})`,'publishData({\
type: "CardState", data: {cardId: card.id, box: 2}, scope: "user"})','publishData({type: "Expense", data: {amount: total\
, paidBy: whoAmI}, scope: "group", groupKey: currentTab})']},{name:"createGroup",async:!0,signature:"createGroup({groupK\
ey: string, inviteCode?: string}): {groupKey: string, changed: boolean, role: string, addedAt: string}",description:'Cre\
ates a membership group in this org and enrols the caller as its first `owner`, so they can immediately read and write t\
he group\'s `scope: "group"` data. Pass an `inviteCode` to mint a shareable join credential at the same time. Idempotent \
for the owner \u2014 calling it again returns the existing membership with `changed: false`, so a flow step the user can re-e\
nter is safe. Another user hitting an existing key is refused. Use this for a "start a new shared thing" step: a trip ta\
b, a household, a team.',availableIn:["flowStep:script","content:data-script","content:action"],examples:['tab = createG\
roup({groupKey: "tab-" + generateId(6), inviteCode: code})',"createGroup({groupKey: slug(tripName)})"]},{name:"joinGroup",
async:!0,signature:"joinGroup({inviteCode?: string, groupKey?: string, claimEmail?: string}): {groupKey: string, changed\
: boolean, role: string, addedAt: string, matchedBy?: string}",description:'Admits the caller to an existing group so it\
s `scope: "group"` data becomes readable and writable for them. Either an `inviteCode` (the code itself is the credentia\
l \u2014 enough on its own) or a `groupKey` plus the `claimEmail` the caller was invited under, which is matched against thei\
r signed-in identity. Returns `matchedBy` naming which invitation matched, and `changed: false` when they were already a\
 member, so re-running is safe. The caller\'s account is what gets recorded, so they must be signed in \u2014 an invitation ca\
n be addressed to an email or handle, but access is keyed on the account that claims it.',availableIn:["flowStep:script",
"content:data-script","content:action"],examples:["joined = joinGroup({inviteCode: enteredCode})","joinGroup({groupKey: \
$args.tab, claimEmail: myEmail})"]},{name:"leaveGroup",async:!0,signature:"leaveGroup({groupKey: string}): {groupKey: st\
ring, changed: boolean}",description:'Removes the caller from a group, which revokes their access to its `scope: "group"\
` data \u2014 the group\'s records drop out of `$data` for them. It deletes nothing: the other members keep the group and ever\
ything in it, so tombstone or un-claim your own records first if the flow calls for it. Leaving a group you are not in s\
ucceeds with `changed: false`, so a re-entered step is safe. Use this for a "leave this tab / household / team" step.',availableIn:[
"flowStep:script","content:data-script","content:action"],examples:["leaveGroup({groupKey: curTabId})"]},{name:"setAppVa\
lue",async:!0,signature:"setAppValue(key: string, value: any): void",description:"Writes an app-level value to the given\
 pointer key (relative to the app root). The value persists across reloads via the existing localStorage AppInstance rai\
l. Use this for 'remember who I am' / 'remember last choice' identity write-back \u2014 at the end of a flow, or straight fro\
m a Content action's script.",availableIn:["flowStep:script","content:data-script","content:action"],examples:['setAppVa\
lue("whoAmI", AuthorId)']},{name:"setPresenceContext",async:!0,signature:"setPresenceContext(value: string | null): void",
description:"Tells the signed-in user's friends what they are doing in this app, beside the platform's own record of whi\
ch app they have open \u2014 e.g. the room code of the game they're in, so a friend can join it. `value` is a string of at mo\
st 256 characters; `null` clears it. Only friends can read it, and it lasts for this page: opening another app starts wi\
thout it. It does nothing for a visitor who isn't signed in, signed in with a name and PIN, or has no friends yet, so ca\
ll it unconditionally. There is no invite or notification: a friend's app reads it and decides what to show.",availableIn:[
"flowStep:script","content:data-script","content:action"],examples:["setPresenceContext(roomCode)","setPresenceContext(n\
ull)"]},{name:"clearValues",async:!0,signature:"clearValues(...names: string[]): void",description:"Wipes everything the\
 user has entered under each NAMED node \u2014 its own value, every descendant field, and every slot of a repeating section \u2014\
 in one atomic update. Names resolve like a formula read: this node's scope outward, then any name unique across the app\
 (an ambiguous name throws and nothing is cleared). Names only \u2014 unlike `setValues`, a pointer key such as `rows[0].qty`\
 is not accepted. Use it to reset a section for a fresh round \u2014 e.g. a game's per-round inputs when a new game starts, w\
hich otherwise keep last game's typing because the slots reuse the same index.",availableIn:["flowStep:script","content:\
data-script","content:action"],examples:['clearValues("lineSlots")','clearValues("answers", "notes"); setAppValue("roomC\
ode", newCode)']},{name:"sendToWidget",async:!0,signature:"sendToWidget(widgetName: string, command: string, args?: obje\
ct): void",description:"Tells a sandboxed widget on the screen to DO something \u2014 e.g. `spotifyplayer`'s `play` / `stop` \
\u2014 so a button outside the widget can drive it. `widgetName` is the widget node's name, resolved like a formula read (an \
unknown or ambiguous name throws); which commands exist, and their args, is up to each widget. The command is delivered \
at once, BEFORE any value this same script just set reaches the widget as a parameter \u2014 so pass everything the command n\
eeds in `args` rather than relying on a `setValues` a line earlier. A widget that isn't showing (hidden, or on another s\
creen) ignores it. No reply comes back. Runs in preview too.",availableIn:["flowStep:script","content:data-script","cont\
ent:action"],examples:['sendToWidget("player", "play", {trackUri: q.uri, startMs: q.startMs, lengthMs: 3000})','sendToWi\
dget("player", "stop"); navigate("results")']},{name:"navigate",async:!0,signature:"navigate(pointerKey: string, args?: \
object): void",description:"Moves the app cursor to the given screen/section pointer key. Both forms push \u2014 a nav-stack \
entry (Back returns to the caller) plus a reset of any flow state under the target, exactly like an `<a>` link. The opti\
onal `args` object additionally exposes its values as `$args.<key>` on the destination screen \u2014 pair with `byId('Type', \
$args.id)` on the destination to land on a record you just created. From a content action's script, call it as the last \
statement \u2014 a preceding setAppValue(...) is the preselect-then-navigate idiom.",availableIn:["flowStep:script","con\
tent:data-script","content:action"],examples:['navigate("home")','navigate("matchDetail", {founderId: newFounder.id})']},
{name:"replaceScreen",async:!0,signature:"replaceScreen(pointerKey: string, args?: object): void",description:"Swaps the\
 current screen for the given screen/section pointer key WITHOUT adding a back-stack entry and WITHOUT resetting flow st\
ate under the target \u2014 Back returns to wherever the caller came from. Use for redirect-style moves (a landing screen tha\
t forwards to the right tab). Prefer `navigate` for ordinary drill-down: replacing into a screen that contains a flow re\
-shows the flow's last completed step instead of a fresh run.",availableIn:["flowStep:script","content:data-script","con\
tent:action"],examples:['replaceScreen("home")','replaceScreen("tabDetail", {id: $params.id})']},{name:"back",async:!0,signature:"\
back(): void",description:'Goes back one nav-stack entry \u2014 exactly what the Back button (or a legacy `href="@pop"`) does\
. Takes no arguments. A Back/Cancel control in a content template is an action whose script is just `back()`.',availableIn:[
"flowStep:script","content:data-script","content:action"],examples:["back()"]},{name:"updateData",async:!0,signature:"up\
dateData({type: string, id: string, patch: object}): {id: string, ...}",description:"Partial-updates an existing record \
by id. Reads the current record from $data, shallow-merges `patch` over it, and writes back via the same path the Form n\
ode's publish button uses \u2014 so create/update/edit-by-form/edit-by-script all converge on one backend op. Returns the mer\
ged record. Throws if no record of that type+id is currently loaded in $data (or, for a type with `keepDeleted`, in `$de\
leted`: `patch: {isDeleted: false}` restores a deleted record). Object property shorthand is supported: `{Name, Role}` m\
eans `{Name: Name, Role: Role}` (and `id` means `id: id`), so a patch built from same-named scope variables stays concis\
e.",availableIn:["flowStep:script","content:data-script","content:action"],examples:['updateData({type: "Post", id: post\
.id, patch: {Content: newContent}})','updateData({type: "Traveller", id, patch: {Name, Role, Bio}})']},{name:"deleteData",
async:!0,signature:"deleteData({type: string, id: string | string[]}): void",description:"Soft-deletes one record (when \
`id` is a string) or N records (when `id` is an array of strings) by setting `isDeleted: true`. Records remain in storag\
e with their fields preserved, but a deleted record leaves `$data` at once, for every visitor: there is no need to filte\
r on `isDeleted`. To offer a bin or an undo, set `keepDeleted: true` on the object type: its deleted records are then re\
adable as `$deleted.<Type>`, and `updateData({type, id, patch: {isDeleted: false}})` restores one. Without it the app ca\
nnot list or restore its deleted records (the owner still can, with the CLI's data restore). Cascades through declared p\
arent relations: every loaded record of an object type whose `parent: {type, idField}` points at a deleted record is sof\
t-deleted too, recursively, children before parents \u2014 so do NOT filter and delete children by hand when the child type d\
eclares `parent`. Only children currently loaded in $data are found, so the child type must be declared as a data source\
 by some node. Restoring a parent does not restore its children. To remove records permanently, use `hardDelete`. Throws\
 if any referenced record is not currently loaded in $data.",availableIn:["flowStep:script","content:data-script","conte\
nt:action"],examples:['deleteData({type: "Post", id: post.id})','deleteData({type: "Photo", id: photos.map((p) => p.id)}\
)','deleteData({type: "Post", id: id}) // Photo declares parent: {type: "Post", idField: "postId"}, so its photos go too']},
{name:"deleteFile",async:!0,signature:"deleteFile(url: string | string[]): void",description:"Permanently deletes an upl\
oaded file (an image a `fileInput` stored, by its URL) from this org's Storage \u2014 the blob a record field points at, not \
the record. Opt in for records that are genuinely gone: `deleteData` is a soft delete that keeps the record in storage, \
so calling `deleteFile` beside it means the photo is gone even if the record is ever recovered. Only files under THIS or\
g's own upload prefix are touched; any other URL (a web-search pick, another org's file, an empty field) is silently ski\
pped, never an error, so it is safe to call unconditionally. A file that is already gone is tolerated. Accepts an array \
for multi-file fields.",availableIn:["flowStep:script","content:data-script","content:action"],examples:['deleteData({ty\
pe: "Event", id: id}); deleteFile(Pic); navigate("calendar")',"deleteFile(photos.map((p) => p.url))"]},{name:"hardDelete",
async:!0,signature:"hardDelete({type: string, id: string | string[]}): {deleted: {type, id}[], notFound: string[], blobs\
Deleted: string[], blobsSkippedShared: string[]}",description:"PERMANENTLY removes records \u2014 irreversible, unlike `delet\
eData`'s restorable soft delete. Runs on the server: removes every stored copy (a record and its soft-delete tombstone a\
like), cascades through declared parent relations across ALL stored records (not just those loaded in $data, so the chil\
d type needs no data source), and deletes this org's own uploaded files that no surviving record, realtime record or con\
fig still references (a file shared with something that survives is kept and reported in `blobsSkippedShared`). Only an \
org admin, or the user who created every named record, may call it; cascaded children go with their parent whoever made \
them. Refuses realtime-rail types, and throws for an embedded type (nothing on the server to delete \u2014 use `deleteData`).\
 Unknown ids are reported in `notFound`, not thrown. Prefer `deleteData` unless the records must really be gone (persona\
l data, a mistaken import).",availableIn:["flowStep:script","content:data-script","content:action"],examples:['hardDelet\
e({type: "Post", id: post.id})','r = hardDelete({type: "Game", id: gameIds}); navigate("home")']},{name:"setRealtime",async:!0,
signature:"setRealtime(path: string, value: object): {ownerUid: string, ...}",description:"Creates or replaces ONE realt\
ime record at `path` (shaped `{Type}/{recordId}`, relative to the org's realtime root), reflecting live to every subscri\
ber of that type. `value` must be an object; it is stamped with your `ownerUid`, and security rules let you write only r\
ecords you own. The record's id IS the final path segment, so any `id` (and `type`) field in `value` is ignored \u2014 spread\
ing a record read from `$data` is safe. It REPLACES the whole record: a field you leave out is deleted, so to change som\
e fields of an existing record use `updateRealtime` instead. Use it to create fixed-id records (a game room keyed by its\
 code, a player keyed by identity); it stamps the `createdAt` that cleanup timers key on.",availableIn:["flowStep:script",
"content:data-script","content:action"],examples:['setRealtime("Game/" + roomCode, {phase: "lobby", hostId: whoAmI})','s\
etRealtime("Player/" + whoAmI, {name, gameId: roomCode})']},{name:"updateRealtime",async:!0,signature:"updateRealtime(pa\
th: string, patch: object): {ownerUid: string, ...patch}",description:"MERGES `patch` into ONE realtime record at `path`\
 (shaped `{Type}/{recordId}`, relative to the org's realtime root), reflecting live to every subscriber of that type. Fi\
elds `patch` doesn't mention are KEPT \u2014 the safe way to change some fields of an existing record (a game's `phase`, a pl\
ayer's score) without re-listing the rest. Shallow: each top-level key replaces that field whole (a nested object is not\
 merged into), and a `null` value deletes the field. Keys may not contain `/`, and `patch` must have at least one field;\
 `id`/`type` are ignored. Security rules let you update only records you own. Create the record with `setRealtime` first\
: a merge onto a missing path does create it, but without the `createdAt` stamp cleanup timers key on. Returns the patch\
 as written (with your `ownerUid`), not the whole merged record.",availableIn:["flowStep:script","content:data-script","\
content:action"],examples:['updateRealtime("Game/" + roomCode, {phase: "playing", round: 1})','updateRealtime("Player/" \
+ whoAmI, {score: me.score + 1})']},{name:"pushRealtime",async:!0,signature:"pushRealtime(path: string, value: object): \
{id: string, ownerUid: string, ...}",description:"Appends a NEW realtime record under the collection `path` (shaped `{Ty\
pe}`) with a server-generated id, reflecting live to every subscriber of that type. `value` must be an object; it is sta\
mped with your `ownerUid`. Returns the record with its new `id` \u2014 use it to link related records. Use for append-only co\
llections (chat messages, submissions) where you don't choose the id.",availableIn:["flowStep:script","content:data-scri\
pt","content:action"],examples:['msg = pushRealtime("ChatMessage", {text: comment, gameId: roomCode})','entry = pushReal\
time("Drawing", {url: image.url, gameId: roomCode})']},{name:"removeRealtimeOnDisconnect",async:!0,signature:"removeReal\
timeOnDisconnect(path: string): void",description:"Registers a server-side rule that DELETES the realtime record at `pat\
h` (shaped `{Type}/{recordId}`, relative to the org's realtime root) when this client's connection drops \u2014 e.g. the tab \
closes or the network is lost. Call it right after `setRealtime` creates the record you want auto-cleaned (a player keye\
d by identity), so a player who leaves vanishes from the live roster instead of stranding it. You may only auto-remove r\
ecords you own. The deletion is queued by the realtime server and fires on disconnect, not immediately \u2014 it is the wrong\
 tool for removing a record right now.",availableIn:["flowStep:script","content:data-script","content:action"],examples:[
'setRealtime("Player/" + pid, {name, gameId: roomCode}); removeRealtimeOnDisconnect("Player/" + pid)']},{name:"removeRea\
ltime",async:!0,signature:"removeRealtime(path: string): void",description:"Immediately DELETES the realtime record at `\
path` (shaped `{Type}/{recordId}`, relative to the org's realtime root), reflecting live to every subscriber of that typ\
e. Unlike `removeRealtimeOnDisconnect` (which fires only when the connection drops), this removes the record right now. \
Security rules let you delete a record you own, or \u2014 for the org's creator \u2014 any realtime record in your own org (so an \
owner can clean up old game rooms). Use for an admin/owner 'delete this room' control.",availableIn:["flowStep:script","\
content:data-script","content:action"],examples:['removeRealtime("Game/" + roomCode)','removeRealtime("ChatMessage/" + m\
sgId)']},{name:"advanceFlow",async:!0,signature:"advanceFlow(): void",description:"Advances the enclosing flow to its ne\
xt step \u2014 and finishes (closes) the flow when called on the last step. Only valid from a Content script (a declared acti\
on or a legacy `data-script`) rendered INSIDE a flow; it lets you replace the built-in Next/Finish button with your own \
control (pair with the flow's `hideNav`/`hideTopBar` options for a chrome-less, custom-driven flow). Advancing into an a\
uto-running step (e.g. a `flowStep:script`) triggers that step, so this is also how a custom 'Submit' button kicks off t\
he flow's final script. Throws if called outside a flow.",availableIn:["content:data-script","content:action"],examples:[
"advanceFlow()"]},{name:"leaveVideoRoom",async:!0,signature:"leaveVideoRoom(): void",description:"Leaves the app's activ\
e video call, if one is active. A `videoRoom` node's call outlives screen navigation (multiple nodes can share one call \
across screens), so leaving is never automatic \u2014 call this explicitly wherever a script means for video to actually end,\
 e.g. a 'leave game' or 'back to the start' action. Safe to call even when no call is active (no-op, does not throw).",availableIn:[
"flowStep:script","content:data-script","content:action"],examples:['setAppValue("roomCode", ""); leaveVideoRoom(); navi\
gate("home")']},{name:"endVideoRoom",async:!0,signature:"endVideoRoom(): void",description:"End the video call for EVERY\
ONE in the room, not just this device. Only whoever started the room may do this \u2014 the platform refuses anyone else \u2014 so\
 gate the control on your own host check too. Unlike leaveVideoRoom, this is final: nobody can rejoin the same room afte\
rwards. Use it for a deliberate 'we're done' at the end of a session; use leaveVideoRoom when one person is stepping out\
.",availableIn:["flowStep:script","content:data-script","content:action"],examples:['endVideoRoom(); navigate("home")']},
{name:"spotifyIsConnected",async:!0,signature:"spotifyIsConnected(): boolean",description:'True when the person running \
the script has connected their own Spotify account (at orgiggly.com/connect/spotify). Read-only, so it also works in pre\
view. Scripts have no `if`, so store the result and let a formula decide what to show \u2014 e.g. a "Connect Spotify" prompt.',
availableIn:["flowStep:script","content:data-script","content:action"],examples:['ok = spotifyIsConnected(); setAppValue\
("spotifyReady", ok)']},{name:"spotifySearchTracks",async:!0,signature:"spotifySearchTracks(songs: {title: string, artis\
t?: string}[], options?: {limit?: number}): {uri: string, id: string, title: string, artist: string, artists: string[], \
album: string, albumType: string, year: number | null, artUrl: string | null, durationMs: number, explicit: boolean}[][]",
description:"Looks every song up on the viewer's connected Spotify account and returns ONE candidate list per song, in t\
he same order \u2014 an empty list when nothing matched (a miss never throws). Batch by design: a script has no loops and can\
not call an async host inside `map`, so pass the whole list in one call, then pick the best candidate per song with ordi\
nary formulas or a `function` node (prefer the matching artist; avoid live, remix, karaoke and cover versions). `limit` \
is candidates per song: default 5, at most 10. Throws \"Connect Spotify first (orgiggly.com/connect/spotify)\" when the vi\
ewer hasn't connected. Read-only, so it also runs in preview.",availableIn:["flowStep:script","content:data-script","con\
tent:action"],examples:["results = spotifySearchTracks(songs.map((s) => ({title: s.title, artist: s.artist})))",'results\
 = spotifySearchTracks([{title: "Mr. Brightside", artist: "The Killers"}], {limit: 3}); setAppValue("firstUri", results[\
0][0].uri)']},{name:"spotifyListPlaylists",async:!0,signature:"spotifyListPlaylists(): {id: string, name: string, trackC\
ount: number, imageUrl: string | null}[]",description:"The viewer's Spotify playlists that a quiz can be built from: the\
 ones they own or collaborate on (Spotify won't let an app read the tracks of any other playlist, followed ones included\
). Feed it to a `selectInput`'s `pickerValues` (ids are strings) and pass the chosen id to `spotifyPlaylistTracks`. Thro\
ws \"Connect Spotify first (orgiggly.com/connect/spotify)\" when the viewer hasn't connected, and \"Reconnect Spotify to us\
e your playlists\" when they connected before playlists were supported. Read-only, so it also runs in preview.",availableIn:[
"flowStep:script","content:data-script","content:action"],examples:["spotifyListPlaylists()",'lists = spotifyListPlaylis\
ts(); setAppValue("playlistCount", length(lists))']},{name:"spotifyPlaylistTracks",async:!0,signature:"spotifyPlaylistTr\
acks(playlistId: string): {uri: string, id: string, title: string, artist: string, artists: string[], album: string, alb\
umType: string, year: number | null, artUrl: string | null, durationMs: number, explicit: boolean}[]",description:"The t\
racks of one of the viewer's playlists, in playlist order and in the same shape as a `spotifySearchTracks` candidate (po\
dcast episodes and local files are left out; up to 500 tracks). `playlistId` is an id from `spotifyListPlaylists`, a `sp\
otify:playlist:\u2026` URI or an open.spotify.com link. Shuffle with `shuffle(tracks, now())` to pick at random. Throws the s\
ame Connect / Reconnect errors as `spotifyListPlaylists`, and a clear error for a playlist the viewer neither owns nor c\
ollaborates on. Read-only, so it also runs in preview.",availableIn:["flowStep:script","content:data-script","content:ac\
tion"],examples:["tracks = spotifyPlaylistTracks(playlistId); picks = shuffle(tracks, now()).slice(0, 10)"]},{name:"spea\
k",async:!0,signature:"speak(text: string, lang?: string, rate?: number): void",description:'Speaks `text` aloud via the\
 device\'s speech synthesis (the same Web Speech path as the legacy `data-speak` attribute, plus error handling). `lang` \
accepts a BCP-47 code ("fr-FR") or a common English language name ("French"); `rate` is playback speed 0.1\u201310. Toggle-aw\
are: calling it with the SAME text while it is still speaking stops playback instead.',availableIn:["content:action"],examples:[
'speak($params.text, "fr-FR")',"speak(story.Original, story.Language, 0.9)"]},{name:"stopSpeech",async:!0,signature:"sto\
pSpeech(): void",description:'Stops any in-progress speech synthesis immediately (the legacy `data-speak-action="stop"` \
behaviour). Safe to call when nothing is speaking \u2014 no-op, does not throw.',availableIn:["content:action"],examples:[
"stopSpeech()"]},{name:"copyText",async:!0,signature:"copyText(text: string): void",description:"Copies `text` to the de\
vice's clipboard and shows a brief \"Copied\" note. Content actions only, because a browser lets a page write the clipboar\
d only in response to a tap or click. Throws (so the action's error snackbar reports it) where the clipboard isn't avail\
able, e.g. a page not served over HTTPS.",availableIn:["content:action"],examples:["copyText(rosterText)","copyText($par\
ams.link)"]},{name:"signIn",async:!0,signature:"signIn(options?: { title?: string; message?: string }): void",description:'\
Opens sign-in for a signed-out visitor, exactly as the header\'s Sign in does: the sign-in window (Google or email and pa\
ssword), or the sign-in page when the app offers name + PIN login. Use it for a "Sign in to \u2026" link beside something onl\
y signed-in people can do, and hide that link once `$authKind` is a real account. Optional `title` replaces the window\'s\
 "Sign in" heading (up to 60 characters) and `message` adds one line of plain text above the choices (up to 200), so the\
 window can say why it is asking; both are ignored by the name + PIN sign-in page. Does nothing when the visitor is alre\
ady signed in or in a design preview. Content actions only, because the Google sign-in popup opens only in response to a\
 tap.',availableIn:["content:action"],examples:["signIn()",`signIn({ title: 'Where shall we send your app?', message: "W\
e'll email you when it's ready to try." })`]},{name:"enablePush",async:!0,signature:'enablePush(): "subscribed" | "denie\
d" | "unavailable" | "ios-not-installed" | "preview"',description:"Asks for notification permission (only if it hasn't b\
een asked) and registers this device for the org's pushes \u2014 the header bell's subscribe, as a button the org can place w\
here it matters (\u{1F514} Remind me). The device is registered against the visitor's auth uid, which is what a transition rule\
's `notifyTo` names. Content actions only, because the permission prompt needs a tap. Returns what happened, so store it\
 and word the button from it: `subscribed`; `denied` (blocked \u2014 they must re-enable it in browser or phone settings); `u\
navailable` (this browser has no web push); `ios-not-installed` (iPhone/iPad in a browser tab \u2014 web push works only once\
 the site is added to the home screen); `preview` (a design preview, nothing registered).",availableIn:["content:action"],
examples:['r = enablePush(); setAppValue("pushState", r)']},{name:"setValue",async:!0,signature:"setValue(value: any): v\
oid",description:"Writes the content node's OWN value \u2014 the node whose action is running \u2014 so formulas elsewhere can rea\
d it back via the node's name (the legacy `setValue=` attribute's behaviour). Use it for local UI state a content node c\
arries itself (selected tab, filter toggle); for app-level state use `setAppValue` instead.",availableIn:["content:actio\
n"],examples:["setValue($params.id)",'setValue("")']},{name:"setValues",async:!0,signature:"setValues(values: {[fieldNam\
eOrPointerKey: string]: any}): void",description:"Writes SEVERAL fields at once as ONE atomic state update (#407). A pla\
in key is a node name resolved from this content node's scope outward \u2014 exactly the names a formula here could read. A k\
ey containing `[` or `.` is a pointer key read from the app root, as `setAppValue` takes it \u2014 so one call can fill cells\
 of a repeating section (`'rows[2].qty'`); write it in the short form the app uses (`rows[2].qty`, not `sheet.rows[2].qt\
y`), and writing past the last row extends the section. Every value is evaluated against the same state snapshot before \
any write lands, so `setValues({a: b, b: a})` is a genuine swap with no half-applied render in between; `undefined` clea\
rs a field. A key that resolves to nothing throws (nothing is written). Use it for any control that must move two or mor\
e fields together \u2014 swap, reset-to-defaults, apply-a-preset, fill a row; for one field use `setValue` (own value) or `se\
tAppValue` (app variable).",availableIn:["content:action"],examples:["setValues({myLanguage: otherLanguage, otherLanguag\
e: myLanguage})",'setValues({minPrice: 0, maxPrice: 1000, sortBy: "newest"})',"setValues({'rows[0].qty': 1, 'rows[1].qty\
': 2})"]},{name:"submit",async:!0,signature:"submit(): {id: string, ...}",description:"Publishes the content node's encl\
osing submit context object (the legacy `@submit` href behaviour): resolves the surrounding form-like object, publishes \
it as a record, then writes the server-stamped `id`/`createdAt`/`createdBy` back into the source fields and shows a succ\
ess snackbar. Returns the published record. Throws when there is no submit context or the publish fails \u2014 so a failing `\
submit()` aborts the action's `navigate` step.",availableIn:["content:action"],examples:["submit()"],status:"legacy",use:"\
a declared action or a flow `script` step that calls `publishData({type, data: {...}})` with the inputs named explicitly"}],
DM=Ys.filter(e=>e.async).map(e=>e.name),HB=Ys.filter(e=>!e.async).map(e=>e.name),MM=e=>jT.some(t=>t===e),jM=e=>MM(e)?Ys.
filter(t=>t.availableIn.includes(e)).map(t=>t.name):[],LM=Object.fromEntries(Ys.map(e=>[e.name,async()=>{throw new Error(
`${e.name} isn't available in a test pack: stub it in hosts.asyncHosts`)}])),UM=e=>{if(!P(e))return e;let t=e.left;return{
left:"failingExpression"in t?{message:t.message,expression:t$(t.failingExpression)}:{message:t.message,expression:t.source}}},
FM=e=>{if(!("$now"in e))return e;let{$now:t,...r}=e;if("now"in r&&r.now!==t)throw new Error(`orgPack: context sets both \
$now (${String(t)}) and now (${String(r.now)}) \u2014 pass one.`);return{...r,now:t}},BM=(e,t={})=>{var r,n,a,i;let o=IM(
oM(e));if(P(o))throw new Error(`org config failed to decode: ${String(o.left)}`);let s=o.right.appConfig,l=new Set(["sto\
rage","realtime","callable"].flatMap(A=>F$(s,A).map(L=>L.typeName))),c=[...new Set(((r=t.records)!=null?r:[]).map(A=>A.type).
filter(A=>!l.has(A)))];if(c.length)throw new Error(`orgPack: record type(s) ${c.join(", ")} are not declared as a dataso\
urce by any node in this config \u2014 the live app would never load them. Declare a data node (e.g. a subsection with data: \
{dataType, source: "storage"}) or remove the fixture records.`);let u=(n=t.records)!=null?n:[],d=u.filter(A=>A.isDeleted!==
!0),f=aO(o.right.objectTypes),h=u.filter(A=>A.isDeleted===!0&&f.has(A.type)),v={objects:[...o.right.objectInstances,...d],
...h.length?{deleted:h}:{}},b=FM(t.plugins?{...uM(o.right.plugins),...t.context}:(a=t.context)!=null?a:{}),T=OD(s,b,v);CD(
T,(i=t.init)!=null?i:{});let k=()=>T.getState(),S=[],$=A=>{let L=Ha(k(),A);return Ee(L)&&L.right===!0},N=A=>{let L=q(k(),
A);for(;L;){if($(L.key))return!1;L=Zr(k(),L.key)}return!0};return{...T,evalAt:(A,L="")=>Ke(br(k(),A.startsWith("@")?A:`@${A}`,
L)),value:A=>Ke(cr(k(),A)),lengthOf:A=>Ke(Ba(k(),A)),setValue:(A,L)=>{T.api.updateValue(A,L)},clearValue:A=>{T.api.clearSubtree(
A)},setCursor:(A,L)=>{T.api.setCursor(A,L)},isVisible:N,visibleChildren:A=>N(A)?Bi(k(),A).map(L=>L.key):[],runningSlot:A=>{
let L=ss(k(),"",A);if(L===void 0)throw new Error(`runningSlot: no node named "${A}" in this org`);return nD(k(),L)},showsAnswerProgress:A=>{
let L=ss(k(),"",A);if(L===void 0)throw new Error(`showsAnswerProgress: no node named "${A}"`);return oD(k(),L)},childKeys:A=>xt(
k(),A).map(L=>L.key),renderHtml:A=>{let L=q(k(),A).node.htmlTemplate;if(typeof L!="string")throw new Error(`no htmlTempl\
ate at pointer "${A}"`);let B=rf(L);if(!B.startsWith("@"))return B;let G=Ke(br(k(),B,A));if(G!==void 0&&typeof G!="strin\
g")throw new Error(`htmlTemplate at "${A}" evaluated to a non-string (${JSON.stringify(G)}); the renderer rejects it. Wr\
ap a html\`\u2026\` result in a template: @\`\${html\`\u2026\`}\``);return String(G)},widgetCommands:S,nodeAt:A=>q(k(),A).
node,runScriptAt:(A,L,B,G)=>{let W=B??q(k(),A).node.script;if(typeof W!="string"||W.length===0)throw new Error(`no scrip\
t found at pointer "${A}"`);let he=async(...Te)=>{(Te.length===1&&Array.isArray(Te[0])?Te[0]:Te).map(tt=>{let Bt=ss(k(),
A,String(tt));if(Bt===void 0)throw new Error(`clearValues: no node named "${String(tt)}" is in scope here`);return Bt}).
forEach(tt=>T.api.clearSubtree(tt))},ne=async(Te,Je,Ze)=>{let tt=ss(k(),A,String(Te));if(tt===void 0)throw new Error(`se\
ndToWidget: no node named "${String(Te)}" is in scope here`);if(!q(k(),tt).node.pluginName)throw new Error(`sendToWidget\
: "${String(Te)}" is not a widget node`);S.push({widget:String(Te),key:tt,command:String(Je),...Ze===void 0?{}:{args:Ze}})},
X=async Te=>{T.api.updateValue(q(k(),A).key,Te)},Ie=async Te=>{T.api.bulkAction(MR(k(),A,Te))};return FO(k(),A,W,{...L,asyncHosts:{
...LM,clearValues:he,sendToWidget:ne,setValue:X,setValues:Ie,...L.asyncHosts}},G).then(UM)}}},WM=["id",...AT],Fv=e=>Object.
fromEntries(Object.entries(e).filter(([t])=>!WM.includes(t))),Bv=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),HM=(e=[])=>{
let t=new Map(e.map(({id:o,type:s,...l})=>[`${s}/${o}`,l])),r=[],n=(o,s)=>{let l=String(s);if(typeof s!="string"||l.split(
"/").some(c=>c.length===0))throw new Error(`${o}: path "${l}" has an empty segment`);return l};return{writes:r,record:o=>t.
get(o),asyncHosts:{setRealtime:async(o,s)=>{if(n("setRealtime",o),!Bv(s))throw new Error("setRealtime: `value` must be a\
n object");let l=Fv(s);return r.push({kind:"set",path:String(o),value:l}),t.set(String(o),l),l},updateRealtime:async(o,s)=>{
var l;if(n("updateRealtime",o),!Bv(s))throw new Error("updateRealtime: `patch` must be an object");let c=Object.keys(s);
if(c.length===0)throw new Error("updateRealtime: `patch` must have at least one field");if(c.some(f=>f.includes("/")))throw new Error(
"updateRealtime: patch top-level fields only");let u=Fv(s);r.push({kind:"update",path:String(o),value:u});let d={...(l=t.
get(String(o)))!=null?l:{}};return Object.entries(u).forEach(([f,h])=>{h===null?delete d[f]:d[f]=h}),t.set(String(o),d),
u}}}};var qM=(e,t,r)=>{if(t.size===0)return`No ${r}s declared. Add a declaration to satisfy the reference.`;let n=[...t].map(o=>({
p:o,d:$0(e,o)})).sort((o,s)=>o.d-s.d),a=n[0];if(a&&a.d<=3)return`Closest ${r}: \`${a.p}\`. Either rename the reference or\
 add \`${e}\` to the org config.`;let i=n.slice(0,5).map(o=>o.p).join(", ");return`Available ${r}s: ${i}. Either rename \
the reference or add \`${e}\`.`};var VM=["objectType","objectInstance","field","plugin","record","user"],qB=new Set([...NA,...PA,...Object.keys(Xp),...VM,
...Object.keys(Tb)]);var zM=e=>e.includes(OA)||e.includes("$")||e.includes("@")||e.includes("{"),YM=e=>{var t;let n=(e.startsWith("/")?e.slice(
1):e).split(".");return((t=n[n.length-1])!=null?t:"").replace(/\[\d+\]$/g,"")};var ia=e=>typeof e=="object"&&e!==null&&typeof e.type=="string",LT=new Set(["navigate","replaceScreen","pushCursor","set\
Cursor"]),KM=new Set(["replaceScreen","setCursor"]);var rh=e=>Array.isArray(e.arguments)?e.arguments:[],GM=e=>{if(!ia(e))return;let t=e.value;if(typeof t=="string")return t;
if(typeof t=="object"&&t!==null){let r=t.cooked;if(typeof r=="string")return r}},nh=e=>{if(ia(e)){if(e.type==="Literal"&&
typeof e.value=="string")return e.value;if(e.type==="TemplateLiteral"&&Array.isArray(e.expressions)&&e.expressions.length===
0&&Array.isArray(e.quasis))return GM(e.quasis[0])}},JM=e=>(t,r)=>{var n;let a=[],[i,o]=rh(t);if(i===void 0)return a.push(
{path:r.path,kind:"host-arg-missing",message:`\`${e}()\` needs a target \u2014 the screen (or named node) to move to.`,fixHint:`\
Write \`${e}('screenName')\`; a Back button is \`back()\`.`,severity:"error"}),a;ia(o)&&o.type==="Literal"&&a.push({path:r.
path,kind:"host-arg-type",message:`\`${e}\`'s second argument must be an object of nav args, not a literal.`,fixHint:`e.\
g. \`${e}('detail', {id: $params.id})\`.`,severity:"error"});let s=nh(i);if(s!==void 0&&s.length===0)return a.push({path:r.
path,kind:"host-arg-missing",message:`\`${e}()\` needs a target \u2014 the screen (or named node) to move to.`,fixHint:`\
Write \`${e}('screenName')\`; a Back button is \`back()\`.`,severity:"error"}),a;if(s===void 0||r.navTargets===void 0||zM(
s))return a;let l=YM(s);return l.length===0?a:r.navTargets.has(l)?(KM.has(e)&&((n=r.flowBearing)==null?void 0:n.has(l))===
!0&&a.push({path:r.path,kind:"action-replace-into-flow",message:`\`${e}("${s}")\` replaces into a screen that contains a \
flow \u2014 replace skips the flow-state reset, so re-entering shows the previous run's completed step instead of a fresh flo\
w.`,fixHint:`Use \`navigate("${s}")\` (push resets flow state under the target and gives Back a nav-stack entry).`,severity:"\
warning"}),a):(a.push({path:r.path,kind:"missing-screen",message:`\`${e}("${s}")\` does not match any named node in appCo\
nfig \u2014 the call will fail at runtime.`,fixHint:qM(l,r.navTargets,"navigation target"),severity:"error"}),a)},ZM=(e,t)=>rh(
e).length===0?[]:[{path:t.path,kind:"host-arg-type",message:"`back()` takes no arguments \u2014 it always goes back one nav-s\
tack entry.",fixHint:"Use `back()`; to go to a specific screen use `navigate('screen')`.",severity:"warning"}],dp=(e,t)=>{
if(!ia(e)||e.type!=="ObjectExpression")return;let r=Array.isArray(e.properties)?e.properties:[];for(let n of r){if(!ia(n)||
n.type!=="Property"||n.computed===!0)continue;let a=n.key;if((ia(a)?a.type==="Identifier"&&typeof a.name=="string"?a.name:
nh(a):void 0)===t)return n.value}},XM=e=>ia(e)?e.type==="ObjectExpression"?[e]:e.type==="ArrayExpression"&&Array.isArray(
e.elements)?e.elements.filter(t=>ia(t)&&t.type==="ObjectExpression"):[]:[],Wv=(e,t)=>(r,n)=>{var a;let i=n.objectTypeFieldTypes,
[o]=rh(r),s=nh(dp(o,"type"));if(i===void 0||s===void 0)return[];let l=i.get(s);if(l===void 0)return[];let c=(a=[...l].find(
([,u])=>u.kind==="builtin"&&u.name==="parentRef"))==null?void 0:a[0];return c===void 0?[]:XM(dp(o,t)).filter(u=>dp(u,"_p\
arent")!==void 0).map(()=>({path:n.path,kind:"tree-mixed-parent-spellings",message:`${e} writes \`_parent\` on a \`${s}\`\
, but \`${s}\` declares the \`parentRef\` field \`${c}\`, so the tree reads only \`${c}\` and ignores \`_parent\`.`,fixHint:`\
Write the parent's id to \`${c}\` instead (\`${c}: <parent id>\`), or remove the \`parentRef\` field from \`${s}\` to use\
 the implicit \`_parent\` link everywhere.`,severity:"error"}))},VB=new Map([...[...LT].map(e=>[e,JM(e)]),["back",ZM],["\
publishData",Wv("publishData","data")],["updateData",Wv("updateData","patch")]]),zB=new RegExp(`\\b(?:${[...LT].join("|")}\
)\\(`);var UT=1024*1024,QM=1024*UT;var YB={free:250*UT,paid:5*QM};var ej=FT.keyof({Person:null});var tj=D.intersection([D.type({name:D.string}),D.partial({type:D.string})]),BT=D.intersection([D.type({name:D.string,fields:D.array(
tj)}),D.partial({description:D.string,wellKnown:ej})]),rj=D.keyof({appFeature:null,none:null}),nj=D.keyof({host:null,global:null,
user:null,group:null}),aj=D.partial({types:D.array(BT),scope:nj,nav:rj,plugins:D.array(D.string)}),ij=D.intersection([D.type(
{screen:D.string,title:D.string}),D.partial({pic:D.string})]),oj=D.intersection([D.type({name:D.string,shape:D.union([D.string,
D.record(D.string,D.string)])}),D.partial({description:D.string})]),sj=D.intersection([D.type({types:D.array(D.string),screens:D.array(
D.string)}),D.partial({functions:D.array(D.string),plugins:D.array(D.string),nav:D.array(ij),notifications:D.array(D.string),
slots:D.array(oj)})]),lj=D.partial({entities:D.array(D.string),seedSlots:D.array(D.string),labels:D.array(D.string)});var cj=D.intersection([D.type({name:D.string,hostType:BT,slot:D.string,fn:D.string}),D.partial({description:D.string})]),
uj=D.intersection([D.type({id:D.string,version:D.number,description:D.string,requires:aj,provides:sj}),D.partial({params:lj,
seams:D.array(cj)})]),dj=D.partial({nav:D.array(D.unknown),navFolder:D.string,notifications:D.array(D.unknown)}),pj=D.partial(
{appConfig:D.array(D.unknown),objectTypes:D.array(D.unknown),objectInstances:D.array(D.unknown),plugins:D.array(D.unknown),
shell:dj}),KB=D.type({manifest:uj,body:pj});var GB=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,
310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,
1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,
773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,
3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,
1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);var JB=[...y$];var fj={if:{min:3,max:3},and:{min:0,max:null},or:{min:0,max:null},length:{min:1,max:1},sum:{min:1,max:1},avg:{min:1,max:1},
min:{min:0,max:null},max:{min:0,max:null},first:{min:1,max:1},last:{min:1,max:1},flatten:{min:1,max:1},clamp:{min:3,max:3},
split:{min:1,max:2},join:{min:1,max:2},concat:{min:0,max:null},upper:{min:1,max:1},lower:{min:1,max:1},floor:{min:1,max:1},
ceil:{min:1,max:1},round:{min:1,max:1},abs:{min:1,max:1},pow:{min:2,max:2},exp:{min:1,max:1},log:{min:1,max:2},sqrt:{min:1,
max:1},today:{min:0,max:0},dateFrom:{min:1,max:1},dateCompare:{min:2,max:2},formatDate:{min:1,max:2},formatPeriod:{min:1,
max:2},generateId:{min:1,max:2},regex:{min:1,max:2},fuzzyMatch:{min:2,max:2},toJson:{min:1,max:2},rand:{min:1,max:2},uniq:{
min:1,max:2},sort:{min:1,max:3},shuffle:{min:2,max:2},handRank:{min:1,max:1},replace:{min:2,max:3},omit:{min:2,max:2},pick:{
min:2,max:2},toMap:{min:2,max:3},keys:{min:1,max:1},values:{min:1,max:1},entries:{min:1,max:1},mapValues:{min:2,max:2},typeOf:{
min:1,max:1},escapeHtml:{min:1,max:1},safeCssColor:{min:1,max:2},urlEncode:{min:1,max:1},html:{min:1,max:null},progressBar:{
min:1,max:2},progressRing:{min:1,max:2},sparkline:{min:1,max:2},now:{min:0,max:0},nextOccurrence:{min:3,max:4},byId:{min:2,
max:2},forEach:{min:2,max:2},filter:{min:2,max:2},map:{min:2,max:2},reduce:{min:2,max:3},times:{min:2,max:2},every:{min:2,
max:2},some:{min:2,max:2},find:{min:2,max:2},findIndex:{min:2,max:2},count:{min:1,max:2},groupBy:{min:2,max:2},sumBy:{min:2,
max:2}};var ZB=new Set(Ys.map(e=>e.name));var XB=new Map(jT.map(e=>[e,new Set(jM(e))])),QB=new Set(DM);var e4=new Map(Object.entries(fj));var hj=[{attribute:"data-action",label:"Declared action",html:'<button data-action="openTab" data-param-id="${id}">Open<\
/button>',purpose:"Invoke a named action declared in the node's `actions` field \u2014 a `script`; to move screens it calls `\
navigate('screen')`, usually as the last line. `data-param-*` values are render-time interpolated literals, read into `$\
params` with no click-time evaluation. If the action declares `confirm`, the click asks first and the script runs only o\
n confirm; `data-confirm-title` and `data-confirm-body` override that confirm's wording per element (render-time literal\
s, like `data-param-*` \u2014 they cannot create a confirm the action does not declare). See below",status:"current"},{attribute:"\
data-share-url",label:"Share a link",html:'<button data-share-url="https://\u2026" data-share-title="${title}" data-share-tex\
t="${text}">Share</button>',purpose:"Open the device's share sheet with the url (plus the optional title and text); wher\
e there is no share sheet, copy the url and say \"Link copied\". All three are render-time interpolated literals, like `da\
ta-param-*`. An attribute rather than an action host because the share sheet needs the tap itself, which an action's asy\
nc script does not keep on iOS",status:"current"},{attribute:"data-speak-action",label:"Stop speech",html:'<a data-speak\
-action="stop">Stop</a>',purpose:"Stop Web Speech API playback started by `data-speak`. Only `stop` is supported",status:"\
legacy"},{attribute:"data-speak",label:"Speak",html:'<a data-speak="expr" data-speak-lang="expr" data-speak-rate="expr">\
Play</a>',purpose:"Speak text via the Web Speech API; the optional `data-speak-lang` and `data-speak-rate` attributes ar\
e evaluated as formulas alongside the text",status:"legacy"},{attribute:"data-script",label:"One-tap action",html:`<a da\
ta-script='setAppValue("k", "\${id}"); navigate("screen")'>Open</a>`,purpose:"Run a script \u2014 app-state, realtime and pub\
lish writes \u2014 and optionally navigate, in a single tap with **no flow**. See below",status:"legacy"},{attribute:"se\
tValue",label:"Set value",html:'<a setValue="expression">Text</a>',purpose:"Evaluate expression and set as the current n\
ode's value",status:"legacy"},{attribute:"href",label:"External link",html:'<a href="https://example.com" target="_blank\
">Visit</a>',purpose:"A genuine hyperlink \u2014 `http(s):`, `mailto:`, `tel:` and `/`-absolute URLs are left to the browser",
status:"current"},{attribute:"href",label:"Navigate to screen",html:'<a href="screenName">Go</a>',purpose:"Static link t\
o another screen",status:"current"},{attribute:"href",label:"Go back",html:'<a href="@pop">Back</a>',purpose:"Pop the na\
vigation stack",status:"legacy"},{attribute:"href",label:"Submit form",html:'<a href="@submit">Save</a>',purpose:"Submit\
 the current form",status:"legacy"},{attribute:"href",label:"Navigate with args",html:'<a href="screenName" data-args="@\
{ key: value }">Go</a>',purpose:"Navigate and attach named arguments, readable on the destination as `$args.key`. Pair w\
ith `byId('Type', id)` for cross-record links (e.g. linking from one record's detail page to a different record's). Work\
s on `rel=` too",status:"legacy"},{attribute:"rel",label:"Navigate from list item",html:'<a rel="screenName">View</a>',purpose:"\
From a repeating section \u2014 the destination inherits the current item's scope. Resolves *relative to the clicked row*, so\
 it can only reach a screen nested inside that same subsection",status:"legacy"},{attribute:"rel",label:"Seed a form tar\
get",html:'<a rel="formScreen" param="expression">Edit</a>',purpose:"Writes the evaluated value at the destination point\
er before navigating. **Forms only** \u2014 a flow reads `data-args`/`$args`, never `param`",status:"legacy"}],t4=hj.map(
e=>e.attribute).filter((e,t,r)=>r.indexOf(e)===t),Xc=[{id:"rel",tokens:["rel="],attributes:["rel"],fixHint:'Declare an a\
ction whose script ends with navigate("screen") and reference it via data-action instead.',prompt:{order:1,line:'`rel="s\
creen"` / `href="screen" data-args=\u2026` \u2192 an action whose script calls `navigate(\'screen\', {id: $params.id})`'}},
{id:"setValue",tokens:["setValue="],attributes:["setValue"],fixHint:"Declare an action whose `script` calls `setValue(..\
.)` and reference it via `data-action` instead.",prompt:{order:2,line:'`setValue="expr"` \u2192 an action whose `script` call\
s `setValue(expr)`'}},{id:"param",tokens:["param="],attributes:["param"],fixHint:"Declare the action's `params` and bind\
 them via `data-param-*` attributes (or pass computed values as the args object of navigate(...)) instead.",prompt:{order:7,
line:'`param="expr"` \u2192 pass the value as a `data-param-*` binding and read it as `$params.<name>`'}},{id:"data-scri\
pt",tokens:["data-script"],attributes:["data-script"],fixHint:"Declare an action with a `script` and reference it via `d\
ata-action` instead.",prompt:{order:3,line:"`data-script='\u2026'` \u2192 an action's `script` (same script language, same host fu\
nctions)"}},{id:"data-args",tokens:["data-args"],attributes:["data-args"],fixHint:"Pass the values as the second argumen\
t of navigate('screen', {\u2026}) in the action's script instead."},{id:"data-speak",tokens:["data-speak","data-speak-la\
ng","data-speak-rate","data-speak-action"],attributes:["data-speak","data-speak-lang","data-speak-rate","data-speak-acti\
on"],fixHint:"Declare an action whose `script` calls `speak(...)`/`stopSpeech()` and reference it via `data-action` inst\
ead.",prompt:{order:4,line:'`data-speak=\u2026` \u2192 an action whose `script` calls `speak(text, lang?, rate?)`; `data-speak-act\
ion="stop"` \u2192 `stopSpeech()`'}},{id:"href-pop",tokens:['href="@pop"'],attributes:[],prompt:{order:6,line:'`href="@p\
op"` \u2192 an action whose script is `back()`'}},{id:"href-submit",tokens:['href="@submit"'],attributes:[],prompt:{order:5,
line:'`href="@submit"` \u2192 an action whose `script` calls `publishData({type, data: {\u2026}})`, naming each input'}}],
mj=Object.fromEntries(Xc.map(e=>[e.id,e]));var r4=Xc.flatMap(e=>[...e.tokens]),n4=Xc.filter(e=>e.prompt!==void 0).sort((e,t)=>e.prompt.order-t.prompt.order).map(e=>e.
prompt.line);var a4=mj.rel,i4=Xc.filter(e=>e.id!=="rel"&&e.attributes.length>0);var gj=["versionId","apiVersion","appConfig","objectTypes","objectInstances","plugins","users"],yj=["orgSummary","minCli\
entVersion"],o4=[...gj,...yj];var s4=new Map(Object.entries(DA));var l4=new Map(Object.entries(MA)),c4=new Map(Object.entries(jA).map(([e,t])=>[e,Object.entries(t)])),Hv,u4=Object.entries(
(Hv=LA.objectTypeField)!=null?Hv:{});var vj=["archiveData","archiveId"],d4=["archiveType",...vj];var p4=bc.Allow.OBJ|bc.Allow.ARR;var f4=[...wb].filter(e=>e!=="variable");var bj="| `customize` | `feature`, `reason` | declares that you are changing an installed feature's own nodes. Without i\
t, the closing gate refuses any change inside a `feature-\u2026` folder |",h4=`

## Installed features

Folders named \`feature-<slug>\` hold installed features: tested functionality this org shares with others. Change a node \
inside one only when the request needs it, and declare the change first:

| op | fields | what it does |
|---|---|---|
${bj}`;var m4=new Set("a an the and or for of to in on with my our your me i we it its this that app apps application something\
 some thing things help keep can like want make build create need would should could be is are was let lets using use si\
mple new tool tools just also all any".split(" ")),wj=e=>e.length>4&&e.endsWith("ies")?`${e.slice(0,-3)}y`:e.length>3&&e.
endsWith("s")&&!e.endsWith("ss")?e.slice(0,-1):e;var Tj=[[["chat","tutor","talk","conversation","speak","spoken","voice"],["ai-chat"]],[["ai","generate","generated","gen\
erator","smart"],["ai-query","image-generation"]],[["image","picture","photo","camera","illustrated"],["image-generation",
"ai-query"]],[["game","party","multiplayer","player","live","realtime","round"],["realtime","transitions"]],[["quiz","re\
vise","revision","flashcard","exam","study","learn","lesson"],["flows","tabs"]],[["booking","book","schedule","calendar",
"rota","signup","form","track","tracker","log"],["forms","storage-data"]],[["notify","notification","reminder","alert"],
["push"]],[["video","call","youtube"],["video"]],[["music","song","audio","jingle","playlist","podcast"],["audio"]],[["m\
ap","trip","travel","holiday","itinerary","route"],["maps"]],[["login","member","private","pin"],["org-login","auth-priv\
ate"]],[["team","group","share","shared","friend"],["group-scoped","realtime"]],[["personal","journal","diary"],["user-s\
coped"]]],g4=new Map(Tj.flatMap(([e,t])=>e.map(r=>[wj(r),t])));var Ti=1024*1024,y4={flat:[{type:/^image\//,maxBytes:10*Ti},{type:/^audio\//,maxBytes:10*Ti},{type:/^video\//,maxBytes:30*
Ti}],images:[{type:/^image\//,maxBytes:10*Ti}],audio:[{type:/^audio\//,maxBytes:5*Ti}]},v4=30*Ti;var kj=Ge.intersection([Ge.type({name:Ge.string}),Ge.partial({parent:Ge.union([Ge.string,Ge.null])})]),Sj=Ge.type({orgIds:Ge.array(
Ge.string)}),b4=Ge.partial({folders:Ge.record(Ge.string,kj),containers:Ge.record(Ge.string,Sj),folderOrder:Ge.array(Ge.string)});var HT=O.keyof({new:null,claimed:null,"fixed-draft":null,published:null,closed:null});var Ej=O.keyof({fixed:null,"wont-fix":null,duplicate:null,"not-a-bug":null,forwarded:null});var xj=O.keyof({problem:null,idea:null}),Z=e=>O.union([e,O.null]),_j=O.intersection([O.type({qualifiedOrgId:O.string}),O.partial(
{configSource:Z(O.string),versionId:Z(O.string),previewDraft:Z(O.boolean),variant:Z(O.string)})]),Aj=O.intersection([O.type(
{name:O.string,captured:O.boolean}),O.partial({owner:Z(O.string),hostKey:Z(O.string),fullscreen:Z(O.boolean)})]),$j=O.intersection(
[O.type({pathname:O.string}),O.partial({search:Z(O.string),pointerKey:Z(O.string),screenLabel:Z(O.string),widgets:Z(O.array(
Aj))})]),Rj=O.partial({buildCommit:O.string,buildTimestamp:O.string,capabilityVersion:O.number,userAgent:O.string,platform:O.string,
language:O.string,timezone:O.string,viewport:O.type({w:O.number,h:O.number}),dpr:O.number,standalone:O.boolean,online:O.boolean,
touch:O.boolean});var Ij=O.keyof({gap:null,friction:null,bug:null,docs:null}),Oj=O.intersection([O.type({kind:Ij}),O.partial({model:Z(O.string),
ogVersion:Z(O.string),pluginVersion:Z(O.string),app:Z(O.string)})]),Cj=O.intersection([O.type({idea:O.string,firstName:O.string}),
O.partial({audience:Z(O.string),tracks:Z(O.string),privacy:Z(O.string),feel:Z(O.string),extra:Z(O.string)})]),Nj=O.intersection(
[O.type({sentAt:O.string,expiresAt:O.string}),O.partial({name:Z(O.string),declinedAt:Z(O.string),via:Z(O.keyof({username:null,
email:null})),missing:Z(O.boolean)})]),Pj=O.intersection([O.type({at:O.string}),O.partial({name:Z(O.string),closed:Z(O.boolean)})]),
Dj=O.intersection([O.type({at:O.string}),O.partial({choice:Z(O.number),text:Z(O.string)})]),Mj=O.intersection([O.type({text:O.string,
askedAt:O.string,askedBy:O.string}),O.partial({choices:Z(O.array(O.string)),answer:Z(Dj)})]);var qT=O.keyof({reporter:null,builder:null}),jj=O.partial({screenshot:O.type({path:O.string,bytes:O.number,w:O.number,h:O.number}),
state:O.type({path:O.string,bytes:O.number})}),VT={statusNote:Z(O.string),branch:Z(O.string),prUrl:Z(O.string),resolution:Z(
Ej),forwardedTo:Z(O.string),publicTitle:Z(O.string),publicLine:Z(O.string),creditName:Z(O.string),app:Z(O.string)},w4=O.intersection(
[O.type({id:O.string,createdAt:O.string,reporterUid:O.string,description:O.string,target:_j,location:$j,status:HT}),O.partial(
{reporterUsername:Z(O.string),reporterIsOwner:Z(O.boolean),emailUpdates:Z(O.boolean),kind:Z(xj),forwardedFrom:Z(O.string),
platform:Z(Oj),wish:Z(Cj),invite:Z(Nj),builderUid:Z(O.string),handedBack:Z(Pj),noQuestions:Z(O.boolean),questions:Z(O.array(
Mj)),waiting:Z(qT),client:Z(Rj),attachments:Z(jj),...VT,statusUpdatedAt:Z(O.string),statusUpdatedBy:Z(O.string)})]),T4=O.intersection(
[O.type({status:HT,statusUpdatedAt:O.string,statusUpdatedBy:O.string}),O.partial({...VT,waiting:Z(qT)})]);var Lj=[{key:"idea",label:"What's your idea, in a sentence a stranger would understand?",short:"your idea",required:!0},
{key:"audience",label:"Who will use it, and what's the one thing they'll come to do?",short:"who will use it",required:!1},
{key:"tracks",label:"What does it need to keep track of? (members, fixtures, recipes, \u2026)",short:"what it keeps trac\
k of",required:!1},{key:"privacy",label:"Does anything need to be private, or different for each person?",short:"what's \
private",required:!1},{key:"feel",label:"What should it be called, and how should it feel?",short:"its name and feel",required:!1},
{key:"extra",label:"Anything else we should know?",short:"anything else",required:!1}];var k4=Lj.map(e=>e.key).filter(e=>e!=="idea");var S4=24*60*60*1e3;var Uj=e=>`orgiggly/appFacets/${e}`;var E4=Uj("").replace(/\/$/,"");import Fj from"node:fs";var Bj=e=>{if(e===null||typeof e!="object")return!1;let t=e.appConfig;if(!t||typeof t!="object")return!1;let r=t;return Array.
isArray(r.data)&&Array.isArray(r.lengths)?!1:!!(Array.isArray(r._children)||r.type==="app")},zT=e=>e instanceof Error?e.
message:String(e),ah=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Wj=e=>ah(e)&&Bj(e),Hj=e=>ah(e)&&ah(e.appConfig)&&
Array.isArray(e.appConfig.data)&&Array.isArray(e.appConfig.lengths),YT=e=>{let t;try{t=Fj.readFileSync(e,"utf8")}catch(n){
return Pe(`cannot read ${e}: ${zT(n)}`)}let r;try{r=JSON.parse(t)}catch(n){return Pe(`${e} is not valid JSON: ${zT(n)}`)}
return Wj(r)?R(r):Hj(r)?R(kT(r)):Pe(`${e} is not an org config (no appConfig in tree or pointer format)`)};var j4=e=>{let t=typeof e=="string"&&!e.startsWith("file:")?e:qj(e),r=YT(t);if(P(r))throw new Error(r.left);return r.right};export{BM as createOrgPackApi,HM as createRealtimeStore,j4 as loadOrgTree};
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
