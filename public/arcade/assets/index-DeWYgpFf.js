(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Kh={exports:{}},zl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ox;function JM(){if(ox)return zl;ox=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return zl.Fragment=e,zl.jsx=i,zl.jsxs=i,zl}var lx;function $M(){return lx||(lx=1,Kh.exports=JM()),Kh.exports}var g=$M(),Jh={exports:{}},yt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cx;function eb(){if(cx)return yt;cx=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),E=Symbol.iterator;function A(P){return P===null||typeof P!="object"?null:(P=E&&P[E]||P["@@iterator"],typeof P=="function"?P:null)}var O={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,y={};function C(P,ee,Ee){this.props=P,this.context=ee,this.refs=y,this.updater=Ee||O}C.prototype.isReactComponent={},C.prototype.setState=function(P,ee){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,ee,"setState")},C.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function z(){}z.prototype=C.prototype;function w(P,ee,Ee){this.props=P,this.context=ee,this.refs=y,this.updater=Ee||O}var I=w.prototype=new z;I.constructor=w,b(I,C.prototype),I.isPureReactComponent=!0;var N=Array.isArray;function M(){}var R={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function F(P,ee,Ee){var Re=Ee.ref;return{$$typeof:o,type:P,key:ee,ref:Re!==void 0?Re:null,props:Ee}}function k(P,ee){return F(P.type,ee,P.props)}function G(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function $(P){var ee={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(Ee){return ee[Ee]})}var j=/\/+/g;function J(P,ee){return typeof P=="object"&&P!==null&&P.key!=null?$(""+P.key):ee.toString(36)}function X(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(M,M):(P.status="pending",P.then(function(ee){P.status==="pending"&&(P.status="fulfilled",P.value=ee)},function(ee){P.status==="pending"&&(P.status="rejected",P.reason=ee)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function q(P,ee,Ee,Re,Se){var He=typeof P;(He==="undefined"||He==="boolean")&&(P=null);var K=!1;if(P===null)K=!0;else switch(He){case"bigint":case"string":case"number":K=!0;break;case"object":switch(P.$$typeof){case o:case e:K=!0;break;case x:return K=P._init,q(K(P._payload),ee,Ee,Re,Se)}}if(K)return Se=Se(P),K=Re===""?"."+J(P,0):Re,N(Se)?(Ee="",K!=null&&(Ee=K.replace(j,"$&/")+"/"),q(Se,ee,Ee,"",function(Ke){return Ke})):Se!=null&&(G(Se)&&(Se=k(Se,Ee+(Se.key==null||P&&P.key===Se.key?"":(""+Se.key).replace(j,"$&/")+"/")+K)),ee.push(Se)),1;K=0;var ae=Re===""?".":Re+":";if(N(P))for(var Ne=0;Ne<P.length;Ne++)Re=P[Ne],He=ae+J(Re,Ne),K+=q(Re,ee,Ee,He,Se);else if(Ne=A(P),typeof Ne=="function")for(P=Ne.call(P),Ne=0;!(Re=P.next()).done;)Re=Re.value,He=ae+J(Re,Ne++),K+=q(Re,ee,Ee,He,Se);else if(He==="object"){if(typeof P.then=="function")return q(X(P),ee,Ee,Re,Se);throw ee=String(P),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return K}function ie(P,ee,Ee){if(P==null)return P;var Re=[],Se=0;return q(P,Re,"","",function(He){return ee.call(Ee,He,Se++)}),Re}function Y(P){if(P._status===-1){var ee=P._result,Ee=ee();Ee.then(function(Re){(P._status===0||P._status===-1)&&(P._status=1,P._result=Re,Ee.status===void 0&&(Ee.status="fulfilled",Ee.value=Re))},function(Re){(P._status===0||P._status===-1)&&(P._status=2,P._result=Re,Ee.status===void 0&&(Ee.status="rejected",Ee.reason=Re))}),P._status===-1&&(P._status=0,P._result=Ee)}if(P._status===1)return P._result.default;throw P._result}var le=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)};function _e(P){var ee=R.T,Ee={};Ee.types=ee!==null?ee.types:null,R.T=Ee;try{var Re=P(),Se=R.S;Se!==null&&Se(Ee,Re),typeof Re=="object"&&Re!==null&&typeof Re.then=="function"&&Re.then(M,le)}catch(He){le(He)}finally{ee!==null&&Ee.types!==null&&(ee.types=Ee.types),R.T=ee}}function Ue(P){var ee=R.T;if(ee!==null){var Ee=ee.types;Ee===null?ee.types=[P]:Ee.indexOf(P)===-1&&Ee.push(P)}else _e(Ue.bind(null,P))}var ct={map:ie,forEach:function(P,ee,Ee){ie(P,function(){ee.apply(this,arguments)},Ee)},count:function(P){var ee=0;return ie(P,function(){ee++}),ee},toArray:function(P){return ie(P,function(ee){return ee})||[]},only:function(P){if(!G(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return yt.Activity=v,yt.Children=ct,yt.Component=C,yt.Fragment=i,yt.Profiler=l,yt.PureComponent=w,yt.StrictMode=s,yt.Suspense=p,yt.ViewTransition=_,yt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,yt.__COMPILER_RUNTIME={__proto__:null,c:function(P){return R.H.useMemoCache(P)}},yt.addTransitionType=Ue,yt.cache=function(P){return function(){return P.apply(null,arguments)}},yt.cacheSignal=function(){return null},yt.cloneElement=function(P,ee,Ee){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var Re=b({},P.props),Se=P.key;if(ee!=null)for(He in ee.key!==void 0&&(Se=""+ee.key),ee)!H.call(ee,He)||He==="key"||He==="__self"||He==="__source"||He==="ref"&&ee.ref===void 0||(Re[He]=ee[He]);var He=arguments.length-2;if(He===1)Re.children=Ee;else if(1<He){for(var K=Array(He),ae=0;ae<He;ae++)K[ae]=arguments[ae+2];Re.children=K}return F(P.type,Se,Re)},yt.createContext=function(P){return P={$$typeof:d,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:u,_context:P},P},yt.createElement=function(P,ee,Ee){var Re,Se={},He=null;if(ee!=null)for(Re in ee.key!==void 0&&(He=""+ee.key),ee)H.call(ee,Re)&&Re!=="key"&&Re!=="__self"&&Re!=="__source"&&(Se[Re]=ee[Re]);var K=arguments.length-2;if(K===1)Se.children=Ee;else if(1<K){for(var ae=Array(K),Ne=0;Ne<K;Ne++)ae[Ne]=arguments[Ne+2];Se.children=ae}if(P&&P.defaultProps)for(Re in K=P.defaultProps,K)Se[Re]===void 0&&(Se[Re]=K[Re]);return F(P,He,Se)},yt.createRef=function(){return{current:null}},yt.forwardRef=function(P){return{$$typeof:h,render:P}},yt.isValidElement=G,yt.lazy=function(P){return{$$typeof:x,_payload:{_status:-1,_result:P},_init:Y}},yt.memo=function(P,ee){return{$$typeof:m,type:P,compare:ee===void 0?null:ee}},yt.startTransition=_e,yt.unstable_useCacheRefresh=function(){return R.H.useCacheRefresh()},yt.use=function(P){return R.H.use(P)},yt.useActionState=function(P,ee,Ee){return R.H.useActionState(P,ee,Ee)},yt.useCallback=function(P,ee){return R.H.useCallback(P,ee)},yt.useContext=function(P){return R.H.useContext(P)},yt.useDebugValue=function(){},yt.useDeferredValue=function(P,ee){return R.H.useDeferredValue(P,ee)},yt.useEffect=function(P,ee){return R.H.useEffect(P,ee)},yt.useEffectEvent=function(P){return R.H.useEffectEvent(P)},yt.useId=function(){return R.H.useId()},yt.useImperativeHandle=function(P,ee,Ee){return R.H.useImperativeHandle(P,ee,Ee)},yt.useInsertionEffect=function(P,ee){return R.H.useInsertionEffect(P,ee)},yt.useLayoutEffect=function(P,ee){return R.H.useLayoutEffect(P,ee)},yt.useMemo=function(P,ee){return R.H.useMemo(P,ee)},yt.useOptimistic=function(P,ee){return R.H.useOptimistic(P,ee)},yt.useReducer=function(P,ee,Ee){return R.H.useReducer(P,ee,Ee)},yt.useRef=function(P){return R.H.useRef(P)},yt.useState=function(P){return R.H.useState(P)},yt.useSyncExternalStore=function(P,ee,Ee){return R.H.useSyncExternalStore(P,ee,Ee)},yt.useTransition=function(){return R.H.useTransition()},yt.version="19.3.1",yt}var ux;function Nm(){return ux||(ux=1,Jh.exports=eb()),Jh.exports}var Me=Nm(),$h={exports:{}},Il={},ep={exports:{}},tp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fx;function tb(){return fx||(fx=1,(function(o){function e(X,q){var ie=X.length;X.push(q);e:for(;0<ie;){var Y=ie-1>>>1,le=X[Y];if(0<l(le,q))X[Y]=q,X[ie]=le,ie=Y;else break e}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var q=X[0],ie=X.pop();if(ie!==q){X[0]=ie;e:for(var Y=0,le=X.length,_e=le>>>1;Y<_e;){var Ue=2*(Y+1)-1,ct=X[Ue],P=Ue+1,ee=X[P];if(0>l(ct,ie))P<le&&0>l(ee,ct)?(X[Y]=ee,X[P]=ie,Y=P):(X[Y]=ct,X[Ue]=ie,Y=Ue);else if(P<le&&0>l(ee,ie))X[Y]=ee,X[P]=ie,Y=P;else break e}}return q}function l(X,q){var ie=X.sortIndex-q.sortIndex;return ie!==0?ie:X.id-q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],x=1,v=null,_=3,E=!1,A=!1,O=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function w(X){for(var q=i(m);q!==null;){if(q.callback===null)s(m);else if(q.startTime<=X)s(m),q.sortIndex=q.expirationTime,e(p,q);else break;q=i(m)}}function I(X){if(O=!1,w(X),!A)if(i(p)!==null)A=!0,N||(N=!0,G());else{var q=i(m);q!==null&&J(I,q.startTime-X)}}var N=!1,M=-1,R=5,H=-1;function F(){return b?!0:!(o.unstable_now()-H<R)}function k(){if(b=!1,N){var X=o.unstable_now();H=X;var q=!0;try{e:{A=!1,O&&(O=!1,C(M),M=-1),E=!0;var ie=_;try{t:{for(w(X),v=i(p);v!==null&&!(v.expirationTime>X&&F());){var Y=v.callback;if(typeof Y=="function"){v.callback=null,_=v.priorityLevel;var le=Y(v.expirationTime<=X);if(X=o.unstable_now(),typeof le=="function"){v.callback=le,w(X),q=!0;break t}v===i(p)&&s(p),w(X)}else s(p);v=i(p)}if(v!==null)q=!0;else{var _e=i(m);_e!==null&&J(I,_e.startTime-X),q=!1}}break e}finally{v=null,_=ie,E=!1}q=void 0}}finally{q?G():N=!1}}}var G;if(typeof z=="function")G=function(){z(k)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,j=$.port2;$.port1.onmessage=k,G=function(){j.postMessage(null)}}else G=function(){y(k,0)};function J(X,q){M=y(function(){X(o.unstable_now())},q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(X){switch(_){case 1:case 2:case 3:var q=3;break;default:q=_}var ie=_;_=q;try{return X()}finally{_=ie}},o.unstable_requestPaint=function(){b=!0},o.unstable_runWithPriority=function(X,q){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var ie=_;_=X;try{return q()}finally{_=ie}},o.unstable_scheduleCallback=function(X,q,ie){var Y=o.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?Y+ie:Y):ie=Y,X){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=ie+le,X={id:x++,callback:q,priorityLevel:X,startTime:ie,expirationTime:le,sortIndex:-1},ie>Y?(X.sortIndex=ie,e(m,X),i(p)===null&&X===i(m)&&(O?(C(M),M=-1):O=!0,J(I,ie-Y))):(X.sortIndex=le,e(p,X),A||E||(A=!0,N||(N=!0,G()))),X},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(X){var q=_;return function(){var ie=_;_=q;try{return X.apply(this,arguments)}finally{_=ie}}}})(tp)),tp}var dx;function nb(){return dx||(dx=1,ep.exports=tb()),ep.exports}var np={exports:{}},Zn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hx;function ib(){if(hx)return Zn;hx=1;var o=Nm();function e(x){var v="https://react.dev/errors/"+x;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)v+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+x+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,v,_){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:x,containerInfo:v,implementation:_}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(x,v){if(x==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Zn.browser=function(x){return{$$typeof:u,_reason:x}},Zn.createPortal=function(x,v){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return h(x,v,null,_)},Zn.flushSync=function(x){var v=p.T,_=s.p;try{if(p.T=null,s.p=2,x)return x()}finally{p.T=v,s.p=_,s.d.f()}},Zn.preconnect=function(x,v){typeof x=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(x,v))},Zn.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},Zn.preinit=function(x,v){if(typeof x=="string"&&v&&typeof v.as=="string"){var _=v.as,E=m(_,v.crossOrigin),A=typeof v.integrity=="string"?v.integrity:void 0,O=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;_==="style"?s.d.S(x,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:E,integrity:A,fetchPriority:O}):_==="script"&&s.d.X(x,{crossOrigin:E,integrity:A,fetchPriority:O,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Zn.preinitModule=function(x,v){if(typeof x=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var _=m(v.as,v.crossOrigin);s.d.M(x,{crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(x)},Zn.preload=function(x,v){if(typeof x=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var _=v.as,E=m(_,v.crossOrigin);s.d.L(x,_,{crossOrigin:E,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Zn.preloadModule=function(x,v){if(typeof x=="string")if(v){var _=m(v.as,v.crossOrigin);s.d.m(x,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(x)},Zn.requestFormReset=function(x){s.d.r(x)},Zn.unstable_batchedUpdates=function(x,v){return x(v)},Zn.useFormState=function(x,v,_){return p.H.useFormState(x,v,_)},Zn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Zn.version="19.3.1",Zn}var px;function ab(){if(px)return np.exports;px=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),np.exports=ib(),np.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mx;function sb(){if(mx)return Il;mx=1;var o=nb(),e=Nm(),i=ab();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var S=!1,D=c.child;D;){if(D===a){S=!0,a=c,r=f;break}if(D===r){S=!0,r=c,a=f;break}D=D.sibling}if(!S){for(D=f.child;D;){if(D===a){S=!0,a=f,r=c;break}if(D===r){S=!0,r=f,a=c;break}D=D.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function A(t){var n=[null,null],a=_(t);return a===null||O(n,t,a.child,{foundSelf:!1}),n}function O(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&O(t,n,a.child,r))return!0;a=a.sibling}return!1}function b(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,C=null;function z(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function w(t,n,a){return t===a?(C=t,!1):t===n?(C!==null&&(y=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function N(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var M=Object.assign,R=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),J=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),ie=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),_e=Symbol.for("react.activity"),Ue=Symbol.for("react.legacy_hidden"),ct=Symbol.for("react.memo_cache_sentinel"),P=Symbol.for("react.view_transition"),ee=Symbol.for("react.recoverable"),Ee=Symbol.iterator;function Re(t){return t===null||typeof t!="object"?null:(t=Ee&&t[Ee]||t["@@iterator"],typeof t=="function"?t:null)}var Se=Symbol.for("react.client.reference");function He(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Se?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case $:return"Profiler";case G:return"StrictMode";case q:return"Suspense";case ie:return"SuspenseList";case _e:return"Activity";case P:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case F:return"Portal";case J:return t.displayName||"Context";case j:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Y:return n=t.displayName||null,n!==null?n:He(t.type)||"Memo";case le:n=t._payload,t=t._init;try{return He(t(n))}catch{}}return null}var K=Array.isArray,ae=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ne=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ke={pending:!1,data:null,method:null,action:null},me=[],De=-1;function et(t){return{current:t}}function ht(t){0>De||(t.current=me[De],me[De]=null,De--)}function tt(t,n){De++,me[De]=t.current,t.current=n}var cn=et(null),Pt=et(null),on=et(null),Te=et(null);function Vt(t,n){switch(tt(on,n),tt(Pt,t),tt(cn,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?g_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=g_(n),t=v_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ht(cn),tt(cn,t)}function B(){ht(cn),ht(Pt),ht(on)}function ft(t){var n=t.memoizedState;n!==null&&(ro._currentValue=n.memoizedState,tt(Te,t)),n=cn.current;var a=v_(n,t.type);n!==a&&(tt(Pt,t),tt(cn,a))}function ut(t){Pt.current===t&&(ht(cn),ht(Pt)),Te.current===t&&(ht(Te),ro._currentValue=Ke)}var Rt,ke;function Nt(t){if(Rt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Rt=n&&n[1]||"",ke=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Rt+t+ke}var Je=!1;function dt(t,n){if(!t||Je)return"";Je=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Ce=function(){throw Error()};if(Object.defineProperty(Ce.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ce,[])}catch(Qe){var te=Qe}Reflect.construct(t,[],Ce)}else{try{Ce.call()}catch(Qe){te=Qe}Ce=!1;try{var he=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ce=!0,new t}finally{Ce&&(he!==void 0?Object.defineProperty(t.prototype,"props",he):delete t.prototype.props)}}}else{try{throw Error()}catch(Qe){te=Qe}(Ce=t())&&typeof Ce.catch=="function"&&Ce.catch(function(){})}}catch(Qe){if(Qe&&te&&typeof Qe.stack=="string")return[Qe.stack,te.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],D=f[1];if(S&&D){var V=S.split(`
`),re=D.split(`
`);for(c=r=0;r<V.length&&!V[r].includes("DetermineComponentFrameRoot");)r++;for(;c<re.length&&!re[c].includes("DetermineComponentFrameRoot");)c++;if(r===V.length||c===re.length)for(r=V.length-1,c=re.length-1;1<=r&&0<=c&&V[r]!==re[c];)c--;for(;1<=r&&0<=c;r--,c--)if(V[r]!==re[c]){if(r!==1||c!==1)do if(r--,c--,0>c||V[r]!==re[c]){var pe=`
`+V[r].replace(" at new "," at ");return t.displayName&&pe.includes("<anonymous>")&&(pe=pe.replace("<anonymous>",t.displayName)),pe}while(1<=r&&0<=c);break}}}finally{Je=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Nt(a):""}function U(t,n){switch(t.tag){case 26:case 27:case 5:return Nt(t.type);case 16:return Nt("Lazy");case 13:return t.child!==n&&n!==null?Nt("Suspense Fallback"):Nt("Suspense");case 19:return Nt("SuspenseList");case 0:case 15:return dt(t.type,!1);case 11:return dt(t.type.render,!1);case 1:return dt(t.type,!0);case 31:return Nt("Activity");case 30:return Nt("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=U(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ne=Object.prototype.hasOwnProperty,Le=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,Oe=o.unstable_shouldYield,Ie=o.unstable_requestPaint,fe=o.unstable_now,ye=o.unstable_getCurrentPriorityLevel,Be=o.unstable_ImmediatePriority,W=o.unstable_UserBlockingPriority,be=o.unstable_NormalPriority,xe=o.unstable_LowPriority,Ve=o.unstable_IdlePriority,Ge=o.log,je=o.unstable_setDisableYieldValue,it=null,ze=null;function we(t){if(typeof Ge=="function"&&je(t),ze&&typeof ze.setStrictMode=="function")try{ze.setStrictMode(it,t)}catch{}}var Fe=Math.clz32?Math.clz32:Dt,mt=Math.log,qe=Math.LN2;function Dt(t){return t>>>=0,t===0?32:31-(mt(t)/qe|0)|0}var Jt=256,kn=262144,Qa=4194304;function ui(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function xr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var D=r&134217727;return D!==0?(r=D&~f,r!==0?c=ui(r):(S&=D,S!==0?c=ui(S):a||(a=D&~t,a!==0&&(c=ui(a))))):(D=r&~f,D!==0?c=ui(D):S!==0?c=ui(S):a||(a=r&~t,a!==0&&(c=ui(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ka(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Vo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Fe(a),c=1<<r;n|=t[r],a&=~c}return n}function Ta(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sr(){var t=Qa;return Qa<<=1,(Qa&62914560)===0&&(Qa=4194304),t}function yr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ja(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Mr(t,n,a,r,c,f){var S=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var D=t.entanglements,V=t.expirationTimes,re=t.hiddenUpdates;for(a=S&~a;0<a;){var pe=31-Fe(a),Ce=1<<pe;D[pe]=0,V[pe]=-1;var te=re[pe];if(te!==null)for(re[pe]=null,pe=0;pe<te.length;pe++){var he=te[pe];he!==null&&(he.lane&=-536870913)}a&=~Ce}r!==0&&jo(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(S&~n))}function jo(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Fe(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Xo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Fe(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function $a(t,n){var a=n&-n;return a=(a&42)!==0?1:Wo(a),(a&(t.suspendedLanes|n))!==0?0:a}function Wo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function br(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function qo(){var t=Ne.p;return t!==0?t:(t=window.event,t===void 0?32:ex(t.type))}function oc(t,n){var a=Ne.p;try{return Ne.p=t,n()}finally{Ne.p=a}}var Zi=Math.random().toString(36).slice(2),Nn="__reactFiber$"+Zi,Vn="__reactProps$"+Zi,L="__reactContainer$"+Zi,Z="__reactEvents$"+Zi,ve="__reactListeners$"+Zi,ue="__reactHandles$"+Zi,de="__reactResources$"+Zi,Xe="__reactMarker$"+Zi,nt="__reactLoad$"+Zi;function We(t){delete t[Nn],delete t[Vn],delete t[ve],delete t[ue]}function Ze(t){var n;if(n=t[Nn])return n;for(var a=t.parentNode;a;){if(n=a[L]||a[Nn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=O_(t);t!==null;){if(a=t[Nn])return a;t=O_(t)}return n}t=a,a=t.parentNode}return null}function st(t){if(t=t[Nn]||t[L]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function _t(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Et(t){var n=t[de];return n||(n=t[de]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ye(t){t[Xe]=!0}function Ut(t){t[nt]=void 0}var mn=new Set,$t={};function jt(t,n){gn(t,n),gn(t+"Capture",n)}function gn(t,n){for($t[t]=n,t=0;t<n.length;t++)mn.add(n[t])}var ot=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Pn={},Xt={};function Aa(t){return ne.call(Xt,t)?!0:ne.call(Pn,t)?!1:ot.test(t)?Xt[t]=!0:(Pn[t]=!0,!1)}var St=!1;function Gs(){var t=St;return St=!1,t}function Mi(t,n,a){if(Aa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Oi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Tt(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Yt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fi(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function dn(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function xn(t){if(!t._valueTracker){var n=fi(t)?"checked":"value";t._valueTracker=dn(t,n,""+t[n])}}function Pi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=fi(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var lc=/[\n"\\]/g;function zi(t){return t.replace(lc,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function wf(t,n,a,r,c,f,S,D){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Yt(n)):t.value!==""+Yt(n)&&(t.value=""+Yt(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?S==="number"&&t.value==n?Rf(t,Yt(t.value)):Rf(t,Yt(n)):a!=null?Rf(t,Yt(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?t.name=""+Yt(D):t.removeAttribute("name")}function s0(t,n,a,r,c,f,S,D){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){xn(t);return}a=a!=null?""+Yt(a):"",n=n!=null?""+Yt(n):a,D||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=D?t.checked:!!r,t.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),xn(t)}function Rf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Er(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Yt(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function r0(t,n,a){if(n!=null&&(n=""+Yt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Yt(a):""}function o0(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(K(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Yt(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),xn(t)}function Tr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var S1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function l0(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||S1.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function c0(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",St=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(l0(t,c,r),St=!0)}else for(var f in n)n.hasOwnProperty(f)&&l0(t,f,n[f])}function Nf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var y1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),M1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cc(t){return M1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function oa(){}var Df=null;function Lf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ar=null,Cr=null;function u0(t){var n=st(t);if(n&&(t=n.stateNode)){var a=t[Vn]||null;e:switch(t=n.stateNode,n.type){case"input":if(wf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+zi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Vn]||null;if(!c)throw Error(s(90));wf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Pi(r)}break e;case"textarea":r0(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Er(t,!!a.multiple,n,!1)}}}var Uf=!1;function f0(t,n,a){if(Uf)return t(n,a);Uf=!0;try{var r=t(n);return r}finally{if(Uf=!1,(Ar!==null||Cr!==null)&&(cu(),Ar&&(n=Ar,t=Cr,Cr=Ar=null,u0(n),t)))for(n=0;n<t.length;n++)u0(t[n])}}function Yo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Vn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Of=!1;if(Ca)try{var Zo={};Object.defineProperty(Zo,"passive",{get:function(){Of=!0}}),window.addEventListener("test",Zo,Zo),window.removeEventListener("test",Zo,Zo)}catch{Of=!1}var es=null,Pf=null,uc=null;function d0(){if(uc)return uc;var t,n=Pf,a=n.length,r,c="value"in es?es.value:es.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var S=a-t;for(r=1;r<=S&&n[a-r]===c[f-r];r++);return uc=c.slice(t,1<r?1-r:void 0)}function fc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function dc(){return!0}function h0(){return!1}function ti(t){function n(a,r,c,f,S){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var D in t)t.hasOwnProperty(D)&&(a=t[D],this[D]=a?a(f):f[D]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?dc:h0,this.isPropagationStopped=h0,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=dc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=dc)},persist:function(){},isPersistent:dc}),n}var ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hc=ti(ts),Qo=M({},ts,{view:0,detail:0}),b1=ti(Qo),zf,If,Ko,pc=M({},Qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ff,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ko&&(Ko&&t.type==="mousemove"?(zf=t.screenX-Ko.screenX,If=t.screenY-Ko.screenY):If=zf=0,Ko=t),zf)},movementY:function(t){return"movementY"in t?t.movementY:If}}),p0=ti(pc),E1=M({},pc,{dataTransfer:0}),T1=ti(E1),A1=M({},Qo,{relatedTarget:0}),Bf=ti(A1),C1=M({},ts,{animationName:0,elapsedTime:0,pseudoElement:0}),w1=ti(C1),R1=M({},ts,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),N1=ti(R1),D1=M({},ts,{data:0}),m0=ti(D1),L1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},O1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function P1(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=O1[t])?!!n[t]:!1}function Ff(){return P1}var z1=M({},Qo,{key:function(t){if(t.key){var n=L1[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=fc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?U1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ff,charCode:function(t){return t.type==="keypress"?fc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?fc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),I1=ti(z1),B1=M({},pc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),g0=ti(B1),F1=M({},ts,{submitter:0}),H1=ti(F1),G1=M({},Qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ff}),k1=ti(G1),V1=M({},ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),j1=ti(V1),X1=M({},pc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),W1=ti(X1),q1=M({},ts,{newState:0,oldState:0,source:0}),Y1=ti(q1),Z1=[9,13,27,32],Hf=Ca&&"CompositionEvent"in window,Jo=null;Ca&&"documentMode"in document&&(Jo=document.documentMode);var Q1=Ca&&"TextEvent"in window&&!Jo,v0=Ca&&(!Hf||Jo&&8<Jo&&11>=Jo),_0=" ",x0=!1;function S0(t,n){switch(t){case"keyup":return Z1.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function y0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var wr=!1;function K1(t,n){switch(t){case"compositionend":return y0(n);case"keypress":return n.which!==32?null:(x0=!0,_0);case"textInput":return t=n.data,t===_0&&x0?null:t;default:return null}}function J1(t,n){if(wr)return t==="compositionend"||!Hf&&S0(t,n)?(t=d0(),uc=Pf=es=null,wr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return v0&&n.locale!=="ko"?null:n.data;default:return null}}var $1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function M0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!$1[t.type]:n==="textarea"}function b0(t,n,a,r){Ar?Cr?Cr.push(r):Cr=[r]:Ar=r,n=mu(n,"onChange"),0<n.length&&(a=new hc("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var $o=null,el=null;function ey(t){u_(t,0)}function mc(t){var n=_t(t);if(Pi(n))return t}function E0(t,n){if(t==="change")return n}var T0=!1;if(Ca){var Gf;if(Ca){var kf="oninput"in document;if(!kf){var A0=document.createElement("div");A0.setAttribute("oninput","return;"),kf=typeof A0.oninput=="function"}Gf=kf}else Gf=!1;T0=Gf&&(!document.documentMode||9<document.documentMode)}function C0(){$o&&($o.detachEvent("onpropertychange",w0),el=$o=null)}function w0(t){if(t.propertyName==="value"&&mc(el)){var n=[];b0(n,el,t,Lf(t)),f0(ey,n)}}function ty(t,n,a){t==="focusin"?(C0(),$o=n,el=a,$o.attachEvent("onpropertychange",w0)):t==="focusout"&&C0()}function ny(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return mc(el)}function iy(t,n){if(t==="click")return mc(n)}function ay(t,n){if(t==="input"||t==="change")return mc(n)}function sy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var bi=typeof Object.is=="function"?Object.is:sy;function tl(t,n){if(bi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ne.call(n,c)||!bi(t[c],n[c]))return!1}return!0}function Vf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function R0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function N0(t,n){var a=R0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=R0(a)}}function D0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?D0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function L0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Vf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Vf(t.document)}return n}function jf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ry=Ca&&"documentMode"in document&&11>=document.documentMode,Rr=null,Xf=null,nl=null,Wf=!1;function U0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Wf||Rr==null||Rr!==Vf(r)||(r=Rr,"selectionStart"in r&&jf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),nl&&tl(nl,r)||(nl=r,r=mu(Xf,"onSelect"),0<r.length&&(n=new hc("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Rr)))}function ks(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Nr={animationend:ks("Animation","AnimationEnd"),animationiteration:ks("Animation","AnimationIteration"),animationstart:ks("Animation","AnimationStart"),transitionrun:ks("Transition","TransitionRun"),transitionstart:ks("Transition","TransitionStart"),transitioncancel:ks("Transition","TransitionCancel"),transitionend:ks("Transition","TransitionEnd")},qf={},O0={};Ca&&(O0=document.createElement("div").style,"AnimationEvent"in window||(delete Nr.animationend.animation,delete Nr.animationiteration.animation,delete Nr.animationstart.animation),"TransitionEvent"in window||delete Nr.transitionend.transition);function Vs(t){if(qf[t])return qf[t];if(!Nr[t])return t;var n=Nr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in O0)return qf[t]=n[a];return t}var P0=Vs("animationend"),z0=Vs("animationiteration"),I0=Vs("animationstart"),oy=Vs("transitionrun"),ly=Vs("transitionstart"),cy=Vs("transitioncancel"),B0=Vs("transitionend"),F0=new Map,Yf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yf.push("scrollEnd");function Qi(t,n){F0.set(t,n),jt(n,[t])}var uy=0;function wa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=ea.identifierPrefix;var a=uy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function H0(t){if(t==null||typeof t=="string")return t;var n=null,a=Qr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Ra(t,n){return t=H0(t),n=H0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var gc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ii=[],Dr=0,Zf=0;function vc(){for(var t=Dr,n=Zf=Dr=0;n<t;){var a=Ii[n];Ii[n++]=null;var r=Ii[n];Ii[n++]=null;var c=Ii[n];Ii[n++]=null;var f=Ii[n];if(Ii[n++]=null,r!==null&&c!==null){var S=r.pending;S===null?c.next=c:(c.next=S.next,S.next=c),r.pending=c}f!==0&&G0(a,c,f)}}function _c(t,n,a,r){Ii[Dr++]=t,Ii[Dr++]=n,Ii[Dr++]=a,Ii[Dr++]=r,Zf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Qf(t,n,a,r){return _c(t,n,a,r),xc(t)}function js(t,n){return _c(t,null,null,n),xc(t)}function G0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Fe(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function xc(t){if(50<El)throw El=0,lu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Lr={};function fy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,n,a,r){return new fy(t,n,a,r)}function Kf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Na(t,n){var a=t.alternate;return a===null?(a=di(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function k0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Sc(t,n,a,r,c,f){var S=0;if(r=t,typeof r=="function")Kf(r)&&(S=1);else if(typeof r=="string")S=FM(t,a,cn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(r){case _e:return t=di(31,a,n,c),t.elementType=_e,t.lanes=f,t;case k:return Xs(a.children,c,f,n);case G:S=8,c|=24;break;case $:return t=di(12,a,n,c|2),t.elementType=$,t.lanes=f,t;case q:return t=di(13,a,n,c),t.elementType=q,t.lanes=f,t;case ie:return t=di(19,a,n,c),t.elementType=ie,t.lanes=f,t;case Ue:case P:return t=c|32,t=di(30,a,n,t),t.elementType=P,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case J:S=10;break e;case j:S=9;break e;case X:S=11;break e;case Y:S=14;break e;case le:S=16,r=null;break e}S=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=di(S,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Xs(t,n,a,r){return t=di(7,t,r,n),t.lanes=a,t}function Jf(t,n,a){return t=di(6,t,null,n),t.lanes=a,t}function V0(t){var n=di(18,null,null,0);return n.stateNode=t,n}function $f(t,n,a){return n=di(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var j0=new WeakMap;function Bi(t,n){if(typeof t=="object"&&t!==null){var a=j0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},j0.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var Ur=[],Or=0,yc=null,il=0,Fi=[],Hi=0,ns=null,la=1,ca="";function Da(t,n){Ur[Or++]=il,Ur[Or++]=yc,yc=t,il=n}function X0(t,n,a){Fi[Hi++]=la,Fi[Hi++]=ca,Fi[Hi++]=ns,ns=t;var r=la;t=ca;var c=32-Fe(r)-1;r&=~(1<<c),a+=1;var f=32-Fe(n)+c;if(30<f){var S=c-c%5;f=(r&(1<<S)-1).toString(32),r>>=S,c-=S,la=1<<32-Fe(n)+c|a<<c|r,ca=f+t}else la=1<<f|a<<c|r,ca=t}function Mc(t){t.return!==null&&(Da(t,1),X0(t,1,0))}function ed(t){for(;t===yc;)yc=Ur[--Or],Ur[Or]=null,il=Ur[--Or],Ur[Or]=null;for(;t===ns;)ns=Fi[--Hi],Fi[Hi]=null,ca=Fi[--Hi],Fi[Hi]=null,la=Fi[--Hi],Fi[Hi]=null}function W0(t,n){Fi[Hi++]=la,Fi[Hi++]=ca,Fi[Hi++]=ns,la=n.id,ca=n.overflow,ns=t}var zn=null,un=null,Ot=!1,is=null,Gi=!1,td=Error(s(519));function as(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw al(Bi(n,t)),td}function q0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Nn]=t,n[Vn]=r,a){case"dialog":It("cancel",n),It("close",n);break;case"iframe":case"object":case"embed":It("load",n);break;case"video":case"audio":for(a=0;a<Al.length;a++)It(Al[a],n);break;case"source":It("error",n);break;case"img":case"image":case"link":It("error",n),It("load",n);break;case"details":It("toggle",n);break;case"input":It("invalid",n),s0(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":It("invalid",n);break;case"textarea":It("invalid",n),o0(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||p_(n.textContent,a)?(r.popover!=null&&(It("beforetoggle",n),It("toggle",n)),r.onScroll!=null&&It("scroll",n),r.onScrollEnd!=null&&It("scrollend",n),r.onClick!=null&&(n.onclick=oa),n=!0):n=!1,n||as(t,!0)}function bc(t){for(zn=t.return;zn;)switch(zn.tag){case 5:case 31:case 13:Gi=!1;return;case 27:case 3:Gi=!0;return;default:zn=zn.return}}function Pr(t){if(t!==zn)return!1;if(!Ot)return bc(t),Ot=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Dh(t.type,t.memoizedProps)),a=!a),a&&un&&as(t),bc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));un=U_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));un=U_(t)}else n===27?(n=un,Ss(t.type)?(t=Hh,Hh=null,un=t):un=n):un=zn?Vi(t.stateNode.nextSibling):null;return!0}function Ws(){un=zn=null,Ot=!1}function nd(){var t=is;return t!==null&&(mi===null?mi=t:mi.push.apply(mi,t),is=null),t}function al(t){is===null?is=[t]:is.push(t)}var id=et(null),qs=null,La=null;function ss(t,n,a){tt(id,n._currentValue),n._currentValue=a}function Ua(t){t._currentValue=id.current,ht(id)}function Ec(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function ad(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;e:for(;f!==null;){var D=f;f=c;for(var V=0;V<n.length;V++)if(D.context===n[V]){f.lanes|=a,D=f.alternate,D!==null&&(D.lanes|=a),Ec(f.return,a,t),r||(S=null);break e}f=D.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),Ec(S,a,t),S=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,S=c.alternate,S!==null&&(S.lanes|=a),Ec(c.return,a,t),S=c.child,S=S!==null?S.sibling:null):S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===t){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function Ys(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var D=c.type;bi(c.pendingProps.value,S.value)||(t!==null?t.push(D):t=[D])}}else if(c===Te.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(ro):t=[ro])}c=c.return}return t!==null&&ad(n,t,a,r),n.flags|=262144,t!==null}function Tc(t){for(t=t.firstContext;t!==null;){if(!bi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Zs(t){qs=t,La=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function jn(t){return Y0(qs,t)}function Ac(t,n){return qs===null&&Zs(t),Y0(t,n)}function Y0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},La===null){if(t===null)throw Error(s(308));La=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else La=La.next=n;return a}var dy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},hy=o.unstable_scheduleCallback,py=o.unstable_NormalPriority,Tn={$$typeof:J,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sd(){return{controller:new dy,data:new Map,refCount:0}}function sl(t){t.refCount--,t.refCount===0&&hy(py,function(){t.controller.abort()})}function Z0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var rl=null;function my(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var ol=null,rd=0,Qs=0,zr=null;function gy(t,n){if(ol===null){var a=ol=[];rd=0,Qs=Mh(),zr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return rd++,n.then(Q0,Q0),n}function Q0(){if(--rd===0&&(rl=null,ol!==null)){zr!==null&&(zr.status="fulfilled");var t=ol;ol=null,Qs=0,zr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function vy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var K0=ae.S;ae.S=function(t,n){if(Vv=fe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&gy(t,n),rl!==null)for(var a=eo;a!==null;)Z0(a,rl),a=a.next;if(a=t.types,a!==null){for(var r=eo;r!==null;)Z0(r,a),r=r.next;if(Qs!==0){r=rl,r===null&&(r=rl=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}K0!==null&&K0(t,n)};var Ks=et(null);function od(){var t=Ks.current;return t!==null?t:ln.pooledCache}function Cc(t,n){n===null?tt(Ks,Ks.current):tt(Ks,n.pool)}function J0(){var t=od();return t===null?null:{parent:Tn._currentValue,pool:t}}var Ir=Error(s(460)),ld=Error(s(474)),wc=Error(s(542)),Rc={then:function(){}};function $0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function eg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(oa,oa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ng(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(oa,oa);else{if(t=ln,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ng(t),t}throw $s=n,Ir}}function Js(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?($s=a,Ir):a}}var $s=null;function tg(){if($s===null)throw Error(s(459));var t=$s;return $s=null,t}function ng(t){if(t===Ir||t===wc)throw Error(s(483))}var Br=null,ll=0;function Nc(t){var n=ll;return ll+=1,Br===null&&(Br=[]),eg(Br,t,n)}function rs(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Dc(t,n){throw n.$$typeof===R?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function ig(t){function n(se,Q){if(t){var ce=se.deletions;ce===null?(se.deletions=[Q],se.flags|=16):ce.push(Q)}}function a(se,Q){if(!t)return null;for(;Q!==null;)n(se,Q),Q=Q.sibling;return null}function r(se){for(var Q=new Map;se!==null;)se.key===null?Q.set(se.index,se):Q.set(se.key,se),se=se.sibling;return Q}function c(se,Q){return se=Na(se,Q),se.index=0,se.sibling=null,se}function f(se,Q,ce){return se.index=ce,t?(ce=se.alternate,ce!==null?(ce=ce.index,ce<Q?(se.flags|=2,Q):ce):(se.flags|=134217730,Q)):(se.flags|=1048576,Q)}function S(se){return t&&se.alternate===null&&(se.flags|=134217730),se}function D(se,Q,ce,Ae){return Q===null||Q.tag!==6?(Q=Jf(ce,se.mode,Ae),Q.return=se,Q):(Q=c(Q,ce),Q.return=se,Q)}function V(se,Q,ce,Ae){var at=ce.type;return at===k?(se=pe(se,Q,ce.props.children,Ae,ce.key),rs(se,ce),se):Q!==null&&(Q.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===le&&Js(at)===Q.type)?(Q=c(Q,ce.props),rs(Q,ce),Q.return=se,Q):(Q=Sc(ce.type,ce.key,ce.props,null,se.mode,Ae),rs(Q,ce),Q.return=se,Q)}function re(se,Q,ce,Ae){return Q===null||Q.tag!==4||Q.stateNode.containerInfo!==ce.containerInfo||Q.stateNode.implementation!==ce.implementation?(Q=$f(ce,se.mode,Ae),Q.return=se,Q):(Q=c(Q,ce.children||[]),Q.return=se,Q)}function pe(se,Q,ce,Ae,at){return Q===null||Q.tag!==7?(Q=Xs(ce,se.mode,Ae,at),Q.return=se,Q):(Q=c(Q,ce),Q.return=se,Q)}function Ce(se,Q,ce){if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return Q=Jf(""+Q,se.mode,ce),Q.return=se,Q;if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case H:return ce=Sc(Q.type,Q.key,Q.props,null,se.mode,ce),rs(ce,Q),ce.return=se,ce;case F:return Q=$f(Q,se.mode,ce),Q.return=se,Q;case le:return Q=Js(Q),Ce(se,Q,ce)}if(K(Q)||Re(Q))return Q=Xs(Q,se.mode,ce,null),Q.return=se,Q;if(typeof Q.then=="function")return Ce(se,Nc(Q),ce);if(Q.$$typeof===J)return Ce(se,Ac(se,Q),ce);Dc(se,Q)}return null}function te(se,Q,ce,Ae){var at=Q!==null?Q.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number"||typeof ce=="bigint")return at!==null?null:D(se,Q,""+ce,Ae);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case H:return ce.key===at?V(se,Q,ce,Ae):null;case F:return ce.key===at?re(se,Q,ce,Ae):null;case le:return ce=Js(ce),te(se,Q,ce,Ae)}if(K(ce)||Re(ce))return at!==null?null:pe(se,Q,ce,Ae,null);if(typeof ce.then=="function")return te(se,Q,Nc(ce),Ae);if(ce.$$typeof===J)return te(se,Q,Ac(se,ce),Ae);Dc(se,ce)}return null}function he(se,Q,ce,Ae,at){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number"||typeof Ae=="bigint")return se=se.get(ce)||null,D(Q,se,""+Ae,at);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case H:return se=se.get(Ae.key===null?ce:Ae.key)||null,V(Q,se,Ae,at);case F:return se=se.get(Ae.key===null?ce:Ae.key)||null,re(Q,se,Ae,at);case le:return Ae=Js(Ae),he(se,Q,ce,Ae,at)}if(K(Ae)||Re(Ae))return se=se.get(ce)||null,pe(Q,se,Ae,at,null);if(typeof Ae.then=="function")return he(se,Q,ce,Nc(Ae),at);if(Ae.$$typeof===J)return he(se,Q,ce,Ac(Q,Ae),at);Dc(Q,Ae)}return null}function Qe(se,Q,ce,Ae){for(var at=null,Ht=null,pt=Q,xt=Q=0,wn=null;pt!==null&&xt<ce.length;xt++){pt.index>xt?(wn=pt,pt=null):wn=pt.sibling;var Wt=te(se,pt,ce[xt],Ae);if(Wt===null){pt===null&&(pt=wn);break}t&&pt&&Wt.alternate===null&&n(se,pt),Q=f(Wt,Q,xt),Ht===null?at=Wt:Ht.sibling=Wt,Ht=Wt,pt=wn}if(xt===ce.length)return a(se,pt),Ot&&Da(se,xt),at;if(pt===null){for(;xt<ce.length;xt++)pt=Ce(se,ce[xt],Ae),pt!==null&&(Q=f(pt,Q,xt),Ht===null?at=pt:Ht.sibling=pt,Ht=pt);return Ot&&Da(se,xt),at}for(pt=r(pt);xt<ce.length;xt++)wn=he(pt,se,xt,ce[xt],Ae),wn!==null&&(t&&(Wt=wn.alternate,Wt!==null&&pt.delete(Wt.key===null?xt:Wt.key)),Q=f(wn,Q,xt),Ht===null?at=wn:Ht.sibling=wn,Ht=wn);return t&&pt.forEach(function(Ts){return n(se,Ts)}),Ot&&Da(se,xt),at}function lt(se,Q,ce,Ae){if(ce==null)throw Error(s(151));for(var at=null,Ht=null,pt=Q,xt=Q=0,wn=null,Wt=ce.next();pt!==null&&!Wt.done;xt++,Wt=ce.next()){pt.index>xt?(wn=pt,pt=null):wn=pt.sibling;var Ts=te(se,pt,Wt.value,Ae);if(Ts===null){pt===null&&(pt=wn);break}t&&pt&&Ts.alternate===null&&n(se,pt),Q=f(Ts,Q,xt),Ht===null?at=Ts:Ht.sibling=Ts,Ht=Ts,pt=wn}if(Wt.done)return a(se,pt),Ot&&Da(se,xt),at;if(pt===null){for(;!Wt.done;xt++,Wt=ce.next())Wt=Ce(se,Wt.value,Ae),Wt!==null&&(Q=f(Wt,Q,xt),Ht===null?at=Wt:Ht.sibling=Wt,Ht=Wt);return Ot&&Da(se,xt),at}for(pt=r(pt);!Wt.done;xt++,Wt=ce.next())Wt=he(pt,se,xt,Wt.value,Ae),Wt!==null&&(t&&(wn=Wt.alternate,wn!==null&&pt.delete(wn.key===null?xt:wn.key)),Q=f(Wt,Q,xt),Ht===null?at=Wt:Ht.sibling=Wt,Ht=Wt);return t&&pt.forEach(function(KM){return n(se,KM)}),Ot&&Da(se,xt),at}function wt(se,Q,ce,Ae){if(typeof ce=="object"&&ce!==null&&ce.type===k&&ce.key===null&&ce.props.ref===void 0&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case H:e:{for(var at=ce.key;Q!==null;){if(Q.key===at){if(at=ce.type,at===k){if(Q.tag===7){a(se,Q.sibling),Ae=c(Q,ce.props.children),rs(Ae,ce),Ae.return=se,se=Ae;break e}}else if(Q.elementType===at||typeof at=="object"&&at!==null&&at.$$typeof===le&&Js(at)===Q.type){a(se,Q.sibling),Ae=c(Q,ce.props),rs(Ae,ce),Ae.return=se,se=Ae;break e}a(se,Q);break}else n(se,Q);Q=Q.sibling}ce.type===k?(Ae=Xs(ce.props.children,se.mode,Ae,ce.key),rs(Ae,ce),Ae.return=se,se=Ae):(Ae=Sc(ce.type,ce.key,ce.props,null,se.mode,Ae),rs(Ae,ce),Ae.return=se,se=Ae)}return S(se);case F:e:{for(at=ce.key;Q!==null;){if(Q.key===at)if(Q.tag===4&&Q.stateNode.containerInfo===ce.containerInfo&&Q.stateNode.implementation===ce.implementation){a(se,Q.sibling),Ae=c(Q,ce.children||[]),Ae.return=se,se=Ae;break e}else{a(se,Q);break}else n(se,Q);Q=Q.sibling}Ae=$f(ce,se.mode,Ae),Ae.return=se,se=Ae}return S(se);case le:return ce=Js(ce),wt(se,Q,ce,Ae)}if(K(ce))return Qe(se,Q,ce,Ae);if(Re(ce)){if(at=Re(ce),typeof at!="function")throw Error(s(150));return ce=at.call(ce),lt(se,Q,ce,Ae)}if(typeof ce.then=="function")return wt(se,Q,Nc(ce),Ae);if(ce.$$typeof===J)return wt(se,Q,Ac(se,ce),Ae);Dc(se,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"||typeof ce=="bigint"?(ce=""+ce,Q!==null&&Q.tag===6?(a(se,Q.sibling),Ae=c(Q,ce),Ae.return=se,se=Ae):(a(se,Q),Ae=Jf(ce,se.mode,Ae),Ae.return=se,se=Ae),S(se)):a(se,Q)}return function(se,Q,ce,Ae){try{ll=0;var at=wt(se,Q,ce,Ae);return Br=null,at}catch(pt){if(pt===Ir||pt===wc)throw pt;var Ht=di(29,pt,null,se.mode);return Ht.lanes=Ae,Ht.return=se,Ht}finally{}}}var er=ig(!0),ag=ig(!1),os=!1;function cd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ud(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ls(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function cs(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Zt&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=xc(t),G0(t,null,a),n}return _c(t,r,n,a),xc(t)}function cl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Xo(t,a)}}function fd(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var dd=!1;function ul(){if(dd){var t=zr;if(t!==null)throw t}}function fl(t,n,a,r){dd=!1;var c=t.updateQueue;os=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,D=c.shared.pending;if(D!==null){c.shared.pending=null;var V=D,re=V.next;V.next=null,S===null?f=re:S.next=re,S=V;var pe=t.alternate;pe!==null&&(pe=pe.updateQueue,D=pe.lastBaseUpdate,D!==S&&(D===null?pe.firstBaseUpdate=re:D.next=re,pe.lastBaseUpdate=V))}if(f!==null){var Ce=c.baseState;S=0,pe=re=V=null,D=f;do{var te=D.lane&-536870913,he=te!==D.lane;if(he?(Ft&te)===te:(r&te)===te){te!==0&&te===Qs&&(dd=!0),pe!==null&&(pe=pe.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var Qe=t,lt=D;te=n;var wt=a;switch(lt.tag){case 1:if(Qe=lt.payload,typeof Qe=="function"){Ce=Qe.call(wt,Ce,te);break e}Ce=Qe;break e;case 3:Qe.flags=Qe.flags&-65537|128;case 0:if(Qe=lt.payload,te=typeof Qe=="function"?Qe.call(wt,Ce,te):Qe,te==null)break e;Ce=M({},Ce,te);break e;case 2:os=!0}}te=D.callback,te!==null&&(t.flags|=64,he&&(t.flags|=8192),he=c.callbacks,he===null?c.callbacks=[te]:he.push(te))}else he={lane:te,tag:D.tag,payload:D.payload,callback:D.callback,next:null},pe===null?(re=pe=he,V=Ce):pe=pe.next=he,S|=te;if(D=D.next,D===null){if(D=c.shared.pending,D===null)break;he=D,D=he.next,he.next=null,c.lastBaseUpdate=he,c.shared.pending=null}}while(!0);pe===null&&(V=Ce),c.baseState=V,c.firstBaseUpdate=re,c.lastBaseUpdate=pe,f===null&&(c.shared.lanes=0),gs|=S,t.lanes=S,t.memoizedState=Ce}}function sg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function rg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)sg(a[t],n)}var us=et(null),Lc=et(0);function og(t,n){t=Ba,tt(Lc,t),tt(us,n),Ba=t|n.baseLanes}function hd(){tt(Lc,Ba),tt(us,us.current)}function pd(){Ba=Lc.current,ht(us),ht(Lc)}var Xn=et(null),Kn=null;function fs(t){var n=t.alternate;tt(Wn,Wn.current&1),tt(Xn,t),Kn===null&&(n===null||us.current!==null||n.memoizedState!==null)&&(Kn=t)}function md(t){tt(Wn,Wn.current),tt(Xn,t),Kn===null&&(Kn=t)}function lg(t){t.tag===22?(tt(Wn,Wn.current),tt(Xn,t),Kn===null&&(Kn=t)):ds()}function ds(){tt(Wn,Wn.current),tt(Xn,Xn.current)}function Ei(t){ht(Xn),Kn===t&&(Kn=null),ht(Wn)}var Wn=et(0);function dl(t,n){tt(Xn,Xn.current),tt(Wn,n)}function gd(t){ht(Wn),ht(Xn),Kn===t&&(Kn=null)}function Uc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Bh(a)||Fh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Oa=0,Ct=null,rn=null,An=null,Oc=!1,Fr=!1,tr=!1,Pc=0,hl=0,Hr=null,_y=0;function Sn(){throw Error(s(321))}function vd(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!bi(t[a],n[a]))return!1;return!0}function _d(t,n,a,r,c,f){return Oa=f,Ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ae.H=t===null||t.memoizedState===null?Xg:Wg,tr=!1,f=a(r,c),tr=!1,Fr&&(f=ug(n,a,r,c)),cg(t),f}function cg(t){ae.H=kc;var n=rn!==null&&rn.next!==null;if(Oa=0,An=rn=Ct=null,Oc=!1,hl=0,Hr=null,n)throw Error(s(300));t===null||Cn||(t=t.dependencies,t!==null&&Tc(t)&&(Cn=!0))}function ug(t,n,a,r){Ct=t;var c=0;do{if(Fr&&(Hr=null),hl=0,Fr=!1,25<=c)throw Error(s(301));if(c+=1,An=rn=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}ae.H=Ay,f=n(a,r)}while(Fr);return f}function xy(){var t=ae.H,n=t.useState()[0];return n=typeof n.then=="function"?pl(n):n,t=t.useState()[0],(rn!==null?rn.memoizedState:null)!==t&&(Ct.flags|=1024),n}function xd(){var t=Pc!==0;return Pc=0,t}function Sd(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function yd(t){if(Oc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Oc=!1}Oa=0,An=rn=Ct=null,Fr=!1,hl=Pc=0,Hr=null}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?Ct.memoizedState=An=t:An=An.next=t,An}function Mn(){if(rn===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=rn.next;var n=An===null?Ct.memoizedState:An.next;if(n!==null)An=n,rn=t;else{if(t===null)throw Ct.alternate===null?Error(s(467)):Error(s(310));rn=t,t={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},An===null?Ct.memoizedState=An=t:An=An.next=t}return An}function zc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pl(t){var n=hl;return hl+=1,Hr===null&&(Hr=[]),t=eg(Hr,t,n),n=Ct,(An===null?n.memoizedState:An.next)===null&&(n=n.alternate,ae.H=n===null||n.memoizedState===null?Xg:Wg),t}function Ic(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return pl(t);if(t.$$typeof===ee)return;if(t.$$typeof===J)return jn(t)}throw Error(s(438,String(t)))}function Md(t){var n=null,a=Ct.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Ct.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=zc(),Ct.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ct;return n.index++,a}function Pa(t,n){return typeof n=="function"?n(t):n}function Bc(t){var n=Mn();return bd(n,rn,t)}function bd(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var D=S=null,V=null,re=n,pe=!1;do{var Ce=re.lane&-536870913;if(Ce!==re.lane?(Ft&Ce)===Ce:(Oa&Ce)===Ce){var te=re.revertLane;if(te===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),Ce===Qs&&(pe=!0);else if((Oa&te)===te){re=re.next,te===Qs&&(pe=!0);continue}else Ce={lane:0,revertLane:re.revertLane,gesture:null,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null},V===null?(D=V=Ce,S=f):V=V.next=Ce,Ct.lanes|=te,gs|=te;Ce=re.action,tr&&a(f,Ce),f=re.hasEagerState?re.eagerState:a(f,Ce)}else te={lane:Ce,revertLane:re.revertLane,gesture:re.gesture,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null},V===null?(D=V=te,S=f):V=V.next=te,Ct.lanes|=Ce,gs|=Ce;re=re.next}while(re!==null&&re!==n);if(V===null?S=f:V.next=D,!bi(f,t.memoizedState)&&(Cn=!0,pe&&(a=zr,a!==null)))throw a;t.memoizedState=f,t.baseState=S,t.baseQueue=V,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Ed(t){var n=Mn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=t(f,S.action),S=S.next;while(S!==c);bi(f,n.memoizedState)||(Cn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function fg(t,n,a){var r=Ct,c=Mn(),f=Ot;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!bi((rn||c).memoizedState,a);if(S&&(c.memoizedState=a,Cn=!0),c=c.queue,Cd(pg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||S||An!==null&&(An.memoizedState.tag&1)!==0,Gr(t?9:8,{destroy:void 0},hg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,ln===null)throw Error(s(349));f||(Oa&127)!==0||dg(r,n,a)}return a}function dg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Ct.updateQueue,n===null?(n=zc(),Ct.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function hg(t,n,a,r){n.value=a,n.getSnapshot=r,mg(n)&&gg(t)}function pg(t,n,a){return a(function(){mg(n)&&gg(t)})}function mg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!bi(t,a)}catch{return!0}}function gg(t){var n=js(t,2);n!==null&&gi(n,t,2)}function Td(t){var n=ni();if(typeof t=="function"){var a=t;if(t=a(),tr){we(!0);try{a()}finally{we(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:t},n}function vg(t,n,a,r){return t.baseState=a,bd(t,rn,typeof r=="function"?r:Pa)}function Sy(t,n,a,r,c){if(Gc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};ae.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,_g(n,f)):(f.next=a.next,n.pending=a.next=f)}}function _g(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=ae.T,S={};S.types=f!==null?f.types:null,ae.T=S;try{var D=a(c,r),V=ae.S;V!==null&&V(S,D),xg(t,n,D)}catch(re){Ad(t,n,re)}finally{f!==null&&S.types!==null&&(f.types=S.types),ae.T=f}}else try{f=a(c,r),xg(t,n,f)}catch(re){Ad(t,n,re)}}function xg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Sg(t,n,r)},function(r){return Ad(t,n,r)}):Sg(t,n,a)}function Sg(t,n,a){n.status="fulfilled",n.value=a,yg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,_g(t,a)))}function Ad(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,yg(n),n=n.next;while(n!==r)}t.action=null}function yg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Mg(t,n){return n}function bg(t,n){if(Ot){var a=ln.formState;if(a!==null){e:{var r=Ct;if(Ot){if(un){t:{for(var c=un,f=Gi;c.nodeType!==8;){if(!f){c=null;break t}if(c=Vi(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){un=Vi(c.nextSibling),r=c.data==="F!";break e}}as(r)}r=!1}r&&(n=a[0])}}return a=ni(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mg,lastRenderedState:n},a.queue=r,a=kg.bind(null,Ct,r),r.dispatch=a,r=Td(!1),f=Ld.bind(null,Ct,!1,r.queue),r=ni(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Sy.bind(null,Ct,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Eg(t){var n=Mn();return Tg(n,rn,t)}function Tg(t,n,a){if(n=bd(t,n,Mg)[0],t=Bc(Pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=pl(n)}catch(S){throw S===Ir?wc:S}else r=n;n=Mn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(Ct.flags|=2048,Gr(9,{destroy:void 0},yy.bind(null,c,a),null)),[r,f,t]}function yy(t,n){t.action=n}function Ag(t){var n=Mn(),a=rn;if(a!==null)return Tg(n,a,t);Mn(),n=n.memoizedState,a=Mn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Gr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=Ct.updateQueue,n===null&&(n=zc(),Ct.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Cg(){return Mn().memoizedState}function Fc(t,n,a,r){var c=ni();Ct.flags|=t,c.memoizedState=Gr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Hc(t,n,a,r){var c=Mn();r=r===void 0?null:r;var f=c.memoizedState.inst;rn!==null&&r!==null&&vd(r,rn.memoizedState.deps)?c.memoizedState=Gr(n,f,a,r):(Ct.flags|=t,c.memoizedState=Gr(1|n,f,a,r))}function wg(t,n){Fc(8390656,8,t,n)}function Cd(t,n){Hc(2048,8,t,n)}function My(t){Ct.flags|=4;var n=Ct.updateQueue;if(n===null)n=zc(),Ct.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Rg(t){var n=Mn().memoizedState;return My({ref:n,nextImpl:t}),function(){if((Zt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Ng(t,n){return Hc(4,2,t,n)}function Dg(t,n){return Hc(4,4,t,n)}function Lg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Ug(t,n,a){a=a!=null?a.concat([t]):null,Hc(4,4,Lg.bind(null,n,t),a)}function wd(){}function Og(t,n){var a=Mn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&vd(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Pg(t,n){var a=Mn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&vd(n,r[1]))return r[0];if(r=t(),tr){we(!0);try{t()}finally{we(!1)}}return a.memoizedState=[r,n],r}function Rd(t,n,a){return a===void 0||(Oa&1073741824)!==0&&(Ft&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Xv(),Ct.lanes|=t,gs|=t,a)}function zg(t,n,a,r){return bi(a,n)?a:us.current!==null?(t=Rd(t,a,r),bi(t,n)||(Cn=!0),t):(Oa&106)===0||(Oa&1073741824)!==0&&(Ft&261930)===0?(Cn=!0,t.memoizedState=a):(t=Xv(),Ct.lanes|=t,gs|=t,n)}function Ig(t,n,a,r,c){var f=Ne.p;Ne.p=f!==0&&8>f?f:8;var S=ae.T,D={};D.types=S!==null?S.types:null,ae.T=D,Ld(t,!1,n,a);try{var V=c(),re=ae.S;if(re!==null&&re(D,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var pe=vy(V,r);ml(t,n,pe,wi(t))}else ml(t,n,r,wi(t))}catch(Ce){ml(t,n,{then:function(){},status:"rejected",reason:Ce},wi())}finally{Ne.p=f,S!==null&&D.types!==null&&(S.types=D.types),ae.T=S}}function by(){}function Nd(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Bg(t).queue;Ig(t,c,n,Ke,a===null?by:function(){return Fg(t),a(r)})}function Bg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Ke,baseState:Ke,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:Ke},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Fg(t){var n=Bg(t);n.next===null&&(n=t.alternate.memoizedState),ml(t,n.next.queue,{},wi())}function Dd(){return jn(ro)}function Hg(){return Mn().memoizedState}function Gg(){return Mn().memoizedState}function Ey(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=wi();t=ls(a);var r=cs(n,t,a);r!==null&&(gi(r,n,a),cl(r,n,a)),n={cache:sd()},t.payload=n;return}n=n.return}}function Ty(t,n,a){var r=wi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Gc(t)?Vg(n,a):(a=Qf(t,n,a,r),a!==null&&(gi(a,t,r),jg(a,n,r)))}function kg(t,n,a){var r=wi();ml(t,n,a,r)}function ml(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Gc(t))Vg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,D=f(S,a);if(c.hasEagerState=!0,c.eagerState=D,bi(D,S))return _c(t,n,c,0),ln===null&&vc(),!1}catch{}finally{}if(a=Qf(t,n,c,r),a!==null)return gi(a,t,r),jg(a,n,r),!0}return!1}function Ld(t,n,a,r){if(r={lane:2,revertLane:Mh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Gc(t)){if(n)throw Error(s(479))}else n=Qf(t,a,r,2),n!==null&&gi(n,t,2)}function Gc(t){var n=t.alternate;return t===Ct||n!==null&&n===Ct}function Vg(t,n){Fr=Oc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function jg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Xo(t,a)}}var kc={readContext:jn,use:Ic,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn,useEffectEvent:Sn},Xg={readContext:jn,use:Ic,useCallback:function(t,n){return ni().memoizedState=[t,n===void 0?null:n],t},useContext:jn,useEffect:wg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Fc(4194308,4,Lg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Fc(4194308,4,t,n)},useInsertionEffect:function(t,n){Fc(4,2,t,n)},useMemo:function(t,n){var a=ni();n=n===void 0?null:n;var r=t();if(tr){we(!0);try{t()}finally{we(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=ni();if(a!==void 0){var c=a(n);if(tr){we(!0);try{a(n)}finally{we(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=Ty.bind(null,Ct,t),[r.memoizedState,t]},useRef:function(t){var n=ni();return t={current:t},n.memoizedState=t},useState:function(t){t=Td(t);var n=t.queue,a=kg.bind(null,Ct,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:wd,useDeferredValue:function(t,n){var a=ni();return Rd(a,t,n)},useTransition:function(){var t=Td(!1);return t=Ig.bind(null,Ct,t.queue,!0,!1),ni().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=Ct,c=ni();if(Ot){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ln===null)throw Error(s(349));(Ft&127)!==0||dg(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,wg(pg.bind(null,r,f,t),[t]),r.flags|=2048,Gr(9,{destroy:void 0},hg.bind(null,r,f,a,n),null),a},useId:function(){var t=ni(),n=ln.identifierPrefix;if(Ot){var a=ca,r=la;a=(r&~(1<<32-Fe(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Pc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_y++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Dd,useFormState:bg,useActionState:bg,useOptimistic:function(t){var n=ni();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ld.bind(null,Ct,!0,a),a.dispatch=n,[t,n]},useMemoCache:Md,useCacheRefresh:function(){return ni().memoizedState=Ey.bind(null,Ct)},useEffectEvent:function(t){var n=ni(),a={impl:t};return n.memoizedState=a,function(){if((Zt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Wg={readContext:jn,use:Ic,useCallback:Og,useContext:jn,useEffect:Cd,useImperativeHandle:Ug,useInsertionEffect:Ng,useLayoutEffect:Dg,useMemo:Pg,useReducer:Bc,useRef:Cg,useState:function(){return Bc(Pa)},useDebugValue:wd,useDeferredValue:function(t,n){var a=Mn();return zg(a,rn.memoizedState,t,n)},useTransition:function(){var t=Bc(Pa)[0],n=Mn().memoizedState;return[typeof t=="boolean"?t:pl(t),n]},useSyncExternalStore:fg,useId:Hg,useHostTransitionStatus:Dd,useFormState:Eg,useActionState:Eg,useOptimistic:function(t,n){var a=Mn();return vg(a,rn,t,n)},useMemoCache:Md,useCacheRefresh:Gg,useEffectEvent:Rg},Ay={readContext:jn,use:Ic,useCallback:Og,useContext:jn,useEffect:Cd,useImperativeHandle:Ug,useInsertionEffect:Ng,useLayoutEffect:Dg,useMemo:Pg,useReducer:Ed,useRef:Cg,useState:function(){return Ed(Pa)},useDebugValue:wd,useDeferredValue:function(t,n){var a=Mn();return rn===null?Rd(a,t,n):zg(a,rn.memoizedState,t,n)},useTransition:function(){var t=Ed(Pa)[0],n=Mn().memoizedState;return[typeof t=="boolean"?t:pl(t),n]},useSyncExternalStore:fg,useId:Hg,useHostTransitionStatus:Dd,useFormState:Ag,useActionState:Ag,useOptimistic:function(t,n){var a=Mn();return rn!==null?vg(a,rn,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Md,useCacheRefresh:Gg,useEffectEvent:Rg};function Ud(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:M({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Od={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=wi(),c=ls(r);c.payload=n,a!=null&&(c.callback=a),n=cs(t,c,r),n!==null&&(gi(n,t,r),cl(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=wi(),c=ls(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=cs(t,c,r),n!==null&&(gi(n,t,r),cl(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=wi(),r=ls(a);r.tag=2,n!=null&&(r.callback=n),n=cs(t,r,a),n!==null&&(gi(n,t,a),cl(n,t,a))}};function qg(t,n,a,r,c,f,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!tl(a,r)||!tl(c,f):!0}function Yg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Od.enqueueReplaceState(n,n.state,null)}function nr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=M({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Zg(t){gc(t)}function Qg(t){console.error(t)}function Kg(t){gc(t)}function Vc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Jg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Pd(t,n,a){return a=ls(a),a.tag=3,a.payload={element:null},a.callback=function(){Vc(t,n)},a}function $g(t){return t=ls(t),t.tag=3,t}function ev(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Jg(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){Jg(n,a,r),typeof c!="function"&&(vs===null?vs=new Set([this]):vs.add(this));var D=r.stack;this.componentDidCatch(r.value,{componentStack:D!==null?D:""})})}function Cy(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ys(n,a,c,!0),a=Xn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Kn===null?uu():a.alternate===null&&yn===0&&(yn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===Rc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),xh(t,r,c)),!1;case 22:return a.flags|=65536,r===Rc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),xh(t,r,c)),!1}throw Error(s(435,a.tag))}return xh(t,r,c),uu(),!1}if(Ot)return n=Xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==td&&(t=Error(s(422),{cause:r}),al(Bi(t,a)))):(r!==td&&(n=Error(s(423),{cause:r}),al(Bi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Bi(r,a),c=Pd(t.stateNode,r,c),fd(t,c),yn!==4&&(yn=2)),!1;var f=Error(s(520),{cause:r});if(f=Bi(f,a),bl===null?bl=[f]:bl.push(f),yn!==4&&(yn=2),n===null)return!0;r=Bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Pd(a.stateNode,r,t),fd(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(vs===null||!vs.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=$g(c),ev(c,t,a,r),fd(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var zd=Error(s(461)),Cn=!1;function Dn(t,n,a,r){n.child=t===null?ag(n,null,a,r):er(n,t.child,a,r)}function tv(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var D in r)D!=="ref"&&(S[D]=r[D])}else S=r;return Zs(n),r=_d(t,n,a,S,f,c),D=xd(),t!==null&&!Cn?(Sd(t,n,c),za(t,n,c)):(Ot&&D&&Mc(n),n.flags|=1,Dn(t,n,r,c),n.child)}function nv(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Kf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,iv(t,n,f,r,c)):(t=Sc(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!jd(t,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:tl,a(S,r)&&t.ref===n.ref)return za(t,n,c)}return n.flags|=1,t=Na(f,r),t.ref=n.ref,t.return=n,n.child=t}function iv(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(tl(f,r)&&t.ref===n.ref)if(Cn=!1,n.pendingProps=r=f,jd(t,c))(t.flags&131072)!==0&&(Cn=!0);else return n.lanes=t.lanes,za(t,n,c)}return Id(t,n,a,r,c)}function av(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return sv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Cc(n,f!==null?f.cachePool:null),f!==null?og(n,f):hd(),lg(n);else return r=n.lanes=536870912,sv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Cc(n,f.cachePool),og(n,f),ds(),n.memoizedState=null):(t!==null&&Cc(n,null),hd(),ds());return Dn(t,n,c,a),n.child}function gl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function sv(t,n,a,r,c){var f=od();return f=f===null?null:{parent:Tn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Cc(n,null),hd(),lg(n),t!==null&&Ys(t,n,r,!0),n.childLanes=c,null}function jc(t,n){return n=Xc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function rv(t,n,a){return er(n,t.child,null,a),t=jc(n,n.pendingProps),t.flags|=2,Ei(n),n.memoizedState=null,t}function wy(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ot){if(r.mode==="hidden")return t=jc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},gl(null,t);if(md(n),(t=un)?(t=L_(t,Gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ns!==null?{id:la,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},a=V0(t),a.return=n,n.child=a,zn=n,un=null)):t=null,t===null)throw as(n);return n.lanes=536870912,null}return jc(n,r)}var f=t.memoizedState;if(f!==null){var S=f.dehydrated;if(md(n),c)if(n.flags&256)n.flags&=-257,n=rv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Cn||Ys(t,n,a,!1),c=(a&t.childLanes)!==0,Cn||c){if(us.current===null){if(r=ln,r!==null&&(S=$a(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,js(t,S),gi(r,t,S),zd;uu()}n=rv(t,n,a)}else t=f.treeContext,un=Vi(S.nextSibling),zn=n,Ot=!0,is=null,Gi=!1,t!==null&&W0(n,t),n=jc(n,r),n.flags|=134221824;return n}return t=Na(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function kr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Id(t,n,a,r,c){return Zs(n),a=_d(t,n,a,r,void 0,c),r=xd(),t!==null&&!Cn?(Sd(t,n,c),za(t,n,c)):(Ot&&r&&Mc(n),n.flags|=1,Dn(t,n,a,c),n.child)}function ov(t,n,a,r,c,f){return Zs(n),n.updateQueue=null,a=ug(n,r,a,c),cg(t),r=xd(),t!==null&&!Cn?(Sd(t,n,f),za(t,n,f)):(Ot&&r&&Mc(n),n.flags|=1,Dn(t,n,a,f),n.child)}function lv(t,n,a,r,c){if(Zs(n),n.stateNode===null){var f=Lr,S=a.contextType;typeof S=="object"&&S!==null&&(f=jn(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Od,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},cd(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?jn(S):Lr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Ud(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&Od.enqueueReplaceState(f,f.state,null),fl(n,r,f,c),ul(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var D=n.memoizedProps,V=nr(a,D);f.props=V;var re=f.context,pe=a.contextType;S=Lr,typeof pe=="object"&&pe!==null&&(S=jn(pe));var Ce=a.getDerivedStateFromProps;pe=typeof Ce=="function"||typeof f.getSnapshotBeforeUpdate=="function",D=n.pendingProps!==D,pe||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(D||re!==S)&&Yg(n,f,r,S),os=!1;var te=n.memoizedState;f.state=te,fl(n,r,f,c),ul(),re=n.memoizedState,D||te!==re||os?(typeof Ce=="function"&&(Ud(n,a,Ce,r),re=n.memoizedState),(V=os||qg(n,a,V,r,te,re,S))?(pe||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=re),f.props=r,f.state=re,f.context=S,r=V):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,ud(t,n),S=n.memoizedProps,pe=nr(a,S),f.props=pe,Ce=n.pendingProps,te=f.context,re=a.contextType,V=Lr,typeof re=="object"&&re!==null&&(V=jn(re)),D=a.getDerivedStateFromProps,(re=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==Ce||te!==V)&&Yg(n,f,r,V),os=!1,te=n.memoizedState,f.state=te,fl(n,r,f,c),ul();var he=n.memoizedState;S!==Ce||te!==he||os||t!==null&&t.dependencies!==null&&Tc(t.dependencies)?(typeof D=="function"&&(Ud(n,a,D,r),he=n.memoizedState),(pe=os||qg(n,a,pe,r,te,he,V)||t!==null&&t.dependencies!==null&&Tc(t.dependencies))?(re||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,he,V),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,he,V)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=he),f.props=r,f.state=he,f.context=V,r=pe):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&te===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,kr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=er(n,t.child,null,c),n.child=er(n,null,a,c)):Dn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=za(t,n,c),t}function cv(t,n,a,r){return Ws(),n.flags|=256,Dn(t,n,a,r),n.child}var Bd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Fd(t){return{baseLanes:t,cachePool:J0()}}function Hd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Ci),t}function uv(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=t!==null&&t.memoizedState===null?!1:(Wn.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ot){if(c?fs(n):ds(),(t=un)?(t=L_(t,Gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ns!==null?{id:la,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},a=V0(t),a.return=n,n.child=a,zn=n,un=null)):t=null,t===null)throw as(n);return Fh(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ds(),c=n.mode,f=Xc({mode:"hidden",children:f},c),r=Xs(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Fd(a),r.childLanes=Hd(t,S,a),n.memoizedState=Bd,gl(null,r)):(fs(n),Gd(n,f))}var D=t.memoizedState;if(D!==null){var V=D.dehydrated;if(V!==null)return Ry(t,n,f,S,r,V,D,a)}return c?(ds(),c=r.fallback,f=n.mode,D=t.child,V=D.sibling,r=Na(D,{mode:"hidden",children:r.children}),r.subtreeFlags=D.subtreeFlags&1206910976,V!==null?c=Na(V,c):(c=Xs(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,gl(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Fd(a):(f=c.cachePool,f!==null?(D=Tn._currentValue,f=f.parent!==D?{parent:D,pool:D}:f):f=J0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=Hd(t,S,a),n.memoizedState=Bd,gl(t.child,r)):(fs(n),a=t.child,t=a.sibling,a=Na(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=a,n.memoizedState=null,a)}function Gd(t,n){return n=Xc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Xc(t,n){return t=di(22,t,null,n),t.lanes=0,t}function Wc(t,n,a){return er(n,t.child,null,a),t=Gd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Ry(t,n,a,r,c,f,S,D){if(a)return n.flags&256?(fs(n),n.flags&=-257,Wc(t,n,D)):n.memoizedState!==null?(ds(),n.child=t.child,n.flags|=128,null):(ds(),f=c.fallback,S=n.mode,c=Xc({mode:"visible",children:c.children},S),f=Xs(f,S,D,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,er(n,t.child,null,D),c=n.child,c.memoizedState=Fd(D),c.childLanes=Hd(t,r,D),n.memoizedState=Bd,gl(null,c));if(fs(n),Fh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var V=r.dgst;return r=V,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,al({value:c,source:null,stack:null})),Wc(t,n,D)}if(Cn||Ys(t,n,D,!1),r=(D&t.childLanes)!==0,Cn||r){if(us.current!==null)return Wc(t,n,D);if(r=ln,r!==null&&(c=$a(r,D),c!==0&&c!==S.retryLane))throw S.retryLane=c,js(t,c),gi(r,t,c),zd;return Bh(f)||uu(),Wc(t,n,D)}return Bh(f)?(n.flags|=192,n.child=t.child,null):(t=S.treeContext,un=Vi(f.nextSibling),zn=n,Ot=!0,is=null,Gi=!1,t!==null&&W0(n,t),n=Gd(n,c.children),n.flags|=134221824,n)}function fv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Ec(t.return,n,a)}function dv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Uc(a)===null&&(n=t),t=t.sibling}return n}function qc(t,n,a,r,c,f){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function kd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Vd(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var S=Wn.current;if(n.flags&128)return dl(n,S),null;var D=(S&2)!==0;if(D?(S=S&1|2,n.flags|=128):S&=1,dl(n,S),c==="backwards"&&t!==null?(kd(t),Dn(t,n,r,a),kd(t)):Dn(t,n,r,a),r=Ot?il:0,!D&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fv(t,a,n);else if(t.tag===19)fv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=dv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,kd(n)),qc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Uc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}qc(n,!0,a,null,f,r);break;case"together":qc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=dv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),qc(n,!1,c,a,f,r)}return n.child}function hv(t,n,a){var r=n.pendingProps;return ss(n,n.type,r.value),Dn(t,n,r.children,a),n.child}function za(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),gs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ys(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Na(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Na(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function jd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Tc(t)))}function Ny(t,n,a){switch(n.tag){case 3:Vt(n,n.stateNode.containerInfo),ss(n,Tn,t.memoizedState.cache),Ws();break;case 27:case 5:ft(n);break;case 4:Vt(n,n.stateNode.containerInfo);break;case 10:ss(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,md(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return fs(n),n.flags|=128,null;r=Ys(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?uv(t,n,a):(fs(n),t=za(t,n,a),t!==null?t.sibling:null)}fs(n);break;case 19:if(n.flags&128)return Vd(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ys(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Vd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),dl(n,Wn.current),r)break;return null;case 22:return n.lanes=0,av(t,n,a,n.pendingProps);case 24:ss(n,Tn,t.memoizedState.cache)}return za(t,n,a)}function pv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Cn=!0;else{if(!jd(t,a)&&(n.flags&128)===0)return Cn=!1,Ny(t,n,a);Cn=(t.flags&131072)!==0}else Cn=!1,Ot&&(n.flags&1048576)!==0&&X0(n,il,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(t=Js(n.elementType),n.type=t,typeof t=="function")Kf(t)?(r=nr(t,r),n.tag=1,n=lv(null,n,t,r,a)):(n.tag=0,n=Id(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===X){n.tag=11,n=tv(null,n,t,r,a);break e}else if(c===Y){n.tag=14,n=nv(null,n,t,r,a);break e}else if(c===J){n.tag=10,n.type=t,n=hv(null,n,a);break e}}throw n=He(t)||t,Error(s(306,n,""))}}return n;case 0:return Id(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=nr(r,n.pendingProps),lv(t,n,r,c,a);case 3:e:{if(Vt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,ud(t,n),fl(n,r,null,a);var S=n.memoizedState;if(r=S.cache,ss(n,Tn,r),r!==f.cache&&ad(n,[Tn],a,!0),ul(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=cv(t,n,r,a);break e}else if(r!==c){c=Bi(Error(s(424)),n),al(c),n=cv(t,n,r,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(un=Vi(t.firstChild),zn=n,Ot=!0,is=null,Gi=!0,a=ag(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ws(),r===c){n=za(t,n,a);break e}Dn(t,n,r,a)}n=n.child}return n;case 26:return kr(t,n),t===null?(a=F_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ot||(n.stateNode=__(n.type,n.pendingProps,on.current,n)):n.memoizedState=F_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ft(n),t===null&&Ot&&(r=n.stateNode=P_(n.type,n.pendingProps,on.current),zn=n,Gi=!0,c=un,Ss(n.type)?(Hh=c,un=Vi(r.firstChild)):un=c),Dn(t,n,n.pendingProps.children,a),kr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ot&&((c=r=un)&&(r=EM(r,n.type,n.pendingProps,Gi),r!==null?(n.stateNode=r,zn=n,un=Vi(r.firstChild),Gi=!1,c=!0):c=!1),c||as(n)),ft(n),c=n.type,f=n.pendingProps,S=t!==null?t.memoizedProps:null,r=f.children,Dh(c,f)?r=null:S!==null&&Dh(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=_d(t,n,xy,null,null,a),ro._currentValue=c),kr(t,n),Dn(t,n,r,a),n.child;case 6:return t===null&&Ot&&((t=a=un)&&(a=TM(a,n.pendingProps,Gi),a!==null?(n.stateNode=a,zn=n,un=null,t=!0):t=!1),t||as(n)),null;case 13:return uv(t,n,a);case 4:return Vt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=er(n,null,r,a):Dn(t,n,r,a),n.child;case 11:return tv(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,kr(t,n),Dn(t,n,r,a),n.child;case 8:return Dn(t,n,n.pendingProps.children,a),n.child;case 12:return Dn(t,n,n.pendingProps.children,a),n.child;case 10:return hv(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Zs(n),c=jn(c),r=r(c),n.flags|=1,Dn(t,n,r,a),n.child;case 14:return nv(t,n,n.type,n.pendingProps,a);case 15:return iv(t,n,n.type,n.pendingProps,a);case 19:return Vd(t,n,a);case 31:return wy(t,n,a);case 22:return av(t,n,a,n.pendingProps);case 24:return Zs(n),r=jn(Tn),t===null?(c=od(),c===null&&(c=ln,f=sd(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},cd(n),ss(n,Tn,c)):((t.lanes&a)!==0&&(ud(t,n),fl(n,null,null,a),ul()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ss(n,Tn,r)):(r=f.cache,ss(n,Tn,r),r!==c.cache&&ad(n,[Tn],a,!0))),Dn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Ot&&Mc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:kr(t,n),Dn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ia(t){t.flags|=4}function Xd(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?V_(n,r):V_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Zv())t.flags|=8192;else throw $s=Rc,ld}else t.flags&=-16777217}function mv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!j_(n))if(Zv())t.flags|=8192;else throw $s=Rc,ld}function Yc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Sr():536870912,t.lanes|=n,qr|=n)}function vl(t,n){if(!Ot)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function fn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Dy(t,n,a){var r=n.pendingProps;switch(ed(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(n),null;case 1:return fn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ua(Tn),B(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Pr(n)?Ia(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,nd())),fn(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Ia(n),f!==null?(fn(n),mv(n,f)):(fn(n),Xd(n,c,null,r,a))):f?f!==t.memoizedState?(Ia(n),fn(n),mv(n,f)):(fn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ia(n),fn(n),Xd(n,c,t,r,a)),null;case 27:if(ut(n),a=on.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ia(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}t=cn.current,Pr(n)?q0(n):(t=P_(c,r,a),n.stateNode=t,Ia(n))}return fn(n),n.subtreeFlags&=-33554433,null;case 5:if(ut(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ia(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}if(f=cn.current,Pr(n))q0(n);else{var S=wl(on.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(c,{is:r.is}):S.createElement(c)}}f[Nn]=n,f[Vn]=r;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;e:switch(Yn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ia(n)}}return fn(n),n.subtreeFlags&=-33554433,Xd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ia(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=on.current,Pr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=zn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Nn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||p_(t.nodeValue,a)),t||as(n,!0)}else t=wl(t).createTextNode(r),t[Nn]=n,n.stateNode=t}return fn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Pr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nn]=n}else Ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),t=!1}else a=nd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Ei(n),n):(Ei(n),null);if((n.flags&128)!==0)throw Error(s(558))}return fn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Pr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Nn]=n}else Ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),c=!1}else c=nd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Ei(n),n):(Ei(n),null)}return Ei(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Yc(n,n.updateQueue),fn(n),null);case 4:return B(),t===null&&Ah(n.stateNode.containerInfo),n.flags|=67108864,fn(n),null;case 10:return Ua(n.type),fn(n),null;case 19:if(gd(n),r=n.memoizedState,r===null)return fn(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)vl(r,!1);else{if(yn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Uc(t),f!==null){for(n.flags|=128,vl(r,!1),t=f.updateQueue,n.updateQueue=t,Yc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)k0(a,t),a=a.sibling;return dl(n,Wn.current&1|2),Ot&&Da(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&fe()>ru&&(n.flags|=128,c=!0,vl(r,!1),n.lanes=4194304)}else{if(!c)if(t=Uc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Yc(n,t),vl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Ot)return fn(n),null}else 2*fe()-r.renderingStartTime>ru&&a!==536870912&&(n.flags|=128,c=!0,vl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=fe(),t.sibling=null,f=Wn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Ot?dl(n,f):(a=f,tt(Xn,n),tt(Wn,a),Kn===null&&(Kn=n)),Ot&&Da(n,r.treeForkCount),t}return fn(n),null;case 22:case 23:return Ei(n),pd(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(fn(n),n.subtreeFlags&6&&(n.flags|=8192)):fn(n),a=n.updateQueue,a!==null&&Yc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ht(Ks),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ua(Tn),fn(n),null;case 25:return null;case 30:return n.flags|=33554432,fn(n),null}throw Error(s(156,n.tag))}function Ly(t,n){switch(ed(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ua(Tn),B(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ut(n),null;case 31:if(n.memoizedState!==null){if(Ei(n),n.alternate===null)throw Error(s(340));Ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Ei(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return gd(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return B(),null;case 10:return Ua(n.type),null;case 22:case 23:return Ei(n),pd(),t!==null&&ht(Ks),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ua(Tn),null;case 25:return null;default:return null}}function gv(t,n){switch(ed(n),n.tag){case 3:Ua(Tn),B();break;case 26:case 27:case 5:ut(n);break;case 4:B();break;case 31:n.memoizedState!==null&&Ei(n);break;case 13:Ei(n);break;case 19:gd(n);break;case 10:Ua(n.type);break;case 22:case 23:Ei(n),pd(),t!==null&&ht(Ks);break;case 24:Ua(Tn)}}function _l(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==c)}}catch(D){tn(n,n.return,D)}}function hs(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var S=r.inst,D=S.destroy;if(D!==void 0){S.destroy=void 0,c=n;var V=a,re=D;try{re()}catch(pe){tn(c,V,pe)}}}r=r.next}while(r!==f)}}catch(pe){tn(n,n.return,pe)}}function vv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{rg(n,a)}catch(r){tn(t,t.return,r)}}}function _v(t,n,a){a.props=nr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){tn(t,n,r)}}function ua(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=wa(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=T_(f)),r=c.ref;break;case 7:if(t.stateNode===null){var S=new Ri(t);v(t.child,!1,MM,S,void 0,void 0),t.stateNode=S}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(D){tn(t,n,D)}}function qn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){tn(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){tn(t,n,c)}else a.current=null}function Zc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)D_(t.stateNode,n[a])}function xv(t){for(var n=t.return;n!==null&&(qd(n)&&D_(t.stateNode,n.stateNode),!Wd(n));)n=n.return}function xl(t){for(var n=t.return;n!==null&&(qd(n)&&bM(t.stateNode,n.stateNode),!Wd(n));)n=n.return}function Wd(t){return t.tag===5||t.tag===3||t.tag===27}function qd(t){return t&&t.tag===7&&t.stateNode!==null}function Yd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){tn(t,t.return,c)}}function Zd(t,n,a){try{var r=t.stateNode;aM(r,t.type,a,n),r[Vn]=n}catch(c){tn(t,t.return,c)}}function Sv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ss(t.type)||t.tag===4}function Qd(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Sv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ss(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Kd(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=oa)),Zc(t,r),St=!0;else if(c!==4&&(c===27&&(Zc(t,r),r=null,Ss(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Kd(t,n,a,r),t=t.sibling;t!==null;)Kd(t,n,a,r),t=t.sibling}function Qc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Zc(t,r),St=!0;else if(c!==4&&(c===27&&(Zc(t,r),r=null,Ss(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Qc(t,n,a,r),t=t.sibling;t!==null;)Qc(t,n,a,r),t=t.sibling}function yv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Yn(n,r,a),n[Nn]=t,n[Vn]=a}catch(f){tn(t,t.return,f)}}var Kc=!1,Ti=null;function Mv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Kc=!0)}var fa=null;function bv(){var t=fa;return fa=null,t}var hi=0;function Vr(t,n,a,r,c){return hi=0,Ev(t.child,n,a,r,c)}function Ev(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var S=t.stateNode;if(r!==null){var D=Oh(S);r.push(D),D.view&&(f=!0)}else f||Oh(S).view&&(f=!0);Kc=!0,b_(S,hi===0?n:n+"_"+hi,a),hi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Ev(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function da(t,n){for(;t!==null;)t.tag===5?E_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||da(t.child,n)),t=t.sibling}function Jc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Jc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ra(n.default,n.share),n!=="none"&&(Vr(t,a,n,null,!1)||da(t.child,!1))}t=t.sibling}}function Jd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=wa(r,a),f=Ra(r.default,a.paired?r.share:r.enter);f!=="none"?Vr(t,c,f,null,!1)?(Jc(t),a.paired||n||Kr(t,r.onEnter)):da(t.child,!1):Jc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jd(t,n),t=t.sibling;else Jc(t)}function $d(t){if(Ti!==null&&Ti.size!==0){var n=Ti;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=Ra(a.default,a.share);if(f!=="none"&&(Vr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Kr(t,a.onShare)):da(t.child,!1)),n.delete(r),n.size===0)break}}}$d(t)}t=t.sibling}}}function eh(t){if(t.tag===30){var n=t.memoizedProps,a=wa(n,t.stateNode),r=Ti!==null?Ti.get(a):void 0,c=Ra(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Vr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,Ti.delete(a),Kr(t,n.onShare)):Kr(t,n.onExit):da(t.child,!1)),Ti!==null&&$d(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)eh(t),t=t.sibling;else Ti!==null&&$d(t)}function Tv(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=wa(n,t.stateNode);n=Ra(n.default,n.update),t.flags&=-5,n!=="none"&&Vr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Tv(t);t=t.sibling}}function th(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,da(t.child,!1))}th(t)}t=t.sibling}}function $c(t){if(t.tag===30)t.stateNode.paired=null,da(t.child,!1),th(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)$c(t),t=t.sibling;else th(t)}function Av(t){for(t=t.child;t!==null;)t.tag===30?da(t.child,!1):(t.subtreeFlags&33554432)!==0&&Av(t),t=t.sibling}function nh(t,n,a,r,c,f,S){for(var D=!1;n!==null;){if(n.tag===5){var V=n.stateNode;if(f!==null&&hi<f.length){var re=f[hi],pe=Oh(V);(re.view||pe.view)&&(D=!0);var Ce;if(Ce=(t.flags&4)===0)if(pe.clip)Ce=!0;else{Ce=re.rect;var te=pe.rect;Ce=Ce.y!==te.y||Ce.x!==te.x||Ce.height!==te.height||Ce.width!==te.width}Ce&&(t.flags|=4),pe.abs?pe=!re.abs:(re=re.rect,pe=pe.rect,pe=re.height!==pe.height||re.width!==pe.width),pe&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&b_(V,hi===0?a:a+"_"+hi,c),D&&(t.flags&4)!==0||(fa===null&&(fa=[]),fa.push(V,hi===0?r:r+"_"+hi,n.memoizedProps)),hi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?t.flags|=n.flags&32:nh(t,n.child,a,r,c,f,S)&&(D=!0));n=n.sibling}return D}function Cv(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=wa(a,r),f=Ra(a.default,a.update),S;S=t.memoizedState,t.memoizedState=null,r=t;var D=t.child;hi=0,c=nh(r,D,c,c,f,S,!1),(t.flags&4)!==0&&c&&Kr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Cv(t);t=t.sibling}}var In=!1,Qt=!1,ha=!1,ih=!1,wv=typeof WeakSet=="function"?WeakSet:Set,Bn=null,pa=!1,Sl=!1,eu=!1,ah=!1;function Uy(t,n,a){if(t=t.containerInfo,Rh=oo,t=L0(t),jf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{r.nodeType,S.nodeType}catch{r=null;break e}var D=0,V=-1,re=-1,pe=0,Ce=0,te=t,he=null;t:for(;;){for(var Qe;te!==r||f!==0&&te.nodeType!==3||(V=D+f),te!==S||c!==0&&te.nodeType!==3||(re=D+c),te.nodeType===3&&(D+=te.nodeValue.length),(Qe=te.firstChild)!==null;)he=te,te=Qe;for(;;){if(te===t)break t;if(he===r&&++pe===f&&(V=D),he===S&&++Ce===c&&(re=D),(Qe=te.nextSibling)!==null)break;te=he,he=te.parentNode}te=Qe}r=V===-1||re===-1?null:{start:V,end:re}}else r=null}r=r||{start:0,end:0}}else r=null;for(Nh={focusedElem:t,selectionRange:r},oo=!1,a=(a&335544064)===a,Bn=n,n=a?9270:1024;Bn!==null;){if(t=Bn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&eh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Mv(t),tu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&eh(r),tu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Mv(t),tu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Bn=r):(a&&Tv(t),tu(a))}}Ti=null}function tu(t){for(;Bn!==null;){var n=Bn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var S=nr(n.type,c);a=f.getSnapshotBeforeUpdate(S,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(D){tn(n,n.return,D)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Ih(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Ih(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=wa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Ra(c.default,c.update),c!=="none"&&Vr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Bn=r;break}Bn=n.return}}function Rv(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ma(t,a),r&4&&_l(5,a);break;case 1:if(ma(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(S){tn(a,a.return,S)}else{var c=nr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){tn(a,a.return,S)}}r&64&&vv(a),r&512&&ua(a,a.return);break;case 3:if(ma(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{rg(t,n)}catch(S){tn(a,a.return,S)}}break;case 27:n===null&&r&4&&yv(a);case 26:case 5:ma(t,a),n===null&&r&4&&Yd(a),r&512&&ua(a,a.return);break;case 12:ma(t,a);break;case 31:ma(t,a),r&4&&Uv(t,a);break;case 13:ma(t,a),r&4&&Ov(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Xy.bind(null,a),AM(t,a))));break;case 22:if(r=a.memoizedState!==null||In,!r){var f=n!==null&&n.memoizedState!==null||Qt;n=In,c=Qt,In=r,(Qt=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),$i(t,a,r)):ma(t,a),In=n,Qt=c}break;case 30:ma(t,a),r&512&&ua(a,a.return);break;case 7:r&512&&ua(a,a.return);default:ma(t,a)}}function sh(t,n){for(t=t.child;t!==null;)Nv(t,n),t=t.sibling}function Nv(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(V){tn(t,t.return,V)}rh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,St=!0}catch(V){tn(t,t.return,V)}break;case 18:try{var D=t.stateNode;n?M_(D,!0):M_(t.stateNode,!1)}catch(V){tn(t,t.return,V)}break;case 22:case 23:t.memoizedState===null&&sh(t,n);break;default:sh(t,n)}}function rh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,r=n;switch(a.tag){case 4:Nv(a,r);break e;case 22:a.memoizedState===null&&rh(a,r);break e;default:rh(a,r)}}t=t.sibling}}function Dv(t){var n=t.alternate;n!==null&&(t.alternate=null,Dv(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&We(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var hn=null,pi=!1;function Ki(t,n,a){for(a=a.child;a!==null;)Lv(t,n,a),a=a.sibling}function Lv(t,n,a){if(ze&&typeof ze.onCommitFiberUnmount=="function")try{ze.onCommitFiberUnmount(it,a)}catch{}switch(a.tag){case 26:Qt||qn(a,n),Ki(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Qt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Qt||qn(a,n),xl(a);var r=hn,c=pi;Ss(a.type)&&(hn=a.stateNode,pi=!1),Ki(t,n,a),z_(a.stateNode,a.type,a.memoizedProps),hn=r,pi=c;break;case 5:Qt||qn(a,n),xl(a);case 6:if(a.tag===6&&xl(a),r=hn,c=pi,hn=null,Ki(t,n,a),hn=r,pi=c,hn!==null)if(pi)try{(hn.nodeType===9?hn.body:hn.nodeName==="HTML"?hn.ownerDocument.body:hn).removeChild(a.stateNode),St=!0}catch(f){tn(a,n,f)}else try{hn.removeChild(a.stateNode),St=!0}catch(f){tn(a,n,f)}break;case 18:hn!==null&&(pi?(t=hn,y_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),lo(t)):y_(hn,a.stateNode));break;case 4:r=hn,c=pi,hn=a.stateNode.containerInfo,pi=!0,Ki(t,n,a),hn=r,pi=c;break;case 0:case 11:case 14:case 15:hs(2,a,n),Qt||hs(4,a,n),Ki(t,n,a);break;case 1:Qt||(qn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&_v(a,n,r)),Ki(t,n,a);break;case 21:Ki(t,n,a);break;case 22:Qt=(r=Qt)||a.memoizedState!==null,Ki(t,n,a),Qt=r;break;case 30:qn(a,n),Ki(t,n,a);break;case 7:Qt||qn(a,n),Ki(t,n,a);break;default:Ki(t,n,a)}}function Uv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{lo(t)}catch(a){tn(n,n.return,a)}}}function Ov(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{lo(t)}catch(a){tn(n,n.return,a)}}function Oy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new wv),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new wv),n;default:throw Error(s(435,t.tag))}}function nu(t,n){var a=Oy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=Wy.bind(null,t,r);r.then(c,c)}})}function ii(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],S=t,D=n,V=D;e:for(;V!==null;){switch(V.tag){case 27:if(Ss(V.type)){hn=V.stateNode,pi=!1;break e}break;case 5:hn=V.stateNode,pi=!1;break e;case 3:case 4:hn=V.stateNode.containerInfo,pi=!0;break e}V=V.return}if(hn===null)throw Error(s(160));Lv(S,D,f),hn=null,pi=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Pv(n,t,a),n=n.sibling}var Ji=null;function Pv(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var S=r[f];S.ref.impl=S.nextImpl}ii(n,t,a),ai(t),c&4&&(hs(3,t,t.return),_l(3,t),hs(5,t,t.return));break;case 1:ii(n,t,a),ai(t),c&512&&(Qt||r===null||qn(r,r.return)),c&64&&In&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ji,ii(n,t,a),ai(t),c&512&&(Qt||r===null||qn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(In)t.stateNode=__(t.type,t.memoizedProps,n.containerInfo,t);else{e:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Xe]||r[Nn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Yn(r,n,a),r[Nn]=t,Ye(r),n=r;break e;case"link":if(f=k_("link","href",c).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break t}}r=c.createElement(n),Yn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=k_("meta","content",c).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break t}}r=c.createElement(n),Yn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Nn]=t,Ye(r),n=r}t.stateNode=n}else In||jh(f,t.type,t.stateNode);else t.stateNode=G_(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Qt||n.parentNode.removeChild(n)):c.count--,a===null?In||jh(f,t.type,t.stateNode):G_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Zd(t,t.memoizedProps,r.memoizedProps);break;case 27:ii(n,t,a),ai(t),c&512&&(Qt||r===null||qn(r,r.return)),r!==null&&c&4&&Zd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ha,ha=!1,ii(n,t,a),ha=f,ai(t),c&512&&(Qt||r===null||qn(r,r.return)),t.flags&32){n=t.stateNode;try{Tr(n,""),St=!0}catch(pe){tn(t,t.return,pe)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Zd(t,n,r!==null?r.memoizedProps:n)),c&1024&&(ih=!0);break;case 6:if(ii(n,t,a),ai(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,St=!0}catch(pe){tn(t,t.return,pe)}}break;case 3:if(St=!1,vu=null,f=Ji,Ji=Rl(n.containerInfo),ii(n,t,a),Ji=f,ai(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{lo(n.containerInfo)}catch(pe){tn(t,t.return,pe)}ih&&(ih=!1,zv(t)),St=!1;break;case 4:c=ha,ha=In,r=Gs(),f=Ji,Ji=Rl(t.stateNode.containerInfo),ii(n,t,a),ai(t),Ji=f,St&&Sl&&(eu=!0),St=r,ha=c;break;case 12:ii(n,t,a),ai(t);break;case 31:ii(n,t,a),ai(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,nu(t,n)));break;case 13:ii(n,t,a),ai(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(su=fe()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,nu(t,n)));break;case 22:f=t.memoizedState!==null,S=r!==null&&r.memoizedState!==null;var D=In,V=Qt,re=ha;In=D||f,ha=re||f,Qt=V||S,ii(n,t,a),Qt=V,ha=re,In=D,ai(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||S||In||Qt||(n=S||Qt,a=In,r=Qt,In=f||In,Qt=n,ps(t,2),In=a,Qt=r),!f&&ha||sh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,nu(t,a))));break;case 19:ii(n,t,a),ai(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,nu(t,n)));break;case 30:c&512&&(Qt||r===null||qn(r,r.return)),c=Gs(),f=Sl,S=(a&335544064)===a,D=t.memoizedProps,Sl=S&&Ra(D.default,D.update)!=="none",ii(n,t,a),ai(t),S&&r!==null&&St&&(t.flags|=4),Sl=f,St=c;break;case 21:break;case 7:c&512&&(Qt||r===null||qn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:ii(n,t,a),ai(t)}}function ai(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Sv(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(qd(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Wd(c))break;c=c.return}var S=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var D=a.stateNode,V=Qd(t);Qc(t,V,D,S);break;case 5:var re=a.stateNode;a.flags&32&&(Tr(re,""),a.flags&=-33);var pe=Qd(t);Qc(t,pe,re,S);break;case 3:case 4:var Ce=a.stateNode.containerInfo,te=Qd(t);Kd(t,te,Ce,S);break;default:throw Error(s(161))}}catch(he){tn(t,t.return,he)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function zv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;zv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,oo=!0,n.reset(),oo=!1),t=t.sibling}}function jr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Iv(n,t),n=n.sibling;else Cv(n)}function Iv(t,n){var a=t.alternate;if(a===null)Jd(t,!1);else switch(t.tag){case 3:if(ah=pa=!1,bv(),jr(n,t),!pa&&!eu){if(t=fa,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];E_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ah=!0}fa=null;break;case 5:jr(n,t);break;case 4:r=pa,pa=!1,jr(n,t),pa&&(eu=!0),pa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Jd(t,!1):jr(n,t));break;case 30:r=pa,c=bv(),pa=!1,jr(n,t),pa&&(t.flags|=4);var f=t.memoizedProps,S=t.stateNode;n=wa(f,S),S=wa(a.memoizedProps,S);var D=Ra(f.default,f.update);D==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,hi=0,n=nh(t,a,n,S,D,f,!0),hi!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Kr(t,t.memoizedProps.onUpdate),fa=c):c!==null&&(c.push.apply(c,fa),fa=c),pa=(t.flags&32)!==0?!0:r;break;default:jr(n,t)}}function ma(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Rv(t,n.alternate,n),n=n.sibling}function ps(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:hs(4,a,a.return),ps(a,r);break;case 1:qn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&_v(a,a.return,c),ps(a,r);break;case 27:(r&2)!==0&&z_(a.stateNode,a.type,a.memoizedProps);case 5:qn(a,a.return),a.tag!==5&&a.tag!==27||xl(a),ps(a,r);break;case 6:xl(a);break;case 26:qn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Qt||c.parentNode.removeChild(c),ps(a,r);break;case 22:a.memoizedState===null&&ps(a,r);break;case 30:qn(a,a.return),ps(a,r);break;case 7:qn(a,a.return);default:ps(a,r)}t=t.sibling}}function $i(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,S=f.flags,D=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:$i(c,f,a),_l(4,f);break;case 1:if($i(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(pe){tn(r,r.return,pe)}if(r=f,c=r.updateQueue,c!==null){var V=r.stateNode;try{var re=c.shared.hiddenCallbacks;if(re!==null)for(c.shared.hiddenCallbacks=null,c=0;c<re.length;c++)sg(re[c],V)}catch(pe){tn(r,r.return,pe)}}D&&S&64&&vv(f),ua(f,f.return);break;case 27:(a&2)!==0&&yv(f);case 5:f.tag!==5&&f.tag!==27||xv(f),$i(c,f,a),D&&r===null&&S&4&&Yd(f),ua(f,f.return);break;case 6:xv(f);break;case 26:V=f.stateNode,f.memoizedState!==null||V===null||In||jh(Rl(V.ownerDocument),f.type,V),$i(c,f,a),D&&r===null&&S&4&&Yd(f),ua(f,f.return);break;case 12:$i(c,f,a);break;case 31:$i(c,f,a),D&&S&4&&Uv(c,f);break;case 13:$i(c,f,a),D&&S&4&&Ov(c,f);break;case 22:f.memoizedState===null&&$i(c,f,a),ua(f,f.return);break;case 30:$i(c,f,a),ua(f,f.return);break;case 7:ua(f,f.return);default:$i(c,f,a)}n=n.sibling}}function oh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&sl(a))}function lh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&sl(t))}function ki(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Bv(t,n,a,r),n=n.sibling;else c&&Av(n)}function Bv(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&$c(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:ki(t,n,a,r),f&2048&&_l(9,n);break;case 1:ki(t,n,a,r);break;case 3:ki(t,n,a,r),c&&ah&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&sl(f)));break;case 12:if(f&2048){ki(t,n,a,r),f=n.stateNode;try{var S=n.memoizedProps,D=S.id,V=S.onPostCommit;typeof V=="function"&&V(D,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(re){tn(n,n.return,re)}}else ki(t,n,a,r);break;case 31:ki(t,n,a,r);break;case 13:ki(t,n,a,r);break;case 23:break;case 22:S=n.stateNode,D=n.alternate,n.memoizedState!==null?(c&&D!==null&&D.memoizedState===null&&$c(D),S._visibility&2?ki(t,n,a,r):yl(t,n)):(c&&D!==null&&D.memoizedState!==null&&$c(n),S._visibility&2?ki(t,n,a,r):(S._visibility|=2,Xr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&oh(D,n);break;case 24:ki(t,n,a,r),f&2048&&lh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(da(f.child,!0),da(n.child,!0))),ki(t,n,a,r);break;default:ki(t,n,a,r)}}function Xr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,S=n,D=a,V=r,re=S.flags;switch(S.tag){case 0:case 11:case 15:Xr(f,S,D,V,c),_l(8,S);break;case 23:break;case 22:var pe=S.stateNode;S.memoizedState!==null?pe._visibility&2?Xr(f,S,D,V,c):yl(f,S):(pe._visibility|=2,Xr(f,S,D,V,c)),c&&re&2048&&oh(S.alternate,S);break;case 24:Xr(f,S,D,V,c),c&&re&2048&&lh(S.alternate,S);break;default:Xr(f,S,D,V,c)}n=n.sibling}}function yl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:yl(a,r),c&2048&&oh(r.alternate,r);break;case 24:yl(a,r),c&2048&&lh(r.alternate,r);break;default:yl(a,r)}n=n.sibling}}var ir=8192;function ar(t,n,a){if(t.subtreeFlags&ir)for(t=t.child;t!==null;)Fv(t,n,a),t=t.sibling}function Fv(t,n,a){switch(t.tag){case 26:ar(t,n,a),t.flags&ir&&(t.memoizedState!==null?HM(a,Ji,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&W_(a,t)));break;case 5:ar(t,n,a),t.flags&ir&&(t=t.stateNode,(n&335544128)===n&&W_(a,t));break;case 3:case 4:var r=Ji;Ji=Rl(t.stateNode.containerInfo),ar(t,n,a),Ji=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=ir,ir=16777216,ar(t,n,a),ir=r):ar(t,n,a));break;case 30:if((t.flags&ir)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,Ti===null&&(Ti=new Map),Ti.set(r,c)}ar(t,n,a);break;default:ar(t,n,a)}}function Hv(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ml(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Bn=r,kv(r,t)}Hv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gv(t),t=t.sibling}function Gv(t){switch(t.tag){case 0:case 11:case 15:Ml(t),t.flags&2048&&hs(9,t,t.return);break;case 3:Ml(t);break;case 12:Ml(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,iu(t)):Ml(t);break;default:Ml(t)}}function iu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Bn=r,kv(r,t)}Hv(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:hs(8,n,n.return),iu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,iu(n));break;default:iu(n)}t=t.sibling}}function kv(t,n){for(;Bn!==null;){var a=Bn;switch(a.tag){case 0:case 11:case 15:hs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:sl(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Bn=r;else e:for(a=t;Bn!==null;){r=Bn;var c=r.sibling,f=r.return;if(Dv(r),r===a){Bn=null;break e}if(c!==null){c.return=f,Bn=c;break e}Bn=f}}}var Py={getCacheForType:function(t){var n=jn(Tn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return jn(Tn).controller.signal}},zy=typeof WeakMap=="function"?WeakMap:Map,Zt=0,ln=null,zt=null,Ft=0,en=0,Ai=null,ms=!1,Wr=!1,ch=!1,Ba=0,yn=0,gs=0,sr=0,au=0,Ci=0,qr=0,bl=null,mi=null,uh=!1,su=0,Vv=0,ru=1/0,ou=null,vs=null,vn=0,ea=null,rr=null,ga=0,fh=0,dh=null,jv=null,Yr=null,Zr=null,Qr=null,El=0,lu=null;function wi(){return(Zt&2)!==0&&Ft!==0?Ft&-Ft:ae.T!==null?Mh():qo()}function Xv(){if(Ci===0)if((Ft&536870912)===0||Ot){var t=kn;kn<<=1,(kn&3932160)===0&&(kn=262144),Ci=t}else Ci=536870912;return t=Xn.current,t!==null&&(t.flags|=32),Ci}function Kr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=T_(wa(t.memoizedProps,a))),Zr===null&&(Zr=[]),Zr.push(n.bind(null,r))}}function gi(t,n,a){(t===ln&&(en===2||en===9)||t.cancelPendingCommit!==null)&&(Jr(t,0),_s(t,Ft,Ci,!1)),Ja(t,a),((Zt&2)===0||t!==ln)&&(t===ln&&((Zt&2)===0&&(sr|=a),yn===4&&_s(t,Ft,Ci,!1)),va(t))}function Wv(t,n,a){if((Zt&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ka(t,n),c=r?Fy(t,n):ph(t,n,!0),f=r;do{if(c===0){Wr&&!r&&_s(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Iy(a)){c=ph(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var D=t;c=bl;var V=D.current.memoizedState.isDehydrated;if(V&&(Jr(D,S).flags|=256),S=ph(D,S,!1),S!==2&&S!==6){if(ch&&!V){D.errorRecoveryDisabledLanes|=f,sr|=f,c=4;break e}f=mi,mi=c,f!==null&&(mi===null?mi=f:mi.push.apply(mi,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){Jr(t,0),_s(t,n,0,!0);break}e:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:_s(r,n,Ci,!ms);break e;case 2:mi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=su+300-fe(),10<c)){if(_s(r,n,Ci,!ms),xr(r,0,!0)!==0)break e;ga=n,r.timeoutHandle=Uh(qv.bind(null,r,a,mi,ou,uh,n,Ci,sr,qr,ms,f,"Throttled",-0,0),c);break e}qv(r,a,mi,ou,uh,n,Ci,sr,qr,ms,f,null,-0,0)}}break}while(!0);va(t)}function qv(t,n,a,r,c,f,S,D,V,re,pe,Ce,te,he){t.timeoutHandle=-1;var Qe=n.subtreeFlags,lt=(f&335544064)===f;if(Ce=null,(lt||Qe&8192||(Qe&16785408)===16785408)&&(Ce={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:oa},Ti=null,Fv(n,f,Ce),lt&&(Qe=Ce,lt=t.containerInfo,lt=(lt.nodeType===9?lt:lt.ownerDocument).__reactViewTransition,lt!=null&&(Qe.count++,Qe.waitingForViewTransition=!0,Qe=Ll.bind(Qe),lt.finished.then(Qe,Qe))),Qe=(f&62914560)===f?su-fe():(f&4194048)===f?Vv-fe():0,Qe=GM(Ce,Qe),Qe!==null)){ga=f,t.cancelPendingCommit=Qe(t_.bind(null,t,n,f,a,r,c,S,D,V,re,pe,Ce,null,te,he)),_s(t,f,S,!re);return}t_(t,n,f,a,r,c,S,D,V,re,pe,Ce)}function Iy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!bi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function _s(t,n,a,r){n=Vo(t,n),n&=~au,n&=~sr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Fe(c),S=1<<f;r[f]=-1,c&=~S}a!==0&&jo(t,a,n)}function cu(){return(Zt&6)===0?(Tl(0),!1):!0}function hh(){if(zt!==null){if(en===0)var t=zt.return;else t=zt,La=qs=null,yd(t),Br=null,ll=0,t=zt;for(;t!==null;)gv(t.alternate,t),t=t.return;zt=null}}function Jr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,oM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ga=0,hh(),ln=t,zt=a=Na(t.current,null),Ft=n,en=0,Ai=null,ms=!1,Wr=Ka(t,n),ch=!1,qr=Ci=au=sr=gs=yn=0,mi=bl=null,uh=!1,Ba=Vo(t,n),vc(),a}function Yv(t,n){Ct=null,ae.H=kc,n===Ir||n===wc?(n=tg(),en=3):n===ld?(n=tg(),en=4):en=n===zd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ai=n,zt===null&&(yn=1,Vc(t,Bi(n,t.current)))}function Zv(){var t=Xn.current;return t===null?!0:(Ft&4194048)===Ft?Kn===null:(Ft&62914560)===Ft||(Ft&536870912)!==0?t===Kn:!1}function Qv(){var t=ae.H;return ae.H=kc,t===null?kc:t}function Kv(){var t=ae.A;return ae.A=Py,t}function uu(){yn=4,ms||(Ft&4194048)!==Ft&&Xn.current!==null||(Wr=!0),(gs&134217727)===0&&(sr&134217727)===0||ln===null||_s(ln,Ft,Ci,!1)}function ph(t,n,a){var r=Zt;Zt|=2;var c=Qv(),f=Kv();(ln!==t||Ft!==n)&&(ou=null,Jr(t,n)),n=!1;var S=yn;e:do try{if(en!==0&&zt!==null){var D=zt,V=Ai;switch(en){case 8:hh(),S=6;break e;case 3:case 2:case 9:case 6:Xn.current===null&&(n=!0);var re=en;if(en=0,Ai=null,$r(t,D,V,re),a&&Wr){S=0;break e}break;default:re=en,en=0,Ai=null,$r(t,D,V,re)}}By(),S=yn;break}catch(pe){Yv(t,pe)}while(!0);return n&&t.shellSuspendCounter++,La=qs=null,Zt=r,ae.H=c,ae.A=f,zt===null&&(ln=null,Ft=0,vc()),S}function By(){for(;zt!==null;)Jv(zt)}function Fy(t,n){var a=Zt;Zt|=2;var r=Qv(),c=Kv();ln!==t||Ft!==n?(ou=null,ru=fe()+500,Jr(t,n)):Wr=Ka(t,n);e:do try{if(en!==0&&zt!==null){n=zt;var f=Ai;t:switch(en){case 1:en=0,Ai=null,$r(t,n,f,1);break;case 2:case 9:if($0(f)){en=0,Ai=null,$v(n);break}n=function(){en!==2&&en!==9||ln!==t||(en=7),va(t)},f.then(n,n);break e;case 3:en=7;break e;case 4:en=5;break e;case 7:$0(f)?(en=0,Ai=null,$v(n)):(en=0,Ai=null,$r(t,n,f,7));break;case 5:var S=null;switch(zt.tag){case 26:S=zt.memoizedState;case 5:case 27:var D=zt;if(S?j_(S):D.stateNode.complete){en=0,Ai=null;var V=D.sibling;if(V!==null)zt=V;else{var re=D.return;re!==null?(zt=re,fu(re)):zt=null}break t}}en=0,Ai=null,$r(t,n,f,5);break;case 6:en=0,Ai=null,$r(t,n,f,6);break;case 8:hh(),yn=6;break e;default:throw Error(s(462))}}Hy();break}catch(pe){Yv(t,pe)}while(!0);return La=qs=null,ae.H=r,ae.A=c,Zt=a,zt!==null?0:(ln=null,Ft=0,vc(),yn)}function Hy(){for(;zt!==null&&!Oe();)Jv(zt)}function Jv(t){var n=pv(t.alternate,t,Ba);t.memoizedProps=t.pendingProps,n===null?fu(t):zt=n}function $v(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=ov(a,n,n.pendingProps,n.type,void 0,Ft);break;case 11:n=ov(a,n,n.pendingProps,n.type.render,n.ref,Ft);break;case 5:yd(n);var r=n;r===zn&&(Ot?(bc(r),r.tag===5&&r.stateNode!=null&&(un=r.stateNode)):(bc(r),Ot=!0));default:gv(a,n),n=zt=k0(n,Ba),n=pv(a,n,Ba)}t.memoizedProps=t.pendingProps,n===null?fu(t):zt=n}function $r(t,n,a,r){La=qs=null,yd(n),Br=null,ll=0;var c=n.return;try{if(Cy(t,c,n,a,Ft)){yn=1,Vc(t,Bi(a,t.current)),zt=null;return}}catch(f){if(c!==null)throw zt=c,f;yn=1,Vc(t,Bi(a,t.current)),zt=null;return}n.flags&32768?(Ot||r===1?t=!0:Wr||(Ft&536870912)!==0?t=!1:(ms=t=!0,(r===2||r===9||r===3||r===6)&&(r=Xn.current,r!==null&&r.tag===13&&(r.flags|=16384))),e_(n,t)):fu(n)}function fu(t){var n=t;do{if((n.flags&32768)!==0){e_(n,ms);return}t=n.return;var a=Dy(n.alternate,n,Ba);if(a!==null){zt=a;return}if(n=n.sibling,n!==null){zt=n;return}zt=n=t}while(n!==null);yn===0&&(yn=5)}function e_(t,n){do{var a=Ly(t.alternate,t);if(a!==null){a.flags&=32767,zt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){zt=t;return}zt=t=a}while(t!==null);yn=6,zt=null}function t_(t,n,a,r,c,f,S,D,V,re,pe,Ce){t.cancelPendingCommit=null;do du();while(vn!==0);if((Zt&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ln&&(zt=ln=null,Ft=0),rr=n,ea=t,ga=a,dh=c,jv=r,Gy(t,n,a,S,D,V,Ce)}}function Gy(t,n,a,r,c,f,S){var D=n.lanes|n.childLanes;if(fh=D,D|=Zf,Mr(t,a,D,r,c,f),Zr=null,(a&335544064)===a?(Qr=my(t),r=10262):(Qr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,qy(be,function(){return _h(),null})):(t.callbackNode=null,t.callbackPriority=0),Kc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=ae.T,ae.T=null,c=Ne.p,Ne.p=2,f=Zt,Zt|=4;try{Uy(t,n,a)}finally{Zt=f,Ne.p=c,ae.T=r}}vn=1,Kc?Yr=hM(S,t.containerInfo,Qr,mh,gh,Vy,vh,_h,ky):(mh(),gh(),vh())}function ky(t){if(vn!==0){var n=ea.onRecoverableError;n(t,{componentStack:null})}}function Vy(){vn===3&&(vn=0,Iv(rr,ea),vn=4)}function mh(){if(vn===1){vn=0;var t=ea,n=rr,a=ga,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=ae.T,ae.T=null;var c=Ne.p;Ne.p=2;var f=Zt;Zt|=4;try{Sl=eu=!1,Pv(n,t,a),a=Nh;var S=L0(t.containerInfo),D=a.focusedElem,V=a.selectionRange;if(S!==D&&D&&D.ownerDocument&&D0(D.ownerDocument.documentElement,D)){if(V!==null&&jf(D)){var re=V.start,pe=V.end;if(pe===void 0&&(pe=re),"selectionStart"in D)D.selectionStart=re,D.selectionEnd=Math.min(pe,D.value.length);else{var Ce=D.ownerDocument||document,te=Ce&&Ce.defaultView||window;if(te.getSelection){var he=te.getSelection(),Qe=D.textContent.length,lt=Math.min(V.start,Qe),wt=V.end===void 0?lt:Math.min(V.end,Qe);!he.extend&&lt>wt&&(S=wt,wt=lt,lt=S);var se=N0(D,lt),Q=N0(D,wt);if(se&&Q&&(he.rangeCount!==1||he.anchorNode!==se.node||he.anchorOffset!==se.offset||he.focusNode!==Q.node||he.focusOffset!==Q.offset)){var ce=Ce.createRange();ce.setStart(se.node,se.offset),he.removeAllRanges(),lt>wt?(he.addRange(ce),he.extend(Q.node,Q.offset)):(ce.setEnd(Q.node,Q.offset),he.addRange(ce))}}}}for(Ce=[],he=D;he=he.parentNode;)he.nodeType===1&&Ce.push({element:he,left:he.scrollLeft,top:he.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<Ce.length;D++){var Ae=Ce[D];Ae.element.scrollLeft=Ae.left,Ae.element.scrollTop=Ae.top}}oo=!!Rh,Nh=Rh=null}finally{Zt=f,Ne.p=c,ae.T=r}}t.current=n,vn=2}}function gh(){if(vn===2){vn=0;var t=ea,n=rr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ae.T,ae.T=null;var r=Ne.p;Ne.p=2;var c=Zt;Zt|=4;try{Rv(t,n.alternate,n)}finally{Zt=c,Ne.p=r,ae.T=a}}vn=3}}function vh(){if(vn===4||vn===3){vn=0;var t=Yr;Yr=null,Ie();var n=ea,a=rr,r=ga,c=jv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?vn=5:(vn=0,rr=ea=null,n_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(vs=null),br(r),a=a.stateNode,ze&&typeof ze.onCommitFiberRoot=="function")try{ze.onCommitFiberRoot(it,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=ae.T,f=Ne.p,Ne.p=2,ae.T=null;try{for(var S=n.onRecoverableError,D=0;D<c.length;D++){var V=c[D];S(V.value,{componentStack:V.stack})}}finally{ae.T=a,Ne.p=f}}if(c=Zr,S=Qr,Qr=null,c!==null&&(Zr=null,S===null&&(S=[]),t!==null))for(V=0;V<c.length;V++)a=(0,c[V])(S),a!==void 0&&t.finished.finally(a);(ga&3)!==0&&du(),va(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===lu?El++:(El=0,lu=n):(El=0,lu=null),Tl(0)}}function n_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,sl(n)))}function du(){return Yr!==null&&(Yr.skipTransition(),Yr=null),mh(),gh(),vh(),_h()}function _h(){if(vn!==5)return!1;var t=ea,n=fh;fh=0;var a=br(ga),r=ae.T,c=Ne.p;try{Ne.p=32>a?32:a,ae.T=null,a=dh,dh=null;var f=ea,S=ga;if(vn=0,rr=ea=null,ga=0,(Zt&6)!==0)throw Error(s(331));var D=Zt;if(Zt|=4,Gv(f.current),Bv(f,f.current,S,a),Zt=D,Tl(0,!1),ze&&typeof ze.onPostCommitFiberRoot=="function")try{ze.onPostCommitFiberRoot(it,f)}catch{}return!0}finally{Ne.p=c,ae.T=r,n_(t,n)}}function i_(t,n,a){n=Bi(a,n),n=Pd(t.stateNode,n,2),t=cs(t,n,2),t!==null&&(Ja(t,2),va(t))}function tn(t,n,a){if(t.tag===3)i_(t,t,a);else for(;n!==null;){if(n.tag===3){i_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(vs===null||!vs.has(r))){t=Bi(a,t),a=$g(2),r=cs(n,a,2),r!==null&&(ev(a,r,n,t),Ja(r,2),va(r));break}}n=n.return}}function xh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new zy;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(ch=!0,c.add(a),t=jy.bind(null,t,n,a),n.then(t,t))}function jy(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ln===t&&(Ft&a)===a&&((yn===4||yn===3&&(Ft&62914560)===Ft&&300>fe()-su)&&(Zt&2)===0?Jr(t,0):au|=a,qr===Ft&&(qr=0)),va(t)}function a_(t,n){n===0&&(n=Sr()),t=js(t,n),t!==null&&(Ja(t,n),va(t))}function Xy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),a_(t,a)}function Wy(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),a_(t,a)}function qy(t,n){return Le(t,n)}var eo=null,to=null,Sh=!1,hu=!1,yh=!1,xs=0;function va(t){t!==to&&t.next===null&&(to===null?eo=to=t:to=to.next=t),hu=!0,Sh||(Sh=!0,Zy())}function Tl(t,n){if(!yh&&hu){yh=!0;do for(var a=!1,r=eo;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var S=r.suspendedLanes,D=r.pingedLanes;f=(1<<31-Fe(42|t)+1)-1,f&=c&~(S&~D),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,l_(r,f))}else f=Ft,f=xr(r,r===ln?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ka(r,f)||(a=!0,l_(r,f));r=r.next}while(a);yh=!1}}function Yy(){s_()}function s_(){hu=Sh=!1;var t=0;xs!==0&&rM()&&(t=xs);for(var n=fe(),a=null,r=eo;r!==null;){var c=r.next,f=r_(r,n);f===0?(r.next=null,a===null?eo=c:a.next=c,c===null&&(to=a)):(a=r,(t!==0||(f&3)!==0)&&(hu=!0)),r=c}vn!==0&&vn!==5||Tl(t),xs!==0&&(xs=0)}function r_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var S=31-Fe(f),D=1<<S,V=c[S];V===-1?((D&a)===0||(D&r)!==0)&&(c[S]=Ta(D,n)):V<=n&&(t.expiredLanes|=D),f&=~D}if(n=ln,a=Ft,a=xr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(en===2||en===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ge(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ka(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ge(r),br(a)){case 2:case 8:a=W;break;case 32:a=be;break;case 268435456:a=Ve;break;default:a=be}return r=o_.bind(null,t),a=Le(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ge(r),t.callbackPriority=2,t.callbackNode=null,2}function o_(t,n){if(vn!==0&&vn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(du()&&t.callbackNode!==a)return null;var r=Ft;return r=xr(t,t===ln?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Wv(t,r,n),r_(t,fe()),t.callbackNode!=null&&t.callbackNode===a?o_.bind(null,t):null)}function l_(t,n){if(du())return null;Wv(t,n,!0)}function Zy(){lM(function(){(Zt&6)!==0?Le(Be,Yy):s_()})}function Mh(){if(xs===0){var t=Qs;t===0&&(t=Jt,Jt<<=1,(Jt&261888)===0&&(Jt=256)),xs=t}return xs}function c_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:cc(t)}function Qy(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=c_((c[Vn]||null).action),S=r.submitter;S&&(n=(n=S[Vn]||null)?c_(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var D=new hc("action","action",null,r,c);t.push({event:D,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(xs!==0){var V=new FormData(c,S);Nd(a,{pending:!0,data:V,method:c.method,action:f},null,V)}}else typeof f=="function"&&(D.preventDefault(),V=new FormData(c,S),Nd(a,{pending:!0,data:V,method:c.method,action:f},f,V))},currentTarget:c}]})}}for(var bh=0;bh<Yf.length;bh++){var Eh=Yf[bh],Ky=Eh.toLowerCase(),Jy=Eh[0].toUpperCase()+Eh.slice(1);Qi(Ky,"on"+Jy)}Qi(P0,"onAnimationEnd"),Qi(z0,"onAnimationIteration"),Qi(I0,"onAnimationStart"),Qi("dblclick","onDoubleClick"),Qi("focusin","onFocus"),Qi("focusout","onBlur"),Qi(oy,"onTransitionRun"),Qi(ly,"onTransitionStart"),Qi(cy,"onTransitionCancel"),Qi(B0,"onTransitionEnd"),gn("onMouseEnter",["mouseout","mouseover"]),gn("onMouseLeave",["mouseout","mouseover"]),gn("onPointerEnter",["pointerout","pointerover"]),gn("onPointerLeave",["pointerout","pointerover"]),jt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),jt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),jt("onBeforeInput",["compositionend","keypress","textInput","paste"]),jt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),jt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),jt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Al="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$y=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Al));function u_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var D=r[S],V=D.instance,re=D.currentTarget;if(D=D.listener,V!==f&&c.isPropagationStopped())break e;f=D,c.currentTarget=re;try{f(c)}catch(pe){gc(pe)}c.currentTarget=null,f=V}else for(S=0;S<r.length;S++){if(D=r[S],V=D.instance,re=D.currentTarget,D=D.listener,V!==f&&c.isPropagationStopped())break e;f=D,c.currentTarget=re;try{f(c)}catch(pe){gc(pe)}c.currentTarget=null,f=V}}}}function It(t,n){var a=n[Z];a===void 0&&(a=n[Z]=new Set);var r=t+"__bubble";a.has(r)||(f_(n,t,2,!1),a.add(r))}function Th(t,n,a){var r=0;n&&(r|=4),f_(a,t,r,n)}var pu="_reactListening"+Math.random().toString(36).slice(2);function Ah(t){if(!t[pu]){t[pu]=!0,mn.forEach(function(a){a!=="selectionchange"&&($y.has(a)||Th(a,!1,t),Th(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[pu]||(n[pu]=!0,Th("selectionchange",!1,n))}}function f_(t,n,a,r){switch(ex(n)){case 2:var c=XM;break;case 8:c=WM;break;default:c=Wh}a=c.bind(null,n,a,t),c=void 0,!Of||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Ch(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var D=r.stateNode.containerInfo;if(D===c)break;if(S===4)for(S=r.return;S!==null;){var V=S.tag;if((V===3||V===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;D!==null;){if(S=Ze(D),S===null)return;if(V=S.tag,V===5||V===6||V===26||V===27){r=f=S;continue e}D=D.parentNode}}r=r.return}f0(function(){var re=f,pe=Lf(a),Ce=[];e:{var te=F0.get(t);if(te!==void 0){var he=hc,Qe=t;switch(t){case"keypress":if(fc(a)===0)break e;case"keydown":case"keyup":he=I1;break;case"focusin":Qe="focus",he=Bf;break;case"focusout":Qe="blur",he=Bf;break;case"beforeblur":case"afterblur":he=Bf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":he=p0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":he=T1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":he=k1;break;case P0:case z0:case I0:he=w1;break;case B0:he=j1;break;case"scroll":case"scrollend":he=b1;break;case"wheel":he=W1;break;case"copy":case"cut":case"paste":he=N1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":he=g0;break;case"submit":he=H1;break;case"toggle":case"beforetoggle":he=Y1}var lt=(n&4)!==0,wt=!lt&&(t==="scroll"||t==="scrollend"),se=lt?te!==null?te+"Capture":null:te;lt=[];for(var Q=re,ce;Q!==null;){var Ae=Q;if(ce=Ae.stateNode,Ae=Ae.tag,Ae!==5&&Ae!==26&&Ae!==27||ce===null||se===null||(Ae=Yo(Q,se),Ae!=null&&lt.push(Cl(Q,Ae,ce))),wt)break;Q=Q.return}0<lt.length&&(te=new he(te,Qe,null,a,pe),Ce.push({event:te,listeners:lt}))}}if((n&7)===0){e:{if(he=t==="mouseover"||t==="pointerover",te=t==="mouseout"||t==="pointerout",he&&a!==Df&&(Qe=a.relatedTarget||a.fromElement)&&(Ze(Qe)||Qe[L]))break e;(te||he)&&(Qe=pe.window===pe?pe:(he=pe.ownerDocument)?he.defaultView||he.parentWindow:window,te?(he=a.relatedTarget||a.toElement,te=re,he=he?Ze(he):null,he!==null&&(wt=u(he),lt=he.tag,he!==wt||lt!==5&&lt!==27&&lt!==6)&&(he=null)):(te=null,he=re),te!==he&&(lt=p0,Ae="onMouseLeave",se="onMouseEnter",Q="mouse",(t==="pointerout"||t==="pointerover")&&(lt=g0,Ae="onPointerLeave",se="onPointerEnter",Q="pointer"),wt=te==null?Qe:_t(te),ce=he==null?Qe:_t(he),Qe=new lt(Ae,Q+"leave",te,a,pe),Qe.target=wt,Qe.relatedTarget=ce,Ae=null,Ze(pe)===re&&(lt=new lt(se,Q+"enter",he,a,pe),lt.target=ce,lt.relatedTarget=wt,Ae=lt),wt=Ae,lt=te&&he?N(te,he,eM):null,te!==null&&d_(Ce,Qe,te,lt,!1),he!==null&&wt!==null&&d_(Ce,wt,he,lt,!0)))}e:{if(te=re?_t(re):window,he=te.nodeName&&te.nodeName.toLowerCase(),he==="select"||he==="input"&&te.type==="file")var at=E0;else if(M0(te))if(T0)at=ay;else{at=ny;var Ht=ty}else he=te.nodeName,!he||he.toLowerCase()!=="input"||te.type!=="checkbox"&&te.type!=="radio"?re&&Nf(re.elementType)&&(at=E0):at=iy;if(at&&(at=at(t,re))){b0(Ce,at,a,pe);break e}Ht&&Ht(t,te,re)}switch(Ht=re?_t(re):window,t){case"focusin":(M0(Ht)||Ht.contentEditable==="true")&&(Rr=Ht,Xf=re,nl=null);break;case"focusout":nl=Xf=Rr=null;break;case"mousedown":Wf=!0;break;case"contextmenu":case"mouseup":case"dragend":Wf=!1,U0(Ce,a,pe);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":U0(Ce,a,pe)}var pt;if(Hf)e:{switch(t){case"compositionstart":var xt="onCompositionStart";break e;case"compositionend":xt="onCompositionEnd";break e;case"compositionupdate":xt="onCompositionUpdate";break e}xt=void 0}else wr?S0(t,a)&&(xt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(xt="onCompositionStart");xt&&(v0&&a.locale!=="ko"&&(wr||xt!=="onCompositionStart"?xt==="onCompositionEnd"&&wr&&(pt=d0()):(es=pe,Pf="value"in es?es.value:es.textContent,wr=!0)),Ht=mu(re,xt),0<Ht.length&&(xt=new m0(xt,t,null,a,pe),Ce.push({event:xt,listeners:Ht}),pt?xt.data=pt:(pt=y0(a),pt!==null&&(xt.data=pt)))),(pt=Q1?K1(t,a):J1(t,a))&&(xt=mu(re,"onBeforeInput"),0<xt.length&&(Ht=new m0("onBeforeInput","beforeinput",null,a,pe),Ce.push({event:Ht,listeners:xt}),Ht.data=pt)),Qy(Ce,t,re,a,pe)}u_(Ce,n)})}function Cl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function mu(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Yo(t,a),c!=null&&r.unshift(Cl(t,c,f)),c=Yo(t,n),c!=null&&r.push(Cl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function eM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function d_(t,n,a,r,c){for(var f=n._reactName,S=[];a!==null&&a!==r;){var D=a,V=D.alternate,re=D.stateNode;if(D=D.tag,V!==null&&V===r)break;D!==5&&D!==26&&D!==27||re===null||(V=re,c?(re=Yo(a,f),re!=null&&S.unshift(Cl(a,re,V))):c||(re=Yo(a,f),re!=null&&S.push(Cl(a,re,V)))),a=a.return}S.length!==0&&t.push({event:n,listeners:S})}var tM=/\r\n?/g,nM=/\u0000|\uFFFD/g;function h_(t){return(typeof t=="string"?t:""+t).replace(tM,`
`).replace(nM,"")}function p_(t,n){return n=h_(n),h_(t)===n}function nn(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Tr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Tr(t,""+r);else return;break;case"className":Oi(t,"class",r);break;case"tabIndex":Oi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Oi(t,a,r);break;case"style":c0(t,r,f);return;case"data":if(n!=="object"){Oi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=cc(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&nn(t,n,"name",c.name,c,null),nn(t,n,"formEncType",c.formEncType,c,null),nn(t,n,"formMethod",c.formMethod,c,null),nn(t,n,"formTarget",c.formTarget,c,null)):(nn(t,n,"encType",c.encType,c,null),nn(t,n,"method",c.method,c,null),nn(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=cc(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=oa);return;case"onScroll":r!=null&&It("scroll",t);return;case"onScrollEnd":r!=null&&It("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=cc(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":It("beforetoggle",t),It("toggle",t),Mi(t,"popover",r);break;case"xlinkActuate":Tt(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Tt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Tt(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Tt(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Tt(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Tt(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Tt(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Tt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Tt(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Mi(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=y1.get(a)||a,Mi(t,a,r);else return}St=!0}function wh(t,n,a,r,c,f){switch(a){case"style":c0(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")Tr(t,r);else if(typeof r=="number"||typeof r=="bigint")Tr(t,""+r);else return;break;case"onScroll":r!=null&&It("scroll",t);return;case"onScrollEnd":r!=null&&It("scrollend",t);return;case"onClick":r!=null&&(t.onclick=oa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!$t.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Vn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break e}St=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Mi(t,a,r)}return}St=!0}function Yn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":It("error",t),It("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,f,S,a,null)}}c&&nn(t,n,"srcSet",a.srcSet,a,null),r&&nn(t,n,"src",a.src,a,null);return;case"input":It("invalid",t);var D=f=S=c=null,V=null,re=null;for(r in a)if(a.hasOwnProperty(r)){var pe=a[r];if(pe!=null)switch(r){case"name":c=pe;break;case"type":S=pe;break;case"checked":V=pe;break;case"defaultChecked":re=pe;break;case"value":f=pe;break;case"defaultValue":D=pe;break;case"children":case"dangerouslySetInnerHTML":if(pe!=null)throw Error(s(137,n));break;default:nn(t,n,r,pe,a,null)}}s0(t,f,D,V,re,S,c,!1);return;case"select":It("invalid",t),r=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(D=a[c],D!=null))switch(c){case"value":f=D;break;case"defaultValue":S=D;break;case"multiple":r=D;default:nn(t,n,c,D,a,null)}n=f,a=S,t.multiple=!!r,n!=null?Er(t,!!r,n,!1):a!=null&&Er(t,!!r,a,!0);return;case"textarea":It("invalid",t),f=c=r=null;for(S in a)if(a.hasOwnProperty(S)&&(D=a[S],D!=null))switch(S){case"value":r=D;break;case"defaultValue":c=D;break;case"children":f=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(91));break;default:nn(t,n,S,D,a,null)}o0(t,r,c,f);return;case"option":for(V in a)if(a.hasOwnProperty(V)&&(r=a[V],r!=null))switch(V){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:nn(t,n,V,r,a,null)}return;case"dialog":It("beforetoggle",t),It("toggle",t),It("cancel",t),It("close",t);break;case"iframe":case"object":It("load",t);break;case"video":case"audio":for(r=0;r<Al.length;r++)It(Al[r],t);break;case"image":It("error",t),It("load",t);break;case"details":It("toggle",t);break;case"embed":case"source":case"link":It("error",t),It("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(re in a)if(a.hasOwnProperty(re)&&(r=a[re],r!=null))switch(re){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,re,r,a,null)}return;default:if(Nf(n)){for(pe in a)a.hasOwnProperty(pe)&&(r=a[pe],r!==void 0&&wh(t,n,pe,r,a,void 0));return}}for(D in a)a.hasOwnProperty(D)&&(r=a[D],r!=null&&nn(t,n,D,r,a,null))}var iM={};function aM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,D=null,V=null,re=null,pe=null;for(he in a){var Ce=a[he];if(a.hasOwnProperty(he)&&Ce!=null)switch(he){case"checked":break;case"value":break;case"defaultValue":V=Ce;default:r.hasOwnProperty(he)||nn(t,n,he,null,r,Ce)}}for(var te in r){var he=r[te];if(Ce=a[te],r.hasOwnProperty(te)&&(he!=null||Ce!=null))switch(te){case"type":he!==Ce&&(St=!0),f=he;break;case"name":he!==Ce&&(St=!0),c=he;break;case"checked":he!==Ce&&(St=!0),re=he;break;case"defaultChecked":he!==Ce&&(St=!0),pe=he;break;case"value":he!==Ce&&(St=!0),S=he;break;case"defaultValue":he!==Ce&&(St=!0),D=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(s(137,n));break;default:he!==Ce&&nn(t,n,te,he,r,Ce)}}wf(t,S,D,V,re,pe,f,c);return;case"select":he=S=D=te=null;for(f in a)if(V=a[f],a.hasOwnProperty(f)&&V!=null)switch(f){case"value":break;case"multiple":he=V;default:r.hasOwnProperty(f)||nn(t,n,f,null,r,V)}for(c in r)if(f=r[c],V=a[c],r.hasOwnProperty(c)&&(f!=null||V!=null))switch(c){case"value":f!==V&&(St=!0),te=f;break;case"defaultValue":f!==V&&(St=!0),D=f;break;case"multiple":f!==V&&(St=!0),S=f;default:f!==V&&nn(t,n,c,f,r,V)}n=D,a=S,r=he,te!=null?Er(t,!!a,te,!1):!!r!=!!a&&(n!=null?Er(t,!!a,n,!0):Er(t,!!a,a?[]:"",!1));return;case"textarea":he=te=null;for(D in a)if(c=a[D],a.hasOwnProperty(D)&&c!=null&&!r.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:nn(t,n,D,null,r,c)}for(S in r)if(c=r[S],f=a[S],r.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":c!==f&&(St=!0),te=c;break;case"defaultValue":c!==f&&(St=!0),he=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&nn(t,n,S,c,r,f)}r0(t,te,he);return;case"option":for(var Qe in a)if(te=a[Qe],a.hasOwnProperty(Qe)&&te!=null&&!r.hasOwnProperty(Qe))switch(Qe){case"selected":t.selected=!1;break;default:nn(t,n,Qe,null,r,te)}for(V in r)if(te=r[V],he=a[V],r.hasOwnProperty(V)&&te!==he&&(te!=null||he!=null))switch(V){case"selected":te!==he&&(St=!0),t.selected=te&&typeof te!="function"&&typeof te!="symbol";break;default:nn(t,n,V,te,r,he)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var lt in a)te=a[lt],a.hasOwnProperty(lt)&&te!=null&&!r.hasOwnProperty(lt)&&nn(t,n,lt,null,r,te);for(re in r)if(te=r[re],he=a[re],r.hasOwnProperty(re)&&te!==he&&(te!=null||he!=null))switch(re){case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(s(137,n));break;default:nn(t,n,re,te,r,he)}return;default:if(Nf(n)){for(var wt in a)te=a[wt],a.hasOwnProperty(wt)&&te!==void 0&&!r.hasOwnProperty(wt)&&wh(t,n,wt,void 0,r,te);for(pe in r)te=r[pe],he=a[pe],!r.hasOwnProperty(pe)||te===he||te===void 0&&he===void 0||wh(t,n,pe,te,r,he);return}}for(var se in a)te=a[se],a.hasOwnProperty(se)&&te!=null&&!r.hasOwnProperty(se)&&nn(t,n,se,null,r,te);for(Ce in r)te=r[Ce],he=a[Ce],!r.hasOwnProperty(Ce)||te===he||te==null&&he==null||nn(t,n,Ce,te,r,he)}function m_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function sM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,S=c.initiatorType,D=c.duration;if(f&&D&&m_(S)){for(S=0,D=c.responseEnd,r+=1;r<a.length;r++){var V=a[r],re=V.startTime;if(re>D)break;var pe=V.transferSize,Ce=V.initiatorType;pe&&m_(Ce)&&(V=V.responseEnd,S+=pe*(V<D?1:(D-re)/(V-re)))}if(--r,n+=8*(f+S)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Rh=null,Nh=null;function wl(t){return t.nodeType===9?t:t.ownerDocument}function g_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function v_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function __(t,n,a,r){return a=wl(a).createElement(t),a[Nn]=r,a[Vn]=n,Yn(a,t,n),Ye(a),a}function Dh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Lh=null;function rM(){var t=window.event;return t&&t.type==="popstate"?t===Lh?!1:(Lh=t,!0):(Lh=null,!1)}var Uh=typeof setTimeout=="function"?setTimeout:void 0,oM=typeof clearTimeout=="function"?clearTimeout:void 0,x_=typeof Promise=="function"?Promise:void 0,S_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Uh,lM=typeof queueMicrotask=="function"?queueMicrotask:typeof x_<"u"?function(t){return x_.resolve(null).then(t).catch(cM)}:Uh;function cM(t){setTimeout(function(){throw t})}function Ss(t){return t==="head"}function y_(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),lo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Gh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Gh(a);for(var f=a.firstChild;f;){var S=f.nextSibling,D=f.nodeName;f[Xe]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&Gh(t.ownerDocument.body);a=c}while(a);lo(n)}function M_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function b_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function E_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function uM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Oh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return uM(n,a,t)}function fM(t){return t.documentElement.clientHeight}function dM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function hM(t,n,a,r,c,f,S,D,V){var re=n.nodeType===9?n:n.ownerDocument;try{var pe=re.startViewTransition({update:function(){var te=re.defaultView,he=te.navigation&&te.navigation.transition,Qe=re.fonts.status;r();var lt=[];if(Qe==="loaded"&&(fM(re),re.fonts.status==="loading"&&lt.push(re.fonts.ready)),Qe=lt.length,t!==null)for(var wt=t.suspenseyImages,se=0,Q=0;Q<wt.length;Q++){var ce=wt[Q];if(!ce.complete){var Ae=ce.getBoundingClientRect();if(0<Ae.bottom&&0<Ae.right&&Ae.top<te.innerHeight&&Ae.left<te.innerWidth){if(se+=X_(ce),se>_u){lt.length=Qe;break}ce=new Promise(dM.bind(ce)),lt.push(ce)}}}if(0<lt.length)return te=Promise.race([Promise.all(lt),new Promise(function(at){return setTimeout(at,500)})]).then(c,c),(he?Promise.allSettled([he.finished,te]):te).then(f,f);if(c(),he)return he.finished.then(f,f);f()},types:a});re.__reactViewTransition=pe;var Ce=[];return pe.ready.then(function(){for(var te=re.documentElement.getAnimations({subtree:!0}),he=0;he<te.length;he++){var Qe=te[he],lt=Qe.effect,wt=lt.pseudoElement;if(wt!=null&&wt.startsWith("::view-transition")){Ce.push(Qe),Qe=lt.getKeyframes();for(var se=wt=void 0,Q=!0,ce=0;ce<Qe.length;ce++){var Ae=Qe[ce],at=Ae.width;if(wt===void 0)wt=at;else if(wt!==at){Q=!1;break}if(at=Ae.height,se===void 0)se=at;else if(se!==at){Q=!1;break}delete Ae.width,delete Ae.height,Ae.transform==="none"&&delete Ae.transform}Q&&wt!==void 0&&se!==void 0&&(lt.setKeyframes(Qe),Q=getComputedStyle(lt.target,lt.pseudoElement),Q.width!==wt||Q.height!==se)&&(Q=Qe[0],Q.width=wt,Q.height=se,Q=Qe[Qe.length-1],Q.width=wt,Q.height=se,lt.setKeyframes(Qe))}}S()},function(te){re.__reactViewTransition===pe&&(re.__reactViewTransition=null);try{if(typeof te=="object"&&te!==null)switch(te.name){case"InvalidStateError":(te.message==="View transition was skipped because document visibility state is hidden."||te.message==="Skipping view transition because document visibility state has become hidden."||te.message==="Skipping view transition because viewport size changed."||te.message==="Transition was aborted because of invalid state")&&(te=null)}te!==null&&V(te)}finally{r(),c(),S()}}),pe.finished.finally(function(){for(var te=0;te<Ce.length;te++)Ce[te].cancel();re.__reactViewTransition===pe&&(re.__reactViewTransition=null),D()}),pe}catch{return r(),c(),S(),null}}function or(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}or.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},or.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function T_(t){return{name:t,group:new or("group",t),imagePair:new or("image-pair",t),old:new or("old",t),new:new or("new",t)}}function Ri(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ri.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(C_(f,t,n,a)===-1){var S=this,D=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(D=function(V){S.removeEventListener(t,n,a),typeof n=="function"?n.call(this,V):n.handleEvent(V)}),r!==null&&(c=S.removeEventListener.bind(S,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=no(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:D,cleanup:c}),v(this._fragmentFiber.child,!1,pM,t,D,r)}this._eventListeners=f}};function pM(t,n,a,r){return b(t).addEventListener(n,a,r),!1}Ri.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=C_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=no(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,mM,t,a,c),r.splice(n,1),f!==null&&f()}};function mM(t,n,a,r){return b(t).removeEventListener(n,a,r),!1}function no(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function A_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function C_(t,n,a,r){if(t.length===0)return-1;r=A_(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&A_(f.optionsOrUseCapture)===r)return c}return-1}Ri.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=b(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,no(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,no(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},Ri.prototype.focus=function(t){v(this._fragmentFiber.child,!0,w_,t,void 0,void 0)};function w_(t,n){return t.tag===6?!1:(t=b(t),CM(t,n))}Ri.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,Ph,n,void 0,void 0);for(var a=n.length-1;0<=a&&!w_(n[a],t);a--);};function Ph(t,n){return n.push(t),!1}Ri.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=b(t),t=wl(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,gM,t,void 0,void 0))};function gM(t,n){return t.tag===6?!1:(t=b(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Ri.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,vM,t,void 0,void 0)};function vM(t,n){return t.tag===6||(t=b(t),n.observe(t)),!1}Ri.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,_M,t,void 0,void 0);for(var a=n=0;a<ta.length;a++){var r=ta[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ta[n++]=r}ta.length=n}};function _M(t,n){return t.tag===6||(t=b(t),n.unobserve(t)),!1}var ta=[],zh=!1;function xM(t,n,a){ta.push({fragmentInstance:t,observer:n,instance:a}),zh||(zh=!0,wM(function(){zh=!1;var r=ta;ta=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}Ri.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,SM,t,void 0,void 0),t};function SM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=b(t),n.push.apply(n,t.getClientRects());return!1}Ri.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:b(n).getRootNode(t)},Ri.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Ph,a,void 0,void 0);var r=b(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=A(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=b(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=b(a[0]),c=b(a[a.length-1]);var f=E(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(t),D=c.compareDocumentPosition(t),V=S&Node.DOCUMENT_POSITION_CONTAINED_BY||D&Node.DOCUMENT_POSITION_CONTAINED_BY;return D=r&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&D&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||V||D?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||yM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function yM(t,n,a,r,c){var f=Ze(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break e}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;e:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=N(a,f,I),n===null?n=!1:(v(n,!0,z,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=N(r,f,I),n===null?n=!1:(v(n,!0,w,f,r),f=y,C=y=null,n=f!==null)),n):!1}function R_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ri.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,Ph,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=A(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=b(r),R_(t,a);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=b(c),R_(c,a)):b(c).scrollIntoView(t),r+=a?-1:1}};function MM(t,n){return t=b(t),N_(t,n),!1}function N_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function D_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,no(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,D=0;D<ta.length;D++){var V=ta[D];(V.fragmentInstance!==n||V.observer!==f||V.instance!==t)&&(ta[S++]=V)}ta.length=S,f.observe(t)}),N_(t,n))}function bM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,no(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?xM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Ih(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ih(a),We(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function EM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Xe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Vi(t.nextSibling),t===null)break}return null}function TM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Vi(t.nextSibling),t===null))return null;return t}function L_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Vi(t.nextSibling),t===null))return null;return t}function Bh(t){return t.data==="$?"||t.data==="$~"}function Fh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function AM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Vi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Hh=null;function U_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Vi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function O_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function CM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function wM(t){S_(function(){S_(function(n){return t(n)})})}function P_(t,n,a){switch(n=wl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function z_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&nn(t,n,r,null,iM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===oa&&(t.onclick=null),We(t)}function Gh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);We(t)}var ji=new Map,I_=new Set;function Rl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Fa=Ne.d;Ne.d={f:RM,r:NM,D:DM,C:LM,L:UM,m:OM,X:zM,S:PM,M:IM};function RM(){var t=Fa.f(),n=cu();return t||n}function NM(t){var n=st(t);n!==null&&n.tag===5&&n.type==="form"?Fg(n):Fa.r(t)}var io=typeof document>"u"?null:document;function B_(t,n,a){var r=io;if(r&&typeof n=="string"&&n){var c=zi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),I_.has(c)||(I_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Yn(n,"link",t),Ye(n),r.head.appendChild(n)))}}function DM(t){Fa.D(t),B_("dns-prefetch",t,null)}function LM(t,n){Fa.C(t,n),B_("preconnect",t,n)}function UM(t,n,a){Fa.L(t,n,a);var r=io;if(r&&t&&n){var c='link[rel="preload"][as="'+zi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+zi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+zi(a.imageSizes)+'"]')):c+='[href="'+zi(t)+'"]';var f=c;switch(n){case"style":f=ao(t);break;case"script":f=so(t)}if(!(ji.has(f)||(t=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),ji.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Nl(f))||n==="script"&&r.querySelector(Dl(f))))){var S=r.createElement("link");Yn(S,"link",t),n==="style"&&(S[nt]=!0,S.onload=S.onerror=function(){Ut(S)}),Ye(S),r.head.appendChild(S)}}}function OM(t,n){Fa.m(t,n);var a=io;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+zi(r)+'"][href="'+zi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=so(t)}if(!ji.has(f)&&(t=M({rel:"modulepreload",href:t},n),ji.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Dl(f)))return}r=a.createElement("link"),Yn(r,"link",t),Ye(r),a.head.appendChild(r)}}}function PM(t,n,a){Fa.S(t,n,a);var r=io;if(r&&t){var c=Et(r).hoistableStyles,f=ao(t);n=n||"default";var S=c.get(f);if(!S){var D={loading:0,preload:null};if(S=r.querySelector(Nl(f)))D.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},a),(a=ji.get(f))&&kh(t,a);var V=S=r.createElement("link");Ye(V),Yn(V,"link",t),V._p=new Promise(function(re,pe){V.onload=re,V.onerror=pe}),V.addEventListener("load",function(){D.loading|=1}),V.addEventListener("error",function(){D.loading|=2}),D.loading|=4,gu(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:D},c.set(f,S)}}}function zM(t,n){Fa.X(t,n);var a=io;if(a&&t){var r=Et(a).hoistableScripts,c=so(t),f=r.get(c);f||(f=a.querySelector(Dl(c)),f||(t=M({src:t,async:!0},n),(n=ji.get(c))&&Vh(t,n),f=a.createElement("script"),Ye(f),Yn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function IM(t,n){Fa.M(t,n);var a=io;if(a&&t){var r=Et(a).hoistableScripts,c=so(t),f=r.get(c);f||(f=a.querySelector(Dl(c)),f||(t=M({src:t,async:!0,type:"module"},n),(n=ji.get(c))&&Vh(t,n),f=a.createElement("script"),Ye(f),Yn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function F_(t,n,a,r){var c=(c=on.current)?Rl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ao(a.href),n=Et(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ao(a.href);var f=Et(c).hoistableStyles,S=f.get(t);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,S),(f=c.querySelector(Nl(t)))?f._p||(S.instance=f,S.state.loading=5):(f=ji.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ji.set(t,f)),BM(c,t,f,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=so(a),n=Et(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ao(t){return'href="'+zi(t)+'"'}function Nl(t){return'link[rel="stylesheet"]['+t+"]"}function H_(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function BM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[nt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[nt]=!0,n.onload=n.onerror=Ut.bind(null,n),Yn(n,"link",a),Ye(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function so(t){return'[src="'+zi(t)+'"]'}function Dl(t){return"script[async]"+t}function G_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+zi(a.href)+'"]');if(r)return n.instance=r,Ye(r),r;var c=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ye(r),Yn(r,"style",c),gu(r,a.precedence,t),n.instance=r;case"stylesheet":c=ao(a.href);var f=t.querySelector(Nl(c));if(f)return n.state.loading|=4,n.instance=f,Ye(f),f;r=H_(a),(c=ji.get(c))&&kh(r,c),f=(t.ownerDocument||t).createElement("link"),Ye(f);var S=f;return S._p=new Promise(function(D,V){S.onload=D,S.onerror=V}),Yn(f,"link",r),n.state.loading|=4,gu(f,a.precedence,t),n.instance=f;case"script":return f=so(a.src),(c=t.querySelector(Dl(f)))?(n.instance=c,Ye(c),c):(r=a,(c=ji.get(f))&&(r=M({},a),Vh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ye(c),Yn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,gu(r,a.precedence,t));return n.instance}function gu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,S=0;S<r.length;S++){var D=r[S];if(D.dataset.precedence===n)f=D;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function kh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Vh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var vu=null;function k_(t,n,a){if(vu===null){var r=new Map,c=vu=new Map;c.set(a,r)}else c=vu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Xe]||f[Nn]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=t+S;var D=r.get(S);D?D.push(f):r.set(S,[f])}}return r}function jh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function FM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function V_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function j_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function X_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function W_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=X_(n),t.suspenseyImages.push(n)),t=kM.bind(t),n.decode().then(t,t))}function HM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ao(r.href),f=n.querySelector(Nl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ye(f);return}f=n.ownerDocument||n,r=H_(r),(c=ji.get(c))&&kh(r,c),f=f.createElement("link"),Ye(f);var S=f;S._p=new Promise(function(D,V){S.onload=D,S.onerror=V}),Yn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var _u=0;function GM(t,n){return t.stylesheets&&t.count===0&&Su(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Su(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&_u===0&&(_u=62500*sM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Su(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>_u?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function q_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Su(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Ll(){this.count--,q_(this)}function kM(){this.imgCount--,q_(this)}var xu=null;function Su(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,xu=new Map,n.forEach(VM,t),xu=null,Ll.call(t))}function VM(t,n){if(!(n.state.loading&4)){var a=xu.get(t);if(a)var r=a.get(null);else{a=new Map,xu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,c),a.set(S,c),this.count++,r=Ll.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var ro={$$typeof:J,Provider:null,Consumer:null,_currentValue:Ke,_currentValue2:Ke,_threadCount:0};function jM(t,n,a,r,c,f,S,D,V){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yr(0),this.hiddenUpdates=yr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.transitionTypes=null,this.incompleteTransitions=new Map}function Y_(t,n,a,r,c,f,S,D,V,re,pe,Ce){return t=new jM(t,n,a,S,V,re,pe,Ce,D),n=1,f===!0&&(n|=24),f=di(3,null,null,n),t.current=f,f.stateNode=t,n=sd(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},cd(f),t}function Z_(t){return t?(t=Lr,t):Lr}function Q_(t,n,a,r,c,f){c=Z_(c),r.context===null?r.context=c:r.pendingContext=c,r=ls(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=cs(t,r,n),a!==null&&(gi(a,t,n),cl(a,t,n))}function K_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Xh(t,n){K_(t,n),(t=t.alternate)&&K_(t,n)}function J_(t){if(t.tag===13||t.tag===31){var n=js(t,67108864);n!==null&&gi(n,t,67108864),Xh(t,67108864)}}function $_(t){if(t.tag===13||t.tag===31){var n=wi();n=Wo(n);var a=js(t,n);a!==null&&gi(a,t,n),Xh(t,n)}}var oo=!0;function XM(t,n,a,r){var c=ae.T;ae.T=null;var f=Ne.p;try{Ne.p=2,Wh(t,n,a,r)}finally{Ne.p=f,ae.T=c}}function WM(t,n,a,r){var c=ae.T;ae.T=null;var f=Ne.p;try{Ne.p=8,Wh(t,n,a,r)}finally{Ne.p=f,ae.T=c}}function Wh(t,n,a,r){if(oo){var c=qh(r);if(c===null)Ch(t,n,r,yu,a),tx(t,r);else if(YM(c,t,n,a,r))r.stopPropagation();else if(tx(t,r),n&4&&-1<qM.indexOf(t)){for(;c!==null;){var f=st(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=ui(f.pendingLanes);if(S!==0){var D=f;for(D.pendingLanes|=2,D.entangledLanes|=2;S;){var V=1<<31-Fe(S);D.entanglements[1]|=V,S&=~V}va(f),(Zt&6)===0&&(ru=fe()+500,Tl(0))}}break;case 31:case 13:D=js(f,2),D!==null&&gi(D,f,2),cu(),Xh(f,2)}if(f=qh(r),f===null&&Ch(t,n,r,yu,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Ch(t,n,r,null,a)}}function qh(t){return t=Lf(t),Yh(t)}var yu=null;function Yh(t){if(yu=null,t=Ze(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return yu=t,null}function ex(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ye()){case Be:return 2;case W:return 8;case be:case xe:return 32;case Ve:return 268435456;default:return 32}default:return 32}}var Zh=!1,ys=null,Ms=null,bs=null,Ul=new Map,Ol=new Map,Es=[],qM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function tx(t,n){switch(t){case"focusin":case"focusout":ys=null;break;case"dragenter":case"dragleave":Ms=null;break;case"mouseover":case"mouseout":bs=null;break;case"pointerover":case"pointerout":Ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ol.delete(n.pointerId)}}function Pl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=st(n),n!==null&&J_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function YM(t,n,a,r,c){switch(n){case"focusin":return ys=Pl(ys,t,n,a,r,c),!0;case"dragenter":return Ms=Pl(Ms,t,n,a,r,c),!0;case"mouseover":return bs=Pl(bs,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Ul.set(f,Pl(Ul.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,Ol.set(f,Pl(Ol.get(f)||null,t,n,a,r,c)),!0}return!1}function nx(t){var n=Ze(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,oc(t.priority,function(){$_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,oc(t.priority,function(){$_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Mu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=qh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Df=r,a.target.dispatchEvent(r),Df=null}else return n=st(a),n!==null&&J_(n),t.blockedOn=a,!1;n.shift()}return!0}function ix(t,n,a){Mu(t)&&a.delete(n)}function ZM(){Zh=!1,ys!==null&&Mu(ys)&&(ys=null),Ms!==null&&Mu(Ms)&&(Ms=null),bs!==null&&Mu(bs)&&(bs=null),Ul.forEach(ix),Ol.forEach(ix)}function bu(t,n){t.blockedOn===n&&(t.blockedOn=null,Zh||(Zh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ZM)))}var Eu=null;function ax(t){Eu!==t&&(Eu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Eu===t&&(Eu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Yh(r||a)===null)continue;break}var f=st(a);f!==null&&(t.splice(n,3),n-=3,Nd(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function lo(t){function n(V){return bu(V,t)}ys!==null&&bu(ys,t),Ms!==null&&bu(Ms,t),bs!==null&&bu(bs,t),Ul.forEach(n),Ol.forEach(n);for(var a=0;a<Es.length;a++){var r=Es[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Es.length&&(a=Es[0],a.blockedOn===null);)nx(a),a.blockedOn===null&&Es.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],S=c[Vn]||null;if(typeof f=="function")S||ax(a);else if(S){var D=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[Vn]||null)D=S.formAction;else if(Yh(c)!==null)continue}else D=S.action;typeof D=="function"?a[r+1]=D:(a.splice(r,3),r-=3),ax(a)}}}function sx(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Qh(t){this._internalRoot=t}Tu.prototype.render=Qh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=wi();Q_(a,r,t,n,null,null)},Tu.prototype.unmount=Qh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Q_(t.current,2,null,t,null,null),cu(),n[L]=null}};function Tu(t){this._internalRoot=t}Tu.prototype.unstable_scheduleHydration=function(t){if(t){var n=qo();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Es.length&&n!==0&&n<Es[a].priority;a++);Es.splice(a,0,t),a===0&&nx(t)}};var rx=e.version;if(rx!=="19.3.1")throw Error(s(527,rx,"19.3.1"));Ne.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var QM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ae,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Au.isDisabled&&Au.supportsFiber)try{it=Au.inject(QM),ze=Au}catch{}}return Il.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Zg,f=Qg,S=Kg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=Y_(t,1,!1,null,null,a,r,null,c,f,S,sx),t[L]=n.current,Ah(t),new Qh(n)},Il.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Zg,S=Qg,D=Kg,V=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(D=a.onRecoverableError),a.formState!==void 0&&(V=a.formState)),n=Y_(t,1,!0,n,a??null,r,c,V,f,S,D,sx),n.context=Z_(null),a=n.current,r=wi(),r=Wo(r),c=ls(r),c.callback=null,cs(a,c,r),a=r,n.current.lanes=a,Ja(n,a),va(n),t[L]=n.current,Ah(t),new Tu(n)},Il.version="19.3.1",Il}var gx;function rb(){if(gx)return $h.exports;gx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),$h.exports=sb(),$h.exports}var ob=rb();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),MS=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=Me.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...h},p)=>Me.createElement("svg",{ref:p,...cb,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:MS("lucide",l),...h},[...d.map(([m,x])=>Me.createElement(m,x)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=(o,e)=>{const i=Me.forwardRef(({className:s,...l},u)=>Me.createElement(ub,{ref:u,iconNode:e,className:MS(`lucide-${lb(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],vx=Bt("ArrowLeft",fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],hb=Bt("ArrowRight",db);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],mb=Bt("Award",pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],vb=Bt("Camera",gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],ip=Bt("Car",_b);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],bS=Bt("Check",xb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],yb=Bt("ChevronDown",Sb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],bb=Bt("ChevronUp",Mb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Tb=Bt("CircleCheck",Eb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Cb=Bt("CircleX",Ab);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Rb=Bt("Clock",wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Db=Bt("Copy",Nb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],Ub=Bt("Download",Lb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]],ES=Bt("Flag",Ob);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],_x=Bt("Gamepad2",Pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],Ib=Bt("GraduationCap",zb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],xx=Bt("House",Bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Hb=Bt("Layers",Fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],TS=Bt("Lock",Gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],Vb=Bt("Map",kb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v6",key:"lw1j43"}],["path",{d:"M9 10h6",key:"9gxzsh"}]],Bp=Bt("MessageSquarePlus",jb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v2",key:"stiyo7"}],["path",{d:"M12 13h.01",key:"y0uutt"}]],Wb=Bt("MessageSquareWarning",Xb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],Yb=Bt("Pause",qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],wo=Bt("Play",Zb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Kb=Bt("RefreshCw",Qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ro=Bt("RotateCcw",Jb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],eE=Bt("Save",$b);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Fp=Bt("Send",tE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],iE=Bt("ShieldCheck",nE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],AS=Bt("Sparkles",aE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],rE=Bt("Trash2",sE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],No=Bt("Trophy",oE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],cE=Bt("UserCheck",lE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],fE=Bt("Volume2",uE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],hE=Bt("VolumeX",dE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ac=Bt("X",pE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],gE=Bt("Zap",mE),vE="/arcade/".replace(/\/$/,""),_E=`${vE}/api`;async function On(o,e){const i=await fetch(`${_E}${o}`,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)||{}},...e}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`Request failed (${i.status})`);return s}function xE(){return On("/meta")}function Sx(o){return On("/quiz-packs")}function SE(o){return On("/players/guest",{method:"POST",body:JSON.stringify(o)})}function yE(o){return On("/attempts",{method:"POST",body:JSON.stringify(o)})}function ME(o,e){return On(`/attempts/${encodeURIComponent(o)}/answer`,{method:"POST",body:JSON.stringify(e)})}function bE(o,e){return On(`/attempts/${encodeURIComponent(o)}/submit`,{method:"POST",body:JSON.stringify(e)})}function Hp(o,e){const i=new URLSearchParams({period:o,packId:e});return On(`/leaderboard?${i.toString()}`)}function EE(o,e){return On("/leaderboard/report",{method:"POST",body:JSON.stringify({playerId:o,reason:e})})}function CS(o){return On("/submissions",{method:"POST",body:JSON.stringify(o)})}function TE(o){return On("/feedback",{method:"POST",body:JSON.stringify(o)})}function AE(o){return On("/admin/login",{method:"POST",body:JSON.stringify({password:o})})}function CE(o){return On("/admin/submissions",{headers:{"x-admin-token":o}})}function wE(o,e,i){return On(`/admin/submissions/${encodeURIComponent(e)}`,{method:"PATCH",headers:{"x-admin-token":o},body:JSON.stringify({moderationStatus:i})})}function RE(o,e){return On(`/admin/submissions/${encodeURIComponent(e)}`,{method:"DELETE",headers:{"x-admin-token":o}})}function NE(o,e="all"){return On("/admin/leaderboard/reset",{method:"POST",headers:{"x-admin-token":o},body:JSON.stringify({packId:e})})}function DE(o){return On("/admin/questions",{headers:{"x-admin-token":o}})}function LE(o,e,i){return On(`/admin/packs/${encodeURIComponent(e)}/questions`,{method:"PUT",headers:{"x-admin-token":o},body:JSON.stringify({questionIds:i})})}function UE(o="campus-loop"){return On(`/campus-run/leaderboard?routeId=${encodeURIComponent(o)}`)}function OE(o){return On("/campus-run/records",{method:"POST",body:JSON.stringify(o)})}function PE({packs:o,onLeaderboardReset:e,onPacksUpdated:i,onClose:s}){const[l,u]=Me.useState(""),[d,h]=Me.useState(null),[p,m]=Me.useState("questions"),[x,v]=Me.useState([]),[_,E]=Me.useState([]),[A,O]=Me.useState([]),[b,y]=Me.useState([]),[C,z]=Me.useState([]),[w,I]=Me.useState(""),[N,M]=Me.useState([]),[R,H]=Me.useState(!1),[F,k]=Me.useState("all"),[G,$]=Me.useState(!1),[j,J]=Me.useState(null),[X,q]=Me.useState(!1),[ie,Y]=Me.useState(null),le=Me.useCallback(async K=>{q(!0),Y(null);try{const[ae,Ne]=await Promise.all([CE(K),DE(K)]);v(ae.submissions),E(ae.feedback),O(Ne.groups),y(Ne.questions),z(Ne.packs),Ne.packs.length>0&&I(Ke=>{const me=Ke&&Ne.packs.some(et=>et.id===Ke)?Ke:Ne.packs[0].id,De=Ne.packs.find(et=>et.id===me);return De&&M(De.selectedQuestionIds),me})}catch(ae){Y(ae instanceof Error?ae.message:"Failed to load admin data.")}finally{q(!1)}},[]);Me.useEffect(()=>{d&&le(d)},[d,le]);const _e=C.find(K=>K.id===w)||null;function Ue(K){I(K);const ae=C.find(Ne=>Ne.id===K);M(ae?ae.selectedQuestionIds:[]),J(null),Y(null)}function ct(K){M(ae=>ae.includes(K)?ae.filter(Ne=>Ne!==K):[...ae,K])}function P(K,ae){const Ne=!!(_e!=null&&_e.scored),Ke=b.filter(me=>me.group===K&&(!Ne||me.scoredCapable)).map(me=>me.id);M(me=>{if(ae){const et=new Set(me);for(const ht of Ke)et.add(ht);return Array.from(et)}const De=new Set(Ke);return me.filter(et=>!De.has(et))})}async function ee(K=!1){if(!(!d||!_e)){H(!0),Y(null),J(null);try{const ae=await LE(d,_e.id,K?null:N);z(Ne=>Ne.map(Ke=>Ke.id===_e.id?{...Ke,selectedQuestionIds:ae.selectedQuestionIds}:Ke)),M(ae.selectedQuestionIds),J(K?`Reset "${_e.title}" back to default (${ae.selectedQuestionIds.length} questions).`:`Saved "${_e.title}" with ${ae.selectedQuestionIds.length} questions!`),i()}catch(ae){Y(ae instanceof Error?ae.message:"Could not save pack questions.")}finally{H(!1)}}}async function Ee(K){K.preventDefault(),Y(null),q(!0);try{const ae=await AE(l);h(ae.adminToken),u("")}catch(ae){Y(ae instanceof Error?ae.message:"Invalid password.")}finally{q(!1)}}async function Re(K,ae){if(d)try{await wE(d,K,ae),await le(d)}catch(Ne){Y(Ne instanceof Error?Ne.message:"Could not update status.")}}async function Se(K){if(d)try{await RE(d,K),await le(d)}catch(ae){Y(ae instanceof Error?ae.message:"Could not delete item.")}}async function He(){if(d){if(!G){$(!0);return}Y(null),J(null);try{const K=await NE(d,F);J(`Leaderboard reset! Cleared ${K.clearedCount} score entry(s).`),$(!1),e()}catch(K){Y(K instanceof Error?K.message:"Could not reset leaderboard.")}}}return g.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"admin-modal-title",children:g.jsxs("div",{className:"modal-card",style:{maxWidth:680},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[g.jsxs("h2",{id:"admin-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[g.jsx(TS,{size:20,color:"#8b5cf6"}),"Admin Vault"]}),g.jsx("button",{type:"button",className:"icon-btn",onClick:s,"aria-label":"Close admin modal",children:g.jsx(ac,{size:18})})]}),j&&g.jsx("div",{className:"success-box",children:j}),ie&&g.jsx("div",{className:"error-box",children:ie}),d?g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14},children:[g.jsxs("button",{type:"button",className:`btn btn-sm ${p==="questions"?"btn-purple":"btn-secondary"}`,onClick:()=>m("questions"),children:[g.jsx(Hb,{size:14})," Section Questions (",b.length,")"]}),g.jsxs("button",{type:"button",className:`btn btn-sm ${p==="submissions"?"btn-purple":"btn-secondary"}`,onClick:()=>m("submissions"),children:["Submissions (",x.length,")"]}),g.jsx("button",{type:"button",className:`btn btn-sm ${p==="leaderboard"?"btn-purple":"btn-secondary"}`,onClick:()=>m("leaderboard"),children:"Leaderboard Reset"})]}),p==="questions"&&g.jsxs("div",{children:[g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:C.map(K=>{const ae=K.id===w;return g.jsxs("button",{type:"button",className:`btn btn-sm ${ae?"btn-lime":"btn-secondary"}`,onClick:()=>Ue(K.id),children:[K.title," (",ae?N.length:K.selectedQuestionIds.length,")"]},K.id)})}),_e&&g.jsxs(g.Fragment,{children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8,padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",marginBottom:12},children:[g.jsx("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"var(--text-muted)"},children:_e.scored?"Scored section: choose questions with official answers.":"Unscored fun section: any question from any group works."}),g.jsxs("div",{style:{display:"flex",gap:8},children:[g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:R,onClick:()=>void ee(!0),children:[g.jsx(Ro,{size:13})," Reset Default"]}),g.jsxs("button",{type:"button",className:"btn btn-purple btn-sm",disabled:R||N.length===0,onClick:()=>void ee(!1),children:[g.jsx(eE,{size:13})," Save (",N.length,")"]})]})]}),g.jsx("div",{style:{display:"grid",gap:12,maxHeight:390,overflowY:"auto",paddingRight:4},children:A.map(K=>{const ae=b.filter(Ke=>Ke.group===K.id),Ne=ae.filter(Ke=>N.includes(Ke.id)).length;return g.jsxs("div",{style:{padding:12,borderRadius:14,background:"#ffffff",border:"2px solid var(--border-card)"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[g.jsxs("strong",{style:{fontSize:"0.92rem"},children:[K.label," (",Ne,"/",ae.length,")"]}),g.jsxs("div",{style:{display:"flex",gap:6},children:[g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>P(K.id,!0),children:"Select All"}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>P(K.id,!1),children:"Clear"})]})]}),g.jsx("div",{style:{display:"grid",gap:6},children:ae.map(Ke=>{const me=_e.scored&&!Ke.scoredCapable,De=N.includes(Ke.id);return g.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:8,padding:"6px 8px",borderRadius:10,background:De?"#f5f3ff":"#f8fafc",opacity:me?.52:1,cursor:me?"not-allowed":"pointer",fontSize:"0.84rem"},children:[g.jsx("input",{type:"checkbox",checked:De,disabled:me,onChange:()=>ct(Ke.id),style:{marginTop:3}}),g.jsxs("div",{style:{flex:1},children:[g.jsxs("div",{style:{fontWeight:700,lineHeight:1.3},children:[g.jsx("span",{className:"tag-pill",style:{marginRight:6,fontSize:"0.72rem"},children:Ke.id}),Ke.prompt]}),g.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)",marginTop:2},children:[Ke.tag,Ke.correctLabel?` • Ans: ${Ke.correctLabel}`:" • Vibe-only (unscored)"]})]})]},Ke.id)})})]},K.id)})})]})]}),p==="leaderboard"&&g.jsxs("div",{style:{padding:14,borderRadius:14,background:"#fff7ed",border:"2px solid #fdba74",marginBottom:16},children:[g.jsx("div",{style:{fontWeight:800,marginBottom:8,color:"#9a3412"},children:"Leaderboard Controls"}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[g.jsxs("select",{"aria-label":"Select pack leaderboard to reset",className:"select",style:{flex:1,minWidth:180},value:F,onChange:K=>{k(K.target.value),$(!1)},children:[g.jsx("option",{value:"all",children:"Reset Entire Leaderboard"}),g.jsx("option",{value:"campus-run",children:"Reset Campus Run Times"}),o.filter(K=>K.scored).map(K=>g.jsxs("option",{value:K.id,children:["Reset ",K.title," Only"]},K.id))]}),g.jsxs("button",{type:"button",className:"btn btn-orange btn-sm",onClick:()=>void He(),children:[g.jsx(Ro,{size:14}),G?"Confirm Reset?":"Reset Leaderboard"]}),G&&g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>$(!1),children:"Cancel"})]})]}),p==="submissions"&&g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[g.jsxs("span",{className:"tag-pill tag-pill-live",children:[x.length," Brainrot Questions • ",_.length," Notes"]}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void le(d),children:"Refresh"})]}),X?g.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading submissions..."}):x.length===0?g.jsx("p",{style:{color:"var(--text-muted)"},children:"No user-submitted brainrot questions yet."}):g.jsx("div",{style:{display:"grid",gap:10,marginBottom:18},children:x.map(K=>g.jsxs("div",{style:{padding:14,borderRadius:14,background:"#f8fafc",border:"2px solid var(--border-card)"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:8,marginBottom:6,flexWrap:"wrap"},children:[g.jsx("span",{className:"tag-pill",children:K.category}),g.jsx("span",{className:K.moderationStatus==="approved"?"tag-pill tag-pill-live":K.moderationStatus==="rejected"?"tag-pill tag-pill-soon":"tag-pill tag-pill-fun",children:K.moderationStatus})]}),g.jsx("div",{style:{fontWeight:800,marginBottom:6},children:K.prompt}),K.options.length>0&&g.jsxs("div",{style:{fontSize:"0.85rem",color:"var(--text-muted)",marginBottom:8},children:["Options: ",K.options.join(" | ")]}),g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[g.jsxs("span",{style:{fontSize:"0.78rem",color:"var(--text-muted)",fontWeight:700},children:["By ",K.suggestedByNickname]}),g.jsxs("div",{style:{display:"flex",gap:6},children:[g.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:()=>void Re(K.id,"approved"),children:[g.jsx(bS,{size:14})," Approve"]}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void Re(K.id,"rejected"),children:"Reject"}),g.jsx("button",{type:"button",className:"icon-btn","aria-label":"Delete submission",onClick:()=>void Se(K.id),children:g.jsx(rE,{size:14,color:"#dc2626"})})]})]})]},K.id))}),_.length>0&&g.jsxs("div",{children:[g.jsx("h3",{style:{margin:"12px 0 8px",fontSize:"1rem"},children:"General Notes"}),g.jsx("div",{style:{display:"grid",gap:8},children:_.map(K=>g.jsxs("div",{style:{padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.86rem"},children:[g.jsxs("strong",{children:[K.topic,":"]})," ",K.message]},K.id))})]})]})]}):g.jsxs("form",{onSubmit:Ee,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"admin-pass-input",className:"field-label",children:"Admin Password"}),g.jsx("input",{id:"admin-pass-input",type:"password",className:"input",value:l,onChange:K=>u(K.target.value),placeholder:"Enter admin password",required:!0,autoFocus:!0})]}),g.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"Cancel"}),g.jsx("button",{type:"submit",className:"btn btn-purple",disabled:X,children:X?"Checking...":"Unlock Vault"})]})]})]})})}let Bl=null;function zE(){if(typeof window>"u")return null;const o=window.AudioContext||window.webkitAudioContext;return o?(Bl||(Bl=new o),Bl.state==="suspended"&&Bl.resume().catch(()=>{}),Bl):null}function Ha(o,e,i="triangle",s=.08,l=0){const u=zE();if(!u)return;const d=u.createOscillator(),h=u.createGain();d.type=i,d.frequency.setValueAtTime(o,u.currentTime+l),h.gain.setValueAtTime(s,u.currentTime+l),h.gain.exponentialRampToValueAtTime(.001,u.currentTime+l+e),d.connect(h),h.connect(u.destination),d.start(u.currentTime+l),d.stop(u.currentTime+l+e)}function Li(o,e){if(o)try{e==="tap"?Ha(520,.07,"sine",.06):e==="correct"?(Ha(587.33,.1,"triangle",.09,0),Ha(880,.14,"triangle",.09,.08)):e==="miss"?(Ha(320,.11,"sawtooth",.05,0),Ha(240,.14,"sawtooth",.05,.09)):e==="finish"&&(Ha(523.25,.12,"triangle",.08,0),Ha(659.25,.12,"triangle",.08,.1),Ha(783.99,.14,"triangle",.08,.2),Ha(1046.5,.24,"triangle",.09,.3))}catch{}}const hr=[{id:"bike",name:"Bike",emoji:"🏍️",tagline:"Fast & nimble • Quick turns",maxSpeed:64,accel:58,turnSpeed:2.9,primaryColor:959977,accentColor:988970},{id:"auto",name:"Auto",emoji:"🛺",tagline:"Classic 3-wheeler • Agile drift",maxSpeed:54,accel:48,turnSpeed:2.65,primaryColor:16436245,accentColor:1483594},{id:"buggy",name:"E-Buggy",emoji:"⚡",tagline:"Electric campus EV • Smooth torque",maxSpeed:50,accel:52,turnSpeed:2.55,primaryColor:16317180,accentColor:1357990},{id:"bus",name:"College Yellow Big Bus",emoji:"🚌",tagline:"Heavy highway boss • Unstoppable",maxSpeed:46,accel:34,turnSpeed:1.95,primaryColor:16498468,accentColor:1976635}],wS=[{x:0,z:-220,w:880,d:18,name:"College Main Ln"},{x:10,z:-80,w:830,d:14},{x:10,z:62,w:830,d:14},{x:-30,z:235,w:740,d:14},{x:-425,z:30,w:16,d:560,name:"Mathiyasena Rd"},{x:-270,z:24,w:14,d:525},{x:-78,z:24,w:14,d:525},{x:118,z:24,w:14,d:525},{x:318,z:24,w:14,d:525}],nf=[{id:"aids",num:"36",name:"AI&DS Block",shortName:"#36 AI&DS",x:-135,z:-345,w:46,d:26,h:14,color:14739455,roofColor:5195493},{id:"acic",num:"★",name:"ACIC Mepco Innovative Foundation",shortName:"ACIC Foundation",x:16,z:-348,w:54,d:30,h:13,color:15857145,roofColor:959977},{id:"convention",num:"18",name:"Mepco Convention Centre",shortName:"#18 Convention Centre",x:-355,z:-290,w:86,d:54,h:20,color:16317180,roofColor:2450411},{id:"library",num:"3",name:"Library Block",shortName:"#3 Library",x:-218,z:-282,w:52,d:38,h:16,color:16708551,roofColor:889992},{id:"cse",num:"6",name:"Computer Engg. Block",shortName:"#6 CSE Block",x:-45,z:-290,w:84,d:64,h:18,color:14870768,roofColor:6514417,shape:"courtyard"},{id:"mech",num:"7",name:"Mechanical Engg. Block",shortName:"#7 Mech Block",x:112,z:-282,w:72,d:46,h:15,color:15857145,roofColor:16347926},{id:"guesthouse",num:"33",name:"Guest House",shortName:"#33 Guest House",x:264,z:-272,w:42,d:24,h:10,color:16776171,roofColor:8702998},{id:"narmada",num:"22",name:"Narmada Hostel",shortName:"#22 Narmada Hostel",x:405,z:-285,w:84,d:84,h:16,color:16708338,roofColor:15485081,shape:"star"},{id:"admin",num:"1",name:"Ayya Nadar Janaki Ammal Administrative Block",shortName:"#1 Admin Block",x:-350,z:-148,w:102,d:36,h:20,color:16777215,roofColor:15680580},{id:"civil",num:"2",name:"Civil Engineering Block",shortName:"#2 Civil Block",x:-214,z:-150,w:48,d:44,h:15,color:15857145,roofColor:959977,shape:"courtyard"},{id:"eee",num:"4",name:"EEE Block",shortName:"#4 EEE Block",x:-144,z:-150,w:48,d:38,h:15,color:16710083,roofColor:15381256,shape:"courtyard"},{id:"tmb",num:"17",name:"TMB Bank with ATM",shortName:"#17 TMB ATM",x:-102,z:-178,w:18,d:16,h:8,color:16777215,roofColor:1483594},{id:"ece",num:"5",name:"ECE Block",shortName:"#5 ECE Block",x:20,z:-150,w:84,d:34,h:16,color:15793658,roofColor:1357990},{id:"safety",num:"8",name:"Safety Engineering Block",shortName:"#8 Safety Block",x:162,z:-150,w:34,d:30,h:13,color:16317180,roofColor:16096779},{id:"brahmaputra",num:"24",name:"Brahmaputra Hostel",shortName:"#24 Brahmaputra",x:256,z:-150,w:74,d:42,h:16,color:15726335,roofColor:3900150},{id:"kavery",num:"23",name:"Kavery Hostel",shortName:"#23 Kavery Hostel",x:396,z:-150,w:72,d:42,h:16,color:16643327,roofColor:11032055,shape:"h"},{id:"sh",num:"13",name:"Science & Humanities Block",shortName:"#13 S&H Block",x:-210,z:-12,w:64,d:48,h:16,color:16317180,roofColor:1096065,shape:"courtyard"},{id:"canteen",num:"14",name:"Students' Amenities Centre - I (Canteen)",shortName:"#14 Canteen (Amenities I)",x:-124,z:-42,w:36,d:28,h:11,color:16772565,roofColor:16347926},{id:"principal",num:"30",name:"Principal's Quarters",shortName:"#30 Principal Qtrs",x:-136,z:24,w:30,d:22,h:9,color:16776171,roofColor:13273604},{id:"workshop",num:"9",name:"Central Workshop & Dispensary",shortName:"#9 Workshop & Dispensary",x:-14,z:-16,w:56,d:44,h:14,color:16777215,roofColor:16007006},{id:"krishna",num:"20",name:"Krishna Hostel",shortName:"#20 Krishna Hostel",x:218,z:-10,w:72,d:52,h:16,color:15793652,roofColor:2278750,shape:"y"},{id:"godavari",num:"21",name:"Godavari Hostel",shortName:"#21 Godavari Hostel",x:396,z:-10,w:72,d:52,h:16,color:15531775,roofColor:440020,shape:"h"},{id:"staffb",num:"32",name:"Staff Quarters - B-S Blocks",shortName:"#32 Staff Qtrs B-S",x:-460,z:76,w:36,d:148,h:10,color:16317180,roofColor:6583435},{id:"yamuna",num:"25",name:"Yamuna Hostel",shortName:"#25 Yamuna Hostel",x:-350,z:128,w:72,d:38,h:15,color:16642808,roofColor:15485081},{id:"ganga",num:"26",name:"Ganga Hostel",shortName:"#26 Ganga Hostel",x:-212,z:128,w:54,d:38,h:15,color:16118783,roofColor:9133302},{id:"stadium",num:"15",name:"Indoor Stadium & Gymnasium",shortName:"#15 Indoor Stadium",x:26,z:92,w:54,d:26,h:12,color:15857145,roofColor:959977},{id:"yoga",num:"19",name:"Yoga & Rifle Shooting Range",shortName:"#19 Yoga & Range",x:86,z:88,w:26,d:22,h:9,color:16710083,roofColor:8702998},{id:"pavilion",num:"16",name:"Sports Pavilion & Gallery",shortName:"#16 Sports Pavilion",x:-46,z:174,w:22,d:48,h:10,color:16317180,roofColor:16347926},{id:"waterplant",num:"34",name:"Mineral Water Plant",shortName:"#34 Water Plant",x:86,z:126,w:20,d:18,h:8,color:14742270,roofColor:165063},{id:"arch",num:"11",name:"Architecture Block",shortName:"#11 Architecture",x:216,z:144,w:68,d:56,h:16,color:16776171,roofColor:14251782,shape:"courtyard"},{id:"biotech",num:"10",name:"Biotechnology Block",shortName:"#10 Biotech Block",x:392,z:142,w:60,d:44,h:15,color:15531509,roofColor:366185},{id:"staffa",num:"31",name:"Staff Quarters - A Block",shortName:"#31 Staff Qtrs A",x:-234,z:196,w:26,d:20,h:9,color:16317180,roofColor:6583435},{id:"sindhu",num:"27",name:"Sindhu Hostel",shortName:"#27 Sindhu Hostel",x:-350,z:288,w:74,d:44,h:16,color:16317180,roofColor:6514417},{id:"mahanathi",num:"28",name:"Mahanathi Hostel",shortName:"#28 Mahanathi",x:-212,z:288,w:72,d:44,h:16,color:15793658,roofColor:1357990},{id:"thamirabharani",num:"29",name:"Thamirabharani Hostel",shortName:"#29 Thamirabharani",x:-160,z:348,w:78,d:44,h:16,color:16708338,roofColor:15680580},{id:"mca",num:"12",name:"Management Studies & MCA Block",shortName:"#12 MCA / Mgmt",x:222,z:298,w:76,d:68,h:17,color:16317180,roofColor:16347926,shape:"courtyard"},{id:"amenities2",num:"35",name:"Students' Amenities Centre - II",shortName:"#35 Amenities II",x:374,z:306,w:34,d:26,h:10,color:16772565,roofColor:16096779}],IE=[{id:"tk1",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-108,z:-80},{id:"tk2",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-50},{id:"tk3",kind:"munch",label:"Munch Token",emoji:"🍫",points:50,boost:1,x:-140,z:-80},{id:"tk4",kind:"dairymilk",label:"Dairy Milk Token",emoji:"💜",points:60,boost:1.4,x:-78,z:-18},{id:"tk5",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-162,z:-80},{id:"tk6",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-72}],Gp=[{id:"db1",label:"Staff Ahead near Admin Block",x:-305,z:-220},{id:"db2",label:"Staff Ahead near ECE Block",x:35,z:-220},{id:"db3",label:"Staff Ahead near Krishna Hostel",x:225,z:-80},{id:"db4",label:"Staff Ahead near Play Ground",x:118,z:165},{id:"db5",label:"Staff Ahead near S&H Road",x:-270,z:62},{id:"db6",label:"Staff Ahead near MCA Block",x:318,z:235}],af=[{id:"cat1",title:"CAT 1",subtitle:"Found near Library & CSE Zone",locationHint:"North Academic Wing (#3 Library / #6 CSE)",bonusPoints:100,x:-144,z:-220,question:{prompt:"CAT 1 Paper Unlocked! Quick check: What is the price of a Veg Puff at the canteen?",options:["₹12","₹20","₹30"],correctIndex:1}},{id:"cat2",title:"CAT 2",subtitle:"Found near Hostel Corridor",locationHint:"East Hostel Junction (#20 Krishna / #24 Brahmaputra)",bonusPoints:100,x:318,z:-80,question:{prompt:"CAT 2 Paper Unlocked! Quick check: Hostel social hour kicks off right after:",options:["6:00 AM","4:15 PM","10:30 PM study time"],correctIndex:2}},{id:"cat3",title:"CAT 3 (Special Test Bonus!)",subtitle:"Found in South Campus",locationHint:"South-East Zone (#11 Architecture / #12 MCA)",bonusPoints:200,x:118,z:235,question:{prompt:"SPECIAL TEST BONUS (CAT 3)! Finish the Last Wednesday Feast trio: Palkova, Beeda & ____?",options:["Jigarthanda","Noodles","Munch"],correctIndex:0}}],Os=[{id:"cp1",label:"ECE & CSE Junction",x:30,z:-220},{id:"cp2",label:"Narmada & Guest House Corner",x:318,z:-220},{id:"cp3",label:"Krishna & Godavari Road",x:318,z:62},{id:"cp4",label:"Mepco Play Ground Track",x:118,z:185},{id:"cp5",label:"Amenities Centre (Canteen)",x:-78,z:-80},{id:"cp6",label:"Convention Centre Finish!",x:-385,z:-220}],As={minX:-485,maxX:485,minZ:-375,maxZ:380},ap={x:-310,z:-220,heading:Math.PI/2};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dm="187",BE=0,yx=1,FE=2,sf=1,RS=2,ql=3,mr=0,li=1,qi=2,pr=0,Zl=1,ba=2,Mx=3,bx=4,HE=5,Co=100,GE=101,kE=102,VE=103,jE=104,XE=200,WE=201,qE=202,YE=203,NS=204,DS=205,ZE=206,QE=207,KE=208,JE=209,$E=210,e2=211,t2=212,n2=213,i2=214,kp=0,Vp=1,jp=2,Ql=3,Xp=4,Wp=5,qp=6,Yp=7,LS=0,a2=1,s2=2,qa=0,Lm=1,Um=2,Om=3,Mf=4,Pm=5,zm=6,Im=7,US=300,Lo=301,Kl=302,sp=303,rp=304,Jl=1e3,Wa=1001,Zp=1002,Qn=1003,r2=1004,Cu=1005,_i=1006,op=1007,Ps=1008,Ui=1009,OS=1010,PS=1011,$l=1012,Bm=1013,Ea=1014,ya=1015,Si=1016,Fm=1017,Hm=1018,Uo=1020,zS=35902,IS=35899,BS=1021,FS=1022,Ma=1023,Fs=1026,zs=1027,HS=1028,Gm=1029,gr=1030,km=1031,Vm=1033,rf=33776,of=33777,lf=33778,cf=33779,Qp=35840,Kp=35841,Jp=35842,$p=35843,em=36196,tm=37492,nm=37496,im=37488,am=37489,hf=37490,sm=37491,rm=37808,om=37809,lm=37810,cm=37811,um=37812,fm=37813,dm=37814,hm=37815,pm=37816,mm=37817,gm=37818,vm=37819,_m=37820,xm=37821,Sm=36492,ym=36494,Mm=36495,bm=36283,Em=36284,pf=36285,Tm=36286,o2=3200,Am=0,l2=1,Us="",vi="srgb",mf="srgb-linear",gf="linear",Kt="srgb",lp=7680,c2=519,u2=512,f2=513,d2=514,GS=515,h2=516,p2=517,kS=518,VS=519,jS=35044,Ex="300 es",sa=2e3,ec=2001;function m2(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function vf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function g2(){const o=vf("canvas");return o.style.display="block",o}const Tx={};function _f(...o){const e="THREE."+o.shift();console.log(e,...o)}function XS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Mt(...o){o=XS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function qt(...o){o=XS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function uf(...o){const e=o.join(" ");e in Tx||(Tx[e]=!0,Mt(...o))}function v2(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const _2={[kp]:kp,[jp]:qp,[Xp]:Xp,[Ql]:Wp,[Vp]:Vp,[qp]:jp,[Yp]:Yp,[Wp]:Ql};class vr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cp=Math.PI/180,Cm=180/Math.PI;function _r(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Jn[o&255]+Jn[o>>8&255]+Jn[o>>16&255]+Jn[o>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[i&63|128]+Jn[i>>8&255]+"-"+Jn[i>>16&255]+Jn[i>>24&255]+Jn[s&255]+Jn[s>>8&255]+Jn[s>>16&255]+Jn[s>>24&255]).toLowerCase()}function kt(o,e,i){return Math.max(e,Math.min(i,o))}function x2(o,e){return(o%e+e)%e}function up(o,e,i){return(1-i)*o+i*e}function S2(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function bf(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function WS(o,e){if(e.constructor===Float32Array)return o;const i=bf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function qS(o,e){if(e.constructor===Float32Array)return o;const i=bf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const t0=class t0{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=kt(this.x,e.x,i.x),this.y=kt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=kt(this.x,e,i),this.y=kt(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(kt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(kt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};t0.prototype.isVector2=!0;let rt=t0;class Bo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let p=s[l+0],m=s[l+1],x=s[l+2],v=s[l+3],_=u[d+0],E=u[d+1],A=u[d+2],O=u[d+3];if(v!==O||p!==_||m!==E||x!==A){let b=p*_+m*E+x*A+v*O;b<0&&(_=-_,E=-E,A=-A,O=-O,b=-b);let y=1-h;if(b<.9995){const C=Math.acos(b),z=Math.sin(C);y=Math.sin(y*C)/z,h=Math.sin(h*C)/z,p=p*y+_*h,m=m*y+E*h,x=x*y+A*h,v=v*y+O*h}else{p=p*y+_*h,m=m*y+E*h,x=x*y+A*h,v=v*y+O*h;const C=1/Math.sqrt(p*p+m*m+x*x+v*v);p*=C,m*=C,x*=C,v*=C}}e[i]=p,e[i+1]=m,e[i+2]=x,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],p=s[l+1],m=s[l+2],x=s[l+3],v=u[d],_=u[d+1],E=u[d+2],A=u[d+3];return e[i]=h*A+x*v+p*E-m*_,e[i+1]=p*A+x*_+m*v-h*E,e[i+2]=m*A+x*E+h*_-p*v,e[i+3]=x*A-h*v-p*_-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(s/2),x=h(l/2),v=h(u/2),_=p(s/2),E=p(l/2),A=p(u/2);switch(d){case"XYZ":this._x=_*x*v+m*E*A,this._y=m*E*v-_*x*A,this._z=m*x*A+_*E*v,this._w=m*x*v-_*E*A;break;case"YXZ":this._x=_*x*v+m*E*A,this._y=m*E*v-_*x*A,this._z=m*x*A-_*E*v,this._w=m*x*v+_*E*A;break;case"ZXY":this._x=_*x*v-m*E*A,this._y=m*E*v+_*x*A,this._z=m*x*A+_*E*v,this._w=m*x*v-_*E*A;break;case"ZYX":this._x=_*x*v-m*E*A,this._y=m*E*v+_*x*A,this._z=m*x*A-_*E*v,this._w=m*x*v+_*E*A;break;case"YZX":this._x=_*x*v+m*E*A,this._y=m*E*v+_*x*A,this._z=m*x*A-_*E*v,this._w=m*x*v-_*E*A;break;case"XZY":this._x=_*x*v-m*E*A,this._y=m*E*v-_*x*A,this._z=m*x*A+_*E*v,this._w=m*x*v+_*E*A;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],p=i[9],m=i[2],x=i[6],v=i[10],_=s+h+v;if(_>0){const E=.5/Math.sqrt(_+1);this._w=.25/E,this._x=(x-p)*E,this._y=(u-m)*E,this._z=(d-l)*E}else if(s>h&&s>v){const E=2*Math.sqrt(1+s-h-v);this._w=(x-p)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(u+m)/E}else if(h>v){const E=2*Math.sqrt(1+h-s-v);this._w=(u-m)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(p+x)/E}else{const E=2*Math.sqrt(1+v-s-h);this._w=(d-l)/E,this._x=(u+m)/E,this._y=(p+x)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,p=i._y,m=i._z,x=i._w;return this._x=s*x+d*h+l*m-u*p,this._y=l*x+d*p+u*h-s*m,this._z=u*x+d*m+s*p-l*h,this._w=d*x-s*h-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,u=-u,d=-d,h=-h);let p=1-i;if(h<.9995){const m=Math.acos(h),x=Math.sin(m);p=Math.sin(p*m)/x,i=Math.sin(i*m)/x,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const n0=class n0{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Ax.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Ax.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*s),x=2*(h*i-u*l),v=2*(u*s-d*i);return this.x=i+p*m+d*v-h*x,this.y=s+p*x+h*m-u*v,this.z=l+p*v+u*x-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=kt(this.x,e.x,i.x),this.y=kt(this.y,e.y,i.y),this.z=kt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=kt(this.x,e,i),this.y=kt(this.y,e,i),this.z=kt(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(kt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-u*h,this.y=u*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return fp.copy(this).projectOnVector(e),this.sub(fp)}reflect(e){return this.sub(fp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(kt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};n0.prototype.isVector3=!0;let oe=n0;const fp=new oe,Ax=new Bo,i0=class i0{constructor(e,i,s,l,u,d,h,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,m)}set(e,i,s,l,u,d,h,p,m){const x=this.elements;return x[0]=e,x[1]=l,x[2]=h,x[3]=i,x[4]=u,x[5]=p,x[6]=s,x[7]=d,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],x=s[4],v=s[7],_=s[2],E=s[5],A=s[8],O=l[0],b=l[3],y=l[6],C=l[1],z=l[4],w=l[7],I=l[2],N=l[5],M=l[8];return u[0]=d*O+h*C+p*I,u[3]=d*b+h*z+p*N,u[6]=d*y+h*w+p*M,u[1]=m*O+x*C+v*I,u[4]=m*b+x*z+v*N,u[7]=m*y+x*w+v*M,u[2]=_*O+E*C+A*I,u[5]=_*b+E*z+A*N,u[8]=_*y+E*w+A*M,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],m=e[7],x=e[8];return i*d*x-i*h*m-s*u*x+s*h*p+l*u*m-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],m=e[7],x=e[8],v=x*d-h*m,_=h*p-x*u,E=m*u-d*p,A=i*v+s*_+l*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const O=1/A;return e[0]=v*O,e[1]=(l*m-x*s)*O,e[2]=(h*s-l*d)*O,e[3]=_*O,e[4]=(x*i-l*p)*O,e[5]=(l*u-h*i)*O,e[6]=E*O,e[7]=(s*p-m*i)*O,e[8]=(d*i-s*u)*O,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(e,i){return uf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dp.makeScale(e,i)),this}rotate(e){return uf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dp.makeRotation(-e)),this}translate(e,i){return uf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};i0.prototype.isMatrix3=!0;let bt=i0;const dp=new bt,Cx=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wx=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y2(){const o={enabled:!0,workingColorSpace:mf,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Kt&&(l.r=Ya(l.r),l.g=Ya(l.g),l.b=Ya(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Kt&&(l.r=Do(l.r),l.g=Do(l.g),l.b=Do(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Us?gf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[mf]:{primaries:e,whitePoint:s,transfer:gf,toXYZ:Cx,fromXYZ:wx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:s,transfer:Kt,toXYZ:Cx,fromXYZ:wx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),o}const Gt=y2();function Ya(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Do(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let co;class M2{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{co===void 0&&(co=vf("canvas")),co.width=e.width,co.height=e.height;const l=co.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=co}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=vf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Ya(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ya(i[s]/255)*255):i[s]=Ya(i[s]);return{data:i,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let b2=0;class jm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(hp(l[d].image)):u.push(hp(l[d]))}else u=hp(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function hp(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?M2.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}let E2=0;const pp=new oe;class ei extends vr{constructor(e=ei.DEFAULT_IMAGE,i=ei.DEFAULT_MAPPING,s=Wa,l=Wa,u=_i,d=Ps,h=Ma,p=Ui,m=ei.DEFAULT_ANISOTROPY,x=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=_r(),this.name="",this.source=new jm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pp).x}get height(){return this.source.getSize(pp).y}get depth(){return this.source.getSize(pp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){Mt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Mt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==US)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jl:e.x=e.x-Math.floor(e.x);break;case Wa:e.x=e.x<0?0:1;break;case Zp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jl:e.y=e.y-Math.floor(e.y);break;case Wa:e.y=e.y<0?0:1;break;case Zp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=US;ei.DEFAULT_ANISOTROPY=1;const a0=class a0{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,m=p[0],x=p[4],v=p[8],_=p[1],E=p[5],A=p[9],O=p[2],b=p[6],y=p[10];if(Math.abs(x-_)<.01&&Math.abs(v-O)<.01&&Math.abs(A-b)<.01){if(Math.abs(x+_)<.1&&Math.abs(v+O)<.1&&Math.abs(A+b)<.1&&Math.abs(m+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(m+1)/2,w=(E+1)/2,I=(y+1)/2,N=(x+_)/4,M=(v+O)/4,R=(A+b)/4;return z>w&&z>I?z<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(z),l=N/s,u=M/s):w>I?w<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(w),s=N/l,u=R/l):I<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(I),s=M/u,l=R/u),this.set(s,l,u,i),this}let C=Math.sqrt((b-A)*(b-A)+(v-O)*(v-O)+(_-x)*(_-x));return Math.abs(C)<.001&&(C=1),this.x=(b-A)/C,this.y=(v-O)/C,this.z=(_-x)/C,this.w=Math.acos((m+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=kt(this.x,e.x,i.x),this.y=kt(this.y,e.y,i.y),this.z=kt(this.z,e.z,i.z),this.w=kt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=kt(this.x,e,i),this.y=kt(this.y,e,i),this.z=kt(this.z,e,i),this.w=kt(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(kt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};a0.prototype.isVector4=!0;let _n=a0;class T2 extends vr{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new _n(0,0,e,i),this.scissorTest=!1,this.viewport=new _n(0,0,e,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new ei({width:e,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new jm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends T2{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class YS extends ei{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class A2 extends ei{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const yf=class yf{constructor(e,i,s,l,u,d,h,p,m,x,v,_,E,A,O,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,m,x,v,_,E,A,O,b)}set(e,i,s,l,u,d,h,p,m,x,v,_,E,A,O,b){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=d,y[9]=h,y[13]=p,y[2]=m,y[6]=x,y[10]=v,y[14]=_,y[3]=E,y[7]=A,y[11]=O,y[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/uo.setFromMatrixColumn(e,0).length(),u=1/uo.setFromMatrixColumn(e,1).length(),d=1/uo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),x=Math.cos(u),v=Math.sin(u);if(e.order==="XYZ"){const _=d*x,E=d*v,A=h*x,O=h*v;i[0]=p*x,i[4]=-p*v,i[8]=m,i[1]=E+A*m,i[5]=_-O*m,i[9]=-h*p,i[2]=O-_*m,i[6]=A+E*m,i[10]=d*p}else if(e.order==="YXZ"){const _=p*x,E=p*v,A=m*x,O=m*v;i[0]=_+O*h,i[4]=A*h-E,i[8]=d*m,i[1]=d*v,i[5]=d*x,i[9]=-h,i[2]=E*h-A,i[6]=O+_*h,i[10]=d*p}else if(e.order==="ZXY"){const _=p*x,E=p*v,A=m*x,O=m*v;i[0]=_-O*h,i[4]=-d*v,i[8]=A+E*h,i[1]=E+A*h,i[5]=d*x,i[9]=O-_*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const _=d*x,E=d*v,A=h*x,O=h*v;i[0]=p*x,i[4]=A*m-E,i[8]=_*m+O,i[1]=p*v,i[5]=O*m+_,i[9]=E*m-A,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const _=d*p,E=d*m,A=h*p,O=h*m;i[0]=p*x,i[4]=O-_*v,i[8]=A*v+E,i[1]=v,i[5]=d*x,i[9]=-h*x,i[2]=-m*x,i[6]=E*v+A,i[10]=_-O*v}else if(e.order==="XZY"){const _=d*p,E=d*m,A=h*p,O=h*m;i[0]=p*x,i[4]=-v,i[8]=m*x,i[1]=_*v+O,i[5]=d*x,i[9]=E*v-A,i[2]=A*v-E,i[6]=h*x,i[10]=O*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C2,e,w2)}lookAt(e,i,s){const l=this.elements;return Ni.subVectors(e,i),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Cs.crossVectors(s,Ni),Cs.lengthSq()===0&&(Math.abs(s.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Cs.crossVectors(s,Ni)),Cs.normalize(),wu.crossVectors(Ni,Cs),l[0]=Cs.x,l[4]=wu.x,l[8]=Ni.x,l[1]=Cs.y,l[5]=wu.y,l[9]=Ni.y,l[2]=Cs.z,l[6]=wu.z,l[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],x=s[1],v=s[5],_=s[9],E=s[13],A=s[2],O=s[6],b=s[10],y=s[14],C=s[3],z=s[7],w=s[11],I=s[15],N=l[0],M=l[4],R=l[8],H=l[12],F=l[1],k=l[5],G=l[9],$=l[13],j=l[2],J=l[6],X=l[10],q=l[14],ie=l[3],Y=l[7],le=l[11],_e=l[15];return u[0]=d*N+h*F+p*j+m*ie,u[4]=d*M+h*k+p*J+m*Y,u[8]=d*R+h*G+p*X+m*le,u[12]=d*H+h*$+p*q+m*_e,u[1]=x*N+v*F+_*j+E*ie,u[5]=x*M+v*k+_*J+E*Y,u[9]=x*R+v*G+_*X+E*le,u[13]=x*H+v*$+_*q+E*_e,u[2]=A*N+O*F+b*j+y*ie,u[6]=A*M+O*k+b*J+y*Y,u[10]=A*R+O*G+b*X+y*le,u[14]=A*H+O*$+b*q+y*_e,u[3]=C*N+z*F+w*j+I*ie,u[7]=C*M+z*k+w*J+I*Y,u[11]=C*R+z*G+w*X+I*le,u[15]=C*H+z*$+w*q+I*_e,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],p=e[9],m=e[13],x=e[2],v=e[6],_=e[10],E=e[14],A=e[3],O=e[7],b=e[11],y=e[15],C=p*E-m*_,z=h*E-m*v,w=h*_-p*v,I=d*E-m*x,N=d*_-p*x,M=d*v-h*x;return i*(O*C-b*z+y*w)-s*(A*C-b*I+y*N)+l*(A*z-O*I+y*M)-u*(A*w-O*N+b*M)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],d=e[5],h=e[9],p=e[2],m=e[6],x=e[10];return i*(d*x-h*m)-s*(u*x-h*p)+l*(u*m-d*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],m=e[7],x=e[8],v=e[9],_=e[10],E=e[11],A=e[12],O=e[13],b=e[14],y=e[15],C=i*h-s*d,z=i*p-l*d,w=i*m-u*d,I=s*p-l*h,N=s*m-u*h,M=l*m-u*p,R=x*O-v*A,H=x*b-_*A,F=x*y-E*A,k=v*b-_*O,G=v*y-E*O,$=_*y-E*b,j=C*$-z*G+w*k+I*F-N*H+M*R;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const J=1/j;return e[0]=(h*$-p*G+m*k)*J,e[1]=(l*G-s*$-u*k)*J,e[2]=(O*M-b*N+y*I)*J,e[3]=(_*N-v*M-E*I)*J,e[4]=(p*F-d*$-m*H)*J,e[5]=(i*$-l*F+u*H)*J,e[6]=(b*w-A*M-y*z)*J,e[7]=(x*M-_*w+E*z)*J,e[8]=(d*G-h*F+m*R)*J,e[9]=(s*F-i*G-u*R)*J,e[10]=(A*N-O*w+y*C)*J,e[11]=(v*w-x*N-E*C)*J,e[12]=(h*H-d*k-p*R)*J,e[13]=(i*k-s*H+l*R)*J,e[14]=(O*z-A*I-b*C)*J,e[15]=(x*I-v*z+_*C)*J,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,p=e.z,m=u*d,x=u*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,x*h+s,x*p-l*d,0,m*p-l*h,x*p+l*d,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,p=i._w,m=u+u,x=d+d,v=h+h,_=u*m,E=u*x,A=u*v,O=d*x,b=d*v,y=h*v,C=p*m,z=p*x,w=p*v,I=s.x,N=s.y,M=s.z;return l[0]=(1-(O+y))*I,l[1]=(E+w)*I,l[2]=(A-z)*I,l[3]=0,l[4]=(E-w)*N,l[5]=(1-(_+y))*N,l[6]=(b+C)*N,l[7]=0,l[8]=(A+z)*M,l[9]=(b-C)*M,l[10]=(1-(_+O))*M,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=uo.set(l[0],l[1],l[2]).length();const h=uo.set(l[4],l[5],l[6]).length(),p=uo.set(l[8],l[9],l[10]).length();u<0&&(d=-d),na.copy(this);const m=1/d,x=1/h,v=1/p;return na.elements[0]*=m,na.elements[1]*=m,na.elements[2]*=m,na.elements[4]*=x,na.elements[5]*=x,na.elements[6]*=x,na.elements[8]*=v,na.elements[9]*=v,na.elements[10]*=v,i.setFromRotationMatrix(na),s.x=d,s.y=h,s.z=p,this}makePerspective(e,i,s,l,u,d,h=sa,p=!1){const m=this.elements,x=2*u/(i-e),v=2*u/(s-l),_=(i+e)/(i-e),E=(s+l)/(s-l);let A,O;if(p)A=u/(d-u),O=d*u/(d-u);else if(h===sa)A=-(d+u)/(d-u),O=-2*d*u/(d-u);else if(h===ec)A=-d/(d-u),O=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=x,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=v,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=A,m[14]=O,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=sa,p=!1){const m=this.elements,x=2/(i-e),v=2/(s-l),_=-(i+e)/(i-e),E=-(s+l)/(s-l);let A,O;if(p)A=1/(d-u),O=d/(d-u);else if(h===sa)A=-2/(d-u),O=-(d+u)/(d-u);else if(h===ec)A=-1/(d-u),O=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=x,m[4]=0,m[8]=0,m[12]=_,m[1]=0,m[5]=v,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=A,m[14]=O,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};yf.prototype.isMatrix4=!0;let pn=yf;const uo=new oe,na=new pn,C2=new oe(0,0,0),w2=new oe(1,1,1),Cs=new oe,wu=new oe,Ni=new oe,Rx=new pn,Nx=new Bo;class Hs{constructor(e=0,i=0,s=0,l=Hs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],p=l[1],m=l[5],x=l[9],v=l[2],_=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,E),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(kt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-kt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,E),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-x,E),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Rx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Nx.setFromEuler(this),this.setFromQuaternion(Nx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hs.DEFAULT_ORDER="XYZ";class ZS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let R2=0;const Dx=new oe,fo=new Bo,Ga=new pn,Ru=new oe,Fl=new oe,N2=new oe,D2=new Bo,Lx=new oe(1,0,0),Ux=new oe(0,1,0),Ox=new oe(0,0,1),Px={type:"added"},L2={type:"removed"},ho={type:"childadded",child:null},mp={type:"childremoved",child:null};class Gn extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();const e=new oe,i=new Hs,s=new Bo,l=new oe(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new pn},normalMatrix:{value:new bt}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=Gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ZS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return fo.setFromAxisAngle(e,i),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,i){return fo.setFromAxisAngle(e,i),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(Lx,e)}rotateY(e){return this.rotateOnAxis(Ux,e)}rotateZ(e){return this.rotateOnAxis(Ox,e)}translateOnAxis(e,i){return Dx.copy(e).applyQuaternion(this.quaternion),this.position.add(Dx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Lx,e)}translateY(e){return this.translateOnAxis(Ux,e)}translateZ(e){return this.translateOnAxis(Ox,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ga.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Ru.copy(e):Ru.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ga.lookAt(Fl,Ru,this.up):Ga.lookAt(Ru,Fl,this.up),this.quaternion.setFromRotationMatrix(Ga),l&&(Ga.extractRotation(l.matrixWorld),fo.setFromRotationMatrix(Ga),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(qt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Px),ho.child=e,this.dispatchEvent(ho),ho.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(L2),mp.child=e,this.dispatchEvent(mp),mp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Px),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,e,N2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,D2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,x=p.length;m<x;m++){const v=p[m];u(e.shapes,v)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(u(e.materials,this.material[p]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),x=d(e.images),v=d(e.shapes),_=d(e.skeletons),E=d(e.animations),A=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),v.length>0&&(s.shapes=v),_.length>0&&(s.skeletons=_),E.length>0&&(s.animations=E),A.length>0&&(s.nodes=A)}return s.object=l,s;function d(h){const p=[];for(const m in h){const x=h[m];delete x.metadata,p.push(x)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Gn.DEFAULT_UP=new oe(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oi extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const U2={type:"move"};class gp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const O of e.hand.values()){const b=i.getJointPose(O,s),y=this._getHandJoint(m,O);b!==null&&(y.matrix.fromArray(b.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=b.radius),y.visible=b!==null}const x=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],_=x.position.distanceTo(v.position),E=.02,A=.005;m.inputState.pinching&&_>E+A?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&_<=E-A&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(U2)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new oi;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const QS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Nu={h:0,s:0,l:0};function vp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class At{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Gt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Gt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Gt.workingColorSpace){if(e=x2(e,1),i=kt(i,0,1),s=kt(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=vp(d,u,e+1/3),this.g=vp(d,u,e),this.b=vp(d,u,e-1/3)}return Gt.colorSpaceToWorking(this,l),this}setStyle(e,i=vi){function s(u){u!==void 0&&parseFloat(u)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:Mt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=vi){const s=QS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Gt.workingToColorSpace($n.copy(this),e),Math.round(kt($n.r*255,0,255))*65536+Math.round(kt($n.g*255,0,255))*256+Math.round(kt($n.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Gt.workingColorSpace){Gt.workingToColorSpace($n.copy(this),i);const s=$n.r,l=$n.g,u=$n.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let p,m;const x=(h+d)/2;if(h===d)p=0,m=0;else{const v=d-h;switch(m=x<=.5?v/(d+h):v/(2-d-h),d){case s:p=(l-u)/v+(l<u?6:0);break;case l:p=(u-s)/v+2;break;case u:p=(s-l)/v+4;break}p/=6}return e.h=p,e.s=m,e.l=x,e}getRGB(e,i=Gt.workingColorSpace){return Gt.workingToColorSpace($n.copy(this),i),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=vi){Gt.workingToColorSpace($n.copy(this),e);const i=$n.r,s=$n.g,l=$n.b;return e!==vi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+i,ws.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ws),e.getHSL(Nu);const s=up(ws.h,Nu.h,i),l=up(ws.s,Nu.s,i),u=up(ws.l,Nu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new At;At.NAMES=QS;class Xm{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new At(e),this.near=i,this.far=s}clone(){return new Xm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class O2 extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hs,this.environmentIntensity=1,this.environmentRotation=new Hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ia=new oe,ka=new oe,_p=new oe,Va=new oe,po=new oe,mo=new oe,zx=new oe,xp=new oe,Sp=new oe,yp=new oe,Mp=new _n,bp=new _n,Ep=new _n;class Yi{constructor(e=new oe,i=new oe,s=new oe){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),ia.subVectors(e,i),l.cross(ia);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){ia.subVectors(l,i),ka.subVectors(s,i),_p.subVectors(e,i);const d=ia.dot(ia),h=ia.dot(ka),p=ia.dot(_p),m=ka.dot(ka),x=ka.dot(_p),v=d*m-h*h;if(v===0)return u.set(0,0,0),null;const _=1/v,E=(m*p-h*x)*_,A=(d*x-h*p)*_;return u.set(1-E-A,A,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Va)===null?!1:Va.x>=0&&Va.y>=0&&Va.x+Va.y<=1}static getInterpolation(e,i,s,l,u,d,h,p){return this.getBarycoord(e,i,s,l,Va)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Va.x),p.addScaledVector(d,Va.y),p.addScaledVector(h,Va.z),p)}static getInterpolatedAttribute(e,i,s,l,u,d){return Mp.setScalar(0),bp.setScalar(0),Ep.setScalar(0),Mp.fromBufferAttribute(e,i),bp.fromBufferAttribute(e,s),Ep.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Mp,u.x),d.addScaledVector(bp,u.y),d.addScaledVector(Ep,u.z),d}static isFrontFacing(e,i,s,l){return ia.subVectors(s,i),ka.subVectors(e,i),ia.cross(ka).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),ka.subVectors(this.a,this.b),ia.cross(ka).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Yi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Yi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;po.subVectors(l,s),mo.subVectors(u,s),xp.subVectors(e,s);const p=po.dot(xp),m=mo.dot(xp);if(p<=0&&m<=0)return i.copy(s);Sp.subVectors(e,l);const x=po.dot(Sp),v=mo.dot(Sp);if(x>=0&&v<=x)return i.copy(l);const _=p*v-x*m;if(_<=0&&p>=0&&x<=0&&p-x>0)return d=p/(p-x),i.copy(s).addScaledVector(po,d);yp.subVectors(e,u);const E=po.dot(yp),A=mo.dot(yp);if(A>=0&&E<=A)return i.copy(u);const O=E*m-p*A;if(O<=0&&m>=0&&A<=0)return h=m/(m-A),i.copy(s).addScaledVector(mo,h);const b=x*A-E*v;if(b<=0&&v-x>=0&&E-A>=0)return zx.subVectors(u,l),h=(v-x)/(v-x+(E-A)),i.copy(l).addScaledVector(zx,h);const y=1/(b+O+_);return d=O*y,h=_*y,i.copy(s).addScaledVector(po,d).addScaledVector(mo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class sc{constructor(e=new oe(1/0,1/0,1/0),i=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(aa.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(aa.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=aa.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,aa):aa.fromBufferAttribute(u,d),aa.applyMatrix4(e.matrixWorld),this.expandByPoint(aa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Du.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Du.copy(s.boundingBox)),Du.applyMatrix4(e.matrixWorld),this.union(Du)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,aa),aa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hl),Lu.subVectors(this.max,Hl),go.subVectors(e.a,Hl),vo.subVectors(e.b,Hl),_o.subVectors(e.c,Hl),Rs.subVectors(vo,go),Ns.subVectors(_o,vo),lr.subVectors(go,_o);let i=[0,-Rs.z,Rs.y,0,-Ns.z,Ns.y,0,-lr.z,lr.y,Rs.z,0,-Rs.x,Ns.z,0,-Ns.x,lr.z,0,-lr.x,-Rs.y,Rs.x,0,-Ns.y,Ns.x,0,-lr.y,lr.x,0];return!Tp(i,go,vo,_o,Lu)||(i=[1,0,0,0,1,0,0,0,1],!Tp(i,go,vo,_o,Lu))?!1:(Uu.crossVectors(Rs,Ns),i=[Uu.x,Uu.y,Uu.z],Tp(i,go,vo,_o,Lu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,aa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(aa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ja[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ja[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ja[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ja[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ja[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ja[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ja[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ja[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ja),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ja=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],aa=new oe,Du=new sc,go=new oe,vo=new oe,_o=new oe,Rs=new oe,Ns=new oe,lr=new oe,Hl=new oe,Lu=new oe,Uu=new oe,cr=new oe;function Tp(o,e,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){cr.fromArray(o,u);const h=l.x*Math.abs(cr.x)+l.y*Math.abs(cr.y)+l.z*Math.abs(cr.z),p=e.dot(cr),m=i.dot(cr),x=s.dot(cr);if(Math.max(-Math.max(p,m,x),Math.min(p,m,x))>h)return!1}return!0}const Rn=new oe,Ou=new rt;let P2=0;class Bs extends vr{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P2++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=jS,this.updateRanges=[],this.gpuType=ya,this.version=0,this._normalizationScale=e!==void 0?bf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Ou.fromBufferAttribute(this,i),Ou.applyMatrix3(e),this.setXY(i,Ou.x,Ou.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyMatrix3(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyMatrix4(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.applyNormalMatrix(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Rn.fromBufferAttribute(this,i),Rn.transformDirection(e),this.setXYZ(i,Rn.x,Rn.y,Rn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):WS(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):qS(e,this.array)}}class KS extends Bs{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class JS extends Bs{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class sn extends Bs{constructor(e,i,s){super(new Float32Array(e),i,s)}}const z2=new sc,Gl=new oe,Ap=new oe;class Wm{constructor(e=new oe,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):z2.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gl.subVectors(e,this.center);const i=Gl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Gl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ap.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gl.copy(e.center).add(Ap)),this.expandByPoint(Gl.copy(e.center).sub(Ap))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let I2=0;const Xi=new pn,Cp=new Gn,xo=new oe,Di=new sc,kl=new sc,Fn=new oe;class ci extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m2(e)?JS:KS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new bt().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,i,s){return Xi.makeTranslation(e,i,s),this.applyMatrix4(Xi),this}scale(e,i,s){return Xi.makeScale(e,i,s),this.applyMatrix4(Xi),this}lookAt(e){return Cp.lookAt(e),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new sn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Di.setFromBufferAttribute(u),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const s=this.boundingSphere.center;if(Di.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];kl.setFromBufferAttribute(h),this.morphTargetsRelative?(Fn.addVectors(Di.min,kl.min),Di.expandByPoint(Fn),Fn.addVectors(Di.max,kl.max),Di.expandByPoint(Fn)):(Di.expandByPoint(kl.min),Di.expandByPoint(kl.max))}Di.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)Fn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Fn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],p=this.morphTargetsRelative;for(let m=0,x=h.count;m<x;m++)Fn.fromBufferAttribute(h,m),p&&(xo.fromBufferAttribute(e,m),Fn.add(xo)),l=Math.max(l,s.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new Bs(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],p=[],m=new Uint8Array(s.count);for(let H=0;H<s.count;H++)h[H]=new oe,p[H]=new oe;const x=new oe,v=new oe,_=new oe,E=new rt,A=new rt,O=new rt,b=new oe,y=new oe;function C(H,F,k){m[H]=m[F]=m[k]=1,x.fromBufferAttribute(s,H),v.fromBufferAttribute(s,F),_.fromBufferAttribute(s,k),E.fromBufferAttribute(u,H),A.fromBufferAttribute(u,F),O.fromBufferAttribute(u,k),v.sub(x),_.sub(x),A.sub(E),O.sub(E);const G=1/(A.x*O.y-O.x*A.y);isFinite(G)&&(b.copy(v).multiplyScalar(O.y).addScaledVector(_,-A.y).multiplyScalar(G),y.copy(_).multiplyScalar(A.x).addScaledVector(v,-O.x).multiplyScalar(G),h[H].add(b),h[F].add(b),h[k].add(b),p[H].add(y),p[F].add(y),p[k].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let H=0,F=z.length;H<F;++H){const k=z[H],G=k.start,$=k.count;for(let j=G,J=G+$;j<J;j+=3)C(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const w=new oe,I=new oe,N=new oe,M=new oe;function R(H){N.fromBufferAttribute(l,H),M.copy(N);const F=h[H];w.copy(F),w.sub(N.multiplyScalar(N.dot(F))).normalize(),I.crossVectors(M,F);const G=I.dot(p[H])<0?-1:1;d.setXYZW(H,w.x,w.y,w.z,G)}for(let H=0,F=s.count;H<F;++H)m[H]&&R(H);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Bs(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,E=s.count;_<E;_++)s.setXYZ(_,0,0,0);const l=new oe,u=new oe,d=new oe,h=new oe,p=new oe,m=new oe,x=new oe,v=new oe;if(e)for(let _=0,E=e.count;_<E;_+=3){const A=e.getX(_+0),O=e.getX(_+1),b=e.getX(_+2);l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,O),d.fromBufferAttribute(i,b),x.subVectors(d,u),v.subVectors(l,u),x.cross(v),h.fromBufferAttribute(s,A),p.fromBufferAttribute(s,O),m.fromBufferAttribute(s,b),h.add(x),p.add(x),m.add(x),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(O,p.x,p.y,p.z),s.setXYZ(b,m.x,m.y,m.z)}else for(let _=0,E=i.count;_<E;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),x.subVectors(d,u),v.subVectors(l,u),x.cross(v),s.setXYZ(_+0,x.x,x.y,x.z),s.setXYZ(_+1,x.x,x.y,x.z),s.setXYZ(_+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Fn.fromBufferAttribute(e,i),Fn.normalize(),e.setXYZ(i,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(h,p){const m=h.array,x=h.itemSize,v=h.normalized,_=new m.constructor(p.length*x);let E=0,A=0;for(let O=0,b=p.length;O<b;O++){h.isInterleavedBufferAttribute?E=p[O]*h.data.stride+h.offset:E=p[O]*x;for(let y=0;y<x;y++)_[A++]=m[E++]}return new Bs(_,x,v)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ci,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,s);i.setAttribute(h,m)}const u=this.morphAttributes;for(const h in u){const p=[],m=u[h];for(let x=0,v=m.length;x<v;x++){const _=m[x],E=e(_,s);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],x=[];for(let v=0,_=m.length;v<_;v++){const E=m[v];x.push(E.toJSON(e.data))}x.length>0&&(l[p]=x,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const m in l){const x=l[m];this.setAttribute(m,x.clone(i))}const u=e.morphAttributes;for(const m in u){const x=[],v=u[m];for(let _=0,E=v.length;_<E;_++)x.push(v[_].clone(i));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,x=d.length;m<x;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class B2{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=jS,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=Ix(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(e.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=Ix(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function Ix(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=_r()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}const si=new oe;class xf{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=e!==void 0?bf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)si.fromBufferAttribute(this,i),si.applyMatrix4(e),this.setXYZ(i,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)si.fromBufferAttribute(this,i),si.applyNormalMatrix(e),this.setXYZ(i,si.x,si.y,si.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)si.fromBufferAttribute(this,i),si.transformDirection(e),this.setXYZ(i,si.x,si.y,si.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=u,this}clone(e){if(e===void 0){_f("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new Bs(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_f("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):WS(e,this.data.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):qS(e,this.data.array)}}const wp=new oe,F2=new oe,H2=new bt;class Ls{constructor(e=new oe(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=wp.subVectors(s,i).cross(F2.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(wp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||H2.getNormalMatrix(e),l=this.coplanarPoint(wp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let G2=0;class Fo extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Zl,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=NS,this.blendDst=DS,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ql,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lp,this.stencilZFail=lp,this.stencilZPass=lp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){Mt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Mt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new At().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Ls().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new rt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class $S extends Fo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let So;const Vl=new oe,yo=new oe,Mo=new oe,bo=new rt,jl=new rt,e1=new pn,Pu=new oe,Xl=new oe,zu=new oe,Bx=new rt,Rp=new rt,Fx=new rt;class k2 extends Gn{constructor(e=new $S){if(super(),this.isSprite=!0,this.type="Sprite",So===void 0){So=new ci;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new B2(i,5);So.setIndex([0,1,2,0,2,3]),So.setAttribute("position",new xf(s,3,0,!1)),So.setAttribute("uv",new xf(s,2,3,!1))}this.geometry=So,this.material=e,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,i){e.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),e1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-Mo.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const d=this.center;Iu(Pu.set(-.5,-.5,0),Mo,d,yo,l,u),Iu(Xl.set(.5,-.5,0),Mo,d,yo,l,u),Iu(zu.set(.5,.5,0),Mo,d,yo,l,u),Bx.set(0,0),Rp.set(1,0),Fx.set(1,1);let h=e.ray.intersectTriangle(Pu,Xl,zu,!1,Vl);if(h===null&&(Iu(Xl.set(-.5,.5,0),Mo,d,yo,l,u),Rp.set(0,1),h=e.ray.intersectTriangle(Pu,zu,Xl,!1,Vl),h===null))return;const p=e.ray.origin.distanceTo(Vl);p<e.near||p>e.far||i.push({distance:p,point:Vl.clone(),uv:Yi.getInterpolation(Vl,Pu,Xl,zu,Bx,Rp,Fx,new rt),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const i=super.toJSON(e);return i.object.center=this.center.toArray(),i}}function Iu(o,e,i,s,l,u){bo.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(jl.x=u*bo.x-l*bo.y,jl.y=l*bo.x+u*bo.y):jl.copy(bo),o.copy(e),o.x+=jl.x,o.y+=jl.y,o.applyMatrix4(e1)}const Xa=new oe,Np=new oe,Bu=new oe,Fu=new oe;class V2{constructor(e=new oe,i=new oe(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Xa.copy(this.origin).addScaledVector(this.direction,i),Xa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Np.copy(e).add(i).multiplyScalar(.5),Bu.copy(i).sub(e).normalize(),Fu.copy(this.origin).sub(Np);const u=e.distanceTo(i)*.5,d=-this.direction.dot(Bu),h=Fu.dot(this.direction),p=-Fu.dot(Bu),m=Fu.lengthSq(),x=Math.abs(1-d*d);let v,_,E,A;if(x>0)if(v=d*p-h,_=d*h-p,A=u*x,v>=0)if(_>=-A)if(_<=A){const O=1/x;v*=O,_*=O,E=v*(v+d*_+2*h)+_*(d*v+_+2*p)+m}else _=u,v=Math.max(0,-(d*_+h)),E=-v*v+_*(_+2*p)+m;else _=-u,v=Math.max(0,-(d*_+h)),E=-v*v+_*(_+2*p)+m;else _<=-A?(v=Math.max(0,-(-d*u+h)),_=v>0?-u:Math.min(Math.max(-u,-p),u),E=-v*v+_*(_+2*p)+m):_<=A?(v=0,_=Math.min(Math.max(-u,-p),u),E=_*(_+2*p)+m):(v=Math.max(0,-(d*u+h)),_=v>0?u:Math.min(Math.max(-u,-p),u),E=-v*v+_*(_+2*p)+m);else _=d>0?-u:u,v=Math.max(0,-(d*_+h)),E=-v*v+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Np).addScaledVector(Bu,_),E}intersectSphere(e,i){if(e.radius<0)return null;Xa.subVectors(e.center,this.origin);const s=Xa.dot(this.direction),l=Xa.dot(Xa)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,p;const m=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,_=this.origin;return m>=0?(s=(e.min.x-_.x)*m,l=(e.max.x-_.x)*m):(s=(e.max.x-_.x)*m,l=(e.min.x-_.x)*m),x>=0?(u=(e.min.y-_.y)*x,d=(e.max.y-_.y)*x):(u=(e.max.y-_.y)*x,d=(e.min.y-_.y)*x),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),v>=0?(h=(e.min.z-_.z)*v,p=(e.max.z-_.z)*v):(h=(e.max.z-_.z)*v,p=(e.min.z-_.z)*v),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Xa)!==null}intersectTriangle(e,i,s,l,u){const d=this.origin,h=this.direction,p=h.x,m=h.y,x=h.z,v=e.x-d.x,_=e.y-d.y,E=e.z-d.z,A=i.x-d.x,O=i.y-d.y,b=i.z-d.z,y=s.x-d.x,C=s.y-d.y,z=s.z-d.z,w=Math.abs(p),I=Math.abs(m),N=Math.abs(x);let M,R,H,F,k,G,$,j,J,X,q,ie;if(w>=I&&w>=N?(H=p,G=v,J=A,ie=y,p>=0?(M=m,R=x,F=_,k=E,$=O,j=b,X=C,q=z):(M=x,R=m,F=E,k=_,$=b,j=O,X=z,q=C)):I>=N?(H=m,G=_,J=O,ie=C,m>=0?(M=x,R=p,F=E,k=v,$=b,j=A,X=z,q=y):(M=p,R=x,F=v,k=E,$=A,j=b,X=y,q=z)):(H=x,G=E,J=b,ie=z,x>=0?(M=p,R=m,F=v,k=_,$=A,j=O,X=y,q=C):(M=m,R=p,F=_,k=v,$=O,j=A,X=C,q=y)),H===0)return null;const Y=M/H,le=R/H,_e=1/H,Ue=F-Y*G,ct=k-le*G,P=$-Y*J,ee=j-le*J,Ee=X-Y*ie,Re=q-le*ie,Se=Ee*ee-Re*P,He=Ue*Re-ct*Ee,K=P*ct-ee*Ue;if(l){if(Se<0||He<0||K<0)return null}else if((Se<0||He<0||K<0)&&(Se>0||He>0||K>0))return null;const ae=Se+He+K;if(ae===0)return null;const Ne=_e*(Se*G+He*J+K*ie);return(ae>0?Ne<0:Ne>0)?null:this.at(Ne/ae,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ra extends Fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hs,this.combine=LS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hx=new pn,ur=new V2,Hu=new Wm,Gx=new oe,Gu=new oe,ku=new oe,Vu=new oe,Dp=new oe,ju=new oe,kx=new oe,Xu=new oe;class Pe extends Gn{constructor(e=new ci,i=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){ju.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const x=h[p],v=u[p];x!==0&&(Dp.fromBufferAttribute(v,e),d?ju.addScaledVector(Dp,x):ju.addScaledVector(Dp.sub(i),x))}i.add(ju)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Hu.copy(s.boundingSphere),Hu.applyMatrix4(u),ur.copy(e.ray).recast(e.near),!(Hu.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Hu,Gx)===null||ur.origin.distanceToSquared(Gx)>(e.far-e.near)**2))&&(Hx.copy(u).invert(),ur.copy(e.ray).applyMatrix4(Hx),!(s.boundingBox!==null&&ur.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ur)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,m=u.attributes.uv,x=u.attributes.uv1,v=u.attributes.normal,_=u.groups,E=u.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,O=_.length;A<O;A++){const b=_[A],y=d[b.materialIndex],C=Math.max(b.start,E.start),z=Math.min(h.count,Math.min(b.start+b.count,E.start+E.count));for(let w=C,I=z;w<I;w+=3){const N=h.getX(w),M=h.getX(w+1),R=h.getX(w+2);l=Wu(this,y,e,s,m,x,v,N,M,R),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const A=Math.max(0,E.start),O=Math.min(h.count,E.start+E.count);for(let b=A,y=O;b<y;b+=3){const C=h.getX(b),z=h.getX(b+1),w=h.getX(b+2);l=Wu(this,d,e,s,m,x,v,C,z,w),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let A=0,O=_.length;A<O;A++){const b=_[A],y=d[b.materialIndex],C=Math.max(b.start,E.start),z=Math.min(p.count,Math.min(b.start+b.count,E.start+E.count));for(let w=C,I=z;w<I;w+=3){const N=w,M=w+1,R=w+2;l=Wu(this,y,e,s,m,x,v,N,M,R),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const A=Math.max(0,E.start),O=Math.min(p.count,E.start+E.count);for(let b=A,y=O;b<y;b+=3){const C=b,z=b+1,w=b+2;l=Wu(this,d,e,s,m,x,v,C,z,w),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function j2(o,e,i,s,l,u,d,h){let p;if(e.side===li?p=s.intersectTriangle(d,u,l,!0,h):p=s.intersectTriangle(l,u,d,e.side===mr,h),p===null)return null;Xu.copy(h),Xu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Xu);return m<i.near||m>i.far?null:{distance:m,point:Xu.clone(),object:o}}function Wu(o,e,i,s,l,u,d,h,p,m){o.getVertexPosition(h,Gu),o.getVertexPosition(p,ku),o.getVertexPosition(m,Vu);const x=j2(o,e,i,s,Gu,ku,Vu,kx);if(x){const v=new oe;Yi.getBarycoord(kx,Gu,ku,Vu,v),l&&(x.uv=Yi.getInterpolatedAttribute(l,h,p,m,v,new rt)),u&&(x.uv1=Yi.getInterpolatedAttribute(u,h,p,m,v,new rt)),d&&(x.normal=Yi.getInterpolatedAttribute(d,h,p,m,v,new oe),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const _={a:h,b:p,c:m,normal:new oe,materialIndex:0};Yi.getNormal(Gu,ku,Vu,_.normal),x.face=_,x.barycoord=v}return x}class X2 extends ei{constructor(e=null,i=1,s=1,l,u,d,h,p,m=Qn,x=Qn,v,_){super(null,d,h,p,m,x,l,u,v,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fr=new Wm,W2=new rt(.5,.5),qu=new oe;class tc{constructor(e=new Ls,i=new Ls,s=new Ls,l=new Ls,u=new Ls,d=new Ls){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=sa,s=!1){const l=this.planes,u=e.elements,d=u[0],h=u[1],p=u[2],m=u[3],x=u[4],v=u[5],_=u[6],E=u[7],A=u[8],O=u[9],b=u[10],y=u[11],C=u[12],z=u[13],w=u[14],I=u[15];if(l[0].setComponents(m-d,E-x,y-A,I-C).normalize(),l[1].setComponents(m+d,E+x,y+A,I+C).normalize(),l[2].setComponents(m+h,E+v,y+O,I+z).normalize(),l[3].setComponents(m-h,E-v,y-O,I-z).normalize(),s)l[4].setComponents(p,_,b,w).normalize(),l[5].setComponents(m-p,E-_,y-b,I-w).normalize();else if(l[4].setComponents(m-p,E-_,y-b,I-w).normalize(),i===sa)l[5].setComponents(m+p,E+_,y+b,I+w).normalize();else if(i===ec)l[5].setComponents(p,_,b,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);const i=W2.distanceTo(e.center);return fr.radius=.7071067811865476+i,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(qu.x=l.normal.x>0?e.max.x:e.min.x,qu.y=l.normal.y>0?e.max.y:e.min.y,qu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(qu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Vx=new pn;class qm{constructor(){this.coordinateSystem=sa,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];Vx.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new tc),s[l].setFromProjectionMatrix(Vx,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new tc),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new qm().copy(this)}}class t1 extends ei{constructor(e=[],i=Lo,s,l,u,d,h,p,m,x){super(e,i,s,l,u,d,h,p,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class n1 extends ei{constructor(e,i,s,l,u,d,h,p,m){super(e,i,s,l,u,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oo extends ei{constructor(e,i,s=Ea,l,u,d,h=Qn,p=Qn,m,x=Fs,v=1){if(x!==Fs&&x!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:v};super(_,l,u,d,h,p,x,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class i1 extends Oo{constructor(e,i=Ea,s=Lo,l,u,d=Qn,h=Qn,p,m=Fs){const x={width:e,height:e,depth:1},v=[x,x,x,x,x,x];super(e,e,i,s,l,u,d,h,p,m),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class a1 extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gt extends ci{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],m=[],x=[],v=[];let _=0,E=0;A("z","y","x",-1,-1,s,i,e,d,u,0),A("z","y","x",1,-1,s,i,-e,d,u,1),A("x","z","y",1,1,e,s,i,l,d,2),A("x","z","y",1,-1,e,s,-i,l,d,3),A("x","y","z",1,-1,e,i,s,l,u,4),A("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(v,2));function A(O,b,y,C,z,w,I,N,M,R,H){const F=w/M,k=I/R,G=w/2,$=I/2,j=N/2,J=M+1,X=R+1;let q=0,ie=0;const Y=new oe;for(let le=0;le<X;le++){const _e=le*k-$;for(let Ue=0;Ue<J;Ue++){const ct=Ue*F-G;Y[O]=ct*C,Y[b]=_e*z,Y[y]=j,m.push(Y.x,Y.y,Y.z),Y[O]=0,Y[b]=0,Y[y]=N>0?1:-1,x.push(Y.x,Y.y,Y.z),v.push(Ue/M),v.push(1-le/R),q+=1}}for(let le=0;le<R;le++)for(let _e=0;_e<M;_e++){const Ue=_+_e+J*le,ct=_+_e+J*(le+1),P=_+(_e+1)+J*(le+1),ee=_+(_e+1)+J*le;p.push(Ue,ct,ee),p.push(ct,P,ee),ie+=6}h.addGroup(E,ie,H),E+=ie,_+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ym extends ci{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],d=[],h=[],p=[],m=new oe,x=new rt;d.push(0,0,0),h.push(0,0,1),p.push(.5,.5);for(let v=0,_=3;v<=i;v++,_+=3){const E=s+v/i*l;m.x=e*Math.cos(E),m.y=e*Math.sin(E),d.push(m.x,m.y,m.z),h.push(0,0,1),x.x=(d[_]/e+1)/2,x.y=(d[_+1]/e+1)/2,p.push(x.x,x.y)}for(let v=1;v<=i;v++)u.push(v,v+1,0);this.setIndex(u),this.setAttribute("position",new sn(d,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ym(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class an extends ci{constructor(e=1,i=1,s=1,l=32,u=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const x=[],v=[],_=[],E=[];let A=0;const O=[],b=s/2;let y=0;C(),d===!1&&(e>0&&z(!0),i>0&&z(!1)),this.setIndex(x),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(E,2));function C(){const w=new oe,I=new oe;let N=0;const M=(i-e)/s;for(let R=0;R<=u;R++){const H=[],F=R/u,k=F*(i-e)+e;for(let G=0;G<=l;G++){const $=G/l,j=$*p+h,J=Math.sin(j),X=Math.cos(j);I.x=k*J,I.y=-F*s+b,I.z=k*X,v.push(I.x,I.y,I.z),w.set(J,M,X).normalize(),_.push(w.x,w.y,w.z),E.push($,1-F),H.push(A++)}O.push(H)}for(let R=0;R<l;R++)for(let H=0;H<u;H++){const F=O[H][R],k=O[H+1][R],G=O[H+1][R+1],$=O[H][R+1];(e>0||H!==0)&&(x.push(F,k,$),N+=3),(i>0||H!==u-1)&&(x.push(k,G,$),N+=3)}m.addGroup(y,N,0),y+=N}function z(w){const I=A,N=new rt,M=new oe;let R=0;const H=w===!0?e:i,F=w===!0?1:-1;for(let G=1;G<=l;G++)v.push(0,b*F,0),_.push(0,F,0),E.push(.5,.5),A++;const k=A;for(let G=0;G<=l;G++){const j=G/l*p+h,J=Math.cos(j),X=Math.sin(j);M.x=H*X,M.y=b*F,M.z=H*J,v.push(M.x,M.y,M.z),_.push(0,F,0),N.x=J*.5+.5,N.y=X*.5*F+.5,E.push(N.x,N.y),A++}for(let G=0;G<l;G++){const $=I+G,j=k+G;w===!0?x.push(j,j+1,$):x.push(j+1,j,$),R+=3}m.addGroup(y,R,w===!0?1:2),y+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Is extends an{constructor(e=1,i=1,s=32,l=1,u=!1,d=0,h=Math.PI*2){super(0,e,i,s,l,u,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h}}static fromJSON(e){return new Is(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ef extends ci{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const u=[],d=[];h(l),m(s),x(),this.setAttribute("position",new sn(u,3)),this.setAttribute("normal",new sn(u.slice(),3)),this.setAttribute("uv",new sn(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(C){const z=new oe,w=new oe,I=new oe;for(let N=0;N<i.length;N+=3)E(i[N+0],z),E(i[N+1],w),E(i[N+2],I),p(z,w,I,C)}function p(C,z,w,I){const N=I+1,M=[];for(let R=0;R<=N;R++){M[R]=[];const H=C.clone().lerp(w,R/N),F=z.clone().lerp(w,R/N),k=N-R;for(let G=0;G<=k;G++)G===0&&R===N?M[R][G]=H:M[R][G]=H.clone().lerp(F,G/k)}for(let R=0;R<N;R++)for(let H=0;H<2*(N-R)-1;H++){const F=Math.floor(H/2);H%2===0?(_(M[R][F+1]),_(M[R+1][F]),_(M[R][F])):(_(M[R][F+1]),_(M[R+1][F+1]),_(M[R+1][F]))}}function m(C){const z=new oe;for(let w=0;w<u.length;w+=3)z.x=u[w+0],z.y=u[w+1],z.z=u[w+2],z.normalize().multiplyScalar(C),u[w+0]=z.x,u[w+1]=z.y,u[w+2]=z.z}function x(){const C=new oe;for(let z=0;z<u.length;z+=3){C.x=u[z+0],C.y=u[z+1],C.z=u[z+2];const w=b(C)/2/Math.PI+.5,I=y(C)/Math.PI+.5;d.push(w,1-I)}A(),v()}function v(){for(let C=0;C<d.length;C+=6){const z=d[C+0],w=d[C+2],I=d[C+4],N=Math.max(z,w,I),M=Math.min(z,w,I);N>.9&&M<.1&&(z<.2&&(d[C+0]+=1),w<.2&&(d[C+2]+=1),I<.2&&(d[C+4]+=1))}}function _(C){u.push(C.x,C.y,C.z)}function E(C,z){const w=C*3;z.x=e[w+0],z.y=e[w+1],z.z=e[w+2]}function A(){const C=new oe,z=new oe,w=new oe,I=new oe,N=new rt,M=new rt,R=new rt;for(let H=0,F=0;H<u.length;H+=9,F+=6){C.set(u[H+0],u[H+1],u[H+2]),z.set(u[H+3],u[H+4],u[H+5]),w.set(u[H+6],u[H+7],u[H+8]),N.set(d[F+0],d[F+1]),M.set(d[F+2],d[F+3]),R.set(d[F+4],d[F+5]),I.copy(C).add(z).add(w).divideScalar(3);const k=b(I);O(N,F+0,C,k),O(M,F+2,z,k),O(R,F+4,w,k)}}function O(C,z,w,I){I<0&&C.x===1&&(d[z]=C.x-1),w.x===0&&w.z===0&&(d[z]=I/2/Math.PI+.5)}function b(C){return Math.atan2(C.z,-C.x)}function y(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ef(e.vertices,e.indices,e.radius,e.detail)}}class Tf extends Ef{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],u=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,u,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Tf(e.radius,e.detail)}}class Zm extends ci{constructor(e=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=kt(l,0,Math.PI*2);const u=[],d=[],h=[],p=[],m=[],x=1/i,v=new oe,_=new rt,E=new oe,A=new oe,O=new oe;let b=0,y=0;for(let C=0;C<=e.length-1;C++)switch(C){case 0:b=e[C+1].x-e[C].x,y=e[C+1].y-e[C].y,E.x=y*1,E.y=-b,E.z=y*0,O.copy(E),E.normalize(),p.push(E.x,E.y,E.z);break;case e.length-1:O.normalize(),p.push(O.x,O.y,O.z);break;default:b=e[C+1].x-e[C].x,y=e[C+1].y-e[C].y,E.x=y*1,E.y=-b,E.z=y*0,A.copy(E),E.x+=O.x,E.y+=O.y,E.z+=O.z,E.normalize(),p.push(E.x,E.y,E.z),O.copy(A)}for(let C=0;C<=i;C++){const z=s+C*x*l,w=Math.sin(z),I=Math.cos(z);for(let N=0;N<=e.length-1;N++){v.x=e[N].x*w,v.y=e[N].y,v.z=e[N].x*I,d.push(v.x,v.y,v.z),_.x=C/i,_.y=N/(e.length-1),h.push(_.x,_.y);const M=p[3*N+0]*w,R=p[3*N+1],H=p[3*N+0]*I;m.push(M,R,H)}}for(let C=0;C<i;C++)for(let z=0;z<e.length-1;z++){const w=z+C*e.length,I=w,N=w+e.length,M=w+e.length+1,R=w+1;u.push(I,N,R),u.push(M,R,N)}this.setIndex(u),this.setAttribute("position",new sn(d,3)),this.setAttribute("uv",new sn(h,2)),this.setAttribute("normal",new sn(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zm(e.points,e.segments,e.phiStart,e.phiLength)}}class Qm extends Ef{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Qm(e.radius,e.detail)}}class Za extends ci{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,x=p+1,v=e/h,_=i/p,E=[],A=[],O=[],b=[];for(let y=0;y<x;y++){const C=y*_-d;for(let z=0;z<m;z++){const w=z*v-u;A.push(w,-C,0),O.push(0,0,1),b.push(z/h),b.push(1-y/p)}}for(let y=0;y<p;y++)for(let C=0;C<h;C++){const z=C+m*y,w=C+m*(y+1),I=C+1+m*(y+1),N=C+1+m*y;E.push(z,w,N),E.push(w,I,N)}this.setIndex(E),this.setAttribute("position",new sn(A,3)),this.setAttribute("normal",new sn(O,3)),this.setAttribute("uv",new sn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ho extends ci{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const x=[],v=new oe,_=new oe,E=[],A=[],O=[],b=[];for(let y=0;y<=s;y++){const C=[],z=y/s,w=d+z*h,I=e*Math.cos(w),N=Math.sqrt(e*e-I*I);let M=0;y===0&&d===0?M=.5/i:y===s&&p===Math.PI&&(M=-.5/i);for(let R=0;R<=i;R++){const H=R/i,F=l+H*u;v.x=-N*Math.cos(F),v.y=I,v.z=N*Math.sin(F),A.push(v.x,v.y,v.z),_.copy(v).normalize(),O.push(_.x,_.y,_.z),b.push(H+M,1-z),C.push(m++)}x.push(C)}for(let y=0;y<s;y++)for(let C=0;C<i;C++){const z=x[y][C+1],w=x[y][C],I=x[y+1][C],N=x[y+1][C+1];(y!==0||d>0)&&E.push(z,w,N),(y!==s-1||p<Math.PI)&&E.push(w,I,N)}this.setIndex(E),this.setAttribute("position",new sn(A,3)),this.setAttribute("normal",new sn(O,3)),this.setAttribute("uv",new sn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nc extends ci{constructor(e=1,i=.4,s=12,l=48,u=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:d,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],x=[],v=[],_=new oe,E=new oe,A=new oe;for(let O=0;O<=s;O++){const b=d+O/s*h;for(let y=0;y<=l;y++){const C=y/l*u;E.x=(e+i*Math.cos(b))*Math.cos(C),E.y=(e+i*Math.cos(b))*Math.sin(C),E.z=i*Math.sin(b),m.push(E.x,E.y,E.z),_.x=e*Math.cos(C),_.y=e*Math.sin(C),A.subVectors(E,_).normalize(),x.push(A.x,A.y,A.z),v.push(y/l),v.push(O/s)}}for(let O=1;O<=s;O++)for(let b=1;b<=l;b++){const y=(l+1)*O+b-1,C=(l+1)*(O-1)+b-1,z=(l+1)*(O-1)+b,w=(l+1)*O+b;p.push(y,C,w),p.push(C,z,w)}this.setIndex(p),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Po(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(jx(l))l.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(jx(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function ri(o){const e={};for(let i=0;i<o.length;i++){const s=Po(o[i]);for(const l in s)e[l]=s[l]}return e}function jx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function q2(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function s1(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}const ic={clone:Po,merge:ri};var Y2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends Fo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y2,this.fragmentShader=Z2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=q2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new At().setHex(l.value);break;case"v2":this.uniforms[s].value=new rt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new oe().fromArray(l.value);break;case"v4":this.uniforms[s].value=new _n().fromArray(l.value);break;case"m3":this.uniforms[s].value=new bt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new pn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class r1 extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vt extends Fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Am,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Q2 extends Fo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class K2 extends Fo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Km extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class J2 extends Km{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Lp=new pn,Xx=new oe,Wx=new oe;class o1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new pn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;Xx.setFromMatrixPosition(e.matrixWorld),i.position.copy(Xx),Wx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Wx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){Lp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Lp,e.coordinateSystem,e.reversedDepth);const u=this._frameExtents,d=l?l.z/u.x:1,h=l?l.w/u.y:1,p=l?l.x/u.x:0,m=l?l.y/u.y:0;e.coordinateSystem===ec||e.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,.5,.5,0,0,0,1),i.multiply(Lp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yu=new oe,Zu=new Bo,_a=new oe;class l1 extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yu,Zu,_a),_a.x===1&&_a.y===1&&_a.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,Zu,_a.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Yu,Zu,_a),_a.x===1&&_a.y===1&&_a.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,Zu,_a.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new oe,qx=new rt,Yx=new rt;class Wi extends l1{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Cm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cm*2*Math.atan(Math.tan(cp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,i){return this.getViewBounds(e,qx,Yx),i.subVectors(Yx,qx)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(cp*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;u+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class $2 extends o1{constructor(){super(new Wi(90,1,.5,500)),this.isPointLightShadow=!0}}class eT extends Km{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new $2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Jm extends l1{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,d=u+m*this.view.width,h-=x*this.view.offsetY,p=h-x*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class tT extends o1{constructor(){super(new Jm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nT extends Km{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new tT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const Eo=-90,To=1;class wm extends Gn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Wi(Eo,To,e,i);l.layers=this.layers,this.add(l);const u=new Wi(Eo,To,e,i);u.layers=this.layers,this.add(u);const d=new Wi(Eo,To,e,i);d.layers=this.layers,this.add(d);const h=new Wi(Eo,To,e,i);h.layers=this.layers,this.add(h);const p=new Wi(Eo,To,e,i);p.layers=this.layers,this.add(p);const m=new Wi(Eo,To,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,p]=i;for(const m of i)this.remove(m);if(e===sa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===ec)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,m,x]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const O=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),s.texture.mipmapsAutoUpdate=O,e.setRenderTarget(s,5,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(v,_,E),e.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class iT extends Wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class aT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function sT(){this._document.hidden===!1&&this.reset()}function Zx(o,e,i,s){const l=rT(s);switch(i){case BS:return o*e;case HS:return o*e/l.components*l.byteLength;case Gm:return o*e/l.components*l.byteLength;case gr:return o*e*2/l.components*l.byteLength;case km:return o*e*2/l.components*l.byteLength;case FS:return o*e*3/l.components*l.byteLength;case Ma:return o*e*4/l.components*l.byteLength;case Vm:return o*e*4/l.components*l.byteLength;case rf:case of:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case lf:case cf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Kp:case $p:return Math.max(o,16)*Math.max(e,8)/4;case Qp:case Jp:return Math.max(o,8)*Math.max(e,8)/2;case em:case tm:case im:case am:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case nm:case hf:case sm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case om:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case lm:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case cm:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case um:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case fm:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case dm:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case hm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case pm:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case mm:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case gm:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case vm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case _m:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case xm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Sm:case ym:case Mm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case bm:case Em:return Math.ceil(o/4)*Math.ceil(e/4)*8;case pf:case Tm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function rT(o){switch(o){case Ui:case OS:return{byteLength:1,components:1};case $l:case PS:case Si:return{byteLength:2,components:1};case Fm:case Hm:return{byteLength:2,components:4};case Ea:case Bm:case ya:return{byteLength:4,components:1};case zS:case IS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dm}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function c1(){let o=null,e=!1,i=null,s=null;function l(u,d){s=o.requestAnimationFrame(l),i(u,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function oT(o){const e=new WeakMap;function i(h,p){const m=h.array,x=h.usage,v=m.byteLength,_=o.createBuffer();o.bindBuffer(p,_),o.bufferData(p,m,x),h.onUploadCallback();let E;if(m instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=o.SHORT;else if(m instanceof Uint32Array)E=o.UNSIGNED_INT;else if(m instanceof Int32Array)E=o.INT;else if(m instanceof Int8Array)E=o.BYTE;else if(m instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,m){const x=p.array,v=p.updateRanges;if(o.bindBuffer(m,h),v.length===0)o.bufferSubData(m,0,x);else{v.sort((E,A)=>E.start-A.start);let _=0;for(let E=1;E<v.length;E++){const A=v[_],O=v[E];O.start<=A.start+A.count+1?A.count=Math.max(A.count,O.start+O.count-A.start):(++_,v[_]=O)}v.length=_+1;for(let E=0,A=v.length;E<A;E++){const O=v[E];o.bufferSubData(m,O.start*x.BYTES_PER_ELEMENT,x,O.start,O.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:u,update:d}}var lT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cT=`#ifdef USE_ALPHAHASH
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
#endif`,uT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pT=`#ifdef USE_AOMAP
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
#endif`,mT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gT=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_T=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ST=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yT=`#ifdef USE_IRIDESCENCE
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
#endif`,MT=`#ifdef USE_BUMPMAP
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
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,NT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,DT=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,LT=`vec3 transformedNormal = objectNormal;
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
#endif`,UT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,OT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,IT="gl_FragColor = linearToOutputTexel( gl_FragColor );",BT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,GT=`#ifdef USE_ENVMAP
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
#endif`,kT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,VT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,WT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YT=`#ifdef USE_GRADIENTMAP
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
}`,ZT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,KT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JT=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,$T=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,eA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,sA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rA=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,oA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,uA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vA=`#if defined( USE_POINTS_UV )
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
#endif`,_A=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,MA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bA=`#ifdef USE_MORPHTARGETS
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
#endif`,EA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,AA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,CA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NA=`#ifdef USE_NORMALMAP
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
#endif`,DA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,IA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,XA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,WA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,qA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,YA=`#ifdef USE_SKINNING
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
#endif`,ZA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QA=`#ifdef USE_SKINNING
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
#endif`,KA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$A=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eC=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tC=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nC=`#ifdef USE_TRANSMISSION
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
#endif`,iC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,aC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,sC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,rC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const oC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lC=`uniform sampler2D t2D;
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
}`,cC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uC=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hC=`#include <common>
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
}`,pC=`#if DEPTH_PACKING == 3200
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
}`,mC=`#define DISTANCE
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
}`,gC=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_C=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xC=`uniform float scale;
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
}`,SC=`uniform vec3 diffuse;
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
}`,yC=`#include <common>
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
}`,MC=`uniform vec3 diffuse;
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
}`,bC=`#define LAMBERT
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
}`,EC=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,TC=`#define MATCAP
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
}`,AC=`#define MATCAP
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
}`,CC=`#define NORMAL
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
}`,wC=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,RC=`#define PHONG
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
}`,NC=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,DC=`#define STANDARD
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
}`,LC=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,UC=`#define TOON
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
}`,OC=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,PC=`uniform float size;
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
}`,zC=`uniform vec3 diffuse;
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
}`,IC=`#include <common>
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
}`,BC=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,FC=`uniform float rotation;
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
}`,HC=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:lT,alphahash_pars_fragment:cT,alphamap_fragment:uT,alphamap_pars_fragment:fT,alphatest_fragment:dT,alphatest_pars_fragment:hT,aomap_fragment:pT,aomap_pars_fragment:mT,batching_pars_vertex:gT,batching_vertex:vT,begin_vertex:_T,beginnormal_vertex:xT,bsdfs:ST,iridescence_fragment:yT,bumpmap_pars_fragment:MT,clipping_planes_fragment:bT,clipping_planes_pars_fragment:ET,clipping_planes_pars_vertex:TT,clipping_planes_vertex:AT,color_fragment:CT,color_pars_fragment:wT,color_pars_vertex:RT,color_vertex:NT,common:DT,defaultnormal_vertex:LT,displacementmap_pars_vertex:UT,displacementmap_vertex:OT,emissivemap_fragment:PT,emissivemap_pars_fragment:zT,colorspace_fragment:IT,colorspace_pars_fragment:BT,envmap_fragment:FT,envmap_common_pars_fragment:HT,envmap_pars_fragment:GT,envmap_pars_vertex:kT,envmap_physical_pars_fragment:$T,envmap_vertex:VT,fog_vertex:jT,fog_pars_vertex:XT,fog_fragment:WT,fog_pars_fragment:qT,gradientmap_pars_fragment:YT,lightmap_pars_fragment:ZT,lights_lambert_fragment:QT,lights_lambert_pars_fragment:KT,lights_pars_begin:JT,lights_toon_fragment:eA,lights_toon_pars_fragment:tA,lights_phong_fragment:nA,lights_phong_pars_fragment:iA,lights_physical_fragment:aA,lights_physical_pars_fragment:sA,lights_fragment_begin:rA,lights_fragment_maps:oA,lights_fragment_end:lA,lightprobes_pars_fragment:cA,logdepthbuf_fragment:uA,logdepthbuf_pars_fragment:fA,logdepthbuf_pars_vertex:dA,logdepthbuf_vertex:hA,map_fragment:pA,map_pars_fragment:mA,map_particle_fragment:gA,map_particle_pars_fragment:vA,metalnessmap_fragment:_A,metalnessmap_pars_fragment:xA,morphinstance_vertex:SA,morphcolor_vertex:yA,morphnormal_vertex:MA,morphtarget_pars_vertex:bA,morphtarget_vertex:EA,normal_fragment_begin:TA,normal_fragment_maps:AA,normal_pars_fragment:CA,normal_pars_vertex:wA,normal_vertex:RA,normalmap_pars_fragment:NA,clearcoat_normal_fragment_begin:DA,clearcoat_normal_fragment_maps:LA,clearcoat_pars_fragment:UA,iridescence_pars_fragment:OA,opaque_fragment:PA,packing:zA,premultiplied_alpha_fragment:IA,project_vertex:BA,dithering_fragment:FA,dithering_pars_fragment:HA,roughnessmap_fragment:GA,roughnessmap_pars_fragment:kA,shadowmap_pars_fragment:VA,shadowmap_pars_vertex:jA,shadowmap_vertex:XA,shadowmask_pars_fragment:WA,skinbase_vertex:qA,skinning_pars_vertex:YA,skinning_vertex:ZA,skinnormal_vertex:QA,specularmap_fragment:KA,specularmap_pars_fragment:JA,tonemapping_fragment:$A,tonemapping_pars_fragment:eC,transmission_fragment:tC,transmission_pars_fragment:nC,uv_pars_fragment:iC,uv_pars_vertex:aC,uv_vertex:sC,worldpos_vertex:rC,background_vert:oC,background_frag:lC,backgroundCube_vert:cC,backgroundCube_frag:uC,cube_vert:fC,cube_frag:dC,depth_vert:hC,depth_frag:pC,distance_vert:mC,distance_frag:gC,equirect_vert:vC,equirect_frag:_C,linedashed_vert:xC,linedashed_frag:SC,meshbasic_vert:yC,meshbasic_frag:MC,meshlambert_vert:bC,meshlambert_frag:EC,meshmatcap_vert:TC,meshmatcap_frag:AC,meshnormal_vert:CC,meshnormal_frag:wC,meshphong_vert:RC,meshphong_frag:NC,meshphysical_vert:DC,meshphysical_frag:LC,meshtoon_vert:UC,meshtoon_frag:OC,points_vert:PC,points_frag:zC,shadow_vert:IC,shadow_frag:BC,sprite_vert:FC,sprite_frag:HC},$e={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Sa={basic:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:ri([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:ri([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new At(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:ri([$e.points,$e.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:ri([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:ri([$e.common,$e.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:ri([$e.sprite,$e.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:ri([$e.common,$e.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:ri([$e.lights,$e.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Sa.physical={uniforms:ri([Sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const Qu={r:0,b:0,g:0},GC=new pn,u1=new bt;u1.set(-1,0,0,0,1,0,0,0,1);function kC(o,e,i,s,l,u){const d=new At(0);let h=l===!0?0:1,p,m,x=null,v=0,_=null;function E(C){let z=C.isScene===!0?C.background:null;if(z&&z.isTexture){const w=C.backgroundBlurriness>0;z=e.get(z,w)}return z}function A(C){let z=!1;const w=E(C);w===null?b(d,h):w&&w.isColor&&(b(w,1),z=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,u):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function O(C,z){const w=E(z);w&&w.isCubeTexture?(m===void 0&&(m=new Pe(new gt(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Po(Sa.backgroundCube.uniforms),vertexShader:Sa.backgroundCube.vertexShader,fragmentShader:Sa.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(I,N,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=w,m.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(GC.makeRotationFromEuler(z.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(u1),m.material.toneMapped=Gt.getTransfer(w.colorSpace)!==Kt,(x!==w||v!==w.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,x=w,v=w.version,_=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null)):w&&w.isTexture&&(p===void 0&&(p=new Pe(new Za(2,2),new xi({name:"BackgroundMaterial",uniforms:Po(Sa.background.uniforms),vertexShader:Sa.background.vertexShader,fragmentShader:Sa.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=w,p.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,p.material.toneMapped=Gt.getTransfer(w.colorSpace)!==Kt,w.matrixAutoUpdate===!0&&w.updateMatrix(),p.material.uniforms.uvTransform.value.copy(w.matrix),(x!==w||v!==w.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,x=w,v=w.version,_=o.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null))}function b(C,z){C.getRGB(Qu,s1(o)),i.buffers.color.setClear(Qu.r,Qu.g,Qu.b,z,u)}function y(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(C,z=1){d.set(C),h=z,b(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,b(d,h)},render:A,addToRenderList:O,dispose:y}}function VC(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,d=!1;function h(k,G,$,j,J){let X=!1;const q=v(k,j,$,G);u!==q&&(u=q,m(u.object)),X=E(k,j,$,J),X&&A(k,j,$,J),J!==null&&e.update(J,o.ELEMENT_ARRAY_BUFFER),(X||d)&&(d=!1,w(k,G,$,j),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function p(){return o.createVertexArray()}function m(k){return o.bindVertexArray(k)}function x(k){return o.deleteVertexArray(k)}function v(k,G,$,j){const J=j.wireframe===!0;let X=s[G.id];X===void 0&&(X={},s[G.id]=X);const q=k.isInstancedMesh===!0?k.id:0;let ie=X[q];ie===void 0&&(ie={},X[q]=ie);let Y=ie[$.id];Y===void 0&&(Y={},ie[$.id]=Y);let le=Y[J];return le===void 0&&(le=_(p()),Y[J]=le),le}function _(k){const G=[],$=[],j=[];for(let J=0;J<i;J++)G[J]=0,$[J]=0,j[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:$,attributeDivisors:j,object:k,attributes:{},index:null}}function E(k,G,$,j){const J=u.attributes,X=G.attributes;let q=0;const ie=$.getAttributes();for(const Y in ie)if(ie[Y].location>=0){const _e=J[Y];let Ue=X[Y];if(Ue===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Ue=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Ue=k.instanceColor)),_e===void 0||_e.attribute!==Ue||Ue&&_e.data!==Ue.data)return!0;q++}return u.attributesNum!==q||u.index!==j}function A(k,G,$,j){const J={},X=G.attributes;let q=0;const ie=$.getAttributes();for(const Y in ie)if(ie[Y].location>=0){let _e=X[Y];_e===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(_e=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(_e=k.instanceColor));const Ue={};Ue.attribute=_e,_e&&_e.data&&(Ue.data=_e.data),J[Y]=Ue,q++}u.attributes=J,u.attributesNum=q,u.index=j}function O(){const k=u.newAttributes;for(let G=0,$=k.length;G<$;G++)k[G]=0}function b(k){y(k,0)}function y(k,G){const $=u.newAttributes,j=u.enabledAttributes,J=u.attributeDivisors;$[k]=1,j[k]===0&&(o.enableVertexAttribArray(k),j[k]=1),J[k]!==G&&(o.vertexAttribDivisor(k,G),J[k]=G)}function C(){const k=u.newAttributes,G=u.enabledAttributes;for(let $=0,j=G.length;$<j;$++)G[$]!==k[$]&&(o.disableVertexAttribArray($),G[$]=0)}function z(k,G,$,j,J,X,q){q===!0?o.vertexAttribIPointer(k,G,$,J,X):o.vertexAttribPointer(k,G,$,j,J,X)}function w(k,G,$,j){O();const J=j.attributes,X=$.getAttributes(),q=G.defaultAttributeValues;for(const ie in X){const Y=X[ie];if(Y.location>=0){let le=J[ie];if(le===void 0&&(ie==="instanceMatrix"&&k.instanceMatrix&&(le=k.instanceMatrix),ie==="instanceColor"&&k.instanceColor&&(le=k.instanceColor)),le!==void 0){const _e=le.normalized,Ue=le.itemSize,ct=e.get(le);if(ct===void 0)continue;const P=ct.buffer,ee=ct.type,Ee=ct.bytesPerElement,Re=ee===o.INT||ee===o.UNSIGNED_INT||le.gpuType===Bm;if(le.isInterleavedBufferAttribute){const Se=le.data,He=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,K=le.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ae=0;ae<Y.locationSize;ae++)y(Y.location+ae,Se.meshPerAttribute);k.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ae=0;ae<Y.locationSize;ae++)b(Y.location+ae);o.bindBuffer(o.ARRAY_BUFFER,P);for(let ae=0;ae<Y.locationSize;ae++)z(Y.location+ae,Ue/Y.locationSize,ee,_e,He*Ee,(K+Ue/Y.locationSize*ae)*Ee,Re)}else{if(le.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)y(Y.location+Se,le.meshPerAttribute);k.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Se=0;Se<Y.locationSize;Se++)b(Y.location+Se);o.bindBuffer(o.ARRAY_BUFFER,P);for(let Se=0;Se<Y.locationSize;Se++)z(Y.location+Se,Ue/Y.locationSize,ee,_e,Ue*Ee,Ue/Y.locationSize*Se*Ee,Re)}}else if(q!==void 0){const _e=q[ie];if(_e!==void 0)switch(_e.length){case 2:o.vertexAttrib2fv(Y.location,_e);break;case 3:o.vertexAttrib3fv(Y.location,_e);break;case 4:o.vertexAttrib4fv(Y.location,_e);break;default:o.vertexAttrib1fv(Y.location,_e)}}}}C()}function I(){H();for(const k in s){const G=s[k];for(const $ in G){const j=G[$];for(const J in j){const X=j[J];for(const q in X)x(X[q].object),delete X[q];delete j[J]}}delete s[k]}}function N(k){if(s[k.id]===void 0)return;const G=s[k.id];for(const $ in G){const j=G[$];for(const J in j){const X=j[J];for(const q in X)x(X[q].object),delete X[q];delete j[J]}}delete s[k.id]}function M(k){for(const G in s){const $=s[G];for(const j in $){const J=$[j];if(J[k.id]===void 0)continue;const X=J[k.id];for(const q in X)x(X[q].object),delete X[q];delete J[k.id]}}}function R(k){for(const G in s){const $=s[G],j=k.isInstancedMesh===!0?k.id:0,J=$[j];if(J!==void 0){for(const X in J){const q=J[X];for(const ie in q)x(q[ie].object),delete q[ie];delete J[X]}delete $[j],Object.keys($).length===0&&delete s[G]}}}function H(){F(),d=!0,u!==l&&(u=l,m(u.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:N,releaseStatesOfObject:R,releaseStatesOfProgram:M,initAttributes:O,enableAttribute:b,disableUnusedAttributes:C}}function jC(o,e,i){let s;function l(p){s=p}function u(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function d(p,m,x){x!==0&&(o.drawArraysInstanced(s,p,m,x),i.update(m,s,x))}function h(p,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,x);let _=0;for(let E=0;E<x;E++)_+=m[E];i.update(_,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function XC(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(M){return!(M!==Ma&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const R=M===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Ui&&M!==ya&&!R&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const x=p(m);x!==m&&(Mt("WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&Mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),O=o.getParameter(o.MAX_TEXTURE_SIZE),b=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=o.getParameter(o.MAX_SAMPLES),N=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:E,maxVertexTextures:A,maxTextureSize:O,maxCubemapSize:b,maxAttributes:y,maxVertexUniforms:C,maxVaryings:z,maxFragmentUniforms:w,maxSamples:I,samples:N}}function WC(o){const e=this;let i=null,s=0,l=!1,u=!1;const d=new Ls,h=new bt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const E=v.length!==0||_||s!==0||l;return l=_,s=v.length,E},this.beginShadows=function(){u=!0,x(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,_){i=x(v,_,0)},this.setState=function(v,_,E){const A=v.clippingPlanes,O=v.clipIntersection,b=v.clipShadows,y=o.get(v);if(!l||A===null||A.length===0||u&&!b)u?x(null):m();else{const C=u?0:s,z=C*4;let w=y.clippingState||null;p.value=w,w=x(A,_,z,E);for(let I=0;I!==z;++I)w[I]=i[I];y.clippingState=w,this.numIntersection=O?this.numPlanes:0,this.numPlanes+=C}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(v,_,E,A){const O=v!==null?v.length:0;let b=null;if(O!==0){if(b=p.value,A!==!0||b===null){const y=E+O*4,C=_.matrixWorldInverse;h.getNormalMatrix(C),(b===null||b.length<y)&&(b=new Float32Array(y));for(let z=0,w=E;z!==O;++z,w+=4)d.copy(v[z]).applyMatrix4(C,h),d.normal.toArray(b,w),b[w+3]=d.constant}p.value=b,p.needsUpdate=!0}return e.numPlanes=O,e.numIntersection=0,b}}class $m extends yi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new t1(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new gt(5,5,5),u=new xi({name:"CubemapFromEquirect",uniforms:Po(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:li,blending:pr});u.uniforms.tEquirect.value=i;const d=new Pe(l,u),h=i.minFilter;return i.minFilter===Ps&&(i.minFilter=_i),new wm(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}const Qx=256,qC=3,YC=20,f1=256,d1=16,ZC=3,QC=new oe,KC=new At;class Sf{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wm(1,10,null),this._boxMesh=new Pe(new gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=QC}=u,p=this._renderer;this._setSize(d);const m=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const v=p.autoClear,_=p.autoClearColor,E=p.autoClearDepth,A=p.autoClearStencil,O=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,O===null&&(e.background=p.getClearColor(KC));const b=new wm(s,l,x);return b.position.copy(h),b.update(p,e),p.autoClear=v,p.autoClearColor=_,p.autoClearDepth=E,p.autoClearStencil=A,e.background=O,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$x(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(Qx,S2(e))}_fromTexture(e,i){e.mapping===Lo||e.mapping===Kl?this._setSize(e.image.length===0?Qx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=Kx(e,!1,!1),s=Math.log2(e)-qC;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Kx(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===Lo||e.mapping===Kl?(this._cubemapMaterial===null&&(this._cubemapMaterial=$x()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jx()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=JC(),this._integrationMaterial=$C());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/d1);for(let d=0;d<=s;d++){const h=Sf.lodToRoughness(d,s);if(d>s-ZC)u.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(f1*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=p,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=ew());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(u,0,s)}}function Kx(o,e,i){return new $m(o,{minFilter:Ps,generateMipmaps:e,type:Si,colorSpace:mf,depthBuffer:i})}function rc(o,e,i){return new xi({name:o,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:i,side:li,blending:pr,depthTest:!1,depthWrite:!1})}function JC(){return rc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $C(){return rc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ew(){return rc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${YC}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jx(){return rc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $x(){return rc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tw(o){let e=new WeakMap,i=new WeakMap,s=null;function l(_,E=!1){return _==null?null:E?d(_):u(_)}function u(_){if(_&&_.isTexture){const E=_.mapping;if(E===sp||E===rp)if(e.has(_)){const A=e.get(_).texture;return h(A,_.mapping)}else{const A=_.image;if(A&&A.height>0){const O=new $m(A.height);return O.fromEquirectangularTexture(o,_),e.set(_,O),_.addEventListener("dispose",m),h(O.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const E=_.mapping,A=E===sp||E===rp,O=E===Lo||E===Kl;if(A||O){let b=i.get(_);const y=b!==void 0?b.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return s===null&&(s=new Sf(o)),b=A?s.fromEquirectangular(_,b):s.fromCubemap(_,b),b.texture.pmremVersion=_.pmremVersion,i.set(_,b),b.texture;if(b!==void 0)return b.texture;{const C=_.image;return A&&C&&C.height>0||O&&C&&p(C)?(s===null&&(s=new Sf(o)),b=A?s.fromEquirectangular(_):s.fromCubemap(_),b.texture.pmremVersion=_.pmremVersion,i.set(_,b),_.addEventListener("dispose",x),b.texture):null}}}return _}function h(_,E){return E===sp?_.mapping=Lo:E===rp&&(_.mapping=Kl),_}function p(_){let E=0;const A=6;for(let O=0;O<A;O++)_[O]!==void 0&&E++;return E===A}function m(_){const E=_.target;E.removeEventListener("dispose",m);const A=e.get(E);A!==void 0&&(e.delete(E),A.dispose())}function x(_){const E=_.target;E.removeEventListener("dispose",x);const A=i.get(E);A!==void 0&&(i.delete(E),A.dispose())}function v(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:v}}function nw(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&uf("WebGLRenderer: "+s+" extension not supported."),l}}}function iw(o,e,i,s){const l={},u=new WeakMap,d=new FinalizationRegistry(A=>delete l[A]);function h(A){p(A.target)}function p(A){A.index!==null&&e.remove(A.index);for(const b in A.attributes)e.remove(A.attributes[b]);A.removeEventListener("dispose",h),delete l[A.id],d.unregister(A);const O=u.get(A);O&&(e.remove(O),u.delete(A)),s.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,i.memory.geometries--}function m(A,O){return l[O.id]!==void 0||(O.addEventListener("dispose",h),l[O.id]=new WeakRef(O),d.register(O,O.id,O),i.memory.geometries++),O}function x(A){const O=A.attributes;for(const b in O)e.update(O[b],o.ARRAY_BUFFER)}function v(A){const O=A.index,b=A.attributes.position;let y=0;if(b===void 0)return;const C=O!==null?O.array.length:b.array.length/3-1,z=b.count>=65535?JS:KS,w=new z(Math.ceil(C/3)*6,1),I=w.array;if(O!==null){const M=O.array;y=O.version;for(let R=0,H=0;R<C;R+=3){const F=M[R+0],k=M[R+1],G=M[R+2];I[H++]=F,I[H++]=k,I[H++]=k,I[H++]=G,I[H++]=G,I[H++]=F}}else{y=b.version;for(let M=0,R=0;M<C;M+=3){const H=M+0,F=M+1,k=M+2;I[R++]=H,I[R++]=F,I[R++]=F,I[R++]=k,I[R++]=k,I[R++]=H}}w.version=y;const N=u.get(A);N&&e.remove(N),u.set(A,w)}function _(A){const O=u.get(A);if(O){const b=A.index;b!==null&&O.version<b.version&&v(A)}else v(A);return u.get(A)}function E(){for(const A in l){const O=l[A].deref();O!==void 0&&p(O)}}return{get:m,update:x,getWireframeAttribute:_,dispose:E}}function aw(o,e,i){let s;function l(v){s=v}let u,d;function h(v){u=v.type,d=v.bytesPerElement}function p(v,_){o.drawElements(s,_,u,v*d),i.update(_,s,1)}function m(v,_,E){E!==0&&(o.drawElementsInstanced(s,_,u,v*d,E),i.update(_,s,E))}function x(v,_,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,u,v,0,E);let O=0;for(let b=0;b<E;b++)O+=_[b];i.update(O,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=x}function sw(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:qt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function rw(o,e,i){const s=new WeakMap,l=new _n;function u(d,h,p){const m=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=x!==void 0?x.length:0;let _=s.get(h);if(_===void 0||_.count!==v){let F=function(){R.dispose(),s.delete(h),h.removeEventListener("dispose",F)};var E=F;_!==void 0&&_.texture.dispose();const A=h.morphAttributes.position!==void 0,O=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let w=0;A===!0&&(w=1),O===!0&&(w=2),b===!0&&(w=3);let I=h.attributes.position.count*w,N=1;I>e.maxTextureSize&&(N=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const M=new Float32Array(I*N*4*v),R=new YS(M,I,N,v);R.type=ya,R.needsUpdate=!0;const H=w*4;for(let k=0;k<v;k++){const G=y[k],$=C[k],j=z[k],J=I*N*4*k;for(let X=0;X<G.count;X++){const q=X*H;A===!0&&(l.fromBufferAttribute(G,X),M[J+q+0]=l.x,M[J+q+1]=l.y,M[J+q+2]=l.z,M[J+q+3]=0),O===!0&&(l.fromBufferAttribute($,X),M[J+q+4]=l.x,M[J+q+5]=l.y,M[J+q+6]=l.z,M[J+q+7]=0),b===!0&&(l.fromBufferAttribute(j,X),M[J+q+8]=l.x,M[J+q+9]=l.y,M[J+q+10]=l.z,M[J+q+11]=j.itemSize===4?l.w:1)}}_={count:v,texture:R,size:new rt(I,N)},s.set(h,_),h.addEventListener("dispose",F)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let A=0;for(let b=0;b<m.length;b++)A+=m[b];const O=h.morphTargetsRelative?1:1-A;p.getUniforms().setValue(o,"morphTargetBaseInfluence",O),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:u}}function ow(o,e,i,s,l){let u=new WeakMap;function d(m){const x=l.render.frame,v=m.geometry,_=e.get(m,v);if(u.get(_)!==x&&(e.update(_),u.set(_,x)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==x&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,x))),m.isSkinnedMesh){const E=m.skeleton;u.get(E)!==x&&(E.update(),u.set(E,x))}return _}function h(){u=new WeakMap}function p(m){const x=m.target;x.removeEventListener("dispose",p),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:h}}const lw={[Lm]:"LINEAR_TONE_MAPPING",[Um]:"REINHARD_TONE_MAPPING",[Om]:"CINEON_TONE_MAPPING",[Mf]:"ACES_FILMIC_TONE_MAPPING",[zm]:"AGX_TONE_MAPPING",[Im]:"NEUTRAL_TONE_MAPPING",[Pm]:"CUSTOM_TONE_MAPPING"};function cw(o,e,i,s,l,u){const d=new yi(e,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,m=null;const x=new ci;x.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new sn([0,2,0,0,2,0],2));const v=new r1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new Pe(x,v),E=new Jm(-1,1,1,-1,0,1);let A=null,O=null,b=!1,y,C=null,z=[],w=!1;this.setSize=function(I,N){d.setSize(I,N),h!==null&&h.setSize(I,N),p!==null&&p.setSize(I,N);for(let M=0;M<z.length;M++){const R=z[M];R.setSize&&R.setSize(I,N)}},this.setEffects=function(I){z=I,w=z.length>0&&z[0].isRenderPass===!0;const N=d.width,M=d.height;z.length>0&&h===null&&(h=new yi(N,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}),p=new yi(N,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}));const R=l===!0&&z.some(H=>H.needsDepthTexture===!0);R!==(d.depthTexture!==null)&&(R===!0&&m===null&&(m=new Oo(N,M),u===!0&&(m.format=zs,m.type=Uo)),d.dispose(),d.depthTexture=R?m:null,d.resolveDepthBuffer=R,d.storeMultisampledDepthBuffer=R);for(let H=0;H<z.length;H++){const F=z[H];F.setSize&&F.setSize(N,M),R&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(m)}},this.begin=function(I,N){if(b||I.toneMapping===qa&&z.length===0)return!1;if(C=N,N!==null){const M=N.width,R=N.height;(d.width!==M||d.height!==R)&&this.setSize(M,R)}return w===!1&&I.setRenderTarget(d),y=I.toneMapping,I.toneMapping=qa,!0},this.hasRenderPass=function(){return w},this.end=function(I,N){I.toneMapping=y,b=!0;let M=d,R=h;for(let H=0;H<z.length;H++){const F=z[H];F.enabled!==!1&&(F.render(I,R,M,N),F.needsSwap!==!1&&(M=R,R=R===h?p:h))}if(A!==I.outputColorSpace||O!==I.toneMapping){A=I.outputColorSpace,O=I.toneMapping,v.defines={},Gt.getTransfer(A)===Kt&&(v.defines.SRGB_TRANSFER="");const H=lw[O];H&&(v.defines[H]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=M.texture,I.setRenderTarget(C),I.render(_,E),C=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),x.dispose(),v.dispose()}}const h1=new ei,p1=new Oo(1,1),m1=new i1(1),g1=new YS,v1=new A2,_1=new t1,eS=[],tS=[],nS=new Float32Array(16),iS=new Float32Array(9),aS=new Float32Array(4);function Go(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=eS[l];if(u===void 0&&(u=new Float32Array(l),eS[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(u,h)}return u}function Ln(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Un(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Af(o,e){let i=tS[e];i===void 0&&(i=new Int32Array(e),tS[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function uw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function fw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ln(i,e))return;o.uniform2fv(this.addr,e),Un(i,e)}}function dw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Ln(i,e))return;o.uniform3fv(this.addr,e),Un(i,e)}}function hw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ln(i,e))return;o.uniform4fv(this.addr,e),Un(i,e)}}function pw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Ln(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Un(i,e)}else{if(Ln(i,s))return;aS.set(s),o.uniformMatrix2fv(this.addr,!1,aS),Un(i,s)}}function mw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Ln(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Un(i,e)}else{if(Ln(i,s))return;iS.set(s),o.uniformMatrix3fv(this.addr,!1,iS),Un(i,s)}}function gw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Ln(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Un(i,e)}else{if(Ln(i,s))return;nS.set(s),o.uniformMatrix4fv(this.addr,!1,nS),Un(i,s)}}function vw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function _w(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ln(i,e))return;o.uniform2iv(this.addr,e),Un(i,e)}}function xw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ln(i,e))return;o.uniform3iv(this.addr,e),Un(i,e)}}function Sw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ln(i,e))return;o.uniform4iv(this.addr,e),Un(i,e)}}function yw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function Mw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Ln(i,e))return;o.uniform2uiv(this.addr,e),Un(i,e)}}function bw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Ln(i,e))return;o.uniform3uiv(this.addr,e),Un(i,e)}}function Ew(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Ln(i,e))return;o.uniform4uiv(this.addr,e),Un(i,e)}}function Cf(o){return o.version===0&&(o.compareFunction=VS,o.needsUpdate=!0),o}function Tw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=Cf(p1):u=h1,i.setTexture2D(e||u,l)}function Aw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||v1,l)}function Cw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=Cf(m1):u=_1,i.setTextureCube(e||u,l)}function ww(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||g1,l)}function Rw(o){switch(o){case 5126:return uw;case 35664:return fw;case 35665:return dw;case 35666:return hw;case 35674:return pw;case 35675:return mw;case 35676:return gw;case 5124:case 35670:return vw;case 35667:case 35671:return _w;case 35668:case 35672:return xw;case 35669:case 35673:return Sw;case 5125:return yw;case 36294:return Mw;case 36295:return bw;case 36296:return Ew;case 35678:case 36198:case 36298:case 36306:case 35682:return Tw;case 35679:case 36299:case 36307:return Aw;case 35680:case 36300:case 36308:case 36293:return Cw;case 36289:case 36303:case 36311:case 36292:return ww}}function Nw(o,e){o.uniform1fv(this.addr,e)}function Dw(o,e){const i=Go(e,this.size,2);o.uniform2fv(this.addr,i)}function Lw(o,e){const i=Go(e,this.size,3);o.uniform3fv(this.addr,i)}function Uw(o,e){const i=Go(e,this.size,4);o.uniform4fv(this.addr,i)}function Ow(o,e){const i=Go(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Pw(o,e){const i=Go(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function zw(o,e){const i=Go(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Iw(o,e){o.uniform1iv(this.addr,e)}function Bw(o,e){o.uniform2iv(this.addr,e)}function Fw(o,e){o.uniform3iv(this.addr,e)}function Hw(o,e){o.uniform4iv(this.addr,e)}function Gw(o,e){o.uniform1uiv(this.addr,e)}function kw(o,e){o.uniform2uiv(this.addr,e)}function Vw(o,e){o.uniform3uiv(this.addr,e)}function jw(o,e){o.uniform4uiv(this.addr,e)}function Xw(o,e,i){const s=this.cache,l=e.length,u=Af(i,l);Ln(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));let d;this.type===o.SAMPLER_2D_SHADOW?d=Cf(p1):d=h1;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,u[h])}function Ww(o,e,i){const s=this.cache,l=e.length,u=Af(i,l);Ln(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||v1,u[d])}function qw(o,e,i){const s=this.cache,l=e.length,u=Af(i,l);Ln(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Cf(m1):d=_1;for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d,u[h])}function Yw(o,e,i){const s=this.cache,l=e.length,u=Af(i,l);Ln(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||g1,u[d])}function Zw(o){switch(o){case 5126:return Nw;case 35664:return Dw;case 35665:return Lw;case 35666:return Uw;case 35674:return Ow;case 35675:return Pw;case 35676:return zw;case 5124:case 35670:return Iw;case 35667:case 35671:return Bw;case 35668:case 35672:return Fw;case 35669:case 35673:return Hw;case 5125:return Gw;case 36294:return kw;case 36295:return Vw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Xw;case 35679:case 36299:case 36307:return Ww;case 35680:case 36300:case 36308:case 36293:return qw;case 36289:case 36303:case 36311:case 36292:return Yw}}class Qw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Rw(i.type)}}class Kw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Zw(i.type)}}class Jw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const Up=/(\w+)(\])?(\[|\.)?/g;function sS(o,e){o.seq.push(e),o.map[e.id]=e}function $w(o,e,i){const s=o.name,l=s.length;for(Up.lastIndex=0;;){const u=Up.exec(s),d=Up.lastIndex;let h=u[1];const p=u[2]==="]",m=u[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){sS(i,m===void 0?new Qw(h,o,e):new Kw(h,o,e));break}else{let v=i.map[h];v===void 0&&(v=new Jw(h),sS(i,v)),i=v}}}class ff{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),p=e.getUniformLocation(i,h.name);$w(h,p,this)}const l=[],u=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function rS(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const e3=37297;let t3=0;function n3(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const oS=new bt;function i3(o){Gt._getMatrix(oS,Gt.workingColorSpace,o);const e=`mat3( ${oS.elements.map(i=>i.toFixed(4))} )`;switch(Gt.getTransfer(o)){case gf:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function lS(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+n3(o.getShaderSource(e),h)}else return u}function a3(o,e){const i=i3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const s3={[Lm]:"Linear",[Um]:"Reinhard",[Om]:"Cineon",[Mf]:"ACESFilmic",[zm]:"AgX",[Im]:"Neutral",[Pm]:"Custom"};function r3(o,e){const i=s3[e];return i===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ku=new oe;function o3(){Gt.getLuminanceCoefficients(Ku);const o=Ku.x.toFixed(4),e=Ku.y.toFixed(4),i=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yl).join(`
`)}function c3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function u3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Yl(o){return o!==""}function cS(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const f3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rm(o){return o.replace(f3,d3)}function d3(o,e){const i=Lt[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rm(i)}const h3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fS(o){return o.replace(h3,p3)}function p3(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function dS(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const m3={[sf]:"SHADOWMAP_TYPE_PCF",[ql]:"SHADOWMAP_TYPE_VSM"};function g3(o){return m3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const v3={[Kl]:"ENVMAP_MODE_REFRACTION"};function _3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":v3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const x3={[LS]:"ENVMAP_BLENDING_MULTIPLY",[a2]:"ENVMAP_BLENDING_MIX",[s2]:"ENVMAP_BLENDING_ADD"};function S3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":x3[o.combine]||"ENVMAP_BLENDING_NONE"}function y3(o,e,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=g3(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=_3(i),v=S3(i),_=l3(i),E=c3(u),A=l.createProgram();let O,b,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(O=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Yl).join(`
`),O.length>0&&(O+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Yl).join(`
`),b.length>0&&(b+=`
`)):(O=[dS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yl).join(`
`),b=[dS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+x:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==qa?"#define TONE_MAPPING":"",i.toneMapping!==qa?Lt.tonemapping_pars_fragment:"",i.toneMapping!==qa?r3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,a3("linearToOutputTexel",i.outputColorSpace),o3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Yl).join(`
`)),d=Rm(d),d=cS(d,i),d=uS(d,i),h=Rm(h),h=cS(h,i),h=uS(h,i),d=fS(d),h=fS(h),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,O=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,b=["#define varying in",i.glslVersion===Ex?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ex?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const C=y+O+d,z=y+b+h,w=rS(l,l.VERTEX_SHADER,C),I=rS(l,l.FRAGMENT_SHADER,z);l.attachShader(A,w),l.attachShader(A,I),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function N(F){if(o.debug.checkShaderErrors){const k=l.getProgramInfoLog(A)||"",G=l.getShaderInfoLog(w)||"",$=l.getShaderInfoLog(I)||"",j=k.trim(),J=G.trim(),X=$.trim();let q=!0,ie=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,w,I);else{const Y=lS(l,w,"vertex"),le=lS(l,I,"fragment");qt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+j+`
`+Y+`
`+le)}else j!==""?Mt("WebGLProgram: Program Info Log:",j):(J===""||X==="")&&(ie=!1);ie&&(F.diagnostics={runnable:q,programLog:j,vertexShader:{log:J,prefix:O},fragmentShader:{log:X,prefix:b}})}l.deleteShader(w),l.deleteShader(I),M=new ff(l,A),R=u3(l,A)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let H=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=l.getProgramParameter(A,e3)),H},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=t3++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=w,this.fragmentShader=I,this}let M3=0;class b3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new E3(e),i.set(e,s)),s}}class E3{constructor(e){this.id=M3++,this.code=e,this.usedTimes=0}}function T3(o){return o===gr||o===hf||o===pf}function A3(o,e,i,s,l,u){const d=new ZS,h=new b3,p=new Set,m=[],x=new Map,v=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return p.add(M),M===0?"uv":`uv${M}`}function A(M,R,H,F,k,G){const $=F.fog,j=k.geometry,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||J,X),ie=_[M.type];let Y=s.precision;M.precision!==null&&(Y=s.getMaxPrecision(M.precision),Y!==M.precision&&Mt("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));const le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_e=le!==void 0?le.length:0;let Ue=0;j.morphAttributes.position!==void 0&&(Ue=1),j.morphAttributes.normal!==void 0&&(Ue=2),j.morphAttributes.color!==void 0&&(Ue=3);let ct,P,ee,Ee;if(ie){const qe=Sa[ie];ct=qe.vertexShader,P=qe.fragmentShader}else{ct=M.vertexShader,P=M.fragmentShader;const qe=h.getVertexShaderStage(M),Dt=h.getFragmentShaderStage(M);h.update(M,qe,Dt),ee=qe.id,Ee=Dt.id}const Re=o.getRenderTarget(),Se=o.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,K=k.isBatchedMesh===!0,ae=!!M.map,Ne=!!M.matcap,Ke=!!q,me=Ke&&q.isPMREMTexture===!0,De=!!M.aoMap,et=!!M.lightMap,ht=!!M.bumpMap&&M.wireframe===!1,tt=!!M.normalMap,cn=!!M.displacementMap,Pt=!!M.emissiveMap,on=!!M.metalnessMap,Te=!!M.roughnessMap,Vt=M.anisotropy>0,B=M.clearcoat>0,ft=M.diffuseRoughness>0,ut=M.dispersion>0,Rt=M.retroreflectivity>0,ke=M.iridescence>0,Nt=M.sheen>0,Je=M.transmission>0,dt=Vt&&!!M.anisotropyMap,U=B&&!!M.clearcoatMap,T=B&&!!M.clearcoatNormalMap,ne=B&&!!M.clearcoatRoughnessMap,Le=ft&&!!M.diffuseRoughnessMap,ge=ke&&!!M.iridescenceMap,Oe=ke&&!!M.iridescenceThicknessMap,Ie=Nt&&!!M.sheenColorMap,fe=Nt&&!!M.sheenRoughnessMap,ye=!!M.specularMap,Be=!!M.specularColorMap,W=!!M.specularIntensityMap,be=Je&&!!M.transmissionMap,xe=Je&&!!M.thicknessMap,Ve=!!M.gradientMap,Ge=!!M.alphaMap,je=M.alphaTest>0,it=!!M.alphaHash,ze=!!M.extensions;let we=qa;M.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(we=o.toneMapping);const Fe=me?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,mt={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:ct,fragmentShader:P,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:Ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:K,batchingColor:K&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,outputColorSpace:Re===null?o.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ae,matcap:Ne,envMap:Ke,envMapMode:Ke&&q.mapping,envMapPMREM:me,envMapMaxLod:me?Fe.length-1:null,envMapSize:me?Fe[0].width:null,aoMap:De,lightMap:et,bumpMap:ht,normalMap:tt,displacementMap:cn,emissiveMap:Pt,normalMapObjectSpace:tt&&M.normalMapType===l2,normalMapTangentSpace:tt&&M.normalMapType===Am,packedNormalMap:tt&&M.normalMapType===Am&&T3(M.normalMap.format),metalnessMap:on,roughnessMap:Te,anisotropy:Vt,anisotropyMap:dt,clearcoat:B,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:ne,diffuseRoughness:ft,diffuseRoughnessMap:Le,dispersion:ut,retroreflection:Rt,iridescence:ke,iridescenceMap:ge,iridescenceThicknessMap:Oe,sheen:Nt,sheenColorMap:Ie,sheenRoughnessMap:fe,specularMap:ye,specularColorMap:Be,specularIntensityMap:W,transmission:Je,transmissionMap:be,thicknessMap:xe,gradientMap:Ve,opaque:M.transparent===!1&&M.blending===Zl&&M.alphaToCoverage===!1,alphaMap:Ge,alphaTest:je,alphaHash:it,combine:M.combine,mapUv:ae&&E(M.map.channel),aoMapUv:De&&E(M.aoMap.channel),lightMapUv:et&&E(M.lightMap.channel),bumpMapUv:ht&&E(M.bumpMap.channel),normalMapUv:tt&&E(M.normalMap.channel),displacementMapUv:cn&&E(M.displacementMap.channel),emissiveMapUv:Pt&&E(M.emissiveMap.channel),metalnessMapUv:on&&E(M.metalnessMap.channel),roughnessMapUv:Te&&E(M.roughnessMap.channel),anisotropyMapUv:dt&&E(M.anisotropyMap.channel),clearcoatMapUv:U&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&E(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Le&&E(M.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&E(M.sheenRoughnessMap.channel),specularMapUv:ye&&E(M.specularMap.channel),specularColorMapUv:Be&&E(M.specularColorMap.channel),specularIntensityMapUv:W&&E(M.specularIntensityMap.channel),transmissionMapUv:be&&E(M.transmissionMap.channel),thicknessMapUv:xe&&E(M.thicknessMap.channel),alphaMapUv:Ge&&E(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(tt||Vt),vertexNormals:!!j.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!j.attributes.uv&&(ae||Ge),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||j.attributes.normal===void 0&&tt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Se,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ue,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:G.filter(qe=>qe.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:we,decodeVideoTexture:ae&&M.map.isVideoTexture===!0&&Gt.getTransfer(M.map.colorSpace)===Kt,decodeVideoTextureEmissive:Pt&&M.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(M.emissiveMap.colorSpace)===Kt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qi,flipSided:M.side===li,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return mt.vertexUv1s=p.has(1),mt.vertexUv2s=p.has(2),mt.vertexUv3s=p.has(3),p.clear(),mt}function O(M){const R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(const H in M.defines)R.push(H),R.push(M.defines[H]);return M.isRawShaderMaterial===!1&&(b(R,M),y(R,M),R.push(o.outputColorSpace)),R.push(M.customProgramCacheKey),R.join()}function b(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapPMREM),M.push(R.envMapMaxLod),M.push(R.envMapSize),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.diffuseRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.numSunLights),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numSunLightShadows),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.numLightProbeGrids),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function y(M,R){d.disableAll(),R.instancing&&d.enable(0),R.instancingColor&&d.enable(1),R.instancingMorph&&d.enable(2),R.matcap&&d.enable(3),R.envMap&&d.enable(4),R.normalMapObjectSpace&&d.enable(5),R.normalMapTangentSpace&&d.enable(6),R.clearcoat&&d.enable(7),R.iridescence&&d.enable(8),R.alphaTest&&d.enable(9),R.vertexColors&&d.enable(10),R.vertexAlphas&&d.enable(11),R.vertexUv1s&&d.enable(12),R.vertexUv2s&&d.enable(13),R.vertexUv3s&&d.enable(14),R.vertexTangents&&d.enable(15),R.anisotropy&&d.enable(16),R.alphaHash&&d.enable(17),R.batching&&d.enable(18),R.dispersion&&d.enable(19),R.retroreflection&&d.enable(24),R.diffuseRoughness&&d.enable(25),R.batchingColor&&d.enable(20),R.gradientMap&&d.enable(21),R.packedNormalMap&&d.enable(22),R.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),R.numLightProbeGrids>0&&d.enable(22),R.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function C(M){const R=_[M.type];let H;if(R){const F=Sa[R];H=ic.clone(F.uniforms)}else H=M.uniforms;return H}function z(M,R){let H=x.get(R);return H!==void 0?++H.usedTimes:(H=new y3(o,R,M,l),m.push(H),x.set(R,H)),H}function w(M){if(--M.usedTimes===0){const R=m.indexOf(M);m[R]=m[m.length-1],m.pop(),x.delete(M.cacheKey),M.destroy()}}function I(M){h.remove(M)}function N(){h.dispose()}return{getParameters:A,getProgramCacheKey:O,getUniforms:C,acquireProgram:z,releaseProgram:w,releaseShaderCache:I,programs:m,dispose:N}}function C3(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function w3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function hS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function pS(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(_){let E=0;return _.isInstancedMesh&&(E+=2),_.isSkinnedMesh&&(E+=1),E}function h(_,E,A,O,b,y){let C=o[e];return C===void 0?(C={id:_.id,object:_,geometry:E,material:A,materialVariant:d(_),groupOrder:O,renderOrder:_.renderOrder,z:b,group:y},o[e]=C):(C.id=_.id,C.object=_,C.geometry=E,C.material=A,C.materialVariant=d(_),C.groupOrder=O,C.renderOrder=_.renderOrder,C.z=b,C.group=y),e++,C}function p(_,E,A,O,b,y,C){C.reversedDepth===!0&&(b=-b);const z=h(_,E,A,O,b,y);A.transmission>0?s.push(z):A.transparent===!0?l.push(z):i.push(z)}function m(_,E,A,O,b,y){const C=h(_,E,A,O,b,y);A.transmission>0?s.unshift(C):A.transparent===!0?l.unshift(C):i.unshift(C)}function x(_,E){i.length>1&&i.sort(_||w3),s.length>1&&s.sort(E||hS),l.length>1&&l.sort(E||hS)}function v(){for(let _=e,E=o.length;_<E;_++){const A=o[_];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:v,sort:x}}function R3(){let o=new WeakMap;function e(s,l){const u=o.get(s);let d;return u===void 0?(d=new pS,o.set(s,[d])):l>=u.length?(d=new pS,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function N3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new oe,color:new At};break;case"SpotLight":i={position:new oe,direction:new oe,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new oe,color:new At,distance:0,decay:0};break;case"HemisphereLight":i={direction:new oe,skyColor:new At,groundColor:new At};break;case"RectAreaLight":i={color:new At,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return o[e.id]=i,i}}}function D3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let L3=0;function U3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function O3(o){const e=new N3,i=D3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new oe);const l=new oe,u=new pn,d=new pn;function h(m){let x=0,v=0,_=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let E=0,A=0,O=0,b=0,y=0,C=0,z=0,w=0,I=0,N=0,M=0,R=0,H=0,F=0;m.sort(U3);for(let G=0,$=m.length;G<$;G++){const j=m[G],J=j.color,X=j.intensity,q=j.distance;let ie=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===gr?ie=j.shadow.map.texture:ie=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)x+=J.r*X,v+=J.g*X,_+=J.b*X;else if(j.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(j.sh.coefficients[Y],X);F++}else if(j.isSunLight){const Y=e.get(j);if(Y.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const le=j.shadow,_e=i.get(j);_e.shadowIntensity=le.intensity,_e.shadowBias=le.bias,_e.shadowNormalBias=le.normalBias,_e.shadowRadius=le.radius,_e.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),s.sunShadow[A]=_e,s.sunShadowMap[A]=ie;const Ue=le.getViewportCount();for(let ct=0;ct<Ue;ct++)s.sunShadowMatrix[O+ct]=le.getMatrix(ct),s.sunShadowCascade[O+ct]=le._cascadeData[ct];O+=Ue,A++}s.sun[E]=Y,E++}else if(j.isDirectionalLight){const Y=e.get(j);if(Y.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const le=j.shadow,_e=i.get(j);_e.shadowIntensity=le.intensity,_e.shadowBias=le.bias,_e.shadowNormalBias=le.normalBias,_e.shadowRadius=le.radius,_e.shadowMapSize=le.mapSize,s.directionalShadow[b]=_e,s.directionalShadowMap[b]=ie,s.directionalShadowMatrix[b]=j.shadow.matrix,I++}s.directional[b]=Y,b++}else if(j.isSpotLight){const Y=e.get(j);Y.position.setFromMatrixPosition(j.matrixWorld),Y.color.copy(J).multiplyScalar(X),Y.distance=q,Y.coneCos=Math.cos(j.angle),Y.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Y.decay=j.decay,s.spot[C]=Y;const le=j.shadow;if(j.map&&(s.spotLightMap[R]=j.map,R++,le.updateMatrices(j),j.castShadow&&H++),s.spotLightMatrix[C]=le.matrix,j.castShadow){const _e=i.get(j);_e.shadowIntensity=le.intensity,_e.shadowBias=le.bias,_e.shadowNormalBias=le.normalBias,_e.shadowRadius=le.radius,_e.shadowMapSize=le.mapSize,s.spotShadow[C]=_e,s.spotShadowMap[C]=ie,M++}C++}else if(j.isRectAreaLight){const Y=e.get(j);Y.color.copy(J).multiplyScalar(X),Y.halfWidth.set(j.width*.5,0,0),Y.halfHeight.set(0,j.height*.5,0),s.rectArea[z]=Y,z++}else if(j.isPointLight){const Y=e.get(j);if(Y.color.copy(j.color).multiplyScalar(j.intensity),Y.distance=j.distance,Y.decay=j.decay,j.castShadow){const le=j.shadow,_e=i.get(j);_e.shadowIntensity=le.intensity,_e.shadowBias=le.bias,_e.shadowNormalBias=le.normalBias,_e.shadowRadius=le.radius,_e.shadowMapSize=le.mapSize,_e.shadowCameraNear=le.camera.near,_e.shadowCameraFar=le.camera.far,s.pointShadow[y]=_e,s.pointShadowMap[y]=ie,s.pointShadowMatrix[y]=j.shadow.matrix,N++}s.point[y]=Y,y++}else if(j.isHemisphereLight){const Y=e.get(j);Y.skyColor.copy(j.color).multiplyScalar(X),Y.groundColor.copy(j.groundColor).multiplyScalar(X),s.hemi[w]=Y,w++}}z>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=$e.LTC_FLOAT_1,s.rectAreaLTC2=$e.LTC_FLOAT_2):(s.rectAreaLTC1=$e.LTC_HALF_1,s.rectAreaLTC2=$e.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=v,s.ambient[2]=_;const k=s.hash;(k.sunLength!==E||k.directionalLength!==b||k.pointLength!==y||k.spotLength!==C||k.rectAreaLength!==z||k.hemiLength!==w||k.numSunShadows!==A||k.numDirectionalShadows!==I||k.numPointShadows!==N||k.numSpotShadows!==M||k.numSpotMaps!==R||k.numLightProbes!==F)&&(s.sun.length=E,s.directional.length=b,s.spot.length=C,s.rectArea.length=z,s.point.length=y,s.hemi.length=w,s.sunShadow.length=A,s.sunShadowMap.length=A,s.sunShadowMatrix.length=O,s.sunShadowCascade.length=O,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=N,s.pointShadowMap.length=N,s.pointShadowMatrix.length=N,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+R-H,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=F,k.sunLength=E,k.directionalLength=b,k.pointLength=y,k.spotLength=C,k.rectAreaLength=z,k.hemiLength=w,k.numSunShadows=A,k.numDirectionalShadows=I,k.numPointShadows=N,k.numSpotShadows=M,k.numSpotMaps=R,k.numLightProbes=F,s.version=L3++)}function p(m,x){let v=0,_=0,E=0,A=0,O=0,b=0;const y=x.matrixWorldInverse;for(let C=0,z=m.length;C<z;C++){const w=m[C];if(w.isSunLight){const I=s.sun[v];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(y),v++}else if(w.isDirectionalLight){const I=s.directional[_];I.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(y),_++}else if(w.isSpotLight){const I=s.spot[A];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(y),I.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(y),A++}else if(w.isRectAreaLight){const I=s.rectArea[O];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(y),d.identity(),u.copy(w.matrixWorld),u.premultiply(y),d.extractRotation(u),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(d),I.halfHeight.applyMatrix4(d),O++}else if(w.isPointLight){const I=s.point[E];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(y),E++}else if(w.isHemisphereLight){const I=s.hemi[b];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(y),b++}}}return{setup:h,setupView:p,state:s}}function mS(o){const e=new O3(o),i=[],s=[],l=[];function u(v){x.camera=v,i.length=0,s.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){s.push(v)}function p(){e.setup(i),l.sort((v,_)=>v.priority-_.priority||v.id-_.id)}function m(v){e.setupView(i,v)}const x={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:x,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:h}}function P3(o){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new mS(o),e.set(l,[h])):u>=d.length?(h=new mS(o),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const z3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,B3=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],F3=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],gS=new pn,Wl=new oe,Op=new oe;function H3(o,e,i){let s=new tc;const l=new rt,u=new rt,d=new _n,h=new Q2,p=new K2,m={},x=i.maxTextureSize,v={[mr]:li,[li]:mr,[qi]:qi},_=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:z3,fragmentShader:I3}),E=_.clone();E.defines.HORIZONTAL_PASS=1;const A=new ci;A.setAttribute("position",new Bs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const O=new Pe(A,_),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sf;let y=this.type;this.render=function(N,M,R){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||N.length===0)return;this.type===RS&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sf);const H=o.getRenderTarget(),F=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),G=o.state;G.setBlending(pr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const $=y!==this.type;$&&M.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(J=>J.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,J=N.length;j<J;j++){const X=N[j],q=X.shadow;if(q===void 0){Mt("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const ie=q.getFrameExtents();l.multiply(ie),u.copy(q.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(u.x=Math.floor(x/ie.x),l.x=u.x*ie.x,q.mapSize.x=u.x),l.y>x&&(u.y=Math.floor(x/ie.y),l.y=u.y*ie.y,q.mapSize.y=u.y));const Y=o.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||$===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ql){if(X.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new yi(l.x,l.y,{format:gr,type:Si,minFilter:_i,magFilter:_i,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new Oo(l.x,l.y,ya),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=Fs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qn,q.map.depthTexture.magFilter=Qn}else X.isPointLight?(q.map=new $m(l.x),q.map.depthTexture=new i1(l.x,Ea)):(q.map=new yi(l.x,l.y),q.map.depthTexture=new Oo(l.x,l.y,Ea)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=Fs,this.type===sf?(q.map.depthTexture.compareFunction=Y?kS:GS,q.map.depthTexture.minFilter=_i,q.map.depthTexture.magFilter=_i):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qn,q.map.depthTexture.magFilter=Qn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==l.x||q.map.height!==l.y)&&q.map.setSize(l.x,l.y);const le=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();X.isPointLight!==!0&&q.updateMatrices(X,R);const _e=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:R.layers;for(let Ue=0;Ue<le;Ue++){const ct=q.getCamera(Ue);if(X.isPointLight){const P=q.camera,ee=q.matrix,Ee=X.distance||P.far;Ee!==P.far&&(P.far=Ee,P.updateProjectionMatrix()),Wl.setFromMatrixPosition(X.matrixWorld),P.position.copy(Wl),Op.copy(P.position),Op.add(B3[Ue]),P.up.copy(F3[Ue]),P.lookAt(Op),P.updateMatrixWorld(),ee.makeTranslation(-Wl.x,-Wl.y,-Wl.z),gS.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),q._frustum.setFromProjectionMatrix(gS,P.coordinateSystem,P.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)o.setRenderTarget(q.map,Ue),o.clear();else{Ue===0&&(o.setRenderTarget(q.map),o.clear());const P=q.getViewport(Ue);d.set(u.x*P.x,u.y*P.y,u.x*P.z,u.y*P.w),G.viewport(d)}s=q.getFrustum(Ue),w(M,R,ct,X,_e,this.type)}q.isPointLightShadow!==!0&&this.type===ql&&C(q,R),q.needsUpdate=!1}y=this.type,b.needsUpdate=!1,o.setRenderTarget(H,F,k)};function C(N,M){const R=e.update(O);_.defines.VSM_SAMPLES!==N.blurSamples&&(_.defines.VSM_SAMPLES=N.blurSamples,E.defines.VSM_SAMPLES=N.blurSamples,_.needsUpdate=!0,E.needsUpdate=!0),N.mapPass===null?N.mapPass=new yi(l.x,l.y,{format:gr,type:Si}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),_.uniforms.shadow_pass.value=N.map.depthTexture,_.uniforms.resolution.value.set(N.map.width,N.map.height),_.uniforms.radius.value=N.radius,o.setRenderTarget(N.mapPass),o.clear(),o.renderBufferDirect(M,null,R,_,O,null),E.uniforms.shadow_pass.value=N.mapPass.texture,E.uniforms.resolution.value.set(N.map.width,N.map.height),E.uniforms.radius.value=N.radius,o.setRenderTarget(N.map),o.clear(),o.renderBufferDirect(M,null,R,E,O,null)}function z(N,M,R,H){let F=null;const k=R.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(k!==void 0)F=k;else if(F=R.isPointLight===!0?p:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const G=F.uuid,$=M.uuid;let j=m[G];j===void 0&&(j={},m[G]=j);let J=j[$];J===void 0&&(J=F.clone(),j[$]=J,M.addEventListener("dispose",I)),F=J}if(F.visible=M.visible,F.wireframe=M.wireframe,H===ql?F.side=M.shadowSide!==null?M.shadowSide:M.side:F.side=M.shadowSide!==null?M.shadowSide:v[M.side],F.alphaMap=M.alphaMap,F.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,F.map=M.map,F.clipShadows=M.clipShadows,F.clippingPlanes=M.clippingPlanes,F.clipIntersection=M.clipIntersection,F.displacementMap=M.displacementMap,F.displacementScale=M.displacementScale,F.displacementBias=M.displacementBias,F.wireframeLinewidth=M.wireframeLinewidth,F.linewidth=M.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const G=o.properties.get(F);G.light=R}return F}function w(N,M,R,H,F,k){if(N.visible===!1)return;if(N.layers.test(F)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&k===ql)&&(!N.frustumCulled||N.intersectsFrustum(s))){N.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,N.matrixWorld);const j=e.update(N),J=N.material;if(Array.isArray(J)){const X=j.groups;for(let q=0,ie=X.length;q<ie;q++){const Y=X[q],le=J[Y.materialIndex];if(le&&le.visible){const _e=z(N,le,H,k);N.onBeforeShadow(o,N,M,R,j,_e,Y),o.renderBufferDirect(R,null,j,_e,N,Y),N.onAfterShadow(o,N,M,R,j,_e,Y)}}}else if(J.visible){const X=z(N,J,H,k);N.onBeforeShadow(o,N,M,R,j,X,null),o.renderBufferDirect(R,null,j,X,N,null),N.onAfterShadow(o,N,M,R,j,X,null)}}const $=N.children;for(let j=0,J=$.length;j<J;j++)w($[j],M,R,H,F,k)}function I(N){N.target.removeEventListener("dispose",I);for(const R in m){const H=m[R],F=N.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}}function G3(o,e){function i(){let W=!1;const be=new _n;let xe=null;const Ve=new _n(0,0,0,0);return{setMask:function(Ge){xe!==Ge&&!W&&(o.colorMask(Ge,Ge,Ge,Ge),xe=Ge)},setLocked:function(Ge){W=Ge},setClear:function(Ge,je,it,ze,we){we===!0&&(Ge*=ze,je*=ze,it*=ze),be.set(Ge,je,it,ze),Ve.equals(be)===!1&&(o.clearColor(Ge,je,it,ze),Ve.copy(be))},reset:function(){W=!1,xe=null,Ve.set(-1,0,0,0)}}}function s(){let W=!1,be=!1,xe=null,Ve=null,Ge=null;return{setReversed:function(je){if(be!==je){const it=e.get("EXT_clip_control");je?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),be=je;const ze=Ge;Ge=null,this.setClear(ze)}},getReversed:function(){return be},setTest:function(je){je?Se(o.DEPTH_TEST):He(o.DEPTH_TEST)},setMask:function(je){xe!==je&&!W&&(o.depthMask(je),xe=je)},setFunc:function(je){if(be&&(je=_2[je]),Ve!==je){switch(je){case kp:o.depthFunc(o.NEVER);break;case Vp:o.depthFunc(o.ALWAYS);break;case jp:o.depthFunc(o.LESS);break;case Ql:o.depthFunc(o.LEQUAL);break;case Xp:o.depthFunc(o.EQUAL);break;case Wp:o.depthFunc(o.GEQUAL);break;case qp:o.depthFunc(o.GREATER);break;case Yp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ve=je}},setLocked:function(je){W=je},setClear:function(je){Ge!==je&&(Ge=je,be&&(je=1-je),o.clearDepth(je))},reset:function(){W=!1,xe=null,Ve=null,Ge=null,be=!1}}}function l(){let W=!1,be=null,xe=null,Ve=null,Ge=null,je=null,it=null,ze=null,we=null;return{setTest:function(Fe){W||(Fe?Se(o.STENCIL_TEST):He(o.STENCIL_TEST))},setMask:function(Fe){be!==Fe&&!W&&(o.stencilMask(Fe),be=Fe)},setFunc:function(Fe,mt,qe){(xe!==Fe||Ve!==mt||Ge!==qe)&&(o.stencilFunc(Fe,mt,qe),xe=Fe,Ve=mt,Ge=qe)},setOp:function(Fe,mt,qe){(je!==Fe||it!==mt||ze!==qe)&&(o.stencilOp(Fe,mt,qe),je=Fe,it=mt,ze=qe)},setLocked:function(Fe){W=Fe},setClear:function(Fe){we!==Fe&&(o.clearStencil(Fe),we=Fe)},reset:function(){W=!1,be=null,xe=null,Ve=null,Ge=null,je=null,it=null,ze=null,we=null}}}const u=new i,d=new s,h=new l;let p={};const m=new WeakMap;let x={},v={},_={},E=new WeakMap,A=[],O=null,b=!1,y=null,C=null,z=null,w=null,I=null,N=null,M=null,R=new At(0,0,0),H=0,F=!1,k=null,G=null,$=null,j=null,J=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ie=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=ie>=1):Y.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=ie>=2);let le=null,_e={};const Ue=o.getParameter(o.SCISSOR_BOX),ct=o.getParameter(o.VIEWPORT),P=new _n().fromArray(Ue),ee=new _n().fromArray(ct);function Ee(W,be,xe,Ve){const Ge=new Uint8Array(4),je=o.createTexture();o.bindTexture(W,je),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let it=0;it<xe;it++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(be,0,o.RGBA,1,1,Ve,0,o.RGBA,o.UNSIGNED_BYTE,Ge):o.texImage2D(be+it,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ge);return je}const Re={};Re[o.TEXTURE_2D]=Ee(o.TEXTURE_2D,o.TEXTURE_2D,1),Re[o.TEXTURE_CUBE_MAP]=Ee(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[o.TEXTURE_2D_ARRAY]=Ee(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Re[o.TEXTURE_3D]=Ee(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Se(o.DEPTH_TEST),d.setFunc(Ql),ht(!1),tt(yx),Se(o.CULL_FACE),De(pr);function Se(W){x[W]!==!0&&(o.enable(W),x[W]=!0)}function He(W){x[W]!==!1&&(o.disable(W),x[W]=!1)}function K(W,be){return _[W]!==be?(o.bindFramebuffer(W,be),_[W]=be,W===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=be),W===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=be),!0):!1}function ae(W,be){let xe=A,Ve=!1;if(W){xe=E.get(be),xe===void 0&&(xe=[],E.set(be,xe));const Ge=W.textures;if(xe.length!==Ge.length||xe[0]!==o.COLOR_ATTACHMENT0){for(let je=0,it=Ge.length;je<it;je++)xe[je]=o.COLOR_ATTACHMENT0+je;xe.length=Ge.length,Ve=!0}}else xe[0]!==o.BACK&&(xe[0]=o.BACK,Ve=!0);Ve&&o.drawBuffers(xe)}function Ne(W){return O!==W?(o.useProgram(W),O=W,!0):!1}const Ke={[Co]:o.FUNC_ADD,[GE]:o.FUNC_SUBTRACT,[kE]:o.FUNC_REVERSE_SUBTRACT};Ke[VE]=o.MIN,Ke[jE]=o.MAX;const me={[XE]:o.ZERO,[WE]:o.ONE,[qE]:o.SRC_COLOR,[NS]:o.SRC_ALPHA,[$E]:o.SRC_ALPHA_SATURATE,[KE]:o.DST_COLOR,[ZE]:o.DST_ALPHA,[YE]:o.ONE_MINUS_SRC_COLOR,[DS]:o.ONE_MINUS_SRC_ALPHA,[JE]:o.ONE_MINUS_DST_COLOR,[QE]:o.ONE_MINUS_DST_ALPHA,[e2]:o.CONSTANT_COLOR,[t2]:o.ONE_MINUS_CONSTANT_COLOR,[n2]:o.CONSTANT_ALPHA,[i2]:o.ONE_MINUS_CONSTANT_ALPHA};function De(W,be,xe,Ve,Ge,je,it,ze,we,Fe){if(W===pr){b===!0&&(He(o.BLEND),b=!1);return}if(b===!1&&(Se(o.BLEND),b=!0),W!==HE){if(W!==y||Fe!==F){if((C!==Co||I!==Co)&&(o.blendEquation(o.FUNC_ADD),C=Co,I=Co),Fe)switch(W){case Zl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ba:o.blendFunc(o.ONE,o.ONE);break;case Mx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bx:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:qt("WebGLState: Invalid blending: ",W);break}else switch(W){case Zl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ba:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Mx:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bx:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",W);break}z=null,w=null,N=null,M=null,R.set(0,0,0),H=0,y=W,F=Fe}return}Ge=Ge||be,je=je||xe,it=it||Ve,(be!==C||Ge!==I)&&(o.blendEquationSeparate(Ke[be],Ke[Ge]),C=be,I=Ge),(xe!==z||Ve!==w||je!==N||it!==M)&&(o.blendFuncSeparate(me[xe],me[Ve],me[je],me[it]),z=xe,w=Ve,N=je,M=it),(ze.equals(R)===!1||we!==H)&&(o.blendColor(ze.r,ze.g,ze.b,we),R.copy(ze),H=we),y=W,F=!1}function et(W,be){W.side===qi?He(o.CULL_FACE):Se(o.CULL_FACE);let xe=W.side===li;be&&(xe=!xe),ht(xe),W.blending===Zl&&W.transparent===!1?De(pr):De(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),d.setFunc(W.depthFunc),d.setTest(W.depthTest),d.setMask(W.depthWrite),u.setMask(W.colorWrite);const Ve=W.stencilWrite;h.setTest(Ve),Ve&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Pt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Se(o.SAMPLE_ALPHA_TO_COVERAGE):He(o.SAMPLE_ALPHA_TO_COVERAGE)}function ht(W){k!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),k=W)}function tt(W){W!==BE?(Se(o.CULL_FACE),W!==G&&(W===yx?o.cullFace(o.BACK):W===FE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):He(o.CULL_FACE),G=W}function cn(W){W!==$&&(q&&o.lineWidth(W),$=W)}function Pt(W,be,xe){W?(Se(o.POLYGON_OFFSET_FILL),(j!==be||J!==xe)&&(j=be,J=xe,d.getReversed()&&(be=-be,xe=-xe),o.polygonOffset(be,xe))):He(o.POLYGON_OFFSET_FILL)}function on(W){W?Se(o.SCISSOR_TEST):He(o.SCISSOR_TEST)}function Te(W){W===void 0&&(W=o.TEXTURE0+X-1),le!==W&&(o.activeTexture(W),le=W)}function Vt(W,be,xe){xe===void 0&&(le===null?xe=o.TEXTURE0+X-1:xe=le);let Ve=_e[xe];Ve===void 0&&(Ve={type:void 0,texture:void 0},_e[xe]=Ve),(Ve.type!==W||Ve.texture!==be)&&(le!==xe&&(o.activeTexture(xe),le=xe),o.bindTexture(W,be||Re[W]),Ve.type=W,Ve.texture=be)}function B(){const W=_e[le];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ft(){try{o.compressedTexImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function ut(){try{o.compressedTexImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function Rt(){try{o.texSubImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function ke(){try{o.texSubImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function Nt(){try{o.compressedTexSubImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function Je(){try{o.compressedTexSubImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function dt(){try{o.texStorage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function U(){try{o.texStorage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function T(){try{o.texImage2D(...arguments)}catch(W){qt("WebGLState:",W)}}function ne(){try{o.texImage3D(...arguments)}catch(W){qt("WebGLState:",W)}}function Le(W){return v[W]!==void 0?v[W]:o.getParameter(W)}function ge(W,be){v[W]!==be&&(o.pixelStorei(W,be),v[W]=be)}function Oe(W){P.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),P.copy(W))}function Ie(W){ee.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),ee.copy(W))}function fe(W,be){let xe=m.get(be);xe===void 0&&(xe=new WeakMap,m.set(be,xe));let Ve=xe.get(W);Ve===void 0&&(Ve=o.getUniformBlockIndex(be,W.name),o.uniformBlockBinding(be,Ve,Ve),xe.set(W,Ve))}function ye(W,be,xe){const Ge=m.get(be).get(W);p[Ge]!==xe&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ge,xe),p[Ge]=xe)}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},v={},le=null,_e={},_={},p={},E=new WeakMap,A=[],O=null,b=!1,y=null,C=null,z=null,w=null,I=null,N=null,M=null,R=new At(0,0,0),H=0,F=!1,k=null,G=null,$=null,j=null,J=null,P.set(0,0,o.canvas.width,o.canvas.height),ee.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:Se,disable:He,bindFramebuffer:K,drawBuffers:ae,useProgram:Ne,setBlending:De,setMaterial:et,setFlipSided:ht,setCullFace:tt,setLineWidth:cn,setPolygonOffset:Pt,setScissorTest:on,activeTexture:Te,bindTexture:Vt,unbindTexture:B,compressedTexImage2D:ft,compressedTexImage3D:ut,texImage2D:T,texImage3D:ne,pixelStorei:ge,getParameter:Le,updateUBOMapping:fe,uniformBlockBinding:ye,texStorage2D:dt,texStorage3D:U,texSubImage2D:Rt,texSubImage3D:ke,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Je,scissor:Oe,viewport:Ie,reset:Be}}function k3(o,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new rt,x=new WeakMap,v=new Set;let _;const E=new WeakMap,A=new Set,O=new FinalizationRegistry(U=>A.delete(U));let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,T){return b?new OffscreenCanvas(U,T):vf("canvas")}function C(U,T,ne){let Le=1;const ge=dt(U);if((ge.width>ne||ge.height>ne)&&(Le=ne/Math.max(ge.width,ge.height)),Le<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Oe=Math.floor(Le*ge.width),Ie=Math.floor(Le*ge.height);_===void 0&&(_=y(Oe,Ie));const fe=T?y(Oe,Ie):_;return fe.width=Oe,fe.height=Ie,fe.getContext("2d").drawImage(U,0,0,Oe,Ie),Mt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Oe+"x"+Ie+")."),fe}else return"data"in U&&Mt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function z(U){return U.generateMipmaps}function w(U){o.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(U,T,ne,Le,ge,Oe=!1){if(U!==null){if(o[U]!==void 0)return o[U];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ie;Le&&(Ie=e.get("EXT_texture_norm16"),Ie||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=T;if(T===o.RED&&(ne===o.FLOAT&&(fe=o.R32F),ne===o.HALF_FLOAT&&(fe=o.R16F),ne===o.UNSIGNED_BYTE&&(fe=o.R8),ne===o.UNSIGNED_SHORT&&Ie&&(fe=Ie.R16_EXT),ne===o.SHORT&&Ie&&(fe=Ie.R16_SNORM_EXT)),T===o.RED_INTEGER&&(ne===o.UNSIGNED_BYTE&&(fe=o.R8UI),ne===o.UNSIGNED_SHORT&&(fe=o.R16UI),ne===o.UNSIGNED_INT&&(fe=o.R32UI),ne===o.BYTE&&(fe=o.R8I),ne===o.SHORT&&(fe=o.R16I),ne===o.INT&&(fe=o.R32I)),T===o.RG&&(ne===o.FLOAT&&(fe=o.RG32F),ne===o.HALF_FLOAT&&(fe=o.RG16F),ne===o.UNSIGNED_BYTE&&(fe=o.RG8),ne===o.UNSIGNED_SHORT&&Ie&&(fe=Ie.RG16_EXT),ne===o.SHORT&&Ie&&(fe=Ie.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(ne===o.UNSIGNED_BYTE&&(fe=o.RG8UI),ne===o.UNSIGNED_SHORT&&(fe=o.RG16UI),ne===o.UNSIGNED_INT&&(fe=o.RG32UI),ne===o.BYTE&&(fe=o.RG8I),ne===o.SHORT&&(fe=o.RG16I),ne===o.INT&&(fe=o.RG32I)),T===o.RGB_INTEGER&&(ne===o.UNSIGNED_BYTE&&(fe=o.RGB8UI),ne===o.UNSIGNED_SHORT&&(fe=o.RGB16UI),ne===o.UNSIGNED_INT&&(fe=o.RGB32UI),ne===o.BYTE&&(fe=o.RGB8I),ne===o.SHORT&&(fe=o.RGB16I),ne===o.INT&&(fe=o.RGB32I)),T===o.RGBA_INTEGER&&(ne===o.UNSIGNED_BYTE&&(fe=o.RGBA8UI),ne===o.UNSIGNED_SHORT&&(fe=o.RGBA16UI),ne===o.UNSIGNED_INT&&(fe=o.RGBA32UI),ne===o.BYTE&&(fe=o.RGBA8I),ne===o.SHORT&&(fe=o.RGBA16I),ne===o.INT&&(fe=o.RGBA32I)),T===o.RGB&&(ne===o.UNSIGNED_SHORT&&Ie&&(fe=Ie.RGB16_EXT),ne===o.SHORT&&Ie&&(fe=Ie.RGB16_SNORM_EXT),ne===o.UNSIGNED_INT_5_9_9_9_REV&&(fe=o.RGB9_E5),ne===o.UNSIGNED_INT_10F_11F_11F_REV&&(fe=o.R11F_G11F_B10F)),T===o.RGBA){const ye=Oe?gf:Gt.getTransfer(ge);ne===o.FLOAT&&(fe=o.RGBA32F),ne===o.HALF_FLOAT&&(fe=o.RGBA16F),ne===o.UNSIGNED_BYTE&&(fe=ye===Kt?o.SRGB8_ALPHA8:o.RGBA8),ne===o.UNSIGNED_SHORT&&Ie&&(fe=Ie.RGBA16_EXT),ne===o.SHORT&&Ie&&(fe=Ie.RGBA16_SNORM_EXT),ne===o.UNSIGNED_SHORT_4_4_4_4&&(fe=o.RGBA4),ne===o.UNSIGNED_SHORT_5_5_5_1&&(fe=o.RGB5_A1)}return(fe===o.R16F||fe===o.R32F||fe===o.RG16F||fe===o.RG32F||fe===o.RGBA16F||fe===o.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function M(U,T){let ne;return U?T===null||T===Ea||T===Uo?ne=o.DEPTH24_STENCIL8:T===ya?ne=o.DEPTH32F_STENCIL8:T===$l&&(ne=o.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ea||T===Uo?ne=o.DEPTH_COMPONENT24:T===ya?ne=o.DEPTH_COMPONENT32F:T===$l&&(ne=o.DEPTH_COMPONENT16),ne}function R(U,T){return z(U)===!0||U.isFramebufferTexture&&U.minFilter!==Qn&&U.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function H(U){const T=new WeakRef(U);s.get(U).__ref=T,A.add(T),O.register(U,T,T)}function F(U){const T=s.get(U).__ref;T!==void 0&&(A.delete(T),O.unregister(T))}function k(U){$(U.target)}function G(U){j(U.target)}function $(U){U.removeEventListener("dispose",k),F(U),X(U),U.isVideoTexture&&x.delete(U),U.isHTMLTexture&&v.delete(U)}function j(U){U.removeEventListener("dispose",G),F(U),ie(U)}function J(){for(const U of A){const T=U.deref();T!==void 0&&(T.isRenderTarget===!0?j(T):$(T))}A.clear(),v.clear()}function X(U){const T=s.get(U);if(T.__webglInit===void 0)return;const ne=U.source,Le=E.get(ne);if(Le){const ge=Le[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&q(U),Object.keys(Le).length===0&&E.delete(ne)}s.remove(U)}function q(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const ne=U.source,Le=E.get(ne);delete Le[T.__cacheKey],d.memory.textures--}function ie(U){const T=s.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ne=U.depthTexture;if(ne&&ne.renderTarget===U&&$(ne),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(T.__webglFramebuffer[ge]))for(let Oe=0;Oe<T.__webglFramebuffer[ge].length;Oe++)o.deleteFramebuffer(T.__webglFramebuffer[ge][Oe]);else o.deleteFramebuffer(T.__webglFramebuffer[ge]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[ge])}else{if(Array.isArray(T.__webglFramebuffer))for(let ge=0;ge<T.__webglFramebuffer.length;ge++)o.deleteFramebuffer(T.__webglFramebuffer[ge]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ge=0;ge<T.__webglColorRenderbuffer.length;ge++)T.__webglColorRenderbuffer[ge]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[ge]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Le=U.textures;for(let ge=0,Oe=Le.length;ge<Oe;ge++){const Ie=s.get(Le[ge]);Ie.__webglTexture&&(o.deleteTexture(Ie.__webglTexture),d.memory.textures--),s.remove(Le[ge])}s.remove(U)}let Y=0;function le(){Y=0}function _e(){return Y}function Ue(U){Y=U}function ct(){const U=Y;return U>=l.maxTextures&&Mt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+l.maxTextures),Y+=1,U}function P(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ee(U,T){const ne=s.get(U);if(U.isVideoTexture&&Nt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ne.__version!==U.version){const Le=U.image;if(Le===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(ne,U,T);return}}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ne.__webglTexture,o.TEXTURE0+T)}function Ee(U,T){const ne=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){et(ne,U,T);return}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ne.__webglTexture,o.TEXTURE0+T)}function Re(U,T){const ne=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){et(ne,U,T);return}i.bindTexture(o.TEXTURE_3D,ne.__webglTexture,o.TEXTURE0+T)}function Se(U,T){const ne=s.get(U);if(U.version>0&&ne.__version!==U.version){ht(ne,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ne.__webglTexture,o.TEXTURE0+T)}const He={[Jl]:o.REPEAT,[Wa]:o.CLAMP_TO_EDGE,[Zp]:o.MIRRORED_REPEAT},K={[Qn]:o.NEAREST,[r2]:o.NEAREST_MIPMAP_NEAREST,[Cu]:o.NEAREST_MIPMAP_LINEAR,[_i]:o.LINEAR,[op]:o.LINEAR_MIPMAP_NEAREST,[Ps]:o.LINEAR_MIPMAP_LINEAR},ae={[u2]:o.NEVER,[VS]:o.ALWAYS,[f2]:o.LESS,[GS]:o.LEQUAL,[d2]:o.EQUAL,[kS]:o.GEQUAL,[h2]:o.GREATER,[p2]:o.NOTEQUAL};function Ne(U,T){if(T.type===ya&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===op||T.magFilter===Cu||T.magFilter===Ps||T.minFilter===_i||T.minFilter===op||T.minFilter===Cu||T.minFilter===Ps)&&Mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,He[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,He[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,He[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,K[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qn||T.minFilter!==Cu&&T.minFilter!==Ps||T.type===ya&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(U,T){let ne=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",k),H(T));const Le=T.source;let ge=E.get(Le);ge===void 0&&(ge={},E.set(Le,ge));const Oe=P(T);if(Oe!==U.__cacheKey){ge[Oe]===void 0&&(ge[Oe]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ne=!0),ge[Oe].usedTimes++;const Ie=ge[U.__cacheKey];Ie!==void 0&&(ge[U.__cacheKey].usedTimes--,Ie.usedTimes===0&&q(T)),U.__cacheKey=Oe,U.__webglTexture=ge[Oe].texture}return ne}function me(U,T,ne){return Math.floor(Math.floor(U/ne)/T)}function De(U,T,ne,Le){const Oe=U.updateRanges;if(Oe.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,ne,Le,T.data);else{Oe.sort((W,be)=>W.start-be.start);let Ie=0;for(let W=1;W<Oe.length;W++){const be=Oe[Ie],xe=Oe[W],Ve=be.start+be.count,Ge=me(xe.start,T.width,4),je=me(be.start,T.width,4);xe.start<=Ve+1&&Ge===je&&me(xe.start+xe.count-1,T.width,4)===Ge?be.count=Math.max(be.count,xe.start+xe.count-be.start):(++Ie,Oe[Ie]=xe)}Oe.length=Ie+1;const fe=i.getParameter(o.UNPACK_ROW_LENGTH),ye=i.getParameter(o.UNPACK_SKIP_PIXELS),Be=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let W=0,be=Oe.length;W<be;W++){const xe=Oe[W],Ve=Math.floor(xe.start/4),Ge=Math.ceil(xe.count/4),je=Ve%T.width,it=Math.floor(Ve/T.width),ze=Ge,we=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,je),i.pixelStorei(o.UNPACK_SKIP_ROWS,it),i.texSubImage2D(o.TEXTURE_2D,0,je,it,ze,we,ne,Le,T.data)}U.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,fe),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(o.UNPACK_SKIP_ROWS,Be)}}function et(U,T,ne){let Le=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Le=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Le=o.TEXTURE_3D);const ge=Ke(U,T),Oe=T.source;i.bindTexture(Le,U.__webglTexture,o.TEXTURE0+ne);const Ie=s.get(Oe);if(Oe.version!==Ie.__version||ge===!0){if(i.activeTexture(o.TEXTURE0+ne),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const we=Gt.getPrimaries(Gt.workingColorSpace),Fe=T.colorSpace===Us?null:Gt.getPrimaries(T.colorSpace),mt=T.colorSpace===Us||we===Fe?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let ye=C(T.image,!1,l.maxTextureSize);ye=Je(T,ye);const Be=u.convert(T.format,T.colorSpace),W=u.convert(T.type);let be=N(T.internalFormat,Be,W,T.normalized,T.colorSpace,T.isVideoTexture);Ne(Le,T);let xe;const Ve=T.mipmaps,Ge=T.isVideoTexture!==!0,je=Ie.__version===void 0||ge===!0,it=Oe.dataReady,ze=R(T,ye);if(T.isDepthTexture)be=M(T.format===zs,T.type),je&&(Ge?i.texStorage2D(o.TEXTURE_2D,1,be,ye.width,ye.height):i.texImage2D(o.TEXTURE_2D,0,be,ye.width,ye.height,0,Be,W,null));else if(T.isDataTexture)if(Ve.length>0){Ge&&je&&i.texStorage2D(o.TEXTURE_2D,ze,be,Ve[0].width,Ve[0].height);for(let we=0,Fe=Ve.length;we<Fe;we++)xe=Ve[we],Ge?it&&i.texSubImage2D(o.TEXTURE_2D,we,0,0,xe.width,xe.height,Be,W,xe.data):i.texImage2D(o.TEXTURE_2D,we,be,xe.width,xe.height,0,Be,W,xe.data);T.generateMipmaps=!1}else Ge?(je&&i.texStorage2D(o.TEXTURE_2D,ze,be,ye.width,ye.height),it&&De(T,ye,Be,W)):i.texImage2D(o.TEXTURE_2D,0,be,ye.width,ye.height,0,Be,W,ye.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ge&&je&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ze,be,Ve[0].width,Ve[0].height,ye.depth);for(let we=0,Fe=Ve.length;we<Fe;we++)if(xe=Ve[we],T.format!==Ma)if(Be!==null)if(Ge){if(it)if(T.layerUpdates.size>0){const mt=Zx(xe.width,xe.height,T.format,T.type);for(const qe of T.layerUpdates){const Dt=xe.data.subarray(qe*mt/xe.data.BYTES_PER_ELEMENT,(qe+1)*mt/xe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,qe,xe.width,xe.height,1,Be,Dt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,0,xe.width,xe.height,ye.depth,Be,xe.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,we,be,xe.width,xe.height,ye.depth,0,xe.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?it&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,0,xe.width,xe.height,ye.depth,Be,W,xe.data):i.texImage3D(o.TEXTURE_2D_ARRAY,we,be,xe.width,xe.height,ye.depth,0,Be,W,xe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ge&&je&&i.texStorage2D(o.TEXTURE_2D,ze,be,Ve[0].width,Ve[0].height);for(let we=0,Fe=Ve.length;we<Fe;we++)xe=Ve[we],T.format!==Ma?Be!==null?Ge?it&&i.compressedTexSubImage2D(o.TEXTURE_2D,we,0,0,xe.width,xe.height,Be,xe.data):i.compressedTexImage2D(o.TEXTURE_2D,we,be,xe.width,xe.height,0,xe.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?it&&i.texSubImage2D(o.TEXTURE_2D,we,0,0,xe.width,xe.height,Be,W,xe.data):i.texImage2D(o.TEXTURE_2D,we,be,xe.width,xe.height,0,Be,W,xe.data)}else if(T.isDataArrayTexture)if(Ge){if(je&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ze,be,ye.width,ye.height,ye.depth),it)if(T.layerUpdates.size>0){const we=Zx(ye.width,ye.height,T.format,T.type);for(const Fe of T.layerUpdates){const mt=ye.data.subarray(Fe*we/ye.data.BYTES_PER_ELEMENT,(Fe+1)*we/ye.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Fe,ye.width,ye.height,1,Be,W,mt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Be,W,ye.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,be,ye.width,ye.height,ye.depth,0,Be,W,ye.data);else if(T.isData3DTexture)Ge?(je&&i.texStorage3D(o.TEXTURE_3D,ze,be,ye.width,ye.height,ye.depth),it&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Be,W,ye.data)):i.texImage3D(o.TEXTURE_3D,0,be,ye.width,ye.height,ye.depth,0,Be,W,ye.data);else if(T.isFramebufferTexture){if(je)if(Ge)i.texStorage2D(o.TEXTURE_2D,ze,be,ye.width,ye.height);else{let we=ye.width,Fe=ye.height;for(let mt=0;mt<ze;mt++)i.texImage2D(o.TEXTURE_2D,mt,be,we,Fe,0,Be,W,null),we>>=1,Fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const we=o.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),ye.parentNode!==we){we.appendChild(ye),v.add(T),we.onpaint=Fe=>{const mt=Fe.changedElements;for(const qe of v)mt.includes(qe.image)&&(qe.needsUpdate=!0)},we.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,ye);else{const mt=o.RGBA,qe=o.RGBA,Dt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,mt,qe,Dt,ye)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(Ge&&je){const we=dt(Ve[0]);i.texStorage2D(o.TEXTURE_2D,ze,be,we.width,we.height)}for(let we=0,Fe=Ve.length;we<Fe;we++)xe=Ve[we],Ge?it&&i.texSubImage2D(o.TEXTURE_2D,we,0,0,Be,W,xe):i.texImage2D(o.TEXTURE_2D,we,be,Be,W,xe);T.generateMipmaps=!1}else if(Ge){if(je){const we=dt(ye);i.texStorage2D(o.TEXTURE_2D,ze,be,we.width,we.height)}it&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Be,W,ye)}else i.texImage2D(o.TEXTURE_2D,0,be,Be,W,ye);z(T)&&T.mipmapsAutoUpdate===!0&&w(Le),Ie.__version=Oe.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ht(U,T,ne){if(T.image.length!==6)return;const Le=Ke(U,T),ge=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+ne);const Oe=s.get(ge);if(ge.version!==Oe.__version||Le===!0){i.activeTexture(o.TEXTURE0+ne);const Ie=Gt.getPrimaries(Gt.workingColorSpace),fe=T.colorSpace===Us?null:Gt.getPrimaries(T.colorSpace),ye=T.colorSpace===Us||Ie===fe?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const Be=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,be=[];for(let qe=0;qe<6;qe++)!Be&&!W?be[qe]=C(T.image[qe],!0,l.maxCubemapSize):be[qe]=W?T.image[qe].image:T.image[qe],be[qe]=Je(T,be[qe]);const xe=be[0],Ve=u.convert(T.format,T.colorSpace),Ge=u.convert(T.type);let je=N(T.internalFormat,Ve,Ge,T.normalized,T.colorSpace);const it=T.isVideoTexture!==!0,ze=Oe.__version===void 0||Le===!0,we=ge.dataReady;let Fe=R(T,xe);Ne(o.TEXTURE_CUBE_MAP,T);let mt;if(T.isDepthTexture){if(je=M(T.format===zs,T.type),ze)if(it)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,je,xe.width,xe.height);else for(let qe=0;qe<6;qe++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,je,xe.width,xe.height,0,Ve,Ge,null)}else if(Be){it&&ze&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Fe,je,xe.width,xe.height);for(let qe=0;qe<6;qe++){mt=be[qe].mipmaps;for(let Dt=0;Dt<mt.length;Dt++){const Jt=mt[Dt];T.format!==Ma?Ve!==null?it?we&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt,0,0,Jt.width,Jt.height,Ve,Jt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt,je,Jt.width,Jt.height,0,Jt.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt,0,0,Jt.width,Jt.height,Ve,Ge,Jt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt,je,Jt.width,Jt.height,0,Ve,Ge,Jt.data)}}}else{if(mt=T.mipmaps,it&&ze){mt.length>0&&Fe++;const qe=dt(be[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Fe,je,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(W){it?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,be[qe].width,be[qe].height,Ve,Ge,be[qe].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,je,be[qe].width,be[qe].height,0,Ve,Ge,be[qe].data);for(let Dt=0;Dt<mt.length;Dt++){const kn=mt[Dt].image[qe].image;it?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt+1,0,0,kn.width,kn.height,Ve,Ge,kn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt+1,je,kn.width,kn.height,0,Ve,Ge,kn.data)}}else{it?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,Ve,Ge,be[qe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,je,Ve,Ge,be[qe]);for(let Dt=0;Dt<mt.length;Dt++){const Jt=mt[Dt];it?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt+1,0,0,Ve,Ge,Jt.image[qe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Dt+1,je,Ve,Ge,Jt.image[qe])}}}z(T)&&T.mipmapsAutoUpdate===!0&&w(o.TEXTURE_CUBE_MAP),Oe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function tt(U,T,ne,Le,ge,Oe){const Ie=u.convert(ne.format,ne.colorSpace),fe=u.convert(ne.type),ye=N(ne.internalFormat,Ie,fe,ne.normalized,ne.colorSpace),Be=s.get(T),W=s.get(ne);if(W.__renderTarget=T,!Be.__hasExternalTextures){const be=Math.max(1,T.width>>Oe),xe=Math.max(1,T.height>>Oe);ge===o.TEXTURE_3D||ge===o.TEXTURE_2D_ARRAY?i.texImage3D(ge,Oe,ye,be,xe,T.depth,0,Ie,fe,null):i.texImage2D(ge,Oe,ye,be,xe,0,Ie,fe,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),ke(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Le,ge,W.__webglTexture,0,Rt(T)):(ge===o.TEXTURE_2D||ge>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Le,ge,W.__webglTexture,Oe),i.bindFramebuffer(o.FRAMEBUFFER,null)}function cn(U,T,ne){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const Le=T.depthTexture,ge=Le&&Le.isDepthTexture?Le.type:null,Oe=M(T.stencilBuffer,ge),Ie=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ke(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt(T),Oe,T.width,T.height):ne?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt(T),Oe,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Oe,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ie,o.RENDERBUFFER,U)}else{const Le=T.textures;for(let ge=0;ge<Le.length;ge++){const Oe=Le[ge],Ie=u.convert(Oe.format,Oe.colorSpace),fe=u.convert(Oe.type),ye=N(Oe.internalFormat,Ie,fe,Oe.normalized,Oe.colorSpace);ke(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt(T),ye,T.width,T.height):ne?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt(T),ye,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ye,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Pt(U,T,ne){const Le=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=s.get(T.depthTexture);ge.__renderTarget=T;const Oe=Le?T.depthTexture.image[0]:T.depthTexture.image;(!ge.__webglTexture||Oe.width!==T.width||Oe.height!==T.height)&&(Oe.width=T.width,Oe.height=T.height,T.depthTexture.needsUpdate=!0),Le?Se(T.depthTexture,0):ee(T.depthTexture,0);const Ie=ge.__webglTexture,fe=Rt(T),ye=Le?o.TEXTURE_CUBE_MAP_POSITIVE_X+ne:o.TEXTURE_2D,Be=T.depthTexture.format===zs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fs)ke(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Be,ye,Ie,0,fe):o.framebufferTexture2D(o.FRAMEBUFFER,Be,ye,Ie,0);else if(T.depthTexture.format===zs)ke(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Be,ye,Ie,0,fe):o.framebufferTexture2D(o.FRAMEBUFFER,Be,ye,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(U){const T=s.get(U),ne=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const Le=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Le){const ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Le.removeEventListener("dispose",ge)};Le.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=Le}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(ne)for(let Le=0;Le<6;Le++)Pt(T.__webglFramebuffer[Le],U,Le);else U.texture.mipmaps.length>0?Pt(T.__webglFramebuffer[0],U,0):Pt(T.__webglFramebuffer,U,0);else if(ne){T.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[Le]),T.__webglDepthbuffer[Le]===void 0)T.__webglDepthbuffer[Le]=o.createRenderbuffer(),cn(T.__webglDepthbuffer[Le],U,!1);else{const ge=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=T.__webglDepthbuffer[Le];o.bindRenderbuffer(o.RENDERBUFFER,Oe),o.framebufferRenderbuffer(o.FRAMEBUFFER,ge,o.RENDERBUFFER,Oe)}}else if(U.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),cn(T.__webglDepthbuffer,U,!1);else{const ge=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Oe),o.framebufferRenderbuffer(o.FRAMEBUFFER,ge,o.RENDERBUFFER,Oe)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Te(U,T,ne){const Le=s.get(U);T!==void 0&&tt(Le.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ne!==void 0&&on(U)}function Vt(U){const T=U.texture,ne=s.get(U),Le=s.get(T);U.addEventListener("dispose",G),H(U);const ge=U.textures,Oe=U.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(Le.__webglTexture===void 0&&(Le.__webglTexture=o.createTexture()),Le.__version=T.version,d.memory.textures++),Oe){ne.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0){ne.__webglFramebuffer[fe]=[];for(let ye=0;ye<T.mipmaps.length;ye++)ne.__webglFramebuffer[fe][ye]=o.createFramebuffer()}else ne.__webglFramebuffer[fe]=o.createFramebuffer()}else{if(T.mipmaps.length>0){ne.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)ne.__webglFramebuffer[fe]=o.createFramebuffer()}else ne.__webglFramebuffer=o.createFramebuffer();if(Ie)for(let fe=0,ye=ge.length;fe<ye;fe++){const Be=s.get(ge[fe]);Be.__webglTexture===void 0&&(Be.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&ke(U)===!1){ne.__webglMultisampledFramebuffer=o.createFramebuffer(),ne.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let fe=0;fe<ge.length;fe++){const ye=ge[fe];ne.__webglColorRenderbuffer[fe]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ne.__webglColorRenderbuffer[fe]);const Be=u.convert(ye.format,ye.colorSpace),W=u.convert(ye.type),be=N(ye.internalFormat,Be,W,ye.normalized,ye.colorSpace,U.isXRRenderTarget===!0),xe=Rt(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,xe,be,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+fe,o.RENDERBUFFER,ne.__webglColorRenderbuffer[fe])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(ne.__webglDepthRenderbuffer=o.createRenderbuffer(),cn(ne.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Oe){i.bindTexture(o.TEXTURE_CUBE_MAP,Le.__webglTexture),Ne(o.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)tt(ne.__webglFramebuffer[fe][ye],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ye);else tt(ne.__webglFramebuffer[fe],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);z(T)?w(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Ie){for(let fe=0,ye=ge.length;fe<ye;fe++){const Be=ge[fe],W=s.get(Be);let be=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(be=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(be,W.__webglTexture),Ne(be,Be),tt(ne.__webglFramebuffer,U,Be,o.COLOR_ATTACHMENT0+fe,be,0),z(Be)&&w(be)}i.unbindTexture()}else{let fe=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(fe,Le.__webglTexture),Ne(fe,T),T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)tt(ne.__webglFramebuffer[ye],U,T,o.COLOR_ATTACHMENT0,fe,ye);else tt(ne.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,fe,0);z(T)?w(fe):T.mipmaps.length>0&&o.texParameteri(fe,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}U.depthBuffer&&on(U)}function B(U){const T=U.textures;for(let ne=0,Le=T.length;ne<Le;ne++){const ge=T[ne];if(z(ge)&&ge.mipmapsAutoUpdate===!0){const Oe=I(U),Ie=s.get(ge).__webglTexture;i.bindTexture(Oe,Ie),w(Oe),i.unbindTexture()}}}const ft=[];function ut(U){if(U.samples>0){if(ke(U)===!1){const T=U.textures,ne=U.width,Le=U.height;let ge=o.COLOR_BUFFER_BIT;const Oe=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ie=s.get(U),fe=T.length>1;if(fe)for(let Be=0;Be<T.length;Be++)i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=o.STENCIL_BUFFER_BIT)),fe){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Be]);const W=s.get(T[Be]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,W,0)}o.blitFramebuffer(0,0,ne,Le,0,0,ne,Le,ge,o.NEAREST),p===!0&&(ft.length=0,ft.push(o.COLOR_ATTACHMENT0+Be),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ft.push(Oe),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ft))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),fe)for(let Be=0;Be<T.length;Be++){i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Be]);const W=s.get(T[Be]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.TEXTURE_2D,W,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&p){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Rt(U){return Math.min(l.maxSamples,U.samples)}function ke(U){const T=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(U){const T=d.render.frame;x.get(U)!==T&&(x.set(U,T),U.update())}function Je(U,T){const ne=U.colorSpace,Le=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ne!==mf&&ne!==Us&&(Gt.getTransfer(ne)===Kt?(Le!==Ma||ge!==Ui)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",ne)),T}function dt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=ct,this.resetTextureUnits=le,this.getTextureUnits=_e,this.setTextureUnits=Ue,this.setTexture2D=ee,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=Se,this.rebindTextures=Te,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=ke,this.dispose=J}function V3(o,e){function i(s,l=Us){let u;const d=Gt.getTransfer(l);if(s===Ui)return o.UNSIGNED_BYTE;if(s===Fm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Hm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===zS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===IS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===OS)return o.BYTE;if(s===PS)return o.SHORT;if(s===$l)return o.UNSIGNED_SHORT;if(s===Bm)return o.INT;if(s===Ea)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===Si)return o.HALF_FLOAT;if(s===BS)return o.ALPHA;if(s===FS)return o.RGB;if(s===Ma)return o.RGBA;if(s===Fs)return o.DEPTH_COMPONENT;if(s===zs)return o.DEPTH_STENCIL;if(s===HS)return o.RED;if(s===Gm)return o.RED_INTEGER;if(s===gr)return o.RG;if(s===km)return o.RG_INTEGER;if(s===Vm)return o.RGBA_INTEGER;if(s===rf||s===of||s===lf||s===cf)if(d===Kt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===rf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===of)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===lf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===cf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===rf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===of)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===lf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===cf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Qp||s===Kp||s===Jp||s===$p)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Qp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Kp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Jp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===$p)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===em||s===tm||s===nm||s===im||s===am||s===hf||s===sm)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===em||s===tm)return d===Kt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===nm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===im)return u.COMPRESSED_R11_EAC;if(s===am)return u.COMPRESSED_SIGNED_R11_EAC;if(s===hf)return u.COMPRESSED_RG11_EAC;if(s===sm)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===rm||s===om||s===lm||s===cm||s===um||s===fm||s===dm||s===hm||s===pm||s===mm||s===gm||s===vm||s===_m||s===xm)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===rm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===om)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===lm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===cm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===um)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===fm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===dm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===pm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===mm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===gm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===vm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===_m)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===xm)return d===Kt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Sm||s===ym||s===Mm)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Sm)return d===Kt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ym)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Mm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===bm||s===Em||s===pf||s===Tm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===bm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Em)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===pf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Tm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Uo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const j3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X3=`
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

}`;class W3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new a1(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new xi({vertexShader:j3,fragmentShader:X3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Pe(new Za(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q3 extends vr{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",p=1,m=null,x=null,v=null,_=null,E=null,A=null;const O=typeof XRWebGLBinding<"u",b=new W3,y={},C=i.getContextAttributes();let z=null,w=null;const I=[],N=[],M=new rt;let R=null,H=null;const F=new Wi;F.viewport=new _n;const k=new Wi;k.viewport=new _n;const G=[F,k],$=new iT;let j=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let ee=I[P];return ee===void 0&&(ee=new gp,I[P]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(P){let ee=I[P];return ee===void 0&&(ee=new gp,I[P]=ee),ee.getGripSpace()},this.getHand=function(P){let ee=I[P];return ee===void 0&&(ee=new gp,I[P]=ee),ee.getHandSpace()};function X(P){const ee=N.indexOf(P.inputSource);if(ee===-1)return;const Ee=I[ee];Ee!==void 0&&(Ee.update(P.inputSource,P.frame,m||d),Ee.dispatchEvent({type:P.type,data:P.inputSource}))}function q(){l.removeEventListener("select",X),l.removeEventListener("selectstart",X),l.removeEventListener("selectend",X),l.removeEventListener("squeeze",X),l.removeEventListener("squeezestart",X),l.removeEventListener("squeezeend",X),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",ie);for(let P=0;P<I.length;P++){const ee=N[P];ee!==null&&(N[P]=null,I[P].disconnect(ee))}j=null,J=null,b.reset();for(const P in y)delete y[P];if(e.setRenderTarget(z),E=null,_=null,v=null,l=null,w=null,ct.stop(),s.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),H!==null){const P=H.camera;P.fov=H.fov,P.zoom=H.zoom,P.updateProjectionMatrix(),H=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){u=P,s.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){h=P,s.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(P){m=P},this.getBaseLayer=function(){return _!==null?_:E},this.getBinding=function(){return v===null&&O&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(P){if(l=P,l!==null){if(z=e.getRenderTarget(),l.addEventListener("select",X),l.addEventListener("selectstart",X),l.addEventListener("selectend",X),l.addEventListener("squeeze",X),l.addEventListener("squeezestart",X),l.addEventListener("squeezeend",X),l.addEventListener("end",q),l.addEventListener("inputsourceschange",ie),C.xrCompatible!==!0&&await i.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),O&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,Se=null;C.depth&&(Se=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ee=C.stencil?zs:Fs,Re=C.stencil?Uo:Ea);const He={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:u};v=this.getBinding(),_=v.createProjectionLayer(He),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),w=new yi(_.textureWidth,_.textureHeight,{format:Ma,type:Ui,depthTexture:new Oo(_.textureWidth,_.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Ee={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,Ee),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),w=new yi(E.framebufferWidth,E.framebufferHeight,{format:Ma,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),ct.setContext(l),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ie(P){for(let ee=0;ee<P.removed.length;ee++){const Ee=P.removed[ee],Re=N.indexOf(Ee);Re>=0&&(N[Re]=null,I[Re].disconnect(Ee))}for(let ee=0;ee<P.added.length;ee++){const Ee=P.added[ee];let Re=N.indexOf(Ee);if(Re===-1){for(let He=0;He<I.length;He++)if(He>=N.length){N.push(Ee),Re=He;break}else if(N[He]===null){N[He]=Ee,Re=He;break}if(Re===-1)break}const Se=I[Re];Se&&Se.connect(Ee)}}function Y(P,ee){ee===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(ee.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(l===null)return;let ee=P.near,Ee=P.far;b.texture!==null&&(b.depthNear>0&&(ee=b.depthNear),b.depthFar>0&&(Ee=b.depthFar)),$.near=k.near=F.near=ee,$.far=k.far=F.far=Ee,(j!==$.near||J!==$.far)&&(l.updateRenderState({depthNear:$.near,depthFar:$.far}),j=$.near,J=$.far),$.layers.mask=P.layers.mask|6,F.layers.mask=$.layers.mask&-5,k.layers.mask=$.layers.mask&-3;const Re=P.parent,Se=$.cameras;Y($,Re);for(let He=0;He<Se.length;He++)Y(Se[He],Re);$.projectionMatrix.copy(F.projectionMatrix),$.projectionMatrixInverse.copy(F.projectionMatrixInverse),H===null&&P.isPerspectiveCamera&&(H={camera:P,fov:P.fov,zoom:P.zoom}),le(P,$,Re)};function le(P,ee,Ee){Ee===null?P.matrix.copy(ee.matrixWorld):(P.matrix.copy(Ee.matrixWorld),P.matrix.invert(),P.matrix.multiply(ee.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(ee.projectionMatrix),P.projectionMatrixInverse.copy(ee.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Cm*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(_===null&&E===null))return p},this.setFoveation=function(P){p=P,_!==null&&(_.fixedFoveation=P),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=P)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh($)},this.getCameraTexture=function(P){return y[P]};let _e=null;function Ue(P,ee){if(x=ee.getViewerPose(m||d),A=ee,x!==null){const Ee=x.views;E!==null&&(e.setRenderTargetFramebuffer(w,E.framebuffer),e.setRenderTarget(w));let Re=!1;Ee.length!==$.cameras.length&&($.cameras.length=0,Re=!0);for(let ae=0;ae<Ee.length;ae++){const Ne=Ee[ae];let Ke=null;if(E!==null)Ke=E.getViewport(Ne);else{const De=v.getViewSubImage(_,Ne);Ke=De.viewport,ae===0&&(e.setRenderTargetTextures(w,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(w))}let me=G[ae];me===void 0&&(me=new Wi,me.layers.enable(ae),me.viewport=new _n,G[ae]=me),me.matrix.fromArray(Ne.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ne.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),ae===0&&($.matrix.copy(me.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Re===!0&&$.cameras.push(me)}const Se=l.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&O){v=s.getBinding();const ae=v.getDepthInformation(Ee[0]);ae&&ae.isValid&&ae.texture&&b.init(ae,l.renderState)}if(Se&&Se.includes("camera-access")&&O){e.state.unbindTexture(),v=s.getBinding();for(let ae=0;ae<Ee.length;ae++){const Ne=Ee[ae].camera;if(Ne){let Ke=y[Ne];Ke||(Ke=new a1,y[Ne]=Ke);const me=v.getCameraImage(Ne);Ke.sourceTexture=me}}}}for(let Ee=0;Ee<I.length;Ee++){const Re=N[Ee],Se=I[Ee];Re!==null&&Se!==void 0&&Se.update(Re,ee,m||d)}_e&&_e(P,ee),ee.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ee}),A=null}const ct=new c1;ct.setAnimationLoop(Ue),this.setAnimationLoop=function(P){_e=P},this.dispose=function(){}}}const Y3=new pn,x1=new bt;x1.set(-1,0,0,0,1,0,0,0,1);function Z3(o,e){function i(b,y){b.matrixAutoUpdate===!0&&b.updateMatrix(),y.value.copy(b.matrix)}function s(b,y){y.color.getRGB(b.fogColor.value,s1(o)),y.isFog?(b.fogNear.value=y.near,b.fogFar.value=y.far):y.isFogExp2&&(b.fogDensity.value=y.density)}function l(b,y,C,z,w){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?u(b,y):y.isMeshLambertMaterial?(u(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(u(b,y),v(b,y)):y.isMeshPhongMaterial?(u(b,y),x(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(u(b,y),_(b,y),y.isMeshPhysicalMaterial&&E(b,y,w)):y.isMeshMatcapMaterial?(u(b,y),A(b,y)):y.isMeshDepthMaterial?u(b,y):y.isMeshDistanceMaterial?(u(b,y),O(b,y)):y.isMeshNormalMaterial?u(b,y):y.isLineBasicMaterial?(d(b,y),y.isLineDashedMaterial&&h(b,y)):y.isPointsMaterial?p(b,y,C,z):y.isSpriteMaterial?m(b,y):y.isShadowMaterial?(b.color.value.copy(y.color),b.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(b,y){b.opacity.value=y.opacity,y.color&&b.diffuse.value.copy(y.color),y.emissive&&b.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(b.map.value=y.map,i(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,i(y.alphaMap,b.alphaMapTransform)),y.bumpMap&&(b.bumpMap.value=y.bumpMap,i(y.bumpMap,b.bumpMapTransform),b.bumpScale.value=y.bumpScale,y.side===li&&(b.bumpScale.value*=-1)),y.normalMap&&(b.normalMap.value=y.normalMap,i(y.normalMap,b.normalMapTransform),b.normalScale.value.copy(y.normalScale),y.side===li&&b.normalScale.value.negate()),y.displacementMap&&(b.displacementMap.value=y.displacementMap,i(y.displacementMap,b.displacementMapTransform),b.displacementScale.value=y.displacementScale,b.displacementBias.value=y.displacementBias),y.emissiveMap&&(b.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,b.emissiveMapTransform)),y.specularMap&&(b.specularMap.value=y.specularMap,i(y.specularMap,b.specularMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest);const C=e.get(y),z=C.envMap,w=C.envMapRotation;z&&(b.envMap.value=z,b.envMapRotation.value.setFromMatrix4(Y3.makeRotationFromEuler(w)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(x1),b.reflectivity.value=y.reflectivity,b.ior.value=y.ior,b.refractionRatio.value=y.refractionRatio),y.lightMap&&(b.lightMap.value=y.lightMap,b.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,b.lightMapTransform)),y.aoMap&&(b.aoMap.value=y.aoMap,b.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,b.aoMapTransform))}function d(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,y.map&&(b.map.value=y.map,i(y.map,b.mapTransform))}function h(b,y){b.dashSize.value=y.dashSize,b.totalSize.value=y.dashSize+y.gapSize,b.scale.value=y.scale}function p(b,y,C,z){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.size.value=y.size*C,b.scale.value=z*.5,y.map&&(b.map.value=y.map,i(y.map,b.uvTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,i(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function m(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.rotation.value=y.rotation,y.map&&(b.map.value=y.map,i(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,i(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function x(b,y){b.specular.value.copy(y.specular),b.shininess.value=Math.max(y.shininess,1e-4)}function v(b,y){y.gradientMap&&(b.gradientMap.value=y.gradientMap)}function _(b,y){b.metalness.value=y.metalness,y.metalnessMap&&(b.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,b.metalnessMapTransform)),b.roughness.value=y.roughness,y.roughnessMap&&(b.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,b.roughnessMapTransform)),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)}function E(b,y,C){b.ior.value=y.ior,y.diffuseRoughness>0&&(b.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),y.sheen>0&&(b.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),b.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(b.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,b.sheenColorMapTransform)),y.sheenRoughnessMap&&(b.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,b.sheenRoughnessMapTransform))),y.clearcoat>0&&(b.clearcoat.value=y.clearcoat,b.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(b.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,b.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(b.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===li&&b.clearcoatNormalScale.value.negate())),y.dispersion>0&&(b.dispersion.value=y.dispersion),y.retroreflectivity>0&&(b.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(b.iridescence.value=y.iridescence,b.iridescenceIOR.value=y.iridescenceIOR,b.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(b.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,b.iridescenceMapTransform)),y.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),y.transmission>0&&(b.transmission.value=y.transmission,b.transmissionSamplerMap.value=C.texture,b.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(b.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,b.transmissionMapTransform)),b.thickness.value=y.thickness,y.thicknessMap&&(b.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=y.attenuationDistance,b.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(b.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(b.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=y.specularIntensity,b.specularColor.value.copy(y.specularColor),y.specularColorMap&&(b.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,b.specularColorMapTransform)),y.specularIntensityMap&&(b.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,b.specularIntensityMapTransform))}function A(b,y){y.matcap&&(b.matcap.value=y.matcap)}function O(b,y){const C=e.get(y).light;b.referencePosition.value.setFromMatrixPosition(C.matrixWorld),b.nearDistance.value=C.shadow.camera.near,b.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Q3(o,e,i,s){let l={},u={};function d(C,z){const w=z.program;s.uniformBlockBinding(C,w,l[C.id])}function h(C,z){let w=l[C.id];w===void 0&&(A(C),w=p(C),l[C.id]=w,C.addEventListener("dispose",b));const I=z.program;s.updateUBOMapping(C,I);const N=e.render.frame;u[C.id]!==N&&(m(C),u[C.id]=N)}function p(C){const z=o.createBuffer(),w=C.__size,I=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,w,I),o.bindBuffer(o.UNIFORM_BUFFER,null),z}function m(C){const z=l[C.id],w=C.uniforms,I=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let N=0,M=w.length;N<M;N++){const R=w[N];if(Array.isArray(R))for(let H=0,F=R.length;H<F;H++)x(R[H],N,H,I);else x(R,N,0,I)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(C,z,w,I){if(_(C,z,w,I)===!0){const N=C.__offset,M=C.value;if(Array.isArray(M)){let R=0;for(let H=0;H<M.length;H++){const F=M[H],k=O(F,!0);v(F,C.__data,R),R+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else v(M,C.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,N,C.__data)}}function v(C,z,w){typeof C=="number"||typeof C=="boolean"?z[w]=C:C.isMatrix3?(z[w]=C.elements[0],z[w+1]=C.elements[1],z[w+2]=C.elements[2],z[w+3]=0,z[w+4]=C.elements[3],z[w+5]=C.elements[4],z[w+6]=C.elements[5],z[w+7]=0,z[w+8]=C.elements[6],z[w+9]=C.elements[7],z[w+10]=C.elements[8],z[w+11]=0):ArrayBuffer.isView(C)?z.set(C.subarray(0,z.length-w),w):C.toArray(z,w)}function _(C,z,w,I){const N=C.value,M=z+"_"+w;if(Array.isArray(N)){I[M]===void 0&&(I[M]=[]);const R=I[M];let H=!1;for(let F=0;F<N.length;F++)E(N[F],R,F)===!0&&(H=!0);return H}return E(N,I,M)}function E(C,z,w){if(z[w]===void 0)return typeof C=="number"||typeof C=="boolean"?z[w]=C:ArrayBuffer.isView(C)?z[w]=C.slice():z[w]=C.clone(),!0;{const I=z[w];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return z[w]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(I.equals(C)===!1)return I.copy(C),!0}}return!1}function A(C){const z=C.uniforms;let w=0;const I=16;for(let M=0,R=z.length;M<R;M++){const H=Array.isArray(z[M])?z[M]:[z[M]];for(let F=0,k=H.length;F<k;F++){const G=H[F],$=Array.isArray(G.value)?G.value:[G.value],j=Array.isArray(z[M])||Array.isArray(G.value);let J=w;for(let q=0,ie=$.length;q<ie;q++){const Y=$[q],le=O(Y,j),_e=w%I,Ue=_e%le.boundary,ct=_e+Ue;w+=Ue,ct!==0&&I-ct<le.storage&&(w+=I-ct),q===0&&(J=w),w+=le.storage}const X=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new X((w-J)/Float32Array.BYTES_PER_ELEMENT),G.__offset=J}}const N=w%I;return N>0&&(w+=I-N),C.__size=w,C.__cache={},this}function O(C,z){const w={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(w.boundary=4,w.storage=4):C.isVector2?(w.boundary=8,w.storage=8):C.isVector3||C.isColor?(w.boundary=16,w.storage=12):C.isVector4?(w.boundary=16,w.storage=16):C.isMatrix3?(w.boundary=16,w.storage=48):C.isMatrix4?(w.boundary=16,w.storage=64):C.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(w.boundary=16,w.storage=C.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",C),z===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function b(C){const z=C.target;z.removeEventListener("dispose",b),o.deleteBuffer(l[z.id]),delete l[z.id],delete u[z.id]}function y(){for(const C in l)o.deleteBuffer(l[C]);l={},u={}}return{bind:d,update:h,dispose:y}}const K3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xa=null;function J3(){return xa===null&&(xa=new X2(K3,16,16,gr,Si),xa.name="DFG_LUT",xa.minFilter=_i,xa.magFilter=_i,xa.wrapS=Wa,xa.wrapT=Wa,xa.generateMipmaps=!1,xa.needsUpdate=!0),xa}class $3{constructor(e={}){const{canvas:i=g2(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:E=Ui}=e;this.isWebGLRenderer=!0;let A;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=s.getContextAttributes().alpha}else A=d;const O=E,b=new Set([Vm,km,Gm]),y=new Set([Ui,Ea,$l,Uo,Fm,Hm]),C=new Uint32Array(4),z=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let I=null,N=null;const M=[],R=[];let H=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let k=!1,G=null,$=null,j=null,J=null;this._outputColorSpace=vi;let X=0,q=0,ie=null,Y=-1,le=null;const _e=new _n,Ue=new _n;let ct=null;const P=new At(0);let ee=0,Ee=i.width,Re=i.height,Se=1,He=null,K=null;const ae=new _n(0,0,Ee,Re),Ne=new _n(0,0,Ee,Re);let Ke=!1;const me=new tc,De=new qm;let et=!1,ht=!1;const tt=new pn,cn=new oe,Pt=new _n,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function Vt(){return ie===null?Se:1}let B=s;function ft(L,Z){return i.getContext(L,Z)}let ut,Rt,ke,Nt,Je,dt,U,T,ne,Le,ge,Oe,Ie,fe,ye,Be,W,be,xe,Ve,Ge,je,it;try{const L={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Dm}`),i.addEventListener("webglcontextlost",Fe,!1),i.addEventListener("webglcontextrestored",mt,!1),i.addEventListener("webglcontextcreationerror",qe,!1),B===null){const Z="webgl2";if(B=ft(Z,L),B===null)throw ft(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(L){throw i.removeEventListener("webglcontextlost",Fe,!1),i.removeEventListener("webglcontextrestored",mt,!1),i.removeEventListener("webglcontextcreationerror",qe,!1),qt("WebGLRenderer: "+L.message),L}function ze(){ut=new nw(B),ut.init(),Ge=new V3(B,ut),Rt=new XC(B,ut,e,Ge),ke=new G3(B,ut),Rt.reversedDepthBuffer&&_&&ke.buffers.depth.setReversed(!0),$=B.createFramebuffer(),j=B.createFramebuffer(),J=B.createFramebuffer(),Nt=new sw(B),Je=new C3,dt=new k3(B,ut,ke,Je,Rt,Ge,Nt),U=new tw(F),T=new oT(B),je=new VC(B,T),ne=new iw(B,T,Nt,je),Le=new ow(B,ne,T,je,Nt),be=new rw(B,Rt,dt),ye=new WC(Je),ge=new A3(F,U,ut,Rt,je,ye),Oe=new Z3(F,Je),Ie=new R3,fe=new P3(ut),W=new kC(F,U,ke,Le,A,p),Be=new H3(F,Le,Rt),it=new Q3(B,Nt,Rt,ke),xe=new jC(B,ut,Nt),Ve=new aw(B,ut,Nt),Nt.programs=ge.programs,F.capabilities=Rt,F.extensions=ut,F.properties=Je,F.renderLists=Ie,F.shadowMap=Be,F.state=ke,F.info=Nt}O!==Ui&&(H=new cw(O,i.width,i.height,h,l,u));const we=new q3(F,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const L=ut.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ut.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(L){L!==void 0&&(Se=L,this.setSize(Ee,Re,!1))},this.getSize=function(L){return L.set(Ee,Re)},this.setSize=function(L,Z,ve=!0){if(we.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=L,Re=Z,i.width=Math.floor(L*Se),i.height=Math.floor(Z*Se),ve===!0&&(i.style.width=L+"px",i.style.height=Z+"px"),H!==null&&H.setSize(i.width,i.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(Ee*Se,Re*Se).floor()},this.setDrawingBufferSize=function(L,Z,ve){Ee=L,Re=Z,Se=ve,i.width=Math.floor(L*ve),i.height=Math.floor(Z*ve),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(O===Ui){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(_e)},this.getViewport=function(L){return L.copy(ae)},this.setViewport=function(L,Z,ve,ue){L.isVector4?ae.set(L.x,L.y,L.z,L.w):ae.set(L,Z,ve,ue),ke.viewport(_e.copy(ae).multiplyScalar(Vt()).round())},this.getScissor=function(L){return L.copy(Ne)},this.setScissor=function(L,Z,ve,ue){L.isVector4?Ne.set(L.x,L.y,L.z,L.w):Ne.set(L,Z,ve,ue),ke.scissor(Ue.copy(Ne).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(L){ke.setScissorTest(Ke=L)},this.setOpaqueSort=function(L){He=L},this.setTransparentSort=function(L){K=L},this.getClearColor=function(L){return L.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ve=!0){let ue=0;if(L){let de=!1;if(ie!==null){const Xe=ie.texture.format;de=b.has(Xe)}if(de){const Xe=ie.texture.type,nt=y.has(Xe),We=W.getClearColor(),Ze=W.getClearAlpha(),st=We.r,_t=We.g,Et=We.b;nt?(C[0]=st,C[1]=_t,C[2]=Et,C[3]=Ze,B.clearBufferuiv(B.COLOR,0,C)):(z[0]=st,z[1]=_t,z[2]=Et,z[3]=Ze,B.clearBufferiv(B.COLOR,0,z))}else ue|=B.COLOR_BUFFER_BIT}Z&&(ue|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ve&&(ue|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&B.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),G=L},this.dispose=function(){i.removeEventListener("webglcontextlost",Fe,!1),i.removeEventListener("webglcontextrestored",mt,!1),i.removeEventListener("webglcontextcreationerror",qe,!1),W.dispose(),Ie.dispose(),fe.dispose(),dt.dispose(),Je.dispose(),U.dispose(),Le.dispose(),ne.dispose(),je.dispose(),it.dispose(),ge.dispose(),we.dispose(),we.removeEventListener("sessionstart",Ka),we.removeEventListener("sessionend",Vo),Ta.stop()};function Fe(L){L.preventDefault(),_f("WebGLRenderer: Context Lost."),k=!0}function mt(){_f("WebGLRenderer: Context Restored."),k=!1;const L=Nt.autoReset,Z=Be.enabled,ve=Be.autoUpdate,ue=Be.needsUpdate,de=Be.type;ze(),Nt.autoReset=L,Be.enabled=Z,Be.autoUpdate=ve,Be.needsUpdate=ue,Be.type=de}function qe(L){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Dt(L){const Z=L.target;Z.removeEventListener("dispose",Dt),Jt(Z)}function Jt(L){kn(L),Je.remove(L)}function kn(L){const Z=Je.get(L).programs;Z!==void 0&&(Z.forEach(function(ve){ge.releaseProgram(ve)}),L.isShaderMaterial&&ge.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ve,ue,de,Xe){Z===null&&(Z=on);const nt=de.isMesh&&de.matrixWorld.determinantAffine()<0,We=oc(L,Z,ve,ue,de);ke.setMaterial(ue,nt);let Ze=ve.index,st=1;if(ue.wireframe===!0){if(Ze=ne.getWireframeAttribute(ve),Ze===void 0)return;st=2}const _t=ve.drawRange,Et=ve.attributes.position;let Ye=_t.start*st,Ut=(_t.start+_t.count)*st;Xe!==null&&(Ye=Math.max(Ye,Xe.start*st),Ut=Math.min(Ut,(Xe.start+Xe.count)*st)),Ze!==null?(Ye=Math.max(Ye,0),Ut=Math.min(Ut,Ze.count)):Et!=null&&(Ye=Math.max(Ye,0),Ut=Math.min(Ut,Et.count));const mn=Ut-Ye;if(mn<0||mn===1/0)return;je.setup(de,ue,We,ve,Ze);let $t,jt=xe;if(Ze!==null&&($t=T.get(Ze),jt=Ve,jt.setIndex($t)),de.isMesh)ue.wireframe===!0?(ke.setLineWidth(ue.wireframeLinewidth*Vt()),jt.setMode(B.LINES)):jt.setMode(B.TRIANGLES);else if(de.isLine){let gn=ue.linewidth;gn===void 0&&(gn=1),ke.setLineWidth(gn*Vt()),de.isLineSegments?jt.setMode(B.LINES):de.isLineLoop?jt.setMode(B.LINE_LOOP):jt.setMode(B.LINE_STRIP)}else de.isPoints?jt.setMode(B.POINTS):de.isSprite&&jt.setMode(B.TRIANGLES);if(de.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))jt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{const gn=de._multiDrawStarts,ot=de._multiDrawCounts,Pn=de._multiDrawCount,Xt=Ze?T.get(Ze).bytesPerElement:1,Aa=Je.get(ue).currentProgram.getUniforms();for(let St=0;St<Pn;St++)Aa.setValue(B,"_gl_DrawID",St),jt.render(gn[St]/Xt,ot[St])}else if(de.isInstancedMesh)jt.renderInstances(Ye,mn,de.count);else if(ve.isInstancedBufferGeometry){const gn=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,ot=Math.min(ve.instanceCount,gn);jt.renderInstances(Ye,mn,ot)}else jt.render(Ye,mn)};function Qa(L,Z,ve,ue){G!==null&&L.isNodeMaterial&&G.setObject(ue,L),et===!0&&ye.setState(L,ve,!1),L.transparent===!0&&L.side===qi&&L.forceSinglePass===!1?(L.side=li,L.needsUpdate=!0,$a(L,Z,ue),L.side=mr,L.needsUpdate=!0,$a(L,Z,ue),L.side=qi):$a(L,Z,ue)}this.compile=function(L,Z,ve=null){ve===null&&(ve=L),G!==null&&G.renderStart(L,Z,ve),N=fe.get(ve),N.init(Z),R.push(N),ve.traverseVisible(function(de){de.isLight&&de.layers.test(Z.layers)&&(N.pushLight(de),de.castShadow&&N.pushShadow(de))}),L!==ve&&L.traverseVisible(function(de){de.isLight&&de.layers.test(Z.layers)&&(N.pushLight(de),de.castShadow&&N.pushShadow(de))}),N.setupLights(),G!==null&&G.updateLights(N.state.lightsArray),ht=this.localClippingEnabled,et=ye.init(this.clippingPlanes,ht),et===!0&&ye.setGlobalState(this.clippingPlanes,Z),G!==null&&Be.render(N.state.shadowsArray,ve,Z);const ue=new Set;return L.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;const Xe=de.material;if(Xe)if(Array.isArray(Xe))for(let nt=0;nt<Xe.length;nt++){const We=Xe[nt];Qa(We,ve,Z,de),ue.add(We)}else Qa(Xe,ve,Z,de),ue.add(Xe)}),N=R.pop(),G!==null&&G.renderEnd(),ue},this.compileAsync=function(L,Z,ve=null){const ue=this.compile(L,Z,ve);return new Promise(de=>{function Xe(){if(ue.forEach(function(nt){const Ze=Je.get(nt).currentProgram;(Ze===void 0||Ze.isReady())&&ue.delete(nt)}),ue.size===0){de(L);return}setTimeout(Xe,10)}ut.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let ui=null;function xr(L){ui&&ui(L)}function Ka(){Ta.stop()}function Vo(){Ta.start()}const Ta=new c1;Ta.setAnimationLoop(xr),typeof self<"u"&&Ta.setContext(self),this.setAnimationLoop=function(L){ui=L,we.setAnimationLoop(L),L===null?Ta.stop():Ta.start()},we.addEventListener("sessionstart",Ka),we.addEventListener("sessionend",Vo),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;G!==null&&G.renderStart(L,Z);const ve=we.enabled===!0&&we.isPresenting===!0,ue=H!==null&&(ie===null||ve)&&H.begin(F,ie);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(Z),Z=we.getCamera()),L.isScene===!0&&L.onBeforeRender(F,L,Z,ie),N=fe.get(L,R.length),N.init(Z),N.state.textureUnits=dt.getTextureUnits(),R.push(N),tt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?De.setFromArrayCamera(Z):me.setFromProjectionMatrix(tt,sa,Z.reversedDepth),ht=this.localClippingEnabled,et=ye.init(this.clippingPlanes,ht),I=Ie.get(L,M.length),I.init(),M.push(I),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){const nt=F.xr.getDepthSensingMesh();nt!==null&&Sr(nt,Z,-1/0,F.sortObjects)}Sr(L,Z,0,F.sortObjects),I.finish(),G!==null&&G.updateLights(N.state.lightsArray),F.sortObjects===!0&&I.sort(He,K),Te=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Te&&W.addToRenderList(I,L),this.info.autoReset===!0&&this.info.reset(),et===!0&&ye.beginShadows();const de=N.state.shadowsArray;if(Be.render(de,L,Z),et===!0&&ye.endShadows(),(ue&&H.hasRenderPass())===!1){const nt=I.opaque,We=I.transmissive;if(N.setupLights(),Z.isArrayCamera){const Ze=Z.cameras;if(We.length>0)for(let st=0,_t=Ze.length;st<_t;st++){const Et=Ze[st];Ja(nt,We,L,Et)}Te&&W.render(L);for(let st=0,_t=Ze.length;st<_t;st++){const Et=Ze[st];yr(I,L,Et,Et.viewport)}}else We.length>0&&Ja(nt,We,L,Z),Te&&W.render(L),yr(I,L,Z)}ie!==null&&q===0&&(dt.updateMultisampleRenderTarget(ie),dt.updateRenderTargetMipmap(ie)),ue&&H.end(F),L.isScene===!0&&L.onAfterRender(F,L,Z),je.resetDefaultState(),Y=-1,le=null,R.pop(),R.length>0?(N=R[R.length-1],dt.setTextureUnits(N.state.textureUnits),et===!0&&ye.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,M.pop(),M.length>0?I=M[M.length-1]:I=null,G!==null&&G.renderEnd()};function Sr(L,Z,ve,ue){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ve=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)N.pushLight(L),L.castShadow&&N.pushShadow(L);else if(L.isSprite){const nt=Z.isArrayCamera?De:me;if(!L.frustumCulled||L.intersectsFrustum(nt)){ue&&Pt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(tt);const We=Le.update(L),Ze=L.material;Ze.visible&&I.push(L,We,Ze,ve,Pt.z,null,Z)}}else if(L.isMesh||L.isLine||L.isPoints){const nt=Z.isArrayCamera?De:me;if(!L.frustumCulled||L.intersectsFrustum(nt)){const We=Le.update(L),Ze=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Pt.copy(L.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Pt.copy(We.boundingSphere.center)),Pt.applyMatrix4(L.matrixWorld).applyMatrix4(tt)),Array.isArray(Ze)){const st=We.groups;for(let _t=0,Et=st.length;_t<Et;_t++){const Ye=st[_t],Ut=Ze[Ye.materialIndex];Ut&&Ut.visible&&I.push(L,We,Ut,ve,Pt.z,Ye,Z)}}else Ze.visible&&I.push(L,We,Ze,ve,Pt.z,null,Z)}}}const Xe=L.children;for(let nt=0,We=Xe.length;nt<We;nt++)Sr(Xe[nt],Z,ve,ue)}function yr(L,Z,ve,ue){const{opaque:de,transmissive:Xe,transparent:nt}=L;N.setupLightsView(ve),et===!0&&ye.setGlobalState(F.clippingPlanes,ve),ue&&ke.viewport(_e.copy(ue)),de.length>0&&Mr(de,Z,ve),Xe.length>0&&Mr(Xe,Z,ve),nt.length>0&&Mr(nt,Z,ve),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Ja(L,Z,ve,ue){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ue.id]===void 0){const Ye=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ue.id]=new yi(1,1,{generateMipmaps:!0,type:Ye?Si:Ui,minFilter:Ps,samples:Math.max(4,Rt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}const Xe=N.state.transmissionRenderTarget[ue.id],nt=ue.viewport||_e;Xe.setSize(nt.z*F.transmissionResolutionScale,nt.w*F.transmissionResolutionScale);const We=F.getRenderTarget(),Ze=F.getActiveCubeFace(),st=F.getActiveMipmapLevel();F.setRenderTarget(Xe),F.getClearColor(P),ee=F.getClearAlpha(),ee<1&&F.setClearColor(16777215,.5),F.clear(),Te&&W.render(ve);const _t=F.toneMapping;F.toneMapping=qa;const Et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),N.setupLightsView(ue),et===!0&&ye.setGlobalState(F.clippingPlanes,ue),Mr(L,ve,ue),dt.updateMultisampleRenderTarget(Xe),dt.updateRenderTargetMipmap(Xe),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ut=0,mn=Z.length;Ut<mn;Ut++){const $t=Z[Ut],{object:jt,geometry:gn,material:ot,group:Pn}=$t;if(ot.side===qi&&jt.layers.test(ue.layers)){const Xt=ot.side;ot.side=li,ot.needsUpdate=!0,jo(jt,ve,ue,gn,ot,Pn),ot.side=Xt,ot.needsUpdate=!0,Ye=!0}}Ye===!0&&(dt.updateMultisampleRenderTarget(Xe),dt.updateRenderTargetMipmap(Xe))}F.setRenderTarget(We,Ze,st),F.setClearColor(P,ee),Et!==void 0&&(ue.viewport=Et),F.toneMapping=_t}function Mr(L,Z,ve){const ue=Z.isScene===!0?Z.overrideMaterial:null;for(let de=0,Xe=L.length;de<Xe;de++){const nt=L[de],{object:We,geometry:Ze,group:st}=nt;let _t=nt.material;_t.allowOverride===!0&&ue!==null&&(_t=ue),We.layers.test(ve.layers)&&jo(We,Z,ve,Ze,_t,st)}}function jo(L,Z,ve,ue,de,Xe){G!==null&&de.isNodeMaterial&&G.setObject(L,de),L.onBeforeRender(F,Z,ve,ue,de,Xe),L.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),de.onBeforeRender(F,Z,ve,ue,L,Xe),de.transparent===!0&&de.side===qi&&de.forceSinglePass===!1?(de.side=li,de.needsUpdate=!0,F.renderBufferDirect(ve,Z,ue,de,L,Xe),de.side=mr,de.needsUpdate=!0,F.renderBufferDirect(ve,Z,ue,de,L,Xe),de.side=qi):F.renderBufferDirect(ve,Z,ue,de,L,Xe),L.onAfterRender(F,Z,ve,ue,de,Xe)}function Xo(L){let Z=0;for(const ve of L)ve.texture!==null&&Z++;return Z}function $a(L,Z,ve){Z.isScene!==!0&&(Z=on);const ue=Je.get(L),de=N.state.lights,Xe=N.state.shadowsArray,nt=de.state.version,We=ge.getParameters(L,de.state,Xe,Z,ve,N.state.lightProbeGridArray),Ze=ge.getProgramCacheKey(We);let st=ue.programs;ue.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,ue.fog=Z.fog;const _t=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ue.envMap=U.get(L.envMap||ue.environment,_t),ue.envMapRotation=ue.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,st===void 0&&(L.addEventListener("dispose",Dt),st=new Map,ue.programs=st,ue.programVariants=new Map);let Et=st.get(Ze);if(Et!==void 0){if(ue.currentProgram===Et&&ue.lightsStateVersion===nt)return qo(L,We),Et}else We.uniforms=ge.getUniforms(L),G!==null&&L.isNodeMaterial&&G.build(L,ve,We),L.onBeforeCompile(We,F),Et=ge.acquireProgram(We,Ze),st.set(Ze,Et),ue.uniforms=We.uniforms;const Ye=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ye.clippingPlanes=ye.uniform),qo(L,We),ue.needsLights=Nn(L),ue.lightsStateVersion=nt,ue.needsLights&&(Ye.ambientLightColor.value=de.state.ambient,Ye.lightProbe.value=de.state.probe,Ye.sunLights.value=de.state.sun,Ye.sunLightShadows.value=de.state.sunShadow,Ye.directionalLights.value=de.state.directional,Ye.directionalLightShadows.value=de.state.directionalShadow,Ye.spotLights.value=de.state.spot,Ye.spotLightShadows.value=de.state.spotShadow,Ye.rectAreaLights.value=de.state.rectArea,Ye.ltc_1.value=de.state.rectAreaLTC1,Ye.ltc_2.value=de.state.rectAreaLTC2,Ye.pointLights.value=de.state.point,Ye.pointLightShadows.value=de.state.pointShadow,Ye.hemisphereLights.value=de.state.hemi,Ye.sunShadowMatrix.value=de.state.sunShadowMatrix,Ye.sunShadowCascade.value=de.state.sunShadowCascade,Ye.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Ye.spotLightMatrix.value=de.state.spotLightMatrix,Ye.spotLightMap.value=de.state.spotLightMap,Ye.pointShadowMatrix.value=de.state.pointShadowMatrix),ue.numLightProbeGrids=Xo(N.state.lightProbeGridArray),ue.currentProgram=Et,ue.uniformsList=null,Et}function Wo(L,Z,ve,ue,de){const Xe=Je.get(L),nt=Xe.currentProgram.id+","+ue+","+de;let We=Xe.programVariants.get(nt);return We===void 0?(We=$a(L,Z,ve),Xe.programVariants.set(nt,We)):(Xe.currentProgram=We,Xe.uniformsList=null,Xe.outputColorSpace=ue,Xe.toneMapping=de),We}function br(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=ff.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function qo(L,Z){const ve=Je.get(L);ve.outputColorSpace=Z.outputColorSpace,ve.batching=Z.batching,ve.batchingColor=Z.batchingColor,ve.instancing=Z.instancing,ve.instancingColor=Z.instancingColor,ve.instancingMorph=Z.instancingMorph,ve.skinning=Z.skinning,ve.morphTargets=Z.morphTargets,ve.morphNormals=Z.morphNormals,ve.morphColors=Z.morphColors,ve.morphTargetsCount=Z.morphTargetsCount,ve.numClippingPlanes=Z.numClippingPlanes,ve.numIntersection=Z.numClipIntersection,ve.vertexAlphas=Z.vertexAlphas,ve.vertexTangents=Z.vertexTangents,ve.toneMapping=Z.toneMapping}function oc(L,Z,ve,ue,de){Z.isScene!==!0&&(Z=on),dt.resetTextureUnits();const Xe=Z.fog,nt=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?Z.environment:null,We=ie===null?F.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Gt.workingColorSpace,Ze=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,st=U.get(ue.envMap||nt,Ze),_t=ue.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,Et=!!ve.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ye=!!ve.morphAttributes.position,Ut=!!ve.morphAttributes.normal,mn=!!ve.morphAttributes.color;let $t=qa;ue.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&($t=F.toneMapping);const jt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,gn=jt!==void 0?jt.length:0,ot=Je.get(ue),Pn=N.state.lights;if(et===!0&&(ht===!0||L!==le)){const dn=L===le&&ue.id===Y;ye.setState(ue,L,dn)}let Xt=!1,Aa=!1;ue.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==Pn.state.version||de.isBatchedMesh&&ot.batching===!1||!de.isBatchedMesh&&ot.batching===!0||de.isBatchedMesh&&ot.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&ot.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&ot.instancing===!1||!de.isInstancedMesh&&ot.instancing===!0||de.isSkinnedMesh&&ot.skinning===!1||!de.isSkinnedMesh&&ot.skinning===!0||de.isInstancedMesh&&ot.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&ot.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&ot.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&ot.instancingMorph===!1&&de.morphTexture!==null||ot.envMap!==st||ue.fog===!0&&ot.fog!==Xe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==ye.numPlanes||ot.numIntersection!==ye.numIntersection)||ot.vertexAlphas!==_t||ot.vertexTangents!==Et||ot.morphTargets!==Ye||ot.morphNormals!==Ut||ot.morphColors!==mn||ot.morphTargetsCount!==gn||ot.numLightProbeGrids!==Xo(N.state.lightProbeGridArray)?Xt=!0:(ot.outputColorSpace!==We||ot.toneMapping!==$t)&&(Aa=!0):(Xt=!0,ot.__version=ue.version);let St=ot.currentProgram;(Xt===!0||Aa===!0)&&(St=Aa===!0?Wo(ue,Z,de,We,$t):$a(ue,Z,de),G&&ue.isNodeMaterial&&G.onUpdateProgram(ue,St,ot));let Gs=!1,Mi=!1,Oi=!1;const Tt=St.getUniforms(),Yt=ot.uniforms;if(ke.useProgram(St.program)&&(Gs=!0,Mi=!0,Oi=!0),ue.id!==Y&&(Y=ue.id,Mi=!0),Gs||le!==L){ke.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Tt.setValue(B,"projectionMatrix",L.projectionMatrix),Tt.setValue(B,"viewMatrix",L.matrixWorldInverse);const xn=Tt.map.cameraPosition;xn!==void 0&&xn.setValue(B,cn.setFromMatrixPosition(L.matrixWorld)),Rt.logarithmicDepthBuffer&&Tt.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Tt.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),le!==L&&(le=L,Mi=!0,Oi=!0)}if(ot.needsLights&&(Pn.state.sunShadowMap.length>0&&Tt.setValue(B,"sunShadowMap",Pn.state.sunShadowMap,dt),Pn.state.directionalShadowMap.length>0&&Tt.setValue(B,"directionalShadowMap",Pn.state.directionalShadowMap,dt),Pn.state.spotShadowMap.length>0&&Tt.setValue(B,"spotShadowMap",Pn.state.spotShadowMap,dt),Pn.state.pointShadowMap.length>0&&Tt.setValue(B,"pointShadowMap",Pn.state.pointShadowMap,dt)),de.isSkinnedMesh){Tt.setOptional(B,de,"bindMatrix"),Tt.setOptional(B,de,"bindMatrixInverse");const dn=de.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Tt.setValue(B,"boneTexture",dn.boneTexture,dt))}de.isBatchedMesh&&(Tt.setOptional(B,de,"batchingTexture"),Tt.setValue(B,"batchingTexture",de._matricesTexture,dt),Tt.setOptional(B,de,"batchingIdTexture"),Tt.setValue(B,"batchingIdTexture",de._indirectTexture,dt),Tt.setOptional(B,de,"batchingColorTexture"),de._colorsTexture!==null&&Tt.setValue(B,"batchingColorTexture",de._colorsTexture,dt));const fi=ve.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&be.update(de,ve,St),(Mi||ot.receiveShadow!==de.receiveShadow)&&(ot.receiveShadow=de.receiveShadow,Tt.setValue(B,"receiveShadow",de.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&Z.environment!==null&&(Yt.envMapIntensity.value=Z.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=J3()),Mi){if(Tt.setValue(B,"toneMappingExposure",F.toneMappingExposure),ot.needsLights&&Zi(Yt,Oi),Xe&&ue.fog===!0&&Oe.refreshFogUniforms(Yt,Xe),Oe.refreshMaterialUniforms(Yt,ue,Se,Re,N.state.transmissionRenderTarget[L.id]),ot.needsLights&&ot.numLightProbeGrids>0){const dn=w;let xn=0;for(const Pi of N.state.lightProbeGridArray)Pi.texture!==null&&(dn.textures[xn]=Pi.texture,dn.min[xn]=Pi.boundingBox.min,dn.max[xn]=Pi.boundingBox.max,dn.resolution[xn]=Pi.resolution,xn++);for(const Pi in dn)dn[Pi].length=xn;Yt.probesSH.value=dn.textures,Yt.probesMin.value=dn.min,Yt.probesMax.value=dn.max,Yt.probesResolution.value=dn.resolution}ff.upload(B,br(ot),Yt,dt)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(ff.upload(B,br(ot),Yt,dt),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Tt.setValue(B,"center",de.center),Tt.setValue(B,"modelViewMatrix",de.modelViewMatrix),Tt.setValue(B,"normalMatrix",de.normalMatrix),Tt.setValue(B,"modelMatrix",de.matrixWorld),ue.uniformsGroups!==void 0){const dn=ue.uniformsGroups;for(let xn=0,Pi=dn.length;xn<Pi;xn++){const lc=dn[xn];it.update(lc,St),it.bind(lc,St)}}return St}function Zi(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.sunLights.needsUpdate=Z,L.sunLightShadows.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Nn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(L,Z,ve){const ue=Je.get(L);ue.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Je.get(L.texture).__webglTexture=Z,Je.get(L.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ve,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){const ve=Je.get(L);ve.__webglFramebuffer=Z,ve.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,ve=0){ie=L,X=Z,q=ve;let ue=null,de=!1,Xe=!1;if(L){const We=Je.get(L);if(We.__useDefaultFramebuffer!==void 0){ke.bindFramebuffer(B.FRAMEBUFFER,We.__webglFramebuffer),_e.copy(L.viewport),Ue.copy(L.scissor),ct=L.scissorTest,ke.viewport(_e),ke.scissor(Ue),ke.setScissorTest(ct),Y=-1;return}else if(We.__webglFramebuffer===void 0)dt.setupRenderTarget(L);else if(We.__hasExternalTextures)dt.rebindTextures(L,Je.get(L.texture).__webglTexture,Je.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const _t=L.depthTexture;if(We.__boundDepthTexture!==_t){if(_t!==null&&Je.has(_t)&&(L.width!==_t.image.width||L.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(L)}}const Ze=L.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Xe=!0);const st=Je.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(st[Z])?ue=st[Z][ve]:ue=st[Z],de=!0):L.samples>0&&dt.useMultisampledRTT(L)===!1?ue=Je.get(L).__webglMultisampledFramebuffer:Array.isArray(st)?ue=st[ve]:ue=st,_e.copy(L.viewport),Ue.copy(L.scissor),ct=L.scissorTest}else _e.copy(ae).multiplyScalar(Se).floor(),Ue.copy(Ne).multiplyScalar(Se).floor(),ct=Ke;if(ve!==0&&(ue=$),ke.bindFramebuffer(B.FRAMEBUFFER,ue)&&ke.drawBuffers(L,ue),ke.viewport(_e),ke.scissor(Ue),ke.setScissorTest(ct),de){const We=Je.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,We.__webglTexture,ve)}else if(Xe){const We=Z;for(let Ze=0;Ze<L.textures.length;Ze++){const st=Je.get(L.textures[Ze]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ze,st.__webglTexture,ve,We)}}else if(L!==null&&ve!==0){const We=Je.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,ve)}Y=-1};function Vn(L){const Z=Je.get(L);return(Z.__readFormat!==L.format||Z.__readType!==L.type)&&(Z.__readFormat=L.format,Z.__readType=L.type,Z.__formatReadable=Rt.textureFormatReadable(L.format),Z.__typeReadable=Rt.textureTypeReadable(L.type)),Z}this.readRenderTargetPixels=function(L,Z,ve,ue,de,Xe,nt,We=0){if(!(L&&L.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&nt!==void 0&&(Ze=Ze[nt],Array.isArray(Ze)&&(Ze=Ze[0])),Ze){ke.bindFramebuffer(B.FRAMEBUFFER,Ze);try{const st=L.textures[We],_t=st.format,Et=st.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We);const Ye=Vn(st);if(Ye.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-ue&&ve>=0&&ve<=L.height-de&&B.readPixels(Z,ve,ue,de,Ge.convert(_t),Ge.convert(Et),Xe)}finally{const st=ie!==null?Je.get(ie).__webglFramebuffer:null;ke.bindFramebuffer(B.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ve,ue,de,Xe,nt,We=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&nt!==void 0&&(Ze=Ze[nt],Array.isArray(Ze)&&(Ze=Ze[0])),Ze)if(Z>=0&&Z<=L.width-ue&&ve>=0&&ve<=L.height-de){ke.bindFramebuffer(B.FRAMEBUFFER,Ze);const st=L.textures[We],_t=st.format,Et=st.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We);const Ye=Vn(st);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ut),B.bufferData(B.PIXEL_PACK_BUFFER,Xe.byteLength,B.STREAM_READ),B.readPixels(Z,ve,ue,de,Ge.convert(_t),Ge.convert(Et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const mn=ie!==null?Je.get(ie).__webglFramebuffer:null;ke.bindFramebuffer(B.FRAMEBUFFER,mn);const $t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await v2(B,$t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ut),B.deleteSync($t),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ve=0){const ue=Math.pow(2,-ve),de=Math.floor(L.image.width*ue),Xe=Math.floor(L.image.height*ue),nt=Z!==null?Z.x:0,We=Z!==null?Z.y:0;dt.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,ve,0,0,nt,We,de,Xe),ke.unbindTexture()},this.copyTextureToTexture=function(L,Z,ve=null,ue=null,de=0,Xe=0){let nt,We,Ze,st,_t,Et,Ye,Ut,mn;const $t=L.isCompressedTexture?L.mipmaps[Xe]:L.image;if(ve!==null)nt=ve.max.x-ve.min.x,We=ve.max.y-ve.min.y,Ze=ve.isBox3?ve.max.z-ve.min.z:1,st=ve.min.x,_t=ve.min.y,Et=ve.isBox3?ve.min.z:0;else{const Tt=Math.pow(2,-de);nt=Math.floor($t.width*Tt),We=Math.floor($t.height*Tt),L.isDataArrayTexture?Ze=$t.depth:L.isData3DTexture?Ze=Math.floor($t.depth*Tt):Ze=1,st=0,_t=0,Et=0}ue!==null?(Ye=ue.x,Ut=ue.y,mn=ue.z):(Ye=0,Ut=0,mn=0);const jt=Ge.convert(Z.format),gn=Ge.convert(Z.type);let ot;Z.isData3DTexture?(dt.setTexture3D(Z,0),ot=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(dt.setTexture2DArray(Z,0),ot=B.TEXTURE_2D_ARRAY):(dt.setTexture2D(Z,0),ot=B.TEXTURE_2D),ke.activeTexture(B.TEXTURE0),ke.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),ke.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),ke.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);const Pn=ke.getParameter(B.UNPACK_ROW_LENGTH),Xt=ke.getParameter(B.UNPACK_IMAGE_HEIGHT),Aa=ke.getParameter(B.UNPACK_SKIP_PIXELS),St=ke.getParameter(B.UNPACK_SKIP_ROWS),Gs=ke.getParameter(B.UNPACK_SKIP_IMAGES);ke.pixelStorei(B.UNPACK_ROW_LENGTH,$t.width),ke.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$t.height),ke.pixelStorei(B.UNPACK_SKIP_PIXELS,st),ke.pixelStorei(B.UNPACK_SKIP_ROWS,_t),ke.pixelStorei(B.UNPACK_SKIP_IMAGES,Et);const Mi=L.isDataArrayTexture||L.isData3DTexture,Oi=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const Tt=Je.get(L),Yt=Je.get(Z),fi=Je.get(Tt.__renderTarget),dn=Je.get(Yt.__renderTarget);ke.bindFramebuffer(B.READ_FRAMEBUFFER,fi.__webglFramebuffer),ke.bindFramebuffer(B.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let xn=0;xn<Ze;xn++)Mi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.get(L).__webglTexture,de,Et+xn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Je.get(Z).__webglTexture,Xe,mn+xn)),B.blitFramebuffer(st,_t,st+nt,_t+We,Ye,Ut,Ye+nt,Ut+We,B.DEPTH_BUFFER_BIT,B.NEAREST);ke.bindFramebuffer(B.READ_FRAMEBUFFER,null),ke.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(de!==0||L.isRenderTargetTexture||Je.has(L)){const Tt=Je.get(L),Yt=Je.get(Z);ke.bindFramebuffer(B.READ_FRAMEBUFFER,j),ke.bindFramebuffer(B.DRAW_FRAMEBUFFER,J);for(let fi=0;fi<Ze;fi++)Mi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,de,Et+fi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,de),Oi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.__webglTexture,Xe,mn+fi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Yt.__webglTexture,Xe),de!==0?B.blitFramebuffer(st,_t,st+nt,_t+We,Ye,Ut,Ye+nt,Ut+We,B.COLOR_BUFFER_BIT,B.NEAREST):Oi?B.copyTexSubImage3D(ot,Xe,Ye,Ut,mn+fi,st,_t,nt,We):B.copyTexSubImage2D(ot,Xe,Ye,Ut,st,_t,nt,We);ke.bindFramebuffer(B.READ_FRAMEBUFFER,null),ke.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Oi?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(ot,Xe,Ye,Ut,mn,nt,We,Ze,jt,gn,$t.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(ot,Xe,Ye,Ut,mn,nt,We,Ze,jt,$t.data):B.texSubImage3D(ot,Xe,Ye,Ut,mn,nt,We,Ze,jt,gn,$t):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Xe,Ye,Ut,nt,We,jt,gn,$t.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Xe,Ye,Ut,$t.width,$t.height,jt,$t.data):B.texSubImage2D(B.TEXTURE_2D,Xe,Ye,Ut,nt,We,jt,gn,$t);ke.pixelStorei(B.UNPACK_ROW_LENGTH,Pn),ke.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xt),ke.pixelStorei(B.UNPACK_SKIP_PIXELS,Aa),ke.pixelStorei(B.UNPACK_SKIP_ROWS,St),ke.pixelStorei(B.UNPACK_SKIP_IMAGES,Gs),Xe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&B.generateMipmap(ot),ke.unbindTexture()},this.initRenderTarget=function(L){Je.get(L).__webglFramebuffer===void 0&&dt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?dt.setTextureCube(L,0):L.isData3DTexture?dt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?dt.setTexture2DArray(L,0):dt.setTexture2D(L,0),ke.unbindTexture()},this.resetState=function(){X=0,q=0,ie=null,ke.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Gt._getUnpackColorSpace()}}const df={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const eR=new Jm(-1,1,1,-1,0,1);class tR extends ci{constructor(){super(),this.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new sn([0,2,0,0,2,0],2))}}const nR=new tR;class e0{constructor(e){this._mesh=new Pe(nR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class iR extends ko{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof xi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ic.clone(e.uniforms),this.material=new xi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new e0(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vS extends ko{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),u=e.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let d,h;this.inverse?(d=0,h=1):(d=1,h=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,d,4294967295),u.buffers.stencil.setClear(h),u.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class aR extends ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sR{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new rt);this._width=s.width,this._height=s.height,i=new yi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Si}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iR(df),this.copyPass.material.blending=pr,this.timer=new aT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,u=this.passes.length;l<u;l++){const d=this.passes[l];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),d.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),d.needsSwap){if(s){const h=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}vS!==void 0&&(d instanceof vS?s=!0:d instanceof aR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ju={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class rR extends ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=ic.clone(Ju.uniforms),this.material=new r1({name:Ju.name,uniforms:this.uniforms,vertexShader:Ju.vertexShader,fragmentShader:Ju.fragmentShader}),this._fsQuad=new e0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Gt.getTransfer(this._outputColorSpace)===Kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Um?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Om?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Im?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class oR extends ko{constructor(e,i,s=null,l=null,u=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new At}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let u,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(u=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),e.autoClear=l}}const lR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zo extends ko{constructor(e,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new rt(e.x,e.y):new rt(256,256),this.clearColor=new At(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new yi(u,d,{type:Si,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let x=0;x<this.nMips;x++){const v=new yi(u,d,{type:Si,depthBuffer:!1});v.texture.name="UnrealBloomPass.h"+x,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const _=new yi(u,d,{type:Si,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+x,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),u=Math.round(u/2),d=Math.round(d/2)}const h=lR;this.highPassUniforms=ic.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xi({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let x=0;x<this.nMips;x++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[x])),this.separableBlurMaterials[x].uniforms.invSize.value=new rt(1/u,1/d),u=Math.round(u/2),d=Math.round(d/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ic.clone(df.uniforms),this.blendMaterial=new xi({uniforms:this.copyUniforms,vertexShader:df.vertexShader,fragmentShader:df.fragmentShader,premultipliedAlpha:!0,blending:ba,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new At,this._oldClearAlpha=1,this._basic=new ra,this._fsQuad=new e0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,l),this.renderTargetsVertical[u].setSize(s,l),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,u){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const d=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),u&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let h=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[p].uniforms.direction.value=zo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=zo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this._fsQuad.render(e),h=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=d}_getSeparableBlurMaterial(e){const i=[],s=e/3;for(let d=0;d<e;d++)i.push(.39894*Math.exp(-.5*d*d/(s*s))/s);const l=[],u=[];for(let d=1;d<e;d+=2){const h=i[d],p=d+1<e?i[d+1]:0,m=h+p;l.push((d*h+(d+1)*p)/m),u.push(m)}return new xi({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:u}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}zo.BlurDirectionX=new rt(1,0);zo.BlurDirectionY=new rt(0,1);function Io(o,{bg:e="rgba(255,255,255,0.92)",border:i="#0f172a",fg:s="#0f172a",fontSize:l=26,scaleX:u=36,scaleY:d=8}={}){const h=document.createElement("canvas");h.width=512,h.height=112;const p=h.getContext("2d");p&&(p.fillStyle=e,p.strokeStyle=i,p.lineWidth=8,p.beginPath(),p.roundRect(10,10,492,92,24),p.fill(),p.stroke(),p.fillStyle=s,p.font=`800 ${l}px sans-serif`,p.textAlign="center",p.textBaseline="middle",p.fillText(o,256,56,460));const m=new n1(h);m.colorSpace=vi,m.needsUpdate=!0;const x=new $S({map:m,transparent:!0,depthTest:!0,toneMapped:!1}),v=new k2(x);return v.scale.set(u,d,1),v}function $u(o,e,i,s=13358561){const l=new an(o,o,e,18);l.rotateZ(Math.PI/2);const u=new vt({map:i.tireMap,bumpMap:i.tireBump,bumpScale:.08,roughness:.78,metalness:.08}),d=new Pe(l,u);d.castShadow=!0;const h=new an(o*.56,o*.56,e+.04,12);h.rotateZ(Math.PI/2);const p=new vt({color:s,roughness:.25,metalness:.75}),m=new Pe(h,p);return d.add(m),d}function cR(o,e){const i=hr.find(C=>C.id===o)||hr[0],s=new oi,l=[],u=[],d=new vt({color:i.primaryColor,roughness:.28,metalness:.35}),h=new vt({color:i.accentColor,roughness:.42,metalness:.25}),p=new vt({color:9741240,roughness:.24,metalness:.8}),m=new vt({color:988970,roughness:.65,metalness:.15}),x=new vt({color:8246268,roughness:.08,metalness:.45,transparent:!0,opacity:.82}),v=new vt({color:16777215,emissive:16707722,emissiveIntensity:1.8,toneMapped:!1}),_=new vt({color:15680580,emissive:16719390,emissiveIntensity:1.35,toneMapped:!1}),E=new ra({color:3718648,transparent:!0,opacity:.88,toneMapped:!1}),A=new ra({color:o==="buggy"?1357990:o==="bike"?959977:16436245,transparent:!0,opacity:.22,blending:ba,depthWrite:!1});if(o==="bike"){const C=new Pe(new gt(.46,.5,2.15),h);C.position.set(0,.78,.05),C.castShadow=!0,s.add(C);const z=new Pe(new gt(.62,.46,.68),p);z.position.set(0,.7,.12),s.add(z);const w=[new rt(.05,-.58),new rt(.36,-.3),new rt(.42,.12),new rt(.28,.52),new rt(.06,.62)],I=new Zm(w,14);I.rotateX(Math.PI/2),I.scale(1.1,.72,1);const N=new Pe(I,d);N.position.set(0,1.24,.34),N.castShadow=!0,s.add(N);const M=new Pe(new gt(.58,.18,.95),m);M.position.set(0,1.12,-.45),s.add(M);const R=new Pe(new gt(.42,.24,.65),d);R.position.set(0,1.22,-.95),R.rotation.x=.2,s.add(R);for(const X of[-.22,.22]){const q=new Pe(new an(.06,.055,1.25,10),p);q.position.set(X,1.08,1.04),q.rotation.x=-.34,s.add(q)}const H=new Pe(new an(.045,.045,1.38,10),m);H.rotation.z=Math.PI/2,H.position.set(0,1.62,.84),s.add(H);const F=new Pe(new gt(.32,.16,.12),new vt({color:988970,emissive:2282478,emissiveIntensity:1.4,toneMapped:!1}));F.position.set(0,1.66,.98),F.rotation.x=-.5,s.add(F);const k=new Pe(new gt(.46,.34,.14),x);k.position.set(0,1.56,1.22),k.rotation.x=-.55,s.add(k);const G=new Pe(new gt(.4,.22,.14),v);G.position.set(0,1.28,1.32),s.add(G);const $=new Pe(new gt(.34,.14,.12),_);$.position.set(0,1.2,-1.28),s.add($);const j=new Pe(new an(.09,.11,.85,10),p);j.rotation.x=Math.PI/2-.18,j.position.set(.34,.65,-.78),s.add(j);const J=new Pe(new Is(.14,.85,8),E);J.rotation.x=-Math.PI/2,J.position.set(.34,.72,-1.55),J.visible=!1,u.push(J),s.add(J);for(const[X,q,ie]of[[0,.48,1.22],[0,.48,-1.04]]){const Y=$u(.48,.3,e,3718648);Y.position.set(X,q,ie),l.push(Y),s.add(Y)}}else if(o==="auto"){const C=new Pe(new gt(2.1,.72,2.85),h);C.position.set(0,.76,-.2),C.castShadow=!0,s.add(C);const z=new Pe(new an(.55,.78,1.35,14,1,!1,-Math.PI/2,Math.PI),d);z.position.set(0,1.02,1.22),z.castShadow=!0,s.add(z);const w=new Pe(new an(.54,.54,.42,12,1,!1,0,Math.PI),h);w.rotation.z=Math.PI/2,w.position.set(0,.58,1.44),s.add(w);const I=new Pe(new gt(1.48,.85,.12),x);I.position.set(0,1.82,1.02),I.rotation.x=-.18,s.add(I);const N=new Pe(new gt(1.98,.95,2.35),d);N.position.set(0,1.58,-.32),N.castShadow=!0,s.add(N);const M=new Pe(new an(1.02,1.02,2.48,14,1,!1,-Math.PI/2,Math.PI),new vt({color:16638023,roughness:.85}));M.rotation.x=Math.PI/2,M.rotation.z=Math.PI/2,M.scale.set(.55,1,1),M.position.set(0,2.06,-.32),M.castShadow=!0,s.add(M);const R=new Pe(new an(.18,.18,.16,12),v);R.rotation.x=Math.PI/2,R.position.set(0,1.08,1.82),s.add(R);for(const F of[-.72,.72]){const k=new Pe(new gt(.32,.16,.12),_);k.position.set(F,.82,-1.65),s.add(k)}const H=new Pe(new Is(.22,1,8),E);H.rotation.x=-Math.PI/2,H.position.set(-.45,.45,-2.05),H.visible=!1,u.push(H),s.add(H);for(const[F,k,G]of[[0,.46,1.44],[-1.02,.46,-1.2],[1.02,.46,-1.2]]){const $=$u(.46,.34,e,16436245);$.position.set(F,k,G),l.push($),s.add($)}}else if(o==="buggy"){const C=new Pe(new gt(2.35,.44,4.3),h);C.position.y=.58,C.castShadow=!0,s.add(C);const z=new Pe(new gt(2.22,.65,1.38),d);z.position.set(0,1.05,1.42),z.castShadow=!0,s.add(z);const w=new Pe(new gt(1.75,.14,.14),new vt({color:16777215,emissive:2282478,emissiveIntensity:1.9,toneMapped:!1}));w.position.set(0,1.04,2.13),s.add(w);const I=new Pe(new gt(1.96,.42,.85),m);I.position.set(0,1.02,.25);const N=I.clone();N.position.set(0,1.02,-1.05),s.add(I,N);for(const[F,k]of[[-1,.88],[1,.88],[-1,-1.75],[1,-1.75]]){const G=new Pe(new an(.06,.06,1.5,8),p);G.position.set(F,1.8,k),s.add(G)}const M=new Pe(new gt(2.38,.14,3.1),new vt({map:e.solarMap,emissiveMap:e.solarEmissive,emissive:3718648,emissiveIntensity:.9,roughness:.2,metalness:.65}));M.position.set(0,2.58,-.45),M.castShadow=!0,s.add(M);const R=new Pe(new gt(1.95,.86,.1),x);R.position.set(0,1.82,.9),R.rotation.x=-.14,s.add(R);const H=new Pe(new gt(1.85,.16,.12),_);H.position.set(0,.82,-2.16),s.add(H);for(const F of[-.6,.6]){const k=new Pe(new Is(.18,.9,8),E);k.rotation.x=-Math.PI/2,k.position.set(F,.52,-2.55),k.visible=!1,u.push(k),s.add(k)}for(const[F,k,G]of[[-1.16,.48,1.44],[1.16,.48,1.44],[-1.16,.48,-1.44],[1.16,.48,-1.44]]){const $=$u(.48,.36,e,1357990);$.position.set(F,k,G),l.push($),s.add($)}}else{const C=new Pe(new gt(3.38,.45,10.6),m);C.position.set(0,.65,0),s.add(C);const z=new Pe(new gt(3.32,2.55,10.45),d);z.position.set(0,2.1,0),z.castShadow=!0,s.add(z);const w=new Pe(new gt(3.38,.28,10.48),h);w.position.set(0,1.5,0),s.add(w);const I=new Pe(new gt(2.1,.62,.16),p);I.position.set(0,1.15,5.26),s.add(I);const N=new Pe(new gt(3.36,1.02,9.15),x);N.position.set(0,2.56,.15),s.add(N);const M=new Pe(new gt(2.92,1.24,.16),x);M.position.set(0,2.52,5.25),s.add(M);const R=new Pe(new gt(2.2,.38,.14),new vt({map:e.busLedMap,emissiveMap:e.busLedMap,emissive:16498468,emissiveIntensity:1.7,toneMapped:!1}));R.position.set(0,3.24,5.26),s.add(R);for(const F of[1.8,-2.1]){const k=new Pe(new gt(1.75,.32,2.15),p);k.position.set(0,3.52,F),k.castShadow=!0,s.add(k)}for(const F of[-1.88,1.88]){const k=new Pe(new gt(.4,.08,.1),m);k.position.set(F*.94,2.5,4.9);const G=new Pe(new gt(.14,.45,.22),m);G.position.set(F,2.4,4.95),s.add(k,G)}for(const F of[-1.22,1.22]){const k=new Pe(new gt(.5,.26,.16),v);k.position.set(F,1.08,5.28);const G=new Pe(new gt(.52,.28,.16),_);G.position.set(F,1.16,-5.26),s.add(k,G)}const H=new Pe(new Is(.32,1.4,10),E);H.rotation.x=-Math.PI/2,H.position.set(-.95,.62,-5.85),H.visible=!1,u.push(H),s.add(H);for(const[F,k,G]of[[-1.58,.72,3.3],[1.58,.72,3.3],[-1.58,.72,-2.5],[1.58,.72,-2.5],[-1.58,.72,-3.95],[1.58,.72,-3.95]]){const $=$u(.72,.46,e,16498468);$.position.set(F,k,G),l.push($),s.add($)}}const O=o==="bike"?1.4:o==="bus"?4.2:2.8,b=o==="bike"?3.2:o==="bus"?11.2:4.6,y=new Pe(new Za(O,b),A);return y.rotation.x=-Math.PI/2,y.position.y=.09,s.add(y),{group:s,wheels:l,boostFlames:u,headlightMat:v,taillightMat:_,underglowMat:A}}function uR(o,e,i){const s=new oi;s.position.set(o.x,0,o.z);const l=e.getFacadeTextures(o.color,o.roofColor,o.id),u=e.getRoofTexture(o.roofColor),d=["cse","aids","acic","ece","library","eee","convention","mca"].includes(o.id),h=new vt({map:l.map,emissiveMap:l.emissiveMap,emissive:new At(d?14742270:16708551),emissiveIntensity:.22,roughnessMap:l.roughnessMap,roughness:.78,metalness:.06});i.facadeMaterials.push({mat:h,baseDay:.22,nightBoost:1.15});const p=new vt({map:u,roughness:.58,metalness:.14}),m=new vt({color:6583435,roughness:.9}),x=new vt({color:o.roofColor,roughness:.5});function v(A,O,b,y,C,z=0){const w=new oi;w.position.set(A,0,O),w.rotation.y=z;const I=new Pe(new gt(b+1.4,.9,y+1.4),m);I.position.y=.45,I.receiveShadow=!0,w.add(I);const N=new Pe(new gt(b,C,y),h);N.position.y=C/2+.45,N.castShadow=!0,N.receiveShadow=!0,w.add(N);const M=new Pe(new gt(b+.9,1.1,y+.9),p);M.position.y=C+.95,M.castShadow=!0,w.add(M);const R=new Pe(new gt(b+1.2,.65,y+1.2),x);R.position.y=C+.55,w.add(R),s.add(w)}if(o.shape==="courtyard"){const A=Math.max(9,Math.min(o.w,o.d)*.24),O=[[0,-o.d/2+A/2,o.w,A],[0,o.d/2-A/2,o.w,A],[-o.w/2+A/2,0,A,o.d-A*2],[o.w/2-A/2,0,A,o.d-A*2]];for(const[b,y,C,z]of O)v(b,y,C,z,o.h)}else if(o.shape==="star")for(let A=0;A<3;A+=1)v(0,0,o.w,13,o.h,A*Math.PI/3);else if(o.shape==="y")for(let A=0;A<3;A+=1){const O=A*Math.PI*2/3;v(Math.sin(O)*15,Math.cos(O)*15,o.w*.56,13,o.h,O)}else if(o.shape==="h"){const O=[[-o.w/2+6.5,0,13,o.d],[o.w/2-6.5,0,13,o.d],[0,0,o.w-26,13]];for(const[b,y,C,z]of O)v(b,y,C,z,o.h)}else v(0,0,o.w,o.d,o.h);if(o.id==="convention"||o.id==="stadium"){const A=new Pe(new an(o.d*.44,o.d*.44,o.w*.86,16,1,!1,0,Math.PI),p);A.rotation.z=Math.PI/2,A.scale.set(.45,1,1),A.position.y=o.h+1.3,A.castShadow=!0,s.add(A)}else if(o.id==="admin"){const A=new Pe(new gt(14,7.5,14),x);A.position.set(0,o.h+4.8,0),s.add(A);const O=new Pe(new an(2.6,2.6,.5,18),new vt({color:16777215,emissive:16707722,emissiveIntensity:1.35,toneMapped:!1}));O.rotation.x=Math.PI/2,O.position.set(0,o.h+5.2,-7.2),s.add(O)}else if(o.id==="canteen"||o.id==="amenities2"){const A=new Pe(new gt(o.w*.65,.6,5.5),new vt({color:16347926,emissive:15357964,emissiveIntensity:.7}));A.position.set(0,4.6,-o.d/2-2.6),s.add(A)}else if(d&&o.shape!=="courtyard"){const A=new Pe(new gt(o.w*.55,.4,o.d*.45),new vt({map:e.solarMap,emissiveMap:e.solarEmissive,emissive:959977,emissiveIntensity:.65,roughness:.25,metalness:.7}));A.position.set(0,o.h+1.8,0),s.add(A)}if(o.h>=15){const A=new Pe(new an(.18,.25,4.5,6),new vt({color:9741240,metalness:.7}));A.position.set(o.w*.22,o.h+3.4,o.d*.15),s.add(A);const O=new vt({color:15680580,emissive:16720418,emissiveIntensity:1.5,toneMapped:!1}),b=new Pe(new Ho(.45,8,8),O);b.position.set(o.w*.22,o.h+5.7,o.d*.15),s.add(b),i.beaconLights.push({mat:O,phase:Math.abs(o.x+o.z)%10*.6,baseColor:16720418})}const _=o.id==="canteen",E=Io(o.shortName,{bg:_?"rgba(255, 237, 213, 0.96)":"rgba(255, 255, 255, 0.92)",border:_?"#ea580c":"#334155",fg:_?"#9a3412":"#0f172a",fontSize:28,scaleX:Math.max(32,Math.min(54,o.w*.65)),scaleY:7.5});return E.position.set(0,o.h+10.5,0),s.add(E),s}function Pp(o,e,i,s){const l=new oi;l.position.set(o,0,e),l.rotation.y=i;const u=new vt({color:4674921,metalness:.7,roughness:.35}),d=new Pe(new an(.18,.3,10.5,8),u);d.position.y=5.25,d.castShadow=!0,l.add(d);const h=new Pe(new gt(.18,.18,3.2),u);h.position.set(0,10.3,1.4),l.add(h);const p=new vt({color:16777215,emissive:16639626,emissiveIntensity:.85,toneMapped:!1}),m=new Pe(new gt(.65,.25,1.15),p);m.position.set(0,10.18,2.8),l.add(m),s.streetLampBulbs.push(p);const x=new ra({color:16707722,transparent:!0,opacity:.08,blending:ba,depthWrite:!1}),v=new Pe(new Ym(7.5,16),x);return v.rotation.x=-Math.PI/2,v.position.set(0,.14,2.8),l.add(v),s.streetLampPools.push(x),l}function ef(o,e,i,s,l){const u=new oi;u.position.set(o,0,e);const d=new vt({map:l.barkMap,roughness:.92}),h=new vt({map:l.leafMap,roughness:.72,side:qi});if(s==="palm"){const p=11*i,m=new Pe(new an(.32*i,.65*i,p,8),d);m.position.y=p/2,m.rotation.z=(o%5-2)*.03,m.castShadow=!0,u.add(m);const x=p*.96;for(let v=0;v<6;v+=1){const _=new Pe(new Is(1.1*i,5.4*i,4),h),E=v*Math.PI*2/6+o%3*.2;_.scale.set(1.2,1,.25),_.position.set(Math.sin(E)*2.2*i,x+.3,Math.cos(E)*2.2*i),_.rotation.y=E,_.rotation.x=1.15,_.castShadow=!0,u.add(_)}}else{const p=new Pe(new an(.55*i,.95*i,5.8*i,8),d);p.position.y=2.9*i,p.castShadow=!0,u.add(p);for(const[m,x,v,_]of[[0,7.6,0,3.6],[-1.9,6.2,1.2,2.5],[2.1,6.5,-1,2.6],[.4,9.6,.4,2.4]]){const E=new Pe(new Tf(_*i,1),h);E.position.set(m*i,x*i,v*i),E.castShadow=!0,u.add(E)}}return u}function fR(o,e){const i=new oi;i.position.set(o.x,0,o.z);const l={jigarthanda:1357990,chickenpuffs:16347926,munch:14251782,dairymilk:9133302}[o.kind],u=new Pe(new Za(7.2,7.2),new ra({map:e.energyDiscMap,color:l,transparent:!0,opacity:.78,blending:ba,depthWrite:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.2,i.add(u);const d=new oi;if(d.position.y=2.8,o.kind==="jigarthanda"){const m=new Pe(new an(1.1,.75,2.4,14),new vt({color:16708551,emissive:1357990,emissiveIntensity:.45,roughness:.2})),x=new Pe(new Ho(.95,12,12),new vt({color:16498468,emissive:16096779,emissiveIntensity:.35}));x.position.y=1.3;const v=new Pe(new an(.11,.11,2.1,8),new vt({color:15485081,emissive:15485081,emissiveIntensity:.5}));v.position.set(.4,1.8,0),v.rotation.z=-.25,d.add(m,x,v)}else if(o.kind==="chickenpuffs"){const m=new Pe(new gt(2.6,1,2),new vt({color:16498468,emissive:16347926,emissiveIntensity:.5,roughness:.55}));m.rotation.set(.25,.4,.15);const x=new Pe(new gt(2.4,.35,1.8),new vt({color:14251782,roughness:.4}));x.position.y=.52,m.add(x),d.add(m)}else{const m=o.kind==="dairymilk"?8141549:14251782,x=new Pe(new gt(2.6,.45,1.35),new vt({color:4528643,roughness:.38})),v=new Pe(new gt(1.75,.5,1.42),new vt({color:m,emissive:m,emissiveIntensity:.7,roughness:.25}));v.position.x=-.35,x.add(v),x.rotation.set(.35,.4,.25),d.add(x)}const h=new Pe(new nc(2.1,.1,8,24),new vt({color:16777215,emissive:l,emissiveIntensity:1.5,toneMapped:!1}));h.rotation.x=Math.PI/3,d.add(h),i.add(d);const p=Io(`${o.emoji} ${o.label}`,{bg:"#ffffff",border:"#f97316",fg:"#0f172a",fontSize:24,scaleX:22,scaleY:4.8});return p.position.set(0,6.2,0),i.add(p),{group:i,spinMesh:d}}function dR(o,e,i){const s=new oi;s.position.set(o.x,0,o.z);const l=new vt({color:3359061,metalness:.6});for(const p of[-2.4,2.4]){const m=new Pe(new an(.26,.32,7.6,8),l);m.position.set(p,3.8,0),m.castShadow=!0,s.add(m)}const u=new Pe(new gt(6.8,2.2,.45),new vt({map:e.hazardMap,emissiveMap:e.hazardEmissive,emissive:16436245,emissiveIntensity:.65,roughness:.35}));u.position.set(0,6.4,0),u.castShadow=!0,s.add(u);for(const[p,m]of[-2.2,2.2].entries()){const x=new vt({color:p===0?15680580:16096779,emissive:p===0?16720418:16096779,emissiveIntensity:1.6,toneMapped:!1}),v=new Pe(new Ho(.45,10,10),x);v.position.set(m,7.75,0),s.add(v),i.beaconLights.push({mat:x,phase:p*Math.PI,baseColor:p===0?16720418:16096779})}const d=Io("⚠️ STAFF AHEAD!",{bg:"#fef08a",border:"#dc2626",fg:"#991b1b",fontSize:34,scaleX:20,scaleY:5.2});d.position.set(0,10.6,0),s.add(d);const h=new Pe(new Za(13.5,13.5),new ra({map:e.energyDiscMap,color:15680580,transparent:!0,opacity:.65,blending:ba,depthWrite:!1,toneMapped:!1}));return h.rotation.x=-Math.PI/2,h.position.y=.18,s.add(h),s}function hR(o,e){const i=new oi;i.position.set(o.x,0,o.z);const s=o.id==="cat3",l=s?16096779:9133302,u=new Pe(new an(4.2,4.9,.9,6),new vt({color:1976635,roughness:.4,metalness:.5}));u.position.y=.45,i.add(u);const d=new oi;d.position.y=4.2;const h=new Pe(new Qm(2.2,0),new vt({color:l,emissive:l,emissiveIntensity:1.4,roughness:.15,metalness:.3,toneMapped:!1})),p=new Pe(new Tf(3.2,0),new ra({color:l,wireframe:!0,transparent:!0,opacity:.7,toneMapped:!1}));d.add(h,p),i.add(d);const m=new Pe(new Za(14,14),new ra({map:e.energyDiscMap,color:l,transparent:!0,opacity:.8,blending:ba,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.y=.22,i.add(m);const x=new Pe(new an(.9,1.5,58,12,1,!0),new ra({color:l,transparent:!0,opacity:.22,blending:ba,side:qi,depthWrite:!1}));x.position.y=29,i.add(x);const v=Io(s?"🌟 CAT 3 BONUS":`📝 ${o.title}`,{bg:s?"#fef3c7":"#f3e8ff",border:s?"#d97706":"#7c3aed",fg:s?"#92400e":"#4c1d95",fontSize:30,scaleX:26,scaleY:6.2});return v.position.set(0,11.8,0),i.add(v),{group:i,spinCore:d}}function Hn(o,e,i=1337){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(i,1442695041);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967295}function bn(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d");return[i,s]}function En(o,{repeatX:e=1,repeatY:i=1,srgb:s=!0}={}){const l=new n1(o);return l.wrapS=Jl,l.wrapT=Jl,l.repeat.set(e,i),l.anisotropy=8,s&&(l.colorSpace=vi),l.needsUpdate=!0,l}function zp(o){return[o>>16&255,o>>8&255,o&255]}function Ao(o,e,i,s=1){return`rgba(${Math.max(0,Math.min(255,Math.round(o)))}, ${Math.max(0,Math.min(255,Math.round(e)))}, ${Math.max(0,Math.min(255,Math.round(i)))}, ${s})`}function pR(){const o=[],e=B=>(o.push(B),B),[i,s]=bn(256,256),[l,u]=bn(256,256),d=s.createImageData(256,256),h=u.createImageData(256,256);for(let B=0;B<256;B+=1)for(let ft=0;ft<256;ft+=1){const ut=(B*256+ft)*4,Rt=Hn(ft,B,11),ke=Hn(ft>>2,B>>2,29),Nt=ft<14||ft>241?-14:0,Je=Math.abs(ft-76)<16||Math.abs(ft-180)<16?-7:0,dt=48+Rt*20+ke*10+Nt+Je;d.data[ut]=dt,d.data[ut+1]=dt+4,d.data[ut+2]=dt+12,d.data[ut+3]=255;const U=Math.max(120,Math.min(250,210+(Rt-.5)*45+(Je<0?-35:0)));h.data[ut]=U,h.data[ut+1]=U,h.data[ut+2]=U,h.data[ut+3]=255}s.putImageData(d,0,0),s.fillStyle="rgba(203, 213, 225, 0.55)",s.fillRect(0,0,6,256),s.fillRect(250,0,6,256),s.fillStyle="rgba(250, 204, 21, 0.9)",s.fillRect(125,18,6,86),s.fillRect(125,146,6,86),u.putImageData(h,0,0);const p=e(En(i,{repeatX:1,repeatY:16})),m=e(En(l,{repeatX:1,repeatY:16,srgb:!1})),[x,v]=bn(512,512),[_,E]=bn(512,512);v.fillStyle="#dde5dc",v.fillRect(0,0,512,512);for(let B=0;B<512;B+=8)for(let ft=0;ft<512;ft+=8){const ut=Hn(ft,B,71);Hn(ft>>5,B>>5,99)>.58?v.fillStyle=Ao(182+ut*24,214+ut*24,174+ut*20):v.fillStyle=Ao(214+ut*18,220+ut*16,216+ut*16),v.fillRect(ft,B,8,8)}v.strokeStyle="rgba(148, 163, 184, 0.16)",v.lineWidth=1;for(let B=0;B<512;B+=32)v.beginPath(),v.moveTo(B,0),v.lineTo(B,512),v.stroke(),v.beginPath(),v.moveTo(0,B),v.lineTo(512,B),v.stroke();E.fillStyle="#dcdcdc",E.fillRect(0,0,512,512);const A=e(En(x,{repeatX:28,repeatY:22})),O=e(En(_,{repeatX:28,repeatY:22,srgb:!1})),[b,y]=bn(256,256);for(let B=0;B<256;B+=32)y.fillStyle=B/32%2===0?"#4ade80":"#22c55e",y.fillRect(0,B,256,32);for(let B=0;B<2400;B+=1){const ft=Math.floor(Hn(B,3,211)*256),ut=Math.floor(Hn(B,7,223)*256);y.fillStyle=Hn(ft,ut,5)>.5?"rgba(255,255,255,0.08)":"rgba(20,83,45,0.12)",y.fillRect(ft,ut,2,3)}y.strokeStyle="rgba(255, 255, 255, 0.78)",y.lineWidth=4,y.strokeRect(18,18,220,220),y.beginPath(),y.moveTo(18,128),y.lineTo(238,128),y.stroke(),y.beginPath(),y.arc(128,128,26,0,Math.PI*2),y.stroke();const C=e(En(b,{repeatX:1,repeatY:1})),[z,w]=bn(256,256);w.fillStyle="#ea580c",w.fillRect(0,0,256,256);for(let B=0;B<256;B+=2)for(let ft=0;ft<256;ft+=2){const ut=Hn(ft,B,307);w.fillStyle=ut>.6?"rgba(251,146,60,0.35)":"rgba(154,52,18,0.22)",w.fillRect(ft,B,2,2)}w.strokeStyle="rgba(255,255,255,0.85)",w.lineWidth=2;for(let B=92;B<=124;B+=8)w.beginPath(),w.arc(128,128,B,0,Math.PI*2),w.stroke();const I=e(En(z,{repeatX:1,repeatY:1})),[N,M]=bn(256,256);M.fillStyle="#65a30d",M.fillRect(0,0,256,256);for(let B=0;B<3200;B+=1){const ft=Math.floor(Hn(B,11,401)*256),ut=Math.floor(Hn(B,19,409)*256);M.fillStyle=Hn(ft,ut,17)>.5?"#84cc16":"#4d7c0f",M.fillRect(ft,ut,4,4)}const R=e(En(N,{repeatX:4,repeatY:16})),[H,F]=bn(128,128),[k,G]=bn(128,128);F.fillStyle="#18181b",F.fillRect(0,0,128,128),G.fillStyle="#505050",G.fillRect(0,0,128,128),F.strokeStyle="#09090b",F.lineWidth=5,G.strokeStyle="#ffffff",G.lineWidth=5;for(let B=0;B<128;B+=16)F.beginPath(),F.moveTo(10,B),F.lineTo(64,B+8),F.lineTo(118,B),F.stroke(),G.beginPath(),G.moveTo(10,B),G.lineTo(64,B+8),G.lineTo(118,B),G.stroke();const $=e(En(H,{repeatX:1,repeatY:4})),j=e(En(k,{repeatX:1,repeatY:4,srgb:!1})),[J,X]=bn(128,128),[q,ie]=bn(128,128);X.fillStyle="#0f172a",X.fillRect(0,0,128,128),ie.fillStyle="#000000",ie.fillRect(0,0,128,128);for(let B=4;B<124;B+=24)for(let ft=4;ft<124;ft+=24)X.fillStyle="#1e3a8a",X.fillRect(ft,B,20,20),X.strokeStyle="#38bdf8",X.lineWidth=1,X.strokeRect(ft,B,20,20),ie.strokeStyle="#0ea5e9",ie.lineWidth=1.5,ie.strokeRect(ft,B,20,20);const Y=e(En(J,{repeatX:1,repeatY:1})),le=e(En(q,{repeatX:1,repeatY:1})),[_e,Ue]=bn(256,128),[ct,P]=bn(256,128);Ue.fillStyle="#facc15",Ue.fillRect(0,0,256,128),P.fillStyle="#78350f",P.fillRect(0,0,256,128),Ue.fillStyle="#111827",P.fillStyle="#000000";for(let B=-128;B<384;B+=36)Ue.beginPath(),Ue.moveTo(B,0),Ue.lineTo(B+18,0),Ue.lineTo(B+82,128),Ue.lineTo(B+64,128),Ue.closePath(),Ue.fill(),P.beginPath(),P.moveTo(B,0),P.lineTo(B+18,0),P.lineTo(B+82,128),P.lineTo(B+64,128),P.closePath(),P.fill();Ue.strokeStyle="#dc2626",Ue.lineWidth=10,Ue.strokeRect(5,5,246,118),P.strokeStyle="#ef4444",P.lineWidth=8,P.strokeRect(4,4,248,120);const ee=e(En(_e)),Ee=e(En(ct)),[Re,Se]=bn(128,128);Se.fillStyle="#78350f",Se.fillRect(0,0,128,128);for(let B=0;B<128;B+=6){const ft=Hn(B,1,503);Se.fillStyle=ft>.5?"#5c280a":"#92400e",Se.fillRect(B,0,4,128)}for(let B=0;B<128;B+=16)Se.fillStyle="rgba(0,0,0,0.2)",Se.fillRect(0,B,128,2);const He=e(En(Re,{repeatX:1,repeatY:3})),[K,ae]=bn(128,128);ae.fillStyle="#16a34a",ae.fillRect(0,0,128,128);for(let B=0;B<650;B+=1){const ft=Hn(B,2,613)*128,ut=Hn(B,9,617)*128,Rt=4+Hn(B,15,619)*7;ae.fillStyle=Hn(B,21,631)>.5?"#22c55e":"#15803d",ae.beginPath(),ae.arc(ft,ut,Rt,0,Math.PI*2),ae.fill()}const Ne=e(En(K,{repeatX:2,repeatY:2})),[Ke,me]=bn(256,64);me.fillStyle="#09090b",me.fillRect(0,0,256,64),me.fillStyle="#fbbf24",me.font="900 26px monospace",me.textAlign="center",me.textBaseline="middle",me.fillText("MEPCO EXPRESS",128,34);const De=e(En(Ke)),[et,ht]=bn(256,256);ht.clearRect(0,0,256,256);const tt=ht.createRadialGradient(128,128,36,128,128,126);tt.addColorStop(0,"rgba(255,255,255,0)"),tt.addColorStop(.55,"rgba(255,255,255,0.2)"),tt.addColorStop(.82,"rgba(255,255,255,0.95)"),tt.addColorStop(.95,"rgba(255,255,255,0.45)"),tt.addColorStop(1,"rgba(255,255,255,0)"),ht.fillStyle=tt,ht.beginPath(),ht.arc(128,128,124,0,Math.PI*2),ht.fill();const cn=e(En(et)),Pt=new Map,on=new Map;function Te(B,ft,ut){const Rt=["cse","aids","acic","ece","library","eee","convention","mca"].includes(ut),ke=["narmada","brahmaputra","kavery","krishna","godavari","yamuna","ganga","sindhu","mahanathi","thamirabharani","canteen","amenities2"].includes(ut),Nt=Rt?"tech":ke?"warm":"acad",Je=`${B}_${ft}_${Nt}`,dt=Pt.get(Je);if(dt)return dt;const[U,T,ne]=zp(B),[Le,ge,Oe]=zp(ft),[Ie,fe]=bn(256,256),[ye,Be]=bn(256,256),[W,be]=bn(256,256);fe.fillStyle=Ao(U,T,ne),fe.fillRect(0,0,256,256),be.fillStyle="#d4d4d4",be.fillRect(0,0,256,256),Be.fillStyle="#000000",Be.fillRect(0,0,256,256);for(let ze=0;ze<256;ze+=8)for(let we=0;we<256;we+=8){const Fe=(Hn(we,ze,B&255)-.5)*14;fe.fillStyle=Ao(U+Fe,T+Fe,ne+Fe),fe.fillRect(we,ze,8,8)}const xe=3,Ve=6,Ge=256/xe,je=256/Ve;for(let ze=0;ze<xe;ze+=1){const we=ze*Ge;fe.fillStyle=Ao(Le*.4+U*.6,ge*.4+T*.6,Oe*.4+ne*.6),fe.fillRect(0,we,256,8);for(let Fe=0;Fe<Ve;Fe+=1){const mt=Fe*je+7,qe=we+16,Dt=je-14,Jt=Ge-30;fe.fillStyle="#1e293b",fe.fillRect(mt-2,qe-2,Dt+4,Jt+4);const kn=Hn(Fe+ze*7,B&4095,Nt==="tech"?91:47);if(kn>.34){const ui=Nt==="tech"?kn>.72?"#7dd3fc":"#e0f2fe":Nt==="warm"?kn>.7?"#fde047":"#fed7aa":"#fef08a";fe.fillStyle=ui,fe.fillRect(mt,qe,Dt,Jt),Be.fillStyle=ui,Be.fillRect(mt+1,qe+1,Dt-2,Jt-2)}else fe.fillStyle="#334155",fe.fillRect(mt,qe,Dt,Jt);be.fillStyle="#242424",be.fillRect(mt,qe,Dt,Jt)}}const it={map:e(En(Ie,{repeatX:2,repeatY:1})),emissiveMap:e(En(ye,{repeatX:2,repeatY:1})),roughnessMap:e(En(W,{repeatX:2,repeatY:1,srgb:!1}))};return Pt.set(Je,it),it}function Vt(B){const ft=on.get(B);if(ft)return ft;const[ut,Rt,ke]=zp(B),[Nt,Je]=bn(128,128);Je.fillStyle=Ao(ut,Rt,ke),Je.fillRect(0,0,128,128),Je.strokeStyle="rgba(255,255,255,0.18)",Je.lineWidth=2;for(let U=0;U<128;U+=16)Je.beginPath(),Je.moveTo(U,0),Je.lineTo(U,128),Je.stroke(),Je.beginPath(),Je.moveTo(0,U),Je.lineTo(128,U),Je.stroke();const dt=e(En(Nt,{repeatX:3,repeatY:3}));return on.set(B,dt),dt}return{asphaltMap:p,asphaltRoughness:m,groundMap:A,groundRoughness:O,pitchMap:C,trackMap:I,groveMap:R,tireMap:$,tireBump:j,solarMap:Y,solarEmissive:le,hazardMap:ee,hazardEmissive:Ee,barkMap:He,leafMap:Ne,busLedMap:De,energyDiscMap:cn,getFacadeTextures:Te,getRoofTexture:Vt,dispose(){for(const B of o)B.dispose();Pt.clear(),on.clear()}}}function _S(o,e){if(e==="night"){o.skyUniforms.topColor.value.setHex(329750),o.skyUniforms.horizonColor.value.setHex(1973067),o.fog.color.setHex(1250870),o.hemi.color.setHex(6514417),o.hemi.groundColor.setHex(988970),o.hemi.intensity=.48,o.sun.color.setHex(8490232),o.sun.intensity=.52,o.headlightBeam.intensity=45,o.renderer.toneMappingExposure=1.15,o.bloomPass.strength=.42,o.bloomPass.threshold=.88,o.underglowMat.opacity=.58;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.nightBoost;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=2;for(const i of o.registry.streetLampPools)i.opacity=.28}else if(e==="sunset"){o.skyUniforms.topColor.value.setHex(3900150),o.skyUniforms.horizonColor.value.setHex(16486972),o.fog.color.setHex(16628340),o.hemi.color.setHex(16772565),o.hemi.groundColor.setHex(4674921),o.hemi.intensity=.78,o.sun.color.setHex(16486972),o.sun.intensity=1.1,o.headlightBeam.intensity=24,o.renderer.toneMappingExposure=1.05,o.bloomPass.strength=.32,o.bloomPass.threshold=.92,o.underglowMat.opacity=.36;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=.75;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=1.5;for(const i of o.registry.streetLampPools)i.opacity=.16}else{o.skyUniforms.topColor.value.setHex(6333946),o.skyUniforms.horizonColor.value.setHex(14742270),o.fog.color.setHex(14412542),o.hemi.color.setHex(16777215),o.hemi.groundColor.setHex(8843180),o.hemi.intensity=.95,o.sun.color.setHex(16776171),o.sun.intensity=1.25,o.headlightBeam.intensity=8,o.renderer.toneMappingExposure=1,o.bloomPass.strength=.22,o.bloomPass.threshold=.98,o.underglowMat.opacity=.22;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.baseDay;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=.9;for(const i of o.registry.streetLampPools)i.opacity=.06}}function mR({vehicleId:o,mode:e,cameraStyle:i,lightingVibe:s,paused:l,resetSignal:u,touchInputRef:d,onHudUpdate:h,onPickup:p,onDangerHit:m,onFindCatTreasure:x,onCheckpoint:v,onFinishTimeTrial:_}){const E=Me.useRef(null),A=Me.useRef(i);A.current=i;const O=Me.useRef(s);O.current=s;const b=Me.useRef(l);b.current=l;const y=Me.useRef(null),C=Me.useRef({onHudUpdate:h,onPickup:p,onDangerHit:m,onFindCatTreasure:x,onCheckpoint:v,onFinishTimeTrial:_});return C.current={onHudUpdate:h,onPickup:p,onDangerHit:m,onFindCatTreasure:x,onCheckpoint:v,onFinishTimeTrial:_},Me.useEffect(()=>{y.current&&_S(y.current,s)},[s]),Me.useEffect(()=>{const z=E.current;if(!z)return;const w=pR(),I={facadeMaterials:[],beaconLights:[],streetLampBulbs:[],streetLampPools:[]},N=new O2,M=new Xm(14412542,360,1080);N.fog=M;const R={topColor:{value:new At(6333946)},horizonColor:{value:new At(14742270)}},H=new Ho(980,24,16),F=new xi({uniforms:R,side:li,depthWrite:!1,vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          float t = pow(max(h, 0.0), 0.65);
          gl_FragColor = vec4(mix(horizonColor, topColor, t), 1.0);
        }
      `}),k=new Pe(H,F);N.add(k);const G=z.clientWidth||800,$=Math.max(1,z.clientHeight||500),j=new Wi(56,G/$,.5,1450),J=new $3({antialias:!0,powerPreference:"high-performance"});J.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),J.setSize(G,$),J.shadowMap.enabled=!0,J.shadowMap.type=RS,J.toneMapping=Mf,J.toneMappingExposure=1,z.innerHTML="",z.appendChild(J.domElement);const X=new sR(J);X.addPass(new oR(N,j));const q=new zo(new rt(G,$),.25,.38,.94);X.addPass(q),X.addPass(new rR);const ie=new J2(16777215,8843180,.95);N.add(ie);const Y=new nT(16776171,1.25);Y.position.set(240,360,180),Y.castShadow=!0,Y.shadow.mapSize.set(1024,1024),Y.shadow.camera.near=30,Y.shadow.camera.far=1e3;const le=520;Y.shadow.camera.left=-le,Y.shadow.camera.right=le,Y.shadow.camera.top=le,Y.shadow.camera.bottom=-le,N.add(Y);const _e=new Pe(new Za(1260,980),new vt({map:w.groundMap,roughnessMap:w.groundRoughness,roughness:.92}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,N.add(_e);const Ue=new Pe(new gt(110,.25,640),new vt({map:w.groveMap,roughness:.88}));Ue.position.set(465,.1,0),Ue.receiveShadow=!0,N.add(Ue);const ct=Io("🌴 Teak & Coconut Grove",{bg:"#dcfce7",border:"#16a34a",fg:"#166534",scaleX:46,scaleY:9});ct.position.set(455,22,-16),N.add(ct);const P=new Pe(new an(64,64,.22,40),new vt({map:w.trackMap,roughness:.82}));P.scale.set(.84,1,1.38),P.position.set(22,.1,195),P.receiveShadow=!0,N.add(P);const ee=new Pe(new an(50,50,.3,40),new vt({map:w.pitchMap,roughness:.86}));ee.scale.set(.84,1,1.38),ee.position.set(22,.14,195),ee.receiveShadow=!0,N.add(ee);const Ee=new vt({color:3359061,metalness:.7}),Re=new vt({color:16777215,emissive:14742270,emissiveIntensity:1.4,toneMapped:!1});for(const[U,T]of[[-28,120],[72,120],[-28,270],[72,270]]){const ne=new Pe(new an(.4,.65,22,8),Ee);ne.position.set(U,11,T);const Le=new Pe(new gt(5.5,2.2,.9),Re);Le.position.set(U,22,T),Le.lookAt(22,2,195),N.add(ne,Le)}const Se=Io("⚽ Mepco Play Ground",{bg:"#dcfce7",border:"#15803d",fg:"#14532d",scaleX:46,scaleY:9});Se.position.set(22,14,195),N.add(Se);for(const U of wS){const T=U.w>U.d,ne=T?U.w:U.d,Le=T?U.d:U.w,ge=w.asphaltMap.clone();ge.needsUpdate=!0,ge.repeat.set(1,Math.max(2,Math.round(ne/24)));const Oe=w.asphaltRoughness.clone();Oe.needsUpdate=!0,Oe.repeat.set(1,Math.max(2,Math.round(ne/24)));const Ie=new Pe(new gt(Le,.16,ne),new vt({map:ge,roughnessMap:Oe,roughness:.85,metalness:.05}));Ie.position.set(U.x,.08,U.z),T&&(Ie.rotation.y=Math.PI/2),Ie.receiveShadow=!0,N.add(Ie)}const He=new Pe(new an(18,19,.45,32),new vt({map:w.groveMap,roughness:.8}));He.position.set(-425,.22,-220),N.add(He);const K=new Pe(new nc(14,.35,8,32),new vt({color:16777215,emissive:3718648,emissiveIntensity:1.35,toneMapped:!1}));K.rotation.x=Math.PI/2,K.position.set(-425,.65,-220),N.add(K);for(let U=-370;U<=370;U+=95)N.add(Pp(U,-231,0,I));for(const U of[-150,-10,145])N.add(Pp(-90,U,Math.PI/2,I)),N.add(Pp(106,U,-Math.PI/2,I));for(const U of nf)N.add(uR(U,w,I));for(let U=-290;U<=300;U+=36)N.add(ef(448+U%13,U,1.45,"palm",w)),N.add(ef(485-U%11,U+18,1.25,"palm",w));for(let U=-400;U<=380;U+=62)N.add(ef(U,-366,1.3,"canopy",w)),N.add(ef(U+25,372,1.3,"canopy",w));const ae=IE.map(U=>{const{group:T,spinMesh:ne}=fR(U,w);return N.add(T),{spec:U,group:T,spinMesh:ne,respawnAt:0}});for(const U of Gp)N.add(dR(U,w,I));const Ne=af.map(U=>{const{group:T,spinCore:ne}=hR(U,w);return T.visible=e==="treasure",N.add(T),{cat:U,group:T,spinCore:ne,collected:!1}}),Ke=new Pe(new nc(9,.72,12,32),new vt({color:10741301,emissive:8702998,emissiveIntensity:1.5,toneMapped:!1}));Ke.rotation.x=Math.PI/2,Ke.visible=e==="timetrial",N.add(Ke);const me=new Pe(new an(1,1.6,58,12,1,!0),new ra({color:10741301,transparent:!0,opacity:.25,blending:ba,side:qi,depthWrite:!1}));me.visible=e==="timetrial",N.add(me);const De=cR(o,w);N.add(De.group);const et=new eT(16707722,8,55,1.5);et.position.set(0,2.2,8.5),De.group.add(et);const ht=new Pe(new Is(1.1,2.8,6),new vt({color:10741301,emissive:8702998,emissiveIntensity:1.3,toneMapped:!1}));ht.rotation.x=Math.PI/2;const tt=new oi;tt.add(ht),tt.position.set(0,o==="bus"?5.2:4.2,0),tt.visible=e==="timetrial"||e==="treasure",De.group.add(tt);const cn={skyUniforms:R,fog:M,hemi:ie,sun:Y,headlightBeam:et,renderer:J,bloomPass:q,registry:I,underglowMat:De.underglowMat};y.current=cn,_S(cn,O.current);const Pt=hr.find(U=>U.id===o)||hr[0],on=o==="bus"?.72:.48,Te={x:ap.x,z:ap.z,heading:ap.heading,speed:0,boostLeft:2,checkpointIdx:0,elapsedMs:0,score:0,collectedCount:0,dangerCooldownUntil:0,finished:!1},Vt={forward:!1,backward:!1,left:!1,right:!1,boost:!1};function B(U){const T=U.key.toLowerCase();(T==="w"||T==="arrowup")&&(Vt.forward=!0),(T==="s"||T==="arrowdown")&&(Vt.backward=!0),(T==="a"||T==="arrowleft")&&(Vt.left=!0),(T==="d"||T==="arrowright")&&(Vt.right=!0),(T==="shift"||T===" ")&&(Vt.boost=!0)}function ft(U){const T=U.key.toLowerCase();(T==="w"||T==="arrowup")&&(Vt.forward=!1),(T==="s"||T==="arrowdown")&&(Vt.backward=!1),(T==="a"||T==="arrowleft")&&(Vt.left=!1),(T==="d"||T==="arrowright")&&(Vt.right=!1),(T==="shift"||T===" ")&&(Vt.boost=!1)}window.addEventListener("keydown",B),window.addEventListener("keyup",ft);function ut(){if(!z)return;const U=z.clientWidth||800,T=Math.max(1,z.clientHeight||500);j.aspect=U/T,j.updateProjectionMatrix(),J.setSize(U,T),X.setSize(U,T),q.resolution.set(U,T)}window.addEventListener("resize",ut),j.position.set(Te.x-28,16,Te.z),j.lookAt(Te.x,1.5,Te.z);let Rt=performance.now(),ke=0,Nt=0;function Je(){const U=o==="bus"?4.2:2.3;for(const T of nf){const ne=T.w/2+U,Le=T.d/2+U,ge=Te.x-T.x,Oe=Te.z-T.z;if(Math.abs(ge)<ne&&Math.abs(Oe)<Le){const Ie=ne-Math.abs(ge),fe=Le-Math.abs(Oe);Ie<fe?Te.x+=ge>=0?Ie:-Ie:Te.z+=Oe>=0?fe:-fe,Te.speed*=-.35}}Te.x<As.minX?(Te.x=As.minX,Te.speed*=-.3):Te.x>As.maxX&&(Te.x=As.maxX,Te.speed*=-.3),Te.z<As.minZ?(Te.z=As.minZ,Te.speed*=-.3):Te.z>As.maxZ&&(Te.z=As.maxZ,Te.speed*=-.3)}function dt(U){Nt=requestAnimationFrame(dt);const T=Math.min(.05,Math.max(.001,(U-Rt)/1e3));Rt=U;for(const ge of I.beaconLights){const Oe=.5+.5*Math.sin(U*.007+ge.phase);ge.mat.emissiveIntensity=.35+Oe*1.9}if(!b.current&&!Te.finished){Te.elapsedMs+=T*1e3;const ge=d.current,Oe=Vt.forward||ge.forward,Ie=Vt.backward||ge.backward,fe=Vt.left||ge.left,ye=Vt.right||ge.right,Be=(Vt.boost||ge.boost)&&Te.boostLeft>0;Be&&(Te.boostLeft=Math.max(0,Te.boostLeft-T));const W=Be?Pt.maxSpeed*1.45:Pt.maxSpeed,be=Be?Pt.accel*1.6:Pt.accel;Oe?Te.speed=Math.min(W,Te.speed+be*T):Ie?Te.speed=Math.max(-Pt.maxSpeed*.45,Te.speed-Pt.accel*1.2*T):(Te.speed*=Math.pow(.18,T),Math.abs(Te.speed)<.2&&(Te.speed=0));const xe=Math.min(1,Math.abs(Te.speed)/10),Ve=Te.speed>=-.5?1:-1;fe&&(Te.heading+=Pt.turnSpeed*xe*Ve*T),ye&&(Te.heading-=Pt.turnSpeed*xe*Ve*T),Te.x+=Math.sin(Te.heading)*Te.speed*T,Te.z+=Math.cos(Te.heading)*Te.speed*T,Je();const Ge=Te.speed/on*T;for(const ze of De.wheels)ze.rotation.x+=Ge;De.taillightMat.emissiveIntensity=Ie?2.6:1.2;for(const ze of De.boostFlames)if(ze.visible=Be&&Te.speed>4,ze.visible){const we=.8+Math.random()*.55;ze.scale.set(1,we,1)}const it=-((fe?1:0)-(ye?1:0))*xe*(o==="bike"?.18:.045);De.group.rotation.z+=(it-De.group.rotation.z)*Math.min(1,T*10);for(const ze of ae){if(ze.respawnAt>0){U>=ze.respawnAt&&(ze.respawnAt=0,ze.group.visible=!0);continue}ze.spinMesh.rotation.y+=T*2.2,ze.spinMesh.position.y=2.8+Math.sin(U*.004)*.55;const we=Te.x-ze.spec.x,Fe=Te.z-ze.spec.z;we*we+Fe*Fe<28&&(ze.group.visible=!1,ze.respawnAt=U+15e3,Te.score+=ze.spec.points,Te.collectedCount+=1,Te.boostLeft=Math.min(5,Te.boostLeft+ze.spec.boost),C.current.onPickup(ze.spec))}if(U>=Te.dangerCooldownUntil)for(const ze of Gp){const we=Te.x-ze.x,Fe=Te.z-ze.z;if(we*we+Fe*Fe<42&&Math.abs(Te.speed)>15){Te.dangerCooldownUntil=U+2600,Te.speed*=.35,C.current.onDangerHit(ze);break}}if(e==="treasure"){let ze=null,we=Number.POSITIVE_INFINITY;for(const Fe of Ne){if(Fe.collected)continue;Fe.spinCore.rotation.y+=T*1.9,Fe.spinCore.position.y=4.2+Math.sin(U*.004)*.65;const mt=Te.x-Fe.cat.x,qe=Te.z-Fe.cat.z,Dt=mt*mt+qe*qe;if(Dt<we&&(we=Dt,ze=Fe),Dt<64){Fe.collected=!0,Fe.group.visible=!1,Te.speed=0,Te.score+=Fe.cat.bonusPoints,C.current.onFindCatTreasure(Fe.cat);break}}if(ze){const Fe=Math.atan2(ze.cat.x-Te.x,ze.cat.z-Te.z);tt.rotation.y=Fe-Te.heading,tt.visible=!0}else tt.visible=!1}if(e==="timetrial"){const ze=Os[Te.checkpointIdx];if(ze){Ke.position.set(ze.x,3+Math.sin(U*.005)*.5,ze.z),Ke.rotation.z+=T*1.8,me.position.set(ze.x,29,ze.z);const we=Math.atan2(ze.x-Te.x,ze.z-Te.z);tt.rotation.y=we-Te.heading;const Fe=Te.x-ze.x,mt=Te.z-ze.z;Fe*Fe+mt*mt<120&&(C.current.onCheckpoint(Te.checkpointIdx+1,ze.label),Te.checkpointIdx+=1,Te.checkpointIdx>=Os.length&&(Te.finished=!0,Ke.visible=!1,me.visible=!1,tt.visible=!1,C.current.onFinishTimeTrial(Math.round(Te.elapsedMs),Te.score,Te.collectedCount)))}}}De.group.position.set(Te.x,0,Te.z),De.group.rotation.y=Te.heading,k.position.set(Te.x,0,Te.z);const ne=new oe,Le=new oe(Te.x,1.8,Te.z);if(A.current==="chase"){const ge=o==="bus"?32:24,Oe=o==="bus"?16:13;ne.set(Te.x-Math.sin(Te.heading)*ge,Oe,Te.z-Math.cos(Te.heading)*ge),Le.set(Te.x+Math.sin(Te.heading)*10,1.8,Te.z+Math.cos(Te.heading)*10)}else ne.set(Te.x,95,Te.z+60);if(j.position.lerp(ne,Math.min(1,T*6.5)),j.lookAt(Le),X.render(),ke+=T,ke>=.065){ke=0;let ge="College Main Ln",Oe=12100;for(const ye of nf){const Be=(Te.x-ye.x)**2+(Te.z-ye.z)**2;Be<Oe&&(Oe=Be,ge=ye.shortName)}(Te.x-22)**2+(Te.z-195)**2<98**2?ge="Mepco Play Ground":Te.x>410&&(ge="Teak & Coconut Grove");const Ie=Os[Te.checkpointIdx],fe=Ne.filter(ye=>ye.collected).map(ye=>ye.cat.id);C.current.onHudUpdate({speedKmh:Math.round(Math.abs(Te.speed)*1.3),elapsedMs:Math.round(Te.elapsedMs),boostLeft:Number(Te.boostLeft.toFixed(1)),checkpointIndex:Te.checkpointIdx,totalCheckpoints:Os.length,nextLabel:Ie?Ie.label:"Finished!",nearbyLandmark:ge,score:Te.score,collectedCount:Te.collectedCount,foundCats:fe,x:Te.x,z:Te.z,heading:Te.heading})}}return Nt=requestAnimationFrame(dt),()=>{cancelAnimationFrame(Nt),y.current=null,window.removeEventListener("keydown",B),window.removeEventListener("keyup",ft),window.removeEventListener("resize",ut),w.dispose(),X.dispose(),J.dispose()}},[o,e,u,d]),g.jsx("div",{ref:E,className:"campus-run-viewport"})}function Ip(o){return`${(o/1e3).toFixed(1)}s`}function gR({player:o,avatars:e,soundEnabled:i,onExit:s}){const[l,u]=Me.useState("lobby"),[d,h]=Me.useState("bike"),[p,m]=Me.useState("treasure"),[x,v]=Me.useState("chase"),[_,E]=Me.useState("sunset"),[A,O]=Me.useState(!1),[b,y]=Me.useState(!1),[C,z]=Me.useState(0),[w,I]=Me.useState({speedKmh:0,elapsedMs:0,boostLeft:2,checkpointIndex:0,totalCheckpoints:Os.length,nextLabel:Os[0].label,nearbyLandmark:"#1 Admin Block",score:0,collectedCount:0,foundCats:[],x:-310,z:-220,heading:Math.PI/2}),[N,M]=Me.useState(null),[R,H]=Me.useState([]),[F,k]=Me.useState(0),[G,$]=Me.useState(null),[j,J]=Me.useState(null),[X,q]=Me.useState(null),[ie,Y]=Me.useState([]),le=Me.useRef({forward:!1,backward:!1,left:!1,right:!1,boost:!1}),_e=Me.useCallback(async()=>{try{const me=await UE("campus-loop");Y(me.entries)}catch{}},[]);Me.useEffect(()=>{_e()},[_e]),Me.useEffect(()=>{if(l!=="driving")return;function me(De){if(N)return;const et=De.key.toLowerCase();et==="p"||et==="escape"?b?y(!1):O(ht=>!ht):et==="m"?y(ht=>!ht):et==="r"&&z(ht=>ht+1)}return window.addEventListener("keydown",me),()=>window.removeEventListener("keydown",me)},[l,N,b]);function Ue(me){J(me),window.setTimeout(()=>{J(De=>De===me?null:De)},2200)}const ct=Me.useCallback(me=>{Li(i,"correct"),Ue(`${me.emoji} ${me.label} (+${me.points} XP)`)},[i]),P=Me.useCallback(me=>{Li(i,"miss"),Ue(`⚠️ ${me.label}! Slow down & act busy!`)},[i]),ee=Me.useCallback(me=>{Li(i,"correct"),$(null),M(me)},[i]),Ee=Me.useCallback((me,De)=>{Li(i,"tap"),Ue(`🚩 CP ${me}/${Os.length}: ${De}`)},[i]),Re=Me.useCallback(async(me,De,et)=>{Li(i,"finish"),q({title:"Campus Loop Complete!",elapsedMs:me,score:De,collectedCount:et,clearedExamCount:0}),u("finished");try{await OE({playerId:o.id,vehicleId:d,routeId:"campus-loop",elapsedMs:me,score:De,collectedCount:et}),await _e()}catch{}},[_e,o.id,i,d]);function Se(me){if(!N||G)return;const De=me===N.question.correctIndex,et=N.bonusPoints+(De?100:25),ht=F+et,tt=Array.from(new Set([...R,N.id]));k(ht),H(tt),$(De?`✓ Spot on! ${N.title} cleared (+${et} XP)!`:`Cleared ${N.title} (+${et} XP)!`),Li(i,De?"correct":"tap"),window.setTimeout(()=>{M(null),$(null),tt.length>=af.length&&(Li(i,"finish"),q({title:"All Exams Cleared! (CAT 1 + CAT 2 + CAT 3 Bonus)",elapsedMs:w.elapsedMs,score:w.score+ht,collectedCount:w.collectedCount,clearedExamCount:tt.length}),u("finished"))},900)}function He(me){Li(i,"tap"),m(me),O(!1),y(!1),M(null),H([]),k(0),q(null),z(De=>De+1),u("driving")}function K(me,De){le.current[me]=De}const ae=Os[w.checkpointIndex],Ne=A||b||!!N;function Ke(me){return g.jsxs("svg",{className:me?"full-campus-map":"run-minimap",viewBox:"-515 -390 1030 790","aria-label":"Marked Mepco Campus Map",children:[g.jsx("rect",{x:"-515",y:"-390",width:"1030",height:"790",rx:"22",fill:"#f8fafc"}),g.jsx("rect",{x:"410",y:"-330",width:"100",height:"660",fill:"#bbf7d0",rx:"10"}),me&&g.jsx("text",{x:"460",y:"-20",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Teak &"}),me&&g.jsx("text",{x:"460",y:"0",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Coconut Grove"}),wS.map((De,et)=>g.jsx("rect",{x:De.x-De.w/2,y:De.z-De.d/2,width:De.w,height:De.d,fill:"#cbd5e1"},et)),me&&g.jsx("text",{x:"0",y:"-216",fontSize:"14",fontWeight:"800",fill:"#334155",textAnchor:"middle",children:"COLLEGE MAIN LN"}),g.jsx("ellipse",{cx:"22",cy:"195",rx:"54",ry:"88",fill:"#86efac",stroke:"#fb923c",strokeWidth:"8"}),me&&g.jsx("text",{x:"22",y:"195",fontSize:"15",fontWeight:"800",fill:"#14532d",textAnchor:"middle",children:"Play Ground"}),nf.map(De=>g.jsxs("g",{children:[g.jsx("rect",{x:De.x-De.w/2,y:De.z-De.d/2,width:De.w,height:De.d,rx:"5",fill:De.id==="canteen"?"#fed7aa":"#e2e8f0",stroke:De.id==="canteen"?"#ea580c":"#64748b",strokeWidth:"2.5"}),me&&g.jsx("text",{x:De.x,y:De.z+4,fontSize:"11.5",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:De.shortName})]},De.id)),g.jsx("circle",{cx:"-116",cy:"-58",r:me?12:14,fill:"#f97316",stroke:"#ffffff",strokeWidth:"2.5"}),me&&g.jsx("text",{x:"-116",y:"-54",fontSize:"13",textAnchor:"middle",children:"🥤"}),Gp.map(De=>g.jsx("g",{children:g.jsx("polygon",{points:`${De.x},${De.z-12} ${De.x-12},${De.z+10} ${De.x+12},${De.z+10}`,fill:"#fef08a",stroke:"#dc2626",strokeWidth:"2.5"})},De.id)),p==="treasure"&&af.filter(De=>!R.includes(De.id)).map(De=>g.jsxs("g",{children:[g.jsx("circle",{cx:De.x,cy:De.z,r:me?18:22,fill:De.id==="cat3"?"#f59e0b":"#8b5cf6",stroke:"#ffffff",strokeWidth:"3"}),me&&g.jsx("text",{x:De.x,y:De.z+5,fontSize:"12",fontWeight:"800",fill:"#ffffff",textAnchor:"middle",children:De.id.toUpperCase()})]},De.id)),p==="timetrial"&&ae&&g.jsx("circle",{cx:ae.x,cy:ae.z,r:me?18:22,fill:"#84cc16",stroke:"#1a2e05",strokeWidth:"3.5"}),g.jsx("circle",{cx:w.x,cy:w.z,r:me?15:18,fill:"#ef4444",stroke:"#ffffff",strokeWidth:"4"}),me&&g.jsxs("g",{transform:"translate(330, 355)",children:[g.jsx("rect",{x:"-12",y:"-22",width:"124",height:"36",rx:"8",fill:"rgba(255,255,255,0.92)",stroke:"#cbd5e1",strokeWidth:"2"}),g.jsx("line",{x1:"0",y1:"0",x2:"100",y2:"0",stroke:"#0f172a",strokeWidth:"4"}),g.jsx("line",{x1:"0",y1:"-6",x2:"0",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),g.jsx("line",{x1:"100",y1:"-6",x2:"100",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),g.jsx("text",{x:"50",y:"-7",fontSize:"12",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:"100 m"})]})]})}if(l==="lobby")return g.jsxs("div",{style:{maxWidth:800,margin:"0 auto",display:"grid",gap:16},children:[g.jsxs("div",{className:"card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:s,children:[g.jsx(vx,{size:16})," Back to Hub"]}),g.jsx("span",{className:"tag-pill tag-pill-live",children:"● Full-Scale 3D Campus (36 Landmarks)"})]}),g.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(1.6rem, 4vw, 2.1rem)"},children:"🚗 Mepco Campus Run (3D)"}),g.jsxs("p",{style:{margin:"0 0 14px",color:"var(--text-muted)",fontSize:"0.94rem"},children:["Full-scale map with all 36 labeled buildings! Grab ",g.jsx("strong",{children:"Jigarthanda, Chicken Puffs, Munch & Dairy Milk tokens"})," near ",g.jsx("strong",{children:"#14 Canteen"}),", watch for ",g.jsx("strong",{children:"⚠️ Staff Ahead"})," danger boards, and hunt ",g.jsx("strong",{children:"CAT 1, CAT 2 & CAT 3 (Special Test Bonus)"})," to clear exams!"]}),g.jsxs("div",{className:"field",children:[g.jsx("span",{className:"field-label",children:"1. Pick Your Ride"}),g.jsx("div",{className:"ride-grid",children:hr.map(me=>g.jsxs("button",{type:"button",className:`ride-card ${d===me.id?"active":""}`,onClick:()=>h(me.id),children:[g.jsx("span",{style:{fontSize:"2rem"},children:me.emoji}),g.jsx("div",{style:{fontWeight:800},children:me.name}),g.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:me.tagline})]},me.id))})]}),g.jsxs("div",{className:"field",children:[g.jsx("span",{className:"field-label",children:"2. Campus Vibe & Lighting"}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[{id:"day",label:"☀️ Bright Day"},{id:"sunset",label:"🌅 Golden Sunset"},{id:"night",label:"🌙 Neon Night"}].map(me=>g.jsx("button",{type:"button",className:`btn btn-sm ${_===me.id?"btn-purple":"btn-secondary"}`,onClick:()=>E(me.id),children:me.label},me.id))})]}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>He("treasure"),children:[g.jsx(Ib,{size:18}),"CAT Treasure Hunt (Clear Exams!)"]}),g.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>He("timetrial"),children:[g.jsx(ES,{size:18}),"Time-Trial Loop (6 CPs)"]}),g.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>He("freeroam"),children:[g.jsx(wo,{size:18}),"Free Roam Campus"]})]})]}),g.jsxs("div",{className:"card",children:[g.jsxs("h2",{style:{margin:"0 0 10px",fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[g.jsx(No,{size:20,color:"#d97706"}),"Fastest Campus Loop Times"]}),ie.length===0?g.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No lap records yet — finish the Time-Trial Loop to set the first Campus Run record!"}):g.jsx("div",{className:"lb-list",children:ie.slice(0,8).map(me=>{const De=e.find(ht=>ht.id===me.avatarId),et=hr.find(ht=>ht.id===me.vehicleId);return g.jsxs("div",{className:`lb-row ${me.rank===1?"rank-1":""}`,children:[g.jsxs("div",{className:"lb-left",children:[g.jsxs("span",{className:"rank-badge",children:["#",me.rank]}),g.jsx("span",{style:{fontSize:"1.35rem"},children:(De==null?void 0:De.emoji)||"🦫"}),g.jsxs("div",{children:[g.jsx("div",{style:{fontWeight:800},children:me.nickname}),g.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[et==null?void 0:et.emoji," ",et==null?void 0:et.name," • ",me.collectedCount," canteen tokens"]})]})]}),g.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534"},children:Ip(me.elapsedMs)})]},me.recordId)})})]})]});if(l==="finished"&&X){const me=hr.find(et=>et.id===d),De=ie.find(et=>et.playerId===o.id);return g.jsxs("div",{className:"card",style:{maxWidth:580,margin:"0 auto"},children:[g.jsx("div",{className:"tag-pill tag-pill-live",style:{marginBottom:10},children:X.clearedExamCount>0?"🎓 Exams Cleared!":"🏁 Campus Loop Complete!"}),g.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.65rem"},children:[me==null?void 0:me.emoji," ",X.title]}),g.jsxs("p",{style:{color:"var(--text-muted)",marginTop:0},children:["Great run across Mepco, ",g.jsx("strong",{children:o.nickname}),"!"]}),g.jsxs("div",{className:"score-breakdown-grid",children:[g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Time"}),g.jsx("div",{className:"stat-val",style:{color:"#0d9488"},children:Ip(X.elapsedMs)})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Canteen Tokens"}),g.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:X.collectedCount})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Total XP"}),g.jsxs("div",{className:"stat-val",style:{color:"#8b5cf6"},children:["+",X.score]})]}),p==="timetrial"&&De&&g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Loop Rank"}),g.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["#",De.rank]})]})]}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>He(p),children:[g.jsx(Ro,{size:17})," Play Again"]}),g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>u("lobby"),children:"Change Mode / Ride"})]})]})}return g.jsxs("div",{className:"campus-run-stage",children:[g.jsx(mR,{vehicleId:d,mode:p,cameraStyle:x,lightingVibe:_,paused:Ne,resetSignal:C,touchInputRef:le,onHudUpdate:I,onPickup:ct,onDangerHit:P,onFindCatTreasure:ee,onCheckpoint:Ee,onFinishTimeTrial:(me,De,et)=>void Re(me,De,et)}),g.jsxs("div",{className:"run-hud-top",children:[g.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>u("lobby"),children:[g.jsx(vx,{size:15})," Exit"]}),g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>O(me=>!me),title:"Pause (P)","aria-label":A?"Resume":"Pause",children:A?g.jsx(wo,{size:16}):g.jsx(Yb,{size:16})}),g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>z(me=>me+1),title:"Reset (R)","aria-label":"Reset car",children:g.jsx(Ro,{size:16})}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>v(me=>me==="chase"?"isometric":"chase"),title:"Switch Camera",children:[g.jsx(vb,{size:15}),x==="chase"?"3D":"Top"]}),g.jsx("button",{type:"button",className:"btn btn-purple btn-sm",onClick:()=>E(me=>me==="day"?"sunset":me==="sunset"?"night":"day"),title:"Cycle Sky & Emissive Lighting",children:_==="day"?"☀️ Day":_==="sunset"?"🌅 Sunset":"🌙 Neon"}),g.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>y(!0),title:"Marked Campus Map (M)",children:[g.jsx(Vb,{size:15})," Map"]})]}),g.jsx("div",{className:"run-status-pill",children:p==="treasure"?g.jsxs(g.Fragment,{children:[g.jsx("strong",{children:"📝 Exams:"})," ",R.length,"/",af.length," Cleared •"," ",g.jsx("strong",{children:"📍"})," ",w.nearbyLandmark," • ",g.jsxs("strong",{children:["⭐ ",w.score+F," XP"]})]}):p==="timetrial"?g.jsxs(g.Fragment,{children:[g.jsxs("strong",{children:["🚩 CP ",Math.min(w.checkpointIndex+1,w.totalCheckpoints),"/",w.totalCheckpoints,":"]})," ",w.nextLabel," • ",g.jsx("strong",{children:Ip(w.elapsedMs)})]}):g.jsxs(g.Fragment,{children:[g.jsx("strong",{children:"📍"})," ",w.nearbyLandmark," • ",g.jsxs("strong",{children:["⭐ ",w.score," XP"]})]})}),g.jsx("button",{type:"button",onClick:()=>y(!0),style:{background:"none",border:"none",padding:0,cursor:"pointer"},title:"Open Full Marked Campus Map (M)",children:Ke(!1)})]}),j&&g.jsx("div",{className:"run-toast",children:j}),N&&g.jsx("div",{className:"run-pause-overlay",children:g.jsxs("div",{className:"card",style:{maxWidth:420,width:"100%"},children:[g.jsx("div",{className:"tag-pill tag-pill-fun",style:{marginBottom:8},children:N.id==="cat3"?"🌟 Special Test Bonus":"📝 CAT Treasure Found!"}),g.jsx("h2",{style:{margin:"0 0 6px"},children:N.title}),g.jsx("p",{style:{margin:"0 0 14px",fontWeight:700,fontSize:"0.96rem"},children:N.question.prompt}),G?g.jsx("div",{className:"success-box",children:G}):g.jsx("div",{style:{display:"grid",gap:8},children:N.question.options.map((me,De)=>g.jsx("button",{type:"button",className:"option-btn",onClick:()=>Se(De),children:g.jsx("span",{children:me})},me))})]})}),b&&g.jsx("div",{className:"run-pause-overlay",children:g.jsxs("div",{className:"card",style:{maxWidth:740,width:"100%",padding:16},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[g.jsx("h2",{style:{margin:0,fontSize:"1.2rem"},children:"🗺️ Marked Mepco Campus Map (1–36)"}),g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>y(!1),"aria-label":"Close map",children:g.jsx(ac,{size:18})})]}),Ke(!0),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:10,fontSize:"0.78rem",fontWeight:700},children:[g.jsx("span",{children:"🔴 Your Ride"}),g.jsx("span",{children:"🥤 Canteen Tokens (#14)"}),g.jsx("span",{children:"⚠️ Staff Ahead Boards"}),p==="treasure"&&g.jsx("span",{children:"🟣/🟡 CAT 1, CAT 2 & CAT 3 Bonus"})]})]})}),A&&!b&&!N&&g.jsx("div",{className:"run-pause-overlay",children:g.jsxs("div",{className:"card",style:{textAlign:"center",maxWidth:320},children:[g.jsx("h2",{style:{marginTop:0},children:"Game Paused"}),g.jsxs("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem"},children:["Near: ",w.nearbyLandmark]}),g.jsxs("div",{style:{display:"grid",gap:10},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>O(!1),children:[g.jsx(wo,{size:16})," Resume Driving"]}),g.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{z(me=>me+1),O(!1)},children:[g.jsx(Ro,{size:16})," Restart Run"]}),g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>u("lobby"),children:"Back to Lobby"})]})]})}),g.jsxs("div",{className:"run-controls-bar",children:[g.jsxs("div",{className:"touch-pad",children:[g.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Left",onPointerDown:()=>K("left",!0),onPointerUp:()=>K("left",!1),onPointerLeave:()=>K("left",!1),onPointerCancel:()=>K("left",!1),children:"◀"}),g.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Right",onPointerDown:()=>K("right",!0),onPointerUp:()=>K("right",!1),onPointerLeave:()=>K("right",!1),onPointerCancel:()=>K("right",!1),children:"▶"})]}),g.jsxs("div",{className:"run-speedo",children:[g.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"1.1rem",fontWeight:700},children:[w.speedKmh," km/h"]}),g.jsxs("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",fontWeight:700},children:["WASD / Arrows • Space Nitro (",w.boostLeft,"s) • M Map"]})]}),g.jsxs("div",{className:"touch-pad",children:[g.jsx("button",{type:"button",className:"touch-btn touch-boost","aria-label":"Nitro Boost",onPointerDown:()=>K("boost",!0),onPointerUp:()=>K("boost",!1),onPointerLeave:()=>K("boost",!1),onPointerCancel:()=>K("boost",!1),children:g.jsx(gE,{size:18})}),g.jsx("button",{type:"button",className:"touch-btn","aria-label":"Brake or Reverse",onPointerDown:()=>K("backward",!0),onPointerUp:()=>K("backward",!1),onPointerLeave:()=>K("backward",!1),onPointerCancel:()=>K("backward",!1),children:"▼"}),g.jsx("button",{type:"button",className:"touch-btn touch-gas","aria-label":"Accelerate",onPointerDown:()=>K("forward",!0),onPointerUp:()=>K("forward",!1),onPointerLeave:()=>K("forward",!1),onPointerCancel:()=>K("forward",!1),children:"▲"})]})]})]})}const xS=["Canteen & Store","Girls Hostel Vibes","Exam & CAT Survival","Fests (Fiesta / Legacy / Gyan Mitra)","Last Wednesday Feast"];function vR({defaultNickname:o,onClose:e}){const[i,s]=Me.useState("question"),[l,u]=Me.useState(xS[0]),[d,h]=Me.useState(""),[p,m]=Me.useState(""),[x,v]=Me.useState(""),[_,E]=Me.useState(""),[A,O]=Me.useState(""),[b,y]=Me.useState("Content / Tone Check"),[C,z]=Me.useState(""),[w,I]=Me.useState(!1),[N,M]=Me.useState(null),[R,H]=Me.useState(null);async function F(G){G.preventDefault(),H(null),M(null),I(!0);try{const $=[p,x,_,A].map(J=>J.trim()).filter(Boolean),j=await CS({category:l,prompt:d,options:$,suggestedByNickname:o});M(j.message),h(""),m(""),v(""),E(""),O("")}catch($){H($ instanceof Error?$.message:"Could not store brainrot question.")}finally{I(!1)}}async function k(G){G.preventDefault(),H(null),M(null),I(!0);try{const $=await TE({topic:b,message:C});M($.message),z("")}catch($){H($ instanceof Error?$.message:"Could not send note.")}finally{I(!1)}}return g.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"feedback-modal-title",children:g.jsxs("div",{className:"modal-card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[g.jsxs("h2",{id:"feedback-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[g.jsx(Bp,{size:22,color:"#0d9488"}),"Drop Your Brainrot Question"]}),g.jsx("button",{type:"button",className:"icon-btn",onClick:e,"aria-label":"Close feedback dialog",children:g.jsx(ac,{size:18})})]}),g.jsxs("div",{className:"tabs-row",style:{marginBottom:12},children:[g.jsx("button",{type:"button",className:`tab-btn ${i==="question"?"active":""}`,onClick:()=>{s("question"),H(null),M(null)},children:"Add Brainrot Q"}),g.jsx("button",{type:"button",className:`tab-btn ${i==="note"?"active":""}`,onClick:()=>{s("note"),H(null),M(null)},children:"General Feedback"})]}),N&&g.jsx("div",{className:"success-box",children:N}),R&&g.jsx("div",{className:"error-box",children:R}),i==="question"?g.jsxs("form",{onSubmit:F,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-q-cat",className:"field-label",children:"Category"}),g.jsx("select",{id:"fb-q-cat",className:"select",value:l,onChange:G=>u(G.target.value),children:xS.map(G=>g.jsx("option",{value:G,children:G},G))})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-q-prompt",className:"field-label",children:"Your Brainrot Question (10–260 chars)"}),g.jsx("textarea",{id:"fb-q-prompt",className:"textarea",rows:3,value:d,onChange:G=>h(G.target.value),placeholder:"Write a funny Mepco question...",maxLength:260,required:!0})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-a",className:"field-label",children:"Option A"}),g.jsx("input",{id:"fb-opt-a",className:"input",value:p,onChange:G=>m(G.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-b",className:"field-label",children:"Option B"}),g.jsx("input",{id:"fb-opt-b",className:"input",value:x,onChange:G=>v(G.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-c",className:"field-label",children:"Option C"}),g.jsx("input",{id:"fb-opt-c",className:"input",value:_,onChange:G=>E(G.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-opt-d",className:"field-label",children:"Option D"}),g.jsx("input",{id:"fb-opt-d",className:"input",value:A,onChange:G=>O(G.target.value),maxLength:100})]})]}),g.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"Close"}),g.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:w,children:[g.jsx(Fp,{size:16}),w?"Saving...":"Save Question"]})]})]}):g.jsxs("form",{onSubmit:k,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-topic",className:"field-label",children:"Topic"}),g.jsxs("select",{id:"fb-topic",className:"select",value:b,onChange:G=>y(G.target.value),children:[g.jsx("option",{value:"Content / Tone Check",children:"Content / Tone Check"}),g.jsx("option",{value:"Factual Correction",children:"Factual Correction"}),g.jsx("option",{value:"Nickname Report",children:"Nickname Report"}),g.jsx("option",{value:"Bug / Mobile Layout",children:"Bug / Mobile Layout"})]})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"fb-msg",className:"field-label",children:"Details (5–400 chars)"}),g.jsx("textarea",{id:"fb-msg",className:"textarea",rows:4,value:C,onChange:G=>z(G.target.value),placeholder:"Tell us what needs updating...",maxLength:400,required:!0})]}),g.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"Close"}),g.jsxs("button",{type:"submit",className:"btn btn-orange",disabled:w,children:[g.jsx(Fp,{size:16}),w?"Sending...":"Send Note"]})]})]})]})})}function _R({packs:o,avatars:e,currentPlayerId:i}){const[s,l]=Me.useState("weekly"),[u,d]=Me.useState("all"),[h,p]=Me.useState([]),[m,x]=Me.useState(""),[v,_]=Me.useState(!0),[E,A]=Me.useState(null),[O,b]=Me.useState(null),y=o.filter(H=>H.scored),C=Me.useCallback(async()=>{_(!0),b(null);try{const H=await Hp(s,u);p(H.entries),x(H.resetLabel)}catch(H){b(H instanceof Error?H.message:"Could not load leaderboard.")}finally{_(!1)}},[s,u]);Me.useEffect(()=>{C()},[C]);async function z(H){A(null);try{const F=await EE(H.playerId,`Reported from leaderboard (${H.nickname})`);A(F.message),await C()}catch(F){b(F instanceof Error?F.message:"Could not submit report.")}}const w=h[0],I=h[1],N=h[2],M=h.slice(3),R=(H,F)=>{if(!H)return g.jsx("div",{});const k=e.find(G=>G.id===H.avatarId);return g.jsxs("div",{className:`podium-col p${F}`,children:[g.jsx("div",{className:"podium-avatar",children:(k==null?void 0:k.emoji)||"🦊"}),g.jsx("div",{className:"podium-name",children:H.nickname}),g.jsxs("div",{className:"podium-xp",children:[H.score," XP"]}),g.jsx("div",{className:`podium-block b${F}`,children:F})]})};return g.jsxs("div",{className:"card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[g.jsxs("div",{className:"lb-header-ribbon",style:{marginBottom:0},children:[g.jsx("span",{children:"👑"}),g.jsx("span",{children:"Leaderboard"}),g.jsx("span",{children:"🏆"})]}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void C(),disabled:v,children:[g.jsx(Kb,{size:15}),"Refresh"]})]}),g.jsx("p",{style:{margin:"10px 0 14px",color:"var(--text-muted)",fontSize:"0.88rem"},children:m||"Server-verified scored modes only — Vibe Check is unranked."}),g.jsx("div",{className:"tabs-row",children:["daily","weekly","all-time"].map(H=>g.jsx("button",{type:"button",className:`tab-btn ${s===H?"active":""}`,onClick:()=>l(H),children:H==="daily"?"Daily":H==="weekly"?"Weekly":"All-Time"},H))}),g.jsxs("div",{className:"field",style:{maxWidth:320},children:[g.jsx("label",{htmlFor:"lb-pack-filter",className:"field-label",children:"Quiz Pack"}),g.jsxs("select",{id:"lb-pack-filter",className:"select",value:u,onChange:H=>d(H.target.value),children:[g.jsx("option",{value:"all",children:"All Scored Packs"}),y.map(H=>g.jsx("option",{value:H.id,children:H.title},H.id))]})]}),E&&g.jsx("div",{className:"success-box",children:E}),O&&g.jsx("div",{className:"error-box",children:O}),v?g.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading rankings..."}):h.length===0?g.jsx("div",{style:{padding:24,borderRadius:16,border:"2px dashed var(--border-strong)",textAlign:"center",color:"var(--text-muted)"},children:"No verified scores yet in this window. Play Mepco Lore or 60-Second Brainrot to take #1!"}):g.jsxs(g.Fragment,{children:[g.jsxs("div",{className:"podium-stage",children:[R(I,2),R(w,1),R(N,3)]}),g.jsx("div",{className:"lb-list",children:(M.length>0?M:h).map(H=>{const F=e.find(G=>G.id===H.avatarId),k=i&&H.playerId===i;return g.jsxs("div",{className:`lb-row ${H.rank===1?"rank-1":""}`,children:[g.jsxs("div",{className:"lb-left",children:[g.jsxs("span",{className:"rank-badge",children:["#",H.rank]}),g.jsx("span",{style:{fontSize:"1.45rem"},children:(F==null?void 0:F.emoji)||"🦫"}),g.jsxs("div",{style:{minWidth:0},children:[g.jsxs("div",{style:{fontWeight:800,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[H.nickname," ",k?g.jsx("span",{style:{color:"var(--teal)"},children:"(You)"}):null]}),g.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:H.packTitle})]})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexShrink:0},children:[g.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[H.score," XP"]}),g.jsx("button",{type:"button",className:"icon-btn",title:"Report inappropriate nickname","aria-label":`Report nickname ${H.nickname}`,onClick:()=>void z(H),children:g.jsx(ES,{size:14})})]})]},H.entryId)})})]})]})}const tf=["Campus Trails ’27 presents...","A locked shutter. A missing weekend note. A midnight corridor rumour.","Every break hides a campus mystery only true Mepco minds can decode.","Welcome to CT Brainrot Arcade — Mepco life in mini-games."];function xR({onEnter:o}){const[e,i]=Me.useState(1);Me.useEffect(()=>{const l=[];for(let u=2;u<=tf.length;u+=1){const d=window.setTimeout(()=>{i(u)},(u-1)*900);l.push(d)}return()=>l.forEach(u=>window.clearTimeout(u))},[]);const s=e>=tf.length;return g.jsx("div",{className:"opening-screen",children:g.jsxs("div",{className:"opening-inner",children:[g.jsx("div",{className:"opening-lines",children:tf.slice(0,e).map((l,u)=>g.jsx("p",{className:`opening-line ${u===tf.length-1?"opening-line-hero":""}`,children:l},l))}),g.jsx("div",{className:"opening-actions",children:g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:o,children:[s?"Enter Arcade":"Skip & Enter",g.jsx(hb,{size:18})]})})]})})}function SR({avatars:o,player:e,required:i=!1,onSave:s,onClose:l}){const[u,d]=Me.useState((e==null?void 0:e.nickname)||""),[h,p]=Me.useState((e==null?void 0:e.avatarId)||""),[m,x]=Me.useState(e?e.publicDisplayOptIn:!0),[v,_]=Me.useState(!1),[E,A]=Me.useState(null),O=u.trim().length>=2&&!!h&&!v;async function b(y){if(y.preventDefault(),!h){A("Pick your funny character avatar first!");return}A(null),_(!0);try{const C=await SE({id:e==null?void 0:e.id,playerToken:e==null?void 0:e.playerToken,nickname:u,avatarId:h,publicDisplayOptIn:m});s(C.player,C.completedPackIds||[]),l()}catch(C){A(C instanceof Error?C.message:"Could not save player profile.")}finally{_(!1)}}return g.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:g.jsxs("div",{className:"modal-card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[g.jsx("h2",{id:"profile-modal-title",style:{margin:0},children:i?"Pick Name & Character":"Edit Player Pass"}),!i&&g.jsx("button",{type:"button",className:"icon-btn",onClick:l,"aria-label":"Close profile dialog",children:g.jsx(ac,{size:18})})]}),g.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",marginTop:0},children:"Both a nickname and a funny character avatar are required to start playing. No roll number or email needed!"}),E&&g.jsx("div",{className:"error-box",children:E}),g.jsxs("form",{onSubmit:b,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"guest-nickname",className:"field-label",children:"1. Your Nickname *"}),g.jsx("input",{id:"guest-nickname",className:"input",value:u,onChange:y=>d(y.target.value),placeholder:"e.g. CapybaraKing, LastBenchPro",maxLength:20,required:!0,autoFocus:!0})]}),g.jsxs("div",{className:"field",children:[g.jsx("span",{className:"field-label",children:"2. Pick Your Funny Avatar *"}),g.jsx("div",{className:"avatar-grid",children:o.map(y=>g.jsxs("button",{type:"button",className:`avatar-choice ${h===y.id?"active":""}`,onClick:()=>p(y.id),children:[g.jsx("span",{style:{fontSize:"1.65rem"},children:y.emoji}),g.jsx("span",{children:y.label})]},y.id))})]}),g.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:12,background:"#f0fdfa",border:"2px solid #99f6e4",marginBottom:16,cursor:"pointer",fontSize:"0.86rem"},children:[g.jsx("input",{type:"checkbox",checked:m,onChange:y=>x(y.target.checked),style:{marginTop:3}}),g.jsxs("span",{children:[g.jsx("strong",{children:"Show my nickname on the scored leaderboard"}),g.jsx("br",{}),g.jsx("span",{style:{color:"var(--text-muted)"},children:"Unranked Vibe Check scores never show on the leaderboard."})]})]}),g.jsxs("div",{style:{display:"flex",gap:10,justifyContent:"flex-end"},children:[!i&&g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:l,children:"Cancel"}),g.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:!O,children:[g.jsx(iE,{size:18}),v?"Saving...":i?"Lock In & Play!":"Save Character"]})]})]})]})})}const yR=Array.from({length:10});function MR({attemptId:o,attemptToken:e,pack:i,soundEnabled:s,onComplete:l,onExit:u}){const[d,h]=Me.useState(0),[p,m]=Me.useState([]),[x,v]=Me.useState(null),[_,E]=Me.useState(0),[A,O]=Me.useState(0),[b,y]=Me.useState(0),[C,z]=Me.useState(!1),[w,I]=Me.useState(!1),[N,M]=Me.useState(null),[R,H]=Me.useState(i.durationSeconds??0),F=Me.useRef(!1),k=Me.useRef(p);k.current=p;const G=i.questions[d],$=d>=i.questions.length-1,j=Math.round((d+(x?1:0))/i.questions.length*100),J=Me.useCallback(async()=>{if(!F.current){F.current=!0,I(!0),M(null);try{const ie=await bE(o,{attemptToken:e,submittedAnswers:k.current});Li(s,"finish"),l(ie.result,ie.completedPackIds||[])}catch(ie){F.current=!1,I(!1),M(ie instanceof Error?ie.message:"Could not finish quiz round.")}}},[o,e,l,s]);Me.useEffect(()=>{if(!i.timed||!i.durationSeconds)return;const ie=window.setInterval(()=>{H(Y=>Y<=1?(window.clearInterval(ie),J(),0):Y-1)},1e3);return()=>window.clearInterval(ie)},[i.timed,i.durationSeconds,J]);const X=Me.useCallback(async ie=>{if(!(!G||x||C||w)){z(!0),M(null);try{const Y=await ME(o,{attemptToken:e,questionId:G.id,optionId:ie});if(m(le=>[...le,{questionId:G.id,optionId:ie}]),v(Y),i.scored){if(Y.isCorrect){const le=100+(Y.speedBonus||0);E(_e=>_e+le),O(le),y(_e=>_e+1)}Li(s,Y.isCorrect?"correct":"miss")}else Li(s,"tap")}catch(Y){M(Y instanceof Error?Y.message:"Could not record answer.")}finally{z(!1)}}},[o,e,x,w,i.scored,G,s,C]),q=Me.useCallback(()=>{!x||w||($?J():(h(ie=>ie+1),v(null)))},[x,J,w,$]);return Me.useEffect(()=>{function ie(Y){if(!G)return;const le=Y.key.toLowerCase();if(x)le==="enter"&&(Y.preventDefault(),q());else{const _e={1:0,2:1,3:2,4:3,a:0,b:1,c:2,d:3};if(le in _e){const Ue=G.options[_e[le]];Ue&&(Y.preventDefault(),X(Ue.id))}}}return window.addEventListener("keydown",ie),()=>window.removeEventListener("keydown",ie)},[x,q,X,G]),G?g.jsxs("div",{className:"quiz-shell",children:[g.jsxs("div",{className:"quiz-top-hud",children:[g.jsx("button",{type:"button",className:"icon-btn",onClick:u,"aria-label":"Exit quiz",children:g.jsx(ac,{size:18})}),g.jsx("div",{className:"progress-track",role:"progressbar","aria-valuenow":j,"aria-valuemin":0,"aria-valuemax":100,children:g.jsx("div",{className:"progress-fill",style:{width:`${j}%`}})}),i.scored&&g.jsxs("span",{className:"live-score-pill",children:["⭐ ",_,b>0&&A>0&&g.jsxs("span",{className:"score-pop",children:["+",A,"!"]},b)]}),i.timed&&g.jsxs("span",{className:`timer-pill ${R<=10?"urgent":""}`,"aria-live":"polite",children:[g.jsx(Rb,{size:15}),R,"s"]})]}),g.jsxs("div",{className:"level-banner",children:[g.jsxs("div",{children:[g.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534",marginBottom:4},children:i.scored?"Scored • Speed Bonus On":"Chill Vibe Check"}),g.jsx("div",{className:"font-display",style:{fontSize:"1.2rem",fontWeight:700},children:i.title})]}),g.jsx("div",{className:"level-badge-tile",style:{background:`${i.accent}22`},children:i.icon})]}),N&&g.jsx("div",{className:"error-box",children:N}),g.jsxs("div",{className:"notebook-card",children:[g.jsx("div",{className:"binder-holes","aria-hidden":"true",children:yR.map((ie,Y)=>g.jsx("span",{className:"binder-dot"},Y))}),g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[g.jsxs("span",{style:{fontSize:"0.78rem",fontWeight:800,color:"var(--purple)",letterSpacing:"0.05em",textTransform:"uppercase"},children:["QUESTION ",String(d+1).padStart(2,"0")," OF ",String(i.questions.length).padStart(2,"0")]}),g.jsx("span",{className:"tag-pill",children:G.tag})]}),g.jsx("h2",{style:{margin:"0 0 6px",fontSize:"clamp(1.22rem, 3.2vw, 1.5rem)",lineHeight:1.3},children:G.prompt}),g.jsx("div",{className:"option-list",children:G.options.map(ie=>{const Y=(x==null?void 0:x.selectedOptionId)===ie.id,le=!!(x&&i.scored&&x.correctOptionId===ie.id),_e=!!(x&&i.scored&&Y&&x.isCorrect===!1);let Ue="option-btn";return le?Ue+=" correct":_e?Ue+=" incorrect":Y&&(Ue+=" selected"),g.jsxs("button",{type:"button",className:Ue,disabled:!!x||C||w,onClick:()=>X(ie.id),children:[g.jsx("span",{children:ie.label}),le&&g.jsx(Tb,{size:20,color:"#059669"}),_e&&g.jsx(Cb,{size:20,color:"#dc2626"})]},ie.id)})}),x&&g.jsxs("div",{className:`feedback-banner ${i.scored?x.isCorrect?"is-correct":"is-miss":""}`,"aria-live":"polite",children:[g.jsx(AS,{size:18,style:{flexShrink:0}}),g.jsxs("span",{children:[x.feedback,i.scored&&x.isCorrect&&g.jsxs("strong",{children:[" ","(+100",x.speedBonus?` +${x.speedBonus} speed ⚡`:"",")"]})]})]})]},G.id),x&&g.jsx("div",{style:{marginTop:14},children:g.jsx("button",{type:"button",className:"btn btn-lime",style:{width:"100%",minHeight:52,fontSize:"1.05rem"},onClick:q,disabled:w,children:w?"Finishing...":$?"See Result":"Continue"})})]}):null}function dr(o,e,i,s,l,u){o.beginPath(),o.moveTo(e+u,i),o.arcTo(e+s,i,e+s,i+l,u),o.arcTo(e+s,i+l,e,i+l,u),o.arcTo(e,i+l,e,i,u),o.arcTo(e,i,e+s,i,u),o.closePath()}function bR(o,e,i,s,l,u){const d=e.split(" ");let h="",p=s;for(const m of d){const x=h?`${h} ${m}`:m;o.measureText(x).width>l&&h?(o.fillText(h,i,p),h=m,p+=u):h=x}h&&o.fillText(h,i,p)}function ER(o,e,i){const s=document.createElement("canvas");s.width=960,s.height=540;const l=s.getContext("2d");if(!l)return"";l.fillStyle="#f3f6fc",l.fillRect(0,0,960,540),l.fillStyle="#cbd5e1",dr(l,32,38,896,474,28),l.fill(),l.fillStyle="#ffffff",dr(l,32,30,896,474,28),l.fill(),l.strokeStyle="#cbd5e1",l.lineWidth=3,dr(l,32,30,896,474,28),l.stroke(),l.fillStyle="#1e293b";for(let u=0;u<12;u+=1)l.beginPath(),l.arc(82+u*72,62,6,0,Math.PI*2),l.fill();return l.fillStyle="#fef3c7",dr(l,64,92,390,38,12),l.fill(),l.fillStyle="#92400e",l.font="800 17px sans-serif",l.fillText("CAMPUS TRAILS '27 • CT BRAINROT ARCADE",82,117),l.fillStyle="#0d9488",l.font="700 22px sans-serif",l.fillText(`CATastrophe • ${o.packTitle}`,64,162),l.font="700 54px sans-serif",l.fillText(o.archetype.badge,64,232),l.fillStyle="#0f172a",l.font="800 38px sans-serif",l.fillText(o.archetype.title,140,226),l.fillStyle="#475569",l.font="600 22px sans-serif",bR(l,o.archetype.description,64,280,550,30),l.fillStyle="#f8fafc",dr(l,646,152,248,210,22),l.fill(),l.strokeStyle=o.archetype.accent||"#f97316",l.lineWidth=3,dr(l,646,152,248,210,22),l.stroke(),o.scored&&o.scoreBreakdown?(l.fillStyle="#64748b",l.font="800 16px sans-serif",l.fillText("VERIFIED SCORE",678,194),l.fillStyle="#d97706",l.font="800 54px sans-serif",l.fillText(String(o.scoreBreakdown.totalScore),678,258),l.fillStyle="#0d9488",l.font="700 20px sans-serif",l.fillText(`${o.correctCount??0}/${o.totalQuestions} spot-on`,678,302),o.leaderboardRank&&(l.fillStyle="#ea580c",l.font="800 18px sans-serif",l.fillText(`Rank #${o.leaderboardRank}`,678,336))):(l.fillStyle="#7c3aed",l.font="800 16px sans-serif",l.fillText("CHILL VIBE CHECK",678,198),l.fillStyle="#0f172a",l.font="800 32px sans-serif",l.fillText("100% Pure",678,256),l.fillText("Campus Aura",678,296),l.fillStyle="#64748b",l.font="600 16px sans-serif",l.fillText("Unranked warmup mode",678,336)),l.fillStyle="#f1f5f9",dr(l,64,404,830,68,16),l.fill(),l.font="600 30px sans-serif",l.fillText((e==null?void 0:e.emoji)||"🦫",86,448),l.fillStyle="#0f172a",l.font="800 24px sans-serif",l.fillText(i,138,446),l.fillStyle="#64748b",l.font="600 17px sans-serif",l.fillText("Unofficial Student Arcade • Scan & Play CATastrophe",440,445),s.toDataURL("image/png")}function TR({result:o,avatars:e,onReplay:i,onGoArena:s,onGoLeaderboard:l}){var A,O;const[u,d]=Me.useState(!1),[h,p]=Me.useState(!1),m=e.find(b=>{var y;return b.id===((y=o.player)==null?void 0:y.avatarId)})||e[0],x=(A=o.player)!=null&&A.publicDisplayOptIn?o.player.nickname:"Guest Explorer",v=o.scored&&o.scoreBreakdown?`${o.archetype.badge} I got "${o.archetype.title}" on CATastrophe (${o.packTitle}) with ${o.scoreBreakdown.totalScore} XP! Played as ${x} on CT Brainrot Arcade.`:`${o.archetype.badge} My Mepco Vibe Check is "${o.archetype.title}" on CATastrophe! Played as ${x} on CT Brainrot Arcade.`;async function _(){try{await navigator.clipboard.writeText(v),d(!0),window.setTimeout(()=>d(!1),2200)}catch{}}function E(){const b=ER(o,m,x);if(!b)return;const y=document.createElement("a");y.href=b,y.download=`ct-brainrot-${o.packId}.png`,y.click()}return g.jsx("div",{className:"quiz-shell",children:g.jsxs("div",{className:"card",children:[g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:10},children:[g.jsxs("span",{className:"tag-pill",style:{background:"#f0fdfa",borderColor:"#5eead4",color:"#0f766e"},children:[g.jsx(mb,{size:14})," Round Complete"]}),g.jsx("span",{className:o.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:o.scored?"Verified Server Score":"Unranked Warmup"}),o.leaderboardRank&&g.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[g.jsx(No,{size:14})," Rank #",o.leaderboardRank]})]}),g.jsxs("div",{className:"share-card-preview",children:[g.jsx("div",{style:{fontSize:"0.75rem",fontWeight:800,color:"var(--teal)",letterSpacing:"0.05em"},children:"CAMPUS TRAILS '27 • RESULT CARD"}),g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:12,flexWrap:"wrap"},children:[g.jsx("div",{style:{width:66,height:66,borderRadius:18,background:"#ffffff",border:`3px solid ${o.archetype.accent}`,display:"grid",placeItems:"center",fontSize:"2.1rem"},children:o.archetype.badge}),g.jsxs("div",{style:{flex:1,minWidth:200},children:[g.jsx("div",{style:{fontSize:"0.84rem",color:"var(--text-muted)",fontWeight:700},children:o.packTitle}),g.jsx("h2",{style:{margin:"2px 0 4px",fontSize:"clamp(1.4rem, 4vw, 1.9rem)"},children:o.archetype.title}),g.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:o.archetype.description})]})]}),o.scored&&o.scoreBreakdown?g.jsxs("div",{className:"score-breakdown-grid",children:[g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Total XP"}),g.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:o.scoreBreakdown.totalScore})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsxs("div",{className:"stat-label",children:["Correct (",o.correctCount,"/",o.totalQuestions,")"]}),g.jsxs("div",{className:"stat-val",style:{color:"var(--teal)"},children:["+",o.scoreBreakdown.answerPoints]})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Completion"}),g.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["+",o.scoreBreakdown.completionPoints]})]}),g.jsxs("div",{className:"stat-tile",children:[g.jsx("div",{className:"stat-label",children:"Speed Bonus"}),g.jsxs("div",{className:"stat-val",style:{color:"var(--orange)"},children:["+",o.scoreBreakdown.speedBonus]})]})]}):g.jsxs("div",{style:{marginTop:14,padding:"11px 13px",borderRadius:12,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#581c87",fontSize:"0.88rem",fontWeight:600},children:[g.jsx("strong",{children:"Just for laughs:"})," Vibe Check keeps things chill and unranked — try Mepco Lore or 60s Brainrot for leaderboard XP!"]}),g.jsxs("div",{style:{marginTop:14,paddingTop:12,borderTop:"2px dashed #cbd5e1",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,fontSize:"0.88rem"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:800},children:[g.jsx("span",{style:{fontSize:"1.3rem"},children:(m==null?void 0:m.emoji)||"🦫"}),g.jsx("span",{children:x})]}),g.jsx("span",{style:{color:"var(--text-muted)",fontSize:"0.8rem",fontWeight:600},children:(O=o.player)!=null&&O.publicDisplayOptIn?"Shown on leaderboard (opt-in)":"Privacy mode: hidden"})]})]}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginBottom:14},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:E,children:[g.jsx(Ub,{size:18}),"Download Card"]}),g.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:_,children:[u?g.jsx(bS,{size:18}):g.jsx(Db,{size:18}),u?"Copied!":"Copy Text"]}),g.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>i(o.packId),children:[g.jsx(Ro,{size:18}),"Play Again"]}),o.scored&&g.jsxs("button",{type:"button",className:"btn btn-purple",onClick:l,children:[g.jsx(No,{size:18}),"Leaderboard"]}),g.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"All Packs"})]}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>p(b=>!b),children:[h?g.jsx(bb,{size:16}):g.jsx(yb,{size:16}),h?"Hide Breakdown":`Review ${o.questionReviews.length} Questions`]}),h&&g.jsx("div",{style:{display:"grid",gap:8,marginTop:12},children:o.questionReviews.map((b,y)=>g.jsxs("div",{style:{padding:"10px 13px",borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.9rem"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:3},children:[g.jsxs("strong",{children:["Question #",y+1]}),o.scored&&g.jsx("span",{style:{fontWeight:800,color:b.isCorrect?"#16a34a":"#dc2626"},children:b.isCorrect?`✓ Spot on (+100${b.speedBonus?` +${b.speedBonus}⚡`:""})`:"✗ Missed (0)"})]}),g.jsx("div",{style:{color:"var(--text-muted)",fontWeight:600},children:b.feedback})]},b.questionId))})]})})}const SS=["Canteen & Store Chronicles","Operation: Weekend Escape","Office Quest — Forms & OD","Fest & Event Mode","Hostel Chronicles","CAT & Study-Holiday Survival","Last Wednesday Feast"];function AR({defaultNickname:o}){const[e,i]=Me.useState(SS[0]),[s,l]=Me.useState(""),[u,d]=Me.useState(""),[h,p]=Me.useState(""),[m,x]=Me.useState(""),[v,_]=Me.useState(""),[E,A]=Me.useState(o||""),[O,b]=Me.useState(!1),[y,C]=Me.useState(null),[z,w]=Me.useState(null);async function I(N){N.preventDefault(),w(null),C(null),b(!0);try{const M=[u,h,m,v].map(H=>H.trim()).filter(Boolean),R=await CS({category:e,prompt:s,options:M,suggestedByNickname:E.trim()||void 0});C(R.message),l(""),d(""),p(""),x(""),_("")}catch(M){w(M instanceof Error?M.message:"Could not submit question idea.")}finally{b(!1)}}return g.jsxs("div",{className:"card",style:{maxWidth:700,margin:"0 auto"},children:[g.jsx("h2",{style:{marginTop:0},children:"Suggest a Campus Question"}),g.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",borderRadius:14,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#4c1d95",marginBottom:16,fontSize:"0.88rem"},children:[g.jsx(TS,{size:18,style:{marginTop:2,flexShrink:0,color:"#7c3aed"}}),g.jsxs("div",{children:[g.jsx("strong",{children:"Moderated Queue:"})," Submissions stay private until reviewed by Campus Trails student editors. Keep jokes focused on shared situations — never name real staff or students, and never include roll numbers or private details."]})]}),y&&g.jsx("div",{className:"success-box",children:y}),z&&g.jsx("div",{className:"error-box",children:z}),g.jsxs("form",{onSubmit:I,children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-cat",className:"field-label",children:"Campus World / Category"}),g.jsx("select",{id:"sub-cat",className:"select",value:e,onChange:N=>i(N.target.value),children:SS.map(N=>g.jsx("option",{value:N,children:N},N))})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-prompt",className:"field-label",children:"Question Prompt (10–260 chars)"}),g.jsx("textarea",{id:"sub-prompt",className:"textarea",rows:3,value:s,onChange:N=>l(N.target.value),placeholder:"e.g. You spot the last ₹15 bun cake in the store rack. What is your move?",maxLength:260,required:!0})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:10},children:[g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-a",className:"field-label",children:"Option A (optional)"}),g.jsx("input",{id:"sub-a",className:"input",value:u,onChange:N=>d(N.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-b",className:"field-label",children:"Option B (optional)"}),g.jsx("input",{id:"sub-b",className:"input",value:h,onChange:N=>p(N.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-c",className:"field-label",children:"Option C (optional)"}),g.jsx("input",{id:"sub-c",className:"input",value:m,onChange:N=>x(N.target.value),maxLength:100})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-d",className:"field-label",children:"Option D (optional)"}),g.jsx("input",{id:"sub-d",className:"input",value:v,onChange:N=>_(N.target.value),maxLength:100})]})]}),g.jsxs("div",{className:"field",children:[g.jsx("label",{htmlFor:"sub-nick",className:"field-label",children:"Credit Nickname (optional, never required)"}),g.jsx("input",{id:"sub-nick",className:"input",value:E,onChange:N=>A(N.target.value),placeholder:"Anonymous Student",maxLength:20})]}),g.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:O,children:[g.jsx(Fp,{size:18}),O?"Submitting...":"Send to Review Queue"]})]})]})}const yS="ct_brainrot_guest_player_v2";function CR(){const[o,e]=Me.useState(!0),[i,s]=Me.useState("hub"),[l,u]=Me.useState([]),[d,h]=Me.useState([]),[p,m]=Me.useState(""),[x,v]=Me.useState([]),[_,E]=Me.useState(()=>{try{const K=localStorage.getItem(yS);if(!K)return null;const ae=JSON.parse(K);return ae!=null&&ae.nickname&&(ae!=null&&ae.avatarId)?ae:null}catch{return null}}),[A,O]=Me.useState(!1),[b,y]=Me.useState(!1),[C,z]=Me.useState(!1),[w,I]=Me.useState(null),[N,M]=Me.useState(!1),[R,H]=Me.useState(!1),[F,k]=Me.useState(!1),[G,$]=Me.useState(null),[j,J]=Me.useState(null),[X,q]=Me.useState(null),[ie,Y]=Me.useState(null),le=Me.useCallback(async()=>{try{const K=await Hp("weekly","all");v(K.entries.slice(0,3))}catch{}},[]),_e=Me.useCallback(async()=>{try{const K=await Sx();u(K.packs)}catch{}},[]);Me.useEffect(()=>{async function K(){try{const[ae,Ne,Ke]=await Promise.all([xE(),Sx(),Hp("weekly","all")]);h(ae.avatars),m(ae.disclaimer),u(Ne.packs),v(Ke.entries.slice(0,3))}catch(ae){Y(ae instanceof Error?ae.message:"Failed to load arcade data.")}}K()},[]);const Ue=!!(_!=null&&_.id&&_.nickname&&d.length>0&&d.some(K=>K.id===_.avatarId));function ct(K){E(K);try{localStorage.setItem(yS,JSON.stringify(K))}catch{}if(w){const ae=w;I(null),P(ae,K.id)}else N&&(M(!1),s("campusrun"),window.scrollTo({top:0,behavior:"smooth"}))}async function P(K,ae){Y(null),q(K);try{Li(A,"tap");const Ne=await yE({playerId:ae,packId:K});$({attemptId:Ne.attemptId,attemptToken:Ne.attemptToken,pack:Ne.pack}),J(null),s("play"),window.scrollTo({top:0,behavior:"smooth"})}catch(Ne){Y(Ne instanceof Error?Ne.message:"Could not launch quiz pack.")}finally{q(null)}}function ee(K){if(!Ue||!_){I(K),M(!1),z(!0),y(!0);return}P(K,_.id)}function Ee(){if(!Ue||!_){M(!0),I(null),z(!0),y(!0);return}Se("campusrun")}async function Re(K){J(K),$(null),s("result"),window.scrollTo({top:0,behavior:"smooth"}),await le()}function Se(K){Li(A,"tap"),Y(null),s(K),window.scrollTo({top:0,behavior:"smooth"})}const He=d.find(K=>K.id===(_==null?void 0:_.avatarId));return o?g.jsx(xR,{onEnter:()=>{e(!1),window.scrollTo({top:0})}}):g.jsxs("div",{className:"app-shell",children:[g.jsx("header",{className:"topbar",children:g.jsxs("div",{className:"container topbar-inner",children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[g.jsx("button",{type:"button",className:"brand-logo",onClick:()=>k(!0),"aria-label":"Arcade Icon",style:{cursor:"pointer"},children:"🕹️"}),g.jsx("button",{type:"button",className:"brand-btn",onClick:()=>Se("hub"),children:g.jsxs("span",{children:[g.jsx("div",{className:"brand-title",children:"CT Brainrot Arcade"}),g.jsx("div",{className:"brand-sub",children:"Campus Trails '27"})]})})]}),g.jsxs("nav",{className:"nav-links","aria-label":"Primary Navigation",children:[g.jsxs("button",{type:"button",className:`nav-pill ${i==="hub"?"active":""}`,onClick:()=>Se("hub"),children:[g.jsx(xx,{size:15})," Home"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>Se("arena"),children:[g.jsx(_x,{size:15})," Quizzes"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="campusrun"?"active":""}`,onClick:Ee,children:[g.jsx(ip,{size:15})," Campus Run"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="leaderboard"?"active":""}`,onClick:()=>Se("leaderboard"),children:[g.jsx(No,{size:15})," Ranks"]}),g.jsxs("button",{type:"button",className:`nav-pill ${i==="submit"?"active":""}`,onClick:()=>Se("submit"),children:[g.jsx(Bp,{size:15})," Suggest"]})]}),g.jsxs("div",{className:"topbar-actions",children:[g.jsx("button",{type:"button",className:"icon-btn",onClick:()=>O(K=>!K),"aria-label":A?"Mute arcade sounds":"Enable arcade sounds",title:A?"Sound On":"Sound Muted",children:A?g.jsx(fE,{size:17,color:"#0d9488"}):g.jsx(hE,{size:17})}),g.jsxs("button",{type:"button",className:"profile-chip",onClick:()=>{z(!1),I(null),y(!0)},title:"Set name & character avatar",children:[g.jsx("span",{children:(He==null?void 0:He.emoji)||"🎭"}),g.jsx("span",{className:"profile-chip-name",children:Ue?_==null?void 0:_.nickname:"Pick Avatar"})]})]})]})}),g.jsx("main",{className:"main-content",children:g.jsxs("div",{className:"container",children:[ie&&g.jsx("div",{className:"error-box",children:ie}),i==="hub"&&g.jsxs(g.Fragment,{children:[g.jsxs("section",{className:"hero-card",children:[g.jsxs("div",{className:"hero-badge",children:[g.jsx(AS,{size:13})," Campus Trails '27 Sidequest"]}),g.jsx("h1",{className:"hero-title",children:"Mepco Life, Mini-Game Style."}),g.jsx("p",{className:"hero-sub",children:"Pick your funny character, play shuffled campus quizzes, and earn speed bonus XP!"}),g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:[g.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Se("arena"),children:[g.jsx(wo,{size:18}),"Play CATastrophe"]}),g.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{z(!1),I(null),y(!0)},children:[g.jsx(cE,{size:17}),Ue?`${(He==null?void 0:He.emoji)||""} ${_==null?void 0:_.nickname}`:"Pick Name & Avatar"]})]})]}),g.jsxs("section",{className:"tile-strip","aria-label":"Quick Modes",children:[l.map(K=>g.jsxs("button",{type:"button",className:"mode-tile",onClick:()=>ee(K.id),disabled:X!==null,children:[g.jsx("span",{className:"mode-tile-icon",style:{background:`${K.accent}22`},children:K.icon}),g.jsx("span",{children:K.title})]},K.id)),g.jsxs("button",{type:"button",className:"mode-tile",onClick:Ee,children:[g.jsx("span",{className:"mode-tile-icon",style:{background:"#ffedd5"},children:"🚗"}),g.jsx("span",{children:"Campus Run 3D"})]})]}),g.jsxs("section",{className:"game-grid","aria-label":"Arcade Games",children:[g.jsxs("div",{className:"card game-card game-card-cat",children:[g.jsxs("div",{children:[g.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live Now"}),g.jsx("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:"📝 CATastrophe"}),g.jsxs("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:["3 unique quiz packs: ",g.jsx("strong",{children:"Mepco Vibe Check"}),", ",g.jsx("strong",{children:"Mepco Lore"}),", and ",g.jsx("strong",{children:"60-Second Brainrot"}),"."]})]}),g.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>Se("arena"),children:"Choose Quiz Pack"})]}),g.jsxs("div",{className:"card game-card game-card-run",children:[g.jsxs("div",{children:[g.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live 3D Game"}),g.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:[g.jsx(ip,{size:20,style:{verticalAlign:"text-bottom",marginRight:6}}),"Campus Run 3D"]}),g.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.92rem"},children:"Drive across the 3D Mepco campus map! Free roam landmarks or beat the 6-checkpoint time trial."})]}),g.jsxs("button",{type:"button",className:"btn btn-orange",onClick:Ee,children:[g.jsx(wo,{size:17}),"Drive Campus Run 3D"]})]})]}),g.jsxs("section",{className:"card",children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12},children:[g.jsxs("h2",{style:{margin:0,fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[g.jsx(No,{size:20,color:"#d97706"}),"Weekly Top 3"]}),g.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>Se("leaderboard"),children:"Full Podium"})]}),x.length===0?g.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No scores yet this week — play Mepco Lore or 60-Second Brainrot to take #1!"}):g.jsx("div",{className:"lb-list",children:x.map(K=>{const ae=d.find(Ne=>Ne.id===K.avatarId);return g.jsxs("div",{className:`lb-row ${K.rank===1?"rank-1":""}`,children:[g.jsxs("div",{className:"lb-left",children:[g.jsxs("span",{className:"rank-badge",children:["#",K.rank]}),g.jsx("span",{style:{fontSize:"1.35rem"},children:(ae==null?void 0:ae.emoji)||"🦫"}),g.jsxs("div",{children:[g.jsx("div",{style:{fontWeight:800},children:K.nickname}),g.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:K.packTitle})]})]}),g.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[K.score," XP"]})]},K.entryId)})})]})]}),i==="arena"&&g.jsxs("section",{children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:16},children:[g.jsxs("div",{children:[g.jsx("h1",{style:{margin:"0 0 4px",fontSize:"clamp(1.5rem, 4vw, 2rem)"},children:"Pick a Quiz Pack"}),g.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:"Questions shuffle every run — pick your character and jump in!"})]}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{z(!1),I(null),y(!0)},children:[(He==null?void 0:He.emoji)||"🎭"," ",Ue?_==null?void 0:_.nickname:"Pick Name & Avatar"]})]}),g.jsx("div",{className:"pack-grid",children:l.map(K=>g.jsxs("article",{className:"card pack-card",onClick:()=>{X===null&&ee(K.id)},children:[g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12},children:[g.jsx("div",{className:"pack-icon",style:{background:`${K.accent}20`},children:K.icon}),g.jsx("span",{className:K.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:K.scored?"Scored":"Warmup"})]}),g.jsx("h2",{style:{margin:"0 0 4px",fontSize:"1.25rem"},children:K.title}),g.jsx("div",{style:{color:"var(--teal)",fontWeight:700,fontSize:"0.84rem",marginBottom:8},children:K.subtitle}),g.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",margin:0},children:K.description})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginTop:8},children:[g.jsxs("span",{className:"tag-pill",children:[K.questionCount," Qs • ",K.estimatedTime]}),g.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:ae=>{ae.stopPropagation(),ee(K.id)},disabled:X!==null,children:[g.jsx(wo,{size:15}),X===K.id?"Loading...":"Play"]})]})]},K.id))})]}),i==="play"&&G&&g.jsx(MR,{attemptId:G.attemptId,attemptToken:G.attemptToken,pack:G.pack,soundEnabled:A,onComplete:K=>void Re(K),onExit:()=>Se("arena")}),i==="result"&&j&&g.jsx(TR,{result:j,avatars:d,onReplay:K=>ee(K),onGoArena:()=>Se("arena"),onGoLeaderboard:()=>Se("leaderboard")}),i==="campusrun"&&_&&g.jsx(gR,{player:_,avatars:d,soundEnabled:A,onExit:()=>Se("hub")}),i==="leaderboard"&&g.jsx(_R,{packs:l,avatars:d,currentPlayerId:_==null?void 0:_.id}),i==="submit"&&g.jsx(AR,{defaultNickname:_==null?void 0:_.nickname})]})}),g.jsx("footer",{className:"footer",children:g.jsxs("div",{className:"container",style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[g.jsx("div",{style:{maxWidth:640},children:p||"CT Brainrot Arcade is an unofficial Campus Trails student entertainment mini-arcade. All scenarios are light-hearted & fictionalised."}),g.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>H(!0),children:[g.jsx(Wb,{size:15}),"Feedback / Add Q"]})]})}),g.jsxs("nav",{className:"mobile-nav","aria-label":"Mobile Navigation",children:[g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="hub"?"active":""}`,onClick:()=>Se("hub"),children:[g.jsx(xx,{size:18}),g.jsx("span",{children:"Home"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>Se("arena"),children:[g.jsx(_x,{size:18}),g.jsx("span",{children:"Quizzes"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="campusrun"?"active":""}`,onClick:Ee,children:[g.jsx(ip,{size:18}),g.jsx("span",{children:"3D Run"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="leaderboard"?"active":""}`,onClick:()=>Se("leaderboard"),children:[g.jsx(No,{size:18}),g.jsx("span",{children:"Ranks"})]}),g.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="submit"?"active":""}`,onClick:()=>Se("submit"),children:[g.jsx(Bp,{size:18}),g.jsx("span",{children:"Suggest"})]})]}),b&&g.jsx(SR,{avatars:d,player:Ue?_:null,required:C,onSave:ct,onClose:()=>{y(!1),z(!1),I(null),M(!1)}}),R&&g.jsx(vR,{defaultNickname:_==null?void 0:_.nickname,onClose:()=>H(!1)}),F&&g.jsx(PE,{packs:l,onLeaderboardReset:()=>void le(),onPacksUpdated:()=>void _e(),onClose:()=>k(!1)})]})}ob.createRoot(document.getElementById("root")).render(g.jsx(Me.StrictMode,{children:g.jsx(CR,{})}));
