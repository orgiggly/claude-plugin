import { createRequire as __ogCreateRequire } from "node:module";
const require = __ogCreateRequire(import.meta.url);
var jT=Object.create;var Zf=Object.defineProperty;var LT=Object.getOwnPropertyDescriptor;var UT=Object.getOwnPropertyNames;var FT=Object.getPrototypeOf,BT=Object.prototype.hasOwnProperty;var qe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var WT=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of UT(t))!BT.call(e,a)&&a!==r&&Zf(e,a,{get:()=>t[a],
enumerable:!(n=LT(t,a))||n.enumerable});return e};var se=(e,t,r)=>(r=e!=null?jT(FT(e)):{},WT(t||!e||!e.__esModule?Zf(r,"default",{value:e,enumerable:!0}):r,e));var qn=qe(X=>{"use strict";var HT=X&&X.__spreadArray||function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,
i;n<a;n++)(i||!(n in t))&&(i||(i=Array.prototype.slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.
call(t))};Object.defineProperty(X,"__esModule",{value:!0});X.dual=X.getEndomorphismMonoid=X.SK=X.hole=X.constVoid=X.constUndefined=
X.constNull=X.constFalse=X.constTrue=X.unsafeCoerce=X.apply=X.getRing=X.getSemiring=X.getMonoid=X.getSemigroup=X.getBooleanAlgebra=
void 0;X.identity=Kc;X.constant=Wi;X.flip=JT;X.flow=Xf;X.tuple=ZT;X.increment=XT;X.decrement=QT;X.absurd=Qf;X.tupled=ek;
X.untupled=tk;X.pipe=rk;X.not=ak;var qT=function(e){return function(){return{meet:function(t,r){return function(n){return e.
meet(t(n),r(n))}},join:function(t,r){return function(n){return e.join(t(n),r(n))}},zero:function(){return e.zero},one:function(){
return e.one},implies:function(t,r){return function(n){return e.implies(t(n),r(n))}},not:function(t){return function(r){
return e.not(t(r))}}}}};X.getBooleanAlgebra=qT;var VT=function(e){return function(){return{concat:function(t,r){return function(n){
return e.concat(t(n),r(n))}}}}};X.getSemigroup=VT;var YT=function(e){var t=(0,X.getSemigroup)(e);return function(){return{
concat:t().concat,empty:function(){return e.empty}}}};X.getMonoid=YT;var zT=function(e){return{add:function(t,r){return function(n){
return e.add(t(n),r(n))}},zero:function(){return e.zero},mul:function(t,r){return function(n){return e.mul(t(n),r(n))}},
one:function(){return e.one}}};X.getSemiring=zT;var KT=function(e){var t=(0,X.getSemiring)(e);return{add:t.add,mul:t.mul,
one:t.one,zero:t.zero,sub:function(r,n){return function(a){return e.sub(r(a),n(a))}}}};X.getRing=KT;var GT=function(e){return function(t){
return t(e)}};X.apply=GT;function Kc(e){return e}X.unsafeCoerce=Kc;function Wi(e){return function(){return e}}X.constTrue=
Wi(!0);X.constFalse=Wi(!1);X.constNull=Wi(null);X.constUndefined=Wi(void 0);X.constVoid=X.constUndefined;function JT(e){
return function(){for(var t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];return t.length>1?e(t[1],t[0]):function(n){return e(
n)(t[0])}}}function Xf(e,t,r,n,a,i,o,s,l){switch(arguments.length){case 1:return e;case 2:return function(){return t(e.apply(
this,arguments))};case 3:return function(){return r(t(e.apply(this,arguments)))};case 4:return function(){return n(r(t(e.
apply(this,arguments))))};case 5:return function(){return a(n(r(t(e.apply(this,arguments)))))};case 6:return function(){
return i(a(n(r(t(e.apply(this,arguments))))))};case 7:return function(){return o(i(a(n(r(t(e.apply(this,arguments)))))))};case 8:
return function(){return s(o(i(a(n(r(t(e.apply(this,arguments))))))))};case 9:return function(){return l(s(o(i(a(n(r(t(e.
apply(this,arguments)))))))))}}}function ZT(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return e}function XT(e){
return e+1}function QT(e){return e-1}function Qf(e){throw new Error("Called `absurd` function which should be uncallable")}
function ek(e){return function(t){return e.apply(void 0,t)}}function tk(e){return function(){for(var t=[],r=0;r<arguments.
length;r++)t[r]=arguments[r];return e(t)}}function rk(e,t,r,n,a,i,o,s,l){switch(arguments.length){case 1:return e;case 2:
return t(e);case 3:return r(t(e));case 4:return n(r(t(e)));case 5:return a(n(r(t(e))));case 6:return i(a(n(r(t(e)))));case 7:
return o(i(a(n(r(t(e))))));case 8:return s(o(i(a(n(r(t(e)))))));case 9:return l(s(o(i(a(n(r(t(e))))))));default:{for(var c=arguments[0],
u=1;u<arguments.length;u++)c=arguments[u](c);return c}}}X.hole=Qf;var nk=function(e,t){return t};X.SK=nk;function ak(e){
return function(t){return!e(t)}}var ik=function(){return{concat:function(e,t){return Xf(e,t)},empty:Kc}};X.getEndomorphismMonoid=
ik;var ok=function(e,t){var r=typeof e=="number"?function(n){return n.length>=e}:e;return function(){var n=Array.from(arguments);
return r(arguments)?t.apply(this,n):function(a){return t.apply(void 0,HT([a],n,!1))}}};X.dual=ok});var Hi=qe(z=>{"use strict";var sk=z&&z.__spreadArray||function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,
i;n<a;n++)(i||!(n in t))&&(i||(i=Array.prototype.slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.
call(t))};Object.defineProperty(z,"__esModule",{value:!0});z.flatMapReader=z.flatMapTask=z.flatMapIO=z.flatMapEither=z.flatMapOption=
z.flatMapNullable=z.liftOption=z.liftNullable=z.fromReadonlyNonEmptyArray=z.has=z.emptyRecord=z.emptyReadonlyArray=z.tail=
z.head=z.isNonEmpty=z.singleton=z.right=z.left=z.isRight=z.isLeft=z.some=z.none=z.isSome=z.isNone=void 0;var Va=qn(),lk=function(e){
return e._tag==="None"};z.isNone=lk;var ck=function(e){return e._tag==="Some"};z.isSome=ck;z.none={_tag:"None"};var uk=function(e){
return{_tag:"Some",value:e}};z.some=uk;var dk=function(e){return e._tag==="Left"};z.isLeft=dk;var pk=function(e){return e.
_tag==="Right"};z.isRight=pk;var fk=function(e){return{_tag:"Left",left:e}};z.left=fk;var hk=function(e){return{_tag:"Ri\
ght",right:e}};z.right=hk;var mk=function(e){return[e]};z.singleton=mk;var gk=function(e){return e.length>0};z.isNonEmpty=
gk;var yk=function(e){return e[0]};z.head=yk;var vk=function(e){return e.slice(1)};z.tail=vk;z.emptyReadonlyArray=[];z.emptyRecord=
{};z.has=Object.prototype.hasOwnProperty;var bk=function(e){return sk([e[0]],e.slice(1),!0)};z.fromReadonlyNonEmptyArray=
bk;var wk=function(e){return function(t,r){return function(){for(var n=[],a=0;a<arguments.length;a++)n[a]=arguments[a];var i=t.
apply(void 0,n);return e.fromEither(i==null?(0,z.left)(r.apply(void 0,n)):(0,z.right)(i))}}};z.liftNullable=wk;var Tk=function(e){
return function(t,r){return function(){for(var n=[],a=0;a<arguments.length;a++)n[a]=arguments[a];var i=t.apply(void 0,n);
return e.fromEither((0,z.isNone)(i)?(0,z.left)(r.apply(void 0,n)):(0,z.right)(i.value))}}};z.liftOption=Tk;var kk=function(e,t){
return(0,Va.dual)(3,function(r,n,a){return t.flatMap(r,(0,z.liftNullable)(e)(n,a))})};z.flatMapNullable=kk;var Sk=function(e,t){
return(0,Va.dual)(3,function(r,n,a){return t.flatMap(r,(0,z.liftOption)(e)(n,a))})};z.flatMapOption=Sk;var Ek=function(e,t){
return(0,Va.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromEither(n(a))})})};z.flatMapEither=Ek;var xk=function(e,t){
return(0,Va.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromIO(n(a))})})};z.flatMapIO=xk;var Ak=function(e,t){
return(0,Va.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromTask(n(a))})})};z.flatMapTask=Ak;var _k=function(e,t){
return(0,Va.dual)(2,function(r,n){return t.flatMap(r,function(a){return e.fromReader(n(a))})})};z.flatMapReader=_k});var Zc=qe(Bt=>{"use strict";var $k=Bt&&Bt.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),Rk=Bt&&Bt.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),Ik=Bt&&
Bt.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&$k(t,e,r);return Rk(t,e),t};Object.defineProperty(Bt,"__esModule",{value:!0});Bt.ap=Nk;Bt.apFirst=
Pk;Bt.apSecond=Dk;Bt.apS=Mk;Bt.getApplySemigroup=jk;Bt.sequenceT=Uk;Bt.sequenceS=Bk;var Ok=qn(),Ck=Ik(Hi());function Nk(e,t){
return function(r){return function(n){return e.ap(e.map(n,function(a){return function(i){return t.ap(a,i)}}),r)}}}function Pk(e){
return function(t){return function(r){return e.ap(e.map(r,function(n){return function(){return n}}),t)}}}function Dk(e){
return function(t){return function(r){return e.ap(e.map(r,function(){return function(n){return n}}),t)}}}function Mk(e){
return function(t,r){return function(n){return e.ap(e.map(n,function(a){return function(i){var o;return Object.assign({},
a,(o={},o[t]=i,o))}}),r)}}}function jk(e){return function(t){return{concat:function(r,n){return e.ap(e.map(r,function(a){
return function(i){return t.concat(a,i)}}),n)}}}}function Jc(e,t,r){return function(n){for(var a=Array(r.length+1),i=0;i<
r.length;i++)a[i]=r[i];return a[r.length]=n,t===0?e.apply(null,a):Jc(e,t-1,a)}}var Gc={1:function(e){return[e]},2:function(e){
return function(t){return[e,t]}},3:function(e){return function(t){return function(r){return[e,t,r]}}},4:function(e){return function(t){
return function(r){return function(n){return[e,t,r,n]}}}},5:function(e){return function(t){return function(r){return function(n){
return function(a){return[e,t,r,n,a]}}}}}};function Lk(e){return Ck.has.call(Gc,e)||(Gc[e]=Jc(Ok.tuple,e-1,[])),Gc[e]}function Uk(e){
return function(){for(var t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];for(var n=t.length,a=Lk(n),i=e.map(t[0],a),o=1;o<
n;o++)i=e.ap(i,t[o]);return i}}function Fk(e){var t=e.length;switch(t){case 1:return function(r){var n;return n={},n[e[0]]=
r,n};case 2:return function(r){return function(n){var a;return a={},a[e[0]]=r,a[e[1]]=n,a}};case 3:return function(r){return function(n){
return function(a){var i;return i={},i[e[0]]=r,i[e[1]]=n,i[e[2]]=a,i}}};case 4:return function(r){return function(n){return function(a){
return function(i){var o;return o={},o[e[0]]=r,o[e[1]]=n,o[e[2]]=a,o[e[3]]=i,o}}}};case 5:return function(r){return function(n){
return function(a){return function(i){return function(o){var s;return s={},s[e[0]]=r,s[e[1]]=n,s[e[2]]=a,s[e[3]]=i,s[e[4]]=
o,s}}}}};default:return Jc(function(){for(var r=[],n=0;n<arguments.length;n++)r[n]=arguments[n];for(var a={},i=0;i<t;i++)
a[e[i]]=r[i];return a},t-1,[])}}function Bk(e){return function(t){for(var r=Object.keys(t),n=r.length,a=Fk(r),i=e.map(t[r[0]],
a),o=1;o<n;o++)i=e.ap(i,t[r[o]]);return i}}});var Js=qe(mn=>{"use strict";Object.defineProperty(mn,"__esModule",{value:!0});mn.map=eh;mn.flap=Hk;mn.bindTo=qk;mn.let=Vk;
mn.getFunctorComposition=Yk;mn.as=th;mn.asUnit=zk;var Wk=qn();function eh(e,t){return function(r){return function(n){return e.
map(n,function(a){return t.map(a,r)})}}}function Hk(e){return function(t){return function(r){return e.map(r,function(n){
return n(t)})}}}function qk(e){return function(t){return function(r){return e.map(r,function(n){var a;return a={},a[t]=n,
a})}}}function Vk(e){return function(t,r){return function(n){return e.map(n,function(a){var i;return Object.assign({},a,
(i={},i[t]=r(a),i))})}}}function Yk(e,t){var r=eh(e,t);return{map:function(n,a){return(0,Wk.pipe)(n,r(a))}}}function th(e){
return function(t,r){return e.map(t,function(){return r})}}function zk(e){var t=th(e);return function(r){return t(r,void 0)}}});var nh=qe(Zs=>{"use strict";Object.defineProperty(Zs,"__esModule",{value:!0});Zs.getApplicativeMonoid=Jk;Zs.getApplicativeComposition=
Zk;var rh=Zc(),Kk=qn(),Gk=Js();function Jk(e){var t=(0,rh.getApplySemigroup)(e);return function(r){return{concat:t(r).concat,
empty:e.of(r.empty)}}}function Zk(e,t){var r=(0,Gk.getFunctorComposition)(e,t).map,n=(0,rh.ap)(e,t);return{map:r,of:function(a){
return e.of(t.of(a))},ap:function(a,i){return(0,Kk.pipe)(a,n(i))}}}});var Xc=qe(qi=>{"use strict";Object.defineProperty(qi,"__esModule",{value:!0});qi.chainFirst=Xk;qi.tap=ah;qi.bind=Qk;function Xk(e){
var t=ah(e);return function(r){return function(n){return t(n,r)}}}function ah(e){return function(t,r){return e.chain(t,function(n){
return e.map(r(n),function(){return n})})}}function Qk(e){return function(t,r){return function(n){return e.chain(n,function(a){
return e.map(r(a),function(i){var o;return Object.assign({},a,(o={},o[t]=i,o))})})}}}});var ih=qe(Xs=>{"use strict";Object.defineProperty(Xs,"__esModule",{value:!0});Xs.tailRec=void 0;var eS=function(e,t){for(var r=t(
e);r._tag==="Left";)r=t(r.left);return r.right};Xs.tailRec=eS});var uh=qe(xt=>{"use strict";var tS=xt&&xt.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),rS=xt&&xt.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),nS=xt&&
xt.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&tS(t,e,r);return rS(t,e),t};Object.defineProperty(xt,"__esModule",{value:!0});xt.fromOption=sh;
xt.fromPredicate=iS;xt.fromOptionK=lh;xt.chainOptionK=oS;xt.fromEitherK=Qc;xt.chainEitherK=sS;xt.chainFirstEitherK=lS;xt.
filterOrElse=cS;xt.tapEither=ch;var aS=Xc(),oh=qn(),fa=nS(Hi());function sh(e){return function(t){return function(r){return e.
fromEither(fa.isNone(r)?fa.left(t()):fa.right(r.value))}}}function iS(e){return function(t,r){return function(n){return e.
fromEither(t(n)?fa.right(n):fa.left(r(n)))}}}function lh(e){var t=sh(e);return function(r){var n=t(r);return function(a){
return(0,oh.flow)(a,n)}}}function oS(e,t){var r=lh(e);return function(n){var a=r(n);return function(i){return function(o){
return t.chain(o,a(i))}}}}function Qc(e){return function(t){return(0,oh.flow)(t,e.fromEither)}}function sS(e,t){var r=Qc(
e);return function(n){return function(a){return t.chain(a,r(n))}}}function lS(e,t){var r=ch(e,t);return function(n){return function(a){
return r(a,n)}}}function cS(e,t){return function(r,n){return function(a){return t.chain(a,function(i){return e.fromEither(
r(i)?fa.right(i):fa.left(n(i)))})}}}function ch(e,t){var r=Qc(e),n=(0,aS.tap)(t);return function(a,i){return n(a,r(i))}}});var dh=qe(Se=>{"use strict";Object.defineProperty(Se,"__esModule",{value:!0});Se.right=Se.left=Se.flap=Se.Functor=Se.Bifunctor=
Se.URI=Se.bimap=Se.mapLeft=Se.map=Se.separated=void 0;var eu=qn(),uS=Js(),dS=function(e,t){return{left:e,right:t}};Se.separated=
dS;var pS=function(e,t){return(0,eu.pipe)(e,(0,Se.map)(t))},fS=function(e,t){return(0,eu.pipe)(e,(0,Se.mapLeft)(t))},hS=function(e,t,r){
return(0,eu.pipe)(e,(0,Se.bimap)(t,r))},mS=function(e){return function(t){return(0,Se.separated)((0,Se.left)(t),e((0,Se.
right)(t)))}};Se.map=mS;var gS=function(e){return function(t){return(0,Se.separated)(e((0,Se.left)(t)),(0,Se.right)(t))}};
Se.mapLeft=gS;var yS=function(e,t){return function(r){return(0,Se.separated)(e((0,Se.left)(r)),t((0,Se.right)(r)))}};Se.
bimap=yS;Se.URI="Separated";Se.Bifunctor={URI:Se.URI,mapLeft:fS,bimap:hS};Se.Functor={URI:Se.URI,map:pS};Se.flap=(0,uS.flap)(
Se.Functor);var vS=function(e){return e.left};Se.left=vS;var bS=function(e){return e.right};Se.right=bS});var fh=qe(qr=>{"use strict";var wS=qr&&qr.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),TS=qr&&qr.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),kS=qr&&
qr.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&wS(t,e,r);return TS(t,e),t};Object.defineProperty(qr,"__esModule",{value:!0});qr.wiltDefault=SS;
qr.witherDefault=ES;qr.filterE=xS;var ph=kS(Hi());function SS(e,t){return function(r){var n=e.traverse(r);return function(a,i){
return r.map(n(a,i),t.separate)}}}function ES(e,t){return function(r){var n=e.traverse(r);return function(a,i){return r.
map(n(a,i),t.compact)}}}function xS(e){return function(t){var r=e.wither(t);return function(n){return function(a){return r(
a,function(i){return t.map(n(i),function(o){return o?ph.some(i):ph.none})})}}}}});var Th=qe(m=>{"use strict";var AS=m&&m.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),_S=m&&m.__setModuleDefault||
(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),mh=m&&
m.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var r in e)r!=="default"&&Object.prototype.
hasOwnProperty.call(e,r)&&AS(t,e,r);return _S(t,e),t};Object.defineProperty(m,"__esModule",{value:!0});m.match=m.foldW=m.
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
void 0;m.toError=nE;m.elem=wh;m.parseJSON=cE;m.getValidation=fE;var gh=nh(),Vi=Zc(),yh=mh(Xc()),$S=ih(),Yi=uh(),ut=qn(),
zi=Js(),Or=mh(Hi()),gn=dh(),hh=fh();m.left=Or.left;m.right=Or.right;m.flatMap=(0,ut.dual)(2,function(e,t){return(0,m.isLeft)(
e)?e:t(e.right)});var Nt=function(e,t){return(0,ut.pipe)(e,(0,m.map)(t))},ha=function(e,t){return(0,ut.pipe)(e,(0,m.ap)(
t))},Ki=function(e,t,r){return(0,ut.pipe)(e,(0,m.reduce)(t,r))},Gi=function(e){return function(t,r){var n=(0,m.foldMap)(
e);return(0,ut.pipe)(t,n(r))}},Ji=function(e,t,r){return(0,ut.pipe)(e,(0,m.reduceRight)(t,r))},Qs=function(e){var t=(0,m.
traverse)(e);return function(r,n){return(0,ut.pipe)(r,t(n))}},tu=function(e,t,r){return(0,ut.pipe)(e,(0,m.bimap)(t,r))},
ru=function(e,t){return(0,ut.pipe)(e,(0,m.mapLeft)(t))},vh=function(e,t){return(0,ut.pipe)(e,(0,m.alt)(t))},nu=function(e,t){
return(0,ut.pipe)(e,(0,m.extend)(t))},au=function(e,t){return(0,$S.tailRec)(t(e),function(r){return(0,m.isLeft)(r)?(0,m.
right)((0,m.left)(r.left)):(0,m.isLeft)(r.right)?(0,m.left)(t(r.right.left)):(0,m.right)((0,m.right)(r.right.right))})};
m.URI="Either";var RS=function(e,t){return{show:function(r){return(0,m.isLeft)(r)?"left(".concat(e.show(r.left),")"):"ri\
ght(".concat(t.show(r.right),")")}}};m.getShow=RS;var IS=function(e,t){return{equals:function(r,n){return r===n||((0,m.isLeft)(
r)?(0,m.isLeft)(n)&&e.equals(r.left,n.left):(0,m.isRight)(n)&&t.equals(r.right,n.right))}}};m.getEq=IS;var OS=function(e){
return{concat:function(t,r){return(0,m.isLeft)(r)?t:(0,m.isLeft)(t)?r:(0,m.right)(e.concat(t.right,r.right))}}};m.getSemigroup=
OS;var CS=function(e){var t=(0,m.left)(e.empty);return{URI:m.URI,_E:void 0,compact:function(r){return(0,m.isLeft)(r)?r:r.
right._tag==="None"?t:(0,m.right)(r.right.value)},separate:function(r){return(0,m.isLeft)(r)?(0,gn.separated)(r,r):(0,m.
isLeft)(r.right)?(0,gn.separated)((0,m.right)(r.right.left),t):(0,gn.separated)(t,(0,m.right)(r.right.right))}}};m.getCompactable=
CS;var NS=function(e){var t=(0,m.left)(e.empty),r=(0,m.getCompactable)(e),n=r.compact,a=r.separate,i=function(s,l){return(0,m.
isLeft)(s)||l(s.right)?s:t},o=function(s,l){return(0,m.isLeft)(s)?(0,gn.separated)(s,s):l(s.right)?(0,gn.separated)(t,(0,m.
right)(s.right)):(0,gn.separated)((0,m.right)(s.right),t)};return{URI:m.URI,_E:void 0,map:Nt,compact:n,separate:a,filter:i,
filterMap:function(s,l){if((0,m.isLeft)(s))return s;var c=l(s.right);return c._tag==="None"?t:(0,m.right)(c.value)},partition:o,
partitionMap:function(s,l){if((0,m.isLeft)(s))return(0,gn.separated)(s,s);var c=l(s.right);return(0,m.isLeft)(c)?(0,gn.separated)(
(0,m.right)(c.left),t):(0,gn.separated)(t,(0,m.right)(c.right))}}};m.getFilterable=NS;var PS=function(e){var t=(0,m.getFilterable)(
e),r=(0,m.getCompactable)(e);return{URI:m.URI,_E:void 0,map:Nt,compact:t.compact,separate:t.separate,filter:t.filter,filterMap:t.
filterMap,partition:t.partition,partitionMap:t.partitionMap,traverse:Qs,sequence:m.sequence,reduce:Ki,foldMap:Gi,reduceRight:Ji,
wither:(0,hh.witherDefault)(m.Traversable,r),wilt:(0,hh.wiltDefault)(m.Traversable,r)}};m.getWitherable=PS;var DS=function(e){
return{URI:m.URI,_E:void 0,map:Nt,ap:function(t,r){return(0,m.isLeft)(t)?(0,m.isLeft)(r)?(0,m.left)(e.concat(t.left,r.left)):
t:(0,m.isLeft)(r)?r:(0,m.right)(t.right(r.right))},of:m.of}};m.getApplicativeValidation=DS;var MS=function(e){return{URI:m.
URI,_E:void 0,map:Nt,alt:function(t,r){if((0,m.isRight)(t))return t;var n=r();return(0,m.isLeft)(n)?(0,m.left)(e.concat(
t.left,n.left)):n}}};m.getAltValidation=MS;var jS=function(e){return function(t){return(0,m.isLeft)(t)?t:(0,m.right)(e(t.
right))}};m.map=jS;m.Functor={URI:m.URI,map:Nt};m.as=(0,ut.dual)(2,(0,zi.as)(m.Functor));m.asUnit=(0,zi.asUnit)(m.Functor);
m.of=m.right;m.Pointed={URI:m.URI,of:m.of};var LS=function(e){return function(t){return(0,m.isLeft)(t)?t:(0,m.isLeft)(e)?
e:(0,m.right)(t.right(e.right))}};m.apW=LS;m.ap=m.apW;m.Apply={URI:m.URI,map:Nt,ap:ha};m.Applicative={URI:m.URI,map:Nt,ap:ha,
of:m.of};m.Chain={URI:m.URI,map:Nt,ap:ha,chain:m.flatMap};m.Monad={URI:m.URI,map:Nt,ap:ha,of:m.of,chain:m.flatMap};var US=function(e,t){
return function(r){return(0,m.isLeft)(r)?e:t(e,r.right)}};m.reduce=US;var FS=function(e){return function(t){return function(r){
return(0,m.isLeft)(r)?e.empty:t(r.right)}}};m.foldMap=FS;var BS=function(e,t){return function(r){return(0,m.isLeft)(r)?e:
t(r.right,e)}};m.reduceRight=BS;m.Foldable={URI:m.URI,reduce:Ki,foldMap:Gi,reduceRight:Ji};var WS=function(e){return function(t){
return function(r){return(0,m.isLeft)(r)?e.of((0,m.left)(r.left)):e.map(t(r.right),m.right)}}};m.traverse=WS;var HS=function(e){
return function(t){return(0,m.isLeft)(t)?e.of((0,m.left)(t.left)):e.map(t.right,m.right)}};m.sequence=HS;m.Traversable={
URI:m.URI,map:Nt,reduce:Ki,foldMap:Gi,reduceRight:Ji,traverse:Qs,sequence:m.sequence};var qS=function(e,t){return function(r){
return(0,m.isLeft)(r)?(0,m.left)(e(r.left)):(0,m.right)(t(r.right))}};m.bimap=qS;var VS=function(e){return function(t){return(0,m.
isLeft)(t)?(0,m.left)(e(t.left)):t}};m.mapLeft=VS;m.Bifunctor={URI:m.URI,bimap:tu,mapLeft:ru};var YS=function(e){return function(t){
return(0,m.isLeft)(t)?e():t}};m.altW=YS;m.alt=m.altW;m.Alt={URI:m.URI,map:Nt,alt:vh};var zS=function(e){return function(t){
return(0,m.isLeft)(t)?t:(0,m.right)(e(t))}};m.extend=zS;m.Extend={URI:m.URI,map:Nt,extend:nu};m.ChainRec={URI:m.URI,map:Nt,
ap:ha,chain:m.flatMap,chainRec:au};m.throwError=m.left;m.MonadThrow={URI:m.URI,map:Nt,ap:ha,of:m.of,chain:m.flatMap,throwError:m.
throwError};m.FromEither={URI:m.URI,fromEither:ut.identity};m.fromPredicate=(0,Yi.fromPredicate)(m.FromEither);m.fromOption=
(0,Yi.fromOption)(m.FromEither);m.isLeft=Or.isLeft;m.isRight=Or.isRight;var KS=function(e,t){return function(r){return(0,m.
isLeft)(r)?e(r.left):t(r.right)}};m.matchW=KS;m.foldW=m.matchW;m.match=m.matchW;m.fold=m.match;var GS=function(e){return function(t){
return(0,m.isLeft)(t)?e(t.left):t.right}};m.getOrElseW=GS;m.getOrElse=m.getOrElseW;m.flap=(0,zi.flap)(m.Functor);m.apFirst=
(0,Vi.apFirst)(m.Apply);m.apFirstW=m.apFirst;m.apSecond=(0,Vi.apSecond)(m.Apply);m.apSecondW=m.apSecond;m.tap=(0,ut.dual)(
2,yh.tap(m.Chain));m.flattenW=(0,m.flatMap)(ut.identity);m.flatten=m.flattenW;m.duplicate=(0,m.extend)(ut.identity);m.fromOptionK=
(0,Yi.fromOptionK)(m.FromEither);m.chainOptionK=(0,Yi.chainOptionK)(m.FromEither,m.Chain);m.chainOptionKW=m.chainOptionK;
var el={fromEither:m.FromEither.fromEither};m.liftNullable=Or.liftNullable(el);m.liftOption=Or.liftOption(el);var bh={flatMap:m.
flatMap};m.flatMapNullable=Or.flatMapNullable(el,bh);m.flatMapOption=Or.flatMapOption(el,bh);m.filterOrElse=(0,Yi.filterOrElse)(
m.FromEither,m.Chain);m.filterOrElseW=m.filterOrElse;var JS=function(e){return(0,m.isLeft)(e)?(0,m.right)(e.left):(0,m.left)(
e.right)};m.swap=JS;var ZS=function(e){return function(t){return(0,m.isLeft)(t)?e(t.left):t}};m.orElseW=ZS;m.orElse=m.orElseW;
var XS=function(e){return function(t){return t==null?(0,m.left)(e):(0,m.right)(t)}};m.fromNullable=XS;var QS=function(e,t){
try{return(0,m.right)(e())}catch(r){return(0,m.left)(t(r))}};m.tryCatch=QS;var eE=function(e,t){return function(){for(var r=[],
n=0;n<arguments.length;n++)r[n]=arguments[n];return(0,m.tryCatch)(function(){return e.apply(void 0,r)},t)}};m.tryCatchK=
eE;var tE=function(e){var t=(0,m.fromNullable)(e);return function(r){return(0,ut.flow)(r,t)}};m.fromNullableK=tE;var rE=function(e){
var t=(0,m.fromNullableK)(e);return function(r){return(0,m.flatMap)(t(r))}};m.chainNullableK=rE;m.toUnion=(0,m.foldW)(ut.
identity,ut.identity);function nE(e){try{return e instanceof Error?e:new Error(String(e))}catch{return new Error}}function wh(e){
return function(t,r){if(r===void 0){var n=wh(e);return function(a){return n(t,a)}}return(0,m.isLeft)(r)?!1:e.equals(t,r.
right)}}var aE=function(e){return function(t){return(0,m.isLeft)(t)?!1:e(t.right)}};m.exists=aE;m.Do=(0,m.of)(Or.emptyRecord);
m.bindTo=(0,zi.bindTo)(m.Functor);var iE=(0,zi.let)(m.Functor);m.let=iE;m.bind=yh.bind(m.Chain);m.bindW=m.bind;m.apS=(0,Vi.
apS)(m.Apply);m.apSW=m.apS;m.ApT=(0,m.of)(Or.emptyReadonlyArray);var oE=function(e){return function(t){var r=e(0,Or.head(
t));if((0,m.isLeft)(r))return r;for(var n=[r.right],a=1;a<t.length;a++){var i=e(a,t[a]);if((0,m.isLeft)(i))return i;n.push(
i.right)}return(0,m.right)(n)}};m.traverseReadonlyNonEmptyArrayWithIndex=oE;var sE=function(e){var t=(0,m.traverseReadonlyNonEmptyArrayWithIndex)(
e);return function(r){return Or.isNonEmpty(r)?t(r):m.ApT}};m.traverseReadonlyArrayWithIndex=sE;m.traverseArrayWithIndex=
m.traverseReadonlyArrayWithIndex;var lE=function(e){return(0,m.traverseReadonlyArrayWithIndex)(function(t,r){return e(r)})};
m.traverseArray=lE;m.sequenceArray=(0,m.traverseArray)(ut.identity);m.chainW=m.flatMap;m.chain=m.flatMap;m.chainFirst=m.
tap;m.chainFirstW=m.tap;function cE(e,t){return(0,m.tryCatch)(function(){return JSON.parse(e)},t)}var uE=function(e,t){return(0,m.
tryCatch)(function(){var r=JSON.stringify(e);if(typeof r!="string")throw new Error("Converting unsupported structure to \
JSON");return r},t)};m.stringifyJSON=uE;m.either={URI:m.URI,map:Nt,of:m.of,ap:ha,chain:m.flatMap,reduce:Ki,foldMap:Gi,reduceRight:Ji,
traverse:Qs,sequence:m.sequence,bimap:tu,mapLeft:ru,alt:vh,extend:nu,chainRec:au,throwError:m.throwError};m.getApplySemigroup=
(0,Vi.getApplySemigroup)(m.Apply);m.getApplyMonoid=(0,gh.getApplicativeMonoid)(m.Applicative);var dE=function(e,t){return(0,Vi.
getApplySemigroup)((0,m.getApplicativeValidation)(e))(t)};m.getValidationSemigroup=dE;var pE=function(e,t){return(0,gh.getApplicativeMonoid)(
(0,m.getApplicativeValidation)(e))(t)};m.getValidationMonoid=pE;function fE(e){var t=(0,m.getApplicativeValidation)(e).ap,
r=(0,m.getAltValidation)(e).alt;return{URI:m.URI,_E:void 0,map:Nt,of:m.of,chain:m.flatMap,bimap:tu,mapLeft:ru,reduce:Ki,
foldMap:Gi,reduceRight:Ji,extend:nu,traverse:Qs,sequence:m.sequence,chainRec:au,throwError:m.throwError,ap:t,alt:r}}});var Le=qe(w=>{"use strict";var Ne=w&&w.__extends||function(){var e=function(t,r){return e=Object.setPrototypeOf||{__proto__:[]}instanceof
Array&&function(n,a){n.__proto__=a}||function(n,a){for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(n[i]=a[i])},
e(t,r)};return function(t,r){if(typeof r!="function"&&r!==null)throw new TypeError("Class extends value "+String(r)+" is\
 not a constructor or null");e(t,r);function n(){this.constructor=t}t.prototype=r===null?Object.create(r):(n.prototype=r.
prototype,new n)}}(),Ya=w&&w.__assign||function(){return Ya=Object.assign||function(e){for(var t,r=1,n=arguments.length;r<
n;r++){t=arguments[r];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e},Ya.apply(this,arguments)},
hE=w&&w.__spreadArray||function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,i;n<a;n++)(i||!(n in t))&&(i||(i=
Array.prototype.slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.call(t))};Object.defineProperty(w,
"__esModule",{value:!0});w.partial=w.PartialType=w.type=w.InterfaceType=w.array=w.ArrayType=w.recursion=w.RecursiveType=
w.Int=w.brand=w.RefinementType=w.keyof=w.KeyofType=w.literal=w.LiteralType=w.void=w.undefined=w.null=w.UnknownRecord=w.AnyDictionaryType=
w.UnknownArray=w.AnyArrayType=w.boolean=w.BooleanType=w.bigint=w.BigIntType=w.number=w.NumberType=w.string=w.StringType=
w.unknown=w.UnknownType=w.voidType=w.VoidType=w.UndefinedType=w.nullType=w.NullType=w.getIndex=w.getTags=w.emptyTags=w.mergeAll=
w.getDomainKeys=w.appendContext=w.getContextEntry=w.getFunctionName=w.identity=w.Type=w.success=w.failure=w.failures=void 0;
w.alias=w.clean=w.StrictType=w.dictionary=w.object=w.ObjectType=w.Dictionary=w.getDefaultContext=w.getValidationError=w.
interface=w.Array=w.taggedUnion=w.TaggedUnionType=w.Integer=w.refinement=w.any=w.AnyType=w.never=w.NeverType=w.Function=
w.FunctionType=w.exact=w.ExactType=w.strict=w.readonlyArray=w.ReadonlyArrayType=w.readonly=w.ReadonlyType=w.tuple=w.TupleType=
w.intersection=w.IntersectionType=w.union=w.UnionType=w.record=w.DictionaryType=void 0;var dt=Th();w.failures=dt.left;var mE=function(e,t,r){
return(0,w.failures)([{value:e,context:t,message:r}])};w.failure=mE;w.success=dt.right;var Pe=function(){function e(t,r,n,a){
this.name=t,this.is=r,this.validate=n,this.encode=a,this.decode=this.decode.bind(this)}return e.prototype.pipe=function(t,r){
var n=this;return r===void 0&&(r="pipe(".concat(this.name,", ").concat(t.name,")")),new e(r,t.is,function(a,i){var o=n.validate(
a,i);return(0,dt.isLeft)(o)?o:t.validate(o.right,i)},this.encode===w.identity&&t.encode===w.identity?w.identity:function(a){
return n.encode(t.encode(a))})},e.prototype.asDecoder=function(){return this},e.prototype.asEncoder=function(){return this},
e.prototype.decode=function(t){return this.validate(t,[{key:"",type:this,actual:t}])},e}();w.Type=Pe;var gE=function(e){
return e};w.identity=gE;function xh(e){return e.displayName||e.name||"<function".concat(e.length,">")}w.getFunctionName=
xh;function yE(e,t){return{key:e,type:t}}w.getContextEntry=yE;function Zr(e,t,r,n){for(var a=e.length,i=Array(a+1),o=0;o<
a;o++)i[o]=e[o];return i[a]={key:t,type:r,actual:n},i}w.appendContext=Zr;function ga(e,t){for(var r=t.length,n=0;n<r;n++)
e.push(t[n])}var ma=Object.prototype.hasOwnProperty;function ou(e){return Object.keys(e).map(function(t){return"".concat(
t,": ").concat(e[t].name)}).join(", ")}function Zi(e){for(var t=0;t<e.length;t++)if(e[t].encode!==w.identity)return!1;return!0}
function Ah(e){return"{ ".concat(ou(e)," }")}function _h(e){return"Partial<".concat(e,">")}function vE(e,t,r,n){n===void 0&&
(n="{ [K in ".concat(t.name,"]: ").concat(r.name," }"));for(var a=e.length,i={},o=0;o<a;o++)i[e[o]]=r;var s=(0,w.strict)(
i,n);return new pu(n,function(l){return s.is(l)},s.validate,s.encode,t,r)}function cu(e){var t;if(Ih(e)){var r=e.value;if(w.
string.is(r))return t={},t[r]=null,t}else{if(EE(e))return e.keys;if(Ch(e)){var n=e.types.map(function(a){return cu(a)});
return n.some(tl.is)?void 0:Object.assign.apply(Object,hE([{}],n,!1))}}}w.getDomainKeys=cu;function kh(e,t){for(var r=Object.
keys(e),n=r.length,a=!1,i={},o=0;o<n;o++){var s=r[o];t.is(s)?i[s]=e[s]:a=!0}return a?i:e}function bE(e,t,r){return r===void 0&&
(r="{ [K in ".concat(e.name,"]: ").concat(t.name," }")),new pu(r,function(n){return w.UnknownRecord.is(n)?Object.keys(n).
every(function(a){return!e.is(a)||t.is(n[a])}):Eh(t)&&Array.isArray(n)},function(n,a){if(w.UnknownRecord.is(n)){for(var i={},
o=[],s=Object.keys(n),l=s.length,c=!1,u=0;u<l;u++){var d=s[u],f=n[d],h=e.validate(d,Zr(a,d,e,d));if((0,dt.isLeft)(h))c=!0;else{
var v=h.right;c=c||v!==d,d=v;var b=t.validate(f,Zr(a,d,t,f));if((0,dt.isLeft)(b))ga(o,b.left);else{var T=b.right;c=c||T!==
f,i[d]=T}}}return o.length>0?(0,w.failures)(o):(0,w.success)(c?i:n)}return Eh(t)&&Array.isArray(n)?(0,w.success)(n):(0,w.
failure)(n,a)},e.encode===w.identity&&t.encode===w.identity?function(n){return kh(n,e)}:function(n){for(var a={},i=Object.
keys(kh(n,e)),o=i.length,s=0;s<o;s++){var l=i[s];a[String(e.encode(l))]=t.encode(n[l])}return a},e,t)}function $h(e){return"\
("+e.map(function(t){return t.name}).join(" | ")+")"}function su(e,t){for(var r=!0,n=!0,a=!w.UnknownRecord.is(e),i=0,o=t;i<
o.length;i++){var s=o[i];s!==e&&(r=!1),w.UnknownRecord.is(s)&&(n=!1)}if(r)return e;if(n)return t[t.length-1];for(var l={},
c=0,u=t;c<u.length;c++){var s=u[c];for(var d in s)(!ma.call(l,d)||a||s[d]!==e[d])&&(l[d]=s[d])}return l}w.mergeAll=su;function lu(e){
switch(e._tag){case"RefinementType":case"ReadonlyType":return lu(e.type);case"InterfaceType":case"StrictType":case"Parti\
alType":return e.props;case"IntersectionType":return e.types.reduce(function(t,r){return Object.assign(t,lu(r))},{})}}function Sh(e,t){
for(var r=Object.getOwnPropertyNames(e),n=!1,a={},i=0;i<r.length;i++){var o=r[i];ma.call(t,o)?a[o]=e[o]:n=!0}return n?a:
e}function wE(e){return Oh(e)?"{| ".concat(ou(e.props)," |}"):xE(e)?_h("{| ".concat(ou(e.props)," |}")):"Exact<".concat(
e.name,">")}function TE(e){return e.length>0}w.emptyTags={};function Rh(e,t){for(var r=[],n=0,a=e;n<a.length;n++){var i=a[n];
t.indexOf(i)!==-1&&r.push(i)}return r}function kE(e,t){if(e===w.emptyTags)return t;if(t===w.emptyTags)return e;var r=Object.
assign({},e);for(var n in t)if(ma.call(e,n)){var a=Rh(e[n],t[n]);if(TE(a))r[n]=a;else{r=w.emptyTags;break}}else r[n]=t[n];
return r}function SE(e,t){if(e===w.emptyTags||t===w.emptyTags)return w.emptyTags;var r=w.emptyTags;for(var n in e)if(ma.
call(t,n)){var a=Rh(e[n],t[n]);a.length===0&&(r===w.emptyTags&&(r={}),r[n]=e[n].concat(t[n]))}return r}function Eh(e){return e.
_tag==="AnyType"}function Ih(e){return e._tag==="LiteralType"}function EE(e){return e._tag==="KeyofType"}function Oh(e){
return e._tag==="InterfaceType"}function xE(e){return e._tag==="PartialType"}function AE(e){return e._tag==="StrictType"}
function _E(e){return e._tag==="ExactType"}function $E(e){return e._tag==="RefinementType"}function RE(e){return e._tag===
"IntersectionType"}function Ch(e){return e._tag==="UnionType"}function IE(e){return e._tag==="RecursiveType"}function OE(e){
return e._tag==="ReadonlyType"}var iu=[];function Vn(e){if(iu.indexOf(e)!==-1)return w.emptyTags;if(Oh(e)||AE(e)){var t=w.
emptyTags;for(var r in e.props){var n=e.props[r];Ih(n)&&(t===w.emptyTags&&(t={}),t[r]=[n.value])}return t}else{if(_E(e)||
$E(e)||OE(e))return Vn(e.type);if(RE(e))return e.types.reduce(function(i,o){return kE(i,Vn(o))},w.emptyTags);if(Ch(e))return e.
types.slice(1).reduce(function(i,o){return SE(i,Vn(o))},Vn(e.types[0]));if(IE(e)){iu.push(e);var a=Vn(e.type);return iu.
pop(),a}}return w.emptyTags}w.getTags=Vn;function Nh(e){var t=Vn(e[0]),r=Object.keys(t),n=e.length,a=function(c){for(var u=t[c].
slice(),d=[t[c]],f=1;f<n;f++){var h=e[f],v=Vn(h),b=v[c];if(b===void 0)return"continue-keys";if(b.some(function(T){return u.
indexOf(T)!==-1}))return"continue-keys";u.push.apply(u,b),d.push(b)}return{value:[c,d]}};e:for(var i=0,o=r;i<o.length;i++){
var s=o[i],l=a(s);if(typeof l=="object")return l.value;switch(l){case"continue-keys":continue e}}}w.getIndex=Nh;var Ph=function(e){
Ne(t,e);function t(){var r=e.call(this,"null",function(n){return n===null},function(n,a){return r.is(n)?(0,w.success)(n):
(0,w.failure)(n,a)},w.identity)||this;return r._tag="NullType",r}return t}(Pe);w.NullType=Ph;w.nullType=new Ph;w.null=w.
nullType;var Dh=function(e){Ne(t,e);function t(){var r=e.call(this,"undefined",function(n){return n===void 0},function(n,a){
return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="UndefinedType",r}return t}(Pe);w.UndefinedType=
Dh;var tl=new Dh;w.undefined=tl;var Mh=function(e){Ne(t,e);function t(){var r=e.call(this,"void",tl.is,tl.validate,w.identity)||
this;return r._tag="VoidType",r}return t}(Pe);w.VoidType=Mh;w.voidType=new Mh;w.void=w.voidType;var jh=function(e){Ne(t,
e);function t(){var r=e.call(this,"unknown",function(n){return!0},w.success,w.identity)||this;return r._tag="UnknownType",
r}return t}(Pe);w.UnknownType=jh;w.unknown=new jh;var Lh=function(e){Ne(t,e);function t(){var r=e.call(this,"string",function(n){
return typeof n=="string"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r.
_tag="StringType",r}return t}(Pe);w.StringType=Lh;w.string=new Lh;var Uh=function(e){Ne(t,e);function t(){var r=e.call(this,
"number",function(n){return typeof n=="number"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||
this;return r._tag="NumberType",r}return t}(Pe);w.NumberType=Uh;w.number=new Uh;var Fh=function(e){Ne(t,e);function t(){
var r=e.call(this,"bigint",function(n){return typeof n=="bigint"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(
n,a)},w.identity)||this;return r._tag="BigIntType",r}return t}(Pe);w.BigIntType=Fh;w.bigint=new Fh;var Bh=function(e){Ne(
t,e);function t(){var r=e.call(this,"boolean",function(n){return typeof n=="boolean"},function(n,a){return r.is(n)?(0,w.
success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="BooleanType",r}return t}(Pe);w.BooleanType=Bh;w.boolean=
new Bh;var Wh=function(e){Ne(t,e);function t(){var r=e.call(this,"UnknownArray",Array.isArray,function(n,a){return r.is(
n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="AnyArrayType",r}return t}(Pe);w.AnyArrayType=Wh;
w.UnknownArray=new Wh;w.Array=w.UnknownArray;var Hh=function(e){Ne(t,e);function t(){var r=e.call(this,"UnknownRecord",function(n){
return n!==null&&typeof n=="object"&&!Array.isArray(n)},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},
w.identity)||this;return r._tag="AnyDictionaryType",r}return t}(Pe);w.AnyDictionaryType=Hh;w.UnknownRecord=new Hh;var qh=function(e){
Ne(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.value=o,s._tag="LiteralType",s}return t}(Pe);w.LiteralType=
qh;function CE(e,t){t===void 0&&(t=JSON.stringify(e));var r=function(n){return n===e};return new qh(t,r,function(n,a){return r(
n)?(0,w.success)(e):(0,w.failure)(n,a)},w.identity,e)}w.literal=CE;var Vh=function(e){Ne(t,e);function t(r,n,a,i,o){var s=e.
call(this,r,n,a,i)||this;return s.keys=o,s._tag="KeyofType",s}return t}(Pe);w.KeyofType=Vh;function NE(e,t){t===void 0&&
(t=Object.keys(e).map(function(n){return JSON.stringify(n)}).join(" | "));var r=function(n){return w.string.is(n)&&ma.call(
e,n)};return new Vh(t,r,function(n,a){return r(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity,e)}w.keyof=NE;var Yh=function(e){
Ne(t,e);function t(r,n,a,i,o,s){var l=e.call(this,r,n,a,i)||this;return l.type=o,l.predicate=s,l._tag="RefinementType",l}
return t}(Pe);w.RefinementType=Yh;function zh(e,t,r){return hu(e,t,r)}w.brand=zh;w.Int=zh(w.number,function(e){return Number.
isInteger(e)},"Int");var uu=function(e){Ne(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.runDefinition=
o,s._tag="RecursiveType",s}return t}(Pe);w.RecursiveType=uu;Object.defineProperty(uu.prototype,"type",{get:function(){return this.
runDefinition()},enumerable:!0,configurable:!0});function PE(e,t){var r,n=function(){return r||(r=t(a),r.name=e),r},a=new uu(
e,function(i){return n().is(i)},function(i,o){return n().validate(i,o)},function(i){return n().encode(i)},n);return a}w.
recursion=PE;var Kh=function(e){Ne(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="A\
rrayType",s}return t}(Pe);w.ArrayType=Kh;function Gh(e,t){return t===void 0&&(t="Array<".concat(e.name,">")),new Kh(t,function(r){
return w.UnknownArray.is(r)&&r.every(e.is)},function(r,n){var a=w.UnknownArray.validate(r,n);if((0,dt.isLeft)(a))return a;
for(var i=a.right,o=i.length,s=i,l=[],c=0;c<o;c++){var u=i[c],d=e.validate(u,Zr(n,String(c),e,u));if((0,dt.isLeft)(d))ga(
l,d.left);else{var f=d.right;f!==u&&(s===i&&(s=i.slice()),s[c]=f)}}return l.length>0?(0,w.failures)(l):(0,w.success)(s)},
e.encode===w.identity?w.identity:function(r){return r.map(e.encode)},e)}w.array=Gh;var Jh=function(e){Ne(t,e);function t(r,n,a,i,o){
var s=e.call(this,r,n,a,i)||this;return s.props=o,s._tag="InterfaceType",s}return t}(Pe);w.InterfaceType=Jh;function du(e,t){
t===void 0&&(t=Ah(e));var r=Object.keys(e),n=r.map(function(i){return e[i]}),a=r.length;return new Jh(t,function(i){if(w.
UnknownRecord.is(i)){for(var o=0;o<a;o++){var s=r[o],l=i[s];if(l===void 0&&!ma.call(i,s)||!n[o].is(l))return!1}return!0}
return!1},function(i,o){var s=w.UnknownRecord.validate(i,o);if((0,dt.isLeft)(s))return s;for(var l=s.right,c=l,u=[],d=0;d<
a;d++){var f=r[d],h=c[f],v=n[d],b=v.validate(h,Zr(o,f,v,h));if((0,dt.isLeft)(b))ga(u,b.left);else{var T=b.right;(T!==h||
T===void 0&&!ma.call(c,f))&&(c===l&&(c=Ya({},l)),c[f]=T)}}return u.length>0?(0,w.failures)(u):(0,w.success)(c)},Zi(n)?w.
identity:function(i){for(var o=Ya({},i),s=0;s<a;s++){var l=r[s],c=n[s].encode;c!==w.identity&&(o[l]=c(i[l]))}return o},e)}
w.type=du;w.interface=du;var Zh=function(e){Ne(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.props=
o,s._tag="PartialType",s}return t}(Pe);w.PartialType=Zh;function DE(e,t){t===void 0&&(t=_h(Ah(e)));var r=Object.keys(e),
n=r.map(function(i){return e[i]}),a=r.length;return new Zh(t,function(i){if(w.UnknownRecord.is(i)){for(var o=0;o<a;o++){
var s=r[o],l=i[s];if(l!==void 0&&!e[s].is(l))return!1}return!0}return!1},function(i,o){var s=w.UnknownRecord.validate(i,
o);if((0,dt.isLeft)(s))return s;for(var l=s.right,c=l,u=[],d=0;d<a;d++){var f=r[d],h=c[f],v=e[f],b=v.validate(h,Zr(o,f,v,
h));if((0,dt.isLeft)(b))h!==void 0&&ga(u,b.left);else{var T=b.right;T!==h&&(c===l&&(c=Ya({},l)),c[f]=T)}}return u.length>
0?(0,w.failures)(u):(0,w.success)(c)},Zi(n)?w.identity:function(i){for(var o=Ya({},i),s=0;s<a;s++){var l=r[s],c=i[l];c!==
void 0&&(o[l]=n[s].encode(c))}return o},e)}w.partial=DE;var pu=function(e){Ne(t,e);function t(r,n,a,i,o,s){var l=e.call(
this,r,n,a,i)||this;return l.domain=o,l.codomain=s,l._tag="DictionaryType",l}return t}(Pe);w.DictionaryType=pu;function Xh(e,t,r){
var n=cu(e);return n?vE(Object.keys(n),e,t,r):bE(e,t,r)}w.record=Xh;var fu=function(e){Ne(t,e);function t(r,n,a,i,o){var s=e.
call(this,r,n,a,i)||this;return s.types=o,s._tag="UnionType",s}return t}(Pe);w.UnionType=fu;function Qh(e,t){t===void 0&&
(t=$h(e));var r=Nh(e);if(r!==void 0&&e.length>0){var n=r[0],a=r[1],i=a.length,o=function(s){for(var l=0;l<i;l++)if(a[l].
indexOf(s)!==-1)return l};return new rl(t,function(s){if(w.UnknownRecord.is(s)){var l=o(s[n]);return l!==void 0?e[l].is(
s):!1}return!1},function(s,l){var c=w.UnknownRecord.validate(s,l);if((0,dt.isLeft)(c))return c;var u=c.right,d=o(u[n]);if(d===
void 0)return(0,w.failure)(s,l);var f=e[d];return f.validate(u,Zr(l,String(d),f,u))},Zi(e)?w.identity:function(s){var l=o(
s[n]);if(l===void 0)throw new Error("no codec found to encode value in union codec ".concat(t));return e[l].encode(s)},e,
n)}else return new fu(t,function(s){return e.some(function(l){return l.is(s)})},function(s,l){for(var c=[],u=0;u<e.length;u++){
var d=e[u],f=d.validate(s,Zr(l,String(u),d,s));if((0,dt.isLeft)(f))ga(c,f.left);else return(0,w.success)(f.right)}return(0,w.
failures)(c)},Zi(e)?w.identity:function(s){for(var l=0,c=e;l<c.length;l++){var u=c[l];if(u.is(s))return u.encode(s)}throw new Error(
"no codec found to encode value in union type ".concat(t))},e)}w.union=Qh;var em=function(e){Ne(t,e);function t(r,n,a,i,o){
var s=e.call(this,r,n,a,i)||this;return s.types=o,s._tag="IntersectionType",s}return t}(Pe);w.IntersectionType=em;function ME(e,t){
t===void 0&&(t="(".concat(e.map(function(n){return n.name}).join(" & "),")"));var r=e.length;return new em(t,function(n){
return e.every(function(a){return a.is(n)})},e.length===0?w.success:function(n,a){for(var i=[],o=[],s=0;s<r;s++){var l=e[s],
c=l.validate(n,Zr(a,String(s),l,n));(0,dt.isLeft)(c)?ga(o,c.left):i.push(c.right)}return o.length>0?(0,w.failures)(o):(0,w.
success)(su(n,i))},e.length===0?w.identity:function(n){return su(n,e.map(function(a){return a.encode(n)}))},e)}w.intersection=
ME;var tm=function(e){Ne(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.types=o,s._tag="TupleType",
s}return t}(Pe);w.TupleType=tm;function jE(e,t){t===void 0&&(t="[".concat(e.map(function(n){return n.name}).join(", "),"\
]"));var r=e.length;return new tm(t,function(n){return w.UnknownArray.is(n)&&n.length===r&&e.every(function(a,i){return a.
is(n[i])})},function(n,a){var i=w.UnknownArray.validate(n,a);if((0,dt.isLeft)(i))return i;for(var o=i.right,s=o.length>r?
o.slice(0,r):o,l=[],c=0;c<r;c++){var u=o[c],d=e[c],f=d.validate(u,Zr(a,String(c),d,u));if((0,dt.isLeft)(f))ga(l,f.left);else{
var h=f.right;h!==u&&(s===o&&(s=o.slice()),s[c]=h)}}return l.length>0?(0,w.failures)(l):(0,w.success)(s)},Zi(e)?w.identity:
function(n){return e.map(function(a,i){return a.encode(n[i])})},e)}w.tuple=jE;var rm=function(e){Ne(t,e);function t(r,n,a,i,o){
var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="ReadonlyType",s}return t}(Pe);w.ReadonlyType=rm;function LE(e,t){
return t===void 0&&(t="Readonly<".concat(e.name,">")),new rm(t,e.is,e.validate,e.encode,e)}w.readonly=LE;var nm=function(e){
Ne(t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="ReadonlyArrayType",s}return t}(Pe);
w.ReadonlyArrayType=nm;function UE(e,t){t===void 0&&(t="ReadonlyArray<".concat(e.name,">"));var r=Gh(e);return new nm(t,
r.is,r.validate,r.encode,e)}w.readonlyArray=UE;var FE=function(e,t){return im(du(e),t)};w.strict=FE;var am=function(e){Ne(
t,e);function t(r,n,a,i,o){var s=e.call(this,r,n,a,i)||this;return s.type=o,s._tag="ExactType",s}return t}(Pe);w.ExactType=
am;function im(e,t){t===void 0&&(t=wE(e));var r=lu(e);return new am(t,e.is,function(n,a){var i=w.UnknownRecord.validate(
n,a);if((0,dt.isLeft)(i))return i;var o=e.validate(n,a);return(0,dt.isLeft)(o)?o:(0,dt.right)(Sh(o.right,r))},function(n){
return e.encode(Sh(n,r))},e)}w.exact=im;var om=function(e){Ne(t,e);function t(){var r=e.call(this,"Function",function(n){
return typeof n=="function"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r.
_tag="FunctionType",r}return t}(Pe);w.FunctionType=om;w.Function=new om;var sm=function(e){Ne(t,e);function t(){var r=e.
call(this,"never",function(n){return!1},function(n,a){return(0,w.failure)(n,a)},function(){throw new Error("cannot encod\
e never")})||this;return r._tag="NeverType",r}return t}(Pe);w.NeverType=sm;w.never=new sm;var lm=function(e){Ne(t,e);function t(){
var r=e.call(this,"any",function(n){return!0},w.success,w.identity)||this;return r._tag="AnyType",r}return t}(Pe);w.AnyType=
lm;w.any=new lm;function hu(e,t,r){return r===void 0&&(r="(".concat(e.name," | ").concat(xh(t),")")),new Yh(r,function(n){
return e.is(n)&&t(n)},function(n,a){var i=e.validate(n,a);if((0,dt.isLeft)(i))return i;var o=i.right;return t(o)?(0,w.success)(
o):(0,w.failure)(o,a)},e.encode,e,t)}w.refinement=hu;w.Integer=hu(w.number,Number.isInteger,"Integer");var rl=function(e){
Ne(t,e);function t(r,n,a,i,o,s){var l=e.call(this,r,n,a,i,o)||this;return l.tag=s,l}return t}(fu);w.TaggedUnionType=rl;var BE=function(e,t,r){
r===void 0&&(r=$h(t));var n=Qh(t,r);return n instanceof rl?n:(console.warn("[io-ts] Cannot build a tagged union for ".concat(
r,", returning a de-optimized union")),new rl(r,n.is,n.validate,n.encode,t,e))};w.taggedUnion=BE;var WE=function(e,t){return{
value:e,context:t}};w.getValidationError=WE;var HE=function(e){return[{key:"",type:e}]};w.getDefaultContext=HE;w.Dictionary=
w.UnknownRecord;var cm=function(e){Ne(t,e);function t(){var r=e.call(this,"object",function(n){return n!==null&&typeof n==
"object"},function(n,a){return r.is(n)?(0,w.success)(n):(0,w.failure)(n,a)},w.identity)||this;return r._tag="ObjectType",
r}return t}(Pe);w.ObjectType=cm;w.object=new cm;w.dictionary=Xh;var qE=function(e){Ne(t,e);function t(r,n,a,i,o){var s=e.
call(this,r,n,a,i)||this;return s.props=o,s._tag="StrictType",s}return t}(Pe);w.StrictType=qE;function VE(e){return e}w.
clean=VE;function YE(e){return function(){return e}}w.alias=YE});var hm=qe((NL,fm)=>{"use strict";var ot=class e extends Array{constructor(t,r){if(super(t),this.sign=r,Object.setPrototypeOf(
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
let v=[],b=[],T=!1;do{let k=0,x=0;for(;;){let R;if(o-48>>>0<f)R=o-48;else if((32|o)-97>>>0<h)R=(32|o)-87;else{T=!0;break}
if(x+=l,k=k<<l|R,++i===a){T=!0;break}if(o=t.charCodeAt(i),30<x+l)break}v.push(k),b.push(x)}while(!T);e.__fillFromParts(d,
v,b)}else{d.__initializeDigits();let v=!1,b=0;do{let T=0,k=1;for(;;){let R;if(o-48>>>0<f)R=o-48;else if((32|o)-97>>>0<h)
R=(32|o)-87;else{v=!0;break}let N=k*r;if(1073741823<N)break;if(k=N,T=T*r+R,b++,++i===a){v=!0;break}o=t.charCodeAt(i)}c=30*
e.__kBitsPerCharTableMultiplier-1;let x=0|(l*b+c>>>e.__kBitsPerCharTableShift)/30;d.__inplaceMultiplyAdd(k,T,x)}while(!v)}
if(i!==a){if(!e.__isWhitespace(o))return null;for(i++;i<a;i++)if(o=t.charCodeAt(i),!e.__isWhitespace(o))return null}return d.
sign=n==-1,d.__trim()}static __fillFromParts(t,r,n){let a=0,i=0,o=0;for(let s=r.length-1;0<=s;s--){let l=r[s],c=n[s];i|=
l<<o,o+=c,o===30?(t.__setDigit(a++,i),o=0,i=0):30<o&&(t.__setDigit(a++,1073741823&i),o-=30,i=l>>>c-o)}if(i!==0){if(a>=t.
length)throw new Error("implementation bug");t.__setDigit(a++,i)}for(;a<t.length;a++)t.__setDigit(a,0)}static __toStringBasePowerOfTwo(t,r){
let n=t.length,a=r-1;a=(85&a>>>1)+(85&a),a=(51&a>>>2)+(51&a),a=(15&a>>>4)+(15&a);let i=a,o=r-1,s=t.__digit(n-1),l=e.__clz30(
s),c=0|(30*n-l+i-1)/i;if(t.sign&&c++,268435456<c)throw new Error("string too long");let u=Array(c),d=c-1,f=0,h=0;for(let b=0;b<
n-1;b++){let T=t.__digit(b),k=(f|T<<h)&o;u[d--]=e.__kConversionChars[k];let x=i-h;for(f=T>>>x,h=30-x;h>=i;)u[d--]=e.__kConversionChars[f&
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
b=0;let x=t.__unsignedDigit(k);if(x>b)return e.__absoluteGreater(n);if(x<b)return e.__absoluteLess(n)}if(d!==0||f!==0){if(T===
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
i-1),h=0;for(let v,b=s;0<=b;b--){v=32767;let T=d.__halfDigit(b+i);if(T!==f){let x=(T<<15|d.__halfDigit(b+i-1))>>>0;v=0|x/
f;let R=0|x%f,N=r.__halfDigit(i-2),I=d.__halfDigit(b+i-2);for(;e.__imul(v,N)>>>0>(R<<16|I)>>>0&&(v--,R+=f,!(32767<R)););}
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
return(1073741823&t)===t}};ot.__kMaxLength=33554432,ot.__kMaxLengthBits=ot.__kMaxLength<<5,ot.__kMaxBitsPerChar=[0,0,32,
51,64,75,83,90,96,102,107,111,115,119,122,126,128,131,134,136,139,141,143,145,147,149,151,153,154,156,158,159,160,162,163,
165,166],ot.__kBitsPerCharTableShift=5,ot.__kBitsPerCharTableMultiplier=1<<ot.__kBitsPerCharTableShift,ot.__kConversionChars=
["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t",
"u","v","w","x","y","z"],ot.__kBitConversionBuffer=new ArrayBuffer(8),ot.__kBitConversionDouble=new Float64Array(ot.__kBitConversionBuffer),
ot.__kBitConversionInts=new Int32Array(ot.__kBitConversionBuffer),ot.__kBitConversionIntHigh=ot.__detectBigEndian()?0:1,
ot.__kBitConversionIntLow=ot.__detectBigEndian()?1:0,ot.__clz30=Math.clz32?function(e){return Math.clz32(e)-2}:function(e){
return e===0?30:0|29-(0|Math.log(e>>>0)/Math.LN2)},ot.__imul=Math.imul||function(e,t){return 0|e*t},fm.exports=ot});var Zg=qe((LL,Jg)=>{"use strict";var Gg="ArrowFunctionExpression",z1={name:"arrow",init(e){e.addBinaryOp("=>",.1,!0),e.hooks.
add("gobble-expression",function(n){if(this.gobbleSpaces(),this.code===e.OPAREN_CODE){let a=this.index;if(this.index++,this.
gobbleSpaces(),this.code===e.CPAREN_CODE){this.index++;let i=this.gobbleBinaryOp();if(i==="=>"){let o=this.gobbleBinaryExpression();
o||this.throwError("Expected expression after "+i),n.node={type:Gg,params:null,body:o};return}}this.index=a}}),e.hooks.add(
"after-expression",function(n){t(n.node)});function t(r){r&&(Object.values(r).forEach(n=>{n&&typeof n=="object"&&t(n)}),
r.operator==="=>"&&(r.type=Gg,r.params=r.left?[r.left]:null,r.body=r.right,r.params&&r.params[0].type===e.SEQUENCE_EXP&&
(r.params=r.params[0].expressions),delete r.left,delete r.right,delete r.operator))}}};Jg.exports=z1});var ey=qe((UL,Qg)=>{"use strict";var K1="ObjectExpression",Xg="Property",G1={name:"object",init(e){function t(r){if(this.
code===123){this.index++;let n=[];for(;!isNaN(this.code);){if(this.gobbleSpaces(),this.code===125){this.index++,r.node=this.
gobbleTokenProperty({type:K1,properties:n});return}let a=this.gobbleExpression();if(!a)break;if(this.gobbleSpaces(),a.type===
e.IDENTIFIER&&(this.code===e.COMMA_CODE||this.code===125))n.push({type:Xg,computed:!1,key:a,value:a,shorthand:!0});else if(this.
code===e.COLON_CODE){this.index++;let i=this.gobbleExpression();i||this.throwError("unexpected object property");let o=a.
type===e.ARRAY_EXP;n.push({type:Xg,computed:o,key:o?a.elements[0]:a,value:i,shorthand:!1}),this.gobbleSpaces()}else a&&n.
push(a);this.code===e.COMMA_CODE&&this.index++}this.throwError("missing }")}}e.hooks.add("gobble-token",t)}};Qg.exports=
G1});var ry=qe((FL,ty)=>{"use strict";var J1={name:"regex",init(e){e.hooks.add("gobble-token",function(r){if(this.code===47){
let n=++this.index,a=!1;for(;this.index<this.expr.length;){if(this.code===47&&!a){let i=this.expr.slice(n,this.index),o="";
for(;++this.index<this.expr.length;){let l=this.code;if(l>=97&&l<=122||l>=65&&l<=90||l>=48&&l<=57)o+=this.char;else break}
let s;try{s=new RegExp(i,o)}catch(l){this.throwError(l.message)}return r.node={type:e.LITERAL,value:s,raw:this.expr.slice(
n-1,this.index)},r.node=this.gobbleTokenProperty(r.node),r.node}this.code===e.OBRACK_CODE?a=!0:a&&this.code===e.CBRACK_CODE&&
(a=!1),this.index+=this.code===92?2:1}this.throwError("Unclosed Regex")}})}};ty.exports=J1});var ay=qe((BL,ny)=>{"use strict";var Z1={name:"jsepSpread",init(e){e.hooks.add("gobble-token",function(r){[0,1,2].every(
n=>this.expr.charCodeAt(this.index+n)===e.PERIOD_CODE)&&(this.index+=3,r.node={type:"SpreadElement",argument:this.gobbleExpression()})})}};
ny.exports=Z1});var oy=qe((WL,iy)=>{"use strict";var X1="TaggedTemplateExpression",Q1="TemplateLiteral",ex="TemplateElement",tx={name:"j\
sepTemplateLiteral",init(e){function t(r,n=!0){if(this.code===96){let a={type:Q1,quasis:[],expressions:[]},i="",o="",s=!1,
l=this.expr.length,c=()=>a.quasis.push({type:ex,value:{raw:o,cooked:i},tail:s});for(;this.index<l;){let u=this.expr.charAt(
++this.index);if(u==="`")return this.index+=1,s=!0,c(),r.node=a,n&&(r.node=this.gobbleTokenProperty(r.node)),r.node;if(u===
"$"&&this.expr.charAt(this.index+1)==="{")this.index+=2,c(),o="",i="",a.expressions.push(...this.gobbleExpressions(125)),
this.code!==125&&this.throwError("unclosed ${");else if(u==="\\")switch(o+=u,u=this.expr.charAt(++this.index),o+=u,u){case"\
n":i+=`
`;break;case"r":i+="\r";break;case"t":i+="	";break;case"b":i+="\b";break;case"f":i+="\f";break;case"v":i+="\v";break;default:
i+=u}else i+=u,o+=u}this.throwError("Unclosed `")}}e.hooks.add("gobble-token",t),e.hooks.add("after-token",function(n){if((n.
node.type===e.IDENTIFIER||n.node.type===e.MEMBER_EXP)&&this.code===96)return n.node={type:X1,tag:n.node,quasi:t.bind(this)(
n,!1)},n.node=this.gobbleTokenProperty(n.node),n.node})}};iy.exports=tx});var Ty=qe(ye=>{"use strict";var Pd=Symbol.for("react.transitional.element"),vx=Symbol.for("react.portal"),bx=Symbol.for(
"react.fragment"),wx=Symbol.for("react.strict_mode"),Tx=Symbol.for("react.profiler"),kx=Symbol.for("react.consumer"),Sx=Symbol.
for("react.context"),Ex=Symbol.for("react.forward_ref"),xx=Symbol.for("react.suspense"),Ax=Symbol.for("react.memo"),my=Symbol.
for("react.lazy"),uy=Symbol.iterator;function _x(e){return e===null||typeof e!="object"?null:(e=uy&&e[uy]||e["@@iterator"],
typeof e=="function"?e:null)}var gy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},
enqueueSetState:function(){}},yy=Object.assign,vy={};function mi(e,t,r){this.props=e,this.context=t,this.refs=vy,this.updater=
r||gy}mi.prototype.isReactComponent={};mi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&
e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variabl\
es.");this.updater.enqueueSetState(this,e,t,"setState")};mi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(
this,e,"forceUpdate")};function by(){}by.prototype=mi.prototype;function Dd(e,t,r){this.props=e,this.context=t,this.refs=
vy,this.updater=r||gy}var Md=Dd.prototype=new by;Md.constructor=Dd;yy(Md,mi.prototype);Md.isPureReactComponent=!0;var dy=Array.
isArray,Xe={H:null,A:null,T:null,S:null,V:null},wy=Object.prototype.hasOwnProperty;function jd(e,t,r,n,a,i){return r=i.ref,
{$$typeof:Pd,type:e,key:t,ref:r!==void 0?r:null,props:i}}function $x(e,t){return jd(e.type,t,void 0,void 0,void 0,e.props)}
function Ld(e){return typeof e=="object"&&e!==null&&e.$$typeof===Pd}function Rx(e){var t={"=":"=0",":":"=2"};return"$"+e.
replace(/[=:]/g,function(r){return t[r]})}var py=/\/+/g;function Nd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?
Rx(""+e.key):t.toString(36)}function fy(){}function Ix(e){switch(e.status){case"fulfilled":return e.value;case"rejected":
throw e.reason;default:switch(typeof e.status=="string"?e.then(fy,fy):(e.status="pending",e.then(function(t){e.status===
"pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"\
fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function hi(e,t,r,n,a){var i=typeof e;(i==="undefined"||
i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"\
object":switch(e.$$typeof){case Pd:case vx:o=!0;break;case my:return o=e._init,hi(o(e._payload),t,r,n,a)}}if(o)return a=
a(e),o=n===""?"."+Nd(e,0):n,dy(a)?(r="",o!=null&&(r=o.replace(py,"$&/")+"/"),hi(a,t,r,"",function(c){return c})):a!=null&&
(Ld(a)&&(a=$x(a,r+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(py,"$&/")+"/")+o)),t.push(a)),1;o=0;var s=n===""?
".":n+":";if(dy(e))for(var l=0;l<e.length;l++)n=e[l],i=s+Nd(n,l),o+=hi(n,t,r,i,a);else if(l=_x(e),typeof l=="function")for(e=
l.call(e),l=0;!(n=e.next()).done;)n=n.value,i=s+Nd(n,l++),o+=hi(n,t,r,i,a);else if(i==="object"){if(typeof e.then=="func\
tion")return hi(Ix(e),t,r,n,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object O\
bject]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use a\
n array instead.")}return o}function Ul(e,t,r){if(e==null)return e;var n=[],a=0;return hi(e,n,"","",function(i){return t.
call(r,i,a++)}),n}function Ox(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===
-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&
(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var hy=typeof reportError=="function"?
reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("e\
rror",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(
e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.
emit("uncaughtException",e);return}console.error(e)};function Cx(){}ye.Children={map:Ul,forEach:function(e,t,r){Ul(e,function(){
t.apply(this,arguments)},r)},count:function(e){var t=0;return Ul(e,function(){t++}),t},toArray:function(e){return Ul(e,function(t){
return t})||[]},only:function(e){if(!Ld(e))throw Error("React.Children.only expected to receive a single React element c\
hild.");return e}};ye.Component=mi;ye.Fragment=bx;ye.Profiler=Tx;ye.PureComponent=Dd;ye.StrictMode=wx;ye.Suspense=xx;ye.
__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xe;ye.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Xe.
H.useMemoCache(e)}};ye.cache=function(e){return function(){return e.apply(null,arguments)}};ye.cloneElement=function(e,t,r){
if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=yy({},e.props),a=e.key,i=void 0;
if(t!=null)for(o in t.ref!==void 0&&(i=void 0),t.key!==void 0&&(a=""+t.key),t)!wy.call(t,o)||o==="key"||o==="__self"||o===
"__source"||o==="ref"&&t.ref===void 0||(n[o]=t[o]);var o=arguments.length-2;if(o===1)n.children=r;else if(1<o){for(var s=Array(
o),l=0;l<o;l++)s[l]=arguments[l+2];n.children=s}return jd(e.type,a,void 0,void 0,i,n)};ye.createContext=function(e){return e=
{$$typeof:Sx,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:kx,
_context:e},e};ye.createElement=function(e,t,r){var n,a={},i=null;if(t!=null)for(n in t.key!==void 0&&(i=""+t.key),t)wy.
call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(a[n]=t[n]);var o=arguments.length-2;if(o===1)a.children=r;else if(1<
o){for(var s=Array(o),l=0;l<o;l++)s[l]=arguments[l+2];a.children=s}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)a[n]===
void 0&&(a[n]=o[n]);return jd(e,i,void 0,void 0,null,a)};ye.createRef=function(){return{current:null}};ye.forwardRef=function(e){
return{$$typeof:Ex,render:e}};ye.isValidElement=Ld;ye.lazy=function(e){return{$$typeof:my,_payload:{_status:-1,_result:e},
_init:Ox}};ye.memo=function(e,t){return{$$typeof:Ax,type:e,compare:t===void 0?null:t}};ye.startTransition=function(e){var t=Xe.
T,r={};Xe.T=r;try{var n=e(),a=Xe.S;a!==null&&a(r,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Cx,hy)}catch(i){
hy(i)}finally{Xe.T=t}};ye.unstable_useCacheRefresh=function(){return Xe.H.useCacheRefresh()};ye.use=function(e){return Xe.
H.use(e)};ye.useActionState=function(e,t,r){return Xe.H.useActionState(e,t,r)};ye.useCallback=function(e,t){return Xe.H.
useCallback(e,t)};ye.useContext=function(e){return Xe.H.useContext(e)};ye.useDebugValue=function(){};ye.useDeferredValue=
function(e,t){return Xe.H.useDeferredValue(e,t)};ye.useEffect=function(e,t,r){var n=Xe.H;if(typeof r=="function")throw Error(
"useEffect CRUD overload is not enabled in this build of React.");return n.useEffect(e,t)};ye.useId=function(){return Xe.
H.useId()};ye.useImperativeHandle=function(e,t,r){return Xe.H.useImperativeHandle(e,t,r)};ye.useInsertionEffect=function(e,t){
return Xe.H.useInsertionEffect(e,t)};ye.useLayoutEffect=function(e,t){return Xe.H.useLayoutEffect(e,t)};ye.useMemo=function(e,t){
return Xe.H.useMemo(e,t)};ye.useOptimistic=function(e,t){return Xe.H.useOptimistic(e,t)};ye.useReducer=function(e,t,r){return Xe.
H.useReducer(e,t,r)};ye.useRef=function(e){return Xe.H.useRef(e)};ye.useState=function(e){return Xe.H.useState(e)};ye.useSyncExternalStore=
function(e,t,r){return Xe.H.useSyncExternalStore(e,t,r)};ye.useTransition=function(){return Xe.H.useTransition()};ye.version=
"19.1.0"});var ky=qe((fe,Fl)=>{"use strict";process.env.NODE_ENV!=="production"&&function(){function e(y,A){Object.defineProperty(n.
prototype,y,{get:function(){console.warn("%s(...) is deprecated in plain JavaScript React classes. %s",A[0],A[1])}})}function t(y){
return y===null||typeof y!="object"?null:(y=hn&&y[hn]||y["@@iterator"],typeof y=="function"?y:null)}function r(y,A){y=(y=
y.constructor)&&(y.displayName||y.name)||"ReactClass";var U=y+"."+A;Ha[U]||(console.error("Can't call %s on a component \
that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.stat\
e` directly or define a `state = {};` class property with the desired state in the %s component.",A,y),Ha[U]=!0)}function n(y,A,U){
this.props=y,this.context=A,this.refs=Yc,this.updater=U||qs}function a(){}function i(y,A,U){this.props=y,this.context=A,
this.refs=Yc,this.updater=U||qs}function o(y){return""+y}function s(y){try{o(y);var A=!1}catch{A=!0}if(A){A=console;var U=A.
error,W=typeof Symbol=="function"&&Symbol.toStringTag&&y[Symbol.toStringTag]||y.constructor.name||"Object";return U.call(
A,"The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",W),o(y)}}function l(y){
if(y==null)return null;if(typeof y=="function")return y.$$typeof===CT?null:y.displayName||y.name||null;if(typeof y=="str\
ing")return y;switch(y){case Wr:return"Fragment";case j:return"Profiler";case da:return"StrictMode";case Hr:return"Suspe\
nse";case Rr:return"SuspenseList";case kt:return"Activity"}if(typeof y=="object")switch(typeof y.tag=="number"&&console.
error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),
y.$$typeof){case Ke:return"Portal";case He:return(y.displayName||"Context")+".Provider";case pe:return(y._context.displayName||
"Context")+".Consumer";case gt:var A=y.render;return y=y.displayName,y||(y=A.displayName||A.name||"",y=y!==""?"ForwardRe\
f("+y+")":"ForwardRef"),y;case pa:return A=y.displayName||null,A!==null?A:l(y.type)||"Memo";case Wn:A=y._payload,y=y._init;
try{return l(y(A))}catch{}}return null}function c(y){if(y===Wr)return"<>";if(typeof y=="object"&&y!==null&&y.$$typeof===
Wn)return"<...>";try{var A=l(y);return A?"<"+A+">":"<...>"}catch{return"<...>"}}function u(){var y=Ee.A;return y===null?
null:y.getOwner()}function d(){return Error("react-stack-top-frame")}function f(y){if(Ys.call(y,"key")){var A=Object.getOwnPropertyDescriptor(
y,"key").get;if(A&&A.isReactWarning)return!1}return y.key!==void 0}function h(y,A){function U(){Hf||(Hf=!0,console.error(
"%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same \
value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",A))}U.
isReactWarning=!0,Object.defineProperty(y,"key",{get:U,configurable:!0})}function v(){var y=l(this.type);return Vf[y]||(Vf[y]=
!0,console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the \
JSX Element type in a future release.")),y=this.props.ref,y!==void 0?y:null}function b(y,A,U,W,Z,xe,be,je){return U=xe.ref,
y={$$typeof:mt,type:y,key:A,props:xe,_owner:Z},(U!==void 0?U:null)!==null?Object.defineProperty(y,"ref",{enumerable:!1,get:v}):
Object.defineProperty(y,"ref",{enumerable:!1,value:null}),y._store={},Object.defineProperty(y._store,"validated",{configurable:!1,
enumerable:!1,writable:!0,value:0}),Object.defineProperty(y,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),
Object.defineProperty(y,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:be}),Object.defineProperty(y,"_de\
bugTask",{configurable:!1,enumerable:!1,writable:!0,value:je}),Object.freeze&&(Object.freeze(y.props),Object.freeze(y)),
y}function T(y,A){return A=b(y.type,A,void 0,void 0,y._owner,y.props,y._debugStack,y._debugTask),y._store&&(A._store.validated=
y._store.validated),A}function k(y){return typeof y=="object"&&y!==null&&y.$$typeof===mt}function x(y){var A={"=":"=0","\
:":"=2"};return"$"+y.replace(/[=:]/g,function(U){return A[U]})}function R(y,A){return typeof y=="object"&&y!==null&&y.key!=
null?(s(y.key),x(""+y.key)):A.toString(36)}function N(){}function I(y){switch(y.status){case"fulfilled":return y.value;case"\
rejected":throw y.reason;default:switch(typeof y.status=="string"?y.then(N,N):(y.status="pending",y.then(function(A){y.status===
"pending"&&(y.status="fulfilled",y.value=A)},function(A){y.status==="pending"&&(y.status="rejected",y.reason=A)})),y.status){case"\
fulfilled":return y.value;case"rejected":throw y.reason}}throw y}function P(y,A,U,W,Z){var xe=typeof y;(xe==="undefined"||
xe==="boolean")&&(y=null);var be=!1;if(y===null)be=!0;else switch(xe){case"bigint":case"string":case"number":be=!0;break;case"\
object":switch(y.$$typeof){case mt:case Ke:be=!0;break;case Wn:return be=y._init,P(be(y._payload),A,U,W,Z)}}if(be){be=y,
Z=Z(be);var je=W===""?"."+R(be,0):W;return Bf(Z)?(U="",je!=null&&(U=je.replace(zf,"$&/")+"/"),P(Z,A,U,"",function(Hn){return Hn})):
Z!=null&&(k(Z)&&(Z.key!=null&&(be&&be.key===Z.key||s(Z.key)),U=T(Z,U+(Z.key==null||be&&be.key===Z.key?"":(""+Z.key).replace(
zf,"$&/")+"/")+je),W!==""&&be!=null&&k(be)&&be.key==null&&be._store&&!be._store.validated&&(U._store.validated=2),Z=U),A.
push(Z)),1}if(be=0,je=W===""?".":W+":",Bf(y))for(var ke=0;ke<y.length;ke++)W=y[ke],xe=je+R(W,ke),be+=P(W,A,U,xe,Z);else if(ke=
t(y),typeof ke=="function")for(ke===y.entries&&(Yf||console.warn("Using Maps as children is not supported. Use an array \
of keyed ReactElements instead."),Yf=!0),y=ke.call(y),ke=0;!(W=y.next()).done;)W=W.value,xe=je+R(W,ke++),be+=P(W,A,U,xe,
Z);else if(xe==="object"){if(typeof y.then=="function")return P(I(y),A,U,W,Z);throw A=String(y),Error("Objects are not v\
alid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":A)+"). If you \
meant to render a collection of children, use an array instead.")}return be}function q(y,A,U){if(y==null)return y;var W=[],
Z=0;return P(y,W,"","",function(xe){return A.call(U,xe,Z++)}),W}function J(y){if(y._status===-1){var A=y._result;A=A(),A.
then(function(U){(y._status===0||y._status===-1)&&(y._status=1,y._result=U)},function(U){(y._status===0||y._status===-1)&&
(y._status=2,y._result=U)}),y._status===-1&&(y._status=0,y._result=A)}if(y._status===1)return A=y._result,A===void 0&&console.
error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`,A),"default"in A||console.error(`lazy: Expected the result of \
a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`,A),A.default;throw y._result}function B(){var y=Ee.H;return y===
null&&console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could \
happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`),y}function he(){}function re(y){
if(zs===null)try{var A=("require"+Math.random()).slice(0,7);zs=(Fl&&Fl[A]).call(Fl,"timers").setImmediate}catch{zs=function(W){
Gf===!1&&(Gf=!0,typeof MessageChannel>"u"&&console.error("This browser does not have a MessageChannel implementation, so\
 enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/iss\
ues if you encounter this warning."));var Z=new MessageChannel;Z.port1.onmessage=W,Z.port2.postMessage(void 0)}}return zs(
y)}function le(y){return 1<y.length&&typeof AggregateError=="function"?new AggregateError(y):y[0]}function We(y,A){A!==Ks-
1&&console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls\
 before making a new one. "),Ks=A}function me(y,A,U){var W=Ee.actQueue;if(W!==null)if(W.length!==0)try{ze(W),re(function(){
return me(y,A,U)});return}catch(Z){Ee.thrownErrors.push(Z)}else Ee.actQueue=null;0<Ee.thrownErrors.length?(W=le(Ee.thrownErrors),
Ee.thrownErrors.length=0,U(W)):A(y)}function ze(y){if(!zc){zc=!0;var A=0;try{for(;A<y.length;A++){var U=y[A];do{Ee.didUsePromise=
!1;var W=U(!1);if(W!==null){if(Ee.didUsePromise){y[A]=U,y.splice(0,A);return}U=W}else break}while(!0)}y.length=0}catch(Z){
y.splice(0,A+1),Ee.thrownErrors.push(Z)}finally{zc=!1}}}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.
registerInternalModuleStart=="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var mt=Symbol.
for("react.transitional.element"),Ke=Symbol.for("react.portal"),Wr=Symbol.for("react.fragment"),da=Symbol.for("react.str\
ict_mode"),j=Symbol.for("react.profiler");Symbol.for("react.provider");var pe=Symbol.for("react.consumer"),He=Symbol.for(
"react.context"),gt=Symbol.for("react.forward_ref"),Hr=Symbol.for("react.suspense"),Rr=Symbol.for("react.suspense_list"),
pa=Symbol.for("react.memo"),Wn=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),hn=Symbol.iterator,Ha={},qs={isMounted:function(){
return!1},enqueueForceUpdate:function(y){r(y,"forceUpdate")},enqueueReplaceState:function(y){r(y,"replaceState")},enqueueSetState:function(y){
r(y,"setState")}},Ff=Object.assign,Yc={};Object.freeze(Yc),n.prototype.isReactComponent={},n.prototype.setState=function(y,A){
if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("takes an object of state variables to update or a func\
tion which returns an object of state variables.");this.updater.enqueueSetState(this,y,A,"setState")},n.prototype.forceUpdate=
function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};var Ir={isMounted:["isMounted","Instead, make sure to\
 clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],replaceState:["replaceSt\
ate","Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]},Vs;for(Vs in Ir)
Ir.hasOwnProperty(Vs)&&e(Vs,Ir[Vs]);a.prototype=n.prototype,Ir=i.prototype=new a,Ir.constructor=i,Ff(Ir,n.prototype),Ir.
isPureReactComponent=!0;var Bf=Array.isArray,CT=Symbol.for("react.client.reference"),Ee={H:null,A:null,T:null,S:null,V:null,
actQueue:null,isBatchingLegacy:!1,didScheduleLegacyUpdate:!1,didUsePromise:!1,thrownErrors:[],getCurrentStack:null,recentlyCreatedOwnerStacks:0},
Ys=Object.prototype.hasOwnProperty,Wf=console.createTask?console.createTask:function(){return null};Ir={"react-stack-bot\
tom-frame":function(y){return y()}};var Hf,qf,Vf={},NT=Ir["react-stack-bottom-frame"].bind(Ir,d)(),PT=Wf(c(d)),Yf=!1,zf=/\/+/g,
Kf=typeof reportError=="function"?reportError:function(y){if(typeof window=="object"&&typeof window.ErrorEvent=="functio\
n"){var A=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof y=="object"&&y!==null&&typeof y.message==
"string"?String(y.message):String(y),error:y});if(!window.dispatchEvent(A))return}else if(typeof process=="object"&&typeof process.
emit=="function"){process.emit("uncaughtException",y);return}console.error(y)},Gf=!1,zs=null,Ks=0,Gs=!1,zc=!1,Jf=typeof queueMicrotask==
"function"?function(y){queueMicrotask(function(){return queueMicrotask(y)})}:re;Ir=Object.freeze({__proto__:null,c:function(y){
return B().useMemoCache(y)}}),fe.Children={map:q,forEach:function(y,A,U){q(y,function(){A.apply(this,arguments)},U)},count:function(y){
var A=0;return q(y,function(){A++}),A},toArray:function(y){return q(y,function(A){return A})||[]},only:function(y){if(!k(
y))throw Error("React.Children.only expected to receive a single React element child.");return y}},fe.Component=n,fe.Fragment=
Wr,fe.Profiler=j,fe.PureComponent=i,fe.StrictMode=da,fe.Suspense=Hr,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=
Ee,fe.__COMPILER_RUNTIME=Ir,fe.act=function(y){var A=Ee.actQueue,U=Ks;Ks++;var W=Ee.actQueue=A!==null?A:[],Z=!1;try{var xe=y()}catch(ke){
Ee.thrownErrors.push(ke)}if(0<Ee.thrownErrors.length)throw We(A,U),y=le(Ee.thrownErrors),Ee.thrownErrors.length=0,y;if(xe!==
null&&typeof xe=="object"&&typeof xe.then=="function"){var be=xe;return Jf(function(){Z||Gs||(Gs=!0,console.error("You c\
alled act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act cal\
ls and mixing their scopes. You should - await act(async () => ...);"))}),{then:function(ke,Hn){Z=!0,be.then(function(qa){
if(We(A,U),U===0){try{ze(W),re(function(){return me(qa,ke,Hn)})}catch(MT){Ee.thrownErrors.push(MT)}if(0<Ee.thrownErrors.
length){var DT=le(Ee.thrownErrors);Ee.thrownErrors.length=0,Hn(DT)}}else ke(qa)},function(qa){We(A,U),0<Ee.thrownErrors.
length&&(qa=le(Ee.thrownErrors),Ee.thrownErrors.length=0),Hn(qa)})}}}var je=xe;if(We(A,U),U===0&&(ze(W),W.length!==0&&Jf(
function(){Z||Gs||(Gs=!0,console.error("A component suspended inside an `act` scope, but the `act` call was not awaited.\
 When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"))}),
Ee.actQueue=null),0<Ee.thrownErrors.length)throw y=le(Ee.thrownErrors),Ee.thrownErrors.length=0,y;return{then:function(ke,Hn){
Z=!0,U===0?(Ee.actQueue=W,re(function(){return me(je,ke,Hn)})):ke(je)}}},fe.cache=function(y){return function(){return y.
apply(null,arguments)}},fe.captureOwnerStack=function(){var y=Ee.getCurrentStack;return y===null?null:y()},fe.cloneElement=
function(y,A,U){if(y==null)throw Error("The argument must be a React element, but you passed "+y+".");var W=Ff({},y.props),
Z=y.key,xe=y._owner;if(A!=null){var be;e:{if(Ys.call(A,"ref")&&(be=Object.getOwnPropertyDescriptor(A,"ref").get)&&be.isReactWarning){
be=!1;break e}be=A.ref!==void 0}be&&(xe=u()),f(A)&&(s(A.key),Z=""+A.key);for(je in A)!Ys.call(A,je)||je==="key"||je==="_\
_self"||je==="__source"||je==="ref"&&A.ref===void 0||(W[je]=A[je])}var je=arguments.length-2;if(je===1)W.children=U;else if(1<
je){be=Array(je);for(var ke=0;ke<je;ke++)be[ke]=arguments[ke+2];W.children=be}for(W=b(y.type,Z,void 0,void 0,xe,W,y._debugStack,
y._debugTask),Z=2;Z<arguments.length;Z++)xe=arguments[Z],k(xe)&&xe._store&&(xe._store.validated=1);return W},fe.createContext=
function(y){return y={$$typeof:He,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null},y.Provider=
y,y.Consumer={$$typeof:pe,_context:y},y._currentRenderer=null,y._currentRenderer2=null,y},fe.createElement=function(y,A,U){
for(var W=2;W<arguments.length;W++){var Z=arguments[W];k(Z)&&Z._store&&(Z._store.validated=1)}if(W={},Z=null,A!=null)for(ke in qf||
!("__self"in A)||"key"in A||(qf=!0,console.warn("Your app (or one of its dependencies) is using an outdated JSX transfor\
m. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")),f(A)&&(s(A.key),
Z=""+A.key),A)Ys.call(A,ke)&&ke!=="key"&&ke!=="__self"&&ke!=="__source"&&(W[ke]=A[ke]);var xe=arguments.length-2;if(xe===
1)W.children=U;else if(1<xe){for(var be=Array(xe),je=0;je<xe;je++)be[je]=arguments[je+2];Object.freeze&&Object.freeze(be),
W.children=be}if(y&&y.defaultProps)for(ke in xe=y.defaultProps,xe)W[ke]===void 0&&(W[ke]=xe[ke]);Z&&h(W,typeof y=="funct\
ion"?y.displayName||y.name||"Unknown":y);var ke=1e4>Ee.recentlyCreatedOwnerStacks++;return b(y,Z,void 0,void 0,u(),W,ke?
Error("react-stack-top-frame"):NT,ke?Wf(c(y)):PT)},fe.createRef=function(){var y={current:null};return Object.seal(y),y},
fe.forwardRef=function(y){y!=null&&y.$$typeof===pa?console.error("forwardRef requires a render function but received a `\
memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."):typeof y!="function"?console.error("forw\
ardRef requires a render function but was given %s.",y===null?"null":typeof y):y.length!==0&&y.length!==2&&console.error(
"forwardRef render functions accept exactly two parameters: props and ref. %s",y.length===1?"Did you forget to use the r\
ef parameter?":"Any additional parameter will be undefined."),y!=null&&y.defaultProps!=null&&console.error("forwardRef r\
ender functions do not support defaultProps. Did you accidentally pass a React component?");var A={$$typeof:gt,render:y},
U;return Object.defineProperty(A,"displayName",{enumerable:!1,configurable:!0,get:function(){return U},set:function(W){U=
W,y.name||y.displayName||(Object.defineProperty(y,"name",{value:W}),y.displayName=W)}}),A},fe.isValidElement=k,fe.lazy=function(y){
return{$$typeof:Wn,_payload:{_status:-1,_result:y},_init:J}},fe.memo=function(y,A){y==null&&console.error("memo: The fir\
st argument must be a component. Instead received: %s",y===null?"null":typeof y),A={$$typeof:pa,type:y,compare:A===void 0?
null:A};var U;return Object.defineProperty(A,"displayName",{enumerable:!1,configurable:!0,get:function(){return U},set:function(W){
U=W,y.name||y.displayName||(Object.defineProperty(y,"name",{value:W}),y.displayName=W)}}),A},fe.startTransition=function(y){
var A=Ee.T,U={};Ee.T=U,U._updatedFibers=new Set;try{var W=y(),Z=Ee.S;Z!==null&&Z(U,W),typeof W=="object"&&W!==null&&typeof W.
then=="function"&&W.then(he,Kf)}catch(xe){Kf(xe)}finally{A===null&&U._updatedFibers&&(y=U._updatedFibers.size,U._updatedFibers.
clear(),10<y&&console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription \
please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")),Ee.T=A}},fe.unstable_useCacheRefresh=
function(){return B().useCacheRefresh()},fe.use=function(y){return B().use(y)},fe.useActionState=function(y,A,U){return B().
useActionState(y,A,U)},fe.useCallback=function(y,A){return B().useCallback(y,A)},fe.useContext=function(y){var A=B();return y.
$$typeof===pe&&console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to\
 call useContext(Context) instead?"),A.useContext(y)},fe.useDebugValue=function(y,A){return B().useDebugValue(y,A)},fe.useDeferredValue=
function(y,A){return B().useDeferredValue(y,A)},fe.useEffect=function(y,A,U){y==null&&console.warn("React Hook useEffect\
 requires an effect callback. Did you forget to pass a callback to the hook?");var W=B();if(typeof U=="function")throw Error(
"useEffect CRUD overload is not enabled in this build of React.");return W.useEffect(y,A)},fe.useId=function(){return B().
useId()},fe.useImperativeHandle=function(y,A,U){return B().useImperativeHandle(y,A,U)},fe.useInsertionEffect=function(y,A){
return y==null&&console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callba\
ck to the hook?"),B().useInsertionEffect(y,A)},fe.useLayoutEffect=function(y,A){return y==null&&console.warn("React Hook\
 useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"),B().useLayoutEffect(y,A)},
fe.useMemo=function(y,A){return B().useMemo(y,A)},fe.useOptimistic=function(y,A){return B().useOptimistic(y,A)},fe.useReducer=
function(y,A,U){return B().useReducer(y,A,U)},fe.useRef=function(y){return B().useRef(y)},fe.useState=function(y){return B().
useState(y)},fe.useSyncExternalStore=function(y,A,U){return B().useSyncExternalStore(y,A,U)},fe.useTransition=function(){
return B().useTransition()},fe.version="19.1.0",typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.
registerInternalModuleStop=="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())}()});var Dn=qe((JL,Ud)=>{"use strict";process.env.NODE_ENV==="production"?Ud.exports=Ty():Ud.exports=ky()});var Ey=qe(Bl=>{"use strict";var Nx=Symbol.for("react.transitional.element"),Px=Symbol.for("react.fragment");function Sy(e,t,r){
var n=null;if(r!==void 0&&(n=""+r),t.key!==void 0&&(n=""+t.key),"key"in t){r={};for(var a in t)a!=="key"&&(r[a]=t[a])}else
r=t;return t=r.ref,{$$typeof:Nx,type:e,key:n,ref:t!==void 0?t:null,props:r}}Bl.Fragment=Px;Bl.jsx=Sy;Bl.jsxs=Sy});var xy=qe(Wl=>{"use strict";process.env.NODE_ENV!=="production"&&function(){function e(j){if(j==null)return null;if(typeof j==
"function")return j.$$typeof===he?null:j.displayName||j.name||null;if(typeof j=="string")return j;switch(j){case b:return"\
Fragment";case k:return"Profiler";case T:return"StrictMode";case I:return"Suspense";case P:return"SuspenseList";case B:return"\
Activity"}if(typeof j=="object")switch(typeof j.tag=="number"&&console.error("Received an unexpected object in getCompon\
entNameFromType(). This is likely a bug in React. Please file an issue."),j.$$typeof){case v:return"Portal";case R:return(j.
displayName||"Context")+".Provider";case x:return(j._context.displayName||"Context")+".Consumer";case N:var pe=j.render;
return j=j.displayName,j||(j=pe.displayName||pe.name||"",j=j!==""?"ForwardRef("+j+")":"ForwardRef"),j;case q:return pe=j.
displayName||null,pe!==null?pe:e(j.type)||"Memo";case J:pe=j._payload,j=j._init;try{return e(j(pe))}catch{}}return null}
function t(j){return""+j}function r(j){try{t(j);var pe=!1}catch{pe=!0}if(pe){pe=console;var He=pe.error,gt=typeof Symbol==
"function"&&Symbol.toStringTag&&j[Symbol.toStringTag]||j.constructor.name||"Object";return He.call(pe,"The provided key \
is an unsupported type %s. This value must be coerced to a string before using it here.",gt),t(j)}}function n(j){if(j===
b)return"<>";if(typeof j=="object"&&j!==null&&j.$$typeof===J)return"<...>";try{var pe=e(j);return pe?"<"+pe+">":"<...>"}catch{
return"<...>"}}function a(){var j=re.A;return j===null?null:j.getOwner()}function i(){return Error("react-stack-top-fram\
e")}function o(j){if(le.call(j,"key")){var pe=Object.getOwnPropertyDescriptor(j,"key").get;if(pe&&pe.isReactWarning)return!1}
return j.key!==void 0}function s(j,pe){function He(){ze||(ze=!0,console.error("%s: `key` is not a prop. Trying to access\
 it will result in `undefined` being returned. If you need to access the same value within the child component, you shou\
ld pass it as a different prop. (https://react.dev/link/special-props)",pe))}He.isReactWarning=!0,Object.defineProperty(
j,"key",{get:He,configurable:!0})}function l(){var j=e(this.type);return mt[j]||(mt[j]=!0,console.error("Accessing eleme\
nt.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future rele\
ase.")),j=this.props.ref,j!==void 0?j:null}function c(j,pe,He,gt,Hr,Rr,pa,Wn){return He=Rr.ref,j={$$typeof:h,type:j,key:pe,
props:Rr,_owner:Hr},(He!==void 0?He:null)!==null?Object.defineProperty(j,"ref",{enumerable:!1,get:l}):Object.defineProperty(
j,"ref",{enumerable:!1,value:null}),j._store={},Object.defineProperty(j._store,"validated",{configurable:!1,enumerable:!1,
writable:!0,value:0}),Object.defineProperty(j,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.
defineProperty(j,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:pa}),Object.defineProperty(j,"_debugTask",
{configurable:!1,enumerable:!1,writable:!0,value:Wn}),Object.freeze&&(Object.freeze(j.props),Object.freeze(j)),j}function u(j,pe,He,gt,Hr,Rr,pa,Wn){
var kt=pe.children;if(kt!==void 0)if(gt)if(We(kt)){for(gt=0;gt<kt.length;gt++)d(kt[gt]);Object.freeze&&Object.freeze(kt)}else
console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or Rea\
ct.jsxDEV. Use the Babel transform instead.");else d(kt);if(le.call(pe,"key")){kt=e(j);var hn=Object.keys(pe).filter(function(qs){
return qs!=="key"});gt=0<hn.length?"{key: someKey, "+hn.join(": ..., ")+": ...}":"{key: someKey}",da[kt+gt]||(hn=0<hn.length?
"{"+hn.join(": ..., ")+": ...}":"{}",console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,gt,kt,hn,kt),da[kt+gt]=!0)}if(kt=null,He!==void 0&&(r(He),kt=""+He),o(pe)&&(r(pe.key),
kt=""+pe.key),"key"in pe){He={};for(var Ha in pe)Ha!=="key"&&(He[Ha]=pe[Ha])}else He=pe;return kt&&s(He,typeof j=="funct\
ion"?j.displayName||j.name||"Unknown":j),c(j,kt,Rr,Hr,a(),He,pa,Wn)}function d(j){typeof j=="object"&&j!==null&&j.$$typeof===
h&&j._store&&(j._store.validated=1)}var f=Dn(),h=Symbol.for("react.transitional.element"),v=Symbol.for("react.portal"),b=Symbol.
for("react.fragment"),T=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler");Symbol.for("react.provider");var x=Symbol.
for("react.consumer"),R=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),P=Symbol.
for("react.suspense_list"),q=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),he=Symbol.
for("react.client.reference"),re=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le=Object.prototype.hasOwnProperty,
We=Array.isArray,me=console.createTask?console.createTask:function(){return null};f={"react-stack-bottom-frame":function(j){
return j()}};var ze,mt={},Ke=f["react-stack-bottom-frame"].bind(f,i)(),Wr=me(n(i)),da={};Wl.Fragment=b,Wl.jsx=function(j,pe,He,gt,Hr){
var Rr=1e4>re.recentlyCreatedOwnerStacks++;return u(j,pe,He,!1,gt,Hr,Rr?Error("react-stack-top-frame"):Ke,Rr?me(n(j)):Wr)},
Wl.jsxs=function(j,pe,He,gt,Hr){var Rr=1e4>re.recentlyCreatedOwnerStacks++;return u(j,pe,He,!0,gt,Hr,Rr?Error("react-sta\
ck-top-frame"):Ke,Rr?me(n(j)):Wr)}}()});var Hl=qe((QL,Fd)=>{"use strict";process.env.NODE_ENV==="production"?Fd.exports=Ey():Fd.exports=xy()});var Bd=qe(Y=>{"use strict";Object.defineProperty(Y,"__esModule",{value:!0});Y.Allow=Y.ALL=Y.COLLECTION=Y.ATOM=Y.SPECIAL=
Y.INF=Y._INFINITY=Y.INFINITY=Y.NAN=Y.BOOL=Y.NULL=Y.OBJ=Y.ARR=Y.NUM=Y.STR=void 0;Y.STR=1;Y.NUM=2;Y.ARR=4;Y.OBJ=8;Y.NULL=16;
Y.BOOL=32;Y.NAN=64;Y.INFINITY=128;Y._INFINITY=256;Y.INF=Y.INFINITY|Y._INFINITY;Y.SPECIAL=Y.NULL|Y.BOOL|Y.INF|Y.NAN;Y.ATOM=
Y.STR|Y.NUM|Y.SPECIAL;Y.COLLECTION=Y.ARR|Y.OBJ;Y.ALL=Y.ATOM|Y.COLLECTION;Y.Allow={STR:Y.STR,NUM:Y.NUM,ARR:Y.ARR,OBJ:Y.OBJ,
NULL:Y.NULL,BOOL:Y.BOOL,NAN:Y.NAN,INFINITY:Y.INFINITY,_INFINITY:Y._INFINITY,INF:Y.INF,SPECIAL:Y.SPECIAL,ATOM:Y.ATOM,COLLECTION:Y.
COLLECTION,ALL:Y.ALL};Y.default=Y.Allow});var Wd=qe(It=>{"use strict";var Dx=It&&It.__createBinding||(Object.create?function(e,t,r,n){n===void 0&&(n=r);var a=Object.
getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){
return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){n===void 0&&(n=r),e[n]=t[r]}),Mx=It&&It.__exportStar||function(e,t){
for(var r in e)r!=="default"&&!Object.prototype.hasOwnProperty.call(t,r)&&Dx(t,e,r)};Object.defineProperty(It,"__esModul\
e",{value:!0});It.Allow=It.MalformedJSON=It.PartialJSON=It.parseJSON=It.parse=void 0;var or=Bd();Object.defineProperty(It,
"Allow",{enumerable:!0,get:function(){return or.Allow}});Mx(Bd(),It);var ql=class extends Error{};It.PartialJSON=ql;var Vl=class extends Error{};
It.MalformedJSON=Vl;function Ay(e,t=or.Allow.ALL){if(typeof e!="string")throw new TypeError(`expecting str, got ${typeof e}`);
if(!e.trim())throw new Error(`${e} is empty`);return jx(e.trim(),t)}It.parseJSON=Ay;var jx=(e,t)=>{let r=e.length,n=0,a=f=>{
throw new ql(`${f} at position ${n}`)},i=f=>{throw new Vl(`${f} at position ${n}`)},o=()=>(d(),n>=r&&a("Unexpected end o\
f input"),e[n]==='"'?s():e[n]==="{"?l():e[n]==="["?c():e.substring(n,n+4)==="null"||or.Allow.NULL&t&&r-n<4&&"null".startsWith(
e.substring(n))?(n+=4,null):e.substring(n,n+4)==="true"||or.Allow.BOOL&t&&r-n<4&&"true".startsWith(e.substring(n))?(n+=4,
!0):e.substring(n,n+5)==="false"||or.Allow.BOOL&t&&r-n<5&&"false".startsWith(e.substring(n))?(n+=5,!1):e.substring(n,n+8)===
"Infinity"||or.Allow.INFINITY&t&&r-n<8&&"Infinity".startsWith(e.substring(n))?(n+=8,1/0):e.substring(n,n+9)==="-Infinity"||
or.Allow._INFINITY&t&&1<r-n&&r-n<9&&"-Infinity".startsWith(e.substring(n))?(n+=9,-1/0):e.substring(n,n+3)==="NaN"||or.Allow.
NAN&t&&r-n<3&&"NaN".startsWith(e.substring(n))?(n+=3,NaN):u()),s=()=>{let f=n,h=!1;for(n++;n<r&&(e[n]!=='"'||h&&e[n-1]===
"\\");)h=e[n]==="\\"?!h:!1,n++;if(e.charAt(n)=='"')try{return JSON.parse(e.substring(f,++n-Number(h)))}catch(v){i(String(
v))}else if(or.Allow.STR&t)try{return JSON.parse(e.substring(f,n-Number(h))+'"')}catch{return JSON.parse(e.substring(f,e.
lastIndexOf("\\"))+'"')}a("Unterminated string literal")},l=()=>{n++,d();let f={};try{for(;e[n]!=="}";){if(d(),n>=r&&or.
Allow.OBJ&t)return f;let h=s();d(),n++;try{let v=o();f[h]=v}catch(v){if(or.Allow.OBJ&t)return f;throw v}d(),e[n]===","&&
n++}}catch{if(or.Allow.OBJ&t)return f;a("Expected '}' at end of object")}return n++,f},c=()=>{n++;let f=[];try{for(;e[n]!==
"]";)f.push(o()),d(),e[n]===","&&n++}catch{if(or.Allow.ARR&t)return f;a("Expected ']' at end of array")}return n++,f},u=()=>{
if(n===0){e==="-"&&i("Not sure what '-' is");try{return JSON.parse(e)}catch(h){if(or.Allow.NUM&t)try{return JSON.parse(e.
substring(0,e.lastIndexOf("e")))}catch{}i(String(h))}}let f=n;for(e[n]==="-"&&n++;e[n]&&",]}".indexOf(e[n])===-1;)n++;n==
r&&!(or.Allow.NUM&t)&&a("Unterminated number literal");try{return JSON.parse(e.substring(f,n))}catch{e.substring(f,n)===
"-"&&a("Not sure what '-' is");try{return JSON.parse(e.substring(f,e.lastIndexOf("e")))}catch(v){i(String(v))}}},d=()=>{
for(;n<r&&` 
\r	`.includes(e[n]);)n++};return o()},Lx=Ay;It.parse=Lx});import{fileURLToPath as mj}from"node:url";var Me=se(Le(),1),it=se(Le(),1);var nl={done:!1,hasNext:!1};function mu(e,...t){let r=e,n=t.map(i=>"lazy"in i?zE(i):void 0),a=0;for(;a<t.length;){if(n[a]===void 0||!KE(r)){let l=t[a];
r=l(r),a+=1;continue}let i=[];for(let l=a;l<t.length;l++){let c=n[l];if(c===void 0||(i.push(c),c.isSingle))break}let o=[];
for(let l of r)if(um(l,o,i))break;let{isSingle:s}=i.at(-1);r=s?o[0]:o,a+=i.length}return r}function um(e,t,r){if(r.length===
0)return t.push(e),!1;let n=e,a=nl,i=!1;for(let[o,s]of r.entries()){let{index:l,items:c}=s;if(c.push(n),a=s(n,l,c),s.index+=
1,a.hasNext){if(a.hasMany??!1){for(let u of a.next)if(um(u,t,r.slice(o+1)))return!0;return i}n=a.next}if(!a.hasNext)break;
a.done&&(i=!0)}return a.hasNext&&t.push(n),i}function zE(e){let{lazy:t,lazyArgs:r}=e,n=t(...r);return Object.assign(n,{isSingle:t.
single??!1,index:0,items:[]})}function KE(e){return typeof e=="string"||typeof e=="object"&&e!==null&&Symbol.iterator in
e}function dm(e,t){let r=t.length-e.length;if(r===1){let[n,...a]=t;return mu(n,{lazy:e,lazyArgs:a})}if(r===0){let n={lazy:e,
lazyArgs:t};return Object.assign(a=>mu(a,n),n)}throw new Error("Wrong number of arguments")}function pm(e,t,r){let n=a=>e(a,...t);return r===void 0?n:Object.assign(n,{lazy:r,lazyArgs:t})}function Pt(e,t,r){let n=e.length-t.length;if(n===0)return e(...t);if(n===1)return pm(e,t,r);throw new Error("Wrong numb\
er of arguments")}function gu(...e){return Pt(GE,e)}function GE(e,t){if(e<1)return[];let r=Number.isInteger(e)?e:Math.floor(e),n=new Array(
r);for(let a=0;a<r;a++)n[a]=t(a);return n}function ya(...e){return dm(JE,e)}function JE(){let e=new Set;return t=>e.has(t)?nl:(e.add(t),{done:!1,hasNext:!0,next:t})}function yu(e,t,r){return typeof t=="number"||t===void 0?n=>n.split(e,t):e.split(t,r)}function yn(...e){return Pt(ZE,e)}var ZE=(e,t)=>e[t];function vu(...e){return Pt(XE,e)}function XE(e,t){let r={};for(let[n,a]of Object.entries(e)){let i=t(a,n,e);r[n]=i}return r}function vn(e){if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype}function al(...e){return Pt(QE,e)}var QE=e=>e.at(-1);function bn(e){return typeof e=="number"&&!Number.isNaN(e)}function bu(e){return typeof e=="object"&&e!==null}function Dt(e){return typeof e=="string"}function wu(e){return e===void 0?!0:typeof e=="string"||Array.isArray(e)?e.length===0:Object.keys(e).length===0}function Xi(e){return typeof e=="function"}function Tu(e){return Array.isArray(e)}function ku(e){return typeof e=="boolean"}function Qi(e){return e!==void 0}function wn(...e){return Pt(e1,e)}var e1=(e,t)=>{let r=new Map;for(let[n,a]of e.entries()){let i=t(a,n,e);if(i!==void 0){
let o=r.get(i);o===void 0&&(o=[],r.set(i,o)),o.push(a)}}return Object.fromEntries(r)};function Su(...e){return Pt(eo,e)}function eo(e,t){if(e===t||Object.is(e,t))return!0;if(typeof e!="object"||typeof t!="o\
bject"||e===null||t===null||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;if(Array.isArray(e))return t1(e,
t);if(e instanceof Map)return r1(e,t);if(e instanceof Set)return n1(e,t);if(e instanceof Date)return e.getTime()===t.getTime();
if(e instanceof RegExp)return e.toString()===t.toString();if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let[
r,n]of Object.entries(e))if(!(r in t)||!eo(n,t[r]))return!1;return!0}function t1(e,t){if(e.length!==t.length)return!1;for(let[
r,n]of e.entries())if(!eo(n,t[r]))return!1;return!0}function r1(e,t){if(e.size!==t.size)return!1;for(let[r,n]of e.entries())
if(!t.has(r)||!eo(n,t.get(r)))return!1;return!0}function n1(e,t){if(e.size!==t.size)return!1;let r=[...t];for(let n of e){
let a=!1;for(let[i,o]of r.entries())if(eo(n,o)){a=!0,r.splice(i,1);break}if(!a)return!1}return!0}function Eu(){return a1}var a1=e=>e;function Wt(...e){return Pt(i1,e)}function i1(e,t){let r={};for(let[n,a]of e.entries()){let i=t(a,n,e);r[i]=a}return r}function xu(...e){return Pt(o1,e)}var o1=e=>`${e[0]?.toUpperCase()??""}${e.slice(1)}`;var _=se(hm(),1),wr=_.default.BigInt(0),bo=_.default.BigInt(1),yd=_.default.BigInt(2),s1=_.default.BigInt(10),l1=_.default.
BigInt(24),c1=_.default.BigInt(60),u1=_.default.BigInt(1e3),jo=_.default.BigInt(1e6),fo=_.default.BigInt(1e9),Gm=_.default.
multiply(_.default.BigInt(3600),fo),d1=_.default.multiply(c1,fo),Zn=_.default.multiply(Gm,l1);function kn(e){return typeof e==
"bigint"?_.default.BigInt(e.toString(10)):e}function Jm(e){return _.default.equal(_.default.remainder(e,yd),wr)}function va(e){
return _.default.lessThan(e,wr)?_.default.unaryMinus(e):e}function sl(e,t){return _.default.lessThan(e,t)?-1:_.default.greaterThan(
e,t)?1:0}function ao(e,t){return{quotient:_.default.divide(e,t),remainder:_.default.remainder(e,t)}}var mm,gm,ne="slot-e\
pochNanoSeconds",ae="slot-iso-date",Ge="slot-iso-date-time",nt="slot-time",L="slot-calendar",Zm="slot-date-brand",Xm="sl\
ot-year-month-brand",Qm="slot-month-day-brand",Oe="slot-time-zone",Yt="slot-years",zt="slot-months",cr="slot-weeks",Kt="\
slot-days",Gt="slot-hours",Jt="slot-minutes",Zt="slot-seconds",Xt="slot-milliseconds",Qt="slot-microseconds",ur="slot-na\
noseconds",eg="date",tg="ym",rg="md",ng="time",ag="datetime",ig="instant",Ra="original",Ja="timezone-canonical",Ou="time\
zone-original",io="calendar-id",og="locale",Cu="options",sg=new WeakMap,Nu=Symbol.for("@@Temporal__GetSlots");(mm=globalThis)[Nu]||
(mm[Nu]=function(e){return sg.get(e)});var Sl=globalThis[Nu],Pu=Symbol.for("@@Temporal__CreateSlots");(gm=globalThis)[Pu]||
(gm[Pu]=function(e){sg.set(e,Object.create(null))});var Nn=globalThis[Pu];function ar(e,...t){if(!e||typeof e!="object")
return!1;let r=Sl(e);return!!r&&t.every(n=>n in r)}function g(e,t){let r=Sl(e)?.[t];if(r===void 0)throw new TypeError(`M\
issing internal slot ${t}`);return r}function ge(e,t,r){let n=Sl(e);if(n===void 0)throw new TypeError("Missing slots for\
 the given container");if(n[t])throw new TypeError(`${t} already has set`);n[t]=r}var Du={};function Pn(e,t){Object.defineProperty(
e.prototype,Symbol.toStringTag,{value:t,writable:!1,enumerable:!1,configurable:!0});let r=Object.getOwnPropertyNames(e);
for(let a=0;a<r.length;a++){let i=r[a],o=Object.getOwnPropertyDescriptor(e,i);o.configurable&&o.enumerable&&(o.enumerable=
!1,Object.defineProperty(e,i,o))}let n=Object.getOwnPropertyNames(e.prototype);for(let a=0;a<n.length;a++){let i=n[a],o=Object.
getOwnPropertyDescriptor(e.prototype,i);o.configurable&&o.enumerable&&(o.enumerable=!1,Object.defineProperty(e.prototype,
i,o))}Mu(t,e),Mu(`${t}.prototype`,e.prototype)}function Mu(e,t){let r=`%${e}%`;if(Du[r]!==void 0)throw new Error(`intrin\
sic ${e} already exists`);Du[r]=t}function Rt(e){return Du[e]}function Xa(e,t){let r=e;if(r===0)return{div:r,mod:r};let n=Math.
sign(r);r=Math.abs(r);let a=Math.trunc(1+Math.log10(r));if(t>=a)return{div:0*n,mod:n*r};if(t===0)return{div:n*r,mod:0*n};
let i=r.toPrecision(a);return{div:n*Number.parseInt(i.slice(0,a-t),10),mod:n*Number.parseInt(i.slice(a-t),10)}}function Au(e,t,r){
let n=e,a=r;if(n===0)return a;let i=Math.sign(n)||Math.sign(a);n=Math.abs(n),a=Math.abs(a);let o=n.toPrecision(Math.trunc(
1+Math.log10(n)));if(a===0)return i*Number.parseInt(o+"0".repeat(t),10);let s=o+a.toPrecision(Math.trunc(1+Math.log10(a))).
padStart(t,"0");return i*Number.parseInt(s,10)}function El(e,t){let r=t==="negative";switch(e){case"ceil":return r?"zero":
"infinity";case"floor":return r?"infinity":"zero";case"expand":return"infinity";case"trunc":return"zero";case"halfCeil":
return r?"half-zero":"half-infinity";case"halfFloor":return r?"half-infinity":"half-zero";case"halfExpand":return"half-i\
nfinity";case"halfTrunc":return"half-zero";case"halfEven":return"half-even"}}function xl(e,t,r,n,a){return a==="zero"?e:
a==="infinity"?t:r<0?e:r>0?t:a==="half-zero"?e:a==="half-infinity"?t:n?e:t}var Fe=class e{constructor(t){this.totalNs=kn(
t),this.sec=_.default.toNumber(_.default.divide(this.totalNs,fo)),this.subsec=_.default.toNumber(_.default.remainder(this.
totalNs,fo))}static validateNew(t,r){if(_.default.greaterThan(va(t),e.MAX))throw new RangeError(`${r} of duration time u\
nits cannot exceed ${e.MAX} s`);return new e(t)}static fromEpochNsDiff(t,r){let n=_.default.subtract(kn(t),kn(r));return new e(
n)}static fromComponents(t,r,n,a,i,o){let s=_.default.add(_.default.add(_.default.add(_.default.add(_.default.add(_.default.
BigInt(o),_.default.multiply(_.default.BigInt(i),u1)),_.default.multiply(_.default.BigInt(a),jo)),_.default.multiply(_.default.
BigInt(n),fo)),_.default.multiply(_.default.BigInt(r),d1)),_.default.multiply(_.default.BigInt(t),Gm));return e.validateNew(
s,"total")}abs(){return new e(va(this.totalNs))}add(t){return e.validateNew(_.default.add(this.totalNs,t.totalNs),"sum")}add24HourDays(t){
return e.validateNew(_.default.add(this.totalNs,_.default.multiply(_.default.BigInt(t),Zn)),"sum")}addToEpochNs(t){return _.default.
add(kn(t),this.totalNs)}cmp(t){return sl(this.totalNs,t.totalNs)}divmod(t){let{quotient:r,remainder:n}=ao(this.totalNs,_.default.
BigInt(t));return{quotient:_.default.toNumber(r),remainder:new e(n)}}fdiv(t){let r=kn(t),n=_.default.BigInt(r),{quotient:a,
remainder:i}=ao(this.totalNs,n),o=[],s,l=(_.default.lessThan(this.totalNs,wr)?-1:1)*Math.sign(_.default.toNumber(r));for(;!_.default.
equal(i,wr)&&o.length<50;)i=_.default.multiply(i,s1),{quotient:s,remainder:i}=ao(i,n),o.push(Math.abs(_.default.toNumber(
s)));return l*+(va(a).toString()+"."+o.join(""))}isZero(){return _.default.equal(this.totalNs,wr)}round(t,r){let n=kn(t);
if(_.default.equal(n,bo))return this;let{quotient:a,remainder:i}=ao(this.totalNs,n),o=_.default.lessThan(this.totalNs,wr)?
"negative":"positive",s=_.default.multiply(va(a),n),l=_.default.add(s,n),c=sl(va(_.default.multiply(i,yd)),n),u=El(r,o),
d=_.default.equal(va(this.totalNs),s)?s:xl(s,l,c,Jm(a),u),f=o==="positive"?d:_.default.unaryMinus(d);return e.validateNew(
f,"rounding")}sign(){return this.cmp(new e(wr))}subtract(t){return e.validateNew(_.default.subtract(this.totalNs,t.totalNs),
"difference")}};Fe.MAX=_.default.BigInt("9007199254740991999999999"),Fe.ZERO=new Fe(wr);var ym=/[A-Za-z._][A-Za-z._0-9+-]*/,
Lo=new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${ym.source})(?:\\/(?:${ym.source}))*)`),
lg=/(?:[+-]\d{6}|\d{4})/,ll=/(?:0[1-9]|1[0-2])/,ju=/(?:0[1-9]|[12]\d|3[01])/,p1=new RegExp(`(${lg.source})(?:-(${ll.source}\
)-(${ju.source})|(${ll.source})(${ju.source}))`),cg=/(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/,
ug=/((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/,dg=new RegExp(`([zZ])|${ug.
source}?`),ri=/\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g,f1=new RegExp([`^${p1.source}`,`(?:(?:[tT]\
|\\s+)${cg.source}(?:${dg.source})?)?`,`(?:\\[!?(${Lo.source})\\])?`,`((?:${ri.source})*)$`].join("")),h1=new RegExp([`^\
[tT]?${cg.source}`,`(?:${dg.source})?`,`(?:\\[!?${Lo.source}\\])?`,`((?:${ri.source})*)$`].join("")),m1=new RegExp(`^(${lg.
source})-?(${ll.source})(?:\\[!?${Lo.source}\\])?((?:${ri.source})*)$`),g1=new RegExp(`^(?:--)?(${ll.source})-?(${ju.source}\
)(?:\\[!?${Lo.source}\\])?((?:${ri.source})*)$`),_u=/(\d+)(?:[.,](\d{1,9}))?/,y1=new RegExp(`(?:${_u.source}H)?(?:${_u.source}\
M)?(?:${_u.source}S)?`),v1=new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${y1.source}\
)?$`,"i"),Xn=864e5,cl=1e6*Xn,b1=6e10,pg=1e8*Xn,ni=zr(pg),wo=_.default.unaryMinus(ni),w1=_.default.add(_.default.subtract(
wo,Zn),bo),T1=_.default.subtract(_.default.add(ni,Zn),bo),k1=146097*Xn,vm=-271821,bm=275760,ho=Date.UTC(1847,0,1),S1=["i\
so8601","hebrew","islamic","islamic-umalqura","islamic-tbla","islamic-civil","islamic-rgsa","islamicc","persian","ethiop\
ic","ethioaa","ethiopic-amete-alem","coptic","chinese","dangi","roc","indian","buddhist","japanese","gregory"],E1=new Set(
["ACT","AET","AGT","ART","AST","BET","BST","CAT","CNT","CST","CTT","EAT","ECT","IET","IST","JST","MIT","NET","NST","PLT",
"PNT","PRT","PST","SST","VST"]);function at(e){return typeof e=="object"&&e!==null||typeof e=="function"}function Al(e){
if(typeof e=="bigint")throw new TypeError("Cannot convert BigInt to number");return Number(e)}function _l(e){if(typeof e==
"symbol")throw new TypeError("Cannot convert a Symbol value to a String");return String(e)}function ce(e){let t=Al(e);if(t===
0)return 0;if(Number.isNaN(t)||t===1/0||t===-1/0)throw new RangeError("invalid number value");let r=Math.trunc(t);return r===
0?0:r}function wm(e,t){let r=ce(e);if(r<=0)throw t!==void 0?new RangeError(`property '${t}' cannot be a a number less th\
an one`):new RangeError("Cannot convert a number less than one to a positive integer");return r}function Vr(e){let t=Al(
e);if(Number.isNaN(t))throw new RangeError("not a number");if(t===1/0||t===-1/0)throw new RangeError("infinity is out of\
 range");if(!function(r){if(typeof r!="number"||Number.isNaN(r)||r===1/0||r===-1/0)return!1;let n=Math.abs(r);return Math.
floor(n)===n}(t))throw new RangeError(`unsupported fractional value ${e}`);return t===0?0:t}function To(e,t){return String(
e).padStart(t,"0")}function yt(e){if(typeof e!="string")throw new TypeError(`expected a string, not ${String(e)}`);return e}
function Lu(e,t){if(at(e)){let r=e?.toString();if(typeof r=="string"||typeof r=="number")return r;throw new TypeError("C\
annot convert object to primitive value")}return e}var Uu=["era","eraYear","year","month","monthCode","day","hour","minu\
te","second","millisecond","microsecond","nanosecond","offset","timeZone"],x1={era:_l,eraYear:ce,year:ce,month:wm,monthCode:function(e){
let t=yt(Lu(e));if(t.length<3||t.length>4||t[0]!=="M"||"0123456789".indexOf(t[1])===-1||"0123456789".indexOf(t[2])===-1||
t[1]+t[2]==="00"&&t[3]!=="L"||t[3]!=="L"&&t[3]!==void 0)throw new RangeError(`bad month code ${t}; must match M01-M99 or\
 M00L-M99L`);return t},day:wm,hour:ce,minute:ce,second:ce,millisecond:ce,microsecond:ce,nanosecond:ce,offset:function(e){
let t=yt(Lu(e));return pi(t),t},timeZone:rr},A1={hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0},ai=[
["years","year","date"],["months","month","date"],["weeks","week","date"],["days","day","date"],["hours","hour","time"],
["minutes","minute","time"],["seconds","second","time"],["milliseconds","millisecond","time"],["microseconds","microseco\
nd","time"],["nanoseconds","nanosecond","time"]],Tm=Object.fromEntries(ai.map(e=>[e[0],e[1]])),_1=Object.fromEntries(ai.
map(([e,t])=>[t,e])),mo=ai.map(([,e])=>e),ii={day:cl,hour:36e11,minute:6e10,second:1e9,millisecond:1e6,microsecond:1e3,nanosecond:1},
ul=["days","hours","microseconds","milliseconds","minutes","months","nanoseconds","seconds","weeks","years"],$1=Intl.DateTimeFormat,
km=new Map;function fg(e){let t=Ao(e),r=km.get(t);return r===void 0&&(r=new $1("en-us",{timeZone:t,hour12:!1,era:"short",
year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),km.set(t,r)),r}function At(e){
return ar(e,ne)&&!ar(e,Oe,L)}function tt(e){return ar(e,Yt,zt,Kt,Gt,Jt,Zt,Xt,Qt,ur)}function rt(e){return ar(e,Zm)}function st(e){
return ar(e,nt)}function Ve(e){return ar(e,Ge)}function _t(e){return ar(e,Xm)}function br(e){return ar(e,Qm)}function we(e){
return ar(e,ne,Oe,L)}function O(e,t){if(!t(e))throw new TypeError("invalid receiver: method called with the wrong type o\
f this-object")}function ci(e){if(ar(e,L)||ar(e,Oe))throw new TypeError("with() does not support a calendar or timeZone \
property");if(st(e))throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");if(e.calendar!==
void 0)throw new TypeError("with() does not support a calendar property");if(e.timeZone!==void 0)throw new TypeError("wi\
th() does not support a timeZone property")}function Uo(e,t){return t==="never"||t==="auto"&&e==="iso8601"?"":`[${t==="c\
ritical"?"!":""}u-ca=${e}]`}function $l(e){let t,r,n=!1;for(ri.lastIndex=0;r=ri.exec(e);){let{1:a,2:i,3:o}=r;if(i==="u-c\
a"){if(t===void 0)t=o,n=a==="!";else if(a==="!"||n)throw new RangeError(`Invalid annotations in ${e}: more than one u-ca\
 present with critical flag`)}else if(a==="!")throw new RangeError(`Unrecognized annotation: !${i}=${o}`)}return t}function sn(e){
let t=f1.exec(e);if(!t)throw new RangeError(`invalid RFC 9557 string: ${e}`);let r=$l(t[16]),n=t[1];if(n==="-000000")throw new RangeError(
`invalid RFC 9557 string: ${e}`);let a=+n,i=+(t[2]??t[4]??1),o=+(t[3]??t[5]??1),s=t[6]!==void 0,l=+(t[6]??0),c=+(t[7]??t[10]??
0),u=+(t[8]??t[11]??0);u===60&&(u=59);let d=(t[9]??t[12]??"")+"000000000",f=+d.slice(0,3),h=+d.slice(3,6),v=+d.slice(6,9),
b,T=!1;t[13]?(b=void 0,T=!0):t[14]&&(b=t[14]);let k=t[15];return Sd(a,i,o,l,c,u,f,h,v),{year:a,month:i,day:o,time:s?{hour:l,
minute:c,second:u,millisecond:f,microsecond:h,nanosecond:v}:"start-of-day",tzAnnotation:k,offset:b,z:T,calendar:r}}function hg(e){
let t=h1.exec(e),r,n,a,i,o,s,l;if(t){l=$l(t[10]),r=+(t[1]??0),n=+(t[2]??t[5]??0),a=+(t[3]??t[6]??0),a===60&&(a=59);let c=(t[4]??
t[7]??"")+"000000000";if(i=+c.slice(0,3),o=+c.slice(3,6),s=+c.slice(6,9),t[8])throw new RangeError("Z designator not sup\
ported for PlainTime")}else{let c,u;if({time:c,z:u,calendar:l}=sn(e),c==="start-of-day")throw new RangeError(`time is mi\
ssing in string: ${e}`);if(u)throw new RangeError("Z designator not supported for PlainTime");({hour:r,minute:n,second:a,
millisecond:i,microsecond:o,nanosecond:s}=c)}if(Cl(r,n,a,i,o,s),/[tT ][0-9][0-9]/.test(e))return{hour:r,minute:n,second:a,
millisecond:i,microsecond:o,nanosecond:s,calendar:l};try{let{month:c,day:u}=bd(e);Sa(1972,c,u)}catch{try{let{year:c,month:u}=vd(
e);Sa(c,u,1)}catch{return{hour:r,minute:n,second:a,millisecond:i,microsecond:o,nanosecond:s,calendar:l}}}throw new RangeError(
`invalid RFC 9557 time-only string ${e}; may need a T prefix`)}function vd(e){let t=m1.exec(e),r,n,a,i;if(t){a=$l(t[3]);
let o=t[1];if(o==="-000000")throw new RangeError(`invalid RFC 9557 string: ${e}`);if(r=+o,n=+t[2],i=1,a!==void 0&&a!=="i\
so8601")throw new RangeError("YYYY-MM format is only valid with iso8601 calendar")}else{let o;if({year:r,month:n,calendar:a,
day:i,z:o}=sn(e),o)throw new RangeError("Z designator not supported for PlainYearMonth")}return{year:r,month:n,calendar:a,
referenceISODay:i}}function bd(e){let t=g1.exec(e),r,n,a,i;if(t){if(a=$l(t[3]),r=+t[1],n=+t[2],a!==void 0&&a!=="iso8601")
throw new RangeError("MM-DD format is only valid with iso8601 calendar")}else{let o;if({month:r,day:n,calendar:a,year:i,
z:o}=sn(e),o)throw new RangeError("Z designator not supported for PlainMonthDay")}return{month:r,day:n,calendar:a,referenceISOYear:i}}
var mg=new RegExp(`^${Lo.source}$`,"i"),gg=new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);function yg(e){
let t=I1.test(e)?"Seconds not allowed in offset time zone":"Invalid time zone";throw new RangeError(`${t}: ${e}`)}function Jn(e){
return mg.test(e)||yg(e),gg.test(e)?{offsetMinutes:pi(e)/6e10}:{tzName:e}}function go(e,t,r,n){let a=e,i=t,o=r;switch(n){case"\
reject":Sa(a,i,o);break;case"constrain":({year:a,month:i,day:o}=Pg(a,i,o))}return{year:a,month:i,day:o}}function Rl(e,t,r,n,a,i,o){
let s=e,l=t,c=r,u=n,d=a,f=i;switch(o){case"reject":Cl(s,l,c,u,d,f);break;case"constrain":s=er(s,0,23),l=er(l,0,59),c=er(
c,0,59),u=er(u,0,999),d=er(d,0,999),f=er(f,0,999)}return{hour:s,minute:l,second:c,millisecond:u,microsecond:d,nanosecond:f}}
function vg(e){if(!at(e))throw new TypeError("invalid duration-like");let t={years:void 0,months:void 0,weeks:void 0,days:void 0,
hours:void 0,minutes:void 0,seconds:void 0,milliseconds:void 0,microseconds:void 0,nanoseconds:void 0},r=!1;for(let n=0;n<
ul.length;n++){let a=ul[n],i=e[a];i!==void 0&&(r=!0,t[a]=Vr(i))}if(!r)throw new TypeError("invalid duration-like");return t}
function jt({years:e,months:t,weeks:r,days:n},a,i,o){return{years:e,months:o??t,weeks:i??r,days:a??n}}function Re(e,t){return{
isoDate:e,time:t}}function $e(e){return Rn(e,"overflow",["constrain","reject"],"constrain")}function yo(e){return Rn(e,"\
disambiguation",["compatible","earlier","later","reject"],"compatible")}function Kr(e,t){return Rn(e,"roundingMode",["ce\
il","floor","expand","trunc","halfCeil","halfFloor","halfExpand","halfTrunc","halfEven"],t)}function ol(e,t){return Rn(e,
"offset",["prefer","use","ignore","reject"],t)}function Fo(e){return Rn(e,"calendarName",["auto","always","never","criti\
cal"],"auto")}function ui(e){let t=e.roundingIncrement;if(t===void 0)return 1;let r=ce(t);if(r<1||r>1e9)throw new RangeError(
`roundingIncrement must be at least 1 and at most 1e9, not ${t}`);return r}function di(e,t,r){let n=r?t:t-1;if(e>n)throw new RangeError(
`roundingIncrement must be at least 1 and less than ${n}, not ${e}`);if(t%e!=0)throw new RangeError(`Rounding increment \
must divide evenly into ${t}`)}function Bo(e){let t=e.fractionalSecondDigits;if(t===void 0)return"auto";if(typeof t!="nu\
mber"){if(_l(t)!=="auto")throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);return"a\
uto"}let r=Math.floor(t);if(!Number.isFinite(r)||r<0||r>9)throw new RangeError(`fractionalSecondDigits must be 'auto' or\
 0 through 9, not ${t}`);return r}function Wo(e,t){switch(e){case"minute":return{precision:"minute",unit:"minute",increment:1};case"\
second":return{precision:0,unit:"second",increment:1};case"millisecond":return{precision:3,unit:"millisecond",increment:1};case"\
microsecond":return{precision:6,unit:"microsecond",increment:1};case"nanosecond":return{precision:9,unit:"nanosecond",increment:1}}
switch(t){case"auto":return{precision:t,unit:"nanosecond",increment:1};case 0:return{precision:t,unit:"second",increment:1};case 1:case 2:case 3:
return{precision:t,unit:"millisecond",increment:10**(3-t)};case 4:case 5:case 6:return{precision:t,unit:"microsecond",increment:10**
(6-t)};case 7:case 8:case 9:return{precision:t,unit:"nanosecond",increment:10**(9-t)};default:throw new RangeError(`frac\
tionalSecondDigits must be 'auto' or 0 through 9, not ${t}`)}}var On=Symbol("~required~");function pr(e,t,r,n,a=[]){let i=[];
for(let c=0;c<ai.length;c++){let u=ai[c],d=u[1],f=u[2];r!=="datetime"&&r!==f||i.push(d)}i=i.concat(a);let o=n;o===On?o=void 0:
o!==void 0&&i.push(o);let s=[];s=s.concat(i);for(let c=0;c<i.length;c++){let u=i[c],d=_1[u];d!==void 0&&s.push(d)}let l=Rn(
e,t,s,o);if(l===void 0&&n===On)throw new RangeError(`${t} is required`);return l&&l in Tm?Tm[l]:l}function $u(e){let t=e.
relativeTo;if(t===void 0)return{};let r,n,a,i,o,s="option",l=!1;if(at(t)){if(we(t))return{zonedRelativeTo:t};if(rt(t))return{
plainRelativeTo:t};if(Ve(t))return{plainRelativeTo:tr(g(t,Ge).isoDate,g(t,L))};a=zo(t);let c=Er(a,t,["year","month","mon\
thCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond","offset","timeZone"],[]);({isoDate:r,time:n}=
qo(a,c,"constrain")),{offset:o,timeZone:i}=c,o===void 0&&(s="wall")}else{let c,u,d,f,h;if({year:d,month:f,day:h,time:n,calendar:a,
tzAnnotation:c,offset:o,z:u}=sn(yt(t)),c)i=rr(c),u?s="exact":o||(s="wall"),l=!0;else if(u)throw new RangeError("Z design\
ator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");a||(a="iso8601"),a=ir(a),
r={year:d,month:f,day:h}}return i===void 0?{plainRelativeTo:tr(r,a)}:{zonedRelativeTo:Mt(dl(r,n,s,s==="option"?pi(o):0,i,
"compatible","reject",l),i,a)}}function Sn(e){return g(e,Yt)!==0?"year":g(e,zt)!==0?"month":g(e,cr)!==0?"week":g(e,Kt)!==
0?"day":g(e,Gt)!==0?"hour":g(e,Jt)!==0?"minute":g(e,Zt)!==0?"second":g(e,Xt)!==0?"millisecond":g(e,Qt)!==0?"microsecond":
"nanosecond"}function _n(e,t){return mo.indexOf(e)>mo.indexOf(t)?t:e}function Qr(e){return e==="year"||e==="month"||e===
"week"}function En(e){return Qr(e)||e==="day"?"date":"time"}function ta(e){return Rt("%calendarImpl%")(e)}function Ho(e){
return Rt("%calendarImpl%")(g(e,L))}function nr(e,t,r="date"){let n=Object.create(null),a=ta(e).isoToDate(t,{year:!0,monthCode:!0,
day:!0});return n.monthCode=a.monthCode,r!=="month-day"&&r!=="date"||(n.day=a.day),r!=="year-month"&&r!=="date"||(n.year=
a.year),n}function Er(e,t,r,n,a){let i=ta(e).extraFields(r),o=r.concat(n,i),s=Object.create(null),l=!1;o.sort();for(let c=0;c<
o.length;c++){let u=o[c],d=t[u];if(d!==void 0)l=!0,s[u]=(0,x1[u])(d);else if(a!=="partial"){if(a.includes(u))throw new TypeError(
`required property '${u}' missing or undefined`);s[u]=A1[u]}}if(a==="partial"&&!l)throw new TypeError("no supported prop\
erties found");return s}function Fu(e,t="complete"){let r=["hour","microsecond","millisecond","minute","nanosecond","sec\
ond"],n=!1,a=Object.create(null);for(let i=0;i<r.length;i++){let o=r[i],s=e[o];s!==void 0?(a[o]=ce(s),n=!0):t==="complet\
e"&&(a[o]=0)}if(!n)throw new TypeError("invalid time-like");return a}function oo(e,t){if(at(e)){if(rt(e))return $e(G(t)),
tr(g(e,ae),g(e,L));if(we(e)){let l=Dr(g(e,Oe),g(e,ne));return $e(G(t)),tr(l.isoDate,g(e,L))}if(Ve(e))return $e(G(t)),tr(
g(e,Ge).isoDate,g(e,L));let s=zo(e);return tr(Qn(s,Er(s,e,["year","month","monthCode","day"],[],[]),$e(G(t))),s)}let{year:r,
month:n,day:a,calendar:i,z:o}=sn(yt(e));if(o)throw new RangeError("Z designator not supported for PlainDate");return i||
(i="iso8601"),i=ir(i),$e(G(t)),tr({year:r,month:n,day:a},i)}function qo(e,t,r){return Re(Qn(e,t,r),Rl(t.hour,t.minute,t.
second,t.millisecond,t.microsecond,t.nanosecond,r))}function so(e,t){let r,n,a;if(at(e)){if(Ve(e))return $e(G(t)),Cr(g(e,
Ge),g(e,L));if(we(e)){let s=Dr(g(e,Oe),g(e,ne));return $e(G(t)),Cr(s,g(e,L))}if(rt(e))return $e(G(t)),Cr(Re(g(e,ae),{deltaDays:0,
hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),g(e,L));a=zo(e);let i=Er(a,e,["year","month","monthC\
ode","day"],["hour","minute","second","millisecond","microsecond","nanosecond"],[]),o=$e(G(t));({isoDate:r,time:n}=qo(a,
i,o))}else{let i,o,s,l;if({year:o,month:s,day:l,time:n,calendar:a,z:i}=sn(yt(e)),i)throw new RangeError("Z designator no\
t supported for PlainDateTime");n==="start-of-day"&&(n={deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0}),Sd(o,s,l,n.hour,n.minute,n.second,n.millisecond,n.microsecond,n.nanosecond),a||(a="iso8601"),a=ir(a),$e(G(
t)),r={year:o,month:s,day:l}}return Cr(Re(r,n),a)}function Pr(e){let t=Rt("%Temporal.Duration%");if(tt(e))return new t(g(
e,Yt),g(e,zt),g(e,cr),g(e,Kt),g(e,Gt),g(e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,ur));if(!at(e))return function(a){let{years:i,
months:o,weeks:s,days:l,hours:c,minutes:u,seconds:d,milliseconds:f,microseconds:h,nanoseconds:v}=function(b){let T=v1.exec(
b);if(!T)throw new RangeError(`invalid duration: ${b}`);if(T.every((Wr,da)=>da<2||Wr===void 0))throw new RangeError(`inv\
alid duration: ${b}`);let k=T[1]==="-"?-1:1,x=T[2]===void 0?0:ce(T[2])*k,R=T[3]===void 0?0:ce(T[3])*k,N=T[4]===void 0?0:
ce(T[4])*k,I=T[5]===void 0?0:ce(T[5])*k,P=T[6]===void 0?0:ce(T[6])*k,q=T[7],J=T[8],B=T[9],he=T[10],re=T[11],le=0,We=0,me=0;
if(q!==void 0){if(J??B??he??re)throw new RangeError("only the smallest unit can be fractional");me=3600*ce((q+"000000000").
slice(0,9))*k}else if(le=J===void 0?0:ce(J)*k,B!==void 0){if(he??re)throw new RangeError("only the smallest unit can be \
fractional");me=60*ce((B+"000000000").slice(0,9))*k}else We=he===void 0?0:ce(he)*k,re!==void 0&&(me=ce((re+"000000000").
slice(0,9))*k);let ze=me%1e3,mt=Math.trunc(me/1e3)%1e3,Ke=Math.trunc(me/1e6)%1e3;return We+=Math.trunc(me/1e9)%60,le+=Math.
trunc(me/6e10),Nl(x,R,N,I,P,le,We,Ke,mt,ze),{years:x,months:R,weeks:N,days:I,hours:P,minutes:le,seconds:We,milliseconds:Ke,
microseconds:mt,nanoseconds:ze}}(a);return new(Rt("%Temporal.Duration%"))(i,o,s,l,c,u,d,f,h,v)}(yt(e));let r={years:0,months:0,
weeks:0,days:0,hours:0,minutes:0,seconds:0,milliseconds:0,microseconds:0,nanoseconds:0},n=vg(e);for(let a=0;a<ul.length;a++){
let i=ul[a],o=n[i];o!==void 0&&(r[i]=o)}return new t(r.years,r.months,r.weeks,r.days,r.hours,r.minutes,r.seconds,r.milliseconds,
r.microseconds,r.nanoseconds)}function lo(e){let t;if(at(e)){if(At(e)||we(e))return Yr(g(e,ne));t=Lu(e)}else t=e;let{year:r,
month:n,day:a,time:i,offset:o,z:s}=function(b){let T=sn(b);if(!T.z&&!T.offset)throw new RangeError("Temporal.Instant req\
uires a time zone offset");return T}(yt(t)),{hour:l=0,minute:c=0,second:u=0,millisecond:d=0,microsecond:f=0,nanosecond:h=0}=i===
"start-of-day"?{}:i,v=xo(r,n,a,l,c,u,d,f,h-(s?0:pi(o)));return ti(v.isoDate),Yr($t(v))}function Sm(e,t){if(at(e)){if(br(
e))return $e(G(t)),Qa(g(e,ae),g(e,L));let s;return ar(e,L)?s=g(e,L):(s=e.calendar,s===void 0&&(s="iso8601"),s=Yo(s)),Qa(
pl(s,Er(s,e,["year","month","monthCode","day"],[],[]),$e(G(t))),s)}let{month:r,day:n,referenceISOYear:a,calendar:i}=bd(yt(
e));if(i===void 0&&(i="iso8601"),i=ir(i),$e(G(t)),i==="iso8601")return Qa({year:1972,month:r,day:n},i);let o={year:a,month:r,
day:n};return Ia(o),o=pl(i,nr(i,o,"month-day"),"constrain"),Qa(o,i)}function Kn(e,t){let r;if(at(e)){if(st(e))return $e(
G(t)),xn(g(e,nt));if(Ve(e))return $e(G(t)),xn(g(e,Ge).time);if(we(e)){let c=Dr(g(e,Oe),g(e,ne));return $e(G(t)),xn(c.time)}
let{hour:n,minute:a,second:i,millisecond:o,microsecond:s,nanosecond:l}=Fu(e);r=Rl(n,a,i,o,s,l,$e(G(t)))}else r=hg(yt(e)),
$e(G(t));return xn(r)}function bg(e){return e===void 0?{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0}:g(Kn(e),nt)}function co(e,t){if(at(e)){if(_t(e))return $e(G(t)),ei(g(e,ae),g(e,L));let s=zo(e);return ei(ko(
s,Er(s,e,["year","month","monthCode"],[],[]),$e(G(t))),s)}let{year:r,month:n,referenceISODay:a,calendar:i}=vd(yt(e));i===
void 0&&(i="iso8601"),i=ir(i),$e(G(t));let o={year:r,month:n,day:a};return Ed(o),o=ko(i,nr(i,o,"year-month"),"constrain"),
ei(o,i)}function dl(e,t,r,n,a,i,o,s){if(t==="start-of-day")return Yn(a,e);let l=Re(e,t);if(r==="wall"||o==="ignore")return Lt(
a,l,i);if(r==="exact"||o==="use"){let d=xo(e.year,e.month,e.day,t.hour,t.minute,t.second,t.millisecond,t.microsecond,t.nanosecond-
n);ti(d.isoDate);let f=$t(d);return an(f),f}ti(e);let c=$t(l),u=So(a,l);for(let d=0;d<u.length;d++){let f=u[d],h=_.default.
toNumber(_.default.subtract(c,f)),v=Gn(h,6e10,"halfExpand");if(h===n||s&&v===n)return f}if(o==="reject"){let d=Bu(n),f=Eo(
l,"iso8601","auto");throw new RangeError(`Offset ${d} is invalid for ${f} in ${a}`)}return $g(u,a,l,i)}function uo(e,t){
let r,n,a,i,o,s,l,c=!1,u="option";if(at(e)){if(we(e)){let b=G(t);return yo(b),ol(b,"reject"),$e(b),Mt(g(e,ne),g(e,Oe),g(
e,L))}o=zo(e);let f=Er(o,e,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nan\
osecond","offset","timeZone"],["timeZone"]);({offset:i,timeZone:a}=f),i===void 0&&(u="wall");let h=G(t);s=yo(h),l=ol(h,"\
reject");let v=$e(h);({isoDate:r,time:n}=qo(o,f,v))}else{let f,h,v,b,T;({year:v,month:b,day:T,time:n,tzAnnotation:f,offset:i,
z:h,calendar:o}=function(x){let R=sn(x);if(!R.tzAnnotation)throw new RangeError("Temporal.ZonedDateTime requires a time \
zone ID in brackets");return R}(yt(e))),a=rr(f),h?u="exact":i||(u="wall"),o||(o="iso8601"),o=ir(o),c=!0;let k=G(t);s=yo(
k),l=ol(k,"reject"),$e(k),r={year:v,month:b,day:T}}let d=0;return u==="option"&&(d=pi(i)),Mt(dl(r,n,u,d,a,s,l,c),a,o)}function wg(e,t,r){
Ia(t),Nn(e),ge(e,ae,t),ge(e,L,r),ge(e,Zm,!0)}function tr(e,t){let r=Rt("%Temporal.PlainDate%"),n=Object.create(r.prototype);
return wg(n,e,t),n}function Tg(e,t,r){Ea(t),Nn(e),ge(e,Ge,t),ge(e,L,r)}function Cr(e,t){let r=Rt("%Temporal.PlainDateTim\
e%"),n=Object.create(r.prototype);return Tg(n,e,t),n}function kg(e,t,r){Ia(t),Nn(e),ge(e,ae,t),ge(e,L,r),ge(e,Qm,!0)}function Qa(e,t){
let r=Rt("%Temporal.PlainMonthDay%"),n=Object.create(r.prototype);return kg(n,e,t),n}function Sg(e,t){Nn(e),ge(e,nt,t)}function xn(e){
let t=Rt("%Temporal.PlainTime%"),r=Object.create(t.prototype);return Sg(r,e),r}function Eg(e,t,r){Ed(t),Nn(e),ge(e,ae,t),
ge(e,L,r),ge(e,Xm,!0)}function ei(e,t){let r=Rt("%Temporal.PlainYearMonth%"),n=Object.create(r.prototype);return Eg(n,e,
t),n}function xg(e,t){an(t),Nn(e),ge(e,ne,t)}function Yr(e){let t=Rt("%Temporal.Instant%"),r=Object.create(t.prototype);
return xg(r,e),r}function Ag(e,t,r,n){an(t),Nn(e),ge(e,ne,t),ge(e,Oe,r),ge(e,L,n)}function Mt(e,t,r="iso8601"){let n=Rt(
"%Temporal.ZonedDateTime%"),a=Object.create(n.prototype);return Ag(a,e,t,r),a}function Em(e){return Uu.filter(t=>e[t]!==
void 0)}function ka(e,t,r){let n=Em(r),a=ta(e).fieldKeysToIgnore(n),i=Object.create(null),o=Em(t);for(let s=0;s<Uu.length;s++){
let l,c=Uu[s];o.includes(c)&&!a.includes(c)&&(l=t[c]),n.includes(c)&&(l=r[c]),l!==void 0&&(i[c]=l)}return i}function kr(e,t,r,n){
let a=ta(e).dateAdd(t,r,n);return Ia(a),a}function Vo(e,t,r,n){return ta(e).dateUntil(t,r,n)}function Yo(e){if(at(e)&&ar(
e,L))return g(e,L);let t=yt(e);try{return ir(t)}catch{}let r;try{({calendar:r}=sn(t))}catch{try{({calendar:r}=hg(t))}catch{
try{({calendar:r}=vd(t))}catch{({calendar:r}=bd(t))}}}return r||(r="iso8601"),ir(r)}function zo(e){if(ar(e,L))return g(e,
L);let{calendar:t}=e;return t===void 0?"iso8601":Yo(t)}function nn(e,t){return ir(e)===ir(t)}function Qn(e,t,r){let n=ta(
e);n.resolveFields(t,"date");let a=n.dateToISO(t,r);return Ia(a),a}function ko(e,t,r){let n=ta(e);n.resolveFields(t,"yea\
r-month"),t.day=1;let a=n.dateToISO(t,r);return Ed(a),a}function pl(e,t,r){let n=ta(e);n.resolveFields(t,"month-day");let a=n.
monthDayToISOReferenceDate(t,r);return Ia(a),a}function rr(e){if(at(e)&&we(e))return g(e,Oe);let t=yt(e);if(t==="UTC")return"\
UTC";let{tzName:r,offsetMinutes:n}=function(i){let{tzAnnotation:o,offset:s,z:l}=function(c){if(mg.test(c))return{tzAnnotation:c,
offset:void 0,z:!1};try{let{tzAnnotation:u,offset:d,z:f}=sn(c);if(f||u||d)return{tzAnnotation:u,offset:d,z:f}}catch{}yg(
c)}(i);return o?Jn(o):l?Jn("UTC"):s?Jn(s):void 0}(t);if(n!==void 0)return wd(n);let a=fl(r);if(!a)throw new RangeError(`\
Unrecognized time zone ${r}`);return a.identifier}function _g(e,t){if(e===t)return!0;let r=Jn(e).offsetMinutes,n=Jn(t).offsetMinutes;
if(r===void 0&&n===void 0){let a=fl(t);if(!a)return!1;let i=fl(e);return!!i&&i.primaryIdentifier===a.primaryIdentifier}return r===
n}function An(e,t){let r=Jn(e).offsetMinutes;return r!==void 0?6e10*r:Wu(e,t)}function Bu(e){let t=e<0?"-":"+",r=Math.abs(
e),n=Math.floor(r/36e11),a=Math.floor(r/6e10)%60,i=Math.floor(r/1e9)%60,o=r%1e9;return`${t}${Il(n,a,i,o,i===0&&o===0?"mi\
nute":"auto")}`}function Dr(e,t){let r=An(e,t),{isoDate:{year:n,month:a,day:i},time:{hour:o,minute:s,second:l,millisecond:c,
microsecond:u,nanosecond:d}}=Og(t);return xo(n,a,i,o,s,l,c,u,d+r)}function Lt(e,t,r){return $g(So(e,t),e,t,r)}function $g(e,t,r,n){
let a=e.length;if(a===1)return e[0];if(a)switch(n){case"compatible":case"earlier":return e[0];case"later":return e[a-1];case"\
reject":throw new RangeError("multiple instants found")}if(n==="reject")throw new RangeError("multiple instants found");
let i=$t(r),o=_.default.subtract(i,Zn);an(o);let s=An(t,o),l=_.default.add(i,Zn);an(l);let c=An(t,l)-s;switch(n){case"ea\
rlier":{let u=Fe.fromComponents(0,0,0,0,0,-c),d=oi(r.time,u);return So(t,Re(fr(r.isoDate.year,r.isoDate.month,r.isoDate.
day+d.deltaDays),d))[0]}case"compatible":case"later":{let u=Fe.fromComponents(0,0,0,0,0,c),d=oi(r.time,u),f=So(t,Re(fr(r.
isoDate.year,r.isoDate.month,r.isoDate.day+d.deltaDays),d));return f[f.length-1]}}}function So(e,t){if(e==="UTC")return ti(
t.isoDate),[$t(t)];let r=Jn(e).offsetMinutes;if(r!==void 0){let n=xo(t.isoDate.year,t.isoDate.month,t.isoDate.day,t.time.
hour,t.time.minute-r,t.time.second,t.time.millisecond,t.time.microsecond,t.time.nanosecond);ti(n.isoDate);let a=$t(n);return an(
a),[a]}return ti(t.isoDate),function(n,a){let i=$t(a),o=_.default.subtract(i,Zn);_.default.lessThan(o,wo)&&(o=i);let s=_.default.
add(i,Zn);_.default.greaterThan(s,ni)&&(s=i);let l=Wu(n,o),c=Wu(n,s);return(l===c?[l]:[l,c]).map(d=>{let f=_.default.subtract(
i,_.default.BigInt(d)),h=function(v,b){let{epochMilliseconds:T,time:{millisecond:k,microsecond:x,nanosecond:R}}=Og(b),{year:N,
month:I,day:P,hour:q,minute:J,second:B}=Cg(v,T);return xo(N,I,P,q,J,B,k,x,R)}(n,f);if(si(a,h)===0)return an(f),f}).filter(
d=>d!==void 0)}(e,t)}function Yn(e,t){let r=Re(t,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),
n=So(e,r);if(n.length)return n[0];let a=$t(r),i=_.default.subtract(a,Zn);return an(i),kd(e,i)}function Ko(e){let t;return t=
e<0||e>9999?(e<0?"-":"+")+To(Math.abs(e),6):To(e,4),t}function Sr(e){return To(e,2)}function Rg(e,t){let r;if(t==="auto"){
if(e===0)return"";r=To(e,9).replace(/0+$/,"")}else{if(t===0)return"";r=To(e,9).slice(0,t)}return`.${r}`}function Il(e,t,r,n,a){
let i=`${Sr(e)}:${Sr(t)}`;return a==="minute"||(i+=`:${Sr(r)}`,i+=Rg(n,a)),i}function xm(e,t,r){let n=t;n===void 0&&(n="\
UTC");let a=g(e,ne),i=Eo(Dr(n,a),"iso8601",r,"never"),o="Z";return t!==void 0&&(o=Ig(An(n,a))),`${i}${o}`}function il(e,t){
let r=g(e,Yt),n=g(e,zt),a=g(e,cr),i=g(e,Kt),o=g(e,Gt),s=g(e,Jt),l=ml(e),c="";r!==0&&(c+=`${Math.abs(r)}Y`),n!==0&&(c+=`${Math.
abs(n)}M`),a!==0&&(c+=`${Math.abs(a)}W`),i!==0&&(c+=`${Math.abs(i)}D`);let u="";o!==0&&(u+=`${Math.abs(o)}H`),s!==0&&(u+=
`${Math.abs(s)}M`);let d=Fe.fromComponents(0,0,g(e,Zt),g(e,Xt),g(e,Qt),g(e,ur));d.isZero()&&!["second","millisecond","mi\
crosecond","nanosecond"].includes(Sn(e))&&t==="auto"||(u+=`${Math.abs(d.sec)}${Rg(Math.abs(d.subsec),t)}S`);let f=`${l<0?
"-":""}P${c}`;return u&&(f=`${f}T${u}`),f}function Am(e,t="auto"){let{year:r,month:n,day:a}=g(e,ae);return`${Ko(r)}-${Sr(
n)}-${Sr(a)}${Uo(g(e,L),t)}`}function _m({hour:e,minute:t,second:r,millisecond:n,microsecond:a,nanosecond:i},o){return Il(
e,t,r,1e6*n+1e3*a+i,o)}function Eo(e,t,r,n="auto"){let{isoDate:{year:a,month:i,day:o},time:{hour:s,minute:l,second:c,millisecond:u,
microsecond:d,nanosecond:f}}=e;return`${Ko(a)}-${Sr(i)}-${Sr(o)}T${Il(s,l,c,1e6*u+1e3*d+f,r)}${Uo(t,n)}`}function $m(e,t="\
auto"){let{year:r,month:n,day:a}=g(e,ae),i=`${Sr(n)}-${Sr(a)}`,o=g(e,L);t!=="always"&&t!=="critical"&&o==="iso8601"||(i=
`${Ko(r)}-${i}`);let s=Uo(o,t);return s&&(i+=s),i}function Rm(e,t="auto"){let{year:r,month:n,day:a}=g(e,ae),i=`${Ko(r)}-${Sr(
n)}`,o=g(e,L);t!=="always"&&t!=="critical"&&o==="iso8601"||(i+=`-${Sr(a)}`);let s=Uo(o,t);return s&&(i+=s),i}function Im(e,t,r="\
auto",n="auto",a="auto",i=void 0){let o=g(e,ne);if(i){let{unit:u,increment:d,roundingMode:f}=i;o=Yu(o,d,u,f)}let s=g(e,Oe),
l=An(s,o),c=Eo(Dr(s,o),"iso8601",t,"never");return a!=="never"&&(c+=Ig(l)),n!=="never"&&(c+=`[${n==="critical"?"!":""}${s}\
]`),c+=Uo(g(e,L),r),c}function Om(e){return gg.test(e)}function pi(e){let t=O1.exec(e);if(!t)throw new RangeError(`inval\
id time zone offset: ${e}; must match \xB1HH:MM[:SS.SSSSSSSSS]`);return(t[1]==="-"?-1:1)*(1e9*(60*(60*+t[2]+ +(t[3]||0))+
+(t[4]||0))+ +((t[5]||0)+"000000000").slice(0,9))}var to,R1=Object.assign(Object.create(null),{"/":!0,"-":!0,_:!0});function fl(e){
if(to===void 0){let i=Intl.supportedValuesOf?.("timeZone");if(i){to=new Map;for(let o=0;o<i.length;o++){let s=i[o];to.set(
Ao(s),s)}}else to=null}let t=Ao(e),r=to?.get(t);if(r)return{identifier:r,primaryIdentifier:r};try{r=fg(e).resolvedOptions().
timeZone}catch{return}if(t==="antarctica/south_pole"&&(r="Antarctica/McMurdo"),E1.has(e))throw new RangeError(`${e} is a\
 legacy time zone identifier from ICU. Use ${r} instead`);let n=[...t].map((i,o)=>o===0||R1[t[o-1]]?i.toUpperCase():i).join(
"").split("/");if(n.length===1)return t==="gb-eire"?{identifier:"GB-Eire",primaryIdentifier:r}:{identifier:t.length<=3||
/[-0-9]/.test(t)?t.toUpperCase():n[0],primaryIdentifier:r};if(n[0]==="Etc")return{identifier:`Etc/${["Zulu","Greenwich",
"Universal"].includes(n[1])?n[1]:n[1].toUpperCase()}`,primaryIdentifier:r};if(n[0]==="Us")return{identifier:`US/${n[1]}`,
primaryIdentifier:r};let a=new Map([["Act","ACT"],["Lhi","LHI"],["Nsw","NSW"],["Dar_Es_Salaam","Dar_es_Salaam"],["Port_O\
f_Spain","Port_of_Spain"],["Port-Au-Prince","Port-au-Prince"],["Isle_Of_Man","Isle_of_Man"],["Comodrivadavia","ComodRiva\
davia"],["Knox_In","Knox_IN"],["Dumontdurville","DumontDUrville"],["Mcmurdo","McMurdo"],["Denoronha","DeNoronha"],["East\
erisland","EasterIsland"],["Bajanorte","BajaNorte"],["Bajasur","BajaSur"]]);return n[1]=a.get(n[1])??n[1],n.length>2&&(n[2]=
a.get(n[2])??n[2]),{identifier:n.join("/"),primaryIdentifier:r}}function wa(e,t){let{year:r,month:n,day:a,hour:i,minute:o,
second:s}=Cg(e,t),l=t%1e3;return l<0&&(l+=1e3),1e6*(Td({isoDate:{year:r,month:n,day:a},time:{hour:i,minute:o,second:s,millisecond:l}})-
t)}function Wu(e,t){return wa(e,Mr(t,"floor"))}function wd(e){let t=e<0?"-":"+",r=Math.abs(e);return`${t}${Il(Math.floor(
r/60),r%60,0,0,"minute")}`}function Ig(e){return wd(Gn(e,b1,"halfExpand")/6e10)}function Td({isoDate:{year:e,month:t,day:r},
time:{hour:n,minute:a,second:i,millisecond:o}}){let s=e%400,l=(e-s)/400,c=new Date;return c.setUTCHours(n,a,i,o),c.setUTCFullYear(
s,t-1,r),c.getTime()+k1*l}function $t(e){let t=Td(e),r=1e3*e.time.microsecond+e.time.nanosecond;return _.default.add(zr(
t),_.default.BigInt(r))}function Og(e){let t=Mr(e,"trunc"),r=_.default.toNumber(_.default.remainder(e,jo));r<0&&(r+=1e6,
t-=1);let n=Math.floor(r/1e3)%1e3,a=r%1e3,i=new Date(t);return{epochMilliseconds:t,isoDate:{year:i.getUTCFullYear(),month:i.
getUTCMonth()+1,day:i.getUTCDate()},time:{hour:i.getUTCHours(),minute:i.getUTCMinutes(),second:i.getUTCSeconds(),millisecond:i.
getUTCMilliseconds(),microsecond:n,nanosecond:a}}}function kd(e,t){if(e==="UTC")return null;let r=Mr(t,"floor");if(r<ho)
return kd(e,zr(ho));let n=Date.now(),a=Math.max(r,n)+366*Xn*3,i=r,o=wa(e,i),s=i,l=o;for(;o===l&&i<a;){if(s=i+2*Xn*7,s>pg)
return null;l=wa(e,s),o===l&&(i=s)}return o===l?null:zr(Wg(c=>wa(e,c),i,s,o,l))}function Hu(e,t){if(e==="UTC")return null;
let r=Mr(t,"ceil"),n=Date.now(),a=n+366*Xn*3;if(r>a){let c=Hu(e,zr(a));if(c===null||_.default.lessThan(c,zr(n)))return c}
if(e==="Africa/Casablanca"||e==="Africa/El_Aaiun"){let c=Date.UTC(2088,0,1);if(c<r)return Hu(e,zr(c))}let i=r-1;if(i<ho)
return null;let o=wa(e,i),s=i,l=o;for(;o===l&&i>ho;){if(s=i-2*Xn*7,s<ho)return null;l=wa(e,s),o===l&&(i=s)}return o===l?
null:zr(Wg(c=>wa(e,c),s,i,l,o))}function Cg(e,t){return function(r){let n=r.split(/[^\w]+/);if(n.length!==7)throw new RangeError(
`expected 7 parts in "${r}`);let a=+n[0],i=+n[1],o=+n[2],s=n[3];if(s[0]==="b"||s[0]==="B")o=1-o;else if(s[0]!=="a"&&s[0]!==
"A")throw new RangeError(`Unknown era ${s} in "${r}`);let l=n[4]==="24"?0:+n[4],c=+n[5],u=+n[6];if(!(Number.isFinite(o)&&
Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(l)&&Number.isFinite(c)&&Number.isFinite(u)))throw new RangeError(
`Invalid number in "${r}`);return{year:o,month:a,day:i,hour:l,minute:c,second:u}}(fg(e).format(t))}function hl(e){return e!==
void 0&&!(e%4!=0||e%100==0&&e%400!=0)}function Ta(e,t){return{standard:[31,28,31,30,31,30,31,31,30,31,30,31],leapyear:[31,
29,31,30,31,30,31,31,30,31,30,31]}[hl(e)?"leapyear":"standard"][t-1]}function ml(e){let t=[g(e,Yt),g(e,zt),g(e,cr),g(e,Kt),
g(e,Gt),g(e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,ur)];for(let r=0;r<t.length;r++){let n=t[r];if(n!==0)return n<0?-1:1}return 0}
function Ol(e){let t=["years","months","weeks","days"];for(let r=0;r<t.length;r++){let n=e[t[r]];if(n!==0)return n<0?-1:
1}return 0}function Ng(e){let t=Ol(e.date);return t!==0?t:e.time.sign()}function ba(e,t){let r=e,n=t;if(!Number.isFinite(
r)||!Number.isFinite(n))throw new RangeError("infinity is out of range");return n-=1,r+=Math.floor(n/12),n%=12,n<0&&(n+=
12),n+=1,{year:r,month:n}}function fr(e,t,r){let n=e,a=t,i=r;if(!Number.isFinite(i))throw new RangeError("infinity is ou\
t of range");({year:n,month:a}=ba(n,a));let o=146097;if(Math.abs(i)>o){let c=Math.trunc(i/o);n+=400*c,i-=c*o}let s=0,l=a>
2?n:n-1;for(;s=hl(l)?366:365,i<-s;)n-=1,l-=1,i+=s;for(l+=1;s=hl(l)?366:365,i>s;)n+=1,l+=1,i-=s;for(;i<1;)({year:n,month:a}=
ba(n,a-1)),i+=Ta(n,a);for(;i>Ta(n,a);)i-=Ta(n,a),{year:n,month:a}=ba(n,a+1);return{year:n,month:a,day:i}}function xo(e,t,r,n,a,i,o,s,l){
let c=zn(n,a,i,o,s,l);return Re(fr(e,t,r+c.deltaDays),c)}function zn(e,t,r,n,a,i){let o,s=e,l=t,c=r,u=n,d=a,f=i;({div:o,
mod:f}=Xa(f,3)),d+=o,f<0&&(d-=1,f+=1e3),{div:o,mod:d}=Xa(d,3),u+=o,d<0&&(u-=1,d+=1e3),c+=Math.trunc(u/1e3),u%=1e3,u<0&&(c-=
1,u+=1e3),l+=Math.trunc(c/60),c%=60,c<0&&(l-=1,c+=60),s+=Math.trunc(l/60),l%=60,l<0&&(s-=1,l+=60);let h=Math.trunc(s/24);
return s%=24,s<0&&(h-=1,s+=24),h+=0,s+=0,l+=0,c+=0,u+=0,d+=0,f+=0,{deltaDays:h,hour:s,minute:l,second:c,millisecond:u,microsecond:d,
nanosecond:f}}function Cm(e,t){let r=jt(e,0);if(Ol(r)===0)return e.days;let n=g(t,ae),a=kr(g(t,L),n,r,"constrain"),i=xa(
n.year,n.month-1,n.day),o=xa(a.year,a.month-1,a.day)-i;return e.days+o}function hr(e){return new(Rt("%Temporal.Duration%"))(
-g(e,Yt),-g(e,zt),-g(e,cr),-g(e,Kt),-g(e,Gt),-g(e,Jt),-g(e,Zt),-g(e,Xt),-g(e,Qt),-g(e,ur))}function er(e,t,r){return Math.
min(r,Math.max(t,e))}function Pg(e,t,r){let n=er(t,1,12);return{year:e,month:n,day:er(r,1,Ta(e,n))}}function St(e,t,r){if(e<
t||e>r)throw new RangeError(`value out of range: ${t} <= ${e} <= ${r}`)}function Sa(e,t,r){St(t,1,12),St(r,1,Ta(e,t))}function Ia(e){
Ea(Re(e,{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}))}function Cl(e,t,r,n,a,i){St(e,
0,23),St(t,0,59),St(r,0,59),St(n,0,999),St(a,0,999),St(i,0,999)}function Sd(e,t,r,n,a,i,o,s,l){Sa(e,t,r),Cl(n,a,i,o,s,l)}
function Ea(e){let t=$t(e);(_.default.lessThan(t,w1)||_.default.greaterThan(t,T1))&&an(t)}function qu(e){$t(e)}function an(e){
if(_.default.lessThan(e,wo)||_.default.greaterThan(e,ni))throw new RangeError("date/time value is outside of supported r\
ange")}function Ed({year:e,month:t}){St(e,vm,bm),e===vm?St(t,4,12):e===bm&&St(t,1,9)}function Nl(e,t,r,n,a,i,o,s,l,c){let u=0,
d=[e,t,r,n,a,i,o,s,l,c];for(let k=0;k<d.length;k++){let x=d[k];if(x===1/0||x===-1/0)throw new RangeError("infinite value\
s not allowed as duration fields");if(x!==0){let R=x<0?-1:1;if(u!==0&&R!==u)throw new RangeError("mixed-sign values not \
allowed as duration fields");u=R}}if(Math.abs(e)>=2**32||Math.abs(t)>=2**32||Math.abs(r)>=2**32)throw new RangeError("ye\
ars, months, and weeks must be < 2\xB3\xB2");let f=Xa(s,3),h=Xa(l,6),v=Xa(c,9),b=Xa(1e6*f.mod+1e3*h.mod+v.mod,9).div,T=86400*
n+3600*a+60*i+o+f.div+h.div+v.div+b;if(!Number.isSafeInteger(T))throw new RangeError("total of duration time units canno\
t exceed 9007199254740991.999999999 s")}function Za(e){return{date:{years:g(e,Yt),months:g(e,zt),weeks:g(e,cr),days:g(e,
Kt)},time:Fe.fromComponents(g(e,Gt),g(e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,ur))}}function tn(e){let t=Fe.fromComponents(g(e,
Gt),g(e,Jt),g(e,Zt),g(e,Xt),g(e,Qt),g(e,ur)).add24HourDays(g(e,Kt));return{date:{years:g(e,Yt),months:g(e,zt),weeks:g(e,
cr),days:0},time:t}}function Dg(e){let t=tn(e),r=Math.trunc(t.time.sec/86400);return Nl(t.date.years,t.date.months,t.date.
weeks,r,0,0,0,0,0,0),{...t.date,days:r}}function Nr(e,t){let r=e.time.sign(),n=e.time.abs().subsec,a=0,i=0,o=e.time.abs().
sec,s=0,l=0,c=0;switch(t){case"year":case"month":case"week":case"day":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=
1e3,o+=Math.trunc(i/1e3),i%=1e3,s=Math.trunc(o/60),o%=60,l=Math.trunc(s/60),s%=60,c=Math.trunc(l/24),l%=24;break;case"ho\
ur":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=1e3,o+=Math.trunc(i/1e3),i%=1e3,s=Math.trunc(o/60),o%=60,l=Math.trunc(
s/60),s%=60;break;case"minute":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=1e3,o+=Math.trunc(i/1e3),i%=1e3,s=Math.
trunc(o/60),o%=60;break;case"second":a=Math.trunc(n/1e3),n%=1e3,i=Math.trunc(a/1e3),a%=1e3,o+=Math.trunc(i/1e3),i%=1e3;break;case"\
millisecond":a=Math.trunc(n/1e3),n%=1e3,i=Au(o,3,Math.trunc(a/1e3)),a%=1e3,o=0;break;case"microsecond":a=Au(o,6,Math.trunc(
n/1e3)),n%=1e3,o=0;break;case"nanosecond":n=Au(o,9,n),o=0}return new(Rt("%Temporal.Duration%"))(e.date.years,e.date.months,
e.date.weeks,e.date.days+r*c,r*l,r*s,r*o,r*i,r*a,r*n)}function $n(e,t){return Ol(e),t.sign(),{date:e,time:t}}function xa(e,t,r){
return Td({isoDate:{year:e,month:t+1,day:r},time:{hour:0,minute:0,second:0,millisecond:0}})/Xn}function ti({year:e,month:t,
day:r}){if(Math.abs(xa(e,t-1,r))>1e8)throw new RangeError("date/time value is outside the supported range")}function xd(e,t){
let r=t.hour-e.hour,n=t.minute-e.minute,a=t.second-e.second,i=t.millisecond-e.millisecond,o=t.microsecond-e.microsecond,
s=t.nanosecond-e.nanosecond;return Fe.fromComponents(r,n,a,i,o,s)}function Ad(e,t,r,n,a){let i=Fe.fromEpochNsDiff(t,e);return i=
gl(i,r,n,a),$n({years:0,months:0,weeks:0,days:0},i)}function Mg(e,t,r,n){qu(e),qu(t);let a=xd(e.time,t.time),i=a.sign(),
o=on(e.isoDate,t.isoDate),s=t.isoDate;o===i&&(s=fr(s.year,s.month,s.day+i),a=a.add24HourDays(-i));let l=_n("day",n),c=Vo(
r,e.isoDate,s,l);return n!==l&&(a=a.add24HourDays(c.days),c.days=0),$n(c,a)}function jg(e,t,r,n,a){let i=_.default.subtract(
t,e);if(_.default.equal(i,wr))return{date:{years:0,months:0,weeks:0,days:0},time:Fe.ZERO};let o=_.default.lessThan(i,wr)?
-1:1,s=Dr(r,e),l=Dr(r,t),c,u=0,d=o===1?2:1,f=xd(s.time,l.time);for(f.sign()===-o&&u++;u<=d;u++){c=Re(fr(l.isoDate.year,l.
isoDate.month,l.isoDate.day-u*o),s.time);let v=Lt(r,c,"compatible");if(f=Fe.fromEpochNsDiff(t,v),f.sign()!==-o)break}let h=_n(
"day",a);return $n(Vo(n,s.isoDate,c.isoDate,h),f)}function Lg(e,t,r,n,a,i,o,s,l){let c,u,d,f,h=t;switch(s){case"year":{let le=Gn(
h.date.years,o,"trunc");c=le,u=le+o*e,d={years:c,months:0,weeks:0,days:0},f={...d,years:u};break}case"month":{let le=Gn(
h.date.months,o,"trunc");c=le,u=le+o*e,d=jt(h.date,0,0,c),f=jt(h.date,0,0,u);break}case"week":{let le=jt(h.date,0,0),We=kr(
i,n.isoDate,le,"constrain"),me=Vo(i,We,fr(We.year,We.month,We.day+h.date.days),"week"),ze=Gn(h.date.weeks+me.weeks,o,"tr\
unc");c=ze,u=ze+o*e,d=jt(h.date,0,c),f=jt(h.date,0,u);break}case"day":{let le=Gn(h.date.days,o,"trunc");c=le,u=le+o*e,d=
jt(h.date,c),f=jt(h.date,u);break}}let v=kr(i,n.isoDate,d,"constrain"),b=kr(i,n.isoDate,f,"constrain"),T,k,x=Re(v,n.time),
R=Re(b,n.time);a?(T=Lt(a,x,"compatible"),k=Lt(a,R,"compatible")):(T=$t(x),k=$t(R));let N=Fe.fromEpochNsDiff(r,T),I=Fe.fromEpochNsDiff(
k,T),P=El(l,e<0?"negative":"positive"),q=N.add(N).abs().subtract(I.abs()).sign(),J=Math.abs(c)/o%2==0,B=N.isZero()?Math.
abs(c):N.cmp(I)?xl(Math.abs(c),Math.abs(u),q,J,P):Math.abs(u),he=new Fe(_.default.add(_.default.multiply(I.totalNs,_.default.
BigInt(c)),_.default.multiply(N.totalNs,_.default.BigInt(o*e)))).fdiv(I.totalNs),re=B===Math.abs(u);return h={date:re?f:
d,time:Fe.ZERO},{nudgeResult:{duration:h,nudgedEpochNs:re?k:T,didExpandCalendarUnit:re},total:he}}function Pl(e,t,r,n,a,i,o,s,l){
let c=e,u=Qr(s)||n&&s==="day",d=Ng(c)<0?-1:1,f;return u?{nudgeResult:f}=Lg(d,c,t,r,n,a,o,s,l):f=n?function(h,v,b,T,k,x,R,N){
let I=v,P=kr(k,b.isoDate,I.date,"constrain"),q=Re(P,b.time),J=Re(fr(P.year,P.month,P.day+h),b.time),B=Lt(T,q,"compatible"),
he=Lt(T,J,"compatible"),re=Fe.fromEpochNsDiff(he,B);if(re.sign()!==h)throw new RangeError("time zone returned inconsiste\
nt Instants");let le=_.default.BigInt(ii[R]*x),We=I.time.round(le,N),me=We.subtract(re),ze=me.sign()!==-h,mt,Ke;return ze?
(mt=h,We=me.round(le,N),Ke=We.addToEpochNs(he)):(mt=0,Ke=We.addToEpochNs(B)),{duration:$n(jt(I.date,I.date.days+mt),We),
nudgedEpochNs:Ke,didExpandCalendarUnit:ze}}(d,c,r,n,a,o,s,l):function(h,v,b,T,k,x){let R=h,N=R.time.add24HourDays(R.date.
days),I=N.round(_.default.BigInt(T*ii[k]),x),P=I.subtract(N),{quotient:q}=N.divmod(cl),{quotient:J}=I.divmod(cl),B=Math.
sign(J-q)===N.sign(),he=P.addToEpochNs(v),re=0,le=I;return En(b)==="date"&&(re=J,le=I.add(Fe.fromComponents(24*-J,0,0,0,
0,0))),{duration:{date:jt(R.date,re),time:le},nudgedEpochNs:he,didExpandCalendarUnit:B}}(c,t,i,o,s,l),c=f.duration,f.didExpandCalendarUnit&&
s!=="week"&&(c=function(h,v,b,T,k,x,R,N){let I=v;if(N===R)return I;let P=mo.indexOf(R);for(let q=mo.indexOf(N)-1;q>=P;q--){
let J=mo[q];if(J==="week"&&R!=="week")continue;let B;switch(J){case"year":B={years:I.date.years+h,months:0,weeks:0,days:0};
break;case"month":{let le=I.date.months+h;B=jt(I.date,0,0,le);break}case"week":{let le=I.date.weeks+h;B=jt(I.date,0,le);
break}}let he=Re(kr(x,T.isoDate,B,"constrain"),T.time),re;if(re=k?Lt(k,he,"compatible"):$t(he),sl(b,re)===-h)break;I={date:B,
time:Fe.ZERO}}return I}(d,c,f.nudgedEpochNs,r,n,a,i,_n(s,"day"))),c}function Nm(e,t,r,n,a,i){return Qr(i)||n&&i==="day"?
Lg(Ng(e)<0?-1:1,e,t,r,n,a,1,i,"trunc").total:vo(e.time.add24HourDays(e.date.days),i)}function Ug(e,t,r,n,a,i,o){if(si(e,
t)==0)return{date:{years:0,months:0,weeks:0,days:0},time:Fe.ZERO};Ea(e),Ea(t);let s=Mg(e,t,r,n);return i==="nanosecond"&&
a===1?s:Pl(s,$t(t),e,null,r,n,a,i,o)}function Fg(e,t,r,n,a,i,o,s){if(En(a)==="time")return Ad(e,t,i,o,s);let l=jg(e,t,r,
n,a);return o==="nanosecond"&&i===1?l:Pl(l,t,Dr(r,e),r,n,a,i,o,s)}function fi(e,t,r,n,a,i){let o=ai.reduce((h,v)=>{let b=v[0],
T=v[1],k=v[2];return r!=="datetime"&&k!==r||n.includes(T)||h.push(T,b),h},[]),s=pr(t,"largestUnit",r,"auto");if(n.includes(
s))throw new RangeError(`largestUnit must be one of ${o.join(", ")}, not ${s}`);let l=ui(t),c=Kr(t,"trunc");e==="since"&&
(c=function(h){switch(h){case"ceil":return"floor";case"floor":return"ceil";case"halfCeil":return"halfFloor";case"halfFlo\
or":return"halfCeil";default:return h}}(c));let u=pr(t,"smallestUnit",r,a);if(n.includes(u))throw new RangeError(`smalle\
stUnit must be one of ${o.join(", ")}, not ${u}`);let d=_n(i,u);if(s==="auto"&&(s=d),_n(s,u)!==s)throw new RangeError(`l\
argestUnit ${s} cannot be smaller than smallestUnit ${u}`);let f={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,
nanosecond:1e3}[u];return f!==void 0&&di(l,f,!1),{largestUnit:s,roundingIncrement:l,roundingMode:c,smallestUnit:u}}function Pm(e,t,r,n){
let a=lo(r),i=fi(e,G(n),"time",[],"nanosecond","second"),o=Nr(Ad(g(t,ne),g(a,ne),i.roundingIncrement,i.smallestUnit,i.roundingMode),
i.largestUnit);return e==="since"&&(o=hr(o)),o}function Dm(e,t,r,n){let a=oo(r),i=g(t,L),o=g(a,L);if(!nn(i,o))throw new RangeError(
`cannot compute difference between dates of ${i} and ${o} calendars`);let s=fi(e,G(n),"date",[],"day","day"),l=Rt("%Temp\
oral.Duration%"),c=g(t,ae),u=g(a,ae);if(on(c,u)===0)return new l;let d={date:Vo(i,c,u,s.largestUnit),time:Fe.ZERO};if(s.
smallestUnit!=="day"||s.roundingIncrement!==1){let h=Re(c,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0});d=Pl(d,$t(Re(u,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),h,null,i,
s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode)}let f=Nr(d,"day");return e==="since"&&(f=hr(f)),f}function Mm(e,t,r,n){
let a=so(r),i=g(t,L),o=g(a,L);if(!nn(i,o))throw new RangeError(`cannot compute difference between dates of ${i} and ${o}\
 calendars`);let s=fi(e,G(n),"datetime",[],"nanosecond","day"),l=Rt("%Temporal.Duration%"),c=g(t,Ge),u=g(a,Ge);if(si(c,u)===
0)return new l;let d=Nr(Ug(c,u,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode),s.largestUnit);return e===
"since"&&(d=hr(d)),d}function jm(e,t,r,n){let a=Kn(r),i=fi(e,G(n),"time",[],"nanosecond","hour"),o=xd(g(t,nt),g(a,nt));o=
gl(o,i.roundingIncrement,i.smallestUnit,i.roundingMode);let s=Nr($n({years:0,months:0,weeks:0,days:0},o),i.largestUnit);
return e==="since"&&(s=hr(s)),s}function Lm(e,t,r,n){let a=co(r),i=g(t,L),o=g(a,L);if(!nn(i,o))throw new RangeError(`can\
not compute difference between months of ${i} and ${o} calendars`);let s=fi(e,G(n),"date",["week","day"],"month","year"),
l=Rt("%Temporal.Duration%");if(on(g(t,ae),g(a,ae))==0)return new l;let c=nr(i,g(t,ae),"year-month");c.day=1;let u=Qn(i,c,
"constrain"),d=nr(i,g(a,ae),"year-month");d.day=1;let f=Qn(i,d,"constrain"),h={date:jt(Vo(i,u,f,s.largestUnit),0,0),time:Fe.
ZERO};if(s.smallestUnit!=="month"||s.roundingIncrement!==1){let b=Re(u,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,
microsecond:0,nanosecond:0});h=Pl(h,$t(Re(f,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0})),
b,null,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode)}let v=Nr(h,"day");return e==="since"&&(v=hr(v)),
v}function Um(e,t,r,n){let a=uo(r),i=g(t,L),o=g(a,L);if(!nn(i,o))throw new RangeError(`cannot compute difference between\
 dates of ${i} and ${o} calendars`);let s=fi(e,G(n),"datetime",[],"nanosecond","hour"),l=g(t,ne),c=g(a,ne),u=Rt("%Tempor\
al.Duration%"),d;if(En(s.largestUnit)!=="date")d=Nr(Ad(l,c,s.roundingIncrement,s.smallestUnit,s.roundingMode),s.largestUnit);else{
let f=g(t,Oe);if(!_g(f,g(a,Oe)))throw new RangeError("When calculating difference between time zones, largestUnit must b\
e 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");if(_.default.
equal(l,c))return new u;d=Nr(Fg(l,c,f,i,s.largestUnit,s.roundingIncrement,s.smallestUnit,s.roundingMode),"hour")}return e===
"since"&&(d=hr(d)),d}function oi({hour:e,minute:t,second:r,millisecond:n,microsecond:a,nanosecond:i},o){let s=r,l=i;return s+=
o.sec,l+=o.subsec,zn(e,t,s,n,a,l)}function Vu(e,t){let r=t.addToEpochNs(e);return an(r),r}function po(e,t,r,n,a="constra\
in"){if(Ol(n.date)===0)return Vu(e,n.time);let i=Dr(t,e);return Vu(Lt(t,Re(kr(r,i.isoDate,n.date,a),i.time),"compatible"),
n.time)}function Fm(e,t,r){let n=Pr(r);e==="subtract"&&(n=hr(n));let a=_n(Sn(t),Sn(n));if(Qr(a))throw new RangeError("Fo\
r years, months, or weeks arithmetic, use date arithmetic relative to a starting point");let i=tn(t),o=tn(n);return Nr($n(
{years:0,months:0,weeks:0,days:0},i.time.add(o.time)),a)}function Bm(e,t,r){let n=Pr(r);e==="subtract"&&(n=hr(n));let a=Sn(
n);if(En(a)==="date")throw new RangeError(`Duration field ${a} not supported by Temporal.Instant. Try Temporal.ZonedDate\
Time instead.`);let i=tn(n);return Yr(Vu(g(t,ne),i.time))}function Wm(e,t,r,n){let a=g(t,L),i=Pr(r);e==="subtract"&&(i=hr(
i));let o=Dg(i),s=$e(G(n));return tr(kr(a,g(t,ae),o,s),a)}function Hm(e,t,r,n){let a=Pr(r);e==="subtract"&&(a=hr(a));let i=$e(
G(n)),o=g(t,L),s=tn(a),l=g(t,Ge),c=oi(l.time,s.time),u=jt(s.date,c.deltaDays);return Nl(u.years,u.months,u.weeks,u.days,
0,0,0,0,0,0),Cr(Re(kr(o,l.isoDate,u,i),c),o)}function qm(e,t,r){let n=Pr(r);e==="subtract"&&(n=hr(n));let a=tn(n),{hour:i,
minute:o,second:s,millisecond:l,microsecond:c,nanosecond:u}=oi(g(t,nt),a.time);return xn(Rl(i,o,s,l,c,u,"reject"))}function Vm(e,t,r,n){
let a=Pr(r);e==="subtract"&&(a=hr(a));let i=$e(G(n)),o=ml(a),s=g(t,L),l=nr(s,g(t,ae),"year-month");l.day=1;let c=Qn(s,l,
"constrain");if(o<0){let d=kr(s,c,{months:1},"constrain");c=fr(d.year,d.month,d.day-1)}let u=Dg(a);return Ia(c),ei(ko(s,
nr(s,kr(s,c,u,i),"year-month"),i),s)}function Ym(e,t,r,n){let a=Pr(r);e==="subtract"&&(a=hr(a));let i=$e(G(n)),o=g(t,Oe),
s=g(t,L),l=Za(a);return Mt(po(g(t,ne),o,s,l,i),o,s)}function Gn(e,t,r){let n=Math.trunc(e/t),a=e%t,i=e<0?"negative":"pos\
itive",o=Math.abs(n),s=o+1,l=dr(Math.abs(2*a)-t),c=o%2==0,u=El(r,i),d=a===0?o:xl(o,s,l,c,u);return t*(i==="positive"?d:-d)}
function Yu(e,t,r,n){let a=ii[r]*t;return function(i,o,s){let l=kn(i),c=kn(o),u=_.default.divide(l,c),d=_.default.remainder(
l,c),f=El(s,"positive"),h,v;_.default.lessThan(l,wr)?(h=_.default.subtract(u,bo),v=u):(h=u,v=_.default.add(u,bo));let b=sl(
va(_.default.multiply(d,yd)),c)*(_.default.lessThan(l,wr)?-1:1)+0,T=_.default.equal(d,wr)?u:xl(h,v,b,Jm(h),f);return _.default.
multiply(T,c)}(e,_.default.BigInt(a),n)}function zu(e,t,r,n){qu(e);let{year:a,month:i,day:o}=e.isoDate,s=Ku(e.time,t,r,n);
return Re(fr(a,i,o+s.deltaDays),s)}function Ku({hour:e,minute:t,second:r,millisecond:n,microsecond:a,nanosecond:i},o,s,l){
let c;switch(s){case"day":case"hour":c=1e3*(1e3*(1e3*(60*(60*e+t)+r)+n)+a)+i;break;case"minute":c=1e3*(1e3*(1e3*(60*t+r)+
n)+a)+i;break;case"second":c=1e3*(1e3*(1e3*r+n)+a)+i;break;case"millisecond":c=1e3*(1e3*n+a)+i;break;case"microsecond":c=
1e3*a+i;break;case"nanosecond":c=i}let u=ii[s],d=Gn(c,u*o,l)/u;switch(s){case"day":return{deltaDays:d,hour:0,minute:0,second:0,
millisecond:0,microsecond:0,nanosecond:0};case"hour":return zn(d,0,0,0,0,0);case"minute":return zn(e,d,0,0,0,0);case"sec\
ond":return zn(e,t,d,0,0,0);case"millisecond":return zn(e,t,r,d,0,0);case"microsecond":return zn(e,t,r,n,d,0);case"nanos\
econd":return zn(e,t,r,n,a,d);default:throw new Error(`Invalid unit ${s}`)}}function gl(e,t,r,n){let a=ii[r];return e.round(
_.default.BigInt(a*t),n)}function vo(e,t){let r=ii[t];return e.fdiv(_.default.BigInt(r))}function on(e,t){return e.year!==
t.year?dr(e.year-t.year):e.month!==t.month?dr(e.month-t.month):e.day!==t.day?dr(e.day-t.day):0}function Gu(e,t){return e.
hour!==t.hour?dr(e.hour-t.hour):e.minute!==t.minute?dr(e.minute-t.minute):e.second!==t.second?dr(e.second-t.second):e.millisecond!==
t.millisecond?dr(e.millisecond-t.millisecond):e.microsecond!==t.microsecond?dr(e.microsecond-t.microsecond):e.nanosecond!==
t.nanosecond?dr(e.nanosecond-t.nanosecond):0}function si(e,t){let r=on(e.isoDate,t.isoDate);return r!==0?r:Gu(e.time,t.time)}
function Bg(e){let t=yl(e);return globalThis.BigInt!==void 0?globalThis.BigInt(t.toString(10)):t}function Mr(e,t){let r=kn(
e),{quotient:n,remainder:a}=ao(r,jo),i=_.default.toNumber(n);return t==="floor"&&_.default.toNumber(a)<0&&(i-=1),t==="ce\
il"&&_.default.toNumber(a)>0&&(i+=1),i}function zr(e){if(!Number.isInteger(e))throw new RangeError("epoch milliseconds m\
ust be an integer");return _.default.multiply(_.default.BigInt(e),jo)}function yl(e){let t=e;if(typeof e=="object"){let r=e[Symbol.
toPrimitive];r&&typeof r=="function"&&(t=r.call(e,"number"))}if(typeof t=="number")throw new TypeError("cannot convert n\
umber to bigint");return typeof t=="bigint"?_.default.BigInt(t.toString(10)):_.default.BigInt(t)}var Ju=(()=>{let e=_.default.
BigInt(Date.now()%1e6);return()=>{let t=Date.now(),r=_.default.BigInt(t),n=_.default.add(zr(t),e);return e=_.default.remainder(
r,jo),_.default.greaterThan(n,ni)?ni:_.default.lessThan(n,wo)?wo:n}})();function ro(){return new Intl.DateTimeFormat().resolvedOptions().
timeZone}function dr(e){return e<0?-1:e>0?1:e}function G(e){if(e===void 0)return Object.create(null);if(at(e)&&e!==null)
return e;throw new TypeError("Options parameter must be an object, not "+(e===null?"null":typeof e))}function Aa(e,t){let r=Object.
create(null);return r[e]=t,r}function Rn(e,t,r,n){let a=e[t];if(a!==void 0){if(a=_l(a),!r.includes(a))throw new RangeError(
`${t} must be one of ${r.join(", ")}, not ${a}`);return a}if(n===On)throw new RangeError(`${t} option is required`);return n}
function ir(e){let t=Ao(e);if(!S1.includes(Ao(t)))throw new RangeError(`invalid calendar identifier ${t}`);switch(t){case"\
ethiopic-amete-alem":return"ethioaa";case"islamicc":return"islamic-civil"}return t}function Ao(e){let t="";for(let r=0;r<
e.length;r++){let n=e.charCodeAt(r);t+=n>=65&&n<=90?String.fromCharCode(n+32):String.fromCharCode(n)}return t}function ra(e){
throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${e==="PlainMon\
thDay"?"Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))":`Temporal.${e}.compare(obj1, obj2)`}\
, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use pr\
operties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), n\
ot str + obj. In React, coerce to a string before rendering a Temporal object.`)}var I1=new RegExp(`^${ug.source}$`),O1=new RegExp(
`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);function Wg(e,t,r,n=e(
t),a=e(r)){let i=t,o=r,s=n,l=a;for(;o-i>1;){let c=Math.trunc((i+o)/2),u=e(c);u===s?(i=c,s=u):u===l&&(o=c,l=u)}return o}function Hg(e){
return[...e]}function qg(e,t){if(e!=="gregory"&&e!=="iso8601")return;let r=Go[e],n=t.year,{dayOfWeek:a,dayOfYear:i,daysInYear:o}=r.
isoToDate(t,{dayOfWeek:!0,dayOfYear:!0,daysInYear:!0}),s=r.getFirstDayOfWeek(),l=r.getMinimalDaysInFirstWeek(),c=(a+7-s)%
7,u=(a-i+7001-s)%7,d=Math.floor((i-1+u)/7);if(7-u>=l&&++d,d==0)d=function(f,h,v,b){let T=(b-f-v+1)%7;T<0&&(T+=7);let k=Math.
floor((v+T-1)/7);return 7-T>=h&&++k,k}(s,l,i+r.isoToDate(r.dateAdd(t,{years:-1},"constrain"),{daysInYear:!0}).daysInYear,
a),n--;else if(i>=o-5){let f=(c+o-i)%7;f<0&&(f+=7),6-f>=l&&i+7-c>o&&(d=1,n++)}return{week:d,year:n}}function zm(e,t,r,n,a){
if(t!==a.year){if(e*(t-a.year)>0)return!0}else if(r!==a.month){if(e*(r-a.month)>0)return!0}else if(n!==a.day&&e*(n-a.day)>
0)return!0;return!1}var Go={};function _a(e){if(!e.startsWith("M"))throw new RangeError(`Invalid month code: ${e}.  Mont\
h codes must start with M.`);let t=+e.slice(1);if(Number.isNaN(t))throw new RangeError(`Invalid month code: ${e}`);return t}
function rn(e,t=!1){return`M${`${e}`.padStart(2,"0")}${t?"L":""}`}function _d(e,t=void 0,r=12){let{month:n,monthCode:a}=e;
if(a===void 0){if(n===void 0)throw new TypeError("Either month or monthCode are required");t==="reject"&&St(n,1,r),t==="\
constrain"&&(n=er(n,1,r)),a=rn(n)}else{let i=_a(a);if(a!==rn(i))throw new RangeError(`Invalid month code: ${a}`);if(n!==
void 0&&n!==i)throw new RangeError(`monthCode ${a} and month ${n} must match if both are present`);if(n=i,n<1||n>r)throw new RangeError(
`Invalid monthCode: ${a}`)}return{...e,month:n,monthCode:a}}Go.iso8601={resolveFields(e,t){if((t==="date"||t==="year-mon\
th")&&e.year===void 0)throw new TypeError("year is required");if((t==="date"||t==="month-day")&&e.day===void 0)throw new TypeError(
"day is required");Object.assign(e,_d(e))},dateToISO:(e,t)=>go(e.year,e.month,e.day,t),monthDayToISOReferenceDate(e,t){let{
month:r,day:n}=go(e.year??1972,e.month,e.day,t);return{month:r,day:n,year:1972}},extraFields:()=>[],fieldKeysToIgnore(e){
let t=new Set;for(let r=0;r<e.length;r++){let n=e[r];t.add(n),n==="month"?t.add("monthCode"):n==="monthCode"&&t.add("mon\
th")}return Hg(t)},dateAdd(e,{years:t=0,months:r=0,weeks:n=0,days:a=0},i){let{year:o,month:s,day:l}=e;return o+=t,s+=r,{
year:o,month:s}=ba(o,s),{year:o,month:s,day:l}=go(o,s,l,i),l+=a+7*n,fr(o,s,l)},dateUntil(e,t,r){let n=-on(e,t);if(n===0)
return{years:0,months:0,weeks:0,days:0};let a,i=0,o=0;if(r==="year"||r==="month"){let u=t.year-e.year;for(u!==0&&(u-=n);!zm(
n,e.year+u,e.month,e.day,t);)i=u,u+=n;let d=n;for(a=ba(e.year+i,e.month+d);!zm(n,a.year,a.month,e.day,t);)o=d,d+=n,a=ba(
a.year,a.month+n);r==="month"&&(o+=12*i,i=0)}a=ba(e.year+i,e.month+o);let s=Pg(a.year,a.month,e.day),l=0,c=xa(t.year,t.month-
1,t.day)-xa(s.year,s.month-1,s.day);return r==="week"&&(l=Math.trunc(c/7),c%=7),{years:i,months:o,weeks:l,days:c}},isoToDate({
year:e,month:t,day:r},n){let a={era:void 0,eraYear:void 0,year:e,month:t,day:r,daysInWeek:7,monthsInYear:12};if(n.monthCode&&
(a.monthCode=rn(t)),n.dayOfWeek){let i=t+(t<3?10:-2),o=e-(t<3?1:0),s=Math.floor(o/100),l=o-100*s,c=(r+Math.floor(2.6*i-.2)+
(l+Math.floor(l/4))+(Math.floor(s/4)-2*s))%7;a.dayOfWeek=c+(c<=0?7:0)}if(n.dayOfYear){let i=r;for(let o=t-1;o>0;o--)i+=Ta(
e,o);a.dayOfYear=i}return n.weekOfYear&&(a.weekOfYear=qg("iso8601",{year:e,month:t,day:r})),n.daysInMonth&&(a.daysInMonth=
Ta(e,t)),(n.daysInYear||n.inLeapYear)&&(a.inLeapYear=hl(e),a.daysInYear=a.inLeapYear?366:365),a},getFirstDayOfWeek:()=>1,
getMinimalDaysInFirstWeek:()=>4};var vr=class e{constructor(t){if(this.map=new Map,this.calls=0,this.hits=0,this.misses=
0,t!==void 0){let r=0;for(let n of t.map.entries()){if(++r>e.MAX_CACHE_ENTRIES)break;this.map.set(...n)}}}get(t){let r=this.
map.get(t);return r&&(this.hits++,this.report()),this.calls++,r}set(t,r){this.map.set(t,r),this.misses++,this.report()}report(){}setObject(t){
if(e.objectMap.get(t))throw new RangeError("object already cached");e.objectMap.set(t,this),this.report()}static getCacheForObject(t){
let r=e.objectMap.get(t);return r||(r=new e,e.objectMap.set(t,r)),r}};function Vg({isoYear:e,isoMonth:t,isoDay:r}){return`${Ko(
e)}-${Sr(t)}-${Sr(r)}T00:00Z`}function Ru(e,t){return{years:e.year-t.year,months:e.month-t.month,days:e.day-t.day}}vr.objectMap=
new WeakMap,vr.MAX_CACHE_ENTRIES=1e3;var Cn=class{constructor(){this.eras=[],this.hasEra=!1,this.erasBeginMidYear=!1}getFormatter(){
return this.formatter===void 0&&(this.formatter=new Intl.DateTimeFormat(`en-US-u-ca-${this.id}`,{day:"numeric",month:"nu\
meric",year:"numeric",era:"short",timeZone:"UTC"})),this.formatter}getCalendarParts(t){let r=this.getFormatter(),n=new Date(
t);if(t==="-271821-04-19T00:00Z"){let a=r.resolvedOptions();r=new Intl.DateTimeFormat(a.locale,{...a,timeZone:"Etc/GMT+1"}),
n=new Date("-271821-04-20T00:00Z")}try{return r.formatToParts(n)}catch{throw new RangeError(`Invalid ISO date: ${t}`)}}isoToCalendarDate(t,r){
let{year:n,month:a,day:i}=t,o=JSON.stringify({func:"isoToCalendarDate",isoYear:n,isoMonth:a,isoDay:i,id:this.id}),s=r.get(
o);if(s)return s;let l=Vg({isoYear:n,isoMonth:a,isoDay:i}),c=this.getCalendarParts(l),u={};for(let f=0;f<c.length;f++){let{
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
monthsInYear(i,r),{month:s,monthCode:l}=i;return{month:s,monthCode:l}=_d(i,n,o),{...i,month:s,monthCode:l}}regulateMonthDayNaive(t,r,n){
let a=this.monthsInYear(t,n),{month:i,day:o}=t;return r==="reject"?(St(i,1,a),St(o,1,this.maximumMonthLength(t))):(i=er(
i,1,a),o=er(o,1,this.maximumMonthLength({...t,month:i}))),{...t,month:i,day:o}}calendarToIsoDate(t,r="constrain",n){let a=t,
i=this.adjustCalendarDate(t,n,r,!1);i=this.regulateMonthDayNaive(i,r,n);let{year:o,month:s,day:l}=i,c=JSON.stringify({func:"\
calendarToIsoDate",year:o,month:s,day:l,overflow:r,id:this.id}),u,d=n.get(c);if(d||a.year!==void 0&&a.month!==void 0&&a.
day!==void 0&&(a.year!==i.year||a.month!==i.month||a.day!==i.day)&&(u=JSON.stringify({func:"calendarToIsoDate",year:a.year,
month:a.month,day:a.day,overflow:r,id:this.id}),d=n.get(u),d))return d;let f=this.estimateIsoDate({year:o,month:s,day:l}),
h=x=>{let R=this.addDaysIso(f,x);if(i.day>this.minimumMonthLength(i)){let N=this.isoToCalendarDate(R,n);for(;N.month!==s||
N.year!==o;){if(r==="reject")throw new RangeError(`day ${l} does not exist in month ${s} of year ${o}`);R=this.addDaysIso(
R,-1),N=this.isoToCalendarDate(R,n)}}return R},v=0,b=this.isoToCalendarDate(f,n),T=Ru(i,b);if(T.years!==0||T.months!==0||
T.days!==0){let x=365*T.years+30*T.months+T.days;f=this.addDaysIso(f,x),b=this.isoToCalendarDate(f,n),T=Ru(i,b),T.years===
0&&T.months===0?f=h(T.days):v=this.compareCalendarDates(i,b)}let k=8;for(;v;){f=this.addDaysIso(f,v*k);let x=b;b=this.isoToCalendarDate(
f,n);let R=v;if(v=this.compareCalendarDates(i,b),v){if(T=Ru(i,b),T.years===0&&T.months===0)f=h(T.days),v=0;else if(R&&v!==
R)if(k>1)k/=2;else{if(r==="reject")throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({...a})}`);
this.compareCalendarDates(b,x)>0&&(f=this.addDaysIso(f,-1)),v=0}}}if(n.set(c,f),u&&n.set(u,f),i.year===void 0||i.month===
void 0||i.day===void 0||i.monthCode===void 0||this.hasEra&&(i.era===void 0||i.eraYear===void 0))throw new RangeError("Un\
expected missing property");return f}compareCalendarDates(t,r){return t.year!==r.year?dr(t.year-r.year):t.month!==r.month?
dr(t.month-r.month):t.day!==r.day?dr(t.day-r.day):0}regulateDate(t,r="constrain",n){let a=this.calendarToIsoDate(t,r,n);
return this.isoToCalendarDate(a,n)}addDaysIso(t,r){return fr(t.year,t.month,t.day+r)}addDaysCalendar(t,r,n){let a=this.calendarToIsoDate(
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
T=this.isoToCalendarDate(b,n),k=T.monthCode>h||T.monthCode===h&&T.day>=v?T.year:T.year-1;for(let x=0;x<20;x++){let R=this.
adjustCalendarDate({day:v,monthCode:h,year:k-x},n),N=this.calendarToIsoDate(R,"constrain",n),I=this.isoToCalendarDate(N,
n);if({year:a,month:i,day:o}=N,I.monthCode===h&&I.day===v)return{month:i,day:o,year:a};if(r==="constrain"){let P=this.maxLengthOfMonthCodeInAnyYear(
I.monthCode);if(I.monthCode===h&&I.day===P&&v>P)return{month:i,day:o,year:a};(s===void 0||I.monthCode===s.monthCode&&I.day>
s.day)&&(s=I,l=N)}}if(r==="constrain"&&l!==void 0)return l;throw new RangeError(`No recent ${this.id} year with monthCod\
e ${h} and day ${v}`)}getFirstDayOfWeek(){}getMinimalDaysInFirstWeek(){}},Zu=class extends Cn{constructor(){super(...arguments),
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
let{year:r}=t;return{year:r-3760,month:1,day:1}}getMonthCode(t,r){return this.inLeapYear({year:t})?r===6?rn(5,!0):rn(r<6?
r:r-1):rn(r)}adjustCalendarDate(t,r,n="constrain",a=!1){let{year:i,month:o,monthCode:s,day:l,monthExtra:c}=t;if(i===void 0)
throw new TypeError("Missing property: year");if(a){if(c){let u=this.months[c];if(!u)throw new RangeError(`Unrecognized \
month from formatToParts: ${c}`);o=this.inLeapYear({year:i})?u.leap:u.regular}return s=this.getMonthCode(i,o),{year:i,month:o,
day:l,monthCode:s}}if(this.validateCalendarDate(t),o===void 0)if(s.endsWith("L")){if(s!=="M05L")throw new RangeError(`He\
brew leap month must have monthCode M05L, not ${s}`);if(o=6,!this.inLeapYear({year:i})){if(n==="reject")throw new RangeError(
`Hebrew monthCode M05L is invalid in year ${i} which is not a leap year`);o=6,s="M06"}}else{o=_a(s),this.inLeapYear({year:i})&&
o>=6&&o++;let u=this.monthsInYear({year:i});if(o<1||o>u)throw new RangeError(`Invalid monthCode: ${s}`)}else if(n==="rej\
ect"?(St(o,1,this.monthsInYear({year:i})),St(l,1,this.maximumMonthLength({year:i,month:o}))):(o=er(o,1,this.monthsInYear(
{year:i})),l=er(l,1,this.maximumMonthLength({year:i,month:o}))),s===void 0)s=this.getMonthCode(i,o);else if(this.getMonthCode(
i,o)!==s)throw new RangeError(`monthCode ${s} doesn't correspond to month ${o} in Hebrew year ${i}`);return{...t,day:l,month:o,
monthCode:s,year:i}}},ea=class extends Cn{constructor(){super(...arguments),this.calendarType="lunar",this.DAYS_PER_ISLAMIC_YEAR=
354+11/30,this.DAYS_PER_ISO_YEAR=365.2425}inLeapYear(t,r){let n={year:t.year,month:1,monthCode:"M01",day:1},a={year:t.year+
1,month:1,monthCode:"M01",day:1};return this.calendarDaysUntil(n,a,r)===355}monthsInYear(){return 12}minimumMonthLength(){
return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(){return 30}estimateIsoDate(t){let{year:r}=this.adjustCalendarDate(
t);return{year:Math.floor(r*this.DAYS_PER_ISLAMIC_YEAR/this.DAYS_PER_ISO_YEAR)+622,month:1,day:1}}},Xu=class extends ea{constructor(){
super(...arguments),this.id="islamic"}},Qu=class extends ea{constructor(){super(...arguments),this.id="islamic-umalqura"}},
ed=class extends ea{constructor(){super(...arguments),this.id="islamic-tbla"}},td=class extends ea{constructor(){super(...arguments),
this.id="islamic-civil"}},rd=class extends ea{constructor(){super(...arguments),this.id="islamic-rgsa"}},nd=class extends ea{constructor(){
super(...arguments),this.id="islamicc"}},ad=class extends Cn{constructor(){super(...arguments),this.id="persian",this.calendarType=
"solar"}inLeapYear(t,r){return this.daysInMonth({year:t.year,month:12,day:1},r)===30}monthsInYear(){return 12}minimumMonthLength(t){
let{month:r}=t;return r===12?29:r<=6?31:30}maximumMonthLength(t){let{month:r}=t;return r===12?30:r<=6?31:30}maxLengthOfMonthCodeInAnyYear(t){
return _a(t)<=6?31:30}estimateIsoDate(t){let{year:r}=this.adjustCalendarDate(t);return{year:r+621,month:1,day:1}}},id=class extends Cn{constructor(){
super(...arguments),this.id="indian",this.calendarType="solar",this.months={1:{length:30,month:3,day:22,leap:{length:31,
month:3,day:21}},2:{length:31,month:4,day:21},3:{length:31,month:5,day:22},4:{length:31,month:6,day:22},5:{length:31,month:7,
day:23},6:{length:31,month:8,day:23},7:{length:30,month:9,day:23},8:{length:30,month:10,day:23},9:{length:30,month:11,day:22},
10:{length:30,month:12,day:22},11:{length:30,month:1,nextYear:!0,day:21},12:{length:30,month:2,nextYear:!0,day:20}},this.
vulnerableToBceBug=new Date("0000-01-01T00:00Z").toLocaleDateString("en-US-u-ca-indian",{timeZone:"UTC"})!=="10/11/-79 S\
aka"}inLeapYear(t){return $d(t.year+78)}monthsInYear(){return 12}minimumMonthLength(t){return this.getMonthInfo(t).length}maximumMonthLength(t){
return this.getMonthInfo(t).length}maxLengthOfMonthCodeInAnyYear(t){let r=_a(t),n=this.months[r];return n=n.leap??n,n.length}getMonthInfo(t){
let{month:r}=t,n=this.months[r];if(n===void 0)throw new RangeError(`Invalid month: ${r}`);return this.inLeapYear(t)&&n.leap&&
(n=n.leap),n}estimateIsoDate(t){let r=this.adjustCalendarDate(t),n=this.getMonthInfo(r);return fr(r.year+78+(n.nextYear?
1:0),n.month,n.day+r.day-1)}checkIcuBugs(t){if(this.vulnerableToBceBug&&t.year<1)throw new RangeError(`calendar '${this.
id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`)}};function $d(e){
return e%4==0&&(e%100!=0||e%400==0)}var vl=class extends Cn{constructor(t,r){super(),this.calendarType="solar",this.id=t,
this.isoEpoch=r}inLeapYear(t){let{year:r}=this.estimateIsoDate({month:1,day:1,year:t.year});return $d(r)}monthsInYear(){
return 12}minimumMonthLength(t){let{month:r}=t;return r===2?this.inLeapYear(t)?29:28:[4,6,9,11].indexOf(r)>=0?30:31}maximumMonthLength(t){
return this.minimumMonthLength(t)}maxLengthOfMonthCodeInAnyYear(t){return[31,29,31,30,31,30,31,31,30,31,30,31][_a(t)-1]}estimateIsoDate(t){
let r=this.adjustCalendarDate(t);return go(r.year+this.isoEpoch.year,r.month+this.isoEpoch.month,r.day+this.isoEpoch.day,
"constrain")}},bl=class extends Cn{constructor(t,r){super(),this.hasEra=!0,this.calendarType="solar",this.id=t;let{eras:n,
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
r);this.anchorEra=a,this.eras=n}inLeapYear(t){let{year:r}=this.estimateIsoDate({month:1,day:1,year:t.year});return $d(r)}monthsInYear(){
return 12}minimumMonthLength(t){let{month:r}=t;return r===2?this.inLeapYear(t)?29:28:[4,6,9,11].indexOf(r)>=0?30:31}maximumMonthLength(t){
return this.minimumMonthLength(t)}maxLengthOfMonthCodeInAnyYear(t){return[31,29,31,30,31,30,31,31,30,31,30,31][_a(t)-1]}completeEraYear(t){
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
constrain"){let a=t,{month:i,monthCode:o}=a;return i===void 0&&(a={...a,month:_a(o)}),this.validateCalendarDate(a),a=this.
completeEraYear(a),super.adjustCalendarDate(a,r,n)}estimateIsoDate(t){let r=this.adjustCalendarDate(t),{year:n,month:a,day:i}=r,
{anchorEra:o}=this;return go(n+o.isoEpoch.year-(o.hasYearZero?0:1),a,i,"constrain")}},_o=class extends bl{constructor(t,r){
super(t,r)}isoToCalendarDate(t){let{year:r,month:n,day:a}=t,i=rn(n),o=r-this.anchorEra.isoEpoch.year+1;return this.completeEraYear(
{year:o,month:n,monthCode:i,day:a})}},en={inLeapYear(e){let{year:t}=e;return(t+1)%4==0},monthsInYear:()=>13,minimumMonthLength(e){
let{month:t}=e;return t===13?this.inLeapYear(e)?6:5:30},maximumMonthLength(e){return this.minimumMonthLength(e)},maxLengthOfMonthCodeInAnyYear:e=>e===
"M13"?6:30},od=class extends vl{constructor(t,r){super(t,r),this.inLeapYear=en.inLeapYear,this.monthsInYear=en.monthsInYear,
this.minimumMonthLength=en.minimumMonthLength,this.maximumMonthLength=en.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=
en.maxLengthOfMonthCodeInAnyYear}},wl=class extends bl{constructor(t,r){super(t,r),this.inLeapYear=en.inLeapYear,this.monthsInYear=
en.monthsInYear,this.minimumMonthLength=en.minimumMonthLength,this.maximumMonthLength=en.maximumMonthLength,this.maxLengthOfMonthCodeInAnyYear=
en.maxLengthOfMonthCodeInAnyYear}},sd=class extends od{constructor(){super("ethioaa",{year:-5492,month:7,day:17})}},ld=class extends wl{constructor(){
super("coptic",[{code:"coptic",isoEpoch:{year:284,month:8,day:29}},{code:"coptic-inverse",reverseOf:"coptic"}])}},cd=class extends wl{constructor(){
super("ethiopic",[{code:"ethioaa",names:["ethiopic-amete-alem","mundi"],isoEpoch:{year:-5492,month:7,day:17}},{code:"eth\
iopic",names:["incar"],isoEpoch:{year:8,month:8,day:27},anchorEpoch:{year:5501}}])}},ud=class extends _o{constructor(){super(
"roc",[{code:"roc",names:["minguo"],isoEpoch:{year:1912,month:1,day:1}},{code:"roc-inverse",names:["before-roc"],reverseOf:"\
roc"}])}},dd=class extends vl{constructor(){super("buddhist",{year:-543,month:1,day:1})}},pd=class extends _o{constructor(){
super("gregory",[{code:"gregory",names:["ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"gregory-inverse",names:["be",
"bce"],reverseOf:"gregory"}])}reviseIntlEra(t){let{era:r,eraYear:n}=t;return r==="b"&&(r="gregory-inverse"),r==="a"&&(r=
"gregory"),{era:r,eraYear:n}}getFirstDayOfWeek(){return 1}getMinimalDaysInFirstWeek(){return 1}},fd=class extends _o{constructor(){
super("japanese",[{code:"reiwa",isoEpoch:{year:2019,month:5,day:1},anchorEpoch:{year:2019,month:5,day:1}},{code:"heisei",
isoEpoch:{year:1989,month:1,day:8},anchorEpoch:{year:1989,month:1,day:8}},{code:"showa",isoEpoch:{year:1926,month:12,day:25},
anchorEpoch:{year:1926,month:12,day:25}},{code:"taisho",isoEpoch:{year:1912,month:7,day:30},anchorEpoch:{year:1912,month:7,
day:30}},{code:"meiji",isoEpoch:{year:1868,month:9,day:8},anchorEpoch:{year:1868,month:9,day:8}},{code:"japanese",names:[
"japanese","gregory","ad","ce"],isoEpoch:{year:1,month:1,day:1}},{code:"japanese-inverse",names:["japanese-inverse","gre\
gory-inverse","bc","bce"],reverseOf:"japanese"}]),this.erasBeginMidYear=!0}reviseIntlEra(t,r){let{era:n,eraYear:a}=t,{year:i}=r;
return this.eras.find(o=>o.code===n)?{era:n,eraYear:a}:i<1?{era:"japanese-inverse",eraYear:1-i}:{era:"japanese",eraYear:i}}},
Tl=class extends Cn{constructor(){super(...arguments),this.calendarType="lunisolar"}inLeapYear(t,r){let n=this.getMonthList(
t.year,r);return Object.entries(n).length===13}monthsInYear(t,r){return this.inLeapYear(t,r)?13:12}minimumMonthLength(){
return 29}maximumMonthLength(){return 30}maxLengthOfMonthCodeInAnyYear(t){return["M01L","M09L","M10L","M11L","M12L"].includes(
t)?29:30}monthDaySearchStartYear(t,r){let n={M01L:[1651,1651],M02L:[1947,1765],M03L:[1966,1955],M04L:[1963,1944],M05L:[1971,
1952],M06L:[1960,1941],M07L:[1968,1938],M08L:[1957,1718],M09L:[1832,1832],M10L:[1870,1870],M11L:[1814,1814],M12L:[1890,1890]}[t]??
[1972,1972];return r<30?n[0]:n[1]}getMonthList(t,r){if(t===void 0)throw new TypeError("Missing year");let n=JSON.stringify(
{func:"getMonthList",calendarYear:t,id:this.id}),a=r.get(n);if(a)return a;let i=this.getFormatter(),o=(T,k)=>{let x=Vg({
isoYear:T,isoMonth:2,isoDay:1}),R=new Date(x);R.setUTCDate(k+1);let N=i.formatToParts(R),I=N.find(B=>B.type==="month").value,
P=+N.find(B=>B.type==="day").value,q=N.find(B=>B.type==="relatedYear"),J;if(q===void 0)throw new RangeError(`Intl.DateTi\
meFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);return J=+q.value,{calendarMonthString:I,
calendarDay:P,calendarYearToVerify:J}},s=17,{calendarMonthString:l,calendarDay:c,calendarYearToVerify:u}=o(t,s);l!=="1"&&
(s+=29,{calendarMonthString:l,calendarDay:c}=o(t,s)),s-=c-5;let d={},f,h,v=1,b=!1;do({calendarMonthString:l,calendarDay:c,
calendarYearToVerify:u}=o(t,s)),f&&(d[h].daysInMonth=f+30-c),u!==t?b=!0:(d[l]={monthIndex:v++},s+=30),f=c,h=l;while(!b);
return d[h].daysInMonth=f+30-c,r.set(n,d),d}estimateIsoDate(t){let{year:r,month:n}=t;return{year:r,month:n>=12?12:n+1,day:1}}adjustCalendarDate(t,r,n="\
constrain",a=!1){let{year:i,month:o,monthExtra:s,day:l,monthCode:c}=t;if(i===void 0)throw new TypeError("Missing propert\
y: year");if(a){if(s&&s!=="bis")throw new RangeError(`Unexpected leap month suffix: ${s}`);let u=rn(o,s!==void 0),d=`${o}${s||
""}`,f=this.getMonthList(i,r)[d];if(f===void 0)throw new RangeError(`Unmatched month ${d} in Chinese year ${i}`);return o=
f.monthIndex,{year:i,month:o,day:l,monthCode:u}}if(this.validateCalendarDate(t),o===void 0){let u=this.getMonthList(i,r),
d=c.replace(/^M|L$/g,h=>h==="L"?"bis":"");d[0]==="0"&&(d=d.slice(1));let f=u[d];if(o=f&&f.monthIndex,o===void 0&&c.endsWith(
"L")&&c!="M13L"&&n==="constrain"){let h=+c.replace(/^M0?|L$/g,"");f=u[h],f&&(o=f.monthIndex,c=rn(h))}if(o===void 0)throw new RangeError(
`Unmatched month ${c} in Chinese year ${i}`)}else if(c===void 0){let u=this.getMonthList(i,r),d=Object.entries(u),f=d.length;
n==="reject"?(St(o,1,f),St(l,1,this.maximumMonthLength())):(o=er(o,1,f),l=er(l,1,this.maximumMonthLength()));let h=d.find(
v=>v[1].monthIndex===o);if(h===void 0)throw new RangeError(`Invalid month ${o} in Chinese year ${i}`);c=rn(+h[0].replace(
"bis",""),h[0].indexOf("bis")!==-1)}else{let u=this.getMonthList(i,r),d=c.replace(/^M|L$/g,h=>h==="L"?"bis":"");d[0]==="\
0"&&(d=d.slice(1));let f=u[d];if(!f)throw new RangeError(`Unmatched monthCode ${c} in Chinese year ${i}`);if(o!==f.monthIndex)
throw new RangeError(`monthCode ${c} doesn't correspond to month ${o} in Chinese year ${i}`)}return{...t,year:i,month:o,
monthCode:c,day:l}}},hd=class extends Tl{constructor(){super(...arguments),this.id="chinese"}},md=class extends Tl{constructor(){
super(...arguments),this.id="dangi"}},gd=class{constructor(t){this.helper=t}extraFields(t){return this.helper.hasEra&&t.
includes("year")?["era","eraYear"]:[]}resolveFields(t){if(this.helper.calendarType!=="lunisolar"){let r=new vr;_d(t,void 0,
this.helper.monthsInYear({year:t.year??1972},r))}}dateToISO(t,r){let n=new vr,a=this.helper.calendarToIsoDate(t,r,n);return n.
setObject(a),a}monthDayToISOReferenceDate(t,r){let n=new vr,a=this.helper.monthDayFromFields(t,r,n);return n.setObject(a),
a}fieldKeysToIgnore(t){let r=new Set;for(let n=0;n<t.length;n++){let a=t[n];switch(r.add(a),a){case"era":r.add("eraYear"),
r.add("year");break;case"eraYear":r.add("era"),r.add("year");break;case"year":r.add("era"),r.add("eraYear");break;case"m\
onth":r.add("monthCode"),this.helper.erasBeginMidYear&&(r.add("era"),r.add("eraYear"));break;case"monthCode":r.add("mont\
h"),this.helper.erasBeginMidYear&&(r.add("era"),r.add("eraYear"));break;case"day":this.helper.erasBeginMidYear&&(r.add("\
era"),r.add("eraYear"))}}return Hg(r)}dateAdd(t,{years:r,months:n,weeks:a,days:i},o){let s=vr.getCacheForObject(t),l=this.
helper.isoToCalendarDate(t,s),c=this.helper.addCalendar(l,{years:r,months:n,weeks:a,days:i},o,s),u=this.helper.calendarToIsoDate(
c,"constrain",s);return vr.getCacheForObject(u)||new vr(s).setObject(u),u}dateUntil(t,r,n){let a=vr.getCacheForObject(t),
i=vr.getCacheForObject(r),o=this.helper.isoToCalendarDate(t,a),s=this.helper.isoToCalendarDate(r,i);return this.helper.untilCalendar(
o,s,n,a)}isoToDate(t,r){let n=vr.getCacheForObject(t),a=this.helper.isoToCalendarDate(t,n);if(r.dayOfWeek&&(a.dayOfWeek=
Go.iso8601.isoToDate(t,{dayOfWeek:!0}).dayOfWeek),r.dayOfYear){let i=this.helper.startOfCalendarYear(a),o=this.helper.calendarDaysUntil(
i,a,n);a.dayOfYear=o+1}if(r.weekOfYear&&(a.weekOfYear=qg(this.helper.id,t)),a.daysInWeek=7,r.daysInMonth&&(a.daysInMonth=
this.helper.daysInMonth(a,n)),r.daysInYear){let i=this.helper.startOfCalendarYear(a),o=this.helper.addCalendar(i,{years:1},
"constrain",n);a.daysInYear=this.helper.calendarDaysUntil(i,o,n)}return r.monthsInYear&&(a.monthsInYear=this.helper.monthsInYear(
a,n)),r.inLeapYear&&(a.inLeapYear=this.helper.inLeapYear(a,n)),a}getFirstDayOfWeek(){return this.helper.getFirstDayOfWeek()}getMinimalDaysInFirstWeek(){
return this.helper.getMinimalDaysInFirstWeek()}};for(let e of[Zu,ad,cd,sd,ld,hd,md,ud,id,dd,pd,fd,Xu,Qu,ed,td,rd,nd]){let t=new e;
Go[t.id]=new gd(t)}Mu("calendarImpl",function(e){return Go[e]});var $o=Intl.DateTimeFormat;function za(e,t){let r=g(e,t);
return typeof r=="function"&&(r=new $o(g(e,og),r(g(e,Cu))),function(n,a,i){let o=Sl(n);if(o===void 0)throw new TypeError(
"Missing slots for the given container");if(o[a]===void 0)throw new TypeError(`tried to reset ${a} which was not set`);o[a]=
i}(e,t,r)),r}function no(e){return ar(e,Ra)}var $a=class{constructor(t=void 0,r=void 0){(function(n,a,i){let o=i!==void 0,
s;if(o){let d=["localeMatcher","calendar","numberingSystem","hour12","hourCycle","timeZone","weekday","era","year","mont\
h","day","dayPeriod","hour","minute","second","fractionalSecondDigits","timeZoneName","formatMatcher","dateStyle","timeS\
tyle"];s=function(h){if(h==null)throw new TypeError(`Expected object not ${h}`);return Object(h)}(i);let f=Object.create(
null);for(let h=0;h<d.length;h++){let v=d[h];Object.prototype.hasOwnProperty.call(s,v)&&(f[v]=s[v])}s=f}else s=Object.create(
null);let l=new $o(a,s),c=l.resolvedOptions();if(Nn(n),o){let d=Object.assign(Object.create(null),c);for(let f in d)Object.
prototype.hasOwnProperty.call(s,f)||delete d[f];d.hour12=s.hour12,d.hourCycle=s.hourCycle,ge(n,Cu,d)}else ge(n,Cu,s);ge(
n,og,c.locale),ge(n,Ra,l),ge(n,Ja,c.timeZone),ge(n,io,c.calendar),ge(n,eg,F1),ge(n,tg,L1),ge(n,rg,U1),ge(n,ng,j1),ge(n,ag,
B1),ge(n,ig,W1);let u=o?s.timeZone:void 0;if(u===void 0)ge(n,Ou,c.timeZone);else{let d=_l(u);if(d.startsWith("\u2212"))throw new RangeError(
"Unicode minus (U+2212) is not supported in time zone offsets");ge(n,Ou,rr(d))}})(this,t,r)}get format(){O(this,no);let t=N1.
bind(this);return Object.defineProperties(t,{length:{value:1,enumerable:!1,writable:!1,configurable:!0},name:{value:"",enumerable:!1,
writable:!1,configurable:!0}}),t}formatRange(t,r){return O(this,no),D1.call(this,t,r)}formatToParts(t,...r){return O(this,
no),P1.call(this,t,...r)}formatRangeToParts(t,r){return O(this,no),M1.call(this,t,r)}resolvedOptions(){return O(this,no),
C1.call(this)}};"formatToParts"in $o.prototype||delete $a.prototype.formatToParts,"formatRangeToParts"in $o.prototype||delete $a.
prototype.formatRangeToParts;var Tr=function(e=void 0,t=void 0){return new $a(e,t)};function C1(){let e=g(this,Ra).resolvedOptions();
return e.timeZone=g(this,Ou),e}function N1(e,...t){let r,n,a=li(e,this);return a.formatter?(r=a.formatter,n=[Mr(a.epochNs,
"floor")]):(r=g(this,Ra),n=[e,...t]),r.format(...n)}function P1(e,...t){let r,n,a=li(e,this);return a.formatter?(r=a.formatter,
n=[Mr(a.epochNs,"floor")]):(r=g(this,Ra),n=[e,...t]),r.formatToParts(...n)}function D1(e,t){if(e===void 0||t===void 0)throw new TypeError(
"Intl.DateTimeFormat.formatRange requires two values");let r=kl(e),n=kl(t),a,i=[r,n];if(In(r)!==In(n))throw new TypeError(
"Intl.DateTimeFormat.formatRange accepts two values of the same type");if(In(r)){if(!Yg(r,n))throw new TypeError("Intl.D\
ateTimeFormat.formatRange accepts two values of the same type");let{epochNs:o,formatter:s}=li(r,this),{epochNs:l,formatter:c}=li(
n,this);s&&(a=s,i=[Mr(o,"floor"),Mr(l,"floor")])}return a||(a=g(this,Ra)),a.formatRange(...i)}function M1(e,t){if(e===void 0||
t===void 0)throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");let r=kl(e),n=kl(t),a,i=[r,n];if(In(
r)!==In(n))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");if(In(r)){if(!Yg(
r,n))throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");let{epochNs:o,formatter:s}=li(
r,this),{epochNs:l,formatter:c}=li(n,this);s&&(a=s,i=[Mr(o,"floor"),Mr(l,"floor")])}return a||(a=g(this,Ra)),a.formatRangeToParts(
...i)}function Jo(e={},t={}){let r=Object.assign({},e),n=["year","month","day","hour","minute","second","weekday","dayPe\
riod","timeZoneName","dateStyle","timeStyle"];for(let a=0;a<n.length;a++){let i=n[a];r[i]=i in t?t[i]:r[i],r[i]!==!1&&r[i]!==
void 0||delete r[i]}return r}function j1(e){let t=Jo(e,{year:!1,month:!1,day:!1,weekday:!1,timeZoneName:!1,dateStyle:!1});
if(t.timeStyle!=="long"&&t.timeStyle!=="full"||(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"\
2-digit"})),!Ml(t)){if(Zo(e))throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(e)}]`);Object.
assign(t,{hour:"numeric",minute:"numeric",second:"numeric"})}return t}function L1(e){let t={short:{year:"2-digit",month:"\
numeric"},medium:{year:"numeric",month:"short"},long:{year:"numeric",month:"long"},full:{year:"numeric",month:"long"}},r=Jo(
e,{day:!1,hour:!1,minute:!1,second:!1,weekday:!1,dayPeriod:!1,timeZoneName:!1,timeStyle:!1});if("dateStyle"in r&&r.dateStyle){
let n=r.dateStyle;delete r.dateStyle,Object.assign(r,t[n])}if(!("year"in r||"month"in r||"era"in r)){if(Zo(e))throw new TypeError(
`cannot format PlainYearMonth with options [${Object.keys(e)}]`);Object.assign(r,{year:"numeric",month:"numeric"})}return r}
function U1(e){let t={short:{month:"numeric",day:"numeric"},medium:{month:"short",day:"numeric"},long:{month:"long",day:"\
numeric"},full:{month:"long",day:"numeric"}},r=Jo(e,{year:!1,hour:!1,minute:!1,second:!1,weekday:!1,dayPeriod:!1,timeZoneName:!1,
timeStyle:!1});if("dateStyle"in r&&r.dateStyle){let n=r.dateStyle;delete r.dateStyle,Object.assign(r,t[n])}if(!("month"in
r)&&!("day"in r)){if(Zo(e))throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(e)}]`);Object.assign(
r,{month:"numeric",day:"numeric"})}return r}function F1(e){let t=Jo(e,{hour:!1,minute:!1,second:!1,dayPeriod:!1,timeZoneName:!1,
timeStyle:!1});if(!Dl(t)){if(Zo(e))throw new TypeError(`cannot format PlainDate with options [${Object.keys(e)}]`);Object.
assign(t,{year:"numeric",month:"numeric",day:"numeric"})}return t}function B1(e){let t=Jo(e,{timeZoneName:!1});if((t.timeStyle===
"long"||t.timeStyle==="full")&&(delete t.timeStyle,Object.assign(t,{hour:"numeric",minute:"2-digit",second:"2-digit"}),t.
dateStyle)&&(Object.assign(t,{short:{year:"numeric",month:"numeric",day:"numeric"},medium:{year:"numeric",month:"short",
day:"numeric"},long:{year:"numeric",month:"long",day:"numeric"},full:{year:"numeric",month:"long",day:"numeric",weekday:"\
long"}}[t.dateStyle]),delete t.dateStyle),!Ml(t)&&!Dl(t)){if(Zo(e))throw new TypeError(`cannot format PlainDateTime with\
 options [${Object.keys(e)}]`);Object.assign(t,{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"nume\
ric",second:"numeric"})}return t}function W1(e){let t=e;return Ml(t)||Dl(t)||(t=Object.assign({},t,{year:"numeric",month:"\
numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"})),t}function Dl(e){return"year"in e||"month"in e||
"day"in e||"weekday"in e||"dateStyle"in e||"era"in e}function Ml(e){return"hour"in e||"minute"in e||"second"in e||"timeS\
tyle"in e||"dayPeriod"in e||"fractionalSecondDigits"in e}function Zo(e){return Dl(e)||Ml(e)||"dateStyle"in e||"timeStyle"in
e||"timeZoneName"in e}function In(e){return rt(e)||st(e)||Ve(e)||we(e)||_t(e)||br(e)||At(e)}function kl(e){return In(e)?
e:Al(e)}function Yg(e,t){return!(!In(e)||!In(t)||st(e)&&!st(t)||rt(e)&&!rt(t)||Ve(e)&&!Ve(t)||we(e)&&!we(t)||_t(e)&&!_t(
t)||br(e)&&!br(t)||At(e)&&!At(t))}function li(e,t){if(st(e)){let r={isoDate:{year:1970,month:1,day:1},time:g(e,nt)};return{
epochNs:Lt(g(t,Ja),r,"compatible"),formatter:za(t,ng)}}if(_t(e)){let r=g(e,L),n=g(t,io);if(r!==n)throw new RangeError(`c\
annot format PlainYearMonth with calendar ${r} in locale with calendar ${n}`);let a=Re(g(e,ae),{deltaDays:0,hour:12,minute:0,
second:0,millisecond:0,microsecond:0,nanosecond:0});return{epochNs:Lt(g(t,Ja),a,"compatible"),formatter:za(t,tg)}}if(br(
e)){let r=g(e,L),n=g(t,io);if(r!==n)throw new RangeError(`cannot format PlainMonthDay with calendar ${r} in locale with \
calendar ${n}`);let a=Re(g(e,ae),{deltaDays:0,hour:12,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0});return{
epochNs:Lt(g(t,Ja),a,"compatible"),formatter:za(t,rg)}}if(rt(e)){let r=g(e,L),n=g(t,io);if(r!=="iso8601"&&r!==n)throw new RangeError(
`cannot format PlainDate with calendar ${r} in locale with calendar ${n}`);let a=Re(g(e,ae),{deltaDays:0,hour:12,minute:0,
second:0,millisecond:0,microsecond:0,nanosecond:0});return{epochNs:Lt(g(t,Ja),a,"compatible"),formatter:za(t,eg)}}if(Ve(
e)){let r=g(e,L),n=g(t,io);if(r!=="iso8601"&&r!==n)throw new RangeError(`cannot format PlainDateTime with calendar ${r} \
in locale with calendar ${n}`);let a=g(e,Ge);return{epochNs:Lt(g(t,Ja),a,"compatible"),formatter:za(t,ag)}}if(we(e))throw new TypeError(
"Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");return At(e)?{epochNs:g(
e,ne),formatter:za(t,ig)}:{}}function zg(e){let t=Object.create(null);return t.years=g(e,Yt),t.months=g(e,zt),t.weeks=g(
e,cr),t.days=g(e,Kt),t.hours=g(e,Gt),t.minutes=g(e,Jt),t.seconds=g(e,Zt),t.milliseconds=g(e,Xt),t.microseconds=g(e,Qt),t.
nanoseconds=g(e,ur),t}$a.prototype.constructor=Tr,Object.defineProperty(Tr,"prototype",{value:$a.prototype,writable:!1,enumerable:!1,
configurable:!1}),Tr.supportedLocalesOf=$o.supportedLocalesOf,Pn(Tr,"Intl.DateTimeFormat");var{format:H1,formatToParts:q1}=Intl.
DurationFormat?.prototype??Object.create(null);function Rd(e){Intl.DurationFormat.prototype.resolvedOptions.call(this);let t=zg(
Pr(e));return H1.call(this,t)}Intl.DurationFormat?.prototype&&(Intl.DurationFormat.prototype.format=Rd,Intl.DurationFormat.
prototype.formatToParts=function(e){Intl.DurationFormat.prototype.resolvedOptions.call(this);let t=zg(Pr(e));return q1.call(
this,t)});var PL=Object.freeze({__proto__:null,DateTimeFormat:Tr,ModifiedIntlDurationFormatPrototypeFormat:Rd}),Ro=class{constructor(t){
if(arguments.length<1)throw new TypeError("missing argument: epochNanoseconds is required");xg(this,yl(t))}get epochMilliseconds(){
return O(this,At),Mr(g(this,ne),"floor")}get epochNanoseconds(){return O(this,At),Bg(_.default.BigInt(g(this,ne)))}add(t){
return O(this,At),Bm("add",this,t)}subtract(t){return O(this,At),Bm("subtract",this,t)}until(t,r=void 0){return O(this,At),
Pm("until",this,t,r)}since(t,r=void 0){return O(this,At),Pm("since",this,t,r)}round(t){if(O(this,At),t===void 0)throw new TypeError(
"options parameter is required");let r=typeof t=="string"?Aa("smallestUnit",t):G(t),n=ui(r),a=Kr(r,"halfExpand"),i=pr(r,
"smallestUnit","time",On);return di(n,{hour:24,minute:1440,second:86400,millisecond:864e5,microsecond:864e8,nanosecond:864e11}[i],
!0),Yr(Yu(g(this,ne),n,i,a))}equals(t){O(this,At);let r=lo(t),n=g(this,ne),a=g(r,ne);return _.default.equal(_.default.BigInt(
n),_.default.BigInt(a))}toString(t=void 0){O(this,At);let r=G(t),n=Bo(r),a=Kr(r,"trunc"),i=pr(r,"smallestUnit","time",void 0);
if(i==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');let o=r.timeZone;o!==void 0&&(o=
rr(o));let{precision:s,unit:l,increment:c}=Wo(i,n);return xm(Yr(Yu(g(this,ne),c,l,a)),o,s)}toJSON(){return O(this,At),xm(
this,void 0,"auto")}toLocaleString(t=void 0,r=void 0){return O(this,At),new Tr(t,r).format(this)}valueOf(){ra("Instant")}toZonedDateTimeISO(t){
O(this,At);let r=rr(t);return Mt(g(this,ne),r,"iso8601")}static fromEpochMilliseconds(t){return Yr(zr(Al(t)))}static fromEpochNanoseconds(t){
return Yr(yl(t))}static from(t){return lo(t)}static compare(t,r){let n=lo(t),a=lo(r),i=g(n,ne),o=g(a,ne);return _.default.
lessThan(i,o)?-1:_.default.greaterThan(i,o)?1:0}};Pn(Ro,"Temporal.Instant");var Io=class{constructor(t,r,n,a="iso8601"){
let i=ce(t),o=ce(r),s=ce(n),l=ir(a===void 0?"iso8601":yt(a));Sa(i,o,s),wg(this,{year:i,month:o,day:s},l)}get calendarId(){
return O(this,rt),g(this,L)}get era(){return Ht(this,"era")}get eraYear(){return Ht(this,"eraYear")}get year(){return Ht(
this,"year")}get month(){return Ht(this,"month")}get monthCode(){return Ht(this,"monthCode")}get day(){return Ht(this,"d\
ay")}get dayOfWeek(){return Ht(this,"dayOfWeek")}get dayOfYear(){return Ht(this,"dayOfYear")}get weekOfYear(){return Ht(
this,"weekOfYear")?.week}get yearOfWeek(){return Ht(this,"weekOfYear")?.year}get daysInWeek(){return Ht(this,"daysInWeek")}get daysInMonth(){
return Ht(this,"daysInMonth")}get daysInYear(){return Ht(this,"daysInYear")}get monthsInYear(){return Ht(this,"monthsInY\
ear")}get inLeapYear(){return Ht(this,"inLeapYear")}with(t,r=void 0){if(O(this,rt),!at(t))throw new TypeError("invalid a\
rgument");ci(t);let n=g(this,L),a=nr(n,g(this,ae));return a=ka(n,a,Er(n,t,["year","month","monthCode","day"],[],"partial")),
tr(Qn(n,a,$e(G(r))),n)}withCalendar(t){O(this,rt);let r=Yo(t);return tr(g(this,ae),r)}add(t,r=void 0){return O(this,rt),
Wm("add",this,t,r)}subtract(t,r=void 0){return O(this,rt),Wm("subtract",this,t,r)}until(t,r=void 0){return O(this,rt),Dm(
"until",this,t,r)}since(t,r=void 0){return O(this,rt),Dm("since",this,t,r)}equals(t){O(this,rt);let r=oo(t);return on(g(
this,ae),g(r,ae))===0&&nn(g(this,L),g(r,L))}toString(t=void 0){return O(this,rt),Am(this,Fo(G(t)))}toJSON(){return O(this,
rt),Am(this)}toLocaleString(t=void 0,r=void 0){return O(this,rt),new Tr(t,r).format(this)}valueOf(){ra("PlainDate")}toPlainDateTime(t=void 0){
O(this,rt);let r=bg(t);return Cr(Re(g(this,ae),r),g(this,L))}toZonedDateTime(t){let r,n;if(O(this,rt),at(t)){let o=t.timeZone;
o===void 0?r=rr(t):(r=rr(o),n=t.plainTime)}else r=rr(t);let a=g(this,ae),i;return n===void 0?i=Yn(r,a):(n=Kn(n),i=Lt(r,Re(
a,g(n,nt)),"compatible")),Mt(i,r,g(this,L))}toPlainYearMonth(){O(this,rt);let t=g(this,L);return ei(ko(t,nr(t,g(this,ae)),
"constrain"),t)}toPlainMonthDay(){O(this,rt);let t=g(this,L);return Qa(pl(t,nr(t,g(this,ae)),"constrain"),t)}static from(t,r=void 0){
return oo(t,r)}static compare(t,r){let n=oo(t),a=oo(r);return on(g(n,ae),g(a,ae))}};function Ht(e,t){O(e,rt);let r=g(e,ae);
return Ho(e).isoToDate(r,{[t]:!0})[t]}Pn(Io,"Temporal.PlainDate");var Oo=class{constructor(t,r,n,a=0,i=0,o=0,s=0,l=0,c=0,u="\
iso8601"){let d=ce(t),f=ce(r),h=ce(n),v=a===void 0?0:ce(a),b=i===void 0?0:ce(i),T=o===void 0?0:ce(o),k=s===void 0?0:ce(s),
x=l===void 0?0:ce(l),R=c===void 0?0:ce(c),N=ir(u===void 0?"iso8601":yt(u));Sd(d,f,h,v,b,T,k,x,R),Tg(this,{isoDate:{year:d,
month:f,day:h},time:{hour:v,minute:b,second:T,millisecond:k,microsecond:x,nanosecond:R}},N)}get calendarId(){return O(this,
Ve),g(this,L)}get year(){return qt(this,"year")}get month(){return qt(this,"month")}get monthCode(){return qt(this,"mont\
hCode")}get day(){return qt(this,"day")}get hour(){return Ka(this,"hour")}get minute(){return Ka(this,"minute")}get second(){
return Ka(this,"second")}get millisecond(){return Ka(this,"millisecond")}get microsecond(){return Ka(this,"microsecond")}get nanosecond(){
return Ka(this,"nanosecond")}get era(){return qt(this,"era")}get eraYear(){return qt(this,"eraYear")}get dayOfWeek(){return qt(
this,"dayOfWeek")}get dayOfYear(){return qt(this,"dayOfYear")}get weekOfYear(){return qt(this,"weekOfYear")?.week}get yearOfWeek(){
return qt(this,"weekOfYear")?.year}get daysInWeek(){return qt(this,"daysInWeek")}get daysInYear(){return qt(this,"daysIn\
Year")}get daysInMonth(){return qt(this,"daysInMonth")}get monthsInYear(){return qt(this,"monthsInYear")}get inLeapYear(){
return qt(this,"inLeapYear")}with(t,r=void 0){if(O(this,Ve),!at(t))throw new TypeError("invalid argument");ci(t);let n=g(
this,L),a=g(this,Ge),i={...nr(n,a.isoDate),...a.time};return i=ka(n,i,Er(n,t,["year","month","monthCode","day"],["hour",
"minute","second","millisecond","microsecond","nanosecond"],"partial")),Cr(qo(n,i,$e(G(r))),n)}withPlainTime(t=void 0){O(
this,Ve);let r=bg(t);return Cr(Re(g(this,Ge).isoDate,r),g(this,L))}withCalendar(t){O(this,Ve);let r=Yo(t);return Cr(g(this,
Ge),r)}add(t,r=void 0){return O(this,Ve),Hm("add",this,t,r)}subtract(t,r=void 0){return O(this,Ve),Hm("subtract",this,t,
r)}until(t,r=void 0){return O(this,Ve),Mm("until",this,t,r)}since(t,r=void 0){return O(this,Ve),Mm("since",this,t,r)}round(t){
if(O(this,Ve),t===void 0)throw new TypeError("options parameter is required");let r=typeof t=="string"?Aa("smallestUnit",
t):G(t),n=ui(r),a=Kr(r,"halfExpand"),i=pr(r,"smallestUnit","time",On,["day"]),o={day:1,hour:24,minute:60,second:60,millisecond:1e3,
microsecond:1e3,nanosecond:1e3}[i];di(n,o,o===1);let s=g(this,Ge);return Cr(n===1&&i==="nanosecond"?s:zu(s,n,i,a),g(this,
L))}equals(t){O(this,Ve);let r=so(t);return si(g(this,Ge),g(r,Ge))===0&&nn(g(this,L),g(r,L))}toString(t=void 0){O(this,Ve);
let r=G(t),n=Fo(r),a=Bo(r),i=Kr(r,"trunc"),o=pr(r,"smallestUnit","time",void 0);if(o==="hour")throw new RangeError('smal\
lestUnit must be a time unit other than "hour"');let{precision:s,unit:l,increment:c}=Wo(o,a),u=zu(g(this,Ge),c,l,i);return Ea(
u),Eo(u,g(this,L),s,n)}toJSON(){return O(this,Ve),Eo(g(this,Ge),g(this,L),"auto")}toLocaleString(t=void 0,r=void 0){return O(
this,Ve),new Tr(t,r).format(this)}valueOf(){ra("PlainDateTime")}toZonedDateTime(t,r=void 0){O(this,Ve);let n=rr(t),a=yo(
G(r));return Mt(Lt(n,g(this,Ge),a),n,g(this,L))}toPlainDate(){return O(this,Ve),tr(g(this,Ge).isoDate,g(this,L))}toPlainTime(){
return O(this,Ve),xn(g(this,Ge).time)}static from(t,r=void 0){return so(t,r)}static compare(t,r){let n=so(t),a=so(r);return si(
g(n,Ge),g(a,Ge))}};function qt(e,t){O(e,Ve);let r=g(e,Ge).isoDate;return Ho(e).isoToDate(r,{[t]:!0})[t]}function Ka(e,t){
return O(e,Ve),g(e,Ge).time[t]}Pn(Oo,"Temporal.PlainDateTime");var Co=class e{constructor(t=0,r=0,n=0,a=0,i=0,o=0,s=0,l=0,c=0,u=0){
let d=t===void 0?0:Vr(t),f=r===void 0?0:Vr(r),h=n===void 0?0:Vr(n),v=a===void 0?0:Vr(a),b=i===void 0?0:Vr(i),T=o===void 0?
0:Vr(o),k=s===void 0?0:Vr(s),x=l===void 0?0:Vr(l),R=c===void 0?0:Vr(c),N=u===void 0?0:Vr(u);Nl(d,f,h,v,b,T,k,x,R,N),Nn(this),
ge(this,Yt,d),ge(this,zt,f),ge(this,cr,h),ge(this,Kt,v),ge(this,Gt,b),ge(this,Jt,T),ge(this,Zt,k),ge(this,Xt,x),ge(this,
Qt,R),ge(this,ur,N)}get years(){return O(this,tt),g(this,Yt)}get months(){return O(this,tt),g(this,zt)}get weeks(){return O(
this,tt),g(this,cr)}get days(){return O(this,tt),g(this,Kt)}get hours(){return O(this,tt),g(this,Gt)}get minutes(){return O(
this,tt),g(this,Jt)}get seconds(){return O(this,tt),g(this,Zt)}get milliseconds(){return O(this,tt),g(this,Xt)}get microseconds(){
return O(this,tt),g(this,Qt)}get nanoseconds(){return O(this,tt),g(this,ur)}get sign(){return O(this,tt),ml(this)}get blank(){
return O(this,tt),ml(this)===0}with(t){O(this,tt);let r=vg(t),{years:n=g(this,Yt),months:a=g(this,zt),weeks:i=g(this,cr),
days:o=g(this,Kt),hours:s=g(this,Gt),minutes:l=g(this,Jt),seconds:c=g(this,Zt),milliseconds:u=g(this,Xt),microseconds:d=g(
this,Qt),nanoseconds:f=g(this,ur)}=r;return new e(n,a,i,o,s,l,c,u,d,f)}negated(){return O(this,tt),hr(this)}abs(){return O(
this,tt),new e(Math.abs(g(this,Yt)),Math.abs(g(this,zt)),Math.abs(g(this,cr)),Math.abs(g(this,Kt)),Math.abs(g(this,Gt)),
Math.abs(g(this,Jt)),Math.abs(g(this,Zt)),Math.abs(g(this,Xt)),Math.abs(g(this,Qt)),Math.abs(g(this,ur)))}add(t){return O(
this,tt),Fm("add",this,t)}subtract(t){return O(this,tt),Fm("subtract",this,t)}round(t){if(O(this,tt),t===void 0)throw new TypeError(
"options parameter is required");let r=Sn(this),n=typeof t=="string"?Aa("smallestUnit",t):G(t),a=pr(n,"largestUnit","dat\
etime",void 0,["auto"]),{plainRelativeTo:i,zonedRelativeTo:o}=$u(n),s=ui(n),l=Kr(n,"halfExpand"),c=pr(n,"smallestUnit","\
datetime",void 0),u=!0;c||(u=!1,c="nanosecond");let d=_n(r,c),f=!0;if(a||(f=!1,a=d),a==="auto"&&(a=d),!u&&!f)throw new RangeError(
"at least one of smallestUnit or largestUnit is required");if(_n(a,c)!==a)throw new RangeError(`largestUnit ${a} cannot \
be smaller than smallestUnit ${c}`);let h={hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[c];
if(h!==void 0&&di(s,h,!1),s>1&&En(c)==="date"&&a!==c)throw new RangeError("For calendar units with roundingIncrement > 1\
, use largestUnit = smallestUnit");if(o){let b=Za(this),T=g(o,Oe),k=g(o,L),x=g(o,ne);return b=Fg(x,po(x,T,k,b),T,k,a,s,c,
l),En(a)==="date"&&(a="hour"),Nr(b,a)}if(i){let b=tn(this),T=oi({deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0},b.time),k=g(i,ae),x=g(i,L),R=kr(x,k,jt(b.date,T.deltaDays),"constrain");return b=Ug(Re(k,{deltaDays:0,hour:0,
minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),Re(R,T),x,a,s,c,l),Nr(b,a)}if(Qr(r))throw new RangeError(`a\
 starting point is required for ${r}s balancing`);if(Qr(a))throw new RangeError(`a starting point is required for ${a}s \
balancing`);let v=tn(this);if(c==="day"){let{quotient:b,remainder:T}=v.time.divmod(cl),k=v.date.days+b+vo(T,"day");k=Gn(
k,s,l),v=$n({years:0,months:0,weeks:0,days:k},Fe.ZERO)}else v=$n({years:0,months:0,weeks:0,days:0},gl(v.time,s,c,l));return Nr(
v,a)}total(t){if(O(this,tt),t===void 0)throw new TypeError("options argument is required");let r=typeof t=="string"?Aa("\
unit",t):G(t),{plainRelativeTo:n,zonedRelativeTo:a}=$u(r),i=pr(r,"unit","datetime",On);if(a){let s=Za(this),l=g(a,Oe),c=g(
a,L),u=g(a,ne);return function(d,f,h,v,b){return En(b)==="time"?vo(Fe.fromEpochNsDiff(f,d),b):Nm(jg(d,f,h,v,b),f,Dr(h,d),
h,v,b)}(u,po(u,l,c,s),l,c,i)}if(n){let s=tn(this),l=oi({deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,
nanosecond:0},s.time),c=g(n,ae),u=g(n,L),d=kr(u,c,jt(s.date,l.deltaDays),"constrain");return function(f,h,v,b){if(si(f,h)==
0)return 0;Ea(f),Ea(h);let T=Mg(f,h,v,b);return b==="nanosecond"?_.default.toNumber(T.time.totalNs):Nm(T,$t(h),f,null,v,
b)}(Re(c,{deltaDays:0,hour:0,minute:0,second:0,millisecond:0,microsecond:0,nanosecond:0}),Re(d,l),u,i)}let o=Sn(this);if(Qr(
o))throw new RangeError(`a starting point is required for ${o}s total`);if(Qr(i))throw new RangeError(`a starting point \
is required for ${i}s total`);return vo(tn(this).time,i)}toString(t=void 0){O(this,tt);let r=G(t),n=Bo(r),a=Kr(r,"trunc"),
i=pr(r,"smallestUnit","time",void 0);if(i==="hour"||i==="minute")throw new RangeError('smallestUnit must be a time unit \
other than "hours" or "minutes"');let{precision:o,unit:s,increment:l}=Wo(i,n);if(s==="nanosecond"&&l===1)return il(this,
o);let c=Sn(this),u=Za(this),d=gl(u.time,l,s,a);return u=$n(u.date,d),il(Nr(u,_n(c,"second")),o)}toJSON(){return O(this,
tt),il(this,"auto")}toLocaleString(t=void 0,r=void 0){if(O(this,tt),typeof Intl.DurationFormat=="function"){let n=new Intl.
DurationFormat(t,r);return Rd.call(n,this)}return console.warn("Temporal.Duration.prototype.toLocaleString() requires In\
tl.DurationFormat."),il(this,"auto")}valueOf(){ra("Duration")}static from(t){return Pr(t)}static compare(t,r,n=void 0){let a=Pr(
t),i=Pr(r),o=G(n),{plainRelativeTo:s,zonedRelativeTo:l}=$u(o);if(g(a,Yt)===g(i,Yt)&&g(a,zt)===g(i,zt)&&g(a,cr)===g(i,cr)&&
g(a,Kt)===g(i,Kt)&&g(a,Gt)===g(i,Gt)&&g(a,Jt)===g(i,Jt)&&g(a,Zt)===g(i,Zt)&&g(a,Xt)===g(i,Xt)&&g(a,Qt)===g(i,Qt)&&g(a,ur)===
g(i,ur))return 0;let c=Sn(a),u=Sn(i),d=Za(a),f=Za(i);if(l&&(En(c)==="date"||En(u)==="date")){let k=g(l,Oe),x=g(l,L),R=g(
l,ne),N=po(R,k,x,d),I=po(R,k,x,f);return dr(_.default.toNumber(_.default.subtract(N,I)))}let h=d.date.days,v=f.date.days;
if(Qr(c)||Qr(u)){if(!s)throw new RangeError("A starting point is required for years, months, or weeks comparison");h=Cm(
d.date,s),v=Cm(f.date,s)}let b=d.time.add24HourDays(h),T=f.time.add24HourDays(v);return b.cmp(T)}};Pn(Co,"Temporal.Durat\
ion");var No=class{constructor(t,r,n="iso8601",a=1972){let i=ce(t),o=ce(r),s=ir(n===void 0?"iso8601":yt(n)),l=ce(a);Sa(l,
i,o),kg(this,{year:l,month:i,day:o},s)}get monthCode(){return Km(this,"monthCode")}get day(){return Km(this,"day")}get calendarId(){
return O(this,br),g(this,L)}with(t,r=void 0){if(O(this,br),!at(t))throw new TypeError("invalid argument");ci(t);let n=g(
this,L),a=nr(n,g(this,ae),"month-day");return a=ka(n,a,Er(n,t,["year","month","monthCode","day"],[],"partial")),Qa(pl(n,
a,$e(G(r))),n)}equals(t){O(this,br);let r=Sm(t);return on(g(this,ae),g(r,ae))===0&&nn(g(this,L),g(r,L))}toString(t=void 0){
return O(this,br),$m(this,Fo(G(t)))}toJSON(){return O(this,br),$m(this)}toLocaleString(t=void 0,r=void 0){return O(this,
br),new Tr(t,r).format(this)}valueOf(){ra("PlainMonthDay")}toPlainDate(t){if(O(this,br),!at(t))throw new TypeError("argu\
ment should be an object");let r=g(this,L);return tr(Qn(r,ka(r,nr(r,g(this,ae),"month-day"),Er(r,t,["year"],[],[])),"con\
strain"),r)}static from(t,r=void 0){return Sm(t,r)}};function Km(e,t){O(e,br);let r=g(e,ae);return Ho(e).isoToDate(r,{[t]:!0})[t]}
function Iu(e){return Dr(e,Ju())}Pn(No,"Temporal.PlainMonthDay");var Kg={instant:()=>Yr(Ju()),plainDateTimeISO:(e=ro())=>Cr(
Iu(rr(e)),"iso8601"),plainDateISO:(e=ro())=>tr(Iu(rr(e)).isoDate,"iso8601"),plainTimeISO:(e=ro())=>xn(Iu(rr(e)).time),timeZoneId:()=>ro(),
zonedDateTimeISO:(e=ro())=>{let t=rr(e);return Mt(Ju(),t,"iso8601")},[Symbol.toStringTag]:"Temporal.Now"};Object.defineProperty(
Kg,Symbol.toStringTag,{value:"Temporal.Now",writable:!1,enumerable:!1,configurable:!0});var Po=class e{constructor(t=0,r=0,n=0,a=0,i=0,o=0){
let s=t===void 0?0:ce(t),l=r===void 0?0:ce(r),c=n===void 0?0:ce(n),u=a===void 0?0:ce(a),d=i===void 0?0:ce(i),f=o===void 0?
0:ce(o);Cl(s,l,c,u,d,f),Sg(this,{hour:s,minute:l,second:c,millisecond:u,microsecond:d,nanosecond:f})}get hour(){return O(
this,st),g(this,nt).hour}get minute(){return O(this,st),g(this,nt).minute}get second(){return O(this,st),g(this,nt).second}get millisecond(){
return O(this,st),g(this,nt).millisecond}get microsecond(){return O(this,st),g(this,nt).microsecond}get nanosecond(){return O(
this,st),g(this,nt).nanosecond}with(t,r=void 0){if(O(this,st),!at(t))throw new TypeError("invalid argument");ci(t);let n=Fu(
t,"partial"),a=Fu(this),{hour:i,minute:o,second:s,millisecond:l,microsecond:c,nanosecond:u}=Object.assign(a,n),d=$e(G(r));
return{hour:i,minute:o,second:s,millisecond:l,microsecond:c,nanosecond:u}=Rl(i,o,s,l,c,u,d),new e(i,o,s,l,c,u)}add(t){return O(
this,st),qm("add",this,t)}subtract(t){return O(this,st),qm("subtract",this,t)}until(t,r=void 0){return O(this,st),jm("un\
til",this,t,r)}since(t,r=void 0){return O(this,st),jm("since",this,t,r)}round(t){if(O(this,st),t===void 0)throw new TypeError(
"options parameter is required");let r=typeof t=="string"?Aa("smallestUnit",t):G(t),n=ui(r),a=Kr(r,"halfExpand"),i=pr(r,
"smallestUnit","time",On);return di(n,{hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[i],!1),
xn(Ku(g(this,nt),n,i,a))}equals(t){O(this,st);let r=Kn(t);return Gu(g(this,nt),g(r,nt))===0}toString(t=void 0){O(this,st);
let r=G(t),n=Bo(r),a=Kr(r,"trunc"),i=pr(r,"smallestUnit","time",void 0);if(i==="hour")throw new RangeError('smallestUnit\
 must be a time unit other than "hour"');let{precision:o,unit:s,increment:l}=Wo(i,n);return _m(Ku(g(this,nt),l,s,a),o)}toJSON(){
return O(this,st),_m(g(this,nt),"auto")}toLocaleString(t=void 0,r=void 0){return O(this,st),new Tr(t,r).format(this)}valueOf(){
ra("PlainTime")}static from(t,r=void 0){return Kn(t,r)}static compare(t,r){let n=Kn(t),a=Kn(r);return Gu(g(n,nt),g(a,nt))}};
Pn(Po,"Temporal.PlainTime");var Do=class{constructor(t,r,n="iso8601",a=1){let i=ce(t),o=ce(r),s=ir(n===void 0?"iso8601":
yt(n)),l=ce(a);Sa(i,o,l),Eg(this,{year:i,month:o,day:l},s)}get year(){return Tn(this,"year")}get month(){return Tn(this,
"month")}get monthCode(){return Tn(this,"monthCode")}get calendarId(){return O(this,_t),g(this,L)}get era(){return Tn(this,
"era")}get eraYear(){return Tn(this,"eraYear")}get daysInMonth(){return Tn(this,"daysInMonth")}get daysInYear(){return Tn(
this,"daysInYear")}get monthsInYear(){return Tn(this,"monthsInYear")}get inLeapYear(){return Tn(this,"inLeapYear")}with(t,r=void 0){
if(O(this,_t),!at(t))throw new TypeError("invalid argument");ci(t);let n=g(this,L),a=nr(n,g(this,ae),"year-month");return a=
ka(n,a,Er(n,t,["year","month","monthCode"],[],"partial")),ei(ko(n,a,$e(G(r))),n)}add(t,r=void 0){return O(this,_t),Vm("a\
dd",this,t,r)}subtract(t,r=void 0){return O(this,_t),Vm("subtract",this,t,r)}until(t,r=void 0){return O(this,_t),Lm("unt\
il",this,t,r)}since(t,r=void 0){return O(this,_t),Lm("since",this,t,r)}equals(t){O(this,_t);let r=co(t);return on(g(this,
ae),g(r,ae))===0&&nn(g(this,L),g(r,L))}toString(t=void 0){return O(this,_t),Rm(this,Fo(G(t)))}toJSON(){return O(this,_t),
Rm(this)}toLocaleString(t=void 0,r=void 0){return O(this,_t),new Tr(t,r).format(this)}valueOf(){ra("PlainYearMonth")}toPlainDate(t){
if(O(this,_t),!at(t))throw new TypeError("argument should be an object");let r=g(this,L);return tr(Qn(r,ka(r,nr(r,g(this,
ae),"year-month"),Er(r,t,["day"],[],[])),"constrain"),r)}static from(t,r=void 0){return co(t,r)}static compare(t,r){let n=co(
t),a=co(r);return on(g(n,ae),g(a,ae))}};function Tn(e,t){O(e,_t);let r=g(e,ae);return Ho(e).isoToDate(r,{[t]:!0})[t]}Pn(
Do,"Temporal.PlainYearMonth");var V1=Tr.prototype.resolvedOptions,Mo=class{constructor(t,r,n="iso8601"){if(arguments.length<
1)throw new TypeError("missing argument: epochNanoseconds is required");let a=yl(t),i=yt(r),{tzName:o,offsetMinutes:s}=Jn(
i);if(s===void 0){let l=fl(o);if(!l)throw new RangeError(`unknown time zone ${o}`);i=l.identifier}else i=wd(s);Ag(this,a,
i,ir(n===void 0?"iso8601":yt(n)))}get calendarId(){return O(this,we),g(this,L)}get timeZoneId(){return O(this,we),g(this,
Oe)}get year(){return Vt(this,"year")}get month(){return Vt(this,"month")}get monthCode(){return Vt(this,"monthCode")}get day(){
return Vt(this,"day")}get hour(){return Ga(this,"hour")}get minute(){return Ga(this,"minute")}get second(){return Ga(this,
"second")}get millisecond(){return Ga(this,"millisecond")}get microsecond(){return Ga(this,"microsecond")}get nanosecond(){
return Ga(this,"nanosecond")}get era(){return Vt(this,"era")}get eraYear(){return Vt(this,"eraYear")}get epochMilliseconds(){
return O(this,we),Mr(g(this,ne),"floor")}get epochNanoseconds(){return O(this,we),Bg(g(this,ne))}get dayOfWeek(){return Vt(
this,"dayOfWeek")}get dayOfYear(){return Vt(this,"dayOfYear")}get weekOfYear(){return Vt(this,"weekOfYear")?.week}get yearOfWeek(){
return Vt(this,"weekOfYear")?.year}get hoursInDay(){O(this,we);let t=g(this,Oe),r=Xr(this).isoDate,n=fr(r.year,r.month,r.
day+1),a=Yn(t,r),i=Yn(t,n);return vo(Fe.fromEpochNsDiff(i,a),"hour")}get daysInWeek(){return Vt(this,"daysInWeek")}get daysInMonth(){
return Vt(this,"daysInMonth")}get daysInYear(){return Vt(this,"daysInYear")}get monthsInYear(){return Vt(this,"monthsInY\
ear")}get inLeapYear(){return Vt(this,"inLeapYear")}get offset(){return O(this,we),Bu(An(g(this,Oe),g(this,ne)))}get offsetNanoseconds(){
return O(this,we),An(g(this,Oe),g(this,ne))}with(t,r=void 0){if(O(this,we),!at(t))throw new TypeError("invalid zoned-dat\
e-time-like");ci(t);let n=g(this,L),a=g(this,Oe),i=An(a,g(this,ne)),o=Xr(this),s={...nr(n,o.isoDate),...o.time,offset:Bu(
i)};s=ka(n,s,Er(n,t,["year","month","monthCode","day"],["hour","minute","second","millisecond","microsecond","nanosecond",
"offset"],"partial"));let l=G(r),c=yo(l),u=ol(l,"prefer"),d=qo(n,s,$e(l)),f=pi(s.offset);return Mt(dl(d.isoDate,d.time,"\
option",f,a,c,u,!1),a,n)}withPlainTime(t=void 0){O(this,we);let r=g(this,Oe),n=g(this,L),a=Xr(this).isoDate,i;return i=t===
void 0?Yn(r,a):Lt(r,Re(a,g(Kn(t),nt)),"compatible"),Mt(i,r,n)}withTimeZone(t){O(this,we);let r=rr(t);return Mt(g(this,ne),
r,g(this,L))}withCalendar(t){O(this,we);let r=Yo(t);return Mt(g(this,ne),g(this,Oe),r)}add(t,r=void 0){return O(this,we),
Ym("add",this,t,r)}subtract(t,r=void 0){return O(this,we),Ym("subtract",this,t,r)}until(t,r=void 0){return O(this,we),Um(
"until",this,t,r)}since(t,r=void 0){return O(this,we),Um("since",this,t,r)}round(t){if(O(this,we),t===void 0)throw new TypeError(
"options parameter is required");let r=typeof t=="string"?Aa("smallestUnit",t):G(t),n=ui(r),a=Kr(r,"halfExpand"),i=pr(r,
"smallestUnit","time",On,["day"]),o={day:1,hour:24,minute:60,second:60,millisecond:1e3,microsecond:1e3,nanosecond:1e3}[i];
if(di(n,o,o===1),i==="nanosecond"&&n===1)return Mt(g(this,ne),g(this,Oe),g(this,L));let s=g(this,Oe),l=g(this,ne),c=Xr(this),
u;if(i==="day"){let d=c.isoDate,f=fr(d.year,d.month,d.day+1),h=Yn(s,d),v=Yn(s,f),b=_.default.subtract(v,h);u=Fe.fromEpochNsDiff(
l,h).round(b,a).addToEpochNs(h)}else{let d=zu(c,n,i,a),f=An(s,l);u=dl(d.isoDate,d.time,"option",f,s,"compatible","prefer",
!1)}return Mt(u,s,g(this,L))}equals(t){O(this,we);let r=uo(t),n=g(this,ne),a=g(r,ne);return!!_.default.equal(_.default.BigInt(
n),_.default.BigInt(a))&&!!_g(g(this,Oe),g(r,Oe))&&nn(g(this,L),g(r,L))}toString(t=void 0){O(this,we);let r=G(t),n=Fo(r),
a=Bo(r),i=function(f){return Rn(f,"offset",["auto","never"],"auto")}(r),o=Kr(r,"trunc"),s=pr(r,"smallestUnit","time",void 0);
if(s==="hour")throw new RangeError('smallestUnit must be a time unit other than "hour"');let l=function(f){return Rn(f,"\
timeZoneName",["auto","never","critical"],"auto")}(r),{precision:c,unit:u,increment:d}=Wo(s,a);return Im(this,c,n,l,i,{unit:u,
increment:d,roundingMode:o})}toLocaleString(t=void 0,r=void 0){O(this,we);let n=G(r),a=Object.create(null);if(function(l,c,u,d){
if(c==null)return;let f=Reflect.ownKeys(c);for(let h=0;h<f.length;h++){let v=f[h];if(!u.some(b=>Object.is(b,v))&&Object.
prototype.propertyIsEnumerable.call(c,v)){let b=c[v];l[v]=b}}}(a,n,["timeZone"]),n.timeZone!==void 0)throw new TypeError(
"ZonedDateTime toLocaleString does not accept a timeZone option");if(a.year===void 0&&a.month===void 0&&a.day===void 0&&
a.era===void 0&&a.weekday===void 0&&a.dateStyle===void 0&&a.hour===void 0&&a.minute===void 0&&a.second===void 0&&a.fractionalSecondDigits===
void 0&&a.timeStyle===void 0&&a.dayPeriod===void 0&&a.timeZoneName===void 0&&(a.timeZoneName="short"),a.timeZone=g(this,
Oe),Om(a.timeZone))throw new RangeError("toLocaleString does not currently support offset time zones");let i=new Tr(t,a),
o=V1.call(i).calendar,s=g(this,L);if(s!=="iso8601"&&o!=="iso8601"&&!nn(o,s))throw new RangeError(`cannot format ZonedDat\
eTime with calendar ${s} in locale with calendar ${o}`);return i.format(Yr(g(this,ne)))}toJSON(){return O(this,we),Im(this,
"auto")}valueOf(){ra("ZonedDateTime")}startOfDay(){O(this,we);let t=g(this,Oe);return Mt(Yn(t,Xr(this).isoDate),t,g(this,
L))}getTimeZoneTransition(t){O(this,we);let r=g(this,Oe);if(t===void 0)throw new TypeError("options parameter is require\
d");let n=Rn(typeof t=="string"?Aa("direction",t):G(t),"direction",["next","previous"],On);if(n===void 0)throw new TypeError(
"direction option is required");if(Om(r)||r==="UTC")return null;let a=g(this,ne),i=n==="next"?kd(r,a):Hu(r,a);return i===
null?null:Mt(i,r,g(this,L))}toInstant(){return O(this,we),Yr(g(this,ne))}toPlainDate(){return O(this,we),tr(Xr(this).isoDate,
g(this,L))}toPlainTime(){return O(this,we),xn(Xr(this).time)}toPlainDateTime(){return O(this,we),Cr(Xr(this),g(this,L))}static from(t,r=void 0){
return uo(t,r)}static compare(t,r){let n=uo(t),a=uo(r),i=g(n,ne),o=g(a,ne);return _.default.lessThan(_.default.BigInt(i),
_.default.BigInt(o))?-1:_.default.greaterThan(_.default.BigInt(i),_.default.BigInt(o))?1:0}};function Xr(e){return Dr(g(
e,Oe),g(e,ne))}function Vt(e,t){O(e,we);let r=Xr(e).isoDate;return Ho(e).isoToDate(r,{[t]:!0})[t]}function Ga(e,t){return O(
e,we),Xr(e).time[t]}Pn(Mo,"Temporal.ZonedDateTime");var Ye=Object.freeze({__proto__:null,Duration:Co,Instant:Ro,Now:Kg,PlainDate:Io,
PlainDateTime:Oo,PlainMonthDay:No,PlainTime:Po,PlainYearMonth:Do,ZonedDateTime:Mo}),DL=class{toTemporalInstant(){return Yr(
zr(Date.prototype.valueOf.call(this)))}}.prototype.toTemporalInstant,Y1=[Ro,Io,Oo,Co,No,Po,Do,Mo];for(let e of Y1){let t=Object.
getOwnPropertyDescriptor(e,"prototype");(t.configurable||t.enumerable||t.writable)&&(t.configurable=!1,t.enumerable=!1,t.
writable=!1,Object.defineProperty(e,"prototype",t))}var jr=se(Le(),1);var De=se(Le(),1),p=se(Le(),1),Ft=se(Le(),1),ft=se(Le(),1);var tb=se(Zg(),1),rb=se(ey(),1),nb=se(ry(),1),ab=se(ay(),1),ib=se(oy(),1);var Id=class{add(t,r,n){if(typeof arguments[0]!="string")for(let a in arguments[0])this.add(a,arguments[0][a],arguments[1]);else
(Array.isArray(t)?t:[t]).forEach(function(a){this[a]=this[a]||[],r&&this[a][n?"unshift":"push"](r)},this)}run(t,r){this[t]=
this[t]||[],this[t].forEach(function(n){n.call(r&&r.context?r.context:r,r)})}},Od=class{constructor(t){this.jsep=t,this.
registered={}}register(...t){t.forEach(r=>{if(typeof r!="object"||!r.name||!r.init)throw new Error("Invalid JSEP plugin \
format");this.registered[r.name]||(r.init(this.jsep),this.registered[r.name]=r)})}},mr=class e{static get version(){return"\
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
rx=new Id;Object.assign(mr,{hooks:rx,plugins:new Od(mr),COMPOUND:"Compound",SEQUENCE_EXP:"SequenceExpression",IDENTIFIER:"\
Identifier",MEMBER_EXP:"MemberExpression",LITERAL:"Literal",THIS_EXP:"ThisExpression",CALL_EXP:"CallExpression",UNARY_EXP:"\
UnaryExpression",BINARY_EXP:"BinaryExpression",ARRAY_EXP:"ArrayExpression",TAB_CODE:9,LF_CODE:10,CR_CODE:13,SPACE_CODE:32,
PERIOD_CODE:46,COMMA_CODE:44,SQUOTE_CODE:39,DQUOTE_CODE:34,OPAREN_CODE:40,CPAREN_CODE:41,OBRACK_CODE:91,CBRACK_CODE:93,QUMARK_CODE:63,
SEMCOL_CODE:59,COLON_CODE:58,unary_ops:{"-":1,"!":1,"~":1,"+":1},binary_ops:{"||":1,"??":1,"&&":2,"|":3,"^":4,"&":5,"==":6,
"!=":6,"===":6,"!==":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,">>>":8,"+":9,"-":9,"*":10,"/":10,"%":10,"**":11},right_associative:new Set(
["**"]),additional_identifier_chars:new Set(["$","_"]),literals:{true:!0,false:!1,null:null},this_str:"this"});mr.max_unop_len=
mr.getMaxKeyLen(mr.unary_ops);mr.max_binop_len=mr.getMaxKeyLen(mr.binary_ops);var de=e=>new mr(e).parse(),nx=Object.getOwnPropertyNames(
class{});Object.getOwnPropertyNames(mr).filter(e=>!nx.includes(e)&&de[e]===void 0).forEach(e=>{de[e]=mr[e]});de.Jsep=mr;
var ax="ConditionalExpression",ix={name:"ternary",init(e){e.hooks.add("after-expression",function(r){if(r.node&&this.code===
e.QUMARK_CODE){this.index++;let n=r.node,a=this.gobbleExpression();if(a||this.throwError("Expected expression"),this.gobbleSpaces(),
this.code===e.COLON_CODE){this.index++;let i=this.gobbleExpression();if(i||this.throwError("Expected expression"),r.node=
{type:ax,test:n,consequent:a,alternate:i},n.operator&&e.binary_ops[n.operator]<=.9){let o=n;for(;o.right.operator&&e.binary_ops[o.
right.operator]<=.9;)o=o.right;r.node.test=o.right,o.right=r.node,r.node=n}}else this.throwError("Expected :")}})}};de.plugins.
register(ix);var hb=se(Le(),1),ve=se(Le(),1),wt=se(Le(),1),Ue=se(Le(),1),Ma=se(Le(),1),Tb=se(Le(),1);var ox=(e,t,r)=>{if(t.length===1&&t[0]===r){let n=!1;try{let a={};e(a)===a&&(n=!0)}catch{}if(n){let a;try{throw new Error}catch(i){
({stack:a}=i)}console.warn(`The result function returned its own inputs without modification. e.g
\`createSelector([state => state.todos], todos => todos)\`
This could lead to inefficient memoization and unnecessary re-renders.
Ensure transformation logic is in the result function, and extraction logic is in the input selectors.`,{stack:a})}}},sx=(e,t,r)=>{
let{memoize:n,memoizeOptions:a}=t,{inputSelectorResults:i,inputSelectorResultsCopy:o}=e,s=n(()=>({}),...a);if(!(s.apply(
null,i)===s.apply(null,o))){let c;try{throw new Error}catch(u){({stack:c}=u)}console.warn(`An input selector returned a \
different result when passed same arguments.
This means your output selector will likely run more frequently than intended.
Avoid returning a new reference inside your input selector, e.g.
\`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)\``,{arguments:r,firstInputs:i,secondInputs:o,
stack:c})}},lx={inputStabilityCheck:"once",identityFunctionCheck:"once"};function cx(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function ux(e,t=`\
expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function dx(e,t="expecte\
d all items to be functions, instead received the following types: "){if(!e.every(r=>typeof r=="function")){let r=e.map(
n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${r}]`)}}var sy=e=>Array.
isArray(e)?e:[e];function px(e){let t=Array.isArray(e[0])?e[0]:e;return dx(t,"createSelector expects all input-selectors\
 to be functions, but received the following types: "),t}function ly(e,t){let r=[],{length:n}=e;for(let a=0;a<n;a++)r.push(
e[a].apply(null,t));return r}var fx=(e,t)=>{let{identityFunctionCheck:r,inputStabilityCheck:n}={...lx,...t};return{identityFunctionCheck:{
shouldRun:r==="always"||r==="once"&&e,run:ox},inputStabilityCheck:{shouldRun:n==="always"||n==="once"&&e,run:sx}}};var VL=Symbol();var YL=Object.getPrototypeOf({});var hx=class{constructor(e){this.value=e}deref(){return this.value}},mx=typeof WeakRef<"u"?WeakRef:hx,gx=0,cy=1;function jl(){
return{s:gx,v:void 0,o:null,p:null}}function Ll(e,t={}){let r=jl(),{resultEqualityCheck:n}=t,a,i=0;function o(){let s=r,
{length:l}=arguments;for(let d=0,f=l;d<f;d++){let h=arguments[d];if(typeof h=="function"||typeof h=="object"&&h!==null){
let v=s.o;v===null&&(s.o=v=new WeakMap);let b=v.get(h);b===void 0?(s=jl(),v.set(h,s)):s=b}else{let v=s.p;v===null&&(s.p=
v=new Map);let b=v.get(h);b===void 0?(s=jl(),v.set(h,s)):s=b}}let c=s,u;if(s.s===cy)u=s.v;else if(u=e.apply(null,arguments),
i++,n){let d=a?.deref?.()??a;d!=null&&n(d,u)&&(u=d,i!==0&&i--),a=typeof u=="object"&&u!==null||typeof u=="function"?new mx(
u):u}return c.s=cy,c.v=u,u}return o.clearCache=()=>{r=jl(),o.resetResultsCount()},o.resultsCount=()=>i,o.resetResultsCount=
()=>{i=0},o}function Cd(e,...t){let r=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...a)=>{let i=0,o=0,s,l={},
c=a.pop();typeof c=="object"&&(l=c,c=a.pop()),cx(c,`createSelector expects an output function after the inputs, but rece\
ived: [${typeof c}]`);let u={...r,...l},{memoize:d,memoizeOptions:f=[],argsMemoize:h=Ll,argsMemoizeOptions:v=[],devModeChecks:b={}}=u,
T=sy(f),k=sy(v),x=px(a),R=d(function(){return i++,c.apply(null,arguments)},...T),N=!0,I=h(function(){o++;let q=ly(x,arguments);
if(s=R.apply(null,q),process.env.NODE_ENV!=="production"){let{identityFunctionCheck:J,inputStabilityCheck:B}=fx(N,b);if(J.
shouldRun&&J.run(c,q,s),B.shouldRun){let he=ly(x,arguments);B.run({inputSelectorResults:q,inputSelectorResultsCopy:he},{
memoize:d,memoizeOptions:T},arguments)}N&&(N=!1)}return s},...k);return Object.assign(I,{resultFunc:c,memoizedResultFunc:R,
dependencies:x,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>s,recomputations:()=>i,
resetRecomputations:()=>{i=0},memoize:d,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}var V=Cd(Ll),yx=Object.
assign((e,t=V)=>{ux(e,`createStructuredSelector expects first argument to be an object where each property is a selector\
, instead received a ${typeof e}`);let r=Object.keys(e),n=r.map(i=>e[i]);return t(n,(...i)=>i.reduce((o,s,l)=>(o[r[l]]=s,
o),{}))},{withTypes:()=>yx});var Jr=se(Le(),1),fw=se(Dn(),1),hw=se(Dn(),1);var gw=se(Le(),1),yw=se(Le(),1),bw=se(Dn(),1);var ht=se(Le(),1);var Ls=se(Le(),1),Jw=se(Le(),1);var ie=se(Le(),1),Mi=se(Le(),1);var Ui=se(Dn(),1);var Fi=se(Dn(),1);var Of=se(Dn(),1),gD=se(Hl(),1),Cf=se(Hl(),1),iT=se(Dn(),1),yD=se(Hl(),1);var Hc=se(Le(),1),Tt=se(Le(),1),Q=se(Le(),1);var D=se(Le(),1),ET=se(Le(),1);var mc=se(Wd(),1),AT=se(Wd(),1),Ze=se(Le(),1),C=se(Le(),1),Ce=e=>({left:e}),nc=Ce,$=e=>({right:e}),M=e=>"left"in e,Ae=e=>"\
right"in e;var Je=e=>{if(Ae(e))return e.right;throw typeof e.left=="string"?new Error(e.left):e.left},ap=(e,t)=>Ae(e)?e.right:t;var Ux=()=>Ye.Now.plainDateISO(),Ut=e=>e instanceof Ye.PlainDate,Fx=e=>Ye.PlainDate.from(e),kv=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/,
ns=e=>typeof e=="string"&&kv.test(e),ac=(e,t)=>typeof e=="string"?/^\d{4}-\d{2}-\d{2}$/.test(e)?Ye.PlainDate.from(e).toZonedDateTime(
{timeZone:t,plainTime:{hour:0}}):kv.test(e)?Ye.PlainDateTime.from(e).toZonedDateTime(t):e.includes("[")?Ye.ZonedDateTime.
from(e).withTimeZone(t):Ye.Instant.from(e).toZonedDateTimeISO(t):e instanceof Ye.Instant?e.toZonedDateTimeISO(t):e instanceof
Ye.ZonedDateTime?e.withTimeZone(t):e.toZonedDateTime({timeZone:t,plainTime:{hour:0}});var Bx=(e,t)=>Ye.PlainDate.compare(e,t);var Sv=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Wx=["Sun","Mon","Tue","Wed","Thu","Fri",
"Sat"],xp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Hd=["January","February","March","Ap\
ril","May","June","July","August","September","October","November","December"],ip=(e,t)=>{let r=e.toPlainDate(),n=t.toPlainDate();
return r.since(n,{largestUnit:"days"}).days},Ev=e=>{let t=["th","st","nd","rd"],r=e%100;return`${e}${t[(r-20)%10]||t[r]||
t[0]}`},_y=e=>Sv[e.dayOfWeek%7],Ei=e=>`${Ev(e.day)} ${xp[e.month-1]}`,fs=e=>`${Ev(e.day)} ${xp[e.month-1]} ${e.year}`,Hx=jr.union(
[jr.literal("weekdayShort"),jr.literal("dayOfMonth"),jr.literal("weekdayLong"),jr.literal("fullDate"),jr.literal("monthL\
ong"),jr.literal("monthShort"),jr.literal("monthNumber"),jr.literal("year"),jr.literal("monthYear")]),qx=(e,t,r={})=>{try{
return Vx(e,t,r)}catch{return String(e)}},Vx=(e,t,r={})=>{var n;let a=(n=r.timeZone)!=null?n:"Europe/London",i=ac(e,a);switch(t){case"\
weekdayShort":return Wx[i.dayOfWeek%7];case"dayOfMonth":return String(i.day);case"weekdayLong":return Sv[i.dayOfWeek%7];case"\
fullDate":return`${Hd[i.month-1]} ${i.day}, ${i.year}`;case"monthLong":return Hd[i.month-1];case"monthShort":return xp[i.
month-1];case"monthNumber":return String(i.month);case"year":return String(i.year);case"monthYear":return`${Hd[i.month-1]}\
 ${i.year}`}},Xl=e=>e.slice(11,16),$y=(e,t,r)=>{if(t===0)return"today";if(t>0)return t===1?"tomorrow":t<7?`on ${_y(e)}`:
t<=14?`${_y(e)} ${Ei(e)}`:e.year===r.year?Ei(e):fs(e);let n=-t;return n===1?"yesterday":n<7?`${n} days ago`:n<14?"1 week\
 ago":n<22?`${Math.floor(n/7)} weeks ago`:e.year===r.year?Ei(e):fs(e)},op=(e,t={})=>{try{return Yx(e,t)}catch{return String(
e)}},Yx=(e,t={})=>{var r,n;let a=(r=t.timeZone)!=null?r:"Europe/London",i=(n=t.now)!=null?n:Ye.Now.zonedDateTimeISO(a),o=ac(
e,a),s=ip(o,i);if(ns(e))return`${$y(o,s,i)}, ${Xl(e)}`;if(s>0)return $y(o,s,i);let l=Math.abs(o.epochMilliseconds-i.epochMilliseconds),
c=Math.floor(l/1e3),u=Math.floor(c/60),d=Math.floor(u/60),f=Math.floor(d/24),h=Math.floor(f/7);return c<45?"just now":c<
90?"1 minute ago":u<45?`${u} minutes ago`:u<90?"1 hour ago":d<6?`${Math.round(u/60)} hours ago`:s===0?"today":f<2?"yeste\
rday":f<7?`${f} days ago`:f<14?"1 week ago":f<22?`${h} weeks ago`:o.year===i.year?`${Ei(o)}`:`${fs(o)}`},zx=(e,t,r={})=>{
try{return Kx(e,t,r)}catch{return t?`${String(e)} \u2013 ${String(t)}`:String(e)}},Kx=(e,t,r={})=>{var n,a;let i=(n=r.timeZone)!=
null?n:"Europe/London",o=(a=r.now)!=null?a:Ye.Now.zonedDateTimeISO(i),s=ac(e,i);if(!t)return op(e,r);let l=ac(t,i);if(ip(
l,s)===0){let N=op(e,r);return ns(e)&&ns(t)?`${N}\u2013${Xl(t)}`:N}let c=Math.abs(ip(l,s))+1,u=c===1?"1 day":`${c} days`,
d=s.year,f=l.year,h=o.year,v=d!==h||d!==f,b=f!==h||d!==f,T=ns(e)?`, ${Xl(e)}`:"",k=ns(t)?`, ${Xl(t)}`:"",x=v?fs(s):Ei(s),
R=b?fs(l):Ei(l);return`${u}, from ${x}${T} to ${R}${k}`},Gx=(e,t,r,n)=>{let a=Jx(e),i=Xx(t),o=tA(n);if(!a||!i||!o||typeof r!=
"string")return;let s;try{s=a.toZonedDateTimeISO(r).toPlainDate()}catch{return}for(let l=0;l<=7;l++){let c=s.add({days:l});
if(!o.has(c.dayOfWeek))continue;let u=c.toZonedDateTime({timeZone:r,plainTime:i}).toInstant().epochMilliseconds;if(u>a.epochMilliseconds)
return u}},Jx=e=>{try{if(typeof e=="number")return Number.isFinite(e)?Ye.Instant.fromEpochMilliseconds(e):void 0;if(typeof e==
"string")return Ye.Instant.from(e)}catch{}},Zx=/^([01]\d|2[0-3]):([0-5]\d)$/,Xx=e=>{let t=typeof e=="string"?Zx.exec(e):
null;return t?new Ye.PlainTime(Number(t[1]),Number(t[2])):void 0},Qx={mon:1,tue:2,wed:3,thu:4,fri:5,sat:6,sun:7},eA=new Set(
[1,2,3,4,5,6,7]),tA=e=>{if(e==null)return eA;if(typeof e!="string")return;let t=e.split(",").map(n=>n.trim().toLowerCase()).
filter(n=>n.length>0);if(t.length===0)return;let r=new Set;for(let n of t){let a=Qx[n];if(a===void 0)return;r.add(a)}return r};var rA=(e,t)=>Xi(e)?e(t):e,ls=()=>!0,nA=e=>e instanceof Error,aA=e=>nA(e)?e.message:String(e),iA=e=>e===void 0?[]:Array.
isArray(e)?e:[e];var na=(e,t)=>e===t?0:e===void 0?1:t===void 0?-1:Ut(e)&&Ut(t)?Ye.PlainDate.compare(e,t):typeof e=="number"&&typeof t=="n\
umber"?e-t:typeof e=="string"&&typeof t=="string"?e.localeCompare(t):String(e).localeCompare(String(t));var xv={};var oe=e=>it.union([e,it.undefined]),Ie=oe(it.boolean),F=oe(it.string),yr=oe(it.number),Mn=it.record(it.string,it.unknown),
oA=it.array(Mn),sA=it.record(it.string,it.string),s6=it.record(it.string,it.boolean);var lA=Me.intersection([Me.type({version:Me.number,verticalId:Me.string,answers:Mn,derived:Me.type({entities:Me.array(Me.string),
features:Me.array(Me.string)})}),Me.partial({notes:Me.string})]),cA=Me.keyof({clone:null,orgGen:null,orgGenHighRisk:null}),
uA=Me.type({id:Me.string,label:Me.string,weight:Me.number,triggered:Me.boolean}),dA=Me.type({score:Me.number,factors:Me.array(
uA),strategy:cA}),l6=Me.intersection([lA,Me.type({risk:dA})]);var pA=function(e,t,r){if(r||arguments.length===2)for(var n=0,a=t.length,i;n<a;n++)(i||!(n in t))&&(i||(i=Array.prototype.
slice.call(t,0,n)),i[n]=t[n]);return e.concat(i||Array.prototype.slice.call(t))};function fA(e){return e}function Av(e,t,r,n,a,i,o,s,l){
switch(arguments.length){case 1:return e;case 2:return t(e);case 3:return r(t(e));case 4:return n(r(t(e)));case 5:return a(
n(r(t(e))));case 6:return i(a(n(r(t(e)))));case 7:return o(i(a(n(r(t(e))))));case 8:return s(o(i(a(n(r(t(e)))))));case 9:
return l(s(o(i(a(n(r(t(e))))))));default:{for(var c=arguments[0],u=1;u<arguments.length;u++)c=arguments[u](c);return c}}}
var Ap=function(e,t){var r=typeof e=="number"?function(n){return n.length>=e}:e;return function(){var n=Array.from(arguments);
return r(arguments)?t.apply(this,n):function(a){return t.apply(void 0,pA([a],n,!1))}}},hA=function(e){return e._tag==="L\
eft"},mA=function(e){return e._tag==="Right"};var gA=function(e){return{_tag:"Right",right:e}};function _v(e){return function(t,r){return e.map(t,function(){return r})}}
function yA(e){var t=_v(e);return function(r){return t(r,void 0)}}function vA(e){return function(t,r){return e.chain(t,function(n){
return e.map(r(n),function(){return n})})}}var $v=gA,bA=Ap(2,function(e,t){return ic(e)?e:t(e.right)}),Rv=function(e,t){return Av(e,TA(t))},wA=function(e,t){return Av(
e,SA(t))},_p="Either",TA=function(e){return function(t){return ic(t)?t:$v(e(t.right))}},Iv={URI:_p,map:Rv},c6=Ap(2,_v(Iv)),
u6=yA(Iv),kA=function(e){return function(t){return ic(t)?t:ic(e)?e:$v(t.right(e.right))}},SA=kA,EA={URI:_p,map:Rv,ap:wA,
chain:bA},xA={URI:_p,fromEither:fA},ic=hA,AA=mA;var d6=Ap(2,vA(EA)),p6={fromEither:xA.fromEither},cn=e=>Ft.union([e,Ft.array(e)]),_e=e=>{let t=r=>typeof r=="string";return new Ft.Type(
`lax(${e.name})`,t,(r,n)=>t(r)?Ft.success(r):Ft.failure(r,n),Ft.identity)};function sp(e){return e.length===0?"":e[0].context.map(r=>r.key).filter(Boolean).join(".")}function _A(e){if(e.length===
0)return"No errors";if(e.length===1){let a=e[0],i=sp(e);return`Invalid value${i?` at ${i}`:""}: ${a.message||a.value}`}let t={};
e.forEach(a=>{let i=sp([a]);t[i]||(t[i]=[]),t[i].push(a)});let r=Object.keys(t).length,n=e.length;return`${n} validation\
 error${n>1?"s":""} in ${r} location${r>1?"s":""}`}var $A=ft.type({type:ft.literal("static"),name:ft.string,value:ft.unknown}),RA=ft.type({type:ft.literal("dynamic"),name:ft.string,
formula:ft.string}),gc=ft.recursion("pluginParam",()=>ft.union([$A,RA,ft.type({type:ft.literal("complex"),params:ft.array(
gc)})])),oc=e=>e?.dataType!==void 0,IA=_e(p.union([p.literal("embedded"),p.literal("storage"),p.literal("realtime"),p.literal(
"callable")])),OA=_e(p.union([p.literal("list"),p.literal("value")])),CA=_e(p.union([p.literal("form"),p.literal("none")])),
Ov=_e(p.union([p.literal("always"),p.literal("problems")])),Cv=_e(p.union([p.literal("public"),p.literal("private")])),NA=_e(
p.union([p.literal("columns"),p.literal("grid"),p.literal("spatial"),p.literal("flow")])),PA=_e(p.union([p.literal("x"),
p.literal("y")])),DA=_e(p.union([p.literal("jpeg"),p.literal("png"),p.literal("webp")])),yc=_e(p.union([p.literal("small"),
p.literal("medium")])),Nv=_e(p.union([p.literal("inline"),p.literal("masterDetail")])),Pv=_e(p.union([p.literal("basic"),
p.literal("multiline"),p.literal("stringArray")])),$p=_e(p.union([p.literal("none"),p.literal("uppercase"),p.literal("lo\
wercase")])),MA=_e(p.union([p.literal("image"),p.literal("file"),p.literal("video"),p.literal("audio")])),Dv=_e(p.union(
[p.literal("integer"),p.literal("slider"),p.literal("decimal"),p.literal("money"),p.literal("intArray")])),Rp=_e(p.union(
[p.literal("date"),p.literal("datetime"),p.literal("time")])),jA=_e(p.union([p.literal("single"),p.literal("multiple")])),
Ip=_e(p.union([p.literal("select"),p.literal("radio"),p.literal("combobox")])),Mv=_e(p.union([p.literal("global"),p.literal(
"user"),p.literal("variant"),p.literal("group"),p.literal("all"),p.literal("inbox")])),jv=_e(p.union([p.literal("light"),
p.literal("dark"),p.literal("auto")])),Op=_e(p.union([p.literal("setUserProfile"),p.literal("triggerWorldcupSync"),p.literal(
"socialFollow"),p.literal("socialUnfollow"),p.literal("socialLike"),p.literal("socialUnlike"),p.literal("kickFromHome"),
p.literal("postWish"),p.literal("updateMyWish"),p.literal("answerReportQuestion")])),LA=_e(p.union([p.literal("contained"),
p.literal("outlined"),p.literal("text"),p.literal("menu"),p.literal("pill")])),UA=_e(p.union([p.literal("musicgen"),p.literal(
"minimax-music-2.5")])),FA=_e(p.literal("gpt-4o-transcribe")),BA=_e(p.union([p.literal("flux-schnell"),p.literal("nano-b\
anana-2")])),vc=_e(p.union([p.literal("claude-haiku-5-5"),p.literal("claude-haiku-4-5"),p.literal("claude-sonnet-5")])),
WA=_e(p.union([p.literal("none"),p.literal("menu"),p.literal("tabs")])),HA=_e(p.union([p.literal("onWrite"),p.literal("o\
nTimer")])),qA=_e(p.union([p.literal("repeat"),p.literal("once"),p.literal("grid")])),Lv=_e(p.union([p.literal("tiles"),
p.literal("bar"),p.literal("audioOnly"),p.literal("minimal")])),Cp=_e(p.union([p.literal("video"),p.literal("audio")])),
VA=_e(p.union([p.literal("anyone"),p.literal("admins")])),YA=_e(p.literal("Person")),Uv=_e(p.union([p.literal("variable"),
p.literal("text"),p.literal("number"),p.literal("boolean"),p.literal("temporal"),p.literal("parentRef"),p.literal("image"),
p.literal("imageUpload")])),f6=_e(p.union([p.literal("id"),p.literal("type"),p.literal("_scope"),p.literal("createdAt"),
p.literal("updatedAt"),p.literal("createdBy"),p.literal("updatedBy"),p.literal("createdByUid"),p.literal("updatedByUid"),
p.literal("isDeleted"),p.literal("_parent")])),zA=_e(p.union([p.literal("tabGroup"),p.literal("tab"),p.literal("folder")])),
KA=_e(p.union([p.literal("aiQuery"),p.literal("aiChat"),p.literal("fetchData"),p.literal("imageGeneration"),p.literal("a\
udioGeneration"),p.literal("transcribe"),p.literal("publishData"),p.literal("script")])),GA=p.partial({field:p.string,direction:p.union(
[p.literal("asc"),p.literal("desc")])}),JA=p.partial({startField:p.string,endField:p.string,axis:p.string,mode:qA,slots:p.string}),
Fv=p.partial({label:p.string,onPublishType:p.string,enabled:p.boolean,titleTemplate:p.string,bodyTemplate:p.string,clickPath:p.string,
onCreate:p.boolean,onUpdate:p.boolean,onDelete:p.boolean,condition:p.string}),Bv=p.partial({label:p.string,enabled:p.boolean,
trigger:HA,watchType:p.string,onDelete:p.boolean,targetType:p.string,targetId:p.string,condition:p.string,next:p.string,
rejectionReason:p.string,notifyTurnUidField:p.string,notifyTitleTemplate:p.string,notifyBodyTemplate:p.string,notifyClickPath:p.string,
notifyTo:p.string,notifyTitle:p.string,notifyBody:p.string,notifyKey:p.string,notifyClickVariant:p.string,smsTo:p.string,
smsBody:p.string,smsPrivateType:p.string,smsReadUids:p.string,dueAt:p.string,nextPrivate:p.string,privateType:p.string,privateReadUids:p.string,
endOfLife:p.boolean,archive:p.boolean,archiveType:p.string,archiveData:p.string,archiveId:p.string,perpetual:p.boolean,seed:p.string}),
Wv=p.partial({label:p.string,enabled:p.boolean,watchType:p.string,moveType:p.string,isBotTurn:p.string,privateType:p.string,
privateKey:p.string,privateReady:p.string,state:p.string,questions:p.string,moveId:p.string,move:p.string,fallbackMove:p.string,
delayMs:p.union([p.number,p.string]),minDelayMs:p.union([p.number,p.string]),maxDecisions:p.number,maxDailyDecisions:p.number,
journal:p.boolean}),ZA=p.partial({functionName:p.string,args:p.string}),Hv=p.partial({dataType:p.string,scope:Mv,groupKey:p.string}),
Np=p.partial({maxColumns:p.number,columnBreaks:p.array(p.number),axis:PA,mode:NA,minColumnWidth:p.number,columnWeights:p.array(
p.number),cols:p.union([p.number,p.string]),rows:p.union([p.number,p.string]),rowHeight:p.number}),Pp=p.partial({x:p.union(
[p.number,p.string]),y:p.union([p.number,p.string]),w:p.union([p.number,p.string]),h:p.union([p.number,p.string])}),Dp=p.partial(
{marginBottom:p.number,justifySelf:p.union([p.literal("left"),p.literal("center"),p.literal("right")]),overlay:p.union([
p.literal("topLeft"),p.literal("topRight"),p.literal("bottomLeft"),p.literal("bottomRight")]),overlayInset:p.number,overlayWidth:p.number,
maxWidth:p.number}),XA=p.partial({width:p.number,height:p.number}),hs=p.partial({bg:p.string,surface:p.string,accent:p.string,
text:p.string,mutedText:p.string,border:p.string}),qv=p.type({style:WA}),Mp=p.intersection([XA,p.partial({format:DA})]),
jp=p.type({expression:p.string,errorMessage:p.string}),QA=p.intersection([p.type({id:p.string,label:p.string}),p.partial(
{group:p.string})]),Vv=p.union([p.string,QA]),Yv=p.intersection([p.type({allowedChildTypes:p.array(p.string)}),p.partial(
{icon:p.string,color:p.string,category:p.string,label:p.string,labelField:p.string,detail:p.string,badge:p.string,badgeColor:p.string,
lockedFields:p.union([p.string,p.array(p.string)]),canEdit:p.union([p.boolean,p.string]),edit:CA,editScript:p.string})]),
bc=p.intersection([p.type({type:p.string}),p.partial({id:p.string})]),e_=p.union([Dv,p.undefined]),t_=p.type({x:p.number,
y:p.number}),r_=p.type({rotation:p.number,zoom:p.number,pan:t_}),zv=p.intersection([p.type({name:p.string}),p.partial({url:p.string,
ext:p.string,aiPrompt:p.string,previewUrl:p.string,editState:r_,takenAt:p.string})]),n_=p.intersection([p.type({name:p.string}),
p.partial({url:p.string,ext:p.string,previewUrl:p.string,takenAt:p.string})]),a_=p.union([zv,p.array(n_)]),i_=p.intersection(
[p.type({title:p.string}),p.partial({body:p.string,ok:p.string,cancel:p.string,destructive:p.boolean,info:p.boolean})]),
Kv=p.partial({params:p.array(p.string),script:p.string,confirm:i_}),o_=p.partial({type:p.string,idField:p.string}),Gv=p.partial(
{name:p.string,type:p.string,isList:p.boolean,multiline:p.boolean,variant:p.string,compute:p.string,isTransient:p.boolean,
description:p.string,fileNameFormula:p.string,aiEnabled:p.boolean,aiSystemPromptFormula:p.string,searchFormula:p.string}),
s_=p.intersection([p.type({name:p.string,fields:p.array(Gv)}),p.partial({icon:p.string,parent:o_,writeAccess:VA,keepDeleted:p.boolean,
wellKnown:YA})]),Jv=p.intersection([p.type({id:p.string,version:p.number,hash:p.string}),p.partial({omitted:p.array(p.string)})]),
l_=p.intersection([p.type({name:p.string,node:p.string,kind:OA}),p.partial({default:p.string})]),c_=p.type({name:p.string,
slot:p.string,fn:p.string,hostType:p.string}),Zv=p.intersection([p.type({id:p.string,version:p.number}),p.partial({hash:p.string,
slots:p.array(l_),seams:p.array(c_)})]),Ri=p.partial({dataType:p.string,sort:cn(GA),whereClause:p.string,source:IA,scope:Mv,
groupKey:p.string,callable:ZA,span:JA}),u_=p.intersection([p.type({name:p.string,type:p.string}),p.partial({actionLabel:p.string,
actionMenu:p.union([p.boolean,p.string]),actions:p.record(p.string,Kv),aiEnabled:p.boolean,aiSystemPromptFormula:p.string,
appLogo:p.string,args:p.string,audioSourceUrl:p.string,authDescription:p.string,authMode:Cv,authTitle:p.string,autoAdvance:p.boolean,
botActors:cn(Wv),canAdd:p.union([p.boolean,p.string]),canEdit:p.union([p.boolean,p.string]),collapsedByDefault:p.union([
p.boolean,p.string]),collapsible:p.union([p.boolean,p.string]),color:p.string,compute:p.unknown,containerStyle:Dp,contentMaxWidth:p.number,
customCss:p.string,data:Ri,deepHelp:p.string,displayMode:Lv,displayName:p.string,durationSec:p.union([p.number,p.string]),
examples:p.array(p.string),feature:Zv,fetchUrl:p.string,fieldType:p.union([Uv,p.string]),finishLabel:p.string,focusIdentity:p.string,
format:p.union([Rp,p.string]),formConfig:Hv,functionName:Op,headerLogo:p.string,help:p.string,hidden:p.union([p.boolean,
p.string]),hideHeader:p.union([p.boolean,p.string]),hideNav:p.union([p.boolean,p.string]),hideTopBar:p.union([p.boolean,
p.string]),htmlTemplate:p.string,icon:p.string,identity:p.string,idiom:p.union([Ip,p.string]),idleDescription:p.string,idleTitle:p.string,
imageOutputOptions:Mp,imageSource:p.string,inputPlaceholder:p.string,isDerived:p.boolean,isOwnScope:p.boolean,isRecord:p.boolean,
isRepeating:p.boolean,isTransient:p.boolean,itemLabel:p.string,iterationLabel:p.string,label:p.string,language:p.string,
layout:Np,library:Jv,lyrics:p.string,max:p.union([p.number,p.string]),maxLength:p.union([p.number,p.string]),maxSizeMb:p.union(
[p.number,p.string]),maxTiles:p.union([p.number,p.string]),maxUserTurns:p.number,mediaMode:Cp,min:p.union([p.number,p.string]),
mockAudioUrl:p.string,mockEnabled:p.boolean,mockImageUrl:p.string,mockReplies:p.string,mockResultCount:p.number,mockResults:p.string,
mockTranscript:p.string,model:p.union([vc,p.string]),multiple:p.boolean,navigation:qv,nextLabel:p.string,noCreditsDescription:p.string,
noCreditsTitle:p.string,nodeTypes:p.record(p.string,Yv),notifications:cn(Fv),nounLabel:p.string,onSuccessNavigate:p.string,
orderField:p.string,orgLogin:p.boolean,pageSize:p.union([p.number,p.string]),parameters:p.string,pickerValues:p.union([p.string,
p.array(Vv)]),place:Pp,placeholder:p.string,placeholderIcon:p.string,pluginName:p.string,pluginParams:p.array(gc),prompt:p.string,
promptTemplate:p.string,publishDataType:p.string,publishScope:p.string,publishVariant:p.string,purpose:p.string,recordKey:p.string,
recordValue:p.string,refreshCallables:p.array(p.string),reorderable:p.union([p.boolean,p.string]),required:p.union([p.boolean,
p.string]),resultObjectType:p.string,returns:p.string,returnTypeHint:p.string,roomKey:p.string,rootType:p.string,runningDescription:p.string,
runningTitle:p.string,script:p.string,showCamera:p.boolean,showCommit:p.boolean,showEdit:p.boolean,showFilePicker:p.boolean,
showHeader:p.union([p.boolean,p.string]),showSearch:p.boolean,signInFirst:p.string,size:yc,sourceExpression:p.string,speakReplies:p.boolean,
speechLang:p.string,steeringChips:p.string,step:p.union([p.number,p.string]),submitObjectType:p.string,successMessage:p.string,
summary:p.string,syncBar:Ov,textTransform:$p,theme:jv,themeColors:hs,themeColorsDark:hs,transitions:cn(Bv),typeDescription:p.string,
userAvatarUid:p.string,validation:cn(jp),value:p.unknown,variant:p.string,voiceInput:p.boolean})]),h6=De.type({verticalId:De.string,
title:De.string,entities:De.array(De.string),seedSlots:De.array(De.string),labels:De.array(De.string)}),d_=De.keyof({light:null,
dark:null,auto:null}),p_=De.partial({labels:De.record(De.string,De.string),theme:De.partial({preset:d_,colors:hs}),entityRenames:De.record(
De.string,De.string),seedSlots:De.array(De.string)}),m6=De.intersection([De.type({appName:De.string}),p_]),Lp={dataSourceType:[
"embedded","storage","realtime","callable"],featureSlotKind:["list","value"],treeEditMode:["form","none"],syncBarMode:["\
always","problems"],authMode:["public","private"],mode:["columns","grid","spatial","flow"],axis:["x","y"],imageFormat:["\
jpeg","png","webp"],inputSize:["small","medium"],subsectionVariant:["inline","masterDetail"],textVariant:["basic","multi\
line","stringArray"],textTransform:["none","uppercase","lowercase"],fileVariant:["image","file","video","audio"],numberVariant:[
"integer","slider","decimal","money","intArray"],temporalVariant:["date","datetime","time"],pickerVariant:["single","mul\
tiple"],pickerIdiom:["select","radio","combobox"],dataScope:["global","user","variant","group","all","inbox"],themePreset:[
"light","dark","auto"],callableButtonFunction:["setUserProfile","triggerWorldcupSync","socialFollow","socialUnfollow","s\
ocialLike","socialUnlike","kickFromHome","postWish","updateMyWish","answerReportQuestion"],callableButtonVariant:["conta\
ined","outlined","text","menu","pill"],audioGenerationModel:["musicgen","minimax-music-2.5"],transcribeModel:["gpt-4o-tr\
anscribe"],imageGenerationModel:["flux-schnell","nano-banana-2"],textGenerationModel:["claude-haiku-5-5","claude-haiku-4\
-5","claude-sonnet-5"],navigationStyle:["none","menu","tabs"],transitionTrigger:["onWrite","onTimer"],spanMode:["repeat",
"once","grid"],videoDisplayMode:["tiles","bar","audioOnly","minimal"],mediaMode:["video","audio"],objectTypeWriteAccess:[
"anyone","admins"],wellKnownType:["Person"],fieldTypeBuiltin:["variable","text","number","boolean","temporal","parentRef",
"image","imageUpload"],recordMetaField:["id","type","_scope","createdAt","updatedAt","createdBy","updatedBy","createdByU\
id","updatedByUid","isDeleted","_parent"]};var Xv=new Set(Lp.fieldTypeBuiltin),f_=e=>Xv.has(e),g6=Lp.fieldTypeBuiltin.filter(f_);var h_=e=>{if(typeof e!="string")return[];let t=[];for(let r of e.split(",")){let n=r.trim();if(!n)continue;let a=n.indexOf(
":");if(a===-1){t.push({name:n});continue}let i=n.slice(0,a).trim(),o=n.slice(a+1).trim();i&&t.push(o?{name:i,type:o}:{name:i})}
return t},Ry=e=>h_(e).map(t=>t.name),m_="__interp";var wc="app",Ii="appNode",gr="tree",ms="screen",Tc="form",Es="flow",Fr="flowStep",kc="repeat",Sc="callableButton";var oa="content",xs="textInput",As="numberInput",Oi="variable",la="function",ca="const",_s="booleanInput",$s="temporalIn\
put",Rs="selectInput",Ci="fileInput",Up="pluginLeaf",Fp="mediaRoom",g_="videoRoom",Is="subsection",y_=["app","appNode","\
booleanInput","callableButton","const","content","fileInput","flow","flowStep","form","function","mediaRoom","numberInpu\
t","pluginLeaf","repeat","screen","selectInput","subsection","temporalInput","textInput","tree","variable"],v_=["appNode\
:folder","appNode:tab","appNode:tabGroup","flowStep:aiChat","flowStep:aiQuery","flowStep:audioGeneration","flowStep:fetc\
hData","flowStep:imageGeneration","flowStep:publishData","flowStep:script","flowStep:transcribe"],Bp={aiChat:{type:"flow\
Step",variant:"aiChat"},aiQuery:{type:"flowStep",variant:"aiQuery"},audioGeneration:{type:"flowStep",variant:"audioGener\
ation"},fetchData:{type:"flowStep",variant:"fetchData"},folder:{type:"appNode",variant:"folder"},imageGeneration:{type:"\
flowStep",variant:"imageGeneration"},publishData:{type:"flowStep",variant:"publishData"},script:{type:"flowStep",variant:"\
script"},tab:{type:"appNode",variant:"tab"},tabGroup:{type:"appNode",variant:"tabGroup"},transcribe:{type:"flowStep",variant:"\
transcribe"}},b_={form:["formConfig"],callableButton:["functionName","name"],tree:["nodeTypes","rootType"],variable:["na\
me"],function:["name"],const:["name","value"],mediaRoom:["roomKey"]},w_={form:{since:"2026-10",use:"inputs on a screen o\
r flow screen, saved by `publishData` / `updateData` in a script"}},T_={appNode:{submitObjectType:{since:"2026-10",use:"\
a declared action or a flow `script` step that calls `publishData({type, data: {...}})` with the inputs named explicitly"}},
"appNode:folder":{submitObjectType:{since:"2026-10",use:"a declared action or a flow `script` step that calls `publishDa\
ta({type, data: {...}})` with the inputs named explicitly"}},"appNode:tab":{submitObjectType:{since:"2026-10",use:"a dec\
lared action or a flow `script` step that calls `publishData({type, data: {...}})` with the inputs named explicitly"}},"\
appNode:tabGroup":{submitObjectType:{since:"2026-10",use:"a declared action or a flow `script` step that calls `publishD\
ata({type, data: {...}})` with the inputs named explicitly"}},screen:{submitObjectType:{since:"2026-10",use:"a declared \
action or a flow `script` step that calls `publishData({type, data: {...}})` with the inputs named explicitly"}},subsection:{
submitObjectType:{since:"2026-10",use:"a declared action or a flow `script` step that calls `publishData({type, data: {.\
..}})` with the inputs named explicitly"}}},k_={objectTypeField:{isList:{since:"2026-10",use:'`type: "list<T>"`'},multiline:{
since:"2026-10",use:'`variant: "multiline"` on a text field'}}},Qv={list:"subsection",videoRoom:"mediaRoom"},S_=e=>{var t;
return(t=Qv[e])!=null?t:e};var eb=e=>{var t;return(t=Bp[e])!=null?t:{type:e}};var y6=Object.fromEntries(Object.entries(Bp).map(([e,t])=>[`${t.type}:${t.variant}`,e]));var Iy="MatchExpression",Oy="MatchArm",lp="->",Cy=123,Ny=125,E_=44,x_=e=>e>=48&&e<=57||e>=65&&e<=90||e>=97&&e<=122||e===
36||e===95||e>=128,gi=e=>e.code,qd=e=>typeof e=="object"&&e!==null&&typeof e.type=="string",A_=(e,t)=>{if(qd(t)&&t.type===
"ConditionalExpression"){let r=t.test;if(qd(r)&&r.type==="BinaryExpression"&&r.operator===lp)return{type:Oy,test:r.left,
consequent:{type:"ConditionalExpression",test:r.right,consequent:t.consequent,alternate:t.alternate}}}return qd(t)&&t.type===
"BinaryExpression"&&t.operator===lp?{type:Oy,test:t.left,consequent:t.right}:e.throwError("Expected `condition -> expres\
sion` in match block")},__={name:"orgigglyMatch",init(e){e.addBinaryOp(lp,.5),e.hooks.add("gobble-token",function(r){if(this.
gobbleSpaces(),!this.expr.startsWith("match",this.index))return;let n=this.index+5;if(n<this.expr.length&&x_(this.expr.charCodeAt(
n)))return;let a=this.index;this.index=n,this.gobbleSpaces();let i;if(gi(this)!==Cy){let s=!1;try{s=this.gobbleExpression()}catch{
s=!1}if(this.gobbleSpaces(),!s||gi(this)!==Cy){this.index=a;return}i=s}this.index++;let o=[];for(;;){if(this.gobbleSpaces(),
gi(this)===Ny){this.index++;break}Number.isNaN(gi(this))&&this.throwError("Unclosed match block \u2014 expected `}`");let s=this.
gobbleExpression();if(s||this.throwError("Expected `condition -> expression` in match block"),o.push(A_(this,s)),this.gobbleSpaces(),
gi(this)===E_){this.index++;continue}if(gi(this)===Ny){this.index++;break}this.throwError("Expected `,` or `}` after mat\
ch arm")}o.length===0&&this.throwError("A match block needs at least one arm"),r.node=i?{type:Iy,scrutinee:i,arms:o}:{type:Iy,
arms:o}})}},Py="LetExpression",Dy=61,$_=62,ob=e=>e>=65&&e<=90||e>=97&&e<=122||e===36||e===95||e>=128,My=e=>ob(e)||e>=48&&
e<=57,Vd=e=>e.code,R_=e=>e,Xo=e=>e,I_=new Set(["??","||"]),yi=e=>{let t=R_(e);if(t.type==="BinaryExpression"&&t.operator===
";"){let[r,n]=yi(t.left),a=n?Xo({type:"BinaryExpression",operator:";",left:n,right:t.right}):t.right;return[r,a]}if(t.type===
"BinaryExpression"&&I_.has(String(t.operator))){let[r,n]=yi(t.left);return n?[r,Xo({...t,left:n})]:[e,void 0]}if(t.type===
"ConditionalExpression"){let[r,n]=yi(t.test);if(n)return[r,Xo({...t,test:n})];let[a,i]=yi(t.alternate);return i?[Xo({...t,
alternate:a}),i]:[e,void 0]}if(t.type==="ArrowFunctionExpression"){let[r,n]=yi(t.body);return n?[Xo({...t,body:r}),n]:[e,
void 0]}return[e,void 0]},O_={name:"orgigglyLet",init(e){e.hooks.add("gobble-token",function(r){if(this.gobbleSpaces(),!this.
expr.startsWith("let",this.index))return;let n=this.index+3;if(n<this.expr.length&&My(this.expr.charCodeAt(n)))return;let a=this.
index;this.index=n,this.gobbleSpaces();let i=this.index;if(!ob(Vd(this))){/^[^\s=]+\s*=(?![=>])/.test(this.expr.slice(this.
index))&&this.throwError("Expected a name after let"),this.index=a;return}for(;My(Vd(this));)this.index++;let o=this.expr.
slice(i,this.index);if(this.gobbleSpaces(),Vd(this)!==Dy){this.index=a;return}let s=this.expr.charCodeAt(this.index+1);if(s===
Dy||s===$_){this.index=a;return}this.index++;let l=this.gobbleExpression();l||this.throwError(`Expected an initialiser a\
fter let ${o} =`);let[c,u]=yi(l);r.node=u?{type:Py,id:o,init:c,body:u}:{type:Py,id:o,init:c}})}},cs=e=>e,gs=e=>typeof e==
"object"&&e!==null&&typeof e.type=="string",Wp=(e,t)=>e.type==="BinaryExpression"&&e.operator===t,C_=new Set(["||","&&",
"??"]),Ti=(e,t,r)=>({type:"BinaryExpression",operator:e,left:t,right:r}),cp=e=>{if(Wp(e,";")){let[t,r]=cp(cs(e.left));return[
t,r?Ti(";",r,e.right):cs(e.right)]}if(e.type==="ConditionalExpression"){let[t,r]=cp(cs(e.alternate));return r?[{...e,alternate:t},
r]:[e]}return[e]},up=(e,t)=>{if(!Wp(e,";"))return t(e);let r=up(cs(e.right),t);return r?Ti(";",e.left,r):void 0},jy=e=>Wp(
e,"=")?e:void 0,dp=e=>{if(e.type==="BinaryExpression"&&C_.has(String(e.operator))&&gs(e.left)){let t=String(e.operator),
r=up(e.left,n=>{let a=jy(n);return a?Ti("=",a.left,dp(Ti(t,a.right,e.right))):void 0});if(r)return r}if(e.type==="Condit\
ionalExpression"&&gs(e.test)){let[t,r]=cp(cs(e.alternate)),n=up(e.test,a=>{let i=jy(a);return i?Ti("=",i.left,dp({...e,test:i.
right,alternate:t})):void 0});if(n)return r?Ti(";",n,r):n}return e},pp=e=>{let t={...e};for(let r of Object.keys(e)){if(r===
"parent")continue;let n=e[r];gs(n)?t[r]=pp(n):Array.isArray(n)&&(t[r]=n.map(a=>gs(a)?pp(a):a))}return dp(t)},N_={name:"o\
rgigglyAssign",init(e){e.hooks.add("after-all",function(r){gs(r.node)&&(r.node=pp(r.node))})}},P_=()=>{de._orgigglyTemplatePluginRegistered||
(de.plugins.register(ib.default),de._orgigglyTemplatePluginRegistered=!0),de._orgigglyObjectPluginRegistered||(de.plugins.
register(rb.default),de._orgigglyObjectPluginRegistered=!0),de._orgigglyRegexPluginRegistered||(de.plugins.register(nb.default),
de._orgigglyRegexPluginRegistered=!0),de._orgigglySpreadPluginRegistered||(de.plugins.register(ab.default),de._orgigglySpreadPluginRegistered=
!0),de._orgigglyArrowPluginRegistered||(de.plugins.register(tb.default),de._orgigglyArrowPluginRegistered=!0),de._orgigglyAtUnaryRegistered||
(de.addUnaryOp("@"),de._orgigglyAtUnaryRegistered=!0),de._orgigglysemicolonRegistered||(de.addBinaryOp(";",1),de._orgigglysemicolonRegistered=
!0),de._orgigglyAssignmentRegistered||(de.addBinaryOp("=",2,!0),de._orgigglyAssignmentRegistered=!0),de._orgigglyNullishCoalescingRegistered||
(de.addBinaryOp("??",1),de._orgigglyNullishCoalescingRegistered=!0),de._orgigglyMatchPluginRegistered||(de.plugins.register(
__),de._orgigglyMatchPluginRegistered=!0),de._orgigglyLetPluginRegistered||(de.plugins.register(O_),de._orgigglyLetPluginRegistered=
!0),de._orgigglyAssignPluginRegistered||(de.plugins.register(N_),de._orgigglyAssignPluginRegistered=!0)};P_();var sc=e=>e.
type==="Literal",xi=e=>e.type==="BinaryExpression",Ec=e=>e.type==="CallExpression",Ar=e=>e.type==="Identifier",ys=e=>e.type===
"MemberExpression",sb=e=>e.type==="ThisExpression",lb=e=>e.type==="UnaryExpression",Hp=e=>e.type==="ConditionalExpressio\
n";var D_=e=>e.type==="Compound",cb=e=>e.type==="ArrayExpression",ub=e=>e.type==="TemplateLiteral",M_=e=>e.type==="TaggedTe\
mplateExpression",db=e=>e.type==="ObjectExpression",Ly=e=>e&&e.type==="SpreadElement",pb=e=>e.type==="ArrowFunctionExpre\
ssion",j_=e=>e.type==="MatchExpression",fb=e=>e.type==="LetExpression",Uy=e=>typeof e=="object"&&e!==null&&"type"in e,L_=e=>{
let t=e;for(;t.parent;)t=t.parent;let r=t._source;return r||""},U_=e=>L_(e).slice(e.start,e.end),vt=(e,t,r,n)=>{let a=e;
if(a.parent=n,Ar(e)){let i=t.indexOf(e.name,r),o=i+e.name.length;return a.start=i,a.end=o,{start:i,end:o}}if(sc(e)){let i=e.
raw;if(i){let c=t.indexOf(i,r),u=c+i.length;return a.start=c,a.end=u,{start:c,end:u}}let o=String(e.value),s=t.indexOf(o,
r),l=s+o.length;return a.start=s,a.end=l,{start:s,end:l}}if(xi(e)){let i=vt(e.left,t,r,a),o=vt(e.right,t,i.end,a);return a.
start=i.start,a.end=o.end,{start:i.start,end:o.end}}if(lb(e)){let i=t.indexOf(e.operator,r),o=vt(e.argument,t,i+e.operator.
length,a);return a.start=i,a.end=o.end,{start:i,end:o.end}}if(Ec(e)){let i=vt(e.callee,t,r,a),o=i.end;for(let c of e.arguments)
o=vt(c,t,o,a).end;let l=t.indexOf(")",o)+1;return a.start=i.start,a.end=l,{start:i.start,end:l}}if(ys(e)){let i=vt(e.object,
t,r,a);if(e.computed){let o=vt(e.property,t,i.end,a),l=t.indexOf("]",o.end)+1;return a.start=i.start,a.end=l,{start:i.start,
end:l}}else{let o=vt(e.property,t,i.end,a);return a.start=i.start,a.end=o.end,{start:i.start,end:o.end}}}if(Hp(e)){let i=vt(
e.test,t,r,a),o=vt(e.consequent,t,i.end,a),s=vt(e.alternate,t,o.end,a);return a.start=i.start,a.end=s.end,{start:i.start,
end:s.end}}if(cb(e)){let i=t.indexOf("[",r),o=i+1;for(let c of e.elements)c&&(o=vt(c,t,o,a).end);let l=t.indexOf("]",o)+
1;return a.start=i,a.end=l,{start:i,end:l}}if(db(e)){let i=t.indexOf("{",r),o=i+1;for(let c of e.properties){let u=c;u.key&&
(o=vt(u.key,t,o,a).end),u.value&&!u.shorthand&&(o=vt(u.value,t,o,a).end)}let l=t.indexOf("}",o)+1;return a.start=i,a.end=
l,{start:i,end:l}}if(ub(e)){let i=t.indexOf("`",r),o=i+1;for(let c of e.expressions)o=vt(c,t,o,a).end;let l=t.indexOf("`",
o)+1;return a.start=i,a.end=l,{start:i,end:l}}if(sb(e)){let i=t.indexOf("this",r),o=i+4;return a.start=i,a.end=o,{start:i,
end:o}}if(D_(e)){let i=e.body||[];if(i.length===0)return a.start=r,a.end=r,{start:r,end:r};let o=r,s=r,l=r;for(let c=0;c<
i.length;c++){let u=vt(i[c],t,o,a);c===0&&(s=u.start),l=u.end,o=u.end}return a.start=s,a.end=l,{start:s,end:l}}{let i=-1,
o=r,s=r;for(let[l,c]of Object.entries(e))if(!(l==="type"||l==="parent")){if(Array.isArray(c)){for(let u of c)if(Uy(u)){let d=vt(
u,t,s,a);i===-1&&(i=d.start),o=d.end,s=d.end}}else if(Uy(c)){let u=vt(c,t,s,a);i===-1&&(i=u.start),o=u.end,s=u.end}}return i===
-1?(a.start=r,a.end=r,{start:r,end:r}):(a.start=i,a.end=o,{start:i,end:o})}},F_=e=>{let t=de(e);return vt(t,e,0),t._source=
e,t},Da="@",B_=(e,t,r)=>{if(hb.string.is(e)){let a=e.startsWith(Da);if(a){let i=mb(e);return{isFormula:a,value:i,targetCodec:t,
name:r}}}return{isFormula:!1,value:e,targetCodec:t,name:r}},mb=e=>e.slice(Da.length).trim(),qp=e=>e.startsWith(Da)?mb(e):
e;var gb=e=>!e.startsWith(Da)&&e.includes("${"),Vp=e=>{if(!gb(e))return e;let t=e.trim();return t.length>1&&t.startsWith("\
`")&&t.endsWith("`")?Da+e:`${Da}\`${W_(e)}\``},W_=e=>{let t="",r=0,n=o=>{for(t+=e[r++];r<e.length&&e[r]!==o;)e[r]==="\\"&&
(t+=e[r++]),r<e.length&&(t+=e[r++]);r<e.length&&(t+=e[r++])},a=()=>{let o=1;for(;r<e.length;){let s=e[r];if(s==="'"||s===
'"')n(s);else if(s==="`")t+=e[r++],i(!0);else if(s==="{"&&o++,s==="}"&&o--,t+=e[r++],o===0)return}},i=o=>{for(;r<e.length;){
let s=e[r];if(s==="\\")t+=e[r++],r<e.length&&(t+=e[r++]);else if(s==="`"){if(o){t+=e[r++];return}t+="\\`",r++}else s==="\
$"&&e[r+1]==="{"?(t+="${",r+=2,a()):t+=e[r++]}};return i(!1),t};var H_=ve.union([ve.literal(xs),ve.literal(_s),ve.literal(As),ve.literal($s),ve.literal(Rs),ve.literal(Ci),ve.literal(Up),
ve.literal(Tc),ve.literal(Es),ve.literal(Fr),ve.literal(kc),ve.literal(Sc),ve.literal(wc),ve.literal(Ii),ve.literal(ms),
ve.literal(gr),ve.literal(Oi),ve.literal(la),ve.literal(ca),ve.literal(oa),ve.literal(Is),ve.literal(Fp),ve.literal(g_)]),
q_=ve.recursion("node",()=>ve.intersection([ve.record(ve.string,ve.unknown),ve.partial({children:ve.array(q_)})])),V_={type:"\
app",name:""},Y_={};var z_={include:ls,traverseChildren:ls,traverseParent:ls},xc={...z_,direction:"forward"},Bn=e=>({...xc,...e});var K_=wt.union([wt.literal("before"),wt.literal("after"),wt.literal("into")]),G_=wt.union([wt.literal("top"),wt.literal(
"bottom"),wt.literal("center")]),J_=wt.type({target:wt.string,action:K_,position:G_}),b6=wt.type({currentDropZone:wt.union(
[wt.undefined,J_]),src:wt.string}),Z_=Ue.keyof({html:null,sandboxed:null}),yb=Ue.keyof({spotify:null}),X_=Ue.partial({name:Ue.string,
type:Ue.string,description:Ue.string,exampleValue:Ue.string,default:Ue.string}),Q_=Ue.intersection([Ue.type({name:Ue.string,
parameters:Ue.array(X_),htmlTemplate:Ue.string}),Ue.partial({icon:Ue.string,color:Ue.string,description:Ue.string,image:zv,
runtime:Z_,embedsThirdPartyMedia:Ue.boolean,connections:Ue.array(yb),widgetOwner:Ue.string,widgetVersion:Ue.number})]);var e$=Ma.intersection([Ma.type({name:Ma.string,type:Ma.string}),Gv]);var t$=new Set(Lp.recordMetaField),Os=(...e)=>new Set(e),r$=Os("id"),n$=Os("createdAt","updatedAt","createdBy","updatedB\
y"),a$=Os("createdByUid","updatedByUid"),w6=Os("type","_scope","isDeleted"),T6=Os("_parent");var k6=new Set([...r$,...n$,...a$]),i$=([e,t])=>({...t,name:e}),o$=e=>!!e[1],Yp=e=>Object.entries(e).filter(o$).map(i$),
et=(e,t,r)=>(n={})=>({name:"",type:e,...n,...t,children:r?Yp(r):void 0}),Br=(e,t)=>(r={},n={})=>{let a=Yp(r),i=n.submitObjectType?
vb():[],o=[...a,...i];return{name:"",type:e,...t,...n,children:o.length>0?o:void 0}},Yd=et(Oi),vb=()=>Yp({id:Yd(),createdAt:Yd(),
createdBy:Yd()}),bb=Br(wc),S6=Br(Ii),E6=Br(Ii,{variant:"tabGroup"}),x6=Br(Ii,{variant:"tab"}),A6=Br(Ii,{variant:"folder"}),
_6=Br(ms),$6=Br(Is),R6=Br(Tc),I6=Br(Es),O6=Br(kc,{isRepeating:!0}),C6=et(Fr),N6=et(Fr,{variant:"aiQuery"}),P6=et(Fr,{variant:"\
aiChat"}),D6=et(Fr,{variant:"fetchData"}),M6=et(Fr,{variant:"imageGeneration"}),j6=et(Fr,{variant:"audioGeneration"}),L6=et(
Fr,{variant:"transcribe"}),U6=et(Fr,{variant:"publishData"}),F6=et(Fr,{variant:"script"}),B6=et(Sc),W6=et(xs),H6=et(As),
q6=et(_s),V6=et($s),Y6=et(Rs),z6=et(Ci),K6=et(oa),Qo=et(Oi),G6=et(la),J6=et(ca),Z6=et(Up),X6=et(Fp),Q6=Br(Is,{isRepeating:!0,
variant:"masterDetail"}),eU=Br(Is,{isRepeating:!0,isRecord:!0,variant:"masterDetail"}),wb=et(gr,{isRepeating:!0},{value:Qo(),
expanded:Qo(),dragAndDropState:Qo(),isDrawerClosed:Qo(),leftPanelWidth:Qo()});var zp=(e,t=".")=>{let r=e.lastIndexOf(t),n=r===-1?"":e.slice(0,r),a=r===-1?e:e.slice(r+1);return[n,a]},s$=(e,t=".")=>{let r=e.
indexOf(t),n=r===-1?e:e.slice(0,r),a=r===-1?"":e.slice(r+1);return[n,a]},xr=(e,t=".")=>e.filter(Boolean).join(t),l$=e=>yu(
e,/(?=[A-Z])/).map(t=>xu(t)),kb=e=>l$(e).join(" ");var c$=e=>{switch(e){case xs:case As:case _s:case $s:case Rs:case Ci:case Up:return!0;default:return!1}},u$=e=>{switch(e){case wc:case Ii:case ms:case gr:case Tc:case Es:case kc:case Is:
return!0;default:return!1}},Sb=e=>{let t=[];return t.push(e),t.push(...Cs(e).flatMap(Sb)),t},Cs=e=>e.children||[],d$=(e,t)=>Eb(
e).filter(r=>r.name===t),p$=e=>{let t=new Map,r=(n,a)=>{t.set(n,a);for(let i of Cs(n))r(i,n)};return r(e,null),t},Eb=e=>xb(
e)?[e]:e.isOwnScope||e.isRepeating?[e]:[e,...Cs(e).flatMap(Eb)],Kp=(e,t,r)=>{let n=e[r.name];if(!n||n.length===1)return r.
name;let a=t.get(r);if(a===null)return r.name;if(a===void 0)throw new Error(`Node with name ${r.name} is not in this tre\
e`);return`${Kp(e,t,a)}$${r.name}`},lc=e=>u$(e.type),f$=e=>e.type==="form"||!!e.submitObjectType,xb=e=>!lc(e),Gp=e=>!!(e.
isRepeating||e.isOwnScope),lt=(e,t)=>t,Ac=(e,t,r)=>r,h$=(e,t,r)=>r,m$=(e,t,r,n)=>n,g$=(e,t,r)=>r,Ab=(e,t)=>t,y$=(e,t,r)=>r,
_b=(e,t,r)=>r,v$=(e,t)=>t,Ua=e=>e,Ns=V(Ua,Sb),rU=V(Ua,yn("compute")),b$=V(Ua,yn("name")),_c=V(Ns,e=>wn(e,yn("name"))),Jp=V(
Ua,p$),$b=V(Ns,_c,Jp,(e,t,r)=>Wt(e,n=>Kp(t,r,n))),Rb=V(Jp,Ab,(e,t)=>{var r;return(r=e.get(t))!=null?r:void 0}),jn=V(_c,Jp,
Ab,(e,t,r)=>Kp(e,t,r)),cc=V(_c,$b,lt,(e,t,r)=>{let n=t[r];return n?[n]:e[r]||[]}),vs=V(Ua,_c,$b,lt,(e,t,r)=>r,(e,t,r,n,a)=>{
let i=r[n];if(i)return $(i);let o=t[n];if(!o){let[,s]=s$(n,"$");return s?vs(e,s,a):nc(`Node with id ${n} not found`)}if(o.
length===1)return $(o[0]);if(!a){let s=Cs(e).find(c=>c.name===n);if(s)return $(s);let l=d$(e,n);return l.length===1?$(l[0]):
nc({matches:o.map(c=>jn(e,c))})}return vs(a,n)}),nU=V(vs,Je),aU=V(b$,kb),Ni=(e,t,r)=>V(Ua,n=>{let a=n[t];return a===void 0&&
r!==void 0&&(a=rA(r,n)),B_(a,e,t)}),w$=Ni(Tb.string,"nounLabel","Item"),T$=e=>{let{value:t,isFormula:r}=w$(e);return`${r?
t:`'${t}'`} + ' ' + ($index + 1)`},k$=V(Ua,T$),iU=Ni(Ie,"multiline"),oU=V(Ns,(e,t)=>t,(e,t)=>{let r=e.flatMap(n=>{var a;
return Ri.is(n.data)&&n.data.source===t?(a=n.data.dataType)!=null?a:[]:[]});return ya(r)}),sU=V(Ns,e=>{var t;let r=[],n=new Set;
for(let a of e){if(!Ri.is(a.data)||a.data.source!=="callable")continue;let i=a.data.dataType,o=a.data.callable;if(!i||!o?.
functionName)continue;let s=`${i}::${o.functionName}::${(t=o.args)!=null?t:""}`;n.has(s)||(n.add(s),r.push({typeName:i,functionName:o.
functionName,...o.args?{args:o.args}:{}}))}return r}),S$=e=>{if(e.type===gr){let r=e.nodeTypes;return r&&typeof r=="obje\
ct"?Object.keys(r):[]}let t=Ri.is(e.data)?e.data.dataType:void 0;return t?[t]:[]},E$=V(Ns,(e,t)=>t,(e,t)=>{var r,n;let a=new Map;
for(let o of e)if(Ri.is(o.data)&&o.data.source===t){let s=(r=o.data.scope)!=null?r:"global";for(let l of S$(o)){let c=(n=
a.get(l))!=null?n:new Set;s==="all"?(c.add("global"),c.add("user")):c.add(s),a.set(l,c)}}let i=[];for(let[o,s]of a)for(let l of s)
i.push({typeName:o,scope:l});return i}),x$=e=>e==="on"||e==="off"||e==="verify",A$=()=>{var e,t;if(typeof process>"u")return"\
on";let r=(e=process.env)==null?void 0:e.RENDER_MEMO;return x$(r)?r:((t=process.env)==null?void 0:t.JEST_WORKER_ID)!==void 0?
"verify":"on"},fp=A$();var _$=[],$$=[],Ps=e=>{var t;return(t=e.instance)!=null?t:Y_},Ds=e=>{var t,r;return(r=(t=e.instance)==null?void 0:t.data)!=
null?r:_$},Ms=e=>{var t,r;return(r=(t=e.instance)==null?void 0:t.lengths)!=null?r:$$},R$=e=>{let t={};for(let r of e)t[r.
pointer]=r;return t},Ib=()=>{let e=new WeakMap,t,r={};return n=>{if(n===t)return r;let a=e.get(n);return a||(a=R$(n),e.set(
n,a)),t=n,r=a,a}},Zp=Ib(),Xp=Ib(),Qe={DATA:1,LENGTH:2,CTX:3,DATA_ALL:4,LENGTH_ALL:5,CTX_ALL:6,REPO:7,CURSOR_ARGS:8,INSTANCE:9,
VOLATILE:10,CHILD:11},Na=Object.freeze([]),I$=Object.freeze([Qe.VOLATILE,void 0,void 0]),aa=[],Pi=0,pn=(e,t,r)=>{Pi>0&&aa.
push(e,t,r)},us=()=>{Pi>0&&aa.push(Qe.VOLATILE,void 0,void 0)},O$=()=>(Pi+=1,aa.length),C$=e=>{if(Pi-=1,aa.length===e)return Na;
let t=aa.slice(e);return aa.length=e,t},N$=e=>{Pi-=1,aa.length=e,us()},Ob=e=>{if(fp==="off")return{result:e(),deps:I$,seen:0};
let t=O$(),r;try{r=e()}catch(n){throw N$(t),n}return{result:r,deps:C$(t),seen:0}},P$=e=>{Pi>0&&e.deps!==Na&&aa.push(Qe.CHILD,
void 0,e)},D$={volatile:!0,data:Na,lengths:Na,ctx:Na,whole:Na},hp=new Map,mp=new Map,gp=new Map,ds=new Map,yp=0,zd=(e,t,r)=>e.
has(t)?Object.is(e.get(t),r):(e.set(t,r),!0),Cb=e=>{for(let t=0;t<e.length;t+=3){let r=e[t],n=e[t+2];switch(r){case Qe.CHILD:{
let a=n;if(a.seen===yp)break;if(a.seen=yp,!Cb(a.deps))return!1;break}case Qe.DATA:if(!zd(hp,e[t+1],n))return!1;break;case Qe.
LENGTH:if(!zd(mp,e[t+1],n))return!1;break;case Qe.CTX:if(!zd(gp,e[t+1],n))return!1;break;case Qe.VOLATILE:return!1;default:
if(ds.has(r)&&ds.get(r)!==n)return!1;ds.set(r,n)}}return!0},Yl=e=>{if(e.size===0)return Na;let t=[];for(let[r,n]of e)t.push(
r,n);return t},M$=e=>{yp+=1;try{return Cb(e)?{volatile:!1,data:Yl(hp),lengths:Yl(mp),ctx:Yl(gp),whole:Yl(ds)}:D$}finally{
hp.clear(),mp.clear(),gp.clear(),ds.clear()}},j$=(e,t,r)=>{var n;switch(e){case Qe.DATA_ALL:return Ds(r)===t;case Qe.LENGTH_ALL:
return Ms(r)===t;case Qe.CTX_ALL:return r.context===t;case Qe.REPO:return r.repo===t;case Qe.CURSOR_ARGS:return((n=r.instance)==
null?void 0:n.cursorArgs)===t;case Qe.INSTANCE:return r.instance===t;default:return!1}},L$=(e,t)=>{if(e.volatile)return!1;
let{data:r,lengths:n,ctx:a,whole:i}=e;for(let o=0;o<i.length;o+=2)if(!j$(i[o],i[o+1],t))return!1;if(r.length>0){let o=Zp(
Ds(t));for(let s=0;s<r.length;s+=2)if(o[r[s]]!==r[s+1])return!1}if(n.length>0){let o=Xp(Ms(t));for(let s=0;s<n.length;s+=
2)if(o[n[s]]!==n[s+1])return!1}if(a.length>0){let o=t.context;for(let s=0;s<a.length;s+=2)if(!Object.is(o?.[a[s]],a[s+1]))
return!1}return!0},U$=(e,t)=>{if(e.def!==t.def)return!1;let r=e.instance,n=t.instance;return r===n?!0:r?.cursor===n?.cursor&&
r?.navStack===n?.navStack&&r?.navStackArgs===n?.navStackArgs},Fy=e=>typeof e=="object"&&e!==null,Nb=(e,t)=>{if(Object.is(
e,t)||typeof e=="function"&&typeof t=="function")return!0;if(!Fy(e)||!Fy(t))return!1;if(e instanceof Error||t instanceof
Error)return e instanceof Error&&t instanceof Error&&e.message===t.message;if(Array.isArray(e)!==Array.isArray(t))return!1;
let r=Object.keys(e);if(r.length!==Object.keys(t).length)return!1;for(let n of r)if(!(n in t)||!Nb(e[n],t[n]))return!1;return!0},
F$=class extends Error{constructor(e){super(`Render memo returned a stale result at "${e}": a selector read state the re\
corder did not see. Read state through the accessors in basicSelectors.ts, or mark the evaluation volatile (#3038).`),this.
name="RenderMemoMismatch"}},zl=(e,t)=>{let r=Ob(()=>t(e));return{state:e,result:r.result,reads:M$(r.deps)}},B$=(e,t,r,n="")=>{
if(!e)return zl(t,r);if(e.state===t)return e;if(fp==="off"||!U$(e.state,t)||!L$(e.reads,t))return zl(t,r);if(fp==="verif\
y"){let a=zl(t,r);if(!Nb(e.result,a.result))throw new F$(n)}return e.state=t,e},Pb=[],K=e=>e;var Db=e=>(pn(Qe.INSTANCE,void 0,e.instance),Ps(e));var Ot=(e,t)=>{var r;let n=(r=e.context)==null?void 0:r[t];return pn(Qe.CTX,t,n),n},Qp=e=>e.def,Ln=e=>{let t=Ds(e);return pn(
Qe.DATA_ALL,void 0,t),t},ef=e=>{var t;return(t=Ps(e).navStack)!=null?t:Pb},Un=e=>{let t=Ms(e);return pn(Qe.LENGTH_ALL,void 0,
t),t},Mb=e=>{let t=Ds(e);return pn(Qe.DATA_ALL,void 0,t),Zp(t)},tf=e=>{let t=Ms(e);return pn(Qe.LENGTH_ALL,void 0,t),Xp(
t)},Ql=(e,t)=>{let r=Zp(Ds(e))[t];return pn(Qe.DATA,t,r),r},W$=(e,t)=>{let r=Xp(Ms(e))[t];return pn(Qe.LENGTH,t,r),r},rf=e=>Ps(
e).cursor||"",nf=e=>{let t=Ps(e).cursorArgs;return pn(Qe.CURSOR_ARGS,void 0,t),t},jb=e=>{var t;return(t=Ps(e).navStackArgs)!=
null?t:Pb},H$={objects:[]},ec=e=>(pn(Qe.REPO,void 0,e.repo),e.repo),q$=e=>{var t;return(t=ec(e))!=null?t:H$},By=e=>{let t=Ll(
(...n)=>Ob(()=>e(...n)));return Object.assign((...n)=>{let a=t(...n);return P$(a),a.result},{clearCache:t.clearCache,resultsCount:t.
resultsCount,resetResultsCount:t.resetResultsCount})},E=Cd({memoize:By,argsMemoize:By}),Lb="@@orgicore/INIT_APP",Ub="@@o\
rgicore/INIT_APP_INSTANCE",Fb="@@orgicore/UPDATE_DEF",Bb="@@orgicore/UPDATE_CONTEXT_DATA",Wb="@@orgicore/UPDATE_REPO",Hb="\
@@orgicore/UPDATE_VALUE",qb="@@orgicore/CLEAR_VALUE",Vb="@@orgicore/INSERT_SLOT",Yb="@@orgicore/SWAP_SLOT",zb="@@orgicor\
e/MOVE_SLOT",Kb="@@orgicore/SET_CURSOR",Gb="@@orgicore/PUSH_CURSOR",Jb="@@orgicore/POP_CURSOR",Zb="@@orgicore/MOVE_NODE",
Xb="@@orgicore/REMOVE_NODE",Qb="@@orgicore/CLEAR_SUBTREE",ew="@@orgicore/BULK_ACTION",tw="@@orgicore/LOAD_MORE",af="@@or\
gicore/SET_PAGE",V$=(e,t)=>({type:Lb,payload:{appDef:e,appInstance:t}}),Y$=e=>({type:Ub,payload:{appInstance:e}}),z$=e=>({
type:Fb,payload:{appDef:e}}),K$=e=>({type:Bb,payload:{data:e}}),G$=e=>({type:Wb,payload:{repo:e}}),rw=(e,t)=>({type:Hb,payload:{
pointerKey:e,value:t}}),nw=e=>({type:qb,payload:{pointerKey:e}}),aw=(e,t)=>({type:Vb,payload:{pointerKey:e,index:t}}),J$=(e,t,r)=>({
type:Yb,payload:{pointerKey:e,fromIndex:t,toIndex:r}}),Z$=(e,t)=>({type:zb,payload:{pointerKey:e,toIndex:t}}),iw=(e,t)=>({
type:Kb,payload:{pointerKey:e,args:t}}),X$=(e,t)=>({type:Gb,payload:{pointerKey:e,args:t}}),Q$=()=>({type:Jb}),eR=(e,t,r)=>({
type:Zb,payload:{pointerKey:e,toPointerKey:t,target:r}}),ow=e=>({type:Xb,payload:{pointerKey:e}}),sw=e=>({type:Qb,payload:{
pointerKey:e}}),tR=e=>({type:ew,payload:{actions:e}}),rR=e=>({type:tw,payload:{pointerKey:e}}),nR=(e,t)=>({type:af,payload:{
pointerKey:e,page:t}}),Wy={insertSlot:aw,removeNode:ow,updateValue:rw,clearValue:nw,clearSubtree:sw,setCursor:iw},Hy={initApp:V$,
initAppInstance:Y$,updateDef:z$,updateContextData:K$,updateRepo:G$,updateValue:rw,clearValue:nw,clearSubtree:sw,insertSlot:aw,
removeNode:ow,swapSlot:J$,moveSlot:Z$,setCursor:iw,pushCursor:X$,popCursor:Q$,moveNode:eR,bulkAction:tR,loadMore:rR,setPage:nR},
aR=e=>{let t={};for(let r in Hy){let n=Hy[r];t[r]=(...a)=>e(n(...a))}return t},lw=e=>{let{parent:t}=e;return[...t?lw(t):
[],e]},iR=e=>{let t=e.match(/^([\w\s()$]+)(?:\[(\d+)\])?$/);if(!t)throw new Error(`part "${e}" invalid syntax`);let[,r,n]=t;
return{nodeId:r,index:n!==void 0?Number(n):0}},of=e=>xr(uw(e).map(cw)),oR=e=>{let{scope:t,node:r,isIteration:n}=e,a=of(t);
return n?a:xr([a,jn(t.node,r)])},js=e=>{let{parent:t,node:r}=e;if(!t)return"";let n=jn(t.node,r);return xr([of(t),n])},cw=e=>{
let{parent:t,node:r,index:n}=e,a=t?jn(t.node,r):"";return Gp(r)?`${a}[${n}]`:a},sR=e=>({node:e,index:0,key:""}),qy=e=>e.
parent===void 0,uw=e=>{let{parent:t}=e;return[...t?uw(t):[],e]},dw=(e,t)=>e.parent===t.parent&&e.node===t.node,lR=(e,t)=>{
let r=t.find(n=>dw(e,n));return r?r.index:-1},cR=(e,t,r)=>{let n=t.map(a=>dw(e,a)?{...a,index:r}:a);return xr(n.map(cw))},
cU=yn("key"),uR=(e,t)=>{let{parent:r,node:n,key:a}=e,i=cc(n,t);if(i.length)return n===i[0]?{key:xr([r?.key,t]),isDeclared:!0}:
{key:xr([a,t]),isDeclared:!0};if(t.includes("$")){let o=t.slice(t.lastIndexOf("$")+1);if(cc(n,o).length)return{key:xr([a,
t]),isDeclared:!0}}return{key:xr([a,t]),isDeclared:!1}},Kd=(e,t,r)=>{let n=dR(e,t,r);return n?jn(e,n):r},dR=(e,t,r)=>{let n=cc(
e,r);if(n.length!==0)return n.length===1?n[0]:pw(e,t,r)},pw=(e,t,r)=>{let n=cc(t,r);if(n.length)return n[0];let a=Rb(e,t);
if(a)return pw(e,a,r)},pR=(e,t)=>{if(t==="")return $(sR(e));let[r,n]=zp(t),{nodeId:a,index:i}=iR(n),o=uc({def:e},r);if(M(
o))return o;let s=o.right,l=vs(e,a,s.node);if(M(l))return l;let c=l.right,u={parent:s,node:c,index:i,key:t},d=of(u);if(d!==
t){let f=uc({def:e},d);return M(f)?$(u):f}return $(u)},fR=(e,t)=>{let[r,n]=zp(t),a=n.endsWith("]"),o=uc({def:e},a?t:r);if(M(
o))return o;let s=o.right,l=a?$(s.node):vs(e,n,s.node);if(M(l))return l;let c=l.right,u={scope:s,node:c,isIteration:a,key:t},
d=oR(u);if(d!==t){let f=Ur({def:e},d);return M(f)?$(u):f}return $(u)},uc=E(Qp,lt,pR),Fn=E(uc,e=>{if(M(e))throw new Error(
`Invalid scope key: ${e.left}`);return e.right}),Ur=E(Qp,lt,fR),H=E(Ur,e=>{if(M(e))throw new Error(`Invalid pointer key:\
 ${e.left}`);return e.right}),sf=E(Qp,Ac,(e,t)=>H({def:e},t)),hR=E(H,yn("node")),lf=E(K,()=>"",H),cf=E(Fn,lw),sa=E(K,Fn,
Ac,(e,t,r)=>lR(t,cf(e,r))),mR=E(K,Fn,Ac,m$,(e,t,r,n)=>{let a=cf(e,r);return cR(t,a,n)}),tc=E(Fn,Ac,uR),as=(e,t,r)=>{let n=Ur(
e,t);if(M(n))return;let a=n.right.scope;for(;a;){let{key:i,isDeclared:o}=tc(e,a.key,r);if(o)return M(Ur(e,i))?void 0:i;a=
a.parent}},gR=e=>e.includes("[")||e.includes("."),yR=(e,t)=>{try{let r=Ur(e,t);return M(r)?void 0:r.right.key}catch{return}},
vR=(e,t,r)=>{if(typeof r!="object"||r===null||Array.isArray(r))throw new Error("setValues: expected an object of {fieldN\
ame: value}, e.g. setValues({a: b, b: a})");return Object.entries(r).map(([n,a])=>{let i=gR(n),o=i?yR(e,n):as(e,t,n);if(o===
void 0)throw new Error(i?`setValues: "${n}" is not a pointer key in this app \u2014 a key with [ or . is read from the app ro\
ot, like setAppValue (e.g. 'rows[0].qty')`:`setValues: no field named "${n}" is in scope here \u2014 a name must be declared \
on this node's scope or an enclosing one, like a formula read`);return a===void 0?Wy.clearValue(o):Wy.updateValue(o,a)})};var Di=(e,t)=>{let r=(0,hw.createContext)(t);return[r.Provider,()=>{let i=(0,fw.useContext)(r);if(i===void 0){if(t)return t;
throw new Error(`${e}Context not found`)}return i},r]},mw=(e,t)=>{let r=e.length,n=t.length;if(r===0)return n;if(n===0)return r;
let a=[];for(let i=0;i<=r;i++)a[i]=[i];for(let i=0;i<=n;i++)a[0][i]=i;for(let i=1;i<=r;i++)for(let o=1;o<=n;o++){let s=e[i-
1]===t[o-1]?0:1;a[i][o]=Math.min(a[i-1][o]+1,a[i][o-1]+1,a[i-1][o-1]+s)}return a[r][n]},Vy=e=>e.toLowerCase().trim().replace(
/^the\s+/i,"").replace(/\s+/g," "),bR=(e,t,r={})=>{if(e.length===0)return"none";let{correctThreshold:n=1,closeThreshold:a=3}=r,
i=Vy(e),o=Vy(t);if(i===o)return"correct";if(i.length===0)return"wrong";let s=mw(i,o),l=Math.max(1,Math.floor(o.length/10)),
c=n*l,u=a*l;return s<=c?"correct":s<=u?"close":"wrong"};var vi=class{constructor(e){this.html=e}toString(){return this.html}toJSON(){return this.html}},dc=e=>e instanceof vi,pc=e=>e.
replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),wR=e=>e instanceof
Ye.PlainDate,TR=e=>e instanceof Ye.ZonedDateTime,kR=e=>e instanceof Ye.Instant,pt=e=>gw.string.is(e)?e:dc(e)?e.html:wR(e)?
e.toString():TR(e)?e.toPlainDate().toString():kR(e)?e.toZonedDateTimeISO("UTC").toPlainDate().toString():Array.isArray(e)?
e.join(""):e===void 0?"":String(e),$c=(e,t,r="no context")=>Ae(e)?vw(e.right,t,r):e,vw=(e,t,r="no context")=>t.is(e)?$(e):
nc(`Type mismatch: ${JSON.stringify(e)} is not a ${t.name} (${r})`),SR=(e,t,r="no context")=>{if(!Ae(e))return e;let n=e.
right;if(t.is(n))return $(n);let a=t;return a===yw.string||a===F&&n!==void 0?$(pt(n)):nc(`Type mismatch: ${JSON.stringify(
n)} is not a ${t.name} (${r})`)},ER=e=>{let t={},r=[];for(let n in e){let a=e[n];M(a)?r.push(a.left):t[n]=a.right}return r.
length?{left:r}:{right:t}};var Te=e=>{let t=ER(e);if(M(t))throw new Error(t.left.join(`
`));return t.right};var[dU,pU]=Di("persistence"),[fU,hU]=Di("PersistenceKey","");var xR=e=>{let t=e;return()=>(t=t*1103515245+12345&2147483647,t/2147483647)},fc="0123456789abcdefghijklmnopqrstuvwxyzABC\
DEFGHIJKLMNOPQRSTUVWXYZ",AR=248,_R=()=>{let e=globalThis.crypto;if(!e?.getRandomValues)return Math.floor(Math.random()*fc.
length);let t=new Uint8Array(1);for(;;){e.getRandomValues(t);let r=t[0];if(r<AR)return r%fc.length}},$R=(e={})=>{let{length:t=8,
seed:r}=e;if(t<=0)throw new Error("Length must be greater than 0");let n=r!==void 0?(()=>{let i=xR(r);return()=>Math.floor(
i()*fc.length)})():_R,a="";for(let i=0;i<t;i++)a+=fc[n()];return a},RR=(e,{maxEntries:t,maxChars:r})=>{let n=new Map,a=0,
i=()=>{let s=n.keys().next();s.done||(n.delete(s.value),a-=s.value.length)};return Object.assign(s=>{let l=n.get(s);if(l!==
void 0||n.has(s))return l;let c=e(s);if(s.length>r)return c;for(;n.size>0&&(n.size>=t||a+s.length>r);)i();return n.set(s,
c),a+=s.length,c},{size:()=>n.size,chars:()=>a})},IR="23456789TJQKA",OR="shdc",CR=/^card_[shdc][2-9TJQKA]$/,NR=["high ca\
rd","pair","two pair","three of a kind","straight","flush","full house","four of a kind","straight flush"],PR=e=>{if(typeof e!=
"string"||!CR.test(e))throw new Error(`handRank: bad card id ${JSON.stringify(e)} \u2014 expected card_{s|h|d|c}{2-9|T|J|Q|K|\
A}`);return{id:e,suit:OR.indexOf(e[5]),rank:IR.indexOf(e[6])+2}},is={2:"two",3:"three",4:"four",5:"five",6:"six",7:"seve\
n",8:"eight",9:"nine",10:"ten",11:"jack",12:"queen",13:"king",14:"ace"},Oa=e=>e===6?"sixes":`${is[e]}s`,Yy=(e,t)=>{var r;
let n=e;for(let a=0;a<5;a++)n=n*15+((r=t[a])!=null?r:0);return n},zy=e=>{var t;let r=[...e].sort((f,h)=>h.rank-f.rank),n=new Map;
for(let f of r)n.set(f.rank,((t=n.get(f.rank))!=null?t:0)+1);let a=[...n.entries()].sort((f,h)=>h[1]-f[1]||h[0]-f[0]),i=e.
every(f=>f.suit===e[0].suit),o=a.map(([f])=>f),s=0;o.length===5&&(o[0]-o[4]===4?s=o[0]:o.join(",")==="14,5,4,3,2"&&(s=5));
let l=()=>a.flatMap(([f])=>r.filter(h=>h.rank===f));if(s>0){let f=s===5?[...r.slice(1),r[0]]:r,h=i?8:4;return{category:h,
rank:Yy(h,[s]),tiebreak:[s],ordered:f}}let c=a.map(([,f])=>f).join(""),u;c==="41"?u=7:c==="32"?u=6:i?u=5:c==="311"?u=3:c===
"221"?u=2:c==="2111"?u=1:u=0;let d=o;return{category:u,rank:Yy(u,d),tiebreak:d,ordered:l()}},DR=e=>{let t=e.tiebreak;switch(e.
category){case 8:return t[0]===14?"royal flush":`straight flush, ${is[t[0]]} high`;case 7:return`four of a kind, ${Oa(t[0])}`;case 6:
return`full house, ${Oa(t[0])} over ${Oa(t[1])}`;case 5:return`flush, ${is[t[0]]} high`;case 4:return`straight, ${is[t[0]]}\
 high`;case 3:return`three of a kind, ${Oa(t[0])}`;case 2:return`two pair, ${Oa(t[0])} and ${Oa(t[1])}`;case 1:return`pa\
ir of ${Oa(t[0])}`;default:return`${is[t[0]]}-high`}},MR=e=>{let t=e.length;if(t===5)return[e];if(t===6)return e.map((n,a)=>e.
filter((i,o)=>o!==a));let r=[];for(let n=0;n<t;n++)for(let a=n+1;a<t;a++)r.push(e.filter((i,o)=>o!==n&&o!==a));return r},
jR=e=>{if(!Array.isArray(e)||e.length<5||e.length>7){let i=Array.isArray(e)?`${e.length} cards`:typeof e;throw new Error(
`handRank: expected an array of 5\u20137 card ids, got ${i}`)}let t=e.map(PR),r=new Set;for(let i of t){if(r.has(i.id))throw new Error(
`handRank: duplicate card id ${i.id}`);r.add(i.id)}let n;for(let i of MR(t)){let o=zy(i);(!n||o.rank>n.rank)&&(n=o)}let a=n??
zy(t.slice(0,5));return{category:a.category,categoryName:NR[a.category],rank:a.rank,best:a.ordered.map(i=>i.id),label:DR(
a)}},uf={map:["it","i"],filter:["it","i"],forEach:["it","i","arr"],reduce:["acc","it","i"],times:["i"],every:["it","i"],
some:["it","i"],find:["it","i"],findIndex:["it","i"],count:["it","i"],groupBy:["it","i"],sumBy:["it","i"]},LR=e=>e.params?
e.params.filter(Ar).map(t=>t.name):null,df="var(--og-accent, currentColor)",ww="var(--og-border, rgba(127,127,127,.25))",
UR="var(--og-text, currentColor)",FR=e=>e!=null&&typeof e=="object"&&!Array.isArray(e),pf=e=>FR(e)?e:{},bs=e=>{if(typeof e==
"number")return Number.isFinite(e)?e:void 0;if(typeof e=="string"&&e.trim()!==""){let t=Number(e);return Number.isFinite(
t)?t:void 0}},Pa=(e,t)=>{let r=bs(e);return r!=null&&r>0?r:t},Tw=(e,t)=>{let r=bs(e),n=t===void 0?1:bs(t);return r==null||
n==null||n<=0?0:Math.min(1,Math.max(0,r/n))},BR=/[;{}<>"'\\]|url\(|expression\(/i,vp=e=>{if(typeof e!="string")return;let t=e.
trim();return t!==""&&t.length<=100&&!BR.test(t)?t:void 0},ws=(e,t)=>{var r;return(r=vp(e))!=null?r:t},WR=(e,t)=>{var r,
n;return(n=(r=vp(e))!=null?r:vp(t))!=null?n:""},ki=e=>Math.round(e*100)/100,kw=e=>`role="progressbar" aria-valuemin="0" \
aria-valuemax="100" aria-valuenow="${e}"`,HR=(e,t)=>{let r=pf(t),n=Math.round(Tw(e,r.max)*100),a=Pa(r.height,8),i=Pa(r.radius,
a/2),o=ws(r.color,df),s=ws(r.track,ww);return`<div ${kw(n)} style="height:${a}px;border-radius:${i}px;background:${s};ov\
erflow:hidden;"><div style="width:${n}%;height:100%;background:${o};"></div></div>`},qR=(e,t)=>{let r=pf(t),n=Tw(e,r.max),
a=Math.round(n*100),i=Pa(r.size,64),o=Math.min(Pa(r.stroke,8),i/2),s=ws(r.color,df),l=ws(r.track,ww),c=r.caption==null?`${a}\
%`:pc(String(r.caption)),u=i/2,d=ki((i-o)/2),f=ki(2*Math.PI*d),h=(b,T="")=>`<circle cx="${u}" cy="${u}" r="${d}"${T} sty\
le="fill:none;stroke-width:${o};${b}"/>`,v=n>0?h(`stroke:${s};stroke-linecap:round;stroke-dasharray:${ki(n*f)} ${f};`,` \
transform="rotate(-90 ${u} ${u})"`):"";return`<svg ${kw(a)} width="${i}" height="${i}" viewBox="0 0 ${i} ${i}" style="di\
splay:block;">`+h(`stroke:${l};`)+v+`<text x="${u}" y="${u}" text-anchor="middle" dominant-baseline="central" style="fil\
l:${UR};font-size:${ki(i*.24)}px;font-weight:600;">${c}</text></svg>`},VR=(e,t)=>{if(!Array.isArray(e))return"";let r=e.
flatMap(v=>{let b=bs(v);return b==null?[]:[b]});if(r.length<2)return"";let n=pf(t),a=bs(n.width),i=Pa(n.width,120),o=Pa(
n.height,32),s=Pa(n.strokeWidth,2),l=ws(n.color,df),c=Math.min(...r),u=Math.max(...r)-c,d=s/2,f=r.map((v,b)=>{let T=ki(b*
i/(r.length-1)),k=u===0?o/2:ki(d+(1-(v-c)/u)*(o-2*d));return`${T},${k}`}).join(" ");return`<svg role="img" aria-label="${`\
trend: ${r[0]} to ${r[r.length-1]}`}" width="${a!=null&&a>0?i:"100%"}" height="${o}" viewBox="0 0 ${i} ${o}" preserveAsp\
ectRatio="none" style="display:block;overflow:visible;"><polyline points="${f}" vector-effect="non-scaling-stroke" style\
="fill:none;stroke:${l};stroke-width:${s};stroke-linejoin:round;stroke-linecap:round;"/></svg>`},YR=e=>{var t,r,n;try{return $(
F_(e))}catch(a){let i=a,o=(t=i.message)!=null?t:"Parse error",s=(r=i.description)!=null?r:o,l=(n=i.index)!=null?n:-1;return Ce(
{message:o,description:s,source:e,index:l})}},Rc=RR(YR,{maxEntries:1e4,maxChars:4e6}),ff=e=>Lr(e)&&"__orgFunction"in e&&
e.__orgFunction===!0,zR=Object.prototype.hasOwnProperty,KR=Object.prototype,GR=Object.getPrototypeOf,Be=Array.isArray,Lr=e=>{
if(typeof e!="object"||e===null)return!1;let t=GR(e);return t===null||t===KR},rc=new Set,Ky=new Map,JR=e=>{let t=Ky.get(
e);if(t===void 0){let r=typeof e=="string"&&e.startsWith("@")?e.slice(1).trim():String(e??"");t={formula:r,parsed:Rc(r)},
typeof e=="string"&&Ky.set(e,t)}return t},Gy=new Map,ZR=e=>{if(typeof e!="string")return Ry(e);let t=Gy.get(e);return t===
void 0&&(t=Ry(e),Gy.set(e,t)),t},XR=()=>({map:new Map,ids:new WeakMap,next:{n:0}}),Jy=(e,t)=>{if(t===null)return"null";let r=typeof t;
if(r==="object"||r==="function"){let n=e.ids.get(t);return n===void 0&&(n=e.next.n++,e.ids.set(t,n)),"#"+n}return r+":"+
String(t)},Sw=e=>{e?.map.clear()},Ts=e=>Lr(e)&&"__closure"in e&&e.__closure===!0,Ew=(e,t)=>{var r;return{__closure:!0,params:(r=
LR(e))!=null?r:[],body:e.body,ctx:t}},Gd=new Set,ks=(e,t)=>{if(Gd.has(e))return $(void 0);let r={};for(let n=0;n<e.params.
length;n++)r[e.params[n]]=t[n];Gd.add(e);try{return ue(e.body,Ic(e.ctx,r),un)}finally{Gd.delete(e)}},xw=(e,t,r,n)=>{if(rc.
has(e.key))return $(void 0);let a=ZR(e.parameters),i={};for(let u=0;u<a.length;u++)i[a[u]]=t[u];let{formula:o,parsed:s}=JR(
e.compute);if(M(s))return Ce(bt(`Error in function body: ${o}`,n));let l=e.memoSafe===!0?r.memo:void 0,c;if(l){let u=r.dc(
"$data",un);c=e.key+"|"+Jy(l,u)+"|"+t.map(f=>Jy(l,f)).join(",");let d=l.map.get(c);if(d!==void 0)return d}rc.add(e.key);
try{let u=Ic(r,i);u.letBound=void 0;let d=ue(s.right,u,un);return l&&c!==void 0&&l.map.set(c,d),d}finally{rc.delete(e.key)}},
Jd=(e,t,r)=>{let n=[];for(let a of e){let i=ue(a,t,r);if(M(i))return i;n.push(i.right)}return $(n)},bt=(e,t)=>({message:e,
failingExpression:t}),QR=e=>{if(Ar(e))return e.name;if(ys(e)){let t=e.property;if(Ar(t))return t.name}return"function"},
Aw=(e,t,r,n)=>{var a;let i=e;if(Sw(r.memo),Ar(e))return(a=r.letBound)!=null&&a.has(e.name)?Ce(bt(`Cannot reassign let bi\
nding '${e.name}'`,i)):r.setter?(r.setter(e.name,t),$(void 0)):Ce(bt("Cannot assign: no mutable context available",i));if(ys(
e)){let o=ue(e.object,r,n);if(M(o))return o;let s=o.right;if(s==null||typeof s!="object"&&typeof s!="function")if(Ar(e.object)){
if(!r.setter)return Ce(bt("Cannot auto-create object: no mutable context available",i));s={},r.setter(e.object.name,s)}else
return Ce(bt("Cannot assign property of non-object",i));let l=bp(e,r.dc);if(M(l))return l;let c=l.right.property;return s[c]=
t,$(void 0)}return Ce(bt("Invalid assignment target: must be identifier or property access",i))},ue=(e,t,r=un)=>{var n,a,
i;let o=e;if(sc(e))return $(e.value);if(xi(e)){if(e.operator==="->")return Ce(bt("`->` is only valid inside a `match { }\
` block (as `condition -> expression`)",e));if(e.operator===";"){let c=ue(e.left,t,r);return M(c)?c:ue(e.right,t,r)}if(e.
operator==="="){let c=ue(e.right,t,r);if(M(c))return c;let u=c.right,d=Aw(e.left,u,t,r);return M(d)?d:$(u)}if(e.operator===
"&&"||e.operator==="||"||e.operator==="??"){let c=ue(e.left,t,r);if(M(c))return c;let u=c.right;return(e.operator==="&&"?
!u:e.operator==="||"?!!u:u!=null)?c:ue(e.right,t,r)}let s=ue(e.left,t,r);if(M(s))return s;let l=ue(e.right,t,r);if(M(l))
return l;try{return $(mI(e.operator)(s.right,l.right))}catch(c){return Ce(bt(String(c),e))}}if(lb(e)){let s=ue(e.argument,
t,r);if(M(s))return s;try{return $(gI(e.operator)(s.right))}catch(l){return Ce(bt(String(l),e))}}if(Hp(e)){let s=ue(e.test,
t,r);return M(s)?s:s.right?ue(e.consequent,t,r):ue(e.alternate,t,r)}if(fb(e)){if((n=t.letBound)!=null&&n.has(e.id))return Ce(
bt(`Cannot redeclare let binding '${e.id}'`,e));let s=ue(e.init,t,r);return M(s)?s:e.body?ue(e.body,$w(t,e.id,s.right),r):
$(s.right)}if(j_(e)){let s,l=e.scrutinee!==void 0;if(e.scrutinee!==void 0){let c=ue(e.scrutinee,t,r);if(M(c))return c;s=
c.right}for(let c of e.arms){if(Ar(c.test)&&c.test.name==="_")return ue(c.consequent,t,r);let u=ue(c.test,t,r);if(M(u))return u;
if(l?mf(s,u.right):!!u.right)return ue(c.consequent,t,r)}return $(void 0)}if(Ec(e)){let s={...r,memberLookupContexts:[]};
if(ys(e.callee)){let u=ue(e.callee.object,t,bi(s,!1));if(M(u))return u;let d=u.right,f=bp(e.callee,t.dc);if(M(f))return f;
let h=f.right.property,v=Zd(h,t.dc,bi(s,!0));if(Zy(v))return e.arguments.length>0?v(d,e.arguments[0],t):$(void 0);if(v===
os){if(e.arguments.length>0){let T=e.arguments.length>1?ue(e.arguments[1],t,s):$(void 0);return M(T)?T:os(d,e.arguments[0],
t,T.right)}return $(void 0)}let b;if(d!=null){if(b=d[h],Ts(b)){let T=Jd(e.arguments,t,s);return M(T)?T:ks(b,T.right)}if(typeof b==
"function"){let T=b.bind(d),k=[];for(let x of e.arguments){let R=ue(x,t,s);if(M(R))return R;k.push(R.right)}try{return $(
T(...k))}catch(x){let R=x instanceof Error?x.message:String(x);return Ce(bt(`Error invoking ${h}(): ${R}`,o))}}}if(typeof v==
"function"){let T=[d];for(let k of e.arguments){let x=ue(k,t,s);if(M(x))return x;T.push(x.right)}try{return $(v(...T))}catch(k){
let x=k instanceof Error?k.message:String(k);return Ce(bt(`Error invoking ${h}(): ${x}`,o))}}return $(void 0)}let l=ue(e.
callee,t,bi(s,!0));if(M(l))return l;let c=l.right;if(Ts(c)){let u=Jd(e.arguments,t,s);return M(u)?u:ks(c,u.right)}if(ff(
c)){if(rc.has(c.key))return $(void 0);let u=Jd(e.arguments,t,s);return M(u)?u:xw(c,u.right,t,e)}if(typeof c=="function"){
if(Zy(c)){let d=ue(e.arguments[0],t,s);return M(d)?d:c(d.right,e.arguments[1],t)}if(c===os){let d=ue(e.arguments[0],t,s);
if(M(d))return d;let f=e.arguments.length>2?ue(e.arguments[2],t,s):$(void 0);return M(f)?f:os(d.right,e.arguments[1],t,f.
right)}let u=[];for(let d of e.arguments){let f=ue(d,t,s);if(M(f))return f;u.push(f.right)}try{return $(c(...u))}catch(d){
let f=QR(e.callee),h=d instanceof Error?d.message:String(d);return Ce(bt(`Error invoking ${f}(): ${h}`,o))}}return $(void 0)}
if(sb(e))return $(t.thisContext);if(Ar(e))return $(Zd(e.name,t.dc,r));if(ys(e)){let{object:s}=e,l=bp(e,t.dc);if(M(l))return l;
let c=l.right,u=ue(s,t,hI(bi(r,!1),c));if(M(u))return u;let d=u.right;if(Be(d)){if(c.type==="computed"){let f=Number(c.property);
return isNaN(f)?$(void 0):$(d[f])}return $(d.map(f=>Lr(f)?f[c.property]:void 0))}if(Lr(d))return $(d[c.property]);if(Dt(
d)&&c.type!=="computed"&&c.property==="length")return $(d.length);if(d!=null&&typeof d=="object"){let f=d[c.property];return $(
typeof f=="function"?f.bind(d):f)}return $(void 0)}if(ub(e)){let s=[],{quasis:l,expressions:c}=e;for(let u=0;u<l.length;u++){
let d=l[u],f=(i=typeof d.value=="string"?d.value:(a=d.value)==null?void 0:a.cooked)!=null?i:"";if(s.push(f),u<c.length){
let h=ue(c[u],t,r);if(M(h))return h;s.push(pt(h.right))}}return $(s.join(""))}if(M_(e)){let s=ue(e.tag,t,bi(r,!0));if(M(
s))return s;let l=s.right;if(typeof l!="function")return $(void 0);let{quasis:c,expressions:u}=e.quasi,d=c.map(v=>{var b,
T;return(T=typeof v.value=="string"?v.value:(b=v.value)==null?void 0:b.cooked)!=null?T:""}),h=[Object.assign([...d],{raw:d.
slice()})];for(let v of u){let b=ue(v,t,r);if(M(b))return b;h.push(b.right)}return $(l(...h))}if(cb(e)){let s=[];for(let l of e.
elements)if(l===null)s.push(void 0);else if(Ly(l)){let c=ue(l.argument,t,r);if(M(c))return c;let u=c.right;Be(u)&&s.push(
...u)}else{let c=ue(l,t,r);if(M(c))return c;s.push(c.right)}return $(s)}if(db(e)){let s={},{properties:l}=e;for(let c of l){
if(Ly(c)){let h=ue(c.argument,t,r);if(M(h))return h;let v=h.right;Lr(v)?Object.assign(s,v):Be(v)&&v.forEach((b,T)=>{s[String(
T)]=b});continue}let u=c.key,d=!!c.computed,f;if(!d&&Ar(u))f=u.name;else if(!d&&sc(u))f=String(u.value);else{let h=ue(u,
t,r);if(M(h))return h;f=String(h.right)}if(c.shorthand)s[f]=Zd(f,t.dc,r);else{let h=ue(c.value,t,r);if(M(h))return h;s[f]=
h.right}}return $(s)}return pb(e)?$(Ew(e,t)):Ce(bt(`Unsupported expression: ${e.type}`,o))},bp=(e,t)=>{let{computed:r}=e,
n=eI(e,t);return M(n)?n:$({type:r?"computed":"static",property:n.right})},eI=(e,t)=>{let{property:r,computed:n}=e;if(!n&&
Ar(r))return $(r.name);let a=ue(r,{dc:t,setter:void 0});return M(a)?a:$(String(a.right))},Zd=(e,t,r)=>{let n=t(e,r);if(n!==
void 0&&(!r.isCall||Xi(n)||ff(n)||Ts(n)))return n;if(r.isCall){let a=Iw.get(e);if(a)return a;if(e==="reduce")return os}if(e in
hc&&!(!r.isCall&&_w.has(e)))return hc[e]},_w=new Set(["html","keys","values","entries","first","last","progressBar","pro\
gressRing","sparkline","pow","exp","log","sqrt"]),$w=(e,t,r)=>{var n;let a=Ic(e,{[t]:r});return a.letBound=new Set([...(n=
e.letBound)!=null?n:[],t]),a},Ic=(e,t)=>{let r=e.letBound;if(r){let n=Object.keys(t).filter(a=>r.has(a));if(n.length>0){
let a=new Set(r);for(let i of n)a.delete(i);r=a}}return{dc:Cc(e.dc,t),setter:e.setter,thisContext:e.thisContext,memo:e.memo,
asyncHosts:e.asyncHosts,syncHosts:e.syncHosts,letBound:r}},ua=(e,t,r)=>{var n;let a=(n=uf[r])!=null?n:[];if(pb(e)){let i=Ew(
e,t);return o=>ks(i,o)}if(Ar(e)&&!a.includes(e.name)){let i=ue(e,t,bi(un,!0));if(!M(i)&&Ts(i.right)){let o=i.right;return s=>ks(
o,s)}if(!M(i)&&ff(i.right)){let o=i.right;return s=>xw(o,s,t,e)}}return(i,o)=>{let s={};for(let l=0;l<a.length;l++)s[a[l]]=
i[l];return o&&Object.assign(s,o),ue(e,Ic(t,s),un)}},tI=(e,t,r)=>{if(!Dt(e))return $("");let n=ua(t,r,"forEach"),a=[],i=e.
split(`
`);for(let o=0;o<i.length;o++){let s=n([i[o],o,i]);if(M(s))return s;a.push(String(s.right))}return $(a.join(""))},rI=(e,t,r)=>{
if(!Be(e))return $([]);let n=ua(t,r,"filter"),a=[];for(let i=0;i<e.length;i++){let o=e[i],s=n([o,i]);if(M(s))return s;s.
right&&a.push(o)}return $(a)},nI=(e,t,r)=>{if(!Be(e))return $([]);let n=ua(t,r,"map"),a=[];for(let i=0;i<e.length;i++){let o=n(
[e[i],i]);if(M(o))return o;a.push(o.right)}return $(a)},os=(e,t,r,n)=>{if(!Be(e))return $(n);let a=ua(t,r,"reduce"),i=n;
for(let o=0;o<e.length;o++){let s=a([i,e[o],o]);if(M(s))return s;i=s.right}return $(i)},Oc=(e,t,r,n,a,i)=>{if(!Be(e))return $(
i);let o=ua(t,r,n);for(let s=0;s<e.length;s++){let l=e[s],c=o([l,s]);if(M(c))return c;let u=a(!!c.right,l,s);if(u)return $(
u.value)}return $(i)},aI=(e,t,r)=>Oc(e,t,r,"every",n=>n?void 0:{value:!1},!0),iI=(e,t,r)=>Oc(e,t,r,"some",n=>n?{value:!0}:
void 0,!1),oI=(e,t,r)=>Oc(e,t,r,"find",(n,a)=>n?{value:a}:void 0,void 0),sI=(e,t,r)=>Oc(e,t,r,"findIndex",(n,a,i)=>n?{value:i}:
void 0,-1),Rw=(e,t,r)=>{if(e){if(sc(e)&&Dt(e.value)){let n=e.value;return([a])=>$(Lr(a)?a[n]:void 0)}return ua(e,t,r)}},
lI=(e,t,r)=>{if(!Be(e))return $(0);if(!t)return $(e.length);let n=ua(t,r,"count"),a=0;for(let i=0;i<e.length;i++){let o=n(
[e[i],i]);if(M(o))return o;o.right&&a++}return $(a)},cI=(e,t,r)=>{var n;let a=Rw(t,r,"groupBy");if(!Be(e)||!a)return $({});
let i={};for(let o=0;o<e.length;o++){let s=a([e[o],o]);if(M(s))return s;if(s.right==null)continue;let l=pt(s.right);((n=
i[l])!=null?n:i[l]=[]).push(e[o])}return $(i)},uI=(e,t,r)=>{if(!Be(e))return $(0);let n=Rw(t,r,"sumBy"),a=0;for(let i=0;i<
e.length;i++){let o=n?n([e[i],i]):$(e[i]);if(M(o))return o;o.right!=null&&(a+=Number(o.right))}return $(a)},dI=(e,t,r)=>{
let n=Number(e);if(!bn(n)||isNaN(n)||n<0)return $([]);let a=ua(t,r,"times"),i=[];for(let o=0;o<n;o++){let s=a([o],{it:o});
if(M(s))return s;i.push(s.right)}return $(i)},Iw=new Map([["forEach",tI],["filter",rI],["map",nI],["times",dI],["every",
aI],["some",iI],["find",oI],["findIndex",sI],["count",lI],["groupBy",cI],["sumBy",uI]]),pI=new Set(Iw.values()),Zy=e=>typeof e==
"function"&&pI.has(e);var Ow=(e,t={},r)=>{let n=Rc(e);if(M(n))return n;let a=Nw(t);return r!==void 0&&(a.thisContext=r),ue(n.right,a,un)},fI=(e,t={},r)=>Je(
Ow(e,t,r)),un={memberLookupContexts:[],isCall:!1},hI=(e,t)=>({...e,memberLookupContexts:[t,...e.memberLookupContexts]}),
bi=(e,t)=>({...e,isCall:t}),mI=e=>{let t=bI[e];return t||(()=>`<<UNSUPPORTED_OPERATOR: ${e}>>`)},gI=e=>{let t=wI[e];return t||
(()=>`<<UNSUPPORTED_OPERATOR: ${e}>>`)},hf=(e,t)=>Ut(e)&&Ut(t)?e.equals(t):e===t,yI=(e,t)=>!hf(e,t),mf=(e,t)=>e==null&&t==
null?!0:hf(e,t),vI=(e,t)=>!mf(e,t),Kl=(e,t)=>e!=null&&t!=null,bI={"+":(e,t)=>Ut(e)&&bn(t)?e.add({days:t}):bn(e)&&Ut(t)?t.
add({days:e}):Dt(e)||Dt(t)?(e==null?"":String(e))+(t==null?"":String(t)):Ut(e)||Ut(t)?String(e)+String(t):Number(e)+Number(
t),"-":(e,t)=>Ut(e)&&bn(t)?e.subtract({days:t}):Ut(e)&&Ut(t)?e.since(t).total("days"):Number(e)-Number(t),"*":(e,t)=>Number(
e)*Number(t),"/":(e,t)=>Number(e)/Number(t),"%":(e,t)=>Number(e)%Number(t),"==":mf,"===":hf,"!=":vI,"!==":yI,">":(e,t)=>Kl(
e,t)&&na(e,t)>0,">=":(e,t)=>Kl(e,t)&&na(e,t)>=0,"<":(e,t)=>Kl(e,t)&&na(e,t)<0,"<=":(e,t)=>Kl(e,t)&&na(e,t)<=0},wI={"-":e=>-Number(
e),"!":e=>!e,"@":e=>e},Xy=e=>{let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.
imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}},TI=e=>{var t;if(typeof e=="number"&&Number.isFinite(e))return e;let r=2166136261;
for(let n of String(e))r^=(t=n.codePointAt(0))!=null?t:0,r=Math.imul(r,16777619);return r>>>0},Qy=e=>Be(e)?e.map(pt):e==
null?[]:[pt(e)],Cw=e=>e==null?"":dc(e)?e.html:Be(e)?e.map(Cw).join(""):pc(pt(e)),ev=e=>(e.length===1&&Be(e[0])?e[0]:e).filter(
r=>r!=null).map(Number),Ca=e=>e==null||typeof e!="number"&&typeof e!="string"?NaN:Number(e),Gl=e=>Number.isFinite(e)?e:void 0,
Xd=(e,t)=>{if(Ts(e))return(...r)=>{let n=ks(e,r);if(M(n))throw new Error(n.left.message);return n.right};if(t&&typeof e==
"string"&&e.length>0)return r=>Lr(r)?r[e]:void 0},Jl=e=>Lr(e)?Object.entries(e):Be(e)?e.flatMap((t,r)=>t==null?[]:[[String(
r),t]]):[],hc={if:(e,t,r)=>e?t:r,and:(...e)=>e.every(t=>t),or:(...e)=>e.some(t=>t),length:e=>Dt(e)||Be(e)?e.length:0,sum:e=>Be(
e)?e.reduce((t,r)=>t+Number(r),0):0,avg:e=>!Be(e)||e.length===0?0:e.reduce((r,n)=>r+Number(n),0)/e.length,min:(...e)=>{let t=ev(
e);return t.length===0?void 0:Math.min(...t)},max:(...e)=>{let t=ev(e);return t.length===0?void 0:Math.max(...t)},first:e=>Be(
e)?e[0]:void 0,last:e=>Be(e)&&e.length>0?e[e.length-1]:void 0,flatten:e=>Be(e)?e.flat(1):[],clamp:(e,t,r)=>{if(e==null)return;
let n=Number(e);return t!=null&&(n=Math.max(n,Number(t))),r!=null&&(n=Math.min(n,Number(r))),n},split:(e,t)=>Dt(e)?t===void 0?
[e]:e.split(String(t)):[],join:(e,t)=>{if(!Be(e))return"";let r=t!==void 0?String(t):",";return e.length>0&&e.every(dc)?
new vi(e.map(n=>n.html).join(pc(r))):e.map(String).join(r)},upper:e=>pt(e).toUpperCase(),lower:e=>pt(e).toLowerCase(),concat:(...e)=>e.
reduce((t,r)=>Be(r)?t.concat(r):t,[]),today:Ux,dateFrom:e=>{try{return Fx(pt(e))}catch{return`<<INVALID_DATE: ${e}>>`}},
dateCompare:(e,t)=>Bx(e,t),formatDate:(e,t)=>{try{return Hx.is(t)?qx(e,t):op(e)}catch{return`<<INVALID_DATE: ${e}>>`}},formatPeriod:(e,t)=>zx(
e,t),generateId:(e,t)=>$R({length:Number(e),seed:bn(t)?Number(t):void 0}),regex:(e,t)=>new RegExp(String(e),t?String(t):
void 0),fuzzyMatch:(e,t)=>bR(pt(e),pt(t)),toJson:(e,t)=>{let r=t!==void 0?Number(t):void 0;return JSON.stringify(e,null,
r)},dodgy:e=>{throw new Error("dodgy function failed!!")},rand:(e,t)=>{let r=Number(e);if(!bn(r)||isNaN(r)||r<=0)return 0;
let n=t==null?Math.random():Xy(TI(t))();return Math.floor(n*r)},floor:e=>Math.floor(Number(e)),ceil:e=>Math.ceil(Number(
e)),round:e=>Math.round(Number(e)),abs:e=>Math.abs(Number(e)),pow:(e,t)=>Gl(Math.pow(Ca(e),Ca(t))),exp:e=>Gl(Math.exp(Ca(
e))),log:(e,t)=>Gl(t===void 0?Math.log(Ca(e)):Math.log(Ca(e))/Math.log(Ca(t))),sqrt:e=>Gl(Math.sqrt(Ca(e))),uniq:(e,t)=>{
if(!Be(e))return[];let r=t!==void 0?e.map(n=>Lr(n)?n[String(t)]:void 0):e;return[...new Set(r)].filter(n=>n!==void 0)},sort:(e,t,r)=>{
if(!Be(e))return[];let n=typeof t=="string"&&t.length>0,a=s=>n&&Lr(s)?s[t]:s,i=e.every(s=>typeof a(s)=="number"),o=r?-1:
1;return[...e].sort((s,l)=>{let c=a(s),u=a(l),d=i?c-u:String(c).localeCompare(String(u));return o*d})},shuffle:(e,t)=>{if(!Be(
e))return[];let r=Xy(Number(t)),n=[...e];for(let a=n.length-1;a>0;a--){let i=Math.floor(r()*(a+1));[n[a],n[i]]=[n[i],n[a]]}
return n},handRank:e=>jR(e),replace:(e,t,r)=>{let n=e==null?"":pt(e);if(t==null)return n;let a=r==null?"":pt(r);return n.
split(pt(t)).join(a)},omit:(e,t)=>{if(!Lr(e))return{};let r=new Set(Qy(t));return Object.fromEntries(Object.entries(e).filter(
([n])=>!r.has(n)))},pick:(e,t)=>{if(!Lr(e))return{};let r=new Set(Qy(t));return Object.fromEntries(Object.entries(e).filter(
([n])=>r.has(n)))},toMap:(e,t,r)=>{var n;if(!Be(e))return{};let a=Xd(t,!0);if(!a)return{};let i=(n=Xd(r,!0))!=null?n:s=>s,
o={};return e.forEach((s,l)=>{let c=a(s,l);c!=null&&(o[pt(c)]=i(s,l))}),o},typeOf:e=>e==null||Number.isNaN(e)?"nothing":
dc(e)?"html":Ut(e)?"date":ku(e)?"boolean":bn(e)?"number":Dt(e)?"string":Tu(e)?"list":"object",keys:e=>Jl(e).map(([t])=>t),
values:e=>Jl(e).map(([,t])=>t),entries:e=>Jl(e),mapValues:(e,t)=>{let r=Xd(t,!1);return r?Object.fromEntries(Jl(e).map(([
n,a])=>[n,r(a,n)])):{}},escapeHtml:e=>pc(e==null?"":pt(e)),html:(e,...t)=>{let r=Be(e)?e.map(pt):[pt(e)],n="";for(let a=0;a<
r.length;a++)n+=r[a],a<t.length&&(n+=Cw(t[a]));return new vi(n)},progressBar:(e,t)=>new vi(HR(e,t)),progressRing:(e,t)=>new vi(
qR(e,t)),sparkline:(e,t)=>new vi(VR(e,t)),safeCssColor:(e,t)=>WR(e,t),urlEncode:e=>encodeURIComponent(e==null?"":pt(e)),
now:()=>new Date().toISOString().slice(0,19)+"Z",nextOccurrence:Gx,byId:()=>{}},kI={forEach:!0,filter:!0,map:!0,reduce:!0,
times:!0,every:!0,some:!0,find:!0,findIndex:!0,count:!0,groupBy:!0,sumBy:!0},SI=new Set([...Object.keys(hc),...Object.keys(
kI)]),mU=new Set(Object.keys(hc).filter(e=>!_w.has(e))),gf=e=>typeof e=="function"?e:t=>e[t],Cc=(e,t)=>(r,n)=>zR.call(t,
r)?t[r]:e(r,n),Nw=e=>{let t={},r=Cc(gf(e),t),n=XR();return{dc:r,setter:(i,o)=>{t[i]=o,Sw(n)},memo:n}},EI=async(e,t,r)=>{
let n=Rc(e);if(M(n))return n;let a=Nw(t);return a.asyncHosts=r.asyncHosts,a.syncHosts=r.syncHosts,ln(n.right,a)},ln=async(e,t)=>{
var r;if(xi(e)&&e.operator===";"){let a=await ln(e.left,t);return M(a)?a:ln(e.right,t)}if(xi(e)&&e.operator==="="){let a=await ln(
e.right,t);if(M(a))return a;let i=Je(a),o=Aw(e.left,i,t,un);return M(o)?o:$(i)}if(fb(e)){if((r=t.letBound)!=null&&r.has(
e.id))return Ce(bt(`Cannot redeclare let binding '${e.id}'`,e));let a=await ln(e.init,t);if(M(a))return a;let i=Je(a);return e.
body?ln(e.body,$w(t,e.id,i)):$(i)}let n=xI(e);if(n&&t.asyncHosts&&ps(e,t.asyncHosts)){if(n.kind==="?"&&xi(n.otherwise)&&
n.otherwise.operator===";")return Ce(bt("This `cond ? a : b` statement's else-branch is a `;` sequence \u2014 `;` binds loose\
r than `? :`, so it may have swallowed the rest of the script. Wrap the whole conditional in parentheses \u2014 `(cond ? a : \
b); next` \u2014 or write it as `cond && a; !cond && (b; c)`.",e));let a=await ln(n.test,t);if(M(a))return a;let i=Je(a);
switch(n.kind){case"?":return ln(i?n.then:n.otherwise,t);case"&&":return i?ln(n.then,t):$(i);case"||":return i?$(i):ln(n.
then,t)}}if(Ec(e)&&Ar(e.callee)&&t.asyncHosts&&e.callee.name in t.asyncHosts){let a=e.callee.name;for(let o of e.arguments)
if(ps(o,t.asyncHosts))return Ce(bt(`Async host call '${a}' has an argument that itself contains an async host call. Asyn\
c host calls must appear at statement top-level or as the RHS of an assignment, not nested inside other expressions. Bin\
d the inner result to a variable first.`,e));let i=[];for(let o of e.arguments){let s=ue(o,t,un);if(M(s))return s;i.push(
Je(s))}try{let o=await t.asyncHosts[a](...i);return $(o)}catch(o){let s=o instanceof Error?o.message:String(o);return Ce(
{...bt(s,e),host:a})}}return t.asyncHosts&&ps(e,t.asyncHosts)?Ce(bt("Async host call appears nested inside another expre\
ssion. Async host calls must appear at statement top-level, as the RHS of an assignment, or as a branch of a conditional\
 statement (`ok && host()`). Bind the inner result to a variable first.",e)):ue(e,t,un)},xI=e=>Hp(e)?{kind:"?",test:e.test,
then:e.consequent,otherwise:e.alternate}:xi(e)&&(e.operator==="&&"||e.operator==="||")?{kind:e.operator,test:e.left,then:e.
right}:null,AI=new Set(["parent"]),ps=(e,t)=>{if(Ec(e)&&Ar(e.callee)&&e.callee.name in t)return!0;for(let r of Object.keys(
e)){if(AI.has(r))continue;let n=e[r];if(tv(n)){if(ps(n,t))return!0}else if(Array.isArray(n)){for(let a of n)if(tv(a)&&ps(
a,t))return!0}}return!1},tv=e=>typeof e=="object"&&e!==null&&typeof e.type=="string";var _I=(e,t)=>{var r;let n=new Map;for(let i of e){let o=t.get(i);if(!o)continue;let s=n.get(o.y);s?s.add(o.x):n.set(o.y,
new Set([o.x]))}let a=[];for(let i of[...n.keys()].sort((o,s)=>o-s)){let o=[...(r=n.get(i))!=null?r:[]].sort((c,u)=>c-u),
s=o[0],l=o[0];for(let c of o.slice(1)){if(c===l+1){l=c;continue}a.push({y:i,startCol:s,span:l-s+1}),s=c,l=c}o.length>0&&
a.push({y:i,startCol:s,span:l-s+1})}return a},$I=(e,t)=>{for(let r=t.startCol;r<t.startCol+t.span;r+=1)if(e.has(r))return!1;
return!0},rv=(e,t)=>{for(let r=t.startCol;r<t.startCol+t.span;r+=1)e.add(r)},RI=(e,t)=>{let r=e.get(t.y);r||(r=[],e.set(
t.y,r));for(let a=0;a<r.length;a+=1)if($I(r[a],t))return rv(r[a],t),a;let n=new Set;return rv(n,t),r.push(n),r.length-1},
II=(e,t)=>{let r=new Map;for(let i of t)r.set(i.index,{x:i.x,y:i.y});let n=new Map,a=[];for(let i of e)for(let o of _I(i.
slots,r))a.push({recordKey:i.recordKey,...o,lane:RI(n,o)});return a};var OI=["USD","GBP","EUR","SEK"],CI=e=>typeof e=="string"&&OI.includes(e),NI=new Set(["GB","GG","JE","IM"]),PI=new Set([
"AT","BE","BG","HR","CY","EE","FI","FR","DE","GR","IE","IT","LV","LT","LU","MT","NL","PT","SK","SI","ES","AD","MC","SM",
"VA","ME","XK"]),Pw=e=>{if(typeof e!="string")return"";let t=e.trim().toUpperCase();return/^[A-Z]{2}$/.test(t)?t:""},DI=e=>{
let t=Pw(e);return NI.has(t)?"GBP":t==="SE"?"SEK":PI.has(t)?"EUR":"USD"};var MI=e=>e,yf=V(MI,e=>e.objects),Dw=V(yf,e=>wn(e,t=>t.type)),jI=V(yf,e=>vu(wn(e,t=>t.type),t=>Wt(t,r=>r.id))),nv=e=>`${e.
type}\0${e.id}`;var LI=[],UI=V(yf,e=>{var t;return(t=e.deleted)!=null?t:LI},(e,t)=>{if(t.length===0)return{};let r=new Set(e.map(nv));return wn(
t.filter(n=>!r.has(nv(n))),n=>n.type)}),FI=e=>new Set(e.filter(t=>t.keepDeleted===!0&&typeof t.name=="string").map(t=>t.
name));var wp="__span",Tp=e=>{if(typeof e!="object"||e===null)return;let t=e[wp];if(!(typeof t!="object"||t===null))return t},BI=/^\d{4}-\d{2}-\d{2}([T ]|$)/,
Nc=e=>{if(!(!e?.startField||!e?.axis))return{startField:e.startField,axis:e.axis,endField:e.endField,mode:e.mode==="once"?
"once":e.mode==="grid"?"grid":"repeat",slots:e.slots}},Ai=(e,t)=>Ut(e)&&!Ut(t)?na(e,av(t)):Ut(t)&&!Ut(e)?na(av(e),t):na(
e,t),av=e=>{if(typeof e!="string"||!BI.test(e))return e;try{return Ye.PlainDate.from(e)}catch{return e}},iv=(e,t)=>{let r=e[t.
startField];if(r==null||r==="")return;let n=t.endField?e[t.endField]:void 0;return n!=null&&n!==""?Ai(n,r)<0?{start:r,end:r}:
{start:r,end:n}:{start:r,end:r}},vf=(e,t)=>Ai(e.start,t)<=0&&Ai(e.end,t)>=0,WI=(e,t)=>Ai(e.start,t)===0,HI=(e,t,r)=>r===
"once"?WI(e,t):vf(e,t),qI=(e,t)=>{let r=Ai(e.start,t)===0,n=Ai(e.end,t)===0;return r&&n?"single":r?"start":n?"end":"midd\
le"},VI=(e,t,r)=>{let{dataType:n,sort:a,whereClause:i,scope:o,source:s,span:l}=t,c=Dw(e)[n]||[];(o==="user"||o==="global")&&
s==="storage"&&(c=c.filter(v=>v._scope===o));let u=YI(c,Nc(l),r),d=zI(u,i,r);if(!a)return d;let f=(Array.isArray(a)?a:[a]).
filter(v=>typeof v.field=="string"&&v.field.length>0);return f.length===0?d:[...d].sort((v,b)=>{for(let T of f){let k=v[T.
field],x=b[T.field],R=k==null,N=x==null;if(R&&N)continue;if(R)return 1;if(N)return-1;let I=T.direction==="desc"?-1:1,P=na(
k,x);if(P!==0)return I*P}return 0})},YI=(e,t,r)=>{if(!t)return e;if(t.mode==="grid"){let o=[];for(let s of e){let l=iv(s,
t);l&&o.push({...s,[wp]:{start:l.start,end:l.end}})}return o}let n=r(t.axis,{});if(!Ae(n)||n.right===void 0)return[];let a=n.
right,i=[];for(let o of e){let s=iv(o,t);s&&HI(s,a,t.mode)&&i.push({...o,[wp]:{start:s.start,end:s.end,position:qI(s,a)}})}
return i},zI=(e,t,r)=>t?e.filter(n=>{let a=r(t,n);return Ae(a)&&!!a.right}):e,Gr=E(K,H,(e,t)=>{let{scope:r,isIteration:n,
node:a}=t,{parent:i}=r,o=Rb(e.def,a);if(o)return n&&i?H(e,xr([i.key,jn(i.node,a)])):o.isRepeating?H(e,`${r.key}`):H(e,xr(
[r.key,jn(r.node,o)]))}),KI=Ni(Jr.unknown,"compute"),GI=Ni(Jr.union([Jr.number,Jr.undefined]),"maxLength"),ov=Ni(Jr.union(
[Jr.number,Jr.undefined]),"pageSize"),ss=(e,t,r,n)=>{let a=r.isFormula?n(e,r.value,t.key):$(r.value);return $c(a,r.targetCodec,
r.name)},JI=e=>{let t=E(K,H,(a,i)=>{let{node:o,scope:s}=i,l=o.data;if(oc(l))if(i.isIteration){let u=Gr(a,i.key);if(u){let d=r(
a,u.key);if(Ae(d)&&Array.isArray(d.right))return $(d.right[s.index])}}else{let u=(f,h)=>e(a,f,s.key,h),d=q$(a);return $(
VI(d,l,u))}let c=KI(o);return ss(a,i,c,e)}),r=E(K,H,(a,i)=>{let{key:o}=i;if(i.node.type===ca)return $(i.node.value);let s=Ql(
a,o);return s?$(s?.value):t(a,i.key)}),n=E(K,H,(a,i)=>{var o;let{key:s,node:l}=i,c=(o=W$(a,s))==null?void 0:o.length,u=GI(
l),d=Je(ss(a,i,u,e)),f=l.data;if(oc(f)){let b=r(a,i.key);if(Ae(b)&&Array.isArray(b.right)){let T=b.right.length,k=d!==void 0?
Math.min(T,d):T,x=ov(l),R=Je(ss(a,i,x,e));return $(c!==void 0?Math.min(k,c):R!==void 0?Math.min(k,R):k)}}let h=ov(l),v=Je(
ss(a,i,h,e));if(v!==void 0){let b=c??v;return $(d!==void 0?Math.min(b,d):b)}return $(c!==void 0?c:d??0)});return{selectValue:r,
selectLength:n,selectComputedValue:t}},ZI=new Set(["rand","generateId","today","dodgy","byId","now"]),XI=(e,t)=>e==="ran\
d"&&t.length>=2,sv=new Set(Object.keys(uf)),QI=new Set(["includes","indexOf","lastIndexOf","slice","join","concat","spli\
t","toLowerCase","toUpperCase","trim","startsWith","endsWith","replace","replaceAll","substring","charAt","padStart","pa\
dEnd","repeat","toFixed","localeCompare"]),sr=e=>typeof e=="object"&&e!==null&&"type"in e&&typeof e.type=="string",eO=e=>{
if(typeof e=="string")return e.startsWith("@")?e.slice(1).trim():e},tO=e=>(typeof e=="string"?e:"").split(",").map(r=>r.
trim()).filter(Boolean),Mw=e=>{let t=e.params;return Array.isArray(t)?t.filter(sr).filter(r=>r.type==="Identifier"&&typeof r.
name=="string").map(r=>r.name):[]},lv=(e,t)=>{var r;return sr(t)&&t.type==="ArrowFunctionExpression"?Mw(t):(r=uf[e])!=null?
r:[]},rO=(e,t,r,n=new Set)=>{let a=new Set,i;try{i=de(e)}catch{return{selfSafe:!1,deps:a}}let o=!0,s=()=>{o=!1},l=(u,d)=>{
d.has(u)||u!=="$data"&&(n.has(u)||s())},c=(u,d)=>{if(o){if(Array.isArray(u)){for(let f of u)c(f,d);return}if(sr(u))switch(u.
type){case"Literal":return;case"Identifier":{typeof u.name=="string"&&l(u.name,d);return}case"ThisExpression":s();return;case"\
TaggedTemplateExpression":{let f=u.tag;if(!(sr(f)&&f.type==="Identifier"&&f.name==="html"&&!d.has("html")&&!r.has("html"))){
s();return}let v=u.quasi,b=sr(v)?v.expressions:void 0;if(Array.isArray(b))for(let T of b)c(T,d);return}case"BinaryExpres\
sion":{let f=u.operator;if(f===";"||f==="="){s();return}c(u.left,d),c(u.right,d);return}case"UnaryExpression":c(u.argument,
d);return;case"ConditionalExpression":c(u.test,d),c(u.consequent,d),c(u.alternate,d);return;case"MatchExpression":{let f=u.
scrutinee;f!==void 0&&c(f,d);let h=u.arms;if(!Array.isArray(h))return;for(let v of h){if(!sr(v))continue;let b=v.test;sr(
b)&&b.type==="Identifier"&&b.name==="_"||c(b,d),c(v.consequent,d)}return}case"MemberExpression":{c(u.object,d),u.computed&&
c(u.property,d);return}case"ArrayExpression":{let f=u.elements;if(Array.isArray(f))for(let h of f)h!==null&&(sr(h)&&h.type===
"SpreadElement"?c(h.argument,d):c(h,d));return}case"ObjectExpression":{let f=u.properties;if(!Array.isArray(f))return;for(let h of f){
if(!sr(h))continue;if(h.type==="SpreadElement"){c(h.argument,d);continue}let v=!!h.computed,b=h.key;if(v&&c(b,d),h.shorthand){
sr(b)&&b.type==="Identifier"&&typeof b.name=="string"&&l(b.name,d);continue}c(h.value,d)}return}case"TemplateLiteral":{let{
expressions:f}=u;if(Array.isArray(f))for(let h of f)c(h,d);return}case"LetExpression":{let f=u.id;c(u.init,d);let h=u.body;
h!==void 0&&c(h,typeof f=="string"?new Set([...d,f]):d);return}case"ArrowFunctionExpression":c(u.body,new Set([...d,...Mw(
u)]));return;case"CallExpression":{let f=u.callee,h=u.arguments,v=Array.isArray(h)?h:[];if(sr(f)&&f.type==="Identifier"){
let b=typeof f.name=="string"?f.name:"";if(d.has(b)){s();return}if(sv.has(b)){v.forEach((T,k)=>{if(k===1){let x=new Set(
[...d,...lv(b,T)]),R=sr(T)&&T.type==="ArrowFunctionExpression"?T.body:T;c(R,x)}else c(T,d)});return}if(r.has(b))a.add(b);else if(!SI.
has(b)||ZI.has(b)&&!XI(b,v)){s();return}for(let T of v)c(T,d);return}if(sr(f)&&f.type==="MemberExpression"){if(f.computed){
s();return}let b=f.property,T=sr(b)&&typeof b.name=="string"?b.name:"";if(c(f.object,d),sv.has(T)){v.forEach((k,x)=>{if(x===
0){let R=new Set([...d,...lv(T,k)]),N=sr(k)&&k.type==="ArrowFunctionExpression"?k.body:k;c(N,R)}else c(k,d)});return}if(!QI.
has(T)){s();return}for(let k of v)c(k,d);return}s();return}default:s();return}}};return c(i,new Set(t)),{selfSafe:o,deps:a}},
nO=(e,t=new Set)=>{let r=new Map,n=new Set;for(let l of e)r.has(l.name)&&n.add(l.name),r.set(l.name,l);let a=new Set([...r.
keys()].filter(l=>!n.has(l))),i=new Map;for(let l of a){let c=r.get(l),u=eO(c.compute);if(u===void 0){i.set(l,{selfSafe:!1,
deps:new Set});continue}i.set(l,rO(u,tO(c.parameters),a,t))}let o=new Set,s=!0;for(;s;){s=!1;for(let[l,c]of i)o.has(l)||
!c.selfSafe||[...c.deps].every(u=>o.has(u))&&(o.add(l),s=!0)}return o},cv=new WeakMap,jw=(e,t)=>{if(e.type===la&&t.push(
{name:e.name,compute:e.compute,parameters:e.parameters}),Array.isArray(e.children))for(let r of e.children)jw(r,t)},Lw=(e,t)=>{
if(e.type===ca&&typeof e.name=="string"&&t.add(e.name),Array.isArray(e.children))for(let r of e.children)Lw(r,t)},aO=e=>{
let t=cv.get(e);if(t)return t;let r=[];jw(e,r);let n=new Set;Lw(e,n);let a=nO(r,n);return cv.set(e,a),a},Qd={objects:[]},
ep=new Set,iO=new Set(["rand","generateId","today","now"]),oO=e=>typeof e=="object"&&e!==null,kp=e=>{if(Array.isArray(e))
return e.some(kp);if(!oO(e))return!1;if(e.type==="Identifier")return typeof e.name=="string"&&iO.has(e.name);for(let t of Object.
keys(e)){if(t==="parent")continue;if(!(t==="property"&&e.type==="MemberExpression"&&e.computed!==!0)&&kp(e[t]))return!0}
return!1},sO=/(?:^|[^\w$])(?:rand|generateId|today|now)(?![\w$])/,Zl=new Map,Uw=e=>{if(typeof e!="string"||!sO.test(e))return!1;
let t=Zl.get(e);if(t!==void 0)return t;let r=Rc(e.startsWith("@")?e.slice(1):e),n=Ae(r)&&kp(r.right);return Zl.size>=2e3&&
Zl.clear(),Zl.set(e,n),n},lO=(e,t,r,n,a)=>{let i=t.scope,o=k=>{let x=r(e,k);if(Ae(x))return x.right},s=k=>{var x;if(qy(i))
return;let R=xr([i.key,k]),N=(x=Ql(e,R))==null?void 0:x.value;if(N!==void 0)return N;let I=o(i.key);if(vn(I)){let P=I;if(k in
P)return P[k]}},l=()=>{let k=i;for(;k;){let x=Tp(o(k.key));if(x)return x;k=k.parent}},c=()=>{let k=i;for(;k;){let x=Tp(o(
k.key));if(x)return u(k,x);k=k.parent}},u=(k,x)=>{var R;let N=Ur(e,k.key);if(!Ae(N))return;let I=N.right,P=Nc((R=I.node.
data)==null?void 0:R.span);if(!P||P.mode!=="grid"||!P.slots)return;let q;try{let re=Kd(e.def,I.node,P.slots);q=tc(e,k.key,
re).key}catch{return}let J=n(e,q);if(!Array.isArray(J))return;let B={start:x.start,end:x.end},he=0;for(let re=0;re<J.length;re+=
1){let le=a(e,P.axis,`${q}[${re}]`);!Ae(le)||le.right===void 0||vf(B,le.right)&&(he+=1)}return he},d=k=>{var x,R,N,I;if(k===
"$index"){let P=qy(i)?void 0:i.index;return $(P)}if(k==="$parentIndex")return $((x=i.parent)==null?void 0:x.index);if(k===
"$scopeKey")return $(i.key);if(k==="$state")return us(),$(e);if(k==="$data")return $(Dw((R=ec(e))!=null?R:Qd));if(k==="$\
deleted")return $(UI((N=ec(e))!=null?N:Qd));if(k==="$spanStart"||k==="$spanEnd"||k==="$spanPosition"){let P=l();return $(
k==="$spanStart"?P?.start:k==="$spanEnd"?P?.end:P?.position)}if(k==="$spanLength")return $(c());if(k==="$rows")return $(
q=>{if(!Dt(q))return;let J,B;try{let he=Kd(e.def,t.node,q),re=tc(e,i.key,he).key;J=n(e,re),B=o(re)}catch{return}if(Array.
isArray(J))return J.map((he,re)=>{let le=Array.isArray(B)?B[re]:void 0;return vn(le)&&vn(he)?{...le,...he}:he??le})});if(k===
"$args")return $((I=nf(e))!=null?I:{});if(k==="$speech"){let P=Ot(e,"speech");return $(P??{text:null,lang:null})}if(k===
"$variant")return $(Ot(e,"variant"));if(k==="$now")return $(Ot(e,"now"));if(k==="$email")return $(Ot(e,"$email"));if(k===
"$username")return $(Ot(e,"$username"));if(k==="$fullName")return $(Ot(e,"$fullName"));if(k==="$userKey")return $(Ot(e,"\
$userKey"));if(k==="$authKind")return $(Ot(e,"$authKind"));if(k==="$authUid")return $(Ot(e,"$authUid"));if(k==="$connect\
ions")return $(Ot(e,"$connections"));if(k==="$social")return $(Ot(e,"$social"));if(k==="$isOrgAdmin")return $(Ot(e,"$isO\
rgAdmin"));if(k==="$orgUser")return $(Ot(e,"$orgUser"));if(k==="$country")return $(Pw(Ot(e,"$country")));if(k==="$curren\
cy"){let P=Ot(e,"$currency");return $(CI(P)?P:DI(Ot(e,"$country")))}return Ce("not_resolved")},f=k=>{let x=Ot(e,k);return x!==
void 0?$(x):Ce("not_resolved")},h=(k,x,R)=>{var N,I,P;if(ep.has(R)){us();let q=(N=Ql(e,R))==null?void 0:N.value;return q!==
void 0?q:s(k)}ep.add(R);try{let q=Ur(e,R);if(M(q))return s(k);let{key:J,node:B}=q.right;if(B.type===la&&x.isCall)return Uw(
B.compute)&&us(),{__orgFunction:!0,compute:B.compute,parameters:B.parameters,key:J,memoSafe:aO(e.def).has(B.name)};if(x.
isCall&&lc(B))return;let he=o(J);if(lc(B)){let{memberLookupContexts:re}=x,We=(B.isRepeating?((I=re[0])==null?void 0:I.type)===
"computed":((P=re[0])==null?void 0:P.type)!=="computed")?re.map(ze=>ze.property):void 0,me=n(e,J,We);return he===void 0?
me:Array.isArray(he)&&Array.isArray(me)?he.map((ze,mt)=>{let Ke=me[mt];return vn(Ke)&&vn(ze)?{...Ke,...ze}:ze??Ke}):vn(he)&&
vn(me)?{...me,...he}:he}else if(he===void 0){let re=s(k);if(re!==void 0)return re}return he}finally{ep.delete(R)}},v=(k,x,R=i)=>{
var N;return(N=b(k,x,R))==null?void 0:N.value},b=(k,x,R)=>{let{key:N,isDeclared:I}=tc(e,R.key,k),P=q=>{var J;return(J=Ql(
e,q))==null?void 0:J.value};if(I){let q=h(k,x,N);if(q!==void 0)return{value:q,isStored:P(N)!==void 0}}else if(R.parent){
let q=P(N);if(q!==void 0)return{value:q,isStored:!0};let J=b(k,x,R.parent);if(J?.isStored)return J;let B=h(k,x,N);if(B!==
void 0)return{value:B,isStored:!1};if(J!==void 0)return J}else{let q=h(k,x,N);if(q!==void 0)return{value:q,isStored:P(N)!==
void 0}}},T=(k,x)=>{var R,N;return!Dt(k)||!Dt(x)||(N=jI((R=ec(e))!=null?R:Qd)[k])==null?void 0:N[x]};return(k,x)=>{let R=d(
k);if(Ae(R))return R.right;let N=f(k);if(Ae(N))return N.right;let I=Kd(e.def,t.node,k),P=v(I,x);if(P!==void 0)return P;if(k===
"byId")return T}},cO=e=>{let t=o=>o.type===gr&&o.isRepeating?[o]:[],r=o=>Cs(o).concat(t(o)),n=E(H,o=>r(o.node)),a=E(K,H,
(o,s)=>{if(s.node.isOwnScope)return[H(o,`${s.key}[0]`)];let l=Je(e(o,s.key));return gu(l,c=>H(o,`${s.key}[${c}]`))}),i=E(
K,H,(o,s)=>n(o,s.key).map(l=>{let c=jn(o.def,l);return H(o,`${s.scope.key}.${c}`)}));return{selectChildIterationPointers:a,
selectChildNodePointers:i}},Pc=e=>!!(e.node.isRepeating&&!e.isIteration),bf=e=>e.node.type===gr?e.node:{nodeTypes:{},rootType:""},
Fw=e=>Gp(e.node)&&!e.isIteration,uO=e=>!!e.node.isOwnScope&&!e.isIteration,Bw=e=>{let{isIteration:t,node:r}=e;return t&&
r.type===gr},dn=e=>e.node.type===gr&&e.scope.node!==e.node,ja=e=>dn(e)||Bw(e),dO=e=>c$(e.node.type),pO=e=>{if(dO(e))return!0;
let{node:t}=e;return t.type!==oa?!1:"required"in t&&t.required!=null||"validation"in t&&t.validation!=null},fO=e=>{let{key:t,
node:r}=e;return dn(e)?t:`${t}.${r.name}`},uv=e=>f$(e.node)&&!e.isIteration,hO=e=>typeof e=="object"&&e!==null&&!Array.isArray(
e),dv=e=>!(!lc(e.node)||e.node.isRepeating||e.node.isOwnScope),mO=(e,t,r)=>{let n=(l,c,u,d=[])=>{var f;let{key:h,node:v}=c,
b=d.length?d.slice(1):[];if(!v.isTransient){if(xb(v)){let T=e(l,h);return Ae(T)?T.right:void 0}if(Fw(c)&&!u){if(c.node.isOwnScope){
let T=a(l,H(l,`${h}[0]`),d);return d.length===0&&Object.keys(T).length===0?void 0:T}if(d.length&&/^\d+$/.test(d[0])){let T=d[0],
k=H(l,`${h}[${T}]`),x=a(l,k,b);return{[T]:x}}else if(c.node.isRecord){let T=(f=c.node.recordKey)!=null?f:"key",k=typeof c.
node.recordValue=="string"?c.node.recordValue:void 0,x=t(l,h);return k!==void 0&&x.length===0?void 0:x.reduce((R,N)=>{let{
[T]:I,...P}=a(l,N,b);if(typeof I!="string")return R;if(k===void 0)return R[I]=P,R;let q=P[k];return q!==void 0&&(R[I]=q),
R},{})}else return t(l,h).map(k=>a(l,k,b))}return a(l,c,d)}},a=(l,c,u)=>{let d={},f=u.length?u.slice(1):[],h=(b,T)=>{let{
node:k}=b,{name:x}=k,R=dn(b)&&c.node!==b.node,N=n(l,b,R,T);N!==void 0&&(dv(b)?Object.assign(d,N):d[x]=N)},v=r(l,c.key);return u.
length?(v.forEach(b=>{b.node.name===u[0]?h(b,f):dv(b)&&h(b,u)}),d):(v.forEach(b=>h(b,f)),d)},i=(l,c,u)=>n(l,c,dn(c),u),o=E(
K,H,g$,i),s=E(K,H,(l,c)=>{let u=i(l,c);return hO(u)?u:{}});return{selectOutput:o,selectOutputObject:s}};var gO=(e,t,r,n)=>n,_r=E(K,lt,h$,gO,(e,t,r="",n)=>{Uw(t)&&us();let a=Ww(e,r),i=n?Cc(gf(a),n):a;return Ow(t,i,n)}),Ww=E(K,
H,(e,t)=>lO(e,t,lr,bO,(r,n,a)=>_r(r,n,a))),yO=(e,t,r,n,a)=>{let i=Ww(e,t),o=a?Cc(gf(i),a):i;return EI(r,o,n)},{selectValue:lr,
selectComputedValue:vO,selectLength:Fa}=JI(_r),{selectChildIterationPointers:Hw,selectChildNodePointers:qw}=cO(Fa),{selectOutput:bO,
selectOutputObject:wf}=mO(lr,Hw,qw),Ba=e=>E(lr,t=>$c(t,e,"value")),Vw=e=>E(lr,t=>SR(t,e,"value")),wO=e=>E(vO,t=>$c(t,e,"\
value")),Tf=Vw(F),Yw=Ba(ht.union([ht.undefined,ht.array(ht.string)])),TO=Ba(ht.union([ht.undefined,ht.array(ht.number)])),
vU=Vw(ht.string),kO=Ba(yr),zw=Ba(Ie),SO=Ba(ht.union([ht.undefined,Mn])),EO=wO(ht.union([ht.undefined,Mn])),xO=Ba(ht.union(
[ht.undefined,bc])),kf=Ba(a_),AO=(e,t,r,n)=>$c(_r(e,r,t.scope.key),n,r),Et=E(K,H,(e,t)=>Fw(t)?Hw(e,t.key):qw(e,t.key)),Kw=E(
K,H,(e,t)=>{let r=uO(t)?`${t.key}[0]`:t.key;return Et(e,r)}),La=E(K,Gr,y$,(e,t,r=ls)=>{if(t)return r?.(t)?t:La(e,t.key,r)}),
bU=E(K,H,Gr,(e,t,r)=>r?Et(e,r.key):[t]),Gw=E(K,H,sf,(e,t,r)=>{if(t.key===r.key)return!0;let n=Gr(e,r.key);return n?Gw(e,
t.key,n.key):!1}),S=(e,t,r)=>{let n=Ni(e,t,r),a=E(hR,_O.has(t)?i=>$O(n(i)):n);return E(K,H,a,(i,o,s)=>ss(i,o,s,_r))},_O=new Set(
["htmlTemplate"]),$O=e=>!e.isFormula&&Jw.string.is(e.value)&&gb(e.value)?{name:e.name,isFormula:!0,value:qp(Vp(e.value)),
targetCodec:e.targetCodec}:e,RO=S(Ls.string,"label",e=>kb(e.name)),IO=S(Ls.unknown,"iterationLabel"),OO=E(K,H,IO,(e,t,r)=>{
let{node:n}=t;if(M(r))return r;let a=r.right;if(a!=null&&a!=="")return $(String(a));let i=k$(n);return AO(e,t,i,Ls.string)}),
Sf=E(K,H,(e,t)=>{let{key:r,isIteration:n}=t;return n?OO(e,r):RO(e,r)}),CO=(...e)=>t=>e.every(r=>r(t)),tp=(e,t)=>e===t?e:
CO(e,t),Zw=(e,t)=>({direction:e.direction,include:tp(e.include,t.include),traverseChildren:tp(e.traverseChildren,t.traverseChildren),
traverseParent:tp(e.traverseParent,t.traverseParent)}),Xw=e=>(t,r)=>{let n=Gr(t,r.key);if(!n)return;let a=Et(t,n.key),i=a.
indexOf(r);if(i===-1)return;let s=a[i+(e==="back"?-1:1)];if(s)return s},NO=Xw("forward"),PO=Xw("back"),Qw=(e,t,r)=>{if(!r.
traverseChildren(t))return t;let n=Et(e,t.key),a=al(n);return a?Qw(e,a,r):t},DO=(e,t,r)=>{let n=PO(e,t);return n?Qw(e,n,
r):Gr(e,t.key)},e0=(e,t,r)=>{let n=NO(e,t);if(n)return n;let a=Gr(e,t.key);if(a&&r.traverseParent(a))return e0(e,a,r)},t0=E(
K,H,_b,(e,t,r=xc)=>DO(e,t,r)),Ef=E(K,H,_b,(e,t,r=xc)=>{if(r.traverseChildren(t)){let n=Et(e,t.key);if(n.length>0)return n[0]}
return e0(e,t,r)}),_i=e=>{let{node:t}=e;switch(t.type){case"screen":return!0;default:return!1}},MO=E(K,e=>Et(e,"").filter(
_i)),Us=(e,t,r)=>{let n=r.direction==="back"?t0(e,t,r):Ef(e,t,r);if(n)return r.include(n)?n:Us(e,n.key,r)},r0=(e,t,r)=>{
let n=[],a=t;for(;a!==void 0;){let i=r.direction==="back"?t0(e,a,r):Ef(e,a,r);if(!i)break;r.include(i)&&n.push(i),a=i.key}
return n},Dc=e=>E(K,lt,(t,r)=>Us(t,r,e)),wU=Dc(Bn({include:_i,direction:"back"})),jO=Dc(Bn({include:_i,direction:"forwar\
d"})),LO=E(K,lt,(e,t)=>{let r=La(e,t,_i);if(!r){let n=Ef(e,"",xc);return n||lf(e)}return r}),n0=E(K,rf,(e,t)=>{let r=Ur(
e,t);return M(r)?(console.warn(`[orgicore] cursor "${t}" does not resolve in the current app def \u2014 falling back to the h\
ome screen (${r.left}).`),lf(e)):r.right}),rp=e=>e.node.type===Es,UO=(e,t)=>{let r=rp(t)?t:void 0,n=La(e,t.key,rp);for(;n;)
r=n,n=La(e,n.key,rp);return r},xf=E(K,n0,(e,t)=>{if(_i(t))return t;let r=La(e,t.key,_i);if(r)return r;let n=UO(e,t);return n||
jO(e,t.key)||lf(e)}),TU=E(ef,e=>al(e)),FO=E(K,xf,(e,t)=>LO(e,t.key).key),BO=e=>Bn({traverseParent:t=>e!==t}),WO=E(H,BO),
HO=E(WO,e=>Zw(e,Bn({include:pO}))),qO=S(Pv,"variant","basic"),VO=S(e_,"variant"),YO=S(yr,"pageSize"),zO=S(yr,"maxLength"),
a0=S(Ie,"required"),KO=S(Ie,"hidden"),GO=S(oe(yc),"size"),JO=S(oe(cn(jp)),"validation"),ZO=S(oe(Mp),"imageOutputOptions"),
XO=S(F,"pluginName"),i0={maxColumns:1},QO=S(Np,"layout",i0),Wa=E(H,KO,(e,t)=>{let{node:{type:r}}=e;return(r===Oi||r===la||
r===ca)&&Ae(t)&&t.right===void 0?$(!0):t}),eC=E(H,QO,(e,t)=>e.isIteration?$(i0):t),tC=S(Hv,"formConfig"),kU=S(Dp,"contai\
nerStyle",xv),SU=S(Ri,"data",xv),rC=S(oe(Mi.array(gc)),"pluginParams"),ji=E(Sf,Wa,(e,t)=>({label:e,hidden:t})),Af=E(lr,a0,
(e,t)=>M(t)?t:M(e)?$(!1):$(!!t.right&&o0(e.right))),_f=E(K,H,JO,lr,(e,t,r,n)=>{if(M(r))return r;if(M(n)||o0(n.right))return $(
void 0);let a=iA(r.right);for(let i of a){let o=_r(e,i.expression,t.scope.key);if(M(o))return Ce(`error evaluating valid\
ation rule "${i.expression}": ${o.left}`);if(!o.right)return $(nC(e,i.errorMessage,t.scope.key))}return $(void 0)}),nC=(e,t,r)=>{
if(!t.startsWith(Da))return t;let n=qp(t),a=_r(e,n,r);return M(a)||a.right==null||a.right===""?n:String(a.right)},aC=S(F,
"help"),iC=S(F,"placeholder"),oC=S(F,"deepHelp"),sC=S(oe(Mi.array(Mi.string)),"examples"),lC=S(Ie,"aiEnabled"),o0=e=>typeof e==
"string"?e.trim()==="":Array.isArray(e)?e.length===0:e==null,Mc=E(ji,Af,a0,_f,aC,iC,oC,sC,GO,lC,(e,t,r,n,a,i,o,s,l,c)=>({
...e,missingRequired:t,required:r,errorMessage:n,help:a,placeholder:i,deepHelp:o,examples:s,size:l,aiEnabled:c})),s0=E(Mc,
TO,(e,t)=>({...e,value:t})),l0=E(Mc,Yw,(e,t)=>({...e,value:t})),c0=E(ji,SO,EO,tC,(e,t,r,n)=>({...e,currentValue:t,computedValue:r,
config:n})),cC=S(jA,"variant","single"),uC=S(Ip,"idiom","select"),dC=S(Mi.array(Vv),"pickerValues"),pC=e=>typeof e=="str\
ing"?{id:e,label:e}:e,fC=E(dC,e=>M(e)?e:$(e.right.map(pC))),jc=E(Mc,cC,fC,(e,t,r)=>({...e,variant:t,pickerValues:r})),hC=E(
jc,Tf,uC,(e,t,r)=>({...e,value:t,idiom:r})),mC=E(jc,Yw,(e,t)=>({...e,value:t})),gC=e=>dn(e)?"":`${e.key}.`,u0=e=>t=>`${gC(
t)}${e}`,yC=u0("value"),vC=u0("expanded"),bC=E(H,yC),wC=E(H,vC),$f=E(K,bC,xO),d0=E(K,wC,zw),p0=E(H,ji,$f,d0,(e,t,r,n)=>{
let a=dn(e);return{...t,value:r,expanded:n,isRoot:$(a)}}),EU=E(ji,Te),xU=E(Mc,Te),TC=E(c0,Te),AU=E(s0,Te),_U=E(l0,Te),$U=E(
jc,Te),RU=E(hC,Te),IU=E(mC,Te),kC=E(p0,Te),SC=E(XO,rC,(e,t)=>({name:e,params:t})),EC=E(SC,Te),OU=E(K,H,EC,(e,t,{name:r,params:n=[]})=>{
let a={};for(let i of n)if(i.type==="static"&&(a[i.name]=i.value),i.type==="dynamic"){let o=_r(e,i.formula,t.scope.key);
if(M(o))return Ce(`Error evaluating plugin "${r}" param "${i.name}": ${o.left}`);a[i.name]=o.right}return $(a)});var CU=E(K,H,YO,zO,(e,t,r,n)=>{let{node:a,key:i,isIteration:o}=t;if(o)return;let s=Je(r),l=Je(n);if(s===void 0)return;let c=l??
1/0,u=a.data;if(oc(u)){let f=lr(e,i);if(Ae(f)&&Array.isArray(f.right)){let h=f.right.length;c=l!==void 0?Math.min(h,l):h}}
let d=Je(Fa(e,i));return{currentLength:d,totalLength:c,hasMore:d<c,pageSize:s}}),$i={selectAppNodeVariant:S(zA,"variant",
"folder"),selectFlowStepVariant:S(KA,"variant","aiQuery"),selectHidden:Wa,selectLabel:Sf,selectMissingRequired:Af,selectValidationError:_f},
NU=S(F,"name"),PU=S(F,"label"),DU=S(Ie,"isRepeating"),MU=S(Ie,"isOwnScope"),jU=S(Ie,"isRecord"),LU=S(F,"recordKey"),UU=S(
F,"recordValue"),FU=S(ie.unknown,"compute"),BU=S(Ie,"isDerived"),WU=S(Ie,"isTransient"),HU=S(yr,"maxLength"),qU=S(yr,"pa\
geSize"),xC=S(oe(Pp),"place"),AC=S(oe(Np),"layout"),_C=S(oe(Dp),"containerStyle"),$C=S(F,"submitObjectType"),f0=S(oe(cn(
jp)),"validation"),h0=S(Ie,"required"),RC=S(F,"help"),IC=S(F,"placeholder"),VU=S(F,"deepHelp"),YU=S(oe(ie.array(ie.string)),
"examples"),OC=S(oe(yc),"size"),CC=S(Ie,"aiEnabled"),NC=S(F,"iterationLabel"),PC=S(F,"nounLabel"),Lc=S(F,"icon"),m0=S(F,
"color"),zU=S(oe(Cv),"authMode"),KU=S(Ie,"orgLogin"),GU=S(F,"appLogo"),JU=S(oe(cn(Fv)),"notifications"),ZU=S(oe(cn(Bv)),
"transitions"),XU=S(oe(cn(Wv)),"botActors"),QU=S(oe(jv),"theme"),eF=S(oe(hs),"themeColors"),tF=S(oe(hs),"themeColorsDark"),
rF=S(F,"customCss"),nF=S(yr,"contentMaxWidth"),aF=S(oe(Ov),"syncBar"),iF=S(F,"headerLogo"),oF=S(oe(qv),"navigation"),sF=S(
oe(Jv),"library"),lF=S(oe(Zv),"feature"),g0=S(Ie,"hideHeader"),y0=S(F,"nextLabel"),v0=S(F,"finishLabel"),cF=S(oe(Nv),"va\
riant"),DC=S(Ie,"showHeader"),MC=S(Ie,"collapsible"),jC=S(Ie,"collapsedByDefault"),LC=S(Ie,"actionMenu"),b0=S(Ie,"reorde\
rable"),UC=S(F,"orderField"),FC=S(Ie,"hideTopBar"),BC=S(Ie,"hideNav"),WC=S(F,"itemLabel"),HC=S(F,"summary"),w0=S(yr,"min"),
T0=S(yr,"max"),qC=S(Ie,"autoAdvance"),k0=S(F,"actionLabel"),VC=S(F,"idleTitle"),YC=S(F,"idleDescription"),zC=S(F,"runnin\
gTitle"),KC=S(F,"runningDescription"),GC=S(F,"authTitle"),JC=S(F,"authDescription"),ZC=S(F,"noCreditsTitle"),XC=S(F,"noC\
reditsDescription"),S0=S(F,"promptTemplate"),uF=S(F,"imageSource"),E0=S(F,"resultObjectType"),x0=S(F,"typeDescription"),
dF=S(oe(ie.union([vc,ie.string])),"model"),Fs=S(Ie,"mockEnabled"),QC=S(yr,"mockResultCount"),e2=S(F,"mockResults"),t2=S(
yr,"maxUserTurns"),r2=S(F,"steeringChips"),n2=S(Ie,"voiceInput"),a2=S(Ie,"speakReplies"),i2=S(F,"speechLang"),o2=S(F,"in\
putPlaceholder"),s2=S(F,"mockReplies"),l2=S(F,"fetchUrl"),A0=S(F,"prompt"),c2=S(F,"mockImageUrl"),u2=S(F,"lyrics"),d2=S(
yr,"durationSec"),p2=S(F,"mockAudioUrl"),f2=S(F,"audioSourceUrl"),h2=S(F,"language"),m2=S(F,"mockTranscript"),pF=S(F,"so\
urceExpression"),g2=S(F,"publishDataType"),y2=S(F,"publishScope"),v2=S(F,"publishVariant"),b2=S(F,"script"),fF=S(oe(Op),
"functionName"),hF=S(F,"args"),mF=S(F,"signInFirst"),w2=S(oe(ie.array(ie.string)),"refreshCallables"),T2=S(F,"onSuccessN\
avigate"),k2=S(F,"successMessage"),S2=S(oe(ie.record(ie.string,Yv)),"nodeTypes"),E2=S(F,"rootType"),x2=S(Ie,"canAdd"),A2=S(
Ie,"canEdit"),gF=S(oe($p),"textTransform"),_2=S(yr,"step"),yF=S(oe(ie.union([Rp,ie.string])),"format"),vF=S(oe(ie.union(
[Ip,ie.string])),"idiom"),bF=S(F,"placeholderIcon"),$2=S(oe(Mp),"imageOutputOptions"),R2=S(F,"aiSystemPromptFormula"),I2=S(
F,"userAvatarUid"),O2=S(Ie,"showCamera"),C2=S(Ie,"showFilePicker"),N2=S(Ie,"showSearch"),P2=S(Ie,"showEdit"),D2=S(Ie,"sh\
owCommit"),M2=S(Ie,"multiple"),j2=S(yr,"maxSizeMb"),L2=S(F,"htmlTemplate"),U2=S(F,"purpose"),F2=S(oe(ie.union([Uv,ie.string])),
"fieldType"),B2=S(oe(ie.record(ie.string,Kv)),"actions"),W2=S(F,"parameters"),H2=S(F,"returns"),q2=S(F,"returnTypeHint"),
wF=S(F,"pluginName"),TF=S(oe(ie.array(gc)),"pluginParams"),kF=S(F,"roomKey"),V2=S(F,"displayName"),Y2=S(F,"identity"),SF=S(
oe(Cp),"mediaMode"),z2=S(oe(Lv),"displayMode"),K2=S(yr,"maxTiles"),G2=S(F,"focusIdentity"),J2=S(Nv,"variant","inline"),Z2=S(
ie.unknown,"imageSource"),X2=S(oe(ie.union([vc,ie.string])),"model"),Q2=S(oe(ie.union([vc,ie.string])),"model"),eN=S(oe(
ie.union([BA,ie.string])),"model"),tN=S(oe(ie.union([UA,ie.string])),"model"),rN=S(oe(ie.union([FA,ie.string])),"model"),
nN=S(ie.unknown,"sourceExpression"),aN=S(LA,"variant","contained"),iN=S(Op,"functionName"),oN=S(ie.unknown,"args"),sN=S(
ie.unknown,"signInFirst"),lN=S(yc,"size","medium"),cN=S(Pv,"variant","basic"),uN=S($p,"textTransform","none"),dN=S(oe(ie.union(
[Dv,ie.string])),"variant"),pN=S(oe(ie.union([ie.literal("checkbox"),ie.literal("toggle")])),"variant"),fN=S(Rp,"format",
"date"),hN=S(oe(ie.union([MA,ie.string])),"variant"),mN=S(ie.string,"placeholderIcon","person"),gN=S(ie.string,"roomKey"),
yN=S(Cp,"mediaMode","video"),$r=E($i.selectLabel,$i.selectHidden,xC,(e,t,r)=>({label:e,hidden:t,place:r})),Rf=E(AC,_C,$C,
(e,t,r)=>({layout:e,containerStyle:t,submitObjectType:r})),Bs=E($r,f0,h0,RC,IC,OC,CC,$i.selectMissingRequired,$i.selectValidationError,
(e,t,r,n,a,i,o,s,l)=>({...e,validation:t,required:r,help:n,placeholder:a,size:i,aiEnabled:o,missingRequired:s,errorMessage:l})),
vN=E(NC,PC,Lc,m0,(e,t,r,n)=>({iterationLabel:e,nounLabel:t,icon:r,color:n})),Uc=E($r,Rf,$i.selectAppNodeVariant,(e,t,r)=>({
...e,...t,variant:r})),bN=E(Uc,e=>({...e,variant:$("tabGroup")})),wN=E(Uc,e=>({...e,variant:$("tab")})),TN=E(Uc,e=>({...e,
variant:$("folder")})),EF=E($r,Rf,Lc,g0,y0,v0,(e,t,r,n,a,i)=>({...e,...t,icon:r,hideHeader:n,nextLabel:a,finishLabel:i})),
kN=E($r,Rf,vN,J2,DC,MC,jC,LC,b0,UC,(e,t,r,n,a,i,o,s,l,c)=>({...e,...t,...r,variant:n,showHeader:a,collapsible:i,collapsedByDefault:o,
actionMenu:s,reorderable:l,orderField:c})),SN=E($r,FC,BC,(e,t,r)=>({...e,hideTopBar:t,hideNav:r})),EN=E($r,WC,HC,w0,T0,(e,t,r,n,a)=>({
...e,itemLabel:t,summary:r,min:n,max:a})),fn=E($r,$i.selectFlowStepVariant,qC,y0,v0,k0,VC,YC,zC,KC,GC,JC,ZC,XC,(e,t,r,n,a,i,o,s,l,c,u,d,f,h)=>({
...e,variant:t,autoAdvance:r,nextLabel:n,finishLabel:a,actionLabel:i,idleTitle:o,idleDescription:s,runningTitle:l,runningDescription:c,
authTitle:u,authDescription:d,noCreditsTitle:f,noCreditsDescription:h})),xN=E(fn,S0,Z2,E0,x0,X2,Fs,QC,e2,(e,t,r,n,a,i,o,s,l)=>({
...e,variant:$("aiQuery"),promptTemplate:t,imageSource:r,resultObjectType:n,typeDescription:a,model:i,mockEnabled:o,mockResultCount:s,
mockResults:l})),AN=E(fn,S0,E0,x0,Q2,t2,r2,n2,a2,i2,o2,Fs,s2,(e,t,r,n,a,i,o,s,l,c,u,d,f)=>({...e,variant:$("aiChat"),promptTemplate:t,
resultObjectType:r,typeDescription:n,model:a,maxUserTurns:i,steeringChips:o,voiceInput:s,speakReplies:l,speechLang:c,inputPlaceholder:u,
mockEnabled:d,mockReplies:f})),_N=E(fn,l2,(e,t)=>({...e,variant:$("fetchData"),fetchUrl:t})),$N=E(fn,A0,eN,Fs,c2,(e,t,r,n,a)=>({
...e,variant:$("imageGeneration"),prompt:t,model:r,mockEnabled:n,mockImageUrl:a})),RN=E(fn,A0,u2,tN,d2,Fs,p2,(e,t,r,n,a,i,o)=>({
...e,variant:$("audioGeneration"),prompt:t,lyrics:r,model:n,durationSec:a,mockEnabled:i,mockAudioUrl:o})),IN=E(fn,f2,rN,
h2,Fs,m2,(e,t,r,n,a,i)=>({...e,variant:$("transcribe"),audioSourceUrl:t,model:r,language:n,mockEnabled:a,mockTranscript:i})),
ON=E(fn,nN,g2,y2,v2,(e,t,r,n,a)=>({...e,variant:$("publishData"),sourceExpression:t,publishDataType:r,publishScope:n,publishVariant:a})),
CN=E(fn,b2,(e,t)=>({...e,variant:$("script"),script:t})),_0=E($r,aN,iN,oN,sN,k0,w2,T2,k2,lN,Lc,(e,t,r,n,a,i,o,s,l,c,u)=>({
...e,variant:t,functionName:r,args:n,signInFirst:a,actionLabel:i,refreshCallables:o,onSuccessNavigate:s,successMessage:l,
size:c,icon:u})),$0=E(Bs,cN,uN,Tf,(e,t,r,n)=>({...e,variant:t,textTransform:r,value:n})),R0=E(Bs,dN,w0,T0,_2,kO,(e,t,r,n,a,i)=>({
...e,variant:t,min:r,max:n,step:a,value:i})),I0=E(Bs,pN,zw,(e,t,r)=>({...e,variant:t,value:r})),O0=E(Bs,fN,Tf,(e,t,r)=>({
...e,format:t,value:r})),C0=E(Bs,hN,mN,$2,R2,I2,O2,C2,N2,P2,D2,M2,j2,kf,(e,t,r,n,a,i,o,s,l,c,u,d,f,h)=>({...e,variant:t,
placeholderIcon:r,imageOutputOptions:n,aiSystemPromptFormula:a,userAvatarUid:i,showCamera:o,showFilePicker:s,showSearch:l,
showEdit:c,showCommit:u,multiple:d,maxSizeMb:f,value:h})),N0=E($r,L2,U2,F2,f0,h0,B2,lr,(e,t,r,n,a,i,o,s)=>({...e,htmlTemplate:t,
purpose:r,fieldType:n,validation:a,required:i,actions:o,value:s})),P0=E($r,lr,(e,t)=>({...e,value:t})),D0=E($r,W2,H2,q2,
lr,(e,t,r,n,a)=>({...e,parameters:t,returns:r,returnTypeHint:n,value:a})),M0=E($r,lr,(e,t)=>({...e,value:t})),j0=E($r,gN,
V2,Y2,yN,z2,K2,G2,(e,t,r,n,a,i,o,s)=>({...e,roomKey:t,displayName:r,identity:n,mediaMode:a,displayMode:i,maxTiles:o,focusIdentity:s})),
NN=(e,t)=>{if(e.type.includes(":")||e.type in t)return e.type;let r=eb(e.type);if(r.variant!==void 0)return`${r.type}:${r.
variant}`;if(e.variant){let n=e.variant.includes(":")?e.variant.split(":")[0]:e.variant;return`${e.type}:${n}`}return e.
type};var Fc=E(K,H,(e,t)=>{let{rootType:r,nodeTypes:n}=bf(t);if(dn(t))return r;let a=$f(e,t.key);if(Ae(a)&&a.right)return NN(a.
right,n)}),PN=e=>e,L0=E(PN,lt,(e,t)=>{let{nodeTypes:r}=e,n=r[t];if(n){let{allowedChildTypes:a,category:i="",icon:o,color:s,
label:l}=n;return{allowedChildTypes:a,name:t,category:i,icon:o,color:s,label:l}}return{allowedChildTypes:[],name:t,category:""}}),
Ss=E(H,Fc,(e,t="")=>L0(bf(e),t)),DN=E(Ss,e=>e.allowedChildTypes),MN=E(H,DN,(e,t)=>t.map(r=>L0(bf(e),r))),jN=E(Fc,Ss,Lc,(e,t,r)=>Ae(
r)&&r.right?r.right:t.icon||e||"objects"),LN=E(Ss,m0,(e,t)=>Ae(t)&&t.right?t.right:e.color||"#616161"),Bc=E(K,H,(e,t)=>dn(
t)?Et(e,t.key):Bw(t)?Et(e,`${t.key}.${t.node.name}`):[]),U0=E(Bc,e=>e.length>0),UN=E(H,U0,(e,t)=>!t&&!dn(e)),FN=E(Et,e=>e.
find(t=>t.node.type===gr)),F0=E(K,H,(e,t)=>{let{scope:r}=t;return r.node.type!==gr?0:1+F0(e,js(r))}),BN=E(K,lt,(e,t)=>La(
e,t,ja)),WN=E(K,H,sf,(e,t,r)=>{let n=Fc(e,t.key);if(!n)return[];let a=Ss(e,r.key),i=[];a.allowedChildTypes.includes(n)&&
i.push("into");let o=BN(e,r.key);return o&&Ss(e,o.key).allowedChildTypes.includes(n)&&(i.push("before"),i.push("after")),
i}),xF=E(K,H,sf,(e,t,r,n)=>n,(e,t,r,n)=>{let a=WN(e,t.key,r.key),{mouseY:i,elementTop:o,elementBottom:s}=n,l=r.key;if(a.
length===0)return;let c=s-o,u=i-o<=10,d=s-i<=10,f=!u&&!d,h=i-o<=c/2,v=s-i<=c/2,b=a.includes("before"),T=a.includes("afte\
r");if(a.includes("into")&&f)return{target:l,action:"into",position:"center"};if(h&&b)return{target:l,action:"before",position:"\
top"};if(v&&T)return{target:l,action:"after",position:"bottom"}}),AF=Dc(Bn({include:ja,direction:"forward"})),_F=Dc(Bn({
include:ja,direction:"back"})),B0=E(K,v$,(e,t)=>Bn({include:ja,direction:t,traverseChildren:r=>{if(!ja(r))return!0;let n=d0(
e,r.key);return Ae(n)&&!!n.right}})),$F=E(K,lt,(e,t)=>Us(e,t,B0(e,"forward"))),RF=E(K,lt,(e,t)=>Us(e,t,B0(e,"back"))),IF=E(
K,e=>wf(e,"")),HN=e=>E(wf,t=>vw(t,e,"output")),qN=E(K,H,(e,t)=>uv(t)?t:La(e,t.key,uv)),OF=E(K,qN,(e,t)=>{if(!t||!t.node.
submitObjectType)return;let{scope:r,node:n,key:a}=t,i=wf(e,a),o=jn(e.def,n),s=d=>xr([r.key,`${o}$${d}`]),l=s("id"),c=s("\
createdAt"),u=s("createdBy");return{pointer:t,type:t.node.submitObjectType,idKey:l,createdAtKey:c,createdByKey:u,obj:i}}),
W0=E(K,HO,(e,t)=>Zw(t,Bn({include:r=>{let n=ap(Af(e,r.key),!1),a=!!ap(_f(e,r.key),void 0);return n||a}}))),VN=E(K,lt,W0,
Us),YN=(e,t)=>M(Ur(e,t))?void 0:VN(e,t),CF=E(K,lt,W0,r0),zN=E(K,lt,(e,t)=>r0(e,t,Bn({traverseParent:ls,include:r=>{if(r.
node.type!==Ci)return!1;let n=kf(e,r.key);if(M(n)||Array.isArray(n.right))return!1;let{url:a,previewUrl:i}=n.right;return!a&&
!!i}}))),NF=E(K,zN,(e,t)=>t.flatMap(r=>{let n=Je(kf(e,r.key));return Array.isArray(n)?[]:[{pointerKey:r.key,value:n,imageOutputOptions:ap(
ZO(e,r.key),void 0)}]})),KN=E(Uc,Te),GN=E(bN,Te),JN=E(wN,Te),ZN=E(TN,Te),XN=E(kN,Te),QN=E(SN,Te),eP=E(EN,Te),tP=E(fn,Te),
rP=E(xN,Te),nP=E(AN,Te),aP=E(_N,Te),iP=E($N,Te),oP=E(RN,Te),sP=E(IN,Te),lP=E(ON,Te),cP=E(CN,Te),uP=E(_0,Te),dP=E($0,Te),
pP=E(R0,Te),fP=E(I0,Te),hP=E(O0,Te),mP=E(C0,Te),gP=E(N0,Te),yP=E(P0,Te),vP=E(D0,Te),bP=E(M0,Te),wP=E(j0,Te),H0=E(ji,S2,E2,
x2,A2,b0,(e,t,r,n,a,i)=>({...e,nodeTypes:t,rootType:r,canAdd:n,canEdit:a,reorderable:i})),TP=E(H0,Te),kP=E(K,H,(e,t)=>{let{
node:r,key:n}=t;switch(S_(r.type)){case xs:let a=qO(e,n);return Ae(a)&&a.right==="stringArray"?l0(e,n):$0(e,n);case _s:return I0(
e,n);case As:let i=VO(e,n);return Ae(i)&&i.right==="intArray"?s0(e,n):R0(e,n);case $s:return O0(e,n);case Ci:return C0(e,
n);case Rs:return jc(e,n);case gr:return r.isRepeating?p0(e,n):H0(e,n);case oa:return N0(e,n);case Tc:return c0(e,n);case Oi:
return P0(e,n);case la:return D0(e,n);case ca:return M0(e,n);case Fr:return fn(e,n);case Sc:return _0(e,n);case Fp:return j0(
e,n);default:return ji(e,n)}}),SP=E(K,xf,(e,t)=>{let r=g0(e,t.key);return Ae(r)&&r.right===!0}),Li=E(K,Kw,(e,t)=>t.filter(
r=>{let n=Wa(e,r.key);return!(Ae(n)&&n.right)})),pv={kind:"auto"},EP=40,xP=e=>e?.mode==="spatial",Si=(e,t,r)=>{if(typeof r==
"number")return Number.isFinite(r)?r:void 0;if(typeof r!="string")return;if(!r.startsWith("@")){if(r.trim()==="")return;
let i=Number(r);return Number.isFinite(i)?i:void 0}let n=_r(e,qp(r),t);if(!Ae(n))return;let a=n.right;return typeof a=="\
number"&&Number.isFinite(a)?a:void 0},AP=E(K,H,eC,(e,t,r)=>{if(!Ae(r))return;let n=r.right;if(!xP(n))return;let a=Si(e,t.
key,n.cols);if(a===void 0)return;let i=Math.floor(a);if(i<1)return;let o=Si(e,t.key,n.rows),s=o!==void 0&&Math.floor(o)>=
1?Math.floor(o):void 0,l=typeof n.rowHeight=="number"&&Number.isFinite(n.rowHeight)&&n.rowHeight>0?n.rowHeight:void 0,c=typeof n.
minColumnWidth=="number"&&n.minColumnWidth>0?n.minColumnWidth:EP;return{cols:i,rows:s,rowHeight:l,minColumnWidth:c}}),fv=e=>e===
void 0?1:Math.max(1,Math.floor(e)),_P=(e,t)=>{let r=Math.min(Math.max(0,Math.floor(e.x)),t.cols-1),n=Math.max(0,Math.floor(
e.y)),a=Math.min(fv(e.w),t.cols-r),i=fv(e.h);return t.rows!==void 0&&(n=Math.min(n,t.rows-1),i=Math.min(i,t.rows-n)),a=Math.
max(1,a),i=Math.max(1,i),{kind:"placed",x:r,y:n,w:a,h:i}},$P=E(K,H,(e,t,r)=>r,(e,t,r)=>{let n=t.node.place,a=Pp.is(n)?n:
void 0;if(!a)return pv;let i=Si(e,t.key,a.x),o=Si(e,t.key,a.y);if(i===void 0||o===void 0)return pv;let s=Si(e,t.key,a.w),
l=Si(e,t.key,a.h);return _P({x:i,y:o,w:s,h:l},r)}),RP=E(K,Li,(e,t)=>t.flatMap(r=>Pc(r)?q0(r)?[]:Et(e,r.key).filter(n=>{let a=Wa(
e,n.key);return!(Ae(a)&&a.right)}):[r])),q0=e=>{var t,r;return((r=Nc((t=e.node.data)==null?void 0:t.span))==null?void 0:
r.mode)==="grid"},IP=E(Li,e=>e.filter(t=>Pc(t)&&q0(t))),OP=E(K,Li,(e,t,r)=>r,(e,t,r,n)=>n,(e,t,r,n)=>{let a=t.find(o=>Pc(
o)&&o.node.name===r);if(!a)return[];let i=[];return Et(e,a.key).forEach((o,s)=>{let l=Wa(e,o.key);if(Ae(l)&&l.right)return;
let c=$P(e,o.key,n);c.kind==="placed"&&i.push({index:s,x:c.x,y:c.y})}),i}),PF=E(K,(e,t)=>t,(e,t,r)=>r,(e,t,r,n)=>n,(e,t,r,n)=>{
var a;let i=H(e,r),o=Nc((a=i.node.data)==null?void 0:a.span);if(!o||o.mode!=="grid")return[];let s=OP(e,t,o.slots,n);if(s.
length===0)return[];let l=CP(e,t,o.slots),c=s.map(d=>{let f=l[d.index];if(f===void 0)return;let h=_r(e,o.axis,f);return Ae(
h)?h.right:void 0}),u=[];for(let d of Et(e,r)){let f=Wa(e,d.key);if(Ae(f)&&f.right)continue;let h=lr(e,d.key),v=Ae(h)?Tp(
h.right):void 0;if(!v)continue;let b={start:v.start,end:v.end},T=[];s.forEach((k,x)=>{let R=c[x];R!==void 0&&vf(b,R)&&T.
push(k.index)}),T.length>0&&u.push({recordKey:d.key,slots:T})}return II(u,s)}),CP=(e,t,r)=>{let n=Li(e,t).find(a=>Pc(a)&&
a.node.name===r);return n?Et(e,n.key).map(a=>a.key):[]};var NP=e=>typeof e=="object"&&e!==null&&"status"in e&&e.status==="running",PP=(e,t)=>NP(Je(lr(e,t)))?Et(e,t).map(r=>r.key):
[],DP=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),hv=new WeakMap,MP=(e,t)=>{var r;let n=hv.get(e);n||(n=new Map,hv.set(e,
n));let a=n.get(t);if(a!==void 0)return a;let i;try{i=new RegExp(`(^|[^\\w$.])${DP(t)}\\s*\\??\\.\\s*(partial|ready)\\b`).
test((r=JSON.stringify(e))!=null?r:"")}catch{i=!0}return n.set(t,i),i},jP=(e,t)=>{if(Et(e,t).length>0)return!0;let{name:r}=H(
e,t).node;return r?MP(e.def,r):!1},Ct=(e,t)=>{let r=Db(e);return{...e,instance:{...r,...t}}},V0=(e,t)=>{switch(t.type){case Lb:
return FP(e,t);case Ub:return BP(e,t);case Fb:return WP(e,t);case Bb:return HP(e,t);case Wb:return qP(e,t);case Hb:return VP(
e,t.payload);case qb:return YP(e,t);case Qb:return K0(e,t.payload);case Vb:return KP(e,t);case Xb:return J0(e,t.payload);case Yb:
return GP(e,t.payload);case Zb:return JP(e,t);case zb:return Sp(e,t.payload);case Kb:return ZP(e,t);case Gb:return eD(e,
t);case Jb:return rD(e);case tw:return nD(e,t);case af:return X0(e,t);case ew:return t.payload.actions.reduce((r,n)=>V0(
r,n),e)}},LP=(e,t)=>{let r=t.payload.pointerKey;return H(e,r)},Y0=(e,t)=>{let r=Ur(e,t);if(M(r)){console.warn(`[orgicore\
] ignoring write to unresolvable pointer "${t}" \u2014 the node is not declared on the current app def (${r.left}).`);return}
return r.right},UP=e=>t=>t.pointer===e.pointer?e:t,FP=(e,t)=>{let{appDef:r,appInstance:n}=t.payload;return{...e,def:r,instance:n}},
BP=(e,t)=>{let{appInstance:r}=t.payload;return{...e,instance:r}},WP=(e,t)=>{let{appDef:r}=t.payload;return{...e,def:r}},
HP=(e,t)=>{let{data:r}=t.payload;return{...e,context:{...e.context,...r}}},qP=(e,t)=>{let{repo:r}=t.payload;return{...e,
repo:r}},z0=(e,t,r)=>{let n=Un(e),a=tf(e),i={pointer:t,length:r};if(!a[t])return Ct(e,{lengths:[...n,i]});let s=n.map(l=>l.
pointer===t?i:l);return Ct(e,{lengths:s})},VP=(e,t)=>{let{value:r,pointerKey:n}=t,a=Y0(e,n);if(!a)return e;let{key:i,scope:o,
node:s}=a;if(s.isDerived)return e;let l=Ln(e),c={pointer:i,value:r},d=Mb(e)[i];if(!d){let v=cf(e,o.key).reduce((b,T)=>{if(Gp(
T.node)){let k=T.index+1,x=js(T),R=Je(Fa(e,x));if(k>R)return z0(b,x,k)}return b},e);return Ct(v,{data:[...l,c]})}if(d.value===
r)return e;let f=l.map(UP(c));return Ct(e,{data:f})},Wc=e=>(t,r,n)=>mR(e,t,r,n),YP=(e,t)=>{let r=Y0(e,t.payload.pointerKey);
if(!r)return e;let a=Ln(e).filter(i=>i.pointer!==r.key);return Ct(e,{data:a})},K0=(e,{pointerKey:t})=>{let r=zP(e,t),n=Ln(
e),a=Un(e),i=n.filter(s=>!r.has(s.pointer)),o=a.filter(s=>!r.has(s.pointer));return i.length===n.length&&o.length===a.length?
e:Ct(e,{data:i,lengths:o})},zP=(e,t)=>{let r=new Set,n=a=>{if(!r.has(a)){r.add(a);for(let i of Et(e,a))n(i.key)}};return n(
t),r},G0=(e,t,r)=>{let n=[],a=new Set,i=s=>{if(!a.has(s.key)){a.add(s.key),r(s)&&n.push(s.key);for(let l of Et(e,s.key))
i(l)}},o=Ur(e,t);return Ae(o)&&i(o.right),n},KP=(e,t)=>{let{node:r,isIteration:n,key:a}=LP(e,t),{index:i}=t.payload,o=Ln(
e),s=Un(e),l=tf(e);if(!r.isRepeating||n)return e;let c=Wc(e),u=o.map(h=>{let{pointer:v}=h,b=sa(e,a,v);if(b>=i){let T=c(a,
v,b+1);return{...h,pointer:T}}return h}),d=s.map(h=>{let{pointer:v,length:b}=h;if(a===v)return{pointer:v,length:b+1};let T=sa(
e,a,v);if(T>=i){let k=c(a,v,T+1),x=Fn(e,k);return{length:b,pointer:js(x)}}return h}),f=Ct(e,{data:u,lengths:d});if(!l[a]){
let h=Un(f);return Ct(f,{lengths:[...h,{pointer:a,length:1}]})}return f},Sp=(e,{pointerKey:t,toIndex:r})=>{let n=Fn(e,t),
a=n.key;if(!n.node.isRepeating)return e;let i=Ln(e),o=Un(e),s=Wc(e),l=n.index,c=Math.min(l,r),u=Math.max(l,r),d=i.map(h=>{
let{pointer:v}=h,b=sa(e,a,v);if(b>=c&&b<=u){let T=b===l?r:b>l?b-1:b+1,k=s(a,v,T);return{...h,pointer:k}}return h}),f=o.map(
h=>{let{pointer:v}=h,b=sa(e,a,v);if(b>=c&&b<=u){let T=b===l?r:b>l?b-1:b+1,k=s(a,v,T),x=Fn(e,k);return{...h,pointer:js(x)}}
return h});return Ct(e,{data:d,lengths:f})},GP=(e,{fromIndex:t,toIndex:r,pointerKey:n})=>{let a=Fn(e,n),i=a.key,o=Ln(e);
if(!a.node.isRepeating)return e;let s=Wc(e),l=o.map(c=>{let{pointer:u}=c,d=sa(e,i,u);if(d===t||d===r){let h=s(i,u,d===t?
r:t);return{...c,pointer:h}}return c});return Ct(e,{data:l})},J0=(e,{pointerKey:t})=>{var r;let{scope:n,isIteration:a,key:i}=H(
e,t);if(!a){let h=`${t}[`,v=Ln(e).filter(T=>!T.pointer.startsWith(h)),b=Un(e).filter(T=>T.pointer!==t&&!T.pointer.startsWith(
h));return Ct(e,{data:v,lengths:b})}let o=((r=Gr(e,i))==null?void 0:r.key)||"",s=Ln(e),l=Un(e),c=n.index,u=Wc(e),d=s.flatMap(
h=>{let{pointer:v}=h,b=sa(e,o,v);if(b===c)return[];if(b>c){let T=u(o,v,b-1);return{...h,pointer:T}}return h}),f=l.flatMap(
h=>{let{pointer:v,length:b}=h;if(o===v){let k=h.length-1;return k===0?[]:{pointer:v,length:k}}let T=sa(e,o,v);if(T===c)return[];
if(T>c){let k=u(o,v,T-1),x=Fn(e,k);return{length:b,pointer:js(x)}}return h});return Ct(e,{data:d,lengths:f})},JP=(e,t)=>{
let{pointerKey:r,toPointerKey:n,target:a}=t.payload,i=H(e,r),o=Gr(e,i.key);if(!o)return e;let s=H(e,n);if(!ja(i)||!ja(s)||
i.key===s.key)return e;if(a==="into"){let l=fO(s),c=H(e,l);if(o.key===c.key)return e;let[u]=mv(e,i,o,c);return u}if(a===
"before"||a==="after"){if(dn(s))return e;let l=Gr(e,s.key);if(!l)return e;let c=i.scope.index,u=s.scope.index,d=a==="bef\
ore"?-1:0,f=a==="after"?1:0;if(o.key===l.key){if(c===u)return e;let b=c<u?d:f,T=u+b;return T===c?e:Sp(e,{pointerKey:i.key,
toIndex:T})}let[h,v]=mv(e,i,o,l);if(e!==h){let b=u+f;return Sp(h,{pointerKey:v,toIndex:b})}}return e},mv=(e,t,r,n)=>{let{
key:a,scope:i}=t;if(Gw(e,a,n.key))return[e,a];let o=i.index,s=Je(Fa(e,n.key)),l=tf(e),c=Ln(e),u=Un(e),d=`${n.key}[${s}]`,
f=c.flatMap(T=>{if(sa(e,r.key,T.pointer)===o){let x=T.pointer.replace(a,d);return[T,{...T,pointer:x}]}return T}),h=u.flatMap(
T=>{if(n.key===T.pointer){let k=T.length+1;return{pointer:T.pointer,length:k}}if(T.pointer.startsWith(a)){let k=T.pointer.
replace(a,`${n.key}[${s}]`);return[T,{pointer:k,length:T.length}]}return T}),v=Ct(e,{data:f,lengths:h});if(!l[n.key]){let T=Un(
v);v=Ct(v,{lengths:[...T,{pointer:n.key,length:1}]})}return[J0(v,{pointerKey:a}),d]},ZP=(e,t)=>{let{pointerKey:r,args:n}=t.
payload;return Ct(e,n===void 0?{cursor:r}:{cursor:r,cursorArgs:n})},XP=new Set(["script","publishData"]),QP=(e,t)=>{let r=Mb(
e);return G0(e,t,n=>n.node.type===Fr&&typeof n.node.variant=="string"&&XP.has(n.node.variant)).some(n=>{var a;let i=(a=r[n])==
null?void 0:a.value;return typeof i=="object"&&i!==null&&i.status==="running"})},eD=(e,t)=>{let{pointerKey:r,args:n}=t.payload;
if(!r)return e;let a=rf(e),i=nf(e),o=u=>G0(u,r,d=>d.node.type===Es).filter(d=>!QP(u,d)).reduce((d,f)=>K0(d,{pointerKey:f}),
u);if(r===a&&tD(i,n))return o(e);let s=ef(e),l=jb(e),c=Ct(e,{navStack:a?[...s,a]:s,navStackArgs:a?[...l,i]:l,cursor:r,cursorArgs:n});
return o(c)},tD=(e,t)=>{let r=e??{},n=t??{},a=Object.keys(r),i=Object.keys(n);return a.length!==i.length?!1:a.every(o=>r[o]===
n[o])},rD=e=>{let t=ef(e),r=jb(e),n=t.slice(0,-1),a=r.slice(0,-1),i=t[n.length]||FO(e),o=r[n.length];return Ct(e,{navStack:n,
navStackArgs:a,cursor:i,cursorArgs:o})},Z0=(e,t)=>{let r=H(e,t),{node:n,key:a,scope:i}=r,o=n.pageSize;if(o===void 0)return;
let s=typeof o=="number"?o:Je(_r(e,o,i.key))||0;if(s<=0)return;let l=n.maxLength,c=l===void 0?void 0:typeof l=="number"?
l:Je(_r(e,l,i.key)),u=c??1/0,d=n.data;if(oc(d)){let h=lr(e,a);if(Ae(h)&&Array.isArray(h.right)){let v=h.right.length;u=c!==
void 0?Math.min(v,c):v}}let f=Je(Fa(e,a));return{key:a,pageSizeValue:s,currentLength:f,totalLength:u}},X0=(e,t)=>{let{pointerKey:r,
page:n}=t.payload,a=Z0(e,r);if(!a)return e;let i=(n+1)*a.pageSizeValue;return z0(e,a.key,i)},nD=(e,t)=>{let{pointerKey:r}=t.
payload,n=Z0(e,r);if(!n)return e;let{currentLength:a,totalLength:i,pageSizeValue:o}=n;if(a>=i)return e;let s=Math.ceil(a/
o)-1;return X0(e,{type:af,payload:{pointerKey:r,page:s+1}})},aD=(e=V_,t={},r)=>{let n={def:e,context:t,repo:r},i=aR(l=>{
n=V0(n,l)}),o=()=>n;return i.getState=o,{api:i,getState:o,sel:l=>(...c)=>l(n,...c)}},iD=(e,t={})=>{let{api:r,sel:n}=e,a=n(
Ur);r.initAppInstance();let i=(o,s="")=>{Object.entries(o).forEach(([l,c])=>{var u;if(c!==void 0){let d=xr([s,l]),f=a(d);
if(M(f)){if(String(f.left).endsWith("not found"))return;throw new Error(String(f.left))}let h=f.right;if(h.node.isRecord&&
Mn.is(c)){let v=(u=h.node.recordKey)!=null?u:"key",b=h.node.recordValue;Object.entries(c).forEach(([T,k],x)=>{i(typeof b==
"string"?{[v]:T,[b]:k}:{[v]:T,...Mn.is(k)?k:{}},`${d}[${x}]`)})}else h.node.isRepeating&&oA.is(c)?c.forEach((v,b)=>{wu(v)?
r.insertSlot(h.key,b):i(v,`${d}[${b}]`)}):h.node.isOwnScope?Mn.is(c)&&i(c,`${d}[0]`):r.updateValue(h.key,c)}})};i(t)};var[DF,oD,MF]=Di("App"),[jF,sD,LF]=Di("Pointer"),Q0=(e={})=>Dt(e)?{pointerKey:e}:e;var Ep=(e,t)=>{let r=$f(e,t.key);if(!Ae(r)||r.right===void 0)return;let n=r.right,a=Bc(e,t.key);if(a.length===0)return{...n};
let i=[];for(let o of a){let s=Ep(e,o);s&&i.push(s)}return{...n,_children:i}};var eT=(e,t)=>e.length===t.length&&e.every((r,n)=>Object.is(r,t[n])),tT=(e,t)=>Object.is(e,t)||Su(e,t),lD=(e,t,r,n=tT)=>{
let a=(0,Fi.useRef)(void 0),i=()=>{let o=e.getState(),s=a.current;if(s&&s.state===o&&eT(s.inputs,r))return s.result;let l=t(
o),c=s&&n(s.result,l)?s.result:l;return a.current={state:o,inputs:r,result:c},c};return(0,Fi.useSyncExternalStore)(e.subscribe,
i,i)},cD=(e,t,r,n)=>{let a=(0,Fi.useRef)(void 0),i=()=>{let o=e.getState(),s=a.current,l=s&&eT(s.inputs,r)?s.snapshot:void 0,
c=B$(l,o,t,n);return c!==l&&(s&&tT(s.snapshot.result,c.result)&&(c.result=s.snapshot.result),a.current={inputs:r,snapshot:c}),
c.result};return(0,Fi.useSyncExternalStore)(e.subscribe,i,i)},[UF,FF]=Di("AppData",{ctx:{}}),BF={createAppInstance:Eu(),
toOutputData:Db};var uD=(e,t)=>{switch(t){case"@root":return aT(e);case"@parent":return e.parentAppContext;case"@self":return e}return rT(
e,t)},rT=(e,t)=>e.name===t?e:e.parentAppContext?rT(e.parentAppContext,t):null,nT=(e,t)=>t===void 0||e.namespace===t?e:e.
parent?nT(e.parent,t):null,If=(e="@self")=>{let t=oD(),r=uD(t,e);if(!r)throw new Error(`App context not found for search\
 param ${e}`);return r},dD=e=>{let{namespace:t,pointerKey:r}=Q0(e),{name:n}=If(t),a=sD();if(r)return{namespace:n,pointerKey:r};
let i=nT(a,n);if(!i)throw new Error(`Pointer context not found for namespace ${n}`);return i},pD=(e,t)=>{let{store:r}=If(
t);return lD(r,e,[e])};var fD=(e,t)=>pD(e,t),Bi=e=>t=>fD(e,t),hD=e=>dD(e).pointerKey,mD=(e,t)=>{let r=hD(t),{store:n}=If(Q0(t).namespace);return cD(
n,a=>e(a,r),[e,r],r)},ee=e=>t=>mD(e,t),WF=ee(H),HF=ee(Kw),qF=ee(Li),VF=ee(AP),YF=ee(RP);var zF=ee(IP);var KF=ee(E(Fa,Je));var GF=Bi(rf),JF=Bi(nf),ZF=Bi(n0),XF=Bi(xf),QF=Bi(SP),e4=Bi(MO);var t4=ee(Sf);var r4=ee(kP),n4=ee(TP);var a4=ee(TC);var i4=ee(FN),o4=ee(F0),s4=ee(Bc),l4=ee(U0),c4=ee(MN),u4=ee(UN),d4=ee(jN),p4=ee(LN),f4=ee(Fc),h4=ee(kC),m4=ee(YN);var aT=e=>{let{parentAppContext:t}=e;return t?aT(t):e};var g4=ee(KN),y4=ee(GN),v4=ee(JN),b4=ee(ZN),w4=ee(XN),T4=ee(QN),k4=ee(eP),S4=ee(tP),E4=ee(rP),x4=ee(nP),A4=ee(aP),_4=ee(
iP),$4=ee(oP),R4=ee(sP),I4=ee(lP),O4=ee(cP),C4=ee(uP),N4=ee(dP),P4=ee(pP),D4=ee(fP),M4=ee(hP),j4=ee(mP),L4=ee(gP),U4=ee(
yP),F4=ee(vP),B4=ee(bP),W4=ee(wP);var[H4,q4]=Di("form");var Nf=e=>e,vD=V(Nf,e=>Wt(e,t=>t.name)),bD=V(Nf,e=>e.reduce((t,r)=>(t[r.name]={allowedChildTypes:[],icon:r.icon||"extens\
ion",color:r.color||"#9E9E9E",category:"plugins"},t),{})),wD=V(Nf,e=>e.map(t=>t.name)),TD=V(vD,lt,(e,t)=>e[t]),kD=[xs,As,
_s,Ci,$s,Rs,Oi,la,ca],SD=e=>{let t=[...kD,oa,"textContent","subsection",Sc,...wD(e)],r=bD(e),n=["appNode:folder",ms,la,ca];
return{app:{allowedChildTypes:n,icon:"dashboard",color:"#3468b2"},screen:{allowedChildTypes:["appNode:tabGroup","form","\
flow",gr,...t],icon:"laptop_mac",color:"#6c46b9",category:"layout"},form:{allowedChildTypes:[...t],icon:"edit_square",color:"\
#ba6d36",category:"layout"},"appNode:folder":{allowedChildTypes:n,icon:"folder",color:"#b8853d",label:"Folder"},"appNode\
:tabGroup":{allowedChildTypes:["appNode:tab"],icon:"tab_group",color:"#4650b9",category:"layout",label:"Tab Group"},"app\
Node:tab":{allowedChildTypes:[...t,gr],icon:"tab",color:"#5e66ba",label:"Tab"},content:{allowedChildTypes:[],icon:"html",
color:"#a6593f",category:"content",label:"Html Content"},textContent:{allowedChildTypes:[],icon:"newsmode",color:"#a1456\
3",category:"content"},subsection:{allowedChildTypes:["appNode:tabGroup","form","flow",gr,...t],icon:"mobile_layout",color:"\
#3686a1",category:"layout",label:"Container"},tree:{allowedChildTypes:[...t],icon:"account_tree",color:"#00695c",category:"\
layout"},flow:{allowedChildTypes:["flowStep:aiQuery","flowStep:aiChat","flowStep:fetchData","flowStep:imageGeneration","\
flowStep:audioGeneration","flowStep:transcribe","flowStep:publishData","flowStep:script","repeat","appNode:tabGroup","fo\
rm",...t],icon:"route",color:"#2e7d32",category:"layout",label:"Flow"},repeat:{allowedChildTypes:[ms],icon:"repeat",color:"\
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
ED=e=>bb({t:wb({rootType:"app",nodeTypes:e,iterationLabel:"@(value.label || value.name || 'New ' + (value.variant || val\
ue.type)) + (value.isRepeating ? '[...]' : '')",nounLabel:"@value.variant || value.type",label:"App Config"})}),gv={anonOnly:"\
public",hybrid:"public",userOnly:"private"},xD="data-degraded-node",AD=`<div ${xD}="true" role="alert" style="margin:8px\
 0;padding:8px 12px;border:1px solid #e6b800;border-radius:6px;background:#fff8e1;color:#8a6d00;font-size:0.875rem;">\u26A0\uFE0F \
This part of the page couldn't be displayed.</div>`,_D=e=>({type:oa,name:e,htmlTemplate:AD}),$D=Hc.intersection([Hc.partial(
{value:bc}),Mn]),RD=HN($D),ID=e=>typeof e=="string"&&e.length>0?`unnamed_${e.replace(/[^A-Za-z0-9_]/g,"_")}`:"unnamed",OD=(e,t,r={})=>{
let n=(h,v=!1)=>{var b;let{t:T=[],value:k}=h,x=T.length>0?T.map(I=>n(I)):void 0,R;try{R=a(k)}catch(I){if(!r.lenient)throw I;
return _D((b=k.name)!=null?b:"unnamed")}let N={...R,...v||R.name?{}:{name:ID(k.id)},children:x};return N.submitObjectType&&
(N.children||(N.children=[]),N.children=[...N.children,...vb()]),N},a=h=>{let v=i(h),b=u_.decode(v);if(AA(b))return b.right;
let T=_A(b.left),k=sp(b.left),x=b.left.some(N=>N.context.some(I=>I.key==="columnBreaks")),R='Check that your node has a \
valid "type" property.';throw x&&(R="columnBreaks format mismatch. System expects number[] (e.g., [2, 5, 7]) but you pro\
vided responsive objects. Convert to legacy format or update types."),new Error(`\u{1F6A8} Design Node Error - ${T}
\u{1F4CD} Location: ${k||"root"}
\u{1F4A1} Fix: ${R}
\u{1F4CB} Node: ${JSON.stringify(v,null,2).substring(0,500)}`)},i=h=>{let v=o(h),{name:b="",id:T,...k}=v;return{name:b,...k}},
o=h=>{let{type:v,...b}=h,T=TD(t,v);if(T){let{parameters:x={},description:R,icon:N,image:I,...P}=b;if(sA.is(x))return{type:oa,
htmlTemplate:`@${v}(${T.parameters.map(q=>x[q.name||""]||"undefined").join(",")})`,pluginName:v,...P}}let k=eb(v);if(k.variant!==
void 0)return{type:k.type,variant:k.variant,...b};if(v==="image"||v==="textContent")return{type:oa,...b};if(!H_.is(v))throw new Error(
`Invalid node type: ${v}`);if(v===kc)return{...h,isRepeating:!0};if(v===wc){let{appLogo:x,...R}=h,N={type:v,...R},I=N.authMode;
return I&&gv[I]&&(N={...N,authMode:gv[I]}),N}return h},s={def:ED(SD(t)),instance:e},l=RD(s,"t");if(M(l))return Ce(`Inval\
id design node: ${l.left}`);let c=l.right,{value:u={type:"app",name:""},...d}=c,f={value:{...u,name:""},...d};try{return $(
n(f,!0))}catch(h){return Ce(aA(h))}},CD=e=>e!==void 0&&!(typeof e=="object"&&e!==null&&!Array.isArray(e)&&Object.keys(e).
length===0),es=e=>{var t;if(!e||!e.data||e.data.length===0)return;let r=(t=e.data.find(o=>o.pointer==="value"))==null?void 0:
t.value,n=CD(r),i={def:bb({t:wb({rootType:"app",nodeTypes:{}})}),instance:e};if(n){let o=H(i,"t");return Ep(i,o)}else{let o=H(
i,"t"),s=Bc(i,o.key);if(s.length===0)return{type:"folder",name:""};let l=[];for(let c of s){let u=Ep(i,c);u&&l.push(u)}return{
type:"folder",_children:l}}},oT=e=>({versionId:e.versionId,apiVersion:e.apiVersion,minClientVersion:e.minClientVersion,appConfig:es(
e.appConfig),users:es(e.users),objectTypes:es(e.objectTypes),objectInstances:es(e.objectInstances),plugins:es(e.plugins)}),
sT=(e,t,r,n)=>{let{_children:a,...i}=e;if(r.push({pointer:`${t}.value`,value:i}),a&&a.length>0){r.push({pointer:`${t}.ex\
panded`,value:!0});let o=`${t}.t`;n.push({pointer:o,length:a.length}),a.forEach((s,l)=>{let c=`${o}[${l}]`;sT(s,c,r,n)})}},
ts=(e,t,r)=>{if(!e)return{};let n=[],a=[],{_children:i,...o}=e;o.type==="folder"&&Object.keys(o).length===1||n.push({pointer:"\
value",value:o}),i&&i.length>0&&(n.push({pointer:"expanded",value:!0}),a.push({pointer:"t",length:i.length}),i.forEach((c,u)=>{
sT(c,`t[${u}]`,n,a)}));let l={data:n,lengths:a};return t&&(l.cursor=t),r&&(l.navStack=r),l},ND=e=>({versionId:e.versionId,
apiVersion:e.apiVersion,minClientVersion:e.minClientVersion,appConfig:ts(e.appConfig,e.appConfig?"t[0]":void 0),users:ts(
e.users,e.users?"t[0]":void 0),objectTypes:ts(e.objectTypes,e.objectTypes?"t[0]":void 0),objectInstances:ts(e.objectInstances,
e.objectInstances?"t[0].t[0]":void 0),plugins:ts(e.plugins,e.plugins?"t[0]":void 0)});var PD="\0ORGIGGLY_SANDBOXED_WIDGET\0",Y4=Tt.intersection([Tt.type({kind:Tt.literal("sandboxed-widget"),pluginName:Tt.string,
params:Tt.UnknownRecord}),Tt.partial({embedsThirdPartyMedia:Tt.boolean,connections:Tt.array(yb),widgetOwner:Tt.string,widgetVersion:Tt.number})]),
DD=(e,t,{embedsThirdPartyMedia:r,connections:n,widgetOwner:a,widgetVersion:i}={})=>{let o={kind:"sandboxed-widget",pluginName:e,
params:t,...r?{embedsThirdPartyMedia:!0}:{},...n?.length?{connections:n}:{},...a!==void 0?{widgetOwner:a}:{},...a!==void 0&&
i!==void 0?{widgetVersion:i}:{}};return PD+JSON.stringify(o)};var MD=({name:e,htmlTemplate:t,parameters:r,runtime:n,embedsThirdPartyMedia:a,connections:i,widgetOwner:o,widgetVersion:s})=>(...l)=>{
let c=r.reduce((u,d,f)=>(u[d.name||`param${f}`]=l[f],u),{});return n==="sandboxed"?DD(e,c,{embedsThirdPartyMedia:a,connections:i,
widgetOwner:o,widgetVersion:s}):String(fI(Vp(t),c))},jD=e=>e.reduce((t,r)=>(t[r.name]=MD(r),t),{});var LD=Q.intersection([Q.type({name:Q.string}),bc]),UD=Q.intersection([bc,Mn]),FD=Q.union([Q.literal("text"),Q.literal("\
number"),Q.literal("boolean"),Q.literal("temporal")]),z4=FD.types.map(e=>e.value);var BD=Q.type({pointer:Q.string,value:Q.unknown}),WD=Q.type({pointer:Q.string,length:Q.number}),rs=Q.partial({cursor:Q.string,
navStack:Q.array(Q.string),data:Q.array(BD),lengths:Q.array(WD)}),K4=Q.intersection([Q.type({versionId:Q.string,appConfig:rs,
users:rs,objectTypes:rs,objectInstances:rs,plugins:rs}),Q.partial({apiVersion:Q.string,minClientVersion:Q.number})]),HD=Q.intersection(
[Q.type({id:Q.string,pointer:Q.string,type:Q.union([Q.literal("user"),Q.literal("group")])}),Q.partial({name:Q.string,email:Q.string,
isAdmin:Q.boolean,usernames:Q.string})]);var qD=e=>e,lT=V(qD,e=>e.fields.filter(t=>e$.is(t))),cT=V(lT,e=>Wt(e,t=>t.name)),Z4=V(cT,lt,(e,t)=>e[t]),VD=e=>{let t=e.
map(uT).filter(Qi);return ya(["name",...t]).map(n=>`value.${n}`).join(" || ")},uT=e=>{let t=cT(e),r=t.name||t.Name;if(r)
return r.name;let n=lT(e)[0];return n&&(n.type==="text"||n.type==="number")?n.name:"id"};var dT=["type","_scope","_groupKey"],X4=new Set(dT);var YD=e=>Qi(e.type)&&Qi(e.id),zD=e=>e,pT=V(zD,e=>e.types),Q4=V(pT,VD),KD=V(pT,e=>Wt(e,t=>t.name)),GD=V(KD,lt,(e,t)=>e[t]),
eB=V(GD,e=>e&&uT(e));var fT=e=>e,JD=V(fT,e=>e.nodes),ZD=V(fT,e=>e.plugins),rB=V(JD,ZD,(e,t)=>ya([...e.map(r=>r.name),...t.map(r=>r.name)]));var XD=(e,t)=>({metaModel:e,repo:{objects:t}}),QD=e=>e,Ws=e=>V(QD,t=>{let{data:r=[]}=t??{};return r.map(n=>bu(n.value)?{
...n.value,pointer:n.pointer}:n.value).filter(e.is)}),eM=Ws(s_),tM=Ws(UD),rM=Ws(Q_),iB=Ws(LD),Pf=Ws(HD),hT=e=>e,mT=(e,{lenient:t}={})=>{
let r=e.versionId,n=e.apiVersion,a=rM(e.plugins),i=tM(e.objectInstances).filter(YD),o=OD(e.appConfig,a,{lenient:t});return M(
o)?o:$({appConfig:o.right,users:e.users,objectTypes:eM(e.objectTypes),objectInstances:i,plugins:a,versionId:r,apiVersion:n})},
nM=V(hT,e=>mT(e)),oB=V(hT,e=>mT(e,{lenient:!0})),gT=e=>e,aM=V(gT,e=>({types:e.objectTypes})),sB=V(gT,aM,(e,t)=>XD(t,e.objectInstances)),
qc=e=>e,yT=e=>{let[t]=zp(e);return t},Df=e=>e.replace(/\.?value$/,""),vT=V(Pf,e=>Wt(e,t=>Df(t.pointer)));var Mf=V(qc,vT,lt,(e,t,r)=>{let n=t[r];if(!n)return;let{id:a,name:i=a,type:o,isAdmin:s}=n;if(o!=="group")return;let l=r?
Mf(e,yT(r)):void 0;return{id:a,name:i,parent:l,isAdmin:s}}),iM=V(qc,vT,lt,(e,t,r)=>{let n=t[r];if(!n)return;let{id:a,name:i=a,
email:o,type:s,isAdmin:l}=n;if(s!=="user"||!o)return;let c=Mf(e,yT(r));return{id:a,name:i,email:o,parent:c,isAdmin:l}}),
bT=V(Pf,e=>wn(e,t=>t.type)),wT=V(qc,bT,(e,t)=>(t.user||[]).flatMap(({pointer:a})=>{let i=iM(e,Df(a));return i?[i]:[]})),
lB=V(qc,bT,(e,t)=>t.group.flatMap(({pointer:n})=>{let a=Mf(e,Df(n));return a?[a]:[]})),oM=V(wT,e=>Wt(e,t=>t.email)),sM=V(
wT,e=>Wt(e,t=>t.name)),cB=V(sM,lt,(e,t)=>e[t]),uB=V(oM,lt,(e,t)=>e[t]),yv=e=>(e??"").split(/[\s,]+/).map(t=>t.trim().toLowerCase()).
filter(t=>t&&t!=="anon"),dB=V(Pf,lt,(e,t)=>{var r;let n=t.trim().toLowerCase();if(!n||n==="anon")return;let a=e.find(i=>i.
type==="user"&&yv(i.usernames).includes(n));if(a)return{id:a.id,name:(r=a.name)!=null?r:a.id,usernames:yv(a.usernames)}});var pB=29*24*60*60*1e3;var TT=["flowStep:script","content:data-script","content:action"],Hs=[{name:"publishData",async:!0,signature:'publishDat\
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
lM=Hs.filter(e=>e.async).map(e=>e.name),fB=Hs.filter(e=>!e.async).map(e=>e.name),cM=e=>TT.some(t=>t===e),uM=e=>cM(e)?Hs.
filter(t=>t.availableIn.includes(e)).map(t=>t.name):[],dM=Object.fromEntries(Hs.map(e=>[e.name,async()=>{throw new Error(
`${e.name} isn't available in a test pack: stub it in hosts.asyncHosts`)}])),pM=e=>{if(!M(e))return e;let t=e.left;return{
left:"failingExpression"in t?{message:t.message,expression:U_(t.failingExpression)}:{message:t.message,expression:t.source}}},
fM=e=>{if(!("$now"in e))return e;let{$now:t,...r}=e;if("now"in r&&r.now!==t)throw new Error(`orgPack: context sets both \
$now (${String(t)}) and now (${String(r.now)}) \u2014 pass one.`);return{...r,now:t}},hM=(e,t={})=>{var r,n,a,i;let o=nM(
ND(e));if(M(o))throw new Error(`org config failed to decode: ${String(o.left)}`);let s=o.right.appConfig,l=new Set(["sto\
rage","realtime","callable"].flatMap(I=>E$(s,I).map(P=>P.typeName))),c=[...new Set(((r=t.records)!=null?r:[]).map(I=>I.type).
filter(I=>!l.has(I)))];if(c.length)throw new Error(`orgPack: record type(s) ${c.join(", ")} are not declared as a dataso\
urce by any node in this config \u2014 the live app would never load them. Declare a data node (e.g. a subsection with data: \
{dataType, source: "storage"}) or remove the fixture records.`);let u=(n=t.records)!=null?n:[],d=u.filter(I=>I.isDeleted!==
!0),f=FI(o.right.objectTypes),h=u.filter(I=>I.isDeleted===!0&&f.has(I.type)),v={objects:[...o.right.objectInstances,...d],
...h.length?{deleted:h}:{}},b=fM(t.plugins?{...jD(o.right.plugins),...t.context}:(a=t.context)!=null?a:{}),T=aD(s,b,v);iD(
T,(i=t.init)!=null?i:{});let k=()=>T.getState(),x=[],R=I=>{let P=Wa(k(),I);return Ae(P)&&P.right===!0},N=I=>{let P=H(k(),
I);for(;P;){if(R(P.key))return!1;P=Gr(k(),P.key)}return!0};return{...T,evalAt:(I,P="")=>Je(_r(k(),I.startsWith("@")?I:`@${I}`,
P)),value:I=>Je(lr(k(),I)),lengthOf:I=>Je(Fa(k(),I)),setValue:(I,P)=>{T.api.updateValue(I,P)},clearValue:I=>{T.api.clearSubtree(
I)},setCursor:(I,P)=>{T.api.setCursor(I,P)},isVisible:N,visibleChildren:I=>N(I)?Li(k(),I).map(P=>P.key):[],runningSlot:I=>{
let P=as(k(),"",I);if(P===void 0)throw new Error(`runningSlot: no node named "${I}" in this org`);return PP(k(),P)},showsAnswerProgress:I=>{
let P=as(k(),"",I);if(P===void 0)throw new Error(`showsAnswerProgress: no node named "${I}"`);return jP(k(),P)},childKeys:I=>Et(
k(),I).map(P=>P.key),renderHtml:I=>{let P=H(k(),I).node.htmlTemplate;if(typeof P!="string")throw new Error(`no htmlTempl\
ate at pointer "${I}"`);let q=Vp(P);if(!q.startsWith("@"))return q;let J=Je(_r(k(),q,I));if(J!==void 0&&typeof J!="strin\
g")throw new Error(`htmlTemplate at "${I}" evaluated to a non-string (${JSON.stringify(J)}); the renderer rejects it. Wr\
ap a html\`\u2026\` result in a template: @\`\${html\`\u2026\`}\``);return String(J)},widgetCommands:x,nodeAt:I=>H(k(),I).
node,runScriptAt:(I,P,q,J)=>{let B=q??H(k(),I).node.script;if(typeof B!="string"||B.length===0)throw new Error(`no scrip\
t found at pointer "${I}"`);let he=async(...me)=>{(me.length===1&&Array.isArray(me[0])?me[0]:me).map(Ke=>{let Wr=as(k(),
I,String(Ke));if(Wr===void 0)throw new Error(`clearValues: no node named "${String(Ke)}" is in scope here`);return Wr}).
forEach(Ke=>T.api.clearSubtree(Ke))},re=async(me,ze,mt)=>{let Ke=as(k(),I,String(me));if(Ke===void 0)throw new Error(`se\
ndToWidget: no node named "${String(me)}" is in scope here`);if(!H(k(),Ke).node.pluginName)throw new Error(`sendToWidget\
: "${String(me)}" is not a widget node`);x.push({widget:String(me),key:Ke,command:String(ze),...mt===void 0?{}:{args:mt}})},
le=async me=>{T.api.updateValue(H(k(),I).key,me)},We=async me=>{T.api.bulkAction(vR(k(),I,me))};return yO(k(),I,B,{...P,
asyncHosts:{...dM,clearValues:he,sendToWidget:re,setValue:le,setValues:We,...P.asyncHosts}},J).then(pM)}}},mM=["id",...dT],
vv=e=>Object.fromEntries(Object.entries(e).filter(([t])=>!mM.includes(t))),bv=e=>typeof e=="object"&&e!==null&&!Array.isArray(
e),gM=(e=[])=>{let t=new Map(e.map(({id:o,type:s,...l})=>[`${s}/${o}`,l])),r=[],n=(o,s)=>{let l=String(s);if(typeof s!="\
string"||l.split("/").some(c=>c.length===0))throw new Error(`${o}: path "${l}" has an empty segment`);return l};return{writes:r,
record:o=>t.get(o),asyncHosts:{setRealtime:async(o,s)=>{if(n("setRealtime",o),!bv(s))throw new Error("setRealtime: `valu\
e` must be an object");let l=vv(s);return r.push({kind:"set",path:String(o),value:l}),t.set(String(o),l),l},updateRealtime:async(o,s)=>{
var l;if(n("updateRealtime",o),!bv(s))throw new Error("updateRealtime: `patch` must be an object");let c=Object.keys(s);
if(c.length===0)throw new Error("updateRealtime: `patch` must have at least one field");if(c.some(f=>f.includes("/")))throw new Error(
"updateRealtime: patch top-level fields only");let u=vv(s);r.push({kind:"update",path:String(o),value:u});let d={...(l=t.
get(String(o)))!=null?l:{}};return Object.entries(u).forEach(([f,h])=>{h===null?delete d[f]:d[f]=h}),t.set(String(o),d),
u}}}};var yM=(e,t,r)=>{if(t.size===0)return`No ${r}s declared. Add a declaration to satisfy the reference.`;let n=[...t].map(o=>({
p:o,d:mw(e,o)})).sort((o,s)=>o.d-s.d),a=n[0];if(a&&a.d<=3)return`Closest ${r}: \`${a.p}\`. Either rename the reference or\
 add \`${e}\` to the org config.`;let i=n.slice(0,5).map(o=>o.p).join(", ");return`Available ${r}s: ${i}. Either rename \
the reference or add \`${e}\`.`};var vM=["objectType","objectInstance","field","plugin","record","user"],hB=new Set([...y_,...v_,...Object.keys(Bp),...vM,
...Object.keys(Qv)]);var bM=e=>e.includes(m_)||e.includes("$")||e.includes("@")||e.includes("{"),wM=e=>{var t;let n=(e.startsWith("/")?e.slice(
1):e).split(".");return((t=n[n.length-1])!=null?t:"").replace(/\[\d+\]$/g,"")};var ia=e=>typeof e=="object"&&e!==null&&typeof e.type=="string",kT=new Set(["navigate","replaceScreen","pushCursor","set\
Cursor"]),TM=new Set(["replaceScreen","setCursor"]);var jf=e=>Array.isArray(e.arguments)?e.arguments:[],kM=e=>{if(!ia(e))return;let t=e.value;if(typeof t=="string")return t;
if(typeof t=="object"&&t!==null){let r=t.cooked;if(typeof r=="string")return r}},Lf=e=>{if(ia(e)){if(e.type==="Literal"&&
typeof e.value=="string")return e.value;if(e.type==="TemplateLiteral"&&Array.isArray(e.expressions)&&e.expressions.length===
0&&Array.isArray(e.quasis))return kM(e.quasis[0])}},SM=e=>(t,r)=>{var n;let a=[],[i,o]=jf(t);if(i===void 0)return a.push(
{path:r.path,kind:"host-arg-missing",message:`\`${e}()\` needs a target \u2014 the screen (or named node) to move to.`,fixHint:`\
Write \`${e}('screenName')\`; a Back button is \`back()\`.`,severity:"error"}),a;ia(o)&&o.type==="Literal"&&a.push({path:r.
path,kind:"host-arg-type",message:`\`${e}\`'s second argument must be an object of nav args, not a literal.`,fixHint:`e.\
g. \`${e}('detail', {id: $params.id})\`.`,severity:"error"});let s=Lf(i);if(s!==void 0&&s.length===0)return a.push({path:r.
path,kind:"host-arg-missing",message:`\`${e}()\` needs a target \u2014 the screen (or named node) to move to.`,fixHint:`\
Write \`${e}('screenName')\`; a Back button is \`back()\`.`,severity:"error"}),a;if(s===void 0||r.navTargets===void 0||bM(
s))return a;let l=wM(s);return l.length===0?a:r.navTargets.has(l)?(TM.has(e)&&((n=r.flowBearing)==null?void 0:n.has(l))===
!0&&a.push({path:r.path,kind:"action-replace-into-flow",message:`\`${e}("${s}")\` replaces into a screen that contains a \
flow \u2014 replace skips the flow-state reset, so re-entering shows the previous run's completed step instead of a fresh flo\
w.`,fixHint:`Use \`navigate("${s}")\` (push resets flow state under the target and gives Back a nav-stack entry).`,severity:"\
warning"}),a):(a.push({path:r.path,kind:"missing-screen",message:`\`${e}("${s}")\` does not match any named node in appCo\
nfig \u2014 the call will fail at runtime.`,fixHint:yM(l,r.navTargets,"navigation target"),severity:"error"}),a)},EM=(e,t)=>jf(
e).length===0?[]:[{path:t.path,kind:"host-arg-type",message:"`back()` takes no arguments \u2014 it always goes back one nav-s\
tack entry.",fixHint:"Use `back()`; to go to a specific screen use `navigate('screen')`.",severity:"warning"}],np=(e,t)=>{
if(!ia(e)||e.type!=="ObjectExpression")return;let r=Array.isArray(e.properties)?e.properties:[];for(let n of r){if(!ia(n)||
n.type!=="Property"||n.computed===!0)continue;let a=n.key;if((ia(a)?a.type==="Identifier"&&typeof a.name=="string"?a.name:
Lf(a):void 0)===t)return n.value}},xM=e=>ia(e)?e.type==="ObjectExpression"?[e]:e.type==="ArrayExpression"&&Array.isArray(
e.elements)?e.elements.filter(t=>ia(t)&&t.type==="ObjectExpression"):[]:[],wv=(e,t)=>(r,n)=>{var a;let i=n.objectTypeFieldTypes,
[o]=jf(r),s=Lf(np(o,"type"));if(i===void 0||s===void 0)return[];let l=i.get(s);if(l===void 0)return[];let c=(a=[...l].find(
([,u])=>u.kind==="builtin"&&u.name==="parentRef"))==null?void 0:a[0];return c===void 0?[]:xM(np(o,t)).filter(u=>np(u,"_p\
arent")!==void 0).map(()=>({path:n.path,kind:"tree-mixed-parent-spellings",message:`${e} writes \`_parent\` on a \`${s}\`\
, but \`${s}\` declares the \`parentRef\` field \`${c}\`, so the tree reads only \`${c}\` and ignores \`_parent\`.`,fixHint:`\
Write the parent's id to \`${c}\` instead (\`${c}: <parent id>\`), or remove the \`parentRef\` field from \`${s}\` to use\
 the implicit \`_parent\` link everywhere.`,severity:"error"}))},mB=new Map([...[...kT].map(e=>[e,SM(e)]),["back",EM],["\
publishData",wv("publishData","data")],["updateData",wv("updateData","patch")]]),gB=new RegExp(`\\b(?:${[...kT].join("|")}\
)\\(`);var ST=1024*1024,AM=1024*ST;var yB={free:250*ST,paid:5*AM};var _M=ET.keyof({Person:null});var $M=D.intersection([D.type({name:D.string}),D.partial({type:D.string})]),xT=D.intersection([D.type({name:D.string,fields:D.array(
$M)}),D.partial({description:D.string,wellKnown:_M})]),RM=D.keyof({appFeature:null,none:null}),IM=D.keyof({host:null,global:null,
user:null,group:null}),OM=D.partial({types:D.array(xT),scope:IM,nav:RM,plugins:D.array(D.string)}),CM=D.intersection([D.type(
{screen:D.string,title:D.string}),D.partial({pic:D.string})]),NM=D.intersection([D.type({name:D.string,shape:D.union([D.string,
D.record(D.string,D.string)])}),D.partial({description:D.string})]),PM=D.intersection([D.type({types:D.array(D.string),screens:D.array(
D.string)}),D.partial({functions:D.array(D.string),plugins:D.array(D.string),nav:D.array(CM),notifications:D.array(D.string),
slots:D.array(NM)})]),DM=D.partial({entities:D.array(D.string),seedSlots:D.array(D.string),labels:D.array(D.string)});var MM=D.intersection([D.type({name:D.string,hostType:xT,slot:D.string,fn:D.string}),D.partial({description:D.string})]),
jM=D.intersection([D.type({id:D.string,version:D.number,description:D.string,requires:OM,provides:PM}),D.partial({params:DM,
seams:D.array(MM)})]),LM=D.partial({nav:D.array(D.unknown),navFolder:D.string,notifications:D.array(D.unknown)}),UM=D.partial(
{appConfig:D.array(D.unknown),objectTypes:D.array(D.unknown),objectInstances:D.array(D.unknown),plugins:D.array(D.unknown),
shell:LM}),vB=D.type({manifest:jM,body:UM});var bB=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,
310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,
1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,
773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,
3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,
1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);var wB=[...t$];var FM={if:{min:3,max:3},and:{min:0,max:null},or:{min:0,max:null},length:{min:1,max:1},sum:{min:1,max:1},avg:{min:1,max:1},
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
max:2}};var TB=new Set(Hs.map(e=>e.name));var kB=new Map(TT.map(e=>[e,new Set(uM(e))])),SB=new Set(lM);var EB=new Map(Object.entries(FM));var BM=[{attribute:"data-action",label:"Declared action",html:'<button data-action="openTab" data-param-id="${id}">Open<\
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
er before navigating. **Forms only** \u2014 a flow reads `data-args`/`$args`, never `param`",status:"legacy"}],xB=BM.map(
e=>e.attribute).filter((e,t,r)=>r.indexOf(e)===t),Vc=[{id:"rel",tokens:["rel="],attributes:["rel"],fixHint:'Declare an a\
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
WM=Object.fromEntries(Vc.map(e=>[e.id,e]));var AB=Vc.flatMap(e=>[...e.tokens]),_B=Vc.filter(e=>e.prompt!==void 0).sort((e,t)=>e.prompt.order-t.prompt.order).map(e=>e.
prompt.line);var $B=WM.rel,RB=Vc.filter(e=>e.id!=="rel"&&e.attributes.length>0);var HM=["versionId","apiVersion","appConfig","objectTypes","objectInstances","plugins","users"],qM=["orgSummary","minCli\
entVersion"],IB=[...HM,...qM];var OB=new Map(Object.entries(b_));var CB=new Map(Object.entries(w_)),NB=new Map(Object.entries(T_).map(([e,t])=>[e,Object.entries(t)])),Tv,PB=Object.entries(
(Tv=k_.objectTypeField)!=null?Tv:{});var VM=["archiveData","archiveId"],DB=["archiveType",...VM];var MB=mc.Allow.OBJ|mc.Allow.ARR;var jB=[...Xv].filter(e=>e!=="variable");var YM="| `customize` | `feature`, `reason` | declares that you are changing an installed feature's own nodes. Without i\
t, the closing gate refuses any change inside a `feature-\u2026` folder |",LB=`

## Installed features

Folders named \`feature-<slug>\` hold installed features: tested functionality this org shares with others. Change a node \
inside one only when the request needs it, and declare the change first:

| op | fields | what it does |
|---|---|---|
${YM}`;var UB=new Set("a an the and or for of to in on with my our your me i we it its this that app apps application something\
 some thing things help keep can like want make build create need would should could be is are was let lets using use si\
mple new tool tools just also all any".split(" ")),zM=e=>e.length>4&&e.endsWith("ies")?`${e.slice(0,-3)}y`:e.length>3&&e.
endsWith("s")&&!e.endsWith("ss")?e.slice(0,-1):e;var KM=[[["chat","tutor","talk","conversation","speak","spoken","voice"],["ai-chat"]],[["ai","generate","generated","gen\
erator","smart"],["ai-query","image-generation"]],[["image","picture","photo","camera","illustrated"],["image-generation",
"ai-query"]],[["game","party","multiplayer","player","live","realtime","round"],["realtime","transitions"]],[["quiz","re\
vise","revision","flashcard","exam","study","learn","lesson"],["flows","tabs"]],[["booking","book","schedule","calendar",
"rota","signup","form","track","tracker","log"],["forms","storage-data"]],[["notify","notification","reminder","alert"],
["push"]],[["video","call","youtube"],["video"]],[["music","song","audio","jingle","playlist","podcast"],["audio"]],[["m\
ap","trip","travel","holiday","itinerary","route"],["maps"]],[["login","member","private","pin"],["org-login","auth-priv\
ate"]],[["team","group","share","shared","friend"],["group-scoped","realtime"]],[["personal","journal","diary"],["user-s\
coped"]]],FB=new Map(KM.flatMap(([e,t])=>e.map(r=>[zM(r),t])));var wi=1024*1024,BB={flat:[{type:/^image\//,maxBytes:10*wi},{type:/^audio\//,maxBytes:10*wi},{type:/^video\//,maxBytes:30*
wi}],images:[{type:/^image\//,maxBytes:10*wi}],audio:[{type:/^audio\//,maxBytes:5*wi}]},WB=30*wi;var GM=Ze.intersection([Ze.type({name:Ze.string}),Ze.partial({parent:Ze.union([Ze.string,Ze.null])})]),JM=Ze.type({orgIds:Ze.array(
Ze.string)}),HB=Ze.partial({folders:Ze.record(Ze.string,GM),containers:Ze.record(Ze.string,JM),folderOrder:Ze.array(Ze.string)});var _T=C.keyof({new:null,claimed:null,"fixed-draft":null,published:null,closed:null});var ZM=C.keyof({fixed:null,"wont-fix":null,duplicate:null,"not-a-bug":null,forwarded:null});var XM=C.keyof({problem:null,idea:null}),te=e=>C.union([e,C.null]),QM=C.intersection([C.type({qualifiedOrgId:C.string}),
C.partial({configSource:te(C.string),versionId:te(C.string),previewDraft:te(C.boolean),variant:te(C.string)})]),ej=C.intersection(
[C.type({name:C.string,captured:C.boolean}),C.partial({owner:te(C.string),hostKey:te(C.string),fullscreen:te(C.boolean)})]),
tj=C.intersection([C.type({pathname:C.string}),C.partial({search:te(C.string),pointerKey:te(C.string),screenLabel:te(C.string),
widgets:te(C.array(ej))})]),rj=C.partial({buildCommit:C.string,buildTimestamp:C.string,capabilityVersion:C.number,userAgent:C.string,
platform:C.string,language:C.string,timezone:C.string,viewport:C.type({w:C.number,h:C.number}),dpr:C.number,standalone:C.boolean,
online:C.boolean,touch:C.boolean});var nj=C.keyof({gap:null,friction:null,bug:null,docs:null}),aj=C.intersection([C.type({kind:nj}),C.partial({model:te(C.string),
ogVersion:te(C.string),pluginVersion:te(C.string),app:te(C.string)})]),ij=C.intersection([C.type({idea:C.string,firstName:C.string}),
C.partial({audience:te(C.string),tracks:te(C.string),privacy:te(C.string),feel:te(C.string),extra:te(C.string)})]),oj=C.intersection(
[C.type({at:C.string}),C.partial({choice:te(C.number),text:te(C.string)})]),sj=C.intersection([C.type({text:C.string,askedAt:C.string,
askedBy:C.string}),C.partial({choices:te(C.array(C.string)),answer:te(oj)})]);var $T=C.keyof({reporter:null,builder:null}),lj=C.partial({screenshot:C.type({path:C.string,bytes:C.number,w:C.number,h:C.number}),
state:C.type({path:C.string,bytes:C.number})}),RT={statusNote:te(C.string),branch:te(C.string),prUrl:te(C.string),resolution:te(
ZM),forwardedTo:te(C.string),publicTitle:te(C.string),publicLine:te(C.string),creditName:te(C.string),app:te(C.string)},
qB=C.intersection([C.type({id:C.string,createdAt:C.string,reporterUid:C.string,description:C.string,target:QM,location:tj,
status:_T}),C.partial({reporterUsername:te(C.string),reporterIsOwner:te(C.boolean),emailUpdates:te(C.boolean),kind:te(XM),
forwardedFrom:te(C.string),platform:te(aj),wish:te(ij),noQuestions:te(C.boolean),questions:te(C.array(sj)),waiting:te($T),
client:te(rj),attachments:te(lj),...RT,statusUpdatedAt:te(C.string),statusUpdatedBy:te(C.string)})]),VB=C.intersection([
C.type({status:_T,statusUpdatedAt:C.string,statusUpdatedBy:C.string}),C.partial({...RT,waiting:te($T)})]);var cj=[{key:"idea",label:"What's your idea, in a sentence a stranger would understand?",short:"your idea",required:!0},
{key:"audience",label:"Who will use it, and what's the one thing they'll come to do?",short:"who will use it",required:!1},
{key:"tracks",label:"What does it need to keep track of? (members, fixtures, recipes, \u2026)",short:"what it keeps trac\
k of",required:!1},{key:"privacy",label:"Does anything need to be private, or different for each person?",short:"what's \
private",required:!1},{key:"feel",label:"What should it be called, and how should it feel?",short:"its name and feel",required:!1},
{key:"extra",label:"Anything else we should know?",short:"anything else",required:!1}];var YB=cj.map(e=>e.key).filter(e=>e!=="idea");var zB=24*60*60*1e3;var uj=e=>`orgiggly/appFacets/${e}`;var KB=uj("").replace(/\/$/,"");import dj from"node:fs";var pj=e=>{if(e===null||typeof e!="object")return!1;let t=e.appConfig;if(!t||typeof t!="object")return!1;let r=t;return Array.
isArray(r.data)&&Array.isArray(r.lengths)?!1:!!(Array.isArray(r._children)||r.type==="app")},IT=e=>e instanceof Error?e.
message:String(e),Uf=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),fj=e=>Uf(e)&&pj(e),hj=e=>Uf(e)&&Uf(e.appConfig)&&
Array.isArray(e.appConfig.data)&&Array.isArray(e.appConfig.lengths),OT=e=>{let t;try{t=dj.readFileSync(e,"utf8")}catch(n){
return Ce(`cannot read ${e}: ${IT(n)}`)}let r;try{r=JSON.parse(t)}catch(n){return Ce(`${e} is not valid JSON: ${IT(n)}`)}
return fj(r)?$(r):hj(r)?$(oT(r)):Ce(`${e} is not an org config (no appConfig in tree or pointer format)`)};var s3=e=>{let t=typeof e=="string"&&!e.startsWith("file:")?e:mj(e),r=OT(t);if(M(r))throw new Error(r.left);return r.right};export{hM as createOrgPackApi,gM as createRealtimeStore,s3 as loadOrgTree};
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
