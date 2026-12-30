(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var ap={exports:{}},Hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function ob(){if(h_)return Hl;h_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Hl.Fragment=e,Hl.jsx=i,Hl.jsxs=i,Hl}var p_;function lb(){return p_||(p_=1,ap.exports=ob()),ap.exports}var m=lb(),sp={exports:{}},St={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function cb(){if(m_)return St;m_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(P){return P===null||typeof P!="object"?null:(P=E&&P[E]||P["@@iterator"],typeof P=="function"?P:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,M={};function A(P,se,Te){this.props=P,this.context=se,this.refs=M,this.updater=Te||L}A.prototype.isReactComponent={},A.prototype.setState=function(P,se){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,se,"setState")},A.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function O(){}O.prototype=A.prototype;function C(P,se,Te){this.props=P,this.context=se,this.refs=M,this.updater=Te||L}var I=C.prototype=new O;I.constructor=C,b(I,A.prototype),I.isPureReactComponent=!0;var R=Array.isArray;function y(){}var w={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function B(P,se,Te){var De=Te.ref;return{$$typeof:o,type:P,key:se,ref:De!==void 0?De:null,props:Te}}function V(P,se){return B(P.type,se,P.props)}function G(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function ne(P){var se={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(Te){return se[Te]})}var z=/\/+/g;function q(P,se){return typeof P=="object"&&P!==null&&P.key!=null?ne(""+P.key):se.toString(36)}function j(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(y,y):(P.status="pending",P.then(function(se){P.status==="pending"&&(P.status="fulfilled",P.value=se)},function(se){P.status==="pending"&&(P.status="rejected",P.reason=se)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function X(P,se,Te,De,be){var Be=typeof P;(Be==="undefined"||Be==="boolean")&&(P=null);var ee=!1;if(P===null)ee=!0;else switch(Be){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(P.$$typeof){case o:case e:ee=!0;break;case _:return ee=P._init,X(ee(P._payload),se,Te,De,be)}}if(ee)return be=be(P),ee=De===""?"."+q(P,0):De,R(be)?(Te="",ee!=null&&(Te=ee.replace(z,"$&/")+"/"),X(be,se,Te,"",function($e){return $e})):be!=null&&(G(be)&&(be=V(be,Te+(be.key==null||P&&P.key===be.key?"":(""+be.key).replace(z,"$&/")+"/")+ee)),se.push(be)),1;ee=0;var re=De===""?".":De+":";if(R(P))for(var Ue=0;Ue<P.length;Ue++)De=P[Ue],Be=re+q(De,Ue),ee+=X(De,se,Te,Be,be);else if(Ue=T(P),typeof Ue=="function")for(P=Ue.call(P),Ue=0;!(De=P.next()).done;)De=De.value,Be=re+q(De,Ue++),ee+=X(De,se,Te,Be,be);else if(Be==="object"){if(typeof P.then=="function")return X(j(P),se,Te,De,be);throw se=String(P),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.")}return ee}function te(P,se,Te){if(P==null)return P;var De=[],be=0;return X(P,De,"","",function(Be){return se.call(Te,Be,be++)}),De}function Z(P){if(P._status===-1){var se=P._result,Te=se();Te.then(function(De){(P._status===0||P._status===-1)&&(P._status=1,P._result=De,Te.status===void 0&&(Te.status="fulfilled",Te.value=De))},function(De){(P._status===0||P._status===-1)&&(P._status=2,P._result=De,Te.status===void 0&&(Te.status="rejected",Te.reason=De))}),P._status===-1&&(P._status=0,P._result=Te)}if(P._status===1)return P._result.default;throw P._result}var ce=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var se=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(se))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)};function Se(P){var se=w.T,Te={};Te.types=se!==null?se.types:null,w.T=Te;try{var De=P(),be=w.S;be!==null&&be(Te,De),typeof De=="object"&&De!==null&&typeof De.then=="function"&&De.then(y,ce)}catch(Be){ce(Be)}finally{se!==null&&Te.types!==null&&(se.types=Te.types),w.T=se}}function Ie(P){var se=w.T;if(se!==null){var Te=se.types;Te===null?se.types=[P]:Te.indexOf(P)===-1&&Te.push(P)}else Se(Ie.bind(null,P))}var lt={map:te,forEach:function(P,se,Te){te(P,function(){se.apply(this,arguments)},Te)},count:function(P){var se=0;return te(P,function(){se++}),se},toArray:function(P){return te(P,function(se){return se})||[]},only:function(P){if(!G(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return St.Activity=v,St.Children=lt,St.Component=A,St.Fragment=i,St.Profiler=l,St.PureComponent=C,St.StrictMode=s,St.Suspense=p,St.ViewTransition=x,St.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,St.__COMPILER_RUNTIME={__proto__:null,c:function(P){return w.H.useMemoCache(P)}},St.addTransitionType=Ie,St.cache=function(P){return function(){return P.apply(null,arguments)}},St.cacheSignal=function(){return null},St.cloneElement=function(P,se,Te){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var De=b({},P.props),be=P.key;if(se!=null)for(Be in se.key!==void 0&&(be=""+se.key),se)!H.call(se,Be)||Be==="key"||Be==="__self"||Be==="__source"||Be==="ref"&&se.ref===void 0||(De[Be]=se[Be]);var Be=arguments.length-2;if(Be===1)De.children=Te;else if(1<Be){for(var ee=Array(Be),re=0;re<Be;re++)ee[re]=arguments[re+2];De.children=ee}return B(P.type,be,De)},St.createContext=function(P){return P={$$typeof:d,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:u,_context:P},P},St.createElement=function(P,se,Te){var De,be={},Be=null;if(se!=null)for(De in se.key!==void 0&&(Be=""+se.key),se)H.call(se,De)&&De!=="key"&&De!=="__self"&&De!=="__source"&&(be[De]=se[De]);var ee=arguments.length-2;if(ee===1)be.children=Te;else if(1<ee){for(var re=Array(ee),Ue=0;Ue<ee;Ue++)re[Ue]=arguments[Ue+2];be.children=re}if(P&&P.defaultProps)for(De in ee=P.defaultProps,ee)be[De]===void 0&&(be[De]=ee[De]);return B(P,Be,be)},St.createRef=function(){return{current:null}},St.forwardRef=function(P){return{$$typeof:h,render:P}},St.isValidElement=G,St.lazy=function(P){return{$$typeof:_,_payload:{_status:-1,_result:P},_init:Z}},St.memo=function(P,se){return{$$typeof:g,type:P,compare:se===void 0?null:se}},St.startTransition=Se,St.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},St.use=function(P){return w.H.use(P)},St.useActionState=function(P,se,Te){return w.H.useActionState(P,se,Te)},St.useCallback=function(P,se){return w.H.useCallback(P,se)},St.useContext=function(P){return w.H.useContext(P)},St.useDebugValue=function(){},St.useDeferredValue=function(P,se){return w.H.useDeferredValue(P,se)},St.useEffect=function(P,se){return w.H.useEffect(P,se)},St.useEffectEvent=function(P){return w.H.useEffectEvent(P)},St.useId=function(){return w.H.useId()},St.useImperativeHandle=function(P,se,Te){return w.H.useImperativeHandle(P,se,Te)},St.useInsertionEffect=function(P,se){return w.H.useInsertionEffect(P,se)},St.useLayoutEffect=function(P,se){return w.H.useLayoutEffect(P,se)},St.useMemo=function(P,se){return w.H.useMemo(P,se)},St.useOptimistic=function(P,se){return w.H.useOptimistic(P,se)},St.useReducer=function(P,se,Te){return w.H.useReducer(P,se,Te)},St.useRef=function(P){return w.H.useRef(P)},St.useState=function(P){return w.H.useState(P)},St.useSyncExternalStore=function(P,se,Te){return w.H.useSyncExternalStore(P,se,Te)},St.useTransition=function(){return w.H.useTransition()},St.version="19.3.1",St}var g_;function Pm(){return g_||(g_=1,sp.exports=cb()),sp.exports}var Ee=Pm(),rp={exports:{}},Gl={},op={exports:{}},lp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function ub(){return v_||(v_=1,(function(o){function e(j,X){var te=j.length;j.push(X);e:for(;0<te;){var Z=te-1>>>1,ce=j[Z];if(0<l(ce,X))j[Z]=X,j[te]=ce,te=Z;else break e}}function i(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var X=j[0],te=j.pop();if(te!==X){j[0]=te;e:for(var Z=0,ce=j.length,Se=ce>>>1;Z<Se;){var Ie=2*(Z+1)-1,lt=j[Ie],P=Ie+1,se=j[P];if(0>l(lt,te))P<ce&&0>l(se,lt)?(j[Z]=se,j[P]=te,Z=P):(j[Z]=lt,j[Ie]=te,Z=Ie);else if(P<ce&&0>l(se,te))j[Z]=se,j[P]=te,Z=P;else break e}}return X}function l(j,X){var te=j.sortIndex-X.sortIndex;return te!==0?te:j.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],g=[],_=1,v=null,x=3,E=!1,T=!1,L=!1,b=!1,M=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function C(j){for(var X=i(g);X!==null;){if(X.callback===null)s(g);else if(X.startTime<=j)s(g),X.sortIndex=X.expirationTime,e(p,X);else break;X=i(g)}}function I(j){if(L=!1,C(j),!T)if(i(p)!==null)T=!0,R||(R=!0,G());else{var X=i(g);X!==null&&q(I,X.startTime-j)}}var R=!1,y=-1,w=5,H=-1;function B(){return b?!0:!(o.unstable_now()-H<w)}function V(){if(b=!1,R){var j=o.unstable_now();H=j;var X=!0;try{e:{T=!1,L&&(L=!1,A(y),y=-1),E=!0;var te=x;try{t:{for(C(j),v=i(p);v!==null&&!(v.expirationTime>j&&B());){var Z=v.callback;if(typeof Z=="function"){v.callback=null,x=v.priorityLevel;var ce=Z(v.expirationTime<=j);if(j=o.unstable_now(),typeof ce=="function"){v.callback=ce,C(j),X=!0;break t}v===i(p)&&s(p),C(j)}else s(p);v=i(p)}if(v!==null)X=!0;else{var Se=i(g);Se!==null&&q(I,Se.startTime-j),X=!1}}break e}finally{v=null,x=te,E=!1}X=void 0}}finally{X?G():R=!1}}}var G;if(typeof O=="function")G=function(){O(V)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,z=ne.port2;ne.port1.onmessage=V,G=function(){z.postMessage(null)}}else G=function(){M(V,0)};function q(j,X){y=M(function(){j(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(j){switch(x){case 1:case 2:case 3:var X=3;break;default:X=x}var te=x;x=X;try{return j()}finally{x=te}},o.unstable_requestPaint=function(){b=!0},o.unstable_runWithPriority=function(j,X){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var te=x;x=j;try{return X()}finally{x=te}},o.unstable_scheduleCallback=function(j,X,te){var Z=o.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?Z+te:Z):te=Z,j){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=te+ce,j={id:_++,callback:X,priorityLevel:j,startTime:te,expirationTime:ce,sortIndex:-1},te>Z?(j.sortIndex=te,e(g,j),i(p)===null&&j===i(g)&&(L?(A(y),y=-1):L=!0,q(I,te-Z))):(j.sortIndex=ce,e(p,j),T||E||(T=!0,R||(R=!0,G()))),j},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(j){var X=x;return function(){var te=x;x=X;try{return j.apply(this,arguments)}finally{x=te}}}})(lp)),lp}var x_;function fb(){return x_||(x_=1,op.exports=ub()),op.exports}var cp={exports:{}},$n={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function db(){if(__)return $n;__=1;var o=Pm();function e(_){var v="https://react.dev/errors/"+_;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)v+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,v,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:_,containerInfo:v,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,v){if(_==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return $n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,$n.browser=function(_){return{$$typeof:u,_reason:_}},$n.createPortal=function(_,v){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return h(_,v,null,x)},$n.flushSync=function(_){var v=p.T,x=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=v,s.p=x,s.d.f()}},$n.preconnect=function(_,v){typeof _=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(_,v))},$n.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},$n.preinit=function(_,v){if(typeof _=="string"&&v&&typeof v.as=="string"){var x=v.as,E=g(x,v.crossOrigin),T=typeof v.integrity=="string"?v.integrity:void 0,L=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;x==="style"?s.d.S(_,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:L}):x==="script"&&s.d.X(_,{crossOrigin:E,integrity:T,fetchPriority:L,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},$n.preinitModule=function(_,v){if(typeof _=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var x=g(v.as,v.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(_)},$n.preload=function(_,v){if(typeof _=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var x=v.as,E=g(x,v.crossOrigin);s.d.L(_,x,{crossOrigin:E,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},$n.preloadModule=function(_,v){if(typeof _=="string")if(v){var x=g(v.as,v.crossOrigin);s.d.m(_,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(_)},$n.requestFormReset=function(_){s.d.r(_)},$n.unstable_batchedUpdates=function(_,v){return _(v)},$n.useFormState=function(_,v,x){return p.H.useFormState(_,v,x)},$n.useFormStatus=function(){return p.H.useHostTransitionStatus()},$n.version="19.3.1",$n}var S_;function hb(){if(S_)return cp.exports;S_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),cp.exports=db(),cp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function pb(){if(y_)return Gl;y_=1;var o=fb(),e=Pm(),i=hb();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var S=!1,D=c.child;D;){if(D===a){S=!0,a=c,r=f;break}if(D===r){S=!0,r=c,a=f;break}D=D.sibling}if(!S){for(D=f.child;D;){if(D===a){S=!0,a=f,r=c;break}if(D===r){S=!0,r=f,a=c;break}D=D.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||L(n,t,a.child,{foundSelf:!1}),n}function L(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&L(t,n,a.child,r))return!0;a=a.sibling}return!1}function b(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,A=null;function O(t,n,a){return t===a?!0:t===n?(M=t,!0):!1}function C(t,n,a){return t===a?(A=t,!1):t===n?(A!==null&&(M=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function R(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,w=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),ne=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),q=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),te=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),Se=Symbol.for("react.activity"),Ie=Symbol.for("react.legacy_hidden"),lt=Symbol.for("react.memo_cache_sentinel"),P=Symbol.for("react.view_transition"),se=Symbol.for("react.recoverable"),Te=Symbol.iterator;function De(t){return t===null||typeof t!="object"?null:(t=Te&&t[Te]||t["@@iterator"],typeof t=="function"?t:null)}var be=Symbol.for("react.client.reference");function Be(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===be?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ne:return"Profiler";case G:return"StrictMode";case X:return"Suspense";case te:return"SuspenseList";case Se:return"Activity";case P:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case q:return t.displayName||"Context";case z:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Z:return n=t.displayName||null,n!==null?n:Be(t.type)||"Memo";case ce:n=t._payload,t=t._init;try{return Be(t(n))}catch{}}return null}var ee=Array.isArray,re=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ue=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$e={pending:!1,data:null,method:null,action:null},_e=[],Fe=-1;function Ke(t){return{current:t}}function ut(t){0>Fe||(t.current=_e[Fe],_e[Fe]=null,Fe--)}function rt(t,n){Fe++,_e[Fe]=t.current,t.current=n}var Zt=Ke(null),Wt=Ke(null),Rt=Ke(null),ln=Ke(null);function dn(t,n){switch(rt(Rt,n),rt(Wt,t),rt(Zt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Mx(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Mx(n),t=bx(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ut(Zt),rt(Zt,t)}function J(){ut(Zt),ut(Wt),ut(Rt)}function wn(t){var n=t.memoizedState;n!==null&&(mo._currentValue=n.memoizedState,rt(ln,t)),n=Zt.current;var a=bx(n,t.type);n!==a&&(rt(Wt,t),rt(Zt,a))}function Et(t){Wt.current===t&&(ut(Zt),ut(Wt)),ln.current===t&&(ut(ln),mo._currentValue=$e)}var Ht,ie;function _t(t){if(Ht===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ht=n&&n[1]||"",ie=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ht+t+ie}var Je=!1;function ft(t,n){if(!t||Je)return"";Je=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Re=function(){throw Error()};if(Object.defineProperty(Re.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Re,[])}catch(qe){var ae=qe}Reflect.construct(t,[],Re)}else{try{Re.call()}catch(qe){ae=qe}Re=!1;try{var ve=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Re=!0,new t}finally{Re&&(ve!==void 0?Object.defineProperty(t.prototype,"props",ve):delete t.prototype.props)}}}else{try{throw Error()}catch(qe){ae=qe}(Re=t())&&typeof Re.catch=="function"&&Re.catch(function(){})}}catch(qe){if(qe&&ae&&typeof qe.stack=="string")return[qe.stack,ae.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],D=f[1];if(S&&D){var W=S.split(`
`),ue=D.split(`
`);for(c=r=0;r<W.length&&!W[r].includes("DetermineComponentFrameRoot");)r++;for(;c<ue.length&&!ue[c].includes("DetermineComponentFrameRoot");)c++;if(r===W.length||c===ue.length)for(r=W.length-1,c=ue.length-1;1<=r&&0<=c&&W[r]!==ue[c];)c--;for(;1<=r&&0<=c;r--,c--)if(W[r]!==ue[c]){if(r!==1||c!==1)do if(r--,c--,0>c||W[r]!==ue[c]){var xe=`
`+W[r].replace(" at new "," at ");return t.displayName&&xe.includes("<anonymous>")&&(xe=xe.replace("<anonymous>",t.displayName)),xe}while(1<=r&&0<=c);break}}}finally{Je=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?_t(a):""}function k(t,n){switch(t.tag){case 26:case 27:case 5:return _t(t.type);case 16:return _t("Lazy");case 13:return t.child!==n&&n!==null?_t("Suspense Fallback"):_t("Suspense");case 19:return _t("SuspenseList");case 0:case 15:return ft(t.type,!1);case 11:return ft(t.type.render,!1);case 1:return ft(t.type,!0);case 31:return _t("Activity");case 30:return _t("ViewTransition");default:return""}}function N(t){try{var n="",a=null;do n+=k(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var de=Object.prototype.hasOwnProperty,Pe=o.unstable_scheduleCallback,Ce=o.unstable_cancelCallback,Ge=o.unstable_shouldYield,Ae=o.unstable_requestPaint,$=o.unstable_now,Me=o.unstable_getCurrentPriorityLevel,Y=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,fe=o.unstable_NormalPriority,pe=o.unstable_LowPriority,Oe=o.unstable_IdlePriority,Le=o.log,Ne=o.unstable_setDisableYieldValue,Ye=null,et=null;function ze(t){if(typeof Le=="function"&&Ne(t),et&&typeof et.setStrictMode=="function")try{et.setStrictMode(Ye,t)}catch{}}var Ze=Math.clz32?Math.clz32:Gt,vt=Math.log,We=Math.LN2;function Gt(t){return t>>>=0,t===0?32:31-(vt(t)/We|0)|0}var Qt=256,rn=262144,Mt=4194304;function hn(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function cn(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var D=r&134217727;return D!==0?(r=D&~f,r!==0?c=hn(r):(S&=D,S!==0?c=hn(S):a||(a=D&~t,a!==0&&(c=hn(a))))):(D=r&~f,D!==0?c=hn(D):S!==0?c=hn(S):a||(a=r&~t,a!==0&&(c=hn(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Pn(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ra(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Ze(a),c=1<<r;n|=t[r],a&=~c}return n}function ti(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ba(){var t=Mt;return Mt<<=1,(Mt&62914560)===0&&(Mt=4194304),t}function Fa(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function oa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ni(t,n,a,r,c,f){var S=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var D=t.entanglements,W=t.expirationTimes,ue=t.hiddenUpdates;for(a=S&~a;0<a;){var xe=31-Ze(a),Re=1<<xe;D[xe]=0,W[xe]=-1;var ae=ue[xe];if(ae!==null)for(ue[xe]=null,xe=0;xe<ae.length;xe++){var ve=ae[xe];ve!==null&&(ve.lane&=-536870913)}a&=~Re}r!==0&&Ri(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(S&~n))}function Ri(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Ze(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function _i(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Ze(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Si(t,n){var a=n&-n;return a=(a&42)!==0?1:la(a),(a&(t.suspendedLanes|n))!==0?0:a}function la(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Vi(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ca(){var t=Ue.p;return t!==0?t:(t=window.event,t===void 0?32:r_(t.type))}function hs(t,n){var a=Ue.p;try{return Ue.p=t,n()}finally{Ue.p=a}}var ji=Math.random().toString(36).slice(2),En="__reactFiber$"+ji,qn="__reactProps$"+ji,U="__reactContainer$"+ji,Q="__reactEvents$"+ji,ye="__reactListeners$"+ji,me="__reactHandles$"+ji,ge="__reactResources$"+ji,ke="__reactMarker$"+ji,tt="__reactLoad$"+ji;function Ve(t){delete t[En],delete t[qn],delete t[ye],delete t[me]}function Xe(t){var n;if(n=t[En])return n;for(var a=t.parentNode;a;){if(n=a[U]||a[En]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Hx(t);t!==null;){if(a=t[En])return a;t=Hx(t)}return n}t=a,a=t.parentNode}return null}function it(t){if(t=t[En]||t[U]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ht(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Tt(t){var n=t[ge];return n||(n=t[ge]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function je(t){t[ke]=!0}function Dt(t){t[tt]=void 0}var Sn=new Set,$t={};function kt(t,n){yn(t,n),yn(t+"Capture",n)}function yn(t,n){for($t[t]=n,t=0;t<n.length;t++)Sn.add(n[t])}var st=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gn={},Vt={};function Ha(t){return de.call(Vt,t)?!0:de.call(Gn,t)?!1:st.test(t)?Vt[t]=!0:(Gn[t]=!0,!1)}var mt=!1;function $s(){var t=mt;return mt=!1,t}function Ni(t,n,a){if(Ha(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Xi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function At(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function qt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function yi(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function gn(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Tn(t){if(!t._valueTracker){var n=yi(t)?"checked":"value";t._valueTracker=gn(t,n,""+t[n])}}function Wi(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=yi(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var hc=/[\n"\\]/g;function qi(t){return t.replace(hc,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Pf(t,n,a,r,c,f,S,D){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+qt(n)):t.value!==""+qt(n)&&(t.value=""+qt(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?S==="number"&&t.value==n?zf(t,qt(t.value)):zf(t,qt(n)):a!=null?zf(t,qt(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?t.name=""+qt(D):t.removeAttribute("name")}function f0(t,n,a,r,c,f,S,D){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Tn(t);return}a=a!=null?""+qt(a):"",n=n!=null?""+qt(n):a,D||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=D?t.checked:!!r,t.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),Tn(t)}function zf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Lr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+qt(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function d0(t,n,a){if(n!=null&&(n=""+qt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+qt(a):""}function h0(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ee(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=qt(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Tn(t)}function Ur(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var RS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function p0(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||RS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function m0(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",mt=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(p0(t,c,r),mt=!0)}else for(var f in n)n.hasOwnProperty(f)&&p0(t,f,n[f])}function If(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var NS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),DS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pc(t){return DS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ya(){}var Bf=null;function Ff(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Or=null,Pr=null;function g0(t){var n=it(t);if(n&&(t=n.stateNode)){var a=t[qn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Pf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+qi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[qn]||null;if(!c)throw Error(s(90));Pf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Wi(r)}break e;case"textarea":d0(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Lr(t,!!a.multiple,n,!1)}}}var Hf=!1;function v0(t,n,a){if(Hf)return t(n,a);Hf=!0;try{var r=t(n);return r}finally{if(Hf=!1,(Or!==null||Pr!==null)&&(pu(),Or&&(n=Or,t=Pr,Pr=Or=null,g0(n),t)))for(n=0;n<t.length;n++)g0(t[n])}}function Jo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[qn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gf=!1;if(Ga)try{var $o={};Object.defineProperty($o,"passive",{get:function(){Gf=!0}}),window.addEventListener("test",$o,$o),window.removeEventListener("test",$o,$o)}catch{Gf=!1}var ps=null,kf=null,mc=null;function x0(){if(mc)return mc;var t,n=kf,a=n.length,r,c="value"in ps?ps.value:ps.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var S=a-t;for(r=1;r<=S&&n[a-r]===c[f-r];r++);return mc=c.slice(t,1<r?1-r:void 0)}function gc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function vc(){return!0}function _0(){return!1}function oi(t){function n(a,r,c,f,S){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var D in t)t.hasOwnProperty(D)&&(a=t[D],this[D]=a?a(f):f[D]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?vc:_0,this.isPropagationStopped=_0,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=vc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=vc)},persist:function(){},isPersistent:vc}),n}var ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xc=oi(ms),el=y({},ms,{view:0,detail:0}),LS=oi(el),Vf,jf,tl,_c=y({},el,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==tl&&(tl&&t.type==="mousemove"?(Vf=t.screenX-tl.screenX,jf=t.screenY-tl.screenY):jf=Vf=0,tl=t),Vf)},movementY:function(t){return"movementY"in t?t.movementY:jf}}),S0=oi(_c),US=y({},_c,{dataTransfer:0}),OS=oi(US),PS=y({},el,{relatedTarget:0}),Xf=oi(PS),zS=y({},ms,{animationName:0,elapsedTime:0,pseudoElement:0}),IS=oi(zS),BS=y({},ms,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),FS=oi(BS),HS=y({},ms,{data:0}),y0=oi(HS),GS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},VS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=VS[t])?!!n[t]:!1}function Wf(){return jS}var XS=y({},el,{key:function(t){if(t.key){var n=GS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=gc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wf,charCode:function(t){return t.type==="keypress"?gc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?gc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),WS=oi(XS),qS=y({},_c,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),M0=oi(qS),YS=y({},ms,{submitter:0}),ZS=oi(YS),QS=y({},el,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wf}),KS=oi(QS),JS=y({},ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),$S=oi(JS),ey=y({},_c,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ty=oi(ey),ny=y({},ms,{newState:0,oldState:0,source:0}),iy=oi(ny),ay=[9,13,27,32],qf=Ga&&"CompositionEvent"in window,nl=null;Ga&&"documentMode"in document&&(nl=document.documentMode);var sy=Ga&&"TextEvent"in window&&!nl,b0=Ga&&(!qf||nl&&8<nl&&11>=nl),E0=" ",T0=!1;function A0(t,n){switch(t){case"keyup":return ay.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function C0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var zr=!1;function ry(t,n){switch(t){case"compositionend":return C0(n);case"keypress":return n.which!==32?null:(T0=!0,E0);case"textInput":return t=n.data,t===E0&&T0?null:t;default:return null}}function oy(t,n){if(zr)return t==="compositionend"||!qf&&A0(t,n)?(t=x0(),mc=kf=ps=null,zr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return b0&&n.locale!=="ko"?null:n.data;default:return null}}var ly={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function w0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ly[t.type]:n==="textarea"}function R0(t,n,a,r){Or?Pr?Pr.push(r):Pr=[r]:Or=r,n=Su(n,"onChange"),0<n.length&&(a=new xc("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var il=null,al=null;function cy(t){gx(t,0)}function Sc(t){var n=ht(t);if(Wi(n))return t}function N0(t,n){if(t==="change")return n}var D0=!1;if(Ga){var Yf;if(Ga){var Zf="oninput"in document;if(!Zf){var L0=document.createElement("div");L0.setAttribute("oninput","return;"),Zf=typeof L0.oninput=="function"}Yf=Zf}else Yf=!1;D0=Yf&&(!document.documentMode||9<document.documentMode)}function U0(){il&&(il.detachEvent("onpropertychange",O0),al=il=null)}function O0(t){if(t.propertyName==="value"&&Sc(al)){var n=[];R0(n,al,t,Ff(t)),v0(cy,n)}}function uy(t,n,a){t==="focusin"?(U0(),il=n,al=a,il.attachEvent("onpropertychange",O0)):t==="focusout"&&U0()}function fy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Sc(al)}function dy(t,n){if(t==="click")return Sc(n)}function hy(t,n){if(t==="input"||t==="change")return Sc(n)}function py(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Di=typeof Object.is=="function"?Object.is:py;function sl(t,n){if(Di(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!de.call(n,c)||!Di(t[c],n[c]))return!1}return!0}function Qf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function P0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function z0(t,n){var a=P0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=P0(a)}}function I0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?I0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function B0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Qf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Qf(t.document)}return n}function Kf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var my=Ga&&"documentMode"in document&&11>=document.documentMode,Ir=null,Jf=null,rl=null,$f=!1;function F0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$f||Ir==null||Ir!==Qf(r)||(r=Ir,"selectionStart"in r&&Kf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),rl&&sl(rl,r)||(rl=r,r=Su(Jf,"onSelect"),0<r.length&&(n=new xc("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Ir)))}function er(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Br={animationend:er("Animation","AnimationEnd"),animationiteration:er("Animation","AnimationIteration"),animationstart:er("Animation","AnimationStart"),transitionrun:er("Transition","TransitionRun"),transitionstart:er("Transition","TransitionStart"),transitioncancel:er("Transition","TransitionCancel"),transitionend:er("Transition","TransitionEnd")},ed={},H0={};Ga&&(H0=document.createElement("div").style,"AnimationEvent"in window||(delete Br.animationend.animation,delete Br.animationiteration.animation,delete Br.animationstart.animation),"TransitionEvent"in window||delete Br.transitionend.transition);function tr(t){if(ed[t])return ed[t];if(!Br[t])return t;var n=Br[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in H0)return ed[t]=n[a];return t}var G0=tr("animationend"),k0=tr("animationiteration"),V0=tr("animationstart"),gy=tr("transitionrun"),vy=tr("transitionstart"),xy=tr("transitioncancel"),j0=tr("transitionend"),X0=new Map,td="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");td.push("scrollEnd");function ua(t,n){X0.set(t,n),kt(n,[t])}var _y=0;function ka(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=pa.identifierPrefix;var a=_y++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function W0(t){if(t==null||typeof t=="string")return t;var n=null,a=ao;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Va(t,n){return t=W0(t),n=W0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var yc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Yi=[],Fr=0,nd=0;function Mc(){for(var t=Fr,n=nd=Fr=0;n<t;){var a=Yi[n];Yi[n++]=null;var r=Yi[n];Yi[n++]=null;var c=Yi[n];Yi[n++]=null;var f=Yi[n];if(Yi[n++]=null,r!==null&&c!==null){var S=r.pending;S===null?c.next=c:(c.next=S.next,S.next=c),r.pending=c}f!==0&&q0(a,c,f)}}function bc(t,n,a,r){Yi[Fr++]=t,Yi[Fr++]=n,Yi[Fr++]=a,Yi[Fr++]=r,nd|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function id(t,n,a,r){return bc(t,n,a,r),Ec(t)}function nr(t,n){return bc(t,null,null,n),Ec(t)}function q0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Ze(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Ec(t){if(50<wl)throw wl=0,hu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Hr={};function Sy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(t,n,a,r){return new Sy(t,n,a,r)}function ad(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ja(t,n){var a=t.alternate;return a===null?(a=Mi(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Y0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Tc(t,n,a,r,c,f){var S=0;if(r=t,typeof r=="function")ad(r)&&(S=1);else if(typeof r=="string")S=YM(t,a,Zt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(r){case Se:return t=Mi(31,a,n,c),t.elementType=Se,t.lanes=f,t;case V:return ir(a.children,c,f,n);case G:S=8,c|=24;break;case ne:return t=Mi(12,a,n,c|2),t.elementType=ne,t.lanes=f,t;case X:return t=Mi(13,a,n,c),t.elementType=X,t.lanes=f,t;case te:return t=Mi(19,a,n,c),t.elementType=te,t.lanes=f,t;case Ie:case P:return t=c|32,t=Mi(30,a,n,t),t.elementType=P,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case q:S=10;break e;case z:S=9;break e;case j:S=11;break e;case Z:S=14;break e;case ce:S=16,r=null;break e}S=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Mi(S,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function ir(t,n,a,r){return t=Mi(7,t,r,n),t.lanes=a,t}function sd(t,n,a){return t=Mi(6,t,null,n),t.lanes=a,t}function Z0(t){var n=Mi(18,null,null,0);return n.stateNode=t,n}function rd(t,n,a){return n=Mi(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Q0=new WeakMap;function Zi(t,n){if(typeof t=="object"&&t!==null){var a=Q0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:N(n)},Q0.set(t,n),n)}return{value:t,source:n,stack:N(n)}}var Gr=[],kr=0,Ac=null,ol=0,Qi=[],Ki=0,gs=null,Ma=1,ba="";function Xa(t,n){Gr[kr++]=ol,Gr[kr++]=Ac,Ac=t,ol=n}function K0(t,n,a){Qi[Ki++]=Ma,Qi[Ki++]=ba,Qi[Ki++]=gs,gs=t;var r=Ma;t=ba;var c=32-Ze(r)-1;r&=~(1<<c),a+=1;var f=32-Ze(n)+c;if(30<f){var S=c-c%5;f=(r&(1<<S)-1).toString(32),r>>=S,c-=S,Ma=1<<32-Ze(n)+c|a<<c|r,ba=f+t}else Ma=1<<f|a<<c|r,ba=t}function Cc(t){t.return!==null&&(Xa(t,1),K0(t,1,0))}function od(t){for(;t===Ac;)Ac=Gr[--kr],Gr[kr]=null,ol=Gr[--kr],Gr[kr]=null;for(;t===gs;)gs=Qi[--Ki],Qi[Ki]=null,ba=Qi[--Ki],Qi[Ki]=null,Ma=Qi[--Ki],Qi[Ki]=null}function J0(t,n){Qi[Ki++]=Ma,Qi[Ki++]=ba,Qi[Ki++]=gs,Ma=n.id,ba=n.overflow,gs=t}var kn=null,pn=null,Lt=!1,vs=null,Ji=!1,ld=Error(s(519));function xs(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ll(Zi(n,t)),ld}function $0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[En]=t,n[qn]=r,a){case"dialog":Ot("cancel",n),Ot("close",n);break;case"iframe":case"object":case"embed":Ot("load",n);break;case"video":case"audio":for(a=0;a<Nl.length;a++)Ot(Nl[a],n);break;case"source":Ot("error",n);break;case"img":case"image":case"link":Ot("error",n),Ot("load",n);break;case"details":Ot("toggle",n);break;case"input":Ot("invalid",n),f0(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ot("invalid",n);break;case"textarea":Ot("invalid",n),h0(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Sx(n.textContent,a)?(r.popover!=null&&(Ot("beforetoggle",n),Ot("toggle",n)),r.onScroll!=null&&Ot("scroll",n),r.onScrollEnd!=null&&Ot("scrollend",n),r.onClick!=null&&(n.onclick=ya),n=!0):n=!1,n||xs(t,!0)}function wc(t){for(kn=t.return;kn;)switch(kn.tag){case 5:case 31:case 13:Ji=!1;return;case 27:case 3:Ji=!0;return;default:kn=kn.return}}function Vr(t){if(t!==kn)return!1;if(!Lt)return wc(t),Lt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Bh(t.type,t.memoizedProps)),a=!a),a&&pn&&xs(t),wc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));pn=Fx(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));pn=Fx(t)}else n===27?(n=pn,Os(t.type)?(t=qh,qh=null,pn=t):pn=n):pn=kn?ea(t.stateNode.nextSibling):null;return!0}function ar(){pn=kn=null,Lt=!1}function cd(){var t=vs;return t!==null&&(Ti===null?Ti=t:Ti.push.apply(Ti,t),vs=null),t}function ll(t){vs===null?vs=[t]:vs.push(t)}var ud=Ke(null),sr=null,Wa=null;function _s(t,n,a){rt(ud,n._currentValue),n._currentValue=a}function qa(t){t._currentValue=ud.current,ut(ud)}function Rc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function fd(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;e:for(;f!==null;){var D=f;f=c;for(var W=0;W<n.length;W++)if(D.context===n[W]){f.lanes|=a,D=f.alternate,D!==null&&(D.lanes|=a),Rc(f.return,a,t),r||(S=null);break e}f=D.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),Rc(S,a,t),S=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,S=c.alternate,S!==null&&(S.lanes|=a),Rc(c.return,a,t),S=c.child,S=S!==null?S.sibling:null):S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===t){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function rr(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var D=c.type;Di(c.pendingProps.value,S.value)||(t!==null?t.push(D):t=[D])}}else if(c===ln.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(mo):t=[mo])}c=c.return}return t!==null&&fd(n,t,a,r),n.flags|=262144,t!==null}function Nc(t){for(t=t.firstContext;t!==null;){if(!Di(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function or(t){sr=t,Wa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Yn(t){return eg(sr,t)}function Dc(t,n){return sr===null&&or(t),eg(t,n)}function eg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Wa===null){if(t===null)throw Error(s(308));Wa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Wa=Wa.next=n;return a}var yy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},My=o.unstable_scheduleCallback,by=o.unstable_NormalPriority,Nn={$$typeof:q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function dd(){return{controller:new yy,data:new Map,refCount:0}}function cl(t){t.refCount--,t.refCount===0&&My(by,function(){t.controller.abort()})}function tg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var ul=null;function Ey(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var fl=null,hd=0,lr=0,jr=null;function Ty(t,n){if(fl===null){var a=fl=[];hd=0,lr=Rh(),jr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return hd++,n.then(ng,ng),n}function ng(){if(--hd===0&&(ul=null,fl!==null)){jr!==null&&(jr.status="fulfilled");var t=fl;fl=null,lr=0,jr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ay(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var ig=re.S;re.S=function(t,n){if(Zv=$(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ty(t,n),ul!==null)for(var a=lo;a!==null;)tg(a,ul),a=a.next;if(a=t.types,a!==null){for(var r=lo;r!==null;)tg(r,a),r=r.next;if(lr!==0){r=ul,r===null&&(r=ul=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}ig!==null&&ig(t,n)};var cr=Ke(null);function pd(){var t=cr.current;return t!==null?t:un.pooledCache}function Lc(t,n){n===null?rt(cr,cr.current):rt(cr,n.pool)}function ag(){var t=pd();return t===null?null:{parent:Nn._currentValue,pool:t}}var Xr=Error(s(460)),md=Error(s(474)),Uc=Error(s(542)),Oc={then:function(){}};function sg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function rg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ya,ya),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ya,ya);else{if(t=un,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t}throw fr=n,Xr}}function ur(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(fr=a,Xr):a}}var fr=null;function og(){if(fr===null)throw Error(s(459));var t=fr;return fr=null,t}function lg(t){if(t===Xr||t===Uc)throw Error(s(483))}var Wr=null,dl=0;function Pc(t){var n=dl;return dl+=1,Wr===null&&(Wr=[]),rg(Wr,t,n)}function Ss(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function zc(t,n){throw n.$$typeof===w?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function cg(t){function n(le,K){if(t){var he=le.deletions;he===null?(le.deletions=[K],le.flags|=16):he.push(K)}}function a(le,K){if(!t)return null;for(;K!==null;)n(le,K),K=K.sibling;return null}function r(le){for(var K=new Map;le!==null;)le.key===null?K.set(le.index,le):K.set(le.key,le),le=le.sibling;return K}function c(le,K){return le=ja(le,K),le.index=0,le.sibling=null,le}function f(le,K,he){return le.index=he,t?(he=le.alternate,he!==null?(he=he.index,he<K?(le.flags|=2,K):he):(le.flags|=134217730,K)):(le.flags|=1048576,K)}function S(le){return t&&le.alternate===null&&(le.flags|=134217730),le}function D(le,K,he,we){return K===null||K.tag!==6?(K=sd(he,le.mode,we),K.return=le,K):(K=c(K,he),K.return=le,K)}function W(le,K,he,we){var nt=he.type;return nt===V?(le=xe(le,K,he.props.children,we,he.key),Ss(le,he),le):K!==null&&(K.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===ce&&ur(nt)===K.type)?(K=c(K,he.props),Ss(K,he),K.return=le,K):(K=Tc(he.type,he.key,he.props,null,le.mode,we),Ss(K,he),K.return=le,K)}function ue(le,K,he,we){return K===null||K.tag!==4||K.stateNode.containerInfo!==he.containerInfo||K.stateNode.implementation!==he.implementation?(K=rd(he,le.mode,we),K.return=le,K):(K=c(K,he.children||[]),K.return=le,K)}function xe(le,K,he,we,nt){return K===null||K.tag!==7?(K=ir(he,le.mode,we,nt),K.return=le,K):(K=c(K,he),K.return=le,K)}function Re(le,K,he){if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return K=sd(""+K,le.mode,he),K.return=le,K;if(typeof K=="object"&&K!==null){switch(K.$$typeof){case H:return he=Tc(K.type,K.key,K.props,null,le.mode,he),Ss(he,K),he.return=le,he;case B:return K=rd(K,le.mode,he),K.return=le,K;case ce:return K=ur(K),Re(le,K,he)}if(ee(K)||De(K))return K=ir(K,le.mode,he,null),K.return=le,K;if(typeof K.then=="function")return Re(le,Pc(K),he);if(K.$$typeof===q)return Re(le,Dc(le,K),he);zc(le,K)}return null}function ae(le,K,he,we){var nt=K!==null?K.key:null;if(typeof he=="string"&&he!==""||typeof he=="number"||typeof he=="bigint")return nt!==null?null:D(le,K,""+he,we);if(typeof he=="object"&&he!==null){switch(he.$$typeof){case H:return he.key===nt?W(le,K,he,we):null;case B:return he.key===nt?ue(le,K,he,we):null;case ce:return he=ur(he),ae(le,K,he,we)}if(ee(he)||De(he))return nt!==null?null:xe(le,K,he,we,null);if(typeof he.then=="function")return ae(le,K,Pc(he),we);if(he.$$typeof===q)return ae(le,K,Dc(le,he),we);zc(le,he)}return null}function ve(le,K,he,we,nt){if(typeof we=="string"&&we!==""||typeof we=="number"||typeof we=="bigint")return le=le.get(he)||null,D(K,le,""+we,nt);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case H:return le=le.get(we.key===null?he:we.key)||null,W(K,le,we,nt);case B:return le=le.get(we.key===null?he:we.key)||null,ue(K,le,we,nt);case ce:return we=ur(we),ve(le,K,he,we,nt)}if(ee(we)||De(we))return le=le.get(he)||null,xe(K,le,we,nt,null);if(typeof we.then=="function")return ve(le,K,he,Pc(we),nt);if(we.$$typeof===q)return ve(le,K,he,Dc(K,we),nt);zc(K,we)}return null}function qe(le,K,he,we){for(var nt=null,It=null,ct=K,pt=K=0,Un=null;ct!==null&&pt<he.length;pt++){ct.index>pt?(Un=ct,ct=null):Un=ct.sibling;var jt=ae(le,ct,he[pt],we);if(jt===null){ct===null&&(ct=Un);break}t&&ct&&jt.alternate===null&&n(le,ct),K=f(jt,K,pt),It===null?nt=jt:It.sibling=jt,It=jt,ct=Un}if(pt===he.length)return a(le,ct),Lt&&Xa(le,pt),nt;if(ct===null){for(;pt<he.length;pt++)ct=Re(le,he[pt],we),ct!==null&&(K=f(ct,K,pt),It===null?nt=ct:It.sibling=ct,It=ct);return Lt&&Xa(le,pt),nt}for(ct=r(ct);pt<he.length;pt++)Un=ve(ct,le,pt,he[pt],we),Un!==null&&(t&&(jt=Un.alternate,jt!==null&&ct.delete(jt.key===null?pt:jt.key)),K=f(Un,K,pt),It===null?nt=Un:It.sibling=Un,It=Un);return t&&ct.forEach(function(Fs){return n(le,Fs)}),Lt&&Xa(le,pt),nt}function ot(le,K,he,we){if(he==null)throw Error(s(151));for(var nt=null,It=null,ct=K,pt=K=0,Un=null,jt=he.next();ct!==null&&!jt.done;pt++,jt=he.next()){ct.index>pt?(Un=ct,ct=null):Un=ct.sibling;var Fs=ae(le,ct,jt.value,we);if(Fs===null){ct===null&&(ct=Un);break}t&&ct&&Fs.alternate===null&&n(le,ct),K=f(Fs,K,pt),It===null?nt=Fs:It.sibling=Fs,It=Fs,ct=Un}if(jt.done)return a(le,ct),Lt&&Xa(le,pt),nt;if(ct===null){for(;!jt.done;pt++,jt=he.next())jt=Re(le,jt.value,we),jt!==null&&(K=f(jt,K,pt),It===null?nt=jt:It.sibling=jt,It=jt);return Lt&&Xa(le,pt),nt}for(ct=r(ct);!jt.done;pt++,jt=he.next())jt=ve(ct,le,pt,jt.value,we),jt!==null&&(t&&(Un=jt.alternate,Un!==null&&ct.delete(Un.key===null?pt:Un.key)),K=f(jt,K,pt),It===null?nt=jt:It.sibling=jt,It=jt);return t&&ct.forEach(function(rb){return n(le,rb)}),Lt&&Xa(le,pt),nt}function wt(le,K,he,we){if(typeof he=="object"&&he!==null&&he.type===V&&he.key===null&&he.props.ref===void 0&&(he=he.props.children),typeof he=="object"&&he!==null){switch(he.$$typeof){case H:e:{for(var nt=he.key;K!==null;){if(K.key===nt){if(nt=he.type,nt===V){if(K.tag===7){a(le,K.sibling),we=c(K,he.props.children),Ss(we,he),we.return=le,le=we;break e}}else if(K.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===ce&&ur(nt)===K.type){a(le,K.sibling),we=c(K,he.props),Ss(we,he),we.return=le,le=we;break e}a(le,K);break}else n(le,K);K=K.sibling}he.type===V?(we=ir(he.props.children,le.mode,we,he.key),Ss(we,he),we.return=le,le=we):(we=Tc(he.type,he.key,he.props,null,le.mode,we),Ss(we,he),we.return=le,le=we)}return S(le);case B:e:{for(nt=he.key;K!==null;){if(K.key===nt)if(K.tag===4&&K.stateNode.containerInfo===he.containerInfo&&K.stateNode.implementation===he.implementation){a(le,K.sibling),we=c(K,he.children||[]),we.return=le,le=we;break e}else{a(le,K);break}else n(le,K);K=K.sibling}we=rd(he,le.mode,we),we.return=le,le=we}return S(le);case ce:return he=ur(he),wt(le,K,he,we)}if(ee(he))return qe(le,K,he,we);if(De(he)){if(nt=De(he),typeof nt!="function")throw Error(s(150));return he=nt.call(he),ot(le,K,he,we)}if(typeof he.then=="function")return wt(le,K,Pc(he),we);if(he.$$typeof===q)return wt(le,K,Dc(le,he),we);zc(le,he)}return typeof he=="string"&&he!==""||typeof he=="number"||typeof he=="bigint"?(he=""+he,K!==null&&K.tag===6?(a(le,K.sibling),we=c(K,he),we.return=le,le=we):(a(le,K),we=sd(he,le.mode,we),we.return=le,le=we),S(le)):a(le,K)}return function(le,K,he,we){try{dl=0;var nt=wt(le,K,he,we);return Wr=null,nt}catch(ct){if(ct===Xr||ct===Uc)throw ct;var It=Mi(29,ct,null,le.mode);return It.lanes=we,It.return=le,It}finally{}}}var dr=cg(!0),ug=cg(!1),ys=!1;function gd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vd(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ms(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function bs(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Yt&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Ec(t),q0(t,null,a),n}return bc(t,r,n,a),Ec(t)}function hl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,_i(t,a)}}function xd(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var _d=!1;function pl(){if(_d){var t=jr;if(t!==null)throw t}}function ml(t,n,a,r){_d=!1;var c=t.updateQueue;ys=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,D=c.shared.pending;if(D!==null){c.shared.pending=null;var W=D,ue=W.next;W.next=null,S===null?f=ue:S.next=ue,S=W;var xe=t.alternate;xe!==null&&(xe=xe.updateQueue,D=xe.lastBaseUpdate,D!==S&&(D===null?xe.firstBaseUpdate=ue:D.next=ue,xe.lastBaseUpdate=W))}if(f!==null){var Re=c.baseState;S=0,xe=ue=W=null,D=f;do{var ae=D.lane&-536870913,ve=ae!==D.lane;if(ve?(zt&ae)===ae:(r&ae)===ae){ae!==0&&ae===lr&&(_d=!0),xe!==null&&(xe=xe.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});e:{var qe=t,ot=D;ae=n;var wt=a;switch(ot.tag){case 1:if(qe=ot.payload,typeof qe=="function"){Re=qe.call(wt,Re,ae);break e}Re=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=ot.payload,ae=typeof qe=="function"?qe.call(wt,Re,ae):qe,ae==null)break e;Re=y({},Re,ae);break e;case 2:ys=!0}}ae=D.callback,ae!==null&&(t.flags|=64,ve&&(t.flags|=8192),ve=c.callbacks,ve===null?c.callbacks=[ae]:ve.push(ae))}else ve={lane:ae,tag:D.tag,payload:D.payload,callback:D.callback,next:null},xe===null?(ue=xe=ve,W=Re):xe=xe.next=ve,S|=ae;if(D=D.next,D===null){if(D=c.shared.pending,D===null)break;ve=D,D=ve.next,ve.next=null,c.lastBaseUpdate=ve,c.shared.pending=null}}while(!0);xe===null&&(W=Re),c.baseState=W,c.firstBaseUpdate=ue,c.lastBaseUpdate=xe,f===null&&(c.shared.lanes=0),Ns|=S,t.lanes=S,t.memoizedState=Re}}function fg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function dg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)fg(a[t],n)}var Es=Ke(null),Ic=Ke(0);function hg(t,n){t=Ja,rt(Ic,t),rt(Es,n),Ja=t|n.baseLanes}function Sd(){rt(Ic,Ja),rt(Es,Es.current)}function yd(){Ja=Ic.current,ut(Es),ut(Ic)}var Zn=Ke(null),ii=null;function Ts(t){var n=t.alternate;rt(Qn,Qn.current&1),rt(Zn,t),ii===null&&(n===null||Es.current!==null||n.memoizedState!==null)&&(ii=t)}function Md(t){rt(Qn,Qn.current),rt(Zn,t),ii===null&&(ii=t)}function pg(t){t.tag===22?(rt(Qn,Qn.current),rt(Zn,t),ii===null&&(ii=t)):As()}function As(){rt(Qn,Qn.current),rt(Zn,Zn.current)}function Li(t){ut(Zn),ii===t&&(ii=null),ut(Qn)}var Qn=Ke(0);function gl(t,n){rt(Zn,Zn.current),rt(Qn,n)}function bd(t){ut(Qn),ut(Zn),ii===t&&(ii=null)}function Bc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Xh(a)||Wh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ya=0,Ct=null,on=null,Dn=null,Fc=!1,qr=!1,hr=!1,Hc=0,vl=0,Yr=null,Cy=0;function An(){throw Error(s(321))}function Ed(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Di(t[a],n[a]))return!1;return!0}function Td(t,n,a,r,c,f){return Ya=f,Ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,re.H=t===null||t.memoizedState===null?Kg:Jg,hr=!1,f=a(r,c),hr=!1,qr&&(f=gg(n,a,r,c)),mg(t),f}function mg(t){re.H=qc;var n=on!==null&&on.next!==null;if(Ya=0,Dn=on=Ct=null,Fc=!1,vl=0,Yr=null,n)throw Error(s(300));t===null||Ln||(t=t.dependencies,t!==null&&Nc(t)&&(Ln=!0))}function gg(t,n,a,r){Ct=t;var c=0;do{if(qr&&(Yr=null),vl=0,qr=!1,25<=c)throw Error(s(301));if(c+=1,Dn=on=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}re.H=Py,f=n(a,r)}while(qr);return f}function wy(){var t=re.H,n=t.useState()[0];return n=typeof n.then=="function"?xl(n):n,t=t.useState()[0],(on!==null?on.memoizedState:null)!==t&&(Ct.flags|=1024),n}function Ad(){var t=Hc!==0;return Hc=0,t}function Cd(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function wd(t){if(Fc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Fc=!1}Ya=0,Dn=on=Ct=null,qr=!1,vl=Hc=0,Yr=null}function li(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Dn===null?Ct.memoizedState=Dn=t:Dn=Dn.next=t,Dn}function Rn(){if(on===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=on.next;var n=Dn===null?Ct.memoizedState:Dn.next;if(n!==null)Dn=n,on=t;else{if(t===null)throw Ct.alternate===null?Error(s(467)):Error(s(310));on=t,t={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},Dn===null?Ct.memoizedState=Dn=t:Dn=Dn.next=t}return Dn}function Gc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xl(t){var n=vl;return vl+=1,Yr===null&&(Yr=[]),t=rg(Yr,t,n),n=Ct,(Dn===null?n.memoizedState:Dn.next)===null&&(n=n.alternate,re.H=n===null||n.memoizedState===null?Kg:Jg),t}function kc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return xl(t);if(t.$$typeof===se)return;if(t.$$typeof===q)return Yn(t)}throw Error(s(438,String(t)))}function Rd(t){var n=null,a=Ct.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Ct.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Gc(),Ct.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=lt;return n.index++,a}function Za(t,n){return typeof n=="function"?n(t):n}function Vc(t){var n=Rn();return Nd(n,on,t)}function Nd(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var D=S=null,W=null,ue=n,xe=!1;do{var Re=ue.lane&-536870913;if(Re!==ue.lane?(zt&Re)===Re:(Ya&Re)===Re){var ae=ue.revertLane;if(ae===0)W!==null&&(W=W.next={lane:0,revertLane:0,gesture:null,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),Re===lr&&(xe=!0);else if((Ya&ae)===ae){ue=ue.next,ae===lr&&(xe=!0);continue}else Re={lane:0,revertLane:ue.revertLane,gesture:null,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null},W===null?(D=W=Re,S=f):W=W.next=Re,Ct.lanes|=ae,Ns|=ae;Re=ue.action,hr&&a(f,Re),f=ue.hasEagerState?ue.eagerState:a(f,Re)}else ae={lane:Re,revertLane:ue.revertLane,gesture:ue.gesture,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null},W===null?(D=W=ae,S=f):W=W.next=ae,Ct.lanes|=Re,Ns|=Re;ue=ue.next}while(ue!==null&&ue!==n);if(W===null?S=f:W.next=D,!Di(f,t.memoizedState)&&(Ln=!0,xe&&(a=jr,a!==null)))throw a;t.memoizedState=f,t.baseState=S,t.baseQueue=W,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Dd(t){var n=Rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=t(f,S.action),S=S.next;while(S!==c);Di(f,n.memoizedState)||(Ln=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function vg(t,n,a){var r=Ct,c=Rn(),f=Lt;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Di((on||c).memoizedState,a);if(S&&(c.memoizedState=a,Ln=!0),c=c.queue,Od(Sg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||S||Dn!==null&&(Dn.memoizedState.tag&1)!==0,Zr(t?9:8,{destroy:void 0},_g.bind(null,r,c,a,n),null),t){if(r.flags|=2048,un===null)throw Error(s(349));f||(Ya&127)!==0||xg(r,n,a)}return a}function xg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Ct.updateQueue,n===null?(n=Gc(),Ct.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function _g(t,n,a,r){n.value=a,n.getSnapshot=r,yg(n)&&Mg(t)}function Sg(t,n,a){return a(function(){yg(n)&&Mg(t)})}function yg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Di(t,a)}catch{return!0}}function Mg(t){var n=nr(t,2);n!==null&&Ai(n,t,2)}function Ld(t){var n=li();if(typeof t=="function"){var a=t;if(t=a(),hr){ze(!0);try{a()}finally{ze(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:t},n}function bg(t,n,a,r){return t.baseState=a,Nd(t,on,typeof r=="function"?r:Za)}function Ry(t,n,a,r,c){if(Wc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};re.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Eg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Eg(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=re.T,S={};S.types=f!==null?f.types:null,re.T=S;try{var D=a(c,r),W=re.S;W!==null&&W(S,D),Tg(t,n,D)}catch(ue){Ud(t,n,ue)}finally{f!==null&&S.types!==null&&(f.types=S.types),re.T=f}}else try{f=a(c,r),Tg(t,n,f)}catch(ue){Ud(t,n,ue)}}function Tg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Ag(t,n,r)},function(r){return Ud(t,n,r)}):Ag(t,n,a)}function Ag(t,n,a){n.status="fulfilled",n.value=a,Cg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Eg(t,a)))}function Ud(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Cg(n),n=n.next;while(n!==r)}t.action=null}function Cg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function wg(t,n){return n}function Rg(t,n){if(Lt){var a=un.formState;if(a!==null){e:{var r=Ct;if(Lt){if(pn){t:{for(var c=pn,f=Ji;c.nodeType!==8;){if(!f){c=null;break t}if(c=ea(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){pn=ea(c.nextSibling),r=c.data==="F!";break e}}xs(r)}r=!1}r&&(n=a[0])}}return a=li(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wg,lastRenderedState:n},a.queue=r,a=Yg.bind(null,Ct,r),r.dispatch=a,r=Ld(!1),f=Fd.bind(null,Ct,!1,r.queue),r=li(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Ry.bind(null,Ct,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Ng(t){var n=Rn();return Dg(n,on,t)}function Dg(t,n,a){if(n=Nd(t,n,wg)[0],t=Vc(Za)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=xl(n)}catch(S){throw S===Xr?Uc:S}else r=n;n=Rn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(Ct.flags|=2048,Zr(9,{destroy:void 0},Ny.bind(null,c,a),null)),[r,f,t]}function Ny(t,n){t.action=n}function Lg(t){var n=Rn(),a=on;if(a!==null)return Dg(n,a,t);Rn(),n=n.memoizedState,a=Rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Zr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=Ct.updateQueue,n===null&&(n=Gc(),Ct.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Ug(){return Rn().memoizedState}function jc(t,n,a,r){var c=li();Ct.flags|=t,c.memoizedState=Zr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Xc(t,n,a,r){var c=Rn();r=r===void 0?null:r;var f=c.memoizedState.inst;on!==null&&r!==null&&Ed(r,on.memoizedState.deps)?c.memoizedState=Zr(n,f,a,r):(Ct.flags|=t,c.memoizedState=Zr(1|n,f,a,r))}function Og(t,n){jc(8390656,8,t,n)}function Od(t,n){Xc(2048,8,t,n)}function Dy(t){Ct.flags|=4;var n=Ct.updateQueue;if(n===null)n=Gc(),Ct.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Pg(t){var n=Rn().memoizedState;return Dy({ref:n,nextImpl:t}),function(){if((Yt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function zg(t,n){return Xc(4,2,t,n)}function Ig(t,n){return Xc(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Fg(t,n,a){a=a!=null?a.concat([t]):null,Xc(4,4,Bg.bind(null,n,t),a)}function Pd(){}function Hg(t,n){var a=Rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Ed(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Gg(t,n){var a=Rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Ed(n,r[1]))return r[0];if(r=t(),hr){ze(!0);try{t()}finally{ze(!1)}}return a.memoizedState=[r,n],r}function zd(t,n,a){return a===void 0||(Ya&1073741824)!==0&&(zt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Kv(),Ct.lanes|=t,Ns|=t,a)}function kg(t,n,a,r){return Di(a,n)?a:Es.current!==null?(t=zd(t,a,r),Di(t,n)||(Ln=!0),t):(Ya&106)===0||(Ya&1073741824)!==0&&(zt&261930)===0?(Ln=!0,t.memoizedState=a):(t=Kv(),Ct.lanes|=t,Ns|=t,n)}function Vg(t,n,a,r,c){var f=Ue.p;Ue.p=f!==0&&8>f?f:8;var S=re.T,D={};D.types=S!==null?S.types:null,re.T=D,Fd(t,!1,n,a);try{var W=c(),ue=re.S;if(ue!==null&&ue(D,W),W!==null&&typeof W=="object"&&typeof W.then=="function"){var xe=Ay(W,r);_l(t,n,xe,zi(t))}else _l(t,n,r,zi(t))}catch(Re){_l(t,n,{then:function(){},status:"rejected",reason:Re},zi())}finally{Ue.p=f,S!==null&&D.types!==null&&(S.types=D.types),re.T=S}}function Ly(){}function Id(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=jg(t).queue;Vg(t,c,n,$e,a===null?Ly:function(){return Xg(t),a(r)})}function jg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:$e,baseState:$e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:$e},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Xg(t){var n=jg(t);n.next===null&&(n=t.alternate.memoizedState),_l(t,n.next.queue,{},zi())}function Bd(){return Yn(mo)}function Wg(){return Rn().memoizedState}function qg(){return Rn().memoizedState}function Uy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=zi();t=Ms(a);var r=bs(n,t,a);r!==null&&(Ai(r,n,a),hl(r,n,a)),n={cache:dd()},t.payload=n;return}n=n.return}}function Oy(t,n,a){var r=zi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Wc(t)?Zg(n,a):(a=id(t,n,a,r),a!==null&&(Ai(a,t,r),Qg(a,n,r)))}function Yg(t,n,a){var r=zi();_l(t,n,a,r)}function _l(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Wc(t))Zg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,D=f(S,a);if(c.hasEagerState=!0,c.eagerState=D,Di(D,S))return bc(t,n,c,0),un===null&&Mc(),!1}catch{}finally{}if(a=id(t,n,c,r),a!==null)return Ai(a,t,r),Qg(a,n,r),!0}return!1}function Fd(t,n,a,r){if(r={lane:2,revertLane:Rh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Wc(t)){if(n)throw Error(s(479))}else n=id(t,a,r,2),n!==null&&Ai(n,t,2)}function Wc(t){var n=t.alternate;return t===Ct||n!==null&&n===Ct}function Zg(t,n){qr=Fc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Qg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,_i(t,a)}}var qc={readContext:Yn,use:kc,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useLayoutEffect:An,useInsertionEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useSyncExternalStore:An,useId:An,useHostTransitionStatus:An,useFormState:An,useActionState:An,useOptimistic:An,useMemoCache:An,useCacheRefresh:An,useEffectEvent:An},Kg={readContext:Yn,use:kc,useCallback:function(t,n){return li().memoizedState=[t,n===void 0?null:n],t},useContext:Yn,useEffect:Og,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,jc(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return jc(4194308,4,t,n)},useInsertionEffect:function(t,n){jc(4,2,t,n)},useMemo:function(t,n){var a=li();n=n===void 0?null:n;var r=t();if(hr){ze(!0);try{t()}finally{ze(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=li();if(a!==void 0){var c=a(n);if(hr){ze(!0);try{a(n)}finally{ze(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=Oy.bind(null,Ct,t),[r.memoizedState,t]},useRef:function(t){var n=li();return t={current:t},n.memoizedState=t},useState:function(t){t=Ld(t);var n=t.queue,a=Yg.bind(null,Ct,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Pd,useDeferredValue:function(t,n){var a=li();return zd(a,t,n)},useTransition:function(){var t=Ld(!1);return t=Vg.bind(null,Ct,t.queue,!0,!1),li().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=Ct,c=li();if(Lt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),un===null)throw Error(s(349));(zt&127)!==0||xg(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Og(Sg.bind(null,r,f,t),[t]),r.flags|=2048,Zr(9,{destroy:void 0},_g.bind(null,r,f,a,n),null),a},useId:function(){var t=li(),n=un.identifierPrefix;if(Lt){var a=ba,r=Ma;a=(r&~(1<<32-Ze(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Hc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Cy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Bd,useFormState:Rg,useActionState:Rg,useOptimistic:function(t){var n=li();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Fd.bind(null,Ct,!0,a),a.dispatch=n,[t,n]},useMemoCache:Rd,useCacheRefresh:function(){return li().memoizedState=Uy.bind(null,Ct)},useEffectEvent:function(t){var n=li(),a={impl:t};return n.memoizedState=a,function(){if((Yt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Jg={readContext:Yn,use:kc,useCallback:Hg,useContext:Yn,useEffect:Od,useImperativeHandle:Fg,useInsertionEffect:zg,useLayoutEffect:Ig,useMemo:Gg,useReducer:Vc,useRef:Ug,useState:function(){return Vc(Za)},useDebugValue:Pd,useDeferredValue:function(t,n){var a=Rn();return kg(a,on.memoizedState,t,n)},useTransition:function(){var t=Vc(Za)[0],n=Rn().memoizedState;return[typeof t=="boolean"?t:xl(t),n]},useSyncExternalStore:vg,useId:Wg,useHostTransitionStatus:Bd,useFormState:Ng,useActionState:Ng,useOptimistic:function(t,n){var a=Rn();return bg(a,on,t,n)},useMemoCache:Rd,useCacheRefresh:qg,useEffectEvent:Pg},Py={readContext:Yn,use:kc,useCallback:Hg,useContext:Yn,useEffect:Od,useImperativeHandle:Fg,useInsertionEffect:zg,useLayoutEffect:Ig,useMemo:Gg,useReducer:Dd,useRef:Ug,useState:function(){return Dd(Za)},useDebugValue:Pd,useDeferredValue:function(t,n){var a=Rn();return on===null?zd(a,t,n):kg(a,on.memoizedState,t,n)},useTransition:function(){var t=Dd(Za)[0],n=Rn().memoizedState;return[typeof t=="boolean"?t:xl(t),n]},useSyncExternalStore:vg,useId:Wg,useHostTransitionStatus:Bd,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=Rn();return on!==null?bg(a,on,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Rd,useCacheRefresh:qg,useEffectEvent:Pg};function Hd(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Gd={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=zi(),c=Ms(r);c.payload=n,a!=null&&(c.callback=a),n=bs(t,c,r),n!==null&&(Ai(n,t,r),hl(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=zi(),c=Ms(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=bs(t,c,r),n!==null&&(Ai(n,t,r),hl(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=zi(),r=Ms(a);r.tag=2,n!=null&&(r.callback=n),n=bs(t,r,a),n!==null&&(Ai(n,t,a),hl(n,t,a))}};function $g(t,n,a,r,c,f,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!sl(a,r)||!sl(c,f):!0}function ev(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Gd.enqueueReplaceState(n,n.state,null)}function pr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function tv(t){yc(t)}function nv(t){console.error(t)}function iv(t){yc(t)}function Yc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function av(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function kd(t,n,a){return a=Ms(a),a.tag=3,a.payload={element:null},a.callback=function(){Yc(t,n)},a}function sv(t){return t=Ms(t),t.tag=3,t}function rv(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){av(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){av(n,a,r),typeof c!="function"&&(Ds===null?Ds=new Set([this]):Ds.add(this));var D=r.stack;this.componentDidCatch(r.value,{componentStack:D!==null?D:""})})}function zy(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&rr(n,a,c,!0),a=Zn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ii===null?mu():a.alternate===null&&Cn===0&&(Cn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===Oc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ah(t,r,c)),!1;case 22:return a.flags|=65536,r===Oc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ah(t,r,c)),!1}throw Error(s(435,a.tag))}return Ah(t,r,c),mu(),!1}if(Lt)return n=Zn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==ld&&(t=Error(s(422),{cause:r}),ll(Zi(t,a)))):(r!==ld&&(n=Error(s(423),{cause:r}),ll(Zi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Zi(r,a),c=kd(t.stateNode,r,c),xd(t,c),Cn!==4&&(Cn=2)),!1;var f=Error(s(520),{cause:r});if(f=Zi(f,a),Cl===null?Cl=[f]:Cl.push(f),Cn!==4&&(Cn=2),n===null)return!0;r=Zi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=kd(a.stateNode,r,t),xd(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ds===null||!Ds.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=sv(c),rv(c,t,a,r),xd(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Vd=Error(s(461)),Ln=!1;function zn(t,n,a,r){n.child=t===null?ug(n,null,a,r):dr(n,t.child,a,r)}function ov(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var D in r)D!=="ref"&&(S[D]=r[D])}else S=r;return or(n),r=Td(t,n,a,S,f,c),D=Ad(),t!==null&&!Ln?(Cd(t,n,c),Qa(t,n,c)):(Lt&&D&&Cc(n),n.flags|=1,zn(t,n,r,c),n.child)}function lv(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!ad(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,cv(t,n,f,r,c)):(t=Tc(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Kd(t,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:sl,a(S,r)&&t.ref===n.ref)return Qa(t,n,c)}return n.flags|=1,t=ja(f,r),t.ref=n.ref,t.return=n,n.child=t}function cv(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(sl(f,r)&&t.ref===n.ref)if(Ln=!1,n.pendingProps=r=f,Kd(t,c))(t.flags&131072)!==0&&(Ln=!0);else return n.lanes=t.lanes,Qa(t,n,c)}return jd(t,n,a,r,c)}function uv(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return fv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Lc(n,f!==null?f.cachePool:null),f!==null?hg(n,f):Sd(),pg(n);else return r=n.lanes=536870912,fv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Lc(n,f.cachePool),hg(n,f),As(),n.memoizedState=null):(t!==null&&Lc(n,null),Sd(),As());return zn(t,n,c,a),n.child}function Sl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function fv(t,n,a,r,c){var f=pd();return f=f===null?null:{parent:Nn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Lc(n,null),Sd(),pg(n),t!==null&&rr(t,n,r,!0),n.childLanes=c,null}function Zc(t,n){return n=Qc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function dv(t,n,a){return dr(n,t.child,null,a),t=Zc(n,n.pendingProps),t.flags|=2,Li(n),n.memoizedState=null,t}function Iy(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Lt){if(r.mode==="hidden")return t=Zc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Sl(null,t);if(Md(n),(t=pn)?(t=Bx(t,Ji),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:gs!==null?{id:Ma,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},a=Z0(t),a.return=n,n.child=a,kn=n,pn=null)):t=null,t===null)throw xs(n);return n.lanes=536870912,null}return Zc(n,r)}var f=t.memoizedState;if(f!==null){var S=f.dehydrated;if(Md(n),c)if(n.flags&256)n.flags&=-257,n=dv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Ln||rr(t,n,a,!1),c=(a&t.childLanes)!==0,Ln||c){if(Es.current===null){if(r=un,r!==null&&(S=Si(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,nr(t,S),Ai(r,t,S),Vd;mu()}n=dv(t,n,a)}else t=f.treeContext,pn=ea(S.nextSibling),kn=n,Lt=!0,vs=null,Ji=!1,t!==null&&J0(n,t),n=Zc(n,r),n.flags|=134221824;return n}return t=ja(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Qr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function jd(t,n,a,r,c){return or(n),a=Td(t,n,a,r,void 0,c),r=Ad(),t!==null&&!Ln?(Cd(t,n,c),Qa(t,n,c)):(Lt&&r&&Cc(n),n.flags|=1,zn(t,n,a,c),n.child)}function hv(t,n,a,r,c,f){return or(n),n.updateQueue=null,a=gg(n,r,a,c),mg(t),r=Ad(),t!==null&&!Ln?(Cd(t,n,f),Qa(t,n,f)):(Lt&&r&&Cc(n),n.flags|=1,zn(t,n,a,f),n.child)}function pv(t,n,a,r,c){if(or(n),n.stateNode===null){var f=Hr,S=a.contextType;typeof S=="object"&&S!==null&&(f=Yn(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Gd,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},gd(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?Yn(S):Hr,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Hd(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&Gd.enqueueReplaceState(f,f.state,null),ml(n,r,f,c),pl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var D=n.memoizedProps,W=pr(a,D);f.props=W;var ue=f.context,xe=a.contextType;S=Hr,typeof xe=="object"&&xe!==null&&(S=Yn(xe));var Re=a.getDerivedStateFromProps;xe=typeof Re=="function"||typeof f.getSnapshotBeforeUpdate=="function",D=n.pendingProps!==D,xe||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(D||ue!==S)&&ev(n,f,r,S),ys=!1;var ae=n.memoizedState;f.state=ae,ml(n,r,f,c),pl(),ue=n.memoizedState,D||ae!==ue||ys?(typeof Re=="function"&&(Hd(n,a,Re,r),ue=n.memoizedState),(W=ys||$g(n,a,W,r,ae,ue,S))?(xe||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=ue),f.props=r,f.state=ue,f.context=S,r=W):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,vd(t,n),S=n.memoizedProps,xe=pr(a,S),f.props=xe,Re=n.pendingProps,ae=f.context,ue=a.contextType,W=Hr,typeof ue=="object"&&ue!==null&&(W=Yn(ue)),D=a.getDerivedStateFromProps,(ue=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==Re||ae!==W)&&ev(n,f,r,W),ys=!1,ae=n.memoizedState,f.state=ae,ml(n,r,f,c),pl();var ve=n.memoizedState;S!==Re||ae!==ve||ys||t!==null&&t.dependencies!==null&&Nc(t.dependencies)?(typeof D=="function"&&(Hd(n,a,D,r),ve=n.memoizedState),(xe=ys||$g(n,a,xe,r,ae,ve,W)||t!==null&&t.dependencies!==null&&Nc(t.dependencies))?(ue||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ve,W),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ve,W)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&ae===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&ae===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ve),f.props=r,f.state=ve,f.context=W,r=xe):(typeof f.componentDidUpdate!="function"||S===t.memoizedProps&&ae===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&ae===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Qr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=dr(n,t.child,null,c),n.child=dr(n,null,a,c)):zn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Qa(t,n,c),t}function mv(t,n,a,r){return ar(),n.flags|=256,zn(t,n,a,r),n.child}var Xd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wd(t){return{baseLanes:t,cachePool:ag()}}function qd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Pi),t}function gv(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=t!==null&&t.memoizedState===null?!1:(Qn.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(Lt){if(c?Ts(n):As(),(t=pn)?(t=Bx(t,Ji),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:gs!==null?{id:Ma,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},a=Z0(t),a.return=n,n.child=a,kn=n,pn=null)):t=null,t===null)throw xs(n);return Wh(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(As(),c=n.mode,f=Qc({mode:"hidden",children:f},c),r=ir(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Wd(a),r.childLanes=qd(t,S,a),n.memoizedState=Xd,Sl(null,r)):(Ts(n),Yd(n,f))}var D=t.memoizedState;if(D!==null){var W=D.dehydrated;if(W!==null)return By(t,n,f,S,r,W,D,a)}return c?(As(),c=r.fallback,f=n.mode,D=t.child,W=D.sibling,r=ja(D,{mode:"hidden",children:r.children}),r.subtreeFlags=D.subtreeFlags&1206910976,W!==null?c=ja(W,c):(c=ir(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Sl(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Wd(a):(f=c.cachePool,f!==null?(D=Nn._currentValue,f=f.parent!==D?{parent:D,pool:D}:f):f=ag(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=qd(t,S,a),n.memoizedState=Xd,Sl(t.child,r)):(Ts(n),a=t.child,t=a.sibling,a=ja(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=a,n.memoizedState=null,a)}function Yd(t,n){return n=Qc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Qc(t,n){return t=Mi(22,t,null,n),t.lanes=0,t}function Kc(t,n,a){return dr(n,t.child,null,a),t=Yd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function By(t,n,a,r,c,f,S,D){if(a)return n.flags&256?(Ts(n),n.flags&=-257,Kc(t,n,D)):n.memoizedState!==null?(As(),n.child=t.child,n.flags|=128,null):(As(),f=c.fallback,S=n.mode,c=Qc({mode:"visible",children:c.children},S),f=ir(f,S,D,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,dr(n,t.child,null,D),c=n.child,c.memoizedState=Wd(D),c.childLanes=qd(t,r,D),n.memoizedState=Xd,Sl(null,c));if(Ts(n),Wh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var W=r.dgst;return r=W,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,ll({value:c,source:null,stack:null})),Kc(t,n,D)}if(Ln||rr(t,n,D,!1),r=(D&t.childLanes)!==0,Ln||r){if(Es.current!==null)return Kc(t,n,D);if(r=un,r!==null&&(c=Si(r,D),c!==0&&c!==S.retryLane))throw S.retryLane=c,nr(t,c),Ai(r,t,c),Vd;return Xh(f)||mu(),Kc(t,n,D)}return Xh(f)?(n.flags|=192,n.child=t.child,null):(t=S.treeContext,pn=ea(f.nextSibling),kn=n,Lt=!0,vs=null,Ji=!1,t!==null&&J0(n,t),n=Yd(n,c.children),n.flags|=134221824,n)}function vv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Rc(t.return,n,a)}function xv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Bc(a)===null&&(n=t),t=t.sibling}return n}function Jc(t,n,a,r,c,f){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function Zd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Qd(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var S=Qn.current;if(n.flags&128)return gl(n,S),null;var D=(S&2)!==0;if(D?(S=S&1|2,n.flags|=128):S&=1,gl(n,S),c==="backwards"&&t!==null?(Zd(t),zn(t,n,r,a),Zd(t)):zn(t,n,r,a),r=Lt?ol:0,!D&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&vv(t,a,n);else if(t.tag===19)vv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=xv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Zd(n)),Jc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Bc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Jc(n,!0,a,null,f,r);break;case"together":Jc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=xv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Jc(n,!1,c,a,f,r)}return n.child}function _v(t,n,a){var r=n.pendingProps;return _s(n,n.type,r.value),zn(t,n,r.children,a),n.child}function Qa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ns|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(rr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ja(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ja(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Kd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Nc(t)))}function Fy(t,n,a){switch(n.tag){case 3:dn(n,n.stateNode.containerInfo),_s(n,Nn,t.memoizedState.cache),ar();break;case 27:case 5:wn(n);break;case 4:dn(n,n.stateNode.containerInfo);break;case 10:_s(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Md(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ts(n),n.flags|=128,null;r=rr(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?gv(t,n,a):(Ts(n),t=Qa(t,n,a),t!==null?t.sibling:null)}Ts(n);break;case 19:if(n.flags&128)return Qd(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(rr(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Qd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),gl(n,Qn.current),r)break;return null;case 22:return n.lanes=0,uv(t,n,a,n.pendingProps);case 24:_s(n,Nn,t.memoizedState.cache)}return Qa(t,n,a)}function Sv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Ln=!0;else{if(!Kd(t,a)&&(n.flags&128)===0)return Ln=!1,Fy(t,n,a);Ln=(t.flags&131072)!==0}else Ln=!1,Lt&&(n.flags&1048576)!==0&&K0(n,ol,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(t=ur(n.elementType),n.type=t,typeof t=="function")ad(t)?(r=pr(t,r),n.tag=1,n=pv(null,n,t,r,a)):(n.tag=0,n=jd(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===j){n.tag=11,n=ov(null,n,t,r,a);break e}else if(c===Z){n.tag=14,n=lv(null,n,t,r,a);break e}else if(c===q){n.tag=10,n.type=t,n=_v(null,n,a);break e}}throw n=Be(t)||t,Error(s(306,n,""))}}return n;case 0:return jd(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=pr(r,n.pendingProps),pv(t,n,r,c,a);case 3:e:{if(dn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,vd(t,n),ml(n,r,null,a);var S=n.memoizedState;if(r=S.cache,_s(n,Nn,r),r!==f.cache&&fd(n,[Nn],a,!0),pl(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=mv(t,n,r,a);break e}else if(r!==c){c=Zi(Error(s(424)),n),ll(c),n=mv(t,n,r,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(pn=ea(t.firstChild),kn=n,Lt=!0,vs=null,Ji=!0,a=ug(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(ar(),r===c){n=Qa(t,n,a);break e}zn(t,n,r,a)}n=n.child}return n;case 26:return Qr(t,n),t===null?(a=Xx(n.type,null,n.pendingProps,null))?n.memoizedState=a:Lt||(n.stateNode=Ex(n.type,n.pendingProps,Rt.current,n)):n.memoizedState=Xx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return wn(n),t===null&&Lt&&(r=n.stateNode=Gx(n.type,n.pendingProps,Rt.current),kn=n,Ji=!0,c=pn,Os(n.type)?(qh=c,pn=ea(r.firstChild)):pn=c),zn(t,n,n.pendingProps.children,a),Qr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Lt&&((c=r=pn)&&(r=UM(r,n.type,n.pendingProps,Ji),r!==null?(n.stateNode=r,kn=n,pn=ea(r.firstChild),Ji=!1,c=!0):c=!1),c||xs(n)),wn(n),c=n.type,f=n.pendingProps,S=t!==null?t.memoizedProps:null,r=f.children,Bh(c,f)?r=null:S!==null&&Bh(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=Td(t,n,wy,null,null,a),mo._currentValue=c),Qr(t,n),zn(t,n,r,a),n.child;case 6:return t===null&&Lt&&((t=a=pn)&&(a=OM(a,n.pendingProps,Ji),a!==null?(n.stateNode=a,kn=n,pn=null,t=!0):t=!1),t||xs(n)),null;case 13:return gv(t,n,a);case 4:return dn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=dr(n,null,r,a):zn(t,n,r,a),n.child;case 11:return ov(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Qr(t,n),zn(t,n,r,a),n.child;case 8:return zn(t,n,n.pendingProps.children,a),n.child;case 12:return zn(t,n,n.pendingProps.children,a),n.child;case 10:return _v(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,or(n),c=Yn(c),r=r(c),n.flags|=1,zn(t,n,r,a),n.child;case 14:return lv(t,n,n.type,n.pendingProps,a);case 15:return cv(t,n,n.type,n.pendingProps,a);case 19:return Qd(t,n,a);case 31:return Iy(t,n,a);case 22:return uv(t,n,a,n.pendingProps);case 24:return or(n),r=Yn(Nn),t===null?(c=pd(),c===null&&(c=un,f=dd(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},gd(n),_s(n,Nn,c)):((t.lanes&a)!==0&&(vd(t,n),ml(n,null,null,a),pl()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),_s(n,Nn,r)):(r=f.cache,_s(n,Nn,r),r!==c.cache&&fd(n,[Nn],a,!0))),zn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Lt&&Cc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Qr(t,n),zn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ka(t){t.flags|=4}function Jd(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Zx(n,r):Zx(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(tx())t.flags|=8192;else throw fr=Oc,md}else t.flags&=-16777217}function yv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qx(n))if(tx())t.flags|=8192;else throw fr=Oc,md}function $c(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ba():536870912,t.lanes|=n,to|=n)}function yl(t,n){if(!Lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function mn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Hy(t,n,a){var r=n.pendingProps;switch(od(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(n),null;case 1:return mn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),qa(Nn),J(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Vr(n)?Ka(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,cd())),mn(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Ka(n),f!==null?(mn(n),yv(n,f)):(mn(n),Jd(n,c,null,r,a))):f?f!==t.memoizedState?(Ka(n),mn(n),yv(n,f)):(mn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ka(n),mn(n),Jd(n,c,t,r,a)),null;case 27:if(Et(n),a=Rt.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ka(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return mn(n),n.subtreeFlags&=-33554433,null}t=Zt.current,Vr(n)?$0(n):(t=Gx(c,r,a),n.stateNode=t,Ka(n))}return mn(n),n.subtreeFlags&=-33554433,null;case 5:if(Et(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ka(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return mn(n),n.subtreeFlags&=-33554433,null}if(f=Zt.current,Vr(n))$0(n);else{var S=Ll(Rt.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(c,{is:r.is}):S.createElement(c)}}f[En]=n,f[qn]=r;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;e:switch(Jn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ka(n)}}return mn(n),n.subtreeFlags&=-33554433,Jd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ka(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Rt.current,Vr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=kn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[En]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Sx(t.nodeValue,a)),t||xs(n,!0)}else t=Ll(t).createTextNode(r),t[En]=n,n.stateNode=t}return mn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Vr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[En]=n}else ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;mn(n),t=!1}else a=cd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Li(n),n):(Li(n),null);if((n.flags&128)!==0)throw Error(s(558))}return mn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Vr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[En]=n}else ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;mn(n),c=!1}else c=cd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Li(n),n):(Li(n),null)}return Li(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),$c(n,n.updateQueue),mn(n),null);case 4:return J(),t===null&&Uh(n.stateNode.containerInfo),n.flags|=67108864,mn(n),null;case 10:return qa(n.type),mn(n),null;case 19:if(bd(n),r=n.memoizedState,r===null)return mn(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)yl(r,!1);else{if(Cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Bc(t),f!==null){for(n.flags|=128,yl(r,!1),t=f.updateQueue,n.updateQueue=t,$c(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Y0(a,t),a=a.sibling;return gl(n,Qn.current&1|2),Lt&&Xa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&$()>fu&&(n.flags|=128,c=!0,yl(r,!1),n.lanes=4194304)}else{if(!c)if(t=Bc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,$c(n,t),yl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Lt)return mn(n),null}else 2*$()-r.renderingStartTime>fu&&a!==536870912&&(n.flags|=128,c=!0,yl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=$(),t.sibling=null,f=Qn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Lt?gl(n,f):(a=f,rt(Zn,n),rt(Qn,a),ii===null&&(ii=n)),Lt&&Xa(n,r.treeForkCount),t}return mn(n),null;case 22:case 23:return Li(n),yd(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(mn(n),n.subtreeFlags&6&&(n.flags|=8192)):mn(n),a=n.updateQueue,a!==null&&$c(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ut(cr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),qa(Nn),mn(n),null;case 25:return null;case 30:return n.flags|=33554432,mn(n),null}throw Error(s(156,n.tag))}function Gy(t,n){switch(od(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return qa(Nn),J(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Et(n),null;case 31:if(n.memoizedState!==null){if(Li(n),n.alternate===null)throw Error(s(340));ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Li(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bd(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return J(),null;case 10:return qa(n.type),null;case 22:case 23:return Li(n),yd(),t!==null&&ut(cr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return qa(Nn),null;case 25:return null;default:return null}}function Mv(t,n){switch(od(n),n.tag){case 3:qa(Nn),J();break;case 26:case 27:case 5:Et(n);break;case 4:J();break;case 31:n.memoizedState!==null&&Li(n);break;case 13:Li(n);break;case 19:bd(n);break;case 10:qa(n.type);break;case 22:case 23:Li(n),yd(),t!==null&&ut(cr);break;case 24:qa(Nn)}}function Ml(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==c)}}catch(D){tn(n,n.return,D)}}function Cs(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var S=r.inst,D=S.destroy;if(D!==void 0){S.destroy=void 0,c=n;var W=a,ue=D;try{ue()}catch(xe){tn(c,W,xe)}}}r=r.next}while(r!==f)}}catch(xe){tn(n,n.return,xe)}}function bv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{dg(n,a)}catch(r){tn(t,t.return,r)}}}function Ev(t,n,a){a.props=pr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){tn(t,n,r)}}function Ea(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=ka(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Dx(f)),r=c.ref;break;case 7:if(t.stateNode===null){var S=new Ii(t);v(t.child,!1,DM,S,void 0,void 0),t.stateNode=S}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(D){tn(t,n,D)}}function Kn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){tn(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){tn(t,n,c)}else a.current=null}function eu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ix(t.stateNode,n[a])}function Tv(t){for(var n=t.return;n!==null&&(eh(n)&&Ix(t.stateNode,n.stateNode),!$d(n));)n=n.return}function bl(t){for(var n=t.return;n!==null&&(eh(n)&&LM(t.stateNode,n.stateNode),!$d(n));)n=n.return}function $d(t){return t.tag===5||t.tag===3||t.tag===27}function eh(t){return t&&t.tag===7&&t.stateNode!==null}function th(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){tn(t,t.return,c)}}function nh(t,n,a){try{var r=t.stateNode;hM(r,t.type,a,n),r[qn]=n}catch(c){tn(t,t.return,c)}}function Av(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Os(t.type)||t.tag===4}function ih(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Av(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Os(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ah(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ya)),eu(t,r),mt=!0;else if(c!==4&&(c===27&&(eu(t,r),r=null,Os(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ah(t,n,a,r),t=t.sibling;t!==null;)ah(t,n,a,r),t=t.sibling}function tu(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),eu(t,r),mt=!0;else if(c!==4&&(c===27&&(eu(t,r),r=null,Os(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(tu(t,n,a,r),t=t.sibling;t!==null;)tu(t,n,a,r),t=t.sibling}function Cv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Jn(n,r,a),n[En]=t,n[qn]=a}catch(f){tn(t,t.return,f)}}var nu=!1,Ui=null;function wv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(nu=!0)}var Ta=null;function Rv(){var t=Ta;return Ta=null,t}var bi=0;function Kr(t,n,a,r,c){return bi=0,Nv(t.child,n,a,r,c)}function Nv(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var S=t.stateNode;if(r!==null){var D=Gh(S);r.push(D),D.view&&(f=!0)}else f||Gh(S).view&&(f=!0);nu=!0,Rx(S,bi===0?n:n+"_"+bi,a),bi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Nv(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function Aa(t,n){for(;t!==null;)t.tag===5?Nx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Aa(t.child,n)),t=t.sibling}function iu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(iu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Va(n.default,n.share),n!=="none"&&(Kr(t,a,n,null,!1)||Aa(t.child,!1))}t=t.sibling}}function sh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=ka(r,a),f=Va(r.default,a.paired?r.share:r.enter);f!=="none"?Kr(t,c,f,null,!1)?(iu(t),a.paired||n||so(t,r.onEnter)):Aa(t.child,!1):iu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sh(t,n),t=t.sibling;else iu(t)}function rh(t){if(Ui!==null&&Ui.size!==0){var n=Ui;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=Va(a.default,a.share);if(f!=="none"&&(Kr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,so(t,a.onShare)):Aa(t.child,!1)),n.delete(r),n.size===0)break}}}rh(t)}t=t.sibling}}}function oh(t){if(t.tag===30){var n=t.memoizedProps,a=ka(n,t.stateNode),r=Ui!==null?Ui.get(a):void 0,c=Va(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Kr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,Ui.delete(a),so(t,n.onShare)):so(t,n.onExit):Aa(t.child,!1)),Ui!==null&&rh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oh(t),t=t.sibling;else Ui!==null&&rh(t)}function Dv(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ka(n,t.stateNode);n=Va(n.default,n.update),t.flags&=-5,n!=="none"&&Kr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Dv(t);t=t.sibling}}function lh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Aa(t.child,!1))}lh(t)}t=t.sibling}}function au(t){if(t.tag===30)t.stateNode.paired=null,Aa(t.child,!1),lh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)au(t),t=t.sibling;else lh(t)}function Lv(t){for(t=t.child;t!==null;)t.tag===30?Aa(t.child,!1):(t.subtreeFlags&33554432)!==0&&Lv(t),t=t.sibling}function ch(t,n,a,r,c,f,S){for(var D=!1;n!==null;){if(n.tag===5){var W=n.stateNode;if(f!==null&&bi<f.length){var ue=f[bi],xe=Gh(W);(ue.view||xe.view)&&(D=!0);var Re;if(Re=(t.flags&4)===0)if(xe.clip)Re=!0;else{Re=ue.rect;var ae=xe.rect;Re=Re.y!==ae.y||Re.x!==ae.x||Re.height!==ae.height||Re.width!==ae.width}Re&&(t.flags|=4),xe.abs?xe=!ue.abs:(ue=ue.rect,xe=xe.rect,xe=ue.height!==xe.height||ue.width!==xe.width),xe&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Rx(W,bi===0?a:a+"_"+bi,c),D&&(t.flags&4)!==0||(Ta===null&&(Ta=[]),Ta.push(W,bi===0?r:r+"_"+bi,n.memoizedProps)),bi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&S?t.flags|=n.flags&32:ch(t,n.child,a,r,c,f,S)&&(D=!0));n=n.sibling}return D}function Uv(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=ka(a,r),f=Va(a.default,a.update),S;S=t.memoizedState,t.memoizedState=null,r=t;var D=t.child;bi=0,c=ch(r,D,c,c,f,S,!1),(t.flags&4)!==0&&c&&so(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Uv(t);t=t.sibling}}var Vn=!1,Kt=!1,Ca=!1,uh=!1,Ov=typeof WeakSet=="function"?WeakSet:Set,jn=null,wa=!1,El=!1,su=!1,fh=!1;function ky(t,n,a){if(t=t.containerInfo,zh=go,t=B0(t),Kf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{r.nodeType,S.nodeType}catch{r=null;break e}var D=0,W=-1,ue=-1,xe=0,Re=0,ae=t,ve=null;t:for(;;){for(var qe;ae!==r||f!==0&&ae.nodeType!==3||(W=D+f),ae!==S||c!==0&&ae.nodeType!==3||(ue=D+c),ae.nodeType===3&&(D+=ae.nodeValue.length),(qe=ae.firstChild)!==null;)ve=ae,ae=qe;for(;;){if(ae===t)break t;if(ve===r&&++xe===f&&(W=D),ve===S&&++Re===c&&(ue=D),(qe=ae.nextSibling)!==null)break;ae=ve,ve=ae.parentNode}ae=qe}r=W===-1||ue===-1?null:{start:W,end:ue}}else r=null}r=r||{start:0,end:0}}else r=null;for(Ih={focusedElem:t,selectionRange:r},go=!1,a=(a&335544064)===a,jn=n,n=a?9270:1024;jn!==null;){if(t=jn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&oh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&wv(t),ru(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&oh(r),ru(a);continue}else if(r!==null&&r.memoizedState!==null){a&&wv(t),ru(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,jn=r):(a&&Dv(t),ru(a))}}Ui=null}function ru(t){for(;jn!==null;){var n=jn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var S=pr(n.type,c);a=f.getSnapshotBeforeUpdate(S,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(D){tn(n,n.return,D)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)jh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":jh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ka(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Va(c.default,c.update),c!=="none"&&Kr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,jn=r;break}jn=n.return}}function Pv(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ra(t,a),r&4&&Ml(5,a);break;case 1:if(Ra(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(S){tn(a,a.return,S)}else{var c=pr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){tn(a,a.return,S)}}r&64&&bv(a),r&512&&Ea(a,a.return);break;case 3:if(Ra(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{dg(t,n)}catch(S){tn(a,a.return,S)}}break;case 27:n===null&&r&4&&Cv(a);case 26:case 5:Ra(t,a),n===null&&r&4&&th(a),r&512&&Ea(a,a.return);break;case 12:Ra(t,a);break;case 31:Ra(t,a),r&4&&Fv(t,a);break;case 13:Ra(t,a),r&4&&Hv(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=eM.bind(null,a),PM(t,a))));break;case 22:if(r=a.memoizedState!==null||Vn,!r){var f=n!==null&&n.memoizedState!==null||Kt;n=Vn,c=Kt,Vn=r,(Kt=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),ha(t,a,r)):Ra(t,a),Vn=n,Kt=c}break;case 30:Ra(t,a),r&512&&Ea(a,a.return);break;case 7:r&512&&Ea(a,a.return);default:Ra(t,a)}}function dh(t,n){for(t=t.child;t!==null;)zv(t,n),t=t.sibling}function zv(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,S=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(W){tn(t,t.return,W)}hh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,mt=!0}catch(W){tn(t,t.return,W)}break;case 18:try{var D=t.stateNode;n?wx(D,!0):wx(t.stateNode,!1)}catch(W){tn(t,t.return,W)}break;case 22:case 23:t.memoizedState===null&&dh(t,n);break;default:dh(t,n)}}function hh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,r=n;switch(a.tag){case 4:zv(a,r);break e;case 22:a.memoizedState===null&&hh(a,r);break e;default:hh(a,r)}}t=t.sibling}}function Iv(t){var n=t.alternate;n!==null&&(t.alternate=null,Iv(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ve(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var xn=null,Ei=!1;function fa(t,n,a){for(a=a.child;a!==null;)Bv(t,n,a),a=a.sibling}function Bv(t,n,a){if(et&&typeof et.onCommitFiberUnmount=="function")try{et.onCommitFiberUnmount(Ye,a)}catch{}switch(a.tag){case 26:Kt||Kn(a,n),fa(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Kt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Kt||Kn(a,n),bl(a);var r=xn,c=Ei;Os(a.type)&&(xn=a.stateNode,Ei=!1),fa(t,n,a),kx(a.stateNode,a.type,a.memoizedProps),xn=r,Ei=c;break;case 5:Kt||Kn(a,n),bl(a);case 6:if(a.tag===6&&bl(a),r=xn,c=Ei,xn=null,fa(t,n,a),xn=r,Ei=c,xn!==null)if(Ei)try{(xn.nodeType===9?xn.body:xn.nodeName==="HTML"?xn.ownerDocument.body:xn).removeChild(a.stateNode),mt=!0}catch(f){tn(a,n,f)}else try{xn.removeChild(a.stateNode),mt=!0}catch(f){tn(a,n,f)}break;case 18:xn!==null&&(Ei?(t=xn,Cx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),vo(t)):Cx(xn,a.stateNode));break;case 4:r=xn,c=Ei,xn=a.stateNode.containerInfo,Ei=!0,fa(t,n,a),xn=r,Ei=c;break;case 0:case 11:case 14:case 15:Cs(2,a,n),Kt||Cs(4,a,n),fa(t,n,a);break;case 1:Kt||(Kn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Ev(a,n,r)),fa(t,n,a);break;case 21:fa(t,n,a);break;case 22:Kt=(r=Kt)||a.memoizedState!==null,fa(t,n,a),Kt=r;break;case 30:Kn(a,n),fa(t,n,a);break;case 7:Kt||Kn(a,n),fa(t,n,a);break;default:fa(t,n,a)}}function Fv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{vo(t)}catch(a){tn(n,n.return,a)}}}function Hv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{vo(t)}catch(a){tn(n,n.return,a)}}function Vy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ov),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ov),n;default:throw Error(s(435,t.tag))}}function ou(t,n){var a=Vy(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=tM.bind(null,t,r);r.then(c,c)}})}function ci(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],S=t,D=n,W=D;e:for(;W!==null;){switch(W.tag){case 27:if(Os(W.type)){xn=W.stateNode,Ei=!1;break e}break;case 5:xn=W.stateNode,Ei=!1;break e;case 3:case 4:xn=W.stateNode.containerInfo,Ei=!0;break e}W=W.return}if(xn===null)throw Error(s(160));Bv(S,D,f),xn=null,Ei=!1,S=f.alternate,S!==null&&(S.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Gv(n,t,a),n=n.sibling}var da=null;function Gv(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var S=r[f];S.ref.impl=S.nextImpl}ci(n,t,a),ui(t),c&4&&(Cs(3,t,t.return),Ml(3,t),Cs(5,t,t.return));break;case 1:ci(n,t,a),ui(t),c&512&&(Kt||r===null||Kn(r,r.return)),c&64&&Vn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=da,ci(n,t,a),ui(t),c&512&&(Kt||r===null||Kn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Vn)t.stateNode=Ex(t.type,t.memoizedProps,n.containerInfo,t);else{e:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ke]||r[En]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Jn(r,n,a),r[En]=t,je(r),n=r;break e;case"link":if(f=Yx("link","href",c).get(n+(a.href||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(S,1);break t}}r=c.createElement(n),Jn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=Yx("meta","content",c).get(n+(a.content||""))){for(S=0;S<f.length;S++)if(r=f[S],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(S,1);break t}}r=c.createElement(n),Jn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[En]=t,je(r),n=r}t.stateNode=n}else Vn||Kh(f,t.type,t.stateNode);else t.stateNode=qx(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Kt||n.parentNode.removeChild(n)):c.count--,a===null?Vn||Kh(f,t.type,t.stateNode):qx(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&nh(t,t.memoizedProps,r.memoizedProps);break;case 27:ci(n,t,a),ui(t),c&512&&(Kt||r===null||Kn(r,r.return)),r!==null&&c&4&&nh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Ca,Ca=!1,ci(n,t,a),Ca=f,ui(t),c&512&&(Kt||r===null||Kn(r,r.return)),t.flags&32){n=t.stateNode;try{Ur(n,""),mt=!0}catch(xe){tn(t,t.return,xe)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,nh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(uh=!0);break;case 6:if(ci(n,t,a),ui(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,mt=!0}catch(xe){tn(t,t.return,xe)}}break;case 3:if(mt=!1,Mu=null,f=da,da=Ul(n.containerInfo),ci(n,t,a),da=f,ui(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{vo(n.containerInfo)}catch(xe){tn(t,t.return,xe)}uh&&(uh=!1,kv(t)),mt=!1;break;case 4:c=Ca,Ca=Vn,r=$s(),f=da,da=Ul(t.stateNode.containerInfo),ci(n,t,a),ui(t),da=f,mt&&El&&(su=!0),mt=r,Ca=c;break;case 12:ci(n,t,a),ui(t);break;case 31:ci(n,t,a),ui(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ou(t,n)));break;case 13:ci(n,t,a),ui(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(uu=$()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ou(t,n)));break;case 22:f=t.memoizedState!==null,S=r!==null&&r.memoizedState!==null;var D=Vn,W=Kt,ue=Ca;Vn=D||f,Ca=ue||f,Kt=W||S,ci(n,t,a),Kt=W,Ca=ue,Vn=D,ui(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||S||Vn||Kt||(n=S||Kt,a=Vn,r=Kt,Vn=f||Vn,Kt=n,ws(t,2),Vn=a,Kt=r),!f&&Ca||dh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ou(t,a))));break;case 19:ci(n,t,a),ui(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ou(t,n)));break;case 30:c&512&&(Kt||r===null||Kn(r,r.return)),c=$s(),f=El,S=(a&335544064)===a,D=t.memoizedProps,El=S&&Va(D.default,D.update)!=="none",ci(n,t,a),ui(t),S&&r!==null&&mt&&(t.flags|=4),El=f,mt=c;break;case 21:break;case 7:c&512&&(Kt||r===null||Kn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:ci(n,t,a),ui(t)}}function ui(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Av(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(eh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if($d(c))break;c=c.return}var S=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var D=a.stateNode,W=ih(t);tu(t,W,D,S);break;case 5:var ue=a.stateNode;a.flags&32&&(Ur(ue,""),a.flags&=-33);var xe=ih(t);tu(t,xe,ue,S);break;case 3:case 4:var Re=a.stateNode.containerInfo,ae=ih(t);ah(t,ae,Re,S);break;default:throw Error(s(161))}}catch(ve){tn(t,t.return,ve)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function kv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;kv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,go=!0,n.reset(),go=!1),t=t.sibling}}function Jr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Vv(n,t),n=n.sibling;else Uv(n)}function Vv(t,n){var a=t.alternate;if(a===null)sh(t,!1);else switch(t.tag){case 3:if(fh=wa=!1,Rv(),Jr(n,t),!wa&&!su){if(t=Ta,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Nx(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fh=!0}Ta=null;break;case 5:Jr(n,t);break;case 4:r=wa,wa=!1,Jr(n,t),wa&&(su=!0),wa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?sh(t,!1):Jr(n,t));break;case 30:r=wa,c=Rv(),wa=!1,Jr(n,t),wa&&(t.flags|=4);var f=t.memoizedProps,S=t.stateNode;n=ka(f,S),S=ka(a.memoizedProps,S);var D=Va(f.default,f.update);D==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,bi=0,n=ch(t,a,n,S,D,f,!0),bi!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(so(t,t.memoizedProps.onUpdate),Ta=c):c!==null&&(c.push.apply(c,Ta),Ta=c),wa=(t.flags&32)!==0?!0:r;break;default:Jr(n,t)}}function Ra(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Pv(t,n.alternate,n),n=n.sibling}function ws(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Cs(4,a,a.return),ws(a,r);break;case 1:Kn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Ev(a,a.return,c),ws(a,r);break;case 27:(r&2)!==0&&kx(a.stateNode,a.type,a.memoizedProps);case 5:Kn(a,a.return),a.tag!==5&&a.tag!==27||bl(a),ws(a,r);break;case 6:bl(a);break;case 26:Kn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Kt||c.parentNode.removeChild(c),ws(a,r);break;case 22:a.memoizedState===null&&ws(a,r);break;case 30:Kn(a,a.return),ws(a,r);break;case 7:Kn(a,a.return);default:ws(a,r)}t=t.sibling}}function ha(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,S=f.flags,D=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:ha(c,f,a),Ml(4,f);break;case 1:if(ha(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(xe){tn(r,r.return,xe)}if(r=f,c=r.updateQueue,c!==null){var W=r.stateNode;try{var ue=c.shared.hiddenCallbacks;if(ue!==null)for(c.shared.hiddenCallbacks=null,c=0;c<ue.length;c++)fg(ue[c],W)}catch(xe){tn(r,r.return,xe)}}D&&S&64&&bv(f),Ea(f,f.return);break;case 27:(a&2)!==0&&Cv(f);case 5:f.tag!==5&&f.tag!==27||Tv(f),ha(c,f,a),D&&r===null&&S&4&&th(f),Ea(f,f.return);break;case 6:Tv(f);break;case 26:W=f.stateNode,f.memoizedState!==null||W===null||Vn||Kh(Ul(W.ownerDocument),f.type,W),ha(c,f,a),D&&r===null&&S&4&&th(f),Ea(f,f.return);break;case 12:ha(c,f,a);break;case 31:ha(c,f,a),D&&S&4&&Fv(c,f);break;case 13:ha(c,f,a),D&&S&4&&Hv(c,f);break;case 22:f.memoizedState===null&&ha(c,f,a),Ea(f,f.return);break;case 30:ha(c,f,a),Ea(f,f.return);break;case 7:Ea(f,f.return);default:ha(c,f,a)}n=n.sibling}}function ph(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&cl(a))}function mh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&cl(t))}function $i(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)jv(t,n,a,r),n=n.sibling;else c&&Lv(n)}function jv(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&au(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:$i(t,n,a,r),f&2048&&Ml(9,n);break;case 1:$i(t,n,a,r);break;case 3:$i(t,n,a,r),c&&fh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&cl(f)));break;case 12:if(f&2048){$i(t,n,a,r),f=n.stateNode;try{var S=n.memoizedProps,D=S.id,W=S.onPostCommit;typeof W=="function"&&W(D,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(ue){tn(n,n.return,ue)}}else $i(t,n,a,r);break;case 31:$i(t,n,a,r);break;case 13:$i(t,n,a,r);break;case 23:break;case 22:S=n.stateNode,D=n.alternate,n.memoizedState!==null?(c&&D!==null&&D.memoizedState===null&&au(D),S._visibility&2?$i(t,n,a,r):Tl(t,n)):(c&&D!==null&&D.memoizedState!==null&&au(n),S._visibility&2?$i(t,n,a,r):(S._visibility|=2,$r(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&ph(D,n);break;case 24:$i(t,n,a,r),f&2048&&mh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Aa(f.child,!0),Aa(n.child,!0))),$i(t,n,a,r);break;default:$i(t,n,a,r)}}function $r(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,S=n,D=a,W=r,ue=S.flags;switch(S.tag){case 0:case 11:case 15:$r(f,S,D,W,c),Ml(8,S);break;case 23:break;case 22:var xe=S.stateNode;S.memoizedState!==null?xe._visibility&2?$r(f,S,D,W,c):Tl(f,S):(xe._visibility|=2,$r(f,S,D,W,c)),c&&ue&2048&&ph(S.alternate,S);break;case 24:$r(f,S,D,W,c),c&&ue&2048&&mh(S.alternate,S);break;default:$r(f,S,D,W,c)}n=n.sibling}}function Tl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Tl(a,r),c&2048&&ph(r.alternate,r);break;case 24:Tl(a,r),c&2048&&mh(r.alternate,r);break;default:Tl(a,r)}n=n.sibling}}var mr=8192;function gr(t,n,a){if(t.subtreeFlags&mr)for(t=t.child;t!==null;)Xv(t,n,a),t=t.sibling}function Xv(t,n,a){switch(t.tag){case 26:gr(t,n,a),t.flags&mr&&(t.memoizedState!==null?ZM(a,da,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Jx(a,t)));break;case 5:gr(t,n,a),t.flags&mr&&(t=t.stateNode,(n&335544128)===n&&Jx(a,t));break;case 3:case 4:var r=da;da=Ul(t.stateNode.containerInfo),gr(t,n,a),da=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=mr,mr=16777216,gr(t,n,a),mr=r):gr(t,n,a));break;case 30:if((t.flags&mr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,Ui===null&&(Ui=new Map),Ui.set(r,c)}gr(t,n,a);break;default:gr(t,n,a)}}function Wv(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Al(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];jn=r,Yv(r,t)}Wv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)qv(t),t=t.sibling}function qv(t){switch(t.tag){case 0:case 11:case 15:Al(t),t.flags&2048&&Cs(9,t,t.return);break;case 3:Al(t);break;case 12:Al(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,lu(t)):Al(t);break;default:Al(t)}}function lu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];jn=r,Yv(r,t)}Wv(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Cs(8,n,n.return),lu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,lu(n));break;default:lu(n)}t=t.sibling}}function Yv(t,n){for(;jn!==null;){var a=jn;switch(a.tag){case 0:case 11:case 15:Cs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:cl(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,jn=r;else e:for(a=t;jn!==null;){r=jn;var c=r.sibling,f=r.return;if(Iv(r),r===a){jn=null;break e}if(c!==null){c.return=f,jn=c;break e}jn=f}}}var jy={getCacheForType:function(t){var n=Yn(Nn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Yn(Nn).controller.signal}},Xy=typeof WeakMap=="function"?WeakMap:Map,Yt=0,un=null,Ut=null,zt=0,en=0,Oi=null,Rs=!1,eo=!1,gh=!1,Ja=0,Cn=0,Ns=0,vr=0,cu=0,Pi=0,to=0,Cl=null,Ti=null,vh=!1,uu=0,Zv=0,fu=1/0,du=null,Ds=null,Mn=0,pa=null,xr=null,Na=0,xh=0,_h=null,Qv=null,no=null,io=null,ao=null,wl=0,hu=null;function zi(){return(Yt&2)!==0&&zt!==0?zt&-zt:re.T!==null?Rh():ca()}function Kv(){if(Pi===0)if((zt&536870912)===0||Lt){var t=rn;rn<<=1,(rn&3932160)===0&&(rn=262144),Pi=t}else Pi=536870912;return t=Zn.current,t!==null&&(t.flags|=32),Pi}function so(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Dx(ka(t.memoizedProps,a))),io===null&&(io=[]),io.push(n.bind(null,r))}}function Ai(t,n,a){(t===un&&(en===2||en===9)||t.cancelPendingCommit!==null)&&(ro(t,0),Ls(t,zt,Pi,!1)),oa(t,a),((Yt&2)===0||t!==un)&&(t===un&&((Yt&2)===0&&(vr|=a),Cn===4&&Ls(t,zt,Pi,!1)),Da(t))}function Jv(t,n,a){if((Yt&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Pn(t,n),c=r?Yy(t,n):yh(t,n,!0),f=r;do{if(c===0){eo&&!r&&Ls(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Wy(a)){c=yh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var D=t;c=Cl;var W=D.current.memoizedState.isDehydrated;if(W&&(ro(D,S).flags|=256),S=yh(D,S,!1),S!==2&&S!==6){if(gh&&!W){D.errorRecoveryDisabledLanes|=f,vr|=f,c=4;break e}f=Ti,Ti=c,f!==null&&(Ti===null?Ti=f:Ti.push.apply(Ti,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){ro(t,0),Ls(t,n,0,!0);break}e:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ls(r,n,Pi,!Rs);break e;case 2:Ti=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=uu+300-$(),10<c)){if(Ls(r,n,Pi,!Rs),cn(r,0,!0)!==0)break e;Na=n,r.timeoutHandle=Hh($v.bind(null,r,a,Ti,du,vh,n,Pi,vr,to,Rs,f,"Throttled",-0,0),c);break e}$v(r,a,Ti,du,vh,n,Pi,vr,to,Rs,f,null,-0,0)}}break}while(!0);Da(t)}function $v(t,n,a,r,c,f,S,D,W,ue,xe,Re,ae,ve){t.timeoutHandle=-1;var qe=n.subtreeFlags,ot=(f&335544064)===f;if(Re=null,(ot||qe&8192||(qe&16785408)===16785408)&&(Re={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ya},Ui=null,Xv(n,f,Re),ot&&(qe=Re,ot=t.containerInfo,ot=(ot.nodeType===9?ot:ot.ownerDocument).__reactViewTransition,ot!=null&&(qe.count++,qe.waitingForViewTransition=!0,qe=zl.bind(qe),ot.finished.then(qe,qe))),qe=(f&62914560)===f?uu-$():(f&4194048)===f?Zv-$():0,qe=QM(Re,qe),qe!==null)){Na=f,t.cancelPendingCommit=qe(ox.bind(null,t,n,f,a,r,c,S,D,W,ue,xe,Re,null,ae,ve)),Ls(t,f,S,!ue);return}ox(t,n,f,a,r,c,S,D,W,ue,xe,Re)}function Wy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!Di(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ls(t,n,a,r){n=ra(t,n),n&=~cu,n&=~vr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Ze(c),S=1<<f;r[f]=-1,c&=~S}a!==0&&Ri(t,a,n)}function pu(){return(Yt&6)===0?(Rl(0),!1):!0}function Sh(){if(Ut!==null){if(en===0)var t=Ut.return;else t=Ut,Wa=sr=null,wd(t),Wr=null,dl=0,t=Ut;for(;t!==null;)Mv(t.alternate,t),t=t.return;Ut=null}}function ro(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,gM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Na=0,Sh(),un=t,Ut=a=ja(t.current,null),zt=n,en=0,Oi=null,Rs=!1,eo=Pn(t,n),gh=!1,to=Pi=cu=vr=Ns=Cn=0,Ti=Cl=null,vh=!1,Ja=ra(t,n),Mc(),a}function ex(t,n){Ct=null,re.H=qc,n===Xr||n===Uc?(n=og(),en=3):n===md?(n=og(),en=4):en=n===Vd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Oi=n,Ut===null&&(Cn=1,Yc(t,Zi(n,t.current)))}function tx(){var t=Zn.current;return t===null?!0:(zt&4194048)===zt?ii===null:(zt&62914560)===zt||(zt&536870912)!==0?t===ii:!1}function nx(){var t=re.H;return re.H=qc,t===null?qc:t}function ix(){var t=re.A;return re.A=jy,t}function mu(){Cn=4,Rs||(zt&4194048)!==zt&&Zn.current!==null||(eo=!0),(Ns&134217727)===0&&(vr&134217727)===0||un===null||Ls(un,zt,Pi,!1)}function yh(t,n,a){var r=Yt;Yt|=2;var c=nx(),f=ix();(un!==t||zt!==n)&&(du=null,ro(t,n)),n=!1;var S=Cn;e:do try{if(en!==0&&Ut!==null){var D=Ut,W=Oi;switch(en){case 8:Sh(),S=6;break e;case 3:case 2:case 9:case 6:Zn.current===null&&(n=!0);var ue=en;if(en=0,Oi=null,oo(t,D,W,ue),a&&eo){S=0;break e}break;default:ue=en,en=0,Oi=null,oo(t,D,W,ue)}}qy(),S=Cn;break}catch(xe){ex(t,xe)}while(!0);return n&&t.shellSuspendCounter++,Wa=sr=null,Yt=r,re.H=c,re.A=f,Ut===null&&(un=null,zt=0,Mc()),S}function qy(){for(;Ut!==null;)ax(Ut)}function Yy(t,n){var a=Yt;Yt|=2;var r=nx(),c=ix();un!==t||zt!==n?(du=null,fu=$()+500,ro(t,n)):eo=Pn(t,n);e:do try{if(en!==0&&Ut!==null){n=Ut;var f=Oi;t:switch(en){case 1:en=0,Oi=null,oo(t,n,f,1);break;case 2:case 9:if(sg(f)){en=0,Oi=null,sx(n);break}n=function(){en!==2&&en!==9||un!==t||(en=7),Da(t)},f.then(n,n);break e;case 3:en=7;break e;case 4:en=5;break e;case 7:sg(f)?(en=0,Oi=null,sx(n)):(en=0,Oi=null,oo(t,n,f,7));break;case 5:var S=null;switch(Ut.tag){case 26:S=Ut.memoizedState;case 5:case 27:var D=Ut;if(S?Qx(S):D.stateNode.complete){en=0,Oi=null;var W=D.sibling;if(W!==null)Ut=W;else{var ue=D.return;ue!==null?(Ut=ue,gu(ue)):Ut=null}break t}}en=0,Oi=null,oo(t,n,f,5);break;case 6:en=0,Oi=null,oo(t,n,f,6);break;case 8:Sh(),Cn=6;break e;default:throw Error(s(462))}}Zy();break}catch(xe){ex(t,xe)}while(!0);return Wa=sr=null,re.H=r,re.A=c,Yt=a,Ut!==null?0:(un=null,zt=0,Mc(),Cn)}function Zy(){for(;Ut!==null&&!Ge();)ax(Ut)}function ax(t){var n=Sv(t.alternate,t,Ja);t.memoizedProps=t.pendingProps,n===null?gu(t):Ut=n}function sx(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=hv(a,n,n.pendingProps,n.type,void 0,zt);break;case 11:n=hv(a,n,n.pendingProps,n.type.render,n.ref,zt);break;case 5:wd(n);var r=n;r===kn&&(Lt?(wc(r),r.tag===5&&r.stateNode!=null&&(pn=r.stateNode)):(wc(r),Lt=!0));default:Mv(a,n),n=Ut=Y0(n,Ja),n=Sv(a,n,Ja)}t.memoizedProps=t.pendingProps,n===null?gu(t):Ut=n}function oo(t,n,a,r){Wa=sr=null,wd(n),Wr=null,dl=0;var c=n.return;try{if(zy(t,c,n,a,zt)){Cn=1,Yc(t,Zi(a,t.current)),Ut=null;return}}catch(f){if(c!==null)throw Ut=c,f;Cn=1,Yc(t,Zi(a,t.current)),Ut=null;return}n.flags&32768?(Lt||r===1?t=!0:eo||(zt&536870912)!==0?t=!1:(Rs=t=!0,(r===2||r===9||r===3||r===6)&&(r=Zn.current,r!==null&&r.tag===13&&(r.flags|=16384))),rx(n,t)):gu(n)}function gu(t){var n=t;do{if((n.flags&32768)!==0){rx(n,Rs);return}t=n.return;var a=Hy(n.alternate,n,Ja);if(a!==null){Ut=a;return}if(n=n.sibling,n!==null){Ut=n;return}Ut=n=t}while(n!==null);Cn===0&&(Cn=5)}function rx(t,n){do{var a=Gy(t.alternate,t);if(a!==null){a.flags&=32767,Ut=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ut=t;return}Ut=t=a}while(t!==null);Cn=6,Ut=null}function ox(t,n,a,r,c,f,S,D,W,ue,xe,Re){t.cancelPendingCommit=null;do vu();while(Mn!==0);if((Yt&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===un&&(Ut=un=null,zt=0),xr=n,pa=t,Na=a,_h=c,Qv=r,Qy(t,n,a,S,D,W,Re)}}function Qy(t,n,a,r,c,f,S){var D=n.lanes|n.childLanes;if(xh=D,D|=nd,ni(t,a,D,r,c,f),io=null,(a&335544064)===a?(ao=Ey(t),r=10262):(ao=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,nM(fe,function(){return Th(),null})):(t.callbackNode=null,t.callbackPriority=0),nu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=re.T,re.T=null,c=Ue.p,Ue.p=2,f=Yt,Yt|=4;try{ky(t,n,a)}finally{Yt=f,Ue.p=c,re.T=r}}Mn=1,nu?no=MM(S,t.containerInfo,ao,Mh,bh,Jy,Eh,Th,Ky):(Mh(),bh(),Eh())}function Ky(t){if(Mn!==0){var n=pa.onRecoverableError;n(t,{componentStack:null})}}function Jy(){Mn===3&&(Mn=0,Vv(xr,pa),Mn=4)}function Mh(){if(Mn===1){Mn=0;var t=pa,n=xr,a=Na,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=re.T,re.T=null;var c=Ue.p;Ue.p=2;var f=Yt;Yt|=4;try{El=su=!1,Gv(n,t,a),a=Ih;var S=B0(t.containerInfo),D=a.focusedElem,W=a.selectionRange;if(S!==D&&D&&D.ownerDocument&&I0(D.ownerDocument.documentElement,D)){if(W!==null&&Kf(D)){var ue=W.start,xe=W.end;if(xe===void 0&&(xe=ue),"selectionStart"in D)D.selectionStart=ue,D.selectionEnd=Math.min(xe,D.value.length);else{var Re=D.ownerDocument||document,ae=Re&&Re.defaultView||window;if(ae.getSelection){var ve=ae.getSelection(),qe=D.textContent.length,ot=Math.min(W.start,qe),wt=W.end===void 0?ot:Math.min(W.end,qe);!ve.extend&&ot>wt&&(S=wt,wt=ot,ot=S);var le=z0(D,ot),K=z0(D,wt);if(le&&K&&(ve.rangeCount!==1||ve.anchorNode!==le.node||ve.anchorOffset!==le.offset||ve.focusNode!==K.node||ve.focusOffset!==K.offset)){var he=Re.createRange();he.setStart(le.node,le.offset),ve.removeAllRanges(),ot>wt?(ve.addRange(he),ve.extend(K.node,K.offset)):(he.setEnd(K.node,K.offset),ve.addRange(he))}}}}for(Re=[],ve=D;ve=ve.parentNode;)ve.nodeType===1&&Re.push({element:ve,left:ve.scrollLeft,top:ve.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<Re.length;D++){var we=Re[D];we.element.scrollLeft=we.left,we.element.scrollTop=we.top}}go=!!zh,Ih=zh=null}finally{Yt=f,Ue.p=c,re.T=r}}t.current=n,Mn=2}}function bh(){if(Mn===2){Mn=0;var t=pa,n=xr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=re.T,re.T=null;var r=Ue.p;Ue.p=2;var c=Yt;Yt|=4;try{Pv(t,n.alternate,n)}finally{Yt=c,Ue.p=r,re.T=a}}Mn=3}}function Eh(){if(Mn===4||Mn===3){Mn=0;var t=no;no=null,Ae();var n=pa,a=xr,r=Na,c=Qv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?Mn=5:(Mn=0,xr=pa=null,lx(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ds=null),Vi(r),a=a.stateNode,et&&typeof et.onCommitFiberRoot=="function")try{et.onCommitFiberRoot(Ye,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=re.T,f=Ue.p,Ue.p=2,re.T=null;try{for(var S=n.onRecoverableError,D=0;D<c.length;D++){var W=c[D];S(W.value,{componentStack:W.stack})}}finally{re.T=a,Ue.p=f}}if(c=io,S=ao,ao=null,c!==null&&(io=null,S===null&&(S=[]),t!==null))for(W=0;W<c.length;W++)a=(0,c[W])(S),a!==void 0&&t.finished.finally(a);(Na&3)!==0&&vu(),Da(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===hu?wl++:(wl=0,hu=n):(wl=0,hu=null),Rl(0)}}function lx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,cl(n)))}function vu(){return no!==null&&(no.skipTransition(),no=null),Mh(),bh(),Eh(),Th()}function Th(){if(Mn!==5)return!1;var t=pa,n=xh;xh=0;var a=Vi(Na),r=re.T,c=Ue.p;try{Ue.p=32>a?32:a,re.T=null,a=_h,_h=null;var f=pa,S=Na;if(Mn=0,xr=pa=null,Na=0,(Yt&6)!==0)throw Error(s(331));var D=Yt;if(Yt|=4,qv(f.current),jv(f,f.current,S,a),Yt=D,Rl(0,!1),et&&typeof et.onPostCommitFiberRoot=="function")try{et.onPostCommitFiberRoot(Ye,f)}catch{}return!0}finally{Ue.p=c,re.T=r,lx(t,n)}}function cx(t,n,a){n=Zi(a,n),n=kd(t.stateNode,n,2),t=bs(t,n,2),t!==null&&(oa(t,2),Da(t))}function tn(t,n,a){if(t.tag===3)cx(t,t,a);else for(;n!==null;){if(n.tag===3){cx(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ds===null||!Ds.has(r))){t=Zi(a,t),a=sv(2),r=bs(n,a,2),r!==null&&(rv(a,r,n,t),oa(r,2),Da(r));break}}n=n.return}}function Ah(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Xy;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(gh=!0,c.add(a),t=$y.bind(null,t,n,a),n.then(t,t))}function $y(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,un===t&&(zt&a)===a&&((Cn===4||Cn===3&&(zt&62914560)===zt&&300>$()-uu)&&(Yt&2)===0?ro(t,0):cu|=a,to===zt&&(to=0)),Da(t)}function ux(t,n){n===0&&(n=Ba()),t=nr(t,n),t!==null&&(oa(t,n),Da(t))}function eM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ux(t,a)}function tM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),ux(t,a)}function nM(t,n){return Pe(t,n)}var lo=null,co=null,Ch=!1,xu=!1,wh=!1,Us=0;function Da(t){t!==co&&t.next===null&&(co===null?lo=co=t:co=co.next=t),xu=!0,Ch||(Ch=!0,aM())}function Rl(t,n){if(!wh&&xu){wh=!0;do for(var a=!1,r=lo;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var S=r.suspendedLanes,D=r.pingedLanes;f=(1<<31-Ze(42|t)+1)-1,f&=c&~(S&~D),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,px(r,f))}else f=zt,f=cn(r,r===un?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Pn(r,f)||(a=!0,px(r,f));r=r.next}while(a);wh=!1}}function iM(){fx()}function fx(){xu=Ch=!1;var t=0;Us!==0&&mM()&&(t=Us);for(var n=$(),a=null,r=lo;r!==null;){var c=r.next,f=dx(r,n);f===0?(r.next=null,a===null?lo=c:a.next=c,c===null&&(co=a)):(a=r,(t!==0||(f&3)!==0)&&(xu=!0)),r=c}Mn!==0&&Mn!==5||Rl(t),Us!==0&&(Us=0)}function dx(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var S=31-Ze(f),D=1<<S,W=c[S];W===-1?((D&a)===0||(D&r)!==0)&&(c[S]=ti(D,n)):W<=n&&(t.expiredLanes|=D),f&=~D}if(n=un,a=zt,a=cn(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(en===2||en===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Ce(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Pn(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Ce(r),Vi(a)){case 2:case 8:a=F;break;case 32:a=fe;break;case 268435456:a=Oe;break;default:a=fe}return r=hx.bind(null,t),a=Pe(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Ce(r),t.callbackPriority=2,t.callbackNode=null,2}function hx(t,n){if(Mn!==0&&Mn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(vu()&&t.callbackNode!==a)return null;var r=zt;return r=cn(t,t===un?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Jv(t,r,n),dx(t,$()),t.callbackNode!=null&&t.callbackNode===a?hx.bind(null,t):null)}function px(t,n){if(vu())return null;Jv(t,n,!0)}function aM(){vM(function(){(Yt&6)!==0?Pe(Y,iM):fx()})}function Rh(){if(Us===0){var t=lr;t===0&&(t=Qt,Qt<<=1,(Qt&261888)===0&&(Qt=256)),Us=t}return Us}function mx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:pc(t)}function sM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=mx((c[qn]||null).action),S=r.submitter;S&&(n=(n=S[qn]||null)?mx(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var D=new xc("action","action",null,r,c);t.push({event:D,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Us!==0){var W=new FormData(c,S);Id(a,{pending:!0,data:W,method:c.method,action:f},null,W)}}else typeof f=="function"&&(D.preventDefault(),W=new FormData(c,S),Id(a,{pending:!0,data:W,method:c.method,action:f},f,W))},currentTarget:c}]})}}for(var Nh=0;Nh<td.length;Nh++){var Dh=td[Nh],rM=Dh.toLowerCase(),oM=Dh[0].toUpperCase()+Dh.slice(1);ua(rM,"on"+oM)}ua(G0,"onAnimationEnd"),ua(k0,"onAnimationIteration"),ua(V0,"onAnimationStart"),ua("dblclick","onDoubleClick"),ua("focusin","onFocus"),ua("focusout","onBlur"),ua(gy,"onTransitionRun"),ua(vy,"onTransitionStart"),ua(xy,"onTransitionCancel"),ua(j0,"onTransitionEnd"),yn("onMouseEnter",["mouseout","mouseover"]),yn("onMouseLeave",["mouseout","mouseover"]),yn("onPointerEnter",["pointerout","pointerover"]),yn("onPointerLeave",["pointerout","pointerover"]),kt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),kt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),kt("onBeforeInput",["compositionend","keypress","textInput","paste"]),kt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),kt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),kt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Nl));function gx(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var D=r[S],W=D.instance,ue=D.currentTarget;if(D=D.listener,W!==f&&c.isPropagationStopped())break e;f=D,c.currentTarget=ue;try{f(c)}catch(xe){yc(xe)}c.currentTarget=null,f=W}else for(S=0;S<r.length;S++){if(D=r[S],W=D.instance,ue=D.currentTarget,D=D.listener,W!==f&&c.isPropagationStopped())break e;f=D,c.currentTarget=ue;try{f(c)}catch(xe){yc(xe)}c.currentTarget=null,f=W}}}}function Ot(t,n){var a=n[Q];a===void 0&&(a=n[Q]=new Set);var r=t+"__bubble";a.has(r)||(vx(n,t,2,!1),a.add(r))}function Lh(t,n,a){var r=0;n&&(r|=4),vx(a,t,r,n)}var _u="_reactListening"+Math.random().toString(36).slice(2);function Uh(t){if(!t[_u]){t[_u]=!0,Sn.forEach(function(a){a!=="selectionchange"&&(lM.has(a)||Lh(a,!1,t),Lh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[_u]||(n[_u]=!0,Lh("selectionchange",!1,n))}}function vx(t,n,a,r){switch(r_(n)){case 2:var c=eb;break;case 8:c=tb;break;default:c=$h}a=c.bind(null,n,a,t),c=void 0,!Gf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Oh(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var D=r.stateNode.containerInfo;if(D===c)break;if(S===4)for(S=r.return;S!==null;){var W=S.tag;if((W===3||W===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;D!==null;){if(S=Xe(D),S===null)return;if(W=S.tag,W===5||W===6||W===26||W===27){r=f=S;continue e}D=D.parentNode}}r=r.return}v0(function(){var ue=f,xe=Ff(a),Re=[];e:{var ae=X0.get(t);if(ae!==void 0){var ve=xc,qe=t;switch(t){case"keypress":if(gc(a)===0)break e;case"keydown":case"keyup":ve=WS;break;case"focusin":qe="focus",ve=Xf;break;case"focusout":qe="blur",ve=Xf;break;case"beforeblur":case"afterblur":ve=Xf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=S0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=OS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=KS;break;case G0:case k0:case V0:ve=IS;break;case j0:ve=$S;break;case"scroll":case"scrollend":ve=LS;break;case"wheel":ve=ty;break;case"copy":case"cut":case"paste":ve=FS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=M0;break;case"submit":ve=ZS;break;case"toggle":case"beforetoggle":ve=iy}var ot=(n&4)!==0,wt=!ot&&(t==="scroll"||t==="scrollend"),le=ot?ae!==null?ae+"Capture":null:ae;ot=[];for(var K=ue,he;K!==null;){var we=K;if(he=we.stateNode,we=we.tag,we!==5&&we!==26&&we!==27||he===null||le===null||(we=Jo(K,le),we!=null&&ot.push(Dl(K,we,he))),wt)break;K=K.return}0<ot.length&&(ae=new ve(ae,qe,null,a,xe),Re.push({event:ae,listeners:ot}))}}if((n&7)===0){e:{if(ve=t==="mouseover"||t==="pointerover",ae=t==="mouseout"||t==="pointerout",ve&&a!==Bf&&(qe=a.relatedTarget||a.fromElement)&&(Xe(qe)||qe[U]))break e;(ae||ve)&&(qe=xe.window===xe?xe:(ve=xe.ownerDocument)?ve.defaultView||ve.parentWindow:window,ae?(ve=a.relatedTarget||a.toElement,ae=ue,ve=ve?Xe(ve):null,ve!==null&&(wt=u(ve),ot=ve.tag,ve!==wt||ot!==5&&ot!==27&&ot!==6)&&(ve=null)):(ae=null,ve=ue),ae!==ve&&(ot=S0,we="onMouseLeave",le="onMouseEnter",K="mouse",(t==="pointerout"||t==="pointerover")&&(ot=M0,we="onPointerLeave",le="onPointerEnter",K="pointer"),wt=ae==null?qe:ht(ae),he=ve==null?qe:ht(ve),qe=new ot(we,K+"leave",ae,a,xe),qe.target=wt,qe.relatedTarget=he,we=null,Xe(xe)===ue&&(ot=new ot(le,K+"enter",ve,a,xe),ot.target=he,ot.relatedTarget=wt,we=ot),wt=we,ot=ae&&ve?R(ae,ve,cM):null,ae!==null&&xx(Re,qe,ae,ot,!1),ve!==null&&wt!==null&&xx(Re,wt,ve,ot,!0)))}e:{if(ae=ue?ht(ue):window,ve=ae.nodeName&&ae.nodeName.toLowerCase(),ve==="select"||ve==="input"&&ae.type==="file")var nt=N0;else if(w0(ae))if(D0)nt=hy;else{nt=fy;var It=uy}else ve=ae.nodeName,!ve||ve.toLowerCase()!=="input"||ae.type!=="checkbox"&&ae.type!=="radio"?ue&&If(ue.elementType)&&(nt=N0):nt=dy;if(nt&&(nt=nt(t,ue))){R0(Re,nt,a,xe);break e}It&&It(t,ae,ue)}switch(It=ue?ht(ue):window,t){case"focusin":(w0(It)||It.contentEditable==="true")&&(Ir=It,Jf=ue,rl=null);break;case"focusout":rl=Jf=Ir=null;break;case"mousedown":$f=!0;break;case"contextmenu":case"mouseup":case"dragend":$f=!1,F0(Re,a,xe);break;case"selectionchange":if(my)break;case"keydown":case"keyup":F0(Re,a,xe)}var ct;if(qf)e:{switch(t){case"compositionstart":var pt="onCompositionStart";break e;case"compositionend":pt="onCompositionEnd";break e;case"compositionupdate":pt="onCompositionUpdate";break e}pt=void 0}else zr?A0(t,a)&&(pt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(pt="onCompositionStart");pt&&(b0&&a.locale!=="ko"&&(zr||pt!=="onCompositionStart"?pt==="onCompositionEnd"&&zr&&(ct=x0()):(ps=xe,kf="value"in ps?ps.value:ps.textContent,zr=!0)),It=Su(ue,pt),0<It.length&&(pt=new y0(pt,t,null,a,xe),Re.push({event:pt,listeners:It}),ct?pt.data=ct:(ct=C0(a),ct!==null&&(pt.data=ct)))),(ct=sy?ry(t,a):oy(t,a))&&(pt=Su(ue,"onBeforeInput"),0<pt.length&&(It=new y0("onBeforeInput","beforeinput",null,a,xe),Re.push({event:It,listeners:pt}),It.data=ct)),sM(Re,t,ue,a,xe)}gx(Re,n)})}function Dl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Su(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Jo(t,a),c!=null&&r.unshift(Dl(t,c,f)),c=Jo(t,n),c!=null&&r.push(Dl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function cM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function xx(t,n,a,r,c){for(var f=n._reactName,S=[];a!==null&&a!==r;){var D=a,W=D.alternate,ue=D.stateNode;if(D=D.tag,W!==null&&W===r)break;D!==5&&D!==26&&D!==27||ue===null||(W=ue,c?(ue=Jo(a,f),ue!=null&&S.unshift(Dl(a,ue,W))):c||(ue=Jo(a,f),ue!=null&&S.push(Dl(a,ue,W)))),a=a.return}S.length!==0&&t.push({event:n,listeners:S})}var uM=/\r\n?/g,fM=/\u0000|\uFFFD/g;function _x(t){return(typeof t=="string"?t:""+t).replace(uM,`
`).replace(fM,"")}function Sx(t,n){return n=_x(n),_x(t)===n}function nn(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Ur(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Ur(t,""+r);else return;break;case"className":Xi(t,"class",r);break;case"tabIndex":Xi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Xi(t,a,r);break;case"style":m0(t,r,f);return;case"data":if(n!=="object"){Xi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=pc(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&nn(t,n,"name",c.name,c,null),nn(t,n,"formEncType",c.formEncType,c,null),nn(t,n,"formMethod",c.formMethod,c,null),nn(t,n,"formTarget",c.formTarget,c,null)):(nn(t,n,"encType",c.encType,c,null),nn(t,n,"method",c.method,c,null),nn(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=pc(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ya);return;case"onScroll":r!=null&&Ot("scroll",t);return;case"onScrollEnd":r!=null&&Ot("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=pc(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ot("beforetoggle",t),Ot("toggle",t),Ni(t,"popover",r);break;case"xlinkActuate":At(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":At(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":At(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":At(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":At(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":At(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":At(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":At(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":At(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ni(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=NS.get(a)||a,Ni(t,a,r);else return}mt=!0}function Ph(t,n,a,r,c,f){switch(a){case"style":m0(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")Ur(t,r);else if(typeof r=="number"||typeof r=="bigint")Ur(t,""+r);else return;break;case"onScroll":r!=null&&Ot("scroll",t);return;case"onScrollEnd":r!=null&&Ot("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ya);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!$t.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[qn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break e}mt=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ni(t,a,r)}return}mt=!0}function Jn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ot("error",t),Ot("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,f,S,a,null)}}c&&nn(t,n,"srcSet",a.srcSet,a,null),r&&nn(t,n,"src",a.src,a,null);return;case"input":Ot("invalid",t);var D=f=S=c=null,W=null,ue=null;for(r in a)if(a.hasOwnProperty(r)){var xe=a[r];if(xe!=null)switch(r){case"name":c=xe;break;case"type":S=xe;break;case"checked":W=xe;break;case"defaultChecked":ue=xe;break;case"value":f=xe;break;case"defaultValue":D=xe;break;case"children":case"dangerouslySetInnerHTML":if(xe!=null)throw Error(s(137,n));break;default:nn(t,n,r,xe,a,null)}}f0(t,f,D,W,ue,S,c,!1);return;case"select":Ot("invalid",t),r=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(D=a[c],D!=null))switch(c){case"value":f=D;break;case"defaultValue":S=D;break;case"multiple":r=D;default:nn(t,n,c,D,a,null)}n=f,a=S,t.multiple=!!r,n!=null?Lr(t,!!r,n,!1):a!=null&&Lr(t,!!r,a,!0);return;case"textarea":Ot("invalid",t),f=c=r=null;for(S in a)if(a.hasOwnProperty(S)&&(D=a[S],D!=null))switch(S){case"value":r=D;break;case"defaultValue":c=D;break;case"children":f=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(91));break;default:nn(t,n,S,D,a,null)}h0(t,r,c,f);return;case"option":for(W in a)if(a.hasOwnProperty(W)&&(r=a[W],r!=null))switch(W){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:nn(t,n,W,r,a,null)}return;case"dialog":Ot("beforetoggle",t),Ot("toggle",t),Ot("cancel",t),Ot("close",t);break;case"iframe":case"object":Ot("load",t);break;case"video":case"audio":for(r=0;r<Nl.length;r++)Ot(Nl[r],t);break;case"image":Ot("error",t),Ot("load",t);break;case"details":Ot("toggle",t);break;case"embed":case"source":case"link":Ot("error",t),Ot("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ue in a)if(a.hasOwnProperty(ue)&&(r=a[ue],r!=null))switch(ue){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,ue,r,a,null)}return;default:if(If(n)){for(xe in a)a.hasOwnProperty(xe)&&(r=a[xe],r!==void 0&&Ph(t,n,xe,r,a,void 0));return}}for(D in a)a.hasOwnProperty(D)&&(r=a[D],r!=null&&nn(t,n,D,r,a,null))}var dM={};function hM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,D=null,W=null,ue=null,xe=null;for(ve in a){var Re=a[ve];if(a.hasOwnProperty(ve)&&Re!=null)switch(ve){case"checked":break;case"value":break;case"defaultValue":W=Re;default:r.hasOwnProperty(ve)||nn(t,n,ve,null,r,Re)}}for(var ae in r){var ve=r[ae];if(Re=a[ae],r.hasOwnProperty(ae)&&(ve!=null||Re!=null))switch(ae){case"type":ve!==Re&&(mt=!0),f=ve;break;case"name":ve!==Re&&(mt=!0),c=ve;break;case"checked":ve!==Re&&(mt=!0),ue=ve;break;case"defaultChecked":ve!==Re&&(mt=!0),xe=ve;break;case"value":ve!==Re&&(mt=!0),S=ve;break;case"defaultValue":ve!==Re&&(mt=!0),D=ve;break;case"children":case"dangerouslySetInnerHTML":if(ve!=null)throw Error(s(137,n));break;default:ve!==Re&&nn(t,n,ae,ve,r,Re)}}Pf(t,S,D,W,ue,xe,f,c);return;case"select":ve=S=D=ae=null;for(f in a)if(W=a[f],a.hasOwnProperty(f)&&W!=null)switch(f){case"value":break;case"multiple":ve=W;default:r.hasOwnProperty(f)||nn(t,n,f,null,r,W)}for(c in r)if(f=r[c],W=a[c],r.hasOwnProperty(c)&&(f!=null||W!=null))switch(c){case"value":f!==W&&(mt=!0),ae=f;break;case"defaultValue":f!==W&&(mt=!0),D=f;break;case"multiple":f!==W&&(mt=!0),S=f;default:f!==W&&nn(t,n,c,f,r,W)}n=D,a=S,r=ve,ae!=null?Lr(t,!!a,ae,!1):!!r!=!!a&&(n!=null?Lr(t,!!a,n,!0):Lr(t,!!a,a?[]:"",!1));return;case"textarea":ve=ae=null;for(D in a)if(c=a[D],a.hasOwnProperty(D)&&c!=null&&!r.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:nn(t,n,D,null,r,c)}for(S in r)if(c=r[S],f=a[S],r.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":c!==f&&(mt=!0),ae=c;break;case"defaultValue":c!==f&&(mt=!0),ve=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&nn(t,n,S,c,r,f)}d0(t,ae,ve);return;case"option":for(var qe in a)if(ae=a[qe],a.hasOwnProperty(qe)&&ae!=null&&!r.hasOwnProperty(qe))switch(qe){case"selected":t.selected=!1;break;default:nn(t,n,qe,null,r,ae)}for(W in r)if(ae=r[W],ve=a[W],r.hasOwnProperty(W)&&ae!==ve&&(ae!=null||ve!=null))switch(W){case"selected":ae!==ve&&(mt=!0),t.selected=ae&&typeof ae!="function"&&typeof ae!="symbol";break;default:nn(t,n,W,ae,r,ve)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ot in a)ae=a[ot],a.hasOwnProperty(ot)&&ae!=null&&!r.hasOwnProperty(ot)&&nn(t,n,ot,null,r,ae);for(ue in r)if(ae=r[ue],ve=a[ue],r.hasOwnProperty(ue)&&ae!==ve&&(ae!=null||ve!=null))switch(ue){case"children":case"dangerouslySetInnerHTML":if(ae!=null)throw Error(s(137,n));break;default:nn(t,n,ue,ae,r,ve)}return;default:if(If(n)){for(var wt in a)ae=a[wt],a.hasOwnProperty(wt)&&ae!==void 0&&!r.hasOwnProperty(wt)&&Ph(t,n,wt,void 0,r,ae);for(xe in r)ae=r[xe],ve=a[xe],!r.hasOwnProperty(xe)||ae===ve||ae===void 0&&ve===void 0||Ph(t,n,xe,ae,r,ve);return}}for(var le in a)ae=a[le],a.hasOwnProperty(le)&&ae!=null&&!r.hasOwnProperty(le)&&nn(t,n,le,null,r,ae);for(Re in r)ae=r[Re],ve=a[Re],!r.hasOwnProperty(Re)||ae===ve||ae==null&&ve==null||nn(t,n,Re,ae,r,ve)}function yx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function pM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,S=c.initiatorType,D=c.duration;if(f&&D&&yx(S)){for(S=0,D=c.responseEnd,r+=1;r<a.length;r++){var W=a[r],ue=W.startTime;if(ue>D)break;var xe=W.transferSize,Re=W.initiatorType;xe&&yx(Re)&&(W=W.responseEnd,S+=xe*(W<D?1:(D-ue)/(W-ue)))}if(--r,n+=8*(f+S)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var zh=null,Ih=null;function Ll(t){return t.nodeType===9?t:t.ownerDocument}function Mx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function bx(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Ex(t,n,a,r){return a=Ll(a).createElement(t),a[En]=r,a[qn]=n,Jn(a,t,n),je(a),a}function Bh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Fh=null;function mM(){var t=window.event;return t&&t.type==="popstate"?t===Fh?!1:(Fh=t,!0):(Fh=null,!1)}var Hh=typeof setTimeout=="function"?setTimeout:void 0,gM=typeof clearTimeout=="function"?clearTimeout:void 0,Tx=typeof Promise=="function"?Promise:void 0,Ax=typeof requestAnimationFrame=="function"?requestAnimationFrame:Hh,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof Tx<"u"?function(t){return Tx.resolve(null).then(t).catch(xM)}:Hh;function xM(t){setTimeout(function(){throw t})}function Os(t){return t==="head"}function Cx(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),vo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Yh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Yh(a);for(var f=a.firstChild;f;){var S=f.nextSibling,D=f.nodeName;f[ke]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&Yh(t.ownerDocument.body);a=c}while(a);vo(n)}function wx(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Rx(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Nx(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _M(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Gh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return _M(n,a,t)}function SM(t){return t.documentElement.clientHeight}function yM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function MM(t,n,a,r,c,f,S,D,W){var ue=n.nodeType===9?n:n.ownerDocument;try{var xe=ue.startViewTransition({update:function(){var ae=ue.defaultView,ve=ae.navigation&&ae.navigation.transition,qe=ue.fonts.status;r();var ot=[];if(qe==="loaded"&&(SM(ue),ue.fonts.status==="loading"&&ot.push(ue.fonts.ready)),qe=ot.length,t!==null)for(var wt=t.suspenseyImages,le=0,K=0;K<wt.length;K++){var he=wt[K];if(!he.complete){var we=he.getBoundingClientRect();if(0<we.bottom&&0<we.right&&we.top<ae.innerHeight&&we.left<ae.innerWidth){if(le+=Kx(he),le>bu){ot.length=qe;break}he=new Promise(yM.bind(he)),ot.push(he)}}}if(0<ot.length)return ae=Promise.race([Promise.all(ot),new Promise(function(nt){return setTimeout(nt,500)})]).then(c,c),(ve?Promise.allSettled([ve.finished,ae]):ae).then(f,f);if(c(),ve)return ve.finished.then(f,f);f()},types:a});ue.__reactViewTransition=xe;var Re=[];return xe.ready.then(function(){for(var ae=ue.documentElement.getAnimations({subtree:!0}),ve=0;ve<ae.length;ve++){var qe=ae[ve],ot=qe.effect,wt=ot.pseudoElement;if(wt!=null&&wt.startsWith("::view-transition")){Re.push(qe),qe=ot.getKeyframes();for(var le=wt=void 0,K=!0,he=0;he<qe.length;he++){var we=qe[he],nt=we.width;if(wt===void 0)wt=nt;else if(wt!==nt){K=!1;break}if(nt=we.height,le===void 0)le=nt;else if(le!==nt){K=!1;break}delete we.width,delete we.height,we.transform==="none"&&delete we.transform}K&&wt!==void 0&&le!==void 0&&(ot.setKeyframes(qe),K=getComputedStyle(ot.target,ot.pseudoElement),K.width!==wt||K.height!==le)&&(K=qe[0],K.width=wt,K.height=le,K=qe[qe.length-1],K.width=wt,K.height=le,ot.setKeyframes(qe))}}S()},function(ae){ue.__reactViewTransition===xe&&(ue.__reactViewTransition=null);try{if(typeof ae=="object"&&ae!==null)switch(ae.name){case"InvalidStateError":(ae.message==="View transition was skipped because document visibility state is hidden."||ae.message==="Skipping view transition because document visibility state has become hidden."||ae.message==="Skipping view transition because viewport size changed."||ae.message==="Transition was aborted because of invalid state")&&(ae=null)}ae!==null&&W(ae)}finally{r(),c(),S()}}),xe.finished.finally(function(){for(var ae=0;ae<Re.length;ae++)Re[ae].cancel();ue.__reactViewTransition===xe&&(ue.__reactViewTransition=null),D()}),xe}catch{return r(),c(),S(),null}}function _r(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}_r.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},_r.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},_r.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Dx(t){return{name:t,group:new _r("group",t),imagePair:new _r("image-pair",t),old:new _r("old",t),new:new _r("new",t)}}function Ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ii.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Ux(f,t,n,a)===-1){var S=this,D=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(D=function(W){S.removeEventListener(t,n,a),typeof n=="function"?n.call(this,W):n.handleEvent(W)}),r!==null&&(c=S.removeEventListener.bind(S,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=uo(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:D,cleanup:c}),v(this._fragmentFiber.child,!1,bM,t,D,r)}this._eventListeners=f}};function bM(t,n,a,r){return b(t).addEventListener(n,a,r),!1}Ii.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Ux(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=uo(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,EM,t,a,c),r.splice(n,1),f!==null&&f()}};function EM(t,n,a,r){return b(t).removeEventListener(n,a,r),!1}function uo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Lx(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ux(t,n,a,r){if(t.length===0)return-1;r=Lx(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Lx(f.optionsOrUseCapture)===r)return c}return-1}Ii.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=b(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,uo(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,uo(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},Ii.prototype.focus=function(t){v(this._fragmentFiber.child,!0,Ox,t,void 0,void 0)};function Ox(t,n){return t.tag===6?!1:(t=b(t),zM(t,n))}Ii.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,kh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ox(n[a],t);a--);};function kh(t,n){return n.push(t),!1}Ii.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=b(t),t=Ll(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,TM,t,void 0,void 0))};function TM(t,n){return t.tag===6?!1:(t=b(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,AM,t,void 0,void 0)};function AM(t,n){return t.tag===6||(t=b(t),n.observe(t)),!1}Ii.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,CM,t,void 0,void 0);for(var a=n=0;a<ma.length;a++){var r=ma[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ma[n++]=r}ma.length=n}};function CM(t,n){return t.tag===6||(t=b(t),n.unobserve(t)),!1}var ma=[],Vh=!1;function wM(t,n,a){ma.push({fragmentInstance:t,observer:n,instance:a}),Vh||(Vh=!0,IM(function(){Vh=!1;var r=ma;ma=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}Ii.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,RM,t,void 0,void 0),t};function RM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=b(t),n.push.apply(n,t.getClientRects());return!1}Ii.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:b(n).getRootNode(t)},Ii.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,kh,a,void 0,void 0);var r=b(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=b(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=b(a[0]),c=b(a[a.length-1]);var f=E(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var S=n.compareDocumentPosition(t),D=c.compareDocumentPosition(t),W=S&Node.DOCUMENT_POSITION_CONTAINED_BY||D&Node.DOCUMENT_POSITION_CONTAINED_BY;return D=r&&f&&S&Node.DOCUMENT_POSITION_FOLLOWING&&D&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||W||D?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:S,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||NM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function NM(t,n,a,r,c){var f=Xe(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break e}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;e:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=R(a,f,I),n===null?n=!1:(v(n,!0,O,f,a),f=M,M=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=R(r,f,I),n===null?n=!1:(v(n,!0,C,f,r),f=M,A=M=null,n=f!==null)),n):!1}function Px(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,kh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=b(r),Px(t,a);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=b(c),Px(c,a)):b(c).scrollIntoView(t),r+=a?-1:1}};function DM(t,n){return t=b(t),zx(t,n),!1}function zx(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ix(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,uo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var S=0,D=0;D<ma.length;D++){var W=ma[D];(W.fragmentInstance!==n||W.observer!==f||W.instance!==t)&&(ma[S++]=W)}ma.length=S,f.observe(t)}),zx(t,n))}function LM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,uo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?wM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function jh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":jh(a),Ve(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function UM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ke])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=ea(t.nextSibling),t===null)break}return null}function OM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ea(t.nextSibling),t===null))return null;return t}function Bx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ea(t.nextSibling),t===null))return null;return t}function Xh(t){return t.data==="$?"||t.data==="$~"}function Wh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function PM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function ea(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var qh=null;function Fx(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return ea(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Hx(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function zM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function IM(t){Ax(function(){Ax(function(n){return t(n)})})}function Gx(t,n,a){switch(n=Ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function kx(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&nn(t,n,r,null,dM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ya&&(t.onclick=null),Ve(t)}function Yh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ve(t)}var ta=new Map,Vx=new Set;function Ul(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var $a=Ue.d;Ue.d={f:BM,r:FM,D:HM,C:GM,L:kM,m:VM,X:XM,S:jM,M:WM};function BM(){var t=$a.f(),n=pu();return t||n}function FM(t){var n=it(t);n!==null&&n.tag===5&&n.type==="form"?Xg(n):$a.r(t)}var fo=typeof document>"u"?null:document;function jx(t,n,a){var r=fo;if(r&&typeof n=="string"&&n){var c=qi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Vx.has(c)||(Vx.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Jn(n,"link",t),je(n),r.head.appendChild(n)))}}function HM(t){$a.D(t),jx("dns-prefetch",t,null)}function GM(t,n){$a.C(t,n),jx("preconnect",t,n)}function kM(t,n,a){$a.L(t,n,a);var r=fo;if(r&&t&&n){var c='link[rel="preload"][as="'+qi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+qi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+qi(a.imageSizes)+'"]')):c+='[href="'+qi(t)+'"]';var f=c;switch(n){case"style":f=ho(t);break;case"script":f=po(t)}if(!(ta.has(f)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),ta.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Ol(f))||n==="script"&&r.querySelector(Pl(f))))){var S=r.createElement("link");Jn(S,"link",t),n==="style"&&(S[tt]=!0,S.onload=S.onerror=function(){Dt(S)}),je(S),r.head.appendChild(S)}}}function VM(t,n){$a.m(t,n);var a=fo;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+qi(r)+'"][href="'+qi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=po(t)}if(!ta.has(f)&&(t=y({rel:"modulepreload",href:t},n),ta.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Pl(f)))return}r=a.createElement("link"),Jn(r,"link",t),je(r),a.head.appendChild(r)}}}function jM(t,n,a){$a.S(t,n,a);var r=fo;if(r&&t){var c=Tt(r).hoistableStyles,f=ho(t);n=n||"default";var S=c.get(f);if(!S){var D={loading:0,preload:null};if(S=r.querySelector(Ol(f)))D.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=ta.get(f))&&Zh(t,a);var W=S=r.createElement("link");je(W),Jn(W,"link",t),W._p=new Promise(function(ue,xe){W.onload=ue,W.onerror=xe}),W.addEventListener("load",function(){D.loading|=1}),W.addEventListener("error",function(){D.loading|=2}),D.loading|=4,yu(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:D},c.set(f,S)}}}function XM(t,n){$a.X(t,n);var a=fo;if(a&&t){var r=Tt(a).hoistableScripts,c=po(t),f=r.get(c);f||(f=a.querySelector(Pl(c)),f||(t=y({src:t,async:!0},n),(n=ta.get(c))&&Qh(t,n),f=a.createElement("script"),je(f),Jn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function WM(t,n){$a.M(t,n);var a=fo;if(a&&t){var r=Tt(a).hoistableScripts,c=po(t),f=r.get(c);f||(f=a.querySelector(Pl(c)),f||(t=y({src:t,async:!0,type:"module"},n),(n=ta.get(c))&&Qh(t,n),f=a.createElement("script"),je(f),Jn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function Xx(t,n,a,r){var c=(c=Rt.current)?Ul(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ho(a.href),n=Tt(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ho(a.href);var f=Tt(c).hoistableStyles,S=f.get(t);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,S),(f=c.querySelector(Ol(t)))?f._p||(S.instance=f,S.state.loading=5):(f=ta.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ta.set(t,f)),qM(c,t,f,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=po(a),n=Tt(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ho(t){return'href="'+qi(t)+'"'}function Ol(t){return'link[rel="stylesheet"]['+t+"]"}function Wx(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function qM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[tt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[tt]=!0,n.onload=n.onerror=Dt.bind(null,n),Jn(n,"link",a),je(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function po(t){return'[src="'+qi(t)+'"]'}function Pl(t){return"script[async]"+t}function qx(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+qi(a.href)+'"]');if(r)return n.instance=r,je(r),r;var c=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),je(r),Jn(r,"style",c),yu(r,a.precedence,t),n.instance=r;case"stylesheet":c=ho(a.href);var f=t.querySelector(Ol(c));if(f)return n.state.loading|=4,n.instance=f,je(f),f;r=Wx(a),(c=ta.get(c))&&Zh(r,c),f=(t.ownerDocument||t).createElement("link"),je(f);var S=f;return S._p=new Promise(function(D,W){S.onload=D,S.onerror=W}),Jn(f,"link",r),n.state.loading|=4,yu(f,a.precedence,t),n.instance=f;case"script":return f=po(a.src),(c=t.querySelector(Pl(f)))?(n.instance=c,je(c),c):(r=a,(c=ta.get(f))&&(r=y({},a),Qh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),je(c),Jn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,yu(r,a.precedence,t));return n.instance}function yu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,S=0;S<r.length;S++){var D=r[S];if(D.dataset.precedence===n)f=D;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Zh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Qh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Mu=null;function Yx(t,n,a){if(Mu===null){var r=new Map,c=Mu=new Map;c.set(a,r)}else c=Mu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[ke]||f[En]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=t+S;var D=r.get(S);D?D.push(f):r.set(S,[f])}}return r}function Kh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function YM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Zx(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Qx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Kx(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jx(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Kx(n),t.suspenseyImages.push(n)),t=KM.bind(t),n.decode().then(t,t))}function ZM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ho(r.href),f=n.querySelector(Ol(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=zl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,je(f);return}f=n.ownerDocument||n,r=Wx(r),(c=ta.get(c))&&Zh(r,c),f=f.createElement("link"),je(f);var S=f;S._p=new Promise(function(D,W){S.onload=D,S.onerror=W}),Jn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=zl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var bu=0;function QM(t,n){return t.stylesheets&&t.count===0&&Tu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Tu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&bu===0&&(bu=62500*pM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Tu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>bu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function $x(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Tu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function zl(){this.count--,$x(this)}function KM(){this.imgCount--,$x(this)}var Eu=null;function Tu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Eu=new Map,n.forEach(JM,t),Eu=null,zl.call(t))}function JM(t,n){if(!(n.state.loading&4)){var a=Eu.get(t);if(a)var r=a.get(null);else{a=new Map,Eu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,c),a.set(S,c),this.count++,r=zl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var mo={$$typeof:q,Provider:null,Consumer:null,_currentValue:$e,_currentValue2:$e,_threadCount:0};function $M(t,n,a,r,c,f,S,D,W){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fa(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fa(0),this.hiddenUpdates=Fa(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=W,this.transitionTypes=null,this.incompleteTransitions=new Map}function e_(t,n,a,r,c,f,S,D,W,ue,xe,Re){return t=new $M(t,n,a,S,W,ue,xe,Re,D),n=1,f===!0&&(n|=24),f=Mi(3,null,null,n),t.current=f,f.stateNode=t,n=dd(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},gd(f),t}function t_(t){return t?(t=Hr,t):Hr}function n_(t,n,a,r,c,f){c=t_(c),r.context===null?r.context=c:r.pendingContext=c,r=Ms(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=bs(t,r,n),a!==null&&(Ai(a,t,n),hl(a,t,n))}function i_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Jh(t,n){i_(t,n),(t=t.alternate)&&i_(t,n)}function a_(t){if(t.tag===13||t.tag===31){var n=nr(t,67108864);n!==null&&Ai(n,t,67108864),Jh(t,67108864)}}function s_(t){if(t.tag===13||t.tag===31){var n=zi();n=la(n);var a=nr(t,n);a!==null&&Ai(a,t,n),Jh(t,n)}}var go=!0;function eb(t,n,a,r){var c=re.T;re.T=null;var f=Ue.p;try{Ue.p=2,$h(t,n,a,r)}finally{Ue.p=f,re.T=c}}function tb(t,n,a,r){var c=re.T;re.T=null;var f=Ue.p;try{Ue.p=8,$h(t,n,a,r)}finally{Ue.p=f,re.T=c}}function $h(t,n,a,r){if(go){var c=ep(r);if(c===null)Oh(t,n,r,Au,a),o_(t,r);else if(ib(c,t,n,a,r))r.stopPropagation();else if(o_(t,r),n&4&&-1<nb.indexOf(t)){for(;c!==null;){var f=it(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=hn(f.pendingLanes);if(S!==0){var D=f;for(D.pendingLanes|=2,D.entangledLanes|=2;S;){var W=1<<31-Ze(S);D.entanglements[1]|=W,S&=~W}Da(f),(Yt&6)===0&&(fu=$()+500,Rl(0))}}break;case 31:case 13:D=nr(f,2),D!==null&&Ai(D,f,2),pu(),Jh(f,2)}if(f=ep(r),f===null&&Oh(t,n,r,Au,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Oh(t,n,r,null,a)}}function ep(t){return t=Ff(t),tp(t)}var Au=null;function tp(t){if(Au=null,t=Xe(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Au=t,null}function r_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Me()){case Y:return 2;case F:return 8;case fe:case pe:return 32;case Oe:return 268435456;default:return 32}default:return 32}}var np=!1,Ps=null,zs=null,Is=null,Il=new Map,Bl=new Map,Bs=[],nb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o_(t,n){switch(t){case"focusin":case"focusout":Ps=null;break;case"dragenter":case"dragleave":zs=null;break;case"mouseover":case"mouseout":Is=null;break;case"pointerover":case"pointerout":Il.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bl.delete(n.pointerId)}}function Fl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=it(n),n!==null&&a_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function ib(t,n,a,r,c){switch(n){case"focusin":return Ps=Fl(Ps,t,n,a,r,c),!0;case"dragenter":return zs=Fl(zs,t,n,a,r,c),!0;case"mouseover":return Is=Fl(Is,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Il.set(f,Fl(Il.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,Bl.set(f,Fl(Bl.get(f)||null,t,n,a,r,c)),!0}return!1}function l_(t){var n=Xe(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,hs(t.priority,function(){s_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,hs(t.priority,function(){s_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Cu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ep(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Bf=r,a.target.dispatchEvent(r),Bf=null}else return n=it(a),n!==null&&a_(n),t.blockedOn=a,!1;n.shift()}return!0}function c_(t,n,a){Cu(t)&&a.delete(n)}function ab(){np=!1,Ps!==null&&Cu(Ps)&&(Ps=null),zs!==null&&Cu(zs)&&(zs=null),Is!==null&&Cu(Is)&&(Is=null),Il.forEach(c_),Bl.forEach(c_)}function wu(t,n){t.blockedOn===n&&(t.blockedOn=null,np||(np=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ab)))}var Ru=null;function u_(t){Ru!==t&&(Ru=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ru===t&&(Ru=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(tp(r||a)===null)continue;break}var f=it(a);f!==null&&(t.splice(n,3),n-=3,Id(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function vo(t){function n(W){return wu(W,t)}Ps!==null&&wu(Ps,t),zs!==null&&wu(zs,t),Is!==null&&wu(Is,t),Il.forEach(n),Bl.forEach(n);for(var a=0;a<Bs.length;a++){var r=Bs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Bs.length&&(a=Bs[0],a.blockedOn===null);)l_(a),a.blockedOn===null&&Bs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],S=c[qn]||null;if(typeof f=="function")S||u_(a);else if(S){var D=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[qn]||null)D=S.formAction;else if(tp(c)!==null)continue}else D=S.action;typeof D=="function"?a[r+1]=D:(a.splice(r,3),r-=3),u_(a)}}}function f_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function ip(t){this._internalRoot=t}Nu.prototype.render=ip.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=zi();n_(a,r,t,n,null,null)},Nu.prototype.unmount=ip.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n_(t.current,2,null,t,null,null),pu(),n[U]=null}};function Nu(t){this._internalRoot=t}Nu.prototype.unstable_scheduleHydration=function(t){if(t){var n=ca();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Bs.length&&n!==0&&n<Bs[a].priority;a++);Bs.splice(a,0,t),a===0&&l_(t)}};var d_=e.version;if(d_!=="19.3.1")throw Error(s(527,d_,"19.3.1"));Ue.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var sb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:re,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Du=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Du.isDisabled&&Du.supportsFiber)try{Ye=Du.inject(sb),et=Du}catch{}}return Gl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=tv,f=nv,S=iv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=e_(t,1,!1,null,null,a,r,null,c,f,S,f_),t[U]=n.current,Uh(t),new ip(n)},Gl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=tv,S=nv,D=iv,W=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(D=a.onRecoverableError),a.formState!==void 0&&(W=a.formState)),n=e_(t,1,!0,n,a??null,r,c,W,f,S,D,f_),n.context=t_(null),a=n.current,r=zi(),r=la(r),c=Ms(r),c.callback=null,bs(a,c,r),a=r,n.current.lanes=a,oa(n,a),Da(n),t[U]=n.current,Uh(t),new Nu(n)},Gl.version="19.3.1",Gl}var M_;function mb(){if(M_)return rp.exports;M_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),rp.exports=pb(),rp.exports}var gb=mb();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),D1=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=Ee.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...h},p)=>Ee.createElement("svg",{ref:p,...xb,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:D1("lucide",l),...h},[...d.map(([g,_])=>Ee.createElement(g,_)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=(o,e)=>{const i=Ee.forwardRef(({className:s,...l},u)=>Ee.createElement(_b,{ref:u,iconNode:e,className:D1(`lucide-${vb(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],b_=Pt("ArrowLeft",Sb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Mb=Pt("ArrowRight",yb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],Eb=Pt("Award",bb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Ab=Pt("Camera",Tb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],up=Pt("Car",Cb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],L1=Pt("Check",wb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Nb=Pt("ChevronDown",Rb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Lb=Pt("ChevronUp",Db);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ob=Pt("CircleCheck",Ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],zb=Pt("CircleX",Pb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Bb=Pt("Clock",Ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Hb=Pt("Copy",Fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],kb=Pt("Download",Gb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]],U1=Pt("Flag",Vb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],E_=Pt("Gamepad2",jb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],Wb=Pt("GraduationCap",Xb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],T_=Pt("House",qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Zb=Pt("Layers",Yb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],O1=Pt("Lock",Qb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],Jb=Pt("Map",Kb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v6",key:"lw1j43"}],["path",{d:"M9 10h6",key:"9gxzsh"}]],jp=Pt("MessageSquarePlus",$b);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v2",key:"stiyo7"}],["path",{d:"M12 13h.01",key:"y0uutt"}]],t2=Pt("MessageSquareWarning",e2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],i2=Pt("Pause",n2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Io=Pt("Play",a2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],r2=Pt("RefreshCw",s2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o2=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Bo=Pt("RotateCcw",o2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l2=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],c2=Pt("Save",l2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u2=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Xp=Pt("Send",u2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],d2=Pt("ShieldCheck",f2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h2=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],P1=Pt("Sparkles",h2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],m2=Pt("Trash2",p2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Fo=Pt("Trophy",g2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],x2=Pt("UserCheck",v2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],S2=Pt("Volume2",_2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],M2=Pt("VolumeX",y2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],cc=Pt("X",b2);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E2=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],T2=Pt("Zap",E2),A2="/arcade/".replace(/\/$/,""),C2=`${A2}/api`;async function Hn(o,e){const i=await fetch(`${C2}${o}`,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)||{}},...e}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||`Request failed (${i.status})`);return s}function w2(){return Hn("/meta")}function A_(o){return Hn("/quiz-packs")}function R2(o){return Hn("/players/guest",{method:"POST",body:JSON.stringify(o)})}function N2(o){return Hn("/attempts",{method:"POST",body:JSON.stringify(o)})}function D2(o,e){return Hn(`/attempts/${encodeURIComponent(o)}/answer`,{method:"POST",body:JSON.stringify(e)})}function L2(o,e){return Hn(`/attempts/${encodeURIComponent(o)}/submit`,{method:"POST",body:JSON.stringify(e)})}function Wp(o,e){const i=new URLSearchParams({period:o,packId:e});return Hn(`/leaderboard?${i.toString()}`)}function U2(o,e){return Hn("/leaderboard/report",{method:"POST",body:JSON.stringify({playerId:o,reason:e})})}function z1(o){return Hn("/submissions",{method:"POST",body:JSON.stringify(o)})}function O2(o){return Hn("/feedback",{method:"POST",body:JSON.stringify(o)})}function P2(o){return Hn("/admin/login",{method:"POST",body:JSON.stringify({password:o})})}function z2(o){return Hn("/admin/submissions",{headers:{"x-admin-token":o}})}function I2(o,e,i){return Hn(`/admin/submissions/${encodeURIComponent(e)}`,{method:"PATCH",headers:{"x-admin-token":o},body:JSON.stringify({moderationStatus:i})})}function B2(o,e){return Hn(`/admin/submissions/${encodeURIComponent(e)}`,{method:"DELETE",headers:{"x-admin-token":o}})}function F2(o,e="all"){return Hn("/admin/leaderboard/reset",{method:"POST",headers:{"x-admin-token":o},body:JSON.stringify({packId:e})})}function H2(o){return Hn("/admin/questions",{headers:{"x-admin-token":o}})}function G2(o,e,i){return Hn(`/admin/packs/${encodeURIComponent(e)}/questions`,{method:"PUT",headers:{"x-admin-token":o},body:JSON.stringify({questionIds:i})})}function k2(o="campus-loop"){return Hn(`/campus-run/leaderboard?routeId=${encodeURIComponent(o)}`)}function V2(o){return Hn("/campus-run/records",{method:"POST",body:JSON.stringify(o)})}function j2({packs:o,onLeaderboardReset:e,onPacksUpdated:i,onClose:s}){const[l,u]=Ee.useState(""),[d,h]=Ee.useState(null),[p,g]=Ee.useState("questions"),[_,v]=Ee.useState([]),[x,E]=Ee.useState([]),[T,L]=Ee.useState([]),[b,M]=Ee.useState([]),[A,O]=Ee.useState([]),[C,I]=Ee.useState(""),[R,y]=Ee.useState([]),[w,H]=Ee.useState(!1),[B,V]=Ee.useState("all"),[G,ne]=Ee.useState(!1),[z,q]=Ee.useState(null),[j,X]=Ee.useState(!1),[te,Z]=Ee.useState(null),ce=Ee.useCallback(async ee=>{X(!0),Z(null);try{const[re,Ue]=await Promise.all([z2(ee),H2(ee)]);v(re.submissions),E(re.feedback),L(Ue.groups),M(Ue.questions),O(Ue.packs),Ue.packs.length>0&&I($e=>{const _e=$e&&Ue.packs.some(Ke=>Ke.id===$e)?$e:Ue.packs[0].id,Fe=Ue.packs.find(Ke=>Ke.id===_e);return Fe&&y(Fe.selectedQuestionIds),_e})}catch(re){Z(re instanceof Error?re.message:"Failed to load admin data.")}finally{X(!1)}},[]);Ee.useEffect(()=>{d&&ce(d)},[d,ce]);const Se=A.find(ee=>ee.id===C)||null;function Ie(ee){I(ee);const re=A.find(Ue=>Ue.id===ee);y(re?re.selectedQuestionIds:[]),q(null),Z(null)}function lt(ee){y(re=>re.includes(ee)?re.filter(Ue=>Ue!==ee):[...re,ee])}function P(ee,re){const Ue=!!(Se!=null&&Se.scored),$e=b.filter(_e=>_e.group===ee&&(!Ue||_e.scoredCapable)).map(_e=>_e.id);y(_e=>{if(re){const Ke=new Set(_e);for(const ut of $e)Ke.add(ut);return Array.from(Ke)}const Fe=new Set($e);return _e.filter(Ke=>!Fe.has(Ke))})}async function se(ee=!1){if(!(!d||!Se)){H(!0),Z(null),q(null);try{const re=await G2(d,Se.id,ee?null:R);O(Ue=>Ue.map($e=>$e.id===Se.id?{...$e,selectedQuestionIds:re.selectedQuestionIds}:$e)),y(re.selectedQuestionIds),q(ee?`Reset "${Se.title}" back to default (${re.selectedQuestionIds.length} questions).`:`Saved "${Se.title}" with ${re.selectedQuestionIds.length} questions!`),i()}catch(re){Z(re instanceof Error?re.message:"Could not save pack questions.")}finally{H(!1)}}}async function Te(ee){ee.preventDefault(),Z(null),X(!0);try{const re=await P2(l);h(re.adminToken),u("")}catch(re){Z(re instanceof Error?re.message:"Invalid password.")}finally{X(!1)}}async function De(ee,re){if(d)try{await I2(d,ee,re),await ce(d)}catch(Ue){Z(Ue instanceof Error?Ue.message:"Could not update status.")}}async function be(ee){if(d)try{await B2(d,ee),await ce(d)}catch(re){Z(re instanceof Error?re.message:"Could not delete item.")}}async function Be(){if(d){if(!G){ne(!0);return}Z(null),q(null);try{const ee=await F2(d,B);q(`Leaderboard reset! Cleared ${ee.clearedCount} score entry(s).`),ne(!1),e()}catch(ee){Z(ee instanceof Error?ee.message:"Could not reset leaderboard.")}}}return m.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"admin-modal-title",children:m.jsxs("div",{className:"modal-card",style:{maxWidth:680},children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[m.jsxs("h2",{id:"admin-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[m.jsx(O1,{size:20,color:"#8b5cf6"}),"Admin Vault"]}),m.jsx("button",{type:"button",className:"icon-btn",onClick:s,"aria-label":"Close admin modal",children:m.jsx(cc,{size:18})})]}),z&&m.jsx("div",{className:"success-box",children:z}),te&&m.jsx("div",{className:"error-box",children:te}),d?m.jsxs("div",{children:[m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14},children:[m.jsxs("button",{type:"button",className:`btn btn-sm ${p==="questions"?"btn-purple":"btn-secondary"}`,onClick:()=>g("questions"),children:[m.jsx(Zb,{size:14})," Section Questions (",b.length,")"]}),m.jsxs("button",{type:"button",className:`btn btn-sm ${p==="submissions"?"btn-purple":"btn-secondary"}`,onClick:()=>g("submissions"),children:["Submissions (",_.length,")"]}),m.jsx("button",{type:"button",className:`btn btn-sm ${p==="leaderboard"?"btn-purple":"btn-secondary"}`,onClick:()=>g("leaderboard"),children:"Leaderboard Reset"})]}),p==="questions"&&m.jsxs("div",{children:[m.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12},children:A.map(ee=>{const re=ee.id===C;return m.jsxs("button",{type:"button",className:`btn btn-sm ${re?"btn-lime":"btn-secondary"}`,onClick:()=>Ie(ee.id),children:[ee.title," (",re?R.length:ee.selectedQuestionIds.length,")"]},ee.id)})}),Se&&m.jsxs(m.Fragment,{children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8,padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",marginBottom:12},children:[m.jsx("div",{style:{fontSize:"0.84rem",fontWeight:700,color:"var(--text-muted)"},children:Se.scored?"Scored section: choose questions with official answers.":"Unscored fun section: any question from any group works."}),m.jsxs("div",{style:{display:"flex",gap:8},children:[m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:w,onClick:()=>void se(!0),children:[m.jsx(Bo,{size:13})," Reset Default"]}),m.jsxs("button",{type:"button",className:"btn btn-purple btn-sm",disabled:w||R.length===0,onClick:()=>void se(!1),children:[m.jsx(c2,{size:13})," Save (",R.length,")"]})]})]}),m.jsx("div",{style:{display:"grid",gap:12,maxHeight:390,overflowY:"auto",paddingRight:4},children:T.map(ee=>{const re=b.filter($e=>$e.group===ee.id),Ue=re.filter($e=>R.includes($e.id)).length;return m.jsxs("div",{style:{padding:12,borderRadius:14,background:"#ffffff",border:"2px solid var(--border-card)"},children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[m.jsxs("strong",{style:{fontSize:"0.92rem"},children:[ee.label," (",Ue,"/",re.length,")"]}),m.jsxs("div",{style:{display:"flex",gap:6},children:[m.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>P(ee.id,!0),children:"Select All"}),m.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>P(ee.id,!1),children:"Clear"})]})]}),m.jsx("div",{style:{display:"grid",gap:6},children:re.map($e=>{const _e=Se.scored&&!$e.scoredCapable,Fe=R.includes($e.id);return m.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:8,padding:"6px 8px",borderRadius:10,background:Fe?"#f5f3ff":"#f8fafc",opacity:_e?.52:1,cursor:_e?"not-allowed":"pointer",fontSize:"0.84rem"},children:[m.jsx("input",{type:"checkbox",checked:Fe,disabled:_e,onChange:()=>lt($e.id),style:{marginTop:3}}),m.jsxs("div",{style:{flex:1},children:[m.jsxs("div",{style:{fontWeight:700,lineHeight:1.3},children:[m.jsx("span",{className:"tag-pill",style:{marginRight:6,fontSize:"0.72rem"},children:$e.id}),$e.prompt]}),m.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)",marginTop:2},children:[$e.tag,$e.correctLabel?` • Ans: ${$e.correctLabel}`:" • Vibe-only (unscored)"]})]})]},$e.id)})})]},ee.id)})})]})]}),p==="leaderboard"&&m.jsxs("div",{style:{padding:14,borderRadius:14,background:"#fff7ed",border:"2px solid #fdba74",marginBottom:16},children:[m.jsx("div",{style:{fontWeight:800,marginBottom:8,color:"#9a3412"},children:"Leaderboard Controls"}),m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[m.jsxs("select",{"aria-label":"Select pack leaderboard to reset",className:"select",style:{flex:1,minWidth:180},value:B,onChange:ee=>{V(ee.target.value),ne(!1)},children:[m.jsx("option",{value:"all",children:"Reset Entire Leaderboard"}),m.jsx("option",{value:"campus-run",children:"Reset Campus Run Times"}),o.filter(ee=>ee.scored).map(ee=>m.jsxs("option",{value:ee.id,children:["Reset ",ee.title," Only"]},ee.id))]}),m.jsxs("button",{type:"button",className:"btn btn-orange btn-sm",onClick:()=>void Be(),children:[m.jsx(Bo,{size:14}),G?"Confirm Reset?":"Reset Leaderboard"]}),G&&m.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>ne(!1),children:"Cancel"})]})]}),p==="submissions"&&m.jsxs("div",{children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[m.jsxs("span",{className:"tag-pill tag-pill-live",children:[_.length," Brainrot Questions • ",x.length," Notes"]}),m.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void ce(d),children:"Refresh"})]}),j?m.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading submissions..."}):_.length===0?m.jsx("p",{style:{color:"var(--text-muted)"},children:"No user-submitted brainrot questions yet."}):m.jsx("div",{style:{display:"grid",gap:10,marginBottom:18},children:_.map(ee=>m.jsxs("div",{style:{padding:14,borderRadius:14,background:"#f8fafc",border:"2px solid var(--border-card)"},children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:8,marginBottom:6,flexWrap:"wrap"},children:[m.jsx("span",{className:"tag-pill",children:ee.category}),m.jsx("span",{className:ee.moderationStatus==="approved"?"tag-pill tag-pill-live":ee.moderationStatus==="rejected"?"tag-pill tag-pill-soon":"tag-pill tag-pill-fun",children:ee.moderationStatus})]}),m.jsx("div",{style:{fontWeight:800,marginBottom:6},children:ee.prompt}),ee.options.length>0&&m.jsxs("div",{style:{fontSize:"0.85rem",color:"var(--text-muted)",marginBottom:8},children:["Options: ",ee.options.join(" | ")]}),m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[m.jsxs("span",{style:{fontSize:"0.78rem",color:"var(--text-muted)",fontWeight:700},children:["By ",ee.suggestedByNickname]}),m.jsxs("div",{style:{display:"flex",gap:6},children:[m.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:()=>void De(ee.id,"approved"),children:[m.jsx(L1,{size:14})," Approve"]}),m.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void De(ee.id,"rejected"),children:"Reject"}),m.jsx("button",{type:"button",className:"icon-btn","aria-label":"Delete submission",onClick:()=>void be(ee.id),children:m.jsx(m2,{size:14,color:"#dc2626"})})]})]})]},ee.id))}),x.length>0&&m.jsxs("div",{children:[m.jsx("h3",{style:{margin:"12px 0 8px",fontSize:"1rem"},children:"General Notes"}),m.jsx("div",{style:{display:"grid",gap:8},children:x.map(ee=>m.jsxs("div",{style:{padding:10,borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.86rem"},children:[m.jsxs("strong",{children:[ee.topic,":"]})," ",ee.message]},ee.id))})]})]})]}):m.jsxs("form",{onSubmit:Te,children:[m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"admin-pass-input",className:"field-label",children:"Admin Password"}),m.jsx("input",{id:"admin-pass-input",type:"password",className:"input",value:l,onChange:ee=>u(ee.target.value),placeholder:"Enter admin password",required:!0,autoFocus:!0})]}),m.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"Cancel"}),m.jsx("button",{type:"submit",className:"btn btn-purple",disabled:j,children:j?"Checking...":"Unlock Vault"})]})]})]})})}let kl=null;function X2(){if(typeof window>"u")return null;const o=window.AudioContext||window.webkitAudioContext;return o?(kl||(kl=new o),kl.state==="suspended"&&kl.resume().catch(()=>{}),kl):null}function es(o,e,i="triangle",s=.08,l=0){const u=X2();if(!u)return;const d=u.createOscillator(),h=u.createGain();d.type=i,d.frequency.setValueAtTime(o,u.currentTime+l),h.gain.setValueAtTime(s,u.currentTime+l),h.gain.exponentialRampToValueAtTime(.001,u.currentTime+l+e),d.connect(h),h.connect(u.destination),d.start(u.currentTime+l),d.stop(u.currentTime+l+e)}function Hi(o,e){if(o)try{e==="tap"?es(520,.07,"sine",.06):e==="correct"?(es(587.33,.1,"triangle",.09,0),es(880,.14,"triangle",.09,.08)):e==="miss"?(es(320,.11,"sawtooth",.05,0),es(240,.14,"sawtooth",.05,.09)):e==="finish"&&(es(523.25,.12,"triangle",.08,0),es(659.25,.12,"triangle",.08,.1),es(783.99,.14,"triangle",.08,.2),es(1046.5,.24,"triangle",.09,.3))}catch{}}const Tr=[{id:"bike",name:"Bike",emoji:"🏍️",tagline:"Fast & nimble • Quick turns",maxSpeed:64,accel:58,turnSpeed:2.9,primaryColor:959977,accentColor:988970},{id:"auto",name:"Auto",emoji:"🛺",tagline:"Classic 3-wheeler • Agile drift",maxSpeed:54,accel:48,turnSpeed:2.65,primaryColor:16436245,accentColor:1483594},{id:"buggy",name:"E-Buggy",emoji:"⚡",tagline:"Electric campus EV • Smooth torque",maxSpeed:50,accel:52,turnSpeed:2.55,primaryColor:16317180,accentColor:1357990},{id:"bus",name:"College Yellow Big Bus",emoji:"🚌",tagline:"Heavy highway boss • Unstoppable",maxSpeed:46,accel:34,turnSpeed:1.95,primaryColor:16498468,accentColor:1976635}],zm=[{x:0,z:-220,w:880,d:18,name:"College Main Ln"},{x:10,z:-80,w:830,d:14},{x:10,z:62,w:830,d:14},{x:-30,z:235,w:740,d:14},{x:-425,z:30,w:16,d:560,name:"Mathiyasena Rd"},{x:-270,z:24,w:14,d:525},{x:-78,z:24,w:14,d:525},{x:118,z:24,w:14,d:525},{x:318,z:24,w:14,d:525}],Ho=[{id:"aids",num:"36",name:"AI&DS Block",shortName:"#36 AI&DS",x:-135,z:-345,w:46,d:26,h:14,color:14739455,roofColor:5195493},{id:"acic",num:"★",name:"ACIC Mepco Innovative Foundation",shortName:"ACIC Foundation",x:16,z:-348,w:54,d:30,h:13,color:15857145,roofColor:959977},{id:"convention",num:"18",name:"Mepco Convention Centre",shortName:"#18 Convention Centre",x:-355,z:-290,w:86,d:54,h:20,color:16317180,roofColor:2450411},{id:"library",num:"3",name:"Library Block",shortName:"#3 Library",x:-218,z:-282,w:52,d:38,h:16,color:16708551,roofColor:889992},{id:"cse",num:"6",name:"Computer Engg. Block",shortName:"#6 CSE Block",x:-45,z:-290,w:84,d:64,h:18,color:14870768,roofColor:6514417,shape:"courtyard"},{id:"mech",num:"7",name:"Mechanical Engg. Block",shortName:"#7 Mech Block",x:112,z:-282,w:72,d:46,h:15,color:15857145,roofColor:16347926},{id:"guesthouse",num:"33",name:"Guest House",shortName:"#33 Guest House",x:264,z:-272,w:42,d:24,h:10,color:16776171,roofColor:8702998},{id:"narmada",num:"22",name:"Narmada Hostel",shortName:"#22 Narmada Hostel",x:405,z:-285,w:84,d:84,h:16,color:16708338,roofColor:15485081,shape:"star"},{id:"admin",num:"1",name:"Ayya Nadar Janaki Ammal Administrative Block",shortName:"#1 Admin Block",x:-350,z:-148,w:102,d:36,h:20,color:16777215,roofColor:15680580},{id:"civil",num:"2",name:"Civil Engineering Block",shortName:"#2 Civil Block",x:-214,z:-150,w:48,d:44,h:15,color:15857145,roofColor:959977,shape:"courtyard"},{id:"eee",num:"4",name:"EEE Block",shortName:"#4 EEE Block",x:-144,z:-150,w:48,d:38,h:15,color:16710083,roofColor:15381256,shape:"courtyard"},{id:"tmb",num:"17",name:"TMB Bank with ATM",shortName:"#17 TMB ATM",x:-102,z:-178,w:18,d:16,h:8,color:16777215,roofColor:1483594},{id:"ece",num:"5",name:"ECE Block",shortName:"#5 ECE Block",x:20,z:-150,w:84,d:34,h:16,color:15793658,roofColor:1357990},{id:"safety",num:"8",name:"Safety Engineering Block",shortName:"#8 Safety Block",x:162,z:-150,w:34,d:30,h:13,color:16317180,roofColor:16096779},{id:"brahmaputra",num:"24",name:"Brahmaputra Hostel",shortName:"#24 Brahmaputra",x:256,z:-150,w:74,d:42,h:16,color:15726335,roofColor:3900150},{id:"kavery",num:"23",name:"Kavery Hostel",shortName:"#23 Kavery Hostel",x:396,z:-150,w:72,d:42,h:16,color:16643327,roofColor:11032055,shape:"h"},{id:"sh",num:"13",name:"Science & Humanities Block",shortName:"#13 S&H Block",x:-210,z:-12,w:64,d:48,h:16,color:16317180,roofColor:1096065,shape:"courtyard"},{id:"canteen",num:"14",name:"Students' Amenities Centre - I (Canteen)",shortName:"#14 Canteen (Amenities I)",x:-124,z:-42,w:36,d:28,h:11,color:16772565,roofColor:16347926},{id:"principal",num:"30",name:"Principal's Quarters",shortName:"#30 Principal Qtrs",x:-136,z:24,w:30,d:22,h:9,color:16776171,roofColor:13273604},{id:"workshop",num:"9",name:"Central Workshop & Dispensary",shortName:"#9 Workshop & Dispensary",x:-14,z:-16,w:56,d:44,h:14,color:16777215,roofColor:16007006},{id:"krishna",num:"20",name:"Krishna Hostel",shortName:"#20 Krishna Hostel",x:218,z:-10,w:72,d:52,h:16,color:15793652,roofColor:2278750,shape:"y"},{id:"godavari",num:"21",name:"Godavari Hostel",shortName:"#21 Godavari Hostel",x:396,z:-10,w:72,d:52,h:16,color:15531775,roofColor:440020,shape:"h"},{id:"staffb",num:"32",name:"Staff Quarters - B-S Blocks",shortName:"#32 Staff Qtrs B-S",x:-460,z:76,w:36,d:148,h:10,color:16317180,roofColor:6583435},{id:"yamuna",num:"25",name:"Yamuna Hostel",shortName:"#25 Yamuna Hostel",x:-350,z:128,w:72,d:38,h:15,color:16642808,roofColor:15485081},{id:"ganga",num:"26",name:"Ganga Hostel",shortName:"#26 Ganga Hostel",x:-212,z:128,w:54,d:38,h:15,color:16118783,roofColor:9133302},{id:"stadium",num:"15",name:"Indoor Stadium & Gymnasium",shortName:"#15 Indoor Stadium",x:26,z:92,w:54,d:26,h:12,color:15857145,roofColor:959977},{id:"yoga",num:"19",name:"Yoga & Rifle Shooting Range",shortName:"#19 Yoga & Range",x:86,z:88,w:26,d:22,h:9,color:16710083,roofColor:8702998},{id:"pavilion",num:"16",name:"Sports Pavilion & Gallery",shortName:"#16 Sports Pavilion",x:-46,z:174,w:22,d:48,h:10,color:16317180,roofColor:16347926},{id:"waterplant",num:"34",name:"Mineral Water Plant",shortName:"#34 Water Plant",x:86,z:126,w:20,d:18,h:8,color:14742270,roofColor:165063},{id:"arch",num:"11",name:"Architecture Block",shortName:"#11 Architecture",x:216,z:144,w:68,d:56,h:16,color:16776171,roofColor:14251782,shape:"courtyard"},{id:"biotech",num:"10",name:"Biotechnology Block",shortName:"#10 Biotech Block",x:392,z:142,w:60,d:44,h:15,color:15531509,roofColor:366185},{id:"staffa",num:"31",name:"Staff Quarters - A Block",shortName:"#31 Staff Qtrs A",x:-234,z:196,w:26,d:20,h:9,color:16317180,roofColor:6583435},{id:"sindhu",num:"27",name:"Sindhu Hostel",shortName:"#27 Sindhu Hostel",x:-350,z:288,w:74,d:44,h:16,color:16317180,roofColor:6514417},{id:"mahanathi",num:"28",name:"Mahanathi Hostel",shortName:"#28 Mahanathi",x:-212,z:288,w:72,d:44,h:16,color:15793658,roofColor:1357990},{id:"thamirabharani",num:"29",name:"Thamirabharani Hostel",shortName:"#29 Thamirabharani",x:-160,z:348,w:78,d:44,h:16,color:16708338,roofColor:15680580},{id:"mca",num:"12",name:"Management Studies & MCA Block",shortName:"#12 MCA / Mgmt",x:222,z:298,w:76,d:68,h:17,color:16317180,roofColor:16347926,shape:"courtyard"},{id:"amenities2",num:"35",name:"Students' Amenities Centre - II",shortName:"#35 Amenities II",x:374,z:306,w:34,d:26,h:10,color:16772565,roofColor:16096779}],W2=[{id:"tk1",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-108,z:-80},{id:"tk2",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-50},{id:"tk3",kind:"munch",label:"Munch Token",emoji:"🍫",points:50,boost:1,x:-140,z:-80},{id:"tk4",kind:"dairymilk",label:"Dairy Milk Token",emoji:"💜",points:60,boost:1.4,x:-78,z:-18},{id:"tk5",kind:"jigarthanda",label:"Jigarthanda Token",emoji:"🥤",points:50,boost:2.2,x:-162,z:-80},{id:"tk6",kind:"chickenpuffs",label:"Chicken Puffs Token",emoji:"🥟",points:50,boost:1.5,x:-78,z:-72}],lf=[{id:"cat1",title:"CAT 1",subtitle:"Found near Library & CSE Zone",locationHint:"North Academic Wing (#3 Library / #6 CSE)",bonusPoints:100,x:-144,z:-220,question:{prompt:"CAT 1 Paper Unlocked! Quick check: What is the price of a Veg Puff at the canteen?",options:["₹12","₹20","₹30"],correctIndex:1}},{id:"cat2",title:"CAT 2",subtitle:"Found near Hostel Corridor",locationHint:"East Hostel Junction (#20 Krishna / #24 Brahmaputra)",bonusPoints:100,x:318,z:-80,question:{prompt:"CAT 2 Paper Unlocked! Quick check: Hostel social hour kicks off right after:",options:["6:00 AM","4:15 PM","10:30 PM study time"],correctIndex:2}},{id:"cat3",title:"CAT 3 (Special Test Bonus!)",subtitle:"Found in South Campus",locationHint:"South-East Zone (#11 Architecture / #12 MCA)",bonusPoints:200,x:118,z:235,question:{prompt:"SPECIAL TEST BONUS (CAT 3)! Finish the Last Wednesday Feast trio: Palkova, Beeda & ____?",options:["Jigarthanda","Noodles","Munch"],correctIndex:0}}],qs=[{id:"cp1",label:"ECE & CSE Junction",x:30,z:-220},{id:"cp2",label:"Narmada & Guest House Corner",x:318,z:-220},{id:"cp3",label:"Krishna & Godavari Road",x:318,z:62},{id:"cp4",label:"Mepco Play Ground Track",x:118,z:185},{id:"cp5",label:"Amenities Centre (Canteen)",x:-78,z:-80},{id:"cp6",label:"Convention Centre Finish!",x:-385,z:-220}],Hs={minX:-485,maxX:485,minZ:-375,maxZ:380},fp={x:-310,z:-220,heading:Math.PI/2};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Im="187",q2=0,C_=1,Y2=2,cf=1,I1=2,$l=3,Cr=0,mi=1,aa=2,Ar=0,tc=1,fs=2,w_=3,R_=4,Z2=5,zo=100,Q2=101,K2=102,J2=103,$2=104,eE=200,tE=201,nE=202,iE=203,B1=204,F1=205,aE=206,sE=207,rE=208,oE=209,lE=210,cE=211,uE=212,fE=213,dE=214,qp=0,Yp=1,Zp=2,nc=3,Qp=4,Kp=5,Jp=6,$p=7,H1=0,hE=1,pE=2,ls=0,Bm=1,Fm=2,Hm=3,Cf=4,Gm=5,km=6,Vm=7,G1=300,ko=301,ic=302,dp=303,hp=304,ac=1e3,hi=1001,em=1002,ei=1003,mE=1004,Lu=1005,wi=1006,pp=1007,Ys=1008,Gi=1009,k1=1010,V1=1011,sc=1012,jm=1013,Ia=1014,_a=1015,gi=1016,Xm=1017,Wm=1018,Vo=1020,j1=35902,X1=35899,W1=1021,q1=1022,Pa=1023,Ks=1026,Zs=1027,qm=1028,Ym=1029,wr=1030,Zm=1031,Qm=1033,uf=33776,ff=33777,df=33778,hf=33779,tm=35840,nm=35841,im=35842,am=35843,sm=36196,rm=37492,om=37496,lm=37488,cm=37489,vf=37490,um=37491,fm=37808,dm=37809,hm=37810,pm=37811,mm=37812,gm=37813,vm=37814,xm=37815,_m=37816,Sm=37817,ym=37818,Mm=37819,bm=37820,Em=37821,Tm=36492,Am=36494,Cm=36495,wm=36283,Rm=36284,xf=36285,Nm=36286,gE=3200,Dm=0,vE=1,Ws="",Ci="srgb",_f="srgb-linear",Sf="linear",Jt="srgb",mp=7680,xE=519,_E=512,SE=513,yE=514,Y1=515,ME=516,bE=517,Z1=518,Q1=519,K1=35044,N_="300 es",Sa=2e3,rc=2001;function EE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function yf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function TE(){const o=yf("canvas");return o.style.display="block",o}const D_={};function Mf(...o){const e="THREE."+o.shift();console.log(e,...o)}function J1(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function yt(...o){o=J1(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Xt(...o){o=J1(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function pf(...o){const e=o.join(" ");e in D_||(D_[e]=!0,yt(...o))}function AE(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const CE={[qp]:qp,[Zp]:Jp,[Qp]:Qp,[nc]:Kp,[Yp]:Yp,[Jp]:Zp,[$p]:$p,[Kp]:nc};class Rr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gp=Math.PI/180,Lm=180/Math.PI;function Nr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ai[o&255]+ai[o>>8&255]+ai[o>>16&255]+ai[o>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[i&63|128]+ai[i>>8&255]+"-"+ai[i>>16&255]+ai[i>>24&255]+ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]).toLowerCase()}function Ft(o,e,i){return Math.max(e,Math.min(i,o))}function wE(o,e){return(o%e+e)%e}function vp(o,e,i){return(1-i)*o+i*e}function RE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function wf(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $1(o,e){if(e.constructor===Float32Array)return o;const i=wf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function eS(o,e){if(e.constructor===Float32Array)return o;const i=wf(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const o0=class o0{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ft(this.x,e.x,i.x),this.y=Ft(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ft(this.x,e,i),this.y=Ft(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ft(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};o0.prototype.isVector2=!0;let at=o0;class Yo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let p=s[l+0],g=s[l+1],_=s[l+2],v=s[l+3],x=u[d+0],E=u[d+1],T=u[d+2],L=u[d+3];if(v!==L||p!==x||g!==E||_!==T){let b=p*x+g*E+_*T+v*L;b<0&&(x=-x,E=-E,T=-T,L=-L,b=-b);let M=1-h;if(b<.9995){const A=Math.acos(b),O=Math.sin(A);M=Math.sin(M*A)/O,h=Math.sin(h*A)/O,p=p*M+x*h,g=g*M+E*h,_=_*M+T*h,v=v*M+L*h}else{p=p*M+x*h,g=g*M+E*h,_=_*M+T*h,v=v*M+L*h;const A=1/Math.sqrt(p*p+g*g+_*_+v*v);p*=A,g*=A,_*=A,v*=A}}e[i]=p,e[i+1]=g,e[i+2]=_,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],p=s[l+1],g=s[l+2],_=s[l+3],v=u[d],x=u[d+1],E=u[d+2],T=u[d+3];return e[i]=h*T+_*v+p*E-g*x,e[i+1]=p*T+_*x+g*v-h*E,e[i+2]=g*T+_*E+h*x-p*v,e[i+3]=_*T-h*v-p*x-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,p=Math.sin,g=h(s/2),_=h(l/2),v=h(u/2),x=p(s/2),E=p(l/2),T=p(u/2);switch(d){case"XYZ":this._x=x*_*v+g*E*T,this._y=g*E*v-x*_*T,this._z=g*_*T+x*E*v,this._w=g*_*v-x*E*T;break;case"YXZ":this._x=x*_*v+g*E*T,this._y=g*E*v-x*_*T,this._z=g*_*T-x*E*v,this._w=g*_*v+x*E*T;break;case"ZXY":this._x=x*_*v-g*E*T,this._y=g*E*v+x*_*T,this._z=g*_*T+x*E*v,this._w=g*_*v-x*E*T;break;case"ZYX":this._x=x*_*v-g*E*T,this._y=g*E*v+x*_*T,this._z=g*_*T-x*E*v,this._w=g*_*v+x*E*T;break;case"YZX":this._x=x*_*v+g*E*T,this._y=g*E*v+x*_*T,this._z=g*_*T-x*E*v,this._w=g*_*v-x*E*T;break;case"XZY":this._x=x*_*v-g*E*T,this._y=g*E*v-x*_*T,this._z=g*_*T+x*E*v,this._w=g*_*v+x*E*T;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],p=i[9],g=i[2],_=i[6],v=i[10],x=s+h+v;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(_-p)*E,this._y=(u-g)*E,this._z=(d-l)*E}else if(s>h&&s>v){const E=2*Math.sqrt(1+s-h-v);this._w=(_-p)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(u+g)/E}else if(h>v){const E=2*Math.sqrt(1+h-s-v);this._w=(u-g)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(p+_)/E}else{const E=2*Math.sqrt(1+v-s-h);this._w=(d-l)/E,this._x=(u+g)/E,this._y=(p+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,p=i._y,g=i._z,_=i._w;return this._x=s*_+d*h+l*g-u*p,this._y=l*_+d*p+u*h-s*g,this._z=u*_+d*g+s*p-l*h,this._w=d*_-s*h-l*p-u*g,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,u=-u,d=-d,h=-h);let p=1-i;if(h<.9995){const g=Math.acos(h),_=Math.sin(g);p=Math.sin(p*g)/_,i=Math.sin(i*g)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const l0=class l0{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(L_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(L_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,p=e.w,g=2*(d*l-h*s),_=2*(h*i-u*l),v=2*(u*s-d*i);return this.x=i+p*g+d*v-h*_,this.y=s+p*_+h*g-u*v,this.z=l+p*v+u*_-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ft(this.x,e.x,i.x),this.y=Ft(this.y,e.y,i.y),this.z=Ft(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ft(this.x,e,i),this.y=Ft(this.y,e,i),this.z=Ft(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-u*h,this.y=u*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return xp.copy(this).projectOnVector(e),this.sub(xp)}reflect(e){return this.sub(xp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ft(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};l0.prototype.isVector3=!0;let oe=l0;const xp=new oe,L_=new Yo,c0=class c0{constructor(e,i,s,l,u,d,h,p,g){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,g)}set(e,i,s,l,u,d,h,p,g){const _=this.elements;return _[0]=e,_[1]=l,_[2]=h,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=d,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],p=s[6],g=s[1],_=s[4],v=s[7],x=s[2],E=s[5],T=s[8],L=l[0],b=l[3],M=l[6],A=l[1],O=l[4],C=l[7],I=l[2],R=l[5],y=l[8];return u[0]=d*L+h*A+p*I,u[3]=d*b+h*O+p*R,u[6]=d*M+h*C+p*y,u[1]=g*L+_*A+v*I,u[4]=g*b+_*O+v*R,u[7]=g*M+_*C+v*y,u[2]=x*L+E*A+T*I,u[5]=x*b+E*O+T*R,u[8]=x*M+E*C+T*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8];return i*d*_-i*h*g-s*u*_+s*h*p+l*u*g-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8],v=_*d-h*g,x=h*p-_*u,E=g*u-d*p,T=i*v+s*x+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/T;return e[0]=v*L,e[1]=(l*g-_*s)*L,e[2]=(h*s-l*d)*L,e[3]=x*L,e[4]=(_*i-l*p)*L,e[5]=(l*u-h*i)*L,e[6]=E*L,e[7]=(s*p-g*i)*L,e[8]=(d*i-s*u)*L,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const p=Math.cos(u),g=Math.sin(u);return this.set(s*p,s*g,-s*(p*d+g*h)+d+e,-l*g,l*p,-l*(-g*d+p*h)+h+i,0,0,1),this}scale(e,i){return pf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_p.makeScale(e,i)),this}rotate(e){return pf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_p.makeRotation(-e)),this}translate(e,i){return pf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_p.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};c0.prototype.isMatrix3=!0;let bt=c0;const _p=new bt,U_=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),O_=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NE(){const o={enabled:!0,workingColorSpace:_f,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Jt&&(l.r=cs(l.r),l.g=cs(l.g),l.b=cs(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Jt&&(l.r=Go(l.r),l.g=Go(l.g),l.b=Go(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ws?Sf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[_f]:{primaries:e,whitePoint:s,transfer:Sf,toXYZ:U_,fromXYZ:O_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:e,whitePoint:s,transfer:Jt,toXYZ:U_,fromXYZ:O_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),o}const Bt=NE();function cs(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Go(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let xo;class DE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{xo===void 0&&(xo=yf("canvas")),xo.width=e.width,xo.height=e.height;const l=xo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=xo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=yf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=cs(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(cs(i[s]/255)*255):i[s]=cs(i[s]);return{data:i,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let LE=0;class Km{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(Sp(l[d].image)):u.push(Sp(l[d]))}else u=Sp(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Sp(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?DE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}let UE=0;const yp=new oe;class ri extends Rr{constructor(e=ri.DEFAULT_IMAGE,i=ri.DEFAULT_MAPPING,s=hi,l=hi,u=wi,d=Ys,h=Pa,p=Gi,g=ri.DEFAULT_ANISOTROPY,_=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=Nr(),this.name="",this.source=new Km(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yp).x}get height(){return this.source.getSize(yp).y}get depth(){return this.source.getSize(yp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){yt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){yt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==G1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ac:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case em:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ac:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case em:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=G1;ri.DEFAULT_ANISOTROPY=1;const u0=class u0{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,g=p[0],_=p[4],v=p[8],x=p[1],E=p[5],T=p[9],L=p[2],b=p[6],M=p[10];if(Math.abs(_-x)<.01&&Math.abs(v-L)<.01&&Math.abs(T-b)<.01){if(Math.abs(_+x)<.1&&Math.abs(v+L)<.1&&Math.abs(T+b)<.1&&Math.abs(g+E+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(g+1)/2,C=(E+1)/2,I=(M+1)/2,R=(_+x)/4,y=(v+L)/4,w=(T+b)/4;return O>C&&O>I?O<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(O),l=R/s,u=y/s):C>I?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=R/l,u=w/l):I<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(I),s=y/u,l=w/u),this.set(s,l,u,i),this}let A=Math.sqrt((b-T)*(b-T)+(v-L)*(v-L)+(x-_)*(x-_));return Math.abs(A)<.001&&(A=1),this.x=(b-T)/A,this.y=(v-L)/A,this.z=(x-_)/A,this.w=Math.acos((g+E+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ft(this.x,e.x,i.x),this.y=Ft(this.y,e.y,i.y),this.z=Ft(this.z,e.z,i.z),this.w=Ft(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ft(this.x,e,i),this.y=Ft(this.y,e,i),this.z=Ft(this.z,e,i),this.w=Ft(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};u0.prototype.isVector4=!0;let vn=u0;class OE extends Rr{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new vn(0,0,e,i),this.scissorTest=!1,this.viewport=new vn(0,0,e,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new ri({width:e,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Km(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends OE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class tS extends ri{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ei,this.minFilter=ei,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class PE extends ri{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ei,this.minFilter=ei,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Af=class Af{constructor(e,i,s,l,u,d,h,p,g,_,v,x,E,T,L,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,g,_,v,x,E,T,L,b)}set(e,i,s,l,u,d,h,p,g,_,v,x,E,T,L,b){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=u,M[5]=d,M[9]=h,M[13]=p,M[2]=g,M[6]=_,M[10]=v,M[14]=x,M[3]=E,M[7]=T,M[11]=L,M[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Af().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/_o.setFromMatrixColumn(e,0).length(),u=1/_o.setFromMatrixColumn(e,1).length(),d=1/_o.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),g=Math.sin(l),_=Math.cos(u),v=Math.sin(u);if(e.order==="XYZ"){const x=d*_,E=d*v,T=h*_,L=h*v;i[0]=p*_,i[4]=-p*v,i[8]=g,i[1]=E+T*g,i[5]=x-L*g,i[9]=-h*p,i[2]=L-x*g,i[6]=T+E*g,i[10]=d*p}else if(e.order==="YXZ"){const x=p*_,E=p*v,T=g*_,L=g*v;i[0]=x+L*h,i[4]=T*h-E,i[8]=d*g,i[1]=d*v,i[5]=d*_,i[9]=-h,i[2]=E*h-T,i[6]=L+x*h,i[10]=d*p}else if(e.order==="ZXY"){const x=p*_,E=p*v,T=g*_,L=g*v;i[0]=x-L*h,i[4]=-d*v,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*_,i[9]=L-x*h,i[2]=-d*g,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const x=d*_,E=d*v,T=h*_,L=h*v;i[0]=p*_,i[4]=T*g-E,i[8]=x*g+L,i[1]=p*v,i[5]=L*g+x,i[9]=E*g-T,i[2]=-g,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const x=d*p,E=d*g,T=h*p,L=h*g;i[0]=p*_,i[4]=L-x*v,i[8]=T*v+E,i[1]=v,i[5]=d*_,i[9]=-h*_,i[2]=-g*_,i[6]=E*v+T,i[10]=x-L*v}else if(e.order==="XZY"){const x=d*p,E=d*g,T=h*p,L=h*g;i[0]=p*_,i[4]=-v,i[8]=g*_,i[1]=x*v+L,i[5]=d*_,i[9]=E*v-T,i[2]=T*v-E,i[6]=h*_,i[10]=L*v+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zE,e,IE)}lookAt(e,i,s){const l=this.elements;return Bi.subVectors(e,i),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),Gs.crossVectors(s,Bi),Gs.lengthSq()===0&&(Math.abs(s.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),Gs.crossVectors(s,Bi)),Gs.normalize(),Uu.crossVectors(Bi,Gs),l[0]=Gs.x,l[4]=Uu.x,l[8]=Bi.x,l[1]=Gs.y,l[5]=Uu.y,l[9]=Bi.y,l[2]=Gs.z,l[6]=Uu.z,l[10]=Bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],p=s[8],g=s[12],_=s[1],v=s[5],x=s[9],E=s[13],T=s[2],L=s[6],b=s[10],M=s[14],A=s[3],O=s[7],C=s[11],I=s[15],R=l[0],y=l[4],w=l[8],H=l[12],B=l[1],V=l[5],G=l[9],ne=l[13],z=l[2],q=l[6],j=l[10],X=l[14],te=l[3],Z=l[7],ce=l[11],Se=l[15];return u[0]=d*R+h*B+p*z+g*te,u[4]=d*y+h*V+p*q+g*Z,u[8]=d*w+h*G+p*j+g*ce,u[12]=d*H+h*ne+p*X+g*Se,u[1]=_*R+v*B+x*z+E*te,u[5]=_*y+v*V+x*q+E*Z,u[9]=_*w+v*G+x*j+E*ce,u[13]=_*H+v*ne+x*X+E*Se,u[2]=T*R+L*B+b*z+M*te,u[6]=T*y+L*V+b*q+M*Z,u[10]=T*w+L*G+b*j+M*ce,u[14]=T*H+L*ne+b*X+M*Se,u[3]=A*R+O*B+C*z+I*te,u[7]=A*y+O*V+C*q+I*Z,u[11]=A*w+O*G+C*j+I*ce,u[15]=A*H+O*ne+C*X+I*Se,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],p=e[9],g=e[13],_=e[2],v=e[6],x=e[10],E=e[14],T=e[3],L=e[7],b=e[11],M=e[15],A=p*E-g*x,O=h*E-g*v,C=h*x-p*v,I=d*E-g*_,R=d*x-p*_,y=d*v-h*_;return i*(L*A-b*O+M*C)-s*(T*A-b*I+M*R)+l*(T*O-L*I+M*y)-u*(T*C-L*R+b*y)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],d=e[5],h=e[9],p=e[2],g=e[6],_=e[10];return i*(d*_-h*g)-s*(u*_-h*p)+l*(u*g-d*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8],v=e[9],x=e[10],E=e[11],T=e[12],L=e[13],b=e[14],M=e[15],A=i*h-s*d,O=i*p-l*d,C=i*g-u*d,I=s*p-l*h,R=s*g-u*h,y=l*g-u*p,w=_*L-v*T,H=_*b-x*T,B=_*M-E*T,V=v*b-x*L,G=v*M-E*L,ne=x*M-E*b,z=A*ne-O*G+C*V+I*B-R*H+y*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/z;return e[0]=(h*ne-p*G+g*V)*q,e[1]=(l*G-s*ne-u*V)*q,e[2]=(L*y-b*R+M*I)*q,e[3]=(x*R-v*y-E*I)*q,e[4]=(p*B-d*ne-g*H)*q,e[5]=(i*ne-l*B+u*H)*q,e[6]=(b*C-T*y-M*O)*q,e[7]=(_*y-x*C+E*O)*q,e[8]=(d*G-h*B+g*w)*q,e[9]=(s*B-i*G-u*w)*q,e[10]=(T*R-L*C+M*A)*q,e[11]=(v*C-_*R-E*A)*q,e[12]=(h*H-d*V-p*w)*q,e[13]=(i*V-s*H+l*w)*q,e[14]=(L*O-T*I-b*A)*q,e[15]=(_*I-v*O+x*A)*q,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,p=e.z,g=u*d,_=u*h;return this.set(g*d+s,g*h-l*p,g*p+l*h,0,g*h+l*p,_*h+s,_*p-l*d,0,g*p-l*h,_*p+l*d,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,p=i._w,g=u+u,_=d+d,v=h+h,x=u*g,E=u*_,T=u*v,L=d*_,b=d*v,M=h*v,A=p*g,O=p*_,C=p*v,I=s.x,R=s.y,y=s.z;return l[0]=(1-(L+M))*I,l[1]=(E+C)*I,l[2]=(T-O)*I,l[3]=0,l[4]=(E-C)*R,l[5]=(1-(x+M))*R,l[6]=(b+A)*R,l[7]=0,l[8]=(T+O)*y,l[9]=(b-A)*y,l[10]=(1-(x+L))*y,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=_o.set(l[0],l[1],l[2]).length();const h=_o.set(l[4],l[5],l[6]).length(),p=_o.set(l[8],l[9],l[10]).length();u<0&&(d=-d),ga.copy(this);const g=1/d,_=1/h,v=1/p;return ga.elements[0]*=g,ga.elements[1]*=g,ga.elements[2]*=g,ga.elements[4]*=_,ga.elements[5]*=_,ga.elements[6]*=_,ga.elements[8]*=v,ga.elements[9]*=v,ga.elements[10]*=v,i.setFromRotationMatrix(ga),s.x=d,s.y=h,s.z=p,this}makePerspective(e,i,s,l,u,d,h=Sa,p=!1){const g=this.elements,_=2*u/(i-e),v=2*u/(s-l),x=(i+e)/(i-e),E=(s+l)/(s-l);let T,L;if(p)T=u/(d-u),L=d*u/(d-u);else if(h===Sa)T=-(d+u)/(d-u),L=-2*d*u/(d-u);else if(h===rc)T=-d/(d-u),L=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=_,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=v,g[9]=E,g[13]=0,g[2]=0,g[6]=0,g[10]=T,g[14]=L,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=Sa,p=!1){const g=this.elements,_=2/(i-e),v=2/(s-l),x=-(i+e)/(i-e),E=-(s+l)/(s-l);let T,L;if(p)T=1/(d-u),L=d/(d-u);else if(h===Sa)T=-2/(d-u),L=-(d+u)/(d-u);else if(h===rc)T=-1/(d-u),L=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=_,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=v,g[9]=0,g[13]=E,g[2]=0,g[6]=0,g[10]=T,g[14]=L,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Af.prototype.isMatrix4=!0;let an=Af;const _o=new oe,ga=new an,zE=new oe(0,0,0),IE=new oe(1,1,1),Gs=new oe,Uu=new oe,Bi=new oe,P_=new an,z_=new Yo;class Js{constructor(e=0,i=0,s=0,l=Js.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],p=l[1],g=l[5],_=l[9],v=l[2],x=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ft(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,E),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return P_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z_.setFromEuler(this),this.setFromQuaternion(z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Js.DEFAULT_ORDER="XYZ";class nS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let BE=0;const I_=new oe,So=new Yo,ts=new an,Ou=new oe,Vl=new oe,FE=new oe,HE=new Yo,B_=new oe(1,0,0),F_=new oe(0,1,0),H_=new oe(0,0,1),G_={type:"added"},GE={type:"removed"},yo={type:"childadded",child:null},Mp={type:"childremoved",child:null};class In extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new oe,i=new Js,s=new Yo,l=new oe(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new an},normalMatrix:{value:new bt}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return So.setFromAxisAngle(e,i),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,i){return So.setFromAxisAngle(e,i),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(B_,e)}rotateY(e){return this.rotateOnAxis(F_,e)}rotateZ(e){return this.rotateOnAxis(H_,e)}translateOnAxis(e,i){return I_.copy(e).applyQuaternion(this.quaternion),this.position.add(I_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(B_,e)}translateY(e){return this.translateOnAxis(F_,e)}translateZ(e){return this.translateOnAxis(H_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Ou.copy(e):Ou.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Vl,Ou,this.up):ts.lookAt(Ou,Vl,this.up),this.quaternion.setFromRotationMatrix(ts),l&&(ts.extractRotation(l.matrixWorld),So.setFromRotationMatrix(ts),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G_),yo.child=e,this.dispatchEvent(yo),yo.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(GE),Mp.child=e,this.dispatchEvent(Mp),Mp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G_),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vl,e,FE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vl,HE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,_=p.length;g<_;g++){const v=p[g];u(e.shapes,v)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(u(e.materials,this.material[p]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),g=d(e.textures),_=d(e.images),v=d(e.shapes),x=d(e.skeletons),E=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),_.length>0&&(s.images=_),v.length>0&&(s.shapes=v),x.length>0&&(s.skeletons=x),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const p=[];for(const g in h){const _=h[g];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}In.DEFAULT_UP=new oe(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ki extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kE={type:"move"};class bp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const L of e.hand.values()){const b=i.getJointPose(L,s),M=this._getHandJoint(g,L);b!==null&&(M.matrix.fromArray(b.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=b.radius),M.visible=b!==null}const _=g.joints["index-finger-tip"],v=g.joints["thumb-tip"],x=_.position.distanceTo(v.position),E=.02,T=.005;g.inputState.pinching&&x>E+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=E-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(kE)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new ki;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const iS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},Pu={h:0,s:0,l:0};function Ep(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class gt{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Bt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Bt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Bt.workingColorSpace){if(e=wE(e,1),i=Ft(i,0,1),s=Ft(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=Ep(d,u,e+1/3),this.g=Ep(d,u,e),this.b=Ep(d,u,e-1/3)}return Bt.colorSpaceToWorking(this,l),this}setStyle(e,i=Ci){function s(u){u!==void 0&&parseFloat(u)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:yt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ci){const s=iS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Go(e.r),this.g=Go(e.g),this.b=Go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ci){return Bt.workingToColorSpace(si.copy(this),e),Math.round(Ft(si.r*255,0,255))*65536+Math.round(Ft(si.g*255,0,255))*256+Math.round(Ft(si.b*255,0,255))}getHexString(e=Ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Bt.workingColorSpace){Bt.workingToColorSpace(si.copy(this),i);const s=si.r,l=si.g,u=si.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let p,g;const _=(h+d)/2;if(h===d)p=0,g=0;else{const v=d-h;switch(g=_<=.5?v/(d+h):v/(2-d-h),d){case s:p=(l-u)/v+(l<u?6:0);break;case l:p=(u-s)/v+2;break;case u:p=(s-l)/v+4;break}p/=6}return e.h=p,e.s=g,e.l=_,e}getRGB(e,i=Bt.workingColorSpace){return Bt.workingToColorSpace(si.copy(this),i),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Ci){Bt.workingToColorSpace(si.copy(this),e);const i=si.r,s=si.g,l=si.b;return e!==Ci?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+i,ks.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ks),e.getHSL(Pu);const s=vp(ks.h,Pu.h,i),l=vp(ks.s,Pu.s,i),u=vp(ks.l,Pu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const si=new gt;gt.NAMES=iS;class Jm{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=i}clone(){return new Jm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class VE extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Js,this.environmentIntensity=1,this.environmentRotation=new Js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const va=new oe,ns=new oe,Tp=new oe,is=new oe,Mo=new oe,bo=new oe,k_=new oe,Ap=new oe,Cp=new oe,wp=new oe,Rp=new vn,Np=new vn,Dp=new vn;class sa{constructor(e=new oe,i=new oe,s=new oe){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),va.subVectors(e,i),l.cross(va);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){va.subVectors(l,i),ns.subVectors(s,i),Tp.subVectors(e,i);const d=va.dot(va),h=va.dot(ns),p=va.dot(Tp),g=ns.dot(ns),_=ns.dot(Tp),v=d*g-h*h;if(v===0)return u.set(0,0,0),null;const x=1/v,E=(g*p-h*_)*x,T=(d*_-h*p)*x;return u.set(1-E-T,T,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,i,s,l,u,d,h,p){return this.getBarycoord(e,i,s,l,is)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,is.x),p.addScaledVector(d,is.y),p.addScaledVector(h,is.z),p)}static getInterpolatedAttribute(e,i,s,l,u,d){return Rp.setScalar(0),Np.setScalar(0),Dp.setScalar(0),Rp.fromBufferAttribute(e,i),Np.fromBufferAttribute(e,s),Dp.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Rp,u.x),d.addScaledVector(Np,u.y),d.addScaledVector(Dp,u.z),d}static isFrontFacing(e,i,s,l){return va.subVectors(s,i),ns.subVectors(e,i),va.cross(ns).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return va.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),va.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return sa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return sa.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return sa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;Mo.subVectors(l,s),bo.subVectors(u,s),Ap.subVectors(e,s);const p=Mo.dot(Ap),g=bo.dot(Ap);if(p<=0&&g<=0)return i.copy(s);Cp.subVectors(e,l);const _=Mo.dot(Cp),v=bo.dot(Cp);if(_>=0&&v<=_)return i.copy(l);const x=p*v-_*g;if(x<=0&&p>=0&&_<=0&&p-_>0)return d=p/(p-_),i.copy(s).addScaledVector(Mo,d);wp.subVectors(e,u);const E=Mo.dot(wp),T=bo.dot(wp);if(T>=0&&E<=T)return i.copy(u);const L=E*g-p*T;if(L<=0&&g>=0&&T<=0)return h=g/(g-T),i.copy(s).addScaledVector(bo,h);const b=_*T-E*v;if(b<=0&&v-_>=0&&E-T>=0)return k_.subVectors(u,l),h=(v-_)/(v-_+(E-T)),i.copy(l).addScaledVector(k_,h);const M=1/(b+L+x);return d=L*M,h=x*M,i.copy(s).addScaledVector(Mo,d).addScaledVector(bo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Dr{constructor(e=new oe(1/0,1/0,1/0),i=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(xa.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(xa.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=xa.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,xa):xa.fromBufferAttribute(u,d),xa.applyMatrix4(e.matrixWorld),this.expandByPoint(xa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),zu.copy(s.boundingBox)),zu.applyMatrix4(e.matrixWorld),this.union(zu)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xa),xa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jl),Iu.subVectors(this.max,jl),Eo.subVectors(e.a,jl),To.subVectors(e.b,jl),Ao.subVectors(e.c,jl),Vs.subVectors(To,Eo),js.subVectors(Ao,To),Sr.subVectors(Eo,Ao);let i=[0,-Vs.z,Vs.y,0,-js.z,js.y,0,-Sr.z,Sr.y,Vs.z,0,-Vs.x,js.z,0,-js.x,Sr.z,0,-Sr.x,-Vs.y,Vs.x,0,-js.y,js.x,0,-Sr.y,Sr.x,0];return!Lp(i,Eo,To,Ao,Iu)||(i=[1,0,0,0,1,0,0,0,1],!Lp(i,Eo,To,Ao,Iu))?!1:(Bu.crossVectors(Vs,js),i=[Bu.x,Bu.y,Bu.z],Lp(i,Eo,To,Ao,Iu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const as=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],xa=new oe,zu=new Dr,Eo=new oe,To=new oe,Ao=new oe,Vs=new oe,js=new oe,Sr=new oe,jl=new oe,Iu=new oe,Bu=new oe,yr=new oe;function Lp(o,e,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){yr.fromArray(o,u);const h=l.x*Math.abs(yr.x)+l.y*Math.abs(yr.y)+l.z*Math.abs(yr.z),p=e.dot(yr),g=i.dot(yr),_=s.dot(yr);if(Math.max(-Math.max(p,g,_),Math.min(p,g,_))>h)return!1}return!0}const On=new oe,Fu=new at;let jE=0;class us extends Rr{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=K1,this.updateRanges=[],this.gpuType=_a,this.version=0,this._normalizationScale=e!==void 0?wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Fu.fromBufferAttribute(this,i),Fu.applyMatrix3(e),this.setXY(i,Fu.x,Fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)On.fromBufferAttribute(this,i),On.applyMatrix3(e),this.setXYZ(i,On.x,On.y,On.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)On.fromBufferAttribute(this,i),On.applyMatrix4(e),this.setXYZ(i,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)On.fromBufferAttribute(this,i),On.applyNormalMatrix(e),this.setXYZ(i,On.x,On.y,On.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)On.fromBufferAttribute(this,i),On.transformDirection(e),this.setXYZ(i,On.x,On.y,On.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):$1(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):eS(e,this.array)}}class aS extends us{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class sS extends us{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class sn extends us{constructor(e,i,s){super(new Float32Array(e),i,s)}}const XE=new Dr,Xl=new oe,Up=new oe;class uc{constructor(e=new oe,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):XE.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xl.subVectors(e,this.center);const i=Xl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Xl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Up.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xl.copy(e.center).add(Up)),this.expandByPoint(Xl.copy(e.center).sub(Up))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let WE=0;const na=new an,Op=new In,Co=new oe,Fi=new Dr,Wl=new Dr,Xn=new oe;class xi extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(EE(e)?sS:aS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new bt().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return na.makeRotationFromQuaternion(e),this.applyMatrix4(na),this}rotateX(e){return na.makeRotationX(e),this.applyMatrix4(na),this}rotateY(e){return na.makeRotationY(e),this.applyMatrix4(na),this}rotateZ(e){return na.makeRotationZ(e),this.applyMatrix4(na),this}translate(e,i,s){return na.makeTranslation(e,i,s),this.applyMatrix4(na),this}scale(e,i,s){return na.makeScale(e,i,s),this.applyMatrix4(na),this}lookAt(e){return Op.lookAt(e),Op.updateMatrix(),this.applyMatrix4(Op.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new sn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Fi.setFromBufferAttribute(u),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const s=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];Wl.setFromBufferAttribute(h),this.morphTargetsRelative?(Xn.addVectors(Fi.min,Wl.min),Fi.expandByPoint(Xn),Xn.addVectors(Fi.max,Wl.max),Fi.expandByPoint(Xn)):(Fi.expandByPoint(Wl.min),Fi.expandByPoint(Wl.max))}Fi.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)Xn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Xn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],p=this.morphTargetsRelative;for(let g=0,_=h.count;g<_;g++)Xn.fromBufferAttribute(h,g),p&&(Co.fromBufferAttribute(e,g),Xn.add(Co)),l=Math.max(l,s.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new us(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],p=[],g=new Uint8Array(s.count);for(let H=0;H<s.count;H++)h[H]=new oe,p[H]=new oe;const _=new oe,v=new oe,x=new oe,E=new at,T=new at,L=new at,b=new oe,M=new oe;function A(H,B,V){g[H]=g[B]=g[V]=1,_.fromBufferAttribute(s,H),v.fromBufferAttribute(s,B),x.fromBufferAttribute(s,V),E.fromBufferAttribute(u,H),T.fromBufferAttribute(u,B),L.fromBufferAttribute(u,V),v.sub(_),x.sub(_),T.sub(E),L.sub(E);const G=1/(T.x*L.y-L.x*T.y);isFinite(G)&&(b.copy(v).multiplyScalar(L.y).addScaledVector(x,-T.y).multiplyScalar(G),M.copy(x).multiplyScalar(T.x).addScaledVector(v,-L.x).multiplyScalar(G),h[H].add(b),h[B].add(b),h[V].add(b),p[H].add(M),p[B].add(M),p[V].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let H=0,B=O.length;H<B;++H){const V=O[H],G=V.start,ne=V.count;for(let z=G,q=G+ne;z<q;z+=3)A(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const C=new oe,I=new oe,R=new oe,y=new oe;function w(H){R.fromBufferAttribute(l,H),y.copy(R);const B=h[H];C.copy(B),C.sub(R.multiplyScalar(R.dot(B))).normalize(),I.crossVectors(y,B);const G=I.dot(p[H])<0?-1:1;d.setXYZW(H,C.x,C.y,C.z,G)}for(let H=0,B=s.count;H<B;++H)g[H]&&w(H);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new us(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,E=s.count;x<E;x++)s.setXYZ(x,0,0,0);const l=new oe,u=new oe,d=new oe,h=new oe,p=new oe,g=new oe,_=new oe,v=new oe;if(e)for(let x=0,E=e.count;x<E;x+=3){const T=e.getX(x+0),L=e.getX(x+1),b=e.getX(x+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,b),_.subVectors(d,u),v.subVectors(l,u),_.cross(v),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,b),h.add(_),p.add(_),g.add(_),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(L,p.x,p.y,p.z),s.setXYZ(b,g.x,g.y,g.z)}else for(let x=0,E=i.count;x<E;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),_.subVectors(d,u),v.subVectors(l,u),_.cross(v),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Xn.fromBufferAttribute(e,i),Xn.normalize(),e.setXYZ(i,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(h,p){const g=h.array,_=h.itemSize,v=h.normalized,x=new g.constructor(p.length*_);let E=0,T=0;for(let L=0,b=p.length;L<b;L++){h.isInterleavedBufferAttribute?E=p[L]*h.data.stride+h.offset:E=p[L]*_;for(let M=0;M<_;M++)x[T++]=g[E++]}return new us(x,_,v)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new xi,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,s);i.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const p=[],g=u[h];for(let _=0,v=g.length;_<v;_++){const x=g[_],E=e(x,s);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],_=[];for(let v=0,x=g.length;v<x;v++){const E=g[v];_.push(E.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const _=l[g];this.setAttribute(g,_.clone(i))}const u=e.morphAttributes;for(const g in u){const _=[],v=u[g];for(let x=0,E=v.length;x<E;x++)_.push(v[x].clone(i));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,_=d.length;g<_;g++){const v=d[g];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qE{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=K1,this.updateRanges=[],this.version=0,this.uuid=Nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=V_(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(e.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=V_(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function V_(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=Nr()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}const fi=new oe;class bf{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=e!==void 0?wf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)fi.fromBufferAttribute(this,i),fi.applyMatrix4(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)fi.fromBufferAttribute(this,i),fi.applyNormalMatrix(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)fi.fromBufferAttribute(this,i),fi.transformDirection(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=u,this}clone(e){if(e===void 0){Mf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new us(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):$1(e,this.data.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):eS(e,this.data.array)}}const Pp=new oe,YE=new oe,ZE=new bt;class os{constructor(e=new oe(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Pp.subVectors(s,i).cross(YE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Pp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||ZE.getNormalMatrix(e),l=this.coplanarPoint(Pp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let QE=0;class Zo extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=tc,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B1,this.blendDst=F1,this.blendEquation=zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=nc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mp,this.stencilZFail=mp,this.stencilZPass=mp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){yt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){yt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new os().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new at().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class rS extends Zo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let wo;const ql=new oe,Ro=new oe,No=new oe,Do=new at,Yl=new at,oS=new an,Hu=new oe,Zl=new oe,Gu=new oe,j_=new at,zp=new at,X_=new at;class KE extends In{constructor(e=new rS){if(super(),this.isSprite=!0,this.type="Sprite",wo===void 0){wo=new xi;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new qE(i,5);wo.setIndex([0,1,2,0,2,3]),wo.setAttribute("position",new bf(s,3,0,!1)),wo.setAttribute("uv",new bf(s,2,3,!1))}this.geometry=wo,this.material=e,this.center=new at(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,i){e.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),oS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-No.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const d=this.center;ku(Hu.set(-.5,-.5,0),No,d,Ro,l,u),ku(Zl.set(.5,-.5,0),No,d,Ro,l,u),ku(Gu.set(.5,.5,0),No,d,Ro,l,u),j_.set(0,0),zp.set(1,0),X_.set(1,1);let h=e.ray.intersectTriangle(Hu,Zl,Gu,!1,ql);if(h===null&&(ku(Zl.set(-.5,.5,0),No,d,Ro,l,u),zp.set(0,1),h=e.ray.intersectTriangle(Hu,Gu,Zl,!1,ql),h===null))return;const p=e.ray.origin.distanceTo(ql);p<e.near||p>e.far||i.push({distance:p,point:ql.clone(),uv:sa.getInterpolation(ql,Hu,Zl,Gu,j_,zp,X_,new at),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const i=super.toJSON(e);return i.object.center=this.center.toArray(),i}}function ku(o,e,i,s,l,u){Do.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Yl.x=u*Do.x-l*Do.y,Yl.y=l*Do.x+u*Do.y):Yl.copy(Do),o.copy(e),o.x+=Yl.x,o.y+=Yl.y,o.applyMatrix4(oS)}const ss=new oe,Ip=new oe,Vu=new oe,ju=new oe;class JE{constructor(e=new oe,i=new oe(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ss.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,i),ss.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Ip.copy(e).add(i).multiplyScalar(.5),Vu.copy(i).sub(e).normalize(),ju.copy(this.origin).sub(Ip);const u=e.distanceTo(i)*.5,d=-this.direction.dot(Vu),h=ju.dot(this.direction),p=-ju.dot(Vu),g=ju.lengthSq(),_=Math.abs(1-d*d);let v,x,E,T;if(_>0)if(v=d*p-h,x=d*h-p,T=u*_,v>=0)if(x>=-T)if(x<=T){const L=1/_;v*=L,x*=L,E=v*(v+d*x+2*h)+x*(d*v+x+2*p)+g}else x=u,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+g;else x=-u,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+g;else x<=-T?(v=Math.max(0,-(-d*u+h)),x=v>0?-u:Math.min(Math.max(-u,-p),u),E=-v*v+x*(x+2*p)+g):x<=T?(v=0,x=Math.min(Math.max(-u,-p),u),E=x*(x+2*p)+g):(v=Math.max(0,-(d*u+h)),x=v>0?u:Math.min(Math.max(-u,-p),u),E=-v*v+x*(x+2*p)+g);else x=d>0?-u:u,v=Math.max(0,-(d*x+h)),E=-v*v+x*(x+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Ip).addScaledVector(Vu,x),E}intersectSphere(e,i){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);const s=ss.dot(this.direction),l=ss.dot(ss)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,p;const g=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,x=this.origin;return g>=0?(s=(e.min.x-x.x)*g,l=(e.max.x-x.x)*g):(s=(e.max.x-x.x)*g,l=(e.min.x-x.x)*g),_>=0?(u=(e.min.y-x.y)*_,d=(e.max.y-x.y)*_):(u=(e.max.y-x.y)*_,d=(e.min.y-x.y)*_),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),v>=0?(h=(e.min.z-x.z)*v,p=(e.max.z-x.z)*v):(h=(e.max.z-x.z)*v,p=(e.min.z-x.z)*v),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,i,s,l,u){const d=this.origin,h=this.direction,p=h.x,g=h.y,_=h.z,v=e.x-d.x,x=e.y-d.y,E=e.z-d.z,T=i.x-d.x,L=i.y-d.y,b=i.z-d.z,M=s.x-d.x,A=s.y-d.y,O=s.z-d.z,C=Math.abs(p),I=Math.abs(g),R=Math.abs(_);let y,w,H,B,V,G,ne,z,q,j,X,te;if(C>=I&&C>=R?(H=p,G=v,q=T,te=M,p>=0?(y=g,w=_,B=x,V=E,ne=L,z=b,j=A,X=O):(y=_,w=g,B=E,V=x,ne=b,z=L,j=O,X=A)):I>=R?(H=g,G=x,q=L,te=A,g>=0?(y=_,w=p,B=E,V=v,ne=b,z=T,j=O,X=M):(y=p,w=_,B=v,V=E,ne=T,z=b,j=M,X=O)):(H=_,G=E,q=b,te=O,_>=0?(y=p,w=g,B=v,V=x,ne=T,z=L,j=M,X=A):(y=g,w=p,B=x,V=v,ne=L,z=T,j=A,X=M)),H===0)return null;const Z=y/H,ce=w/H,Se=1/H,Ie=B-Z*G,lt=V-ce*G,P=ne-Z*q,se=z-ce*q,Te=j-Z*te,De=X-ce*te,be=Te*se-De*P,Be=Ie*De-lt*Te,ee=P*lt-se*Ie;if(l){if(be<0||Be<0||ee<0)return null}else if((be<0||Be<0||ee<0)&&(be>0||Be>0||ee>0))return null;const re=be+Be+ee;if(re===0)return null;const Ue=Se*(be*G+Be*q+ee*te);return(re>0?Ue<0:Ue>0)?null:this.at(Ue/re,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class za extends Zo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.combine=H1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const W_=new an,Mr=new JE,Xu=new uc,q_=new oe,Wu=new oe,qu=new oe,Yu=new oe,Bp=new oe,Zu=new oe,Y_=new oe,Qu=new oe;class He extends In{constructor(e=new xi,i=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){Zu.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const _=h[p],v=u[p];_!==0&&(Bp.fromBufferAttribute(v,e),d?Zu.addScaledVector(Bp,_):Zu.addScaledVector(Bp.sub(i),_))}i.add(Zu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Xu.copy(s.boundingSphere),Xu.applyMatrix4(u),Mr.copy(e.ray).recast(e.near),!(Xu.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Xu,q_)===null||Mr.origin.distanceToSquared(q_)>(e.far-e.near)**2))&&(W_.copy(u).invert(),Mr.copy(e.ray).applyMatrix4(W_),!(s.boundingBox!==null&&Mr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Mr)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,g=u.attributes.uv,_=u.attributes.uv1,v=u.attributes.normal,x=u.groups,E=u.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,L=x.length;T<L;T++){const b=x[T],M=d[b.materialIndex],A=Math.max(b.start,E.start),O=Math.min(h.count,Math.min(b.start+b.count,E.start+E.count));for(let C=A,I=O;C<I;C+=3){const R=h.getX(C),y=h.getX(C+1),w=h.getX(C+2);l=Ku(this,M,e,s,g,_,v,R,y,w),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(h.count,E.start+E.count);for(let b=T,M=L;b<M;b+=3){const A=h.getX(b),O=h.getX(b+1),C=h.getX(b+2);l=Ku(this,d,e,s,g,_,v,A,O,C),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let T=0,L=x.length;T<L;T++){const b=x[T],M=d[b.materialIndex],A=Math.max(b.start,E.start),O=Math.min(p.count,Math.min(b.start+b.count,E.start+E.count));for(let C=A,I=O;C<I;C+=3){const R=C,y=C+1,w=C+2;l=Ku(this,M,e,s,g,_,v,R,y,w),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(p.count,E.start+E.count);for(let b=T,M=L;b<M;b+=3){const A=b,O=b+1,C=b+2;l=Ku(this,d,e,s,g,_,v,A,O,C),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function $E(o,e,i,s,l,u,d,h){let p;if(e.side===mi?p=s.intersectTriangle(d,u,l,!0,h):p=s.intersectTriangle(l,u,d,e.side===Cr,h),p===null)return null;Qu.copy(h),Qu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Qu);return g<i.near||g>i.far?null:{distance:g,point:Qu.clone(),object:o}}function Ku(o,e,i,s,l,u,d,h,p,g){o.getVertexPosition(h,Wu),o.getVertexPosition(p,qu),o.getVertexPosition(g,Yu);const _=$E(o,e,i,s,Wu,qu,Yu,Y_);if(_){const v=new oe;sa.getBarycoord(Y_,Wu,qu,Yu,v),l&&(_.uv=sa.getInterpolatedAttribute(l,h,p,g,v,new at)),u&&(_.uv1=sa.getInterpolatedAttribute(u,h,p,g,v,new at)),d&&(_.normal=sa.getInterpolatedAttribute(d,h,p,g,v,new oe),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:p,c:g,normal:new oe,materialIndex:0};sa.getNormal(Wu,qu,Yu,x.normal),_.face=x,_.barycoord=v}return _}class lS extends ri{constructor(e=null,i=1,s=1,l,u,d,h,p,g=ei,_=ei,v,x){super(null,d,h,p,g,_,l,u,v,x),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Z_ extends us{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lo=new an,Q_=new an,Ju=[],K_=new Dr,eT=new an,Ql=new He,Kl=new uc;class rs extends He{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Z_(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,eT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Dr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Lo),K_.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(K_)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new uc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Lo),Kl.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Kl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,d=e*u+1;for(let h=0;h<s.length;h++)s[h]=l[d+h]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Ql.geometry=this.geometry,Ql.material=this.material,Ql.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kl.copy(this.boundingSphere),Kl.applyMatrix4(s),e.ray.intersectsSphere(Kl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,Lo),Q_.multiplyMatrices(s,Lo),Ql.matrixWorld=Q_,Ql.raycast(e,Ju);for(let d=0,h=Ju.length;d<h;d++){const p=Ju[d];p.instanceId=u,p.object=this,i.push(p)}Ju.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new Z_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new lS(new Float32Array(l*this.count),l,this.count,qm,_a));const u=this.morphTexture.source.data.data;let d=0;for(let g=0;g<s.length;g++)d+=s[g];const h=this.geometry.morphTargetsRelative?1:1-d,p=l*e;return u[p]=h,u.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const br=new uc,tT=new at(.5,.5),$u=new oe;class oc{constructor(e=new os,i=new os,s=new os,l=new os,u=new os,d=new os){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Sa,s=!1){const l=this.planes,u=e.elements,d=u[0],h=u[1],p=u[2],g=u[3],_=u[4],v=u[5],x=u[6],E=u[7],T=u[8],L=u[9],b=u[10],M=u[11],A=u[12],O=u[13],C=u[14],I=u[15];if(l[0].setComponents(g-d,E-_,M-T,I-A).normalize(),l[1].setComponents(g+d,E+_,M+T,I+A).normalize(),l[2].setComponents(g+h,E+v,M+L,I+O).normalize(),l[3].setComponents(g-h,E-v,M-L,I-O).normalize(),s)l[4].setComponents(p,x,b,C).normalize(),l[5].setComponents(g-p,E-x,M-b,I-C).normalize();else if(l[4].setComponents(g-p,E-x,M-b,I-C).normalize(),i===Sa)l[5].setComponents(g+p,E+x,M+b,I+C).normalize();else if(i===rc)l[5].setComponents(p,x,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);const i=tT.distanceTo(e.center);return br.radius=.7071067811865476+i,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if($u.x=l.normal.x>0?e.max.x:e.min.x,$u.y=l.normal.y>0?e.max.y:e.min.y,$u.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint($u)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J_=new an;class $m{constructor(){this.coordinateSystem=Sa,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];J_.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new oc),s[l].setFromProjectionMatrix(J_,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new oc),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new $m().copy(this)}}class cS extends ri{constructor(e=[],i=ko,s,l,u,d,h,p,g,_){super(e,i,s,l,u,d,h,p,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class e0 extends ri{constructor(e,i,s,l,u,d,h,p,g){super(e,i,s,l,u,d,h,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jo extends ri{constructor(e,i,s=Ia,l,u,d,h=ei,p=ei,g,_=Ks,v=1){if(_!==Ks&&_!==Zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:v};super(x,l,u,d,h,p,_,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Km(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class uS extends jo{constructor(e,i=Ia,s=ko,l,u,d=ei,h=ei,p,g=Ks){const _={width:e,height:e,depth:1},v=[_,_,_,_,_,_];super(e,e,i,s,l,u,d,h,p,g),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fS extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dt extends xi{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],_=[],v=[];let x=0,E=0;T("z","y","x",-1,-1,s,i,e,d,u,0),T("z","y","x",1,-1,s,i,-e,d,u,1),T("x","z","y",1,1,e,s,i,l,d,2),T("x","z","y",1,-1,e,s,-i,l,d,3),T("x","y","z",1,-1,e,i,s,l,u,4),T("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(v,2));function T(L,b,M,A,O,C,I,R,y,w,H){const B=C/y,V=I/w,G=C/2,ne=I/2,z=R/2,q=y+1,j=w+1;let X=0,te=0;const Z=new oe;for(let ce=0;ce<j;ce++){const Se=ce*V-ne;for(let Ie=0;Ie<q;Ie++){const lt=Ie*B-G;Z[L]=lt*A,Z[b]=Se*O,Z[M]=z,g.push(Z.x,Z.y,Z.z),Z[L]=0,Z[b]=0,Z[M]=R>0?1:-1,_.push(Z.x,Z.y,Z.z),v.push(Ie/y),v.push(1-ce/w),X+=1}}for(let ce=0;ce<w;ce++)for(let Se=0;Se<y;Se++){const Ie=x+Se+q*ce,lt=x+Se+q*(ce+1),P=x+(Se+1)+q*(ce+1),se=x+(Se+1)+q*ce;p.push(Ie,lt,se),p.push(lt,P,se),te+=6}h.addGroup(E,te,H),E+=te,x+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class t0 extends xi{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],d=[],h=[],p=[],g=new oe,_=new at;d.push(0,0,0),h.push(0,0,1),p.push(.5,.5);for(let v=0,x=3;v<=i;v++,x+=3){const E=s+v/i*l;g.x=e*Math.cos(E),g.y=e*Math.sin(E),d.push(g.x,g.y,g.z),h.push(0,0,1),_.x=(d[x]/e+1)/2,_.y=(d[x+1]/e+1)/2,p.push(_.x,_.y)}for(let v=1;v<=i;v++)u.push(v,v+1,0);this.setIndex(u),this.setAttribute("position",new sn(d,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t0(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fn extends xi{constructor(e=1,i=1,s=1,l=32,u=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:p};const g=this;l=Math.floor(l),u=Math.floor(u);const _=[],v=[],x=[],E=[];let T=0;const L=[],b=s/2;let M=0;A(),d===!1&&(e>0&&O(!0),i>0&&O(!1)),this.setIndex(_),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(x,3)),this.setAttribute("uv",new sn(E,2));function A(){const C=new oe,I=new oe;let R=0;const y=(i-e)/s;for(let w=0;w<=u;w++){const H=[],B=w/u,V=B*(i-e)+e;for(let G=0;G<=l;G++){const ne=G/l,z=ne*p+h,q=Math.sin(z),j=Math.cos(z);I.x=V*q,I.y=-B*s+b,I.z=V*j,v.push(I.x,I.y,I.z),C.set(q,y,j).normalize(),x.push(C.x,C.y,C.z),E.push(ne,1-B),H.push(T++)}L.push(H)}for(let w=0;w<l;w++)for(let H=0;H<u;H++){const B=L[H][w],V=L[H+1][w],G=L[H+1][w+1],ne=L[H][w+1];(e>0||H!==0)&&(_.push(B,V,ne),R+=3),(i>0||H!==u-1)&&(_.push(V,G,ne),R+=3)}g.addGroup(M,R,0),M+=R}function O(C){const I=T,R=new at,y=new oe;let w=0;const H=C===!0?e:i,B=C===!0?1:-1;for(let G=1;G<=l;G++)v.push(0,b*B,0),x.push(0,B,0),E.push(.5,.5),T++;const V=T;for(let G=0;G<=l;G++){const z=G/l*p+h,q=Math.cos(z),j=Math.sin(z);y.x=H*j,y.y=b*B,y.z=H*q,v.push(y.x,y.y,y.z),x.push(0,B,0),R.x=q*.5+.5,R.y=j*.5*B+.5,E.push(R.x,R.y),T++}for(let G=0;G<l;G++){const ne=I+G,z=V+G;C===!0?_.push(z,z+1,ne):_.push(z+1,z,ne),w+=3}g.addGroup(M,w,C===!0?1:2),M+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends fn{constructor(e=1,i=1,s=32,l=1,u=!1,d=0,h=Math.PI*2){super(0,e,i,s,l,u,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h}}static fromJSON(e){return new Qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rf extends xi{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const u=[],d=[];h(l),g(s),_(),this.setAttribute("position",new sn(u,3)),this.setAttribute("normal",new sn(u.slice(),3)),this.setAttribute("uv",new sn(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function h(A){const O=new oe,C=new oe,I=new oe;for(let R=0;R<i.length;R+=3)E(i[R+0],O),E(i[R+1],C),E(i[R+2],I),p(O,C,I,A)}function p(A,O,C,I){const R=I+1,y=[];for(let w=0;w<=R;w++){y[w]=[];const H=A.clone().lerp(C,w/R),B=O.clone().lerp(C,w/R),V=R-w;for(let G=0;G<=V;G++)G===0&&w===R?y[w][G]=H:y[w][G]=H.clone().lerp(B,G/V)}for(let w=0;w<R;w++)for(let H=0;H<2*(R-w)-1;H++){const B=Math.floor(H/2);H%2===0?(x(y[w][B+1]),x(y[w+1][B]),x(y[w][B])):(x(y[w][B+1]),x(y[w+1][B+1]),x(y[w+1][B]))}}function g(A){const O=new oe;for(let C=0;C<u.length;C+=3)O.x=u[C+0],O.y=u[C+1],O.z=u[C+2],O.normalize().multiplyScalar(A),u[C+0]=O.x,u[C+1]=O.y,u[C+2]=O.z}function _(){const A=new oe;for(let O=0;O<u.length;O+=3){A.x=u[O+0],A.y=u[O+1],A.z=u[O+2];const C=b(A)/2/Math.PI+.5,I=M(A)/Math.PI+.5;d.push(C,1-I)}T(),v()}function v(){for(let A=0;A<d.length;A+=6){const O=d[A+0],C=d[A+2],I=d[A+4],R=Math.max(O,C,I),y=Math.min(O,C,I);R>.9&&y<.1&&(O<.2&&(d[A+0]+=1),C<.2&&(d[A+2]+=1),I<.2&&(d[A+4]+=1))}}function x(A){u.push(A.x,A.y,A.z)}function E(A,O){const C=A*3;O.x=e[C+0],O.y=e[C+1],O.z=e[C+2]}function T(){const A=new oe,O=new oe,C=new oe,I=new oe,R=new at,y=new at,w=new at;for(let H=0,B=0;H<u.length;H+=9,B+=6){A.set(u[H+0],u[H+1],u[H+2]),O.set(u[H+3],u[H+4],u[H+5]),C.set(u[H+6],u[H+7],u[H+8]),R.set(d[B+0],d[B+1]),y.set(d[B+2],d[B+3]),w.set(d[B+4],d[B+5]),I.copy(A).add(O).add(C).divideScalar(3);const V=b(I);L(R,B+0,A,V),L(y,B+2,O,V),L(w,B+4,C,V)}}function L(A,O,C,I){I<0&&A.x===1&&(d[O]=A.x-1),C.x===0&&C.z===0&&(d[O]=I/2/Math.PI+.5)}function b(A){return Math.atan2(A.z,-A.x)}function M(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rf(e.vertices,e.indices,e.radius,e.detail)}}class Nf extends Rf{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],u=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,u,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Nf(e.radius,e.detail)}}class n0 extends xi{constructor(e=[new at(0,-.5),new at(.5,0),new at(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=Ft(l,0,Math.PI*2);const u=[],d=[],h=[],p=[],g=[],_=1/i,v=new oe,x=new at,E=new oe,T=new oe,L=new oe;let b=0,M=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:b=e[A+1].x-e[A].x,M=e[A+1].y-e[A].y,E.x=M*1,E.y=-b,E.z=M*0,L.copy(E),E.normalize(),p.push(E.x,E.y,E.z);break;case e.length-1:L.normalize(),p.push(L.x,L.y,L.z);break;default:b=e[A+1].x-e[A].x,M=e[A+1].y-e[A].y,E.x=M*1,E.y=-b,E.z=M*0,T.copy(E),E.x+=L.x,E.y+=L.y,E.z+=L.z,E.normalize(),p.push(E.x,E.y,E.z),L.copy(T)}for(let A=0;A<=i;A++){const O=s+A*_*l,C=Math.sin(O),I=Math.cos(O);for(let R=0;R<=e.length-1;R++){v.x=e[R].x*C,v.y=e[R].y,v.z=e[R].x*I,d.push(v.x,v.y,v.z),x.x=A/i,x.y=R/(e.length-1),h.push(x.x,x.y);const y=p[3*R+0]*C,w=p[3*R+1],H=p[3*R+0]*I;g.push(y,w,H)}}for(let A=0;A<i;A++)for(let O=0;O<e.length-1;O++){const C=O+A*e.length,I=C,R=C+e.length,y=C+e.length+1,w=C+1;u.push(I,R,w),u.push(y,w,R)}this.setIndex(u),this.setAttribute("position",new sn(d,3)),this.setAttribute("uv",new sn(h,2)),this.setAttribute("normal",new sn(g,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n0(e.points,e.segments,e.phiStart,e.phiLength)}}class Df extends Rf{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Df(e.radius,e.detail)}}class ds extends xi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),g=h+1,_=p+1,v=e/h,x=i/p,E=[],T=[],L=[],b=[];for(let M=0;M<_;M++){const A=M*x-d;for(let O=0;O<g;O++){const C=O*v-u;T.push(C,-A,0),L.push(0,0,1),b.push(O/h),b.push(1-M/p)}}for(let M=0;M<p;M++)for(let A=0;A<h;A++){const O=A+g*M,C=A+g*(M+1),I=A+1+g*(M+1),R=A+1+g*M;E.push(O,C,R),E.push(C,I,R)}this.setIndex(E),this.setAttribute("position",new sn(T,3)),this.setAttribute("normal",new sn(L,3)),this.setAttribute("uv",new sn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.width,e.height,e.widthSegments,e.heightSegments)}}class fc extends xi{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let g=0;const _=[],v=new oe,x=new oe,E=[],T=[],L=[],b=[];for(let M=0;M<=s;M++){const A=[],O=M/s,C=d+O*h,I=e*Math.cos(C),R=Math.sqrt(e*e-I*I);let y=0;M===0&&d===0?y=.5/i:M===s&&p===Math.PI&&(y=-.5/i);for(let w=0;w<=i;w++){const H=w/i,B=l+H*u;v.x=-R*Math.cos(B),v.y=I,v.z=R*Math.sin(B),T.push(v.x,v.y,v.z),x.copy(v).normalize(),L.push(x.x,x.y,x.z),b.push(H+y,1-O),A.push(g++)}_.push(A)}for(let M=0;M<s;M++)for(let A=0;A<i;A++){const O=_[M][A+1],C=_[M][A],I=_[M+1][A],R=_[M+1][A+1];(M!==0||d>0)&&E.push(O,C,R),(M!==s-1||p<Math.PI)&&E.push(C,I,R)}this.setIndex(E),this.setAttribute("position",new sn(T,3)),this.setAttribute("normal",new sn(L,3)),this.setAttribute("uv",new sn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ef extends xi{constructor(e=1,i=.4,s=12,l=48,u=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:d,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const p=[],g=[],_=[],v=[],x=new oe,E=new oe,T=new oe;for(let L=0;L<=s;L++){const b=d+L/s*h;for(let M=0;M<=l;M++){const A=M/l*u;E.x=(e+i*Math.cos(b))*Math.cos(A),E.y=(e+i*Math.cos(b))*Math.sin(A),E.z=i*Math.sin(b),g.push(E.x,E.y,E.z),x.x=e*Math.cos(A),x.y=e*Math.sin(A),T.subVectors(E,x).normalize(),_.push(T.x,T.y,T.z),v.push(M/l),v.push(L/s)}}for(let L=1;L<=s;L++)for(let b=1;b<=l;b++){const M=(l+1)*L+b-1,A=(l+1)*(L-1)+b-1,O=(l+1)*(L-1)+b,C=(l+1)*L+b;p.push(M,A,C),p.push(A,O,C)}this.setIndex(p),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ef(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Xo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if($_(l))l.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if($_(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function di(o){const e={};for(let i=0;i<o.length;i++){const s=Xo(o[i]);for(const l in s)e[l]=s[l]}return e}function $_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function nT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function dS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const Wo={clone:Xo,merge:di};var iT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Zo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iT,this.fragmentShader=aT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xo(e.uniforms),this.uniformsGroups=nT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new gt().setHex(l.value);break;case"v2":this.uniforms[s].value=new at().fromArray(l.value);break;case"v3":this.uniforms[s].value=new oe().fromArray(l.value);break;case"v4":this.uniforms[s].value=new vn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new bt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new an().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class hS extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xt extends Zo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dm,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sT extends Zo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rT extends Zo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class i0 extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class oT extends i0{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Fp=new an,e1=new oe,t1=new oe;class pS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oc,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;e1.setFromMatrixPosition(e.matrixWorld),i.position.copy(e1),t1.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(t1),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){Fp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Fp,e.coordinateSystem,e.reversedDepth);const u=this._frameExtents,d=l?l.z/u.x:1,h=l?l.w/u.y:1,p=l?l.x/u.x:0,g=l?l.y/u.y:0;e.coordinateSystem===rc||e.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+g,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+g,0,0,.5,.5,0,0,0,1),i.multiply(Fp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ef=new oe,tf=new Yo,La=new oe;class mS extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=Sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ef,tf,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ef,tf,La.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(ef,tf,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ef,tf,La.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xs=new oe,n1=new at,i1=new at;class ia extends mS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Lm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lm*2*Math.atan(Math.tan(gp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,i){return this.getViewBounds(e,n1,i1),i.subVectors(i1,n1)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(gp*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,i-=d.offsetY*s/g,l*=d.width/p,s*=d.height/g}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class lT extends pS{constructor(){super(new ia(90,1,.5,500)),this.isPointLightShadow=!0}}class cT extends i0{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new lT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class a0 extends mS{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class uT extends pS{constructor(){super(new a0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fT extends i0{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new uT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const Uo=-90,Oo=1;class Um extends In{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ia(Uo,Oo,e,i);l.layers=this.layers,this.add(l);const u=new ia(Uo,Oo,e,i);u.layers=this.layers,this.add(u);const d=new ia(Uo,Oo,e,i);d.layers=this.layers,this.add(d);const h=new ia(Uo,Oo,e,i);h.layers=this.layers,this.add(h);const p=new ia(Uo,Oo,e,i);p.layers=this.layers,this.add(p);const g=new ia(Uo,Oo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,p]=i;for(const g of i)this.remove(g);if(e===Sa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===rc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,g,_]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),s.texture.mipmapsAutoUpdate=L,e.setRenderTarget(s,5,l),b&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(v,x,E),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class dT extends ia{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class hT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=pT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function pT(){this._document.hidden===!1&&this.reset()}function a1(o,e,i,s){const l=mT(s);switch(i){case W1:return o*e;case qm:return o*e/l.components*l.byteLength;case Ym:return o*e/l.components*l.byteLength;case wr:return o*e*2/l.components*l.byteLength;case Zm:return o*e*2/l.components*l.byteLength;case q1:return o*e*3/l.components*l.byteLength;case Pa:return o*e*4/l.components*l.byteLength;case Qm:return o*e*4/l.components*l.byteLength;case uf:case ff:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case df:case hf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case nm:case am:return Math.max(o,16)*Math.max(e,8)/4;case tm:case im:return Math.max(o,8)*Math.max(e,8)/2;case sm:case rm:case lm:case cm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case om:case vf:case um:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case dm:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case hm:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case pm:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case mm:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case gm:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case vm:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case xm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case _m:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Sm:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case ym:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Mm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case bm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Em:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Tm:case Am:case Cm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case wm:case Rm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case xf:case Nm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function mT(o){switch(o){case Gi:case k1:return{byteLength:1,components:1};case sc:case V1:case gi:return{byteLength:2,components:1};case Xm:case Wm:return{byteLength:2,components:4};case Ia:case jm:case _a:return{byteLength:4,components:1};case j1:case X1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Im}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Im);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gS(){let o=null,e=!1,i=null,s=null;function l(u,d){s=o.requestAnimationFrame(l),i(u,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function gT(o){const e=new WeakMap;function i(h,p){const g=h.array,_=h.usage,v=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,_),h.onUploadCallback();let E;if(g instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=o.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=o.SHORT;else if(g instanceof Uint32Array)E=o.UNSIGNED_INT;else if(g instanceof Int32Array)E=o.INT;else if(g instanceof Int8Array)E=o.BYTE;else if(g instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,g){const _=p.array,v=p.updateRanges;if(o.bindBuffer(g,h),v.length===0)o.bufferSubData(g,0,_);else{v.sort((E,T)=>E.start-T.start);let x=0;for(let E=1;E<v.length;E++){const T=v[x],L=v[E];L.start<=T.start+T.count+1?T.count=Math.max(T.count,L.start+L.count-T.start):(++x,v[x]=L)}v.length=x+1;for(let E=0,T=v.length;E<T;E++){const L=v[E];o.bufferSubData(g,L.start*_.BYTES_PER_ELEMENT,_,L.start,L.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,p),g.version=h.version}}return{get:l,remove:u,update:d}}var vT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xT=`#ifdef USE_ALPHAHASH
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
#endif`,_T=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ST=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bT=`#ifdef USE_AOMAP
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
#endif`,ET=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TT=`#ifdef USE_BATCHING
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
#endif`,AT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NT=`#ifdef USE_IRIDESCENCE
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
#endif`,DT=`#ifdef USE_BUMPMAP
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
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,BT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,HT=`#define PI 3.141592653589793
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
} // validated`,GT=`vec3 transformedNormal = objectNormal;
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
#endif`,kT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,WT="gl_FragColor = linearToOutputTexel( gl_FragColor );",qT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QT=`#ifdef USE_ENVMAP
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
#endif`,KT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iA=`#ifdef USE_GRADIENTMAP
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
}`,aA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lA=`#ifdef USE_ENVMAP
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
#endif`,cA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hA=`PhysicalMaterial material;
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
#endif`,pA=`uniform sampler2D dfgLUT;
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
}`,mA=`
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
#endif`,gA=`#if defined( RE_IndirectDiffuse )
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
#endif`,vA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_A=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,SA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,EA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AA=`#if defined( USE_POINTS_UV )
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
#endif`,CA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NA=`#if defined( USE_MORPHCOLORS )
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
#endif`,DA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LA=`#ifdef USE_MORPHTARGETS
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
#endif`,UA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FA=`#ifdef USE_NORMALMAP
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
#endif`,HA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,WA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$A=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tC=`float getShadowMask() {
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
}`,nC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iC=`#ifdef USE_SKINNING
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
#endif`,aC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sC=`#ifdef USE_SKINNING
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
#endif`,rC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cC=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uC=`#ifdef USE_TRANSMISSION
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
#endif`,fC=`#ifdef USE_TRANSMISSION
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
#endif`,dC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vC=`uniform sampler2D t2D;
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
}`,xC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_C=`uniform float backgroundBlurriness;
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
}`,SC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MC=`#include <common>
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
}`,bC=`#if DEPTH_PACKING == 3200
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
}`,EC=`#define DISTANCE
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
}`,TC=`#define DISTANCE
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
}`,AC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wC=`uniform float scale;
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
}`,RC=`uniform vec3 diffuse;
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
}`,NC=`#include <common>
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
}`,DC=`uniform vec3 diffuse;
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
}`,LC=`#define LAMBERT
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
}`,UC=`#define LAMBERT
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
}`,OC=`#define MATCAP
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
}`,PC=`#define MATCAP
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
}`,zC=`#define NORMAL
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
}`,IC=`#define NORMAL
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
}`,BC=`#define PHONG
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
}`,FC=`#define PHONG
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
}`,HC=`#define STANDARD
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
}`,GC=`#define STANDARD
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
}`,kC=`#define TOON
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
}`,VC=`#define TOON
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
}`,jC=`uniform float size;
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
}`,XC=`uniform vec3 diffuse;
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
}`,WC=`#include <common>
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
}`,qC=`uniform vec3 color;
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
}`,YC=`uniform float rotation;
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
}`,ZC=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:vT,alphahash_pars_fragment:xT,alphamap_fragment:_T,alphamap_pars_fragment:ST,alphatest_fragment:yT,alphatest_pars_fragment:MT,aomap_fragment:bT,aomap_pars_fragment:ET,batching_pars_vertex:TT,batching_vertex:AT,begin_vertex:CT,beginnormal_vertex:wT,bsdfs:RT,iridescence_fragment:NT,bumpmap_pars_fragment:DT,clipping_planes_fragment:LT,clipping_planes_pars_fragment:UT,clipping_planes_pars_vertex:OT,clipping_planes_vertex:PT,color_fragment:zT,color_pars_fragment:IT,color_pars_vertex:BT,color_vertex:FT,common:HT,defaultnormal_vertex:GT,displacementmap_pars_vertex:kT,displacementmap_vertex:VT,emissivemap_fragment:jT,emissivemap_pars_fragment:XT,colorspace_fragment:WT,colorspace_pars_fragment:qT,envmap_fragment:YT,envmap_common_pars_fragment:ZT,envmap_pars_fragment:QT,envmap_pars_vertex:KT,envmap_physical_pars_fragment:lA,envmap_vertex:JT,fog_vertex:$T,fog_pars_vertex:eA,fog_fragment:tA,fog_pars_fragment:nA,gradientmap_pars_fragment:iA,lightmap_pars_fragment:aA,lights_lambert_fragment:sA,lights_lambert_pars_fragment:rA,lights_pars_begin:oA,lights_toon_fragment:cA,lights_toon_pars_fragment:uA,lights_phong_fragment:fA,lights_phong_pars_fragment:dA,lights_physical_fragment:hA,lights_physical_pars_fragment:pA,lights_fragment_begin:mA,lights_fragment_maps:gA,lights_fragment_end:vA,lightprobes_pars_fragment:xA,logdepthbuf_fragment:_A,logdepthbuf_pars_fragment:SA,logdepthbuf_pars_vertex:yA,logdepthbuf_vertex:MA,map_fragment:bA,map_pars_fragment:EA,map_particle_fragment:TA,map_particle_pars_fragment:AA,metalnessmap_fragment:CA,metalnessmap_pars_fragment:wA,morphinstance_vertex:RA,morphcolor_vertex:NA,morphnormal_vertex:DA,morphtarget_pars_vertex:LA,morphtarget_vertex:UA,normal_fragment_begin:OA,normal_fragment_maps:PA,normal_pars_fragment:zA,normal_pars_vertex:IA,normal_vertex:BA,normalmap_pars_fragment:FA,clearcoat_normal_fragment_begin:HA,clearcoat_normal_fragment_maps:GA,clearcoat_pars_fragment:kA,iridescence_pars_fragment:VA,opaque_fragment:jA,packing:XA,premultiplied_alpha_fragment:WA,project_vertex:qA,dithering_fragment:YA,dithering_pars_fragment:ZA,roughnessmap_fragment:QA,roughnessmap_pars_fragment:KA,shadowmap_pars_fragment:JA,shadowmap_pars_vertex:$A,shadowmap_vertex:eC,shadowmask_pars_fragment:tC,skinbase_vertex:nC,skinning_pars_vertex:iC,skinning_vertex:aC,skinnormal_vertex:sC,specularmap_fragment:rC,specularmap_pars_fragment:oC,tonemapping_fragment:lC,tonemapping_pars_fragment:cC,transmission_fragment:uC,transmission_pars_fragment:fC,uv_pars_fragment:dC,uv_pars_vertex:hC,uv_vertex:pC,worldpos_vertex:mC,background_vert:gC,background_frag:vC,backgroundCube_vert:xC,backgroundCube_frag:_C,cube_vert:SC,cube_frag:yC,depth_vert:MC,depth_frag:bC,distance_vert:EC,distance_frag:TC,equirect_vert:AC,equirect_frag:CC,linedashed_vert:wC,linedashed_frag:RC,meshbasic_vert:NC,meshbasic_frag:DC,meshlambert_vert:LC,meshlambert_frag:UC,meshmatcap_vert:OC,meshmatcap_frag:PC,meshnormal_vert:zC,meshnormal_frag:IC,meshphong_vert:BC,meshphong_frag:FC,meshphysical_vert:HC,meshphysical_frag:GC,meshtoon_vert:kC,meshtoon_frag:VC,points_vert:jC,points_frag:XC,shadow_vert:WC,shadow_frag:qC,sprite_vert:YC,sprite_frag:ZC},Qe={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Oa={basic:{uniforms:di([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:di([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:di([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:di([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:di([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new gt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:di([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:di([Qe.points,Qe.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:di([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:di([Qe.common,Qe.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:di([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:di([Qe.sprite,Qe.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:di([Qe.common,Qe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:di([Qe.lights,Qe.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Oa.physical={uniforms:di([Oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const nf={r:0,b:0,g:0},QC=new an,vS=new bt;vS.set(-1,0,0,0,1,0,0,0,1);function KC(o,e,i,s,l,u){const d=new gt(0);let h=l===!0?0:1,p,g,_=null,v=0,x=null;function E(A){let O=A.isScene===!0?A.background:null;if(O&&O.isTexture){const C=A.backgroundBlurriness>0;O=e.get(O,C)}return O}function T(A){let O=!1;const C=E(A);C===null?b(d,h):C&&C.isColor&&(b(C,1),O=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,u):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||O)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function L(A,O){const C=E(O);C&&C.isCubeTexture?(g===void 0&&(g=new He(new dt(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Xo(Oa.backgroundCube.uniforms),vertexShader:Oa.backgroundCube.vertexShader,fragmentShader:Oa.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),g.material.uniforms.envMap.value=C,g.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(QC.makeRotationFromEuler(O.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(vS),g.material.toneMapped=Bt.getTransfer(C.colorSpace)!==Jt,(_!==C||v!==C.version||x!==o.toneMapping)&&(g.material.needsUpdate=!0,_=C,v=C.version,x=o.toneMapping),g.layers.enableAll(),A.unshift(g,g.geometry,g.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new He(new ds(2,2),new pi({name:"BackgroundMaterial",uniforms:Xo(Oa.background.uniforms),vertexShader:Oa.background.vertexShader,fragmentShader:Oa.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,p.material.toneMapped=Bt.getTransfer(C.colorSpace)!==Jt,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||v!==C.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,_=C,v=C.version,x=o.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function b(A,O){A.getRGB(nf,dS(o)),i.buffers.color.setClear(nf.r,nf.g,nf.b,O,u)}function M(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(A,O=1){d.set(A),h=O,b(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,b(d,h)},render:T,addToRenderList:L,dispose:M}}function JC(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,d=!1;function h(V,G,ne,z,q){let j=!1;const X=v(V,z,ne,G);u!==X&&(u=X,g(u.object)),j=E(V,z,ne,q),j&&T(V,z,ne,q),q!==null&&e.update(q,o.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,C(V,G,ne,z),q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function p(){return o.createVertexArray()}function g(V){return o.bindVertexArray(V)}function _(V){return o.deleteVertexArray(V)}function v(V,G,ne,z){const q=z.wireframe===!0;let j=s[G.id];j===void 0&&(j={},s[G.id]=j);const X=V.isInstancedMesh===!0?V.id:0;let te=j[X];te===void 0&&(te={},j[X]=te);let Z=te[ne.id];Z===void 0&&(Z={},te[ne.id]=Z);let ce=Z[q];return ce===void 0&&(ce=x(p()),Z[q]=ce),ce}function x(V){const G=[],ne=[],z=[];for(let q=0;q<i;q++)G[q]=0,ne[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ne,attributeDivisors:z,object:V,attributes:{},index:null}}function E(V,G,ne,z){const q=u.attributes,j=G.attributes;let X=0;const te=ne.getAttributes();for(const Z in te)if(te[Z].location>=0){const Se=q[Z];let Ie=j[Z];if(Ie===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(Ie=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(Ie=V.instanceColor)),Se===void 0||Se.attribute!==Ie||Ie&&Se.data!==Ie.data)return!0;X++}return u.attributesNum!==X||u.index!==z}function T(V,G,ne,z){const q={},j=G.attributes;let X=0;const te=ne.getAttributes();for(const Z in te)if(te[Z].location>=0){let Se=j[Z];Se===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(Se=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(Se=V.instanceColor));const Ie={};Ie.attribute=Se,Se&&Se.data&&(Ie.data=Se.data),q[Z]=Ie,X++}u.attributes=q,u.attributesNum=X,u.index=z}function L(){const V=u.newAttributes;for(let G=0,ne=V.length;G<ne;G++)V[G]=0}function b(V){M(V,0)}function M(V,G){const ne=u.newAttributes,z=u.enabledAttributes,q=u.attributeDivisors;ne[V]=1,z[V]===0&&(o.enableVertexAttribArray(V),z[V]=1),q[V]!==G&&(o.vertexAttribDivisor(V,G),q[V]=G)}function A(){const V=u.newAttributes,G=u.enabledAttributes;for(let ne=0,z=G.length;ne<z;ne++)G[ne]!==V[ne]&&(o.disableVertexAttribArray(ne),G[ne]=0)}function O(V,G,ne,z,q,j,X){X===!0?o.vertexAttribIPointer(V,G,ne,q,j):o.vertexAttribPointer(V,G,ne,z,q,j)}function C(V,G,ne,z){L();const q=z.attributes,j=ne.getAttributes(),X=G.defaultAttributeValues;for(const te in j){const Z=j[te];if(Z.location>=0){let ce=q[te];if(ce===void 0&&(te==="instanceMatrix"&&V.instanceMatrix&&(ce=V.instanceMatrix),te==="instanceColor"&&V.instanceColor&&(ce=V.instanceColor)),ce!==void 0){const Se=ce.normalized,Ie=ce.itemSize,lt=e.get(ce);if(lt===void 0)continue;const P=lt.buffer,se=lt.type,Te=lt.bytesPerElement,De=se===o.INT||se===o.UNSIGNED_INT||ce.gpuType===jm;if(ce.isInterleavedBufferAttribute){const be=ce.data,Be=be.isInterleavedBuffer===!0?be.stride:be.itemSize,ee=ce.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let re=0;re<Z.locationSize;re++)M(Z.location+re,be.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let re=0;re<Z.locationSize;re++)b(Z.location+re);o.bindBuffer(o.ARRAY_BUFFER,P);for(let re=0;re<Z.locationSize;re++)O(Z.location+re,Ie/Z.locationSize,se,Se,Be*Te,(ee+Ie/Z.locationSize*re)*Te,De)}else{if(ce.isInstancedBufferAttribute){for(let be=0;be<Z.locationSize;be++)M(Z.location+be,ce.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let be=0;be<Z.locationSize;be++)b(Z.location+be);o.bindBuffer(o.ARRAY_BUFFER,P);for(let be=0;be<Z.locationSize;be++)O(Z.location+be,Ie/Z.locationSize,se,Se,Ie*Te,Ie/Z.locationSize*be*Te,De)}}else if(X!==void 0){const Se=X[te];if(Se!==void 0)switch(Se.length){case 2:o.vertexAttrib2fv(Z.location,Se);break;case 3:o.vertexAttrib3fv(Z.location,Se);break;case 4:o.vertexAttrib4fv(Z.location,Se);break;default:o.vertexAttrib1fv(Z.location,Se)}}}}A()}function I(){H();for(const V in s){const G=s[V];for(const ne in G){const z=G[ne];for(const q in z){const j=z[q];for(const X in j)_(j[X].object),delete j[X];delete z[q]}}delete s[V]}}function R(V){if(s[V.id]===void 0)return;const G=s[V.id];for(const ne in G){const z=G[ne];for(const q in z){const j=z[q];for(const X in j)_(j[X].object),delete j[X];delete z[q]}}delete s[V.id]}function y(V){for(const G in s){const ne=s[G];for(const z in ne){const q=ne[z];if(q[V.id]===void 0)continue;const j=q[V.id];for(const X in j)_(j[X].object),delete j[X];delete q[V.id]}}}function w(V){for(const G in s){const ne=s[G],z=V.isInstancedMesh===!0?V.id:0,q=ne[z];if(q!==void 0){for(const j in q){const X=q[j];for(const te in X)_(X[te].object),delete X[te];delete q[j]}delete ne[z],Object.keys(ne).length===0&&delete s[G]}}}function H(){B(),d=!0,u!==l&&(u=l,g(u.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:B,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:L,enableAttribute:b,disableUnusedAttributes:A}}function $C(o,e,i){let s;function l(p){s=p}function u(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function d(p,g,_){_!==0&&(o.drawArraysInstanced(s,p,g,_),i.update(g,s,_))}function h(p,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,_);let x=0;for(let E=0;E<_;E++)x+=g[E];i.update(x,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function ew(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(y){return!(y!==Pa&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const w=y===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Gi&&y!==_a&&!w&&s.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const _=p(g);_!==g&&(yt("WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),b=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),M=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=o.getParameter(o.MAX_SAMPLES),R=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:x,reversedDepthBuffer:v,maxTextures:E,maxVertexTextures:T,maxTextureSize:L,maxCubemapSize:b,maxAttributes:M,maxVertexUniforms:A,maxVaryings:O,maxFragmentUniforms:C,maxSamples:I,samples:R}}function tw(o){const e=this;let i=null,s=0,l=!1,u=!1;const d=new os,h=new bt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const E=v.length!==0||x||s!==0||l;return l=x,s=v.length,E},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,x){i=_(v,x,0)},this.setState=function(v,x,E){const T=v.clippingPlanes,L=v.clipIntersection,b=v.clipShadows,M=o.get(v);if(!l||T===null||T.length===0||u&&!b)u?_(null):g();else{const A=u?0:s,O=A*4;let C=M.clippingState||null;p.value=C,C=_(T,x,O,E);for(let I=0;I!==O;++I)C[I]=i[I];M.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=A}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(v,x,E,T){const L=v!==null?v.length:0;let b=null;if(L!==0){if(b=p.value,T!==!0||b===null){const M=E+L*4,A=x.matrixWorldInverse;h.getNormalMatrix(A),(b===null||b.length<M)&&(b=new Float32Array(M));for(let O=0,C=E;O!==L;++O,C+=4)d.copy(v[O]).applyMatrix4(A,h),d.normal.toArray(b,C),b[C+3]=d.constant}p.value=b,p.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,b}}class s0 extends vi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new cS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new dt(5,5,5),u=new pi({name:"CubemapFromEquirect",uniforms:Xo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:mi,blending:Ar});u.uniforms.tEquirect.value=i;const d=new He(l,u),h=i.minFilter;return i.minFilter===Ys&&(i.minFilter=wi),new Um(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}const s1=256,nw=3,iw=20,xS=256,_S=16,aw=3,sw=new oe,rw=new gt;class Tf{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Um(1,10,null),this._boxMesh=new He(new dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=sw}=u,p=this._renderer;this._setSize(d);const g=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const v=p.autoClear,x=p.autoClearColor,E=p.autoClearDepth,T=p.autoClearStencil,L=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(e.background=p.getClearColor(rw));const b=new Um(s,l,_);return b.position.copy(h),b.update(p,e),p.autoClear=v,p.autoClearColor=x,p.autoClearDepth=E,p.autoClearStencil=T,e.background=L,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(g,i)),this._applyPMREM(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(s1,RE(e))}_fromTexture(e,i){e.mapping===ko||e.mapping===ic?this._setSize(e.image.length===0?s1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=r1(e,!1,!1),s=Math.log2(e)-nw;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=r1(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===ko||e.mapping===ic?(this._cubemapMaterial===null&&(this._cubemapMaterial=l1()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o1()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ow(),this._integrationMaterial=lw());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/_S);for(let d=0;d<=s;d++){const h=Tf.lodToRoughness(d,s);if(d>s-aw)u.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(xS*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=p,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=cw());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(u,0,s)}}function r1(o,e,i){return new s0(o,{minFilter:Ys,generateMipmaps:e,type:gi,colorSpace:_f,depthBuffer:i})}function dc(o,e,i){return new pi({name:o,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:i,side:mi,blending:Ar,depthTest:!1,depthWrite:!1})}function ow(){return dc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xS}u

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
	`)}function lw(){return dc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_S}},`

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
	`)}function cw(){return dc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iw}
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
	`)}function o1(){return dc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function l1(){return dc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uw(o){let e=new WeakMap,i=new WeakMap,s=null;function l(x,E=!1){return x==null?null:E?d(x):u(x)}function u(x){if(x&&x.isTexture){const E=x.mapping;if(E===dp||E===hp)if(e.has(x)){const T=e.get(x).texture;return h(T,x.mapping)}else{const T=x.image;if(T&&T.height>0){const L=new s0(T.height);return L.fromEquirectangularTexture(o,x),e.set(x,L),x.addEventListener("dispose",g),h(L.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const E=x.mapping,T=E===dp||E===hp,L=E===ko||E===ic;if(T||L){let b=i.get(x);const M=b!==void 0?b.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==M)return s===null&&(s=new Tf(o)),b=T?s.fromEquirectangular(x,b):s.fromCubemap(x,b),b.texture.pmremVersion=x.pmremVersion,i.set(x,b),b.texture;if(b!==void 0)return b.texture;{const A=x.image;return T&&A&&A.height>0||L&&A&&p(A)?(s===null&&(s=new Tf(o)),b=T?s.fromEquirectangular(x):s.fromCubemap(x),b.texture.pmremVersion=x.pmremVersion,i.set(x,b),x.addEventListener("dispose",_),b.texture):null}}}return x}function h(x,E){return E===dp?x.mapping=ko:E===hp&&(x.mapping=ic),x}function p(x){let E=0;const T=6;for(let L=0;L<T;L++)x[L]!==void 0&&E++;return E===T}function g(x){const E=x.target;E.removeEventListener("dispose",g);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function _(x){const E=x.target;E.removeEventListener("dispose",_);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function v(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:v}}function fw(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&pf("WebGLRenderer: "+s+" extension not supported."),l}}}function dw(o,e,i,s){const l={},u=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){p(T.target)}function p(T){T.index!==null&&e.remove(T.index);for(const b in T.attributes)e.remove(T.attributes[b]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const L=u.get(T);L&&(e.remove(L),u.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function g(T,L){return l[L.id]!==void 0||(L.addEventListener("dispose",h),l[L.id]=new WeakRef(L),d.register(L,L.id,L),i.memory.geometries++),L}function _(T){const L=T.attributes;for(const b in L)e.update(L[b],o.ARRAY_BUFFER)}function v(T){const L=T.index,b=T.attributes.position;let M=0;if(b===void 0)return;const A=L!==null?L.array.length:b.array.length/3-1,O=b.count>=65535?sS:aS,C=new O(Math.ceil(A/3)*6,1),I=C.array;if(L!==null){const y=L.array;M=L.version;for(let w=0,H=0;w<A;w+=3){const B=y[w+0],V=y[w+1],G=y[w+2];I[H++]=B,I[H++]=V,I[H++]=V,I[H++]=G,I[H++]=G,I[H++]=B}}else{M=b.version;for(let y=0,w=0;y<A;y+=3){const H=y+0,B=y+1,V=y+2;I[w++]=H,I[w++]=B,I[w++]=B,I[w++]=V,I[w++]=V,I[w++]=H}}C.version=M;const R=u.get(T);R&&e.remove(R),u.set(T,C)}function x(T){const L=u.get(T);if(L){const b=T.index;b!==null&&L.version<b.version&&v(T)}else v(T);return u.get(T)}function E(){for(const T in l){const L=l[T].deref();L!==void 0&&p(L)}}return{get:g,update:_,getWireframeAttribute:x,dispose:E}}function hw(o,e,i){let s;function l(v){s=v}let u,d;function h(v){u=v.type,d=v.bytesPerElement}function p(v,x){o.drawElements(s,x,u,v*d),i.update(x,s,1)}function g(v,x,E){E!==0&&(o.drawElementsInstanced(s,x,u,v*d,E),i.update(x,s,E))}function _(v,x,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,u,v,0,E);let L=0;for(let b=0;b<E;b++)L+=x[b];i.update(L,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=_}function pw(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:Xt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function mw(o,e,i){const s=new WeakMap,l=new vn;function u(d,h,p){const g=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=_!==void 0?_.length:0;let x=s.get(h);if(x===void 0||x.count!==v){let B=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",B)};var E=B;x!==void 0&&x.texture.dispose();const T=h.morphAttributes.position!==void 0,L=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let C=0;T===!0&&(C=1),L===!0&&(C=2),b===!0&&(C=3);let I=h.attributes.position.count*C,R=1;I>e.maxTextureSize&&(R=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const y=new Float32Array(I*R*4*v),w=new tS(y,I,R,v);w.type=_a,w.needsUpdate=!0;const H=C*4;for(let V=0;V<v;V++){const G=M[V],ne=A[V],z=O[V],q=I*R*4*V;for(let j=0;j<G.count;j++){const X=j*H;T===!0&&(l.fromBufferAttribute(G,j),y[q+X+0]=l.x,y[q+X+1]=l.y,y[q+X+2]=l.z,y[q+X+3]=0),L===!0&&(l.fromBufferAttribute(ne,j),y[q+X+4]=l.x,y[q+X+5]=l.y,y[q+X+6]=l.z,y[q+X+7]=0),b===!0&&(l.fromBufferAttribute(z,j),y[q+X+8]=l.x,y[q+X+9]=l.y,y[q+X+10]=l.z,y[q+X+11]=z.itemSize===4?l.w:1)}}x={count:v,texture:w,size:new at(I,R)},s.set(h,x),h.addEventListener("dispose",B)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let b=0;b<g.length;b++)T+=g[b];const L=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",L),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function gw(o,e,i,s,l){let u=new WeakMap;function d(g){const _=l.render.frame,v=g.geometry,x=e.get(g,v);if(u.get(x)!==_&&(e.update(x),u.set(x,_)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),u.get(g)!==_&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,_))),g.isSkinnedMesh){const E=g.skeleton;u.get(E)!==_&&(E.update(),u.set(E,_))}return x}function h(){u=new WeakMap}function p(g){const _=g.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const vw={[Bm]:"LINEAR_TONE_MAPPING",[Fm]:"REINHARD_TONE_MAPPING",[Hm]:"CINEON_TONE_MAPPING",[Cf]:"ACES_FILMIC_TONE_MAPPING",[km]:"AGX_TONE_MAPPING",[Vm]:"NEUTRAL_TONE_MAPPING",[Gm]:"CUSTOM_TONE_MAPPING"};function xw(o,e,i,s,l,u){const d=new vi(e,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,g=null;const _=new xi;_.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new sn([0,2,0,0,2,0],2));const v=new hS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new He(_,v),E=new a0(-1,1,1,-1,0,1);let T=null,L=null,b=!1,M,A=null,O=[],C=!1;this.setSize=function(I,R){d.setSize(I,R),h!==null&&h.setSize(I,R),p!==null&&p.setSize(I,R);for(let y=0;y<O.length;y++){const w=O[y];w.setSize&&w.setSize(I,R)}},this.setEffects=function(I){O=I,C=O.length>0&&O[0].isRenderPass===!0;const R=d.width,y=d.height;O.length>0&&h===null&&(h=new vi(R,y,{type:gi,depthBuffer:!1,stencilBuffer:!1}),p=new vi(R,y,{type:gi,depthBuffer:!1,stencilBuffer:!1}));const w=l===!0&&O.some(H=>H.needsDepthTexture===!0);w!==(d.depthTexture!==null)&&(w===!0&&g===null&&(g=new jo(R,y),u===!0&&(g.format=Zs,g.type=Vo)),d.dispose(),d.depthTexture=w?g:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w);for(let H=0;H<O.length;H++){const B=O[H];B.setSize&&B.setSize(R,y),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(g)}},this.begin=function(I,R){if(b||I.toneMapping===ls&&O.length===0)return!1;if(A=R,R!==null){const y=R.width,w=R.height;(d.width!==y||d.height!==w)&&this.setSize(y,w)}return C===!1&&I.setRenderTarget(d),M=I.toneMapping,I.toneMapping=ls,!0},this.hasRenderPass=function(){return C},this.end=function(I,R){I.toneMapping=M,b=!0;let y=d,w=h;for(let H=0;H<O.length;H++){const B=O[H];B.enabled!==!1&&(B.render(I,w,y,R),B.needsSwap!==!1&&(y=w,w=w===h?p:h))}if(T!==I.outputColorSpace||L!==I.toneMapping){T=I.outputColorSpace,L=I.toneMapping,v.defines={},Bt.getTransfer(T)===Jt&&(v.defines.SRGB_TRANSFER="");const H=vw[L];H&&(v.defines[H]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(A),I.render(x,E),A=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),_.dispose(),v.dispose()}}const SS=new ri,yS=new jo(1,1),MS=new uS(1),bS=new tS,ES=new PE,TS=new cS,c1=[],u1=[],f1=new Float32Array(16),d1=new Float32Array(9),h1=new Float32Array(4);function Qo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=c1[l];if(u===void 0&&(u=new Float32Array(l),c1[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(u,h)}return u}function Bn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Fn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Lf(o,e){let i=u1[e];i===void 0&&(i=new Int32Array(e),u1[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function _w(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function Sw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Bn(i,e))return;o.uniform2fv(this.addr,e),Fn(i,e)}}function yw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Bn(i,e))return;o.uniform3fv(this.addr,e),Fn(i,e)}}function Mw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Bn(i,e))return;o.uniform4fv(this.addr,e),Fn(i,e)}}function bw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Fn(i,e)}else{if(Bn(i,s))return;h1.set(s),o.uniformMatrix2fv(this.addr,!1,h1),Fn(i,s)}}function Ew(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Fn(i,e)}else{if(Bn(i,s))return;d1.set(s),o.uniformMatrix3fv(this.addr,!1,d1),Fn(i,s)}}function Tw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Fn(i,e)}else{if(Bn(i,s))return;f1.set(s),o.uniformMatrix4fv(this.addr,!1,f1),Fn(i,s)}}function Aw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function Cw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Bn(i,e))return;o.uniform2iv(this.addr,e),Fn(i,e)}}function ww(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Bn(i,e))return;o.uniform3iv(this.addr,e),Fn(i,e)}}function Rw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Bn(i,e))return;o.uniform4iv(this.addr,e),Fn(i,e)}}function Nw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function Dw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Bn(i,e))return;o.uniform2uiv(this.addr,e),Fn(i,e)}}function Lw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Bn(i,e))return;o.uniform3uiv(this.addr,e),Fn(i,e)}}function Uw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Bn(i,e))return;o.uniform4uiv(this.addr,e),Fn(i,e)}}function Uf(o){return o.version===0&&(o.compareFunction=Q1,o.needsUpdate=!0),o}function Ow(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=Uf(yS):u=SS,i.setTexture2D(e||u,l)}function Pw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||ES,l)}function zw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=Uf(MS):u=TS,i.setTextureCube(e||u,l)}function Iw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||bS,l)}function Bw(o){switch(o){case 5126:return _w;case 35664:return Sw;case 35665:return yw;case 35666:return Mw;case 35674:return bw;case 35675:return Ew;case 35676:return Tw;case 5124:case 35670:return Aw;case 35667:case 35671:return Cw;case 35668:case 35672:return ww;case 35669:case 35673:return Rw;case 5125:return Nw;case 36294:return Dw;case 36295:return Lw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ow;case 35679:case 36299:case 36307:return Pw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return Iw}}function Fw(o,e){o.uniform1fv(this.addr,e)}function Hw(o,e){const i=Qo(e,this.size,2);o.uniform2fv(this.addr,i)}function Gw(o,e){const i=Qo(e,this.size,3);o.uniform3fv(this.addr,i)}function kw(o,e){const i=Qo(e,this.size,4);o.uniform4fv(this.addr,i)}function Vw(o,e){const i=Qo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jw(o,e){const i=Qo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Xw(o,e){const i=Qo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Ww(o,e){o.uniform1iv(this.addr,e)}function qw(o,e){o.uniform2iv(this.addr,e)}function Yw(o,e){o.uniform3iv(this.addr,e)}function Zw(o,e){o.uniform4iv(this.addr,e)}function Qw(o,e){o.uniform1uiv(this.addr,e)}function Kw(o,e){o.uniform2uiv(this.addr,e)}function Jw(o,e){o.uniform3uiv(this.addr,e)}function $w(o,e){o.uniform4uiv(this.addr,e)}function e3(o,e,i){const s=this.cache,l=e.length,u=Lf(i,l);Bn(s,u)||(o.uniform1iv(this.addr,u),Fn(s,u));let d;this.type===o.SAMPLER_2D_SHADOW?d=Uf(yS):d=SS;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,u[h])}function t3(o,e,i){const s=this.cache,l=e.length,u=Lf(i,l);Bn(s,u)||(o.uniform1iv(this.addr,u),Fn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||ES,u[d])}function n3(o,e,i){const s=this.cache,l=e.length,u=Lf(i,l);Bn(s,u)||(o.uniform1iv(this.addr,u),Fn(s,u));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Uf(MS):d=TS;for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d,u[h])}function i3(o,e,i){const s=this.cache,l=e.length,u=Lf(i,l);Bn(s,u)||(o.uniform1iv(this.addr,u),Fn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||bS,u[d])}function a3(o){switch(o){case 5126:return Fw;case 35664:return Hw;case 35665:return Gw;case 35666:return kw;case 35674:return Vw;case 35675:return jw;case 35676:return Xw;case 5124:case 35670:return Ww;case 35667:case 35671:return qw;case 35668:case 35672:return Yw;case 35669:case 35673:return Zw;case 5125:return Qw;case 36294:return Kw;case 36295:return Jw;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return e3;case 35679:case 36299:case 36307:return t3;case 35680:case 36300:case 36308:case 36293:return n3;case 36289:case 36303:case 36311:case 36292:return i3}}class s3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Bw(i.type)}}class r3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=a3(i.type)}}class o3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const Hp=/(\w+)(\])?(\[|\.)?/g;function p1(o,e){o.seq.push(e),o.map[e.id]=e}function l3(o,e,i){const s=o.name,l=s.length;for(Hp.lastIndex=0;;){const u=Hp.exec(s),d=Hp.lastIndex;let h=u[1];const p=u[2]==="]",g=u[3];if(p&&(h=h|0),g===void 0||g==="["&&d+2===l){p1(i,g===void 0?new s3(h,o,e):new r3(h,o,e));break}else{let v=i.map[h];v===void 0&&(v=new o3(h),p1(i,v)),i=v}}}class mf{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),p=e.getUniformLocation(i,h.name);l3(h,p,this)}const l=[],u=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function m1(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const c3=37297;let u3=0;function f3(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const g1=new bt;function d3(o){Bt._getMatrix(g1,Bt.workingColorSpace,o);const e=`mat3( ${g1.elements.map(i=>i.toFixed(4))} )`;switch(Bt.getTransfer(o)){case Sf:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function v1(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+f3(o.getShaderSource(e),h)}else return u}function h3(o,e){const i=d3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const p3={[Bm]:"Linear",[Fm]:"Reinhard",[Hm]:"Cineon",[Cf]:"ACESFilmic",[km]:"AgX",[Vm]:"Neutral",[Gm]:"Custom"};function m3(o,e){const i=p3[e];return i===void 0?(yt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const af=new oe;function g3(){Bt.getLuminanceCoefficients(af);const o=af.x.toFixed(4),e=af.y.toFixed(4),i=af.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function x3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function _3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function ec(o){return o!==""}function x1(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _1(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Om(o){return o.replace(S3,y3)}function y3(o,e){const i=Nt[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Om(i)}const M3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S1(o){return o.replace(M3,b3)}function b3(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function y1(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const E3={[cf]:"SHADOWMAP_TYPE_PCF",[$l]:"SHADOWMAP_TYPE_VSM"};function T3(o){return E3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const A3={[ic]:"ENVMAP_MODE_REFRACTION"};function C3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":A3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const w3={[H1]:"ENVMAP_BLENDING_MULTIPLY",[hE]:"ENVMAP_BLENDING_MIX",[pE]:"ENVMAP_BLENDING_ADD"};function R3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":w3[o.combine]||"ENVMAP_BLENDING_NONE"}function N3(o,e,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=T3(i),g=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=C3(i),v=R3(i),x=v3(i),E=x3(u),T=l.createProgram();let L,b,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(L=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ec).join(`
`),L.length>0&&(L+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(ec).join(`
`),b.length>0&&(b+=`
`)):(L=[y1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),b=[y1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ls?"#define TONE_MAPPING":"",i.toneMapping!==ls?Nt.tonemapping_pars_fragment:"",i.toneMapping!==ls?m3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,h3("linearToOutputTexel",i.outputColorSpace),g3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ec).join(`
`)),d=Om(d),d=x1(d,i),d=_1(d,i),h=Om(h),h=x1(h,i),h=_1(h,i),d=S1(d),h=S1(h),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,L=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,b=["#define varying in",i.glslVersion===N_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===N_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const A=M+L+d,O=M+b+h,C=m1(l,l.VERTEX_SHADER,A),I=m1(l,l.FRAGMENT_SHADER,O);l.attachShader(T,C),l.attachShader(T,I),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function R(B){if(o.debug.checkShaderErrors){const V=l.getProgramInfoLog(T)||"",G=l.getShaderInfoLog(C)||"",ne=l.getShaderInfoLog(I)||"",z=V.trim(),q=G.trim(),j=ne.trim();let X=!0,te=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(X=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,C,I);else{const Z=v1(l,C,"vertex"),ce=v1(l,I,"fragment");Xt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+z+`
`+Z+`
`+ce)}else z!==""?yt("WebGLProgram: Program Info Log:",z):(q===""||j==="")&&(te=!1);te&&(B.diagnostics={runnable:X,programLog:z,vertexShader:{log:q,prefix:L},fragmentShader:{log:j,prefix:b}})}l.deleteShader(C),l.deleteShader(I),y=new mf(l,T),w=_3(l,T)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let H=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=l.getProgramParameter(T,c3)),H},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=u3++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=C,this.fragmentShader=I,this}let D3=0;class L3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new U3(e),i.set(e,s)),s}}class U3{constructor(e){this.id=D3++,this.code=e,this.usedTimes=0}}function O3(o){return o===wr||o===vf||o===xf}function P3(o,e,i,s,l,u){const d=new nS,h=new L3,p=new Set,g=[],_=new Map,v=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(y){return p.add(y),y===0?"uv":`uv${y}`}function T(y,w,H,B,V,G){const ne=B.fog,z=V.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||q,j),te=x[y.type];let Z=s.precision;y.precision!==null&&(Z=s.getMaxPrecision(y.precision),Z!==y.precision&&yt("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));const ce=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Se=ce!==void 0?ce.length:0;let Ie=0;z.morphAttributes.position!==void 0&&(Ie=1),z.morphAttributes.normal!==void 0&&(Ie=2),z.morphAttributes.color!==void 0&&(Ie=3);let lt,P,se,Te;if(te){const We=Oa[te];lt=We.vertexShader,P=We.fragmentShader}else{lt=y.vertexShader,P=y.fragmentShader;const We=h.getVertexShaderStage(y),Gt=h.getFragmentShaderStage(y);h.update(y,We,Gt),se=We.id,Te=Gt.id}const De=o.getRenderTarget(),be=o.state.buffers.depth.getReversed(),Be=V.isInstancedMesh===!0,ee=V.isBatchedMesh===!0,re=!!y.map,Ue=!!y.matcap,$e=!!X,_e=$e&&X.isPMREMTexture===!0,Fe=!!y.aoMap,Ke=!!y.lightMap,ut=!!y.bumpMap&&y.wireframe===!1,rt=!!y.normalMap,Zt=!!y.displacementMap,Wt=!!y.emissiveMap,Rt=!!y.metalnessMap,ln=!!y.roughnessMap,dn=y.anisotropy>0,J=y.clearcoat>0,wn=y.diffuseRoughness>0,Et=y.dispersion>0,Ht=y.retroreflectivity>0,ie=y.iridescence>0,_t=y.sheen>0,Je=y.transmission>0,ft=dn&&!!y.anisotropyMap,k=J&&!!y.clearcoatMap,N=J&&!!y.clearcoatNormalMap,de=J&&!!y.clearcoatRoughnessMap,Pe=wn&&!!y.diffuseRoughnessMap,Ce=ie&&!!y.iridescenceMap,Ge=ie&&!!y.iridescenceThicknessMap,Ae=_t&&!!y.sheenColorMap,$=_t&&!!y.sheenRoughnessMap,Me=!!y.specularMap,Y=!!y.specularColorMap,F=!!y.specularIntensityMap,fe=Je&&!!y.transmissionMap,pe=Je&&!!y.thicknessMap,Oe=!!y.gradientMap,Le=!!y.alphaMap,Ne=y.alphaTest>0,Ye=!!y.alphaHash,et=!!y.extensions;let ze=ls;y.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ze=o.toneMapping);const Ze=_e?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,vt={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:P,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:Te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:ee,batchingColor:ee&&V._colorsTexture!==null,instancing:Be,instancingColor:Be&&V.instanceColor!==null,instancingMorph:Be&&V.morphTexture!==null,outputColorSpace:De===null?o.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:Ue,envMap:$e,envMapMode:$e&&X.mapping,envMapPMREM:_e,envMapMaxLod:_e?Ze.length-1:null,envMapSize:_e?Ze[0].width:null,aoMap:Fe,lightMap:Ke,bumpMap:ut,normalMap:rt,displacementMap:Zt,emissiveMap:Wt,normalMapObjectSpace:rt&&y.normalMapType===vE,normalMapTangentSpace:rt&&y.normalMapType===Dm,packedNormalMap:rt&&y.normalMapType===Dm&&O3(y.normalMap.format),metalnessMap:Rt,roughnessMap:ln,anisotropy:dn,anisotropyMap:ft,clearcoat:J,clearcoatMap:k,clearcoatNormalMap:N,clearcoatRoughnessMap:de,diffuseRoughness:wn,diffuseRoughnessMap:Pe,dispersion:Et,retroreflection:Ht,iridescence:ie,iridescenceMap:Ce,iridescenceThicknessMap:Ge,sheen:_t,sheenColorMap:Ae,sheenRoughnessMap:$,specularMap:Me,specularColorMap:Y,specularIntensityMap:F,transmission:Je,transmissionMap:fe,thicknessMap:pe,gradientMap:Oe,opaque:y.transparent===!1&&y.blending===tc&&y.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ne,alphaHash:Ye,combine:y.combine,mapUv:re&&E(y.map.channel),aoMapUv:Fe&&E(y.aoMap.channel),lightMapUv:Ke&&E(y.lightMap.channel),bumpMapUv:ut&&E(y.bumpMap.channel),normalMapUv:rt&&E(y.normalMap.channel),displacementMapUv:Zt&&E(y.displacementMap.channel),emissiveMapUv:Wt&&E(y.emissiveMap.channel),metalnessMapUv:Rt&&E(y.metalnessMap.channel),roughnessMapUv:ln&&E(y.roughnessMap.channel),anisotropyMapUv:ft&&E(y.anisotropyMap.channel),clearcoatMapUv:k&&E(y.clearcoatMap.channel),clearcoatNormalMapUv:N&&E(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&E(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&E(y.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&E(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&E(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&E(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&E(y.sheenRoughnessMap.channel),specularMapUv:Me&&E(y.specularMap.channel),specularColorMapUv:Y&&E(y.specularColorMap.channel),specularIntensityMapUv:F&&E(y.specularIntensityMap.channel),transmissionMapUv:fe&&E(y.transmissionMap.channel),thicknessMapUv:pe&&E(y.thicknessMap.channel),alphaMapUv:Le&&E(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(rt||dn),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(re||Le),fog:!!ne,useFog:y.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&rt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:be,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ie,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:G.filter(We=>We.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:ze,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&Bt.getTransfer(y.map.colorSpace)===Jt,decodeVideoTextureEmissive:Wt&&y.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(y.emissiveMap.colorSpace)===Jt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===aa,flipSided:y.side===mi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return vt.vertexUv1s=p.has(1),vt.vertexUv2s=p.has(2),vt.vertexUv3s=p.has(3),p.clear(),vt}function L(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const H in y.defines)w.push(H),w.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(b(w,y),M(w,y),w.push(o.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function b(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function A(y){const w=x[y.type];let H;if(w){const B=Oa[w];H=Wo.clone(B.uniforms)}else H=y.uniforms;return H}function O(y,w){let H=_.get(w);return H!==void 0?++H.usedTimes:(H=new N3(o,w,y,l),g.push(H),_.set(w,H)),H}function C(y){if(--y.usedTimes===0){const w=g.indexOf(y);g[w]=g[g.length-1],g.pop(),_.delete(y.cacheKey),y.destroy()}}function I(y){h.remove(y)}function R(){h.dispose()}return{getParameters:T,getProgramCacheKey:L,getUniforms:A,acquireProgram:O,releaseProgram:C,releaseShaderCache:I,programs:g,dispose:R}}function z3(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function I3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function M1(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function b1(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(x){let E=0;return x.isInstancedMesh&&(E+=2),x.isSkinnedMesh&&(E+=1),E}function h(x,E,T,L,b,M){let A=o[e];return A===void 0?(A={id:x.id,object:x,geometry:E,material:T,materialVariant:d(x),groupOrder:L,renderOrder:x.renderOrder,z:b,group:M},o[e]=A):(A.id=x.id,A.object=x,A.geometry=E,A.material=T,A.materialVariant=d(x),A.groupOrder=L,A.renderOrder=x.renderOrder,A.z=b,A.group=M),e++,A}function p(x,E,T,L,b,M,A){A.reversedDepth===!0&&(b=-b);const O=h(x,E,T,L,b,M);T.transmission>0?s.push(O):T.transparent===!0?l.push(O):i.push(O)}function g(x,E,T,L,b,M){const A=h(x,E,T,L,b,M);T.transmission>0?s.unshift(A):T.transparent===!0?l.unshift(A):i.unshift(A)}function _(x,E){i.length>1&&i.sort(x||I3),s.length>1&&s.sort(E||M1),l.length>1&&l.sort(E||M1)}function v(){for(let x=e,E=o.length;x<E;x++){const T=o[x];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:g,finish:v,sort:_}}function B3(){let o=new WeakMap;function e(s,l){const u=o.get(s);let d;return u===void 0?(d=new b1,o.set(s,[d])):l>=u.length?(d=new b1,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function F3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new oe,color:new gt};break;case"SpotLight":i={position:new oe,direction:new oe,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new oe,color:new gt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new oe,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":i={color:new gt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return o[e.id]=i,i}}}function H3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let G3=0;function k3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function V3(o){const e=new F3,i=H3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new oe);const l=new oe,u=new an,d=new an;function h(g){let _=0,v=0,x=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let E=0,T=0,L=0,b=0,M=0,A=0,O=0,C=0,I=0,R=0,y=0,w=0,H=0,B=0;g.sort(k3);for(let G=0,ne=g.length;G<ne;G++){const z=g[G],q=z.color,j=z.intensity,X=z.distance;let te=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===wr?te=z.shadow.map.texture:te=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)_+=q.r*j,v+=q.g*j,x+=q.b*j;else if(z.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(z.sh.coefficients[Z],j);B++}else if(z.isSunLight){const Z=e.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ce=z.shadow,Se=i.get(z);Se.shadowIntensity=ce.intensity,Se.shadowBias=ce.bias,Se.shadowNormalBias=ce.normalBias,Se.shadowRadius=ce.radius,Se.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),s.sunShadow[T]=Se,s.sunShadowMap[T]=te;const Ie=ce.getViewportCount();for(let lt=0;lt<Ie;lt++)s.sunShadowMatrix[L+lt]=ce.getMatrix(lt),s.sunShadowCascade[L+lt]=ce._cascadeData[lt];L+=Ie,T++}s.sun[E]=Z,E++}else if(z.isDirectionalLight){const Z=e.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ce=z.shadow,Se=i.get(z);Se.shadowIntensity=ce.intensity,Se.shadowBias=ce.bias,Se.shadowNormalBias=ce.normalBias,Se.shadowRadius=ce.radius,Se.shadowMapSize=ce.mapSize,s.directionalShadow[b]=Se,s.directionalShadowMap[b]=te,s.directionalShadowMatrix[b]=z.shadow.matrix,I++}s.directional[b]=Z,b++}else if(z.isSpotLight){const Z=e.get(z);Z.position.setFromMatrixPosition(z.matrixWorld),Z.color.copy(q).multiplyScalar(j),Z.distance=X,Z.coneCos=Math.cos(z.angle),Z.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Z.decay=z.decay,s.spot[A]=Z;const ce=z.shadow;if(z.map&&(s.spotLightMap[w]=z.map,w++,ce.updateMatrices(z),z.castShadow&&H++),s.spotLightMatrix[A]=ce.matrix,z.castShadow){const Se=i.get(z);Se.shadowIntensity=ce.intensity,Se.shadowBias=ce.bias,Se.shadowNormalBias=ce.normalBias,Se.shadowRadius=ce.radius,Se.shadowMapSize=ce.mapSize,s.spotShadow[A]=Se,s.spotShadowMap[A]=te,y++}A++}else if(z.isRectAreaLight){const Z=e.get(z);Z.color.copy(q).multiplyScalar(j),Z.halfWidth.set(z.width*.5,0,0),Z.halfHeight.set(0,z.height*.5,0),s.rectArea[O]=Z,O++}else if(z.isPointLight){const Z=e.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity),Z.distance=z.distance,Z.decay=z.decay,z.castShadow){const ce=z.shadow,Se=i.get(z);Se.shadowIntensity=ce.intensity,Se.shadowBias=ce.bias,Se.shadowNormalBias=ce.normalBias,Se.shadowRadius=ce.radius,Se.shadowMapSize=ce.mapSize,Se.shadowCameraNear=ce.camera.near,Se.shadowCameraFar=ce.camera.far,s.pointShadow[M]=Se,s.pointShadowMap[M]=te,s.pointShadowMatrix[M]=z.shadow.matrix,R++}s.point[M]=Z,M++}else if(z.isHemisphereLight){const Z=e.get(z);Z.skyColor.copy(z.color).multiplyScalar(j),Z.groundColor.copy(z.groundColor).multiplyScalar(j),s.hemi[C]=Z,C++}}O>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Qe.LTC_FLOAT_1,s.rectAreaLTC2=Qe.LTC_FLOAT_2):(s.rectAreaLTC1=Qe.LTC_HALF_1,s.rectAreaLTC2=Qe.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=v,s.ambient[2]=x;const V=s.hash;(V.sunLength!==E||V.directionalLength!==b||V.pointLength!==M||V.spotLength!==A||V.rectAreaLength!==O||V.hemiLength!==C||V.numSunShadows!==T||V.numDirectionalShadows!==I||V.numPointShadows!==R||V.numSpotShadows!==y||V.numSpotMaps!==w||V.numLightProbes!==B)&&(s.sun.length=E,s.directional.length=b,s.spot.length=A,s.rectArea.length=O,s.point.length=M,s.hemi.length=C,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=R,s.pointShadowMap.length=R,s.pointShadowMatrix.length=R,s.spotShadow.length=y,s.spotShadowMap.length=y,s.spotLightMatrix.length=y+w-H,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=B,V.sunLength=E,V.directionalLength=b,V.pointLength=M,V.spotLength=A,V.rectAreaLength=O,V.hemiLength=C,V.numSunShadows=T,V.numDirectionalShadows=I,V.numPointShadows=R,V.numSpotShadows=y,V.numSpotMaps=w,V.numLightProbes=B,s.version=G3++)}function p(g,_){let v=0,x=0,E=0,T=0,L=0,b=0;const M=_.matrixWorldInverse;for(let A=0,O=g.length;A<O;A++){const C=g[A];if(C.isSunLight){const I=s.sun[v];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(M),v++}else if(C.isDirectionalLight){const I=s.directional[x];I.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),x++}else if(C.isSpotLight){const I=s.spot[T];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(M),I.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),T++}else if(C.isRectAreaLight){const I=s.rectArea[L];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(M),d.identity(),u.copy(C.matrixWorld),u.premultiply(M),d.extractRotation(u),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),I.halfWidth.applyMatrix4(d),I.halfHeight.applyMatrix4(d),L++}else if(C.isPointLight){const I=s.point[E];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(M),E++}else if(C.isHemisphereLight){const I=s.hemi[b];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(M),b++}}}return{setup:h,setupView:p,state:s}}function E1(o){const e=new V3(o),i=[],s=[],l=[];function u(v){_.camera=v,i.length=0,s.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){s.push(v)}function p(){e.setup(i),l.sort((v,x)=>v.priority-x.priority||v.id-x.id)}function g(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:_,setupLights:p,setupLightsView:g,pushLight:d,pushShadow:h}}function j3(o){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new E1(o),e.set(l,[h])):u>=d.length?(h=new E1(o),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const X3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W3=`uniform sampler2D shadow_pass;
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
}`,q3=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],Y3=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],T1=new an,Jl=new oe,Gp=new oe;function Z3(o,e,i){let s=new oc;const l=new at,u=new at,d=new vn,h=new sT,p=new rT,g={},_=i.maxTextureSize,v={[Cr]:mi,[mi]:Cr,[aa]:aa},x=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:X3,fragmentShader:W3}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const T=new xi;T.setAttribute("position",new us(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new He(T,x),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let M=this.type;this.render=function(R,y,w){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||R.length===0)return;this.type===I1&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cf);const H=o.getRenderTarget(),B=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),G=o.state;G.setBlending(Ar),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const ne=M!==this.type;ne&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=R.length;z<q;z++){const j=R[z],X=j.shadow;if(X===void 0){yt("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const te=X.getFrameExtents();l.multiply(te),u.copy(X.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/te.x),l.x=u.x*te.x,X.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/te.y),l.y=u.y*te.y,X.mapSize.y=u.y));const Z=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||ne===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===$l){if(j.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new vi(l.x,l.y,{format:wr,type:gi,minFilter:wi,magFilter:wi,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new jo(l.x,l.y,_a),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=Ks,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ei,X.map.depthTexture.magFilter=ei}else j.isPointLight?(X.map=new s0(l.x),X.map.depthTexture=new uS(l.x,Ia)):(X.map=new vi(l.x,l.y),X.map.depthTexture=new jo(l.x,l.y,Ia)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=Ks,this.type===cf?(X.map.depthTexture.compareFunction=Z?Z1:Y1,X.map.depthTexture.minFilter=wi,X.map.depthTexture.magFilter=wi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ei,X.map.depthTexture.magFilter=ei);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==l.x||X.map.height!==l.y)&&X.map.setSize(l.x,l.y);const ce=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,w);const Se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let Ie=0;Ie<ce;Ie++){const lt=X.getCamera(Ie);if(j.isPointLight){const P=X.camera,se=X.matrix,Te=j.distance||P.far;Te!==P.far&&(P.far=Te,P.updateProjectionMatrix()),Jl.setFromMatrixPosition(j.matrixWorld),P.position.copy(Jl),Gp.copy(P.position),Gp.add(q3[Ie]),P.up.copy(Y3[Ie]),P.lookAt(Gp),P.updateMatrixWorld(),se.makeTranslation(-Jl.x,-Jl.y,-Jl.z),T1.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X._frustum.setFromProjectionMatrix(T1,P.coordinateSystem,P.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,Ie),o.clear();else{Ie===0&&(o.setRenderTarget(X.map),o.clear());const P=X.getViewport(Ie);d.set(u.x*P.x,u.y*P.y,u.x*P.z,u.y*P.w),G.viewport(d)}s=X.getFrustum(Ie),C(y,w,lt,j,Se,this.type)}X.isPointLightShadow!==!0&&this.type===$l&&A(X,w),X.needsUpdate=!1}M=this.type,b.needsUpdate=!1,o.setRenderTarget(H,B,V)};function A(R,y){const w=e.update(L);x.defines.VSM_SAMPLES!==R.blurSamples&&(x.defines.VSM_SAMPLES=R.blurSamples,E.defines.VSM_SAMPLES=R.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),R.mapPass===null?R.mapPass=new vi(l.x,l.y,{format:wr,type:gi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),x.uniforms.shadow_pass.value=R.map.depthTexture,x.uniforms.resolution.value.set(R.map.width,R.map.height),x.uniforms.radius.value=R.radius,o.setRenderTarget(R.mapPass),o.clear(),o.renderBufferDirect(y,null,w,x,L,null),E.uniforms.shadow_pass.value=R.mapPass.texture,E.uniforms.resolution.value.set(R.map.width,R.map.height),E.uniforms.radius.value=R.radius,o.setRenderTarget(R.map),o.clear(),o.renderBufferDirect(y,null,w,E,L,null)}function O(R,y,w,H){let B=null;const V=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)B=V;else if(B=w.isPointLight===!0?p:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const G=B.uuid,ne=y.uuid;let z=g[G];z===void 0&&(z={},g[G]=z);let q=z[ne];q===void 0&&(q=B.clone(),z[ne]=q,y.addEventListener("dispose",I)),B=q}if(B.visible=y.visible,B.wireframe=y.wireframe,H===$l?B.side=y.shadowSide!==null?y.shadowSide:y.side:B.side=y.shadowSide!==null?y.shadowSide:v[y.side],B.alphaMap=y.alphaMap,B.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,B.map=y.map,B.clipShadows=y.clipShadows,B.clippingPlanes=y.clippingPlanes,B.clipIntersection=y.clipIntersection,B.displacementMap=y.displacementMap,B.displacementScale=y.displacementScale,B.displacementBias=y.displacementBias,B.wireframeLinewidth=y.wireframeLinewidth,B.linewidth=y.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const G=o.properties.get(B);G.light=w}return B}function C(R,y,w,H,B,V){if(R.visible===!1)return;if(R.layers.test(B)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&V===$l)&&(!R.frustumCulled||R.intersectsFrustum(s))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);const z=e.update(R),q=R.material;if(Array.isArray(q)){const j=z.groups;for(let X=0,te=j.length;X<te;X++){const Z=j[X],ce=q[Z.materialIndex];if(ce&&ce.visible){const Se=O(R,ce,H,V);R.onBeforeShadow(o,R,y,w,z,Se,Z),o.renderBufferDirect(w,null,z,Se,R,Z),R.onAfterShadow(o,R,y,w,z,Se,Z)}}}else if(q.visible){const j=O(R,q,H,V);R.onBeforeShadow(o,R,y,w,z,j,null),o.renderBufferDirect(w,null,z,j,R,null),R.onAfterShadow(o,R,y,w,z,j,null)}}const ne=R.children;for(let z=0,q=ne.length;z<q;z++)C(ne[z],y,w,H,B,V)}function I(R){R.target.removeEventListener("dispose",I);for(const w in g){const H=g[w],B=R.target.uuid;B in H&&(H[B].dispose(),delete H[B])}}}function Q3(o,e){function i(){let F=!1;const fe=new vn;let pe=null;const Oe=new vn(0,0,0,0);return{setMask:function(Le){pe!==Le&&!F&&(o.colorMask(Le,Le,Le,Le),pe=Le)},setLocked:function(Le){F=Le},setClear:function(Le,Ne,Ye,et,ze){ze===!0&&(Le*=et,Ne*=et,Ye*=et),fe.set(Le,Ne,Ye,et),Oe.equals(fe)===!1&&(o.clearColor(Le,Ne,Ye,et),Oe.copy(fe))},reset:function(){F=!1,pe=null,Oe.set(-1,0,0,0)}}}function s(){let F=!1,fe=!1,pe=null,Oe=null,Le=null;return{setReversed:function(Ne){if(fe!==Ne){const Ye=e.get("EXT_clip_control");Ne?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),fe=Ne;const et=Le;Le=null,this.setClear(et)}},getReversed:function(){return fe},setTest:function(Ne){Ne?be(o.DEPTH_TEST):Be(o.DEPTH_TEST)},setMask:function(Ne){pe!==Ne&&!F&&(o.depthMask(Ne),pe=Ne)},setFunc:function(Ne){if(fe&&(Ne=CE[Ne]),Oe!==Ne){switch(Ne){case qp:o.depthFunc(o.NEVER);break;case Yp:o.depthFunc(o.ALWAYS);break;case Zp:o.depthFunc(o.LESS);break;case nc:o.depthFunc(o.LEQUAL);break;case Qp:o.depthFunc(o.EQUAL);break;case Kp:o.depthFunc(o.GEQUAL);break;case Jp:o.depthFunc(o.GREATER);break;case $p:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Oe=Ne}},setLocked:function(Ne){F=Ne},setClear:function(Ne){Le!==Ne&&(Le=Ne,fe&&(Ne=1-Ne),o.clearDepth(Ne))},reset:function(){F=!1,pe=null,Oe=null,Le=null,fe=!1}}}function l(){let F=!1,fe=null,pe=null,Oe=null,Le=null,Ne=null,Ye=null,et=null,ze=null;return{setTest:function(Ze){F||(Ze?be(o.STENCIL_TEST):Be(o.STENCIL_TEST))},setMask:function(Ze){fe!==Ze&&!F&&(o.stencilMask(Ze),fe=Ze)},setFunc:function(Ze,vt,We){(pe!==Ze||Oe!==vt||Le!==We)&&(o.stencilFunc(Ze,vt,We),pe=Ze,Oe=vt,Le=We)},setOp:function(Ze,vt,We){(Ne!==Ze||Ye!==vt||et!==We)&&(o.stencilOp(Ze,vt,We),Ne=Ze,Ye=vt,et=We)},setLocked:function(Ze){F=Ze},setClear:function(Ze){ze!==Ze&&(o.clearStencil(Ze),ze=Ze)},reset:function(){F=!1,fe=null,pe=null,Oe=null,Le=null,Ne=null,Ye=null,et=null,ze=null}}}const u=new i,d=new s,h=new l;let p={};const g=new WeakMap;let _={},v={},x={},E=new WeakMap,T=[],L=null,b=!1,M=null,A=null,O=null,C=null,I=null,R=null,y=null,w=new gt(0,0,0),H=0,B=!1,V=null,G=null,ne=null,z=null,q=null;const j=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,te=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=te>=1):Z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=te>=2);let ce=null,Se={};const Ie=o.getParameter(o.SCISSOR_BOX),lt=o.getParameter(o.VIEWPORT),P=new vn().fromArray(Ie),se=new vn().fromArray(lt);function Te(F,fe,pe,Oe){const Le=new Uint8Array(4),Ne=o.createTexture();o.bindTexture(F,Ne),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ye=0;Ye<pe;Ye++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(fe,0,o.RGBA,1,1,Oe,0,o.RGBA,o.UNSIGNED_BYTE,Le):o.texImage2D(fe+Ye,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Le);return Ne}const De={};De[o.TEXTURE_2D]=Te(o.TEXTURE_2D,o.TEXTURE_2D,1),De[o.TEXTURE_CUBE_MAP]=Te(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[o.TEXTURE_2D_ARRAY]=Te(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),De[o.TEXTURE_3D]=Te(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),be(o.DEPTH_TEST),d.setFunc(nc),ut(!1),rt(C_),be(o.CULL_FACE),Fe(Ar);function be(F){_[F]!==!0&&(o.enable(F),_[F]=!0)}function Be(F){_[F]!==!1&&(o.disable(F),_[F]=!1)}function ee(F,fe){return x[F]!==fe?(o.bindFramebuffer(F,fe),x[F]=fe,F===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=fe),F===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=fe),!0):!1}function re(F,fe){let pe=T,Oe=!1;if(F){pe=E.get(fe),pe===void 0&&(pe=[],E.set(fe,pe));const Le=F.textures;if(pe.length!==Le.length||pe[0]!==o.COLOR_ATTACHMENT0){for(let Ne=0,Ye=Le.length;Ne<Ye;Ne++)pe[Ne]=o.COLOR_ATTACHMENT0+Ne;pe.length=Le.length,Oe=!0}}else pe[0]!==o.BACK&&(pe[0]=o.BACK,Oe=!0);Oe&&o.drawBuffers(pe)}function Ue(F){return L!==F?(o.useProgram(F),L=F,!0):!1}const $e={[zo]:o.FUNC_ADD,[Q2]:o.FUNC_SUBTRACT,[K2]:o.FUNC_REVERSE_SUBTRACT};$e[J2]=o.MIN,$e[$2]=o.MAX;const _e={[eE]:o.ZERO,[tE]:o.ONE,[nE]:o.SRC_COLOR,[B1]:o.SRC_ALPHA,[lE]:o.SRC_ALPHA_SATURATE,[rE]:o.DST_COLOR,[aE]:o.DST_ALPHA,[iE]:o.ONE_MINUS_SRC_COLOR,[F1]:o.ONE_MINUS_SRC_ALPHA,[oE]:o.ONE_MINUS_DST_COLOR,[sE]:o.ONE_MINUS_DST_ALPHA,[cE]:o.CONSTANT_COLOR,[uE]:o.ONE_MINUS_CONSTANT_COLOR,[fE]:o.CONSTANT_ALPHA,[dE]:o.ONE_MINUS_CONSTANT_ALPHA};function Fe(F,fe,pe,Oe,Le,Ne,Ye,et,ze,Ze){if(F===Ar){b===!0&&(Be(o.BLEND),b=!1);return}if(b===!1&&(be(o.BLEND),b=!0),F!==Z2){if(F!==M||Ze!==B){if((A!==zo||I!==zo)&&(o.blendEquation(o.FUNC_ADD),A=zo,I=zo),Ze)switch(F){case tc:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case fs:o.blendFunc(o.ONE,o.ONE);break;case w_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case R_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Xt("WebGLState: Invalid blending: ",F);break}else switch(F){case tc:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case fs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case w_:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case R_:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",F);break}O=null,C=null,R=null,y=null,w.set(0,0,0),H=0,M=F,B=Ze}return}Le=Le||fe,Ne=Ne||pe,Ye=Ye||Oe,(fe!==A||Le!==I)&&(o.blendEquationSeparate($e[fe],$e[Le]),A=fe,I=Le),(pe!==O||Oe!==C||Ne!==R||Ye!==y)&&(o.blendFuncSeparate(_e[pe],_e[Oe],_e[Ne],_e[Ye]),O=pe,C=Oe,R=Ne,y=Ye),(et.equals(w)===!1||ze!==H)&&(o.blendColor(et.r,et.g,et.b,ze),w.copy(et),H=ze),M=F,B=!1}function Ke(F,fe){F.side===aa?Be(o.CULL_FACE):be(o.CULL_FACE);let pe=F.side===mi;fe&&(pe=!pe),ut(pe),F.blending===tc&&F.transparent===!1?Fe(Ar):Fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),u.setMask(F.colorWrite);const Oe=F.stencilWrite;h.setTest(Oe),Oe&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?be(o.SAMPLE_ALPHA_TO_COVERAGE):Be(o.SAMPLE_ALPHA_TO_COVERAGE)}function ut(F){V!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),V=F)}function rt(F){F!==q2?(be(o.CULL_FACE),F!==G&&(F===C_?o.cullFace(o.BACK):F===Y2?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Be(o.CULL_FACE),G=F}function Zt(F){F!==ne&&(X&&o.lineWidth(F),ne=F)}function Wt(F,fe,pe){F?(be(o.POLYGON_OFFSET_FILL),(z!==fe||q!==pe)&&(z=fe,q=pe,d.getReversed()&&(fe=-fe,pe=-pe),o.polygonOffset(fe,pe))):Be(o.POLYGON_OFFSET_FILL)}function Rt(F){F?be(o.SCISSOR_TEST):Be(o.SCISSOR_TEST)}function ln(F){F===void 0&&(F=o.TEXTURE0+j-1),ce!==F&&(o.activeTexture(F),ce=F)}function dn(F,fe,pe){pe===void 0&&(ce===null?pe=o.TEXTURE0+j-1:pe=ce);let Oe=Se[pe];Oe===void 0&&(Oe={type:void 0,texture:void 0},Se[pe]=Oe),(Oe.type!==F||Oe.texture!==fe)&&(ce!==pe&&(o.activeTexture(pe),ce=pe),o.bindTexture(F,fe||De[F]),Oe.type=F,Oe.texture=fe)}function J(){const F=Se[ce];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function wn(){try{o.compressedTexImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Et(){try{o.compressedTexImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Ht(){try{o.texSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function ie(){try{o.texSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function _t(){try{o.compressedTexSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Je(){try{o.compressedTexSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function ft(){try{o.texStorage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function k(){try{o.texStorage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function N(){try{o.texImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function de(){try{o.texImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Pe(F){return v[F]!==void 0?v[F]:o.getParameter(F)}function Ce(F,fe){v[F]!==fe&&(o.pixelStorei(F,fe),v[F]=fe)}function Ge(F){P.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),P.copy(F))}function Ae(F){se.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function $(F,fe){let pe=g.get(fe);pe===void 0&&(pe=new WeakMap,g.set(fe,pe));let Oe=pe.get(F);Oe===void 0&&(Oe=o.getUniformBlockIndex(fe,F.name),o.uniformBlockBinding(fe,Oe,Oe),pe.set(F,Oe))}function Me(F,fe,pe){const Le=g.get(fe).get(F);p[Le]!==pe&&(o.bindBufferBase(o.UNIFORM_BUFFER,Le,pe),p[Le]=pe)}function Y(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},v={},ce=null,Se={},x={},p={},E=new WeakMap,T=[],L=null,b=!1,M=null,A=null,O=null,C=null,I=null,R=null,y=null,w=new gt(0,0,0),H=0,B=!1,V=null,G=null,ne=null,z=null,q=null,P.set(0,0,o.canvas.width,o.canvas.height),se.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:be,disable:Be,bindFramebuffer:ee,drawBuffers:re,useProgram:Ue,setBlending:Fe,setMaterial:Ke,setFlipSided:ut,setCullFace:rt,setLineWidth:Zt,setPolygonOffset:Wt,setScissorTest:Rt,activeTexture:ln,bindTexture:dn,unbindTexture:J,compressedTexImage2D:wn,compressedTexImage3D:Et,texImage2D:N,texImage3D:de,pixelStorei:Ce,getParameter:Pe,updateUBOMapping:$,uniformBlockBinding:Me,texStorage2D:ft,texStorage3D:k,texSubImage2D:Ht,texSubImage3D:ie,compressedTexSubImage2D:_t,compressedTexSubImage3D:Je,scissor:Ge,viewport:Ae,reset:Y}}function K3(o,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new at,_=new WeakMap,v=new Set;let x;const E=new WeakMap,T=new Set,L=new FinalizationRegistry(k=>T.delete(k));let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(k,N){return b?new OffscreenCanvas(k,N):yf("canvas")}function A(k,N,de){let Pe=1;const Ce=ft(k);if((Ce.width>de||Ce.height>de)&&(Pe=de/Math.max(Ce.width,Ce.height)),Pe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Ge=Math.floor(Pe*Ce.width),Ae=Math.floor(Pe*Ce.height);x===void 0&&(x=M(Ge,Ae));const $=N?M(Ge,Ae):x;return $.width=Ge,$.height=Ae,$.getContext("2d").drawImage(k,0,0,Ge,Ae),yt("WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Ge+"x"+Ae+")."),$}else return"data"in k&&yt("WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),k;return k}function O(k){return k.generateMipmaps}function C(k){o.generateMipmap(k)}function I(k){return k.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?o.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function R(k,N,de,Pe,Ce,Ge=!1){if(k!==null){if(o[k]!==void 0)return o[k];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ae;Pe&&(Ae=e.get("EXT_texture_norm16"),Ae||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=N;if(N===o.RED&&(de===o.FLOAT&&($=o.R32F),de===o.HALF_FLOAT&&($=o.R16F),de===o.UNSIGNED_BYTE&&($=o.R8),de===o.UNSIGNED_SHORT&&Ae&&($=Ae.R16_EXT),de===o.SHORT&&Ae&&($=Ae.R16_SNORM_EXT)),N===o.RED_INTEGER&&(de===o.UNSIGNED_BYTE&&($=o.R8UI),de===o.UNSIGNED_SHORT&&($=o.R16UI),de===o.UNSIGNED_INT&&($=o.R32UI),de===o.BYTE&&($=o.R8I),de===o.SHORT&&($=o.R16I),de===o.INT&&($=o.R32I)),N===o.RG&&(de===o.FLOAT&&($=o.RG32F),de===o.HALF_FLOAT&&($=o.RG16F),de===o.UNSIGNED_BYTE&&($=o.RG8),de===o.UNSIGNED_SHORT&&Ae&&($=Ae.RG16_EXT),de===o.SHORT&&Ae&&($=Ae.RG16_SNORM_EXT)),N===o.RG_INTEGER&&(de===o.UNSIGNED_BYTE&&($=o.RG8UI),de===o.UNSIGNED_SHORT&&($=o.RG16UI),de===o.UNSIGNED_INT&&($=o.RG32UI),de===o.BYTE&&($=o.RG8I),de===o.SHORT&&($=o.RG16I),de===o.INT&&($=o.RG32I)),N===o.RGB_INTEGER&&(de===o.UNSIGNED_BYTE&&($=o.RGB8UI),de===o.UNSIGNED_SHORT&&($=o.RGB16UI),de===o.UNSIGNED_INT&&($=o.RGB32UI),de===o.BYTE&&($=o.RGB8I),de===o.SHORT&&($=o.RGB16I),de===o.INT&&($=o.RGB32I)),N===o.RGBA_INTEGER&&(de===o.UNSIGNED_BYTE&&($=o.RGBA8UI),de===o.UNSIGNED_SHORT&&($=o.RGBA16UI),de===o.UNSIGNED_INT&&($=o.RGBA32UI),de===o.BYTE&&($=o.RGBA8I),de===o.SHORT&&($=o.RGBA16I),de===o.INT&&($=o.RGBA32I)),N===o.RGB&&(de===o.UNSIGNED_SHORT&&Ae&&($=Ae.RGB16_EXT),de===o.SHORT&&Ae&&($=Ae.RGB16_SNORM_EXT),de===o.UNSIGNED_INT_5_9_9_9_REV&&($=o.RGB9_E5),de===o.UNSIGNED_INT_10F_11F_11F_REV&&($=o.R11F_G11F_B10F)),N===o.RGBA){const Me=Ge?Sf:Bt.getTransfer(Ce);de===o.FLOAT&&($=o.RGBA32F),de===o.HALF_FLOAT&&($=o.RGBA16F),de===o.UNSIGNED_BYTE&&($=Me===Jt?o.SRGB8_ALPHA8:o.RGBA8),de===o.UNSIGNED_SHORT&&Ae&&($=Ae.RGBA16_EXT),de===o.SHORT&&Ae&&($=Ae.RGBA16_SNORM_EXT),de===o.UNSIGNED_SHORT_4_4_4_4&&($=o.RGBA4),de===o.UNSIGNED_SHORT_5_5_5_1&&($=o.RGB5_A1)}return($===o.R16F||$===o.R32F||$===o.RG16F||$===o.RG32F||$===o.RGBA16F||$===o.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(k,N){let de;return k?N===null||N===Ia||N===Vo?de=o.DEPTH24_STENCIL8:N===_a?de=o.DEPTH32F_STENCIL8:N===sc&&(de=o.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Ia||N===Vo?de=o.DEPTH_COMPONENT24:N===_a?de=o.DEPTH_COMPONENT32F:N===sc&&(de=o.DEPTH_COMPONENT16),de}function w(k,N){return O(k)===!0||k.isFramebufferTexture&&k.minFilter!==ei&&k.minFilter!==wi?Math.log2(Math.max(N.width,N.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?N.mipmaps.length:1}function H(k){const N=new WeakRef(k);s.get(k).__ref=N,T.add(N),L.register(k,N,N)}function B(k){const N=s.get(k).__ref;N!==void 0&&(T.delete(N),L.unregister(N))}function V(k){ne(k.target)}function G(k){z(k.target)}function ne(k){k.removeEventListener("dispose",V),B(k),j(k),k.isVideoTexture&&_.delete(k),k.isHTMLTexture&&v.delete(k)}function z(k){k.removeEventListener("dispose",G),B(k),te(k)}function q(){for(const k of T){const N=k.deref();N!==void 0&&(N.isRenderTarget===!0?z(N):ne(N))}T.clear(),v.clear()}function j(k){const N=s.get(k);if(N.__webglInit===void 0)return;const de=k.source,Pe=E.get(de);if(Pe){const Ce=Pe[N.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&X(k),Object.keys(Pe).length===0&&E.delete(de)}s.remove(k)}function X(k){const N=s.get(k);o.deleteTexture(N.__webglTexture);const de=k.source,Pe=E.get(de);delete Pe[N.__cacheKey],d.memory.textures--}function te(k){const N=s.get(k);N.__depthDisposeCallback&&N.__depthDisposeCallback();const de=k.depthTexture;if(de&&de.renderTarget===k&&ne(de),k.isWebGLCubeRenderTarget)for(let Ce=0;Ce<6;Ce++){if(Array.isArray(N.__webglFramebuffer[Ce]))for(let Ge=0;Ge<N.__webglFramebuffer[Ce].length;Ge++)o.deleteFramebuffer(N.__webglFramebuffer[Ce][Ge]);else o.deleteFramebuffer(N.__webglFramebuffer[Ce]);N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer[Ce])}else{if(Array.isArray(N.__webglFramebuffer))for(let Ce=0;Ce<N.__webglFramebuffer.length;Ce++)o.deleteFramebuffer(N.__webglFramebuffer[Ce]);else o.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&o.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Ce=0;Ce<N.__webglColorRenderbuffer.length;Ce++)N.__webglColorRenderbuffer[Ce]&&o.deleteRenderbuffer(N.__webglColorRenderbuffer[Ce]);N.__webglDepthRenderbuffer&&o.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const Pe=k.textures;for(let Ce=0,Ge=Pe.length;Ce<Ge;Ce++){const Ae=s.get(Pe[Ce]);Ae.__webglTexture&&(o.deleteTexture(Ae.__webglTexture),d.memory.textures--),s.remove(Pe[Ce])}s.remove(k)}let Z=0;function ce(){Z=0}function Se(){return Z}function Ie(k){Z=k}function lt(){const k=Z;return k>=l.maxTextures&&yt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+l.maxTextures),Z+=1,k}function P(k){const N=[];return N.push(k.wrapS),N.push(k.wrapT),N.push(k.wrapR||0),N.push(k.magFilter),N.push(k.minFilter),N.push(k.anisotropy),N.push(k.internalFormat),N.push(k.format),N.push(k.type),N.push(k.generateMipmaps),N.push(k.mipmapsAutoUpdate),N.push(k.premultiplyAlpha),N.push(k.flipY),N.push(k.unpackAlignment),N.push(k.colorSpace),N.join()}function se(k,N){const de=s.get(k);if(k.isVideoTexture&&_t(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&de.__version!==k.version){const Pe=k.image;if(Pe===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(de,k,N);return}}else k.isExternalTexture&&(de.__webglTexture=k.sourceTexture?k.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,de.__webglTexture,o.TEXTURE0+N)}function Te(k,N){const de=s.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&de.__version!==k.version){Ke(de,k,N);return}else k.isExternalTexture&&(de.__webglTexture=k.sourceTexture?k.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,de.__webglTexture,o.TEXTURE0+N)}function De(k,N){const de=s.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&de.__version!==k.version){Ke(de,k,N);return}i.bindTexture(o.TEXTURE_3D,de.__webglTexture,o.TEXTURE0+N)}function be(k,N){const de=s.get(k);if(k.version>0&&de.__version!==k.version){ut(de,k,N);return}i.bindTexture(o.TEXTURE_CUBE_MAP,de.__webglTexture,o.TEXTURE0+N)}const Be={[ac]:o.REPEAT,[hi]:o.CLAMP_TO_EDGE,[em]:o.MIRRORED_REPEAT},ee={[ei]:o.NEAREST,[mE]:o.NEAREST_MIPMAP_NEAREST,[Lu]:o.NEAREST_MIPMAP_LINEAR,[wi]:o.LINEAR,[pp]:o.LINEAR_MIPMAP_NEAREST,[Ys]:o.LINEAR_MIPMAP_LINEAR},re={[_E]:o.NEVER,[Q1]:o.ALWAYS,[SE]:o.LESS,[Y1]:o.LEQUAL,[yE]:o.EQUAL,[Z1]:o.GEQUAL,[ME]:o.GREATER,[bE]:o.NOTEQUAL};function Ue(k,N){if(N.type===_a&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===wi||N.magFilter===pp||N.magFilter===Lu||N.magFilter===Ys||N.minFilter===wi||N.minFilter===pp||N.minFilter===Lu||N.minFilter===Ys)&&yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(k,o.TEXTURE_WRAP_S,Be[N.wrapS]),o.texParameteri(k,o.TEXTURE_WRAP_T,Be[N.wrapT]),(k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY)&&o.texParameteri(k,o.TEXTURE_WRAP_R,Be[N.wrapR]),o.texParameteri(k,o.TEXTURE_MAG_FILTER,ee[N.magFilter]),o.texParameteri(k,o.TEXTURE_MIN_FILTER,ee[N.minFilter]),N.compareFunction&&(o.texParameteri(k,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(k,o.TEXTURE_COMPARE_FUNC,re[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===ei||N.minFilter!==Lu&&N.minFilter!==Ys||N.type===_a&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||s.get(N).__currentAnisotropy){const de=e.get("EXT_texture_filter_anisotropic");o.texParameterf(k,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,l.getMaxAnisotropy())),s.get(N).__currentAnisotropy=N.anisotropy}}}function $e(k,N){let de=!1;k.__webglInit===void 0&&(k.__webglInit=!0,N.addEventListener("dispose",V),H(N));const Pe=N.source;let Ce=E.get(Pe);Ce===void 0&&(Ce={},E.set(Pe,Ce));const Ge=P(N);if(Ge!==k.__cacheKey){Ce[Ge]===void 0&&(Ce[Ge]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,de=!0),Ce[Ge].usedTimes++;const Ae=Ce[k.__cacheKey];Ae!==void 0&&(Ce[k.__cacheKey].usedTimes--,Ae.usedTimes===0&&X(N)),k.__cacheKey=Ge,k.__webglTexture=Ce[Ge].texture}return de}function _e(k,N,de){return Math.floor(Math.floor(k/de)/N)}function Fe(k,N,de,Pe){const Ge=k.updateRanges;if(Ge.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,N.width,N.height,de,Pe,N.data);else{Ge.sort((F,fe)=>F.start-fe.start);let Ae=0;for(let F=1;F<Ge.length;F++){const fe=Ge[Ae],pe=Ge[F],Oe=fe.start+fe.count,Le=_e(pe.start,N.width,4),Ne=_e(fe.start,N.width,4);pe.start<=Oe+1&&Le===Ne&&_e(pe.start+pe.count-1,N.width,4)===Le?fe.count=Math.max(fe.count,pe.start+pe.count-fe.start):(++Ae,Ge[Ae]=pe)}Ge.length=Ae+1;const $=i.getParameter(o.UNPACK_ROW_LENGTH),Me=i.getParameter(o.UNPACK_SKIP_PIXELS),Y=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,N.width);for(let F=0,fe=Ge.length;F<fe;F++){const pe=Ge[F],Oe=Math.floor(pe.start/4),Le=Math.ceil(pe.count/4),Ne=Oe%N.width,Ye=Math.floor(Oe/N.width),et=Le,ze=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ye),i.texSubImage2D(o.TEXTURE_2D,0,Ne,Ye,et,ze,de,Pe,N.data)}k.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,$),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(o.UNPACK_SKIP_ROWS,Y)}}function Ke(k,N,de){let Pe=o.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Pe=o.TEXTURE_2D_ARRAY),N.isData3DTexture&&(Pe=o.TEXTURE_3D);const Ce=$e(k,N),Ge=N.source;i.bindTexture(Pe,k.__webglTexture,o.TEXTURE0+de);const Ae=s.get(Ge);if(Ge.version!==Ae.__version||Ce===!0){if(i.activeTexture(o.TEXTURE0+de),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){const ze=Bt.getPrimaries(Bt.workingColorSpace),Ze=N.colorSpace===Ws?null:Bt.getPrimaries(N.colorSpace),vt=N.colorSpace===Ws||ze===Ze?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}i.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment);let Me=A(N.image,!1,l.maxTextureSize);Me=Je(N,Me);const Y=u.convert(N.format,N.colorSpace),F=u.convert(N.type);let fe=R(N.internalFormat,Y,F,N.normalized,N.colorSpace,N.isVideoTexture);Ue(Pe,N);let pe;const Oe=N.mipmaps,Le=N.isVideoTexture!==!0,Ne=Ae.__version===void 0||Ce===!0,Ye=Ge.dataReady,et=w(N,Me);if(N.isDepthTexture)fe=y(N.format===Zs,N.type),Ne&&(Le?i.texStorage2D(o.TEXTURE_2D,1,fe,Me.width,Me.height):i.texImage2D(o.TEXTURE_2D,0,fe,Me.width,Me.height,0,Y,F,null));else if(N.isDataTexture)if(Oe.length>0){Le&&Ne&&i.texStorage2D(o.TEXTURE_2D,et,fe,Oe[0].width,Oe[0].height);for(let ze=0,Ze=Oe.length;ze<Ze;ze++)pe=Oe[ze],Le?Ye&&i.texSubImage2D(o.TEXTURE_2D,ze,0,0,pe.width,pe.height,Y,F,pe.data):i.texImage2D(o.TEXTURE_2D,ze,fe,pe.width,pe.height,0,Y,F,pe.data);N.generateMipmaps=!1}else Le?(Ne&&i.texStorage2D(o.TEXTURE_2D,et,fe,Me.width,Me.height),Ye&&Fe(N,Me,Y,F)):i.texImage2D(o.TEXTURE_2D,0,fe,Me.width,Me.height,0,Y,F,Me.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Le&&Ne&&i.texStorage3D(o.TEXTURE_2D_ARRAY,et,fe,Oe[0].width,Oe[0].height,Me.depth);for(let ze=0,Ze=Oe.length;ze<Ze;ze++)if(pe=Oe[ze],N.format!==Pa)if(Y!==null)if(Le){if(Ye)if(N.layerUpdates.size>0){const vt=a1(pe.width,pe.height,N.format,N.type);for(const We of N.layerUpdates){const Gt=pe.data.subarray(We*vt/pe.data.BYTES_PER_ELEMENT,(We+1)*vt/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ze,0,0,We,pe.width,pe.height,1,Y,Gt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ze,0,0,0,pe.width,pe.height,Me.depth,Y,pe.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ze,fe,pe.width,pe.height,Me.depth,0,pe.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?Ye&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ze,0,0,0,pe.width,pe.height,Me.depth,Y,F,pe.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ze,fe,pe.width,pe.height,Me.depth,0,Y,F,pe.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Le&&Ne&&i.texStorage2D(o.TEXTURE_2D,et,fe,Oe[0].width,Oe[0].height);for(let ze=0,Ze=Oe.length;ze<Ze;ze++)pe=Oe[ze],N.format!==Pa?Y!==null?Le?Ye&&i.compressedTexSubImage2D(o.TEXTURE_2D,ze,0,0,pe.width,pe.height,Y,pe.data):i.compressedTexImage2D(o.TEXTURE_2D,ze,fe,pe.width,pe.height,0,pe.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?Ye&&i.texSubImage2D(o.TEXTURE_2D,ze,0,0,pe.width,pe.height,Y,F,pe.data):i.texImage2D(o.TEXTURE_2D,ze,fe,pe.width,pe.height,0,Y,F,pe.data)}else if(N.isDataArrayTexture)if(Le){if(Ne&&i.texStorage3D(o.TEXTURE_2D_ARRAY,et,fe,Me.width,Me.height,Me.depth),Ye)if(N.layerUpdates.size>0){const ze=a1(Me.width,Me.height,N.format,N.type);for(const Ze of N.layerUpdates){const vt=Me.data.subarray(Ze*ze/Me.data.BYTES_PER_ELEMENT,(Ze+1)*ze/Me.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ze,Me.width,Me.height,1,Y,F,vt)}N.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Y,F,Me.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,fe,Me.width,Me.height,Me.depth,0,Y,F,Me.data);else if(N.isData3DTexture)Le?(Ne&&i.texStorage3D(o.TEXTURE_3D,et,fe,Me.width,Me.height,Me.depth),Ye&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Y,F,Me.data)):i.texImage3D(o.TEXTURE_3D,0,fe,Me.width,Me.height,Me.depth,0,Y,F,Me.data);else if(N.isFramebufferTexture){if(Ne)if(Le)i.texStorage2D(o.TEXTURE_2D,et,fe,Me.width,Me.height);else{let ze=Me.width,Ze=Me.height;for(let vt=0;vt<et;vt++)i.texImage2D(o.TEXTURE_2D,vt,fe,ze,Ze,0,Y,F,null),ze>>=1,Ze>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in o){const ze=o.canvas;if(ze.hasAttribute("layoutsubtree")||ze.setAttribute("layoutsubtree","true"),Me.parentNode!==ze){ze.appendChild(Me),v.add(N),ze.onpaint=Ze=>{const vt=Ze.changedElements;for(const We of v)vt.includes(We.image)&&(We.needsUpdate=!0)},ze.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Me);else{const vt=o.RGBA,We=o.RGBA,Gt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,vt,We,Gt,Me)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Le&&Ne){const ze=ft(Oe[0]);i.texStorage2D(o.TEXTURE_2D,et,fe,ze.width,ze.height)}for(let ze=0,Ze=Oe.length;ze<Ze;ze++)pe=Oe[ze],Le?Ye&&i.texSubImage2D(o.TEXTURE_2D,ze,0,0,Y,F,pe):i.texImage2D(o.TEXTURE_2D,ze,fe,Y,F,pe);N.generateMipmaps=!1}else if(Le){if(Ne){const ze=ft(Me);i.texStorage2D(o.TEXTURE_2D,et,fe,ze.width,ze.height)}Ye&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Y,F,Me)}else i.texImage2D(o.TEXTURE_2D,0,fe,Y,F,Me);O(N)&&N.mipmapsAutoUpdate===!0&&C(Pe),Ae.__version=Ge.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function ut(k,N,de){if(N.image.length!==6)return;const Pe=$e(k,N),Ce=N.source;i.bindTexture(o.TEXTURE_CUBE_MAP,k.__webglTexture,o.TEXTURE0+de);const Ge=s.get(Ce);if(Ce.version!==Ge.__version||Pe===!0){i.activeTexture(o.TEXTURE0+de);const Ae=Bt.getPrimaries(Bt.workingColorSpace),$=N.colorSpace===Ws?null:Bt.getPrimaries(N.colorSpace),Me=N.colorSpace===Ws||Ae===$?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Y=N.isCompressedTexture||N.image[0].isCompressedTexture,F=N.image[0]&&N.image[0].isDataTexture,fe=[];for(let We=0;We<6;We++)!Y&&!F?fe[We]=A(N.image[We],!0,l.maxCubemapSize):fe[We]=F?N.image[We].image:N.image[We],fe[We]=Je(N,fe[We]);const pe=fe[0],Oe=u.convert(N.format,N.colorSpace),Le=u.convert(N.type);let Ne=R(N.internalFormat,Oe,Le,N.normalized,N.colorSpace);const Ye=N.isVideoTexture!==!0,et=Ge.__version===void 0||Pe===!0,ze=Ce.dataReady;let Ze=w(N,pe);Ue(o.TEXTURE_CUBE_MAP,N);let vt;if(N.isDepthTexture){if(Ne=y(N.format===Zs,N.type),et)if(Ye)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ne,pe.width,pe.height);else for(let We=0;We<6;We++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ne,pe.width,pe.height,0,Oe,Le,null)}else if(Y){Ye&&et&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ze,Ne,pe.width,pe.height);for(let We=0;We<6;We++){vt=fe[We].mipmaps;for(let Gt=0;Gt<vt.length;Gt++){const Qt=vt[Gt];N.format!==Pa?Oe!==null?Ye?ze&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt,0,0,Qt.width,Qt.height,Oe,Qt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt,Ne,Qt.width,Qt.height,0,Qt.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ze&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt,0,0,Qt.width,Qt.height,Oe,Le,Qt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt,Ne,Qt.width,Qt.height,0,Oe,Le,Qt.data)}}}else{if(vt=N.mipmaps,Ye&&et){vt.length>0&&Ze++;const We=ft(fe[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ze,Ne,We.width,We.height)}for(let We=0;We<6;We++)if(F){Ye?ze&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,fe[We].width,fe[We].height,Oe,Le,fe[We].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ne,fe[We].width,fe[We].height,0,Oe,Le,fe[We].data);for(let Gt=0;Gt<vt.length;Gt++){const rn=vt[Gt].image[We].image;Ye?ze&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt+1,0,0,rn.width,rn.height,Oe,Le,rn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt+1,Ne,rn.width,rn.height,0,Oe,Le,rn.data)}}else{Ye?ze&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Oe,Le,fe[We]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Ne,Oe,Le,fe[We]);for(let Gt=0;Gt<vt.length;Gt++){const Qt=vt[Gt];Ye?ze&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt+1,0,0,Oe,Le,Qt.image[We]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+We,Gt+1,Ne,Oe,Le,Qt.image[We])}}}O(N)&&N.mipmapsAutoUpdate===!0&&C(o.TEXTURE_CUBE_MAP),Ge.__version=Ce.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function rt(k,N,de,Pe,Ce,Ge){const Ae=u.convert(de.format,de.colorSpace),$=u.convert(de.type),Me=R(de.internalFormat,Ae,$,de.normalized,de.colorSpace),Y=s.get(N),F=s.get(de);if(F.__renderTarget=N,!Y.__hasExternalTextures){const fe=Math.max(1,N.width>>Ge),pe=Math.max(1,N.height>>Ge);Ce===o.TEXTURE_3D||Ce===o.TEXTURE_2D_ARRAY?i.texImage3D(Ce,Ge,Me,fe,pe,N.depth,0,Ae,$,null):i.texImage2D(Ce,Ge,Me,fe,pe,0,Ae,$,null)}i.bindFramebuffer(o.FRAMEBUFFER,k),ie(N)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Pe,Ce,F.__webglTexture,0,Ht(N)):(Ce===o.TEXTURE_2D||Ce>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Pe,Ce,F.__webglTexture,Ge),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Zt(k,N,de){if(o.bindRenderbuffer(o.RENDERBUFFER,k),N.depthBuffer){const Pe=N.depthTexture,Ce=Pe&&Pe.isDepthTexture?Pe.type:null,Ge=y(N.stencilBuffer,Ce),Ae=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ie(N)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ht(N),Ge,N.width,N.height):de?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ht(N),Ge,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,Ge,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ae,o.RENDERBUFFER,k)}else{const Pe=N.textures;for(let Ce=0;Ce<Pe.length;Ce++){const Ge=Pe[Ce],Ae=u.convert(Ge.format,Ge.colorSpace),$=u.convert(Ge.type),Me=R(Ge.internalFormat,Ae,$,Ge.normalized,Ge.colorSpace);ie(N)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ht(N),Me,N.width,N.height):de?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ht(N),Me,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,Me,N.width,N.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Wt(k,N,de){const Pe=N.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,k),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Ce=s.get(N.depthTexture);Ce.__renderTarget=N;const Ge=Pe?N.depthTexture.image[0]:N.depthTexture.image;(!Ce.__webglTexture||Ge.width!==N.width||Ge.height!==N.height)&&(Ge.width=N.width,Ge.height=N.height,N.depthTexture.needsUpdate=!0),Pe?be(N.depthTexture,0):se(N.depthTexture,0);const Ae=Ce.__webglTexture,$=Ht(N),Me=Pe?o.TEXTURE_CUBE_MAP_POSITIVE_X+de:o.TEXTURE_2D,Y=N.depthTexture.format===Zs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(N.depthTexture.format===Ks)ie(N)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Y,Me,Ae,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,Y,Me,Ae,0);else if(N.depthTexture.format===Zs)ie(N)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Y,Me,Ae,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,Y,Me,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(k){const N=s.get(k),de=k.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==k.depthTexture){const Pe=k.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),Pe){const Ce=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Pe.removeEventListener("dispose",Ce)};Pe.addEventListener("dispose",Ce),N.__depthDisposeCallback=Ce}N.__boundDepthTexture=Pe}if(k.depthTexture&&!N.__autoAllocateDepthBuffer)if(de)for(let Pe=0;Pe<6;Pe++)Wt(N.__webglFramebuffer[Pe],k,Pe);else k.texture.mipmaps.length>0?Wt(N.__webglFramebuffer[0],k,0):Wt(N.__webglFramebuffer,k,0);else if(de){N.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer[Pe]),N.__webglDepthbuffer[Pe]===void 0)N.__webglDepthbuffer[Pe]=o.createRenderbuffer(),Zt(N.__webglDepthbuffer[Pe],k,!1);else{const Ce=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ge=N.__webglDepthbuffer[Pe];o.bindRenderbuffer(o.RENDERBUFFER,Ge),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ce,o.RENDERBUFFER,Ge)}}else if(k.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=o.createRenderbuffer(),Zt(N.__webglDepthbuffer,k,!1);else{const Ce=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ge=N.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ge),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ce,o.RENDERBUFFER,Ge)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ln(k,N,de){const Pe=s.get(k);N!==void 0&&rt(Pe.__webglFramebuffer,k,k.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),de!==void 0&&Rt(k)}function dn(k){const N=k.texture,de=s.get(k),Pe=s.get(N);k.addEventListener("dispose",G),H(k);const Ce=k.textures,Ge=k.isWebGLCubeRenderTarget===!0,Ae=Ce.length>1;if(Ae||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=o.createTexture()),Pe.__version=N.version,d.memory.textures++),Ge){de.__webglFramebuffer=[];for(let $=0;$<6;$++)if(N.mipmaps.length>0){de.__webglFramebuffer[$]=[];for(let Me=0;Me<N.mipmaps.length;Me++)de.__webglFramebuffer[$][Me]=o.createFramebuffer()}else de.__webglFramebuffer[$]=o.createFramebuffer()}else{if(N.mipmaps.length>0){de.__webglFramebuffer=[];for(let $=0;$<N.mipmaps.length;$++)de.__webglFramebuffer[$]=o.createFramebuffer()}else de.__webglFramebuffer=o.createFramebuffer();if(Ae)for(let $=0,Me=Ce.length;$<Me;$++){const Y=s.get(Ce[$]);Y.__webglTexture===void 0&&(Y.__webglTexture=o.createTexture(),d.memory.textures++)}if(k.samples>0&&ie(k)===!1){de.__webglMultisampledFramebuffer=o.createFramebuffer(),de.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,de.__webglMultisampledFramebuffer);for(let $=0;$<Ce.length;$++){const Me=Ce[$];de.__webglColorRenderbuffer[$]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,de.__webglColorRenderbuffer[$]);const Y=u.convert(Me.format,Me.colorSpace),F=u.convert(Me.type),fe=R(Me.internalFormat,Y,F,Me.normalized,Me.colorSpace,k.isXRRenderTarget===!0),pe=Ht(k);o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,fe,k.width,k.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$,o.RENDERBUFFER,de.__webglColorRenderbuffer[$])}o.bindRenderbuffer(o.RENDERBUFFER,null),k.depthBuffer&&(de.__webglDepthRenderbuffer=o.createRenderbuffer(),Zt(de.__webglDepthRenderbuffer,k,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ge){i.bindTexture(o.TEXTURE_CUBE_MAP,Pe.__webglTexture),Ue(o.TEXTURE_CUBE_MAP,N);for(let $=0;$<6;$++)if(N.mipmaps.length>0)for(let Me=0;Me<N.mipmaps.length;Me++)rt(de.__webglFramebuffer[$][Me],k,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me);else rt(de.__webglFramebuffer[$],k,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);O(N)?C(o.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),i.unbindTexture()}else if(Ae){for(let $=0,Me=Ce.length;$<Me;$++){const Y=Ce[$],F=s.get(Y);let fe=o.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(fe=k.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(fe,F.__webglTexture),Ue(fe,Y),rt(de.__webglFramebuffer,k,Y,o.COLOR_ATTACHMENT0+$,fe,0),O(Y)&&C(fe)}i.unbindTexture()}else{let $=o.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&($=k.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture($,Pe.__webglTexture),Ue($,N),N.mipmaps.length>0)for(let Me=0;Me<N.mipmaps.length;Me++)rt(de.__webglFramebuffer[Me],k,N,o.COLOR_ATTACHMENT0,$,Me);else rt(de.__webglFramebuffer,k,N,o.COLOR_ATTACHMENT0,$,0);O(N)?C($):N.mipmaps.length>0&&o.texParameteri($,o.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),i.unbindTexture()}k.depthBuffer&&Rt(k)}function J(k){const N=k.textures;for(let de=0,Pe=N.length;de<Pe;de++){const Ce=N[de];if(O(Ce)&&Ce.mipmapsAutoUpdate===!0){const Ge=I(k),Ae=s.get(Ce).__webglTexture;i.bindTexture(Ge,Ae),C(Ge),i.unbindTexture()}}}const wn=[];function Et(k){if(k.samples>0){if(ie(k)===!1){const N=k.textures,de=k.width,Pe=k.height;let Ce=o.COLOR_BUFFER_BIT;const Ge=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ae=s.get(k),$=N.length>1;if($)for(let Y=0;Y<N.length;Y++)i.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Y=0;Y<N.length;Y++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Ce|=o.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Ce|=o.STENCIL_BUFFER_BIT)),$){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ae.__webglColorRenderbuffer[Y]);const F=s.get(N[Y]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,de,Pe,0,0,de,Pe,Ce,o.NEAREST),p===!0&&(wn.length=0,wn.push(o.COLOR_ATTACHMENT0+Y),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&wn.push(Ge),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,wn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),$)for(let Y=0;Y<N.length;Y++){i.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.RENDERBUFFER,Ae.__webglColorRenderbuffer[Y]);const F=s.get(N[Y]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ae.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&p){const N=k.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[N])}}}function Ht(k){return Math.min(l.maxSamples,k.samples)}function ie(k){const N=s.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function _t(k){const N=d.render.frame;_.get(k)!==N&&(_.set(k,N),k.update())}function Je(k,N){const de=k.colorSpace,Pe=k.format,Ce=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||de!==_f&&de!==Ws&&(Bt.getTransfer(de)===Jt?(Pe!==Pa||Ce!==Gi)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",de)),N}function ft(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(g.width=k.naturalWidth||k.width,g.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(g.width=k.displayWidth,g.height=k.displayHeight):(g.width=k.width,g.height=k.height),g}this.allocateTextureUnit=lt,this.resetTextureUnits=ce,this.getTextureUnits=Se,this.setTextureUnits=Ie,this.setTexture2D=se,this.setTexture2DArray=Te,this.setTexture3D=De,this.setTextureCube=be,this.rebindTextures=ln,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ie,this.dispose=q}function J3(o,e){function i(s,l=Ws){let u;const d=Bt.getTransfer(l);if(s===Gi)return o.UNSIGNED_BYTE;if(s===Xm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Wm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===j1)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===X1)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===k1)return o.BYTE;if(s===V1)return o.SHORT;if(s===sc)return o.UNSIGNED_SHORT;if(s===jm)return o.INT;if(s===Ia)return o.UNSIGNED_INT;if(s===_a)return o.FLOAT;if(s===gi)return o.HALF_FLOAT;if(s===W1)return o.ALPHA;if(s===q1)return o.RGB;if(s===Pa)return o.RGBA;if(s===Ks)return o.DEPTH_COMPONENT;if(s===Zs)return o.DEPTH_STENCIL;if(s===qm)return o.RED;if(s===Ym)return o.RED_INTEGER;if(s===wr)return o.RG;if(s===Zm)return o.RG_INTEGER;if(s===Qm)return o.RGBA_INTEGER;if(s===uf||s===ff||s===df||s===hf)if(d===Jt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===uf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ff)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===df)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===uf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ff)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===df)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===tm||s===nm||s===im||s===am)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===tm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===nm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===im)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===am)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===sm||s===rm||s===om||s===lm||s===cm||s===vf||s===um)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===sm||s===rm)return d===Jt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===om)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===lm)return u.COMPRESSED_R11_EAC;if(s===cm)return u.COMPRESSED_SIGNED_R11_EAC;if(s===vf)return u.COMPRESSED_RG11_EAC;if(s===um)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===fm||s===dm||s===hm||s===pm||s===mm||s===gm||s===vm||s===xm||s===_m||s===Sm||s===ym||s===Mm||s===bm||s===Em)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===fm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===dm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===hm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===pm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===vm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===xm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_m)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Sm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ym)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===bm)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Em)return d===Jt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Tm||s===Am||s===Cm)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Tm)return d===Jt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Am)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Cm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===wm||s===Rm||s===xf||s===Nm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===wm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Rm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===xf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Nm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Vo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const $3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eR=`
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

}`;class tR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new fS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new pi({vertexShader:$3,fragmentShader:eR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new He(new ds(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nR extends Rr{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",p=1,g=null,_=null,v=null,x=null,E=null,T=null;const L=typeof XRWebGLBinding<"u",b=new tR,M={},A=i.getContextAttributes();let O=null,C=null;const I=[],R=[],y=new at;let w=null,H=null;const B=new ia;B.viewport=new vn;const V=new ia;V.viewport=new vn;const G=[B,V],ne=new dT;let z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let se=I[P];return se===void 0&&(se=new bp,I[P]=se),se.getTargetRaySpace()},this.getControllerGrip=function(P){let se=I[P];return se===void 0&&(se=new bp,I[P]=se),se.getGripSpace()},this.getHand=function(P){let se=I[P];return se===void 0&&(se=new bp,I[P]=se),se.getHandSpace()};function j(P){const se=R.indexOf(P.inputSource);if(se===-1)return;const Te=I[se];Te!==void 0&&(Te.update(P.inputSource,P.frame,g||d),Te.dispatchEvent({type:P.type,data:P.inputSource}))}function X(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",te);for(let P=0;P<I.length;P++){const se=R[P];se!==null&&(R[P]=null,I[P].disconnect(se))}z=null,q=null,b.reset();for(const P in M)delete M[P];if(e.setRenderTarget(O),E=null,x=null,v=null,l=null,C=null,lt.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),H!==null){const P=H.camera;P.fov=H.fov,P.zoom=H.zoom,P.updateProjectionMatrix(),H=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){u=P,s.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){h=P,s.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(P){g=P},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return v===null&&L&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(P){if(l=P,l!==null){if(O=e.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",X),l.addEventListener("inputsourceschange",te),A.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,De=null,be=null;A.depth&&(be=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Te=A.stencil?Zs:Ks,De=A.stencil?Vo:Ia);const Be={colorFormat:i.RGBA8,depthFormat:be,scaleFactor:u};v=this.getBinding(),x=v.createProjectionLayer(Be),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),C=new vi(x.textureWidth,x.textureHeight,{format:Pa,type:Gi,depthTexture:new jo(x.textureWidth,x.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const Te={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,Te),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),C=new vi(E.framebufferWidth,E.framebufferHeight,{format:Pa,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(h),lt.setContext(l),lt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function te(P){for(let se=0;se<P.removed.length;se++){const Te=P.removed[se],De=R.indexOf(Te);De>=0&&(R[De]=null,I[De].disconnect(Te))}for(let se=0;se<P.added.length;se++){const Te=P.added[se];let De=R.indexOf(Te);if(De===-1){for(let Be=0;Be<I.length;Be++)if(Be>=R.length){R.push(Te),De=Be;break}else if(R[Be]===null){R[Be]=Te,De=Be;break}if(De===-1)break}const be=I[De];be&&be.connect(Te)}}function Z(P,se){se===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(se.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(l===null)return;let se=P.near,Te=P.far;b.texture!==null&&(b.depthNear>0&&(se=b.depthNear),b.depthFar>0&&(Te=b.depthFar)),ne.near=V.near=B.near=se,ne.far=V.far=B.far=Te,(z!==ne.near||q!==ne.far)&&(l.updateRenderState({depthNear:ne.near,depthFar:ne.far}),z=ne.near,q=ne.far),ne.layers.mask=P.layers.mask|6,B.layers.mask=ne.layers.mask&-5,V.layers.mask=ne.layers.mask&-3;const De=P.parent,be=ne.cameras;Z(ne,De);for(let Be=0;Be<be.length;Be++)Z(be[Be],De);ne.projectionMatrix.copy(B.projectionMatrix),ne.projectionMatrixInverse.copy(B.projectionMatrixInverse),H===null&&P.isPerspectiveCamera&&(H={camera:P,fov:P.fov,zoom:P.zoom}),ce(P,ne,De)};function ce(P,se,Te){Te===null?P.matrix.copy(se.matrixWorld):(P.matrix.copy(Te.matrixWorld),P.matrix.invert(),P.matrix.multiply(se.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(se.projectionMatrix),P.projectionMatrixInverse.copy(se.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Lm*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(P){p=P,x!==null&&(x.fixedFoveation=P),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=P)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(ne)},this.getCameraTexture=function(P){return M[P]};let Se=null;function Ie(P,se){if(_=se.getViewerPose(g||d),T=se,_!==null){const Te=_.views;E!==null&&(e.setRenderTargetFramebuffer(C,E.framebuffer),e.setRenderTarget(C));let De=!1;Te.length!==ne.cameras.length&&(ne.cameras.length=0,De=!0);for(let re=0;re<Te.length;re++){const Ue=Te[re];let $e=null;if(E!==null)$e=E.getViewport(Ue);else{const Fe=v.getViewSubImage(x,Ue);$e=Fe.viewport,re===0&&(e.setRenderTargetTextures(C,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(C))}let _e=G[re];_e===void 0&&(_e=new ia,_e.layers.enable(re),_e.viewport=new vn,G[re]=_e),_e.matrix.fromArray(Ue.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ue.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set($e.x,$e.y,$e.width,$e.height),re===0&&(ne.matrix.copy(_e.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),De===!0&&ne.cameras.push(_e)}const be=l.enabledFeatures;if(be&&be.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){v=s.getBinding();const re=v.getDepthInformation(Te[0]);re&&re.isValid&&re.texture&&b.init(re,l.renderState)}if(be&&be.includes("camera-access")&&L){e.state.unbindTexture(),v=s.getBinding();for(let re=0;re<Te.length;re++){const Ue=Te[re].camera;if(Ue){let $e=M[Ue];$e||($e=new fS,M[Ue]=$e);const _e=v.getCameraImage(Ue);$e.sourceTexture=_e}}}}for(let Te=0;Te<I.length;Te++){const De=R[Te],be=I[Te];De!==null&&be!==void 0&&be.update(De,se,g||d)}Se&&Se(P,se),se.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:se}),T=null}const lt=new gS;lt.setAnimationLoop(Ie),this.setAnimationLoop=function(P){Se=P},this.dispose=function(){}}}const iR=new an,AS=new bt;AS.set(-1,0,0,0,1,0,0,0,1);function aR(o,e){function i(b,M){b.matrixAutoUpdate===!0&&b.updateMatrix(),M.value.copy(b.matrix)}function s(b,M){M.color.getRGB(b.fogColor.value,dS(o)),M.isFog?(b.fogNear.value=M.near,b.fogFar.value=M.far):M.isFogExp2&&(b.fogDensity.value=M.density)}function l(b,M,A,O,C){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?u(b,M):M.isMeshLambertMaterial?(u(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(b,M),v(b,M)):M.isMeshPhongMaterial?(u(b,M),_(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(b,M),x(b,M),M.isMeshPhysicalMaterial&&E(b,M,C)):M.isMeshMatcapMaterial?(u(b,M),T(b,M)):M.isMeshDepthMaterial?u(b,M):M.isMeshDistanceMaterial?(u(b,M),L(b,M)):M.isMeshNormalMaterial?u(b,M):M.isLineBasicMaterial?(d(b,M),M.isLineDashedMaterial&&h(b,M)):M.isPointsMaterial?p(b,M,A,O):M.isSpriteMaterial?g(b,M):M.isShadowMaterial?(b.color.value.copy(M.color),b.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(b,M){b.opacity.value=M.opacity,M.color&&b.diffuse.value.copy(M.color),M.emissive&&b.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(b.map.value=M.map,i(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.bumpMap&&(b.bumpMap.value=M.bumpMap,i(M.bumpMap,b.bumpMapTransform),b.bumpScale.value=M.bumpScale,M.side===mi&&(b.bumpScale.value*=-1)),M.normalMap&&(b.normalMap.value=M.normalMap,i(M.normalMap,b.normalMapTransform),b.normalScale.value.copy(M.normalScale),M.side===mi&&b.normalScale.value.negate()),M.displacementMap&&(b.displacementMap.value=M.displacementMap,i(M.displacementMap,b.displacementMapTransform),b.displacementScale.value=M.displacementScale,b.displacementBias.value=M.displacementBias),M.emissiveMap&&(b.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,b.emissiveMapTransform)),M.specularMap&&(b.specularMap.value=M.specularMap,i(M.specularMap,b.specularMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest);const A=e.get(M),O=A.envMap,C=A.envMapRotation;O&&(b.envMap.value=O,b.envMapRotation.value.setFromMatrix4(iR.makeRotationFromEuler(C)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(AS),b.reflectivity.value=M.reflectivity,b.ior.value=M.ior,b.refractionRatio.value=M.refractionRatio),M.lightMap&&(b.lightMap.value=M.lightMap,b.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,b.lightMapTransform)),M.aoMap&&(b.aoMap.value=M.aoMap,b.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,b.aoMapTransform))}function d(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,M.map&&(b.map.value=M.map,i(M.map,b.mapTransform))}function h(b,M){b.dashSize.value=M.dashSize,b.totalSize.value=M.dashSize+M.gapSize,b.scale.value=M.scale}function p(b,M,A,O){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.size.value=M.size*A,b.scale.value=O*.5,M.map&&(b.map.value=M.map,i(M.map,b.uvTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function g(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.rotation.value=M.rotation,M.map&&(b.map.value=M.map,i(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,i(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function _(b,M){b.specular.value.copy(M.specular),b.shininess.value=Math.max(M.shininess,1e-4)}function v(b,M){M.gradientMap&&(b.gradientMap.value=M.gradientMap)}function x(b,M){b.metalness.value=M.metalness,M.metalnessMap&&(b.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,b.metalnessMapTransform)),b.roughness.value=M.roughness,M.roughnessMap&&(b.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,b.roughnessMapTransform)),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)}function E(b,M,A){b.ior.value=M.ior,M.diffuseRoughness>0&&(b.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),M.sheen>0&&(b.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),b.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(b.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,b.sheenColorMapTransform)),M.sheenRoughnessMap&&(b.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,b.sheenRoughnessMapTransform))),M.clearcoat>0&&(b.clearcoat.value=M.clearcoat,b.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(b.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,b.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(b.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===mi&&b.clearcoatNormalScale.value.negate())),M.dispersion>0&&(b.dispersion.value=M.dispersion),M.retroreflectivity>0&&(b.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(b.iridescence.value=M.iridescence,b.iridescenceIOR.value=M.iridescenceIOR,b.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(b.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,b.iridescenceMapTransform)),M.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),M.transmission>0&&(b.transmission.value=M.transmission,b.transmissionSamplerMap.value=A.texture,b.transmissionSamplerSize.value.set(A.width,A.height),M.transmissionMap&&(b.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,b.transmissionMapTransform)),b.thickness.value=M.thickness,M.thicknessMap&&(b.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=M.attenuationDistance,b.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(b.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(b.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=M.specularIntensity,b.specularColor.value.copy(M.specularColor),M.specularColorMap&&(b.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,b.specularColorMapTransform)),M.specularIntensityMap&&(b.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,b.specularIntensityMapTransform))}function T(b,M){M.matcap&&(b.matcap.value=M.matcap)}function L(b,M){const A=e.get(M).light;b.referencePosition.value.setFromMatrixPosition(A.matrixWorld),b.nearDistance.value=A.shadow.camera.near,b.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function sR(o,e,i,s){let l={},u={};function d(A,O){const C=O.program;s.uniformBlockBinding(A,C,l[A.id])}function h(A,O){let C=l[A.id];C===void 0&&(T(A),C=p(A),l[A.id]=C,A.addEventListener("dispose",b));const I=O.program;s.updateUBOMapping(A,I);const R=e.render.frame;u[A.id]!==R&&(g(A),u[A.id]=R)}function p(A){const O=o.createBuffer(),C=A.__size,I=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,C,I),o.bindBuffer(o.UNIFORM_BUFFER,null),O}function g(A){const O=l[A.id],C=A.uniforms,I=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let R=0,y=C.length;R<y;R++){const w=C[R];if(Array.isArray(w))for(let H=0,B=w.length;H<B;H++)_(w[H],R,H,I);else _(w,R,0,I)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(A,O,C,I){if(x(A,O,C,I)===!0){const R=A.__offset,y=A.value;if(Array.isArray(y)){let w=0;for(let H=0;H<y.length;H++){const B=y[H],V=L(B,!0);v(B,A.__data,w),w+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else v(y,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,R,A.__data)}}function v(A,O,C){typeof A=="number"||typeof A=="boolean"?O[C]=A:A.isMatrix3?(O[C]=A.elements[0],O[C+1]=A.elements[1],O[C+2]=A.elements[2],O[C+3]=0,O[C+4]=A.elements[3],O[C+5]=A.elements[4],O[C+6]=A.elements[5],O[C+7]=0,O[C+8]=A.elements[6],O[C+9]=A.elements[7],O[C+10]=A.elements[8],O[C+11]=0):ArrayBuffer.isView(A)?O.set(A.subarray(0,O.length-C),C):A.toArray(O,C)}function x(A,O,C,I){const R=A.value,y=O+"_"+C;if(Array.isArray(R)){I[y]===void 0&&(I[y]=[]);const w=I[y];let H=!1;for(let B=0;B<R.length;B++)E(R[B],w,B)===!0&&(H=!0);return H}return E(R,I,y)}function E(A,O,C){if(O[C]===void 0)return typeof A=="number"||typeof A=="boolean"?O[C]=A:ArrayBuffer.isView(A)?O[C]=A.slice():O[C]=A.clone(),!0;{const I=O[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return O[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(I.equals(A)===!1)return I.copy(A),!0}}return!1}function T(A){const O=A.uniforms;let C=0;const I=16;for(let y=0,w=O.length;y<w;y++){const H=Array.isArray(O[y])?O[y]:[O[y]];for(let B=0,V=H.length;B<V;B++){const G=H[B],ne=Array.isArray(G.value)?G.value:[G.value],z=Array.isArray(O[y])||Array.isArray(G.value);let q=C;for(let X=0,te=ne.length;X<te;X++){const Z=ne[X],ce=L(Z,z),Se=C%I,Ie=Se%ce.boundary,lt=Se+Ie;C+=Ie,lt!==0&&I-lt<ce.storage&&(C+=I-lt),X===0&&(q=C),C+=ce.storage}const j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((C-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}const R=C%I;return R>0&&(C+=I-R),A.__size=C,A.__cache={},this}function L(A,O){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",A),O===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function b(A){const O=A.target;O.removeEventListener("dispose",b),o.deleteBuffer(l[O.id]),delete l[O.id],delete u[O.id]}function M(){for(const A in l)o.deleteBuffer(l[A]);l={},u={}}return{bind:d,update:h,dispose:M}}const rR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ua=null;function oR(){return Ua===null&&(Ua=new lS(rR,16,16,wr,gi),Ua.name="DFG_LUT",Ua.minFilter=wi,Ua.magFilter=wi,Ua.wrapS=hi,Ua.wrapT=hi,Ua.generateMipmaps=!1,Ua.needsUpdate=!0),Ua}class lR{constructor(e={}){const{canvas:i=TE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1,outputBufferType:E=Gi}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const L=E,b=new Set([Qm,Zm,Ym]),M=new Set([Gi,Ia,sc,Vo,Xm,Wm]),A=new Uint32Array(4),O=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let I=null,R=null;const y=[],w=[];let H=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let V=!1,G=null,ne=null,z=null,q=null;this._outputColorSpace=Ci;let j=0,X=0,te=null,Z=-1,ce=null;const Se=new vn,Ie=new vn;let lt=null;const P=new gt(0);let se=0,Te=i.width,De=i.height,be=1,Be=null,ee=null;const re=new vn(0,0,Te,De),Ue=new vn(0,0,Te,De);let $e=!1;const _e=new oc,Fe=new $m;let Ke=!1,ut=!1;const rt=new an,Zt=new oe,Wt=new vn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ln=!1;function dn(){return te===null?be:1}let J=s;function wn(U,Q){return i.getContext(U,Q)}let Et,Ht,ie,_t,Je,ft,k,N,de,Pe,Ce,Ge,Ae,$,Me,Y,F,fe,pe,Oe,Le,Ne,Ye;try{const U={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Im}`),i.addEventListener("webglcontextlost",Ze,!1),i.addEventListener("webglcontextrestored",vt,!1),i.addEventListener("webglcontextcreationerror",We,!1),J===null){const Q="webgl2";if(J=wn(Q,U),J===null)throw wn(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(U){throw i.removeEventListener("webglcontextlost",Ze,!1),i.removeEventListener("webglcontextrestored",vt,!1),i.removeEventListener("webglcontextcreationerror",We,!1),Xt("WebGLRenderer: "+U.message),U}function et(){Et=new fw(J),Et.init(),Le=new J3(J,Et),Ht=new ew(J,Et,e,Le),ie=new Q3(J,Et),Ht.reversedDepthBuffer&&x&&ie.buffers.depth.setReversed(!0),ne=J.createFramebuffer(),z=J.createFramebuffer(),q=J.createFramebuffer(),_t=new pw(J),Je=new z3,ft=new K3(J,Et,ie,Je,Ht,Le,_t),k=new uw(B),N=new gT(J),Ne=new JC(J,N),de=new dw(J,N,_t,Ne),Pe=new gw(J,de,N,Ne,_t),fe=new mw(J,Ht,ft),Me=new tw(Je),Ce=new P3(B,k,Et,Ht,Ne,Me),Ge=new aR(B,Je),Ae=new B3,$=new j3(Et),F=new KC(B,k,ie,Pe,T,p),Y=new Z3(B,Pe,Ht),Ye=new sR(J,_t,Ht,ie),pe=new $C(J,Et,_t),Oe=new hw(J,Et,_t),_t.programs=Ce.programs,B.capabilities=Ht,B.extensions=Et,B.properties=Je,B.renderLists=Ae,B.shadowMap=Y,B.state=ie,B.info=_t}L!==Gi&&(H=new xw(L,i.width,i.height,h,l,u));const ze=new nR(B,J);this.xr=ze,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const U=Et.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Et.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(U){U!==void 0&&(be=U,this.setSize(Te,De,!1))},this.getSize=function(U){return U.set(Te,De)},this.setSize=function(U,Q,ye=!0){if(ze.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=U,De=Q,i.width=Math.floor(U*be),i.height=Math.floor(Q*be),ye===!0&&(i.style.width=U+"px",i.style.height=Q+"px"),H!==null&&H.setSize(i.width,i.height),this.setViewport(0,0,U,Q)},this.getDrawingBufferSize=function(U){return U.set(Te*be,De*be).floor()},this.setDrawingBufferSize=function(U,Q,ye){Te=U,De=Q,be=ye,i.width=Math.floor(U*ye),i.height=Math.floor(Q*ye),this.setViewport(0,0,U,Q)},this.setEffects=function(U){if(L===Gi){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let Q=0;Q<U.length;Q++)if(U[Q].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(Se)},this.getViewport=function(U){return U.copy(re)},this.setViewport=function(U,Q,ye,me){U.isVector4?re.set(U.x,U.y,U.z,U.w):re.set(U,Q,ye,me),ie.viewport(Se.copy(re).multiplyScalar(dn()).round())},this.getScissor=function(U){return U.copy(Ue)},this.setScissor=function(U,Q,ye,me){U.isVector4?Ue.set(U.x,U.y,U.z,U.w):Ue.set(U,Q,ye,me),ie.scissor(Ie.copy(Ue).multiplyScalar(dn()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(U){ie.setScissorTest($e=U)},this.setOpaqueSort=function(U){Be=U},this.setTransparentSort=function(U){ee=U},this.getClearColor=function(U){return U.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(U=!0,Q=!0,ye=!0){let me=0;if(U){let ge=!1;if(te!==null){const ke=te.texture.format;ge=b.has(ke)}if(ge){const ke=te.texture.type,tt=M.has(ke),Ve=F.getClearColor(),Xe=F.getClearAlpha(),it=Ve.r,ht=Ve.g,Tt=Ve.b;tt?(A[0]=it,A[1]=ht,A[2]=Tt,A[3]=Xe,J.clearBufferuiv(J.COLOR,0,A)):(O[0]=it,O[1]=ht,O[2]=Tt,O[3]=Xe,J.clearBufferiv(J.COLOR,0,O))}else me|=J.COLOR_BUFFER_BIT}Q&&(me|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ye&&(me|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me!==0&&J.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),G=U},this.dispose=function(){i.removeEventListener("webglcontextlost",Ze,!1),i.removeEventListener("webglcontextrestored",vt,!1),i.removeEventListener("webglcontextcreationerror",We,!1),F.dispose(),Ae.dispose(),$.dispose(),ft.dispose(),Je.dispose(),k.dispose(),Pe.dispose(),de.dispose(),Ne.dispose(),Ye.dispose(),Ce.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Pn),ze.removeEventListener("sessionend",ra),ti.stop()};function Ze(U){U.preventDefault(),Mf("WebGLRenderer: Context Lost."),V=!0}function vt(){Mf("WebGLRenderer: Context Restored."),V=!1;const U=_t.autoReset,Q=Y.enabled,ye=Y.autoUpdate,me=Y.needsUpdate,ge=Y.type;et(),_t.autoReset=U,Y.enabled=Q,Y.autoUpdate=ye,Y.needsUpdate=me,Y.type=ge}function We(U){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Gt(U){const Q=U.target;Q.removeEventListener("dispose",Gt),Qt(Q)}function Qt(U){rn(U),Je.remove(U)}function rn(U){const Q=Je.get(U).programs;Q!==void 0&&(Q.forEach(function(ye){Ce.releaseProgram(ye)}),U.isShaderMaterial&&Ce.releaseShaderCache(U))}this.renderBufferDirect=function(U,Q,ye,me,ge,ke){Q===null&&(Q=Rt);const tt=ge.isMesh&&ge.matrixWorld.determinantAffine()<0,Ve=hs(U,Q,ye,me,ge);ie.setMaterial(me,tt);let Xe=ye.index,it=1;if(me.wireframe===!0){if(Xe=de.getWireframeAttribute(ye),Xe===void 0)return;it=2}const ht=ye.drawRange,Tt=ye.attributes.position;let je=ht.start*it,Dt=(ht.start+ht.count)*it;ke!==null&&(je=Math.max(je,ke.start*it),Dt=Math.min(Dt,(ke.start+ke.count)*it)),Xe!==null?(je=Math.max(je,0),Dt=Math.min(Dt,Xe.count)):Tt!=null&&(je=Math.max(je,0),Dt=Math.min(Dt,Tt.count));const Sn=Dt-je;if(Sn<0||Sn===1/0)return;Ne.setup(ge,me,Ve,ye,Xe);let $t,kt=pe;if(Xe!==null&&($t=N.get(Xe),kt=Oe,kt.setIndex($t)),ge.isMesh)me.wireframe===!0?(ie.setLineWidth(me.wireframeLinewidth*dn()),kt.setMode(J.LINES)):kt.setMode(J.TRIANGLES);else if(ge.isLine){let yn=me.linewidth;yn===void 0&&(yn=1),ie.setLineWidth(yn*dn()),ge.isLineSegments?kt.setMode(J.LINES):ge.isLineLoop?kt.setMode(J.LINE_LOOP):kt.setMode(J.LINE_STRIP)}else ge.isPoints?kt.setMode(J.POINTS):ge.isSprite&&kt.setMode(J.TRIANGLES);if(ge.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))kt.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{const yn=ge._multiDrawStarts,st=ge._multiDrawCounts,Gn=ge._multiDrawCount,Vt=Xe?N.get(Xe).bytesPerElement:1,Ha=Je.get(me).currentProgram.getUniforms();for(let mt=0;mt<Gn;mt++)Ha.setValue(J,"_gl_DrawID",mt),kt.render(yn[mt]/Vt,st[mt])}else if(ge.isInstancedMesh)kt.renderInstances(je,Sn,ge.count);else if(ye.isInstancedBufferGeometry){const yn=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,st=Math.min(ye.instanceCount,yn);kt.renderInstances(je,Sn,st)}else kt.render(je,Sn)};function Mt(U,Q,ye,me){G!==null&&U.isNodeMaterial&&G.setObject(me,U),Ke===!0&&Me.setState(U,ye,!1),U.transparent===!0&&U.side===aa&&U.forceSinglePass===!1?(U.side=mi,U.needsUpdate=!0,Si(U,Q,me),U.side=Cr,U.needsUpdate=!0,Si(U,Q,me),U.side=aa):Si(U,Q,me)}this.compile=function(U,Q,ye=null){ye===null&&(ye=U),G!==null&&G.renderStart(U,Q,ye),R=$.get(ye),R.init(Q),w.push(R),ye.traverseVisible(function(ge){ge.isLight&&ge.layers.test(Q.layers)&&(R.pushLight(ge),ge.castShadow&&R.pushShadow(ge))}),U!==ye&&U.traverseVisible(function(ge){ge.isLight&&ge.layers.test(Q.layers)&&(R.pushLight(ge),ge.castShadow&&R.pushShadow(ge))}),R.setupLights(),G!==null&&G.updateLights(R.state.lightsArray),ut=this.localClippingEnabled,Ke=Me.init(this.clippingPlanes,ut),Ke===!0&&Me.setGlobalState(this.clippingPlanes,Q),G!==null&&Y.render(R.state.shadowsArray,ye,Q);const me=new Set;return U.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;const ke=ge.material;if(ke)if(Array.isArray(ke))for(let tt=0;tt<ke.length;tt++){const Ve=ke[tt];Mt(Ve,ye,Q,ge),me.add(Ve)}else Mt(ke,ye,Q,ge),me.add(ke)}),R=w.pop(),G!==null&&G.renderEnd(),me},this.compileAsync=function(U,Q,ye=null){const me=this.compile(U,Q,ye);return new Promise(ge=>{function ke(){if(me.forEach(function(tt){const Xe=Je.get(tt).currentProgram;(Xe===void 0||Xe.isReady())&&me.delete(tt)}),me.size===0){ge(U);return}setTimeout(ke,10)}Et.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let hn=null;function cn(U){hn&&hn(U)}function Pn(){ti.stop()}function ra(){ti.start()}const ti=new gS;ti.setAnimationLoop(cn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(U){hn=U,ze.setAnimationLoop(U),U===null?ti.stop():ti.start()},ze.addEventListener("sessionstart",Pn),ze.addEventListener("sessionend",ra),this.render=function(U,Q){if(Q!==void 0&&Q.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;G!==null&&G.renderStart(U,Q);const ye=ze.enabled===!0&&ze.isPresenting===!0,me=H!==null&&(te===null||ye)&&H.begin(B,te);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(Q),Q=ze.getCamera()),U.isScene===!0&&U.onBeforeRender(B,U,Q,te),R=$.get(U,w.length),R.init(Q),R.state.textureUnits=ft.getTextureUnits(),w.push(R),rt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Fe.setFromArrayCamera(Q):_e.setFromProjectionMatrix(rt,Sa,Q.reversedDepth),ut=this.localClippingEnabled,Ke=Me.init(this.clippingPlanes,ut),I=Ae.get(U,y.length),I.init(),y.push(I),this.info.render.frame++,ze.enabled===!0&&ze.isPresenting===!0){const tt=B.xr.getDepthSensingMesh();tt!==null&&Ba(tt,Q,-1/0,B.sortObjects)}Ba(U,Q,0,B.sortObjects),I.finish(),G!==null&&G.updateLights(R.state.lightsArray),B.sortObjects===!0&&I.sort(Be,ee),ln=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,ln&&F.addToRenderList(I,U),this.info.autoReset===!0&&this.info.reset(),Ke===!0&&Me.beginShadows();const ge=R.state.shadowsArray;if(Y.render(ge,U,Q),Ke===!0&&Me.endShadows(),(me&&H.hasRenderPass())===!1){const tt=I.opaque,Ve=I.transmissive;if(R.setupLights(),Q.isArrayCamera){const Xe=Q.cameras;if(Ve.length>0)for(let it=0,ht=Xe.length;it<ht;it++){const Tt=Xe[it];oa(tt,Ve,U,Tt)}ln&&F.render(U);for(let it=0,ht=Xe.length;it<ht;it++){const Tt=Xe[it];Fa(I,U,Tt,Tt.viewport)}}else Ve.length>0&&oa(tt,Ve,U,Q),ln&&F.render(U),Fa(I,U,Q)}te!==null&&X===0&&(ft.updateMultisampleRenderTarget(te),ft.updateRenderTargetMipmap(te)),me&&H.end(B),U.isScene===!0&&U.onAfterRender(B,U,Q),Ne.resetDefaultState(),Z=-1,ce=null,w.pop(),w.length>0?(R=w[w.length-1],ft.setTextureUnits(R.state.textureUnits),Ke===!0&&Me.setGlobalState(B.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,G!==null&&G.renderEnd()};function Ba(U,Q,ye,me){if(U.visible===!1)return;if(U.layers.test(Q.layers)){if(U.isGroup)ye=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Q);else if(U.isLight)R.pushLight(U),U.castShadow&&R.pushShadow(U);else if(U.isSprite){const tt=Q.isArrayCamera?Fe:_e;if(!U.frustumCulled||U.intersectsFrustum(tt)){me&&Wt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(rt);const Ve=Pe.update(U),Xe=U.material;Xe.visible&&I.push(U,Ve,Xe,ye,Wt.z,null,Q)}}else if(U.isMesh||U.isLine||U.isPoints){const tt=Q.isArrayCamera?Fe:_e;if(!U.frustumCulled||U.intersectsFrustum(tt)){const Ve=Pe.update(U),Xe=U.material;if(me&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Wt.copy(U.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Wt.copy(Ve.boundingSphere.center)),Wt.applyMatrix4(U.matrixWorld).applyMatrix4(rt)),Array.isArray(Xe)){const it=Ve.groups;for(let ht=0,Tt=it.length;ht<Tt;ht++){const je=it[ht],Dt=Xe[je.materialIndex];Dt&&Dt.visible&&I.push(U,Ve,Dt,ye,Wt.z,je,Q)}}else Xe.visible&&I.push(U,Ve,Xe,ye,Wt.z,null,Q)}}}const ke=U.children;for(let tt=0,Ve=ke.length;tt<Ve;tt++)Ba(ke[tt],Q,ye,me)}function Fa(U,Q,ye,me){const{opaque:ge,transmissive:ke,transparent:tt}=U;R.setupLightsView(ye),Ke===!0&&Me.setGlobalState(B.clippingPlanes,ye),me&&ie.viewport(Se.copy(me)),ge.length>0&&ni(ge,Q,ye),ke.length>0&&ni(ke,Q,ye),tt.length>0&&ni(tt,Q,ye),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function oa(U,Q,ye,me){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[me.id]===void 0){const je=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[me.id]=new vi(1,1,{generateMipmaps:!0,type:je?gi:Gi,minFilter:Ys,samples:Math.max(4,Ht.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}const ke=R.state.transmissionRenderTarget[me.id],tt=me.viewport||Se;ke.setSize(tt.z*B.transmissionResolutionScale,tt.w*B.transmissionResolutionScale);const Ve=B.getRenderTarget(),Xe=B.getActiveCubeFace(),it=B.getActiveMipmapLevel();B.setRenderTarget(ke),B.getClearColor(P),se=B.getClearAlpha(),se<1&&B.setClearColor(16777215,.5),B.clear(),ln&&F.render(ye);const ht=B.toneMapping;B.toneMapping=ls;const Tt=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),R.setupLightsView(me),Ke===!0&&Me.setGlobalState(B.clippingPlanes,me),ni(U,ye,me),ft.updateMultisampleRenderTarget(ke),ft.updateRenderTargetMipmap(ke),Et.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Dt=0,Sn=Q.length;Dt<Sn;Dt++){const $t=Q[Dt],{object:kt,geometry:yn,material:st,group:Gn}=$t;if(st.side===aa&&kt.layers.test(me.layers)){const Vt=st.side;st.side=mi,st.needsUpdate=!0,Ri(kt,ye,me,yn,st,Gn),st.side=Vt,st.needsUpdate=!0,je=!0}}je===!0&&(ft.updateMultisampleRenderTarget(ke),ft.updateRenderTargetMipmap(ke))}B.setRenderTarget(Ve,Xe,it),B.setClearColor(P,se),Tt!==void 0&&(me.viewport=Tt),B.toneMapping=ht}function ni(U,Q,ye){const me=Q.isScene===!0?Q.overrideMaterial:null;for(let ge=0,ke=U.length;ge<ke;ge++){const tt=U[ge],{object:Ve,geometry:Xe,group:it}=tt;let ht=tt.material;ht.allowOverride===!0&&me!==null&&(ht=me),Ve.layers.test(ye.layers)&&Ri(Ve,Q,ye,Xe,ht,it)}}function Ri(U,Q,ye,me,ge,ke){G!==null&&ge.isNodeMaterial&&G.setObject(U,ge),U.onBeforeRender(B,Q,ye,me,ge,ke),U.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ge.onBeforeRender(B,Q,ye,me,U,ke),ge.transparent===!0&&ge.side===aa&&ge.forceSinglePass===!1?(ge.side=mi,ge.needsUpdate=!0,B.renderBufferDirect(ye,Q,me,ge,U,ke),ge.side=Cr,ge.needsUpdate=!0,B.renderBufferDirect(ye,Q,me,ge,U,ke),ge.side=aa):B.renderBufferDirect(ye,Q,me,ge,U,ke),U.onAfterRender(B,Q,ye,me,ge,ke)}function _i(U){let Q=0;for(const ye of U)ye.texture!==null&&Q++;return Q}function Si(U,Q,ye){Q.isScene!==!0&&(Q=Rt);const me=Je.get(U),ge=R.state.lights,ke=R.state.shadowsArray,tt=ge.state.version,Ve=Ce.getParameters(U,ge.state,ke,Q,ye,R.state.lightProbeGridArray),Xe=Ce.getProgramCacheKey(Ve);let it=me.programs;me.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?Q.environment:null,me.fog=Q.fog;const ht=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;me.envMap=k.get(U.envMap||me.environment,ht),me.envMapRotation=me.environment!==null&&U.envMap===null?Q.environmentRotation:U.envMapRotation,it===void 0&&(U.addEventListener("dispose",Gt),it=new Map,me.programs=it,me.programVariants=new Map);let Tt=it.get(Xe);if(Tt!==void 0){if(me.currentProgram===Tt&&me.lightsStateVersion===tt)return ca(U,Ve),Tt}else Ve.uniforms=Ce.getUniforms(U),G!==null&&U.isNodeMaterial&&G.build(U,ye,Ve),U.onBeforeCompile(Ve,B),Tt=Ce.acquireProgram(Ve,Xe),it.set(Xe,Tt),me.uniforms=Ve.uniforms;const je=me.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(je.clippingPlanes=Me.uniform),ca(U,Ve),me.needsLights=En(U),me.lightsStateVersion=tt,me.needsLights&&(je.ambientLightColor.value=ge.state.ambient,je.lightProbe.value=ge.state.probe,je.sunLights.value=ge.state.sun,je.sunLightShadows.value=ge.state.sunShadow,je.directionalLights.value=ge.state.directional,je.directionalLightShadows.value=ge.state.directionalShadow,je.spotLights.value=ge.state.spot,je.spotLightShadows.value=ge.state.spotShadow,je.rectAreaLights.value=ge.state.rectArea,je.ltc_1.value=ge.state.rectAreaLTC1,je.ltc_2.value=ge.state.rectAreaLTC2,je.pointLights.value=ge.state.point,je.pointLightShadows.value=ge.state.pointShadow,je.hemisphereLights.value=ge.state.hemi,je.sunShadowMatrix.value=ge.state.sunShadowMatrix,je.sunShadowCascade.value=ge.state.sunShadowCascade,je.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,je.spotLightMatrix.value=ge.state.spotLightMatrix,je.spotLightMap.value=ge.state.spotLightMap,je.pointShadowMatrix.value=ge.state.pointShadowMatrix),me.numLightProbeGrids=_i(R.state.lightProbeGridArray),me.currentProgram=Tt,me.uniformsList=null,Tt}function la(U,Q,ye,me,ge){const ke=Je.get(U),tt=ke.currentProgram.id+","+me+","+ge;let Ve=ke.programVariants.get(tt);return Ve===void 0?(Ve=Si(U,Q,ye),ke.programVariants.set(tt,Ve)):(ke.currentProgram=Ve,ke.uniformsList=null,ke.outputColorSpace=me,ke.toneMapping=ge),Ve}function Vi(U){if(U.uniformsList===null){const Q=U.currentProgram.getUniforms();U.uniformsList=mf.seqWithValue(Q.seq,U.uniforms)}return U.uniformsList}function ca(U,Q){const ye=Je.get(U);ye.outputColorSpace=Q.outputColorSpace,ye.batching=Q.batching,ye.batchingColor=Q.batchingColor,ye.instancing=Q.instancing,ye.instancingColor=Q.instancingColor,ye.instancingMorph=Q.instancingMorph,ye.skinning=Q.skinning,ye.morphTargets=Q.morphTargets,ye.morphNormals=Q.morphNormals,ye.morphColors=Q.morphColors,ye.morphTargetsCount=Q.morphTargetsCount,ye.numClippingPlanes=Q.numClippingPlanes,ye.numIntersection=Q.numClipIntersection,ye.vertexAlphas=Q.vertexAlphas,ye.vertexTangents=Q.vertexTangents,ye.toneMapping=Q.toneMapping}function hs(U,Q,ye,me,ge){Q.isScene!==!0&&(Q=Rt),ft.resetTextureUnits();const ke=Q.fog,tt=me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial?Q.environment:null,Ve=te===null?B.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Bt.workingColorSpace,Xe=me.isMeshStandardMaterial||me.isMeshLambertMaterial&&!me.envMap||me.isMeshPhongMaterial&&!me.envMap,it=k.get(me.envMap||tt,Xe),ht=me.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,Tt=!!ye.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),je=!!ye.morphAttributes.position,Dt=!!ye.morphAttributes.normal,Sn=!!ye.morphAttributes.color;let $t=ls;me.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&($t=B.toneMapping);const kt=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,yn=kt!==void 0?kt.length:0,st=Je.get(me),Gn=R.state.lights;if(Ke===!0&&(ut===!0||U!==ce)){const gn=U===ce&&me.id===Z;Me.setState(me,U,gn)}let Vt=!1,Ha=!1;me.version===st.__version?st.needsLights&&st.lightsStateVersion!==Gn.state.version||ge.isBatchedMesh&&st.batching===!1||!ge.isBatchedMesh&&st.batching===!0||ge.isBatchedMesh&&st.batchingColor===!0&&ge._colorsTexture===null||ge.isBatchedMesh&&st.batchingColor===!1&&ge._colorsTexture!==null||ge.isInstancedMesh&&st.instancing===!1||!ge.isInstancedMesh&&st.instancing===!0||ge.isSkinnedMesh&&st.skinning===!1||!ge.isSkinnedMesh&&st.skinning===!0||ge.isInstancedMesh&&st.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&st.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&st.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&st.instancingMorph===!1&&ge.morphTexture!==null||st.envMap!==it||me.fog===!0&&st.fog!==ke||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Me.numPlanes||st.numIntersection!==Me.numIntersection)||st.vertexAlphas!==ht||st.vertexTangents!==Tt||st.morphTargets!==je||st.morphNormals!==Dt||st.morphColors!==Sn||st.morphTargetsCount!==yn||st.numLightProbeGrids!==_i(R.state.lightProbeGridArray)?Vt=!0:(st.outputColorSpace!==Ve||st.toneMapping!==$t)&&(Ha=!0):(Vt=!0,st.__version=me.version);let mt=st.currentProgram;(Vt===!0||Ha===!0)&&(mt=Ha===!0?la(me,Q,ge,Ve,$t):Si(me,Q,ge),G&&me.isNodeMaterial&&G.onUpdateProgram(me,mt,st));let $s=!1,Ni=!1,Xi=!1;const At=mt.getUniforms(),qt=st.uniforms;if(ie.useProgram(mt.program)&&($s=!0,Ni=!0,Xi=!0),me.id!==Z&&(Z=me.id,Ni=!0),$s||ce!==U){ie.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),At.setValue(J,"projectionMatrix",U.projectionMatrix),At.setValue(J,"viewMatrix",U.matrixWorldInverse);const Tn=At.map.cameraPosition;Tn!==void 0&&Tn.setValue(J,Zt.setFromMatrixPosition(U.matrixWorld)),Ht.logarithmicDepthBuffer&&At.setValue(J,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&At.setValue(J,"isOrthographic",U.isOrthographicCamera===!0),ce!==U&&(ce=U,Ni=!0,Xi=!0)}if(st.needsLights&&(Gn.state.sunShadowMap.length>0&&At.setValue(J,"sunShadowMap",Gn.state.sunShadowMap,ft),Gn.state.directionalShadowMap.length>0&&At.setValue(J,"directionalShadowMap",Gn.state.directionalShadowMap,ft),Gn.state.spotShadowMap.length>0&&At.setValue(J,"spotShadowMap",Gn.state.spotShadowMap,ft),Gn.state.pointShadowMap.length>0&&At.setValue(J,"pointShadowMap",Gn.state.pointShadowMap,ft)),ge.isSkinnedMesh){At.setOptional(J,ge,"bindMatrix"),At.setOptional(J,ge,"bindMatrixInverse");const gn=ge.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),At.setValue(J,"boneTexture",gn.boneTexture,ft))}ge.isBatchedMesh&&(At.setOptional(J,ge,"batchingTexture"),At.setValue(J,"batchingTexture",ge._matricesTexture,ft),At.setOptional(J,ge,"batchingIdTexture"),At.setValue(J,"batchingIdTexture",ge._indirectTexture,ft),At.setOptional(J,ge,"batchingColorTexture"),ge._colorsTexture!==null&&At.setValue(J,"batchingColorTexture",ge._colorsTexture,ft));const yi=ye.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&fe.update(ge,ye,mt),(Ni||st.receiveShadow!==ge.receiveShadow)&&(st.receiveShadow=ge.receiveShadow,At.setValue(J,"receiveShadow",ge.receiveShadow)),(me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial)&&me.envMap===null&&Q.environment!==null&&(qt.envMapIntensity.value=Q.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=oR()),Ni){if(At.setValue(J,"toneMappingExposure",B.toneMappingExposure),st.needsLights&&ji(qt,Xi),ke&&me.fog===!0&&Ge.refreshFogUniforms(qt,ke),Ge.refreshMaterialUniforms(qt,me,be,De,R.state.transmissionRenderTarget[U.id]),st.needsLights&&st.numLightProbeGrids>0){const gn=C;let Tn=0;for(const Wi of R.state.lightProbeGridArray)Wi.texture!==null&&(gn.textures[Tn]=Wi.texture,gn.min[Tn]=Wi.boundingBox.min,gn.max[Tn]=Wi.boundingBox.max,gn.resolution[Tn]=Wi.resolution,Tn++);for(const Wi in gn)gn[Wi].length=Tn;qt.probesSH.value=gn.textures,qt.probesMin.value=gn.min,qt.probesMax.value=gn.max,qt.probesResolution.value=gn.resolution}mf.upload(J,Vi(st),qt,ft)}if(me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(mf.upload(J,Vi(st),qt,ft),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&At.setValue(J,"center",ge.center),At.setValue(J,"modelViewMatrix",ge.modelViewMatrix),At.setValue(J,"normalMatrix",ge.normalMatrix),At.setValue(J,"modelMatrix",ge.matrixWorld),me.uniformsGroups!==void 0){const gn=me.uniformsGroups;for(let Tn=0,Wi=gn.length;Tn<Wi;Tn++){const hc=gn[Tn];Ye.update(hc,mt),Ye.bind(hc,mt)}}return mt}function ji(U,Q){U.ambientLightColor.needsUpdate=Q,U.lightProbe.needsUpdate=Q,U.sunLights.needsUpdate=Q,U.sunLightShadows.needsUpdate=Q,U.directionalLights.needsUpdate=Q,U.directionalLightShadows.needsUpdate=Q,U.pointLights.needsUpdate=Q,U.pointLightShadows.needsUpdate=Q,U.spotLights.needsUpdate=Q,U.spotLightShadows.needsUpdate=Q,U.rectAreaLights.needsUpdate=Q,U.hemisphereLights.needsUpdate=Q}function En(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(U,Q,ye){const me=Je.get(U);me.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),Je.get(U.texture).__webglTexture=Q,Je.get(U.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:ye,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Q){const ye=Je.get(U);ye.__webglFramebuffer=Q,ye.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(U,Q=0,ye=0){te=U,j=Q,X=ye;let me=null,ge=!1,ke=!1;if(U){const Ve=Je.get(U);if(Ve.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(J.FRAMEBUFFER,Ve.__webglFramebuffer),Se.copy(U.viewport),Ie.copy(U.scissor),lt=U.scissorTest,ie.viewport(Se),ie.scissor(Ie),ie.setScissorTest(lt),Z=-1;return}else if(Ve.__webglFramebuffer===void 0)ft.setupRenderTarget(U);else if(Ve.__hasExternalTextures)ft.rebindTextures(U,Je.get(U.texture).__webglTexture,Je.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const ht=U.depthTexture;if(Ve.__boundDepthTexture!==ht){if(ht!==null&&Je.has(ht)&&(U.width!==ht.image.width||U.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(U)}}const Xe=U.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ke=!0);const it=Je.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(it[Q])?me=it[Q][ye]:me=it[Q],ge=!0):U.samples>0&&ft.useMultisampledRTT(U)===!1?me=Je.get(U).__webglMultisampledFramebuffer:Array.isArray(it)?me=it[ye]:me=it,Se.copy(U.viewport),Ie.copy(U.scissor),lt=U.scissorTest}else Se.copy(re).multiplyScalar(be).floor(),Ie.copy(Ue).multiplyScalar(be).floor(),lt=$e;if(ye!==0&&(me=ne),ie.bindFramebuffer(J.FRAMEBUFFER,me)&&ie.drawBuffers(U,me),ie.viewport(Se),ie.scissor(Ie),ie.setScissorTest(lt),ge){const Ve=Je.get(U.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ve.__webglTexture,ye)}else if(ke){const Ve=Q;for(let Xe=0;Xe<U.textures.length;Xe++){const it=Je.get(U.textures[Xe]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Xe,it.__webglTexture,ye,Ve)}}else if(U!==null&&ye!==0){const Ve=Je.get(U.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ve.__webglTexture,ye)}Z=-1};function qn(U){const Q=Je.get(U);return(Q.__readFormat!==U.format||Q.__readType!==U.type)&&(Q.__readFormat=U.format,Q.__readType=U.type,Q.__formatReadable=Ht.textureFormatReadable(U.format),Q.__typeReadable=Ht.textureTypeReadable(U.type)),Q}this.readRenderTargetPixels=function(U,Q,ye,me,ge,ke,tt,Ve=0){if(!(U&&U.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Je.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&tt!==void 0&&(Xe=Xe[tt],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){ie.bindFramebuffer(J.FRAMEBUFFER,Xe);try{const it=U.textures[Ve],ht=it.format,Tt=it.type;U.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ve);const je=qn(it);if(je.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=U.width-me&&ye>=0&&ye<=U.height-ge&&J.readPixels(Q,ye,me,ge,Le.convert(ht),Le.convert(Tt),ke)}finally{const it=te!==null?Je.get(te).__webglFramebuffer:null;ie.bindFramebuffer(J.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(U,Q,ye,me,ge,ke,tt,Ve=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Je.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&tt!==void 0&&(Xe=Xe[tt],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(Q>=0&&Q<=U.width-me&&ye>=0&&ye<=U.height-ge){ie.bindFramebuffer(J.FRAMEBUFFER,Xe);const it=U.textures[Ve],ht=it.format,Tt=it.type;U.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ve);const je=qn(it);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Dt),J.bufferData(J.PIXEL_PACK_BUFFER,ke.byteLength,J.STREAM_READ),J.readPixels(Q,ye,me,ge,Le.convert(ht),Le.convert(Tt),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);const Sn=te!==null?Je.get(te).__webglFramebuffer:null;ie.bindFramebuffer(J.FRAMEBUFFER,Sn);const $t=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await AE(J,$t,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Dt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ke),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Dt),J.deleteSync($t),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Q=null,ye=0){const me=Math.pow(2,-ye),ge=Math.floor(U.image.width*me),ke=Math.floor(U.image.height*me),tt=Q!==null?Q.x:0,Ve=Q!==null?Q.y:0;ft.setTexture2D(U,0),J.copyTexSubImage2D(J.TEXTURE_2D,ye,0,0,tt,Ve,ge,ke),ie.unbindTexture()},this.copyTextureToTexture=function(U,Q,ye=null,me=null,ge=0,ke=0){let tt,Ve,Xe,it,ht,Tt,je,Dt,Sn;const $t=U.isCompressedTexture?U.mipmaps[ke]:U.image;if(ye!==null)tt=ye.max.x-ye.min.x,Ve=ye.max.y-ye.min.y,Xe=ye.isBox3?ye.max.z-ye.min.z:1,it=ye.min.x,ht=ye.min.y,Tt=ye.isBox3?ye.min.z:0;else{const At=Math.pow(2,-ge);tt=Math.floor($t.width*At),Ve=Math.floor($t.height*At),U.isDataArrayTexture?Xe=$t.depth:U.isData3DTexture?Xe=Math.floor($t.depth*At):Xe=1,it=0,ht=0,Tt=0}me!==null?(je=me.x,Dt=me.y,Sn=me.z):(je=0,Dt=0,Sn=0);const kt=Le.convert(Q.format),yn=Le.convert(Q.type);let st;Q.isData3DTexture?(ft.setTexture3D(Q,0),st=J.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ft.setTexture2DArray(Q,0),st=J.TEXTURE_2D_ARRAY):(ft.setTexture2D(Q,0),st=J.TEXTURE_2D),ie.activeTexture(J.TEXTURE0),ie.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Q.flipY),ie.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),ie.pixelStorei(J.UNPACK_ALIGNMENT,Q.unpackAlignment);const Gn=ie.getParameter(J.UNPACK_ROW_LENGTH),Vt=ie.getParameter(J.UNPACK_IMAGE_HEIGHT),Ha=ie.getParameter(J.UNPACK_SKIP_PIXELS),mt=ie.getParameter(J.UNPACK_SKIP_ROWS),$s=ie.getParameter(J.UNPACK_SKIP_IMAGES);ie.pixelStorei(J.UNPACK_ROW_LENGTH,$t.width),ie.pixelStorei(J.UNPACK_IMAGE_HEIGHT,$t.height),ie.pixelStorei(J.UNPACK_SKIP_PIXELS,it),ie.pixelStorei(J.UNPACK_SKIP_ROWS,ht),ie.pixelStorei(J.UNPACK_SKIP_IMAGES,Tt);const Ni=U.isDataArrayTexture||U.isData3DTexture,Xi=Q.isDataArrayTexture||Q.isData3DTexture;if(U.isDepthTexture){const At=Je.get(U),qt=Je.get(Q),yi=Je.get(At.__renderTarget),gn=Je.get(qt.__renderTarget);ie.bindFramebuffer(J.READ_FRAMEBUFFER,yi.__webglFramebuffer),ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Tn=0;Tn<Xe;Tn++)Ni&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Je.get(U).__webglTexture,ge,Tt+Tn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Je.get(Q).__webglTexture,ke,Sn+Tn)),J.blitFramebuffer(it,ht,it+tt,ht+Ve,je,Dt,je+tt,Dt+Ve,J.DEPTH_BUFFER_BIT,J.NEAREST);ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ge!==0||U.isRenderTargetTexture||Je.has(U)){const At=Je.get(U),qt=Je.get(Q);ie.bindFramebuffer(J.READ_FRAMEBUFFER,z),ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,q);for(let yi=0;yi<Xe;yi++)Ni?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,At.__webglTexture,ge,Tt+yi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,At.__webglTexture,ge),Xi?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,qt.__webglTexture,ke,Sn+yi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,qt.__webglTexture,ke),ge!==0?J.blitFramebuffer(it,ht,it+tt,ht+Ve,je,Dt,je+tt,Dt+Ve,J.COLOR_BUFFER_BIT,J.NEAREST):Xi?J.copyTexSubImage3D(st,ke,je,Dt,Sn+yi,it,ht,tt,Ve):J.copyTexSubImage2D(st,ke,je,Dt,it,ht,tt,Ve);ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Xi?U.isDataTexture||U.isData3DTexture?J.texSubImage3D(st,ke,je,Dt,Sn,tt,Ve,Xe,kt,yn,$t.data):Q.isCompressedArrayTexture?J.compressedTexSubImage3D(st,ke,je,Dt,Sn,tt,Ve,Xe,kt,$t.data):J.texSubImage3D(st,ke,je,Dt,Sn,tt,Ve,Xe,kt,yn,$t):U.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ke,je,Dt,tt,Ve,kt,yn,$t.data):U.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ke,je,Dt,$t.width,$t.height,kt,$t.data):J.texSubImage2D(J.TEXTURE_2D,ke,je,Dt,tt,Ve,kt,yn,$t);ie.pixelStorei(J.UNPACK_ROW_LENGTH,Gn),ie.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Vt),ie.pixelStorei(J.UNPACK_SKIP_PIXELS,Ha),ie.pixelStorei(J.UNPACK_SKIP_ROWS,mt),ie.pixelStorei(J.UNPACK_SKIP_IMAGES,$s),ke===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&J.generateMipmap(st),ie.unbindTexture()},this.initRenderTarget=function(U){Je.get(U).__webglFramebuffer===void 0&&ft.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ft.setTextureCube(U,0):U.isData3DTexture?ft.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ft.setTexture2DArray(U,0):ft.setTexture2D(U,0),ie.unbindTexture()},this.resetState=function(){j=0,X=0,te=null,ie.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Bt._getUnpackColorSpace()}}const gf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cR=new a0(-1,1,1,-1,0,1);class uR extends xi{constructor(){super(),this.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new sn([0,2,0,0,2,0],2))}}const fR=new uR;class r0{constructor(e){this._mesh=new He(fR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class CS extends Ko{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof pi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wo.clone(e.uniforms),this.material=new pi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new r0(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class A1 extends Ko{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),u=e.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let d,h;this.inverse?(d=0,h=1):(d=1,h=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,d,4294967295),u.buffers.stencil.setClear(h),u.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class dR extends Ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hR{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new at);this._width=s.width,this._height=s.height,i=new vi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new CS(gf),this.copyPass.material.blending=Ar,this.timer=new hT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,u=this.passes.length;l<u;l++){const d=this.passes[l];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),d.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),d.needsSwap){if(s){const h=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}A1!==void 0&&(d instanceof A1?s=!0:d instanceof dR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const sf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class pR extends Ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wo.clone(sf.uniforms),this.material=new hS({name:sf.name,uniforms:this.uniforms,vertexShader:sf.vertexShader,fragmentShader:sf.fragmentShader}),this._fsQuad=new r0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===km?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mR extends Ko{constructor(e,i,s=null,l=null,u=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new gt}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let u,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(u=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),e.autoClear=l}}const gR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qo extends Ko{constructor(e,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new at(e.x,e.y):new at(256,256),this.clearColor=new gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new vi(u,d,{type:gi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const v=new vi(u,d,{type:gi,depthBuffer:!1});v.texture.name="UnrealBloomPass.h"+_,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const x=new vi(u,d,{type:gi,depthBuffer:!1});x.texture.name="UnrealBloomPass.v"+_,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),u=Math.round(u/2),d=Math.round(d/2)}const h=gR;this.highPassUniforms=Wo.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pi({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new at(1/u,1/d),u=Math.round(u/2),d=Math.round(d/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1),new oe(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wo.clone(gf.uniforms),this.blendMaterial=new pi({uniforms:this.copyUniforms,vertexShader:gf.vertexShader,fragmentShader:gf.fragmentShader,premultipliedAlpha:!0,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new gt,this._oldClearAlpha=1,this._basic=new za,this._fsQuad=new r0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,l),this.renderTargetsVertical[u].setSize(s,l),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,u){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const d=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),u&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let h=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[p].uniforms.direction.value=qo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=qo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this._fsQuad.render(e),h=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=d}_getSeparableBlurMaterial(e){const i=[],s=e/3;for(let d=0;d<e;d++)i.push(.39894*Math.exp(-.5*d*d/(s*s))/s);const l=[],u=[];for(let d=1;d<e;d+=2){const h=i[d],p=d+1<e?i[d+1]:0,g=h+p;l.push((d*h+(d+1)*p)/g),u.push(g)}return new pi({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:u}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new pi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}qo.BlurDirectionX=new at(1,0);qo.BlurDirectionY=new at(0,1);class Of extends He{constructor(e,i={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const s=this,l=i.color!==void 0?new gt(i.color):new gt(8355711),u=i.textureWidth||512,d=i.textureHeight||512,h=i.clipBias||0,p=i.shader||Of.ReflectorShader,g=i.multisample!==void 0?i.multisample:4,_=new os,v=new oe,x=new oe,E=new oe,T=new an,L=new oe(0,0,-1),b=new vn,M=new oe,A=new oe,O=new vn,C=new an,I=new vi(u,d,{samples:g,type:gi}),R=new pi({name:p.name!==void 0?p.name:"unspecified",uniforms:Wo.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});R.uniforms.tDiffuse.value=I.texture,R.uniforms.color.value=l,R.uniforms.textureMatrix.value=C,this.material=R,this.onBeforeRender=function(y,w,H){const B=this.getReflectionCamera(H);if(x.setFromMatrixPosition(s.matrixWorld),E.setFromMatrixPosition(H.matrixWorld),T.extractRotation(s.matrixWorld),v.set(0,0,1),v.applyMatrix4(T),M.subVectors(x,E),M.dot(v)>0===!0&&this.forceUpdate===!1)return;M.reflect(v).negate(),M.add(x),T.extractRotation(H.matrixWorld),L.set(0,0,-1),L.applyMatrix4(T),L.add(E),A.subVectors(x,L),A.reflect(v).negate(),A.add(x),B.position.copy(M),B.up.set(0,1,0),B.up.applyMatrix4(T),B.up.reflect(v),B.lookAt(A),B.far=H.far,B.updateMatrixWorld(),B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrix.elements[8]*=-1,B.projectionMatrix.elements[12]*=-1,C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(B.projectionMatrix),C.multiply(B.matrixWorldInverse),C.multiply(s.matrixWorld),_.setFromNormalAndCoplanarPoint(v,x),_.applyMatrix4(B.matrixWorldInverse),b.set(_.normal.x,_.normal.y,_.normal.z,_.constant);const G=B.projectionMatrix;B.isOrthographicCamera?(O.x=(Math.sign(b.x)+G.elements[8])/G.elements[0],O.y=(Math.sign(b.y)+G.elements[9])/G.elements[5],O.z=-H.far,O.w=1):(O.x=(Math.sign(b.x)+G.elements[8])/G.elements[0],O.y=(Math.sign(b.y)+G.elements[9])/G.elements[5],O.z=-1,O.w=(1+G.elements[10])/G.elements[14]),b.multiplyScalar(2/b.dot(O)),G.elements[2]=b.x,G.elements[6]=b.y,B.isOrthographicCamera?(G.elements[10]=b.z-h,G.elements[14]=b.w-1):(G.elements[10]=b.z+1-h,G.elements[14]=b.w),s.visible=!1;const ne=y.getRenderTarget(),z=y.xr.enabled,q=y.shadowMap.autoUpdate;y.xr.enabled=!1,y.shadowMap.autoUpdate=!1,y.setRenderTarget(I),y.state.buffers.depth.setMask(!0),y.autoClear===!1&&y.clear(),y.render(w,B),y.xr.enabled=z,y.shadowMap.autoUpdate=q,y.setRenderTarget(ne);const j=H.viewport;j!==void 0&&y.state.viewport(j),s.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),s.material.dispose()},this.getReflectionCamera=function(y){let w=this._reflectionCameras.get(y);return w===void 0&&(w=y.clone(),this._reflectionCameras.set(y,w)),w}}}Of.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function wS(o){const e=o.getAttribute("uv");return e&&!o.getAttribute("uv1")&&o.setAttribute("uv1",e),o}function lc(o,{bg:e="rgba(255,255,255,0.92)",border:i="#0f172a",fg:s="#0f172a",fontSize:l=26,scaleX:u=36,scaleY:d=8}={}){const h=document.createElement("canvas");h.width=512,h.height=112;const p=h.getContext("2d");p&&(p.fillStyle=e,p.strokeStyle=i,p.lineWidth=8,p.beginPath(),p.roundRect(10,10,492,92,24),p.fill(),p.stroke(),p.fillStyle=s,p.font=`800 ${l}px sans-serif`,p.textAlign="center",p.textBaseline="middle",p.fillText(o,256,56,460));const g=new e0(h);g.colorSpace=Ci,g.needsUpdate=!0;const _=new rS({map:g,transparent:!0,depthTest:!0}),v=new KE(_);return v.scale.set(u,d,1),v}function rf(o,e,i,s=13358561){const l=new fn(o,o,e,18);l.rotateZ(Math.PI/2);const u=new xt({map:i.tireMap,bumpMap:i.tireBump,bumpScale:.08,roughness:.78,metalness:.08}),d=new He(l,u);d.castShadow=!0;const h=new fn(o*.56,o*.56,e+.04,12);h.rotateZ(Math.PI/2);const p=new xt({color:s,roughness:.25,metalness:.75}),g=new He(h,p);return d.add(g),d}function vR(o,e){const i=Tr.find(A=>A.id===o)||Tr[0],s=new ki,l=[],u=[],d=new xt({color:i.primaryColor,roughness:.28,metalness:.35}),h=new xt({color:i.accentColor,roughness:.42,metalness:.25}),p=new xt({color:9741240,roughness:.24,metalness:.8}),g=new xt({color:988970,roughness:.65,metalness:.15}),_=new xt({color:8246268,roughness:.08,metalness:.45,transparent:!0,opacity:.82}),v=new xt({color:16777215,emissive:16707722,emissiveIntensity:1.8,toneMapped:!1}),x=new xt({color:15680580,emissive:16719390,emissiveIntensity:1.35,toneMapped:!1}),E=new za({color:3718648,transparent:!0,opacity:.88,toneMapped:!1}),T=new za({color:o==="buggy"?1357990:o==="bike"?959977:16436245,transparent:!0,opacity:.22,blending:fs,depthWrite:!1});if(o==="bike"){const A=new He(new dt(.46,.5,2.15),h);A.position.set(0,.78,.05),A.castShadow=!0,s.add(A);const O=new He(new dt(.62,.46,.68),p);O.position.set(0,.7,.12),s.add(O);const C=[new at(.05,-.58),new at(.36,-.3),new at(.42,.12),new at(.28,.52),new at(.06,.62)],I=new n0(C,14);I.rotateX(Math.PI/2),I.scale(1.1,.72,1);const R=new He(I,d);R.position.set(0,1.24,.34),R.castShadow=!0,s.add(R);const y=new He(new dt(.58,.18,.95),g);y.position.set(0,1.12,-.45),s.add(y);const w=new He(new dt(.42,.24,.65),d);w.position.set(0,1.22,-.95),w.rotation.x=.2,s.add(w);for(const j of[-.22,.22]){const X=new He(new fn(.06,.055,1.25,10),p);X.position.set(j,1.08,1.04),X.rotation.x=-.34,s.add(X)}const H=new He(new fn(.045,.045,1.38,10),g);H.rotation.z=Math.PI/2,H.position.set(0,1.62,.84),s.add(H);const B=new He(new dt(.32,.16,.12),new xt({color:988970,emissive:2282478,emissiveIntensity:1.4,toneMapped:!1}));B.position.set(0,1.66,.98),B.rotation.x=-.5,s.add(B);const V=new He(new dt(.46,.34,.14),_);V.position.set(0,1.56,1.22),V.rotation.x=-.55,s.add(V);const G=new He(new dt(.4,.22,.14),v);G.position.set(0,1.28,1.32),s.add(G);const ne=new He(new dt(.34,.14,.12),x);ne.position.set(0,1.2,-1.28),s.add(ne);const z=new He(new fn(.09,.11,.85,10),p);z.rotation.x=Math.PI/2-.18,z.position.set(.34,.65,-.78),s.add(z);const q=new He(new Qs(.14,.85,8),E);q.rotation.x=-Math.PI/2,q.position.set(.34,.72,-1.55),q.visible=!1,u.push(q),s.add(q);for(const[j,X,te]of[[0,.48,1.22],[0,.48,-1.04]]){const Z=rf(.48,.3,e,3718648);Z.position.set(j,X,te),l.push(Z),s.add(Z)}}else if(o==="auto"){const A=new He(new dt(2.1,.72,2.85),h);A.position.set(0,.76,-.2),A.castShadow=!0,s.add(A);const O=new He(new fn(.55,.78,1.35,14,1,!1,-Math.PI/2,Math.PI),d);O.position.set(0,1.02,1.22),O.castShadow=!0,s.add(O);const C=new He(new fn(.54,.54,.42,12,1,!1,0,Math.PI),h);C.rotation.z=Math.PI/2,C.position.set(0,.58,1.44),s.add(C);const I=new He(new dt(1.48,.85,.12),_);I.position.set(0,1.82,1.02),I.rotation.x=-.18,s.add(I);const R=new He(new dt(1.98,.95,2.35),d);R.position.set(0,1.58,-.32),R.castShadow=!0,s.add(R);const y=new He(new fn(1.02,1.02,2.48,14,1,!1,-Math.PI/2,Math.PI),new xt({color:16638023,roughness:.85}));y.rotation.x=Math.PI/2,y.rotation.z=Math.PI/2,y.scale.set(.55,1,1),y.position.set(0,2.06,-.32),y.castShadow=!0,s.add(y);const w=new He(new fn(.18,.18,.16,12),v);w.rotation.x=Math.PI/2,w.position.set(0,1.08,1.82),s.add(w);for(const B of[-.72,.72]){const V=new He(new dt(.32,.16,.12),x);V.position.set(B,.82,-1.65),s.add(V)}const H=new He(new Qs(.22,1,8),E);H.rotation.x=-Math.PI/2,H.position.set(-.45,.45,-2.05),H.visible=!1,u.push(H),s.add(H);for(const[B,V,G]of[[0,.46,1.44],[-1.02,.46,-1.2],[1.02,.46,-1.2]]){const ne=rf(.46,.34,e,16436245);ne.position.set(B,V,G),l.push(ne),s.add(ne)}}else if(o==="buggy"){const A=new He(new dt(2.35,.44,4.3),h);A.position.y=.58,A.castShadow=!0,s.add(A);const O=new He(new dt(2.22,.65,1.38),d);O.position.set(0,1.05,1.42),O.castShadow=!0,s.add(O);const C=new He(new dt(1.75,.14,.14),new xt({color:16777215,emissive:2282478,emissiveIntensity:1.9,toneMapped:!1}));C.position.set(0,1.04,2.13),s.add(C);const I=new He(new dt(1.96,.42,.85),g);I.position.set(0,1.02,.25);const R=I.clone();R.position.set(0,1.02,-1.05),s.add(I,R);for(const[B,V]of[[-1,.88],[1,.88],[-1,-1.75],[1,-1.75]]){const G=new He(new fn(.06,.06,1.5,8),p);G.position.set(B,1.8,V),s.add(G)}const y=new He(new dt(2.38,.14,3.1),new xt({map:e.solarMap,emissiveMap:e.solarEmissive,emissive:3718648,emissiveIntensity:.9,roughness:.2,metalness:.65}));y.position.set(0,2.58,-.45),y.castShadow=!0,s.add(y);const w=new He(new dt(1.95,.86,.1),_);w.position.set(0,1.82,.9),w.rotation.x=-.14,s.add(w);const H=new He(new dt(1.85,.16,.12),x);H.position.set(0,.82,-2.16),s.add(H);for(const B of[-.6,.6]){const V=new He(new Qs(.18,.9,8),E);V.rotation.x=-Math.PI/2,V.position.set(B,.52,-2.55),V.visible=!1,u.push(V),s.add(V)}for(const[B,V,G]of[[-1.16,.48,1.44],[1.16,.48,1.44],[-1.16,.48,-1.44],[1.16,.48,-1.44]]){const ne=rf(.48,.36,e,1357990);ne.position.set(B,V,G),l.push(ne),s.add(ne)}}else{const A=new He(new dt(3.38,.45,10.6),g);A.position.set(0,.65,0),s.add(A);const O=new He(new dt(3.32,2.55,10.45),d);O.position.set(0,2.1,0),O.castShadow=!0,s.add(O);const C=new He(new dt(3.38,.28,10.48),h);C.position.set(0,1.5,0),s.add(C);const I=new He(new dt(2.1,.62,.16),p);I.position.set(0,1.15,5.26),s.add(I);const R=new He(new dt(3.36,1.02,9.15),_);R.position.set(0,2.56,.15),s.add(R);const y=new He(new dt(2.92,1.24,.16),_);y.position.set(0,2.52,5.25),s.add(y);const w=new He(new dt(2.2,.38,.14),new xt({map:e.busLedMap,emissiveMap:e.busLedMap,emissive:16498468,emissiveIntensity:1.7,toneMapped:!1}));w.position.set(0,3.24,5.26),s.add(w);for(const B of[1.8,-2.1]){const V=new He(new dt(1.75,.32,2.15),p);V.position.set(0,3.52,B),V.castShadow=!0,s.add(V)}for(const B of[-1.88,1.88]){const V=new He(new dt(.4,.08,.1),g);V.position.set(B*.94,2.5,4.9);const G=new He(new dt(.14,.45,.22),g);G.position.set(B,2.4,4.95),s.add(V,G)}for(const B of[-1.22,1.22]){const V=new He(new dt(.5,.26,.16),v);V.position.set(B,1.08,5.28);const G=new He(new dt(.52,.28,.16),x);G.position.set(B,1.16,-5.26),s.add(V,G)}const H=new He(new Qs(.32,1.4,10),E);H.rotation.x=-Math.PI/2,H.position.set(-.95,.62,-5.85),H.visible=!1,u.push(H),s.add(H);for(const[B,V,G]of[[-1.58,.72,3.3],[1.58,.72,3.3],[-1.58,.72,-2.5],[1.58,.72,-2.5],[-1.58,.72,-3.95],[1.58,.72,-3.95]]){const ne=rf(.72,.46,e,16498468);ne.position.set(B,V,G),l.push(ne),s.add(ne)}}const L=o==="bike"?1.4:o==="bus"?4.2:2.8,b=o==="bike"?3.2:o==="bus"?11.2:4.6,M=new He(new ds(L,b),T);return M.rotation.x=-Math.PI/2,M.position.y=.09,s.add(M),{group:s,wheels:l,boostFlames:u,headlightMat:v,taillightMat:x,underglowMat:T}}function xR(o,e,i){const s=new ki;s.position.set(o.x,0,o.z);const l=e.getFacadeTextures(o.color,o.roofColor,o.id),u=e.getRoofTexture(o.roofColor),d=["cse","aids","acic","ece","library","eee","convention","mca"].includes(o.id),h=new xt({map:l.map,emissiveMap:l.emissiveMap,emissive:new gt(d?14742270:16708551),emissiveIntensity:.22,lightMap:e.buildingLightmap,lightMapIntensity:.72,aoMap:e.buildingAoMap,aoMapIntensity:.85,roughnessMap:l.roughnessMap,roughness:.78,metalness:.06});i.facadeMaterials.push({mat:h,baseDay:.22,nightBoost:1.15}),i.bakedLightMaterials.push(h);const p=new xt({map:u,roughness:.58,metalness:.14}),g=new xt({color:6583435,roughness:.9}),_=new xt({color:o.roofColor,roughness:.5});function v(T,L,b,M,A,O=0){const C=new ki;C.position.set(T,0,L),C.rotation.y=O;const I=new He(new dt(b+1.4,.9,M+1.4),g);I.position.y=.45,I.receiveShadow=!0,C.add(I);const R=new He(wS(new dt(b,A,M)),h);R.position.y=A/2+.45,R.castShadow=!0,R.receiveShadow=!0,C.add(R);const y=new He(new dt(b+.9,1.1,M+.9),p);y.position.y=A+.95,y.castShadow=!0,C.add(y);const w=new He(new dt(b+1.2,.65,M+1.2),_);w.position.y=A+.55,C.add(w),s.add(C)}if(o.shape==="courtyard"){const T=Math.max(9,Math.min(o.w,o.d)*.24),L=[[0,-o.d/2+T/2,o.w,T],[0,o.d/2-T/2,o.w,T],[-o.w/2+T/2,0,T,o.d-T*2],[o.w/2-T/2,0,T,o.d-T*2]];for(const[b,M,A,O]of L)v(b,M,A,O,o.h)}else if(o.shape==="star")for(let T=0;T<3;T+=1)v(0,0,o.w,13,o.h,T*Math.PI/3);else if(o.shape==="y")for(let T=0;T<3;T+=1){const L=T*Math.PI*2/3;v(Math.sin(L)*15,Math.cos(L)*15,o.w*.56,13,o.h,L)}else if(o.shape==="h"){const L=[[-o.w/2+6.5,0,13,o.d],[o.w/2-6.5,0,13,o.d],[0,0,o.w-26,13]];for(const[b,M,A,O]of L)v(b,M,A,O,o.h)}else v(0,0,o.w,o.d,o.h);if(o.id==="convention"||o.id==="stadium"){const T=new He(new fn(o.d*.44,o.d*.44,o.w*.86,16,1,!1,0,Math.PI),p);T.rotation.z=Math.PI/2,T.scale.set(.45,1,1),T.position.y=o.h+1.3,T.castShadow=!0,s.add(T)}else if(o.id==="admin"){const T=new He(new dt(14,7.5,14),_);T.position.set(0,o.h+4.8,0),s.add(T);const L=new He(new fn(2.6,2.6,.5,18),new xt({color:16777215,emissive:16707722,emissiveIntensity:1.35,toneMapped:!1}));L.rotation.x=Math.PI/2,L.position.set(0,o.h+5.2,-7.2),s.add(L)}else if(o.id==="canteen"||o.id==="amenities2"){const T=new He(new dt(o.w*.65,.6,5.5),new xt({color:16347926,emissive:15357964,emissiveIntensity:.7}));T.position.set(0,4.6,-o.d/2-2.6),s.add(T)}else if(d&&o.shape!=="courtyard"){const T=new He(new dt(o.w*.55,.4,o.d*.45),new xt({map:e.solarMap,emissiveMap:e.solarEmissive,emissive:959977,emissiveIntensity:.65,roughness:.25,metalness:.7}));T.position.set(0,o.h+1.8,0),s.add(T)}if(o.h>=15){const T=new He(new fn(.18,.25,4.5,6),new xt({color:9741240,metalness:.7}));T.position.set(o.w*.22,o.h+3.4,o.d*.15),s.add(T);const L=new xt({color:15680580,emissive:16720418,emissiveIntensity:1.5,toneMapped:!1}),b=new He(new fc(.45,8,8),L);b.position.set(o.w*.22,o.h+5.7,o.d*.15),s.add(b),i.beaconLights.push({mat:L,phase:Math.abs(o.x+o.z)%10*.6,baseColor:16720418})}const x=o.id==="canteen",E=lc(o.shortName,{bg:x?"rgba(255, 237, 213, 0.96)":"rgba(255, 255, 255, 0.92)",border:x?"#ea580c":"#334155",fg:x?"#9a3412":"#0f172a",fontSize:28,scaleX:Math.max(32,Math.min(54,o.w*.65)),scaleY:7.5});return E.position.set(0,o.h+10.5,0),s.add(E),s}function _R(o,e){const i=new ki,s=new In,l=(z,q,j=6)=>{for(const Z of zm)if(Math.abs(z-Z.x)<Z.w/2+j&&Math.abs(q-Z.z)<Z.d/2+j)return!1;for(const Z of Ho)if(Math.abs(z-Z.x)<Z.w/2+j&&Math.abs(q-Z.z)<Z.d/2+j)return!1;const X=(z-22)/56,te=(q-195)/92;return!(X*X+te*te<1)},u=[];for(let z=-290;z<=300;z+=36)u.push({x:448+z%13,z,s:1.45}),u.push({x:485-z%11,z:z+18,s:1.25});for(let z=256;z<=366;z+=24)for(let q=-56;q<=98;q+=38){const j=q+((q*13+z*7)%15-7),X=z+((q*5+z*11)%13-6);l(j,X,5)&&u.push({x:j,z:X,s:1.15+Math.abs(j+X)%5*.1})}const d=new fn(.32,.65,11,8),h=new Qs(1.1,5.4,4),p=new xt({map:o.barkMap,roughness:.92}),g=new xt({map:o.leafMap,roughness:.72,side:aa}),_=new rs(d,p,u.length);_.castShadow=!0;const v=new rs(h,g,u.length*6);v.castShadow=!0;let x=0;u.forEach((z,q)=>{s.position.set(z.x,5.5*z.s,z.z),s.rotation.set(0,0,(z.x%5-2)*.03),s.scale.set(z.s,z.s,z.s),s.updateMatrix(),_.setMatrixAt(q,s.matrix);const j=11*z.s*.96+.3;for(let X=0;X<6;X+=1){const te=X*Math.PI*2/6+z.x%3*.2;s.position.set(z.x+Math.sin(te)*2.2*z.s,j,z.z+Math.cos(te)*2.2*z.s),s.rotation.set(1.15,te,0),s.scale.set(1.2*z.s,z.s,.25*z.s),s.updateMatrix(),v.setMatrixAt(x++,s.matrix)}}),_.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,i.add(_,v);const E=[];for(let z=-400;z<=380;z+=58)E.push({x:z,z:-366,s:1.3}),E.push({x:z+22,z:372,s:1.3});for(let z=-300;z<=320;z+=75)E.push({x:-468,z,s:1.2}),E.push({x:100,z:z-20,s:1.05});for(let z=112;z<=368;z+=17)for(let q=-96;q<=146;q+=18){const j=q+((q*17+z*23)%13-6),X=z+((q*19+z*13)%13-6);if(l(j,X,5.5)){const te=.9+Math.abs(j*3+X*7)%8*.1;E.push({x:j,z:X,s:te})}}const T=new fn(.55,.95,5.8,8),L=new Nf(3.2,1),b=new rs(T,p,E.length);b.castShadow=!0;const M=new rs(L,g,E.length*3);M.castShadow=!0;let A=0;E.forEach((z,q)=>{s.position.set(z.x,2.9*z.s,z.z),s.rotation.set(0,q*1.1%Math.PI,0),s.scale.set(z.s,z.s,z.s),s.updateMatrix(),b.setMatrixAt(q,s.matrix);const j=[[0,7.6,0,1.12],[-1.8,6.2,1.1,.8],[2,6.4,-1,.84]];for(const[X,te,Z,ce]of j)s.position.set(z.x+X*z.s,te*z.s,z.z+Z*z.s),s.rotation.set(0,(q+ce)%Math.PI,0),s.scale.setScalar(z.s*ce),s.updateMatrix(),M.setMatrixAt(A++,s.matrix)}),b.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,i.add(b,M);const O=[];for(let z=-370;z<=370;z+=95)O.push({x:z,z:-231,rotY:0});for(const z of[-150,-10,145])O.push({x:-90,z,rotY:Math.PI/2}),O.push({x:106,z,rotY:-Math.PI/2}),O.push({x:-414,z,rotY:-Math.PI/2});const C=new xt({color:4674921,metalness:.72,roughness:.35}),I=new xt({color:16777215,emissive:16639626,emissiveIntensity:.9,toneMapped:!1}),R=new za({color:16707722,transparent:!0,opacity:.08,blending:fs,depthWrite:!1});e.streetLampBulbs.push(I),e.streetLampPools.push(R);const y=new rs(new fn(.18,.3,10.5,8),C,O.length);y.castShadow=!0;const w=new rs(new dt(.18,.18,3.2),C,O.length),H=new rs(new dt(.65,.25,1.15),I,O.length),B=new rs(new t0(7.5,16),R,O.length);O.forEach((z,q)=>{const j=Math.sin(z.rotY),X=Math.cos(z.rotY);s.position.set(z.x,5.25,z.z),s.rotation.set(0,z.rotY,0),s.scale.set(1,1,1),s.updateMatrix(),y.setMatrixAt(q,s.matrix),s.position.set(z.x+j*1.4,10.3,z.z+X*1.4),s.rotation.set(0,z.rotY,0),s.updateMatrix(),w.setMatrixAt(q,s.matrix),s.position.set(z.x+j*2.8,10.18,z.z+X*2.8),s.rotation.set(0,z.rotY,0),s.updateMatrix(),H.setMatrixAt(q,s.matrix),s.position.set(z.x+j*2.8,.19,z.z+X*2.8),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),B.setMatrixAt(q,s.matrix)}),y.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,H.instanceMatrix.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0,i.add(y,w,H,B);const V=[];for(let z=-400;z<=400;z+=22)V.push([z,-212.5]),V.push([z,-227.5]);for(let z=-200;z<=275;z+=25)V.push([-84,z]),V.push([124,z]);const G=new xt({color:16707722,emissive:16096779,emissiveIntensity:1.25,toneMapped:!1});e.roadStudMaterials.push(G);const ne=new rs(new dt(.45,.14,.45),G,V.length);return V.forEach(([z,q],j)=>{s.position.set(z,.18,q),s.rotation.set(0,0,0),s.scale.set(1,1,1),s.updateMatrix(),ne.setMatrixAt(j,s.matrix)}),ne.instanceMatrix.needsUpdate=!0,i.add(ne),i}function SR(o,e,i){const s=new ki;s.position.set(o.x,0,o.z);const u={jigarthanda:{color:1357990,bg:"#ccfbf1",border:"#0f766e",fg:"#134e4a"},chickenpuffs:{color:16347926,bg:"#ffedd5",border:"#c2410c",fg:"#7c2d12"},munch:{color:14251782,bg:"#fef3c7",border:"#b45309",fg:"#78350f"},dairymilk:{color:9133302,bg:"#ede9fe",border:"#6d28d9",fg:"#4c1d95"}}[o.kind],d=new xt({color:3359061,metalness:.6,roughness:.4});for(const E of[-2.4,2.4]){const T=new He(new fn(.24,.3,7.6,8),d);T.position.set(E,3.8,0),T.castShadow=!0,s.add(T)}const h=new He(new dt(6.8,2.2,.42),new xt({color:u.color,roughness:.45,metalness:.15}));h.position.set(0,6.4,0),h.castShadow=!0,s.add(h);const p=new He(new dt(6.2,1.6,.46),new xt({color:16317180,roughness:.6}));p.position.set(0,6.4,0),s.add(p);for(const[E,T]of[-2.2,2.2].entries()){const L=new xt({color:u.color,emissive:u.color,emissiveIntensity:.8}),b=new He(new fc(.4,10,10),L);b.position.set(T,7.72,0),s.add(b),i.beaconLights.push({mat:L,phase:E*Math.PI+Math.abs(o.x)*.1,baseColor:u.color})}const g=lc(`${o.emoji} ${o.label}`,{bg:u.bg,border:u.border,fg:u.fg,fontSize:28,scaleX:22,scaleY:5.2});g.position.set(0,10.4,0),s.add(g);const _=new He(new ds(11.5,11.5),new za({map:e.energyDiscMap,color:u.color,transparent:!0,opacity:.42,blending:fs,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.2,s.add(_);const v=new ki;v.position.set(0,3.2,0);const x=new He(new Df(.9,0),new xt({color:u.color,roughness:.35,metalness:.2}));return v.add(x),s.add(v),{group:s,spinMesh:v}}function yR(o,e){const i=new ki;i.position.set(o.x,0,o.z);const s=o.id==="cat3",l=s?16096779:9133302,u=new He(new fn(4.2,4.9,.9,6),new xt({color:1976635,roughness:.4,metalness:.5}));u.position.y=.45,i.add(u);const d=new ki;d.position.y=4.2;const h=new He(new Df(2.2,0),new xt({color:l,emissive:l,emissiveIntensity:1.4,roughness:.15,metalness:.3,toneMapped:!1})),p=new He(new Nf(3.2,0),new za({color:l,wireframe:!0,transparent:!0,opacity:.7,toneMapped:!1}));d.add(h,p),i.add(d);const g=new He(new ds(14,14),new za({map:e.energyDiscMap,color:l,transparent:!0,opacity:.8,blending:fs,depthWrite:!1,toneMapped:!1}));g.rotation.x=-Math.PI/2,g.position.y=.22,i.add(g);const _=new He(new fn(.9,1.5,58,12,1,!0),new za({color:l,transparent:!0,opacity:.22,blending:fs,side:aa,depthWrite:!1}));_.position.y=29,i.add(_);const v=lc(s?"🌟 CAT 3 BONUS":`📝 ${o.title}`,{bg:s?"#fef3c7":"#f3e8ff",border:s?"#d97706":"#7c3aed",fg:s?"#92400e":"#4c1d95",fontSize:30,scaleX:26,scaleY:6.2});return v.position.set(0,11.8,0),i.add(v),{group:i,spinCore:d}}function Wn(o,e,i=1337){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(i,1442695041);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967295}function _n(o,e){const i=document.createElement("canvas");i.width=o,i.height=e;const s=i.getContext("2d");return[i,s]}function bn(o,{repeatX:e=1,repeatY:i=1,srgb:s=!0}={}){const l=new e0(o);return l.wrapS=ac,l.wrapT=ac,l.repeat.set(e,i),l.anisotropy=8,s&&(l.colorSpace=Ci),l.needsUpdate=!0,l}function kp(o){return[o>>16&255,o>>8&255,o&255]}function Po(o,e,i,s=1){return`rgba(${Math.max(0,Math.min(255,Math.round(o)))}, ${Math.max(0,Math.min(255,Math.round(e)))}, ${Math.max(0,Math.min(255,Math.round(i)))}, ${s})`}function MR(){const o=[],e=Y=>(o.push(Y),Y),[i,s]=_n(256,256),[l,u]=_n(256,256),d=s.createImageData(256,256),h=u.createImageData(256,256);for(let Y=0;Y<256;Y+=1)for(let F=0;F<256;F+=1){const fe=(Y*256+F)*4,pe=Wn(F,Y,11),Oe=Wn(F>>2,Y>>2,29),Le=F<14||F>241?-14:0,Ne=Math.abs(F-76)<16||Math.abs(F-180)<16?-7:0,Ye=48+pe*20+Oe*10+Le+Ne;d.data[fe]=Ye,d.data[fe+1]=Ye+4,d.data[fe+2]=Ye+12,d.data[fe+3]=255;const et=Math.max(120,Math.min(250,210+(pe-.5)*45+(Ne<0?-35:0)));h.data[fe]=et,h.data[fe+1]=et,h.data[fe+2]=et,h.data[fe+3]=255}s.putImageData(d,0,0),s.fillStyle="rgba(203, 213, 225, 0.55)",s.fillRect(0,0,6,256),s.fillRect(250,0,6,256),s.fillStyle="rgba(250, 204, 21, 0.9)",s.fillRect(125,18,6,86),s.fillRect(125,146,6,86),u.putImageData(h,0,0);const p=e(bn(i,{repeatX:1,repeatY:16})),g=e(bn(l,{repeatX:1,repeatY:16,srgb:!1})),[_,v]=_n(512,512),[x,E]=_n(512,512);v.fillStyle="#dde5dc",v.fillRect(0,0,512,512);for(let Y=0;Y<512;Y+=8)for(let F=0;F<512;F+=8){const fe=Wn(F,Y,71);Wn(F>>5,Y>>5,99)>.58?v.fillStyle=Po(182+fe*24,214+fe*24,174+fe*20):v.fillStyle=Po(214+fe*18,220+fe*16,216+fe*16),v.fillRect(F,Y,8,8)}v.strokeStyle="rgba(148, 163, 184, 0.16)",v.lineWidth=1;for(let Y=0;Y<512;Y+=32)v.beginPath(),v.moveTo(Y,0),v.lineTo(Y,512),v.stroke(),v.beginPath(),v.moveTo(0,Y),v.lineTo(512,Y),v.stroke();E.fillStyle="#dcdcdc",E.fillRect(0,0,512,512);const T=e(bn(_,{repeatX:28,repeatY:22})),L=e(bn(x,{repeatX:28,repeatY:22,srgb:!1})),[b,M]=_n(256,256);for(let Y=0;Y<256;Y+=32)M.fillStyle=Y/32%2===0?"#4ade80":"#22c55e",M.fillRect(0,Y,256,32);for(let Y=0;Y<2400;Y+=1){const F=Math.floor(Wn(Y,3,211)*256),fe=Math.floor(Wn(Y,7,223)*256);M.fillStyle=Wn(F,fe,5)>.5?"rgba(255,255,255,0.08)":"rgba(20,83,45,0.12)",M.fillRect(F,fe,2,3)}M.strokeStyle="rgba(255, 255, 255, 0.78)",M.lineWidth=4,M.strokeRect(18,18,220,220),M.beginPath(),M.moveTo(18,128),M.lineTo(238,128),M.stroke(),M.beginPath(),M.arc(128,128,26,0,Math.PI*2),M.stroke();const A=e(bn(b,{repeatX:1,repeatY:1})),[O,C]=_n(256,256);C.fillStyle="#ea580c",C.fillRect(0,0,256,256);for(let Y=0;Y<256;Y+=2)for(let F=0;F<256;F+=2){const fe=Wn(F,Y,307);C.fillStyle=fe>.6?"rgba(251,146,60,0.35)":"rgba(154,52,18,0.22)",C.fillRect(F,Y,2,2)}C.strokeStyle="rgba(255,255,255,0.85)",C.lineWidth=2;for(let Y=92;Y<=124;Y+=8)C.beginPath(),C.arc(128,128,Y,0,Math.PI*2),C.stroke();const I=e(bn(O,{repeatX:1,repeatY:1})),[R,y]=_n(256,256);y.fillStyle="#65a30d",y.fillRect(0,0,256,256);for(let Y=0;Y<3200;Y+=1){const F=Math.floor(Wn(Y,11,401)*256),fe=Math.floor(Wn(Y,19,409)*256);y.fillStyle=Wn(F,fe,17)>.5?"#84cc16":"#4d7c0f",y.fillRect(F,fe,4,4)}const w=e(bn(R,{repeatX:4,repeatY:16})),[H,B]=_n(128,128),[V,G]=_n(128,128);B.fillStyle="#18181b",B.fillRect(0,0,128,128),G.fillStyle="#505050",G.fillRect(0,0,128,128),B.strokeStyle="#09090b",B.lineWidth=5,G.strokeStyle="#ffffff",G.lineWidth=5;for(let Y=0;Y<128;Y+=16)B.beginPath(),B.moveTo(10,Y),B.lineTo(64,Y+8),B.lineTo(118,Y),B.stroke(),G.beginPath(),G.moveTo(10,Y),G.lineTo(64,Y+8),G.lineTo(118,Y),G.stroke();const ne=e(bn(H,{repeatX:1,repeatY:4})),z=e(bn(V,{repeatX:1,repeatY:4,srgb:!1})),[q,j]=_n(128,128),[X,te]=_n(128,128);j.fillStyle="#0f172a",j.fillRect(0,0,128,128),te.fillStyle="#000000",te.fillRect(0,0,128,128);for(let Y=4;Y<124;Y+=24)for(let F=4;F<124;F+=24)j.fillStyle="#1e3a8a",j.fillRect(F,Y,20,20),j.strokeStyle="#38bdf8",j.lineWidth=1,j.strokeRect(F,Y,20,20),te.strokeStyle="#0ea5e9",te.lineWidth=1.5,te.strokeRect(F,Y,20,20);const Z=e(bn(q,{repeatX:1,repeatY:1})),ce=e(bn(X,{repeatX:1,repeatY:1})),[Se,Ie]=_n(256,128),[lt,P]=_n(256,128);Ie.fillStyle="#facc15",Ie.fillRect(0,0,256,128),P.fillStyle="#78350f",P.fillRect(0,0,256,128),Ie.fillStyle="#111827",P.fillStyle="#000000";for(let Y=-128;Y<384;Y+=36)Ie.beginPath(),Ie.moveTo(Y,0),Ie.lineTo(Y+18,0),Ie.lineTo(Y+82,128),Ie.lineTo(Y+64,128),Ie.closePath(),Ie.fill(),P.beginPath(),P.moveTo(Y,0),P.lineTo(Y+18,0),P.lineTo(Y+82,128),P.lineTo(Y+64,128),P.closePath(),P.fill();Ie.strokeStyle="#dc2626",Ie.lineWidth=10,Ie.strokeRect(5,5,246,118),P.strokeStyle="#ef4444",P.lineWidth=8,P.strokeRect(4,4,248,120);const se=e(bn(Se)),Te=e(bn(lt)),[De,be]=_n(128,128);be.fillStyle="#78350f",be.fillRect(0,0,128,128);for(let Y=0;Y<128;Y+=6){const F=Wn(Y,1,503);be.fillStyle=F>.5?"#5c280a":"#92400e",be.fillRect(Y,0,4,128)}for(let Y=0;Y<128;Y+=16)be.fillStyle="rgba(0,0,0,0.2)",be.fillRect(0,Y,128,2);const Be=e(bn(De,{repeatX:1,repeatY:3})),[ee,re]=_n(128,128);re.fillStyle="#16a34a",re.fillRect(0,0,128,128);for(let Y=0;Y<650;Y+=1){const F=Wn(Y,2,613)*128,fe=Wn(Y,9,617)*128,pe=4+Wn(Y,15,619)*7;re.fillStyle=Wn(Y,21,631)>.5?"#22c55e":"#15803d",re.beginPath(),re.arc(F,fe,pe,0,Math.PI*2),re.fill()}const Ue=e(bn(ee,{repeatX:2,repeatY:2})),[$e,_e]=_n(256,64);_e.fillStyle="#09090b",_e.fillRect(0,0,256,64),_e.fillStyle="#fbbf24",_e.font="900 26px monospace",_e.textAlign="center",_e.textBaseline="middle",_e.fillText("MEPCO EXPRESS",128,34);const Fe=e(bn($e)),[Ke,ut]=_n(256,256);ut.clearRect(0,0,256,256);const rt=ut.createRadialGradient(128,128,36,128,128,126);rt.addColorStop(0,"rgba(255,255,255,0)"),rt.addColorStop(.55,"rgba(255,255,255,0.2)"),rt.addColorStop(.82,"rgba(255,255,255,0.95)"),rt.addColorStop(.95,"rgba(255,255,255,0.45)"),rt.addColorStop(1,"rgba(255,255,255,0)"),ut.fillStyle=rt,ut.beginPath(),ut.arc(128,128,124,0,Math.PI*2),ut.fill();const Zt=e(bn(Ke)),[Wt,Rt]=_n(128,128),ln=Rt.createLinearGradient(0,0,0,128);ln.addColorStop(0,"#969696"),ln.addColorStop(.12,"#ffffff"),ln.addColorStop(.84,"#f2f2f2"),ln.addColorStop(1,"#787878"),Rt.fillStyle=ln,Rt.fillRect(0,0,128,128);const dn=Rt.createLinearGradient(0,0,128,0);dn.addColorStop(0,"rgba(130,130,130,0.45)"),dn.addColorStop(.08,"rgba(255,255,255,0)"),dn.addColorStop(.92,"rgba(255,255,255,0)"),dn.addColorStop(1,"rgba(130,130,130,0.45)"),Rt.fillStyle=dn,Rt.fillRect(0,0,128,128);const J=e(new e0(Wt));J.wrapS=hi,J.wrapT=hi,J.needsUpdate=!0;const[wn,Et]=_n(128,128),Ht=Et.createLinearGradient(0,0,0,128);Ht.addColorStop(0,"#fff7ed"),Ht.addColorStop(.55,"#e2e8f0"),Ht.addColorStop(1,"#94a3b8"),Et.fillStyle=Ht,Et.fillRect(0,0,128,128);const ie=e(bn(wn));ie.wrapS=hi,ie.wrapT=hi;const[_t,Je]=_n(1024,1024);Je.fillStyle="#d4dde8",Je.fillRect(0,0,1024,1024);const ft=Y=>(Y+630)/1260*1024,k=Y=>(Y+490)/980*1024,N=Y=>Y/1260*1024,de=Y=>Y/980*1024;for(const Y of Ho){const F=ft(Y.x),fe=k(Y.z),pe=N(Y.w),Oe=de(Y.d),Le=-N(Y.h*.85),Ne=-de(Y.h*.62);Je.fillStyle="rgba(72, 86, 108, 0.36)",Je.filter="blur(5px)",Je.fillRect(F-pe/2+Le,fe-Oe/2+Ne,pe+4,Oe+4),Je.filter="blur(2px)",Je.fillStyle="rgba(55, 65, 81, 0.45)",Je.fillRect(F-pe/2-2,fe-Oe/2-2,pe+4,Oe+4)}Je.filter="none";const Pe=(Y,F,fe,pe)=>{const Oe=ft(Y),Le=k(F),Ne=N(fe),Ye=Je.createRadialGradient(Oe,Le,0,Oe,Le,Ne);Ye.addColorStop(0,pe),Ye.addColorStop(1,"rgba(0,0,0,0)"),Je.fillStyle=Ye,Je.beginPath(),Je.arc(Oe,Le,Ne,0,Math.PI*2),Je.fill()};for(let Y=-370;Y<=370;Y+=95)Pe(Y,-220,26,"rgba(254, 240, 138, 0.34)");for(const Y of[-150,-10,145])Pe(-78,Y,22,"rgba(254, 240, 138, 0.28)"),Pe(118,Y,22,"rgba(254, 240, 138, 0.28)");Pe(-124,-56,36,"rgba(251, 146, 60, 0.38)"),Pe(22,195,95,"rgba(224, 242, 254, 0.34)");const Ce=e(bn(_t));Ce.wrapS=hi,Ce.wrapT=hi;const Ge=new Map,Ae=new Map;function $(Y,F,fe){const pe=["cse","aids","acic","ece","library","eee","convention","mca"].includes(fe),Oe=["narmada","brahmaputra","kavery","krishna","godavari","yamuna","ganga","sindhu","mahanathi","thamirabharani","canteen","amenities2"].includes(fe),Le=pe?"tech":Oe?"warm":"acad",Ne=`${Y}_${F}_${Le}`,Ye=Ge.get(Ne);if(Ye)return Ye;const[et,ze,Ze]=kp(Y),[vt,We,Gt]=kp(F),[Qt,rn]=_n(256,256),[Mt,hn]=_n(256,256),[cn,Pn]=_n(256,256);rn.fillStyle=Po(et,ze,Ze),rn.fillRect(0,0,256,256),Pn.fillStyle="#d4d4d4",Pn.fillRect(0,0,256,256),hn.fillStyle="#000000",hn.fillRect(0,0,256,256);for(let ni=0;ni<256;ni+=8)for(let Ri=0;Ri<256;Ri+=8){const _i=(Wn(Ri,ni,Y&255)-.5)*14;rn.fillStyle=Po(et+_i,ze+_i,Ze+_i),rn.fillRect(Ri,ni,8,8)}const ra=3,ti=6,Ba=256/ra,Fa=256/ti;for(let ni=0;ni<ra;ni+=1){const Ri=ni*Ba;rn.fillStyle=Po(vt*.4+et*.6,We*.4+ze*.6,Gt*.4+Ze*.6),rn.fillRect(0,Ri,256,8);for(let _i=0;_i<ti;_i+=1){const Si=_i*Fa+7,la=Ri+16,Vi=Fa-14,ca=Ba-30;rn.fillStyle="#1e293b",rn.fillRect(Si-2,la-2,Vi+4,ca+4);const hs=Wn(_i+ni*7,Y&4095,Le==="tech"?91:47);if(hs>.34){const En=Le==="tech"?hs>.72?"#7dd3fc":"#e0f2fe":Le==="warm"?hs>.7?"#fde047":"#fed7aa":"#fef08a";rn.fillStyle=En,rn.fillRect(Si,la,Vi,ca),hn.fillStyle=En,hn.fillRect(Si+1,la+1,Vi-2,ca-2)}else rn.fillStyle="#334155",rn.fillRect(Si,la,Vi,ca);Pn.fillStyle="#242424",Pn.fillRect(Si,la,Vi,ca)}}const oa={map:e(bn(Qt,{repeatX:2,repeatY:1})),emissiveMap:e(bn(Mt,{repeatX:2,repeatY:1})),roughnessMap:e(bn(cn,{repeatX:2,repeatY:1,srgb:!1}))};return Ge.set(Ne,oa),oa}function Me(Y){const F=Ae.get(Y);if(F)return F;const[fe,pe,Oe]=kp(Y),[Le,Ne]=_n(128,128);Ne.fillStyle=Po(fe,pe,Oe),Ne.fillRect(0,0,128,128),Ne.strokeStyle="rgba(255,255,255,0.18)",Ne.lineWidth=2;for(let et=0;et<128;et+=16)Ne.beginPath(),Ne.moveTo(et,0),Ne.lineTo(et,128),Ne.stroke(),Ne.beginPath(),Ne.moveTo(0,et),Ne.lineTo(128,et),Ne.stroke();const Ye=e(bn(Le,{repeatX:3,repeatY:3}));return Ae.set(Y,Ye),Ye}return{asphaltMap:p,asphaltRoughness:g,groundMap:T,groundRoughness:L,pitchMap:A,trackMap:I,groveMap:w,tireMap:ne,tireBump:z,solarMap:Z,solarEmissive:ce,hazardMap:se,hazardEmissive:Te,barkMap:Be,leafMap:Ue,busLedMap:Fe,energyDiscMap:Zt,buildingAoMap:J,buildingLightmap:ie,campusGroundLightmap:Ce,getFacadeTextures:$,getRoofTexture:Me,dispose(){for(const Y of o)Y.dispose();Ge.clear(),Ae.clear()}}}const bR={name:"CinematicGradeAndMotionShader",uniforms:{tDiffuse:{value:null},uBlurStrength:{value:0},uChromatic:{value:.0012},uContrast:{value:1.08},uSaturation:{value:1.14},uShadowTint:{value:new gt(988970)},uHighlightTint:{value:new gt(16775149)},uVignette:{value:.24}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uBlurStrength;
    uniform float uChromatic;
    uniform float uContrast;
    uniform float uSaturation;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    uniform float uVignette;
    varying vec2 vUv;

    void main() {
      vec2 toCenter = vec2(0.5) - vUv;
      float radialDist = length(toCenter);

      // 1. Speed-Reactive Radial Motion Blur + Subtle Chromatic Edge Split
      vec3 accum = vec3(0.0);
      float edgeMask = smoothstep(0.14, 0.72, radialDist);
      vec2 stepVec = toCenter * uBlurStrength * edgeMask * 0.12;
      float ca = uChromatic * edgeMask;

      for (int i = 0; i < 8; i++) {
        float fi = float(i) / 7.0;
        vec2 sampleUv = clamp(vUv + stepVec * fi, 0.002, 0.998);
        float r = texture2D(tDiffuse, clamp(sampleUv + toCenter * ca, 0.002, 0.998)).r;
        float g = texture2D(tDiffuse, sampleUv).g;
        float b = texture2D(tDiffuse, clamp(sampleUv - toCenter * ca, 0.002, 0.998)).b;
        accum += vec3(r, g, b);
      }
      vec3 col = accum / 8.0;

      // 2. Cinematic Color Grading: Vibrance/Saturation + S-Curve Contrast + Split Tone
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, uSaturation);
      col = (col - 0.5) * uContrast + 0.5;
      col = clamp(col, 0.0, 1.0);

      // Split-tone shadows vs highlights cleanly without crushing detail
      vec3 shadowGrade = mix(col, col * (uShadowTint * 1.6 + 0.45), (1.0 - smoothstep(0.0, 0.45, luma)) * 0.25);
      vec3 graded = mix(shadowGrade, shadowGrade * uHighlightTint, smoothstep(0.48, 1.0, luma) * 0.22);

      // 3. Soft Lens Vignette
      float vig = 1.0 - smoothstep(0.42, 0.98, radialDist) * uVignette;
      gl_FragColor = vec4(clamp(graded * vig, 0.0, 1.0), 1.0);
    }
  `},ER={name:"WetRoadReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uReflectivity:{value:.28},uFogColor:{value:new gt(16628340)},uFogDensity:{value:.00145}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying float vViewDist;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vViewDist = length(mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uReflectivity;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    varying vec4 vUv;
    varying float vViewDist;
    void main() {
      vec4 base = texture2DProj(tDiffuse, vUv);
      float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
      vec3 refl = mix(base.rgb * color, uFogColor, clamp(fogFactor, 0.0, 1.0));
      float alpha = uReflectivity * (1.0 - clamp(fogFactor * 0.85, 0.0, 0.85));
      gl_FragColor = vec4(refl, alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `};function C1(o,e){if(e==="night"){o.skyUniforms.topColor.value.setHex(329750),o.skyUniforms.horizonColor.value.setHex(1973067),o.fog.color.setHex(988970),o.fog.density=.00185,o.hemi.color.setHex(6514417),o.hemi.groundColor.setHex(988970),o.hemi.intensity=.45,o.sun.color.setHex(8490232),o.sun.intensity=.5,o.headlightBeam.intensity=48,o.renderer.toneMappingExposure=1.15,o.bloomPass.strength=.45,o.bloomPass.radius=.52,o.bloomPass.threshold=.88,o.gradePass.uniforms.uContrast.value=1.14,o.gradePass.uniforms.uSaturation.value=1.24,o.gradePass.uniforms.uShadowTint.value.setHex(1973067),o.gradePass.uniforms.uHighlightTint.value.setHex(14742270),o.gradePass.uniforms.uVignette.value=.34,o.underglowMat.opacity=.58,o.groundMat.lightMapIntensity=.55,o.reflectorMat.uniforms.uReflectivity.value=.36,o.reflectorMat.uniforms.uFogColor.value.setHex(988970),o.reflectorMat.uniforms.uFogDensity.value=.00185;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.nightBoost;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.42;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=2;for(const i of o.registry.streetLampPools)i.opacity=.28;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=1.9}else if(e==="sunset"){o.skyUniforms.topColor.value.setHex(3900150),o.skyUniforms.horizonColor.value.setHex(16486972),o.fog.color.setHex(16628340),o.fog.density=.00142,o.hemi.color.setHex(16772565),o.hemi.groundColor.setHex(4674921),o.hemi.intensity=.74,o.sun.color.setHex(16486972),o.sun.intensity=1.08,o.headlightBeam.intensity=24,o.renderer.toneMappingExposure=1.05,o.bloomPass.strength=.36,o.bloomPass.radius=.48,o.bloomPass.threshold=.92,o.gradePass.uniforms.uContrast.value=1.1,o.gradePass.uniforms.uSaturation.value=1.18,o.gradePass.uniforms.uShadowTint.value.setHex(3223169),o.gradePass.uniforms.uHighlightTint.value.setHex(16772565),o.gradePass.uniforms.uVignette.value=.25,o.underglowMat.opacity=.36,o.groundMat.lightMapIntensity=.85,o.reflectorMat.uniforms.uReflectivity.value=.27,o.reflectorMat.uniforms.uFogColor.value.setHex(16628340),o.reflectorMat.uniforms.uFogDensity.value=.00142;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=.75;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.72;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=1.5;for(const i of o.registry.streetLampPools)i.opacity=.16;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=1.45}else{o.skyUniforms.topColor.value.setHex(6333946),o.skyUniforms.horizonColor.value.setHex(14742270),o.fog.color.setHex(14412542),o.fog.density=.00105,o.hemi.color.setHex(16777215),o.hemi.groundColor.setHex(8843180),o.hemi.intensity=.92,o.sun.color.setHex(16776171),o.sun.intensity=1.22,o.headlightBeam.intensity=8,o.renderer.toneMappingExposure=1,o.bloomPass.strength=.28,o.bloomPass.radius=.42,o.bloomPass.threshold=.96,o.gradePass.uniforms.uContrast.value=1.07,o.gradePass.uniforms.uSaturation.value=1.14,o.gradePass.uniforms.uShadowTint.value.setHex(1013358),o.gradePass.uniforms.uHighlightTint.value.setHex(16776171),o.gradePass.uniforms.uVignette.value=.16,o.underglowMat.opacity=.22,o.groundMat.lightMapIntensity=.95,o.reflectorMat.uniforms.uReflectivity.value=.16,o.reflectorMat.uniforms.uFogColor.value.setHex(14412542),o.reflectorMat.uniforms.uFogDensity.value=.00105;for(const i of o.registry.facadeMaterials)i.mat.emissiveIntensity=i.baseDay;for(const i of o.registry.bakedLightMaterials)i.lightMapIntensity=.85;for(const i of o.registry.streetLampBulbs)i.emissiveIntensity=.9;for(const i of o.registry.streetLampPools)i.opacity=.06;for(const i of o.registry.roadStudMaterials)i.emissiveIntensity=.9}}function TR({vehicleId:o,mode:e,cameraStyle:i,lightingVibe:s,paused:l,resetSignal:u,touchInputRef:d,onHudUpdate:h,onPickup:p,onDangerHit:g,onFindCatTreasure:_,onCheckpoint:v,onFinishTimeTrial:x}){const E=Ee.useRef(null),T=Ee.useRef(i);T.current=i;const L=Ee.useRef(s);L.current=s;const b=Ee.useRef(l);b.current=l;const M=Ee.useRef(null),A=Ee.useRef({onHudUpdate:h,onPickup:p,onDangerHit:g,onFindCatTreasure:_,onCheckpoint:v,onFinishTimeTrial:x});return A.current={onHudUpdate:h,onPickup:p,onDangerHit:g,onFindCatTreasure:_,onCheckpoint:v,onFinishTimeTrial:x},Ee.useEffect(()=>{M.current&&C1(M.current,s)},[s]),Ee.useEffect(()=>{const O=E.current;if(!O)return;const C=MR(),I={facadeMaterials:[],bakedLightMaterials:[],beaconLights:[],streetLampBulbs:[],streetLampPools:[],roadStudMaterials:[]},R=new VE,y=new Jm(14412542,.00142);R.fog=y;const w={topColor:{value:new gt(6333946)},horizonColor:{value:new gt(14742270)}},H=new fc(980,24,16),B=new pi({uniforms:w,side:mi,depthWrite:!1,vertexShader:`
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
      `}),V=new He(H,B);R.add(V);const G=O.clientWidth||800,ne=Math.max(1,O.clientHeight||500),z=new ia(56,G/ne,.5,1450),q=new lR({antialias:!0,powerPreference:"high-performance"});q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),q.setSize(G,ne),q.shadowMap.enabled=!0,q.shadowMap.type=I1,q.toneMapping=Cf,q.toneMappingExposure=1,O.innerHTML="",O.appendChild(q.domElement);const j=new hR(q);j.addPass(new mR(R,z));const X=new qo(new at(G,ne),.46,.52,.88);j.addPass(X);const te=new CS(bR);j.addPass(te),j.addPass(new pR);const Z=new oT(16777215,8843180,.95);R.add(Z);const ce=new fT(16776171,1.25);ce.position.set(240,360,180),ce.castShadow=!0,ce.shadow.mapSize.set(1024,1024),ce.shadow.camera.near=30,ce.shadow.camera.far=1e3;const Se=520;ce.shadow.camera.left=-Se,ce.shadow.camera.right=Se,ce.shadow.camera.top=Se,ce.shadow.camera.bottom=-Se,R.add(ce);const Ie=wS(new ds(1260,980)),lt=new xt({map:C.groundMap,roughnessMap:C.groundRoughness,lightMap:C.campusGroundLightmap,lightMapIntensity:.85,roughness:.92}),P=new He(Ie,lt);P.rotation.x=-Math.PI/2,P.receiveShadow=!0,R.add(P);const se=new He(new dt(110,.25,640),new xt({map:C.groveMap,roughness:.88}));se.position.set(465,.1,0),se.receiveShadow=!0,R.add(se);const Te=new He(new dt(196,.22,124),new xt({map:C.groveMap,roughness:.9}));Te.position.set(22,.08,312),Te.receiveShadow=!0,R.add(Te);const De=lc("🌴 Teak & Coconut Grove",{bg:"#dcfce7",border:"#16a34a",fg:"#166534",scaleX:46,scaleY:9});De.position.set(455,22,-16),R.add(De);const be=new He(new fn(64,64,.22,40),new xt({map:C.trackMap,roughness:.82}));be.scale.set(.84,1,1.38),be.position.set(22,.1,195),be.receiveShadow=!0,R.add(be);const Be=new He(new fn(50,50,.3,40),new xt({map:C.pitchMap,roughness:.86}));Be.scale.set(.84,1,1.38),Be.position.set(22,.14,195),Be.receiveShadow=!0,R.add(Be);const ee=new xt({color:3359061,metalness:.7}),re=new xt({color:16777215,emissive:14742270,emissiveIntensity:1.4,toneMapped:!1});for(const[Ae,$]of[[-28,120],[72,120],[-28,270],[72,270]]){const Me=new He(new fn(.4,.65,22,8),ee);Me.position.set(Ae,11,$);const Y=new He(new dt(5.5,2.2,.9),re);Y.position.set(Ae,22,$),Y.lookAt(22,2,195),R.add(Me,Y)}const Ue=lc("⚽ Mepco Play Ground",{bg:"#dcfce7",border:"#15803d",fg:"#14532d",scaleX:46,scaleY:9});Ue.position.set(22,14,195),R.add(Ue);for(const Ae of zm){const $=Ae.w>Ae.d,Me=$?Ae.w:Ae.d,Y=$?Ae.d:Ae.w,F=C.asphaltMap.clone();F.needsUpdate=!0,F.repeat.set(1,Math.max(2,Math.round(Me/24)));const fe=C.asphaltRoughness.clone();fe.needsUpdate=!0,fe.repeat.set(1,Math.max(2,Math.round(Me/24)));const pe=new He(new dt(Y,.16,Me),new xt({map:F,roughnessMap:fe,roughness:.85,metalness:.05}));pe.position.set(Ae.x,.08,Ae.z),$&&(pe.rotation.y=Math.PI/2),pe.receiveShadow=!0,R.add(pe)}const $e=new He(new fn(18,19,.45,32),new xt({map:C.groveMap,roughness:.8}));$e.position.set(-425,.22,-220),R.add($e);const _e=new He(new Ef(14,.35,8,32),new xt({color:16777215,emissive:3718648,emissiveIntensity:1.35,toneMapped:!1}));_e.rotation.x=Math.PI/2,_e.position.set(-425,.65,-220),R.add(_e);const Fe=new Of(new ds(880,17.5),{clipBias:.003,textureWidth:Math.min(1024,G),textureHeight:Math.min(1024,ne),color:12113141,shader:ER,multisample:0}),Ke=Fe.material;Ke.transparent=!0,Ke.depthWrite=!1,Ke.polygonOffset=!0,Ke.polygonOffsetFactor=-1,Fe.rotation.x=-Math.PI/2,Fe.position.set(0,.2,-220),R.add(Fe),R.add(_R(C,I));for(const Ae of Ho)R.add(xR(Ae,C,I));const ut=W2.map(Ae=>{const{group:$,spinMesh:Me}=SR(Ae,C,I);return R.add($),{spec:Ae,group:$,spinMesh:Me,respawnAt:0}}),rt=lf.map(Ae=>{const{group:$,spinCore:Me}=yR(Ae,C);return $.visible=e==="treasure",R.add($),{cat:Ae,group:$,spinCore:Me,collected:!1}}),Zt=new He(new Ef(9,.72,12,32),new xt({color:10741301,emissive:8702998,emissiveIntensity:1.5,toneMapped:!1}));Zt.rotation.x=Math.PI/2,Zt.visible=e==="timetrial",R.add(Zt);const Wt=new He(new fn(1,1.6,58,12,1,!0),new za({color:10741301,transparent:!0,opacity:.25,blending:fs,side:aa,depthWrite:!1}));Wt.visible=e==="timetrial",R.add(Wt);const Rt=vR(o,C);R.add(Rt.group);const ln=new cT(16707722,8,55,1.5);ln.position.set(0,2.2,8.5),Rt.group.add(ln);const dn=new He(new Qs(1.1,2.8,6),new xt({color:10741301,emissive:8702998,emissiveIntensity:1.3,toneMapped:!1}));dn.rotation.x=Math.PI/2;const J=new ki;J.add(dn),J.position.set(0,o==="bus"?5.2:4.2,0),J.visible=e==="timetrial"||e==="treasure",Rt.group.add(J);const wn={skyUniforms:w,fog:y,hemi:Z,sun:ce,headlightBeam:ln,renderer:q,bloomPass:X,gradePass:te,registry:I,groundMat:lt,reflectorMat:Ke,underglowMat:Rt.underglowMat};M.current=wn,C1(wn,L.current);const Et=Tr.find(Ae=>Ae.id===o)||Tr[0],Ht=o==="bus"?.72:.48,ie={x:fp.x,z:fp.z,heading:fp.heading,speed:0,boostLeft:2,checkpointIdx:0,elapsedMs:0,score:0,collectedCount:0,finished:!1},_t={forward:!1,backward:!1,left:!1,right:!1,boost:!1};function Je(Ae){const $=Ae.key.toLowerCase();($==="w"||$==="arrowup")&&(_t.forward=!0),($==="s"||$==="arrowdown")&&(_t.backward=!0),($==="a"||$==="arrowleft")&&(_t.left=!0),($==="d"||$==="arrowright")&&(_t.right=!0),($==="shift"||$===" ")&&(_t.boost=!0)}function ft(Ae){const $=Ae.key.toLowerCase();($==="w"||$==="arrowup")&&(_t.forward=!1),($==="s"||$==="arrowdown")&&(_t.backward=!1),($==="a"||$==="arrowleft")&&(_t.left=!1),($==="d"||$==="arrowright")&&(_t.right=!1),($==="shift"||$===" ")&&(_t.boost=!1)}window.addEventListener("keydown",Je),window.addEventListener("keyup",ft);function k(){if(!O)return;const Ae=O.clientWidth||800,$=Math.max(1,O.clientHeight||500);z.aspect=Ae/$,z.updateProjectionMatrix(),q.setSize(Ae,$),j.setSize(Ae,$),X.resolution.set(Ae,$)}window.addEventListener("resize",k),z.position.set(ie.x-28,16,ie.z),z.lookAt(ie.x,1.5,ie.z);let N=performance.now(),de=0,Pe=0;function Ce(){const Ae=o==="bus"?4.2:2.3;for(const $ of Ho){const Me=$.w/2+Ae,Y=$.d/2+Ae,F=ie.x-$.x,fe=ie.z-$.z;if(Math.abs(F)<Me&&Math.abs(fe)<Y){const pe=Me-Math.abs(F),Oe=Y-Math.abs(fe);pe<Oe?ie.x+=F>=0?pe:-pe:ie.z+=fe>=0?Oe:-Oe,ie.speed*=-.35}}ie.x<Hs.minX?(ie.x=Hs.minX,ie.speed*=-.3):ie.x>Hs.maxX&&(ie.x=Hs.maxX,ie.speed*=-.3),ie.z<Hs.minZ?(ie.z=Hs.minZ,ie.speed*=-.3):ie.z>Hs.maxZ&&(ie.z=Hs.maxZ,ie.speed*=-.3)}function Ge(Ae){Pe=requestAnimationFrame(Ge);const $=Math.min(.05,Math.max(.001,(Ae-N)/1e3));N=Ae;for(const F of I.beaconLights){const fe=.5+.5*Math.sin(Ae*.007+F.phase);F.mat.emissiveIntensity=.35+fe*1.9}if(!b.current&&!ie.finished){ie.elapsedMs+=$*1e3;const F=d.current,fe=_t.forward||F.forward,pe=_t.backward||F.backward,Oe=_t.left||F.left,Le=_t.right||F.right,Ne=(_t.boost||F.boost)&&ie.boostLeft>0;Ne&&(ie.boostLeft=Math.max(0,ie.boostLeft-$));const Ye=Ne?Et.maxSpeed*1.45:Et.maxSpeed,et=Ne?Et.accel*1.6:Et.accel;fe?ie.speed=Math.min(Ye,ie.speed+et*$):pe?ie.speed=Math.max(-Et.maxSpeed*.45,ie.speed-Et.accel*1.2*$):(ie.speed*=Math.pow(.18,$),Math.abs(ie.speed)<.2&&(ie.speed=0));const ze=Math.min(1,Math.abs(ie.speed)/10),Ze=ie.speed>=-.5?1:-1;Oe&&(ie.heading+=Et.turnSpeed*ze*Ze*$),Le&&(ie.heading-=Et.turnSpeed*ze*Ze*$),ie.x+=Math.sin(ie.heading)*ie.speed*$,ie.z+=Math.cos(ie.heading)*ie.speed*$,Ce();const vt=ie.speed/Ht*$;for(const Mt of Rt.wheels)Mt.rotation.x+=vt;Rt.taillightMat.emissiveIntensity=pe?2.6:1.2;for(const Mt of Rt.boostFlames)if(Mt.visible=Ne&&ie.speed>4,Mt.visible){const hn=.8+Math.random()*.55;Mt.scale.set(1,hn,1)}const Gt=-((Oe?1:0)-(Le?1:0))*ze*(o==="bike"?.18:.045);Rt.group.rotation.z+=(Gt-Rt.group.rotation.z)*Math.min(1,$*10);const Qt=Math.min(1.45,Math.abs(ie.speed)/Et.maxSpeed),rn=Math.max(0,(Qt-.35)*.42+(Ne&&Qt>.3?.24:0));te.uniforms.uBlurStrength.value+=(rn-te.uniforms.uBlurStrength.value)*Math.min(1,$*8),te.uniforms.uChromatic.value=Ne&&Qt>.3?.0055:.001+Qt*.0015;for(const Mt of ut){if(Mt.respawnAt>0){Ae>=Mt.respawnAt&&(Mt.respawnAt=0,Mt.group.visible=!0);continue}Mt.spinMesh.rotation.y+=$*2.2,Mt.spinMesh.position.y=2.8+Math.sin(Ae*.004)*.55;const hn=ie.x-Mt.spec.x,cn=ie.z-Mt.spec.z;hn*hn+cn*cn<28&&(Mt.group.visible=!1,Mt.respawnAt=Ae+15e3,ie.score+=Mt.spec.points,ie.collectedCount+=1,ie.boostLeft=Math.min(5,ie.boostLeft+Mt.spec.boost),A.current.onPickup(Mt.spec))}if(e==="treasure"){let Mt=null,hn=Number.POSITIVE_INFINITY;for(const cn of rt){if(cn.collected)continue;cn.spinCore.rotation.y+=$*1.9,cn.spinCore.position.y=4.2+Math.sin(Ae*.004)*.65;const Pn=ie.x-cn.cat.x,ra=ie.z-cn.cat.z,ti=Pn*Pn+ra*ra;if(ti<hn&&(hn=ti,Mt=cn),ti<64){cn.collected=!0,cn.group.visible=!1,ie.speed=0,ie.score+=cn.cat.bonusPoints,A.current.onFindCatTreasure(cn.cat);break}}if(Mt){const cn=Math.atan2(Mt.cat.x-ie.x,Mt.cat.z-ie.z);J.rotation.y=cn-ie.heading,J.visible=!0}else J.visible=!1}if(e==="timetrial"){const Mt=qs[ie.checkpointIdx];if(Mt){Zt.position.set(Mt.x,3+Math.sin(Ae*.005)*.5,Mt.z),Zt.rotation.z+=$*1.8,Wt.position.set(Mt.x,29,Mt.z);const hn=Math.atan2(Mt.x-ie.x,Mt.z-ie.z);J.rotation.y=hn-ie.heading;const cn=ie.x-Mt.x,Pn=ie.z-Mt.z;cn*cn+Pn*Pn<120&&(A.current.onCheckpoint(ie.checkpointIdx+1,Mt.label),ie.checkpointIdx+=1,ie.checkpointIdx>=qs.length&&(ie.finished=!0,Zt.visible=!1,Wt.visible=!1,J.visible=!1,A.current.onFinishTimeTrial(Math.round(ie.elapsedMs),ie.score,ie.collectedCount)))}}}else te.uniforms.uBlurStrength.value=0,te.uniforms.uChromatic.value=.001;Rt.group.position.set(ie.x,0,ie.z),Rt.group.rotation.y=ie.heading,V.position.set(ie.x,0,ie.z);const Me=new oe,Y=new oe(ie.x,1.8,ie.z);if(T.current==="chase"){const F=o==="bus"?32:24,fe=o==="bus"?16:13;Me.set(ie.x-Math.sin(ie.heading)*F,fe,ie.z-Math.cos(ie.heading)*F),Y.set(ie.x+Math.sin(ie.heading)*10,1.8,ie.z+Math.cos(ie.heading)*10)}else Me.set(ie.x,95,ie.z+60);if(z.position.lerp(Me,Math.min(1,$*6.5)),z.lookAt(Y),j.render(),de+=$,de>=.065){de=0;let F="College Main Ln",fe=12100;for(const Le of Ho){const Ne=(ie.x-Le.x)**2+(ie.z-Le.z)**2;Ne<fe&&(fe=Ne,F=Le.shortName)}(ie.x-22)**2+(ie.z-195)**2<98**2?F="Mepco Play Ground":ie.x>410&&(F="Teak & Coconut Grove");const pe=qs[ie.checkpointIdx],Oe=rt.filter(Le=>Le.collected).map(Le=>Le.cat.id);A.current.onHudUpdate({speedKmh:Math.round(Math.abs(ie.speed)*1.3),elapsedMs:Math.round(ie.elapsedMs),boostLeft:Number(ie.boostLeft.toFixed(1)),checkpointIndex:ie.checkpointIdx,totalCheckpoints:qs.length,nextLabel:pe?pe.label:"Finished!",nearbyLandmark:F,score:ie.score,collectedCount:ie.collectedCount,foundCats:Oe,x:ie.x,z:ie.z,heading:ie.heading})}}return Pe=requestAnimationFrame(Ge),()=>{cancelAnimationFrame(Pe),M.current=null,window.removeEventListener("keydown",Je),window.removeEventListener("keyup",ft),window.removeEventListener("resize",k),C.dispose(),Fe.dispose(),j.dispose(),q.dispose()}},[o,e,u,d]),m.jsx("div",{ref:E,className:"campus-run-viewport"})}function Vp(o){return`${(o/1e3).toFixed(1)}s`}function AR({player:o,avatars:e,soundEnabled:i,onExit:s}){const[l,u]=Ee.useState("lobby"),[d,h]=Ee.useState("bike"),[p,g]=Ee.useState("treasure"),[_,v]=Ee.useState("chase"),[x,E]=Ee.useState("sunset"),[T,L]=Ee.useState(!1),[b,M]=Ee.useState(!1),[A,O]=Ee.useState(0),[C,I]=Ee.useState({speedKmh:0,elapsedMs:0,boostLeft:2,checkpointIndex:0,totalCheckpoints:qs.length,nextLabel:qs[0].label,nearbyLandmark:"#1 Admin Block",score:0,collectedCount:0,foundCats:[],x:-310,z:-220,heading:Math.PI/2}),[R,y]=Ee.useState(null),[w,H]=Ee.useState([]),[B,V]=Ee.useState(0),[G,ne]=Ee.useState(null),[z,q]=Ee.useState(null),[j,X]=Ee.useState(null),[te,Z]=Ee.useState([]),ce=Ee.useRef({forward:!1,backward:!1,left:!1,right:!1,boost:!1}),Se=Ee.useCallback(async()=>{try{const _e=await k2("campus-loop");Z(_e.entries)}catch{}},[]);Ee.useEffect(()=>{Se()},[Se]),Ee.useEffect(()=>{if(l!=="driving")return;function _e(Fe){if(R)return;const Ke=Fe.key.toLowerCase();Ke==="p"||Ke==="escape"?b?M(!1):L(ut=>!ut):Ke==="m"?M(ut=>!ut):Ke==="r"&&O(ut=>ut+1)}return window.addEventListener("keydown",_e),()=>window.removeEventListener("keydown",_e)},[l,R,b]);function Ie(_e){q(_e),window.setTimeout(()=>{q(Fe=>Fe===_e?null:Fe)},2200)}const lt=Ee.useCallback(_e=>{Hi(i,"correct"),Ie(`${_e.emoji} ${_e.label} (+${_e.points} XP)`)},[i]),P=Ee.useCallback(_e=>{Hi(i,"miss"),Ie(`⚠️ ${_e.label}! Slow down & act busy!`)},[i]),se=Ee.useCallback(_e=>{Hi(i,"correct"),ne(null),y(_e)},[i]),Te=Ee.useCallback((_e,Fe)=>{Hi(i,"tap"),Ie(`🚩 CP ${_e}/${qs.length}: ${Fe}`)},[i]),De=Ee.useCallback(async(_e,Fe,Ke)=>{Hi(i,"finish"),X({title:"Campus Loop Complete!",elapsedMs:_e,score:Fe,collectedCount:Ke,clearedExamCount:0}),u("finished");try{await V2({playerId:o.id,vehicleId:d,routeId:"campus-loop",elapsedMs:_e,score:Fe,collectedCount:Ke}),await Se()}catch{}},[Se,o.id,i,d]);function be(_e){if(!R||G)return;const Fe=_e===R.question.correctIndex,Ke=R.bonusPoints+(Fe?100:25),ut=B+Ke,rt=Array.from(new Set([...w,R.id]));V(ut),H(rt),ne(Fe?`✓ Spot on! ${R.title} cleared (+${Ke} XP)!`:`Cleared ${R.title} (+${Ke} XP)!`),Hi(i,Fe?"correct":"tap"),window.setTimeout(()=>{y(null),ne(null),rt.length>=lf.length&&(Hi(i,"finish"),X({title:"All Exams Cleared! (CAT 1 + CAT 2 + CAT 3 Bonus)",elapsedMs:C.elapsedMs,score:C.score+ut,collectedCount:C.collectedCount,clearedExamCount:rt.length}),u("finished"))},900)}function Be(_e){Hi(i,"tap"),g(_e),L(!1),M(!1),y(null),H([]),V(0),X(null),O(Fe=>Fe+1),u("driving")}function ee(_e,Fe){ce.current[_e]=Fe}const re=qs[C.checkpointIndex],Ue=T||b||!!R;function $e(_e){return m.jsxs("svg",{className:_e?"full-campus-map":"run-minimap",viewBox:"-515 -390 1030 790","aria-label":"Marked Mepco Campus Map",children:[m.jsx("rect",{x:"-515",y:"-390",width:"1030",height:"790",rx:"22",fill:"#f8fafc"}),m.jsx("rect",{x:"410",y:"-330",width:"100",height:"660",fill:"#bbf7d0",rx:"10"}),_e&&m.jsx("text",{x:"460",y:"-20",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Teak &"}),_e&&m.jsx("text",{x:"460",y:"0",fontSize:"15",fontWeight:"800",fill:"#166534",textAnchor:"middle",children:"Coconut Grove"}),zm.map((Fe,Ke)=>m.jsx("rect",{x:Fe.x-Fe.w/2,y:Fe.z-Fe.d/2,width:Fe.w,height:Fe.d,fill:"#cbd5e1"},Ke)),_e&&m.jsx("text",{x:"0",y:"-216",fontSize:"14",fontWeight:"800",fill:"#334155",textAnchor:"middle",children:"COLLEGE MAIN LN"}),m.jsx("ellipse",{cx:"22",cy:"195",rx:"54",ry:"88",fill:"#86efac",stroke:"#fb923c",strokeWidth:"8"}),_e&&m.jsx("text",{x:"22",y:"195",fontSize:"15",fontWeight:"800",fill:"#14532d",textAnchor:"middle",children:"Play Ground"}),Ho.map(Fe=>m.jsxs("g",{children:[m.jsx("rect",{x:Fe.x-Fe.w/2,y:Fe.z-Fe.d/2,width:Fe.w,height:Fe.d,rx:"5",fill:Fe.id==="canteen"?"#fed7aa":"#e2e8f0",stroke:Fe.id==="canteen"?"#ea580c":"#64748b",strokeWidth:"2.5"}),_e&&m.jsx("text",{x:Fe.x,y:Fe.z+4,fontSize:"11.5",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:Fe.shortName})]},Fe.id)),m.jsx("circle",{cx:"-116",cy:"-58",r:_e?12:14,fill:"#f97316",stroke:"#ffffff",strokeWidth:"2.5"}),_e&&m.jsx("text",{x:"-116",y:"-54",fontSize:"13",textAnchor:"middle",children:"🥤"}),p==="treasure"&&lf.filter(Fe=>!w.includes(Fe.id)).map(Fe=>m.jsxs("g",{children:[m.jsx("circle",{cx:Fe.x,cy:Fe.z,r:_e?18:22,fill:Fe.id==="cat3"?"#f59e0b":"#8b5cf6",stroke:"#ffffff",strokeWidth:"3"}),_e&&m.jsx("text",{x:Fe.x,y:Fe.z+5,fontSize:"12",fontWeight:"800",fill:"#ffffff",textAnchor:"middle",children:Fe.id.toUpperCase()})]},Fe.id)),p==="timetrial"&&re&&m.jsx("circle",{cx:re.x,cy:re.z,r:_e?18:22,fill:"#84cc16",stroke:"#1a2e05",strokeWidth:"3.5"}),m.jsx("circle",{cx:C.x,cy:C.z,r:_e?15:18,fill:"#ef4444",stroke:"#ffffff",strokeWidth:"4"}),_e&&m.jsxs("g",{transform:"translate(330, 355)",children:[m.jsx("rect",{x:"-12",y:"-22",width:"124",height:"36",rx:"8",fill:"rgba(255,255,255,0.92)",stroke:"#cbd5e1",strokeWidth:"2"}),m.jsx("line",{x1:"0",y1:"0",x2:"100",y2:"0",stroke:"#0f172a",strokeWidth:"4"}),m.jsx("line",{x1:"0",y1:"-6",x2:"0",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),m.jsx("line",{x1:"100",y1:"-6",x2:"100",y2:"6",stroke:"#0f172a",strokeWidth:"3"}),m.jsx("text",{x:"50",y:"-7",fontSize:"12",fontWeight:"800",fill:"#0f172a",textAnchor:"middle",children:"100 m"})]})]})}if(l==="lobby")return m.jsxs("div",{style:{maxWidth:800,margin:"0 auto",display:"grid",gap:16},children:[m.jsxs("div",{className:"card",children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:12},children:[m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:s,children:[m.jsx(b_,{size:16})," Back to Hub"]}),m.jsx("span",{className:"tag-pill tag-pill-live",children:"● Full-Scale 3D Campus (36 Landmarks)"})]}),m.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(1.6rem, 4vw, 2.1rem)"},children:"🚗 Mepco Campus Run (3D)"}),m.jsxs("p",{style:{margin:"0 0 14px",color:"var(--text-muted)",fontSize:"0.94rem"},children:["Full-scale map with all 36 labeled buildings! Grab ",m.jsx("strong",{children:"Jigarthanda, Chicken Puffs, Munch & Dairy Milk token boards"})," near ",m.jsx("strong",{children:"#14 Canteen"}),", and hunt ",m.jsx("strong",{children:"CAT 1, CAT 2 & CAT 3 (Special Test Bonus)"})," to clear exams!"]}),m.jsxs("div",{className:"field",children:[m.jsx("span",{className:"field-label",children:"1. Pick Your Ride"}),m.jsx("div",{className:"ride-grid",children:Tr.map(_e=>m.jsxs("button",{type:"button",className:`ride-card ${d===_e.id?"active":""}`,onClick:()=>h(_e.id),children:[m.jsx("span",{style:{fontSize:"2rem"},children:_e.emoji}),m.jsx("div",{style:{fontWeight:800},children:_e.name}),m.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:_e.tagline})]},_e.id))})]}),m.jsxs("div",{className:"field",children:[m.jsx("span",{className:"field-label",children:"2. Campus Vibe & Lighting"}),m.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[{id:"day",label:"☀️ Bright Day"},{id:"sunset",label:"🌅 Golden Sunset"},{id:"night",label:"🌙 Neon Night"}].map(_e=>m.jsx("button",{type:"button",className:`btn btn-sm ${x===_e.id?"btn-purple":"btn-secondary"}`,onClick:()=>E(_e.id),children:_e.label},_e.id))})]}),m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[m.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Be("treasure"),children:[m.jsx(Wb,{size:18}),"CAT Treasure Hunt (Clear Exams!)"]}),m.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>Be("timetrial"),children:[m.jsx(U1,{size:18}),"Time-Trial Loop (6 CPs)"]}),m.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>Be("freeroam"),children:[m.jsx(Io,{size:18}),"Free Roam Campus"]})]})]}),m.jsxs("div",{className:"card",children:[m.jsxs("h2",{style:{margin:"0 0 10px",fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[m.jsx(Fo,{size:20,color:"#d97706"}),"Fastest Campus Loop Times"]}),te.length===0?m.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No lap records yet — finish the Time-Trial Loop to set the first Campus Run record!"}):m.jsx("div",{className:"lb-list",children:te.slice(0,8).map(_e=>{const Fe=e.find(ut=>ut.id===_e.avatarId),Ke=Tr.find(ut=>ut.id===_e.vehicleId);return m.jsxs("div",{className:`lb-row ${_e.rank===1?"rank-1":""}`,children:[m.jsxs("div",{className:"lb-left",children:[m.jsxs("span",{className:"rank-badge",children:["#",_e.rank]}),m.jsx("span",{style:{fontSize:"1.35rem"},children:(Fe==null?void 0:Fe.emoji)||"🦫"}),m.jsxs("div",{children:[m.jsx("div",{style:{fontWeight:800},children:_e.nickname}),m.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[Ke==null?void 0:Ke.emoji," ",Ke==null?void 0:Ke.name," • ",_e.collectedCount," canteen tokens"]})]})]}),m.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534"},children:Vp(_e.elapsedMs)})]},_e.recordId)})})]})]});if(l==="finished"&&j){const _e=Tr.find(Ke=>Ke.id===d),Fe=te.find(Ke=>Ke.playerId===o.id);return m.jsxs("div",{className:"card",style:{maxWidth:580,margin:"0 auto"},children:[m.jsx("div",{className:"tag-pill tag-pill-live",style:{marginBottom:10},children:j.clearedExamCount>0?"🎓 Exams Cleared!":"🏁 Campus Loop Complete!"}),m.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.65rem"},children:[_e==null?void 0:_e.emoji," ",j.title]}),m.jsxs("p",{style:{color:"var(--text-muted)",marginTop:0},children:["Great run across Mepco, ",m.jsx("strong",{children:o.nickname}),"!"]}),m.jsxs("div",{className:"score-breakdown-grid",children:[m.jsxs("div",{className:"stat-tile",children:[m.jsx("div",{className:"stat-label",children:"Time"}),m.jsx("div",{className:"stat-val",style:{color:"#0d9488"},children:Vp(j.elapsedMs)})]}),m.jsxs("div",{className:"stat-tile",children:[m.jsx("div",{className:"stat-label",children:"Canteen Tokens"}),m.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:j.collectedCount})]}),m.jsxs("div",{className:"stat-tile",children:[m.jsx("div",{className:"stat-label",children:"Total XP"}),m.jsxs("div",{className:"stat-val",style:{color:"#8b5cf6"},children:["+",j.score]})]}),p==="timetrial"&&Fe&&m.jsxs("div",{className:"stat-tile",children:[m.jsx("div",{className:"stat-label",children:"Loop Rank"}),m.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["#",Fe.rank]})]})]}),m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:14},children:[m.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>Be(p),children:[m.jsx(Bo,{size:17})," Play Again"]}),m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>u("lobby"),children:"Change Mode / Ride"})]})]})}return m.jsxs("div",{className:"campus-run-stage",children:[m.jsx(TR,{vehicleId:d,mode:p,cameraStyle:_,lightingVibe:x,paused:Ue,resetSignal:A,touchInputRef:ce,onHudUpdate:I,onPickup:lt,onDangerHit:P,onFindCatTreasure:se,onCheckpoint:Te,onFinishTimeTrial:(_e,Fe,Ke)=>void De(_e,Fe,Ke)}),m.jsxs("div",{className:"run-hud-top",children:[m.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>u("lobby"),children:[m.jsx(b_,{size:15})," Exit"]}),m.jsx("button",{type:"button",className:"icon-btn",onClick:()=>L(_e=>!_e),title:"Pause (P)","aria-label":T?"Resume":"Pause",children:T?m.jsx(Io,{size:16}):m.jsx(i2,{size:16})}),m.jsx("button",{type:"button",className:"icon-btn",onClick:()=>O(_e=>_e+1),title:"Reset (R)","aria-label":"Reset car",children:m.jsx(Bo,{size:16})}),m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>v(_e=>_e==="chase"?"isometric":"chase"),title:"Switch Camera",children:[m.jsx(Ab,{size:15}),_==="chase"?"3D":"Top"]}),m.jsx("button",{type:"button",className:"btn btn-purple btn-sm",onClick:()=>E(_e=>_e==="day"?"sunset":_e==="sunset"?"night":"day"),title:"Cycle Sky & Emissive Lighting",children:x==="day"?"☀️ Day":x==="sunset"?"🌅 Sunset":"🌙 Neon"}),m.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>M(!0),title:"Marked Campus Map (M)",children:[m.jsx(Jb,{size:15})," Map"]})]}),m.jsx("div",{className:"run-status-pill",children:p==="treasure"?m.jsxs(m.Fragment,{children:[m.jsx("strong",{children:"📝 Exams:"})," ",w.length,"/",lf.length," Cleared •"," ",m.jsx("strong",{children:"📍"})," ",C.nearbyLandmark," • ",m.jsxs("strong",{children:["⭐ ",C.score+B," XP"]})]}):p==="timetrial"?m.jsxs(m.Fragment,{children:[m.jsxs("strong",{children:["🚩 CP ",Math.min(C.checkpointIndex+1,C.totalCheckpoints),"/",C.totalCheckpoints,":"]})," ",C.nextLabel," • ",m.jsx("strong",{children:Vp(C.elapsedMs)})]}):m.jsxs(m.Fragment,{children:[m.jsx("strong",{children:"📍"})," ",C.nearbyLandmark," • ",m.jsxs("strong",{children:["⭐ ",C.score," XP"]})]})}),m.jsx("button",{type:"button",onClick:()=>M(!0),style:{background:"none",border:"none",padding:0,cursor:"pointer"},title:"Open Full Marked Campus Map (M)",children:$e(!1)})]}),z&&m.jsx("div",{className:"run-toast",children:z}),R&&m.jsx("div",{className:"run-pause-overlay",children:m.jsxs("div",{className:"card",style:{maxWidth:420,width:"100%"},children:[m.jsx("div",{className:"tag-pill tag-pill-fun",style:{marginBottom:8},children:R.id==="cat3"?"🌟 Special Test Bonus":"📝 CAT Treasure Found!"}),m.jsx("h2",{style:{margin:"0 0 6px"},children:R.title}),m.jsx("p",{style:{margin:"0 0 14px",fontWeight:700,fontSize:"0.96rem"},children:R.question.prompt}),G?m.jsx("div",{className:"success-box",children:G}):m.jsx("div",{style:{display:"grid",gap:8},children:R.question.options.map((_e,Fe)=>m.jsx("button",{type:"button",className:"option-btn",onClick:()=>be(Fe),children:m.jsx("span",{children:_e})},_e))})]})}),b&&m.jsx("div",{className:"run-pause-overlay",children:m.jsxs("div",{className:"card",style:{maxWidth:740,width:"100%",padding:16},children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[m.jsx("h2",{style:{margin:0,fontSize:"1.2rem"},children:"🗺️ Marked Mepco Campus Map (1–36)"}),m.jsx("button",{type:"button",className:"icon-btn",onClick:()=>M(!1),"aria-label":"Close map",children:m.jsx(cc,{size:18})})]}),$e(!0),m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:10,fontSize:"0.78rem",fontWeight:700},children:[m.jsx("span",{children:"🔴 Your Ride"}),m.jsx("span",{children:"🥤 Canteen Tokens (#14)"}),m.jsx("span",{children:"⚠️ Staff Ahead Boards"}),p==="treasure"&&m.jsx("span",{children:"🟣/🟡 CAT 1, CAT 2 & CAT 3 Bonus"})]})]})}),T&&!b&&!R&&m.jsx("div",{className:"run-pause-overlay",children:m.jsxs("div",{className:"card",style:{textAlign:"center",maxWidth:320},children:[m.jsx("h2",{style:{marginTop:0},children:"Game Paused"}),m.jsxs("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem"},children:["Near: ",C.nearbyLandmark]}),m.jsxs("div",{style:{display:"grid",gap:10},children:[m.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>L(!1),children:[m.jsx(Io,{size:16})," Resume Driving"]}),m.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{O(_e=>_e+1),L(!1)},children:[m.jsx(Bo,{size:16})," Restart Run"]}),m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>u("lobby"),children:"Back to Lobby"})]})]})}),m.jsxs("div",{className:"run-controls-bar",children:[m.jsxs("div",{className:"touch-pad",children:[m.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Left",onPointerDown:()=>ee("left",!0),onPointerUp:()=>ee("left",!1),onPointerLeave:()=>ee("left",!1),onPointerCancel:()=>ee("left",!1),children:"◀"}),m.jsx("button",{type:"button",className:"touch-btn","aria-label":"Steer Right",onPointerDown:()=>ee("right",!0),onPointerUp:()=>ee("right",!1),onPointerLeave:()=>ee("right",!1),onPointerCancel:()=>ee("right",!1),children:"▶"})]}),m.jsxs("div",{className:"run-speedo",children:[m.jsxs("div",{style:{fontFamily:"var(--font-display)",fontSize:"1.1rem",fontWeight:700},children:[C.speedKmh," km/h"]}),m.jsxs("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",fontWeight:700},children:["WASD / Arrows • Space Nitro (",C.boostLeft,"s) • M Map"]})]}),m.jsxs("div",{className:"touch-pad",children:[m.jsx("button",{type:"button",className:"touch-btn touch-boost","aria-label":"Nitro Boost",onPointerDown:()=>ee("boost",!0),onPointerUp:()=>ee("boost",!1),onPointerLeave:()=>ee("boost",!1),onPointerCancel:()=>ee("boost",!1),children:m.jsx(T2,{size:18})}),m.jsx("button",{type:"button",className:"touch-btn","aria-label":"Brake or Reverse",onPointerDown:()=>ee("backward",!0),onPointerUp:()=>ee("backward",!1),onPointerLeave:()=>ee("backward",!1),onPointerCancel:()=>ee("backward",!1),children:"▼"}),m.jsx("button",{type:"button",className:"touch-btn touch-gas","aria-label":"Accelerate",onPointerDown:()=>ee("forward",!0),onPointerUp:()=>ee("forward",!1),onPointerLeave:()=>ee("forward",!1),onPointerCancel:()=>ee("forward",!1),children:"▲"})]})]})]})}const w1=["Canteen & Store","Girls Hostel Vibes","Exam & CAT Survival","Fests (Fiesta / Legacy / Gyan Mitra)","Last Wednesday Feast"];function CR({defaultNickname:o,onClose:e}){const[i,s]=Ee.useState("question"),[l,u]=Ee.useState(w1[0]),[d,h]=Ee.useState(""),[p,g]=Ee.useState(""),[_,v]=Ee.useState(""),[x,E]=Ee.useState(""),[T,L]=Ee.useState(""),[b,M]=Ee.useState("Content / Tone Check"),[A,O]=Ee.useState(""),[C,I]=Ee.useState(!1),[R,y]=Ee.useState(null),[w,H]=Ee.useState(null);async function B(G){G.preventDefault(),H(null),y(null),I(!0);try{const ne=[p,_,x,T].map(q=>q.trim()).filter(Boolean),z=await z1({category:l,prompt:d,options:ne,suggestedByNickname:o});y(z.message),h(""),g(""),v(""),E(""),L("")}catch(ne){H(ne instanceof Error?ne.message:"Could not store brainrot question.")}finally{I(!1)}}async function V(G){G.preventDefault(),H(null),y(null),I(!0);try{const ne=await O2({topic:b,message:A});y(ne.message),O("")}catch(ne){H(ne instanceof Error?ne.message:"Could not send note.")}finally{I(!1)}}return m.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"feedback-modal-title",children:m.jsxs("div",{className:"modal-card",children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[m.jsxs("h2",{id:"feedback-modal-title",style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[m.jsx(jp,{size:22,color:"#0d9488"}),"Drop Your Brainrot Question"]}),m.jsx("button",{type:"button",className:"icon-btn",onClick:e,"aria-label":"Close feedback dialog",children:m.jsx(cc,{size:18})})]}),m.jsxs("div",{className:"tabs-row",style:{marginBottom:12},children:[m.jsx("button",{type:"button",className:`tab-btn ${i==="question"?"active":""}`,onClick:()=>{s("question"),H(null),y(null)},children:"Add Brainrot Q"}),m.jsx("button",{type:"button",className:`tab-btn ${i==="note"?"active":""}`,onClick:()=>{s("note"),H(null),y(null)},children:"General Feedback"})]}),R&&m.jsx("div",{className:"success-box",children:R}),w&&m.jsx("div",{className:"error-box",children:w}),i==="question"?m.jsxs("form",{onSubmit:B,children:[m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-q-cat",className:"field-label",children:"Category"}),m.jsx("select",{id:"fb-q-cat",className:"select",value:l,onChange:G=>u(G.target.value),children:w1.map(G=>m.jsx("option",{value:G,children:G},G))})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-q-prompt",className:"field-label",children:"Your Brainrot Question (10–260 chars)"}),m.jsx("textarea",{id:"fb-q-prompt",className:"textarea",rows:3,value:d,onChange:G=>h(G.target.value),placeholder:"Write a funny Mepco question...",maxLength:260,required:!0})]}),m.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-opt-a",className:"field-label",children:"Option A"}),m.jsx("input",{id:"fb-opt-a",className:"input",value:p,onChange:G=>g(G.target.value),maxLength:100})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-opt-b",className:"field-label",children:"Option B"}),m.jsx("input",{id:"fb-opt-b",className:"input",value:_,onChange:G=>v(G.target.value),maxLength:100})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-opt-c",className:"field-label",children:"Option C"}),m.jsx("input",{id:"fb-opt-c",className:"input",value:x,onChange:G=>E(G.target.value),maxLength:100})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-opt-d",className:"field-label",children:"Option D"}),m.jsx("input",{id:"fb-opt-d",className:"input",value:T,onChange:G=>L(G.target.value),maxLength:100})]})]}),m.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"Close"}),m.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:C,children:[m.jsx(Xp,{size:16}),C?"Saving...":"Save Question"]})]})]}):m.jsxs("form",{onSubmit:V,children:[m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-topic",className:"field-label",children:"Topic"}),m.jsxs("select",{id:"fb-topic",className:"select",value:b,onChange:G=>M(G.target.value),children:[m.jsx("option",{value:"Content / Tone Check",children:"Content / Tone Check"}),m.jsx("option",{value:"Factual Correction",children:"Factual Correction"}),m.jsx("option",{value:"Nickname Report",children:"Nickname Report"}),m.jsx("option",{value:"Bug / Mobile Layout",children:"Bug / Mobile Layout"})]})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"fb-msg",className:"field-label",children:"Details (5–400 chars)"}),m.jsx("textarea",{id:"fb-msg",className:"textarea",rows:4,value:A,onChange:G=>O(G.target.value),placeholder:"Tell us what needs updating...",maxLength:400,required:!0})]}),m.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"Close"}),m.jsxs("button",{type:"submit",className:"btn btn-orange",disabled:C,children:[m.jsx(Xp,{size:16}),C?"Sending...":"Send Note"]})]})]})]})})}function wR({packs:o,avatars:e,currentPlayerId:i}){const[s,l]=Ee.useState("weekly"),[u,d]=Ee.useState("all"),[h,p]=Ee.useState([]),[g,_]=Ee.useState(""),[v,x]=Ee.useState(!0),[E,T]=Ee.useState(null),[L,b]=Ee.useState(null),M=o.filter(H=>H.scored),A=Ee.useCallback(async()=>{x(!0),b(null);try{const H=await Wp(s,u);p(H.entries),_(H.resetLabel)}catch(H){b(H instanceof Error?H.message:"Could not load leaderboard.")}finally{x(!1)}},[s,u]);Ee.useEffect(()=>{A()},[A]);async function O(H){T(null);try{const B=await U2(H.playerId,`Reported from leaderboard (${H.nickname})`);T(B.message),await A()}catch(B){b(B instanceof Error?B.message:"Could not submit report.")}}const C=h[0],I=h[1],R=h[2],y=h.slice(3),w=(H,B)=>{if(!H)return m.jsx("div",{});const V=e.find(G=>G.id===H.avatarId);return m.jsxs("div",{className:`podium-col p${B}`,children:[m.jsx("div",{className:"podium-avatar",children:(V==null?void 0:V.emoji)||"🦊"}),m.jsx("div",{className:"podium-name",children:H.nickname}),m.jsxs("div",{className:"podium-xp",children:[H.score," XP"]}),m.jsx("div",{className:`podium-block b${B}`,children:B})]})};return m.jsxs("div",{className:"card",children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[m.jsxs("div",{className:"lb-header-ribbon",style:{marginBottom:0},children:[m.jsx("span",{children:"👑"}),m.jsx("span",{children:"Leaderboard"}),m.jsx("span",{children:"🏆"})]}),m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void A(),disabled:v,children:[m.jsx(r2,{size:15}),"Refresh"]})]}),m.jsx("p",{style:{margin:"10px 0 14px",color:"var(--text-muted)",fontSize:"0.88rem"},children:g||"Server-verified scored modes only — Vibe Check is unranked."}),m.jsx("div",{className:"tabs-row",children:["daily","weekly","all-time"].map(H=>m.jsx("button",{type:"button",className:`tab-btn ${s===H?"active":""}`,onClick:()=>l(H),children:H==="daily"?"Daily":H==="weekly"?"Weekly":"All-Time"},H))}),m.jsxs("div",{className:"field",style:{maxWidth:320},children:[m.jsx("label",{htmlFor:"lb-pack-filter",className:"field-label",children:"Quiz Pack"}),m.jsxs("select",{id:"lb-pack-filter",className:"select",value:u,onChange:H=>d(H.target.value),children:[m.jsx("option",{value:"all",children:"All Scored Packs"}),M.map(H=>m.jsx("option",{value:H.id,children:H.title},H.id))]})]}),E&&m.jsx("div",{className:"success-box",children:E}),L&&m.jsx("div",{className:"error-box",children:L}),v?m.jsx("p",{style:{color:"var(--text-muted)"},children:"Loading rankings..."}):h.length===0?m.jsx("div",{style:{padding:24,borderRadius:16,border:"2px dashed var(--border-strong)",textAlign:"center",color:"var(--text-muted)"},children:"No verified scores yet in this window. Play Mepco Lore or 60-Second Brainrot to take #1!"}):m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"podium-stage",children:[w(I,2),w(C,1),w(R,3)]}),m.jsx("div",{className:"lb-list",children:(y.length>0?y:h).map(H=>{const B=e.find(G=>G.id===H.avatarId),V=i&&H.playerId===i;return m.jsxs("div",{className:`lb-row ${H.rank===1?"rank-1":""}`,children:[m.jsxs("div",{className:"lb-left",children:[m.jsxs("span",{className:"rank-badge",children:["#",H.rank]}),m.jsx("span",{style:{fontSize:"1.45rem"},children:(B==null?void 0:B.emoji)||"🦫"}),m.jsxs("div",{style:{minWidth:0},children:[m.jsxs("div",{style:{fontWeight:800,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[H.nickname," ",V?m.jsx("span",{style:{color:"var(--teal)"},children:"(You)"}):null]}),m.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:H.packTitle})]})]}),m.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexShrink:0},children:[m.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[H.score," XP"]}),m.jsx("button",{type:"button",className:"icon-btn",title:"Report inappropriate nickname","aria-label":`Report nickname ${H.nickname}`,onClick:()=>void O(H),children:m.jsx(U1,{size:14})})]})]},H.entryId)})})]})]})}const of=["Campus Trails ’27 presents...","A locked shutter. A missing weekend note. A midnight corridor rumour.","Every break hides a campus mystery only true Mepco minds can decode.","Welcome to CT Brainrot Arcade — Mepco life in mini-games."];function RR({onEnter:o}){const[e,i]=Ee.useState(1);Ee.useEffect(()=>{const l=[];for(let u=2;u<=of.length;u+=1){const d=window.setTimeout(()=>{i(u)},(u-1)*900);l.push(d)}return()=>l.forEach(u=>window.clearTimeout(u))},[]);const s=e>=of.length;return m.jsx("div",{className:"opening-screen",children:m.jsxs("div",{className:"opening-inner",children:[m.jsx("div",{className:"opening-lines",children:of.slice(0,e).map((l,u)=>m.jsx("p",{className:`opening-line ${u===of.length-1?"opening-line-hero":""}`,children:l},l))}),m.jsx("div",{className:"opening-actions",children:m.jsxs("button",{type:"button",className:"btn btn-lime",onClick:o,children:[s?"Enter Arcade":"Skip & Enter",m.jsx(Mb,{size:18})]})})]})})}function NR({avatars:o,player:e,required:i=!1,onSave:s,onClose:l}){const[u,d]=Ee.useState((e==null?void 0:e.nickname)||""),[h,p]=Ee.useState((e==null?void 0:e.avatarId)||""),[g,_]=Ee.useState(e?e.publicDisplayOptIn:!0),[v,x]=Ee.useState(!1),[E,T]=Ee.useState(null),L=u.trim().length>=2&&!!h&&!v;async function b(M){if(M.preventDefault(),!h){T("Pick your funny character avatar first!");return}T(null),x(!0);try{const A=await R2({id:e==null?void 0:e.id,playerToken:e==null?void 0:e.playerToken,nickname:u,avatarId:h,publicDisplayOptIn:g});s(A.player,A.completedPackIds||[]),l()}catch(A){T(A instanceof Error?A.message:"Could not save player profile.")}finally{x(!1)}}return m.jsx("div",{className:"modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:m.jsxs("div",{className:"modal-card",children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[m.jsx("h2",{id:"profile-modal-title",style:{margin:0},children:i?"Pick Name & Character":"Edit Player Pass"}),!i&&m.jsx("button",{type:"button",className:"icon-btn",onClick:l,"aria-label":"Close profile dialog",children:m.jsx(cc,{size:18})})]}),m.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",marginTop:0},children:"Both a nickname and a funny character avatar are required to start playing. No roll number or email needed!"}),E&&m.jsx("div",{className:"error-box",children:E}),m.jsxs("form",{onSubmit:b,children:[m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"guest-nickname",className:"field-label",children:"1. Your Nickname *"}),m.jsx("input",{id:"guest-nickname",className:"input",value:u,onChange:M=>d(M.target.value),placeholder:"e.g. CapybaraKing, LastBenchPro",maxLength:20,required:!0,autoFocus:!0})]}),m.jsxs("div",{className:"field",children:[m.jsx("span",{className:"field-label",children:"2. Pick Your Funny Avatar *"}),m.jsx("div",{className:"avatar-grid",children:o.map(M=>m.jsxs("button",{type:"button",className:`avatar-choice ${h===M.id?"active":""}`,onClick:()=>p(M.id),children:[m.jsx("span",{style:{fontSize:"1.65rem"},children:M.emoji}),m.jsx("span",{children:M.label})]},M.id))})]}),m.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"10px 12px",borderRadius:12,background:"#f0fdfa",border:"2px solid #99f6e4",marginBottom:16,cursor:"pointer",fontSize:"0.86rem"},children:[m.jsx("input",{type:"checkbox",checked:g,onChange:M=>_(M.target.checked),style:{marginTop:3}}),m.jsxs("span",{children:[m.jsx("strong",{children:"Show my nickname on the scored leaderboard"}),m.jsx("br",{}),m.jsx("span",{style:{color:"var(--text-muted)"},children:"Unranked Vibe Check scores never show on the leaderboard."})]})]}),m.jsxs("div",{style:{display:"flex",gap:10,justifyContent:"flex-end"},children:[!i&&m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:l,children:"Cancel"}),m.jsxs("button",{type:"submit",className:"btn btn-lime",disabled:!L,children:[m.jsx(d2,{size:18}),v?"Saving...":i?"Lock In & Play!":"Save Character"]})]})]})]})})}const DR=Array.from({length:10});function LR({attemptId:o,attemptToken:e,pack:i,soundEnabled:s,onComplete:l,onExit:u}){const[d,h]=Ee.useState(0),[p,g]=Ee.useState([]),[_,v]=Ee.useState(null),[x,E]=Ee.useState(0),[T,L]=Ee.useState(0),[b,M]=Ee.useState(0),[A,O]=Ee.useState(!1),[C,I]=Ee.useState(!1),[R,y]=Ee.useState(null),[w,H]=Ee.useState(i.durationSeconds??0),B=Ee.useRef(!1),V=Ee.useRef(p);V.current=p;const G=i.questions[d],ne=d>=i.questions.length-1,z=Math.round((d+(_?1:0))/i.questions.length*100),q=Ee.useCallback(async()=>{if(!B.current){B.current=!0,I(!0),y(null);try{const te=await L2(o,{attemptToken:e,submittedAnswers:V.current});Hi(s,"finish"),l(te.result,te.completedPackIds||[])}catch(te){B.current=!1,I(!1),y(te instanceof Error?te.message:"Could not finish quiz round.")}}},[o,e,l,s]);Ee.useEffect(()=>{if(!i.timed||!i.durationSeconds)return;const te=window.setInterval(()=>{H(Z=>Z<=1?(window.clearInterval(te),q(),0):Z-1)},1e3);return()=>window.clearInterval(te)},[i.timed,i.durationSeconds,q]);const j=Ee.useCallback(async te=>{if(!(!G||_||A||C)){O(!0),y(null);try{const Z=await D2(o,{attemptToken:e,questionId:G.id,optionId:te});if(g(ce=>[...ce,{questionId:G.id,optionId:te}]),v(Z),i.scored){if(Z.isCorrect){const ce=100+(Z.speedBonus||0);E(Se=>Se+ce),L(ce),M(Se=>Se+1)}Hi(s,Z.isCorrect?"correct":"miss")}else Hi(s,"tap")}catch(Z){y(Z instanceof Error?Z.message:"Could not record answer.")}finally{O(!1)}}},[o,e,_,C,i.scored,G,s,A]),X=Ee.useCallback(()=>{!_||C||(ne?q():(h(te=>te+1),v(null)))},[_,q,C,ne]);return Ee.useEffect(()=>{function te(Z){if(!G)return;const ce=Z.key.toLowerCase();if(_)ce==="enter"&&(Z.preventDefault(),X());else{const Se={1:0,2:1,3:2,4:3,a:0,b:1,c:2,d:3};if(ce in Se){const Ie=G.options[Se[ce]];Ie&&(Z.preventDefault(),j(Ie.id))}}}return window.addEventListener("keydown",te),()=>window.removeEventListener("keydown",te)},[_,X,j,G]),G?m.jsxs("div",{className:"quiz-shell",children:[m.jsxs("div",{className:"quiz-top-hud",children:[m.jsx("button",{type:"button",className:"icon-btn",onClick:u,"aria-label":"Exit quiz",children:m.jsx(cc,{size:18})}),m.jsx("div",{className:"progress-track",role:"progressbar","aria-valuenow":z,"aria-valuemin":0,"aria-valuemax":100,children:m.jsx("div",{className:"progress-fill",style:{width:`${z}%`}})}),i.scored&&m.jsxs("span",{className:"live-score-pill",children:["⭐ ",x,b>0&&T>0&&m.jsxs("span",{className:"score-pop",children:["+",T,"!"]},b)]}),i.timed&&m.jsxs("span",{className:`timer-pill ${w<=10?"urgent":""}`,"aria-live":"polite",children:[m.jsx(Bb,{size:15}),w,"s"]})]}),m.jsxs("div",{className:"level-banner",children:[m.jsxs("div",{children:[m.jsx("span",{className:"tag-pill",style:{background:"#dcfce7",borderColor:"#86efac",color:"#166534",marginBottom:4},children:i.scored?"Scored • Speed Bonus On":"Chill Vibe Check"}),m.jsx("div",{className:"font-display",style:{fontSize:"1.2rem",fontWeight:700},children:i.title})]}),m.jsx("div",{className:"level-badge-tile",style:{background:`${i.accent}22`},children:i.icon})]}),R&&m.jsx("div",{className:"error-box",children:R}),m.jsxs("div",{className:"notebook-card",children:[m.jsx("div",{className:"binder-holes","aria-hidden":"true",children:DR.map((te,Z)=>m.jsx("span",{className:"binder-dot"},Z))}),m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[m.jsxs("span",{style:{fontSize:"0.78rem",fontWeight:800,color:"var(--purple)",letterSpacing:"0.05em",textTransform:"uppercase"},children:["QUESTION ",String(d+1).padStart(2,"0")," OF ",String(i.questions.length).padStart(2,"0")]}),m.jsx("span",{className:"tag-pill",children:G.tag})]}),m.jsx("h2",{style:{margin:"0 0 6px",fontSize:"clamp(1.22rem, 3.2vw, 1.5rem)",lineHeight:1.3},children:G.prompt}),m.jsx("div",{className:"option-list",children:G.options.map(te=>{const Z=(_==null?void 0:_.selectedOptionId)===te.id,ce=!!(_&&i.scored&&_.correctOptionId===te.id),Se=!!(_&&i.scored&&Z&&_.isCorrect===!1);let Ie="option-btn";return ce?Ie+=" correct":Se?Ie+=" incorrect":Z&&(Ie+=" selected"),m.jsxs("button",{type:"button",className:Ie,disabled:!!_||A||C,onClick:()=>j(te.id),children:[m.jsx("span",{children:te.label}),ce&&m.jsx(Ob,{size:20,color:"#059669"}),Se&&m.jsx(zb,{size:20,color:"#dc2626"})]},te.id)})}),_&&m.jsxs("div",{className:`feedback-banner ${i.scored?_.isCorrect?"is-correct":"is-miss":""}`,"aria-live":"polite",children:[m.jsx(P1,{size:18,style:{flexShrink:0}}),m.jsxs("span",{children:[_.feedback,i.scored&&_.isCorrect&&m.jsxs("strong",{children:[" ","(+100",_.speedBonus?` +${_.speedBonus} speed ⚡`:"",")"]})]})]})]},G.id),_&&m.jsx("div",{style:{marginTop:14},children:m.jsx("button",{type:"button",className:"btn btn-lime",style:{width:"100%",minHeight:52,fontSize:"1.05rem"},onClick:X,disabled:C,children:C?"Finishing...":ne?"See Result":"Continue"})})]}):null}function Er(o,e,i,s,l,u){o.beginPath(),o.moveTo(e+u,i),o.arcTo(e+s,i,e+s,i+l,u),o.arcTo(e+s,i+l,e,i+l,u),o.arcTo(e,i+l,e,i,u),o.arcTo(e,i,e+s,i,u),o.closePath()}function UR(o,e,i,s,l,u){const d=e.split(" ");let h="",p=s;for(const g of d){const _=h?`${h} ${g}`:g;o.measureText(_).width>l&&h?(o.fillText(h,i,p),h=g,p+=u):h=_}h&&o.fillText(h,i,p)}function OR(o,e,i){const s=document.createElement("canvas");s.width=960,s.height=540;const l=s.getContext("2d");if(!l)return"";l.fillStyle="#f3f6fc",l.fillRect(0,0,960,540),l.fillStyle="#cbd5e1",Er(l,32,38,896,474,28),l.fill(),l.fillStyle="#ffffff",Er(l,32,30,896,474,28),l.fill(),l.strokeStyle="#cbd5e1",l.lineWidth=3,Er(l,32,30,896,474,28),l.stroke(),l.fillStyle="#1e293b";for(let u=0;u<12;u+=1)l.beginPath(),l.arc(82+u*72,62,6,0,Math.PI*2),l.fill();return l.fillStyle="#fef3c7",Er(l,64,92,390,38,12),l.fill(),l.fillStyle="#92400e",l.font="800 17px sans-serif",l.fillText("CAMPUS TRAILS '27 • CT BRAINROT ARCADE",82,117),l.fillStyle="#0d9488",l.font="700 22px sans-serif",l.fillText(`CATastrophe • ${o.packTitle}`,64,162),l.font="700 54px sans-serif",l.fillText(o.archetype.badge,64,232),l.fillStyle="#0f172a",l.font="800 38px sans-serif",l.fillText(o.archetype.title,140,226),l.fillStyle="#475569",l.font="600 22px sans-serif",UR(l,o.archetype.description,64,280,550,30),l.fillStyle="#f8fafc",Er(l,646,152,248,210,22),l.fill(),l.strokeStyle=o.archetype.accent||"#f97316",l.lineWidth=3,Er(l,646,152,248,210,22),l.stroke(),o.scored&&o.scoreBreakdown?(l.fillStyle="#64748b",l.font="800 16px sans-serif",l.fillText("VERIFIED SCORE",678,194),l.fillStyle="#d97706",l.font="800 54px sans-serif",l.fillText(String(o.scoreBreakdown.totalScore),678,258),l.fillStyle="#0d9488",l.font="700 20px sans-serif",l.fillText(`${o.correctCount??0}/${o.totalQuestions} spot-on`,678,302),o.leaderboardRank&&(l.fillStyle="#ea580c",l.font="800 18px sans-serif",l.fillText(`Rank #${o.leaderboardRank}`,678,336))):(l.fillStyle="#7c3aed",l.font="800 16px sans-serif",l.fillText("CHILL VIBE CHECK",678,198),l.fillStyle="#0f172a",l.font="800 32px sans-serif",l.fillText("100% Pure",678,256),l.fillText("Campus Aura",678,296),l.fillStyle="#64748b",l.font="600 16px sans-serif",l.fillText("Unranked warmup mode",678,336)),l.fillStyle="#f1f5f9",Er(l,64,404,830,68,16),l.fill(),l.font="600 30px sans-serif",l.fillText((e==null?void 0:e.emoji)||"🦫",86,448),l.fillStyle="#0f172a",l.font="800 24px sans-serif",l.fillText(i,138,446),l.fillStyle="#64748b",l.font="600 17px sans-serif",l.fillText("Unofficial Student Arcade • Scan & Play CATastrophe",440,445),s.toDataURL("image/png")}function PR({result:o,avatars:e,onReplay:i,onGoArena:s,onGoLeaderboard:l}){var T,L;const[u,d]=Ee.useState(!1),[h,p]=Ee.useState(!1),g=e.find(b=>{var M;return b.id===((M=o.player)==null?void 0:M.avatarId)})||e[0],_=(T=o.player)!=null&&T.publicDisplayOptIn?o.player.nickname:"Guest Explorer",v=o.scored&&o.scoreBreakdown?`${o.archetype.badge} I got "${o.archetype.title}" on CATastrophe (${o.packTitle}) with ${o.scoreBreakdown.totalScore} XP! Played as ${_} on CT Brainrot Arcade.`:`${o.archetype.badge} My Mepco Vibe Check is "${o.archetype.title}" on CATastrophe! Played as ${_} on CT Brainrot Arcade.`;async function x(){try{await navigator.clipboard.writeText(v),d(!0),window.setTimeout(()=>d(!1),2200)}catch{}}function E(){const b=OR(o,g,_);if(!b)return;const M=document.createElement("a");M.href=b,M.download=`ct-brainrot-${o.packId}.png`,M.click()}return m.jsx("div",{className:"quiz-shell",children:m.jsxs("div",{className:"card",children:[m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:10},children:[m.jsxs("span",{className:"tag-pill",style:{background:"#f0fdfa",borderColor:"#5eead4",color:"#0f766e"},children:[m.jsx(Eb,{size:14})," Round Complete"]}),m.jsx("span",{className:o.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:o.scored?"Verified Server Score":"Unranked Warmup"}),o.leaderboardRank&&m.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[m.jsx(Fo,{size:14})," Rank #",o.leaderboardRank]})]}),m.jsxs("div",{className:"share-card-preview",children:[m.jsx("div",{style:{fontSize:"0.75rem",fontWeight:800,color:"var(--teal)",letterSpacing:"0.05em"},children:"CAMPUS TRAILS '27 • RESULT CARD"}),m.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,marginTop:12,flexWrap:"wrap"},children:[m.jsx("div",{style:{width:66,height:66,borderRadius:18,background:"#ffffff",border:`3px solid ${o.archetype.accent}`,display:"grid",placeItems:"center",fontSize:"2.1rem"},children:o.archetype.badge}),m.jsxs("div",{style:{flex:1,minWidth:200},children:[m.jsx("div",{style:{fontSize:"0.84rem",color:"var(--text-muted)",fontWeight:700},children:o.packTitle}),m.jsx("h2",{style:{margin:"2px 0 4px",fontSize:"clamp(1.4rem, 4vw, 1.9rem)"},children:o.archetype.title}),m.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:o.archetype.description})]})]}),o.scored&&o.scoreBreakdown?m.jsxs("div",{className:"score-breakdown-grid",children:[m.jsxs("div",{className:"stat-tile",children:[m.jsx("div",{className:"stat-label",children:"Total XP"}),m.jsx("div",{className:"stat-val",style:{color:"#d97706"},children:o.scoreBreakdown.totalScore})]}),m.jsxs("div",{className:"stat-tile",children:[m.jsxs("div",{className:"stat-label",children:["Correct (",o.correctCount,"/",o.totalQuestions,")"]}),m.jsxs("div",{className:"stat-val",style:{color:"var(--teal)"},children:["+",o.scoreBreakdown.answerPoints]})]}),m.jsxs("div",{className:"stat-tile",children:[m.jsx("div",{className:"stat-label",children:"Completion"}),m.jsxs("div",{className:"stat-val",style:{color:"#16a34a"},children:["+",o.scoreBreakdown.completionPoints]})]}),m.jsxs("div",{className:"stat-tile",children:[m.jsx("div",{className:"stat-label",children:"Speed Bonus"}),m.jsxs("div",{className:"stat-val",style:{color:"var(--orange)"},children:["+",o.scoreBreakdown.speedBonus]})]})]}):m.jsxs("div",{style:{marginTop:14,padding:"11px 13px",borderRadius:12,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#581c87",fontSize:"0.88rem",fontWeight:600},children:[m.jsx("strong",{children:"Just for laughs:"})," Vibe Check keeps things chill and unranked — try Mepco Lore or 60s Brainrot for leaderboard XP!"]}),m.jsxs("div",{style:{marginTop:14,paddingTop:12,borderTop:"2px dashed #cbd5e1",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,fontSize:"0.88rem"},children:[m.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:800},children:[m.jsx("span",{style:{fontSize:"1.3rem"},children:(g==null?void 0:g.emoji)||"🦫"}),m.jsx("span",{children:_})]}),m.jsx("span",{style:{color:"var(--text-muted)",fontSize:"0.8rem",fontWeight:600},children:(L=o.player)!=null&&L.publicDisplayOptIn?"Shown on leaderboard (opt-in)":"Privacy mode: hidden"})]})]}),m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginBottom:14},children:[m.jsxs("button",{type:"button",className:"btn btn-lime",onClick:E,children:[m.jsx(kb,{size:18}),"Download Card"]}),m.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:x,children:[u?m.jsx(L1,{size:18}):m.jsx(Hb,{size:18}),u?"Copied!":"Copy Text"]}),m.jsxs("button",{type:"button",className:"btn btn-orange",onClick:()=>i(o.packId),children:[m.jsx(Bo,{size:18}),"Play Again"]}),o.scored&&m.jsxs("button",{type:"button",className:"btn btn-purple",onClick:l,children:[m.jsx(Fo,{size:18}),"Leaderboard"]}),m.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"All Packs"})]}),m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>p(b=>!b),children:[h?m.jsx(Lb,{size:16}):m.jsx(Nb,{size:16}),h?"Hide Breakdown":`Review ${o.questionReviews.length} Questions`]}),h&&m.jsx("div",{style:{display:"grid",gap:8,marginTop:12},children:o.questionReviews.map((b,M)=>m.jsxs("div",{style:{padding:"10px 13px",borderRadius:12,background:"#f8fafc",border:"2px solid var(--border-card)",fontSize:"0.9rem"},children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:3},children:[m.jsxs("strong",{children:["Question #",M+1]}),o.scored&&m.jsx("span",{style:{fontWeight:800,color:b.isCorrect?"#16a34a":"#dc2626"},children:b.isCorrect?`✓ Spot on (+100${b.speedBonus?` +${b.speedBonus}⚡`:""})`:"✗ Missed (0)"})]}),m.jsx("div",{style:{color:"var(--text-muted)",fontWeight:600},children:b.feedback})]},b.questionId))})]})})}const R1=["Canteen & Store Chronicles","Operation: Weekend Escape","Office Quest — Forms & OD","Fest & Event Mode","Hostel Chronicles","CAT & Study-Holiday Survival","Last Wednesday Feast"];function zR({defaultNickname:o}){const[e,i]=Ee.useState(R1[0]),[s,l]=Ee.useState(""),[u,d]=Ee.useState(""),[h,p]=Ee.useState(""),[g,_]=Ee.useState(""),[v,x]=Ee.useState(""),[E,T]=Ee.useState(o||""),[L,b]=Ee.useState(!1),[M,A]=Ee.useState(null),[O,C]=Ee.useState(null);async function I(R){R.preventDefault(),C(null),A(null),b(!0);try{const y=[u,h,g,v].map(H=>H.trim()).filter(Boolean),w=await z1({category:e,prompt:s,options:y,suggestedByNickname:E.trim()||void 0});A(w.message),l(""),d(""),p(""),_(""),x("")}catch(y){C(y instanceof Error?y.message:"Could not submit question idea.")}finally{b(!1)}}return m.jsxs("div",{className:"card",style:{maxWidth:700,margin:"0 auto"},children:[m.jsx("h2",{style:{marginTop:0},children:"Suggest a Campus Question"}),m.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,padding:"12px 14px",borderRadius:14,background:"#f3e8ff",border:"2px solid #d8b4fe",color:"#4c1d95",marginBottom:16,fontSize:"0.88rem"},children:[m.jsx(O1,{size:18,style:{marginTop:2,flexShrink:0,color:"#7c3aed"}}),m.jsxs("div",{children:[m.jsx("strong",{children:"Moderated Queue:"})," Submissions stay private until reviewed by Campus Trails student editors. Keep jokes focused on shared situations — never name real staff or students, and never include roll numbers or private details."]})]}),M&&m.jsx("div",{className:"success-box",children:M}),O&&m.jsx("div",{className:"error-box",children:O}),m.jsxs("form",{onSubmit:I,children:[m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"sub-cat",className:"field-label",children:"Campus World / Category"}),m.jsx("select",{id:"sub-cat",className:"select",value:e,onChange:R=>i(R.target.value),children:R1.map(R=>m.jsx("option",{value:R,children:R},R))})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"sub-prompt",className:"field-label",children:"Question Prompt (10–260 chars)"}),m.jsx("textarea",{id:"sub-prompt",className:"textarea",rows:3,value:s,onChange:R=>l(R.target.value),placeholder:"e.g. You spot the last ₹15 bun cake in the store rack. What is your move?",maxLength:260,required:!0})]}),m.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:10},children:[m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"sub-a",className:"field-label",children:"Option A (optional)"}),m.jsx("input",{id:"sub-a",className:"input",value:u,onChange:R=>d(R.target.value),maxLength:100})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"sub-b",className:"field-label",children:"Option B (optional)"}),m.jsx("input",{id:"sub-b",className:"input",value:h,onChange:R=>p(R.target.value),maxLength:100})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"sub-c",className:"field-label",children:"Option C (optional)"}),m.jsx("input",{id:"sub-c",className:"input",value:g,onChange:R=>_(R.target.value),maxLength:100})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"sub-d",className:"field-label",children:"Option D (optional)"}),m.jsx("input",{id:"sub-d",className:"input",value:v,onChange:R=>x(R.target.value),maxLength:100})]})]}),m.jsxs("div",{className:"field",children:[m.jsx("label",{htmlFor:"sub-nick",className:"field-label",children:"Credit Nickname (optional, never required)"}),m.jsx("input",{id:"sub-nick",className:"input",value:E,onChange:R=>T(R.target.value),placeholder:"Anonymous Student",maxLength:20})]}),m.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:L,children:[m.jsx(Xp,{size:18}),L?"Submitting...":"Send to Review Queue"]})]})]})}const N1="ct_brainrot_guest_player_v2";function IR(){const[o,e]=Ee.useState(!0),[i,s]=Ee.useState("hub"),[l,u]=Ee.useState([]),[d,h]=Ee.useState([]),[p,g]=Ee.useState(""),[_,v]=Ee.useState([]),[x,E]=Ee.useState(()=>{try{const ee=localStorage.getItem(N1);if(!ee)return null;const re=JSON.parse(ee);return re!=null&&re.nickname&&(re!=null&&re.avatarId)?re:null}catch{return null}}),[T,L]=Ee.useState(!1),[b,M]=Ee.useState(!1),[A,O]=Ee.useState(!1),[C,I]=Ee.useState(null),[R,y]=Ee.useState(!1),[w,H]=Ee.useState(!1),[B,V]=Ee.useState(!1),[G,ne]=Ee.useState(null),[z,q]=Ee.useState(null),[j,X]=Ee.useState(null),[te,Z]=Ee.useState(null),ce=Ee.useCallback(async()=>{try{const ee=await Wp("weekly","all");v(ee.entries.slice(0,3))}catch{}},[]),Se=Ee.useCallback(async()=>{try{const ee=await A_();u(ee.packs)}catch{}},[]);Ee.useEffect(()=>{async function ee(){try{const[re,Ue,$e]=await Promise.all([w2(),A_(),Wp("weekly","all")]);h(re.avatars),g(re.disclaimer),u(Ue.packs),v($e.entries.slice(0,3))}catch(re){Z(re instanceof Error?re.message:"Failed to load arcade data.")}}ee()},[]);const Ie=!!(x!=null&&x.id&&x.nickname&&d.length>0&&d.some(ee=>ee.id===x.avatarId));function lt(ee){E(ee);try{localStorage.setItem(N1,JSON.stringify(ee))}catch{}if(C){const re=C;I(null),P(re,ee.id)}else R&&(y(!1),s("campusrun"),window.scrollTo({top:0,behavior:"smooth"}))}async function P(ee,re){Z(null),X(ee);try{Hi(T,"tap");const Ue=await N2({playerId:re,packId:ee});ne({attemptId:Ue.attemptId,attemptToken:Ue.attemptToken,pack:Ue.pack}),q(null),s("play"),window.scrollTo({top:0,behavior:"smooth"})}catch(Ue){Z(Ue instanceof Error?Ue.message:"Could not launch quiz pack.")}finally{X(null)}}function se(ee){if(!Ie||!x){I(ee),y(!1),O(!0),M(!0);return}P(ee,x.id)}function Te(){if(!Ie||!x){y(!0),I(null),O(!0),M(!0);return}be("campusrun")}async function De(ee){q(ee),ne(null),s("result"),window.scrollTo({top:0,behavior:"smooth"}),await ce()}function be(ee){Hi(T,"tap"),Z(null),s(ee),window.scrollTo({top:0,behavior:"smooth"})}const Be=d.find(ee=>ee.id===(x==null?void 0:x.avatarId));return o?m.jsx(RR,{onEnter:()=>{e(!1),window.scrollTo({top:0})}}):m.jsxs("div",{className:"app-shell",children:[m.jsx("header",{className:"topbar",children:m.jsxs("div",{className:"container topbar-inner",children:[m.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[m.jsx("button",{type:"button",className:"brand-logo",onClick:()=>V(!0),"aria-label":"Arcade Icon",style:{cursor:"pointer"},children:"🕹️"}),m.jsx("button",{type:"button",className:"brand-btn",onClick:()=>be("hub"),children:m.jsxs("span",{children:[m.jsx("div",{className:"brand-title",children:"CT Brainrot Arcade"}),m.jsx("div",{className:"brand-sub",children:"Campus Trails '27"})]})})]}),m.jsxs("nav",{className:"nav-links","aria-label":"Primary Navigation",children:[m.jsxs("button",{type:"button",className:`nav-pill ${i==="hub"?"active":""}`,onClick:()=>be("hub"),children:[m.jsx(T_,{size:15})," Home"]}),m.jsxs("button",{type:"button",className:`nav-pill ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>be("arena"),children:[m.jsx(E_,{size:15})," Quizzes"]}),m.jsxs("button",{type:"button",className:`nav-pill ${i==="campusrun"?"active":""}`,onClick:Te,children:[m.jsx(up,{size:15})," Campus Run"]}),m.jsxs("button",{type:"button",className:`nav-pill ${i==="leaderboard"?"active":""}`,onClick:()=>be("leaderboard"),children:[m.jsx(Fo,{size:15})," Ranks"]}),m.jsxs("button",{type:"button",className:`nav-pill ${i==="submit"?"active":""}`,onClick:()=>be("submit"),children:[m.jsx(jp,{size:15})," Suggest"]})]}),m.jsxs("div",{className:"topbar-actions",children:[m.jsx("button",{type:"button",className:"icon-btn",onClick:()=>L(ee=>!ee),"aria-label":T?"Mute arcade sounds":"Enable arcade sounds",title:T?"Sound On":"Sound Muted",children:T?m.jsx(S2,{size:17,color:"#0d9488"}):m.jsx(M2,{size:17})}),m.jsxs("button",{type:"button",className:"profile-chip",onClick:()=>{O(!1),I(null),M(!0)},title:"Set name & character avatar",children:[m.jsx("span",{children:(Be==null?void 0:Be.emoji)||"🎭"}),m.jsx("span",{className:"profile-chip-name",children:Ie?x==null?void 0:x.nickname:"Pick Avatar"})]})]})]})}),m.jsx("main",{className:"main-content",children:m.jsxs("div",{className:"container",children:[te&&m.jsx("div",{className:"error-box",children:te}),i==="hub"&&m.jsxs(m.Fragment,{children:[m.jsxs("section",{className:"hero-card",children:[m.jsxs("div",{className:"hero-badge",children:[m.jsx(P1,{size:13})," Campus Trails '27 Sidequest"]}),m.jsx("h1",{className:"hero-title",children:"Mepco Life, Mini-Game Style."}),m.jsx("p",{className:"hero-sub",children:"Pick your funny character, play shuffled campus quizzes, and earn speed bonus XP!"}),m.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:[m.jsxs("button",{type:"button",className:"btn btn-lime",onClick:()=>be("arena"),children:[m.jsx(Io,{size:18}),"Play CATastrophe"]}),m.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{O(!1),I(null),M(!0)},children:[m.jsx(x2,{size:17}),Ie?`${(Be==null?void 0:Be.emoji)||""} ${x==null?void 0:x.nickname}`:"Pick Name & Avatar"]})]})]}),m.jsxs("section",{className:"tile-strip","aria-label":"Quick Modes",children:[l.map(ee=>m.jsxs("button",{type:"button",className:"mode-tile",onClick:()=>se(ee.id),disabled:j!==null,children:[m.jsx("span",{className:"mode-tile-icon",style:{background:`${ee.accent}22`},children:ee.icon}),m.jsx("span",{children:ee.title})]},ee.id)),m.jsxs("button",{type:"button",className:"mode-tile",onClick:Te,children:[m.jsx("span",{className:"mode-tile-icon",style:{background:"#ffedd5"},children:"🚗"}),m.jsx("span",{children:"Campus Run 3D"})]})]}),m.jsxs("section",{className:"game-grid","aria-label":"Arcade Games",children:[m.jsxs("div",{className:"card game-card game-card-cat",children:[m.jsxs("div",{children:[m.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live Now"}),m.jsx("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:"📝 CATastrophe"}),m.jsxs("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:["3 unique quiz packs: ",m.jsx("strong",{children:"Mepco Vibe Check"}),", ",m.jsx("strong",{children:"Mepco Lore"}),", and ",m.jsx("strong",{children:"60-Second Brainrot"}),"."]})]}),m.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>be("arena"),children:"Choose Quiz Pack"})]}),m.jsxs("div",{className:"card game-card game-card-run",children:[m.jsxs("div",{children:[m.jsx("span",{className:"tag-pill tag-pill-live",style:{marginBottom:8},children:"● Live 3D Game"}),m.jsxs("h2",{style:{margin:"0 0 6px",fontSize:"1.45rem"},children:[m.jsx(up,{size:20,style:{verticalAlign:"text-bottom",marginRight:6}}),"Campus Run 3D"]}),m.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.92rem"},children:"Drive across the 3D Mepco campus map! Free roam landmarks or beat the 6-checkpoint time trial."})]}),m.jsxs("button",{type:"button",className:"btn btn-orange",onClick:Te,children:[m.jsx(Io,{size:17}),"Drive Campus Run 3D"]})]})]}),m.jsxs("section",{className:"card",children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12},children:[m.jsxs("h2",{style:{margin:0,fontSize:"1.2rem",display:"flex",alignItems:"center",gap:8},children:[m.jsx(Fo,{size:20,color:"#d97706"}),"Weekly Top 3"]}),m.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>be("leaderboard"),children:"Full Podium"})]}),_.length===0?m.jsx("p",{style:{color:"var(--text-muted)",margin:0,fontSize:"0.92rem"},children:"No scores yet this week — play Mepco Lore or 60-Second Brainrot to take #1!"}):m.jsx("div",{className:"lb-list",children:_.map(ee=>{const re=d.find(Ue=>Ue.id===ee.avatarId);return m.jsxs("div",{className:`lb-row ${ee.rank===1?"rank-1":""}`,children:[m.jsxs("div",{className:"lb-left",children:[m.jsxs("span",{className:"rank-badge",children:["#",ee.rank]}),m.jsx("span",{style:{fontSize:"1.35rem"},children:(re==null?void 0:re.emoji)||"🦫"}),m.jsxs("div",{children:[m.jsx("div",{style:{fontWeight:800},children:ee.nickname}),m.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:ee.packTitle})]})]}),m.jsxs("span",{className:"tag-pill",style:{background:"#fef3c7",borderColor:"#fcd34d",color:"#92400e"},children:[ee.score," XP"]})]},ee.entryId)})})]})]}),i==="arena"&&m.jsxs("section",{children:[m.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:16},children:[m.jsxs("div",{children:[m.jsx("h1",{style:{margin:"0 0 4px",fontSize:"clamp(1.5rem, 4vw, 2rem)"},children:"Pick a Quiz Pack"}),m.jsx("p",{style:{margin:0,color:"var(--text-muted)",fontSize:"0.94rem"},children:"Questions shuffle every run — pick your character and jump in!"})]}),m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{O(!1),I(null),M(!0)},children:[(Be==null?void 0:Be.emoji)||"🎭"," ",Ie?x==null?void 0:x.nickname:"Pick Name & Avatar"]})]}),m.jsx("div",{className:"pack-grid",children:l.map(ee=>m.jsxs("article",{className:"card pack-card",onClick:()=>{j===null&&se(ee.id)},children:[m.jsxs("div",{children:[m.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12},children:[m.jsx("div",{className:"pack-icon",style:{background:`${ee.accent}20`},children:ee.icon}),m.jsx("span",{className:ee.scored?"tag-pill tag-pill-live":"tag-pill tag-pill-fun",children:ee.scored?"Scored":"Warmup"})]}),m.jsx("h2",{style:{margin:"0 0 4px",fontSize:"1.25rem"},children:ee.title}),m.jsx("div",{style:{color:"var(--teal)",fontWeight:700,fontSize:"0.84rem",marginBottom:8},children:ee.subtitle}),m.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",margin:0},children:ee.description})]}),m.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginTop:8},children:[m.jsxs("span",{className:"tag-pill",children:[ee.questionCount," Qs • ",ee.estimatedTime]}),m.jsxs("button",{type:"button",className:"btn btn-lime btn-sm",onClick:re=>{re.stopPropagation(),se(ee.id)},disabled:j!==null,children:[m.jsx(Io,{size:15}),j===ee.id?"Loading...":"Play"]})]})]},ee.id))})]}),i==="play"&&G&&m.jsx(LR,{attemptId:G.attemptId,attemptToken:G.attemptToken,pack:G.pack,soundEnabled:T,onComplete:ee=>void De(ee),onExit:()=>be("arena")}),i==="result"&&z&&m.jsx(PR,{result:z,avatars:d,onReplay:ee=>se(ee),onGoArena:()=>be("arena"),onGoLeaderboard:()=>be("leaderboard")}),i==="campusrun"&&x&&m.jsx(AR,{player:x,avatars:d,soundEnabled:T,onExit:()=>be("hub")}),i==="leaderboard"&&m.jsx(wR,{packs:l,avatars:d,currentPlayerId:x==null?void 0:x.id}),i==="submit"&&m.jsx(zR,{defaultNickname:x==null?void 0:x.nickname})]})}),m.jsx("footer",{className:"footer",children:m.jsxs("div",{className:"container",style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[m.jsx("div",{style:{maxWidth:640},children:p||"CT Brainrot Arcade is an unofficial Campus Trails student entertainment mini-arcade. All scenarios are light-hearted & fictionalised."}),m.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>H(!0),children:[m.jsx(t2,{size:15}),"Feedback / Add Q"]})]})}),m.jsxs("nav",{className:"mobile-nav","aria-label":"Mobile Navigation",children:[m.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="hub"?"active":""}`,onClick:()=>be("hub"),children:[m.jsx(T_,{size:18}),m.jsx("span",{children:"Home"})]}),m.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="arena"||i==="play"||i==="result"?"active":""}`,onClick:()=>be("arena"),children:[m.jsx(E_,{size:18}),m.jsx("span",{children:"Quizzes"})]}),m.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="campusrun"?"active":""}`,onClick:Te,children:[m.jsx(up,{size:18}),m.jsx("span",{children:"3D Run"})]}),m.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="leaderboard"?"active":""}`,onClick:()=>be("leaderboard"),children:[m.jsx(Fo,{size:18}),m.jsx("span",{children:"Ranks"})]}),m.jsxs("button",{type:"button",className:`mobile-nav-btn ${i==="submit"?"active":""}`,onClick:()=>be("submit"),children:[m.jsx(jp,{size:18}),m.jsx("span",{children:"Suggest"})]})]}),b&&m.jsx(NR,{avatars:d,player:Ie?x:null,required:A,onSave:lt,onClose:()=>{M(!1),O(!1),I(null),y(!1)}}),w&&m.jsx(CR,{defaultNickname:x==null?void 0:x.nickname,onClose:()=>H(!1)}),B&&m.jsx(j2,{packs:l,onLeaderboardReset:()=>void ce(),onPacksUpdated:()=>void Se(),onClose:()=>V(!1)})]})}gb.createRoot(document.getElementById("root")).render(m.jsx(Ee.StrictMode,{children:m.jsx(IR,{})}));
